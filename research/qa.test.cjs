/* Run from repository root: node research/qa.test.cjs. Mock render and data checks; not real-browser QA. */
'use strict';
const fs=require('node:fs');
function audit(dataSource,jsSource,catalog,index,formulaSource){
 let assertions=0;const check=(v,label)=>{if(!v)throw Error(label);assertions++;};const eq=(a,b,label)=>check(a===b,label+" "+a+" != "+b);const near=(a,b,label)=>check(Math.abs(a-b)<1e-7,label);
 const D=JSON.parse(dataSource.trim().replace(/^window\.CFA_RESEARCH_DATA=/,"").replace(/;$/,""));const ids=new Set(D.topics.map(x=>x.id));const cats=new Set(D.categories.map(x=>x[0]));
 eq(ids.size,D.topics.length,"unique IDs");eq(ids.size,196,"topic baseline");eq(cats.size,10,"categories");
 const fields=["title","summary","mechanism","variables","evidence","application","criticism"];
 const sources=new Set();let refs=0,links=0,mapped=0;const url=s=>{check(typeof s==="string"&&/^https:\/\/[^/\s]+\.[^/\s]+/.test(s),"HTTPS source "+s);sources.add(s);};
 for(const x of D.topics){check(cats.has(x.cat),"category "+x.id);for(const k of fields){const parts=x[k].split("|");eq(parts.length,2,x.id+" "+k);check(parts.every(p=>p.trim()),"nonempty "+x.id+" "+k);}url(x.url);check(x.references.length>0,"supplement "+x.id);const unique=new Set();for(const r of x.references){url(r.url);check(!unique.has(r.url),"duplicate "+x.id);unique.add(r.url);check(r.title&&r.type,"reference metadata");refs++;}check(x.related?.length>0,"nonempty related "+x.id);eq(new Set(x.related).size,x.related.length,"unique related "+x.id);for(const id of x.related)check(ids.has(id)&&id!==x.id,"related "+id);}
 const protocolTopics=D.topics.filter(t=>t.evidence.includes("Research protocol:"));eq(protocolTopics.length,24,"empirical research protocol coverage");for(const t of protocolTopics){const p=t.evidence.split("|");check(p[0].split("Research protocol:").length===2&&p[1].split("Quy trình nghiên cứu:").length===2,"one localized protocol "+t.id);check(p[0].split("Research protocol:")[1].trim().length>150&&p[1].split("Quy trình nghiên cứu:")[1].trim().length>150,"substantive methodology "+t.id);}
 const caseIds=new Set(),caseTopics=new Set();eq(D.realCases.length,8,"real-world case count");
 for(const c of D.realCases){check(!caseIds.has(c.id),"unique case "+c.id);caseIds.add(c.id);check(c.topics.length>=3&&new Set(c.topics).size===c.topics.length,"connected case "+c.id);for(const id of c.topics){check(ids.has(id),"case topic "+id);caseTopics.add(id)}for(const k of ["title","facts","analysis","example","question","answer"]){const p=c[k].split("|");eq(p.length,2,c.id+" "+k);check(p.every(v=>v.trim()),c.id+" bilingual "+k)}check(c.period&&c.sourceTitle&&/^https:\/\//.test(c.url),"case metadata "+c.id);}
 const pairKeys=new Set();eq(D.crossTheory.length,24,"curated comparison baseline");
 for(const p of D.crossTheory){const k=[p.a,p.b].sort().join(":");check(ids.has(p.a)&&ids.has(p.b)&&p.a!==p.b&&!pairKeys.has(k),"valid comparison "+k);pairKeys.add(k);for(const field of ["title","mechanism","diagnostic"]){const parts=p[field].split("|");eq(parts.length,2,k+" "+field);check(parts.every(v=>v.trim()),k+" nonempty "+field);}check(D.topics.find(t=>t.id===p.a).related.includes(p.b)&&D.topics.find(t=>t.id===p.b).related.includes(p.a),k+" bidirectional links");}
 const years=new Set(D.prizes.map(x=>x.year));eq(years.size,58,"award count");for(let y=1969;y<=2026;y++)check(years.has(y),"award "+y);for(const p of D.prizes){url(p.url);for(const id of new Set([p.topic,...p.relatedTopics||[]])){check(ids.has(id),"award topic "+id);links++;}}
 for(const c of D.realCases){url(c.url);check(/Hypothetical:|Separate synthetic/.test(c.example.split("|")[0]),"explicit synthetic case data "+c.id)}
 const diagnostics=D.topics.filter(t=>t.criticism.includes("Diagnostic:"));eq(diagnostics.length,34,"model limitation diagnostics");for(const t of diagnostics)check(t.criticism.split("|")[1].includes("Chẩn đoán:"),"localized limitation "+t.id);
 check(D.sourceAudit.reachable+D.sourceAudit.restricted+D.sourceAudit.network+D.sourceAudit.notFound===D.sourceAudit.total,"historical source snapshot accounting");
 const window={CFA_RESEARCH_DATA:D}; new Function("window",formulaSource)(window);const formulaIds=Object.keys(window.CFA_RESEARCH_LATEX);eq(formulaIds.length,ids.size,"formula registry coverage");for(const id of formulaIds)check(ids.has(id)&&typeof window.CFA_RESEARCH_LATEX[id]==="string"&&(window.CFA_RESEARCH_LATEX[id].trim()||["coase","commons","framing","subgame-perfect"].includes(id))&&D.topics.find(t=>t.id===id).formula.trim(),"formula mapping "+id);let stored="[]",navigated=[],mode=[];window.switchTab=x=>navigated.push(x);window.setQuizMode=x=>mode.push(x);
 const storage={getItem:()=>stored,setItem:(k,v)=>{eq(k,"cfa_research_saved_v1","storage key");stored=v}};
 // Minimal dialog lifecycle mock: markup assertions only; real focus, layout and events are tested in Chromium.
 let attached=null;
 const stub=()=>({dataset:{},scrollTop:0,scrollLeft:0,setAttribute(){},focus(){},textContent:""});
 const doc={activeElement:null,createElement(tag){check(tag==="dialog","mock dialog element");const listeners={};const body=stub(),save=stub();return {className:"",dataset:{},innerHTML:"",open:false,setAttribute(){},addEventListener(type,fn){listeners[type]=fn},showModal(){this.open=true},close(){if(!this.open)return;this.open=false;listeners.close?.()},remove(){if(attached===this)attached=null},querySelector(sel){return sel===".er-paper-body"?body:sel==="[data-save]"?save:null},querySelectorAll(){return []}}}};
 const expose="window.CFA_ECONOMIC_RESEARCH={render};";check(jsSource.includes(expose),"export");
 new Function("window","localStorage","document",jsSource.replace(expose,"window.CFA_ECONOMIC_RESEARCH={render,details,model,macroSpecs,macroState,normalize,match,caseMap,S,prizeView,selectTopic,selectCategory,toggleSave,closeTheoryModal,conceptualFormula,crossTheoryCards};"))(window,storage,doc);
 const api=window.CFA_ECONOMIC_RESEARCH,host={innerHTML:"",contains:()=>false,appendChild(el){attached=el},querySelector(sel){return attached?.open&&sel==="."+attached.className+"[open]"?attached:null},querySelectorAll(){return []}};
 const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const local=(s,lang)=>s.split("|")[lang==="vi"?1:0];
 const browseCount=()=>[...host.innerHTML.matchAll(/class="er-card er-result" data-topic="([^"]+)"/g)].map(m=>m[1]);api.render(host,'en');eq(browseCount().length,196,'all topics on first entry');eq(new Set(browseCount()).size,196,'unique initial topics');eq(api.S.id,'','no initial topic');check(!host.innerHTML.includes('er-side-stack'),'no duplicate right rail');check(host.innerHTML.includes('data-mode="compare"'),'compare retained');check(!host.innerHTML.includes('data-quiz'),'case action only on mapped article');check(host.innerHTML.includes('er-browse')&&!host.innerHTML.includes('data-save='),'initial chooser');api.selectCategory('micro');eq(api.S.id,'','category must not auto-open');eq(browseCount().length,D.topics.filter(x=>x.cat==='micro').length,'category result count');api.S.query='prospect theory';api.selectCategory('all');eq(api.S.query,'','all topics clears search');eq(browseCount().length,196,'all topics after filtering');api.selectTopic('prospect');check(attached?.open&&attached.innerHTML.includes('data-save="prospect"'),'explicit topic opens dialog');check(attached.innerHTML.includes('data-case-target="northriver-vytaleaf"'),'contextual case retained');api.selectTopic('solow');check(attached?.open&&attached.innerHTML.includes('data-save="solow"'),'related topic replaces dialog content');api.closeTheoryModal();eq(attached,null,'close removes dialog');eq(api.S.id,'','close clears selection');api.render(host,'vi');api.selectTopic('prospect');check(attached.innerHTML.includes('Lý thuyết triển vọng'),'Vietnamese modal');api.render(host,'en',true);eq(api.S.id,'','reentry resets selection');check(host.innerHTML.includes('er-browse'),'reentry chooser');eq(browseCount().length,196,'all topics on reentry');
 let renderCount=0;
 for(const lang of ["en","vi"]){api.render(host,lang);
  for(const x of D.topics){
   for(const [tab,field] of [["overview","summary"],["model","variables"],["evidence","evidence"],["application","application"],["criticism","criticism"]]){
    api.S.tab=tab;const html=api.details(x);check(html.includes(esc(local(x[field],lang))),x.id+" "+lang+" "+tab);renderCount++;
    if(tab==="model"){const latex=window.CFA_RESEARCH_LATEX[x.id];const f=latex?x.formula:(api.conceptualFormula[x.id]||x.formula);const p=f.split('|');check(html.includes(esc(latex?f:lang==='vi'?(p[1]||p[0]):p[0])),"complete formula fallback "+x.id+" "+lang);}
   }
   api.S.tab="source";const html=api.details(x);check(html.includes(esc(x.url)),"main source "+x.id);for(const r of x.references)check(html.includes(esc(r.url)),"supplement render "+x.id);renderCount++;
   api.S.tab="related";const related=api.details(x);for(const id of x.related||[])if(id!==x.id)check(related.includes('data-topic="'+id+'"'),"crosslink render "+x.id+" "+id);renderCount++;
  }
  api.S.query="";check(api.prizeView().includes("2026")&&api.prizeView().includes("1969"),"Nobel render "+lang);
 }
 for(const lang of ["en","vi"]){api.render(host,lang);for(const p of D.crossTheory){for(const [a,b] of [[p.a,p.b],[p.b,p.a]]){const html=api.crossTheoryCards(a,b);for(const k of ["title","mechanism","diagnostic"])check(html.includes(esc(local(p[k],lang))),"comparison "+a+" "+b+" "+lang+" "+k);api.S.tab="related";const related=api.details(D.topics.find(t=>t.id===a));check(related.includes('data-cross-theory="'+p.a+':'+p.b+'"')&&related.includes('data-topic="'+b+'"'),"related contrast "+a+" "+b+" "+lang);}}}
 api.render(host,"en");check(!api.crossTheoryCards("solow","solow").includes("data-cross-theory"),"same theory fallback");
 for(const lang of ["en","vi"]){api.render(host,lang);for(const c of D.realCases){for(const id of c.topics){api.S.tab="application";const html=api.details(D.topics.find(t=>t.id===id));check(html.includes('data-real-case="'+c.id+'"')&&html.includes(esc(c.url)),"case render "+c.id+" "+id+" "+lang);for(const k of ["title","facts","analysis","example","question","answer"])check(html.includes(esc(local(c[k],lang))),"case field "+c.id+" "+k+" "+lang);for(const other of c.topics.filter(t=>t!==id))check(html.includes('data-topic="'+other+'"'),"case theory link "+other);}}}
 api.render(host,"en");
 eq(api.normalize(" Kinh tế Vĩ Mô Đ "),"kinh te vi mo d","Vietnamese search");api.S.query="ly thuyet trien vong";check(api.match(D.topics.find(x=>x.id==="prospect")),"accent-insensitive query");api.S.query="";
 api.selectTopic("prospect");api.toggleSave("prospect");check(JSON.parse(stored).includes("prospect"),"save topic");api.closeTheoryModal();api.selectCategory("saved");eq(browseCount().length,1,"saved chooser");api.selectTopic("prospect");api.toggleSave("prospect");eq(JSON.parse(stored).length,0,"unsave");check(attached?.open,"unsave does not dismiss article");api.closeTheoryModal();eq(api.S.id,"","empty reading list selection");eq(browseCount().length,0,"empty reading list after close");
 api.selectCategory("all");api.selectTopic("prospect");host.onclick({target:{closest:()=>({dataset:{},hasAttribute:x=>x==="data-quiz"})}});eq(mode[0],"decision","decision mode");eq(navigated[0],"quiz","quiz route");
 for(const [title,[id]] of Object.entries(api.caseMap)){check(catalog.includes("'"+id+"'")&&catalog.includes("'"+title+"'"),"case mapping "+id);}
 for(const x of D.topics)if(x.decision){check(Object.prototype.hasOwnProperty.call(api.caseMap,x.decision),"mapped "+x.id);mapped++;}
 let samples=0;for(const [id,spec] of Object.entries(api.macroSpecs)){check(ids.has(id),"model topic "+id);for(let mask=0;mask<2**spec.fields.length;mask++){const v=Object.fromEntries(spec.fields.map((f,i)=>[f[0],f[(mask>>i)&1?3:2]]));check(spec.calc(v).every(x=>Number.isFinite(x[1])),"model corner "+id);samples++;}check(spec.calc(api.macroState[id]).every(x=>Number.isFinite(x[1])),"model defaults "+id);}
 // Independent benchmark cases from the written examples (option prices use a numerical CDF tolerance).
 const expected={
 monopoly:[40,60,80,800],"arch-garch":[Math.sqrt(.000177)*100,Math.sqrt(.00004)*100,.95],"instrumental-variables":[4,40,10],
 "difference-in-differences":[110,10],"carbon-tax":[45000,5000,2000],"frisch-tinbergen":[2.16,21.76,25],"harrod-domar":[4,30],
 "aghion-howitt":[5.4696467038,6,25.9181779318],cip:[154.4117647059,5.4,.4],ppp:[1.5,1.2,3.92156862745],
 "marshall-lerner":[1.3,.6],"absolute-advantage":[.5,.75,.5,1/6],rybczynski:[30,30],gravity:[.512,-48.8],
 "moral-hazard":[30,3],"adverse-selection":[50,50,50],"nash-bargaining":[70,55,45],"repeated-games":[12,8,4,.5],
 "auction-theory":[1,80,20,0],"information-cascades":[1.5,60],"hyperbolic-discounting":[100,79.8,66.5,75.81],
 "loss-aversion":[10,-40,200],anchoring:[120,20],"merton-credit":[24.58884,75.41116,10.28071,1.26571776],
 "term-structure":[5.00970873786],bsm:[10.45058,5.57352,.35,.15],"modigliani-miller":[110,70,85/7,100/11],
 capm:[10.2],"fama-french":[9.8,6.6,.8,-.6],"is-lm":[140,3],"quantity-money":[1.45631067961,2],"taylor-rule":[6]
 };
 eq(Object.keys(expected).length,Object.keys(api.macroSpecs).length,"all numeric models have independent default benchmarks");
 let benchmarkValues=0,invariantChecks=0;
 for(const [id,values] of Object.entries(expected)){const actual=api.macroSpecs[id].calc(api.macroState[id]).map(r=>r[1]);eq(actual.length,values.length,id+" metric count");actual.forEach((value,i)=>{check(Math.abs(value-values[i])<(id==="bsm"||id==="merton-credit"?0.0001:1e-7),id+" default metric "+i+": "+value+" vs "+values[i]);benchmarkValues++})}
 const calc=(id,v)=>api.macroSpecs[id].calc({...api.macroState[id],...v}).map(r=>r[1]);
 const invariant=(ok,label)=>{check(ok,label);invariantChecks++};
 for(const id of ["bsm","merton-credit","is-lm","rybczynski","nash-bargaining","modigliani-miller","instrumental-variables","arch-garch"]){const spec=api.macroSpecs[id];for(let mask=0;mask<2**spec.fields.length;mask++){const v=Object.fromEntries(spec.fields.map((f,i)=>[f[0],f[(mask>>i)&1?3:2]])),a=calc(id,v);
 if(id==="bsm"){const A=v.spot*Math.exp(-v.yield/100*v.time),B=v.strike*Math.exp(-v.rate/100*v.time);invariant(a[0]>=0&&a[1]>=0&&a[0]<=A+1e-8&&a[1]<=B+1e-8&&Math.abs(a[0]-a[1]-A+B)<1e-7,"option bounds and parity")}
 if(id==="merton-credit")invariant(a[0]>=0&&a[1]>=0&&Math.abs(a[0]+a[1]-v.assets)<1e-7&&a[2]>=0&&a[2]<=100,"credit balance and probability");
 if(id==="is-lm")invariant(Math.abs(a[0]-(200+v.isShift-20*a[1]))<1e-7&&Math.abs(a[1]-(.05*a[0]-4-v.lmShift))<1e-7,"IS and LM clearing");
 if(id==="rybczynski")invariant(a[0]>=0&&a[1]>=0&&Math.abs(2*a[0]+a[1]-v.labor)<1e-7&&Math.abs(a[0]+2*a[1]-v.capital)<1e-7,"factor feasibility");
 if(id==="nash-bargaining")invariant(a[1]>=v.outsideA&&a[2]>=v.outsideB&&Math.abs(a[1]+a[2]-v.surplus)<1e-7,"bargaining participation and surplus");
 if(id==="modigliani-miller")invariant(Math.abs(a[0]-a[1]-v.debt)<1e-7&&a[1]>0&&Math.abs(a[3]-v.ru*v.vu/a[0])<1e-7,"MM balance and WACC");
 if(id==="instrumental-variables")invariant(a[1]>0&&Math.abs(a[2]*a[1]/100-a[0])<1e-7,"Wald reconstruction");
 if(id==="arch-garch")invariant(a[0]>0&&a[1]>0&&a[2]<1,"GARCH variance and stationarity");
 }}
 // Additional comparative statics, rather than only finite corner values.
 invariant(calc("is-lm",{isShift:40,lmShift:2})[0]===180&&calc("is-lm",{isShift:40,lmShift:2})[1]===3,"joint policy scenario");
 invariant(calc("adverse-selection",{lowRetention:20})[1]===70,"adverse selection partial participation");
 invariant(calc("repeated-games",{deltaRep:.5})[2]===0,"grim-trigger threshold");
 invariant(calc("moral-hazard",{bonus:30})[1]===0,"weak effort IC");
 invariant(calc("loss-aversion",{gain:200})[1]===0,"subjective break-even");
 invariant(calc("taylor-rule",{inflationRate:2})[0]===3,"Taylor disinflation scenario");
 invariant(calc("carbon-tax",{cut:100})[0]===0,"zero remaining emissions");
 invariant(calc("auction-theory",{bidA:80,rivalBid:80})[0]===0,"explicit tie rule");
 invariant(calc("gravity",{newCost:1.2})[0]===1,"unchanged trade cost");
 invariant(Math.abs(calc("capm",{beta:0})[0]-3)<1e-7,"zero beta benchmark");
 // Batch 65: exercise the actual slider lattice, not just min/max corners.
 let sliderSamples=0, jointSamples=0, stressChecks=0;
 const stress=(ok,label)=>{check(ok,"stress: "+label);stressChecks++};
 const close=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
 const gridValue=(f,j)=>Number((f[2]+j*f[4]).toFixed(10));
 const steps=f=>Math.round((f[3]-f[2])/f[4]);
 let seed=650196;
 const next=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 function verify(id,v,a){
  stress(a.every(Number.isFinite),id+" finite results");
  switch(id){
   case "monopoly": stress(close(a[2],2*a[0])&&close(a[3],(a[1]-v.marginalCost)*a[0]/2)&&a[3]>=0,id+" surplus");break;
   case "carbon-tax": stress(close(a[0]+a[1],v.emissions*v.tax)&&close(a[2],a[1]-v.emissions*v.cut/100*v.cost),id+" liability and cost");break;
   case "difference-in-differences": stress(close(a[0]+a[1],v.ta),id+" counterfactual reconstruction");break;
   case "frisch-tinbergen": {let sum=0;for(let t=0;t<=v.horizon;t++)sum+=v.shock*v.rho**t;stress(close(a[1],sum)&&close(a[2]*(1-v.rho),v.shock),id+" finite and infinite impulse sums");break}
   case "harrod-domar": stress(close((a[0]+v.depRate)*v.capitalOutput,v.saveShare)&&close(a[1]/v.capitalOutput-v.depRate,v.targetGrowth),id+" inverse saving equation");break;
   case "cip": stress(close(a[0]*(1+v.forRate/100),v.spotFx*(1+v.domRate/100))&&close(a[2],a[1]-v.domRate),id+" covered parity");break;
   case "ppp": stress(close(a[0]*a[1],v.marketFx)&&close((1+a[2]/100)*(1+v.forInfl/100),1+v.domInfl/100),id+" quotation and inflation identity");break;
   case "moral-hazard": stress(close(a[0]*(v.highSuccess-v.lowSuccess)/100,v.effortCost)&&close(a[1],(v.bonus-a[0])*(v.highSuccess-v.lowSuccess)/100),id+" incentive threshold");break;
   case "adverse-selection": stress(a[1]>=a[0]-1e-7&&a[1]<=v.highClaim+1e-7&&a[2]>=50&&a[2]<=100,id+" pool bounds");break;
   case "information-cascades": stress(a[1]>0&&a[1]<100&&close(a[1]/(100-a[1]),a[0]),id+" odds-probability conversion");break;
   case "loss-aversion": stress(a[1]<=a[0]+1e-7&&close(a[2]*v.prob,(100-v.prob)*v.lambdaLoss*v.loss),id+" break-even");break;
   case "anchoring": stress(a[0]>=Math.min(v.anchor,v.benchmark)-1e-7&&a[0]<=Math.max(v.anchor,v.benchmark)+1e-7&&close(a[1],a[0]-v.benchmark),id+" convex combination");break;
   case "bsm": {const A=v.spot*Math.exp(-v.yield/100*v.time),B=v.strike*Math.exp(-v.rate/100*v.time),tol=5e-5;stress(a[0]>=Math.max(0,A-B)-tol&&a[1]>=Math.max(0,B-A)-tol&&a[0]<=A+tol&&a[1]<=B+tol&&Math.abs(a[0]-a[1]-A+B)<tol,id+" no-arbitrage bounds");break}
   case "merton-credit": stress(a[0]>=-1e-7&&a[1]>=-1e-7&&close(a[0]+a[1],v.assets)&&a[2]>=0&&a[2]<=100,id+" asset claims");break;
   case "term-structure": stress(close((1+v.one/100)*(1+a[0]/100),(1+v.two/100)**2),id+" compound-return parity");break;
   case "fama-french": stress(close(a[0],v.rf+a[1]+a[2]+a[3]),id+" factor attribution");break;
   case "quantity-money": stress(close((1+a[0]/100)*(1+v.realGrowth/100),(1+v.moneyGrowth/100)*(1+v.velocityGrowth/100)),id+" nominal identity");break;
  }
 }
 for(const [id,spec] of Object.entries(api.macroSpecs)){
  const def=api.macroState[id];
  stress(new Set(spec.fields.map(f=>f[0])).size===spec.fields.length,id+" unique controls");
  for(const f of spec.fields){
   const [key,label,min,max,step,dflt]=f,n=steps(f);
   stress(label.split("|").length===2&&step>0&&max>min&&n>0&&close(gridValue(f,n),max),id+" valid slider "+key);
   stress(dflt>=min&&dflt<=max&&close(gridValue(f,Math.round((dflt-min)/step)),dflt),id+" default on lattice "+key);
   for(let j=0;j<=n;j++){const v={...def,[key]:gridValue(f,j)};verify(id,v,calc(id,v));sliderSamples++}
  }
  for(let j=0;j<128;j++){const v=Object.fromEntries(spec.fields.map(f=>[f[0],gridValue(f,Math.floor(next()*(steps(f)+1)))]));verify(id,v,calc(id,v));jointSamples++}
 }
 // Both custom graph models: check rendered values and finite coordinates over boundary settings.
 let chartSamples=0;
 for(const lambda of [1,2.25,3]){api.S.lambda=lambda;api.S.tab="model";const html=api.details(D.topics.find(t=>t.id==="prospect"));check(!/NaN|Infinity/.test(html)&&html.includes(lambda.toFixed(2)),"prospect curve "+lambda);chartSamples++}
 api.S.lambda=2.25;
 for(const saving of [5,25,50])for(const population of [0,2,5])for(const depreciation of [2,5,12]){Object.assign(api.S,{s:saving,n:population,d:depreciation,tab:"model"});const k=Math.pow(saving/(population+depreciation),1/.67),y=k**.33,html=api.details(D.topics.find(t=>t.id==="solow"));check(!/NaN|Infinity/.test(html)&&html.includes("k* = "+k.toFixed(2))&&html.includes("y* = "+y.toFixed(2)),"Solow graph "+saving+"/"+population+"/"+depreciation);near(saving/100*y,(population+depreciation)/100*k,"Solow steady state identity");chartSamples++}
 Object.assign(api.S,{s:25,n:2,d:5});
 check(index.includes("function setQuizMode(mode)")&&index.includes("function switchTab(tab)"),"navigation bridge");
 return {assertions,renderCount,boundarySamples:samples,benchmarkValues,invariantChecks,sliderSamples,jointSamples,stressChecks,chartSamples,comparisons:pairKeys.size,empiricalProtocols:protocolTopics.length,realCases:caseIds.size,caseTopics:caseTopics.size,topics:ids.size,awards:years.size,awardTopicLinks:links,references:refs,uniqueSourceURLs:sources.size,formulaEntries:formulaIds.length,modelDiagnostics:diagnostics.length,models:Object.keys(api.macroSpecs).length+2,mappedTopics:mapped};
}
const paths=['research/data.js','research/research.js','decision-lab-v2-cases.js','index.html','research/formulas.js'];console.log(JSON.stringify(audit(...paths.map(p=>fs.readFileSync(p,'utf8'))),null,2));

const assert=require('node:assert/strict'),crypto=require('node:crypto');
const portraitData=JSON.parse(fs.readFileSync('research/data.js','utf8').trim().replace(/^window\.CFA_RESEARCH_DATA=/,'').replace(/;$/,''));
const portraitManifest=JSON.parse(fs.readFileSync('research/portraits.json','utf8'));
assert.deepEqual(portraitData.portraits,portraitManifest);
assert.equal(new Set(portraitManifest.map(p=>p.id)).size,portraitManifest.length);
for(const p of portraitManifest){assert.ok(p.credit&&p.license&&p.licenseUrl&&p.source&&p.aliases.length);assert.ok(p.source.startsWith('https://commons.wikimedia.org/wiki/File:'));if(p.status==='local'){const bytes=fs.readFileSync(p.local);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),p.sha256);assert.equal(bytes[0],255);assert.equal(bytes[1],216)}else{assert.equal(p.status,'pending');assert.ok(!fs.existsSync(p.local))}}
console.log('PASS '+portraitManifest.filter(p=>p.status==='local').length+' licensed local portrait files and manifest hashes');
