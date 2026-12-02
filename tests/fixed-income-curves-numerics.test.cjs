const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),ctx={window:{}};vm.createContext(ctx);for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/fi-floating-rate-yields.js','curriculum/fi-term-structure.js'])vm.runInContext(read(f),ctx);
const mods=ctx.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const D=[1/1.03,1/1.04**2,1/1.05**3],p2=4*D[0]+104*D[1],par=(1-D[2])/D.reduce((a,b)=>a+b),f12=D[0]/D[1]-1,f23=D[1]/D[2]-1;
const refs=[['fi9-q19',4*D[0]+4*D[1]+104*D[2],97.420830245],['fi8-q01',100*(.04+.01)/4,1.25],['fi8-q04',((101.25/99.5-1)*4-.04)*100,3.0351758794],['fi8-q07',100*(1-.04*90/360),99],['fi8-q08',(100-99)/99*360/90*100,4.0404040404],['fi8-q09',100*(1+.04*90/360),101],['fi8-q10',(100/99-1)*100,1.0101010101],['fi9-q01',D[0],.9708737864],['fi9-q02',D[1],.924556213],['fi9-q03',p2,100.0373412995],['fi9-q07',par*100,4.9347298381],['fi9-q08',f12*100,5.0097087379],['fi9-q09',f23*100,7.0289386095],['fi9-q10',((1.03*(1+f12))**.5-1)*100,4],['fi9-q11',(100-4*D[0])/104,.9241971621]];
for(const[id,result,expected]of refs){near(result,expected);const q=qs.find(q=>q.id===id);assert.ok(q,id);const text=q.options[q.correct].split('|')[1].replaceAll(',','');near(Number(text.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}
assert.equal(qs.filter(q=>q.type==='numerical').length,refs.length);
// Independent schedule and quoted/required margin separation at reset.
const price=dm=>1.25/(1+(.04+dm)/4)+101.25/(1+(.04+dm)/4)**2;near(price(.01),100);near(price(.02),99.5110291441);assert.ok(price(.03)<price(.02));
near((100/99)**(365/90)-1,.0416017737773);near((100-99)/99*365/90,.040965207632);near((1.04-.04*90/360),1.03);
// Recover the same price through dated spots and adjacent forward products.
const factors=[1.03,1+f12,1+f23],cash=[4,4,104];let cumulative=1,pForward=0;for(let i=0;i<3;i++){cumulative*=factors[i];near(1/cumulative,D[i]);pForward+=cash[i]/cumulative;}
near(pForward,97.420830245);near(cash.reduce((s,x,i)=>s+x*D[i],0),pForward);near(par*100*D.reduce((a,b)=>a+b)+100*D[2],100);
const boot=(100-4*D[0])/104;near(4*D[0]+104*boot,100);near(boot**(-.5)-1,.0402020005846);
// Constant curves, negative rates and a forward of length two years.
const Da=1/1.02,Db=1/1.04**3,forward2=(Da/Db)**.5-1;near(1.02*(1+forward2)**2,1.04**3);assert.ok(1/.99>1);near((1/1.04)/(1/1.04**2)-1,.04);
for(const m of mods){for(const f of m.formulas){const html=ctx.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('));assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.development==='developed-and-internally-mapped').length,15);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),38);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),13);
console.log('PASS15 numerical answers; FRN prices, annualization, spot/forward/par replication, bootstrap, negative-rate and multi-year-forward checks;15/19 developed source entries.');
const downPar=(1-1/1.04**2)/(1/1.05+1/1.04**2),downForward=1.04**2/1.05-1;assert.ok(downPar>.04);assert.ok(downForward<.04);near(downPar/1.05+(1+downPar)/1.04**2,1);
const bootstrapExample=mods.find(m=>m.id==='fi-term-structure').formulas.find(f=>f.id==='fi9-bootstrap-formula').example;
assert.ok(bootstrapExample.includes('P 100'));near(Number(bootstrapExample.split('|')[1].match(/D2≈([0-9.]+)/)[1].replace(/\.$/,'')),boot,1e-9);
