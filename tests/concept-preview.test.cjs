const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const ctx={window:{},document:{documentElement:{lang:'en'}}};vm.createContext(ctx);
for(const file of ['course-textbook.js','concept-depth.js','course-keywords.js','inline-concepts.js'])vm.runInContext(read(file),ctx);
const rows=ctx.window.CFA_CONCEPT_DEPTH,book=ctx.window.CFA_TEXTBOOK.chapters,inline=ctx.window.CFA_INLINE_CONCEPTS;assert.ok(rows.length>=687);
const ids=new Set(rows.map(x=>x.id));assert.equal(ids.size,rows.length);
for(const x of rows){assert.ok(x.example&&x.text&&x.aliases.length);assert.equal(x.preview.split('|').length,2);assert.ok(x.related.every(id=>ids.has(id)))}
let checked=0;
for(const [c,units] of Object.entries(book))for(const [u,chapter] of Object.entries(units))for(const i of [0,1]){
 const out=inline.sections(chapter,c,u,i);assert.equal(out.length,chapter.sections.length);
 const html=out.join('');for(const x of rows.filter(x=>x.course===c&&x.lesson===u))assert.ok(html.includes('data-concept-key="'+x.id+'"'),x.id+' '+i);
 assert.ok(!html.includes('cd-chip-grid'));assert.ok(!html.includes('cd-example'));checked++;
}
const sample=inline.render('Contributed capital is one component of equity.','business-foundations','business-model',1);
assert.match(sample,/data-concept-key="contributed-capital"/);assert.match(sample,/>Contributed capital<\/span><\/span> is one component of /);
assert.ok(inline.render('Share capital and share premium','business-foundations','business-model',1).match(/data-concept-key="share-premium"/g).length===2);
assert.ok(!inline.render('uncontributed capitalism','business-foundations','business-model',1).includes('data-concept-key'));
assert.ok(inline.render('<img src=x> Contributed capital','business-foundations','business-model',1).includes('&lt;img src=x&gt;'));
new vm.Script(read('concept-preview.js'));new vm.Script(read('deep-course.js'));
assert.ok(!read('deep-course.js').includes('linkedConceptDepth'));assert.ok(read('index.html').includes('inline-concepts.js?v='));
console.log('PASS: '+checked+' bilingual lessons; all '+rows.length+' concepts linked in-context, examples preserved, safe escaping.');
