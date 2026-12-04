
(function(){
'use strict';
const D=window.CFA_RESEARCH_DATA, key='cfa_research_saved_v1';
const S={cat:'all',query:'',id:'',tab:'overview',mode:'theory',categoriesOpen:false,prizeYear:'all',compareA:'keynes',compareB:'monetarism',lambda:2.25,s:25,n:2,d:5};
let host,lang='en',saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(saved))saved=[]}catch(_){}
const t=x=>{const a=String(x??'').split('|');return lang==='vi'?(a[1]||a[0]):a[0]};
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=x=>e(t(x)),topic=id=>D.topics.find(x=>x.id===id),cat=id=>D.categories.find(x=>x[0]===id)?.[1]||'';
const options=[['all','All topics|Tất cả chủ đề'],['nobel','Nobel Research|Nghiên cứu Nobel'],['saved','Reading List|Danh sách đọc'],...D.categories];
const count=id=>id==='all'?D.topics.length:id==='nobel'?D.prizes.length:id==='saved'?saved.length:D.topics.filter(x=>x.cat===id).length;
const normalize=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const words=x=>normalize(x).split(/\s+/).filter(Boolean);
const nameParts=x=>String(x??'').split(/\s*(?:[;&,]|\band\b)\s*/i).map(words).filter(a=>a.length);
function nameMatch(name,q){
 const tokens=words(q);if(!tokens.length)return false;
 return nameParts(name).some(parts=>{
  const used=new Set();
  return tokens.every(w=>{const i=parts.findIndex((p,i)=>!used.has(i)&&(p===w||(w.length===1&&p.startsWith(w))||(p.length>1&&w.length>1&&p.startsWith(w))));if(i<0)return false;used.add(i);return true});
 });
}
const refMatch=(r,q)=>normalize([r.title,r.author,r.authors].join(' ')).includes(q)||nameMatch([r.author,r.authors].filter(Boolean).join('; '),q);
const authorMatch=(x,q)=>nameMatch(x.author,q)||normalize(x.author).includes(q);
const searchable=x=>[x.title,x.author,x.year,x.nobel,x.summary,x.mechanism,x.variables,x.evidence,x.application,x.criticism,x.publication,x.decision,...(x.references||[]).map(r=>r.title)].join(' ');
const searchIndex=new Map(D.topics.map(x=>[x.id,normalize(searchable(x))]));
const match=x=>{const q=normalize(S.query);return !q||authorMatch(x,q)||(x.references||[]).some(r=>refMatch(r,q))||searchIndex.get(x.id).includes(q)};
const rank=x=>{const q=normalize(S.query);return !q?0:authorMatch(x,q)?3:normalize(x.title).includes(q)?2:(x.references||[]).some(r=>refMatch(r,q))?1:0};
function matchingReference(x){const q=normalize(S.query);return q&&!authorMatch(x,q)?(x.references||[]).find(r=>refMatch(r,q)):null}
const caseMap={'The VitaLeaf Acquisition':['northriver-vytaleaf','Thương vụ VitaLeaf'],'The Capacity Bet':['asteron-capacity','Cược vào công suất'],'The Duration Pressure':['northstar-duration','Áp lực duration'],'The Confidence Run':['meridian-run','Khủng hoảng niềm tin'],'The Capital Allocation Divide':['aurora-grid','Ngã rẽ phân bổ vốn'],'The Currency Squeeze':['eastbridge-fx','Sức ép tỷ giá'],'The Credibility Crisis':['verity-credibility','Khủng hoảng uy tín'],'Expansion at the Top of the Cycle':['redcanyon-mine','Mở rộng ở đỉnh chu kỳ']};
function caseAction(x){const c=caseMap[x?.decision];return c?'<button type="button" class="er-save er-case-action" data-quiz data-case-target="'+e(c[0])+'" title="'+e(lang==='vi'?c[1]:x.decision)+'">'+L('Related case|Tình huống liên quan')+' →</button>':''}

const list=()=>D.topics.filter(x=>match(x)&&(S.cat==='all'||(S.cat==='saved'?saved.includes(x.id):S.cat===x.cat))).sort((a,b)=>rank(b)-rank(a));
function selectCategory(id){S.categoriesOpen=false;S.cat=id;S.mode=id==='nobel'?'nobel':'theory';if(id==='all')S.query='';S.prizeYear='all';S.id='';S.tab='overview';paint({resetContent:true,resetResults:true})}
function selectTopic(id,trigger){if(topic(id))openTheoryModal(id,trigger)}
function toggleSave(id){if(!topic(id))return;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];try{localStorage.setItem(key,JSON.stringify(saved))}catch(_){}const dialog=host?.querySelector?.('.er-theory-modal[open]');if(dialog){dialog.dataset.savedChanged='true';const b=dialog.querySelector('[data-save]');if(b){b.setAttribute('aria-pressed',String(saved.includes(id)));b.textContent=L(saved.includes(id)?'Saved|Đã lưu':'Save|Lưu')}const countEl=host.querySelector('[data-cat="saved"] .er-category-count');if(countEl)countEl.textContent=String(saved.length)}else paint()}
function chartProspect(){const x0=155,y0=52;const f=x=>x>=0?Math.pow(x,.65):-S.lambda*Math.pow(-x,.65);const path=Array.from({length:101},(_,i)=>{const x=-100+i*2;return (i?'L':'M')+(x0+x*1.25).toFixed(2)+' '+(y0-f(x)*1.45).toFixed(2)}).join(' ');return '<svg class="er-plot" viewBox="0 0 310 175" role="img" aria-label="Illustrative prospect value function"><path d="M20 52 H290 M155 8 V165" fill="none" stroke="#999"/><path d="'+path+'" fill="none" stroke="#315b49" stroke-width="2.4"/><text x="20" y="44" font-size="10">Loss</text><text x="265" y="44" font-size="10">Gain</text></svg><label class="er-slider">'+L('Loss aversion λ|Mức ngại lỗ λ')+'<b>'+S.lambda.toFixed(2)+'</b><input type="range" data-model="lambda" min="1" max="3" step=".05" value="'+S.lambda+'"></label>'}
function chartSolow(){const s=S.s/100,n=S.n/100,d=S.d/100,k=Math.pow(s/(n+d),1/.67),max=Math.max(15,k*1.2),ym=Math.max(s*Math.pow(max,.33),(n+d)*max)*1.1;const X=x=>35+x/max*250,Y=y=>150-y/ym*130;const path=Array.from({length:101},(_,i)=>{const x=i*max/100;return(i?'L':'M')+X(x).toFixed(2)+' '+Y(s*Math.pow(x,.33)).toFixed(2)}).join(' ');return '<svg class="er-plot" viewBox="0 0 310 175" role="img" aria-label="Solow steady state"><path d="M35 10 V150 H290" stroke="#999" fill="none"/><path d="'+path+'" stroke="#315b49" stroke-width="2" fill="none"/><path d="M35 150 L'+X(max)+' '+Y((n+d)*max)+'" stroke="#777" fill="none"/><circle cx="'+X(k)+'" cy="'+Y((n+d)*k)+'" r="4" fill="#222"/></svg>'+[['s','Saving|Tiết kiệm',5,50],['n','Population growth|Tăng dân số',0,5],['d','Depreciation|Khấu hao',2,12]].map(([id,label,min,max])=>'<label class="er-slider">'+L(label)+'<b>'+S[id]+'%</b><input type="range" data-model="'+id+'" min="'+min+'" max="'+max+'" step="1" value="'+S[id]+'"></label>').join('')+'<p><b>k* = '+k.toFixed(2)+'</b> · y* = '+Math.pow(k,.33).toFixed(2)+'</p><p class="er-small">'+L('Illustrative α = 0.33; no technology growth.|Minh họa α = 0,33; không tăng công nghệ.')+'</p>'}

function erNormal(z){const a=Math.abs(z),t=1/(1+.2316419*a),p=1-Math.exp(-a*a/2)/Math.sqrt(2*Math.PI)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?p:1-p}
function erOption(v){const t=v.time,sigma=v.vol/100,r=v.rate/100,q=v.yield/100,d1=(Math.log(v.spot/v.strike)+(r-q+sigma*sigma/2)*t)/(sigma*Math.sqrt(t)),d2=d1-sigma*Math.sqrt(t),a=v.spot*Math.exp(-q*t),b=v.strike*Math.exp(-r*t),c=a*erNormal(d1)-b*erNormal(d2),p=c-a+b;return [c,p,d1,d2]}
const macroSpecs={
 'monopoly':{fields:[['intercept','Demand intercept a|Hệ số chặn cầu a',40,160,5,100],['marginalCost','Constant marginal cost c|Chi phí cận biên c',0,35,1,20],['slope','Demand slope b|Độ dốc cầu b',.5,3,.1,1]],calc:v=>{const q=(v.intercept-v.marginalCost)/(2*v.slope),p=v.intercept-v.slope*q;return [['Monopoly quantity|Sản lượng độc quyền',q],['Monopoly price|Giá độc quyền',p],['Competitive quantity|Sản lượng cạnh tranh',2*q],['Deadweight loss (no fixed costs)|Tổn thất vô ích (không chi phí cố định)',.5*q*(p-v.marginalCost)]]}},
 'arch-garch':{fields:[['omega','Variance intercept × 10⁻⁶|Hệ số chặn phương sai × 10⁻⁶',1,10,1,2],['alpha','Shock weight α|Trọng số cú sốc α',.01,.14,.01,.10],['beta','Persistence β|Độ dai dẳng β',.5,.85,.01,.85],['shock','Last shock (%)|Cú sốc trước (%)',-5,5,.1,3],['lastVol','Last volatility (%)|Biến động trước (%)',.2,5,.1,1]],calc:v=>{const w=v.omega/1e6,h=w+v.alpha*(v.shock/100)**2+v.beta*(v.lastVol/100)**2;return [['Next conditional volatility (%)|Biến động có điều kiện kỳ tới (%)',100*Math.sqrt(h)],['Long-run volatility (%)|Biến động dài hạn (%)',100*Math.sqrt(w/(1-v.alpha-v.beta))],['Persistence α+β|Độ dai dẳng α+β',v.alpha+v.beta]]}},
 'instrumental-variables':{fields:[['mean1','Outcome, Z=1|Kết quả, Z=1',0,100,1,72],['mean0','Outcome, Z=0|Kết quả, Z=0',0,100,1,68],['take1','Uptake, Z=1 (%)|Thực nhận, Z=1 (%)',55,100,5,70],['take0','Uptake, Z=0 (%)|Thực nhận, Z=0 (%)',0,50,5,30]],calc:v=>[['Assignment effect (ITT)|Tác động phân nhóm (ITT)',v.mean1-v.mean0],['First stage (percentage points)|Giai đoạn một (điểm %)',v.take1-v.take0],['Wald ratio (under assumptions)|Tỷ số Wald (theo giả định)',(v.mean1-v.mean0)/((v.take1-v.take0)/100)]]},

 'difference-in-differences':{fields:[['tp','Treated pre|Can thiệp trước',0,200,5,100],['ta','Treated post|Can thiệp sau',0,200,5,120],['cp','Control pre|Đối chứng trước',0,200,5,80],['ca','Control post|Đối chứng sau',0,200,5,90]],calc:v=>[['Counterfactual treated post (parallel trends)|Phản thực tế sau (xu hướng song song)',v.tp+v.ca-v.cp],['DiD (outcome units)|Sai biệt kép (đơn vị kết quả)',v.ta-v.tp-v.ca+v.cp]]},
 'carbon-tax':{fields:[['tax','Tax per tonne|Thuế mỗi tấn',0,200,5,50],['emissions','Initial tonnes|Số tấn ban đầu',100,2000,100,1000],['cut','Abatement share (%)|Tỷ lệ giảm thải (%)',0,100,5,10],['cost','Constant abatement cost per tonne|Chi phí giảm mỗi tấn cố định',0,200,5,30]],calc:v=>{const a=v.emissions*v.cut/100;return [['Remaining tax liability|Thuế còn lại',(v.emissions-a)*v.tax],['Avoided tax|Thuế tiết kiệm',a*v.tax],['Net private savings|Tiết kiệm riêng ròng',a*(v.tax-v.cost)]]}},
 'frisch-tinbergen':{fields:[['rho','Persistence ρ|Độ dai dẳng ρ',-.9,.9,.05,.6],['shock','Initial impulse|Xung lực ban đầu',-20,20,1,10],['horizon','Periods after shock|Số kỳ sau cú sốc',0,20,1,3]],calc:v=>[['Response at horizon|Phản ứng tại kỳ chọn',v.shock*v.rho**v.horizon],['Cumulative through horizon|Tích lũy đến kỳ chọn',v.shock*(1-v.rho**(v.horizon+1))/(1-v.rho)],['Infinite cumulative response|Phản ứng tích lũy vô hạn',v.shock/(1-v.rho)]]},

 'harrod-domar':{fields:[['saveShare','Gross saving share (%)|Tỷ lệ tiết kiệm gộp (%)',5,50,1,24],['capitalOutput','Capital-output ratio v|Tỷ lệ vốn–sản lượng v',1,6,.1,3],['depRate','Depreciation (%)|Khấu hao (%)',0,15,.5,4],['targetGrowth','Target growth (%)|Tăng trưởng mục tiêu (%)',0,12,.5,6]],calc:v=>[['Illustrative growth (%)|Tăng trưởng minh họa (%)',v.saveShare/v.capitalOutput-v.depRate],['Required saving for target (%)|Tiết kiệm cần cho mục tiêu (%)',v.capitalOutput*(v.targetGrowth+v.depRate)]]},
 'aghion-howitt':{fields:[['arrival','Innovation arrival rate per year|Tốc độ đổi mới mỗi năm',0,2,.05,.3],['stepSize','Productivity improvement (%)|Mức cải thiện năng suất (%)',1,50,1,20]],calc:v=>[['Expected log growth (%/year)|Tăng log kỳ vọng (%/năm)',100*v.arrival*Math.log1p(v.stepSize/100)],['Expected level continuous growth (%/year)|Tăng mức kỳ vọng liên tục (%/năm)',v.arrival*v.stepSize],['Probability of at least one innovation in a year (%)|Xác suất ít nhất một đổi mới trong năm (%)',100*(-Math.expm1(-v.arrival))]]},

 'cip':{fields:[['spotFx','Spot domestic per foreign|Spot nội tệ trên ngoại tệ',50,200,1,150],['domRate','Domestic annual rate (%)|Lãi nội địa năm (%)',-2,15,.1,5],['forRate','Foreign annual rate (%)|Lãi ngoại năm (%)',-2,15,.1,2],['quoteFx','Quoted 1-year forward|Forward 1 năm niêm yết',50,250,.5,155]],calc:v=>{const f=v.spotFx*(1+v.domRate/100)/(1+v.forRate/100),r=100*(v.quoteFx/v.spotFx*(1+v.forRate/100)-1);return [['CIP implied forward|Forward suy ra CIP',f],['Covered foreign return (%)|Lợi suất ngoại phòng hộ (%)',r],['Difference before costs (pp)|Chênh trước chi phí (điểm %)',r-v.domRate]]}},
 'ppp':{fields:[['domBasket','Domestic basket price|Giá rổ nội địa',50,250,5,150],['forBasket','Foreign basket price|Giá rổ ngoại',50,250,5,100],['marketFx','Spot domestic per foreign|Spot nội tệ trên ngoại tệ',.5,3,.05,1.8],['domInfl','Domestic inflation (%)|Lạm phát nội (%)',-5,20,.5,6],['forInfl','Foreign inflation (%)|Lạm phát ngoại (%)',-5,20,.5,2]],calc:v=>[['Absolute PPP rate|Tỷ giá PPP tuyệt đối',v.domBasket/v.forBasket],['Real exchange rate q|Tỷ giá thực q',v.marketFx*v.forBasket/v.domBasket],['Relative PPP change (%)|Thay đổi PPP tương đối (%)',100*((1+v.domInfl/100)/(1+v.forInfl/100)-1)]]},
 'marshall-lerner':{fields:[['initialTrade','Initial balanced trade value|Giá trị thương mại cân bằng ban đầu',50,250,10,100],['depreciation','Small depreciation (%)|Mất giá nhỏ (%)',-5,5,.5,2],['exportEl','Export demand elasticity (absolute)|Co giãn cầu xuất (trị tuyệt đối)',0,2,.1,.7],['importEl','Import demand elasticity (absolute)|Co giãn cầu nhập (trị tuyệt đối)',0,2,.1,.6]],calc:v=>[['Elasticity sum|Tổng co giãn',v.exportEl+v.importEl],['First-order trade balance change|Thay đổi cán cân bậc nhất',v.initialTrade*(v.exportEl+v.importEl-1)*v.depreciation/100]]},

 'absolute-advantage':{fields:[['ax','A hours per X|A giờ mỗi X',1,12,1,2],['ay','A hours per Y|A giờ mỗi Y',1,12,1,4],['bx','B hours per X|B giờ mỗi X',1,12,1,6],['by','B hours per Y|B giờ mỗi Y',1,12,1,8]],calc:v=>[['A opportunity cost X (units Y)|A chi phí cơ hội X (đơn vị Y)',v.ax/v.ay],['B opportunity cost X (units Y)|B chi phí cơ hội X (đơn vị Y)',v.bx/v.by],['A output X per hour|A sản lượng X mỗi giờ',1/v.ax],['B output X per hour|B sản lượng X mỗi giờ',1/v.bx]]},
 'rybczynski':{fields:[['labor','Labor endowment L|Nguồn lực lao động L',60,120,5,90],['capital','Capital endowment K|Nguồn lực vốn K',65,110,5,90]],calc:v=>[['Labor-intensive X|Hàng thâm dụng lao động X',(2*v.labor-v.capital)/3],['Capital-intensive Y|Hàng thâm dụng vốn Y',(2*v.capital-v.labor)/3]]},
 'gravity':{fields:[['oldCost','Initial iceberg cost|Chi phí iceberg ban đầu',1,2,.05,1.2],['newCost','New iceberg cost|Chi phí iceberg mới',1,2,.05,1.5],['elasticity','Substitution elasticity σ|Co giãn thay thế σ',2,8,.5,4]],calc:v=>{const ratio=(v.newCost/v.oldCost)**(1-v.elasticity);return [['Relative bilateral flow|Dòng song phương tương đối',ratio],['Partial flow change (%)|Thay đổi dòng riêng phần (%)',100*(ratio-1)]]}},

 'moral-hazard':{fields:[['highSuccess','High-effort success (%)|Thành công nỗ lực cao (%)',60,95,5,70],['lowSuccess','Low-effort success (%)|Thành công nỗ lực thấp (%)',5,55,5,40],['effortCost','Extra effort cost|Chi phí nỗ lực thêm',1,30,1,9],['bonus','Success bonus|Thưởng thành công',0,100,5,40]],calc:v=>{const diff=(v.highSuccess-v.lowSuccess)/100;return [['Minimum bonus for weak IC|Thưởng tối thiểu cho IC yếu',v.effortCost/diff],['Incremental expected utility|Lợi ích kỳ vọng tăng thêm',diff*v.bonus-v.effortCost]]}},
 'adverse-selection':{fields:[['lowClaim','Low-risk expected claim|Bồi thường kỳ vọng rủi ro thấp',0,50,1,20],['highClaim','High-risk expected claim|Bồi thường kỳ vọng rủi ro cao',50,150,1,80],['lowRetention','Low-risk enrollment retained (%)|Tỷ lệ nhóm rủi ro thấp còn tham gia (%)',0,100,5,100]],calc:v=>{const f=v.lowRetention/100;return [['Initial equal-pool fair premium|Phí thuần ban đầu nhóm bằng nhau',(v.lowClaim+v.highClaim)/2],['New actuarial premium|Phí thuần mới',(f*v.lowClaim+v.highClaim)/(1+f)],['High-risk share (%)|Tỷ trọng rủi ro cao (%)',100/(1+f)]]}},

 'nash-bargaining':{fields:[['surplus','Total transferable payoff|Tổng lợi ích chuyển nhượng',100,300,5,100],['outsideA','A disagreement payoff|Lợi ích bất đồng A',0,40,1,20],['outsideB','B disagreement payoff|Lợi ích bất đồng B',0,40,1,10],['weightA','A bargaining weight (%)|Trọng số thương lượng A (%)',5,95,5,50]],calc:v=>{const s=v.surplus-v.outsideA-v.outsideB,a=v.outsideA+s*v.weightA/100;return [['Incremental surplus|Thặng dư tăng thêm',s],['A payoff|Lợi ích A',a],['B payoff|Lợi ích B',v.surplus-a]]}},
 'repeated-games':{fields:[['deltaRep','Continuation discount δ|Hệ số tiếp diễn δ',0,.95,.05,.75]],calc:v=>{const d=v.deltaRep,c=3/(1-d),z=5+d/(1-d);return [['Cooperation payoff PV|PV hợp tác',c],['Deviation payoff PV|PV sai lệch',z],['Cooperation advantage|Lợi thế hợp tác',c-z],['Minimum δ (fixed T=5,R=3,P=1)|δ tối thiểu (T=5,R=3,P=1)',.5]]}},
 'auction-theory':{fields:[['valueA','Your private value|Giá trị riêng của bạn',10,200,5,100],['bidA','Your sealed bid|Giá đặt kín của bạn',0,200,5,100],['rivalBid','Highest rival bid|Giá đối thủ cao nhất',0,200,5,80]],calc:v=>{const wins=v.bidA>v.rivalBid;return [['Win (1=yes; ties lose)|Thắng (1=có; hòa thua)',wins?1:0],['Second-price payment|Thanh toán giá thứ hai',wins?v.rivalBid:0],['Second-price utility|Lợi ích giá thứ hai',wins?v.valueA-v.rivalBid:0],['First-price utility (same bids)|Lợi ích giá thứ nhất (cùng giá đặt)',wins?v.valueA-v.bidA:0]]}},

 'information-cascades':{fields:[['signalAccuracy','Signal accuracy (%)|Độ chính xác tín hiệu (%)',55,95,5,60],['positive','Revealed positive signals|Tín hiệu dương đã lộ',0,5,1,2],['negative','Revealed negative signals|Tín hiệu âm đã lộ',0,5,1,1]],calc:v=>{const p=v.signalAccuracy/100,o=(p/(1-p))**(v.positive-v.negative);return [['Posterior odds|Odds hậu nghiệm',o],['Posterior probability (%)|Xác suất hậu nghiệm (%)',100*o/(1+o)]]}},
 'hyperbolic-discounting':{fields:[['early','Earlier reward|Khoản sớm',10,200,5,100],['later','Later reward|Khoản muộn',10,250,5,120],['presentBias','Present bias β|Thiên lệch hiện tại β',.1,1,.05,.7],['discount','Per-period δ|Hệ số mỗi kỳ δ',.5,1,.01,.95]],calc:v=>[['Earlier reward today|Khoản sớm hôm nay',v.early],['Later reward today|Khoản muộn hôm nay',v.presentBias*v.discount*v.later],['Earlier reward one period before|Khoản sớm nhìn từ kỳ trước',v.presentBias*v.discount*v.early],['Later reward one period before|Khoản muộn nhìn từ kỳ trước',v.presentBias*v.discount**2*v.later]]},

 'loss-aversion':{fields:[['gain','Potential gain|Khoản được',0,300,5,120],['loss','Potential loss|Khoản mất',5,200,5,100],['prob','Gain probability (%)|Xác suất được (%)',5,95,5,50],['lambdaLoss','Loss coefficient|Hệ số mất mát',1,4,.1,2]],calc:v=>{const p=v.prob/100;return [['Expected monetary change|Thay đổi tiền kỳ vọng',p*v.gain-(1-p)*v.loss],['Expected subjective value|Giá trị chủ quan kỳ vọng',p*v.gain-(1-p)*v.lambdaLoss*v.loss],['Break-even gain (subjective)|Khoản được hòa giá trị',(1-p)*v.lambdaLoss*v.loss/p]]}},
 'anchoring':{fields:[['anchor','Initial anchor|Neo ban đầu',0,200,5,150],['benchmark','Independent benchmark|Chuẩn độc lập',0,200,5,100],['adjustment','Adjustment (%)|Điều chỉnh (%)',0,100,5,60]],calc:v=>{const j=v.anchor+v.adjustment/100*(v.benchmark-v.anchor);return [['Illustrative judgment|Phán đoán minh họa',j],['Gap from benchmark|Chênh so chuẩn',j-v.benchmark]]}},

 'merton-credit':{fields:[['assets','Asset value|Giá trị tài sản',20,200,1,100],['face','Debt face value|Mệnh giá nợ',20,200,1,80],['time','Years to maturity|Kỳ hạn năm',.1,5,.1,1],['rate','Continuous risk-free rate (%)|Lãi phi rủi ro (%)',-2,15,.1,5],['vol','Asset volatility (%)|Biến động tài sản (%)',5,100,1,20]],calc:v=>{const T=v.time,r=v.rate/100,s=v.vol/100,d2=(Math.log(v.assets/v.face)+(r-s*s/2)*T)/(s*Math.sqrt(T)),d1=d2+s*Math.sqrt(T),eq=v.assets*erNormal(d1)-v.face*Math.exp(-r*T)*erNormal(d2);return [['Equity model value|Giá trị vốn cổ phần mô hình',eq],['Debt model value|Giá trị nợ mô hình',v.assets-eq],['Risk-neutral default probability (%)|Xác suất vỡ nợ trung lập rủi ro (%)',100*erNormal(-d2)],['d₂',d2]]}},
 'term-structure':{fields:[['one','1-year zero rate (%)|Zero rate 1 năm (%)',-2,15,.1,3],['two','2-year zero rate (%)|Zero rate 2 năm (%)',-2,15,.1,4]],calc:v=>[['Implied 1y1y forward (%)|Lãi kỳ hạn 1y1y (%)',100*((1+v.two/100)**2/(1+v.one/100)-1)]]},

 'bsm':{fields:[['spot','Spot price|Giá cơ sở',20,200,1,100],['strike','Strike price|Giá thực hiện',20,200,1,100],['time','Years to maturity|Kỳ hạn năm',.05,5,.05,1],['rate','Continuous rate (%)|Lãi ghép liên tục (%)',-2,15,.1,5],['yield','Dividend yield (%)|Suất cổ tức (%)',0,10,.1,0],['vol','Annual volatility (%)|Biến động năm (%)',1,100,1,20]],calc:v=>{const [c,p,d1,d2]=erOption(v);return [['European call|Quyền chọn mua châu Âu',c],['European put|Quyền chọn bán châu Âu',p],['d₁',d1],['d₂',d2]]}},
 'modigliani-miller':{fields:[['vu','Unlevered value|Giá trị không nợ',100,500,10,100],['debt','Permanent debt|Nợ vĩnh viễn',0,80,1,40],['tax','Corporate tax (%)|Thuế doanh nghiệp (%)',0,40,1,25],['ru','Unlevered cost (%)|Chi phí vốn không nợ (%)',5,20,.1,10],['rd','Debt cost (%)|Chi phí nợ (%)',0,5,.1,5]],calc:v=>{const tax=v.tax/100,vl=v.vu+tax*v.debt,E=vl-v.debt,re=v.ru+(v.ru-v.rd)*(1-tax)*v.debt/E;return [['Levered value|Giá trị có nợ',vl],['Equity value|Giá trị vốn cổ phần',E],['Cost of equity (%)|Chi phí vốn cổ phần (%)',re],['After-tax WACC (%)|WACC sau thuế (%)',(E*re+v.debt*v.rd*(1-tax))/vl]]}},

 'capm':{fields:[['rf','Risk-free rate (%)|Lãi phi rủi ro (%)',0,10,.1,3],['erp','Equity risk premium (%)|Phần bù cổ phiếu (%)',0,15,.1,6],['beta','Market beta|Beta thị trường',-1,3,.1,1.2]],calc:v=>[['CAPM expected return (%)|Lợi suất CAPM kỳ vọng (%)',v.rf+v.erp*v.beta]]},
 'fama-french':{fields:[['rf','Risk-free rate (%)|Lãi phi rủi ro (%)',0,10,.1,3],['erp','Market premium (%)|Phần bù thị trường (%)',0,15,.1,6],['smb','SMB premium (%)|Phần bù SMB (%)',-5,10,.1,2],['hml','HML premium (%)|Phần bù HML (%)',-5,10,.1,3],['beta','Market loading|Hệ số thị trường',-1,3,.1,1.1],['s','SMB loading|Hệ số SMB',-2,2,.1,.4],['h','HML loading|Hệ số HML',-2,2,.1,-.2]],calc:v=>[['Zero-alpha benchmark (%)|Chuẩn alpha bằng 0 (%)',v.rf+v.beta*v.erp+v.s*v.smb+v.h*v.hml],['Market contribution (pp)|Đóng góp thị trường (điểm %)',v.beta*v.erp],['Size contribution (pp)|Đóng góp quy mô (điểm %)',v.s*v.smb],['Value contribution (pp)|Đóng góp giá trị (điểm %)',v.h*v.hml]]},

 'is-lm':{fields:[['isShift','IS shift|Dịch chuyển IS',-40,60,5,0],['lmShift','LM rate shift|Dịch chuyển lãi LM',-2,2,.1,0]],calc:v=>{const Y=(280+v.isShift+20*v.lmShift)/2,i=.05*Y-4-v.lmShift;return [['Y',Y],['i (%)',i]]}},
 'quantity-money':{fields:[['moneyGrowth','Money growth (%)|Tăng tiền (%)',-10,30,1,10],['velocityGrowth','Velocity growth (%)|Tăng tốc độ tiền (%)',-20,20,1,-5],['realGrowth','Real output growth (%)|Tăng sản lượng thực (%)',-5,15,1,3]],calc:v=>[['Exact inflation (%)|Lạm phát chính xác (%)',100*((1+v.moneyGrowth/100)*(1+v.velocityGrowth/100)/(1+v.realGrowth/100)-1)],['Approximation (%)|Xấp xỉ (%)',v.moneyGrowth+v.velocityGrowth-v.realGrowth]]},
 'taylor-rule':{fields:[['neutralRate','Neutral real rate (%)|Lãi thực trung tính (%)',-2,5,.1,2],['inflationRate','Inflation (%)|Lạm phát (%)',-2,10,.1,4],['targetRate','Inflation target (%)|Mục tiêu lạm phát (%)',0,5,.1,2],['outputGap','Output gap (%)|Khoảng cách sản lượng (%)',-8,8,.1,-1]],calc:v=>[['Illustrative policy rate (%)|Lãi suất chuẩn minh họa (%)',v.neutralRate+v.inflationRate+.5*(v.inflationRate-v.targetRate)+.5*v.outputGap]]}
};
const macroState={};for(const [id,spec] of Object.entries(macroSpecs))macroState[id]=Object.fromEntries(spec.fields.map(f=>[f[0],f[5]]));
function macroResults(id){const spec=macroSpecs[id],v=macroState[id];let plot='';if(id==='is-lm'){const X=Y=>38+Y/250*245,Y=i=>165-(i+5)/20*145;const [a,b]=spec.calc(v);const line=(fn,color)=>'<path d="M'+X(0)+' '+Y(fn(0))+' L'+X(250)+' '+Y(fn(250))+'" stroke="'+color+'" stroke-width="2" fill="none"/>';plot='<svg class="er-plot" viewBox="0 0 310 190" role="img" aria-label="IS LM equilibrium"><defs><clipPath id="er-is-clip"><rect x="38" y="20" width="245" height="145"/></clipPath></defs><path d="M38 20 V165 H283" stroke="#999" fill="none"/><g clip-path="url(#er-is-clip)">'+line(y=>(200+v.isShift-y)/20,'#315b49')+line(y=>.05*y-4-v.lmShift,'#777')+'<circle cx="'+X(a[1])+'" cy="'+Y(b[1])+'" r="4" fill="#222"/></g><text x="4" y="14" font-size="10">i (%)</text><text x="280" y="182" font-size="10">Y</text><text x="250" y="14" font-size="10">IS / LM</text></svg>'}return plot+'<div class="er-macro-results">'+spec.calc(v).map(([label,val])=>'<div><span class="er-small">'+L(label)+'</span><strong>'+val.toFixed(2)+'</strong></div>').join('')+'</div>'}
function macroModel(id){const spec=macroSpecs[id],v=macroState[id];return '<div class="er-macro-model"><h3>'+L('Interactive illustration|Mô phỏng tương tác')+'</h3><div data-macro-result aria-live="polite" aria-atomic="true">'+macroResults(id)+'</div>'+spec.fields.map(([key,label,min,max,step])=>'<label class="er-slider">'+L(label)+'<b>'+v[key]+'</b><input type="range" data-macro="'+e(key)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v[key]+'"></label>').join('')+'<button class="er-save" data-macro-reset>'+L('Reset|Đặt lại')+'</button><p class="er-small">'+L('Illustrative assumptions only, not a forecast or actual policy recommendation.|Giả định minh họa, không phải dự báo hay khuyến nghị chính sách thực tế.')+'</p></div>'}

const formulaNotes={
 'prospect':'Common later power-function parameterization; not the full 1979 prospect theory model.|Dạng hàm lũy thừa phổ biến về sau; không phải toàn bộ mô hình lý thuyết triển vọng năm 1979.',
 'scale':'Long-run minimum cost at output Q.|Chi phí tối thiểu dài hạn tại sản lượng Q.',
 'schumpeterian':'Illustrative Poisson innovation process over one unit of time.|Quá trình đổi mới Poisson minh họa trong một đơn vị thời gian.',
 'firm-theory':'First-order conditions for an interior solution.|Điều kiện bậc nhất tại nghiệm nội.',
 'multiplier':'First equation: basic fixed-price model. Second: proportional tax and marginal imports.|Công thức đầu: mô hình giá cố định cơ bản. Công thức sau: thuế tỷ lệ và nhập khẩu cận biên.',
 'say-law':'Closed economy without government, realized quantities; an accounting identity.|Nền kinh tế đóng không có chính phủ, các đại lượng thực hiện; đồng nhất thức kế toán.',
 'permanent-income':'Constant real consumption over T periods.|Tiêu dùng thực không đổi trong T kỳ.',
 'life-cycle':'Zero interest rate, no bequest, equal consumption across periods.|Lãi suất bằng 0, không để lại thừa kế, tiêu dùng bằng nhau giữa các kỳ.',
 'lucas-critique':'Illustration only; reduced-form effects depend on expectation formation.|Chỉ minh họa; tác động dạng rút gọn phụ thuộc cách hình thành kỳ vọng.',
 'nk-dsge':'Variables expressed in consistent deviations.|Các biến được biểu diễn bằng độ lệch nhất quán.',
 'fiscal-price-level':'Simplified nominal-debt valuation.|Định giá nợ danh nghĩa dạng đơn giản.',
 'efficient-frontier':'Other portfolio constraints can be added as needed.|Có thể bổ sung các ràng buộc danh mục khi cần.',
 'cml':'Applies to efficient portfolios.|Áp dụng cho danh mục hiệu quả.',
 'consumption-capm':'Returns in gross form (1 + net return).|Lợi suất gộp (1 + lợi suất ròng).',
 'intertemporal-capm':'Illustrative factor representation.|Biểu diễn nhân tố minh họa.',
 'dividend-irrelevance':'Fixed investment and equivalent financing.|Đầu tư cố định và tài trợ tương đương.',
 'agency':'All amounts expressed in consistent present values.|Mọi khoản được quy về giá trị hiện tại nhất quán.',
 'term-structure':'Annual compounding; the yield decomposition is approximate.|Ghép lãi hằng năm; phân rã lợi suất mang tính xấp xỉ.',
 'herd-behavior':'s(a) is the observed share choosing action a.|s(a) là tỷ lệ quan sát được chọn hành động a.',
 'information-cascades':'Only for independently observed signals.|Chỉ áp dụng cho các tín hiệu quan sát độc lập.',
 'adaptive-markets':'Capacity can affect both gross alpha and implementation costs.|Quy mô có thể ảnh hưởng cả alpha gộp và chi phí triển khai.',
 'narrative-economics':'Compare normalized shares over time.|So sánh tỷ lệ đã chuẩn hóa qua thời gian.',
 'adverse-selection':'Excludes expense and profit loading.|Chưa tính phần phụ phí chi phí và lợi nhuận.',
 'contract-theory':'Illustrative CARA-normal risk-sharing compensation.|Thù lao chia sẻ rủi ro CARA–chuẩn minh họa.',
 'incentive-compatibility':'BIC applies the conditional expectation over other agents’ types to both sides.|BIC lấy kỳ vọng có điều kiện theo kiểu của các tác nhân khác cho hai vế.',
 'absolute-advantage':'The inequality gives A an absolute advantage in product X.|Bất đẳng thức cho thấy A có lợi thế tuyệt đối ở sản phẩm X.',
 'heckscher-ohlin':'First: capital abundance. Second: capital intensity of X.|Đầu tiên: độ dồi dào vốn. Tiếp theo: cường độ vốn của X.',
 'stolper-samuelson':'Fixed unit inputs; X is labor-intensive.|Hệ số đầu vào cố định; X thâm dụng lao động.',
 'rybczynski':'Fixed coefficients; X is labor-intensive.|Hệ số cố định; X thâm dụng lao động.',
 'economic-geography':'Market-access illustration, not a full spatial equilibrium.|Minh họa tiếp cận thị trường, không phải cân bằng không gian đầy đủ.',
 'ppp':'Last equation assumes relative purchasing power parity.|Phương trình cuối giả định ngang giá sức mua tương đối.',
 'mundell-fleming':'Illustrative system; a higher q denotes real depreciation.|Hệ minh họa; q tăng biểu thị mất giá thực.',
 'j-curve':'Trade balance measured in domestic currency.|Cán cân thương mại đo bằng nội tệ.',
 'marshall-lerner':'First-order approximation at initially balanced trade.|Xấp xỉ bậc nhất tại cán cân thương mại ban đầu cân bằng.',
 'lewis':'Holding marginal products fixed.|Giữ nguyên sản phẩm cận biên.',
 'capability-approach':'No universal scalar formula; this ratio is an illustration only.|Không có công thức vô hướng phổ quát; tỷ lệ này chỉ là minh họa.',
 'institutions-development':'Assumes zero recovery upon expropriation.|Giả định không thu hồi được vốn khi bị tước đoạt.',
 'resource-curse':'Other fiscal revenues held constant.|Giữ nguyên các nguồn thu ngân sách khác.',
 'dutch-disease':'E is domestic currency per unit of foreign currency.|E là số đơn vị nội tệ trên một đơn vị ngoại tệ.',
 'rct':'Z is randomized assignment.|Z là chỉ định ngẫu nhiên.',
 'labor-search':'Two-state steady-state flow model.|Mô hình dòng hai trạng thái ở cân bằng dừng.',
 'labor-monopsony':'Second equation applies to the interior optimum.|Phương trình thứ hai áp dụng tại nghiệm nội.',
 'allais-paradox':'Expected-utility equality for the paired lotteries in the example.|Đẳng thức lợi ích kỳ vọng cho các cặp xổ số trong ví dụ.',
 'probability-econometrics':'Fixed independent Bernoulli sequence.|Chuỗi Bernoulli độc lập cố định.',
 'market-power-regulation':'e denotes the real cost of cost-reduction effort.|e là chi phí thực của nỗ lực giảm chi phí.',
 'frisch-tinbergen':'Impulse response for a unit shock.|Phản ứng xung lực với cú sốc đơn vị.'
};
const conceptualFormula={
 'coase':'Make or buy: compare total relevant governance costs.|Tự sản xuất hay mua ngoài: so sánh tổng chi phí quản trị liên quan.',
 'commons':'No universal closed-form equation|Không có phương trình dạng đóng phổ quát',
 'framing':'Frame-invariance benchmark: the same distribution of final outcomes implies the same expected utility under fixed preferences.|Chuẩn bất biến theo cách trình bày: cùng phân phối kết quả cuối cùng dẫn đến cùng lợi ích kỳ vọng khi sở thích không đổi.',
 'subgame-perfect':'The restriction of the strategy profile to every subgame must be a Nash equilibrium of that subgame.|Chiến lược giới hạn trong mọi trò chơi con phải là cân bằng Nash của trò chơi con đó.'
};
function formulaBlock(x){
 const latex=window.CFA_RESEARCH_LATEX?.[x.id];
 if(!latex)return '<div class="er-model er-model-concept">'+L(conceptualFormula[x.id]||x.formula)+'</div>';
 const note=formulaNotes[x.id];
 return '<div class="er-model er-math" tabindex="0" data-er-tex="'+e(latex)+'"><span class="er-math-fallback">'+e(t(x.formula))+'</span></div>'+(note?'<p class="er-formula-note">'+L(note)+'</p>':'');
}
let erMathLoading;
function erMathEngine(){
 if(window.MathJax?.tex2svgPromise)return Promise.resolve(window.MathJax);
 if(erMathLoading)return erMathLoading;
 erMathLoading=new Promise((resolve,reject)=>{
  const urls=['https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js','https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js'];
  const attempt=i=>{
   if(i>=urls.length){reject(new Error('Math renderer unavailable'));return}
   window.MathJax={startup:{typeset:false},svg:{fontCache:'none'},tex:{packages:{'[+]':['ams']}}};
   const script=document.createElement('script');script.src=urls[i];script.async=true;
   script.onload=()=>{const mj=window.MathJax;Promise.resolve(mj.startup?.promise).then(()=>{if(typeof mj.tex2svgPromise!=='function')throw Error('Math renderer not initialized');resolve(mj)}).catch(()=>{script.remove();attempt(i+1)})};
   script.onerror=()=>{script.remove();attempt(i+1)};
   document.head.appendChild(script);
  };attempt(0);
 }).catch(err=>{erMathLoading=null;throw err});
 return erMathLoading;
}
function renderMath(root){
 const nodes=Array.from(root.querySelectorAll?.('[data-er-tex]')||[]).filter(node=>!node.closest?.('details:not([open])'));
 if(!nodes.length)return;
 erMathEngine().then(async mj=>{
  for(const node of nodes){
   if(!node.isConnected||node.dataset.erRendered==='true')continue;
   try{
    const result=await mj.tex2svgPromise(node.dataset.erTex,{display:true});
    if(!node.isConnected||result.querySelector?.('[data-mml-node="merror"]'))continue;
    node.replaceChildren(result);node.dataset.erRendered='true';
   }catch(_){/* Keep the accessible original notation as a fallback. */}
  }
 }).catch(()=>{});
}
function model(x){return formulaBlock(x)+'<p>'+L(x.variables)+'</p><div data-model-chart>'+(x.id==='prospect'?chartProspect():x.id==='solow'?chartSolow():macroSpecs[x.id]?macroModel(x.id):'')+'</div>'}
const tabs=[['overview','Overview|Tổng quan'],['model','Model & Formula|Mô hình'],['evidence','Evidence|Bằng chứng'],['application','Applications|Ứng dụng'],['criticism','Criticism|Phản biện'],['related','Related Theories|Liên quan'],['source','Sources|Nguồn tài liệu']];

const additionalPortraits=[
 ['Alfred Marshall',['Alfred Marshall'],'Alfred_Marshall.jpg','C. Vandyk Limited photographers','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'],
 ['Robert Solow',['Robert Solow'],'Robert_Solow_by_Olaf_Storbeck.jpg','Olaf Storbeck','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/'],
 ['Oliver Williamson',['Oliver Williamson','Oliver E. Williamson'],'Oliver_E._Williamson.jpg','Siivetjasilmat','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 ['Ronald Coase',['Ronald Coase'],'Coase-2008.jpg','University of Chicago Law School','Attribution-only permission','https://commons.wikimedia.org/wiki/File:Coase-2008.jpg'],
 ['John Nash',['John Nash','John F. Nash Jr.'],'John_Nash_headshot.png','Videesha','Public domain (author release)','https://creativecommons.org/publicdomain/mark/1.0/'],
 ["John Hicks",["John Hicks","John R. Hicks","John Richard Hicks"],"John_Hicks_1972.jpg","Unknown photographer (Associated Press), 1972","Public domain in the US (no copyright notice)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["David Ricardo",["David Ricardo"],"Portrait_of_David_Ricardo_by_Thomas_Phillips.jpg","Thomas Phillips; National Portrait Gallery","Public domain / PDM","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Arthur Pigou",["Arthur Pigou","Arthur Cecil Pigou"],"Arthur_Cecil_Pigou_(c._1918-1921).jpg","Historical photograph, c. 1918–1921; see source record","Public domain in the US / PDM","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Franco Modigliani",["Franco Modigliani"],"Franco_Modigliani.jpg","Umofomia; subsequent Commons edits","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Kenneth Arrow",["Kenneth Arrow","Kenneth J. Arrow"],"Kenneth_Arrow,_Stanford_University.jpg","Linda A. Cicero / Stanford News Service","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Robert Shiller",["Robert Shiller","Robert J. Shiller"],"Robert_J._Shiller_(50372668186).jpg","Bengt Nyman","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Richard Thaler",["Richard Thaler","Richard H. Thaler"],"Richard_Thaler_Chatham.jpg","Chatham House; existing Commons crop","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Eugene Fama",["Eugene Fama","Eugene F. Fama"],"Eugene_F._Fama_(50372828402).jpg","Bengt Nyman","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Robert C. Merton",["Robert C. Merton","Robert Cox Merton"],"Robert_C._Merton.jpg","Digarnick (English Wikipedia)","Public domain (author release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Bengt Holmström",["Bengt Holmström","Bengt Holmstrom"],"Bengt_Holmström.jpg","Soppakanuuna","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Carl Menger",["Carl Menger"],"Carl_Menger_portrait.jpg","Josef Löwy; Austrian National Library","Public domain / PDM","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["W. S. Jevons",["W. S. Jevons","William Stanley Jevons"],"PSM_V11_D660_William_Stanley_Jevons.jpg","Unknown artist; Popular Science Monthly, 1877","Public domain","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Irving Fisher",["Irving Fisher"],"Prof._Irving_Fisher_of_Yale_-_photo._by_Bain_News_Service,_New_York._LCCN90711701.jpg","Bain News Service / Library of Congress","Public domain in the US","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["J. S. Mill",["J. S. Mill","John Stuart Mill"],"John_Stuart_Mill_by_John_Watkins,_1865.jpg","John Watkins, 1865","Public domain / PDM","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Abhijit Banerjee",["Abhijit Banerjee","Abhijit V. Banerjee"],"Abhijit_Banerjee_at_the_2025_Jaipur_Literature_Festival.jpg","Jalapenopopperz4lyfe","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["Jeffrey Sachs",["Jeffrey Sachs","Jeffrey D. Sachs"],"Jeffrey_Sachs.jpg","Elekes Andor","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["William Sharpe",["William Sharpe","William F. Sharpe","William Forsyth Sharpe"],"William_sharpe_2007.jpg","Larry D. Moore","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["George Akerlof",["George Akerlof","George A. Akerlof"],"George_Akerlof.jpg","Yan Chi Vinci Chow","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Michael Spence",["Michael Spence","A. Michael Spence"],"A_Michael_Spence.jpg","Robert Scoble","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["James Tobin",["James Tobin"],"James_Tobin_close-up_(cropped).jpg","Landesarchiv Baden-Württemberg, Fotograf: Marlis Decker; existing Commons crop","CC BY 3.0 DE","https://creativecommons.org/licenses/by/3.0/de/"],
 ["Edmund Phelps",["Edmund Phelps","Edmund S. Phelps"],"Edmund_Phelps_2008-01-23.jpg","Robert Scoble; existing Commons crop","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Paul Krugman",["Paul Krugman"],"Paul_Krugman_close-up_(cropped).jpg","David Shankbone; existing Commons crop","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Robert Mundell",["Robert Mundell","Robert A. Mundell"],"Robert_Mundell_(headshot).jpg","Economicforum; existing Commons crop","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Gary Becker",["Gary Becker","Gary S. Becker"],"37._St.Gallen_Symposium-Gary_S._Becker-HSGN_028-01898.JPG","Universitätsarchiv St.Gallen | HSGN 028/01898","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Oliver Hart",["Oliver Hart","Oliver D. Hart"],"Prof._Oliver_Hart_close-up_(cropped).jpg","Bengt Nyman; existing Commons crop","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Paul Milgrom",["Paul Milgrom","Paul R. Milgrom"],"Paul_Milgrom_close-up_(cropped).jpg","Eva Meyersson Milgrom; existing Commons crop","Public domain (author release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Robert Lucas",["Robert Lucas","Robert E. Lucas Jr.","Robert Lucas Jr."],"Robert_E._Lucas_Jr._close-up_(cropped).jpg","Centro de Estudios Públicos; existing Commons crop","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["David Card",["David Card"],"David_Card.jpg","David Card (as credited on Commons)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Joan Robinson",["Joan Robinson"],"Joan_Robinson_(1973)_(cropped).jpg","W. Punt / Anefo / Nationaal Archief; existing Commons crop by JB Hoang Tam","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/"],
 ["Léon Walras",["Léon Walras","Leon Walras"],"Portrait_of_Léon_Walras_1862_extract.png","Philippe-Félix Dupuis (painter); photographic reproduction by Claude Bornand; Commons extract","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Joseph Schumpeter",["Joseph Schumpeter","Joseph Alois Schumpeter"],"Joseph_Schumpeter_c1910.png","Unknown photographer; Harvard University Archives HUGBS 276.90p (2); existing retouch","Public domain in the US","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Philippe Aghion",["Philippe Aghion"],"Philippe_Aghion,_2025_Nobel_laureate_at_2025_Nobel_lecture.jpg","Karen Zhou","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Peter Howitt",["Peter Howitt","Peter Wilkinson Howitt"],"Peter_Howitt,_2025_Nobel_laureate_in_economic_sciences_at_2025_Nobel_lecture.jpg","Karen Zhou","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Leonid Hurwicz",["Leonid Hurwicz"],"Leonid_Hurwicz_(square).jpg","Dong Oh; square crop by Juan Pablo Arancibia Medina","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Robert Aumann",["Robert Aumann","Robert J. Aumann"],"Robert_Aumann_2010.jpg","DMY","Attribution-only permission","https://commons.wikimedia.org/wiki/File:Robert_Aumann_2010.jpg"],
 ["Cass Sunstein",["Cass Sunstein","Cass R. Sunstein"],"Cass_Sunstein_in_2008_(3x4_cropped).jpg","Matthew W. Hutchins / Harvard Law Record; existing Commons crop","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Herbert A. Simon",["Herbert A. Simon","Herbert Simon","Herbert Alexander Simon"],"Herbert_simon_red_cropped.jpg","Richard Rappaport (painted portrait); crop by Jochen Burghardt","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Jan Tinbergen",["Jan Tinbergen"],"Jan_Tinbergen_1986_(cropped).jpg","R. C. Croes / Anefo / Nationaal Archief; crop by JB Hoang Tam","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/"],
 ["Roger Myerson",["Roger Myerson","Roger B. Myerson"],"Roger_Myerson_close-up_(cropped).jpg","University of Chicago photo; original uploader MS!Mit8rd; existing Commons crop (per source)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Myron Scholes",["Myron Scholes","Myron S. Scholes"],"Myron Scholes close-up (cropped).jpg","Markus Prantl; Commons crop by JB Hoang Tam 2","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Robert Engle",["Robert Engle","Robert F. Engle"],"Robert Engle SantiagoWEAI2017.png","Econterms","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Lars Peter Hansen",["Lars Peter Hansen","Lars P. Hansen"],"Lars Peter Hansen photo in 2007.jpg","Ricardomayer at English Wikipedia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Douglas Diamond",["Douglas Diamond","Douglas W. Diamond"],"Douglas Diamond.jpg","White House; U.S. federal government photograph","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Philip Dybvig",["Philip Dybvig","Philip H. Dybvig"],"Philip Dybvig - Nobel 2022 Group - 52637857287 (cropped).jpg","US Embassy Sweden; crop of Nobel 2022 Group photograph","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Friedrich Hayek",["Friedrich Hayek","Friedrich A. Hayek","Friedrich von Hayek"],"Hayek.jpg","Original photographer unknown; derivative by Pessimist2006; Commons border removal by Sebastian Wallroth","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Karl Marx",["Karl Marx"],"Karl Marx.png","John Jabez Edwin Mayall (1875); Wikimedia Commons reproduction","Public domain (US; historical photograph)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Vilfredo Pareto",["Vilfredo Pareto"],"Vilfredo Pareto 1870s.jpg","Unknown photographer, 1870s; source popso.it","Public domain (anonymous historical work)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["François Quesnay",["François Quesnay","Francois Quesnay"],"Quesnay Portrait.jpg","Unknown painter, after 1743; historical portrait reproduction","Public domain / PD-Art","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Jean-Baptiste Say",["Jean-Baptiste Say"],"Jean-Baptiste Say by Achille Devéria.jpg","Achille Devéria; historical portrait reproduction","Public domain","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Ben Bernanke",["Ben Bernanke","Ben S. Bernanke"],"Ben Bernanke official portrait.jpg","Federal Reserve official portrait","Public domain (US Federal Reserve)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Finn Kydland",["Finn Kydland","Finn E. Kydland","Finn Erling Kydland"],"Finn E Kydland 2015 (cropped).jpg","Narodowy Bank Polski; existing Commons crop","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],
 ["Edward Prescott",["Edward Prescott","Edward C. Prescott"],"Edward C. Prescott.jpg","White House photo by Tina Hager","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["John Taylor",["John Taylor","John B. Taylor"],"JohnBTaylor.jpg","U.S. Department of the Treasury","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Bertil Ohlin",["Bertil Ohlin"],"BertilOhlin.jpg","Jan de Meyere / Stockholms stadsmuseum","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Douglass C. North",["Douglass C. North","Douglass North"],"Douglass North 1979.jpg","James O. Sneddon (University of Washington)","Public domain in the US (1978–1989 publication without notice; see territorial caveat on source)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Lawrence Summers",["Lawrence Summers","Lawrence H. Summers","Larry Summers"],"Lawrence Summers Treasury portrait.jpg","United States Department of the Treasury","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Stanley Fischer",["Stanley Fischer","Stan Fischer"],"Stanley Fischer, Governor of the Central Bank of Israel.jpg","World Economic Forum / swiss-image.ch / Remy Steinegger","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],
 ["Gordon Tullock",["Gordon Tullock"],"Gordon tullock.jpg","Joshua Paquin","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Tjalling Koopmans",["Tjalling Koopmans","Tjalling C. Koopmans"],"TjallingKoopmans1967 (cropped).jpg","Eric Koch for Anefo / Nationaal Archief; existing Commons crop","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/"],
 ["Daron Acemoglu",["Daron Acemoglu","Daron Acemoğlu"],"Daron Acemoglu.jpg","M. Weitzel","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Simon Johnson",["Simon Johnson"],"Simon Johnson, 2024 Nobel Prize Laureate in Economics 4 (cropped).jpg","John Sears; existing Commons crop","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Claudia Goldin",["Claudia Goldin"],"Claudia Goldin Headshot.jpg","Editing1088","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Alan Krueger",["Alan Krueger","Alan B. Krueger"],"Alan Krueger official portrait.jpg","United States Department of the Treasury","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Esther Duflo",["Esther Duflo"],"Nobel 9 Dec 2019 Esther Duflo.jpg","US Embassy Sweden","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Michael Kremer",["Michael Kremer"],"Nobel 9 Dec 2019 Michael Kremer.jpg","US Embassy Sweden; existing Commons crop","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Angus Deaton",["Angus Deaton"],"Angus Deaton 5289-2015.jpg","Bengt Nyman","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Paul Romer",["Paul Romer","Paul M. Romer"],"Paul Romer in 2005.jpg","Doerrb at English Wikipedia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Joshua Angrist",["Joshua Angrist","Joshua D. Angrist"],"Joshua Angrist close-up (cropped).jpg","MeJudice; existing Commons crop","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Christopher Pissarides",["Christopher Pissarides","Christopher A. Pissarides"],"Christopher Pissarides Wiki MR2013.jpg","Magnus Rew; existing Commons crop","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Reinhard Selten",["Reinhard Selten"],"Reinhard Selten.jpg","Tohma","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Alvin Roth",["Alvin Roth","Alvin E. Roth"],"Alvin E. Roth 1 2012.jpg","Bengt Nyman","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Lloyd Shapley",["Lloyd Shapley","Lloyd S. Shapley"],"Lloyd Shapley close-up (cropped).jpg","Bengt Nyman; crop by JB Hoang Tam 2","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Peter Diamond",["Peter Diamond","Peter A. Diamond"],"Peter Diamond close-up (cropped).jpg","Pete Souza / White House; crop by JB Hoang Tam 2","Public domain (US federal government)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Eric Maskin",["Eric Maskin","Eric S. Maskin"],"Eric Maskin at UCI.jpg","Janet Phelps / UCI Institute for Mathematical Behavioral Sciences","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Guido Imbens",["Guido Imbens","Guido W. Imbens"],"Guido Imbens 2025 Reprocessed.jpg","Cmichel67","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Jean Tirole",["Jean Tirole"],"Jean TIROLE 2020 (cropped).jpg","Jennyelle31; existing Commons crop","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Andrei Shleifer",["Andrei Shleifer"],"Andrei Shleifer.jpg","Manuel Castells / Universidad de Navarra; Flickr license reviewed on Commons","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],
 ["Simon Kuznets",["Simon Kuznets","Simon Smith Kuznets"],"Simon Kuznets 1971.jpg","Unknown photographer (Associated Press), 1971","Public domain in the US (published without notice; territorial caveats in source)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Thomas Robert Malthus",["Thomas Robert Malthus","Thomas Malthus"],"Thomas Robert Malthus. Photograph after an engraving. Wellcome V0028742.jpg","Wellcome Library, London; Wellcome Images V0028742","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["William Nordhaus",["William Nordhaus","William D. Nordhaus"],"William Nordhaus EM1B6043 (46234132921).jpg","Bengt Nyman","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["James J. Heckman",["James J. Heckman","James Heckman"],"James Heckman.jpg","Andreas Caranti (Trento Festival of Economics, 2009)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Andrew W. Lo",["Andrew W. Lo","Andrew Lo"],"ALo WhiteShirtTie 1.jpg","Massachusetts Institute of Technology Attribution; VRT ticket 2018012810003543","Attribution-only permission","https://commons.wikimedia.org/wiki/File:ALo_WhiteShirtTie_1.jpg"],
 ["Anne O. Krueger",["Anne O. Krueger","Anne Krueger"],"Anne O. Krueger (2004).jpg","International Monetary Fund; VRT ticket 2007052110013541","Public domain (IMF release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["James M. Buchanan",["James M. Buchanan","James McGill Buchanan"],"James Buchanan close-up (cropped).jpg","Atlas Network; existing Commons crop","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Vernon L. Smith",["Vernon L. Smith","Vernon Smith"],"Vernon L Smith.jpg","Universität Innsbruck","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["Andrew Weiss",["Andrew Weiss"],"Andrew Weiss bio.jpg","Weissassistant (own work, as credited on Commons)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Markus Brunnermeier",["Markus Brunnermeier","Markus K. Brunnermeier"],"ASSA 2025 - Markus Brunnermeier 01.jpg","Xuthoria / WikiPortraits","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Martha Nussbaum",["Martha Nussbaum","Martha C. Nussbaum"],"Martha Nussbaum 2010 (cropped).jpg","Sally Ryan; existing Commons crop","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["James A. Robinson",["James A. Robinson"],"James A. Robinson at 2024 Nobel Prize Conference 5 (cropped).jpg","Jennifer 8. Lee / WikiPortraits; crop by Phibeatrice","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Thomas C. Schelling",["Thomas C. Schelling","Thomas Schelling"],"Thomas C. Schelling.jpg","New America; Flickr license reviewed on Commons","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 ["Gunnar Myrdal",["Gunnar Myrdal"],"Gunnar Myrdal close-up (cropped).jpg","Bernard Gotfryd / Library of Congress; existing Commons crop","Public domain (Commons designation; LOC reports no known copyright restrictions)","https://www.loc.gov/item/2020732300/"]
,
 ["Antoine Augustin Cournot",["Antoine Augustin Cournot","Antoine-Augustin Cournot","Augustin Cournot"],"Antoine Augustin Cournot.jpg","Unknown photographer; nineteenth-century photograph","Public domain in the US (Commons designation; territorial caveats apply)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Joseph Bertrand",["Joseph Bertrand","Joseph Louis François Bertrand"],"Bertrand - Les Fondateurs de l astronomie moderne, 1865.jpg","Les Fondateurs de l’astronomie moderne (1865); historical reproduction","Public domain / PD-Art","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Friedrich von Wieser",["Friedrich von Wieser","Friedrich Freiherr von Wieser"],"Friedrich Freiherr von Wieser (1851–1926) by Ferdinand Schmutzer (1870–1928) 3832923.jpg","Ferdinand Schmutzer, circa 1910; Austrian National Library, PORT_00016004_01","Public domain / PDM","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Fischer Black",["Fischer Black","Fischer Sheffey Black"],"Fischer Black.JPG","Dalmatine at English Wikipedia","Public domain (author release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Thomas Sargent",["Thomas Sargent","Thomas J. Sargent","Thomas John Sargent"],"Thomas J. Sargent close-up (cropped).jpg","Holger Motzkau, Wikipedia/Wikimedia Commons; existing crop by JB Hoang Tam 2","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Christopher Sims",["Christopher Sims","Christopher A. Sims","Christopher Albert Sims"],"Christopher A. Sims close-up (cropped).jpg","Holger Motzkau, Wikipedia/Wikimedia Commons; existing Commons crop","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Gérard Debreu",["Gérard Debreu","Gerard Debreu"],"Gerard Debreu close-up (cropped).jpg","George M. Bergman; existing Commons crop by JB Hoang Tam 2; VRT 2018052510001311","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["William Vickrey",["William Vickrey","William Spencer Vickrey"],"William Vickrey (Scarsdale Inquirer, 1951) (cropped).jpg","Unknown photographer; Scarsdale Inquirer, 10 August 1951; existing crop by Howardcorn33","Public domain in the US (published without notice; territorial caveats apply)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Nicholas Kaldor",["Nicholas Kaldor","Lord Kaldor","Miklós Káldor"],"Nicholas Kaldor.jpg","London School of Economics; extracted from February 1979 reception photograph","Public domain (author release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Eli Heckscher",["Eli Heckscher","Eli F. Heckscher","Eli Filip Heckscher"],"Eli Heckscher SPA2.jpg","Unknown photographer; Swedish Portrait Archive (Portrattarkiv.se), uploaded by Salgo60","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["Arthur Lewis",["Arthur Lewis","W. Arthur Lewis","Sir Arthur Lewis","William Arthur Lewis"],"W Arthur Lewis speaking at a press conference (The Trenton Times, 1979).jpg","Bill Saunders / The Times (Trenton), 17 October 1979","Public domain in the US (no copyright notice or registration; territorial caveats apply)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["W. Brian Arthur",["W. Brian Arthur","Brian Arthur","William Brian Arthur"],"Brian Arthur (cropped).jpg","World Economic Forum / swiss-image.ch / Jolanda Flubacher; crop by Ellie Rodriguez","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],
 ["Roy Harrod",["Roy Harrod","Roy F. Harrod","Sir Roy Forbes Harrod"],"Sir Roy Forbes Harrod.jpg","Unknown photographer, Oxford Railway Club group photograph, 1920s; existing Commons crop by Леонид Макаров","Public domain in the UK (anonymous historical photograph; territorial and publication-right caveats apply)","https://commons.wikimedia.org/wiki/File:Sir_Roy_Forbes_Harrod.jpg"],
 ["Frank Ramsey",["Frank Ramsey","Frank P. Ramsey","Frank Plumpton Ramsey"],"FrankPlumptonRamseySktch.jpg","Patrick L. Gallegos / ELApro; 2017 drawn portrait, not a photograph","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["David Laibson",["David Laibson","David I. Laibson"],"David laibson 2007.jpg","Larry D. Moore (Nv8200pa), 29 October 2007","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 ["David Gale",["David Gale"],"David Gale 2003 (re-scanned) (cropped).jpg","George M. Bergman; existing Commons crop by Filetime; VRT 2018052510001311","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Maurice Allais",["Maurice Allais","Maurice Félix Charles Allais"],"ALLAIS PN Maurice-24x30-2001.jpg","Studio Harcourt Paris, 2001","CC BY 3.0","https://creativecommons.org/licenses/by/3.0/"],
 ["Lawrence R. Klein",["Lawrence R. Klein","Lawrence Klein","Lawrence Robert Klein"],"Lawrence Robert Klein close-up (cropped).jpg","AshokanMtn, Legatum Center inauguration, 20 October 2008; existing Commons crop by JB Hoang Tam 2","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Abba Lerner",["Abba Lerner","Abba P. Lerner","Abba Ptachya Lerner"],"Abba Lerner.jpg","London School of Economics Library, 1938; existing Commons crop by ArthurWilliamJack","Public domain (LSE release)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Maurice Obstfeld",["Maurice Obstfeld","Maurice Moses Obstfeld"],"P030515PS-0255 (20283632383) (cropped).jpg","Pete Souza / Official White House photograph, 5 March 2015; existing Commons crop by FaNoFtHeAiRiCeLaNd","Public domain (US federal government; no endorsement implied)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Alvin Hansen",["Alvin Hansen","Alvin Harvey Hansen","Alvin H. Hansen","Alvin W. Hansen"],"Prof. Alvin W. Hansen of Harvard U. before Senate Unemployment & Relief Comm. Hearings LCCN2016878028 (cropped).jpg","Harris & Ewing / Library of Congress, 1938; existing Commons crop by TaurusEmerald","Public domain in the US; Library of Congress reports no known restrictions; territorial caveats apply","https://lccn.loc.gov/2016878028"],
 ["Dale Mortensen",["Dale Mortensen","Dale T. Mortensen","Dale Thomas Mortensen"],"Dale Mortensen.jpg","Pete Souza / Official White House photograph, 30 November 2010; existing Commons crop by Chaser","Public domain (US federal government; no endorsement implied)","https://creativecommons.org/publicdomain/mark/1.0/"],
 ["Daniel McFadden",["Daniel McFadden","Daniel L. McFadden","Daniel Little McFadden"],"Daniel McFadden 01.JPG","Bengt Oberger (Boberger), 9 December 2014","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Clive Granger",["Clive Granger","Clive W. J. Granger","Sir Clive Granger","Clive William John Granger"],"Clive Granger by Olaf Storbeck (3x4 cropped).jpg","Olaf Storbeck (redfalo), 22 August 2008; existing Commons crop","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],
 ["Marc Lavoie",["Marc Lavoie"],"A picture of Marc Lavoie (cropped).jpg","Javier López Bernardo, 26 May 2011; existing Commons crop by Sfcler","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Robert W. Fogel",["Robert W. Fogel","Robert Fogel","Robert William Fogel"],"Robert William Fogel close-up (cropped).jpg","Michael Fogel; existing Commons crop by JB Hoang Tam 2 (30 March 2025)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]
].map(([name,aliases,file,credit,license,licenseUrl])=>({id:name.toLowerCase().replace(/ /g,'-'),name,aliases,file,credit,license,licenseUrl,source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),local:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=240',status:'remote'}));
const rosterOverrides={
 'ad-as':[],
 'moral-hazard':['Bengt Holmström'],
 'classical':['Adam Smith','David Ricardo','J. S. Mill'],
 'consumer-choice':['John Hicks','R. G. D. Allen','Paul Samuelson'],
 'marginal-utility':['W. S. Jevons','Carl Menger','Léon Walras'],
 'macro-stabilization':['John Maynard Keynes','Finn Kydland','Edward Prescott'],
 'trilemma':['Robert Mundell','Marcus Fleming','Maurice Obstfeld','Jay Shambaugh','Alan M. Taylor'],
 'big-push':['Paul Rosenstein-Rodan','Kevin Murphy','Andrei Shleifer','Robert Vishny'],
 'poverty-trap':['Aart Kraay','David McKenzie'],
 'difference-in-differences':['David Card','Alan Krueger']
};
const authorAliases={'Paul A. Samuelson':'Paul Samuelson','Joseph E. Stiglitz':'Joseph Stiglitz','John F. Nash Jr.':'John Nash','Robert E. Lucas Jr.':'Robert Lucas','Hyman P. Minsky':'Hyman Minsky','John B. Taylor':'John Taylor','Robert J. Shiller':'Robert Shiller','Arthur Cecil Pigou':'Arthur Pigou','W. Arthur Lewis':'Arthur Lewis','Sir Arthur Lewis':'Arthur Lewis','Oliver E. Williamson':'Oliver Williamson','John R. Hicks':'John Hicks'};
function authorRoster(author,id){
 const entries=rosterOverrides[id]||String(author||'').replace(/\s*\(among others\)/gi,'').replace(/\s+and (?:other\b.*|others\b.*|later\b.*)/gi,'').split(/\s*(?:;|&|,|\band\b)\s*/i);
 const unique=new Set();
 return entries.map(v=>v.trim()).filter(v=>v&&v!=='others'&&!/^(?:later |earlier |modern |applied |development economics literature|world bank |keynesian and |neoclassical macroeconomics|econometrics literature|labor economics literature|environmental economics literature|panel econometrics literature|behavioral decision research|insurance and agency researchers|principal[–-]agent researchers|common-value auction research|international finance researchers|international asset-pricing researchers|exchange-rate adjustment research|climate economics literature|integrated assessment literature|discrete-choice literature|macroeconometric literature|national accounting literature)/i.test(v)&&!/\b(?:literature|researchers|research|models|theory|economics)\s*$/i.test(v)).map(v=>authorAliases[v]||v).filter(v=>{const k=normalize(v);if(unique.has(k))return false;unique.add(k);return true});
}
function rosterWithPortraits(author,id){
 const pool=[...(D.portraits||[]),...additionalPortraits];
 return authorRoster(author,id).map(name=>{
  const p=pool.find(p=>p.aliases.some(a=>normalize(a)===normalize(name)));
  return p?{...p,displayName:name}:{name,displayName:name,status:'pending',source:({'amos tversky':'https://www.macfound.org/fellows/class-of-november-1984/amos-tversky','marc melitz':'https://www.economics.harvard.edu/people/marc-melitz','william baumol':'https://www.stern.nyu.edu/experience-stern/about/departments-centers-initiatives/academic-departments/economics/people/memoriam/william-j-baumol',"harry markowitz":"https://zicklin.baruch.cuny.edu/zicklin_news/nobel-winner-harry-markowitz-former-zicklin-professor-dies/","stephen a ross":"https://news.mit.edu/2017/professor-stephen-ross-inventor-of-arbitrage-pricing-theory-dies-0306","stewart myers":"https://mitsloan.mit.edu/faculty/directory/stewart-myers","michael woodford":"https://politicaleconomy.columbia.edu/directory/michael-woodford","terrance odean":"https://haas.berkeley.edu/faculty/terrance-odean/","brad barber":"https://onlinemba.ucdavis.edu/academics/leadership-faculty/brad-m-barber/","meir statman":"https://www.scu.edu/business/ms/ms-finance-and-analytics/faculty/statman/","ernesto dal bo":"https://haas.berkeley.edu/faculty/dalbo-ernesto/","lasse heje pedersen":"https://cepr.org/about/people/lasse-heje-pedersen","robert vishny":"https://faculty.chicagobooth.edu/robert-vishny","jordi gali":"https://crei.cat/people/gali/","hyman minsky":"https://www.levyinstitute.org/people/hyman-p-minsky/","nicholas barberis":"https://som.yale.edu/faculty-research/faculty-directory/nicholas-c-barberis","robert barro":"https://www.economics.harvard.edu/people/robert-barro","kenneth french":"https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/biography.html","robert wilson":"https://www.nobelprize.org/prizes/economic-sciences/2020/wilson/biographical/","merton miller":"https://www.chicagobooth.edu/faculty/nobel-laureates/merton-miller","john c harsanyi":"https://newsarchive.berkeley.edu/news/media/releases/2000/08/11_harsanyi.html","john lintner":"https://hollisarchives.lib.harvard.edu/catalog/bak00193","michael rothschild":"https://dof.princeton.edu/people/michael-rothschild"})[normalize(name)]||''};
 });
}
function initials(name){return name.split(/\s+/).filter(Boolean).map(x=>x.replace(/[^\p{L}]/gu,'')[0]||'').filter(Boolean).slice(0,3).join('').toUpperCase()}
function portraitImage(p,compact=false){
 const fallback='<span class="er-author-initials" aria-hidden="true">'+e(initials(p.displayName||p.name))+'</span>';
 return '<span class="er-author-photo">'+fallback+(p.local?'<img src="'+e(p.local)+'" alt="'+e(p.name)+'" width="'+(compact?60:112)+'" height="'+(compact?70:138)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'')+'</span>';
}
function portraitStrip(author,id){
 const people=rosterWithPortraits(author,id);if(!people.length)return '';
 return '<div class="er-portraits">'+people.map(p=>'<figure class="er-portrait" data-portrait="'+e(p.id||p.name)+'">'+portraitImage(p)+'<figcaption><strong>'+e(p.displayName)+'</strong>'+(p.local?'<span>'+e(p.credit)+'</span><span><a href="'+e(p.source)+'" target="_blank" rel="noopener noreferrer">'+L('Image source|Nguồn ảnh')+'</a> · <a href="'+e(p.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+e(p.license)+'</a></span><span>'+L(p.status==='local'?'Resized; cropped to frame and displayed in grayscale.|Thu nhỏ; cắt theo khung và hiển thị thang xám.':'External image; cropped to frame and displayed in grayscale.|Ảnh nguồn ngoài; cắt theo khung và hiển thị thang xám.')+'</span>':'<span>'+L('Portrait not yet verified|Chưa xác minh ảnh chân dung')+'</span>'+(p.source?'<span><a href="'+e(p.source)+'" target="_blank" rel="noopener noreferrer">'+L('Author profile|Hồ sơ tác giả')+' ↗</a></span>':''))+'</figcaption></figure>').join('')+'</div>';
}
function sourceAuditNote(){const a=D.sourceAudit;if(!a)return '';return '<div class="er-source-note"><strong>'+L('Source access and evidence|Truy cập nguồn và bằng chứng')+'</strong><p>'+L('The latest automated check found '+a.reachable+' reachable URLs, '+a.restricted+' restricted/rate-limited and '+a.network+' network error, from '+a.total+' unique destinations. No 404 was returned. Accessibility is not full-text or academic validation.|Lượt kiểm tra tự động gần nhất: '+a.reachable+' địa chỉ phản hồi thành công, '+a.restricted+' bị hạn chế/giới hạn lượt truy cập và '+a.network+' lỗi mạng trong '+a.total+' địa chỉ. Không ghi nhận lỗi 404. Truy cập được không đồng nghĩa đã thẩm định toàn văn hay học thuật.')+'</p><p><a href="'+e(a.report)+'" target="_blank" rel="noopener">'+L('Audit report (temporary artifact)|Báo cáo kiểm tra (tệp tạm thời)')+'</a></p></div>'}

const historicalSources={
 'production-cost':{title:'Principles of Economics — Book V, Chapter IV',author:'Alfred Marshall',url:'https://www.econlib.org/library/Marshall/marP.html?chapter_num=32',kind:'book'},
 'scale':{title:'Principles of Economics — Book IV, Chapter XI',author:'Alfred Marshall',url:'https://www.econlib.org/library/Marshall/marP.html?chapter_num=26',kind:'book'}
};
const legacyPrimary=new Set(['prospect','keynes','monetarism','solow','portfolio','bankrun','coase','commons','nash','comparative','lemons','demand']);
function sourceInfo(x){
 if(historicalSources[x.id])return {...historicalSources[x.id],primary:true};
 const primary=['original','primary'].includes(x.sourceType)||legacyPrimary.has(x.id);
 const kind=primary?(/lecture/i.test(x.publication)?'lecture':'primary'):'reference';
 return {title:x.publication,author:'',url:x.url,kind,primary};
}
function sourceAction(x){
 const s=sourceInfo(x),label=s.kind==='book'?'Read original book|Đọc sách gốc':s.kind==='lecture'?'Read author’s lecture|Đọc bài giảng của tác giả':s.primary?'Read original work|Đọc công trình gốc':'Open available source|Mở nguồn hiện có';
 return '<div class="er-publication"><div class="er-pub-icon" aria-hidden="true">↗</div><div class="er-pub-meta"><span class="er-kicker">'+L(s.primary?'Primary work|Công trình sơ cấp':'Reference material|Tài liệu tham khảo')+'</span><strong>'+e(s.title)+'</strong>'+(s.author?'<p>'+e(s.author)+'</p>':'')+'<p>'+L(s.primary?'Author’s work or publisher record; full text access may vary.|Công trình tác giả hoặc trang nhà xuất bản; quyền truy cập toàn văn có thể khác nhau.':'An original work has not yet been identified in this record; this link is not presented as the author’s original publication.|Mục này chưa xác định được công trình gốc; liên kết không được giới thiệu là bài gốc của tác giả.')+'</p></div><a class="er-primary-link" href="'+e(s.url)+'" target="_blank" rel="noopener noreferrer">'+L(label)+' ↗</a></div>';
}
function references(x){
 const s=sourceInfo(x);
 const rows=[{title:x.publication,url:x.url,type:x.sourceType==='secondary'?'Secondary reference':s.primary?'Main record':'Reference'},...(x.references||[])].filter(r=>r.url!==s.url);
 return '<div class="er-reference-list">'+rows.map(r=>'<a class="er-reference-row" href="'+e(r.url)+'" target="_blank" rel="noopener noreferrer"><span><small>'+e(r.type)+'</small><strong>'+e(r.title)+'</strong></span><b aria-hidden="true">↗</b></a>').join('')+'</div>'+sourceAuditNote();
}
function paperSection(n,label,body,extra=''){return '<section class="er-paper-section '+extra+'"><div class="er-section-title"><span>'+n+'</span><h3>'+L(label)+'</h3></div><div class="er-section-body">'+body+'</div></section>'}
function productionExtra(x){if(x.id!=='production-cost')return '';return '<div class="er-example"><h4>'+L('Worked example · factory production|Ví dụ tính toán · sản xuất nhà máy')+'</h4><div class="er-metric-grid">'+[['Fixed cost|Định phí','500'],['Variable cost|Biến phí','800'],['Total cost|Tổng chi phí','1,300'],['Average cost|Chi phí bình quân','13'],['Extra unit cost|Chi phí thêm một đơn vị','9']].map(([a,b])=>'<div><small>'+L(a)+'</small><strong>'+b+'</strong></div>').join('')+'</div><p>'+L('For 100 units, TC = 500 + 800 = 1,300 and AC = 1,300 / 100 = 13. If the next unit adds 9 to total cost, the discrete marginal cost is 9. With spare capacity and no other incremental costs, the next unit contributes positively if its incremental revenue exceeds 9. This is an illustrative calculation, not a historical result from Marshall.|Với 100 đơn vị, TC = 500 + 800 = 1.300 và AC = 1.300 / 100 = 13. Nếu đơn vị kế tiếp làm tổng chi phí tăng 9, chi phí cận biên rời rạc là 9. Khi còn công suất và không có chi phí tăng thêm khác, đơn vị tiếp theo đóng góp dương nếu doanh thu tăng thêm vượt 9. Đây là tính toán minh họa, không phải kết quả lịch sử của Marshall.')+'</p></div>'}

function productionConcepts(x){return x.id==='production-cost'?'<div class="er-concept-strip"><span class="er-kicker">'+L('Key concepts|Khái niệm chính')+'</span><div>'+['Marginal cost|Chi phí cận biên','Fixed cost|Định phí','Variable cost|Biến phí','Economies of scale|Lợi thế quy mô'].map(v=>'<span>'+L(v)+'</span>').join('')+'</div></div>':''}
function productionMechanism(x){
 if(x.id!=='production-cost')return '';
 // An independent illustrative differentiable cost function. MC = dTC/dQ.
 const X=q=>48+(q-25)/175*550,Y=v=>232-v/45*205;
 const avc=q=>12-.08*q+.0004*q*q,atc=q=>500/q+avc(q),mc=q=>12-.16*q+.0012*q*q;
 const curve=(fn,color,dash='')=>'<path d="'+Array.from({length:176},(_,i)=>(i?'L':'M')+X(i+25).toFixed(2)+' '+Y(fn(i+25)).toFixed(2)).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="2.4" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const axes=[0,10,20,30,40].map(v=>'<path d="M48 '+Y(v)+' H598" stroke="#d6d6db" stroke-dasharray="3 5"/><text x="38" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>').join('')+[25,50,100,150,200].map(q=>'<text x="'+X(q)+'" y="250" text-anchor="middle">'+q+'</text>').join('');
 return '<figure class="er-cost-figure"><div class="er-figure-heading"><strong>'+L('Short-run cost curves|Đường chi phí ngắn hạn')+'</strong><span class="er-kicker">'+L('Illustration|Minh họa')+'</span></div><svg class="er-cost-chart" viewBox="0 0 650 280" role="img" aria-label="'+L('Illustrative marginal, average total and average variable cost curves|Minh họa đường chi phí cận biên, bình quân và biến đổi bình quân')+'"><g font-size="11" fill="#66666e">'+axes+'<path d="M48 20 V232 H598" stroke="#85858d" fill="none"/>'+curve(atc,'#25252b')+curve(mc,'#71717a','6 4')+curve(avc,'#9999a3')+'<text x="9" y="13">'+L('Cost|Chi phí')+'</text><text x="598" y="270" text-anchor="end">'+L('Output Q|Sản lượng Q')+'</text><text x="605" y="'+Y(mc(200))+'">MC</text><text x="605" y="'+Y(atc(200))+'">ATC</text><text x="605" y="'+(Y(avc(200))+8)+'">AVC</text></g></svg><figcaption>'+L('Illustrative model: TC = 500 + 12Q − 0.08Q² + 0.0004Q³. Curves are calculated from this function, not empirical estimates or the discrete worked example below.|Mô hình minh họa: TC = 500 + 12Q − 0,08Q² + 0,0004Q³. Các đường được tính từ hàm này, không phải ước lượng thực nghiệm hay ví dụ rời rạc bên dưới.')+'</figcaption></figure><div class="er-run-grid"><div><h4>'+L('Short run|Ngắn hạn')+'</h4><p>'+L('Some inputs are fixed as output changes.|Một số đầu vào cố định khi sản lượng thay đổi.')+'</p></div><div><h4>'+L('Long run|Dài hạn')+'</h4><p>'+L('Firms can adjust capacity and all production inputs.|Doanh nghiệp có thể điều chỉnh công suất và mọi đầu vào sản xuất.')+'</p></div></div>';
}
function relatedCards(x){const direct=new Set(x.related||[]);const all=D.topics.filter(y=>y.id!==x.id&&(y.cat===x.cat||y.decision&&y.decision===x.decision||direct.has(y.id)||(y.related||[]).includes(x.id))).sort((a,b)=>Number(direct.has(b.id))-Number(direct.has(a.id)));return all.length?'<div class="er-related-grid">'+all.map(y=>'<button class="er-related-item" data-topic="'+e(y.id)+'"><small>'+L(cat(y.cat))+'</small><strong>'+L(y.title)+' →</strong></button>').join('')+'</div>':'<p>'+L('More cross-links will be added.|Sẽ bổ sung liên kết.')+'</p>'}
function compactAuthorImages(author,id){
 const people=rosterWithPortraits(author,id);
 return people.length?'<div class="er-author-images" aria-label="'+L('Research authors|Các tác giả nghiên cứu')+'">'+people.map(p=>'<button type="button" data-tab="source" aria-label="'+e(p.displayName)+' · '+L(p.local?'Image credits|Ghi công ảnh':'Portrait not yet verified|Chưa xác minh ảnh')+'" title="'+e(p.displayName)+'">'+portraitImage(p,true)+'<span class="er-author-name">'+e(p.displayName)+'</span></button>').join('')+'</div>':'';
}
function details(x){
 if(!x)return '<div class="er-card"><p>'+L('No matching research yet.|Chưa có nghiên cứu phù hợp.')+'</p></div>';
 const para=v=>'<p>'+L(v)+'</p>';
 const sections={
 overview:()=>'<div class="er-reading-intro">'+paperSection('01','Abstract & research question|Tóm tắt và vấn đề nghiên cứu',para(x.summary)+productionConcepts(x),'er-abstract')+paperSection('02','Economic mechanism|Cơ chế kinh tế',para(x.mechanism))+'</div>'+(x.id==='production-cost'?paperSection('02A','Cost curves & production horizons|Đường chi phí và thời hạn sản xuất',productionMechanism(x)):'')+paperSection('03','Model & quantitative interpretation|Mô hình và diễn giải định lượng',model(x)+productionExtra(x))+ '<div class="er-paper-split">'+paperSection('04','Empirical evidence|Bằng chứng thực nghiệm',para(x.evidence))+paperSection('05','Applications|Ứng dụng thực tiễn',para(x.application))+ '</div>'+paperSection('06','Limitations & criticism|Giới hạn và phản biện',para(x.criticism),'er-limitations')+paperSection('07','References & further reading|Tài liệu tham khảo và đọc thêm',references(x)),
 model:()=>paperSection('03','Model & quantitative interpretation|Mô hình và diễn giải định lượng',model(x)+productionExtra(x)),
 evidence:()=>paperSection('04','Empirical evidence|Bằng chứng thực nghiệm',para(x.evidence))+paperSection('07','References|Tài liệu tham khảo',references(x)),
 application:()=>paperSection('05','Applications|Ứng dụng thực tiễn',para(x.application)+caseAction(x)),
 criticism:()=>paperSection('06','Limitations & criticism|Giới hạn và phản biện',para(x.criticism),'er-limitations'),
 related:()=>paperSection('08','Related theories|Học thuyết liên quan',relatedCards(x)),
 source:()=>paperSection('07','References & further reading|Tài liệu tham khảo và đọc thêm',references(x)+portraitStrip(x.author,x.id))
 };
 return '<article class="er-card er-paper"><header class="er-paper-header"><div class="er-paper-top"><span class="er-paper-category">'+L(cat(x.cat))+'</span><div class="er-detail-actions"><button type="button" class="er-theory-close" data-back-browse aria-label="'+L('Close research|Đóng nghiên cứu')+'" title="'+L('Close research|Đóng nghiên cứu')+'" autofocus>×</button><button class="er-save" data-save="'+e(x.id)+'" aria-pressed="'+saved.includes(x.id)+'">'+(saved.includes(x.id)?L('Saved|Đã lưu'):L('Save|Lưu'))+'</button>'+caseAction(x)+'</div></div><div class="er-paper-identity">'+compactAuthorImages(x.author,x.id)+'<div class="er-paper-title"><h2 id="er-theory-modal-title">'+L(x.title)+'</h2><div class="er-paper-meta"><span>'+e(x.author)+'</span><span>'+e(x.year)+'</span>'+(x.nobel?'<span>'+L('Related Nobel award|Liên quan Nobel')+' '+e(x.nobel)+'</span>':'')+'</div></div></div>'+sourceAction(x)+'</header><div class="er-tabs er-paper-tabs">'+tabs.map(([id,label])=>'<button class="er-tab" data-tab="'+id+'" aria-pressed="'+(S.tab===id)+'">'+L(label)+'</button>').join('')+'</div><div class="er-paper-body">'+(sections[S.tab]||sections.overview)()+'</div></article>';
}
function prizeTopics(p){return [...new Set([p.topic,...(Array.isArray(p.relatedTopics)?p.relatedTopics:[])])].map(topic).filter(Boolean)}



function nobelTabs(p,active){
 return [['overview',L('Research overview|Tổng quan nghiên cứu')],['sources',L('Sources & credits|Nguồn và ghi công')]].map(([id,label])=>'<button type="button" class="er-nobel-modal-tab" data-nobel-tab="'+e(id)+'" aria-pressed="'+(id===active)+'">'+label+'</button>').join('');
}
function nobelStudy(p,active='overview'){
 const n=window.CFA_NOBEL_READING?.[p.year],topics=prizeTopics(p);
 const context='<div class="er-nobel-context"><span class="er-kicker">'+L('Learning companion|Nội dung học tập bổ trợ')+'</span><p>'+L('Related theory lessons are educational interpretations, not a transcription of the prize lectures or a claim that every linked theory was awarded the prize.|Các bài học liên quan là diễn giải học tập, không phải bản chép bài giảng Nobel hoặc khẳng định mọi học thuyết liên kết đều được trao giải.')+'</p></div>';
 const para=v=>'<p>'+L(v)+'</p>';
 if(active==='sources')return paperSection('01','Official award source|Nguồn giải thưởng chính thức','<p>'+e(p.authors)+'</p><a class="er-primary-link" href="'+e(p.url)+'" target="_blank" rel="noopener noreferrer">'+L('Official Nobel source|Nguồn Nobel chính thức')+' ↗</a>')+topics.map((x,i)=>paperSection(String(i+2).padStart(2,'0'),x.title,sourceAction(x)+references(x))).join('')+portraitStrip(p.authors);
 const part=(label,content)=>'<div class="er-nobel-continuous-part"><h4>'+L(label)+'</h4>'+content+'</div>';
 return paperSection('01','Research contribution|Đóng góp nghiên cứu',para(n?.summary||p.title))+paperSection('02','How the ideas work|Cơ chế và ý nghĩa',para(n?.mechanism||''))+context+topics.map((x,i)=>'<div class="er-nobel-continuous" id="er-nobel-topic-'+e(x.id)+'" data-nobel-section="'+e(x.id)+'">'+paperSection(String(i+3).padStart(2,'0'),x.title,'<p class="er-small">'+e(x.author)+'</p>'+part('Overview|Tổng quan',para(x.summary))+part('Mechanism|Cơ chế',para(x.mechanism))+part('Model and interpretation|Mô hình và diễn giải',formulaBlock(x)+para(x.variables))+part('Evidence|Bằng chứng',para(x.evidence))+part('Applications|Ứng dụng',para(x.application))+part('Limitations|Giới hạn',para(x.criticism)))+'</div>').join('');
}

function refreshTheoryModal(resetScroll=false,focusTab=''){
 const dialog=host?.querySelector?.('.er-theory-modal[open]'),x=topic(S.id);if(!dialog||!x)return;
 const body=dialog.querySelector('.er-paper-body'),top=body?.scrollTop||0,left=body?.scrollLeft||0;
 dialog.innerHTML=details(x);
 const next=dialog.querySelector('.er-paper-body');if(next){next.scrollTop=resetScroll?0:top;next.scrollLeft=resetScroll?0:left;next.tabIndex=0;next.setAttribute('aria-label',L('Research reading area|Khu vực đọc nghiên cứu'))}
 renderMath(dialog);
 if(focusTab)Array.from(dialog.querySelectorAll('.er-paper-tabs [data-tab]')).find(b=>b.dataset.tab===focusTab)?.focus({preventScroll:true});
}
function closeTheoryModal(skipRefresh=false){
 const dialog=host?.querySelector?.('.er-theory-modal[open]');if(!dialog)return;
 if(skipRefresh)dialog.dataset.skipRefresh='true';
 dialog.close();
}
function openTheoryModal(id,trigger){
 const x=topic(id);if(!x||!host)return;
 const existing=host.querySelector('.er-theory-modal[open]');
 if(existing){S.id=id;S.tab='overview';refreshTheoryModal(true);existing.querySelector('.er-theory-close')?.focus({preventScroll:true});return}
 closeNobelModal();
 S.id=id;S.tab='overview';
 const dialog=document.createElement('dialog');dialog.className='er-theory-modal';dialog.setAttribute('aria-labelledby','er-theory-modal-title');dialog.innerHTML=details(x);
 const restore=()=>{const refresh=dialog.dataset.savedChanged==='true'&&S.cat==='saved'&&dialog.dataset.skipRefresh!=='true';dialog.remove();S.id='';S.tab='overview';if(refresh)paint();if(trigger?.isConnected)trigger.focus({preventScroll:true});else if(refresh)host.querySelector('.er-search')?.focus({preventScroll:true})};
 dialog.addEventListener('close',restore,{once:true});
 dialog.addEventListener('click',ev=>{if(ev.target!==dialog)return;const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()});
 host.appendChild(dialog);dialog.showModal();const body=dialog.querySelector('.er-paper-body');if(body){body.tabIndex=0;body.setAttribute('aria-label',L('Research reading area|Khu vực đọc nghiên cứu'))}renderMath(dialog);
}
function closeNobelModal(){
 const dialog=host?.querySelector?.('.er-nobel-modal[open]');
 if(dialog)dialog.close();
}
function showNobelTab(dialog,p,active){
 if(!['overview','sources'].includes(active))active='overview';
 dialog.dataset.nobelActive=active;
 dialog.querySelector('.er-nobel-modal-nav').innerHTML=nobelTabs(p,active);
 const body=dialog.querySelector('.er-nobel-modal-body');
 body.innerHTML=nobelStudy(p,active);body.scrollTop=0;renderMath(body);
}
function openNobelModal(year,active,trigger){
 const p=D.prizes.find(p=>String(p.year)===String(year));if(!p||!host)return;
 closeNobelModal();
 const dialog=document.createElement('dialog');
 dialog.className='er-nobel-modal';dialog.dataset.nobelYear=String(p.year);dialog.setAttribute('aria-labelledby','er-nobel-modal-title');
 dialog.innerHTML='<div class="er-nobel-modal-frame"><header class="er-nobel-modal-head"><div><span class="er-kicker">'+L('Nobel Research|Nghiên cứu Nobel')+' / '+e(p.year)+'</span><h2 id="er-nobel-modal-title">'+L(p.title)+'</h2><p>'+e(p.authors)+'</p></div><div class="er-nobel-modal-actions"><a class="er-primary-link" href="'+e(p.url)+'" target="_blank" rel="noopener noreferrer">'+L('Official Nobel source|Nguồn Nobel chính thức')+' ↗</a><button type="button" class="er-nobel-close" data-nobel-close aria-label="'+L('Close research|Đóng nghiên cứu')+'" autofocus>×</button></div></header><nav class="er-nobel-modal-nav" aria-label="'+L('Research sections|Các phần nghiên cứu')+'"></nav><div class="er-nobel-modal-body" tabindex="0" aria-label="'+L('Research reading area|Khu vực đọc nghiên cứu')+'"></div></div>';
 dialog.addEventListener('close',()=>{dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true})},{once:true});
 dialog.addEventListener('click',ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()}});
 host.appendChild(dialog);showNobelTab(dialog,p,active==='sources'?'sources':'overview');dialog.showModal();if(active&&active!=='overview'&&active!=='sources'){const section=Array.from(dialog.querySelectorAll('[data-nobel-section]')).find(el=>el.dataset.nobelSection===active);section?.scrollIntoView({block:'start',behavior:'instant'})}
}
function prizeView(){
 const q=normalize(S.query);const all=D.prizes;const found=all.filter(p=>(S.prizeYear==='all'||String(p.year)===S.prizeYear)&&(!q||nameMatch(p.authors,q)||normalize([p.year,p.authors,p.title,window.CFA_NOBEL_READING?.[p.year]?.summary,...prizeTopics(p).map(x=>x.title)].join(' ')).includes(q))).slice().sort((a,b)=>b.year-a.year);
 return '<article class="er-card er-nobel-library"><h2>'+L('Nobel Research|Nghiên cứu Nobel')+'</h2><p class="er-small">'+L('Read bilingual learning summaries and open detailed research notes directly here. These are educational interpretations, not the original full-text papers.|Đọc tóm tắt song ngữ và mở nội dung nghiên cứu chi tiết ngay tại đây. Đây là diễn giải học tập, không phải toàn văn bài báo gốc.')+'</p><div class="er-nobel-toolbar"><span class="er-small">'+found.length+' / '+all.length+' '+L('award years|kỳ giải')+'</span><label>'+L('Award year|Năm trao giải')+' <select data-prize-year aria-label="'+L('Filter award year|Lọc năm trao giải')+'"><option value="all">'+L('All years|Tất cả các năm')+'</option>'+all.slice().sort((a,b)=>b.year-a.year).map(p=>'<option value="'+e(p.year)+'"'+(String(p.year)===S.prizeYear?' selected':'')+'>'+e(p.year)+'</option>').join('')+'</select></label></div>'+(found.length?found.map(p=>'<section class="er-award er-nobel-card"><div class="er-nobel-head"><span class="er-nobel-year">'+e(p.year)+'</span><div class="er-nobel-title"><h3>'+L(p.title)+'</h3><p>'+e(p.authors)+'</p></div><a class="er-primary-link" href="'+e(p.url)+'" target="_blank" rel="noopener noreferrer">'+L('Official Nobel source|Nguồn Nobel chính thức')+' ↗</a></div><div class="er-nobel-summary"><span class="er-kicker">'+L('Research summary|Tóm tắt nghiên cứu')+'</span><p>'+L(window.CFA_NOBEL_READING?.[p.year]?.summary||p.title)+'</p></div><button type="button" class="er-nobel-open" data-nobel-open="'+e(p.year)+'" aria-haspopup="dialog">'+L('Read detailed research|Đọc nội dung nghiên cứu')+'</button><div class="er-chips">'+prizeTopics(p).map(x=>'<button type="button" class="er-chip" data-nobel-open="'+e(p.year)+'" data-nobel-start="'+e(x.id)+'" aria-haspopup="dialog">'+L(x.title)+'</button>').join('')+'</div></section>').join(''):'<p>'+L('No matching award years.|Không có kỳ giải phù hợp.')+'</p>')+'</article>';
}
function compareView(){const opts=id=>D.topics.map(x=>'<option value="'+x.id+'" '+(x.id===id?'selected':'')+'>'+L(x.title)+'</option>').join('');return '<article class="er-card"><h2>'+L('Compare theories|So sánh học thuyết')+'</h2><div class="er-compare">'+['compareA','compareB'].map(k=>{const x=topic(S[k]);return '<div><select aria-label="'+L(k==='compareA'?'First theory|Học thuyết thứ nhất':'Second theory|Học thuyết thứ hai')+'" data-compare="'+k+'">'+opts(S[k])+'</select><h3 style="margin-top:15px">'+L('Mechanism|Cơ chế')+'</h3><p>'+L(x.mechanism)+'</p><h3>'+L('Applications|Ứng dụng')+'</h3><p>'+L(x.application)+'</p><h3>'+L('Limitations|Giới hạn')+'</h3><p>'+L(x.criticism)+'</p></div>'}).join('')+'</div></article>'}
function browseView(chosen){
 const heading=S.query?L('Search results|Kết quả tìm kiếm'):S.cat==='all'?L('Choose a theory to explore|Chọn học thuyết để nghiên cứu'):L(options.find(o=>o[0]===S.cat)?.[1]||'Research|Nghiên cứu');
 return '<article class="er-card er-browse"><div class="er-browse-intro"><span class="er-kicker">'+L('Research library|Thư viện nghiên cứu')+'</span><h2>'+heading+'</h2><p>'+L('Select a research topic below, or narrow your search using the categories on the left. No article opens until you choose it.|Chọn một chủ đề bên dưới hoặc thu hẹp tìm kiếm bằng danh mục. Bài nghiên cứu chỉ mở khi bạn lựa chọn.')+'</p></div><div class="er-title-row"><h3>'+L('Available topics|Chủ đề hiện có')+' <span class="er-small">'+chosen.length+'</span></h3>'+'</div><div class="er-browse-grid">'+(chosen.map(y=>'<button type="button" class="er-card er-result" data-topic="'+e(y.id)+'" aria-haspopup="dialog"><span class="er-small">'+L(cat(y.cat))+'</span><strong>'+L(y.title)+'</strong><span class="er-small">'+e(y.author)+' · '+y.year+'</span><p>'+L(y.summary)+'</p>'+(matchingReference(y)?'<span class="er-small" style="color:#315b49">'+L('Matching source|Nguồn phù hợp')+': '+e(matchingReference(y).title)+'</span>':'')+'<span class="er-browse-link">'+L('Open research|Mở nghiên cứu')+' →</span></button>').join('')||'<p>'+L('No matching topics. Try a different keyword or category.|Không có chủ đề phù hợp. Hãy đổi từ khóa hoặc danh mục.')+'</p>')+'</div></article>'
}
function paint(opts={}){
 if(!host)return;
 closeNobelModal();closeTheoryModal(true);
 const active=typeof document!=='undefined'?document.activeElement:null;
 const focusData=active&&host.contains?.(active)&&active.tagName==='BUTTON'?{...active.dataset}:null;
 const oldRegions=['.er-category-list','.er-results-list','.er-content'].map(sel=>{const el=host.querySelector?.(sel);return [sel,el?.scrollTop||0,el?.scrollLeft||0]});
 const chosen=list();
 const sidebar='<aside class="er-card er-sidebar" aria-label="'+L('Research categories|Danh mục nghiên cứu')+'"><div class="er-sidebar-head"><h3 class="er-kicker">'+L('Explore theories|Khám phá học thuyết')+'</h3><input class="er-search" type="search" aria-label="'+L('Search theories, authors or papers|Tìm học thuyết, tác giả hoặc bài báo')+'" placeholder="'+L('Theory, author, paper…|Học thuyết, tác giả, bài báo…')+'" value="'+e(S.query)+'"><button type="button" class="er-category-toggle" data-toggle-categories aria-expanded="'+S.categoriesOpen+'" aria-controls="er-category-list">'+L('Categories|Danh mục')+' · '+L(options.find(o=>o[0]===S.cat)?.[1]||'All topics|Tất cả chủ đề')+' <span aria-hidden="true">'+(S.categoriesOpen?'−':'+')+'</span></button></div><div id="er-category-list" class="er-category-list'+(S.categoriesOpen?' er-categories-open':'')+'">'+options.map(([id,label])=>'<button type="button" data-cat="'+id+'" aria-pressed="'+(S.cat===id&&S.mode!=='compare')+'"><span>'+L(label)+'</span><span class="er-category-count">'+count(id)+'</span></button>').join('')+'</div></aside>';
 const results='';
 host.innerHTML='<div class="er-hero"><div><span class="er-kicker">RESEARCH</span><h1>'+L('Economic Research|Nghiên cứu kinh tế')+'</h1><p>'+L('Economic theories, Nobel Prize research and real-world applications.|Học thuyết kinh tế, nghiên cứu Nobel và ứng dụng thực tiễn.')+'</p></div><div class="er-hero-actions"><button type="button" class="er-hero-compare" data-mode="compare" aria-pressed="'+(S.mode==='compare')+'">'+L('Compare theories|So sánh học thuyết')+' →</button><div class="er-counts"><div><strong>'+D.topics.length+'</strong><span class="er-small">'+L('Research topics|Chủ đề')+'</span></div><div><strong>'+D.prizes.length+'</strong><span class="er-small">'+L('Nobel entries|Kỳ Nobel')+'</span></div></div></div></div><div class="er-grid"><div class="er-left'+(results?'':' er-left-empty')+'">'+sidebar+results+'</div><div class="er-content" tabindex="0" aria-label="'+L('Research reading area|Khu vực đọc nghiên cứu')+'">'+(S.mode==='nobel'?prizeView():S.mode==='compare'?compareView():browseView(chosen))+'</div></div>';
 renderMath(host);
 for(const [sel,top,left] of oldRegions){const el=host.querySelector?.(sel);if(el){el.scrollTop=(sel==='.er-content'&&opts.resetContent)||(sel==='.er-results-list'&&opts.resetResults)?0:top;el.scrollLeft=left}}
 if(focusData){const keys=Object.keys(focusData);const target=keys.length?Array.from(host.querySelectorAll?.('button')||[]).find(b=>keys.every(k=>b.dataset[k]===focusData[k])&&(!b.getClientRects||b.getClientRects().length)):null;(target||host.querySelector?.('.er-search'))?.focus?.({preventScroll:true})}
 if(opts.revealContent&&typeof window.matchMedia==='function'&&!window.matchMedia('(min-width:1200px) and (pointer:fine)').matches)host.querySelector?.('.er-content')?.scrollIntoView?.({block:'start',behavior:'instant'});
}
function render(el,language,reset=false){host=el;lang=language==='vi'?'vi':'en';if(!host)return;if(!host.__erNobelToggle){host.__erNobelToggle=true;host.addEventListener?.('error',ev=>{if(ev.target?.matches?.('.er-author-photo img'))ev.target.remove()},true);host.addEventListener?.('toggle',ev=>{if(ev.target?.matches?.('details.er-nobel-expand,details.er-nobel-lesson')&&ev.target.open)renderMath(ev.target)},true)}if(reset){Object.assign(S,{cat:'all',query:'',id:'',tab:'overview',mode:'theory',categoriesOpen:false,prizeYear:'all'})}host.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-nobel-close')){closeNobelModal();return}if(b.dataset.nobelOpen){openNobelModal(b.dataset.nobelOpen,b.dataset.nobelStart,b);return}if(b.dataset.nobelTab){const dialog=b.closest('.er-nobel-modal'),p=D.prizes.find(p=>String(p.year)===dialog?.dataset.nobelYear);if(p&&dialog){showNobelTab(dialog,p,b.dataset.nobelTab);Array.from(dialog.querySelectorAll('.er-nobel-modal-tab')).find(v=>v.dataset.nobelTab===dialog.dataset.nobelActive)?.focus({preventScroll:true})}return}if(b.dataset.topic&&b.closest('.er-nobel-modal'))closeNobelModal();if(b.hasAttribute('data-macro-reset')&&macroSpecs[S.id]){macroState[S.id]=Object.fromEntries(macroSpecs[S.id].fields.map(f=>[f[0],f[5]]));refreshTheoryModal(false);return}if(b.hasAttribute('data-toggle-categories')){S.categoriesOpen=!S.categoriesOpen;paint();host.querySelector?.('[data-toggle-categories]')?.focus?.({preventScroll:true})}else if(b.dataset.cat)selectCategory(b.dataset.cat);else if(b.dataset.topic)selectTopic(b.dataset.topic,b);else if(b.dataset.tab){S.tab=b.dataset.tab;refreshTheoryModal(true,b.dataset.tab)}else if(b.hasAttribute('data-back-browse')){closeTheoryModal()}else if(b.dataset.save)toggleSave(b.dataset.save);else if(b.dataset.mode){S.mode='compare';S.id='';paint({resetContent:true})}else if(b.hasAttribute('data-all')){S.cat='all';S.query='';S.mode='theory';S.id='';S.tab='overview';paint({resetContent:true,resetResults:true})}else if(b.hasAttribute('data-quiz')&&typeof window.switchTab==='function'){closeTheoryModal(true);if(typeof window.setQuizMode==='function')window.setQuizMode('decision');window.switchTab('quiz');const id=b.dataset.caseTarget;if(id&&Object.values(caseMap).some(c=>c[0]===id)){const target=document.querySelector?.('#view-quiz [data-case="'+id+'"]');target?.focus?.({preventScroll:true});target?.scrollIntoView?.({block:'nearest',behavior:'auto'})}}};host.oninput=ev=>{const a=ev.target;if(a.matches('.er-search')){const pos=a.selectionStart;S.query=a.value;if(S.mode==='compare'){S.mode='theory';S.cat='all'}if(S.mode==='theory'){S.id='';S.tab='overview'}paint({resetContent:true,resetResults:true});const input=host.querySelector('.er-search');input.focus({preventScroll:true});try{input.setSelectionRange(pos,pos)}catch(_){}}else if(a.dataset.macro&&macroSpecs[S.id]){const key=a.dataset.macro;if(!macroSpecs[S.id].fields.some(f=>f[0]===key))return;macroState[S.id][key]=Number(a.value);a.parentElement.querySelector('b').textContent=a.value;const result=host.querySelector('[data-macro-result]');if(result)result.innerHTML=macroResults(S.id)}else if(a.dataset.model){S[a.dataset.model]=Number(a.value);const chart=host.querySelector('[data-model-chart]');if(chart){const old=a;const v=old.parentElement.querySelector('b');if(v)v.textContent=a.dataset.model==='lambda'?S.lambda.toFixed(2):S[a.dataset.model]+'%';const temp=document.createElement('div');temp.innerHTML=S.id==='prospect'?chartProspect():chartSolow();const svg=temp.querySelector('svg');chart.querySelector('svg')?.replaceWith(svg);if(S.id==='solow'){const ps=chart.querySelectorAll('p'),fresh=temp.querySelectorAll('p');if(ps[0]&&fresh[0])ps[0].innerHTML=fresh[0].innerHTML}}}};host.onchange=ev=>{if(ev.target.hasAttribute?.('data-prize-year')){S.prizeYear=ev.target.value;paint({resetContent:true});host.querySelector?.('[data-prize-year]')?.focus?.({preventScroll:true})}else if(ev.target.dataset.compare){const k=ev.target.dataset.compare;S[k]=ev.target.value;paint({resetContent:true});host.querySelector?.('[data-compare="'+k+'"]')?.focus?.({preventScroll:true})}};paint(reset?{resetContent:true,resetResults:true}:undefined)}
window.CFA_ECONOMIC_RESEARCH={render};
})();
