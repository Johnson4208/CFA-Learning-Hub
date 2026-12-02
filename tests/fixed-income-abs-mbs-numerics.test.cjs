const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/fi-abs-features.js','curriculum/fi-mbs-features.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const pmt=100000*.005/(1-Math.pow(1.005,-360)),sp=pmt-500,smm=1-Math.pow(.94,1/12),prepay=smm*(100000-sp),ending=100000-sp-prepay,netInt=100000*.055/12;
const refs=[['fi18-q03',110-100,10],['fi18-q07',Math.min(15,12-5),7],['fi18-q08',Math.min(80,25-5-15),5],['fi18-q13',100-20+20,100],['fi18-q20',94/80*100,117.5],['fi18-q21',94/(80-4.5)*100,124.5033112583],['fi18-q22',9-1-4.5,3.5],['fi19-q03',smm*100,.5143012832],['fi19-q04',(1-Math.pow(.995,12))*100,5.8377193086],['fi19-q05',2*Math.min(.002*10,.06)*100,4],['fi19-q06',Math.min(10,7),7],['fi19-q09',pmt,599.5505251528],['fi19-q10',sp,99.5505251528],['fi19-q15',prepay,513.7892935540],['fi19-q16',netInt,458.3333333333],['fi19-q17',(20+2*30+3*50)/100,2.3],['fi19-q18',Math.max(25-60,0),0],['fi19-q19',18-10,8],['fi19-q23',12/(6+2),1.5],['fi19-q24',80/80*100,100],['fi19-q25',80-.65*80,28]];
for(const[id,result,expected]of refs){near(result,expected);const q=qs.find(q=>q.id===id);assert.ok(q,id);const answer=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(answer.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length);
// Three-layer losses conserve principal across the full legal range,including layer boundaries.
for(const L of [0,2,5,12,20,25,100]){const e=Math.min(L,5),m=Math.min(15,Math.max(L-5,0)),s=Math.min(80,Math.max(L-20,0));near(e+m+s,L);near((5-e)+(15-m)+(80-s),100-L);}
near(7/15*100,46.6666666667);near(110/100,1.1);near((110-100)/100,.1);
// CLO interest coverage:diversion uses interest cash,so the stated test principal numerator stays94.
near(94/80,1.175);near(94/75.5,1.2450331126);near(Math.max(5-1-4.5,0),0);near(Math.max(4.5-(5-1),0),.5);
// CPR/SMM inverses/endpoints,PSA seasoning and scaling.
for(const CPR of [0,.04,.06,.12,.3,1]){const SMM=1-Math.pow(1-CPR,1/12);near(1-Math.pow(1-SMM,12),CPR);}
const psa=(p,t)=>p/100*Math.min(.002*t,.06);near(psa(100,1),.002);near(psa(100,30),.06);near(psa(200,10),.04);near(psa(200,30),.12);near(psa(200,45),.12);near((1-Math.pow(.96,1/12))*100,.3396053199);
// Monthly cash bridge:all borrower cash equals investor cash plus fees;principal reconciles.
near(smm,.005143012831822946);near(pmt,599.5505251528);near(prepay,513.7892935540);near(ending,99386.6601812932);near(sp+prepay,613.3398187068);near(netInt+sp+prepay,1071.6731520401);near((pmt+prepay)-(netInt+sp+prepay),500-netInt);near(ending+sp+prepay,100000);
// Independently run the no-prepay contractual schedule through maturity to check annuity timing.
let balance=100000,interestSum=0,principalSum=0;for(let t=1;t<=360;t++){const interest=balance*.005,principal=pmt-interest;balance-=principal;interestSum+=interest;principalSum+=principal;}near(balance,0,1e-6);near(principalSum,100000,1e-6);near(interestSum+principalSum,360*pmt,1e-6);
// Sequential principal and PAC cash limits;support never creates cash.
let A=60,B=40;for(const available of [25,50]){const ap=Math.min(A,available),bp=Math.min(B,available-ap);A-=ap;B-=bp;near(ap+bp,available);}near(A,0);near(B,25);for(const cash of [7,10,18]){const pac=Math.min(10,cash),support=cash-pac;near(pac+support,cash);assert.ok(support>=0);}near((40+2*40+3*20)/100,1.8);
// Property operating-period coverage is not maturity balloon coverage.
near(20-8,12);near(8/(6+2),1);near(.65*80,52);near(Math.max(80-52-10,0),18);
for(const m of mods){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
const fractional=c.window.CFA_TEXTBOOK.formatEquation('SMM=1−(1−CPR)^{frac(1;12)}');assert.match(fractional,/<msup>[\s\S]*<mfrac><mrow><mn>1<\/mn><\/mrow><mrow><mn>12<\/mn><\/mrow><\/mfrac>[\s\S]*<\/msup>/);assert.equal((fractional.match(/<math /g)||[]).length,1);assert.ok(!fractional.includes('frac('));
const annuity=c.window.CFA_TEXTBOOK.formatEquation(mods[1].formulas[0].eq);assert.ok(annuity.includes('<msub><mi>B</mi><mn>0</mn></msub><mo>×</mo><mi>r</mi>'));
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.lesson).length,19);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),51);assert.equal(inv.modules.filter(x=>!x.lesson).length,0);
console.log('PASS21 numerical answers;loss boundaries/conservation,CLO cash/tests,CPR/SMM inverse,PSA seasoning,360-month amortization and fee/principal bridge,WAL,sequential/PAC cash limits,and property refinance stress;19/19 inventory.');
