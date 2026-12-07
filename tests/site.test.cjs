const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('document metadata and offline structure',()=>{
 assert.match(html,/<html lang="vi">/);
 assert.match(html,/<meta charset="utf-8">/);
 assert.match(html,/<meta name="viewport"/);
 assert.doesNotMatch(html,/<(?:img|iframe|svg|canvas|video|object|embed)\b/i);
 assert.doesNotMatch(html,/<script[^>]+src\s*=|<link[^>]+rel=["']stylesheet/i);
 assert.doesNotMatch(html.match(/<style>([\s\S]*?)<\/style>/)[1],/url\s*\(/i);
});
test('archive records, ambiguous entries and historical counts',()=>{
 assert.equal((html.match(/<tr data-record/g)||[]).length,24);
 assert.equal((html.match(/data-source="CVT mới \/ hay nhất"/g)||[]).length,7);
 assert.equal((html.match(/data-source="Ví dụ trong nguồn"/g)||[]).length,7);
 assert.equal((html.match(/data-source="Thống kê \(chưa có nghĩa\)"/g)||[]).length,10);
 for(const [code,n] of [['USHR',8],['09-A-CDA',7],['t1/2',4],['ty',4],['∞mol',2],[':-]',1],['LGBT',1],['09-A-CGH',1],['02-B-C18',0],['04-A-ZPS',0]])assert.ok(html.includes('<tr><th scope="row">'+code+'</th><td>'+n+'</td></tr>'));
 assert.ok(html.includes('Eat Cake Soup'));
 assert.ok(html.includes('Eating fish ball noodles'));
});
test('all 26 archival alphabet links and original attribution',()=>{
 for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')assert.ok(html.includes('/cvts/search/'+c+'"'));
 assert.ok(html.includes('Copyright © 2015'));
 assert.ok(html.includes('Để đánh giá đúng những vấn đề đặt ra'));
});
test('inline script compiles and dynamic entries use textContent',()=>{
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 assert.doesNotThrow(()=>new vm.Script(script));
 assert.doesNotMatch(script,/\.innerHTML\s*=|\beval\s*\(/);
 assert.match(script,/cell\.textContent=value/);
});
