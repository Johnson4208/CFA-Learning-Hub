/* Decision Lab 2.0 case catalog. Pilot content is fictional and educational. */
(function(){
'use strict';
const B=(vi,en)=>vi+'|'+en;
const meta=[
 ['northriver-vytaleaf','NorthRiver Consumer Brands','FMCG','The VitaLeaf Acquisition','Thâu tóm VitaLeaf|Acquire VitaLeaf','M&A · Capital Allocation','Advanced','CFO',8,'pilot',['Corporate','Valuation','Governance']],
 ['asteron-capacity','Asteron Semiconductors','Semiconductor','The Capacity Bet','Cược vào công suất|The Capacity Bet','Capital Allocation · Macro','Advanced','CFO',8,'planned',['Corporate','Macro']],
 ['voltedge-financing','VoltEdge Mobility','Electric Vehicles','The Financing Window','Cửa sổ huy động vốn|The Financing Window','Capital Structure','Advanced','CFO',8,'planned',['Corporate','Credit']],
 ['harborlane-peak','HarborLane Retail Group','Retail','Peak Season Liquidity Trap','Bẫy thanh khoản mùa cao điểm|Peak Season Liquidity Trap','Working Capital · Liquidity','Applied','CFO',8,'next',['Liquidity','Operations']],
 ['verity-credibility','Verity Media Holdings','Media','The Credibility Crisis','Khủng hoảng uy tín|The Credibility Crisis','Governance · Disclosure','Advanced','CFO',8,'next',['Governance','Credit']],
 ['stonebridge-refi','Stonebridge Properties','Commercial Real Estate','The Refinancing Wall','Bức tường tái cấp vốn|The Refinancing Wall','Credit · Liquidity','Advanced','CFO',8,'planned',['Credit','Liquidity']],
 ['meridian-run','Meridian Commercial Bank','Banking','The Confidence Run','Khủng hoảng niềm tin|The Confidence Run','Funding · Liquidity','Advanced','Treasury Committee',8,'planned',['Liquidity','Credit']],
 ['northstar-duration','NorthStar Life','Insurance','The Duration Pressure','Áp lực duration|The Duration Pressure','Fixed Income · Liquidity','Advanced','CIO',8,'planned',['Markets','Liquidity']],
 ['eastbridge-fx','EastBridge Industrial','Export Manufacturing','The Currency Squeeze','Sức ép tỷ giá|The Currency Squeeze','FX · Funding','Applied','CFO',8,'planned',['Macro','Corporate']],
 ['ardent-crossborder','Ardent Global Manufacturing','Multinational','The Cross-Border Review','Rà soát xuyên biên giới|The Cross-Border Review','Governance · Liquidity','Advanced','CFO',8,'planned',['Governance','Liquidity']],
 ['aurora-grid','Aurora Grid & Energy','Utilities','The Capital Allocation Divide','Ngã rẽ phân bổ vốn|The Capital Allocation Divide','Capital Allocation','Applied','CFO',8,'planned',['Corporate']],
 ['helixcare-capacity','HelixCare Medical Network','Healthcare','The Capacity Decision','Quyết định công suất|The Capacity Decision','Capital Allocation · Working Capital','Applied','CFO',8,'planned',['Corporate','Operations']],
 ['skybridge-fleet','SkyBridge Airlines','Aviation','The Fleet Commitment','Cam kết đội bay|The Fleet Commitment','Capital Allocation · FX','Advanced','CFO',8,'planned',['Macro','Corporate']],
 ['atlas-hub','Atlas Freight Systems','Logistics','The Hub Expansion Gamble','Canh bạc trung tâm logistics|The Hub Expansion Gamble','Capital Allocation · Concentration','Applied','CFO',8,'planned',['Operations','Corporate']],
 ['nimbus-growth','Nimbus Cloud Systems','SaaS','Growth Without Cash','Tăng trưởng không tạo tiền|Growth Without Cash','Forecasting · Valuation','Advanced','CFO',8,'planned',['Valuation','Corporate']],
 ['crestline-lending','Crestline Consumer Bank','Consumer Banking','The Growth-at-Any-Cost Lending Push','Tăng trưởng tín dụng bằng mọi giá|Growth-at-Any-Cost Lending','Credit · Funding','Advanced','Finance Committee',8,'planned',['Credit','Liquidity']],
 ['redcanyon-mine','RedCanyon Mining','Mining','Expansion at the Top of the Cycle','Mở rộng ở đỉnh chu kỳ|Expansion at the Top of the Cycle','Capital Allocation · FX','Advanced','CFO',8,'planned',['Corporate','Macro']],
 ['horizontel-network','HorizonTel Communications','Telecom','The Network Upgrade Race','Cuộc đua nâng cấp mạng|The Network Upgrade Race','Capital Allocation · Credit','Applied','CFO',8,'planned',['Corporate','Credit']],
 ['valenforge-family','ValenForge Industries','Private Manufacturing','The Family Succession Conflict','Xung đột kế nhiệm gia đình|The Family Succession Conflict','Governance · Capital Structure','Advanced','CFO',8,'planned',['Governance','Corporate']],
 ['novacura-pipeline','NovaCura Biotech','Biotechnology','The Pipeline Bet','Canh bạc pipeline|The Pipeline Bet','Capital Allocation · Forecasting','Advanced','CFO',8,'planned',['Corporate','Valuation']]
];
const catalog=meta.map(x=>({id:x[0],company:x[1],industry:x[2],title:x[3],titleI18n:x[4],theme:x[5],difficulty:x[6],role:x[7],roundCount:x[8],status:x[9],tags:x[10]}));
const northRiver={
 id:'northriver-vytaleaf',version:1,currency:'USD',moneyScale:1000000,
 company:{name:'NorthRiver Consumer Brands',industry:'FMCG / Consumer Goods',role:'CFO'},
 visualBible:{
  companyPalette:'walnut-charcoal-warm-white',camera:'cinematic executive realism, 35–50mm, participant POV',lighting:'warm practical light, restrained contrast',wardrobe:'dark tailored business attire, understated',rules:['same recurring executives across scenes','no generated text or logos','UI data stays in HTML overlays']
 },
 assets:{hero:'assets/decision-lab-v2/northriver/hero.webp?v=20261202-c2',environments:{executive:'assets/decision-lab-v2/northriver/meeting.webp?v=20261202-c2',diligence:'assets/decision-lab-v2/northriver/diligence.webp?v=20261202-c2',board:'assets/decision-lab-v2/northriver/meeting.webp?v=20261202-c2',credit:'assets/decision-lab-v2/northriver/meeting.webp?v=20261202-c2',integration:'assets/decision-lab-v2/northriver/integration.webp?v=20261202-c2',press:'assets/decision-lab-v2/northriver/press.webp?v=20261202-c2'}},
 dossier:{
  situation:B('NorthRiver tăng trưởng chậm lại và đang cân nhắc mua VitaLeaf để mở rộng sang nhóm khách hàng trẻ hơn. Giá mua, synergy, funding và integration đều phải được giải quyết như một chuỗi quyết định duy nhất.','NorthRiver growth has slowed and management is considering acquiring VitaLeaf to reach younger customers. Purchase price, synergy, funding, and integration must be handled as one connected decision chain.'),
  snapshot:[
   {label:B('Doanh thu NorthRiver','NorthRiver revenue'),value:'$2.40B'},
   {label:B('EBITDA','EBITDA'),value:'$360M'},
   {label:B('Thị phần','Market share'),value:'18%'},
   {label:B('Doanh thu VitaLeaf','VitaLeaf revenue'),value:'$480M'},
   {label:B('Tăng trưởng VitaLeaf','VitaLeaf growth'),value:'11%'},
   {label:B('Standalone EV sơ bộ','Preliminary standalone EV'),value:'$840M–$930M'}
  ]
 },
 characters:[
  {name:'Emma Reed',role:B('CEO','CEO'),concern:B('Muốn tăng trưởng nhanh trước khi đối thủ tiếp cận VitaLeaf.','Wants to move quickly before another bidder approaches VitaLeaf.')},
  {name:'Daniel Cho',role:B('Chủ tịch HĐQT','Board Chair'),concern:B('Lo NorthRiver trả quá nhiều cho synergy chưa chắc chắn.','Worries NorthRiver will overpay for uncertain synergy.')},
  {name:'Maya Patel',role:B('Giám đốc Chiến lược','Head of Strategy'),concern:B('Tin vào strategic fit và muốn giữ tốc độ thương vụ.','Believes in the strategic fit and wants to preserve deal speed.')},
  {name:'Robert Klein',role:B('Lead Banker','Lead Banker'),concern:B('Theo dõi leverage, coverage và funding headroom.','Tracks leverage, coverage, and funding headroom.')},
  {name:'Sofia Bennett',role:B('Investor Relations','Investor Relations'),concern:B('Phải giải thích thương vụ mà không overpromise.','Must explain the deal without overpromising.')}
 ],
 title:B('Thương vụ VitaLeaf','The VitaLeaf Acquisition'),
 mission:B('Giành tăng trưởng chiến lược mà không trả quá nhiều, phá hỏng bảng cân đối hoặc đánh mất kỷ luật quản trị.','Capture strategic growth without overpaying, breaking the balance sheet, or sacrificing governance discipline.'),
 estimatedMinutes:'30–40',
 difficulty:{technical:3,strategic:4,stateDependency:5,uncertainty:4,label:'Advanced'},
 knowledge:[
  {id:'industry',label:B('Phân tích ngành','Industry Analysis'),aliases:['Industry and Competitive Analysis','Phân tích ngành']},
  {id:'company',label:B('Phân tích doanh nghiệp','Company Analysis'),aliases:['Company Analysis','Phân tích doanh nghiệp']},
  {id:'valuation',label:B('Định giá cổ phiếu','Equity Valuation'),aliases:['Equity valuation','Equity Valuation','Định giá']},
  {id:'capital',label:B('Cấu trúc vốn','Capital Structure'),aliases:['Capital structure','Capital Structure','Cấu trúc vốn']},
  {id:'governance',label:B('Quản trị doanh nghiệp','Corporate Governance'),aliases:['Corporate governance','Corporate Governance','Quản trị doanh nghiệp']}
 ],
 initialState:{
  universal:{cash:240,debt:720,trust:74,risk:34},
  financial:{annualInterest:42,dilution:0,liquidityHeadroom:180},
  operational:{revenue:2400,ebitda:360},
  strategic:{marketShare:18,synergyConfidence:42,integrationStability:100,dealProbability:55,acquisitionPremium:0},
  governance:{disclosureQuality:75,boardConfidence:72}
 },
 kpis:[
  {path:'strategic.marketShare',label:B('Thị phần','Market share'),format:'pct'},
  {path:'strategic.synergyConfidence',label:B('Độ tin cậy synergy','Synergy confidence'),format:'score'},
  {path:'strategic.integrationStability',label:B('Ổn định tích hợp','Integration stability'),format:'score'},
  {path:'governance.boardConfidence',label:B('Niềm tin HĐQT','Board confidence'),format:'score'}
 ],
 evidence:{
  nr_revenue:{label:B('Doanh thu NorthRiver: $2.40B','NorthRiver revenue: $2.40B'),type:'VERIFIED'},
  vita_revenue:{label:B('Doanh thu VitaLeaf: $480M','VitaLeaf revenue: $480M'),type:'VERIFIED'},
  vita_growth:{label:B('Tăng trưởng VitaLeaf: 11%','VitaLeaf growth: 11%'),type:'VERIFIED'},
  market_share:{label:B('Thị phần NorthRiver: 18%; VitaLeaf: 6%','Market share: NorthRiver 18%; VitaLeaf 6%'),type:'VERIFIED'},
  customer_conc:{label:B('22% doanh thu VitaLeaf đến từ một retailer','22% of VitaLeaf revenue comes from one retailer'),type:'VERIFIED'},
  dso:{label:B('DSO VitaLeaf tăng từ 34 lên 49 ngày','VitaLeaf DSO rose from 34 to 49 days'),type:'VERIFIED'},
  synergy55:{label:B('$55M synergy hằng năm','Annual synergy: $55M'),type:'MANAGEMENT ESTIMATE'},
  standalone:{label:B('Standalone EV: $840M–$930M','Standalone EV: $840M–$930M'),type:'MANAGEMENT ESTIMATE'},
  synergyPV:{label:B('Synergy PV sau integration cost: Base $110M; Downside $45M; Upside $165M','Synergy PV after integration costs: Base $110M; Downside $45M; Upside $165M'),type:'MANAGEMENT ESTIMATE'},
  seller:{label:B('Seller yêu cầu EV $1.03B','Seller asks for $1.03B EV'),type:'EXTERNAL EVENT'}
 },
 startingEvidence:['nr_revenue','vita_revenue','vita_growth','market_share'],
 judgmentDimensions:['financialDiscipline','strategicJudgment','riskAwareness','evidenceQuality','governanceIntegrity'],
 finalMetrics:[
  {path:'strategic.marketShare',label:B('Thị phần','Market share'),format:'pct'},
  {path:'strategic.synergyConfidence',label:B('Độ tin cậy synergy','Synergy confidence'),format:'score'},
  {path:'strategic.integrationStability',label:B('Ổn định tích hợp','Integration stability'),format:'score'},
  {path:'governance.boardConfidence',label:B('Niềm tin HĐQT','Board confidence'),format:'score'}
 ],
 outcome:(ctx)=>{
  const s=ctx.state,f=ctx.flags;
  if(s.universal.trust>=80&&s.universal.risk<=45&&s.strategic.marketShare>=22&&!f.overpaid)
   return {label:B('Tăng trưởng có kỷ luật','Disciplined growth'),summary:B('NorthRiver mở rộng vị thế mà vẫn giữ được kỷ luật về giá, funding và execution. Không phải mọi synergy đều hoàn hảo, nhưng công ty còn financial flexibility để điều chỉnh.','NorthRiver expands its position while preserving discipline on price, funding, and execution. Not every synergy is perfect, but the company retains financial flexibility to adapt.')};
  if(f.overpaid&&s.universal.debt>=1300)
   return {label:B('Tăng trưởng bị đè bởi premium và leverage','Growth burdened by premium and leverage'),summary:B('Thương vụ tạo quy mô nhưng giá mua cao và debt load làm hurdle tạo giá trị tăng mạnh.','The deal creates scale, but the high purchase price and debt load materially raise the hurdle for value creation.')};
  if(s.strategic.integrationStability<85)
   return {label:B('Chiến lược hợp lý, execution yếu','Strategic logic, weak execution'),summary:B('Luận điểm tăng trưởng có cơ sở nhưng integration làm thất thoát một phần giá trị kỳ vọng.','The growth thesis has merit, but integration leaks part of the expected value.')};
  if(s.strategic.dealProbability<35)
   return {label:B('Kỷ luật cao nhưng bỏ lỡ cơ hội','Disciplined but opportunity-limited'),summary:B('NorthRiver bảo vệ balance sheet và giá mua, nhưng mức độ thận trọng làm strategic opportunity suy yếu.','NorthRiver protects the balance sheet and purchase discipline, but caution weakens the strategic opportunity.')};
  return {label:B('Thương vụ có đánh đổi đáng kể','A deal with material trade-offs'),summary:B('Kết quả không thể đánh giá bằng một KPI; giá mua, funding, integration và trust đang kéo theo các hướng khác nhau.','No single KPI settles the result; purchase price, funding, integration, and trust pull in different directions.')};
 },
 rounds:{
  thesis:{
   order:1,title:B('Luận điểm thâu tóm','Acquisition Thesis'),environment:'executive',
   sceneTitle:B('Họp điều hành','Executive Meeting'),time:B('Ngày 1 · 08:30','Day 1 · 08:30'),
   context:B('Tăng trưởng hữu cơ của NorthRiver đã chậm còn khoảng 3% trong khi VitaLeaf tăng 11% và tiếp cận nhóm khách hàng trẻ hơn. CEO muốn hành động trước khi đối thủ khác tiếp cận VitaLeaf. Bạn cần quyết định liệu đã có đủ cơ sở để bước vào một quy trình thâu tóm chính thức hay chưa.','NorthRiver organic growth has slowed to roughly 3% while VitaLeaf grows 11% and reaches younger customers. The CEO wants to act before another buyer approaches VitaLeaf. Decide whether there is enough evidence to begin a formal acquisition process.'),
   evidence:['nr_revenue','vita_revenue','vita_growth','market_share'],
   choices:[
    {id:'dd',title:B('Mở due diligence với luận điểm và điều kiện dừng rõ ràng','Launch due diligence with a defined thesis and walk-away conditions'),grade:'STRONG',
     reason:B('Tốc độ quan trọng nhưng không thay thế bằng chứng. Due diligence tạo thêm thông tin trước khi công ty cam kết phần lớn vốn.','Speed matters, but it does not replace evidence. Due diligence buys information before most capital is committed.'),
     effects:{'universal.cash':-2,'universal.trust':3,'universal.risk':-3,'strategic.synergyConfidence':6,'governance.boardConfidence':3},
     flags:{dueDiligence:true},unlock:['customer_conc','dso'],judgment:{financialDiscipline:2,strategicJudgment:4,riskAwareness:3,evidenceQuality:5,governanceIntegrity:1}},
    {id:'bid',title:B('Gửi indicative offer quyết liệt ngay','Submit an aggressive indicative offer immediately'),grade:'WEAK',
     reason:B('Công ty giữ được tốc độ nhưng đang định giá trước khi hiểu concentration, cash conversion và chất lượng synergy.','The company preserves speed but starts pricing before understanding concentration, cash conversion, and synergy quality.'),
     effects:{'universal.cash':-1,'universal.trust':-2,'universal.risk':9,'strategic.dealProbability':12,'governance.boardConfidence':-5},
     flags:{rushedBid:true},hidden:[{trigger:'board-challenge',id:'rushed-process',effects:{'governance.boardConfidence':-6,'universal.risk':5},note:B('Quy trình định giá vội ở Round 1 khiến HĐQT yêu cầu bằng chứng mạnh hơn.','The rushed Round 1 process causes the board to demand stronger evidence.')}],
     judgment:{financialDiscipline:-3,strategicJudgment:1,riskAwareness:-4,evidenceQuality:-5,governanceIntegrity:-1}},
    {id:'reject',title:B('Bác bỏ M&A vì NorthRiver vẫn đang có lợi nhuận','Reject M&A because NorthRiver is still profitable'),grade:'DEFENSIBLE',
     reason:B('Bảo toàn vốn nhưng profitability hiện tại không tự trả lời liệu competitive position có đang xấu đi hay không.','It preserves capital, but current profitability does not answer whether competitive position is deteriorating.'),
     effects:{'universal.trust':-1,'universal.risk':1,'strategic.dealProbability':-18,'governance.boardConfidence':-2},
     flags:{initiallyRejected:true},judgment:{financialDiscipline:3,strategicJudgment:-3,riskAwareness:1,evidenceQuality:-1,governanceIntegrity:0}}
   ],next:'diligence'
  },
  diligence:{
   order:2,title:B('Due diligence thay đổi câu chuyện','Due Diligence Changes the Story'),environment:'diligence',
   sceneTitle:B('Phòng due diligence','Due-Diligence Room'),time:B('Ngày 8 · 14:00','Day 8 · 14:00'),
   context:(c)=>B(
    'Dữ liệu mới cho thấy 22% doanh thu VitaLeaf đến từ một retailer, DSO tăng 34 → 49 ngày, và $55M synergy headline chưa trừ đầy đủ integration cost. '+(c.flags.dueDiligence?'Nhờ quy trình Round 1, nhóm của bạn có dữ liệu đủ tốt để tái xây forecast.':'Vì quy trình ban đầu hạn chế, một số dữ liệu đến muộn và HĐQT muốn bạn chuẩn hóa forecast ngay.'),
    'New data show 22% of VitaLeaf revenue comes from one retailer, DSO rose from 34 to 49 days, and the $55M headline synergy does not fully deduct integration costs. '+(c.flags.dueDiligence?'Your Round 1 process produced enough information to rebuild the forecast.':'Because the initial process was limited, some data arrived late and the board now wants a normalized forecast.')
   ),
   evidence:['customer_conc','dso','synergy55'],
   choices:[
    {id:'normalize',title:B('Chuẩn hóa forecast và tách operating synergy khỏi financing','Normalize forecasts and separate operating synergy from financing'),grade:'STRONG',
     reason:B('Revenue quality, working capital, integration costs và financing effects được xem riêng, tránh đếm chồng.','Revenue quality, working capital, integration costs, and financing effects are assessed separately to avoid double counting.'),
     effects:{'universal.trust':5,'universal.risk':-7,'strategic.synergyConfidence':8,'governance.boardConfidence':5},
     flags:{normalizedForecast:true},unlock:['standalone','synergyPV','seller'],judgment:{financialDiscipline:4,strategicJudgment:3,riskAwareness:4,evidenceQuality:6,governanceIntegrity:2}},
    {id:'keep',title:B('Giữ nguyên management forecast vì revenue đang tăng','Keep management forecasts because revenue is growing'),grade:'WEAK',
     reason:B('Growth không giải quyết customer concentration, collection quality hoặc integration cost.','Growth does not resolve customer concentration, collection quality, or integration cost.'),
     effects:{'universal.trust':-4,'universal.risk':9,'strategic.synergyConfidence':-5,'governance.boardConfidence':-5},
     flags:{optimisticForecast:true},hidden:[{trigger:'final-review',id:'forecast-miss',effects:{'strategic.integrationStability':-8,'universal.trust':-5},note:B('Forecast lạc quan khiến một phần synergy không đạt kỳ vọng.','The optimistic forecast causes part of expected synergy to miss.')}],
     judgment:{financialDiscipline:-2,strategicJudgment:-2,riskAwareness:-4,evidenceQuality:-6,governanceIntegrity:-1}},
    {id:'haircut',title:B('Cắt 20% tất cả forecast để “bảo thủ”','Cut every forecast by 20% to be conservative'),grade:'DEFENSIBLE',
     reason:B('Bảo thủ không thay thế causal analysis; haircut đồng loạt có thể che mất driver thật.','Conservatism does not replace causal analysis; a blanket haircut can hide the real drivers.'),
     effects:{'universal.trust':0,'universal.risk':2,'strategic.synergyConfidence':-2,'governance.boardConfidence':1},
     flags:{blanketHaircut:true},unlock:['standalone','seller'],judgment:{financialDiscipline:2,strategicJudgment:-1,riskAwareness:2,evidenceQuality:-2,governanceIntegrity:1}}
   ],next:'valuation'
  },
  valuation:{
   order:3,title:B('Giới hạn giá mua','Set the Walk-Away Price'),environment:'board',
   sceneTitle:B('Hội đồng quản trị','Board of Directors'),time:B('Ngày 16 · 10:00','Day 16 · 10:00'),
   context:(c)=>B(
    'Standalone EV được ước tính $840M–$930M. Seller yêu cầu $1.03B. '+(c.flags.normalizedForecast?'Nhóm của bạn ước tính synergy PV sau integration cost: base $110M, downside $45M, upside $165M.':'Synergy vẫn có độ tin cậy thấp vì forecast chưa được chuẩn hóa đầy đủ.')+' HĐQT hỏi NorthRiver nên chia bao nhiêu synergy cho seller.',
    'Standalone EV is estimated at $840M–$930M. The seller asks $1.03B. '+(c.flags.normalizedForecast?'Your team estimates synergy PV after integration costs at $110M base, $45M downside, and $165M upside.':'Synergy remains less reliable because the forecast has not been fully normalized.')+' The board asks how much synergy NorthRiver should give to the seller.'
   ),
   evidence:['standalone','seller','synergyPV'],
   choices:[
    {id:'960',title:B('Đặt walk-away EV khoảng $960M','Set a walk-away EV around $960M'),grade:(c)=>c.flags.normalizedForecast?'STRONG':'DEFENSIBLE',
     reason:B('Giữ một phần synergy cho NorthRiver và đặt một giới hạn có thể kiểm tra lại nếu assumptions đổi.','It leaves part of the synergy with NorthRiver and creates a limit that can be revisited if assumptions change.'),
     effects:{'universal.trust':4,'universal.risk':-4,'strategic.acquisitionPremium':30,'strategic.dealProbability':8,'governance.boardConfidence':5},
     flags:{dealPrice:960,disciplinedPrice:true},judgment:{financialDiscipline:5,strategicJudgment:4,riskAwareness:4,evidenceQuality:3,governanceIntegrity:2}},
    {id:'1100',title:B('Đề nghị $1.10B để chắc chắn thắng thương vụ','Offer $1.10B to secure the deal'),grade:'WEAK',
     reason:B('Phần lớn upside được chuyển sang seller trước khi synergy được thực hiện.','Most of the upside is transferred to the seller before synergy is realized.'),
     effects:{'universal.trust':-2,'universal.risk':14,'strategic.acquisitionPremium':170,'strategic.dealProbability':24,'governance.boardConfidence':-10},
     flags:{dealPrice:1100,overpaid:true},hidden:[{trigger:'final-review',id:'premium-burden',effects:{'universal.trust':-4,'universal.risk':7},note:B('Premium cao từ Round 3 làm tiêu chuẩn thành công của thương vụ khó hơn đáng kể.','The high Round 3 premium materially raises the hurdle for a successful deal.')}],
     judgment:{financialDiscipline:-7,strategicJudgment:-1,riskAwareness:-5,evidenceQuality:-2,governanceIntegrity:-1}},
    {id:'840',title:B('Không trả trên $840M','Refuse to pay above $840M'),grade:'DEFENSIBLE',
     reason:B('Rất kỷ luật về giá nhưng gần như không chia strategic value cho seller, làm xác suất giao dịch giảm.','It is highly price-disciplined but gives almost none of the strategic value to the seller, reducing deal probability.'),
     effects:{'universal.risk':-2,'strategic.dealProbability':-20,'governance.boardConfidence':2},
     flags:{dealPrice:840,hardPriceCap:true},judgment:{financialDiscipline:6,strategicJudgment:-2,riskAwareness:4,evidenceQuality:2,governanceIntegrity:1}}
   ],next:'financing'
  },
  financing:{
   order:4,title:B('Tài trợ thương vụ','Finance the Acquisition'),environment:'credit',
   sceneTitle:B('Ủy ban tín dụng','Credit Committee'),time:B('Ngày 21 · 09:30','Day 21 · 09:30'),
   context:(c)=>{const p=c.flags.dealPrice||960;return B('Để mô phỏng funding, NorthRiver cần khoảng $900M nguồn vốn mới quanh mức giá thương vụ '+p+'M. HĐQT phải cân bằng leverage, dilution và financial flexibility.','For the funding simulation, NorthRiver needs roughly $900M of new funding around a '+p+'M deal value. The board must balance leverage, dilution, and financial flexibility.');},
   choices:[
    {id:'debt',title:B('$900M nợ mới','$900M new debt'),grade:(c)=>c.state.universal.risk>50?'WEAK':'DEFENSIBLE',
     reason:B('Giữ ownership nhưng tăng gross debt và annual interest mạnh, làm các shock sau khó hấp thụ hơn.','It preserves ownership but sharply increases gross debt and annual interest, making later shocks harder to absorb.'),
     effects:{'universal.debt':900,'universal.cash':30,'universal.risk':14,'financial.annualInterest':67.5,'financial.liquidityHeadroom':-55},
     flags:{financing:'debt'},judgment:{financialDiscipline:-2,strategicJudgment:2,riskAwareness:-3,evidenceQuality:0,governanceIntegrity:0}},
    {id:'mix',title:B('$450M nợ + $450M vốn chủ','$450M debt + $450M equity'),grade:'STRONG',
     reason:B('Giảm leverage so với debt-only nhưng tránh dilution cực lớn của equity-only; vẫn giữ một phần funding flexibility.','It reduces leverage versus debt-only while avoiding the very large dilution of equity-only, preserving some funding flexibility.'),
     effects:{'universal.debt':450,'universal.cash':30,'universal.risk':-2,'financial.annualInterest':33.75,'financial.dilution':15.6,'financial.liquidityHeadroom':20},
     flags:{financing:'mix'},judgment:{financialDiscipline:5,strategicJudgment:4,riskAwareness:5,evidenceQuality:1,governanceIntegrity:0}},
    {id:'equity',title:B('$900M vốn chủ','$900M equity'),grade:'DEFENSIBLE',
     reason:B('Bảng cân đối an toàn hơn nhưng dilution lớn ở mức định giá hiện tại và có thể làm cost of financing cao theo cách khác.','The balance sheet is safer, but dilution is large at the current valuation and financing can still be costly in another form.'),
     effects:{'universal.cash':30,'universal.risk':-8,'financial.dilution':30,'financial.liquidityHeadroom':65},
     flags:{financing:'equity'},judgment:{financialDiscipline:3,strategicJudgment:1,riskAwareness:6,evidenceQuality:0,governanceIntegrity:0}}
   ],next:'board-challenge'
  },
  'board-challenge':{
   order:5,title:B('HĐQT thách thức synergy','Board Challenges the Synergy'),environment:'board',
   sceneTitle:B('Phiên họp đặc biệt của HĐQT','Board Special Session'),time:B('Ngày 24 · 18:30','Day 24 · 18:30'),
   context:B('$55M annual synergy gồm procurement $20M, logistics $15M, duplicated overhead $12M và revenue synergy $8M. Integration cost dự kiến $70M trong hai năm; revenue synergy có bằng chứng yếu nhất.','The $55M annual synergy consists of $20M procurement, $15M logistics, $12M duplicated overhead, and $8M revenue synergy. Integration costs are estimated at $70M over two years; revenue synergy has the weakest evidence.'),
   evidence:['synergy55'],
   choices:[
    {id:'probability',title:B('Tách từng synergy và probability-weight assumptions','Separate synergy categories and probability-weight the assumptions'),grade:'STRONG',
     reason:B('HĐQT nhìn thấy nguồn giá trị, độ chắc chắn và integration cost thay vì một headline duy nhất.','The board sees the sources of value, confidence, and integration costs instead of one headline number.'),
     effects:{'universal.trust':9,'universal.risk':-8,'strategic.synergyConfidence':12,'governance.boardConfidence':9},
     flags:{synergyAudited:true},judgment:{financialDiscipline:3,strategicJudgment:4,riskAwareness:4,evidenceQuality:7,governanceIntegrity:6}},
    {id:'headline',title:B('Chỉ trình bày headline $55M vì thị trường cần tự tin','Present only the $55M headline because the market needs confidence'),grade:'CRITICAL',
     reason:B('Bỏ qua khác biệt về độ tin cậy và integration cost làm chất lượng governance và disclosure suy giảm.','Ignoring differences in confidence and integration costs weakens governance and disclosure quality.'),
     effects:{'universal.trust':-12,'universal.risk':16,'governance.disclosureQuality':-16,'governance.boardConfidence':-12},
     flags:{overpromisedSynergy:true},hidden:[{trigger:'press',id:'synergy-question',effects:{'universal.trust':-6,'universal.risk':5},note:B('Headline synergy thiếu điều kiện ở Round 5 trở thành câu hỏi khó tại buổi công bố.','The unqualified Round 5 synergy headline resurfaces as a difficult disclosure question.')}],
     judgment:{financialDiscipline:-2,strategicJudgment:-3,riskAwareness:-5,evidenceQuality:-8,governanceIntegrity:-8}},
    {id:'zero',title:B('Loại toàn bộ synergy khỏi analysis','Remove all synergies from the analysis'),grade:'DEFENSIBLE',
     reason:B('Tránh overstatement nhưng cũng loại bỏ thông tin kinh tế có thể hữu ích thay vì đánh giá từng nguồn.','It avoids overstatement but removes potentially useful economics instead of evaluating each source.'),
     effects:{'universal.trust':1,'universal.risk':1,'strategic.synergyConfidence':-8,'governance.boardConfidence':1},
     flags:{ignoredSynergy:true},judgment:{financialDiscipline:2,strategicJudgment:-2,riskAwareness:3,evidenceQuality:-1,governanceIntegrity:2}}
   ],next:'integration'
  },
  integration:{
   order:6,title:B('Tích hợp sau thương vụ','Post-Merger Integration'),environment:'integration',
   sceneTitle:B('Họp tích hợp điều hành','Executive Integration Meeting'),time:B('Tháng 1 · Tuần 2','Month 1 · Week 2'),
   context:B('VitaLeaf key sales staff có nguy cơ nghỉ. ERP consolidation có thể tiết kiệm khoảng $10M/năm nhưng cần thêm $24M upfront. Commercial continuity và customer retention đang quan trọng hơn một dashboard đẹp.','Key VitaLeaf sales staff are at risk of leaving. ERP consolidation could save about $10M per year but requires another $24M upfront. Commercial continuity and customer retention currently matter more than a cleaner dashboard.'),
   choices:[
    {id:'stage',title:B('Tích hợp theo giai đoạn, ưu tiên khách hàng và nhân sự','Stage integration and prioritize customer and staff continuity'),grade:'STRONG',
     reason:B('Giữ option thực hiện ERP sau khi commercial continuity ổn định, giảm execution risk ban đầu.','It preserves the option to execute ERP consolidation after commercial continuity stabilizes, reducing initial execution risk.'),
     effects:{'universal.cash':-8,'universal.trust':5,'universal.risk':-6,'strategic.integrationStability':10},
     flags:{stagedIntegration:true},judgment:{financialDiscipline:4,strategicJudgment:6,riskAwareness:5,evidenceQuality:1,governanceIntegrity:1}},
    {id:'force',title:B('Tích hợp toàn bộ ngay để lấy synergy nhanh','Force immediate full integration to capture synergy quickly'),grade:'WEAK',
     reason:B('Có thể lấy savings sớm nhưng đặt customer continuity và employee retention vào rủi ro lớn.','It may capture savings sooner but puts customer continuity and employee retention at substantial risk.'),
     effects:{'universal.cash':-24,'universal.risk':12,'strategic.integrationStability':-14},
     flags:{forcedIntegration:true},hidden:[{trigger:'final-review',id:'integration-churn',effects:{'strategic.marketShare':-2.1,'universal.trust':-6},note:B('Tích hợp quá nhanh làm mất một số khách hàng và nhân sự VitaLeaf.','Overly rapid integration causes some VitaLeaf customers and staff to leave.')}],
     judgment:{financialDiscipline:-2,strategicJudgment:-4,riskAwareness:-5,evidenceQuality:0,governanceIntegrity:0}},
    {id:'separate',title:B('Giữ hai doanh nghiệp tách biệt vô thời hạn','Keep both companies completely separate indefinitely'),grade:'DEFENSIBLE',
     reason:B('Giảm execution risk ngắn hạn nhưng làm nhiều synergy khó thực hiện.','It lowers near-term execution risk but makes much of the synergy difficult to realize.'),
     effects:{'universal.risk':-3,'strategic.synergyConfidence':-12,'strategic.integrationStability':4},
     flags:{noIntegration:true},judgment:{financialDiscipline:2,strategicJudgment:-4,riskAwareness:4,evidenceQuality:0,governanceIntegrity:0}}
   ],next:'press'
  },
  press:{
   order:7,title:B('Công bố với thị trường','Market Communication'),environment:'press',
   sceneTitle:B('Họp báo nhà đầu tư','Investor Press Conference'),time:B('Tháng 2 · 09:00','Month 2 · 09:00'),
   context:(c)=>B(
    'Analyst hỏi liệu NorthRiver có đạt toàn bộ $55M synergy vào năm tới hay không. '+(c.flags.synergyAudited?'HĐQT đã yêu cầu phân tách synergy theo độ chắc chắn.':'Các assumptions trước đây chưa được trình bày đầy đủ ra bên ngoài.'),
    'An analyst asks whether NorthRiver will deliver the full $55M synergy next year. '+(c.flags.synergyAudited?'The board has already required synergy to be separated by confidence.':'Earlier assumptions have not been fully explained externally.')
   ),
   choices:[
    {id:'range',title:B('Đưa range, timing và assumptions rõ ràng','Give a range, timing, and explicit assumptions'),grade:'STRONG',
     reason:B('Phân biệt savings có visibility cao với revenue synergy còn phụ thuộc retention và customer response.','It distinguishes higher-visibility savings from revenue synergy that still depends on retention and customer response.'),
     effects:{'universal.trust':10,'universal.risk':-5,'governance.disclosureQuality':10},
     flags:{disciplinedDisclosure:true},judgment:{financialDiscipline:1,strategicJudgment:2,riskAwareness:3,evidenceQuality:6,governanceIntegrity:7}},
    {id:'promise',title:B('Cam kết công khai đủ $55M','Publicly commit to the full $55M'),grade:(c)=>c.state.strategic.synergyConfidence>=70?'DEFENSIBLE':'WEAK',
     reason:B('Một target có thể hợp lý khi evidence đủ mạnh; với uncertainty cao, cam kết một con số làm future credibility exposure tăng.','A target can be defensible with strong evidence; under high uncertainty, committing to one number raises future credibility exposure.'),
     effects:{'universal.trust':1,'universal.risk':12,'governance.disclosureQuality':-8},
     flags:{publicPromise55:true},hidden:[{trigger:'final-review',id:'promise-test',effects:{'universal.trust':-5},note:B('Cam kết synergy cố định bị kiểm tra lại khi kết quả thực tế thấp hơn headline.','The fixed synergy promise is tested when realized results fall below the headline.')}],
     judgment:{financialDiscipline:0,strategicJudgment:-1,riskAwareness:-4,evidenceQuality:-5,governanceIntegrity:-4}},
    {id:'refuse',title:B('Từ chối thảo luận bất kỳ economics nào','Refuse to discuss any economics'),grade:'DEFENSIBLE',
     reason:B('Tránh misleading nhưng làm investor uncertainty cao hơn mức cần thiết.','It avoids misleading statements but creates more investor uncertainty than necessary.'),
     effects:{'universal.trust':-5,'universal.risk':2,'governance.disclosureQuality':1},
     flags:{minimalDisclosure:true},judgment:{financialDiscipline:0,strategicJudgment:-2,riskAwareness:2,evidenceQuality:0,governanceIntegrity:2}}
   ],next:'final-review'
  },
  'final-review':{
   order:8,title:B('Mười hai tháng sau','Twelve Months Later'),environment:'board',
   sceneTitle:B('HĐQT đánh giá thương vụ','Board Strategy Review'),time:B('Tháng 12','Month 12'),
   context:(c)=>{
    const stable=c.state.strategic.integrationStability>=95, audited=!!c.flags.synergyAudited;
    return B('Một năm sau, HĐQT đánh giá lại thương vụ. '+(stable?'Customer retention và integration nhìn chung ổn định. ':'Integration đã để lại một số áp lực vận hành. ')+(audited?'Synergy đã được theo dõi theo từng nguồn thay vì headline duy nhất.':'Synergy tracking vẫn thiếu độ phân giải ở một số phần.')+' Đây là vòng tổng hợp: không có một chỉ số duy nhất quyết định thành công.','One year later, the board reviews the acquisition. '+(stable?'Customer retention and integration are broadly stable. ':'Integration has left some operating pressure. ')+(audited?'Synergy has been tracked by source instead of one headline.':'Synergy tracking still lacks resolution in some areas.')+' This is a synthesis round: no single metric determines success.');
   },
   choices:[
    {id:'review',title:B('Đánh giá kết quả theo value creation, leverage và execution','Assess the outcome across value creation, leverage, and execution'),grade:'STRONG',
     reason:B('Thị phần, synergy, leverage, trust và integration phải được đọc cùng nhau thay vì tối ưu một KPI.','Market share, synergy, leverage, trust, and integration need to be read together rather than optimizing one KPI.'),
     effects:(c)=>({
      'strategic.marketShare': c.state.strategic.integrationStability>=95?5.8:3.2,
      'strategic.synergyConfidence': c.flags.synergyAudited?8:2,
      'governance.boardConfidence':4
     }),
     flags:{completedReview:true},judgment:{financialDiscipline:3,strategicJudgment:5,riskAwareness:3,evidenceQuality:4,governanceIntegrity:3}},
    {id:'share',title:B('Kết luận thương vụ tốt chỉ vì thị phần tăng','Call the deal successful solely because market share rose'),grade:'WEAK',
     reason:B('Market share là outcome chiến lược quan trọng nhưng không thay thế giá mua, leverage, cash generation hay execution quality.','Market share is strategically important but does not replace purchase price, leverage, cash generation, or execution quality.'),
     effects:{'universal.trust':-3,'governance.boardConfidence':-4},
     flags:{shareOnlyReview:true},judgment:{financialDiscipline:-3,strategicJudgment:-2,riskAwareness:-2,evidenceQuality:-3,governanceIntegrity:-1}},
    {id:'cash',title:B('Kết luận thương vụ xấu chỉ vì cash thấp hơn trước','Call the deal bad solely because cash is lower than before'),grade:'WEAK',
     reason:B('Acquisition sử dụng vốn; cash thấp hơn không tự chứng minh value destruction nếu assets và cash flows tạo ra giá trị.','An acquisition uses capital; lower cash alone does not prove value destruction if acquired assets and cash flows create value.'),
     effects:{'governance.boardConfidence':-2},
     flags:{cashOnlyReview:true},judgment:{financialDiscipline:-1,strategicJudgment:-4,riskAwareness:0,evidenceQuality:-3,governanceIntegrity:0}}
   ],next:null
  }
 }
};
window.CFA_DECISION_LAB_V2_CASES={catalog:catalog,cases:{'northriver-vytaleaf':northRiver}};
})();