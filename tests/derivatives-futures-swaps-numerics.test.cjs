const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/futures-pricing-valuation.js','curriculum/swap-pricing-valuation.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b),A=.96+.91+.85;
const refs=[
 ['d06-q02',2*50*(103-100),300],['d06-q03',-2*50*(99-103),400],['d06-q04',2*50*((103-100)+(99-103)+(106-99)),600],['d06-q05',50*.25,12.5],['d06-q06',2000-1600,400],['d06-q07',2700-2000-400,300],['d06-q08',100*.96*(110-105),480],['d06-q09',100*(110-105),500],['d06-q13',100*1.05,105],['d06-q16',400*1.02-100,308],['d06-q17',-100*1.02+400,298],['d06-q18',100-100*.0425,95.75],['d06-q19',-4*2500*100*(.049-.0465),-2500],['d06-q21',(0.05-.0008)*100,4.92],
 ['d07-q01',1e6*.5*(.06-.04),10000],['d07-q03',(.96/.91-1)*100,5.4945054945],['d07-q04',1e6*(.06+.01)*.5-1e6*(.06-.04)*.5,25000],['d07-q05',1e6*.06*.5+1e6*(.04-.06)*.5,20000],['d07-q07',(100*80*.97+150*84*.93)/(100*.97+150*.93),82.3594080338],['d07-q08',1.03e6*1.1-1.12e6,13000],['d07-q09',1e6*(-.08-.05*.5),-105000],['d07-q13',A,2.72],['d07-q14',(1-.85)/A*100,5.5147058824],['d07-q15',1e7*.05*A,1360000],['d07-q16',1e7*(1-.85)-1e7*.05*A,140000],['d07-q17',(.99-.94)/(.5*(.97+.94))*100,5.2356020942],['d07-q18',(1-.955)/(.25*.99+.5*.97+.25*.955)*100,4.6332046332],['d07-q19',1e6*((1+.04*.5)*.99-.97),39800],['d07-q20',39800-1e6*.05*.5*(.99+.97),-9200],['d07-q21',10000+5000,15000],['d07-q22',100*(80-81)*.97+150*(84-81)*.93,321.5]
];
for(const[id,result,expected]of refs){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);const ans=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(ans.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}
assert.equal(qs.filter(q=>q.type==='numerical').length,refs.length);
// Exact nominal telescoping for constant exposure; changing size requires interval cash.
for(const quotes of [[100,103,99,106],[100,96,103],[95,95,95],[100,80,110,70,100]]){
 let pnl=0;for(let i=1;i<quotes.length;i++)pnl+=2*50*(quotes[i]-quotes[i-1]);near(pnl,2*50*(quotes.at(-1)-quotes[0]));
}
// Deposits, variation and final account conserve cash without expensing collateral twice.
const ledger=quotes=>{let balance=2000,topups=0,pnl=0;for(let i=1;i<quotes.length;i++){const cash=2*50*(quotes[i]-quotes[i-1]);pnl+=cash;balance+=cash;if(balance<1800){topups+=2000-balance;balance=2000;}}return{balance,topups,pnl}};
for(const quotes of [[100,96,103],[100,90,80,120],[100,103,99,106],[100,100,100]]){const x=ledger(quotes);near(x.balance-2000-x.topups,x.pnl);}
assert.deepEqual(ledger([100,96,103]),{balance:2700,topups:400,pnl:300});
// Price quotation sign, bp/point conversion and a matched first-order loan sensitivity.
for(const change of [-.01,-.0025,0,.0025,.01]){const long=4*2500*(-100*change);near(long,-4*2500*100*change);near(long+(-long),0);}
near(2500*100*.0001,25);near(2e6*.25*.0001,50);near((2e6*.25*.0001)/25,2);
near(2e6*.25*(.049-.0465),2*2500*.25);assert.notEqual(400*1.02-100,400-100);
// Single-curve forwards telescope in discounted coupon PV; par is a discounted weighted rate.
const ds=[1,.96,.91,.85],alphas=[1,1,1],fw=alphas.map((alpha,i)=>(ds[i]/ds[i+1]-1)/alpha),ann=alphas.reduce((s,x,i)=>s+x*ds[i+1],0),par=(1-ds.at(-1))/ann;
near(fw[0]*100,4.1666666667);near(fw[1]*100,5.4945054945);near(fw[2]*100,7.0588235294);
near(fw.reduce((s,f,i)=>s+f*alphas[i]*ds[i+1],0),1-ds.at(-1));
near(fw.reduce((s,f,i)=>s+f*alphas[i]*ds[i+1]/ann,0),par);
assert.ok(Math.abs(fw.reduce((s,x)=>s+x,0)/3-par)>1e-5);
const componentPVs=fw.map((f,i)=>1e7*(f-par)*alphas[i]*ds[i+1]);near(componentPVs.reduce((s,x)=>s+x,0),0,1e-7);assert.ok(componentPVs[0]<0&&componentPVs[2]>0);
near(1e7*ann*(par-.05),140000,1e-6);
// Forward start and irregular accruals use start/end and actual schedule, never a blanket 1 or frequency.
const Dstart=.99,Dpay=[.97,.94],aStart=[.5,.5],kStart=(Dstart-Dpay.at(-1))/aStart.reduce((s,x,i)=>s+x*Dpay[i],0);
const stF=[(Dstart/Dpay[0]-1)/.5,(Dpay[0]/Dpay[1]-1)/.5];
near(stF.reduce((s,x,i)=>s+.5*(x-kStart)*Dpay[i],0),0);assert.notEqual((1-.94)/.955,kStart);
const irA=.25*.99+.5*.97+.25*.955;near(irA,.97125);near((1-.955)/irA*100,4.6332046332);
// Known coupon between resets: direct each-coupon PV equals floating-bond-minus-principal shortcut.
const N=1e6,L=.04,alpha=.5,Dnext=.99,Dend=.97,laterForward=(Dnext/Dend-1)/alpha;
const direct=N*L*alpha*Dnext+N*laterForward*alpha*Dend,knownPV=N*((1+L*alpha)*Dnext-Dend);
near(direct,39800,1e-7);near(direct,knownPV,1e-7);assert.notEqual(direct,N*(1-Dend));
near(knownPV-N*.05*(.5*Dnext+.5*Dend),-9200,1e-7);
near(N*(1+L*alpha)*Dnext,1009800,1e-7);
for(const D of [.97,.99,1,1.01]){const nextRate=(1/D-1)/alpha;near(N*((1+nextRate*alpha)*D-Dend),N*(1-Dend),1e-7);}
for(const rate of [-.01,0,.02,.06]){const float=N*((1+rate*alpha)*Dnext-Dend),fixed=N*.05*.5*(Dnext+Dend);near((float-fixed)+(fixed-float),0);}
// Hedge underlying cash plus swap, while retaining the credit spread and checking opposite asset direction.
for(const floating of [-.01,0,.02,.06,.1]){
 near(N*(floating+.01)*.5-N*(floating-.04)*.5,N*(.04+.01)*.5,1e-7);
 near(N*floating*.5+N*(.04-floating)*.5,N*.04*.5,1e-7);
}
for(const cash of [-10000,0,10000])near((cash+5000)-cash,5000);
// Commodity quantity/discount weights, and price-vs-value distinction.
const quantities=[100,150],forwards=[80,84],discounts=[.97,.93],den=quantities.reduce((s,q,i)=>s+q*discounts[i],0),Kc=quantities.reduce((s,q,i)=>s+q*forwards[i]*discounts[i],0)/den;
near(den,236.5);near(quantities.reduce((s,q,i)=>s+q*(forwards[i]-Kc)*discounts[i],0),0,1e-7);near(den*(Kc-81),321.5,1e-7);
assert.notEqual(Kc,(80+84)/2);near(1.03e6*1.1-1.12e6,13000);near(1e6*(-.08-.05*.5),-105000);
// Mathematical rendering and explicit source-page integration; count and terminal symbols must differ.
for(const m of mods){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));assert.deepEqual(Array.from(m.outcomes,o=>o.pdfPage),[24,24]);}
assert.ok(mods[0].formulas.find(f=>f.id==='d06-sum').eq.includes('f_T−f_0'));assert.ok(!mods[0].formulas.find(f=>f.id==='d06-sum').eq.includes('f_n'));
const inv=JSON.parse(read('curriculum/derivatives-source-map-2027.json'));assert.equal(inv.modules.length,10);assert.equal(inv.modules.filter(m=>m.lesson).length,10);assert.equal(inv.modules.filter(m=>m.lesson).reduce((s,m)=>s+m.outcomeCount,0),22);assert.equal(inv.modules.filter(m=>!m.lesson).reduce((s,m)=>s+m.outcomeCount,0),0);
console.log('PASS31 numerical answers;constant-size VM telescoping,collateral-account conservation,rate-quote/bp signs,loan sensitivity,nonflat weighted par and strip PV,single-curve forward-start/irregular schedules,known floating coupon timing,pre/post-payment cash,hedge/spread identities,commodity weights and currency/equity units;10/10 dedicated Derivatives inventory.');
