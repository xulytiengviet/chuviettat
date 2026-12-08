const {test}=require('node:test'),assert=require('node:assert/strict');
const {wikidata,kaikki,query}=require('../tools/harvest100k.cjs');
test('Wikidata explicit short name is not classified as abbreviation',()=>{
 const rows=wikidata({results:{bindings:[{item:{value:'http://www.wikidata.org/entity/Q1'},short:{value:'ABC','xml:lang':'en'},vi:{value:'Tên đầy đủ'},en:{value:'Full name'}}]}});
 assert.equal(rows.length,1);assert.equal(rows[0].status,'candidate');assert.equal(rows[0].kind,'short_name');assert.equal(rows[0].license,'CC0-1.0');assert.equal(rows[0].rightsReviewed,false);
});
test('Wiktionary extracts only explicit abbreviation tags',()=>{
 const x={word:'MDR',lang_code:'fr',senses:[{tags:['abbreviation'],alt_of:[{word:'mort de rire'}],glosses:['dying of laughter']},{glosses:['ordinary term']}]};
 const r=kaikki(x,'test-snapshot');assert.equal(r.length,1);assert.equal(r[0].native,'mort de rire');assert.equal(r[0].vi,'');assert.equal(r[0].status,'candidate');
});
test('query bounds and Vietnamese label requirement',()=>{assert.ok(query('vi',100,0).includes('LANG(?vi) = "vi"'));assert.ok(query('ja',100,0).includes('LANG(?short) = "ja"'));assert.throws(()=>query('ja',10001,0));});
