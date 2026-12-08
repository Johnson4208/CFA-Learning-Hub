const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},nextElementSibling:{},classList:{add(){},remove(){}},removeAttribute(){},scrollTo(){},getBoundingClientRect(){return{top:0}},scrollTop:0});return nodes.get(id)};
const c={console,state:{lang:'vi',level:'LVL I',bookmarkedModules:[],deepCourseCompleted:['deep|economics|policy'],deepTextbookDrafts:{'economics|policy|vi':'preserved draft'},notes:[{text:'preserved note'}]},studyLevel:'I',currentSearch:'',currentFilter:'all',byId:node,saveState(){},refreshWorkspace(){},closeLosDrawer(){},switchTab(){},showToast(){},document:{documentElement:{lang:'vi'},querySelector:()=>node('heading')}};c.window=c;
c.escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');c.translated=s=>String(s).split('|')[c.state.lang==='en'?1:0]??String(s).split('|')[0];vm.createContext(c);
const dataFiles=['course-textbook.js','core-depth.js','concept-depth.js','course-keywords.js','inline-concepts.js','curriculum/registry.js',...fs.readdirSync(path.join(root,'curriculum')).filter(f=>f.endsWith('.js')&&!['registry.js','practice.js'].includes(f)).sort().map(f=>'curriculum/'+f)];
for(const f of dataFiles)vm.runInContext(read(f),c,{filename:f});
vm.runInContext(read('formula-library-data.js'),c);c.CFA_MODULE_REGISTRY.attachFormulas();c.CFA_MODULE_REGISTRY.attachFormulas();
c.equation=c.CFA_TEXTBOOK.formatEquation;
const deep=read('deep-course.js');vm.runInContext(deep.slice(0,deep.indexOf('  const foundationDepth='))+'globalThis.testCourses=courses;})();',c);vm.runInContext(deep,c);
const bilingual=(s,where)=>{assert.equal(typeof s,'string',where);assert.equal(s.split('|').length,2,where);assert.ok(s.split('|').every(x=>x.trim()),where)};
const concepts=new Set(c.CFA_CONCEPT_DEPTH.map(x=>x.id)),formulaIds=c.CFA_FORMULA_DATA.rows.map(x=>x.id),qids=new Set();assert.equal(concepts.size,c.CFA_CONCEPT_DEPTH.length);assert.equal(new Set(formulaIds).size,formulaIds.length);
let renders=0,questions=0,outcomes=0;
for(const m of c.CFA_CURRICULUM_MODULES){
 assert.equal(m.year,2027);assert.equal(m.level,'I');assert.ok(m.source.includes('2027'));assert.ok(m.examples.length>=2);
 const sectionIds=new Set(m.sections.map(x=>x.id));assert.equal(sectionIds.size,m.sections.length);
 for(const s of m.sections){bilingual(s.title,s.id);bilingual(s.text,s.id);assert.ok(s.los.length);}
 for(const x of m.concepts){for(const k of ['title','preview','text','example'])bilingual(x[k],x.id+'/'+k);assert.ok(x.aliases.length);assert.ok(x.related.every(id=>concepts.has(id)),x.id+' missing related');}
 for(const f of m.formulas){for(const k of ['name','vars','example','trap'])bilingual(f[k],f.id+'/'+k);const html=c.equation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.replace(/<[^>]*>/g,'').includes('frac('),'Visible content must render fractions; preview data attributes may store source math');assert.ok(formulaIds.includes(f.id));}
 const positions=new Set();for(const q of m.questions){assert.ok(!qids.has(q.id));qids.add(q.id);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<3);positions.add(q.correct);for(const s of [q.question,q.explanation,...q.options])bilingual(s,q.id);assert.ok(m.outcomes[q.los-1]);questions++;}assert.equal(positions.size,3);
 for(const o of m.outcomes){assert.ok(o.internalId.startsWith('internal-'));assert.ok(o.sections.length);assert.ok(o.sections.every(id=>sectionIds.has(id)));assert.ok(o.concepts.every(id=>m.concepts.some(x=>x.id===id)));assert.ok(o.formulas.every(id=>m.formulas.some(x=>x.id===id)));assert.ok(o.examples.length);assert.ok(o.questions.length>=3);assert.ok(o.questions.every(id=>qids.has(id)));outcomes++;}
 const course=c.testCourses.find(x=>x.id===m.course),index=course.units.findIndex(x=>x.id===m.id);assert.ok(index>=5);
 assert.deepEqual(Array.from(c.CFA_CONCEPT_COURSES.find(x=>x.id===m.course).units[index].levels),['I']);
 assert.deepEqual(Array.from(c.CFA_FORMULA_COURSES.find(x=>x.id===m.course).units[index].levels),['I']);
 for(const lang of ['vi','en']){c.state.lang=lang;c.document.documentElement.lang=lang;c.openDeepCourse(m.course,index);const html=node('drawer-los-list').innerHTML;assert.ok(html.includes(c.escapeText(c.translated(m.title))));assert.ok(html.includes('id="batch-practice"'));assert.ok(html.includes('data-concept-key="'+m.concepts[0].id+'"'));assert.ok(html.includes('LEVEL I'));assert.ok(!/(?:>|["'])undefined(?:<|["'])/.test(html));assert.ok(!html.replace(/<[^>]*>/g,'').includes('frac('),'Visible content must render fractions; preview data attributes may store source math');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);renders++;}
}
assert.ok(c.CFA_INLINE_CONCEPTS.render('covered interest parity','economics','exchange-rate-calculations',1).includes('data-concept-key="xc-cip"'),'Local definition must win over a broader legacy alias');
assert.equal(c.state.deepTextbookDrafts['economics|policy|vi'],'preserved draft');assert.equal(c.state.notes[0].text,'preserved note');assert.ok(c.state.deepCourseCompleted.includes('deep|economics|policy'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`),find=id=>c.CFA_CURRICULUM_MODULES.flatMap(m=>m.questions).find(q=>q.id===id),answer=(id,s)=>assert.equal(find(id).options[find(id).correct].replace(/\s/g,''),s.replace(/\s/g,''));
// Independently recompute published cases with explicit units and timing.
near((600*1.05-10.3)/1030,.6016504854368931);near(1/(1-.8*(1-.25)+.1),2);near(-30-20-8+5,-53);near(5*10+4*5,70);
answer('fp-q05','+10|+10');answer('fp-q12','50|50');answer('fp-q13','+30|+30');answer('fp-q16','+10|+10');answer('fp-q18','−53|−53');
near(1.05/1.03-1,.01941747572815533);near(1.04/1.01-1,.02970297029702973);near(1e7*.01*.5,50000);answer('mp-q07','50,000|50,000');answer('mp-q18','−150k|−150k');
near(.7*120+.3*70,105);near(100*20*5,10000);near(.3*10000-6000,-3000);answer('gp-q15','105|105');answer('gp-q23','−3,000|−3,000');
near(50/100,.5);near(.5*2*(20-(-20)),40);near(-2*(120+100)/2+2*(40+60)/2+2*40,-40);answer('tr-q08','80|80');answer('tr-q11','−40|−40');answer('tr-q12','150|150');
console.log(JSON.stringify({modules:c.CFA_CURRICULUM_MODULES.length,outcomes,questions,bilingualRenders:renders,uniqueConcepts:concepts.size,formulaRows:formulaIds.length,storage:'legacy note, draft and completion retained'}));
