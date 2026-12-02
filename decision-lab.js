(function(){
'use strict';
const T=s=>s.split('|')[state.lang==='en'?1:0]??s;
const E=s=>escapeText(String(s??''));
const H=s=>window.CFA_HIGHLIGHT?window.CFA_HIGHLIGHT(T(s)):E(T(s));
const L=s=>E(T(s));
const option=(title,reason,metric,delta,assumption)=>({title,reason,metric,delta,assumption});
const bank={
'business-model':[
 {correct:1,options:[
 option('Thuê bao cố định, không giới hạn|Unlimited fixed subscription','Khách dùng nhiều làm chi phí cloud tăng nhưng không tạo thêm phí.|Heavy users raise cloud cost without additional fees.','Đóng góp tháng|Monthly contribution',-8000,'Giả định 400 khách dùng nhiều phát sinh thêm 20 USD chi phí mỗi khách.|Assume 400 heavy users incur $20 extra cost each.'),
 option('Phí nền tảng + phí sử dụng vượt ngưỡng|Base fee + metered overage','Phí nền hỗ trợ dự báo; phí vượt ngưỡng bảo vệ biên của nhóm dùng nhiều.|A base fee supports forecasting; overage protects heavy-user margins.','Đóng góp tháng|Monthly contribution',12000,'Giả định 400 khách dùng nhiều tạo thêm 30 USD đóng góp ròng mỗi khách.|Assume 400 heavy users contribute $30 extra net each.'),
 option('Chỉ thu phí theo lượt dùng, không có mức tối thiểu|Pure usage pricing with no minimum','Không có doanh thu tối thiểu; biến động sử dụng có thể làm giảm dòng tiền.|No revenue floor; usage volatility may reduce cash inflow.','Doanh thu tháng|Monthly revenue',-6000,'Giả định nhóm dùng nhẹ giảm chi tiêu tổng cộng 6.000 USD.|Assume light users reduce total spending by $6,000.') ]},
 {correct:2,options:[
 option('Mua tồn kho cho toàn bộ danh mục|Own inventory across the catalog','Tồn kho không chọn lọc làm tăng markdown và nhu cầu vốn.|Indiscriminate inventory raises markdown and capital needs.','Vốn lưu động tăng thêm|Additional working capital',-30000,'Giả định cần thêm 30.000 USD vốn lưu động; dấu âm biểu thị tiền bị giam.|Assume $30,000 extra working capital; negative denotes cash tied up.'),
 option('Chỉ tăng take rate để bù chi phí giao hàng|Raise the take rate only','Tăng phí không trực tiếp giải quyết giao hàng thiếu ổn định.|Higher fees do not directly fix unreliable delivery.','Đóng góp tháng|Monthly contribution',-2400,'Giả định mất 200 đơn, đóng góp 12 USD/đơn.|Assume 200 lost orders at $12 contribution each.'),
 option('Thử nghiệm tồn kho ở SKU quay vòng nhanh, biên đủ cao|Pilot fast-turning, high-contribution SKUs','Chỉ mở rộng nếu lợi ích conversion và retention bù chi phí vốn, fulfillment và markdown.|Expand only if conversion and retention benefits cover capital, fulfillment and markdown.','Đóng góp tháng|Monthly contribution',4000,'Giả định 500 đơn tăng thêm, đóng góp ròng 8 USD/đơn trước chi phí vốn cố định.|Assume 500 incremental orders with $8 net contribution each, before fixed capital costs.') ]}
],
'unit-economics':[
 {correct:0,options:[
 option('Payback 14,9 tháng; kiểm tra cohort và runway trước khi mở rộng|14.9-month payback; test cohorts and runway before scaling','520 ÷ 35 = 14,86 tháng, chưa tính churn. Dừng mở rộng thiếu kiểm chứng để bảo vệ vốn.|520 ÷ 35 = 14.86 months before churn. Avoid unvalidated scaling to protect capital.','Chi phí CAC tránh được|CAC spending avoided',52000,'Giả định hoãn mua 100 khách qua kênh chưa chứng minh hiệu quả, 520 USD/khách.|Assume deferring 100 unvalidated acquisitions at $520 each.'),
 option('Payback 8,6 tháng; tăng ngân sách ngay|8.6-month payback; scale immediately','8,6 tháng là payback cũ (300 ÷ 35), không phản ánh CAC mới.|8.6 months is the old payback (300 ÷ 35), not current CAC.','Tiền chi CAC|CAC cash spent',-52000,'Giả định mua thêm 100 khách với CAC mới 520 USD.|Assume 100 additional acquisitions at the new $520 CAC.'),
 option('Dựa vào tăng trưởng signup 60% để quyết định|Decide solely from 60% signup growth','Signup không phản ánh gross profit, churn hoặc cash runway.|Signups do not reflect gross profit, churn or cash runway.','Tiền chi CAC|CAC cash spent',-26000,'Giả định chi cho 50 lượt thu hút mới, 520 USD/lượt, chưa kiểm chứng retention.|Assume 50 acquisitions at $520 each before validating retention.') ]},
 {correct:1,options:[
 option('Tăng giá toàn bộ vì ARR ban đầu tăng 15%|Raise all prices because initial ARR increases 15%','Bỏ qua churn, elasticity và chi phí thay thế khách.|Ignores churn, elasticity and replacement acquisition costs.','Chi phí thay thế khách|Replacement acquisition cost',-200000,'Giả định 4.000 khách rời thêm × 50 USD CAC thay thế.|Assume 4,000 additional losses × $50 replacement CAC.'),
 option('Thử nghiệm theo cohort, so present value và CAC thay thế|Test cohorts and compare present value and replacement CAC','So lợi nhuận vòng đời, độ co giãn và chi phí thay khách trước khi rollout.|Compare lifetime gross profit, elasticity and replacement costs before rollout.','Chi phí CAC tránh được|CAC spending avoided',100000,'Giả định thử nghiệm giúp tránh 2.000 lượt mất khách không cần thiết × 50 USD CAC.|Assume testing avoids 2,000 unnecessary customer losses × $50 CAC.'),
 option('Giảm giá 10% cho tất cả khách mà không kiểm tra retention|Cut price 10% for all without testing retention','Giảm giá đại trà làm mất doanh thu mà chưa chắc cải thiện retention.|A blanket discount sacrifices revenue without proven retention gains.','Doanh thu tháng|Monthly revenue',-100000,'Giả định 100.000 khách × 1 USD giảm giá, số khách không đổi.|Assume 100,000 users × $1 price reduction, unchanged volume.') ]}
],
'industry-moat':[
 {correct:2,options:[
 option('Retention 96% chứng minh có pricing power; tăng giá ngay|96% retention proves pricing power; raise prices now','Retention có thể do ma sát chuyển đổi hoặc giá rẻ; không đủ để chứng minh pricing power.|Retention can reflect switching friction or low prices; it does not establish pricing power.','Đóng góp năm|Annual contribution',-24000,'Giả định 40 khách mất thêm × 600 USD đóng góp năm.|Assume 40 extra lost customers × $600 annual contribution.'),
 option('Giảm giá tiếp để củng cố moat|Cut prices further to strengthen the moat','Giảm giá không kiểm chứng willingness to pay và có thể phá biên.|Further discounts do not establish willingness to pay and can erode margins.','Doanh thu năm|Annual revenue',-18000,'Giả định giảm 30 USD/năm cho 600 tài khoản.|Assume a $30 annual discount across 600 accounts.'),
 option('Kiểm tra switching cost và thử giá theo nhóm nhỏ|Test switching costs and price in small cohorts','Bằng chứng gợi ý switching friction; cần kiểm tra win/loss và churn sau tăng giá.|Evidence suggests switching friction; test win/loss and churn after pricing changes.','Đóng góp năm|Annual contribution',18000,'Giả định thử nghiệm xác định 30 tài khoản có thể giữ, mỗi tài khoản đóng góp 600 USD/năm.|Assume testing identifies 30 accounts that can be retained, at $600 annual contribution each.') ]},
 {correct:0,options:[
 option('Đo match rate, time-to-fill, multi-homing theo từng thị trường|Measure match rate, time-to-fill and multi-homing by market','User growth chưa chứng minh hiệu ứng mạng; cần đo chất lượng ghép nối theo mật độ.|User growth alone does not prove network effects; test matching quality by density.','Chi phí marketing tránh được|Marketing spend avoided',15000,'Giả định chuyển 15.000 USD ngân sách khỏi thị trường chưa chứng minh thanh khoản.|Assume $15,000 spend is withheld from markets without proven liquidity.'),
 option('Tăng trợ giá trên toàn bộ thị trường|Increase subsidies across all markets','Trợ giá có thể tăng user nhưng không cải thiện matching.|Subsidies may increase users without improving matching.','Chi phí trợ giá|Subsidy spending',-20000,'Giả định 4.000 lượt đăng ký được trợ giá 5 USD/lượt.|Assume 4,000 signups receive $5 each.'),
 option('Kết luận network effect mạnh chỉ vì người dùng tăng|Declare strong network effects based on user growth','Time-to-fill không cải thiện và multi-homing vẫn cao.|Time-to-fill is not improving and multi-homing remains high.','Chi phí mở rộng|Expansion spending',-10000,'Giả định mở rộng thử 10.000 USD khi chưa có bằng chứng matching.|Assume $10,000 expansion spending before matching is validated.') ]}
],
'operating-leverage':[
 {correct:1,options:[
 option('Từ chối vì giá 68 thấp hơn giá niêm yết 100|Reject because $68 is below the $100 list price','Giá niêm yết không phải chi phí cơ hội khi còn công suất nhàn rỗi.|List price is not opportunity cost when spare capacity exists.','Đóng góp bị bỏ lỡ|Foregone contribution',-72000,'8.000 × (68 − 55 − 4) = 72.000 USD đóng góp tiềm năng bị bỏ lỡ.|8,000 × ($68 − $55 − $4) = $72,000 potential contribution forgone.'),
 option('Nhận có điều kiện: kiểm tra tín dụng, công suất và cannibalization|Accept conditionally: check credit, capacity and cannibalization','Đóng góp tăng 9 USD/đơn vị trước chi phí cố định bổ sung; cần kiểm tra các rủi ro khác.|Contribution is $9/unit before extra fixed costs; test other risks.','Đóng góp đơn hàng|Order contribution',72000,'8.000 × (68 − 55 − 4) = 72.000 USD, giả định không có chi phí cố định tăng thêm.|8,000 × ($68 − $55 − $4) = $72,000, assuming no extra fixed costs.'),
 option('Nhận và giảm giá niêm yết toàn bộ xuống 68|Accept and cut the regular list price to $68','Đơn đặc biệt không chứng minh nên giảm giá cho mọi khách; rủi ro cannibalization.|A special order does not justify cutting every regular price; cannibalization risk.','Đóng góp bị mất|Lost contribution',-32000,'Giả định 1.000 đơn thường bị giảm 32 USD giá bán, số lượng không đổi.|Assume 1,000 regular units lose $32 each in price, unchanged volume.') ]},
 {correct:2,options:[
 option('Xây nhà máy ngay vì dự báo tăng trưởng 25%|Build now because forecast growth is 25%','Bỏ qua xác suất 40% nhu cầu không tăng như dự báo và giá trị chờ.|Ignores the 40% chance of demand falling short and the value of waiting.','Định phí cam kết|Committed fixed cost',-20000000,'Tình huống cho biết nhà máy làm tăng định phí 20 triệu USD; đây là cam kết chi phí, không phải lỗ chắc chắn.|The case states $20m added fixed cost; this is a cost commitment, not a guaranteed loss.'),
 option('Thuê ngoài vĩnh viễn vì tránh định phí|Outsource permanently to avoid fixed cost','Bỏ qua khả năng sở hữu hiệu quả hơn nếu nhu cầu đủ cao.|Ignores the possibility that ownership is more efficient at sufficient demand.','Biến phí tăng thêm|Extra variable cost',-1200000,'Giả định thuê ngoài 100.000 đơn vị × 12 USD/đơn vị.|Assume outsourcing 100,000 units × $12 extra per unit.'),
 option('Thuê ngoài theo giai đoạn, xây khi nhu cầu đạt ngưỡng|Stage outsourcing and build when demand crosses a threshold','Giữ quyền trì hoãn và so chi phí theo từng nhánh xác suất.|Preserve deferral option and compare costs under each probability branch.','Định phí chưa cam kết|Fixed cost deferred',20000000,'Trì hoãn cam kết 20 triệu USD định phí trong giai đoạn kiểm chứng; không phải lợi nhuận thực hiện.|Defer the $20m fixed-cost commitment during validation; not realized profit.') ]}
],
'business-memo':[
 {correct:0,options:[
 option('Watchlist; so kỳ vọng hàm ẩn với base case và margin of safety|Watchlist; compare implied expectations with base case and margin of safety','Doanh nghiệp tốt chưa chắc là khoản đầu tư tốt ở giá hiện tại.|A good business is not necessarily a good investment at the current price.','Vốn đầu tư giữ lại|Investment capital retained',100000,'Giả định hoãn phân bổ 100.000 USD cho tới khi giá/KPI tạo margin of safety; đây không phải lợi nhuận.|Assume deferring a $100,000 allocation until price/KPIs offer a margin of safety; not profit.'),
 option('Mua ngay vì ROIC 24%|Buy immediately because ROIC is 24%','ROIC cao không tự động tạo expected return cao nếu giá đã phản ánh chất lượng.|High ROIC does not guarantee high expected return when quality is priced in.','Mức giảm giá trị vị thế|Position value decline',-15000,'Giả định vị thế 100.000 USD giảm 15% khi kỳ vọng được điều chỉnh.|Assume a $100,000 position falls 15% when expectations reset.'),
 option('Định giá bằng tăng trưởng 15% như chắc chắn|Treat implied 15% growth as certain','Kỳ vọng hàm ẩn không phải dự báo chắc chắn; cần phân tích downside.|Implied expectations are not guaranteed; test downside.','Mức giảm giá trị vị thế|Position value decline',-10000,'Giả định vị thế 100.000 USD giảm 10% trong bear case.|Assume a $100,000 position falls 10% in a bear case.') ]},
 {correct:1,options:[
 option('Giữ nguyên vì quản lý nói vấn đề chỉ tạm thời|Hold unchanged because management says it is temporary','Lời trấn an không thay thế bằng chứng khi KPI thesis bị vi phạm.|Reassurance does not replace evidence when thesis KPIs are breached.','Mức giảm giá trị vị thế|Position value decline',-12000,'Giả định vị thế 80.000 USD giảm 15% nếu suy giảm mang tính cấu trúc.|Assume an $80,000 position declines 15% if deterioration is structural.'),
 option('Kiểm tra cohort, seasonality; giảm/thoát nếu driver cấu trúc suy yếu|Test cohorts and seasonality; reduce or exit if drivers structurally deteriorate','Đặt bằng chứng và thesis breaker lên trên lời giải thích chủ quan.|Prioritize evidence and thesis breakers over reassurance.','Mức lỗ giả định tránh được|Illustrative loss avoided',6000,'Giả định giảm một nửa vị thế 80.000 USD trước kịch bản giảm 15%; tránh 6.000 USD lỗ giả định.|Assume halving an $80,000 position before a 15% decline avoids $6,000 hypothetical loss.'),
 option('Tăng gấp đôi vị thế chỉ vì giá đã giảm|Double the position solely because price fell','Giá thấp hơn không cải thiện thesis nếu retention và CAC suy yếu.|A lower price does not repair the thesis if retention and CAC deteriorate.','Mức giảm giá trị phần mua thêm|Added position value decline',-12000,'Giả định mua thêm 80.000 USD trước khi giá giảm 15%.|Assume adding $80,000 before a 15% decline.') ]}
]
};
let selection=[],courseId='',currency='USD',game=null,root=null,localBackground='',localBackgroundName='';
const extraBank=window.CFA_DECISION_EXTRA||{};
function roundsFor(c,u){
 const original=c.id==='business-foundations'&&bank[u.id]?.length===u.cases.length?u.cases.map((item,i)=>({item,decision:bank[u.id][i]})):[];
 return [...original,...(extraBank[c.id]?.[u.id]||[])];
}
const catalog=()=> (window.CFA_DECISION_LAB_CATALOG||[]).filter(c=>c.levels.includes(studyLevel)).map(c=>({...c,units:c.units.map(u=>({...u,rounds:roundsFor(c,u)})).filter(u=>u.rounds.length)})).filter(c=>c.units.length);
const selectedCourse=()=>catalog().find(c=>c.id===courseId);
const readyUnits=()=>selectedCourse()?.units||[];
const courseGroups=[
 ['FOUNDATION','Nền tảng|Foundations',c=>c.group==='foundation'],
 ['ANALYSIS','Phân tích cốt lõi|Core Analysis',c=>['ethics','quantitative','economics','fsa','corporate-finance'].includes(c.id)],
 ['INVESTMENTS','Đầu tư|Investments',c=>['equity','fixed-income','derivatives','alternatives','portfolio'].includes(c.id)],
 ['ADVANCED','Chuyên sâu III|Level III',c=>c.group==='advanced']
];
const courseCardMeta={
 'business-foundations':['Hiểu về doanh nghiệp|Understanding a Business','<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M8 7h1m6 0h1M8 11h1m6 0h1"/>'],
 'corporate-law':['Pháp lý doanh nghiệp|Corporate Law','<path d="M12 3v18M5 21h14M3 7h18M6 7l-4 8h8L6 7Zm12 0-4 8h8l-4-8Z"/>'],
 'accounting-foundations':['Nền tảng kế toán|Accounting Foundations','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2M8 15h2m4 0h2M8 18h2m4 0h2"/>'],
 'ethics':['Đạo đức nghề nghiệp|Ethics','<path d="m12 22 6-4a7 7 0 0 0 3-6V5l-9-3-9 3v7a7 7 0 0 0 3 6zM8 12l3 3 5-6"/>'],
 'quantitative':['Phân tích định lượng|Quantitative Methods','<path d="M4 19V5m0 14h16M7 15l4-5 4 2 5-7"/><circle cx="11" cy="10" r="1"/><circle cx="15" cy="12" r="1"/>'],
 'economics':['Kinh tế học|Economics','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18m0-18c5 5 5 13 0 18"/>'],
 'fsa':['Phân tích báo cáo tài chính|Financial Statement Analysis','<path d="M14 3H5v18h14V8l-5-5v5h5M8 17v-3m4 3v-5m4 5v-7"/>'],
 'corporate-finance':['Tài chính doanh nghiệp|Corporate Finance','<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v3h4v-3"/>'],
 'equity':['Đầu tư cổ phiếu|Equity Investments','<path d="M6 3v18M12 3v18M18 3v18"/><rect x="4" y="7" width="4" height="8" fill="currentColor" stroke="none"/><rect x="10" y="11" width="4" height="6" fill="currentColor" stroke="none"/><rect x="16" y="5" width="4" height="9" fill="currentColor" stroke="none"/>'],
 'fixed-income':['Đầu tư trái phiếu|Fixed Income','<path d="m3 9 9-6 9 6H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>'],
 'derivatives':['Công cụ phái sinh|Derivatives','<path d="M3 19h18M5 16l5-6 4 4 6-10m-5 0h5v5M5 5l5 5"/>'],
 'alternatives':['Đầu tư thay thế|Alternative Investments','<path d="M3 21V10l6-4v15m0 0V3h8v18m0 0v-9h4v9H3M12 7h2m-2 4h2m-2 4h2"/>'],
 'portfolio':['Quản lý danh mục|Portfolio Management','<path d="M10 3a9 9 0 1 0 11 11H10V3Z"/><path d="M14 3v7h7a7 7 0 0 0-7-7Z"/>'],
 'asset-allocation':['Phân bổ tài sản|Asset Allocation','<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>'],
 'performance':['Đánh giá hiệu quả|Performance Measurement','<path d="M3 19h18M6 16v-4m6 4V8m6 8V4M3 8l4-4"/>'],
 'pathways':['Hướng chuyên sâu Level III|Level III Pathways','<path d="M12 21V9m0 0-6-6m6 6 6-6M3 3h3v3m12-3h3v3"/><circle cx="12" cy="21" r="1"/>']
};
const courseIcon=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
function courseMenu(){
 const list=catalog(),selected=selectedCourse();
 const groups=courseGroups.map(([id,label,match])=>({id,label,items:list.filter(match)})).filter(g=>g.items.length);
 const active=groups.find(g=>g.items.some(c=>c.id===courseId))?.id||groups[0]?.id;
 return '<div class="dl-course-picker"><span class="dl-label">'+L('Khóa học|Course')+'</span><details id="dl-course"><summary class="dl-course-trigger"><span class="dl-course-trigger-icon" aria-hidden="true">'+courseIcon(courseCardMeta[selected?.id]?.[1]||'<path d="M12 7v14M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z"/>')+'</span><span class="dl-course-trigger-title">'+(selected?L(selected.title):L('Chọn khóa học|Choose a course'))+'</span><span class="dl-course-chevron" aria-hidden="true">'+courseIcon('<path d="m6 9 6 6 6-6"/>')+'</span></summary><div class="dl-course-library"><div class="dl-library-header"><strong>'+L('Thư viện khóa học|Course library')+'</strong><span>'+list.length+' '+L('khóa|courses')+'</span></div><div class="dl-library-tabs" role="group" aria-label="'+L('Nhóm kiến thức|Course categories')+'">'+groups.map(g=>'<button type="button" data-course-group="'+g.id+'" aria-pressed="'+(g.id===active)+'">'+L(g.label)+'</button>').join('')+'</div>'+groups.map(g=>'<section class="dl-library-grid" data-course-panel="'+g.id+'" aria-label="'+L(g.label)+'" '+(g.id===active?'':'hidden')+'>'+g.items.map(c=>{
 const [title,icon]=courseCardMeta[c.id]||[c.title,'<path d="M4 4h16v16H4zM8 8h8M8 12h8"/>'];
 const n=c.units.reduce((sum,u)=>sum+u.rounds.length,0),chosen=c.id===courseId;
 return '<button type="button" class="dl-library-card" data-course="'+E(c.id)+'" aria-pressed="'+chosen+'" aria-label="'+L(c.title)+', '+n+' '+L('tình huống|scenarios')+'" title="'+L(c.title)+'"><span class="dl-library-card-top"><span class="dl-library-icon">'+courseIcon(icon)+'</span><span class="dl-library-mark">'+courseIcon(chosen?'<path d="m5 12 4 4L19 6"/>':'<path d="M7 17 17 7M7 7h10v10"/>')+'</span></span><span class="dl-library-card-copy"><strong>'+L(title)+'</strong><small>'+n+' '+L('tình huống|scenarios')+'</small></span></button>';
 }).join('')+'</section>').join('')+'</div></details></div>';
}
function bindCourseLibrary(host){
 const tabs=[...host.querySelectorAll('[data-course-group]')],panels=[...host.querySelectorAll('[data-course-panel]')];
 tabs.forEach(tab=>tab.onclick=()=>{
  const id=tab.dataset.courseGroup;
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.courseGroup===id)));
  panels.forEach(p=>p.hidden=p.dataset.coursePanel!==id);
 });
}
const money=(v)=>new Intl.NumberFormat(state.lang==='en'?'en-US':'vi-VN',{style:'currency',currency,maximumFractionDigits:0}).format(Math.abs(v)*(currency==='VND'?25000:1));
const signed=v=>(v<0?'−':v>0?'+':'')+money(v);
const baseBg='assets/decision-office-hd.webp';
const reducedMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
function transitionTo(action,chosen){
 const panel=root?.querySelector('.dl-monitor'),session=game,host=root;
 if(!panel||reducedMotion()||!panel.animate){action();return}
 if(chosen){chosen.classList.add('dl-choice-picked');panel.querySelectorAll('[data-answer]').forEach(b=>b.disabled=true)}
 const animation=panel.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(-6px) scale(.985)'}],{duration:220,easing:'ease-in',fill:'forwards'});
 let settled=false;
 const finish=()=>{if(settled)return;settled=true;if(game===session&&root===host&&panel.isConnected)action()};
 animation.finished.then(finish,finish);
}
function animateImpact(value){
 const amount=root?.querySelector('.dl-impact-value');
 if(!amount||reducedMotion()||typeof window.requestAnimationFrame!=='function')return;
 const duration=1100;let start=null;
 amount.textContent=signed(0);
 const tick=now=>{
  if(!amount.isConnected)return;
  if(start===null)start=now;
  const p=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,3);
  amount.textContent=signed(Math.round(value*eased));
  if(p<1)window.requestAnimationFrame(tick);
 };
 window.requestAnimationFrame(tick);
}
function officePhotoField(){
 return '<div class="dl-photo-field"><span class="dl-label" id="dl-photo-label">'+L('Ảnh văn phòng tùy chỉnh (không bắt buộc)|Custom office photo (optional)')+'</span><div class="dl-photo-control"><span class="dl-photo-preview" aria-hidden="true">'+courseIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>')+'</span><div class="dl-photo-copy"><strong id="dl-photo-name" title="'+E(localBackgroundName)+'">'+(localBackground?E(localBackgroundName):L('Ảnh văn phòng mặc định|Default office image'))+'</strong><small id="dl-photo-hint">'+(localBackground?L('Ảnh tùy chỉnh đang dùng|Custom image selected'):'JPG, PNG, WebP')+'</small></div><button type="button" class="dl-photo-upload" id="dl-photo-upload" aria-describedby="dl-photo-label">'+courseIcon('<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>')+'<span>'+L(localBackground?'Đổi ảnh|Change':'Tải ảnh|Upload')+'</span></button><button type="button" id="dl-photo-reset" class="dl-photo-reset" aria-label="'+L('Dùng ảnh mặc định|Restore default image')+'" title="'+L('Dùng ảnh mặc định|Restore default image')+'" '+(localBackground?'':'hidden')+'>'+courseIcon('<path d="m6 6 12 12M18 6 6 18"/>')+'</button><input type="file" id="dl-image" accept="image/png,image/jpeg,image/webp" hidden></div><small id="dl-photo-error" class="dl-photo-error" role="status"></small></div>';
}
function bindOfficePhoto(host){
 const input=host.querySelector('#dl-image'),upload=host.querySelector('#dl-photo-upload'),reset=host.querySelector('#dl-photo-reset'),name=host.querySelector('#dl-photo-name'),hint=host.querySelector('#dl-photo-hint'),error=host.querySelector('#dl-photo-error');
 const refresh=()=>{
  name.textContent=localBackground?localBackgroundName:T('Ảnh văn phòng mặc định|Default office image');
  name.title=localBackgroundName;
  hint.textContent=localBackground?T('Ảnh tùy chỉnh đang dùng|Custom image selected'):'JPG, PNG, WebP';
  upload.querySelector('span').textContent=localBackground?T('Đổi ảnh|Change'):T('Tải ảnh|Upload');
  reset.hidden=!localBackground;
  error.textContent='';
 };
 upload.onclick=()=>input.click();
 reset.onclick=()=>{if(localBackground)URL.revokeObjectURL(localBackground);localBackground='';localBackgroundName='';input.value='';refresh();upload.focus({preventScroll:true})};
 input.onchange=()=>{
  const file=input.files[0];if(!file)return;
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)){error.textContent=T('Vui lòng chọn ảnh JPG, PNG hoặc WebP.|Please choose a JPG, PNG or WebP image.');input.value='';return}
  if(localBackground)URL.revokeObjectURL(localBackground);
  localBackground=URL.createObjectURL(file);localBackgroundName=file.name;refresh();
 };
}
function setup(){
 if(!catalog().some(c=>c.id===courseId)){courseId=catalog()[0]?.id||'';selection=[]}
 const units=readyUnits();selection=selection.filter(id=>units.some(u=>u.id===id)).slice(0,3);
 const last=state.deepCourseLast;
 if(!selection.length&&last?.courseId===courseId&&units.some(u=>u.id===last.unitIndex)){} // selection remains explicit unless a lesson opens the lab
 const count=units.filter(u=>selection.includes(u.id)).reduce((sum,u)=>sum+u.rounds.length,0);
 root.innerHTML='<div class="dl-setup"><div class="dl-hero"><div><span class="dl-kicker">DECISION LAB / CFA SIMULATION</span><h2>'+L('Phòng điều hành tài chính|The decision room')+'</h2><p>'+L('Bạn là chuyên viên tư vấn tài chính. Nhận hồ sơ, chọn phương án và xem kết quả mô phỏng của từng doanh nghiệp.|You are a financial adviser. Review cases, choose actions and see simulated company outcomes.')+'</p></div><div class="dl-hero-tag">'+L('MÔ PHỎNG TÌNH HUỐNG|CASE SIMULATION')+'</div></div><div class="dl-setup-grid"><section class="dl-setup-panel"><span class="dl-kicker">01 / '+L('CHỌN NỘI DUNG|CHOOSE LESSONS')+'</span><h3>'+L('Chọn 1–3 bài cùng khóa|Choose 1–3 lessons in one course')+'</h3><p>'+L('Các tình huống giữ nguyên bối cảnh từng doanh nghiệp. Không trộn các khóa không liên quan.|Cases retain their individual company context. Unrelated courses are not mixed.')+'</p>'+courseMenu()+'<div class="dl-units">'+units.map((u,i)=>'<button type="button" data-unit="'+E(u.id)+'" aria-pressed="'+selection.includes(u.id)+'" '+(!selection.includes(u.id)&&selection.length>=3?'disabled':'')+'><span class="dl-unit-index">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+L(u.title)+'</strong><small>'+u.rounds.length+' '+L('tình huống|cases')+(state.deepCourseCompleted?.includes('deep|'+courseId+'|'+u.id)?' · '+L('Đã học|Completed'):'')+'</small></span><span class="dl-check">'+(selection.includes(u.id)?'✓':'+')+'</span></button>').join('')+'</div></section><aside class="dl-setup-panel dl-mission"><span class="dl-kicker">02 / '+L('THIẾT LẬP|MISSION SETUP')+'</span><h3>'+L('Phiên ra quyết định|Decision session')+'</h3><div class="dl-count">'+selection.length+' / 3 <small>'+L('bài đã chọn|lessons selected')+'</small></div><div class="dl-count">'+count+' <small>'+L('vòng quyết định|decision rounds')+'</small></div><label class="dl-label">'+L('Đơn vị hiển thị|Result currency')+'<select id="dl-currency"><option '+(currency==='USD'?'selected':'')+'>USD</option><option '+(currency==='VND'?'selected':'')+'>VND</option></select></label>'+officePhotoField()+'<small class="dl-muted">'+L('Ảnh chỉ dùng trên thiết bị trong phiên này. Số liệu kết quả là giả định; VND dùng tỷ giá minh họa 25.000 VND/USD.|Photo stays on this device for the session. Results are illustrative; VND uses a fixed example rate of VND 25,000/USD.')+'</small><button class="dl-primary" id="dl-start" '+(!count?'disabled':'')+'>'+L('Bắt đầu làm việc|Enter the office')+' →</button></aside></div></div>';
 root.querySelectorAll('[data-course]').forEach(b=>b.onclick=()=>{
  if(courseId!==b.dataset.course){courseId=b.dataset.course;selection=[]}
  setup();root.querySelector('#dl-course summary')?.focus({preventScroll:true});
 });
 const coursePicker=root.querySelector('#dl-course');
 bindCourseLibrary(coursePicker);
 coursePicker.addEventListener('keydown',e=>{if(e.key==='Escape'&&coursePicker.open){e.preventDefault();e.stopPropagation();coursePicker.open=false;coursePicker.querySelector('summary')?.focus({preventScroll:true})}});
 root.querySelector('#dl-currency').onchange=e=>{currency=e.target.value};
 bindOfficePhoto(root);
 root.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{const id=b.dataset.unit;if(selection.includes(id))selection=selection.filter(x=>x!==id);else if(selection.length<3)selection.push(id);setup()});
 root.querySelector('#dl-start').onclick=()=>{if(!count)return;const rounds=units.filter(u=>selection.includes(u.id)).flatMap(u=>u.rounds.map(r=>({...r,unit:u.title})));game={rounds,index:0,answers:[],stage:'question'};play(false,true)};
}
function play(animateResult=false,animateEntry=false){
 const g=game;if(!g)return setup();
 if(g.stage==='complete')return complete();
 const r=g.rounds[g.index],d=r.decision,answer=g.answers[g.index],result=g.stage==='result';
 const right=result&&answer===d.correct, opt=result?d.options[answer]:null;
 const effect=result&&animateResult?(right?' dl-win':' dl-loss'):'';
 root.innerHTML='<div class="dl-office'+effect+'"><div class="dl-office-top"><div><span class="dl-kicker">CFA / DECISION LAB</span><strong>'+L('Phòng điều hành|Executive office')+'</strong></div><div class="dl-hud"><span>'+L('Vòng|Round')+' '+(g.index+1)+'/'+g.rounds.length+'</span><span>'+L('Quyết định tốt|Sound decisions')+' '+g.answers.filter((a,i)=>a===g.rounds[i].decision.correct).length+'</span><button id="dl-quit">'+L('Thoát|Exit')+'</button></div></div><div class="dl-office-progress"><i style="width:'+((g.index+(result?1:0))/g.rounds.length*100)+'%"></i></div><div class="dl-scene"><div class="dl-scene-note"><span class="dl-kicker">'+L('HỒ SƠ DOANH NGHIỆP|CLIENT FILE')+'</span><strong>'+L(r.unit)+'</strong><span>'+L('Số liệu tình huống tính theo USD. Kết quả mô phỏng, không phải dự báo thực tế.|Case figures use USD. Simulated outcomes are not real forecasts.')+'</span></div><article class="dl-monitor'+(animateResult||animateEntry?' dl-arrive':'')+'" tabindex="-1"><div class="dl-monitor-head"><span class="dl-kicker">'+(result?L('BÁO CÁO KẾT QUẢ|OUTCOME REPORT'):L('QUYẾT ĐỊNH QUẢN TRỊ|MANAGEMENT DECISION'))+'</span><span>0'+(g.index+1)+'</span></div><h2>'+L(r.item.title)+'</h2>'+(result?'<div class="dl-result '+(right?'good':'bad')+'"><span>'+L(right?'QUYẾT ĐỊNH HỢP LÝ|SOUND DECISION':'CẦN XEM XÉT LẠI|DECISION NEEDS REVIEW')+'</span><div class="dl-impact-line '+(opt.delta>0?'dl-positive':opt.delta<0?'dl-negative':'dl-neutral')+'"><span class="dl-impact-arrow" aria-hidden="true">'+(opt.delta>0?'↗':opt.delta<0?'↘':'→')+'</span><strong class="dl-impact-value" aria-hidden="true">'+signed(opt.delta)+'</strong><span class="dl-sr-only" role="status">'+signed(opt.delta)+' '+L(opt.metric)+'</span></div><small>'+L(opt.metric)+'</small><div class="dl-impact-track" aria-hidden="true"><i></i></div></div><p class="dl-assumption">'+H(opt.assumption)+'</p><h3>'+L('Điều gì đã xảy ra?|What happened?')+'</h3><p>'+H(opt.reason)+'</p><div class="dl-guidance"><strong>'+L('Phân tích của chuyên gia|Analyst guidance')+'</strong><p>'+H(r.item.guidance)+'</p></div>'+(!right?'<p class="dl-best"><strong>'+L('Phương án tốt hơn: |Better decision: ')+'</strong>'+L(d.options[d.correct].title)+'</p>':'')+'<button class="dl-primary" id="dl-next">'+L(g.index+1===g.rounds.length?'Xem báo cáo cuối phiên|View session report':'Tình huống tiếp theo|Next decision')+' →</button>':'<div class="dl-context">'+H(r.item.context)+'</div><h3>'+H(r.item.task)+'</h3><div class="dl-options">'+d.options.map((o,i)=>'<button type="button" data-answer="'+i+'"><span>'+String.fromCharCode(65+i)+'</span><strong>'+L(o.title)+'</strong><span aria-hidden="true">›</span></button>').join('')+'</div>')+'</article></div></div>';
 const office=root.querySelector('.dl-office');office.style.backgroundImage='linear-gradient(180deg,rgba(0,0,0,.12),rgba(0,0,0,.20)),url("'+(localBackground||baseBg)+'")';
 root.querySelector('#dl-quit').onclick=()=>{if(window.confirm(T('Thoát phiên mô phỏng hiện tại?|Exit this simulation session?'))){game=null;setup()}};
 if(result){
  if(animateResult){animateImpact(opt.delta);root.querySelector('.dl-monitor')?.focus?.({preventScroll:true})}
  const next=root.querySelector('#dl-next');
  next.onclick=()=>{if(next.disabled)return;next.disabled=true;transitionTo(()=>{if(g.index+1===g.rounds.length)g.stage='complete';else{g.index++;g.stage='question'}play(false,true)})};
 }else root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
  if(g.stage!=='question')return;
  g.answers[g.index]=Number(b.dataset.answer);g.stage='result';
  transitionTo(()=>play(true),b);
 });
}
function complete(){
 const g=game;const score=g.answers.filter((a,i)=>a===g.rounds[i].decision.correct).length;
 root.innerHTML='<div class="dl-complete"><span class="dl-kicker">MISSION DEBRIEF</span><h2>'+L('Báo cáo cuối phiên|Session report')+'</h2><div class="dl-summary-score"><strong>'+score+' / '+g.rounds.length+'</strong><span>'+L('Quyết định hợp lý|Sound decisions')+'</span></div><p>'+L('Mỗi hồ sơ thuộc một doanh nghiệp hoặc vị thế riêng. Không cộng các chỉ số doanh thu, chi phí, vốn và lợi nhuận khác bản chất thành một tổng lợi nhuận.|Each file represents a separate business or position. Revenue, cost, capital and profit effects are not combined into one misleading profit total.')+'</p><div class="dl-results-list">'+g.rounds.map((r,i)=>{const correct=g.answers[i]===r.decision.correct,o=r.decision.options[g.answers[i]];return '<div><span class="'+(correct?'good':'bad')+'">'+(correct?'✓':'×')+'</span><div><strong>'+L(r.item.title)+'</strong><small>'+L(o.metric)+'</small></div><strong class="'+(o.delta>0?'good':o.delta<0?'bad':'dl-neutral')+'">'+signed(o.delta)+'</strong></div>'}).join('')+'</div><button id="dl-restart" class="dl-primary">'+L('Chọn nội dung và chơi lại|Choose lessons and play again')+' →</button></div>';
 root.querySelector('#dl-restart').onclick=()=>{game=null;setup()};
}
window.CFA_DECISION_LAB={render(el){root=el;if(game)play();else setup()},select(c,u){courseId=c;selection=[u];game=null}};
window.openDecisionLabFromLesson=(c,u)=>{window.CFA_DECISION_LAB.select(c,u);closeLosDrawer();setQuizMode('decision');switchTab('quiz')};
})();

/* Standalone fictional campaign simulation; legacy lesson bank untouched. */
(function mountSimulation(build){
 'use strict';
 const old=window.CFA_DECISION_LAB;if(!old||old.simulationV1)return;
 const engine=build(), esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const tr=s=>String(s??'').split('|')[typeof state!=='undefined'&&state.lang==='en'?1:0]??String(s??'').split('|')[0], t=s=>esc(tr(s));
 let mode='legacy',host=null,run=null;
 const scenePhotos={"funding":{"id":6340648,"author":"Pexels","position":"50% 36%"},"operating":{"id":7651923,"author":"Pexels","position":"50% 35%"},"hearing":{"id":6949479,"author":"Pexels","position":"50% 65%"},"tax":{"id":7658322,"author":"Pexels","position":"50% 46%"},"market":{"id":5831522,"author":"Pexels","position":"50% 42%"},"rates":{"id":5716038,"author":"Pexels","position":"50% 55%"},"credit":{"id":8837557,"author":"Pexels","position":"50% 36%"},"expansion":{"id":7433848,"author":"Pexels","position":"50% 35%"},"press":{"id":6950237,"author":"Pexels","position":"50% 48%"},"crisis":{"id":8123821,"author":"Pexels","position":"50% 35%"}};
 const sceneCache=new Map();
 let sceneRenderVersion=0;
 function loadScene(id){
  if(!scenePhotos[id])return null;
  const existing=sceneCache.get(id);
  if(existing&&!(existing.status==='error'&&Date.now()-existing.failedAt>30000))return existing;
  const entry={status:'loading',image:null,promise:null,failedAt:0};
  sceneCache.set(id,entry);
  const photo=scenePhotos[id];
  entry.promise=new Promise(resolve=>{
   let settled=false,attempt=0,active=null,timer=null;
   function finish(image){
    if(settled)return;settled=true;clearTimeout(timer);
    if(active){active.onload=null;active.onerror=null}
    entry.status=image?'ready':'error';entry.image=image;entry.failedAt=image?0:Date.now();resolve(entry);
   }
   function start(){
    if(settled)return;
    if(active){active.onload=null;active.onerror=null}
    clearTimeout(timer);
    const token=++attempt,img=new Image();active=img;
    img.alt='';img.className='dl-sim-scene-image';img.setAttribute('aria-hidden','true');img.decoding='async';img.style.objectPosition=photo.position||'center';
    const valid=()=>!settled&&active===img&&token===attempt;
    function fail(){if(!valid())return;if(token===1)start();else finish(null)}
    img.onerror=fail;
    img.onload=()=>{
     if(!valid())return;
     if(!img.naturalWidth){fail();return}
     if(typeof img.decode!=='function'){finish(img);return}
     Promise.resolve().then(()=>img.decode()).then(()=>{if(valid())finish(img)},()=>{if(valid())fail()});
    };
    timer=setTimeout(fail,6500);
    const w=token===1?1440:900;
    img.src='https://images.pexels.com/photos/'+photo.id+'/pexels-photo-'+photo.id+'.jpeg?auto=compress&cs=tinysrgb&w='+w;
   }
   start();
  });
  return entry;
 }
 function preloadScenes(ids){for(const id of new Set(ids))loadScene(id)}
 function mountSceneImage(body,id,version){
  const visual=body.querySelector('.dl-sim-visual');if(!visual||!id)return;
  const status=visual.querySelector('.dl-sim-image-status'),credit=visual.querySelector('.dl-scene-credit');
  const entry=loadScene(id);
  function paint(loaded){
   if(version!==sceneRenderVersion||!visual.isConnected||visual.dataset.place!==id)return;
   if(loaded?.status==='ready'&&loaded.image){
    const image=loaded.image;
    if(image.parentElement!==visual){visual.querySelector('.dl-sim-scene-image')?.remove();visual.prepend(image)}
    visual.dataset.imageState='ready';if(status)status.hidden=true;if(credit)credit.hidden=false;
   }else{
    visual.dataset.imageState='error';if(status){status.hidden=false;status.textContent=tr('Ảnh bối cảnh không tải được|Scene image unavailable')}if(credit)credit.hidden=true;
   }
  }
  if(entry?.status==='ready'||entry?.status==='error')paint(entry);
  else if(entry)entry.promise.then(paint);
  else paint(null);
 }

 const money=v=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v*1e6);
 const signedMoney=v=>(v>0?'+':v<0?'−':'')+money(Math.abs(v));
 const impactLabel=k=>({cash:'Thay đổi tiền mặt|Cash change',debt:'Thay đổi nợ|Debt change',mark:'Thay đổi giá trị thị trường (chưa thực hiện)|Mark-to-market change (unrealized)',equity:'Vốn mới|New equity',annualInterest:'Lãi vay mới mỗi năm|New annual interest',taxDue:'Thay đổi thuế còn nợ|Tax outstanding change'}[k]);
 function campaignImpactAnimation(body,previous,current){
  const stage=body.querySelector('.dl-sim-stage');if(!stage)return;
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(reduced||typeof window.requestAnimationFrame!=='function')return;
  const nodes=Array.from(stage.querySelectorAll('[data-dls-counter]')).map(el=>({el,key:el.dataset.dlsCounter,from:previous[el.dataset.dlsCounter],to:current[el.dataset.dlsCounter]})).filter(x=>Number.isFinite(x.from)&&Number.isFinite(x.to)&&x.from!==x.to);
  const cash=stage.querySelector('[data-dls-impact-value]');
  const cashDelta=current.cash-previous.cash;
  const tone=cashDelta>0?'gain':cashDelta<0?'loss':'neutral';
  if(tone!=='neutral')stage.classList.add('dl-sim-flash-'+tone);
  const display=(key,v)=>key==='trust'||key==='risk'?Math.round(v)+'/100':money(v);
  for(const n of nodes){n.el.textContent=display(n.key,n.from);n.el.parentElement.classList.add('dl-sim-changed');}
  if(cash)cash.textContent=signedMoney(0);
  let started=null;
  function tick(now){
    if(!stage.isConnected)return;
    if(started===null)started=now;
    const p=Math.min(1,(now-started)/1100),e=1-Math.pow(1-p,3);
    for(const n of nodes)n.el.textContent=display(n.key,n.from+(n.to-n.from)*e);
    if(cash)cash.textContent=signedMoney(Math.round(cashDelta*e*1e6)/1e6);
    if(p<1)window.requestAnimationFrame(tick);
    else {for(const n of nodes)n.el.textContent=display(n.key,n.to);if(cash)cash.textContent=signedMoney(cashDelta);}
  }
  window.requestAnimationFrame(tick);
 }
 function impactPanel(r){
  const prev=r.beforeAnswer;if(!prev)return '';
  const diff=r.s.cash-prev.cash;
  const tone=diff>0?'gain':diff<0?'loss':'neutral';
  const extras=['debt','mark','equity','annualInterest','taxDue'].filter(k=>r.s[k]!==prev[k]);
  return '<div class="dl-sim-money-impact '+tone+'"><span class="dl-kicker">'+t(impactLabel('cash'))+'</span><div class="dl-sim-money-line"><span aria-hidden="true">'+(diff>0?'↗':diff<0?'↘':'→')+'</span><strong data-dls-impact-value aria-hidden="true">'+esc(signedMoney(diff))+'</strong><span class="dl-sim-a11y" role="status">'+esc(signedMoney(diff))+'</span></div><p>'+t('Tiền mặt trước → sau|Cash before → after')+': '+esc(money(prev.cash))+' → '+esc(money(r.s.cash))+'</p>'+extras.map(k=>'<div class="dl-sim-impact-extra"><span>'+t(impactLabel(k))+'</span><strong>'+esc(signedMoney(r.s[k]-prev[k]))+'</strong></div>').join('')+'</div>';
 }

 const css=`.dl-sim-switch{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}.dl-sim-switch button{padding:10px 15px;border:1px solid #dfe4eb;border-radius:7px;font-size:13px;font-weight:650;background:#fff;color:#233247}.dl-sim-switch button[aria-pressed=true]{background:#172a3e;color:white;border-color:#172a3e}.dl-sim-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}.dl-sim-card{padding:20px;border:1px solid #dfe4eb;background:white;color:#182435;border-radius:10px;text-align:left;cursor:pointer}.dl-sim-card:hover{border-color:#52799c}.dl-sim-card h3{font-size:18px;font-weight:700;margin:9px 0}.dl-sim-card p{font-size:13px;line-height:1.6;color:#526173}.dl-sim-stage{position:relative;border-radius:12px;overflow:hidden;color:#e2e8f0;background:#101a29;font-family:Inter,sans-serif;min-width:0}.dl-sim-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:16px 20px;background:#122134;border-bottom:1px solid #ffffff20}.dl-sim-top button{border:1px solid #ffffff40;border-radius:6px;padding:8px 12px;color:white}.dl-sim-visual{position:relative;min-height:170px;background-size:cover;background-position:center;display:flex;align-items:end;padding:22px;background-color:#283b4b;overflow:hidden}.dl-sim-visual:before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0c1625d9,#0c162533);pointer-events:none}.dl-sim-visual>div{position:relative;z-index:1}.dl-sim-visual h2{font-size:clamp(20px,3vw,31px);font-weight:700;color:white}.dl-sim-visual[data-place=funding],.dl-sim-visual[data-place=operating],.dl-sim-visual[data-place=expansion]{background-image:url('assets/decision-office-hd.webp')}.dl-sim-visual[data-place=market]{background-image:repeating-linear-gradient(90deg,transparent 0 64px,#79b4cc28 65px 66px),repeating-linear-gradient(0deg,#142b3a 0 27px,#63b1bf29 28px 29px)}.dl-sim-visual[data-place=tax],.dl-sim-visual[data-place=credit]{background-image:linear-gradient(115deg,#384b59,#182937 60%,#56646b)}.dl-sim-visual[data-place=hearing],.dl-sim-visual[data-place=press]{background-image:repeating-linear-gradient(90deg,#493f36 0 60px,#786d5c 61px 67px,#2f3034 68px 110px)}.dl-sim-visual[data-place=rates]{background-image:linear-gradient(135deg,#335b68,#182c46 55%,#627882)}.dl-sim-visual[data-place=crisis]{background-image:linear-gradient(135deg,#613736,#172331 60%,#633f37)}.dl-sim-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:#ffffff18}.dl-sim-metrics>div{min-width:0;padding:14px 12px;background:#182638}.dl-sim-metrics small{display:block;font-size:11px;color:#a9bdce}.dl-sim-metrics strong{display:block;font-size:clamp(15px,2vw,23px);font-variant-numeric:tabular-nums;color:white;overflow-wrap:anywhere}.dl-sim-main{max-width:850px;margin:auto;padding:24px;line-height:1.65}.dl-sim-main h3{font-size:22px;font-weight:700;color:white;margin:5px 0 12px}.dl-sim-main p{color:#c8d3df;font-size:14px}.dl-sim-options{display:grid;gap:9px;margin-top:18px}.dl-sim-options button{display:flex;gap:12px;align-items:center;width:100%;padding:14px;text-align:left;border:1px solid #516276;border-radius:8px;background:#1c2c3f;color:#f1f5f9;font-size:14px}.dl-sim-options button:hover{border-color:#a4c6db;background:#2a4256}.dl-sim-result{border-left:3px solid #78b8d7;background:#1a2d40;padding:16px;margin:15px 0}.dl-sim-result h4{font-size:16px;font-weight:700;color:white;margin:0 0 8px}.dl-sim-log{display:grid;gap:8px;margin:16px 0}.dl-sim-log article{padding:12px;border:1px solid #405366;border-radius:7px}.dl-sim-main .dl-primary{margin-top:15px;background:#dceaf4;color:#13263a}.dl-sim-stage .dl-kicker{color:#a7c0d6}.dl-sim-sub{font-size:12px;color:#a9bdce}.dl-sim-extra{font-size:12px;color:#a9bdce;padding:8px 12px;background:#132134;overflow-wrap:anywhere}.dl-sim-bar{height:4px;background:#ffffff20}.dl-sim-bar i{display:block;height:100%;background:#77b6dc;transition:width .3s}@media(max-width:600px){.dl-sim-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.dl-sim-main{padding:16px}.dl-sim-visual{min-height:130px;padding:15px}.dl-sim-top{padding:12px}}
/* Charcoal campaign presentation */
.dl-sim-switch button{border-color:#d4d4d8;color:#27272a}.dl-sim-switch button[aria-pressed=true]{background:#18181b;border-color:#18181b;color:#fff}
.dl-sim-card{border-color:#d4d4d8;color:#18181b}.dl-sim-card:hover{border-color:#52525b}.dl-sim-card p{color:#52525b}
[data-dls-body]>.dl-hero{background:#18181b;color:#fafafa}[data-dls-body]>.dl-hero .dl-kicker,[data-dls-body]>.dl-hero p{color:#d4d4d8}
.dl-sim-stage{background:#18181b;color:#fafafa;border-radius:10px}
.dl-sim-top{position:absolute;z-index:3;top:0;left:0;right:0;align-items:flex-start;padding:16px 20px;background:transparent;border:0;pointer-events:none}
.dl-sim-top>div,.dl-sim-top button{pointer-events:auto;background:#18181bcf;border:1px solid #ffffff35;border-radius:6px;padding:8px 12px;backdrop-filter:blur(4px)}
.dl-sim-top .dl-kicker{color:#e4e4e7}.dl-sim-top strong{color:#fff;font-size:13px}
.dl-sim-top button:hover{background:#27272a}
.dl-sim-bar{position:absolute;z-index:4;top:0;left:0;right:0;height:3px;background:#ffffff20}
.dl-sim-bar i{background:#d4d4d8}
.dl-sim-visual{min-height:clamp(290px,36vw,445px);padding:102px 25px 24px;background-color:#27272a;background-position:center 48%}
.dl-sim-visual:before{background:linear-gradient(0deg,#18181be8 0%,#18181b38 32%,transparent 65%,#18181b26 100%)}
.dl-sim-visual h2{font-size:clamp(25px,3.4vw,40px);line-height:1.18;color:#fafafa}
.dl-sim-visual[data-place=market]{background-image:repeating-linear-gradient(90deg,transparent 0 64px,#a1a1aa25 65px 66px),repeating-linear-gradient(0deg,#27272a 0 27px,#71717a33 28px 29px)}
.dl-sim-visual[data-place=tax],.dl-sim-visual[data-place=credit]{background-image:linear-gradient(115deg,#52525b,#27272a 60%,#71717a)}
.dl-sim-visual[data-place=hearing],.dl-sim-visual[data-place=press]{background-image:repeating-linear-gradient(90deg,#3f3f46 0 60px,#52525b 61px 67px,#27272a 68px 110px)}
.dl-sim-visual[data-place=rates]{background-image:linear-gradient(135deg,#52525b,#27272a 55%,#71717a)}
.dl-sim-visual[data-place=crisis]{background-image:linear-gradient(135deg,#51403e,#27272a 60%,#4a3b39)}
.dl-sim-metrics{gap:8px;padding:10px;background:#18181b}
.dl-sim-metrics>div{background:#27272a;border:1px solid #52525b;border-radius:6px;padding:14px}
.dl-sim-metrics small,.dl-sim-sub,.dl-sim-stage .dl-kicker{color:#d4d4d8}
.dl-sim-metrics strong{color:#fafafa}
.dl-sim-extra{background:#202023;color:#d4d4d8;border-top:1px solid #3f3f46;border-bottom:1px solid #3f3f46;padding:11px 15px}
.dl-sim-main{max-width:none;padding:24px;color:#fafafa}
.dl-sim-main p{color:#d4d4d8}
.dl-sim-options{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.dl-sim-options button{align-items:flex-start;background:#27272a;color:#fafafa;border-color:#52525b;min-height:100px;padding:16px;overflow-wrap:anywhere}
.dl-sim-options button>span{flex:0 0 25px;height:25px;display:grid;place-items:center;border:1px solid #71717a;border-radius:4px;color:#fafafa;font-weight:650}
.dl-sim-options button:hover,.dl-sim-options button:focus-visible{background:#3f3f46;border-color:#a1a1aa}
.dl-sim-result{background:#27272a;border-color:#a1a1aa}
.dl-sim-log article{border-color:#52525b}.dl-sim-main .dl-primary{background:#fafafa;color:#18181b}
@media(max-width:800px){.dl-sim-options{grid-template-columns:1fr}.dl-sim-options button{min-height:0}.dl-sim-visual{min-height:290px}}
@media(max-width:600px){.dl-sim-top{padding:10px;gap:5px}.dl-sim-top>div,.dl-sim-top button{padding:6px 8px}.dl-sim-top .dl-kicker{font-size:8px}.dl-sim-top button{font-size:11px}.dl-sim-visual{min-height:250px;padding:100px 14px 18px}.dl-sim-main{padding:16px}.dl-sim-metrics{gap:5px;padding:8px}.dl-sim-metrics>div{padding:10px}}

/* Scenario photography v1 */
.dl-sim-visual[data-place=funding]{background-image:url('https://images.pexels.com/photos/6340648/pexels-photo-6340648.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 36%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=operating]{background-image:url('https://images.pexels.com/photos/7651923/pexels-photo-7651923.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 35%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=hearing]{background-image:url('https://images.pexels.com/photos/6949479/pexels-photo-6949479.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 65%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=tax]{background-image:url('https://images.pexels.com/photos/7658322/pexels-photo-7658322.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 46%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=market]{background-image:url('https://images.pexels.com/photos/5831522/pexels-photo-5831522.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 42%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=rates]{background-image:url('https://images.pexels.com/photos/5716038/pexels-photo-5716038.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 55%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=credit]{background-image:url('https://images.pexels.com/photos/8837557/pexels-photo-8837557.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 36%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=expansion]{background-image:url('https://images.pexels.com/photos/7433848/pexels-photo-7433848.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 35%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=press]{background-image:url('https://images.pexels.com/photos/6950237/pexels-photo-6950237.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 48%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual[data-place=crisis]{background-image:url('https://images.pexels.com/photos/8123821/pexels-photo-8123821.jpeg?auto=compress&cs=tinysrgb&w=1440'),url('assets/decision-office-hd.webp');background-position:50% 35%,center;background-size:cover;background-repeat:no-repeat}
.dl-sim-visual{min-height:clamp(320px,37vw,475px)}.dl-sim-visual:before{background:linear-gradient(0deg,#18181be8 0%,#18181b45 24%,transparent 56%,#18181b18 100%)}.dl-sim-visual .dl-scene-credit{position:absolute;right:12px;bottom:10px;z-index:2;font:11px/1.4 Inter,sans-serif;color:#fafafa;background:#18181bbd;border-radius:4px;padding:4px 7px;text-decoration:none}.dl-sim-visual .dl-scene-credit:hover{text-decoration:underline}.dl-sim-visual>div{padding-right:70px}.dl-sim-visual[data-place='']{min-height:160px}@media(max-width:600px){.dl-sim-visual{min-height:285px}.dl-sim-visual>div{padding-right:0}.dl-sim-visual .dl-scene-credit{bottom:6px;right:6px;font-size:9px}.dl-sim-visual>div{padding-bottom:16px}}

/* Campaign thumbnails + explicit launch affordance */
.dl-sim-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.dl-sim-card{padding:0;overflow:hidden;display:flex;flex-direction:column;align-items:stretch}.dl-campaign-thumb{display:block;aspect-ratio:16/8;background-size:cover;background-position:center;background-color:#27272a;background-image:url('assets/decision-office-hd.webp')}.dl-campaign-thumb[data-place=funding]{background-image:url('https://images.pexels.com/photos/6340648/pexels-photo-6340648.jpeg?auto=compress&cs=tinysrgb&w=900'),url('assets/decision-office-hd.webp')}.dl-campaign-thumb[data-place=rates]{background-image:url('https://images.pexels.com/photos/5716038/pexels-photo-5716038.jpeg?auto=compress&cs=tinysrgb&w=900'),url('assets/decision-office-hd.webp')}.dl-campaign-thumb[data-place=crisis]{background-image:url('https://images.pexels.com/photos/8123821/pexels-photo-8123821.jpeg?auto=compress&cs=tinysrgb&w=900'),url('assets/decision-office-hd.webp')}.dl-campaign-thumb[data-place=market]{background-image:url('https://images.pexels.com/photos/5831522/pexels-photo-5831522.jpeg?auto=compress&cs=tinysrgb&w=900'),url('assets/decision-office-hd.webp')}.dl-campaign-copy{display:block;padding:18px;flex:1}.dl-campaign-enter{display:block;margin-top:14px;font-size:12px;font-weight:700;color:#18181b}.dl-sim-card:focus-visible{outline:2px solid #18181b;outline-offset:3px}@media(max-width:600px){.dl-sim-cards{grid-template-columns:1fr}}

/* Campaign monetary feedback: actual cash delta, not a correctness proxy */
.dl-sim-money-impact{padding:18px 20px;border:1px solid #52525b;border-radius:9px;background:#222225;margin:14px 0;color:#fafafa}
.dl-sim-money-line{display:flex;align-items:center;gap:13px;margin:8px 0;font-variant-numeric:tabular-nums;font-size:clamp(28px,4.5vw,52px);font-weight:750;line-height:1.2;overflow-wrap:anywhere}
.dl-sim-money-impact.gain .dl-sim-money-line{color:#86efac}.dl-sim-money-impact.loss .dl-sim-money-line{color:#fca5a5}.dl-sim-money-impact.neutral .dl-sim-money-line{color:#e4e4e7}
.dl-sim-impact-extra{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #52525b;padding-top:8px;margin-top:8px;font-size:12px;flex-wrap:wrap;color:#d4d4d8}
.dl-sim-a11y{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.dl-sim-changed{animation:dlSimMetricPulse 1.1s ease-out}
.dl-sim-flash-gain .dl-sim-money-impact{animation:dlSimGain 1.1s ease-out}.dl-sim-flash-loss .dl-sim-money-impact{animation:dlSimLoss 1.1s ease-out}
@keyframes dlSimGain{0%{box-shadow:inset 0 0 0 2px #86efac;background:#17392a}100%{box-shadow:none;background:#222225}}
@keyframes dlSimLoss{0%{box-shadow:inset 0 0 0 2px #fca5a5;background:#3b2325}100%{box-shadow:none;background:#222225}}
@keyframes dlSimMetricPulse{0%{border-color:#e4e4e7}100%{border-color:#52525b}}
@media(prefers-reduced-motion:reduce){.dl-sim-changed,.dl-sim-flash-gain .dl-sim-money-impact,.dl-sim-flash-loss .dl-sim-money-impact{animation:none}}

/* Campaign wide stage */
#view-quiz:has([data-dls-active=true])>.quiz-switch{display:none!important}
#view-quiz:has([data-dls-active=true])>#quiz-body,#quiz-body:has([data-dls-active=true]){margin-top:0!important}
[data-dls-active=true] .dl-sim-scene-wrap{position:relative;min-width:0;min-height:0;overflow:hidden}
[data-dls-active=true] .dl-sim-main{min-width:0;min-height:0}
@media(min-width:1000px) and (min-height:550px){
main:has(#view-quiz:not(.hidden) [data-dls-active=true]){width:100%!important;max-width:none!important;padding:12px clamp(14px,2vw,34px) 12px!important;min-width:0!important}
#view-quiz:not(.hidden):has([data-dls-active=true]){margin-top:0!important}
[data-dls-active=true] .dl-sim-stage{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);height:calc(100vh - 88px);height:calc(100dvh - 88px);min-height:0;max-height:none;gap:0;isolation:isolate}
[data-dls-active=true] .dl-sim-scene-wrap{grid-column:1;grid-row:3;border-right:1px solid #3f3f46}
[data-dls-active=true] .dl-sim-visual{height:100%;min-height:0;max-height:none;padding:90px 20px 22px;background-position:center center}
[data-dls-active=true] .dl-sim-visual:before{background:linear-gradient(0deg,#18181bed,transparent 48%,#18181b18)}
[data-dls-active=true] .dl-sim-visual>div{padding-right:55px}
[data-dls-active=true] .dl-sim-metrics{grid-column:1/-1;grid-row:1;padding:8px;gap:8px}
[data-dls-active=true] .dl-sim-metrics>div{padding:8px 13px}
[data-dls-active=true] .dl-sim-metrics strong{font-size:clamp(18px,1.7vw,26px);line-height:1.3}
[data-dls-active=true] .dl-sim-extra{grid-column:1/-1;grid-row:2;padding:7px 12px;font-size:12px;line-height:1.4}
[data-dls-active=true] .dl-sim-main{grid-column:2;grid-row:3;width:100%;max-width:none;margin:0;padding:clamp(13px,2vw,28px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#52525b #18181b;align-self:stretch;line-height:1.5}
[data-dls-active=true] .dl-sim-main h3{font-size:clamp(18px,1.7vw,26px);line-height:1.25;margin:5px 0 10px}
[data-dls-active=true] .dl-sim-main p{font-size:clamp(13px,1.05vw,15px);line-height:1.5}
[data-dls-active=true] .dl-sim-options{grid-template-columns:1fr;gap:8px;margin-top:14px}
[data-dls-active=true] .dl-sim-options button{min-height:0;padding:12px 13px;align-items:center}
[data-dls-active=true] .dl-sim-money-impact{padding:12px 14px;margin:10px 0}
[data-dls-active=true] .dl-sim-money-line{font-size:clamp(27px,3vw,43px);margin:5px 0}
[data-dls-active=true] .dl-sim-result{padding:12px;margin:10px 0}
[data-dls-active=true] .dl-sim-main .dl-primary{margin-top:10px}
[data-dls-active=true] .dl-sim-debrief .dl-sim-visual{background-image:url('assets/decision-office-hd.webp')}
}
@media(min-width:1000px) and (min-height:550px) and (max-height:720px){
[data-dls-active=true] .dl-sim-main{padding:12px 16px}
[data-dls-active=true] .dl-sim-metrics>div{padding:6px 10px}
[data-dls-active=true] .dl-sim-options button{padding:9px 11px}
[data-dls-active=true] .dl-sim-money-impact{padding:10px 12px}
}
@media(max-width:999px),(max-height:549px){
[data-dls-active=true] .dl-sim-visual{min-height:clamp(220px,44vw,390px)}
[data-dls-active=true] .dl-sim-main{padding:16px}
}

/* Single decoded scene image */
[data-dls-active=true] .dl-sim-visual{isolation:isolate;background-image:none!important;background-color:#27272a}
[data-dls-active=true] .dl-sim-visual[data-image-state=loading], [data-dls-active=true] .dl-sim-visual[data-image-state=error]{background:radial-gradient(ellipse at 48% 38%,#3f3f46,#18181b 76%)!important}
[data-dls-active=true] .dl-sim-scene-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:0;pointer-events:none}
[data-dls-active=true] .dl-sim-visual:before{z-index:1}
[data-dls-active=true] .dl-sim-visual>div{z-index:2}
[data-dls-active=true] .dl-sim-visual .dl-scene-credit{z-index:3}
[data-dls-active=true] .dl-sim-visual .dl-scene-credit[hidden],[data-dls-active=true] .dl-sim-image-status[hidden]{display:none!important}
[data-dls-active=true] .dl-sim-image-status{position:absolute;top:48%;left:50%;transform:translate(-50%,-50%);z-index:2;text-align:center;font-size:12px;color:#d4d4d8;background:#18181bbd;padding:8px 12px;border-radius:6px;max-width:80%}
`;
 function render(animateFrom=null){
 if(!host)return;
 const sceneVersion=++sceneRenderVersion;
 if(!document.getElementById('dl-simulation-style')){const style=document.createElement('style');style.id='dl-simulation-style';style.textContent=css;document.head.append(style)}
 const playing=mode==='campaign'&&!!run;
 host.innerHTML=(playing?'':'<div class="dl-sim-switch"><button type="button" data-dls-mode="legacy" aria-pressed="'+(mode==='legacy')+'">'+t('Luyện theo bài học|Lesson practice')+'</button><button type="button" data-dls-mode="campaign" aria-pressed="'+(mode==='campaign')+'">'+t('Mô phỏng liên hoàn|Simulation campaigns')+'</button></div>')+'<div data-dls-body'+(playing?' data-dls-active="true"':'')+'></div>';
 host.querySelectorAll('[data-dls-mode]').forEach(b=>b.onclick=()=>{if(mode===b.dataset.dlsMode)return;mode=b.dataset.dlsMode;render()});
 const body=host.querySelector('[data-dls-body]');
 if(mode==='legacy'){old.render(body);return}
 if(!run){preloadScenes(engine.campaigns.map(c=>c.start[0]));body.innerHTML='<div class="dl-hero"><div><span class="dl-kicker">DECISION LAB / SIMULATION ENGINE</span><h2>'+t('Phòng điều hành · Chiến dịch|Executive simulations')+'</h2><p>'+t('Một doanh nghiệp giả định, nhiều quyết định nối tiếp. Tiền mặt, nợ và điểm quản trị được chuyển tiếp. Không thay đổi tiến độ giáo trình.|One fictional company, connected decisions. Cash, debt and governance scores carry forward. Curriculum progress stays unchanged.')+'</p></div></div><div class="dl-sim-cards">'+engine.campaigns.map((c,i)=>'<button class="dl-sim-card" data-dls-campaign="'+esc(c.id)+'"><span class="dl-campaign-thumb" data-place="'+esc(c.start[0])+'" aria-hidden="true"></span><span class="dl-campaign-copy"><span class="dl-kicker">MISSION 0'+(i+1)+' · '+c.start.length+' '+t('vòng|rounds')+'</span><h3>'+t(c.title)+'</h3><p>'+t(c.desc)+'</p><span class="dl-campaign-enter">'+t('Vào chiến dịch →|Enter campaign →')+'</span></span></button>').join('')+'</div><p class="dl-muted" style="margin-top:14px">'+t('Chiến dịch liên học phần, không phải đề thi CFA của một Level cụ thể. Mỗi chiến dịch có ảnh bối cảnh; ảnh minh họa từ Pexels, không phải sự kiện thật.|Cross-topic campaigns, not an exam for a specific CFA level. Scenes use illustrative Pexels photos, not actual events.')+'</p>';body.querySelectorAll('[data-dls-campaign]').forEach(b=>b.onclick=()=>{const c=engine.campaigns.find(x=>x.id===b.dataset.dlsCampaign);run={c,index:0,s:engine.initial(),log:[],answer:null};run.scene=engine.resolve(c.start[0],run.s);render();window.scrollTo(0,0)});return}
 const r=run,finished=r.index>=r.c.start.length,s=r.s,sc=r.scene;
 const metrics=[['Tiền mặt|Cash',money(s.cash),'cash'],['Tổng nợ|Debt',money(s.debt),'debt'],['Niềm tin (điểm)|Trust (score)',s.trust+'/100','trust'],['Rủi ro (điểm)|Risk (score)',s.risk+'/100','risk']];
 const extras=[t('Vốn mới|New equity')+': '+money(s.equity),t('Lãi năm khoản vay mới|New facility annual interest')+': '+money(s.annualInterest),t('Thuế còn nợ|Tax outstanding')+': '+money(s.taxDue),t('Thay đổi thị giá riêng|Separate mark-to-market')+': '+money(s.mark)].join(' · ');
 const title=finished?'Báo cáo cuối chiến dịch|Campaign debrief':sc.place;
 const scenePhoto=scenePhotos[sc?.id];
 let main='';
 if(finished){const good=r.log.filter(l=>l.o.good).length;main='<span class="dl-kicker">MISSION DEBRIEF</span><h3>'+good+'/'+r.log.length+' '+t('quyết định hợp lý|sound decisions')+'</h3><p>'+t('Kết quả chỉ phản ánh các giả định của trò chơi. Điểm không phải dự báo đỗ CFA; tiền, nợ, thuế và thay đổi thị giá không cộng thành một chỉ số lợi nhuận.|Results reflect game assumptions only. Scores are not CFA pass predictions; cash, debt, tax and mark-to-market are not combined into profit.')+'</p><div class="dl-sim-log">'+r.log.map((l,i)=>'<article><span class="dl-kicker">'+(i+1)+' · '+t(l.sc.place)+'</span><strong>'+t(l.o.label)+'</strong><p>'+t(l.o.reason)+'</p></article>').join('')+'</div><button class="dl-primary" data-dls-restart>'+t('Chọn chiến dịch khác|Choose another campaign')+'</button>'}
 else if(r.answer===null){const shift=r.index%sc.choices.length;const order=sc.choices.map((_,i)=>(i+shift)%sc.choices.length);main='<span class="dl-kicker">'+t('HỒ SƠ QUYẾT ĐỊNH|DECISION BRIEF')+'</span><h3>'+t(sc.title)+'</h3><p>'+t(sc.context)+'</p><div class="dl-sim-options">'+order.map((j,i)=>'<button type="button" data-dls-answer="'+j+'"><span>'+String.fromCharCode(65+i)+'</span><strong>'+t(sc.choices[j].label)+'</strong></button>').join('')+'</div>'}
 else {const o=r.answer;main='<span class="dl-kicker">OUTCOME REPORT</span><h3>'+t(o.good?'Quyết định hợp lý|Sound decision':'Cần xem xét lại|Needs review')+'</h3>'+impactPanel(r)+'<div class="dl-sim-result"><h4>'+t(o.label)+'</h4><p>'+t(o.reason)+'</p><p style="margin-top:8px">'+Object.entries(o.delta).map(([k,v])=>{const names={cash:'Tiền mặt|Cash',debt:'Nợ|Debt',trust:'Niềm tin|Trust',risk:'Rủi ro|Risk',equity:'Vốn mới|New equity',annualInterest:'Lãi năm|Annual interest',taxDue:'Thuế còn nợ|Tax outstanding',mark:'Thị giá riêng|Separate market value'};return t(names[k])+': '+(v>0?'+':'')+(k==='trust'||k==='risk'?v:money(v))}).join(' · ')+'</p></div>'+ (r.index+1<r.c.start.length&&r.c.start[r.index+1]==='branch'?'<p>'+t('Tình huống tiếp theo được chọn theo thanh khoản và rủi ro hiện tại.|The next scene is selected from current liquidity and risk.')+'</p>':'')+'<button class="dl-primary" data-dls-next>'+t(r.index+1===r.c.start.length?'Xem tổng kết|View debrief':'Tiếp tục →|Continue →')+'</button>'}
 body.innerHTML='<div class="dl-sim-stage'+(finished?' dl-sim-debrief':r.answer!==null?' dl-sim-outcome':' dl-sim-question')+'"><div class="dl-sim-scene-wrap"><div class="dl-sim-top"><div><span class="dl-kicker">'+t(r.c.title)+'</span><strong>'+t(finished?'Hoàn thành|Complete':'Vòng|Round')+' '+Math.min(r.index+1,r.c.start.length)+'/'+r.c.start.length+'</strong></div><button type="button" data-dls-exit>'+t('Thoát chiến dịch|Exit campaign')+'</button></div><div class="dl-sim-bar"><i style="width:'+(100*(r.index+(r.answer&&!finished?1:0))/r.c.start.length)+'%"></i></div><div class="dl-sim-visual" data-place="'+esc(finished?'':sc.id)+'"'+(!finished?' data-image-state="loading"':'')+'><div><span class="dl-kicker">'+t(finished?'TỔNG KẾT|DEBRIEF':sc.role)+'</span><h2>'+t(title)+'</h2><span class="dl-sim-sub">'+t('Bối cảnh và số liệu giả định|Fictional setting and figures')+'</span></div>'+(!finished&&scenePhoto?'<span class="dl-sim-image-status" role="status">'+t('Đang tải ảnh bối cảnh…|Loading scene image…')+'</span><a hidden class="dl-scene-credit" href="https://www.pexels.com/photo/'+scenePhoto.id+'/" target="_blank" rel="noopener noreferrer" title="'+esc(scenePhoto.author)+' · Pexels">'+t('Ảnh minh họa|Scene photo')+'</a>':'')+'</div></div><div class="dl-sim-metrics">'+metrics.map(([n,v,k])=>'<div><small>'+t(n)+'</small><strong data-dls-counter="'+k+'">'+esc(v)+'</strong></div>').join('')+'</div><div class="dl-sim-extra">'+extras+'</div><div class="dl-sim-main">'+main+'</div></div>';
 if(!finished){mountSceneImage(body,sc.id,sceneVersion);const next=r.c.start[r.index+1];if(next==='branch')preloadScenes(['credit','expansion']);else if(next)preloadScenes([next]);}
 body.querySelector('[data-dls-exit]').onclick=()=>{if(confirm(tr('Thoát chiến dịch hiện tại?|Exit this campaign?'))){run=null;render()}};
 body.querySelectorAll('[data-dls-answer]').forEach(b=>b.onclick=()=>{if(r.answer!==null)return;const o=sc.choices[Number(b.dataset.dlsAnswer)];r.beforeAnswer={...r.s};r.s=engine.apply(r.s,o);r.answer=o;r.log.push({sc,o});render(r.beforeAnswer)});
 body.querySelector('[data-dls-next]')?.addEventListener('click',()=>{r.index++;r.answer=null;r.beforeAnswer=null;if(r.index<r.c.start.length)r.scene=engine.resolve(r.c.start[r.index],r.s);render()});
 body.querySelector('[data-dls-restart]')?.addEventListener('click',()=>{run=null;render()});
 if(animateFrom&&!finished&&r.answer!==null)campaignImpactAnimation(body,animateFrom,r.s);
 }
 window.CFA_DECISION_LAB={...old,simulationV1:true,render(el){host=el;render()},select(c,u){mode='legacy';old.select(c,u)}};
})(function buildSimulation(){
 const scene=(id,place,role,title,context,choices)=>({id,place,role,title,context,choices});
 const opt=(label,reason,delta,good)=>({label,reason,delta,good});
 const stages={
 funding:scene('funding','Họp HĐQT|Board of directors','CFO','Khoản nợ đến hạn|Debt comes due','Xem tiền mặt và tổng nợ hiện tại trên bảng chỉ số; 4 triệu USD nợ hiện hữu đến hạn ngay. Hạn mức vay mới 5 triệu đã được chấp thuận, lãi suất 8%/năm; hoặc phát hành vốn mới 5 triệu với pha loãng. Chọn nguồn tài trợ, sau đó thanh toán 4 triệu nợ cũ. Mọi số liệu USD.|See current cash and total debt on the dashboard; $4m of existing debt is due now. A $5m facility at 8% annually or a $5m equity issue with dilution is available. Choose financing and then repay $4m existing debt.',[
 opt('Phát hành vốn 5 triệu, trả nợ 4 triệu|Raise $5m equity and repay $4m debt','Tiền mặt tăng ròng 1 triệu, nợ giảm 4 triệu. Pha loãng là đánh đổi thực sự.|Cash rises $1m net, debt falls $4m. Dilution is a real trade-off.',{cash:1,debt:-4,trust:4,risk:-12,equity:5},true),
 opt('Vay 5 triệu, trả nợ 4 triệu|Borrow $5m and repay $4m debt','Tiền tăng 1 triệu, tổng nợ tăng 1 triệu; khoản vay mới chịu lãi 0,4 triệu/năm. Giả định hợp đồng đã ký.|Cash rises $1m, total debt rises $1m; new borrowing costs $0.4m annually. Assume signed terms.',{cash:1,debt:1,trust:1,risk:8,annualInterest:.4},true),
 opt('Đàm phán gia hạn 4 triệu, phí 0,2 triệu|Negotiate a $4m extension, fee $0.2m','Giả định chủ nợ đồng ý, chưa trả gốc; phí làm giảm tiền mặt và rủi ro tái cấp vốn vẫn còn.|Assume creditor agrees; principal remains outstanding, cash falls by fee and refinancing risk remains.',{cash:-.2,trust:-8,risk:15},false)]),
 operating:scene('operating','Họp điều hành|Executive meeting','CFO','Chi phí tăng đột biến|Unexpected cost increase','Một đơn hàng 100.000 sản phẩm có giá 70 USD, biến phí 55 USD và chi phí tăng thêm 5 USD mỗi sản phẩm. Công suất nhàn rỗi; giả định thu và trả tiền ngay, không có định phí tăng thêm. Mục tiêu tối đa hóa đóng góp.|A 100,000-unit order pays $70 per unit, variable cost $55 plus $5 incremental cost. Spare capacity; immediate collection and payment, no added fixed costs. Maximize contribution.',[
 opt('Nhận đơn và kiểm soát công suất|Accept order with capacity controls','100.000 × (70−55−5) = 1 triệu tiền đóng góp.|100,000 × ($70−$55−$5) = $1m contribution cash.',{cash:1,trust:5,risk:-3},true),
 opt('Từ chối vì giá dưới giá niêm yết|Reject below list price','Mất cơ hội đóng góp 1 triệu; không ghi lỗ tiền mặt giả tạo.|Forego $1m contribution; no fictitious cash loss.',{trust:-4,risk:3},false),
 opt('Giảm giá cho đơn còn 58 USD|Reduce order price to $58','100.000 × (58−55−5) = −0,2 triệu.|100,000 × ($58−$55−$5) = −$0.2m.',{cash:-.2,trust:-3,risk:7},false)]),
 credit:scene('credit','Ủy ban tín dụng|Credit committee','CFO','Kiểm tra covenant thanh khoản|Liquidity covenant review','Hợp đồng yêu cầu giữ ít nhất 2 triệu USD tiền mặt. Có thể thu sớm khoản phải thu 1 triệu bằng chiết khấu 2%; khách hàng cam kết trả ngay. Hãy chọn cách tăng dự trữ tiền với chi phí minh bạch.|A covenant requires at least $2m cash. A customer will accelerate a $1m receivable for a 2% discount. Choose how to strengthen cash reserves transparently.',[
 opt('Thu sớm 980.000 USD, ghi phí 20.000 USD|Collect $980k, recognize $20k discount','Tiền mặt tăng 0,98 triệu; đây là chuyển đổi khoản phải thu, không phải doanh thu mới.|Cash rises $0.98m; this converts a receivable, not new revenue.',{cash:.98,trust:5,risk:-10},true),
 opt('Chi thêm 0,5 triệu cho quảng cáo|Spend another $0.5m on advertising','Tiền giảm 0,5 triệu; không giả định doanh thu tức thì.|Cash falls $0.5m; no immediate revenue assumed.',{cash:-.5,trust:-4,risk:12},false),
 opt('Xin miễn covenant, phí 0,1 triệu|Seek a covenant waiver, $0.1m fee','Giả định miễn trừ được chấp thuận nhưng không tăng dự trữ; phí giảm tiền.|Assume waiver granted; no added cash reserve and fee reduces cash.',{cash:-.1,trust:0,risk:3},false)]),
 expansion:scene('expansion','Đàm phán hợp đồng|Business negotiation','CFO','Đầu tư hay giữ thanh khoản?|Invest or retain liquidity?','Dự án tốn 1 triệu hôm nay, thu chắc chắn 1,21 triệu sau 2 năm, suất chiết khấu 10%. Bỏ qua thuế; mục tiêu là chọn dự án NPV dương và bảo toàn tiền mặt.|A project costs $1m now and pays a certain $1.21m in two years; discount rate 10%. Ignore taxes; select positive NPV and protect liquidity.',[
 opt('Không triển khai vì NPV bằng 0|Decline because NPV is zero','1,21/(1,1²) − 1 = 0. Giữ tiền trong bối cảnh cần thanh khoản.|1.21/(1.1²)−1=0. Retain liquidity.',{trust:3,risk:-4},true),
 opt('Đầu tư ngay vì lợi nhuận danh nghĩa 21%|Invest immediately for nominal 21% gain','Chi 1 triệu ngay; NPV bằng 0, dòng tiền tương lai chưa nhận.|Spend $1m now; NPV is zero and future cash has not arrived.',{cash:-1,trust:-2,risk:5},false),
 opt('Chi 0,1 triệu để quảng bá dự án trước quyết định|Spend $0.1m marketing before approval','Chi phí không được bù bởi NPV bằng 0.|The cost is not justified by zero NPV.',{cash:-.1,trust:-3,risk:4},false)]),
 tax:scene('tax','Cơ quan thuế|Tax authority','CFO','Giải trình chênh lệch thuế|Tax reconciliation hearing','Giả định cơ quan thuế xác nhận doanh nghiệp còn nợ 0,3 triệu thuế và chưa nộp. Hồ sơ có sai lệch có thể sửa; giả định không có tiền phạt nếu khai sửa ngay. Chọn phản hồi hợp pháp, minh bạch.|Assume the tax authority confirms $0.3m unpaid tax. Records can be corrected; assume no penalty for prompt amendment. Choose a lawful, transparent response.',[
 opt('Đối chiếu, khai sửa và thanh toán 0,3 triệu|Reconcile, amend and pay $0.3m','Giảm tiền mặt đúng nghĩa vụ; giữ hồ sơ và minh bạch. Đây là kịch bản giả định, không tư vấn thuế.|Cash falls by liability paid; preserve records and transparency. Fictional scenario, not tax advice.',{cash:-.3,trust:9,risk:-12},true),
 opt('Xin gia hạn hợp pháp, phí 0,03 triệu|Request lawful extension, $0.03m fee','Giả định được duyệt; nghĩa vụ 0,3 triệu vẫn còn. Không coi trì hoãn là tiết kiệm thuế.|Assume approved; $0.3m remains payable. Delay is not tax savings.',{cash:-.03,taxDue:.3,trust:1,risk:5},false),
 opt('Không phản hồi yêu cầu xác nhận|Ignore the confirmation request','Giả định phát sinh 0,05 triệu phí/phạt và vẫn còn nghĩa vụ 0,3 triệu.|Assume $0.05m penalty paid and $0.3m remains due.',{cash:-.05,taxDue:.3,trust:-15,risk:20},false)]),
 rates:scene('rates','Ngân hàng trung ương|Central bank briefing','Treasury analyst','Lãi suất tăng 100 điểm cơ bản|Rates rise 100 basis points','Doanh nghiệp có 1 triệu USD nợ lãi suất thả nổi nằm trong tổng nợ. Reset ngay, tăng 1% trong 6 tháng. Không hedge. Hãy lập dự phòng chi phí lãi phát sinh và giả định trả ngay cuối kỳ.|The company has $1m floating debt within total debt. It resets now, +1% for six months, unhedged. Budget incremental interest and assume payment at period end.',[
 opt('Dự phòng và trả 5.000 USD|Budget and pay $5,000','1.000.000 × 0,01 × 0,5 = 5.000 USD chi phí tăng thêm.|$1m × 0.01 × 0.5 = $5,000 incremental interest.',{cash:-.005,trust:5,risk:-4},true),
 opt('Không dự phòng vì chỉ tăng 1%|Ignore the 1% increase','Chi phí vẫn phát sinh 5.000 USD; dự báo thiếu chính xác.|$5,000 is still paid; forecast is inaccurate.',{cash:-.005,trust:-5,risk:8},false),
 opt('Vay thêm 0,5 triệu dự phòng ngay|Borrow another $0.5m as a buffer','Giả định được duyệt; tăng tiền ròng 0,495 triệu sau lãi phát sinh, tăng đòn bẩy. Chưa tính lãi khoản vay mới.|Assume approved; cash rises $0.495m net after existing incremental interest, leverage rises; new loan interest excluded.',{cash:.495,debt:.5,trust:-1,risk:9},false)]),
 market:scene('market','Sàn giao dịch|Trading floor','Portfolio analyst','Trái phiếu giảm giá|Bond sell-off','Vị thế trái phiếu riêng có giá trị thị trường 1 triệu, modified duration 5; yield tăng 100 bp. Bỏ qua convexity, chưa bán. Xác định tác động định giá; không cộng lỗ chưa thực hiện vào tiền mặt công ty.|A separate $1m bond position has modified duration 5; yield rises 100 bp. Ignore convexity, no sale. Estimate valuation effect; do not deduct unrealized loss from company cash.',[
 opt('Giảm 5%, khoảng 50.000 USD|Down 5%, about $50k','−5 × 0,01 = −5%. Đây là thay đổi thị giá riêng, không phải dòng tiền.|−5 × 0.01 = −5%. Separate market-value change, not cash flow.',{mark:-.05,trust:5,risk:-3},true),
 opt('Giảm 1%, khoảng 10.000 USD|Down 1%, about $10k','Tác động thực theo giả định là −50.000; bỏ duration làm sai đánh giá.|Modeled impact is −$50k; ignoring duration misstates risk.',{mark:-.05,trust:-5,risk:8},false),
 opt('Tăng 5%, khoảng 50.000 USD|Up 5%, about $50k','Dấu sai: lợi suất tăng làm giá trái phiếu cố định giảm.|Wrong sign: rising yields reduce fixed-rate bond prices.',{mark:-.05,trust:-8,risk:10},false)]),
 hearing:scene('hearing','Điều trần Thượng viện giả định|Fictional Senate hearing','CFO','Chất vấn về công bố rủi ro|Questions about risk disclosures','Ủy ban giả định yêu cầu giải trình sai lệch dự báo trọng yếu đã phát hiện. Không có thông tin về quốc gia hay quy định cụ thể; giả định công bố qua kênh công khai được phép. Chọn cách bảo vệ tính trung thực.|A fictional committee asks about a discovered material forecasting error. No specific jurisdiction; assume authorized public disclosure is available. Choose how to protect integrity.',[
 opt('Công bố sai lệch và phương pháp sửa, giữ hồ sơ|Disclose error and correction method, preserve records','Minh bạch, phân biệt dữ liệu với giả định; không đặt tiền giả định cho uy tín.|Transparent disclosure and documented assumptions; no fictitious monetary reward.',{trust:12,risk:-10},true),
 opt('Chỉ nhắc kết quả tốt và bỏ phần sai lệch|Mention favorable results only','Bỏ sót thông tin trọng yếu làm suy giảm tính trung thực.|Omitting material facts harms integrity.',{trust:-18,risk:20},false),
 opt('Trì hoãn không thời hạn để tránh câu hỏi|Delay indefinitely to avoid questions','Không giải quyết sai lệch; tăng rủi ro quản trị.|Leaves error unresolved; governance risk rises.',{trust:-10,risk:12},false)]),
 press:scene('press','Họp báo nhà đầu tư|Investor press conference','CEO','Tin đồn thị trường|Market rumor','Tin đồn doanh thu sẽ tăng 30% chưa có bằng chứng. Báo chí hỏi xác nhận. Giả định doanh nghiệp được phép công bố thông tin đã xác minh qua kênh chính thức.|An unsupported rumor claims revenue will grow 30%. Reporters ask for confirmation. Assume verified disclosures can be made through authorized channels.',[
 opt('Nêu dữ liệu xác minh và giới hạn dự báo|State verified data and forecast limits','Không hứa kết quả chưa có bằng chứng; bảo vệ chất lượng công bố.|Do not promise unsupported outcomes; protect disclosure quality.',{trust:8,risk:-7},true),
 opt('Xác nhận 30% để trấn an nhà đầu tư|Confirm 30% to reassure investors','Tạo thông tin gây hiểu lầm.|Creates misleading information.',{trust:-15,risk:15},false),
 opt('Đưa dự báo 40% không căn cứ|Offer an unsupported 40% forecast','Sai lệch còn lớn hơn và không có cơ sở.|Amplifies unsupported claims.',{trust:-20,risk:20},false)]),
 crisis:scene('crisis','Phòng xử lý khủng hoảng|Crisis command room','CEO','Đứt gãy chuỗi cung ứng|Supply disruption','Nhà cung cấp ngừng giao hàng. Nguồn thay thế chi phí 0,4 triệu, giúp tránh khoản phạt hợp đồng 0,7 triệu chắc chắn; giả định cả hai phát sinh ngay và không có lựa chọn khác rẻ hơn.|Supplier stops deliveries. Replacement costs $0.4m and avoids a certain $0.7m contract penalty. Assume immediate cash settlement and no cheaper feasible option.',[
 opt('Chuyển sang nguồn thay thế 0,4 triệu|Switch to $0.4m replacement','Tiền giảm 0,4 triệu; tiết kiệm 0,3 triệu so với chịu phạt.|Cash falls $0.4m; saves $0.3m versus penalty.',{cash:-.4,trust:6,risk:-8},true),
 opt('Chấp nhận chịu phạt 0,7 triệu|Accept $0.7m penalty','Tiền giảm 0,7 triệu, hơn chi phí thay thế 0,3 triệu.|Cash falls $0.7m, $0.3m more than replacement.',{cash:-.7,trust:-8,risk:10},false),
 opt('Chờ và trả phạt 0,7 triệu cùng phí khẩn 0,2 triệu|Wait, pay $0.7m penalty and $0.2m emergency fee','Giả định cả hai phát sinh, tổng tiền giảm 0,9 triệu.|Assume both arise; cash falls $0.9m.',{cash:-.9,trust:-12,risk:18},false)])
 };
 const campaigns=[
 {id:'board',title:'Khủng hoảng thanh khoản|Boardroom liquidity crisis',desc:'HĐQT → điều hành → tín dụng hoặc đầu tư → thuế → điều trần|Board → operations → credit or investment → tax → hearing',start:['funding','operating','branch','tax','hearing']},
 {id:'macro',title:'Cú sốc kinh tế|Economic shock',desc:'Lãi suất, trái phiếu, điều hành, họp báo|Rates, bonds, operations, press briefing',start:['rates','market','operating','branch','press']},
 {id:'crisis',title:'Khủng hoảng doanh nghiệp|Corporate crisis',desc:'Chuỗi cung ứng, tín dụng, thuế và giám sát|Supply chain, credit, tax and oversight',start:['crisis','credit','tax','hearing','press']},
 {id:'career',title:'Hành trình điều hành|Executive career',desc:'Analyst → CFO → CEO qua 8 quyết định|Analyst → CFO → CEO across 8 decisions',start:['market','rates','operating','funding','branch','tax','hearing','press']}
 ];
 const initial=()=>({cash:2,debt:18,trust:75,risk:55,equity:0,annualInterest:0,taxDue:0,mark:0});
 const clamp=n=>Math.max(0,Math.min(100,n));
 function apply(s,o){const next={...s};for(const [k,v] of Object.entries(o.delta))next[k]=Math.round((next[k]+v)*1000000)/1000000;next.trust=clamp(next.trust);next.risk=clamp(next.risk);return next}
 function resolve(id,s){return stages[id==='branch'?(s.cash<3||s.risk>=65?'credit':'expansion'):id]}
 return {stages,campaigns,initial,apply,resolve};
});
