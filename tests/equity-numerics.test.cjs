const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),c={window:{}};vm.createContext(c);
const files=['equity-instrument-features','equity-jurisdictions-voting','equity-issuance-trading','equity-returns','equity-valuation-introduction','equity-dcf-growth'];
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...files.map(x=>'curriculum/'+x+'.js')])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const modules=c.window.CFA_CURRICULUM_MODULES,qs=modules.flatMap(m=>m.questions),q=id=>{const x=qs.find(x=>x.id===id);assert.ok(x,id);return x};
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
// Calculate independently from the case givens; then check the selected answer after registry shuffling.
const refs=[
 ['ef-q01',Math.max(150-100-20,0),30],['ef-q02',.06*100,6],['ef-q07',100/(1000+250)*100,8],
 ['ev-q01',100*10/(100*10+900)*100,52.6315789474],['ev-q02',100/(100+900)*100,10],['ev-q10',1e6*.01*10/365,273.9726027397],
 ['et-q01',40*10-20,380],['et-q05',200*5,1000],['et-q10',(50.1-49.9)/((50.1+49.9)/2)*100,.4],['et-q13',100-30-10,60],['et-q14',[100,200,300,150,250].reduce((a,b)=>a+b,0)/5,200],['et-q15',600/(.1*200),30],['et-q18',200000*10/1e6,2],['et-q19',(.8*.05+.2*0)*100,4],['et-q20',(.8*.1+.2*(-.05))*100,7],['et-q21',(.5*.1+.5*(-.05))*100,2.5],
 ['er-q03',200/20,10],['er-q05',50-2,48],['er-q13',(98+5-100)/100*100,3],['er-q14',(98-100)/100*100,-2],['er-q15',((1+.1)*(1-.05)-1)*100,4.5],['er-q16',((100*2*33)/(100*60)-1)*100,10],
 ['ei-q01',(100-80)/80*100,25],['ei-q02',(100-80)/100*100,20],['ei-q07',500-350,150],['ei-q08',20*8,160],['ei-q09',160+80+10+5-20,235],['ei-q10',235-80-10-5+20,160],['ei-q16',.6*30+.4*15,24],
 ['ed-q01',50+8-20-5+7,40],['ed-q02',50+8-20-5+7,40],['ed-q03',80*(1-.25)+10-30-5,35],['ed-q04',15-.1*100,5],['ed-q05',8-.1*100,-2],['ed-q07',2/(.1-.04),33.3333333333],['ed-q08',2*1.04/(.1-.04),34.6666666667],['ed-q09',2.5168/(.1-.04),41.9466666667],['ed-q10',2.2/1.1+(2.42+2.5168/(.1-.04))/1.1**2,38.6666666667],['ed-q11',(6/(.08-.02)-30+5)/10,7.5],['ed-q12',100+5/.1,150],['ed-q13',.4*.15*100,6],['ed-q15',2/(.1-.05),40],['ed-q16',2/(.11-.04),28.5714285714],['ed-q19',6/.08,75],['ed-q20',6/.06,100],['ed-q22',6/1.06+106/1.06**2,100]
];
for(const [id,result,expected]of refs){near(result,expected);const x=q(id),answer=x.options[x.correct].split('|')[1].replaceAll(',','').replaceAll('−','-'),n=Number(answer.match(/[-+]?\d+(?:\.\d+)?/)?.[0]);near(n,expected,.011);}
// Multi-component answers and cases: splits preserve value and index drift agrees before rebalancing.
const split=q('er-q01');assert.equal(split.options[split.correct],'200 và 30|200 and 30');near(100*60,200*30);
const reverse=q('er-q02');assert.equal(reverse.options[reverse.correct],'100 cổ phần giá 20|100 shares at 20');near(500*4,100*20);
near((80*1.1)/(80*1.1+80*.95),.5365853658536586);
near((.5*1.1)/(.5*1.1+.5*.95),.5365853658536586);
const indexCase=modules.flatMap(m=>m.examples).find(x=>x.id==='et-index-case');assert.ok(indexCase.answer.includes('53.6585%/46.3415%'));
// FCFE is capacity, not net distributions. Retention and equity transactions must not alter the capacity formula.
const fcfe=50+8-20-5+7,netPaid=10+12-3;near(fcfe,40);near(netPaid,19);assert.notEqual(fcfe,netPaid);
const erratum=modules.find(m=>m.id==='equity-dcf-growth').sections.find(s=>s.id==='ed-erratum');assert.ok(erratum.text.includes('18 August 2026'));assert.ok(erratum.text.includes('do not directly enter'));
// End-of-year-2 continuation is discounted twice, and its share of the model's value is disclosed.
const tv=2.5168/(.1-.04),pvTV=tv/1.1**2,value=2.2/1.1+2.42/1.1**2+pvTV;near(pvTV/value*100,89.6551724137931);
// Real rendering must use proper script nodes, without unsupported surrogate mathematical characters.
for(const m of modules)for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(!/[\uD800-\uDFFF]/u.test(html),f.id+' malformed surrogate');assert.ok(!/[ₕₙₒₓ]/u.test(f.eq),f.id+' unsupported subscript');if(f.eq.includes('_'))assert.ok(html.includes('<msub>'),f.id);}
assert.ok(!q('ev-q02').question.includes('Hai lớp trên'),'Quiz questions must stand alone');
const source=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const id of files)assert.ok(source.includes('src="curriculum/'+id+'.js?'),id+' must be loaded');
console.log(`PASS ${refs.length} independently recomputed numerical answers; split, index drift, FCFE capacity, terminal timing and MathML checks.`);
vm.runInContext(fs.readFileSync(path.join(root,'curriculum/equity-decisions.js'),'utf8'),c);
const bank=c.window.CFA_DECISION_EXTRA.equity;
for(const id of files){assert.equal(bank[id].length,1,id);const r=bank[id][0];assert.ok(Number.isInteger(r.decision.correct));for(const value of [r.item.title,r.item.context,r.item.task,r.item.guidance,...r.decision.options.flatMap(x=>[x.title,x.reason,x.assumption,x.metric])])assert.equal(value.split('|').length,2,id);for(const o of r.decision.options)assert.ok(Number.isFinite(o.delta));}
near(bank['equity-instrument-features'][0].decision.options[0].delta,50-(120-90-10));
near(bank['equity-jurisdictions-voting'][0].decision.options[1].delta,10000-1e6*.01*10/365);
near(bank['equity-jurisdictions-voting'][0].decision.options[2].delta,-(1e6*.01*10/365-27.4));
near(bank['equity-issuance-trading'][0].decision.options[2].delta,6e6-5*.1*200000*10);
near(bank['equity-returns'][0].decision.options[0].delta,Math.abs(100*48+100*2-100*50));
near(bank['equity-valuation-introduction'][0].decision.options[0].delta,-Math.abs(235-(235-80-10-5+20)));
near(bank['equity-dcf-growth'][0].decision.options[0].delta,-Math.abs((50+8-20-5+7)-(10+12-3)));
console.log('PASS six bilingual Equity Decision Lab cases and independently recomputed labeled model effects.');
