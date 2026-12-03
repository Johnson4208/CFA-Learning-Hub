const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/alternative-features-structures.js','curriculum/alternative-performance-returns.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,a+' != '+b),irr=(60+Math.sqrt(27600))/200-1;
const refs=[
 ['alt1-q06',Math.min(30,.1*100),10],['alt1-q07',Math.max(0,1.5+2-2),1.5],['alt1-q10',4/10*100,40],['alt1-q11',120-4-.01*(120-4),114.84],['alt1-q18',100-40,60],['alt1-q20',.02*100,2],['alt1-q21',2-.4,1.6],['alt1-q22',2-.5,1.5],
 ['alt2-q01',(45+75)/100,1.2],['alt2-q02',45/100,.45],['alt2-q03',75/100,.75],['alt2-q04',(45+75*.8)/100,1.05],['alt2-q05',(Math.sqrt(144/100)-1)*100,20],['alt2-q06',irr*100,13.0662386292],['alt2-q07',(110/100*(144/160)-1)*100,-1],['alt2-q13',120*.02,2.4],['alt2-q14',(120-100)*.2,4],['alt2-q15',(120-2.4-4)/100*100-100,13.6],['alt2-q16',(120-2.4-100)*.2,3.52],['alt2-q17',((120-2.4-3.52)/100-1)*100,14.08],['alt2-q18',.2*(115-108),1.4],['alt2-q19',.2*(115-100),3],['alt2-q20',.2*(117.6-Math.max(105,100*1.08)),1.92],['alt2-q21',((120-2.4-1.92)/100-1)*100,15.68],['alt2-q22',.2*(125-116),1.8],['alt2-q23',.2*8/(1-.2),2],['alt2-q24',2+.2*10,4],['alt2-q25',Math.min(109-100-8,2),1],['alt2-q26',12-.2*Math.max(0,160+40-200),12],['alt2-q27',(200*(-.1)-100*.05)/100*100,-25],['alt2-q28',(121/105-1)*100,15.2380952381],['alt2-q29',Math.max(2,3),3]
];
for(const[id,result,expected]of refs){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);const s=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(s.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}
assert.equal(refs.length,32);assert.equal(qs.filter(q=>q.type==='numerical').length,refs.length);
// Unfunded capital is not residualNAV; a simple within-commitment contribution changes the obligation.
for(const [commit,paid,nav]of[[100,40,35],[5,2,1.8],[100,0,100],[100,100,50]]){const u=commit-paid;assert.ok(u>=0);near(u+paid,commit);if(nav!==paid)assert.notEqual(u,commit-nav);}
near(100-40-10,50);near(2-.4,1.6);near((120-4)*(1-.01),114.84);
// Aggregate-horizon coverage is insufficient if a distribution arrives after an earlier call.
const events=[{out:10,inside:0},{out:0,inside:10}];let cash=2,peak=0;
for(const e of events){cash+=e.inside-e.out;peak=Math.max(peak,-cash);}
near(Math.max(0,10-2-10),0);near(peak,8);assert.ok(peak>0);
// LP net multiples reconcile received and residual value, including in-kind at a stipulated value.
const P=100,D=45,R=75;near(D/P+R/P,(D+R)/P);near((D+R*.8)/P,1.05);near((45+75)/100,1.2);assert.notEqual((45+75)/150,1.2);
near((30+15)/100,.45); // cash30 plus in-kind15 at defined reporting value.
near(120/100-1,.2);near(Math.sqrt(120/100)-1,.095445115);assert.notEqual(120/100-1,Math.sqrt(120/100)-1);
// Dated IRR uses every contribution/distribution; TWR isolates external-flow timing.
near(-100+60/(1+irr)+60/(1+irr)**2,0);near(1.1*.9-1,-.01);
assert.notEqual((144-100-50)/100,1.1*.9-1);
// Same fees headline, different bases/order: conserve grossNAV through all fees.
const MF=.02*120,Iind=.2*(120-100),Ipost=.2*(120-MF-100);
near(MF,2.4);near(Iind,4);near(Ipost,3.52);near(120-MF-Iind,113.6);near(120-MF-Ipost,114.08);assert.notEqual(.02*100,MF);
for(const V of [80,100,107,108,115,120,130]){
 const feeHard=.2*Math.max(0,V-108),feeSoft=V>108?.2*Math.max(0,V-100):0;
 assert.ok(feeHard>=0&&feeSoft>=0);if(V>108)assert.ok(feeSoft>feeHard);else near(feeSoft,0);
}
near(.2*(117.6-Math.max(105,108)),1.92);near(.2*(117.6-Math.max(115,108)),.52);
near(.2*Math.max(0,117.6-Math.max(125,100)),0);
// Official December2026 errata anchor is independently recomputed, not reproduced as a teaching question.
const opening=583.1,gross=642,mf=.02*gross,post=gross-mf,hurdle=opening*1.04,threshold=Math.max(610,hurdle),incentive=.2*Math.max(0,post-threshold),net=post-incentive;
near(mf,12.84);near(post,629.16);near(hurdle,606.424);near(threshold,610);near(incentive,3.832);near(net,625.328);near((net/opening-1)*100,7.2419825073);
assert.notEqual(threshold,610*1.04);
// Three-year post-incentive HWM: no fee on loss recovery, no reset just because value falls.
let hwm=100;const fees=[],nets=[],marks=[];
for(const V of[120,110,125]){const fee=.2*Math.max(0,V-hwm),n=V-fee;hwm=Math.max(hwm,n);fees.push(fee);nets.push(n);marks.push(hwm);}
[4,0,1.8].forEach((v,i)=>near(fees[i],v));[116,110,123.2].forEach((v,i)=>near(nets[i],v));[116,116,123.2].forEach((v,i)=>near(marks[i],v));
// Explicit100%GP catch-up, not a universalLPA rule: cap every tier by available cash.
function waterfall(proceeds){let left=proceeds,lp=Math.min(100,left),gp=0;left-=lp;const pref=Math.min(8,left);lp+=pref;left-=pref;const catchup=Math.min(.2*pref/.8,left);gp+=catchup;left-=catchup;if(left>0){lp+=.8*left;gp+=.2*left;}return{lp,gp};}
for(const proc of[0,50,100,105,108,109,110,115,120,200]){const w=waterfall(proc);near(w.lp+w.gp,proc);assert.ok(w.lp>=0&&w.gp>=0);assert.ok(w.gp<=.2*Math.max(0,proc-100)+1e-8);}
near(waterfall(120).lp,116);near(waterfall(120).gp,4);near(waterfall(109).lp,108);near(waterfall(109).gp,1);
near(.2*Math.max(0,20-8),2.4);assert.notEqual(2.4,waterfall(120).gp);
// Two-deal carry/clawback reconciliation conserves lifetime proceeds while exposing recovery risk.
const proceeds=160+40,totalCapital=200,earlyCarry=.2*(160-100),target=.2*Math.max(0,proceeds-totalCapital),owed=Math.max(0,earlyCarry-target);
near(earlyCarry,12);near(target,0);near(owed,12);near(148+40+owed,200);near(earlyCarry-owed,0);
// Timing can improve lineIRR while funding costs reduce the LP's wealth/multiple.
const directIRR=Math.sqrt(121/100)-1,lineIRR=121/105-1;
near(directIRR,.1);near(lineIRR,.1523809524);assert.ok(lineIRR>directIRR);assert.ok(121-105<121-100);assert.ok(121/105<121/100);
const losingDirect=Math.sqrt(90/100)-1,losingLine=90/105-1;assert.ok(losingLine<losingDirect);
// Performing-debt leverage magnifies gains/losses without asserting a default/limited-liability model.
near((200*.1-100*.05)/100,.15);near((200*(-.1)-100*.05)/100,-.25);
for(const m of mods){
 assert.equal(m.course,'alternatives');assert.ok(m.outcomes.every(o=>o.pdfPage===25));assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const f of m.formulas){for(const k of['name','vars','example','trap'])assert.equal(f[k].split('|').length,2);const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!h.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(h));}
}
assert.ok(mods[0].concepts.some(x=>x.id==='alt1-llc'));assert.ok(mods[0].concepts.some(x=>x.id==='alt1-trust'));assert.ok(mods[0].formulas.find(x=>x.id==='alt1-gap').trap.includes('peak cumulative'));
assert.ok(mods[1].sections.find(x=>x.id==='alt2-multiples').text.includes('one initial contribution'));assert.ok(mods[1].formulas.find(x=>x.id==='alt2-dpi').vars.includes('in-kind'));
const inv=JSON.parse(read('curriculum/alternatives-source-map-2027.json'));assert.equal(inv.modules.length,7);assert.deepEqual(inv.modules.map(m=>m.outcomeCount),[3,2,3,4,3,3,4]);assert.equal(inv.modules.reduce((s,m)=>s+m.outcomeCount,0),22);assert.equal(inv.modules.filter(m=>m.lesson).length,7);assert.equal(inv.modules.filter(m=>m.lesson).reduce((s,m)=>s+m.outcomeCount,0),22);assert.deepEqual(inv.modules[3].outcomePages,[25,25,26,26]);
console.log('PASS32 numerical answers;commitment/cash timing,fee-layer conservation,DPI/RVPI/TVPI/in-kind definitions,datedIRR/TWR,fee-order/hard-soft/HWM,December2026 fee errata,finite100%GPcatch-up/clawback,lineIRR-vs-wealth andperforming-debt leverage;7/7 Alternatives modules and22/22 original outcomes internally mapped.');
