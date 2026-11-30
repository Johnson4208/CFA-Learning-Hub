/* Uses the existing lesson-review design; separate state from notes and reading completion. */
(function(){
'use strict';
const T=s=>String(s??'').split('|')[state.lang==='en'?1:0]??String(s??'').split('|')[0];
const E=s=>escapeText(String(s??''));
let host=null,activeId=null;
const find=id=>(window.CFA_CURRICULUM_MODULES||[]).find(x=>x.id===id);
const attempts=id=>{state.modulePractice??={};return state.modulePractice[id]??={index:0,answers:{}}};
function score(id){const m=find(id),a=attempts(id);let checked=0,correct=0;for(const q of m?.questions||[]){const r=a.answers[q.id];if(r?.graded){checked++;if(r.choice===q.correct)correct++;}}return{checked,correct,total:m?.questions.length||0};}
function draw(){
 const m=find(activeId);if(!m||!host)return;
 const a=attempts(m.id);a.index=Math.min(Math.max(0,Number(a.index)||0),m.questions.length-1);
 const q=m.questions[a.index],r=a.answers[q.id]||{choice:null,graded:false},s=score(m.id);
 host.innerHTML='<article class="academy-unit lesson-question"><small>CFA 2027 · LEVEL I · '+E(T(m.title))+' · LOS '+String.fromCharCode(96+q.los)+'</small><h3>'+E(T(m.title))+'</h3><p>'+E(T('Câu |Question '))+(a.index+1)+'/'+m.questions.length+' · '+s.correct+'/'+s.checked+' '+E(T('câu đã kiểm tra đúng; không phải điểm dự báo thi.|checked answers correct; not an exam prediction.'))+'</p><p><strong>'+E(T(q.question))+'</strong></p><fieldset><legend>'+E(T('Chọn một đáp án|Choose one answer'))+'</legend>'+q.options.map((o,i)=>'<label><input type="radio" name="module-question" value="'+i+'" '+(r.choice===i?'checked':'')+' '+(r.graded?'disabled':'')+'> '+String.fromCharCode(65+i)+'. '+E(T(o))+'</label>').join('')+'</fieldset><div class="lesson-feedback" '+(r.graded?'':'hidden')+'><strong>'+E(T(r.choice===q.correct?'Chính xác|Correct':'Cần ôn lại|To review'))+'</strong><p>'+String.fromCharCode(65+q.correct)+'. '+E(T(q.options[q.correct]))+'</p><p>'+E(T(q.explanation))+'</p></div><div class="lesson-actions-group"><button type="button" data-module-action="prev" '+(a.index===0?'disabled':'')+'>'+E(T('Câu trước|Previous'))+'</button><button type="button" data-module-action="check" '+(r.choice===null?'disabled':'')+'>'+E(T(r.graded?'Làm lại câu này|Retry this question':'Kiểm tra đáp án|Check answer'))+'</button><button type="button" data-module-action="next" '+(a.index===m.questions.length-1?'disabled':'')+'>'+E(T('Câu tiếp|Next'))+'</button></div><p><small>'+E(T('Lựa chọn được lưu riêng trong trình duyệt. Điểm luyện tập không thay đổi dấu đã đọc bài.|Choices save separately in this browser. Practice scores do not change lesson-reading completion.'))+'</small></p></article>';
 host.querySelectorAll('input[name="module-question"]').forEach(input=>input.onchange=()=>{a.answers[q.id]={choice:Number(input.value),graded:false};saveState();draw()});
 host.querySelectorAll('[data-module-action]').forEach(b=>b.onclick=()=>{
  const action=b.dataset.moduleAction;
  if(action==='check'){if(r.graded)delete a.answers[q.id];else if(r.choice!==null)a.answers[q.id]={...r,graded:true};}
  else a.index+=action==='next'?1:-1;
  saveState();draw();
 });
}
function render(body,id){
 const m=find(id);if(!m)return;
 let target=body.querySelector('#module-practice-panel');
 if(!target){target=document.createElement('div');target.id='module-practice-panel';body.append(target);}
 host=target;activeId=id;draw();
}
window.CFA_MODULE_PRACTICE={render,score};
})();
