const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/private-capital-equity-debt.js','curriculum/real-estate-infrastructure.js'])vm.runInContext(read(f),c,{filename:f});
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const variance=.5**2*.2**2+.5**2*.1**2+2*.5*.5*.5*.2*.1;
const dcf=100/1.1+(100+120/.06)/1.1**2,concession=[1,2,3].reduce((s,t)=>s+20/1.1**t,0);
const answers=[
 ['pc-q02',8+2,10],['pc-q03',2/(8+2)*100,20],['pc-q04',.2*15/(15+5)*100,15],
 ['pc-q06',Math.min(6,Math.max(2,.2*6)),2],['pc-q07',3/.5,6],['pc-q09',25*8,200],
 ['pc-q10',25*8-70,130],['pc-q11',(25*8-70)/60,2.166667],['pc-q14',100*1.1**2,121],
 ['pc-q15',18/6,3],['pc-q16',.1*.4*100,4],['pc-q22',Math.sqrt(variance)*100,13.228757],
 ['ri-q03',1000-100+50,950],['ri-q04',1000-100+50-350,600],['ri-q07',600-120-300,180],
 ['ri-q08',600/.06,10000],['ri-q09',(1-(600/.075)/(600/.06))*100,20],['ri-q10',60/80*100,75],
 ['ri-q11',600/400,1.5],['ri-q12',Math.max(0,60-.65*80),8],['ri-q13',dcf,1826.446281],
 ['ri-q18',1e6*3/1e6,3],['ri-q20',150-50-10-20,70],['ri-q23',concession,49.737040]
];
for(const[id,result,expected]of answers){
 near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);assert.equal(q.type,'numerical');
 const en=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(en),expected,1e-5);
 assert.ok(q.explanation.includes('Numerical enrichment for a descriptive outcome'),id);
}
assert.equal(qs.filter(q=>q.type==='numerical').length,answers.length);
// Capitalization-table conservation, absent options, preferences, conversions or secondary sales.
for(const [pre,money]of[[8,2],[15,5],[1,1],[100,0]]){
 const price=pre/100,oldShares=100,newShares=money/price,total=oldShares+newShares;
 near(newShares/total,money/(pre+money));near(oldShares/total+newShares/total,1);
 near(oldShares/total*(pre+money),pre);
}
near(.2*15/20,.15);near(3/.5,6);assert.ok(!Number.isFinite(3/0));
// A single 1x nonparticipating preference: choose preference OR conversion, not both.
function preferred(net,capital,stake){return Math.min(net,Math.max(capital,stake*net));}
for(const net of[0,1,2,3,6,10,15,100]){
 const p=preferred(net,2,.2),common=net-p;near(p+common,net);assert.ok(p>=0&&common>=0);
 if(net<2)near(p,net);else if(net<=10)near(p,2);else near(p,.2*net);
}
near(preferred(6,2,.2),2);near(preferred(15,2,.2),3);assert.notEqual(preferred(6,2,.2),2+.2*(6-2));
// LBO: economic EV growth and actual debt paydown reconcile, without calling EBITDA free cash.
const entryEV=20*8,entryDebt=100,entryEquity=entryEV-entryDebt,exitEV=25*8,exitDebt=70,exitEquity=exitEV-exitDebt;
near(entryEquity,60);near(exitEquity,130);near(exitEquity-entryEquity,(exitEV-entryEV)+(entryDebt-exitDebt));
near(25*6-exitDebt,80);near((25*6-exitDebt)/entryEquity,4/3);assert.ok(80<130);
// Specified net liquidation proceeds are allocated in priority order, after every external cost.
function recovery(net){const senior=Math.min(50,net),mezz=Math.min(30,net-senior),equity=net-senior-mezz;return{senior,mezz,equity};}
for(const net of[0,10,40,50,60,70,80,100]){const x=recovery(net);near(x.senior+x.mezz+x.equity,net);assert.ok(Object.values(x).every(v=>v>=0));}
assert.deepEqual(recovery(70),{senior:50,mezz:20,equity:0});assert.deepEqual(recovery(40),{senior:40,mezz:0,equity:0});
// Annual PIK grows a claim with zero cash interest; a distressed purchase uses its actual price.
let claim=100;for(let y=0;y<2;y++)claim+=claim*.1;near(claim,121);near((75-60)/60,.25);
near(100*(.11-.08),3);near(18/8,2.25);near(18/11,1.6363636364);
const full=100,recoveredOnDefault=60;near(.9*0+.1*(full-recoveredOnDefault),4);
// Distinct labels do not erase covariance; positive covariance increases portfolio variance.
near(variance,.0175);near(Math.sqrt(.25*.04+.25*.01+2*.5*.5*1*.2*.1),.15);
assert.ok(Math.sqrt(variance)<.15);near(Math.max(0,3+9-10),2);
// Rent, operating cash, capex and financing must reconcile rather than all being called NOI.
const egi=1000-100+50,noi=egi-350,equityCash=noi-120-300;near(egi,950);near(noi,600);near(equityCash,180);
near(egi,350+120+300+equityCash);assert.notEqual(noi,equityCash);
// Cap-rate risk and leverage: unchanged NOI can halve equity while asset value falls 20%.
const base=600/.06,stress=600/.075;near(base,10000);near(stress,8000);near(stress/base-1,-.2);
near((stress-6000)/(base-6000)-1,-.5);
for(const cap of[.03,.04,.06,.08,.12]){const value=600/cap;near(value*cap,600);assert.ok(value>0);}
// Terminal sale uses forward NOI, is included once at the sale date, and sale costs reduce it.
near(dcf,1826.4462809917);near(120/.06*.98,1960);near(100/1.1+(100+1960)/1.1**2,1793.3884297521);
assert.notEqual(dcf,(100+2000)/1.1+100/1.1**2);
near(60/100,.6);near(60/80,.75);near(.65*80,52);near(60-52,8);
for(const value of[40,80,100,120]){const borrowing=.65*value,gap=Math.max(0,60-borrowing);assert.ok(gap>=0);near(borrowing+gap,Math.max(60,borrowing));}
// Revenue is not profit; a reduction of availability entitlement is not a traffic loss.
near(1e6*3,3e6);near(100-12,88);assert.ok(88<100);
const cfads=150-50-10-20;near(cfads,70);near(cfads/50,1.4);near(cfads-50-5,15);near(150,50+10+20+50+5+15);
// A finite concession is a dated annuity, not an unowned perpetuity; handback work costs cash.
near(concession,20*(1-1/1.1**3)/.1);near(concession,49.7370398197);
near(concession-10/1.1**3,42.2238918107);assert.ok(concession<20/.1);
for(const m of mods){
 assert.equal(m.course,'alternatives');assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const f of m.formulas){const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!h.includes('frac('),f.id);}
}
assert.deepEqual(Array.from(mods[0].outcomes.map(o=>o.pdfPage)),[25,25,25]);
assert.deepEqual(Array.from(mods[1].outcomes.map(o=>o.pdfPage)),[25,25,26,26]);
const inv=JSON.parse(read('curriculum/alternatives-source-map-2027.json'));
assert.equal(inv.modules.filter(m=>m.lesson).length,7);assert.equal(inv.modules.filter(m=>m.lesson).reduce((s,m)=>s+m.outcomeCount,0),22);
console.log('PASS 24 numeric answers; capitalization/dilution/preference conservation, EV/debt bridge, senior recovery, PIK/credit loss, covariance, NOI/cash reconciliation, cap rates/equity stress, dated DCF/sale costs, refinancing, PPP cash and finite-concession/handback checks.');
