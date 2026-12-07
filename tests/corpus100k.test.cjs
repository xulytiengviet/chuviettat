const {test}=require('node:test'),assert=require('node:assert/strict');
const {mine,wikidata,merge,sync,audit}=require('../tools/corpus100k.cjs');
const doc={text:'Hội đồng nhân dân (HĐND). Bộ luật Dân sự (BLDS). Chuỗi sai (XYZ).',source:'fixture:document',license:'CC0-1.0',category:'Hành chính',language:'vi'};
test('explicit evidence only',()=>{const r=mine(doc);assert.ok(r.some(x=>x.code==='HĐND'&&x.vi==='Hội đồng nhân dân'));assert.ok(r.some(x=>x.code==='BLDS'));assert.ok(!r.some(x=>x.code==='XYZ'));assert.ok(r.every(x=>x.status==='candidate'));});
test('review and rights gate, alternate senses and dedup',()=>{const a=mine(doc)[0];const approved={...a,status:'approved',reviewer:'test reviewer',rightsReviewed:true};const m=merge([],[a,approved,{...approved,license:'CC-BY-NC-SA-4.0'},{...approved,vi:'Nghĩa khác'}]);assert.equal(m.inserted,2);assert.equal(m.rejected.length,2);assert.equal(merge(m.rows,[approved]).duplicates,1);});
test('Wikidata export candidate, not automatic publication',()=>{const s='item\tshort\tvi\ten\nhttp://www.wikidata.org/entity/Q1\t"ABC"@en\t"Ví dụ"@vi\t"Example"@en\n';const rows=wikidata(s);assert.equal(rows.length,1);assert.equal(rows[0].status,'candidate');assert.equal(rows[0].license,'CC0-1.0');});
test('safe embed and independent audit',()=>{const r={id:'1',code:'<',vi:'Nhỏ hơn',en:'',single:''};const h=sync('<script id="dictionary" type="application/json">[]</script>',[r]);assert.ok(h.includes('\\u003c'));assert.equal(audit([r,r]).distinct_pairs,1);});

test('approved context metadata survives merge',()=>{const r={...mine(doc)[0],status:'approved',reviewer:'test reviewer',rightsReviewed:true,contexts:['Mạng xã hội','Mạng xã hội','Tin nhắn']};const m=merge([],[r]);assert.deepEqual(m.rows[0].contexts,['Mạng xã hội','Tin nhắn']);});
