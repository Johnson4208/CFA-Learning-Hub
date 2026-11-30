const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),c={window:{}};vm.createContext(c);
const files=['fiscal-policy','monetary-policy','geopolitics','international-trade','capital-flows-fx','exchange-rate-calculations','organizational-forms','investors-stakeholders','corporate-governance','working-capital-liquidity','capital-investments-allocation','capital-structure','business-models'];
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...files.map(x=>'curriculum/'+x+'.js')])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
const modules=c.window.CFA_CURRICULUM_MODULES.filter(x=>x.course==='corporate-finance'),questions=modules.flatMap(x=>x.questions),q=id=>questions.find(x=>x.id===id);
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
// Recompute from independent cash-flow expressions, then check the shuffled selected answer.
const refs=[
 ['of-q05',Math.min(20000,100000-60000),20000],['of-q09',300-180,120],['of-q13',250*8,2000],['of-q14',600/1250*100,48],['of-q18',(600-100)/1250*100,40],['of-q21',100*10/(100*10+900)*100,52.6315789474],
 ['is-q02',Math.min(50,80),50],['is-q03',120-60-30,30],['is-q04',Math.min(30,75-60),15],['is-q05',.5*Math.max(150-80,0)+.5*Math.max(20-80,0),35],['is-q06',.5*Math.min(150,80)+.5*Math.min(20,80),50],['is-q12',50000-30000,20000],['is-q19',100000*(20-12)-300000,500000],['is-q20',80000*(20-13)-300000,260000],['is-q21',90000*(20-12.5)-345000,330000],
 ['cg-q17',200000-150000,50000],['cg-q18',[1,2,3].reduce((a,t)=>a+50000/1.1**t,0),124342.5995492111],['cg-q19',1200000-180000,1020000],['cg-q20',(1020000/1000000-1)*100,2],
 ['wc-q01',50+30-30,50],['wc-q03',200000/1460000*365,50],['wc-q04',180000/2190000*365,30],['wc-q05',120000/1460000*365,30],['wc-q07',1460000/365*10,40000],['wc-q09',500000/250000,2],['wc-q10',(40000+60000+100000)/250000,.8],['wc-q11',(40000+60000)/250000,.4],['wc-q12',140000-100000,40000],['wc-q13',50000-40000,10000],['wc-q17',200000+180000-120000,260000],['wc-q19',.02/.98*365/20*100,37.2448979592],['wc-q20',98000*.12*20/365,644.3835616438],['wc-q21',2000-98000*.12*20/365,1355.6164383562],
 ['ci-q08',-100+140/1.1,27.2727272727],['ci-q09',(140/100-1)*100,40],['ci-q10',-1000+1250/1.1,136.3636363636],['ci-q11',200*.75/1000*100,15],['ci-q12',150-.1*1000,50],['ci-q17',30*.75+10,32.5],['ci-q18',-100-20,-120],['ci-q19',32.5+20+15,67.5],['ci-q20',-120+32.5/1.1+67.5/1.1**2,-34.6694214876],['ci-q24',-5+.5*Math.max(-100+160/1.1,0)/1.1,15.6611570248],
 ['cs-q02',6,6],['cs-q03',600/(600+400)*100,60],['cs-q04',(.6*.12+.4*.06*.75)*100,9],['cs-q05',(.6*.12+.4*.06)*100,9.6],['cs-q06',(.5*.12+.1*.08+.4*.06*.75)*100,8.6],['cs-q12',100/24,4.1666666667],['cs-q13',10/24,.4166666667],['cs-q16',(.1+(.1-.06)*400/600)*100,12.6666666667],['cs-q17',(.6*(.1+.04*400/600)+.4*.06)*100,10],['cs-q18',1000+.25*400,1100],['cs-q19',1100-400,700],['cs-q20',(.1+.04*.75*400/700)*100,11.7142857143],
 ['bm-q05',20-4,16],['bm-q06',1e6-900000-60000-30000,10000],['bm-q10',10*1000*100,1000000],['bm-q11',1000*20,20000],['bm-q12',100000/1000000*100,10],['bm-q13',100000-50000-30000,20000],['bm-q14',20*.8/.05,320],['bm-q15',120/(20*.8),7.5],['bm-q17',(20000-1000-500+2000)/20000*100,102.5],['bm-q18',10000*.05*10,5000],['bm-q19',1e6*.05-12000-20000,18000]
];
for(const [id,actual,expected]of refs){near(actual,expected);const x=q(id);assert.ok(x,id);const answer=x.options[x.correct].split('|')[1].replaceAll('−','-').replaceAll(',','');const n=Number(answer.match(/[-+]?\d+(?:\.\d+)?/)?.[0]);assert.ok(Number.isFinite(n),id+' answer must be numerical');near(n,expected,.011);}
// Cases whose important conclusions are not simply a selected single number.
near((1+.02/.98)**(365/20)-1,.4458529274233056);near(-100+230/1.1-132/1.1**2,0);near(-100+230/1.2-132/1.2**2,0);
near(-100/1.1+115/1.1**2,4.132231404958674);near(700/1100*(.1+.04*.75*400/700)+400/1100*.06*.75,.09090909090909091);
const lawless=modules.flatMap(m=>m.examples).find(x=>x.id==='of-control-case');assert.ok(lawless.answer.includes('52.6316%'));
for(const m of modules){for(const model of m.models||[])for(const k of ['name','how','example','watch'])assert.equal(model[k].split('|').length,2);if(m.table)for(const value of [...m.table.headers,...m.table.rows.flat()])assert.equal(value.split('|').length,2);}
vm.runInContext(fs.readFileSync(path.join(root,'curriculum/corporate-decisions.js'),'utf8'),c);
const bank=c.window.CFA_DECISION_EXTRA['corporate-finance'];
for(const m of modules){assert.equal(bank[m.id].length,1);const r=bank[m.id][0];for(const value of [r.item.title,r.item.context,r.item.task,r.item.guidance,...r.decision.options.flatMap(x=>[x.title,x.reason,x.assumption,x.metric])])assert.equal(value.split('|').length,2);for(const o of r.decision.options)assert.ok(Number.isFinite(o.delta));}
near(bank['working-capital-liquidity'][0].decision.options[1].delta,2000-98000*.12*20/365,.005);
near(bank['capital-investments-allocation'][0].decision.options[0].delta,(-1000+1250/1.1)-(-100+140/1.1),.005);
near(bank['business-models'][0].decision.options[1].delta,120-4*(20-4));
assert.ok(!fs.readFileSync(path.join(root,'curriculum/capital-investments-allocation.js'),'utf8').includes('34.7107'),'Old erroneous NPV must not return');
console.log(`PASS ${refs.length} numerical answer references, five cash-flow/model checks, seven decision scenarios, bilingual models and tables.`);
