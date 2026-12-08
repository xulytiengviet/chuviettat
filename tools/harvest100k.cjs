#!/usr/bin/env node
'use strict';
// Explicit source evidence only. Candidates never enter the public dictionary automatically.
const fs=require('node:fs'),crypto=require('node:crypto'),zlib=require('node:zlib'),readline=require('node:readline');
const norm=s=>String(s??'').normalize('NFC').trim().replace(/\s+/gu,' ');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const allowed=new Set(['vi','en','fr','ru','zh','zh-hans','zh-hant','ja','ko','km','mww','tyz','nut','blt','twh','cjm','cja','rad','jra','mtq']);
const key=r=>JSON.stringify([r.language,norm(r.code),norm(r.native),norm(r.vi),norm(r.en),r.kind]);
function candidate(r){
 const code=norm(r.code),vi=norm(r.vi),en=norm(r.en),native=norm(r.native);
 if(!code||code.length>80||!(vi||en||native)||[vi,en,native].some(x=>x.length>1000)||/[\u0000-\u001f]/u.test(code))return null;
 if([vi,en,native].filter(Boolean).every(x=>x.toLowerCase()===code.toLowerCase()))return null;
 const row={...r,code,vi,en,native,single:'',status:'candidate',rightsReviewed:false};
 return {...row,id:'vac-cand-'+sha(key(row)).slice(0,24)};
}
function wikidata(json){
 const rows=json?.results?.bindings;if(!Array.isArray(rows))throw Error('Invalid SPARQL results JSON');
 const out=[];
 for(const b of rows){
  const get=k=>b[k]?.value||'',id=get('item'),language=(b.short?.['xml:lang']||'').toLowerCase();
  if(!/^https?:\/\/www\.wikidata\.org\/entity\/Q\d+$/.test(id)||!allowed.has(language))continue;
  const r=candidate({code:get('short'),vi:get('vi'),en:get('en'),native:get('native'),language,category:'Tên rút gọn – Wikidata',kind:'short_name',source:id+'; P1813; labels',license:'CC0-1.0',evidence:[{property:'P1813',item:id,language}]});
  if(r)out.push(r);
 }
 return out;
}
function kaikki(entry,snapshot){
 const language=String(entry.lang_code||'').toLowerCase();
 if(!allowed.has(language)||!Array.isArray(entry.senses))return [];
 const code=entry.word,source='https://en.wiktionary.org/wiki/'+encodeURIComponent(String(code).replace(/ /g,'_'));
 const result=[];
 for(const [i,s] of entry.senses.entries()){
  const tags=new Set(s.tags||[]);if(!['abbrev','abbreviation','acronym','initialism'].includes(entry.pos)&&!['abbreviation','acronym','initialism'].some(t=>tags.has(t)))continue;
  const targets=[...(s.alt_of||[]),...(s.form_of||[])].map(x=>norm(x.word)).filter(Boolean);
  // English edition glosses only, do not mistake them for Vietnamese translations.
  const gloss=Array.isArray(s.glosses)?s.glosses.join('; '):'';
  for(const native of targets.length?targets:['']){
   const r=candidate({code,vi:'',en:gloss,native,language,category:'Wiktionary – chữ viết tắt',kind:'abbreviation',source:source+'; snapshot '+snapshot+'; sense '+(i+1),license:'CC-BY-SA-4.0',evidence:[{source:'Wiktionary contributors',extractor:'Wiktextract/Kaikki',snapshot,sense:i+1,sourcePage:source}]});
   if(r)result.push(r);
  }
 }
 return result;
}
function query(lang,limit=1000,offset=0){
 if(!allowed.has(lang)||!Number.isInteger(limit)||limit<1||limit>10000||!Number.isInteger(offset)||offset<0)throw Error('Invalid query parameters');
 // Require a Vietnamese label; short names are not automatically strict abbreviations.
 return 'SELECT DISTINCT ?item ?short ?vi ?en ?native WHERE {\n  ?item wdt:P1813 ?short; rdfs:label ?vi .\n  FILTER(LANG(?short) = "'+lang+'" && LANG(?vi) = "vi")\n  OPTIONAL { ?item rdfs:label ?en . FILTER(LANG(?en)="en") }\n  OPTIONAL { ?item rdfs:label ?native . FILTER(LANG(?native)="'+lang+'") }\n  FILTER(STRLEN(STR(?short)) >= 2 && STRLEN(STR(?short)) <= 40)\n}\nORDER BY ?item ?short ?vi ?en ?native\nLIMIT '+limit+'\nOFFSET '+offset;
}
async function writeCandidates(mode,input,output,snapshot){
 if(require('node:path').resolve(input)===require('node:path').resolve(output))throw Error('Input and output must differ');
 if(mode==='kaikki'&&!snapshot)throw Error('Supply snapshot date/version and confirm source license before import');
 const out=fs.createWriteStream(output,{flags:'wx'});let inputCount=0,emitted=0,duplicates=0;const seen=new Set();
 const write=async r=>{const k=key(r);if(seen.has(k)){duplicates++;return;}seen.add(k);if(!out.write(JSON.stringify(r)+'\n'))await new Promise(resolve=>out.once('drain',resolve));emitted++;};
 try{
  if(mode==='wikidata'){const rows=wikidata(JSON.parse(fs.readFileSync(input,'utf8')));inputCount=rows.length;for(const r of rows)await write(r);}
  else if(mode==='kaikki'){const file=fs.createReadStream(input);const stream=input.endsWith('.gz')?file.pipe(zlib.createGunzip()):file;for await(const line of readline.createInterface({input:stream,crlfDelay:Infinity})){if(!line.trim())continue;inputCount++;for(const r of kaikki(JSON.parse(line),snapshot))await write(r);}}
  else throw Error('Unknown mode');
  out.end();await new Promise((resolve,reject)=>{out.once('finish',resolve);out.once('error',reject);});console.log(JSON.stringify({inputCount,emitted,duplicates,public:false}));
 }catch(e){out.destroy();throw e;}
}
async function main(args){
 const [mode,a,b,c]=args;
 if(mode==='query'){console.log(query(a,Number(b||1000),Number(c||0)));return;}
 if(mode==='wikidata'||mode==='kaikki'){if(!a||!b)throw Error('Missing input/output');await writeCandidates(mode,a,b,c);return;}
 throw Error('Commands: query language limit offset | wikidata sparql.json candidates.jsonl | kaikki english-edition.jsonl[.gz] candidates.jsonl snapshot');
}
module.exports={wikidata,kaikki,query,candidate,key};
if(require.main===module)main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1;});
