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
 const years=new Set(D.prizes.map(x=>x.year));eq(years.size,58,"award count");for(let y=1969;y<=2026;y++)check(years.has(y),"award "+y);for(const p of D.prizes){url(p.url);for(const id of new Set([p.topic,...p.relatedTopics||[]])){check(ids.has(id),"award topic "+id);links++;}}
 const window={CFA_RESEARCH_DATA:D}; new Function("window",formulaSource)(window);let stored="[]",navigated=[],mode=[];window.switchTab=x=>navigated.push(x);window.setQuizMode=x=>mode.push(x);
 const storage={getItem:()=>stored,setItem:(k,v)=>{eq(k,"cfa_research_saved_v1","storage key");stored=v}};
 // Minimal dialog lifecycle mock: markup assertions only; real focus, layout and events are tested in Chromium.
 let attached=null;
 const stub=()=>({dataset:{},scrollTop:0,scrollLeft:0,setAttribute(){},focus(){},textContent:""});
 const doc={activeElement:null,createElement(tag){check(tag==="dialog","mock dialog element");const listeners={};const body=stub(),save=stub();return {className:"",dataset:{},innerHTML:"",open:false,setAttribute(){},addEventListener(type,fn){listeners[type]=fn},showModal(){this.open=true},close(){if(!this.open)return;this.open=false;listeners.close?.()},remove(){if(attached===this)attached=null},querySelector(sel){return sel===".er-paper-body"?body:sel==="[data-save]"?save:null},querySelectorAll(){return []}}}};
 const expose="window.CFA_ECONOMIC_RESEARCH={render};";check(jsSource.includes(expose),"export");
 new Function("window","localStorage","document",jsSource.replace(expose,"window.CFA_ECONOMIC_RESEARCH={render,details,model,macroSpecs,macroState,normalize,match,caseMap,S,prizeView,selectTopic,selectCategory,toggleSave,closeTheoryModal,conceptualFormula};"))(window,storage,doc);
 const api=window.CFA_ECONOMIC_RESEARCH,host={innerHTML:"",contains:()=>false,appendChild(el){attached=el},querySelector(sel){return attached?.open&&sel==="."+attached.className+"[open]"?attached:null},querySelectorAll(){return []}};
 const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const local=(s,lang)=>s.split("|")[lang==="vi"?1:0];
 const browseCount=()=>[...host.innerHTML.matchAll(/class="er-card er-result" data-topic="([^"]+)"/g)].map(m=>m[1]);api.render(host,'en');eq(browseCount().length,196,'all topics on first entry');eq(new Set(browseCount()).size,196,'unique initial topics');eq(api.S.id,'','no initial topic');check(!host.innerHTML.includes('er-side-stack'),'no duplicate right rail');check(host.innerHTML.includes('data-mode="compare"'),'compare retained');check(!host.innerHTML.includes('data-quiz'),'case action only on mapped article');check(host.innerHTML.includes('er-browse')&&!host.innerHTML.includes('data-save='),'initial chooser');api.selectCategory('micro');eq(api.S.id,'','category must not auto-open');eq(browseCount().length,D.topics.filter(x=>x.cat==='micro').length,'category result count');api.S.query='prospect theory';api.selectCategory('all');eq(api.S.query,'','all topics clears search');eq(browseCount().length,196,'all topics after filtering');api.selectTopic('prospect');check(attached?.open&&attached.innerHTML.includes('data-save="prospect"'),'explicit topic opens dialog');check(attached.innerHTML.includes('data-case-target="northriver-vytaleaf"'),'contextual case retained');api.selectTopic('solow');check(attached?.open&&attached.innerHTML.includes('data-save="solow"'),'related topic replaces dialog content');api.closeTheoryModal();eq(attached,null,'close removes dialog');eq(api.S.id,'','close clears selection');api.render(host,'vi');api.selectTopic('prospect');check(attached.innerHTML.includes('Lý thuyết triển vọng'),'Vietnamese modal');api.render(host,'en',true);eq(api.S.id,'','reentry resets selection');check(host.innerHTML.includes('er-browse'),'reentry chooser');eq(browseCount().length,196,'all topics on reentry');
 let renderCount=0;
 for(const lang of ["en","vi"]){api.render(host,lang);
  for(const x of D.topics){
   for(const [tab,field] of [["overview","summary"],["model","variables"],["evidence","evidence"],["application","application"],["criticism","criticism"]]){
    api.S.tab=tab;const html=api.details(x);check(html.includes(esc(local(x[field],lang))),x.id+" "+lang+" "+tab);renderCount++;
    if(tab==="model"){const f=window.CFA_RESEARCH_LATEX[x.id]?x.formula:(api.conceptualFormula[x.id]||x.formula);const p=f.split('|');check(html.includes(esc(lang==='vi'?(p[1]||p[0]):p[0])),"formula "+x.id+" "+lang);}
   }
   api.S.tab="source";const html=api.details(x);check(html.includes(esc(x.url)),"main source "+x.id);for(const r of x.references)check(html.includes(esc(r.url)),"supplement render "+x.id);renderCount++;
   api.S.tab="related";const related=api.details(x);for(const id of x.related||[])if(id!==x.id)check(related.includes('data-topic="'+id+'"'),"crosslink render "+x.id+" "+id);renderCount++;
  }
  api.S.query="";check(api.prizeView().includes("2026")&&api.prizeView().includes("1969"),"Nobel render "+lang);
 }
 eq(api.normalize(" Kinh tế Vĩ Mô Đ "),"kinh te vi mo d","Vietnamese search");api.S.query="ly thuyet trien vong";check(api.match(D.topics.find(x=>x.id==="prospect")),"accent-insensitive query");api.S.query="";
 api.selectTopic("prospect");api.toggleSave("prospect");check(JSON.parse(stored).includes("prospect"),"save topic");api.closeTheoryModal();api.selectCategory("saved");eq(browseCount().length,1,"saved chooser");api.selectTopic("prospect");api.toggleSave("prospect");eq(JSON.parse(stored).length,0,"unsave");check(attached?.open,"unsave does not dismiss article");api.closeTheoryModal();eq(api.S.id,"","empty reading list selection");eq(browseCount().length,0,"empty reading list after close");
 api.selectCategory("all");api.selectTopic("prospect");host.onclick({target:{closest:()=>({dataset:{},hasAttribute:x=>x==="data-quiz"})}});eq(mode[0],"decision","decision mode");eq(navigated[0],"quiz","quiz route");
 for(const [title,[id]] of Object.entries(api.caseMap)){check(catalog.includes("'"+id+"'")&&catalog.includes("'"+title+"'"),"case mapping "+id);}
 for(const x of D.topics)if(x.decision){check(Object.prototype.hasOwnProperty.call(api.caseMap,x.decision),"mapped "+x.id);mapped++;}
 let samples=0;for(const [id,spec] of Object.entries(api.macroSpecs)){check(ids.has(id),"model topic "+id);for(let mask=0;mask<2**spec.fields.length;mask++){const v=Object.fromEntries(spec.fields.map((f,i)=>[f[0],f[(mask>>i)&1?3:2]]));check(spec.calc(v).every(x=>Number.isFinite(x[1])),"model corner "+id);samples++;}check(spec.calc(api.macroState[id]).every(x=>Number.isFinite(x[1])),"model defaults "+id);}
 for(const [id,values] of [["monopoly",[40,60,80,800]],["arch-garch",[100*Math.sqrt(.000177),100*Math.sqrt(.00004),.95]],["instrumental-variables",[4,40,10]]])api.macroSpecs[id].calc(api.macroState[id]).forEach((r,i)=>near(r[1],values[i],id+" default"));
 check(index.includes("function setQuizMode(mode)")&&index.includes("function switchTab(tab)"),"navigation bridge");
 return {assertions,renderCount,boundarySamples:samples,topics:ids.size,awards:years.size,awardTopicLinks:links,references:refs,uniqueSourceURLs:sources.size,models:Object.keys(api.macroSpecs).length+2,mappedTopics:mapped};
}
const paths=['research/data.js','research/research.js','decision-lab-v2-cases.js','index.html','research/formulas.js'];console.log(JSON.stringify(audit(...paths.map(p=>fs.readFileSync(p,'utf8'))),null,2));

const assert=require('node:assert/strict'),crypto=require('node:crypto');
const portraitData=JSON.parse(fs.readFileSync('research/data.js','utf8').trim().replace(/^window\.CFA_RESEARCH_DATA=/,'').replace(/;$/,''));
const portraitManifest=JSON.parse(fs.readFileSync('research/portraits.json','utf8'));
assert.deepEqual(portraitData.portraits,portraitManifest);
assert.equal(new Set(portraitManifest.map(p=>p.id)).size,portraitManifest.length);
for(const p of portraitManifest){assert.ok(p.credit&&p.license&&p.licenseUrl&&p.source&&p.aliases.length);assert.ok(p.source.startsWith('https://commons.wikimedia.org/wiki/File:'));if(p.status==='local'){const bytes=fs.readFileSync(p.local);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),p.sha256);assert.equal(bytes[0],255);assert.equal(bytes[1],216)}else{assert.equal(p.status,'pending');assert.ok(!fs.existsSync(p.local))}}
console.log('PASS '+portraitManifest.filter(p=>p.status==='local').length+' licensed local portrait files and manifest hashes');
