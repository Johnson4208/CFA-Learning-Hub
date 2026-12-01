const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
const ids=['relative-equity-valuation','equity-financial-forecasting','equity-industry-analysis','equity-company-analysis','equity-research-reports','equity-capm-factor-models'];
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...ids.map(x=>'curriculum/'+x+'.js')])vm.runInContext(read(f),c,{filename:f});
const modules=c.window.CFA_CURRICULUM_MODULES,questions=modules.flatMap(m=>m.questions),q=id=>{const v=questions.find(q=>q.id===id);assert.ok(v,id);return v};
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
// Independent calculations from standalone question givens; compare the selected option AFTER deterministic shuffling.
const refs=[
 ['eqrv-q01',.6/(.1-.04),10],['eqrv-q02',12*2,24],['eqrv-q05',.6/(.12-.04),7.5],['eqrv-q07',30/2,15],['eqrv-q08',240/30,8],['eqrv-q09',8*30-50-10-5+15,190],['eqrv-q10',30/10,3],['eqrv-q14',.6*.3/.15,1.2],['eqrv-q19',30/2.5,12],['eqrv-q20',30/(3-1),15],['eqrv-q22',(14-4)/5,2],['eqrv-q25',100*.75+20*.25-25-10,45],['eqrv-q26',(45/(.1-.02))/100,5.625],
 ['eqff-q01',100000*6,600000],['eqff-q02',(90-15)*(1-.25),56.25],['eqff-q03',300+50-30,320],['eqff-q04',(120+90-72)-(100+80-60),18],['eqff-q05',20+68.25-50+10-10,38.25],['eqff-q07',((1+.1)*(1+.04)-1)*100,14.4],['eqff-q08',.5*1100,550],['eqff-q13',56.25+30-50-18+10,28.25],['eqff-q14',28/(10*(.1-.03)),40],['eqff-q15',21/(10*(.1-.03)),30],['eqff-q19',(1-60/100)*(100/1000)*100,4],['eqff-q20',60/(.09-.04),1200],
 ['eqia-q08',200/2000*100,10],['eqia-q13',((1210/1000)**(1/2)-1)*100,10],['eqia-q14',145.2/1210*100,12],['eqia-q15',12-10,2],['eqia-q16',(90+30)/(900+100)*100,12],['eqia-q17',((1+.2)/(1+.1)-1)*100,9.0909090909],['eqia-q19',-400*.1*(1-.25),-30],['eqia-q21',0,0],
 ['eqca-q05',110-66,44],['eqca-q07',900*110,99000],['eqca-q08',900*(110-66)-22000,17600],['eqca-q09',(17600/20000-1)*100,-12],['eqca-q11',((1+.1)*(1-.1)-1)*100,-1],['eqca-q13',7300/365*5,100],['eqca-q14',3650/365*5,50],['eqca-q15',-(100-50),-50],['eqca-q16',120-.1*1000,20],['eqca-q17',12-.1*200,-8],['eqca-q18',400/(400+600)*100,40],
 ['eqrr-q02',(23-20)/20*100,15],['eqrr-q03',(23-20+1)/20*100,20],['eqrr-q13',1000*.15*(1-.2)+20-30-10,100],['eqrr-q14',900*.14*(1-.2)+20-35-15,70.8],['eqrr-q15',100/(.1-.02)-200+20,1070],['eqrr-q16',70.8/(.11-.02)-200+20,606.6666666667],['eqrr-q17',-12/(.1-.02),-150],
 ['eqfm-q01',.6*.3/.15,1.2],['eqfm-q02',.027/.0225,1.2],['eqfm-q03',(.04+1.2*.05)*100,10],['eqfm-q04',(.03-.2*.05)*100,2],['eqfm-q05',(.01+1.2*.08)*100,10.6],['eqfm-q06',(.03+1.2*(.08-.03))*100,9],['eqfm-q07',(.01+(1.2-1)*.03)*100,1.6],['eqfm-q08',.6**2*100,36],['eqfm-q15',(.03+1.2*.04-.5*.02)*100,6.8]
];
for(const[id,result,expected]of refs){near(result,expected);const x=q(id),answer=x.options[x.correct].split('|')[1].replaceAll(',','').replaceAll('−','-'),n=Number(answer.match(/[-+]?\d+(?:\.\d+)?/)?.[0]);near(n,expected,.011);}
// Full balance-sheet roll-forward independently reconstructed from operating and financing givens.
const EBIT=600-360-120-30,NI=(EBIT-15)*.75,deltaNWC=(120+90-72)-(100+80-60),CFO=NI+30-deltaNWC,NB=20-10,FCFE=CFO-50+NB,cash=20+FCFE-10,PPE=300+50-30,debt=150+NB,equity=290+NI-10;
near(EBIT,90);near(NI,56.25);near(deltaNWC,18);near(CFO,68.25);near(FCFE,28.25);near(cash,38.25);near(PPE,320);near(cash+120+90+PPE,568.25);near(72+debt+equity,568.25);
// Growth, shares and cash-day denominators are deliberately different concepts.
near(((145.2/100)**.5-1)*100,20.4989626511);near((.12/.1-1)*100,20);near(-5+5,0);near(3650/365*5-7300/365*5,-50);
// Complete ordered valuation bridge. Contributions depend on order, final value does not.
const fcff=(s,m,cap,wc)=>s*m*.8+20-cap-wc,V=(f,k)=>f/(k-.02)-200+20;
const values=[V(fcff(1000,.15,30,10),.1),V(fcff(900,.15,30,10),.1),V(fcff(900,.14,30,10),.1),V(fcff(900,.14,35,10),.1),V(fcff(900,.14,35,15),.1),V(fcff(900,.14,35,15),.11)];
[1070,920,830,767.5,705,606.6666666667].forEach((x,i)=>near(values[i],x));near(values[5]-values[0],-463.3333333333);
// Raw forecast and CAPM differ by converted excess alpha with CONSTANT risk-free rate.
const raw=.01+1.2*.08,capm=.03+1.2*(.08-.03),alpha=.01+(1.2-1)*.03;near(raw,.106);near(capm,.09);near(raw-capm,alpha);near(.002+1.1*.03+.5*(-.02)-.01,.015);
for(const m of modules){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(!/[\uD800-\uDFFF]/u.test(html),f.id);assert.ok(!/[ₕₙₒₓ]/u.test(f.eq),f.id);assert.ok(!html.includes('frac('));}for(const x of m.table?[...m.table.headers,...m.table.rows.flat()]:[])assert.equal(x.split('|').length,2);}
// Real source inventory must resolve to the actual stable lesson IDs and full current-year module counts.
const first=['equity-instrument-features','equity-jurisdictions-voting','equity-issuance-trading','equity-returns','equity-valuation-introduction','equity-dcf-growth'];
for(const id of first)vm.runInContext(read('curriculum/'+id+'.js'),c);
const inventory=JSON.parse(read('curriculum/equity-source-map-2027.json'));assert.equal(inventory.modules.length,12);assert.equal(inventory.modules.reduce((s,m)=>s+m.outcomeCount,0),37);
for(const m of inventory.modules){const actual=c.window.CFA_CURRICULUM_MODULES.find(x=>x.id===m.lesson);assert.ok(actual,'unresolved inventory lesson '+m.lesson);assert.equal(actual.outcomes.length,m.outcomeCount);assert.equal(actual.moduleTitle,m.title);assert.equal(m.development,'developed-and-internally-mapped');}
vm.runInContext(read('curriculum/equity-decisions-advanced.js'),c);const bank=c.window.CFA_DECISION_EXTRA.equity;
for(const id of ids){const r=bank[id][0];for(const s of[r.item.title,r.item.context,r.item.task,r.item.guidance,...r.decision.options.flatMap(o=>[o.title,o.reason,o.assumption,o.metric])])assert.equal(s.split('|').length,2,id);assert.ok(r.decision.options[r.decision.correct]);}
near(bank['relative-equity-valuation'][0].decision.options[1].delta,-Math.abs(15*12-(9*20-50-5-3+10)));
near(bank['equity-financial-forecasting'][0].decision.options[1].delta,28.25-(38.25-30));
near(bank['equity-industry-analysis'][0].decision.options[0].delta,-Math.abs(-30-(-400*.1*.75-20)));
near(bank['equity-company-analysis'][0].decision.options[2].delta,-Math.abs(50-(3650/365*5-7300/365*5)));
near(bank['equity-research-reports'][0].decision.options[1].delta,1070-(70.8/(.11-.02)-200+20));
near(bank['equity-capm-factor-models'][0].decision.options[0].delta,-Math.abs(10/(.04+.6*.05)-100));near(bank['equity-capm-factor-models'][0].decision.options[1].delta,-Math.abs(10/(.04+1.2*.09)-100));
const html=read('index.html');for(const id of ids)assert.ok(html.includes('src="curriculum/'+id+'.js?'));
assert.ok(modules.find(m=>m.id==='equity-financial-forecasting').examples[0].facts.includes('exclude separately stated DA'));
assert.ok(q('eqfm-q15').question.includes('Enrichment:'));
console.log(`PASS ${refs.length} numerical answers; integrated forecast, industry growth, ordered bridge, raw/excess CAPM, all 12 source-map IDs and six Decision Lab cases.`);

// December 2026 correction checks: next-period inputs, the depreciation tax shield and one reinvestment-return factor.
near(100*.75+20*.25-25-10,(100-20)*.75+20-25-10);
near((45/(.1-.02))/90,6.25);near((45/(.1-.02))/100,5.625);
const rv=c.window.CFA_CURRICULUM_MODULES.find(m=>m.id==='relative-equity-valuation'),ff=c.window.CFA_CURRICULUM_MODULES.find(m=>m.id==='equity-financial-forecasting');
assert.ok(rv.formulas.find(f=>f.id==='eqrv-fundamental-ev').eq.includes('EBITDA₁'));
assert.ok(ff.formulas.find(f=>f.id==='eqff-operating-growth').eq==='g=(1−frac(FCFF;NOPAT))×frac(NOPAT;IC₀)');
assert.ok(inventory.sources.errata.title.includes('December 2026'));
console.log('PASS December FCFF time-index, EBITDA tax-shield and sustainable-reinvestment checks.');
