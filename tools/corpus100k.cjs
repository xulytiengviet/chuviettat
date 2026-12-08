#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const kinds=new Set(['abbreviation','informal_variant','platform_alias','unit_symbol','chemical_symbol','symbol',"slang","slang_phrase","numeric_slang","coded_slang","phonetic_variant",'general_term','emoji','historical_name','dialect_variant','minority_lexeme','short_name']);
const permitted=new Set(['CC0-1.0','CC-BY-4.0','CC-BY-SA-4.0','MIT','Apache-2.0','BSD-2-Clause','BSD-3-Clause','public-domain','independent factual gloss']);
const nfc=s=>String(s??'').normalize('NFC').trim().replace(/\s+/gu,' ');
const fold=s=>nfc(s).toLocaleLowerCase('vi');
const initials=s=>nfc(s).match(/[\p{L}\p{N}]+/gu)?.map(w=>Array.from(w)[0]).join('').toLocaleUpperCase('vi')||'';
const asciiKey=s=>nfc(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/[đĐ]/g,'D').toUpperCase().replace(/[^\p{L}\p{N}]/gu,'');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const key=r=>JSON.stringify([r.caseSensitive?nfc(r.code):fold(r.code),fold(r.vi),fold(r.en),fold(r.single),fold(r.native),nfc(r.language)]);
const nonempty=(s,max=500)=>typeof s==='string'&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(s);
function rowsFromJSONL(s){return s.split(/\r?\n/).filter(x=>x.trim()).map((x,i)=>{try{return JSON.parse(x);}catch{throw Error('Invalid JSONL row '+(i+1));}});}
function sourceOK(r){return nonempty(r.source,1000)&&nonempty(r.license,100)&&nonempty(r.category,100);}
function candidate(code,vi,en,category,source,license){
 const r={code:nfc(code),vi:nfc(vi),en:nfc(en),single:'',category:nfc(category),kind:'abbreviation',source:nfc(source),license:nfc(license),status:'candidate'};
 if(!nonempty(r.code,80)||!(nonempty(r.vi)||nonempty(r.en))||!sourceOK(r))throw Error('Invalid candidate');
 r.id='cand-'+digest(key(r)+'\n'+r.source).slice(0,24);return r;
}
// Extract only explicit parenthetical usage from licensed documents, not arbitrary initials.
// Input JSONL: {text,source,license,category,language:"vi"|"en"}.
function mine(doc){
 if(!doc||typeof doc.text!=='string'||!sourceOK(doc)||!['vi','en'].includes(doc.language))throw Error('Missing document metadata');
 if(doc.text.length>5_000_000)throw Error('Split large document into chunks');
 const out=new Map();
 const re=/([\p{L}\p{N}][\p{L}\p{N}\s,–-]{3,250})\s*\(([\p{Lu}\p{N}][\p{Lu}\p{N}.&/+–-]{1,19})\)/gu;
 for(const m of doc.text.matchAll(re)){
  const code=m[2],c=asciiKey(code);if(c.length<2||c.length>15)continue;
  const words=m[1].trim().split(/\s+/u);
  // Try suffixes of the preceding clause; require initials to match.
  for(let size=Math.min(words.length,18);size>=2;size--){
   const phrase=words.slice(-size).join(' ').replace(/^[,–-]+|[,–-]+$/g,'').trim();
   if(asciiKey(initials(phrase))!==c)continue;
   const r=candidate(code,doc.language==='vi'?phrase:'',doc.language==='en'?phrase:'',doc.category,doc.source+'#offset='+m.index,doc.license);
   out.set(key(r),r);break;
  }
 }
 return [...out.values()];
}
// Wikidata TSV from the provided query. Only labels and stated short names; never infer.
function wikidata(tsv){
 const lines=tsv.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
 const header=lines.shift().split('\t').map(x=>x.replace(/^\?/,''));
 const names=['item','short','vi','en'];for(const k of names)if(!header.includes(k))throw Error('Missing TSV column '+k);
 const unquote=x=>{x=x||'';if(x.startsWith('"')){const i=x.lastIndexOf('"');if(i>0){try{return JSON.parse(x.slice(0,i+1));}catch{return x.slice(1,i);}}}return x.replace(/^<|>$/g,'');};
 const out=new Map();for(const line of lines){const c=line.split('\t');const get=k=>unquote(c[header.indexOf(k)]);const item=get('item'),code=get('short'),vi=get('vi'),en=get('en');
  if(!/^https?:\/\/www\.wikidata\.org\/entity\/Q\d+$/.test(item)||!nonempty(code,80)||!(vi||en)||fold(code)===fold(vi)||fold(code)===fold(en))continue;
  const r=candidate(code,vi,en,'Tên riêng – Wikidata',item+'; P1813','CC0-1.0');out.set(key(r),r);
 }return [...out.values()];
}
// No candidate is automatically promoted. Reviewer and license review are mandatory.
function merge(base,proposals){
 if(!Array.isArray(base)||!Array.isArray(proposals))throw Error('Expected arrays');
 const out=[...base],seen=new Set(base.map(key)),ids=new Set(base.map(r=>r.id)),rejected=[];let inserted=0,duplicates=0;
 for(const r of proposals){
  const fail=reason=>rejected.push({id:r?.id||null,code:r?.code||null,reason});
  if(!r||r.status!=='approved'||r.rightsReviewed!==true||!nonempty(r.reviewer,100)){fail('review required');continue;}
  if(!sourceOK(r)||!permitted.has(r.license)){fail('license or provenance not approved');continue;}
  if(!nonempty(r.code,80)||!kinds.has(r.kind)||![r.vi??'',r.en??'',r.single??''].every(s=>typeof s==='string'&&s.length<=1000)||![r.vi,r.en,r.single].some(s=>nonempty(s,1000))){fail('invalid lexical record');continue;}
  const clean={code:nfc(r.code),vi:nfc(r.vi),en:nfc(r.en),single:nfc(r.single),category:nfc(r.category),kind:r.kind,source:nfc(r.source),license:r.license,status:'approved',reviewer:nfc(r.reviewer),...(r.caseSensitive?{caseSensitive:true}:{}),...(nonempty(r.register,100)?{register:nfc(r.register)}:{}),...(r.slang===true?{slang:true}:{}),...(Array.isArray(r.contexts)?{contexts:[...new Set(r.contexts.filter(s=>nonempty(s,100)).map(nfc))].slice(0,20)}:{}),...Object.fromEntries(['native','language','domainId','region','period','platform'].filter(k=>nonempty(r[k],k==='native'?1000:100)).map(k=>[k,nfc(r[k])]))};
  const k=key(clean);if(seen.has(k)){duplicates++;continue;}const id='approved-'+digest(k).slice(0,24);
  if(ids.has(id)){fail('id collision');continue;}seen.add(k);ids.add(id);out.push({id,...clean});inserted++;
 }return {rows:out,inserted,duplicates,rejected};
}
const publicRow=({id,code,vi,en,single,category,kind,status,caseSensitive,register,slang,contexts,native,language,domainId,region,period,platform})=>({id,code,vi,en,single,...(category?{category}:{}),...(kind?{kind}:{}),...(status?{status}:{}),...(caseSensitive?{caseSensitive:true}:{}),...(register?{register}:{}),...(slang?{slang:true}:{}),...(contexts?.length?{contexts}:{}),...(native?{native}:{}),...(language?{language}:{}),...(domainId?{domainId}:{}),...(region?{region}:{}),...(period?{period}:{}),...(platform?{platform}:{})});
function sync(html,rows){
 const marker=/(<script id="dictionary" type="application\/json">)[\s\S]*?(<\/script>)/;
 if(!marker.test(html))throw Error('Missing dictionary marker');
 return html.replace(marker,(_,a,b)=>a+JSON.stringify(rows.map(publicRow)).replace(/</g,'\\u003c')+b);
}
function audit(rows){return {target:100000,rows:rows.length,distinct_pairs:new Set(rows.map(key)).size,unique_codes:new Set(rows.map(r=>r.caseSensitive?'literal:'+nfc(r.code):'fold:'+fold(r.code))).size,by_kind:rows.reduce((a,r)=>(a[r.kind||'legacy']=(a[r.kind||'legacy']||0)+1,a),{}),by_status:rows.reduce((a,r)=>(a[r.status||'legacy']=(a[r.status||'legacy']||0)+1,a),{}),strict_abbreviation_typed_rows:rows.filter(r=>r.kind==='abbreviation').length,strict_abbreviations_with_vi:rows.filter(r=>r.kind==='abbreviation'&&nfc(r.vi)).length,vi_coverage_rows:rows.filter(r=>nfc(r.vi)).length,en_only_rows:rows.filter(r=>!nfc(r.vi)&&nfc(r.en)).length};}
function atomic(p,s){const tmp=p+'.tmp-'+process.pid;try{fs.writeFileSync(tmp,s,{flag:'wx'});fs.renameSync(tmp,p);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}}
function main(args){
 const [cmd,a,b,c]=args;const json=p=>JSON.parse(fs.readFileSync(p,'utf8'));const write=(p,v)=>atomic(p,JSON.stringify(v,null,2)+'\n');
 if(cmd==='mine'&&a&&b){const found=rowsFromJSONL(fs.readFileSync(a,'utf8')).flatMap(mine);write(b,found);console.log(JSON.stringify({candidates:found.length,public:false}));}
 else if(cmd==='wikidata'&&a&&b){const found=wikidata(fs.readFileSync(a,'utf8'));write(b,found);console.log(JSON.stringify({candidates:found.length,public:false}));}
 else if(cmd==='merge'&&a&&b&&c){if(path.resolve(c)===path.resolve(a)||path.resolve(c)===path.resolve(b))throw Error('Use a separate output file');const m=merge(json(a),json(b));write(c,m.rows);console.log(JSON.stringify({...m,rows:m.rows.length}));if(m.rejected.length)process.exitCode=2;}
 else if(cmd==='sync'&&a&&b&&c){atomic(c,sync(fs.readFileSync(a,'utf8'),json(b)));}
 else if(cmd==='audit'&&a){console.log(JSON.stringify(audit(json(a)),null,2));}
 else {throw Error('Commands: mine docs.jsonl candidates.json | wikidata export.tsv candidates.json | merge base.json approved.json output.json | sync index.html data.json output.html | audit data.json');}
}
module.exports={mine,wikidata,merge,sync,audit,key,initials,publicRow};
if(require.main===module){try{main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}}
