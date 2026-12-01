/* Reproducible traceability artifact. Original paraphrases, not copied official LOS text. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx={window:{}};vm.createContext(ctx);
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const moduleFiles=[...index.matchAll(/src="(curriculum\/(?!practice|decision-cases|corporate-decisions|equity-decisions|fixed-income-decisions)[^?]+\.js)\?/g)].map(x=>x[1]);
for(const f of ['course-textbook.js','concept-depth.js',...moduleFiles])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const data={year:2027,scope:'Newly developed modules only; older module/LOS mappings remain a separate unfinished task.',idPolicy:'All internal-* IDs are local identifiers; letters record ordinal positions in the linked official outline.',modules:ctx.window.CFA_CURRICULUM_MODULES.map(m=>({level:m.level,subject:m.course,module:m.moduleTitle,lesson:m.course+'/'+m.id,source:m.source,pdfPage:m.pdfPage,errataSource:m.errataSource,outcomes:m.outcomes.map(o=>({...o,lesson:m.course+'/'+m.id})),validation:m.validation||{schema:'see-tests/curriculum-modules.test.cjs',numerical:({economics:'tests/economics-numerics.test.cjs','corporate-finance':'tests/corporate-numerics.test.cjs',equity:'tests/equity-numerics.test.cjs + tests/equity-second-numerics.test.cjs','fixed-income':'tests/fixed-income-foundations-numerics.test.cjs + tests/fixed-income-curves-numerics.test.cjs'}[m.course]||'pending-numerical-regression')+'; sampled question and case recomputations, not independent academic validation',academic:'pending-independent-review',browser:'see-CURRICULUM-ROADMAP.md'}}))};
const output=JSON.stringify(data,null,2)+'\n',dest=path.join(root,'curriculum','coverage-2027.json');
if(process.argv.includes('--check')){if(fs.readFileSync(dest,'utf8')!==output)throw Error('Coverage artifact is stale; run node scripts/export-coverage.cjs');}
else fs.writeFileSync(dest,output);
console.log(`Coverage artifact: ${data.modules.length} modules / ${data.modules.reduce((n,m)=>n+m.outcomes.length,0)} original LOS paraphrases`);
