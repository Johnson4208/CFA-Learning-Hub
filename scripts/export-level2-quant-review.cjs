const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(path.join(root,'curriculum/level2-quantitative-reconciliation.json'),'utf8'));
assert.equal(data.official2027VerifiedOutcomes,0);assert.equal(data.families.length,7);assert.ok(data.families.every(f=>f.sourceYear===2026));
const content=`/* Generated from curriculum/level2-quantitative-reconciliation.json. Course-local guidance only. */
(function(){'use strict';const data=${JSON.stringify(data)};
const tr=s=>String(s).split('|')[window.CFA_STUDY_CONTEXT?.lang==='en'?1:0]??String(s).split('|')[0];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function render(course,level){if(course.id!=='quantitative'||level!=='II')return '';
const rows=data.units.map(item=>{const unit=course.units.find(u=>u.id===item.id);if(!unit)return '';return '<div class="study-course-row"><div><strong>'+esc(tr(item.title))+'</strong><p>'+esc(tr(item.present))+'</p><p>'+esc(tr(item.next))+'</p></div><div><button type="button" onclick="selectDeepUnit('+Number(unit.index)+')">'+esc(tr('Mở bài|Open lesson'))+'</button><button type="button" onclick="openCourseLessonQuiz(&quot;quantitative&quot;,&quot;'+esc(item.id)+'&quot;)">'+esc(tr('Ôn quiz của bài|Review lesson quiz'))+'</button></div></div>'}).join('');
return '<section class="lesson-block" data-l2-quant-review="110"><h4>'+esc(tr('Nội dung hiện có và phần cần củng cố|Current teaching and areas to strengthen'))+'</h4><p>'+esc(tr('Đối chiếu nội bộ với tài liệu nền CFA 2026. Tệp đề cương 2027 chưa truy xuất được; đây chưa phải xác nhận đủ LOS 2027 hoặc kiểm định học thuật độc lập.|Internal reconciliation against CFA 2026 background. The 2027 outline document remains unavailable; this does not confirm complete 2027 outcomes or independent academic validation.'))+'</p>'+rows+'<div class="audit-links">'+data.families.map(f=>'<a href="'+esc(f.source)+'" target="_blank" rel="noopener noreferrer">'+esc(tr(f.title))+' · 2026</a>').join('')+'</div></section>';
}
window.CFA_L2_QUANT_REVIEW={data,render};})();
`;
const output=path.join(root,'level2-quantitative-review.js');if(process.argv.includes('--check'))assert.equal(fs.readFileSync(output,'utf8'),content,'Stale course-local reconciliation bundle');else fs.writeFileSync(output,content);
console.log(JSON.stringify({groups:data.groups.length,statuses:data.counts,verified2027:data.official2027VerifiedOutcomes}));
