/* Presentation routing only: existing questions, grading and study state stay owned by their modules. */
(function(){'use strict';
const tr=s=>String(s).split('|')[window.CFA_STUDY_CONTEXT?.lang==='en'?1:0]??String(s).split('|')[0];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let dialog,returnFocus,selected='',activeKey='',activeHost;
const cached=new Map();
function guideContent(tab){const ctx=window.CFA_STUDY_CONTEXT;if(!ctx)return '';return '<header class="study-dialog-header"><div><span class="lesson-kicker">CFA · LEVEL '+esc(ctx.level)+'</span><h2>'+esc(tr('Tài nguyên học tập|Study resources'))+'</h2></div><button type="button" data-study-close aria-label="'+esc(tr('Đóng|Close'))+'">×</button></header><nav class="study-guide-tabs" aria-label="'+esc(tr('Loại tài nguyên|Resource type'))+'">'+[['exam','Hướng dẫn kỳ thi|Exam guide'],['coverage','Độ phủ & nguồn|Coverage & sources']].map(([key,label])=>'<button type="button" data-study-guide="'+key+'" aria-pressed="'+(key===tab)+'">'+esc(tr(label))+'</button>').join('')+'</nav><div class="study-dialog-body">'+(tab==='exam'?ctx.blueprint:(window.CFA_CURRICULUM_AUDIT_UI?.render(ctx.level,ctx.lang,ctx.unitMap)||''))+'</div>';}
function closeGuide(){dialog?.close();returnFocus?.focus();}
function openGuide(tab='exam'){
 if(!dialog){dialog=document.createElement('dialog');dialog.className='study-guide-dialog';dialog.setAttribute('aria-label',tr('Tài nguyên học tập|Study resources'));dialog.addEventListener('click',e=>{if(e.target.closest('button[onclick^="openDeepCourse"]')){returnFocus=null;dialog.close();return;}if(e.target===dialog||e.target.closest('[data-study-close]'))closeGuide();const button=e.target.closest('[data-study-guide]');if(button){dialog.innerHTML=guideContent(button.dataset.studyGuide);dialog.querySelector('[aria-pressed="true"]')?.focus();}});dialog.addEventListener('close',()=>returnFocus?.focus());document.body.append(dialog);}
 if(!dialog.open)returnFocus=document.activeElement;dialog.innerHTML=guideContent(tab);dialog.setAttribute('aria-label',tr('Tài nguyên học tập|Study resources'));if(!dialog.open)dialog.showModal();
}
function keepAttempt(){if(activeHost&&activeKey)cached.set(activeKey,Array.from(activeHost.childNodes));}
function renderAssessments(host){
 keepAttempt();const ctx=window.CFA_STUDY_CONTEXT;if(!ctx)return;
 host.innerHTML='<section class="study-assessment-heading"><span class="lesson-kicker">LEVEL '+esc(ctx.level)+'</span><h2>'+esc(tr('Đánh giá học phần|Topic assessments'))+'</h2><p>'+esc(tr('Chọn một học phần để ôn tổng hợp. Bản đồ mục tiêu, câu hỏi và lời giải nằm trong bài đánh giá tương ứng.|Choose a topic for cumulative review. Its outcome map, questions and solutions stay together.'))+'</p></section>';
 if(ctx.level!=='I'){host.insertAdjacentHTML('beforeend','<div class="study-empty">'+esc(tr('Bộ đánh giá tổng hợp riêng cho Level này chưa sẵn sàng. Bạn có thể tiếp tục ôn theo bài hoặc luyện theo Level.|Dedicated cumulative assessments for this level are not ready. Continue with lesson review or level practice.'))+'</div>');activeHost=null;activeKey='';return;}
 const list=document.createElement('div');list.className='study-assessment-picker';list.setAttribute('role','group');list.setAttribute('aria-label',tr('Chọn học phần|Choose a topic'));
 for(const [key,title,meta]of [['quant','Quantitative Methods|Quantitative Methods','30 câu · 45 phút gợi ý|30 questions · suggested45 minutes'],['ethics','Ethical & Professional Standards|Ethical & Professional Standards','33 câu · 50 phút gợi ý · GIPS riêng|33 questions · suggested50 minutes · separate GIPS']]){const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',String(selected===key));b.innerHTML='<strong>'+esc(tr(title))+'</strong><span>'+esc(tr(meta))+'</span>';b.onclick=()=>{selected=key;renderAssessments(host)};list.append(b);}host.append(list);
 const content=document.createElement('div');content.className='study-assessment-content';host.append(content);activeHost=content;activeKey=ctx.level+'|'+ctx.lang+'|'+selected;
 if(!selected){content.innerHTML='<p class="study-empty">'+esc(tr('Chọn Quantitative hoặc Ethics ở trên để bắt đầu.|Choose Quantitative or Ethics above to begin.'))+'</p>';return;}
 if(cached.has(activeKey))content.replaceChildren(...cached.get(activeKey));else content.innerHTML=(selected==='quant'?window.CFA_QUANT_REVIEW_UI:window.CFA_ETHICS_REVIEW_UI)?.render(ctx.lang,ctx.unitMap)||'';
}
window.CFA_STUDY_ORGANIZER={openGuide,closeGuide,renderAssessments};
})();
