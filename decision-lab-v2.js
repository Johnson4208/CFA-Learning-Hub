/* Decision Lab 2.0 engine: state-driven continuous business cases. */
(function(){
'use strict';
if(!window.CFA_DECISION_LAB_V2_CASES)return;
const STORE='cfanotes_decision_lab_v2';
const C=window.CFA_DECISION_LAB_V2_CASES;
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const lang=()=>typeof state!=='undefined'&&state.lang==='en'?'en':'vi';
const tr=v=>{const p=String(v??'').split('|');return p[lang()==='en'?1:0]??p[0]};
const clone=o=>JSON.parse(JSON.stringify(o));
const clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
const get=(o,path)=>String(path).split('.').reduce((a,k)=>a==null?undefined:a[k],o);
const set=(o,path,val)=>{const keys=String(path).split('.');let x=o;for(let i=0;i<keys.length-1;i++)x=x[keys[i]]??={};x[keys.at(-1)]=val};
const add=(o,path,val)=>{const cur=Number(get(o,path)||0);set(o,path,Math.round((cur+Number(val||0))*1000)/1000)};
const now=()=>new Date().toISOString();
const assetCache=new Map();
function assetFor(def,key){return def?.assets?.environments?.[key]||def?.assets?.hero||null}
// Keep selected cover art as the scene fallback, and avoid enlarging low-resolution legacy scenes.
function refineSceneImage(host,def,src){
 const img=host.querySelector('.dl2-scene-image'),hero=def?.assets?.hero;
 if(!img||!hero||hero===src)return;
 let tried=false;
 const fallback=()=>{if(!tried&&img.isConnected){tried=true;img.src=hero}};
 const check=()=>{
  if(tried||!img.isConnected)return;
  if(!img.naturalWidth){fallback();return}
  if(img.naturalWidth>=800&&img.naturalHeight>=450)return;
  const w=img.naturalWidth,h=img.naturalHeight,probe=new Image();
  probe.onload=()=>{if(img.isConnected&&!tried&&probe.naturalWidth>=w&&probe.naturalHeight>=h&&probe.naturalWidth*probe.naturalHeight>w*h){fallback()}};
  probe.src=hero;
 };
 img.addEventListener('load',check);
 img.addEventListener('error',fallback,{once:true});
 if(img.complete)check();
}
function preloadAsset(src){if(!src)return Promise.resolve(null);if(assetCache.has(src))return assetCache.get(src);const p=new Promise(resolve=>{const i=new Image();i.decoding='async';i.onload=()=>Promise.resolve(i.decode?.()).catch(()=>{}).finally(()=>resolve(src));i.onerror=()=>resolve(null);i.src=src});assetCache.set(src,p);return p}
function nextRoundAsset(def,run){const r=def.rounds[run.currentRound],n=r?nextOf(r,ctx(def,run)):null;return typeof n==='string'&&def.rounds[n]?assetFor(def,def.rounds[n].environment):null}
function loadStore(){try{return JSON.parse(localStorage.getItem(STORE)||'{"cases":{}}')}catch(e){return {cases:{}}}}
function saveStore(s){try{localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function progress(){try{return typeof state!=='undefined'?(state.completedLessons||[]):[]}catch(e){return []}}
function readiness(def){
 const done=progress().map(x=>String(x).toLowerCase());
 const rows=(def.knowledge||[]).map(k=>({k,ok:(k.aliases||[]).some(a=>done.some(d=>d.includes(String(a).toLowerCase())))}));
 const pct=rows.length?Math.round(rows.filter(x=>x.ok).length/rows.length*100):100;
 return {pct,rows};
}
function validate(def){
 const errors=[];if(!def||!def.id)errors.push('missing case id');
 const ids=new Set(Object.keys(def?.rounds||{}));
 if(!ids.size)errors.push('no rounds');
 for(const [id,r] of Object.entries(def?.rounds||{})){
  if(!Array.isArray(r.choices)||!r.choices.length)errors.push(id+': no choices');
  if(r.next&&typeof r.next==='string'&&!ids.has(r.next))errors.push(id+': invalid next '+r.next);
  const seen=new Set();for(const ch of r.choices||[]){if(!ch.id||seen.has(ch.id))errors.push(id+': bad choice id');seen.add(ch.id)}
 }
 for(const p of ['universal.cash','universal.debt','universal.trust','universal.risk'])if(!Number.isFinite(Number(get(def?.initialState,p))))errors.push('bad initial '+p);
 return errors;
}
function blankJudgment(def){return Object.fromEntries((def.judgmentDimensions||[]).map(k=>[k,50]))}
function newRun(def){
 const first=Object.values(def.rounds).sort((a,b)=>a.order-b.order)[0];
 return {caseId:def.id,caseVersion:def.version,status:'in-progress',currentRound:Object.keys(def.rounds).find(k=>def.rounds[k]===first),state:clone(def.initialState),flags:{},evidenceUnlocked:[...(def.startingEvidence||[])],history:[],timeline:[],hiddenQueue:[],judgment:blankJudgment(def),pending:null,startedAt:now(),lastPlayedAt:now()};
}
function persist(run){const s=loadStore();s.cases??={};s.cases[run.caseId]=run;s.activeCase=run.status==='in-progress'?run.caseId:null;saveStore(s)}
function saved(id){return loadStore().cases?.[id]||null}
function clearRun(id){const s=loadStore();if(s.cases)s.cases[id]=undefined;delete s.cases?.[id];if(s.activeCase===id)s.activeCase=null;saveStore(s)}
function effectsValue(e,ctx){return typeof e==='function'?e(ctx):e||{}}
function descriptorFor(def,path){
 const all=[...(def?.kpis||[]),...(def?.finalMetrics||[])];
 return all.find(m=>m.path===path)||null;
}
function metricFormat(def,path){
 if(path==='universal.cash'||path==='universal.debt')return 'money';
 if(path==='universal.trust'||path==='universal.risk')return 'score';
 const d=descriptorFor(def,path);if(d?.format)return d.format;
 if(moneyPaths.has(path))return 'money';if(pctPaths.has(path))return 'pct';if(dayPaths.has(path))return 'days';
 if(/(trust|risk|confidence|credibility|quality|stability|headroom|pressure|access|continuity)$/i.test(path.split('.').at(-1)))return 'score';
 return '';
}
function metricLabel(def,path){
 const d=descriptorFor(def,path);if(d?.label)return d.label;
 if(stateLabels[path])return stateLabels[path];
 const raw=path.split('.').at(-1).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ');
 return raw.charAt(0).toUpperCase()+raw.slice(1);
}
function applyEffects(def,run,effects){for(const [p,v] of Object.entries(effects||{})){add(run.state,p,v)}
 run.state.universal.trust=clamp(run.state.universal.trust);run.state.universal.risk=clamp(run.state.universal.risk);
 const descriptors=[...(def?.kpis||[]),...(def?.finalMetrics||[])];
 for(const m of descriptors)if(m?.format==='score'&&get(run.state,m.path)!=null)set(run.state,m.path,clamp(Number(get(run.state,m.path))));
 const legacyScore=['strategic.synergyConfidence','strategic.integrationStability','strategic.dealProbability','governance.disclosureQuality','governance.boardConfidence','financial.covenantHeadroom','strategic.stockoutRisk','strategic.serviceContinuity','governance.governanceCredibility','governance.regulatoryPressure','governance.investorConfidence','governance.fundingAccess','governance.collectionQuality'];
 for(const p of legacyScore)if(get(run.state,p)!=null)set(run.state,p,clamp(Number(get(run.state,p))));
 const nonNegative=new Set([...(def?.nonNegativePaths||[]),'financial.revolverUsed','financial.revolverAvailable','operational.inventory','operational.receivables','operational.payables','operational.inventoryAtRisk']);
 for(const p of nonNegative)if(get(run.state,p)!=null)set(run.state,p,Math.max(0,Number(get(run.state,p))));
 for(const p of (def?.clampPercentPaths||[]))if(get(run.state,p)!=null)set(run.state,p,clamp(Number(get(run.state,p))));
}
function applyHidden(def,run,roundId){
 const due=run.hiddenQueue.filter(x=>x.trigger===roundId&&!x.applied);
 for(const h of due){applyEffects(def,run,h.effects);h.applied=true;run.timeline.push({type:'resurfaced',at:roundId,label:tr(h.note),ts:now()})}
 return due;
}
function ctx(def,run){return {def,run,state:run.state,flags:run.flags,get:path=>get(run.state,path)}}
function gradeOf(ch,c){return typeof ch.grade==='function'?ch.grade(c):ch.grade||'UNRESOLVED'}
function contextOf(round,c){return tr(typeof round.context==='function'?round.context(c):round.context)}
function choiceAvailable(ch,c){return typeof ch.availableIf==='function'?!!ch.availableIf(c):ch.availableIf!==false}
function nextOf(round,c){return typeof round.next==='function'?round.next(c):round.next}
function choose(def,run,round,ch){
 const c=ctx(def,run),before=clone(run.state),grade=gradeOf(ch,c),effects=effectsValue(ch.effects,c);
 applyEffects(def,run,effects);Object.assign(run.flags,ch.flags||{});
 for(const e of ch.unlock||[])if(!run.evidenceUnlocked.includes(e))run.evidenceUnlocked.push(e);
 for(const h of ch.hidden||[])run.hiddenQueue.push({...clone(h),applied:false});
 for(const [k,v] of Object.entries(ch.judgment||{}))run.judgment[k]=clamp((run.judgment[k]??50)+v);
 const item={roundId:run.currentRound,roundOrder:round.order,roundTitle:tr(round.title),choiceId:ch.id,choiceTitle:tr(ch.title),grade,reason:tr(ch.reason),before,after:clone(run.state),effects,ts:now()};
 run.history.push(item);run.timeline.push({type:'decision',at:run.currentRound,label:tr(ch.title),grade,ts:item.ts});run.pending={item,next:nextOf(round,ctx(def,run))};run.lastPlayedAt=now();persist(run);return item;
}
function advance(def,run){
 if(!run.pending)return;
 const n=run.pending.next;run.pending=null;
 if(!n){run.status='complete';run.completedAt=now();persist(run);return}
 run.currentRound=n;applyHidden(def,run,n);run.lastPlayedAt=now();persist(run);
}
function money(v){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Number(v||0)*1000000)}
function compactMoney(v){
 const n=Number(v||0),a=Math.abs(n),sign=n<0?'-':'',d=String.fromCharCode(36);
 if(a>=1000)return sign+d+(a/1000).toFixed(a%1000?1:0)+'B';
 return sign+d+a.toFixed(a%1?1:0)+'M';
}
function fmt(v,type){
 if(type==='money')return money(v);
 if(type==='pct')return Number(v).toFixed(Number(v)%1?1:0)+'%';
 if(type==='score')return Math.round(Number(v))+'/100';
 if(type==='days')return Math.round(Number(v))+'d';
 if(type==='multiple')return Number(v).toFixed(1)+'x';
 if(type==='years')return Number(v).toFixed(1)+' yrs';
 return String(v);
}
const stateLabels={
 'universal.cash':'Tiền mặt|Cash','universal.debt':'Tổng nợ|Debt','universal.trust':'Niềm tin|Trust','universal.risk':'Rủi ro|Risk',
 'financial.annualInterest':'Lãi vay hằng năm|Annual interest','financial.dilution':'Pha loãng|Dilution','financial.liquidityHeadroom':'Dư địa thanh khoản|Liquidity headroom',
 'strategic.marketShare':'Thị phần|Market share','strategic.synergyConfidence':'Độ tin cậy synergy|Synergy confidence','strategic.integrationStability':'Ổn định tích hợp|Integration stability','strategic.dealProbability':'Xác suất thương vụ|Deal probability','strategic.acquisitionPremium':'Acquisition premium|Acquisition premium',
 'governance.disclosureQuality':'Chất lượng công bố|Disclosure quality','governance.boardConfidence':'Niềm tin HĐQT|Board confidence',
 'financial.revolverUsed':'Revolver đã dùng|Revolver used','financial.revolverAvailable':'Revolver còn lại|Revolver available','financial.covenantHeadroom':'Covenant headroom|Covenant headroom',
 'operational.inventory':'Inventory|Inventory','operational.receivables':'Khoản phải thu|Receivables','operational.payables':'Khoản phải trả|Payables','operational.inventoryAtRisk':'Inventory có rủi ro|Inventory at risk',
 'operational.grossMargin':'Gross margin|Gross margin','operational.dio':'DIO|DIO','operational.dso':'DSO|DSO','operational.dpo':'DPO|DPO','operational.ccc':'CCC|CCC',
 'strategic.stockoutRisk':'Rủi ro stock-out|Stock-out risk','strategic.salesGrowth':'Tăng trưởng sales|Sales growth','strategic.serviceContinuity':'Khả năng phục vụ|Service continuity',
 'financial.refinancingSpread':'Refinancing spread|Refinancing spread',
 'governance.governanceCredibility':'Governance credibility|Governance credibility','governance.regulatoryPressure':'Áp lực quản lý|Regulatory pressure','governance.investorConfidence':'Niềm tin nhà đầu tư|Investor confidence','governance.fundingAccess':'Khả năng tiếp cận vốn|Funding access','governance.collectionQuality':'Chất lượng thu tiền|Collection quality',
 'operational.revenueGrowth':'Tăng trưởng doanh thu|Revenue growth','operational.collectionGrowth':'Tăng trưởng thu tiền|Collection growth'
};
const moneyPaths=new Set(['universal.cash','universal.debt','financial.annualInterest','financial.liquidityHeadroom','financial.revolverUsed','financial.revolverAvailable','operational.inventory','operational.receivables','operational.payables','operational.inventoryAtRisk']);
const pctPaths=new Set(['financial.dilution','strategic.marketShare','operational.grossMargin','strategic.salesGrowth','operational.revenueGrowth','operational.collectionGrowth']);
const dayPaths=new Set(['operational.dio','operational.dso','operational.dpo','operational.ccc']);
function deltaText(def,path,before,after){
 const a=Number(get(before,path)||0),b=Number(get(after,path)||0),d=Math.round((b-a)*1000)/1000;if(!d)return '—';
 const f=metricFormat(def,path);
 if(f==='money')return (d>0?'+':'−')+money(Math.abs(d));
 if(f==='pct')return (d>0?'+':'−')+Math.abs(d).toFixed(Math.abs(d)%1?1:0)+' pp';
 if(f==='days')return (d>0?'+':'−')+Math.round(Math.abs(d))+'d';
 if(f==='multiple')return (d>0?'+':'−')+Math.abs(d).toFixed(1)+'x';
 if(f==='years')return (d>0?'+':'−')+Math.abs(d).toFixed(1)+' yrs';
 return (d>0?'+':'−')+Math.abs(d);
}
function impactRows(def,item){
 const paths=Object.keys(item.effects||{}).filter(p=>Number(get(item.before,p)||0)!==Number(get(item.after,p)||0));
 return paths.slice(0,8).map(p=>{const a=Number(get(item.before,p)||0),b=Number(get(item.after,p)||0),d=b-a,format=metricFormat(def,p);return '<div class="dl2-impact-row" data-sign="'+(d>0?'up':'down')+'"><small>'+esc(tr(metricLabel(def,p)))+'</small><strong>'+esc(deltaText(def,p,item.before,item.after))+'</strong><span>'+esc(fmt(b,format))+'</span></div>'}).join('');
}
function metricIcon(kind){
 const icons={
  cash:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="7" ry="3"></ellipse><path d="M5 5v5c0 1.7 3.1 3 7 3s7-1.3 7-3V5"></path><path d="M5 10v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"></path><path d="M5 15v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"></path></svg>',
  debt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18"></path><path d="M5 10V8l7-4 7 4v2"></path><path d="M6 10v8M10 10v8M14 10v8M18 10v8"></path><path d="M3 18h18M2 21h20"></path></svg>',
  trust:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.7 2.8 8 7 10 4.2-2 7-5.3 7-10V6l-7-3Z"></path></svg>',
  risk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.8 20h18.4L12 3Z"></path><path d="M12 9v5"></path><path d="M12 17h.01"></path></svg>'
 };
 return icons[kind]||'';
}
function universalCards(run,compact=false){
 const rows=[['universal.cash','Tiền mặt|Cash','money','cash'],['universal.debt','Tổng nợ|Debt','money','debt'],['universal.trust','Niềm tin|Trust','score','trust'],['universal.risk','Rủi ro|Risk','score','risk']];
 return rows.map(([p,l,f,kind])=>{
  const raw=get(run.state,p),value=compact&&f==='money'?compactMoney(raw):fmt(raw,f);
  const meter=compact&&f==='score'&&Number.isFinite(Number(raw))?'<span class="dl2-metric-meter" aria-hidden="true"><i style="width:'+clamp(Number(raw))+'%"></i></span>':'';
  return '<div class="dl2-state-card" data-kind="'+kind+'"><span class="dl2-metric-icon">'+metricIcon(kind)+'</span><span class="dl2-metric-copy"><small>'+esc(tr(l))+'</small><strong data-dl2-metric="'+esc(p)+'">'+esc(value)+'</strong>'+meter+'</span></div>';
 }).join('');
}
function caseKpis(def,run){return (def.kpis||[]).map(k=>'<div><small>'+esc(tr(k.label))+'</small><strong>'+esc(fmt(get(run.state,k.path),k.format))+'</strong></div>').join('')}
function statusLabel(s){return s==='pilot'?tr('CHƠI ĐƯỢC|PLAYABLE'):s==='next'?tr('PILOT TIẾP THEO|NEXT PILOT'):tr('ĐÃ THIẾT KẾ|DESIGNED')}
function savedProgress(def,run){
 if(!run)return null;
 if(run.status==='complete')return {order:Object.keys(def.rounds).length,pct:100,label:tr('Hoàn thành|Completed')};
 const order=def.rounds?.[run.currentRound]?.order||1,total=Object.keys(def.rounds).length;
 return {order,pct:Math.round(Math.max(0,order-1)/total*100),label:tr('Vòng|Round')+' '+order+' / '+total};
}
function badgeGrade(g){return '<span class="dl2-grade dl2-grade-'+String(g).toLowerCase()+'">'+esc(g)+'</span>'}
function lockViewportTop(){
 try{window.scrollTo({top:0,left:0,behavior:'instant'})}catch(_){window.scrollTo(0,0)}
 document.documentElement.scrollTop=0;
 document.body.scrollTop=0;
}
function renderLibrary(host){
 const store=loadStore(),catalog=C.catalog;
 host.className='dl2-root';
 host.innerHTML='<section class="dl2-library-head"><div><span class="dl2-kicker">DECISION LAB 2.0</span><h2>'+esc(tr('Thư viện tình huống doanh nghiệp|Business Case Library'))+'</h2><p>'+esc(tr('Mỗi case là một vấn đề doanh nghiệp liên tục. Quyết định trước thay đổi dữ liệu và lựa chọn ở các vòng sau.|Each case is one continuous business problem. Earlier decisions change later data and options.'))+'</p></div><div class="dl2-library-stats"><strong>'+catalog.length+'</strong><span>'+esc(tr('case đã thiết kế|designed cases'))+'</span></div></section>'+
 '<div class="dl2-filters" role="group"><button data-filter="All" aria-pressed="true">'+esc(tr('Tất cả|All'))+'</button>'+['Corporate','Liquidity','Credit','Governance','Valuation','Macro','Operations','Markets'].map(x=>'<button data-filter="'+x+'" aria-pressed="false">'+x+'</button>').join('')+'</div><div class="dl2-grid"></div>';
 const grid=host.querySelector('.dl2-grid');
 function paint(filter='All'){
  const list=catalog.filter(c=>filter==='All'||c.tags.includes(filter));
  grid.innerHTML=list.map((c,i)=>{
   const run=store.cases?.[c.id],def=C.cases[c.id],ready=def?readiness(def):null,play=!!def,progress=def?savedProgress(def,run):null,hero=def?.assets?.hero;
   const heroStyle=hero?' style="background-image:linear-gradient(0deg,#18181bbf,#18181b18 55%,#18181b55),url(\''+esc(hero)+'\')"':'';
   const progressHtml=progress?'<div class="dl2-case-progress"><div><span>'+esc(progress.label)+'</span><b>'+progress.pct+'%</b></div><i><em style="width:'+progress.pct+'%"></em></i></div>':'';
   return '<article class="dl2-case-card'+(play?' dl2-playable':'')+'"><div class="dl2-card-visual dl2-visual-'+((i%6)+1)+'"'+heroStyle+'><span>CASE '+String(i+1).padStart(2,'0')+'</span><b>'+esc(c.industry)+'</b></div><div class="dl2-card-copy"><div class="dl2-card-meta"><span>'+esc(c.theme)+'</span><span>'+esc(c.difficulty)+'</span></div><h3>'+esc(c.title)+'</h3><p>'+esc(c.company)+'</p><div class="dl2-card-foot"><span>'+c.roundCount+' '+esc(tr('vòng|rounds'))+'</span><span>'+esc(statusLabel(c.status))+'</span></div>'+progressHtml+(ready?'<div class="dl2-ready"><i style="width:'+ready.pct+'%"></i></div><small>'+esc(tr('Sẵn sàng theo tiến độ học|Learning readiness'))+': '+ready.pct+'%</small>':'')+(play?'<button class="dl2-enter" data-case="'+esc(c.id)+'">'+esc(run&&run.status==='in-progress'?tr('Tiếp tục case →|Continue case →'):run&&run.status==='complete'?tr('Xem kết quả →|View result →'):tr('Mở hồ sơ case →|Open case brief →'))+'</button>':'<button class="dl2-enter" disabled>'+esc(tr('Sẽ triển khai sau pilot|Planned after pilot'))+'</button>')+'</div></article>';
  }).join('');
  grid.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>openBrief(host,b.dataset.case));
 }
 paint();
 host.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{host.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');paint(b.dataset.filter)});
}
function renderKnowledge(def){
 const r=readiness(def);
 return '<div class="dl2-knowledge">'+r.rows.map(x=>'<div><span>'+(x.ok?'✓':'○')+'</span><b>'+esc(tr(x.k.label))+'</b></div>').join('')+'</div><div class="dl2-readiness-large"><strong>'+r.pct+'%</strong><span>'+esc(tr('Case readiness theo tiến độ đã đánh dấu|Case readiness from marked learning progress'))+'</span></div>';
}
function openBrief(host,id){
 const def=C.cases[id];if(!def)return;
 const run=saved(id),active=run&&run.status==='in-progress',done=run&&run.status==='complete',hero=def.assets?.hero;
 const heroStyle=hero?' style="background-image:linear-gradient(0deg,#18181be8,#18181b22 55%,#18181b66),url(\''+esc(hero)+'\')"':'';
 const dossier=def.dossier||{};
 const snapshot=(dossier.snapshot||[]).map(x=>'<div><small>'+esc(tr(x.label))+'</small><strong>'+esc(x.value)+'</strong></div>').join('');
 host.className='dl2-root dl2-active';
 lockViewportTop();
 host.innerHTML='<section class="dl2-brief"><div class="dl2-brief-hero"'+heroStyle+'><button class="dl2-back" data-back>← '+esc(tr('Case Library|Case Library'))+'</button><div><span class="dl2-kicker">'+esc(def.company.industry)+'</span><h1>'+esc(tr(def.title))+'</h1><p>'+esc(def.company.name)+'</p><strong>'+esc(tr('Vai trò của bạn|Your role'))+': '+esc(def.company.role)+'</strong></div></div><aside class="dl2-brief-panel"><span class="dl2-kicker">MISSION</span><p class="dl2-mission">'+esc(tr(def.mission))+'</p>'+(dossier.situation?'<div class="dl2-dossier-intro"><h3>'+esc(tr('Bối cảnh công ty|Company situation'))+'</h3><p>'+esc(tr(dossier.situation))+'</p></div>':'')+(snapshot?'<div class="dl2-dossier-grid">'+snapshot+'</div>':'')+'<div class="dl2-start-state">'+universalCards({state:def.initialState},true)+'</div><h3 class="dl2-knowledge-title">'+esc(tr('Kiến thức khuyến nghị|Recommended knowledge'))+'</h3>'+renderKnowledge(def)+'<div class="dl2-brief-actions"><button class="dl2-primary" data-start>'+esc(active?tr('Tiếp tục case|Continue case'):done?tr('Xem Executive Debrief|View Executive Debrief'):tr('Bắt đầu case|Start case'))+'</button>'+(run?'<button class="dl2-secondary" data-restart>'+esc(done?tr('Chơi lại từ đầu|Replay from beginning'):tr('Bắt đầu lại|Restart'))+'</button>':'')+'</div><small>'+Object.keys(def.rounds).length+' '+esc(tr('vòng|rounds'))+' · '+esc(def.estimatedMinutes)+' min</small></aside></section>';
 host.querySelector('[data-back]').onclick=()=>renderLibrary(host);
 host.querySelector('[data-start]').onclick=()=>done?renderDebrief(host,def,run):startOrResume(host,def);
 host.querySelector('[data-restart]')?.addEventListener('click',()=>{if(confirm(tr('Xóa tiến trình case này và bắt đầu lại?|Delete this case progress and restart?'))){clearRun(id);startOrResume(host,def,true)}});
}
function startOrResume(host,def,force=false){
 let run=force?null:saved(def.id);if(!run||run.caseVersion!==def.version||run.status==='complete')run=newRun(def);
 applyHidden(def,run,run.currentRound);persist(run);renderGame(host,def,run);
}
function evidenceHtml(def,run,round){
 const ids=[...(round.evidence||[])].filter(id=>run.evidenceUnlocked.includes(id)||def.startingEvidence.includes(id));
 const entries=ids.map(id=>def.evidence[id]).filter(Boolean);
 if(!entries.length)return '';
 const types={'VERIFIED':'Đã xác minh|Verified','MANAGEMENT ESTIMATE':'Ước tính quản lý|Management estimate','EXTERNAL EVENT':'Sự kiện bên ngoài|External event','MARKET SIGNAL':'Tín hiệu thị trường|Market signal'};
 const count=entries.filter(ev=>ev.type==='VERIFIED').length;
 return '<section class="dl2-evidence-section"><div class="dl2-section-heading"><h3>'+esc(tr('Bằng chứng chính|Key evidence'))+'</h3><span>'+count+' / '+entries.length+' '+esc(tr('đã xác minh|verified'))+'</span></div><div class="dl2-evidence">'+entries.map((ev,i)=>{
  const label=tr(ev.label),colon=label.indexOf(':'),name=colon>0?label.slice(0,colon).trim():label,value=colon>0?label.slice(colon+1).trim():'';
  return '<div class="dl2-evidence-card"><div class="dl2-evidence-head"><strong>'+esc(tr('Bằng chứng|Evidence'))+' '+(i+1)+'</strong><span class="dl2-evidence-status">'+esc(tr(types[ev.type]||ev.type||'Evidence'))+'</span></div><p>'+esc(name)+'</p>'+(value?'<strong class="dl2-evidence-value">'+esc(value)+'</strong>':'')+'</div>';
 }).join('')+'</div></section>';
}
function sceneClass(env){return 'dl2-scene dl2-scene-'+String(env||'executive').replace(/[^a-z0-9-]/gi,'')}
function renderGame(host,def,run){
 if(run.status==='complete'){renderDebrief(host,def,run);return}
 const round=def.rounds[run.currentRound];if(!round){renderLibrary(host);return}
 const sceneAsset=assetFor(def,round.environment);preloadAsset(nextRoundAsset(def,run));
 const c=ctx(def,run),surfaced=run.timeline.filter(x=>x.type==='resurfaced'&&x.at===run.currentRound).slice(-2);
 host.className='dl2-root dl2-active';
 lockViewportTop();
 let panel='';
 if(run.pending){
  const h=run.pending.item;
  panel='<span class="dl2-kicker">OUTCOME</span><div class="dl2-outcome-head">'+badgeGrade(h.grade)+'<h2>'+esc(h.choiceTitle)+'</h2></div><div class="dl2-impact-list">'+impactRows(def,h)+'</div><div class="dl2-why"><h3>'+esc(tr('Vì sao?|Why?'))+'</h3><p>'+esc(h.reason)+'</p></div><button class="dl2-primary dl2-outcome-continue" data-continue>'+esc(run.pending.next?tr('Tiếp tục →|Continue →'):tr('Xem Executive Debrief →|View Executive Debrief →'))+'</button>';
 }else{
  const roundTotal=Object.keys(def.rounds).length,theme=C.catalog.find(item=>item.id===def.id)?.theme||'';
  panel='<div class="dl2-decision-meta"><span class="dl2-kicker">'+esc(tr('QUYẾT ĐỊNH|DECISION'))+' '+String(round.order).padStart(2,'0')+' / '+String(roundTotal).padStart(2,'0')+'</span>'+(theme?'<span class="dl2-decision-theme">'+esc(theme)+'</span>':'')+'</div><h2>'+esc(tr(round.title))+'</h2><p class="dl2-context">'+esc(contextOf(round,c))+'</p>'+evidenceHtml(def,run,round)+'<div class="dl2-section-heading dl2-action-heading"><h3>'+esc(tr('Bước đi tiếp theo|Your next move'))+'</h3></div><div class="dl2-choices">'+round.choices.map((ch,i)=>{const ok=choiceAvailable(ch,c);return '<button data-choice="'+esc(ch.id)+'"'+(ok?'':' disabled')+'><span class="dl2-choice-radio" aria-hidden="true"></span><span class="dl2-choice-letter">'+String.fromCharCode(65+i)+'</span><span class="dl2-choice-copy"><strong>'+esc(tr(ch.title))+'</strong>'+(ok?'':'<small>'+esc(tr('Không khả dụng với state hiện tại|Unavailable in the current state'))+'</small>')+'</span><span class="dl2-choice-arrow" aria-hidden="true">›</span></button>'}).join('')+'</div>';
 }
 const total=Object.keys(def.rounds).length;
 host.innerHTML='<div class="dl2-game dl2-game-cinematic"><header class="dl2-session-header"><div class="dl2-session-breadcrumb"><span>⌂</span><span>'+esc(tr('Luyện tập|Practice Quiz'))+'</span><b>›</b><strong>Decision Lab</strong></div><div class="dl2-session-title"><span class="dl2-session-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"></path><path d="m4 7.5 8 4.5 8-4.5M12 12v9"></path></svg></span><div class="dl2-session-heading"><h1>Decision Lab</h1><p>'+esc(tr('Mô phỏng kinh doanh nhiều vòng để áp dụng các khái niệm CFA vào quyết định thực tế.|A multi-round business simulation to apply CFA concepts in real-world decisions.'))+'</p></div></div><div class="dl2-top-actions"><button data-file>'+esc(tr('Hồ sơ case|Case File'))+'</button><button data-exit>'+esc(tr('Thoát|Exit'))+'</button></div></header><div class="dl2-workspace dl2-cinematic-workspace"><section class="'+sceneClass(round.environment)+'"><div class="dl2-scene-brand"><strong>'+esc(def.company.name)+'</strong><span>'+esc(def.company.industry)+'</span></div><div class="dl2-scene-media">'+(sceneAsset?'<img class="dl2-scene-image" src="'+esc(sceneAsset)+'" alt="" aria-hidden="true" decoding="async" fetchpriority="high">':'')+'</div><div class="dl2-scene-copy"><span>'+esc(tr('VÒNG|ROUND'))+' '+round.order+' / '+total+'</span><h1>'+esc(tr(round.sceneTitle))+'</h1><p>'+esc(tr(round.time))+' · '+esc(def.company.role)+'</p></div>'+(surfaced.length?'<div class="dl2-resurfaced"><b>'+esc(tr('QUYẾT ĐỊNH TRƯỚC QUAY LẠI|EARLIER DECISION RESURFACED'))+'</b><p>'+esc(surfaced.map(x=>x.label).join(' · '))+'</p></div>':'')+'</section><main class="dl2-decision"><div class="dl2-decision-metrics"><div class="dl2-statebar">'+universalCards(run,true)+'</div><div class="dl2-casekpis">'+caseKpis(def,run)+'</div></div><div class="dl2-decision-body">'+panel+'</div></main></div><div class="dl2-progress"><i style="width:'+Math.round((round.order-(run.pending?0:1))/total*100)+'%"></i></div></div><aside class="dl2-drawer" hidden></aside>';
 refineSceneImage(host,def,sceneAsset);
 host.querySelector('[data-exit]').onclick=()=>{host.className='dl2-root';renderLibrary(host)};
 host.querySelector('[data-file]').onclick=()=>openDrawer(host,def,run);
 host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{const ch=round.choices.find(x=>x.id===b.dataset.choice);if(ch&&choiceAvailable(ch,ctx(def,run))){choose(def,run,round,ch);renderGame(host,def,run)}});
 host.querySelector('[data-continue]')?.addEventListener('click',()=>{advance(def,run);renderGame(host,def,run)});
}
function openDrawer(host,def,run){
 const drawer=host.querySelector('.dl2-drawer');if(!drawer)return;
 const ev=run.evidenceUnlocked.map(id=>def.evidence[id]).filter(Boolean);
 const people=(def.characters||[]).map(p=>'<article><b>'+esc(p.name)+' · '+esc(tr(p.role))+'</b><p>'+esc(tr(p.concern))+'</p></article>').join('');
 drawer.hidden=false;drawer.innerHTML='<div class="dl2-drawer-head"><h2>'+esc(tr('Hồ sơ case|Case File'))+'</h2><button data-close>×</button></div><div class="dl2-drawer-body"><section><span class="dl2-kicker">COMPANY</span><h3>'+esc(def.company.name)+'</h3><p>'+esc(def.company.industry)+' · '+esc(def.company.role)+'</p>'+(def.dossier?.situation?'<p>'+esc(tr(def.dossier.situation))+'</p>':'')+'</section>'+(people?'<section><span class="dl2-kicker">STAKEHOLDERS</span>'+people+'</section>':'')+'<section><span class="dl2-kicker">TIMELINE</span>'+(run.timeline.length?run.timeline.map(x=>'<article><b>'+esc(x.type==='resurfaced'?tr('Hệ quả cũ xuất hiện|Earlier consequence'):x.grade||tr('Quyết định|Decision'))+'</b><p>'+esc(x.label)+'</p></article>').join(''):'<p>'+esc(tr('Chưa có quyết định.|No decisions yet.'))+'</p>')+'</section><section><span class="dl2-kicker">EVIDENCE</span>'+ev.map(e=>'<article><b>'+esc(e.type)+'</b><p>'+esc(tr(e.label))+'</p></article>').join('')+'</section><section><span class="dl2-kicker">KNOWLEDGE</span>'+renderKnowledge(def)+'</section></div>';
 drawer.querySelector('[data-close]').onclick=()=>drawer.hidden=true;
}
function debriefLabel(run){
 const j=run.judgment,avg=Object.values(j).reduce((a,b)=>a+b,0)/Math.max(1,Object.keys(j).length);
 if(avg>=80)return tr('Nhà phân bổ kỷ luật|Disciplined allocator');
 if(avg>=68)return tr('Nhà điều hành cân bằng|Balanced executive');
 if(avg>=56)return tr('Nhà điều hành thiên về cơ hội|Opportunity-driven executive');
 return tr('Quyết định cần thêm kỷ luật bằng chứng|Evidence discipline needs work');
}
function renderDebrief(host,def,run){
 host.className='dl2-root dl2-active';
 lockViewportTop();
 const outcome=typeof def.outcome==='function'?def.outcome(ctx(def,run)):null;
 const finals=(def.finalMetrics||[]).map(m=>'<div><small>'+esc(tr(m.label))+'</small><strong>'+esc(fmt(get(run.state,m.path),m.format))+'</strong></div>').join('');
 const labels={financialDiscipline:'Financial Discipline',strategicJudgment:'Strategic Judgment',riskAwareness:'Risk Awareness',evidenceQuality:'Evidence Quality',governanceIntegrity:'Governance & Integrity'};
 host.innerHTML='<section class="dl2-debrief"><div class="dl2-debrief-head"><span class="dl2-kicker">EXECUTIVE DEBRIEF</span><h1>'+esc(tr(def.title))+'</h1><p>'+esc(debriefLabel(run))+'</p>'+(outcome?'<div class="dl2-company-outcome"><span>'+esc(tr('KẾT QUẢ CÔNG TY|COMPANY OUTCOME'))+'</span><h2>'+esc(tr(outcome.label))+'</h2><p>'+esc(tr(outcome.summary))+'</p></div>':'')+'</div><div class="dl2-final-state"><div><small>Cash</small><strong>'+esc(money(run.state.universal.cash))+'</strong></div><div><small>Debt</small><strong>'+esc(money(run.state.universal.debt))+'</strong></div><div><small>Trust</small><strong>'+esc(fmt(run.state.universal.trust,'score'))+'</strong></div><div><small>Risk</small><strong>'+esc(fmt(run.state.universal.risk,'score'))+'</strong></div></div>'+(finals?'<div class="dl2-final-case-metrics">'+finals+'</div>':'')+'<div class="dl2-debrief-grid"><section><h2>'+esc(tr('Hồ sơ điều hành|Executive Profile'))+'</h2>'+Object.entries(run.judgment).map(([k,v])=>'<div class="dl2-profile-row"><span>'+esc(labels[k]||k)+'</span><div><i style="width:'+v+'%"></i></div><b>'+Math.round(v)+'</b></div>').join('')+'</section><section><h2>'+esc(tr('Dòng quyết định|Decision Timeline'))+'</h2>'+run.history.map(h=>'<article class="dl2-history">'+badgeGrade(h.grade)+'<div><b>R'+h.roundOrder+' · '+esc(h.roundTitle)+'</b><p>'+esc(h.choiceTitle)+'</p></div></article>').join('')+'</section></div><div class="dl2-debrief-actions"><button class="dl2-primary" data-library>'+esc(tr('Về Case Library|Back to Case Library'))+'</button><button class="dl2-secondary" data-replay>'+esc(tr('Chơi lại từ đầu|Replay from beginning'))+'</button></div></section>';
 host.querySelector('[data-library]').onclick=()=>renderLibrary(host);
 host.querySelector('[data-replay]').onclick=()=>{clearRun(def.id);startOrResume(host,def,true)};
}
function render(host){
 if(!host)return;
 renderLibrary(host);
}
const validation=Object.fromEntries(Object.entries(C.cases).map(([id,d])=>[id,validate(d)]));
const old=window.CFA_DECISION_LAB||{};
window.CFA_DECISION_LAB_V2={render,validate:()=>clone(validation),readiness,loadStore,clearRun};
window.CFA_DECISION_LAB={...old,simulationV2:true,render};
})();