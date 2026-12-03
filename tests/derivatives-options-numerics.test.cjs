const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/option-pricing-valuation.js','curriculum/option-put-call-parity.js','curriculum/derivative-binomial-one-period.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(x,y,t=1e-8)=>assert.ok(Math.abs(x-y)<t,x+' != '+y),half=Math.sqrt(1.04);
const refs=[
 ['d08-q02',Math.max(105-100,0),5],['d08-q03',Math.max(100-80,0),20],['d08-q04',8-5,3],['d08-q05',2*100*8,1600],['d08-q06',200*(5-8),-600],['d08-q07',15-8*1.05,6.6],['d08-q08',85.238095-90,-4.761905],['d08-q10',Math.max(100-100*.95,0),5],['d08-q11',100*.95,95],['d08-q12',Math.max(100-2-100*.95,0),3],['d08-q13',100-3-95,2],['d08-q22',100+8*1.05,108.4],
 ['d09-q01',12+100*.95-100,7],['d09-q02',8+100-100*.95,13],['d09-q03',12+100*.95,107],['d09-q04',100+8,108],['d09-q05',108-107,1],['d09-q06',1/.95,1.0526315789],['d09-q09',10+95-(100-2),7],['d09-q11',80+Math.max(100-80,0),100],['d09-q12',3*100*7,2100],['d09-q13',8+.96*(110-105),12.8],['d09-q14',.96*(110-105),4.8],['d09-q15',100*(12.8-8),480],['d09-q16',100*(80-105),-2500],['d09-q18',100*(110-105),500],['d09-q19',1.2*.98-1.22*.95,.017],['d09-q20',.03+.017,.047],['d09-q21',8+100-13-95,0],['d09-q22',0-100,-100],
 ['d10-q01',Math.max(132-115,0),17],['d10-q02',17/(132-88),.3863636364],['d10-q03',-(17/44)*88/1.04,-32.6923076923],['d10-q04',(17/44)*110-34/1.04,9.8076923077],['d10-q05',-27/(132-88),-.6136363636],['d10-q06',(27+(27/44)*88)/1.04,77.8846153846],['d10-q07',51-17,34],['d10-q08',100/44,2.2727272727],['d10-q09',100*17/44,38.6363636364],['d10-q10',11-9.807692307692307,1.1923076923],['d10-q13',(1.04-.8)/(1.2-.8),.6],['d10-q14',.6*17/1.04,9.8076923077],['d10-q15',.4*27/1.04,10.3846153846],['d10-q16',.8*17,13.6],['d10-q18',.6/1.04,.5769230769],['d10-q19',5/1.04,4.8076923077],['d10-q20',((half-.8)/.4)*17/half,9.1602570265],['d10-q21',.45*17/.98,7.806122449],['d10-q22',.6*7/1.04,4.0384615385],['d10-q23',Math.max(90,85.238095),90]
];
for(const[id,result,expected]of refs){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);const answer=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(answer.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}
assert.equal(qs.filter(q=>q.type==='numerical').length,refs.length);assert.equal(refs.length,50);
// Payoff is nonnegative for a long option; premium/funding can make its profit negative.
for(const ST of [0,80,100,105,108,108.4,115,120,1000]){const call=Math.max(ST-100,0),put=Math.max(100-ST,0);assert.ok(call>=0&&put>=0);near(call-put,ST-100);near(200*(call-8*1.05),200*call-1680);}
near(200*(15-8*1.05),1320);near(100*(20-6*1.05),1370);near(100-6*1.05,93.7);near(100+8*1.05+1400/200,115.4);
near(100/1.05-10,85.2380952381);assert.ok(100/1.05-10<90);near(100-90/.95,5.2631578947);assert.ok(100-90/.95<10);
for(const D of [.95,1,1.05]){const B=100,K=100;assert.ok(Math.max(0,B-K*D)<=B);assert.ok(Math.max(0,K*D-B)<=K*D);}assert.ok(100*1.05>100);
// Underpriced-call lower-bound trade has nonnegative statewise cash, plus separately invested surplus.
for(const ST of [0,50,80,100,120,1000]){const trade=Math.max(ST-100,0)+100-ST;assert.ok(trade>=0);near(trade,Math.max(100-ST,0));}
near(2/.95,2.1052631579);
// Both protective/fiduciary portfolios and all synthetic rearrangements match statewise.
for(const ST of [0,80,100,105,120,1000]){const K=100,C=Math.max(ST-K,0),P=Math.max(K-ST,0);near(ST+P,C+K);near(ST+P,Math.max(ST,K));near(C-P,ST-K);near(C+K-ST,P);near(ST+P-K,C);near(ST-C,K-P);near(C+K-P,ST);}
for(const C of [12,14]){const P=8,S=100,K=100,D=.95,cheapCall=C<13,gap=Math.abs((S+P)-(C+K*D));near(gap,1);for(const ST of [0,80,100,120,1000]){const protective=ST+Math.max(K-ST,0),fiduciary=Math.max(ST-K,0)+K;near((cheapCall?fiduciary-protective:protective-fiduciary),0);}}
near(10+95-(100-2),7);near(10-7+95,98);near((12.8-8)/.96+105,110);near(1.2*.98-1.22*.95,.017);near(100000*.017,1700);near(8+100-(13+95),0);
// General two-state replication is checked against risk-neutral and state-price values.
function price(S,u,d,a,Hu,Hd){assert.ok(d<a&&a<u);const Su=S*u,Sd=S*d,delta=(Hu-Hd)/(Su-Sd),bank=(Hd-delta*Sd)/a,p=(a-d)/(u-d),replica=delta*S+bank,rn=(p*Hu+(1-p)*Hd)/a;near(delta*Su+bank*a,Hu,1e-7);near(delta*Sd+bank*a,Hd,1e-7);near(replica,rn,1e-7);near(p/a+(1-p)/a,1/a);near((p*Su+(1-p)*Sd)/a,S,1e-7);return{delta,bank,p,value:replica};}
const call=price(110,1.2,.8,1.04,17,0),put=price(110,1.2,.8,1.04,0,27),digital=price(110,1.2,.8,1.04,100,0);
near(call.value,9.8076923077);near(put.value,10.3846153846);near(call.value-put.value,110-115/1.04);near(digital.value,57.6923076923);assert.ok(digital.delta>1);
for(const a of [.9,.98,1,1.04,1.1]){price(110,1.2,.8,a,17,0);price(110,1.2,.8,a,0,27);price(110,1.2,.8,a,5,5);}
near(.8*17/call.value-1,.3866666667);near((.8*132+.2*88)/110-1,.12);assert.ok(Math.abs((.8*17)/1.04-call.value)>1);
// Option-driver comparative statics in the same valid one-step model.
const model=(S,K,u=1.2,d=.8,a=1.04)=>({c:price(S,u,d,a,Math.max(S*u-K,0),Math.max(S*d-K,0)).value,p:price(S,u,d,a,Math.max(K-S*u,0),Math.max(K-S*d,0)).value});
assert.ok(model(115,115).c>=model(110,115).c&&model(115,115).p<=model(110,115).p);
assert.ok(model(110,120).c<=model(110,115).c&&model(110,120).p>=model(110,115).p);
assert.ok(model(110,115,1.3,.7).c>call.value&&model(110,115,1.3,.7).p>put.value);
assert.ok(model(110,115,1.2,.8,1.08).c>=call.value&&model(110,115,1.2,.8,1.08).p<=put.value);
// Invalid input probabilities are rejected, not clamped; exact offending label is maintained.
const invalidP=(1.04-.8)/(1.02-.8);near(invalidP,1.0909090909);assert.ok(invalidP>1);assert.throws(()=>price(110,1.02,.8,1.04,0,0));
near(110*1.04-110*1.02,2.2);near(110*1.04-110*.8,26.4);assert.ok(qs.find(q=>q.id==='d10-q17').question.includes('1.090909'));
// Known fixed dividend paid immediately before terminal European exercise belongs in stock replication.
const S=110,Su=122,Sd=78,h=10,a=1.04,Hu=7,Hd=0,delta=(Hu-Hd)/(Su-Sd),bank=(Hd-delta*(Sd+h))/a,weight=(a*S-(Sd+h))/(Su-Sd);
near(weight,.6);near(delta*(Su+h)+bank*a,7);near(delta*(Sd+h)+bank*a,0);near(delta*S+bank,4.0384615385);near((weight*Hu+(1-weight)*Hd)/a,delta*S+bank);
// A two-exercise-date right takes max, never sum; European continuation remains below immediate intrinsic here.
const deep=price(10,1.2,.8,1.05,88,92);near(deep.value,85.2380952381);near(Math.max(90,deep.value),90);
for(const m of mods){for(const f of m.formulas){for(const k of ['name','vars','example','trap'])assert.equal(f[k].split('|').length,2,f.id+'/'+k);const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));assert.ok(m.outcomes.every(o=>o.pdfPage===24));}
assert.ok(mods[0].sections.find(s=>s.id==='d08-ratesincome').text.includes('ownership/storage'));
assert.ok(mods[1].sections.find(s=>s.id==='d09-forward').text.includes('standalone long'));
const inv=JSON.parse(read('curriculum/derivatives-source-map-2027.json'));assert.equal(inv.modules.filter(m=>m.lesson).length,10);assert.equal(inv.modules.reduce((s,m)=>s+m.outcomeCount,0),22);assert.ok(inv.modules.every(m=>m.development==='developed-and-internally-mapped'));assert.ok(inv.corrections.some(x=>x.key==='parity-caption-applied'));assert.ok(inv.corrections.some(x=>x.key==='binomial-reference-applied'));
console.log('PASS50 numerical answers;option payoffs/funding/bounds,European negative residuals,statewise parity and synthetic signs,dated/FX/dividend scaling,two-state replication/RN/state-price equivalence,driver comparative statics,invalid weight rejection,dividend-inclusive hedges and two-date exercise limits;10/10 dedicated Derivatives modules internally mapped,not independent academic validation.');
