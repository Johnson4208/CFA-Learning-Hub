(function(){
'use strict';
const D=window.CFA_CURRICULUM_AUDIT;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const status={partial:'Cần đào sâu|Needs depth',gap:'Thiếu bài riêng|Missing dedicated lesson',developed:'Đã mở rộng|Developed',verified:'Đã kiểm định|Reviewed',unmapped:'Chưa rà soát|Not yet mapped'};
function render(level,lang,unitMap){
 const tr=s=>String(s).split('|')[lang==='en'?1:0]??String(s).split('|')[0];
 const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(tr(label))+'</a>';
 const head='<span class="lesson-kicker">CFA 2027 · CURRICULUM AUDIT</span><h3>'+esc(tr('Bản đồ độ bao phủ kiến thức|Curriculum coverage map'))+'</h3><p>'+esc(tr('Đây là bản kiểm kê nhóm năng lực do Learning Hub xây dựng, không phải danh sách LOS chính thức hoặc điểm dự báo đỗ. Hoàn thành bài học không đồng nghĩa đạt chuẩn thi.|This is Learning Hub’s own competency inventory, not the official LOS list or a pass prediction. Lesson completion is not exam readiness.'))+'</p>';
 const links='<div class="audit-links">'+link(D.sources[level],'Đề cương CFA chính thức|Official exam outline')+(level==='I'?link(D.sources.outline,'LOS gốc (PDF)|Original LOS (PDF)'):'')+link(D.sources.psm,'PSM bắt buộc|Required PSM')+link(D.sources.errata,'Đính chính|Errata')+'</div>';
 if(level!=='I')return '<section class="curriculum-audit">'+head+'<p>'+esc(tr('Đã chuẩn hóa trọng số 2027. Đợt kiểm kê chi tiết của Level này chưa thực hiện; không gán tỷ lệ bao phủ giả.|2027 weights are aligned. Detailed mapping for this level is pending; no estimated coverage is claimed.'))+'</p>'+links+'</section>';
 const rows=D.topics.flatMap(t=>t.items);
 const totals=Object.fromEntries(Object.keys(status).map(k=>[k,rows.filter(r=>r.status===k).length]));
 const stats='<div class="audit-stats"><span><strong>'+rows.length+'</strong>'+esc(tr('Nhóm cần kiểm tra|Audit groups'))+'</span>'+['partial','gap','developed','verified'].map(k=>'<span><strong>'+totals[k]+'</strong>'+esc(tr(status[k]))+'</span>').join('')+'</div>';
 return '<section class="curriculum-audit">'+head+stats+links+(window.CFA_MODULE_REGISTRY?.renderCoverage(lang,unitMap)||'')+(window.CFA_QUANT_REVIEW_UI?.render(lang,unitMap)||'')+(window.CFA_ETHICS_REVIEW_UI?.render(lang,unitMap)||'')+'<details class="audit-expand"><summary>'+esc(tr('Xem chi tiết theo 10 học phần|View details by 10 topics'))+'</summary>'+D.topics.map(t=>'<details class="audit-topic"><summary><span>'+esc(tr(t.title))+' · '+esc(t.weight)+'</span><small>'+t.items.length+' '+esc(tr('nhóm|groups'))+'</small></summary><div>'+t.items.map(x=>{const i=unitMap[t.id]?.indexOf(x.unit)??-1;return '<article class="audit-row"><div><strong>'+esc(tr(x.title))+'</strong><span class="audit-status audit-'+x.status+'">'+esc(tr(status[x.status]))+'</span></div><p>'+esc(tr(x.next))+'</p>'+(i>=0?'<button type="button" onclick="openDeepCourse(\''+esc(t.id)+'\','+i+')">'+esc(tr('Xem bài liên quan →|Related existing lesson →'))+'</button>':'')+'</article>'}).join('')+'</div></details>').join('')+'</details></section>';
}
window.CFA_CURRICULUM_AUDIT_UI={render};
})();
