const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={CFA_TEXTBOOK:{sources:{},chapters:{quantitative:{}}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('level2-regression-foundations.js','utf8'),c);const d=c.CFA_LEVEL2_REGRESSION.data;
const expected={13:.6/.2,14:.6/.3,15:1/(1-.9),16:100*Math.expm1(.08),17:.5+1,18:1+.5*3+1+3,19:3-1,20:100*Math.exp(.08/2)};
for(const [id,value] of Object.entries(expected)){const q=d.questions.find(q=>q.id===`l2mr-q${id}`);for(const side of [0,1])assert.ok(Math.abs(Number(q.options[q.correct].split('|')[side].replace(',','.'))-value)<1e-6,q.id);}
// Independently calculated OLS slope covariances: HC1 can be below OR above classical.
function covariance(x,e){const n=x.length,mean=x.reduce((a,v)=>a+v)/n,dx=x.map(v=>v-mean),ssx=dx.reduce((a,v)=>a+v*v,0);assert.ok(Math.abs(e.reduce((a,v)=>a+v,0))<1e-10);assert.ok(Math.abs(e.reduce((a,v,i)=>a+v*dx[i],0))<1e-10);return{classical:e.reduce((a,v)=>a+v*v,0)/(n-2)/ssx,HC1:n/(n-2)*e.reduce((a,v,i)=>a+dx[i]**2*v*v,0)/ssx**2};}
const lower=covariance([0,1,2,3],[1,-3,3,-1]),higher=covariance([-10,-1,0,1,10],[3,-2,-2,-2,3]);assert.ok(lower.HC1<lower.classical);assert.ok(higher.HC1>higher.classical);
assert.ok(3>2.1&&2<2.1);assert.ok(100*Math.exp(.08/2)>100);assert.ok(Math.abs((1+.5*3+1+3)-(1+.5*3)-4)<1e-12);
for(const list of [d.sections,d.formulas,d.cases,d.questions])assert.equal(new Set(list.map(x=>x.id)).size,list.length);
const ledger=JSON.parse(fs.readFileSync('curriculum/level2-quantitative-development.json'));for(const [field,list]of [['explanatorySections',d.sections],['formulas',d.formulas],['cases',d.cases],['questions',d.questions]])assert.equal(ledger.inventory[field],list.length);assert.equal(ledger.inventory.verified2027OfficialOutcomes,0);assert.equal(ledger.inventory.numericalQuestions,d.questions.filter(q=>q.type==='numerical').length);
const developmentAnswers=d.questions.slice(12).map(q=>q.correct);assert.equal(new Set(developmentAnswers).size,3);assert.ok(d.sections.find(s=>s.id==='l2mr-s8').text.includes('lag/bandwidth'));assert.ok(d.sections.find(s=>s.id==='l2mr-s10').text.includes('conditional median zero'));
console.log('PASS eight new independent numeric answers in both languages, HC1 above/below classical counterexamples, interaction/log identities and development inventory.');
