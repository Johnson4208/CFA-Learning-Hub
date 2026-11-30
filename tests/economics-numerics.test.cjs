const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...['fiscal-policy','monetary-policy','geopolitics','international-trade','capital-flows-fx','exchange-rate-calculations'].map(x=>'curriculum/'+x+'.js')])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
const bank=c.window.CFA_CURRICULUM_MODULES.flatMap(x=>x.questions),q=id=>bank.find(x=>x.id===id),near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} versus ${b}`);
const cases=[
 ['fp-q04',10*.8,8,'8'],['fp-q05',100-90,10,'+10'],['fp-q07',600/1000,.6,'60%'],
 ['fp-q09',(600*1.05-10.3)/1030,.6016504854368931,'60.165%'],['fp-q12',10/(1-.8),50,'50'],['fp-q13',-.75/(1-.75)*-10,30,'+30'],['fp-q14',1/(1-.8*(1-.25)+.1),2,'2'],['fp-q16',(10-.8*10)/(1-.8),10,'+10'],['fp-q18',-30-20-8+5,-53,'−53'],
 ['mp-q05',1.05/1.03-1,.01941747572815533,'1.9417%'],['mp-q06',-100+150,50,'+50bp'],['mp-q07',1e6*10*.01*.5,50000,'50,000'],['mp-q10',1/.1,10,'10'],['mp-q15',1.04/1.01-1,.02970297029702973,'2.9703%'],['mp-q18',-200+50,-150,'−150k'],
 ['gp-q15',.7*120+.3*70,105,'105'],['gp-q19',100*20*5,10000,'10,000'],['gp-q23',.3*10000-6000,-3000,'−3,000'],
 ['tr-q01',50/100,.5,'.5food'],['tr-q03',(.5+1)/2,.75,'.75'],['tr-q05',20-15,5,'5cloth'],['tr-q07',100-60,40,'40'],['tr-q08',2*(100-60),80,'80'],['tr-q10',.5*2*(20+20),40,'40'],['tr-q11',-220+100+80,-40,'−40'],['tr-q12',3*50,150,'150'],
 ['cf-q03',1/1.1-1,-.09090909090909094,'Approximately−9.09%'],['cf-q04',100*(26250-25000),125000,'125,000'],['cf-q07',1.05*1.02/1.06-1,.010377358490566202,'+1.0377%'],['cf-q13',1.08*.95-1,.026,'2.6%'],
 ['xc-q02',1.1*150,165,'165'],['xc-q05',1.11*151,167.61,'167.61'],['xc-q06',1.1*150,165,'165'],['xc-q07',171-1.11*151,3.39,'3.39JPY'],['xc-q09',1/1.1,.9090909090909091,'.9090909'],['xc-q11',25000*1.06/1.04,25480.76923076923,'25,480.77'],['xc-q12',25000*1.03/1.02,25245.098039215685,'25,245.10'],['xc-q15',1.1+25/10000,1.1025,'1.1025'],['xc-q16',1.111/1.1-1,.01,'1%'],['xc-q17',.01/.25,.04,'4%'],['xc-q20',1.04*25700-26500,228,'228VND'],['xc-q22',1e6*25480.769,25480769000,'25.480769billionVND'],['xc-q24',1.1*150,165,'165JPY']
];
for(const [id,actual,expected,answer]of cases){near(actual,expected);const question=q(id);assert.ok(question,id);assert.equal(question.options[question.correct].split('|')[1].replace(/\s/g,''),answer.replace(/\s/g,''),id);}
// Independent matched-cash-flow checks, including the opposite arbitrage direction.
near(26500-1.04*25200,292);near(25000*1.05-25000,1250);near(1e6*(1.155-1.1),55000);near((1.1025-1.1)*1e6,2500);
const d={window:{}};vm.createContext(d);vm.runInContext(fs.readFileSync(path.join(root,'decision-lab-cases.js'),'utf8'),d);vm.runInContext(fs.readFileSync(path.join(root,'curriculum/decision-cases.js'),'utf8'),d);
let rounds=0;for(const m of c.window.CFA_CURRICULUM_MODULES){const list=d.window.CFA_DECISION_EXTRA.economics[m.id];assert.equal(list.length,1);const x=list[0];assert.ok(x.decision.correct>=0&&x.decision.correct<3);for(const y of [x.item.title,x.item.context,x.item.task,x.item.guidance,...x.decision.options.flatMap(o=>[o.title,o.reason,o.assumption,o.metric])])assert.equal(y.split('|').length,2);for(const o of x.decision.options)assert.ok(Number.isFinite(o.delta));rounds++;}
assert.equal(d.window.CFA_DECISION_EXTRA.economics['monetary-policy'][0].decision.options[0].delta,1000000*.01*.5);
assert.equal(d.window.CFA_DECISION_EXTRA.economics['international-trade'][0].decision.options[1].delta,40000*.1*(1-.6));
console.log(`PASS ${cases.length} independently recomputed question results,4 cash-flow checks and${rounds} bilingual Decision Lab scenarios`);
