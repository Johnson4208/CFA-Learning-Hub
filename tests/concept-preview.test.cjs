const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const ctx={window:{}};vm.runInNewContext(read('concept-depth.js'),ctx);
const rows=ctx.window.CFA_CONCEPT_DEPTH;assert.equal(rows.length,152);
const ids=new Set(rows.map(x=>x.id));assert.equal(ids.size,rows.length);
for(const x of rows){assert.ok(x.example&&x.text);assert.equal(x.preview.split('|').length,2);assert.ok(x.preview.split('|').every(s=>s.trim()&&s.length<=240));assert.ok(x.related.every(id=>ids.has(id)));}
// Evaluate the actual renderer in isolation in both languages.
const src=read('deep-course.js'),renderer=src.slice(src.indexOf('  function linkedConceptDepth('),src.indexOf('  function textbookHtml('));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for(const lang of [0,1]){const c={window:{CFA_CONCEPT_DEPTH:rows},tr:s=>s.split('|')[lang]??s,esc:escape};vm.createContext(c);vm.runInContext(renderer+';globalThis.render=linkedConceptDepth;',c);for(const x of rows){const out=c.render({id:x.course},{id:x.lesson});assert.ok(out.includes('data-concept-key="'+x.id+'"'));assert.ok(out.includes('data-concept-preview="'+escape(x.preview.split('|')[lang])+'"'));assert.ok(!out.includes('cd-example'));assert.ok(!out.includes('cd-related'));assert.ok(!out.includes('Illustrative practical example'));}}
new vm.Script(read('concept-preview.js'));new vm.Script(src);
assert.ok(read('index.html').includes('concept-preview.js?v='));
console.log('PASS: 152 bilingual concept previews, all links and compact renderers; JavaScript syntax.');
