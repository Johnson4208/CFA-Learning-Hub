(function(){'use strict';
const D=window.CFA_ETHICS_REVIEW;
function grade(a,qs=D.questions){return qs.map(q=>({id:q.id,group:q.group,answered:Number.isInteger(a[q.id])&&a[q.id]>=0&&a[q.id]<q.options.length,correct:a[q.id]===q.correct}))}
function render(lang){
 const en=lang==='en',ui=window.CFA_TOPIC_ASSESSMENT_UI;
 if(!ui)return '';
 const core=ui.build({id:'ethics-core',lang,questions:D.questions,kicker:'TOPIC ASSESSMENT · ETHICAL & PROFESSIONAL STANDARDS',title:en?'Ethics · Cumulative quiz':'Ethics · Quiz tổng hợp',note:en?'This assessment is a study aid, not an official CFA exam or passing threshold. Supplemental GIPS remains separate.':'Bài đánh giá này chỉ phục vụ học tập, không phải đề CFA chính thức hay ngưỡng đỗ. Phần GIPS bổ trợ vẫn được tách riêng.'});
 const gips=ui.build({id:'ethics-gips',lang,questions:D.supplement||[],kicker:'SUPPLEMENTAL · GIPS',title:en?'GIPS · Supplemental review':'GIPS · Ôn tập bổ trợ',note:en?'Supplemental GIPS questions are scored separately from the main Ethics assessment.':'Các câu GIPS bổ trợ được tính riêng với bài Ethics chính.'});
 return core+'<details class="topic-assessment-gips"><summary>'+(en?'GIPS · 9 supplemental questions (separate score)':'GIPS · 9 câu bổ trợ (điểm riêng)')+'</summary><p>'+(en?'The 2027 outline has no separate GIPS outcomes; confirm the exam-year curriculum.':'Outline 2027 không có LOS GIPS riêng; hãy đối chiếu curriculum của năm thi.')+'</p>'+gips+'</details>';
}
window.CFA_ETHICS_REVIEW_UI={render,grade};
})();