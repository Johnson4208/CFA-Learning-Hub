(function(){'use strict';
const D=window.CFA_QUANT_REVIEW;
const E=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const registry=new Map();
const tr=(s,en)=>String(s??'').split('|')[en?1:0]??String(s??'').split('|')[0];
const fresh=qs=>({ids:qs.map(q=>String(q.id)),answers:{},checked:{},index:0,phase:'practice',confirm:false,reviewPage:0});
const validAnswer=(q,v)=>Number.isInteger(v)&&v>=0&&v<q.options.length;
function config(id){return registry.get(id)}
function questions(c,s){return s.ids.map(id=>c.questions.find(q=>String(q.id)===id)).filter(Boolean)}
function summary(c,s){const qs=questions(c,s),answered=qs.filter(q=>validAnswer(q,s.answers[q.id])),correct=answered.filter(q=>s.answers[q.id]===q.correct).length;return{total:qs.length,answered:answered.length,correct,unanswered:qs.length-answered.length,wrong:qs.filter(q=>s.answers[q.id]!==q.correct).map(q=>String(q.id)),percent:qs.length?Math.round(correct/qs.length*100):0}}
function btn(action,label,extra=''){return '<button type="button" data-ta-action="'+action+'" '+extra+'>'+label+'</button>'}
function feedback(c,q,s){
 const en=c.en,choice=s.answers[q.id],ok=choice===q.correct;
 return '<div class="lr-feedback"><strong>'+E(ok?tr('Đúng|Correct',en):tr('Chưa đúng|Incorrect',en))+'</strong><p>'+E(tr('Đáp án đúng: |Correct answer: ',en)+String.fromCharCode(65+q.correct)+'. '+tr(q.options[q.correct],en))+(q.explanation?' — '+E(tr(q.explanation,en)):'')+'</p></div>';
}
function practiceHTML(c,s){
 const en=c.en,qs=questions(c,s);s.index=Math.max(0,Math.min(s.index,Math.max(0,qs.length-1)));const q=qs[s.index],sum=summary(c,s),locked=!!s.checked[q.id]||s.phase==='solution',solution=s.phase==='solution';
 const options=q.options.map((o,j)=>'<label class="lr-option '+(locked&&j===q.correct?'lr-option-correct':'')+'"><input type="radio" name="ta-answer" value="'+j+'" '+(s.answers[q.id]===j?'checked':'')+' '+(locked?'disabled':'')+'><span class="lr-option-letter" aria-hidden="true">'+String.fromCharCode(65+j)+'</span><span>'+E(tr(o,en))+'</span>'+(locked&&j===q.correct?'<span class="lr-answer-label">'+E(tr('Đúng|Correct',en))+'</span>':'')+'</label>').join('');
 const jump=qs.map((x,i)=>'<option value="'+i+'" '+(i===s.index?'selected':'')+'>'+E(tr('Câu |Question ',en))+(i+1)+(validAnswer(x,s.answers[x.id])?' · '+E(tr('Đã trả lời|Answered',en)):'')+'</option>').join('');
 return '<header class="lr-session-heading"><span class="lr-eyebrow">'+E(c.kicker)+'</span><h2>'+E(c.title)+'</h2><div class="lr-session-meta"><span data-ta-progress-text>'+sum.answered+'/'+sum.total+' '+E(tr('đã trả lời|answered',en))+'</span><label><span class="lr-sr">'+E(tr('Chuyển đến câu|Go to question',en))+'</span><select data-ta-jump>'+jump+'</select></label></div><progress class="lr-progress" value="'+sum.answered+'" max="'+sum.total+'" aria-label="'+E(tr('Tiến độ trả lời|Answer progress',en))+'"></progress></header>'+
 '<article class="lr-question"><div class="lr-question-meta"><span class="lr-eyebrow">'+E(tr('CÂU |QUESTION ',en))+(s.index+1)+' / '+sum.total+'</span>'+(!solution?btn('finish',E(tr('Kết thúc lượt|Finish round',en))):'')+'</div><fieldset><legend tabindex="-1" data-ta-heading>'+E(tr(q.question,en))+'</legend><div class="lr-options">'+options+'</div></fieldset>'+(locked?feedback(c,q,s):'')+
 '<div class="lr-question-actions">'+btn('prev',E(tr('← Câu trước|← Previous',en)),s.index===0?'disabled':'')+(!solution?btn(locked?'retry-question':'check',E(locked?tr('Chọn lại đáp án|Try this question again',en):tr('Kiểm tra đáp án|Check answer',en)),'class="lr-primary" '+(!locked&&!validAnswer(q,s.answers[q.id])?'disabled':'')):'')+btn(s.index===qs.length-1?(solution?'results':'finish'):'next',E(s.index===qs.length-1?(solution?tr('Về kết quả|Back to results',en):tr('Xem kết quả|See results',en)):tr('Câu tiếp →|Next →',en)))+'</div>'+
 (s.confirm?'<div class="lr-finish-confirm" role="status"><p>'+sum.unanswered+' '+E(tr('câu chưa trả lời sẽ được tính là chưa đúng trong lượt này.|unanswered questions will count as incorrect for this round.',en))+'</p><div class="lr-actions">'+btn('confirm-finish',E(tr('Hoàn tất và xem kết quả|Finish and see results',en)),'class="lr-primary"')+btn('cancel-finish',E(tr('Tiếp tục làm bài|Keep practicing',en)))+'</div></div>':'')+'</article><p class="lr-footnote">'+E(c.note)+'</p>';
}
function resultHTML(c,s){
 const en=c.en,sum=summary(c,s),missed=questions(c,s).filter(q=>sum.wrong.includes(String(q.id))),pageSize=5;s.reviewPage=Math.max(0,Math.min(s.reviewPage,Math.max(0,Math.ceil(missed.length/pageSize)-1)));
 const rows=missed.slice(s.reviewPage*pageSize,(s.reviewPage+1)*pageSize).map(q=>'<div class="lr-review-row"><div><span class="lr-eyebrow">'+E(validAnswer(q,s.answers[q.id])?tr('CHƯA ĐÚNG|INCORRECT',en):tr('BỎ TRỐNG|UNANSWERED',en))+'</span><p>'+E(tr(q.question,en))+'</p></div>'+btn('solution',E(tr('Xem lời giải|View explanation',en)),'data-question="'+E(String(q.id))+'"')+'</div>').join('');
 return '<section class="lr-result"><div><span class="lr-eyebrow">'+E(tr('KẾT QUẢ ĐÁNH GIÁ|ASSESSMENT RESULT',en))+'</span><h2>'+E(c.title)+'</h2><p class="lr-result-score">'+sum.correct+'<span> / '+sum.total+'</span></p><p>'+sum.answered+' '+E(tr('đã trả lời|answered',en))+' · '+sum.unanswered+' '+E(tr('bỏ trống|unanswered',en))+'</p><div class="lr-actions">'+(sum.wrong.length?btn('retry-wrong',E(tr('Ôn câu sai / bỏ trống|Review incorrect / unanswered',en)),'class="lr-primary"'):'')+btn('restart',E(tr('Làm lại toàn bộ|Retry all',en)),!sum.wrong.length?'class="lr-primary"':'')+'</div></div><div class="lr-donut" style="--lr-score:'+sum.percent+'%" role="img" aria-label="'+sum.percent+'%"><div><strong>'+sum.percent+'%</strong><span>'+E(tr('Độ chính xác|Accuracy',en))+'</span></div></div></section>'+
 '<section class="lr-to-review"><div class="lr-catalog-head"><h3>'+E(tr('Cần ôn lại|To review',en))+'</h3><span>'+sum.wrong.length+' '+E(tr('câu|questions',en))+'</span></div>'+(missed.length?'<div class="lr-review-list">'+rows+'</div>'+(missed.length>pageSize?'<div class="lr-pagination">'+btn('review-prev',E(tr('← Trước|← Previous',en)),s.reviewPage===0?'disabled':'')+'<span>'+(s.reviewPage*pageSize+1)+'–'+Math.min((s.reviewPage+1)*pageSize,missed.length)+' / '+missed.length+'</span>'+btn('review-next',E(tr('Tiếp →|Next →',en)),(s.reviewPage+1)*pageSize>=missed.length?'disabled':'')+'</div>':''):'<p class="lr-empty">'+E(tr('Bạn đã trả lời đúng toàn bộ câu trong lượt này.|You answered every question in this round correctly.',en))+'</p>')+'</section><p class="lr-footnote">'+E(c.note)+'</p>';
}
function draw(root){const c=config(root.dataset.taId);if(!c)return;root.innerHTML=c.state.phase==='result'?resultHTML(c,c.state):practiceHTML(c,c.state)}
function build(opts){
 const id=opts.id,en=opts.lang==='en',questions=opts.questions||[];let c=registry.get(id);
 if(!c||c.questions.length!==questions.length)c={...opts,en,questions,state:fresh(questions)};
 else Object.assign(c,opts,{en,questions});
 registry.set(id,c);
 return '<section class="lr-shell topic-assessment-session" data-ta-id="'+E(id)+'">'+(c.state.phase==='result'?resultHTML(c,c.state):practiceHTML(c,c.state))+'</section>';
}
function action(e){
 const el=e.target.closest('[data-ta-action]');if(!el)return;const root=el.closest('[data-ta-id]');if(!root)return;const c=config(root.dataset.taId),s=c.state,qs=questions(c,s),q=qs[s.index],a=el.dataset.taAction;
 if(a==='prev'||a==='next'){s.index=Math.max(0,Math.min(qs.length-1,s.index+(a==='next'?1:-1)));s.confirm=false}
 if(a==='check'&&validAnswer(q,s.answers[q.id]))s.checked[q.id]=true;
 if(a==='retry-question'){delete s.answers[q.id];delete s.checked[q.id];s.confirm=false}
 if(a==='finish'){if(summary(c,s).unanswered)s.confirm=true;else s.phase='result'}
 if(a==='confirm-finish'){s.confirm=false;s.phase='result'}
 if(a==='cancel-finish')s.confirm=false;
 if(a==='restart'){c.state=fresh(c.questions)}
 if(a==='retry-wrong'){const wrong=summary(c,s).wrong;c.state=fresh(c.questions);c.state.ids=wrong}
 if(a==='solution'){s.index=s.ids.indexOf(el.dataset.question);s.phase='solution';s.confirm=false}
 if(a==='results'){s.phase='result';s.confirm=false}
 if(a==='review-prev'||a==='review-next')s.reviewPage+=a==='review-next'?1:-1;
 draw(root);root.querySelector('[data-ta-heading]')?.focus({preventScroll:true});
}
function change(e){
 const root=e.target.closest('[data-ta-id]');if(!root)return;const c=config(root.dataset.taId),s=c.state,qs=questions(c,s);
 if(e.target.matches('[data-ta-jump]')){s.index=Number(e.target.value);s.confirm=false;draw(root);return}
 if(e.target.name==='ta-answer'&&s.phase==='practice'){const q=qs[s.index];if(!s.checked[q.id]){s.answers[q.id]=Number(e.target.value);s.confirm=false;draw(root)}}
}
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('click',action);document.addEventListener('change',change)}
window.CFA_TOPIC_ASSESSMENT_UI={build,registry};
function grade(a){return D.questions.map(q=>({id:q.id,module:q.module,answered:Number.isInteger(a[q.id]),correct:a[q.id]===q.correct}))}
function render(lang){const en=lang==='en';return window.CFA_TOPIC_ASSESSMENT_UI.build({id:'quant-core',lang,questions:D.questions,kicker:'TOPIC ASSESSMENT · QUANTITATIVE METHODS',title:en?'Quantitative · Cumulative quiz':'Quantitative · Quiz tổng hợp',note:en?'This assessment is a study aid, not an official CFA exam or passing threshold.':'Bài đánh giá này chỉ phục vụ học tập, không phải đề CFA chính thức hay ngưỡng đỗ.'})}
window.CFA_QUANT_REVIEW_UI={render,grade};
})();