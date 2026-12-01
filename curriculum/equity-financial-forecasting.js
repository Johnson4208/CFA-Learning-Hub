/* Original bilingual instruction; current December 2026 CFA 2027 errata cross-check. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-financial-forecasting",
  "batch": 45,
  "pdfPage": 16,
  "moduleTitle": "Financial Statement Forecasting in Equity Valuation",
  "title": "Dự báo báo cáo tài chính để định giá|Financial Statement Forecasting in Equity Valuation",
  "lead": "Xây một mô hình có thể giải thích và đối chiếu: doanh thu phải tạo nhu cầu vốn, lợi nhuận phải nối được với tiền, bảng cân đối phải tự khớp.|Build an explainable, reconcilable model: sales require capital, earnings must bridge to cash and the balance sheet must balance.",
  "refs": [
    [
      "CFA · Company Analysis: Forecasting (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/company-analysis-forecasting"
    ],
    [
      "CFA · Company Analysis: Past and Present (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/company-analysis-past-and-present"
    ],
    [
      "CFA · Equity Valuation: Concepts and Basic Tools (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
    ]
  ],
  "outcomes": [
    "Xây chuỗi dự báo báo cáo tài chính có dữ kiện, giả định và kiểm soát.|Build a financial-statement forecast with evidence, assumptions and controls.",
    "Điều chỉnh cấu trúc dự báo theo đặc điểm kinh tế của doanh nghiệp.|Adapt forecast construction to the company’s economics.",
    "Chuyển kết quả dự báo thành giá trị cổ phần và đánh giá độ nhạy.|Translate forecast outputs into share value and assess sensitivity."
  ],
  "losLinks": [
    [
      [
        "eqff-driver",
        "eqff-roll",
        "eqff-cash",
        "eqff-circular"
      ],
      [
        "eqff-sales",
        "eqff-earnings",
        "eqff-ppe",
        "eqff-cash-roll"
      ]
    ],
    [
      [
        "eqff-horizon",
        "eqff-intensity",
        "eqff-bank",
        "eqff-reinvestment-growth"
      ],
      [
        "eqff-nwc",
        "eqff-asset-growth",
        "eqff-operating-growth"
      ]
    ],
    [
      [
        "eqff-scenario",
        "eqff-fcfe",
        "eqff-reinvestment-growth"
      ],
      [
        "eqff-fcfe-formula",
        "eqff-value",
        "eqff-operating-growth"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "eqff-purpose",
      "title": "1. Mô hình không chỉ là kéo doanh thu thêm 10%|1. A model is more than extending sales by 10%",
      "text": "Dự báo báo cáo tài chính tổ chức một câu chuyện kinh tế thành giả định có thể kiểm tra. Tách lịch sử được báo cáo, dữ liệu đã chuẩn hóa và dự báo; ghi đơn vị, kỳ, tiền tệ và nguồn. Mỗi giả định quan trọng cần có lý do như số cửa hàng, năng lực sản xuất, tỷ lệ khách giữ lại hoặc hợp đồng giá. Từ doanh thu nối chi phí, thuế, tài sản vận hành, nợ và quyền cổ đông, rồi mới định giá. Bảng đẹp nhưng không giải thích cơ chế tạo tiền không đủ để ra quyết định.|A statement forecast turns an economic account into testable assumptions. Separate reported history, normalized data and forecasts; record units, periods, currency and sources. Major assumptions need reasons such as store counts, capacity, retention or contracted pricing. Link sales to costs, tax, operating assets, funding and shareholder claims before valuation. Attractive spreadsheets without a cash mechanism are insufficient for decisions."
    },
    {
      "los": [
        1
      ],
      "id": "eqff-revenue",
      "title": "2. Top-down kiểm tra bottom-up|2. Top-down checks bottom-up",
      "text": "Top-down bắt đầu quy mô thị trường và thị phần; bottom-up bắt đầu số đơn vị, giá thực nhận hoặc công suất và mức sử dụng. Một mô hình thuê bao cần khách đầu kỳ, khách mới, khách rời và giá; một nhà máy cần công suất, sản lượng, giá và chi phí đơn vị. Tăng giá và sản lượng phải nhân tác động, không cộng phần trăm rồi bỏ tương tác nếu cần số chính xác. Đối chiếu kết quả với ngành: dự báo tăng 30% khi ngành tăng 5% ngầm đòi tăng thị phần, cần bằng chứng phân phối hoặc sản phẩm.|Top-down starts from market size and share; bottom-up starts from units and realized prices or capacity and utilization. Subscriptions need opening customers, additions, churn and prices; factories need capacity, volume, prices and unit costs. Price and volume changes multiply rather than simply add when exact growth matters. Cross-check against industry: 30% company growth against 5% market growth implies share gains requiring product or distribution evidence."
    },
    {
      "los": [
        1
      ],
      "id": "eqff-costs",
      "title": "3. Chi phí, lợi nhuận và thuế|3. Costs, income and tax",
      "text": "Dự báo chi phí theo cơ chế: biến phí trên đơn vị, định phí theo năng lực, tiền lương theo nhân sự và khấu hao theo tài sản. Khi tỷ trọng chi phí trên doanh thu thay đổi, hỏi đó là quy mô, mix, giá đầu vào hay một khoản thiếu. EBIT chưa sau tài trợ; thu nhập phổ thông còn lãi vay, thuế và quyền ưu đãi nếu có. Thuế suất danh nghĩa không tự bằng thuế tiền khi lỗ được chuyển, khác quốc gia hoặc thời điểm nộp. Case giản lược phải nêu các giả định này để phép tính không bị diễn giải thành quy tắc mọi doanh nghiệp.|Forecast costs by mechanism: unit variable costs, capacity-related fixed costs, headcount wages and asset-driven depreciation. If costs as a sales percentage change, identify scale, mix, input prices or omissions. EBIT precedes financing; common income additionally reflects interest, taxes and preferred claims where applicable. Statutory rates need not equal cash taxes with losses, jurisdictions or timing differences. Simplified cases must specify these assumptions rather than imply universal rules."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "eqff-working-capital",
      "title": "4. Tăng trưởng phải tài trợ trước khi thu tiền|4. Growth may need funding before cash arrives",
      "text": "Tăng phải thu và tồn kho hút tiền; tăng phải trả vận hành có thể tài trợ một phần. Tách tiền và nợ vay khỏi noncash operating NWC để không trộn đầu tư với tài trợ. DSO dùng doanh thu phù hợp, tồn kho và phải trả thường gắn giá vốn hoặc chi mua tương ứng; cần số dư bình quân khi phân tích lịch sử và điều khoản phù hợp khi dự báo cuối kỳ. Giảm DSO không có nghĩa mọi khách đã trả đúng hạn nếu cơ cấu khách hoặc factoring đổi. Dự báo tiền theo kỳ hạn thật khi có nghĩa vụ phải trả trước ngày thu.|Rising receivables and inventories absorb cash; operating payables may finance part. Exclude cash and funding debt from noncash operating NWC to separate investment from financing. DSO uses appropriate sales; inventory and payables need matching cost or purchase bases. Historical ratios commonly use averages; closing forecasts need fitting assumptions. Lower DSO does not mean every customer paid on time if mix or factoring changed. Use dated cash forecasts where payments precede collections."
    },
    {
      "los": [
        1
      ],
      "id": "eqff-roll-section",
      "title": "5. Roll-forward khiến bảng cân đối tự khớp|5. Roll-forwards make the balance sheet reconcilable",
      "text": "PPE cuối kỳ bằng đầu kỳ cộng capex trừ khấu hao và các khoản thanh lý, suy giảm hoặc tỷ giá nếu có. Nợ cuối kỳ bằng đầu kỳ cộng vay mới trừ trả gốc và điều chỉnh khác. Vốn chủ nối thu nhập, phân phối và giao dịch vốn theo cơ sở kế toán. Tiền cuối kỳ nối đầu kỳ với dòng hoạt động, đầu tư và tài trợ. Không giấu khoản thiếu tiền bằng cách đặt cash tùy ý để bảng khớp: nếu thiếu tài trợ, ghi khoản cần vay hoặc thay chính sách, rồi tính hệ quả lãi và rủi ro.|Closing PPE rolls from opening balance plus capex less depreciation and any disposals, impairment or FX. Debt rolls through new borrowing, principal repayments and other adjustments. Equity links income, distributions and capital transactions on the accounting basis. Cash connects opening cash with operating, investment and financing flows. Do not hide a financing gap with an arbitrary balancing cash figure: identify funding or policy changes and calculate interest and risk consequences."
    },
    {
      "los": [
        1
      ],
      "id": "eqff-control",
      "title": "6. Vòng lặp lãi vay và các kiểm soát|6. Interest circularity and controls",
      "text": "Lãi theo nợ bình quân làm thu nhập phụ thuộc vay thêm; vay thêm lại phụ thuộc thiếu tiền sau lãi. Có thể giải đại số, dùng vòng lặp kiểm soát hoặc giả định thời điểm vay để tránh vòng tròn, nhưng phải nói rõ. Kiểm tra tài sản bằng nợ cộng vốn, tiền cuối không âm vô lý, thuế và cổ phần nhất quán, dấu ΔNWC đúng và không trừ capex hai lần. Đặt bảng nguồn giả định và dải hợp lý. Khi mô hình không khớp, truy dòng sai thay vì thêm một khoản other không có ý nghĩa kinh tế.|Interest on average debt makes income depend on borrowing, while borrowing depends on post-interest cash needs. Solve algebraically, use controlled iteration or specify financing timing to resolve circularity. Check assets equal liabilities plus equity, feasible closing cash, consistent taxes and shares, correct NWC signs and no double-deducted capex. Track assumption sources and bounds. Trace reconciliation errors rather than add an economically unexplained other item."
    },
    {
      "los": [
        2
      ],
      "id": "eqff-company-type",
      "title": "7. Không một mẫu dự báo cho mọi ngành|7. No single template fits every industry",
      "text": "Retail cần hàng tồn, vòng quay và thuê mặt bằng; phần mềm cần retention, chi phí thu hút và nghĩa vụ cung cấp dịch vụ; hàng hóa cần giá chu kỳ, công suất và sustaining capex. Ngân hàng dùng vay và cho vay như hoạt động kinh doanh, nên không bê mẫu FCFF công nghiệp và trừ toàn bộ tiền gửi như nợ tài trợ thông thường. Với ngân hàng, chất lượng tín dụng, dự phòng, vốn pháp định và khả năng phân phối sau yêu cầu vốn quan trọng. Nêu mô hình nào phù hợp và mô hình nào thiếu dữ liệu, không mặc định doanh thu là driver duy nhất.|Retail needs inventory, turnover and leases; software needs retention, acquisition economics and service obligations; commodities need cycle prices, capacity and sustaining capex. Lending and deposits are operating activities for banks, so do not transplant an industrial FCFF template and treat every deposit as ordinary funding debt. Credit quality, provisions, regulatory capital and distributable capacity matter. State model suitability and data gaps rather than assume sales alone drives everything."
    },
    {
      "los": [
        2
      ],
      "id": "eqff-horizon-section",
      "title": "8. Chân trời, hội tụ và quan hệ tăng trưởng|8. Horizon, convergence and growth relations",
      "text": "Chọn giai đoạn rõ đủ cho chu kỳ, dự án và cạnh tranh thay đổi, rồi mô tả đường tới trạng thái ổn định. Không giữ biên cao mãi chỉ vì hai năm gần đây tốt. Khi giả định tài sản/doanh thu cố định, tăng trưởng tài sản bằng tăng trưởng doanh thu trong mô hình; đó là giả định về hiệu quả vốn, không định luật. Trong quan hệ hồi quy giữa hai tốc độ tăng trưởng, ràng buộc đồng nhất trên toàn miền tương ứng intercept 0 và slope 1; một điểm bằng nhau không đủ ước lượng hai hệ số. Đính chính 28/10/2026 sửa tham chiếu phương trình expense growth và asset growth; ở đây định nghĩa rõ từng quan hệ thay vì dựa số phương trình cũ.|Choose an explicit horizon that captures cycles, projects and competition, then describe convergence to stability. Do not perpetuate high margins solely because recent years were strong. Constant assets/sales implies equal asset and sales growth within that model, an assumption about capital efficiency rather than a law. In a growth-rate regression, imposing equality throughout the domain corresponds to zero intercept and unit slope; one equal observation cannot estimate both. The 28 October 2026 correction fixes expense- and asset-growth equation references; this lesson defines each relation explicitly instead of relying on old numbering."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "eqff-sustainable",
      "title": "9. Tăng trưởng FCFF phải khớp tái đầu tư|9. FCFF growth must match reinvestment",
      "text": "Đính chính 5/11/2026 bỏ một thừa số bị lặp trong quan hệ tăng trưởng FCFF bền vững. Trong trạng thái giản lược, net reinvestment bằng NOPAT trừ FCFF; tỷ lệ giữ cho hoạt động là 1−FCFF/NOPAT. Nhân tỷ lệ đó với NOPAT trên vốn vận hành đầu kỳ cho g khi return và nhu cầu vốn ổn định, return tăng thêm phù hợp giả định. NOPAT 100, FCFF 60, vốn đầu 1.000 cho giữ lại 40%, return 10%, g 4%. Đây là kiểm tra nhất quán có điều kiện, không dự báo chắc chắn; khi NOPAT âm, vốn méo hoặc disinvestment, không áp máy móc.|The 5 November 2026 correction removes a duplicated factor in the sustainable FCFF growth relation. In a simplified stable state, net reinvestment is NOPAT less FCFF, giving operating retention 1−FCFF/NOPAT. Multiply by NOPAT over opening operating capital to get g when returns, capital needs and incremental returns fit the assumptions. NOPAT 100, FCFF 60, opening capital 1,000 imply 40% reinvestment,10% return and 4% growth. This is a conditional consistency check, not a guaranteed forecast; avoid mechanical use with losses, distorted capital or disinvestment."
    },
    {
      "los": [
        3
      ],
      "id": "eqff-value-section",
      "title": "10. Từ output sang giá trị|10. From outputs to value",
      "text": "Forecast NI không đủ để định giá vốn chủ nếu phần lớn lợi nhuận phải giữ trong tồn kho và nhà máy. Chuyển sang FCFE hoặc FCFF với tái đầu tư, nợ và suất chiết khấu đúng quyền; hoặc dự báo cổ tức và residual income nhất quán. Chỉ tính tiền dư đầu kỳ chưa có trong mô hình, tránh cộng lại tiền tương lai đã phản ánh trong dòng FCFE. Dùng số cổ phần phù hợp nếu sẽ phát hành thêm. Một giá trị lớn từ terminal value cần giải thích vì sao biên, tăng trưởng và lợi nhuận trên vốn có thể duy trì.|Forecast NI alone is insufficient if profits must finance inventory and factories. Bridge to FCFE or FCFF with matching investment, borrowing and discount rates, or forecast dividends and residual income consistently. Add only surplus opening cash excluded from the model, not future cash already represented in FCFE. Use appropriate shares when issuance is expected. Large terminal value needs a rationale for sustainable margins, growth and capital returns."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "eqff-scenario-section",
      "title": "11. Kịch bản có cơ chế, không chỉ đổi k|11. Scenarios need mechanisms, not only a changed k",
      "text": "Case bất lợi nên nối sản lượng thấp hơn, giảm giá, công suất dư, tồn kho và nhu cầu tài trợ; có thể vừa biên giảm vừa tiền giảm nhanh hơn lợi nhuận. Cơ sở và thuận lợi cũng cần nhu cầu capex đi kèm. Sensitivity một biến cho biết độ nhạy cục bộ, còn scenario đổi nhiều biến cùng một câu chuyện. Không gọi dải kết quả là khoảng tin cậy thống kê nếu chưa có mô hình xác suất phù hợp. Báo biến chi phối và điều kiện xem xét lại, rồi cập nhật dự báo khi dữ kiện thay đổi.|An adverse case should connect lower volume, discounting, spare capacity, inventory and financing needs; cash can weaken faster than income. Base and favorable cases also require supporting investment. One-variable sensitivity measures local response, while a scenario changes linked inputs under one account. Do not call the output range a statistical confidence interval without a suitable probability model. Identify dominant drivers and review triggers, updating forecasts when evidence changes."
    }
  ],
  "concepts": [
    {
      "id": "eqff-driver",
      "title": "Biến dẫn dắt dự báo|Forecast driver",
      "preview": "Biến kinh tế giải thích một dòng báo cáo.|An economic variable explaining a statement line.",
      "text": "Nên có cơ chế, dữ liệu và điều kiện kiểm tra. Một tỷ lệ lịch sử không tự có tính nhân quả.|Needs a mechanism, data and verification conditions. A historical ratio need not be causal.",
      "example": "Số cửa hàng×doanh thu mỗi cửa hàng dự báo sales.|Store count times sales per store forecasts revenue.",
      "aliases": [
        "biến dẫn dắt",
        "forecast driver"
      ],
      "related": []
    },
    {
      "id": "eqff-roll",
      "title": "Cầu nối số dư|Roll-forward",
      "preview": "Liên kết số đầu kỳ với biến động và số cuối kỳ.|Connects opening balances, changes and closing balances.",
      "text": "Giúp phân biệt tồn lượng và dòng phát sinh. Thêm thanh lý, impairment và FX nếu có.|Distinguishes stocks from flows. Include disposal, impairment and FX where present.",
      "example": "PPE 300+capex 50−DA 30=320.|PPE 300+capex 50−DA 30=320.",
      "aliases": [
        "roll-forward",
        "cầu nối số dư"
      ],
      "related": []
    },
    {
      "id": "eqff-cash",
      "title": "Kiểm tra tiền cuối kỳ|Closing-cash reconciliation",
      "preview": "Đối chiếu số dư với dòng hoạt động, đầu tư, tài trợ.|Reconcile the balance to operating, investing and financing flows.",
      "text": "Tiền không phải biến tùy ý dùng che lỗi bảng. Khoản thiếu tài trợ phải được chỉ rõ.|Cash is not an arbitrary plug hiding model errors. Identify financing gaps explicitly.",
      "example": "20+CFO 68,25−capex 50+vay ròng 10−cổ tức 10=38,25.|20+CFO 68.25−capex 50+net borrowing 10−dividends 10=38.25.",
      "aliases": [
        "tiền cuối kỳ",
        "closing cash"
      ],
      "related": []
    },
    {
      "id": "eqff-circular",
      "title": "Vòng lặp tài trợ|Financing circularity",
      "preview": "Nợ, lãi và tiền cần vay có thể phụ thuộc nhau.|Debt, interest and funding needs can depend on each other.",
      "text": "Cần quy ước thời điểm hoặc phương pháp giải có kiểm soát. Không bỏ lỗi bằng một plug vô căn cứ.|Requires timing conventions or a controlled solution. Do not hide it with an unexplained plug.",
      "example": "Vay để trả lãi làm lãi phụ thuộc chính số vay.|Borrowing to fund interest makes interest depend on borrowing.",
      "aliases": [
        "vòng lặp",
        "circularity"
      ],
      "related": []
    },
    {
      "id": "eqff-horizon",
      "title": "Chân trời dự báo|Forecast horizon",
      "preview": "Khoảng dự báo chi tiết trước trạng thái tiếp diễn.|Detailed forecast period before continuation.",
      "text": "Liên quan chu kỳ, dự án, cạnh tranh và mục tiêu phân tích. Không chọn năm chỉ vì spreadsheet có sẵn.|Relates to cycles, projects, competition and analytical purpose. Do not choose years merely from a template.",
      "example": "Nhà máy xây ba năm cần phản ánh đầu tư trước sản lượng.|A three-year plant build needs investment before output.",
      "aliases": [
        "chân trời",
        "forecast horizon"
      ],
      "related": []
    },
    {
      "id": "eqff-intensity",
      "title": "Cường độ vốn vận hành|Operating capital intensity",
      "preview": "Nguồn lực vận hành cần cho một lượng doanh thu.|Operating resources required per unit of sales.",
      "text": "Có thể thay khi công suất, giá hoặc hiệu suất đổi. Tỷ lệ không đổi là giả định cần bằng chứng.|Can change with capacity, prices and efficiency. A constant ratio is an evidenced assumption.",
      "example": "Assets/sales 0,5 đòi assets 550 khi sales 1.100.|Assets/sales .5 implies assets 550 at sales 1,100.",
      "aliases": [
        "cường độ vốn",
        "capital intensity"
      ],
      "related": []
    },
    {
      "id": "eqff-bank",
      "title": "Dự báo doanh nghiệp tài chính|Financial-company forecasting",
      "preview": "Mô hình cần cơ chế kinh doanh và ràng buộc vốn riêng.|Models need financial-business mechanisms and capital constraints.",
      "text": "Tiền gửi và cho vay có vai trò vận hành khác mẫu công nghiệp. Không trừ mọi deposit như nợ công nghiệp máy móc.|Deposits and loans have operating roles unlike industrial templates. Do not mechanically treat every deposit as industrial debt.",
      "example": "Tăng cho vay cần vốn và đánh giá tổn thất tín dụng.|Loan growth requires capital and credit-loss analysis.",
      "aliases": [
        "ngân hàng",
        "bank forecasting"
      ],
      "related": []
    },
    {
      "id": "eqff-scenario",
      "title": "Kịch bản dự báo|Forecast scenario",
      "preview": "Bộ giả định kinh tế có liên hệ.|A connected set of economic assumptions.",
      "text": "Thay đổi volume, price, margin và investment theo cơ chế. Một dải chưa là khoảng tin cậy thống kê.|Connect volume, price, margin and investment changes. A range is not automatically a statistical confidence interval.",
      "example": "Cầu giảm có thể làm tồn kho tăng và tiền yếu hơn EBIT.|Weak demand may raise inventories and weaken cash more than EBIT.",
      "aliases": [
        "kịch bản",
        "forecast scenario"
      ],
      "related": []
    },
    {
      "id": "eqff-fcfe",
      "title": "FCFE từ báo cáo dự báo|FCFE from forecast statements",
      "preview": "Tiền sẵn cho phổ thông sau đầu tư và vay ròng.|Common distribution capacity after investment and net borrowing.",
      "text": "Phân biệt tiền sẵn với cổ tức thực trả. Không cộng phát hành hoặc trừ mua lại trực tiếp.|Distinguish available cash from actual dividends. Do not directly add issuance or subtract repurchases.",
      "example": "56,25+30−50−18+10=28,25.|56.25+30−50−18+10=28.25.",
      "aliases": [
        "FCFE",
        "tiền sẵn phân phối"
      ],
      "related": []
    },
    {
      "id": "eqff-reinvestment-growth",
      "title": "Tái đầu tư và tăng trưởng FCFF|Reinvestment and FCFF growth",
      "preview": "Tăng trưởng cần tỷ lệ tái đầu tư và return tương thích.|Growth needs compatible reinvestment and returns.",
      "text": "Trong mô hình ổn định, g=(1−FCFF/NOPAT)×NOPAT/IC đầu kỳ. Không nhân thêm cùng return một lần nữa.|In a stable model, g=(1−FCFF/NOPAT)×NOPAT/opening IC. Do not multiply by the same return a second time.",
      "example": "NOPAT 100, FCFF 60, IC 1.000 cho 4%.|NOPAT 100, FCFF 60, IC 1,000 give 4%.",
      "aliases": [
        "tái đầu tư vận hành",
        "sustainable FCFF growth"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "eqff-sales",
      "name": "Dự báo doanh thu theo đơn vị|Unit-driven sales forecast",
      "eq": "S=Q×P",
      "vars": "S doanh thu; Q lượng bán; P giá thực nhận bình quân, cùng kỳ; giả định một loại hoặc tổng theo từng loại.|S sales; Q units; P realized average price for the same period; one product or summed across products.",
      "example": "100.000×6=600.000.|100,000×6=600,000.",
      "trap": "Phải xử lý mix, trả hàng và ghi nhận phù hợp.|Handle mix, returns and recognition consistently."
    },
    {
      "id": "eqff-earnings",
      "name": "Thu nhập giản lược từ EBIT|Simplified income from EBIT",
      "eq": "NI=(EBIT−I)×(1−T)",
      "vars": "NI thu nhập phổ thông; EBIT hoạt động; I lãi; T thuế suất áp dụng. Không ưu đãi, NCI hay điều chỉnh khác.|NI common income; EBIT operating earnings; I interest; T applicable tax rate. No preferred, NCI or other adjustments.",
      "example": "(90−15)×75%=56,25.|(90−15)×75%=56.25.",
      "trap": "Không suy thuế tiền luôn bằng chi phí thuế.|Cash tax need not equal tax expense."
    },
    {
      "id": "eqff-ppe",
      "name": "PPE cuối kỳ giản lược|Simplified closing PPE",
      "eq": "PPE₁=PPE₀+CapEx−DA",
      "vars": "PPE₀,PPE₁ giá trị sổ sách đầu/cuối; CapEx đầu tư; DA khấu hao tài sản trong kỳ; không thanh lý, suy giảm hay FX.|PPE₀,PPE₁ opening/closing carrying values; CapEx investment; DA asset depreciation; no disposals, impairment or FX.",
      "example": "300+50−30=320.|300+50−30=320.",
      "trap": "Dòng tiền mua tài sản và chi phí khấu hao khác bản chất.|Asset purchases and depreciation differ."
    },
    {
      "id": "eqff-cash-roll",
      "name": "Đối chiếu tiền cuối kỳ|Closing-cash roll-forward",
      "eq": "C₁=C₀+CFO−CapEx+NB−Div",
      "vars": "C₀,C₁ tiền đầu/cuối; CFO tiền hoạt động sau lãi/thuế trong case; CapEx đầu tư; NB vay ròng; Div cổ tức; không dòng khác.|C₀,C₁ opening/closing cash; CFO operating cash after interest/tax in this case; CapEx investment; NB net borrowing; Div dividends; no other flows.",
      "example": "20+68,25−50+10−10=38,25.|20+68.25−50+10−10=38.25.",
      "trap": "Phân loại kế toán có thể khác, tổng tiền vẫn cần khớp.|Accounting classification can differ; total cash must reconcile."
    },
    {
      "id": "eqff-nwc",
      "name": "NWC vận hành không tiền|Noncash operating NWC",
      "eq": "NWC=AR+Inv−AP",
      "vars": "AR phải thu vận hành; Inv tồn kho; AP phải trả vận hành; không tiền hoặc nợ vay; mô hình chỉ ba khoản này.|AR operating receivables; Inv inventory; AP operating payables; excludes cash and borrowing; only these three accounts in the model.",
      "example": "Đầu 100+80−60=120; cuối 120+90−72=138; tăng 18.|Opening 100+80−60=120; closing 120+90−72=138; increase 18.",
      "trap": "Doanh nghiệp thật có thể có khoản vận hành khác.|Real firms can have other operating accounts."
    },
    {
      "id": "eqff-asset-growth",
      "name": "Quan hệ giả định giữa tốc độ tăng trưởng|Assumed relation between growth rates",
      "eq": "g_A=α+β×g_S",
      "vars": "g_A tốc độ tăng tài sản; g_S tốc độ tăng doanh thu; α intercept, β slope của mô hình giữa tốc độ. Nếu áp ràng buộc đồng nhất mọi g_S thì α=0, β=1.|g_A asset growth; g_S sales growth; α intercept, β slope in a growth-rate model. Imposing equality for every g_S implies α=0, β=1.",
      "example": "Giả định assets/sales cố định: sales +10% kéo assets +10% trong mô hình.|Constant assets/sales implies +10% sales and +10% assets in the model.",
      "trap": "Một cặp quan sát bằng nhau không đủ suy hai hệ số hồi quy.|One equal pair cannot identify both regression coefficients."
    },
    {
      "id": "eqff-fcfe-formula",
      "name": "FCFE giản lược từ dự báo|Simplified forecast FCFE",
      "eq": "FCFE=NI+DA−CapEx−ΔNWC+NB",
      "vars": "NI thu nhập phổ thông; DA khấu hao; CapEx đầu tư; ΔNWC tăng vốn lưu động vận hành không tiền; NB vay ròng, cùng kỳ. Điều chỉnh khác giả định không có.|NI common income; DA depreciation; CapEx investment; ΔNWC noncash operating working-capital increase; NB net borrowing, same period. No other adjustments.",
      "example": "56,25+30−50−18+10=28,25.|56.25+30−50−18+10=28.25.",
      "trap": "Cổ tức chi phối tiền cuối nhưng không trực tiếp làm FCFE giảm.|Dividends affect closing cash but do not directly reduce FCFE."
    },
    {
      "id": "eqff-value",
      "name": "Giá từ FCFE ổn định của mô hình|Value from stable modeled FCFE",
      "eq": "P₀=frac(FCFE₁;N×(kₑ−g))",
      "vars": "P₀ mỗi cổ phần hiện tại; FCFE₁ tổng tiền sẵn kỳ tới; N số cổ phần nhất quán; kₑ suất yêu cầu; g tăng trưởng ổn định dưới kₑ; không tài sản ngoài hoạt động chưa định giá.|P₀ present per-share value; FCFE₁ total next-period capacity; N consistent shares; kₑ required return; g stable growth below kₑ; no unvalued nonoperating assets.",
      "example": "28/[10×(10%−3%)]=40.|28/[10×(10%−3%)]=40.",
      "trap": "Số forecast không tự đủ biện minh tăng trưởng ổn định hoặc suất.|Forecast numbers alone do not justify stable growth or rates."
    },
    {
      "id": "eqff-operating-growth",
      "name": "Tăng trưởng FCFF bền vững giản lược|Simplified sustainable FCFF growth",
      "eq": "g=(1−frac(FCFF;NOPAT))×frac(NOPAT;IC₀)",
      "vars": "g tăng trưởng bền vững theo giả định; FCFF tiền tự do doanh nghiệp; NOPAT hoạt động sau thuế dương; IC₀ vốn vận hành đầu kỳ dương. Cùng kỳ, return tăng thêm và cơ chế tái đầu tư ổn định.|g assumed sustainable growth; FCFF free firm cash; positive NOPAT after-tax operating income; positive IC₀ opening operating capital. Same period, stable incremental return and reinvestment economics.",
      "example": "(1−60/100)×100/1.000=4%.|(1−60/100)×100/1,000=4%.",
      "trap": "Đây là ràng buộc mô hình, không định luật; không lặp thêm return factor.|A model restriction, not a law; do not repeat the return factor."
    }
  ],
  "examples": [
    {
      "id": "eqff-integrated-case",
      "los": [
        1,
        2
      ],
      "title": "Một năm dự báo có bảng cân đối tự khớp|An integrated one-year forecast that balances",
      "facts": "Đơn vị triệu. Đầu kỳ: cash 20, AR 100, tồn 80, PPE 300; AP 60, nợ 150, equity 290. Dự báo sales 600, COGS 360 và chi hoạt động tiền 120 đều chưa gồm DA 30 được ghi riêng; lãi 15, thuế 25% trả cùng kỳ. Cuối AR 120, tồn 90, AP 72; capex 50, vay mới 20, trả gốc 10, cổ tức 10. Không biến động khác.|Millions. Opening: cash 20, AR 100, inventory 80, PPE 300; AP 60, debt 150, equity 290. Sales 600; COGS 360 and cash operating expenses 120 both exclude separately stated DA 30; interest 15, tax 25% paid in-period. Closing AR 120, inventory 90, AP 72; capex 50, new debt 20, principal 10, dividends 10. No other changes.",
      "answer": "EBIT 90; NI 56,25. NWC từ 120 lên 138, hút 18. CFO 68,25, FCFE 28,25, cash cuối 38,25. PPE 320, nợ 160, equity 336,25. Tài sản 568,25 bằng AP 72+nợ 160+equity 336,25. Lợi nhuận 56,25 lớn hơn cash tăng 18,25 vì đầu tư và phân phối; không dùng cash làm plug.|EBIT 90; NI 56.25. NWC rises 120 to 138, consuming 18. CFO 68.25, FCFE 28.25, closing cash 38.25. PPE 320, debt 160, equity 336.25. Assets 568.25 equal AP 72+debt 160+equity 336.25. NI 56.25 exceeds cash growth 18.25 because of investment and distributions; cash is not a plug."
    },
    {
      "id": "eqff-demand-case",
      "los": [
        1,
        2
      ],
      "title": "Hai kế hoạch tăng trưởng phải kiểm tra chéo|Cross-check two growth plans",
      "facts": "Một công ty bán 100 nghìn đơn vị giá 5. Dự kiến lượng +10%, giá +4%, không mix. Thị trường cùng đơn vị doanh thu từ 10 triệu tăng 5%.|A firm sells 100 thousand units at 5, forecasting volume +10% and price +4% with no mix change. Its matching revenue market grows 5% from ten million.",
      "answer": "Sales mới 572 nghìn, tăng 14,4%, không phải chính xác 14%. Share doanh thu từ 5% lên khoảng 5,4476%. Cần bằng chứng tăng share và vốn cho lượng tăng; một mô hình top-down giữ share cố định sẽ không khớp dự báo này.|New sales 572 thousand, growth 14.4%, not exactly 14%. Revenue share rises from 5% to about 5.4476%. Require share-gain evidence and funding for volume; a constant-share top-down forecast would not reconcile."
    },
    {
      "id": "eqff-value-case",
      "los": [
        3
      ],
      "title": "Lợi nhuận đẹp nhưng tái đầu tư ăn tiền|Strong income, substantial reinvestment",
      "facts": "Case riêng: FCFE1 28 triệu, 10 triệu cổ phần cố định, ke 10%, g 3% lâu dài được giả định hợp lệ, không tiền dư ngoài hoạt động. Nếu tăng đầu tư vốn lưu động lâu dài làm FCFE1 thấp hơn 7 triệu và đường tăng trưởng giữ 3%, so lại.|Separate case: FCFE1 28 million, ten million fixed shares, ke 10%, valid assumed long-run g 3%, no surplus nonoperating cash. A persistently greater working-capital requirement reduces FCFE1 by 7 million with subsequent growth still 3%.",
      "answer": "Giá cơ sở 40 mỗi cổ phần; FCFE1 còn 21 cho 30, giảm 25%. Đây là so hai giả định nhất quán về lượng tiền lâu dài, không suy một khoản đầu tư tạm thời một năm làm mất vĩnh viễn cùng số tiền hằng năm.|Base value is 40/share; FCFE1 of 21 gives 30, a 25% decline. This compares persistent cash assumptions, not a claim that one temporary year of investment repeats forever."
    },
    {
      "id": "eqff-growth-case",
      "los": [
        2,
        3
      ],
      "title": "Một forecast tăng trưởng có đủ vốn?|Is the growth forecast adequately reinvested?",
      "facts": "NOPAT 1 100, FCFF1 60, vốn vận hành đầu kỳ 1.000 trong trạng thái ổn định. Giả định incremental return bằng 10%, tái đầu tư hỗ trợ g lâu dài, WACC 9%, không tài sản ngoài hoạt động.|NOPAT 1 100, FCFF1 60, opening operating capital 1,000 in a stable state. Assume incremental return 10%, reinvestment supports long-run g, WACC 9%, no nonoperating assets.",
      "answer": "Net reinvestment 40, tỷ lệ 40%; return 10% cho g 4%. Theo giả định, EV 0=60/(9%−4%)=1.200. Không giữ cùng FCFF 60 và g 8% mà không giải thích nguồn tái đầu tư hoặc return cao hơn. Đừng cộng tiền giữ lại tương lai vào EV lần nữa.|Net reinvestment 40, rate 40%; return 10% gives g 4%. Under these assumptions EV 0=60/(9%−4%)=1,200. Keeping FCFF 60 and g 8% needs another reinvestment or return explanation. Do not add future retained cash to EV again."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "eqff-q01",
      "question": "100.000 đơn vị giá 6, cùng kỳ, không trả hàng. Doanh thu?|100,000 units at 6, same period, no returns. Sales?",
      "options": [
        "600.000|600,000",
        "100.000|100,000",
        "16.666,67|16,666.67"
      ],
      "correct": 0,
      "explanation": "Q×P=600.000.|Q×P=600,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqff-q02",
      "question": "EBIT 90, lãi 15, thuế 25%, không quyền khác. NI?|EBIT 90, interest 15, tax 25%, no other claims. NI?",
      "options": [
        "67,5|67.5",
        "56,25|56.25",
        "75|75"
      ],
      "correct": 1,
      "explanation": "(90−15)×0,75=56,25.|(90−15)×.75=56.25.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqff-q03",
      "question": "PPE đầu 300, capex 50, DA 30, không thanh lý hay FX. PPE cuối?|Opening PPE 300, capex 50, DA 30, no disposal or FX. Closing PPE?",
      "options": [
        "350|350",
        "280|280",
        "320|320"
      ],
      "correct": 2,
      "explanation": "300+50−30=320.|300+50−30=320.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqff-q04",
      "question": "NWC đầu AR 100+Inv 80−AP 60; cuối AR 120+Inv 90−AP 72. Tăng NWC?|Opening NWC AR 100+Inv 80−AP 60; closing AR 120+Inv 90−AP 72. NWC increase?",
      "options": [
        "18|18",
        "42|42",
        "−18|−18"
      ],
      "correct": 0,
      "explanation": "138−120=18 hút tiền.|138−120=18 absorbs cash.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqff-q05",
      "question": "Cash đầu 20, CFO 68,25, capex 50, vay ròng 10, cổ tức 10, không dòng khác. Cash cuối?|Opening cash 20, CFO 68.25, capex 50, net borrowing 10, dividends 10, no other flows. Closing cash?",
      "options": [
        "28,25|28.25",
        "38,25|38.25",
        "58,25|58.25"
      ],
      "correct": 1,
      "explanation": "20+68,25−50+10−10=38,25.|20+68.25−50+10−10=38.25.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqff-q06",
      "question": "Cash âm được thay bằng số dương để bảng khớp, không ghi vay thêm. Vấn đề?|Negative cash is replaced by a positive plug without funding. Problem?",
      "options": [
        "Mô hình tự tốt hơn|The model automatically improves",
        "Lợi nhuận tự tăng|Income automatically rises",
        "Che thiếu tài trợ hoặc lỗi nối báo cáo|Hides funding gaps or statement-link errors"
      ],
      "correct": 2,
      "explanation": "Phải giải nguồn vốn và hệ quả lãi, không sửa cash tùy ý.|Resolve funding and interest consequences rather than invent cash.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqff-q07",
      "question": "Lượng tăng 10%, giá tăng 4%, không mix. Doanh thu tăng chính xác?|Volume +10%, price +4%, no mix. Exact sales growth?",
      "options": [
        "14,4%|14.4%",
        "14%|14%",
        "40%|40%"
      ],
      "correct": 0,
      "explanation": "1,10×1,04−1=14,4%.|1.10×1.04−1=14.4%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqff-q08",
      "question": "Assets/sales cố định 0,5; sales mới 1.100. Assets dự báo?|Constant assets/sales .5; new sales 1,100. Forecast assets?",
      "options": [
        "500|500",
        "550|550",
        "2.200|2,200"
      ],
      "correct": 1,
      "explanation": "0,5×1.100=550 theo giả định.|.5×1,100=550 under the assumption.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqff-q09",
      "question": "Một cặp quan sát có gA=gS. Có đủ suy hồi quy α 0 β 1 không?|One observation has gA=gS. Does it establish regression α 0 β 1?",
      "options": [
        "Có luôn|Always yes",
        "Chỉ cần gS dương|Only positive gS is needed",
        "Không; một điểm không xác định cả intercept và slope|No; one point cannot identify both intercept and slope"
      ],
      "correct": 2,
      "explanation": "Đồng nhất mọi điểm là ràng buộc mô hình khác với một quan sát.|Equality throughout is a model restriction, unlike one observation.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqff-q10",
      "question": "Forecast ngân hàng cần gì thay vì bê mẫu FCFF công nghiệp?|What does a bank forecast need instead of an unmodified industrial FCFF template?",
      "options": [
        "Tín dụng, dự phòng, vốn pháp định và cơ chế tiền gửi|Credit, provisions, regulatory capital and deposit economics",
        "Chỉ doanh thu và EBITDA|Only sales and EBITDA",
        "Trừ toàn tiền gửi khỏi mọi định giá equity|Subtract all deposits from every equity valuation"
      ],
      "correct": 0,
      "explanation": "Đặc điểm hoạt động và tài trợ khác nhau.|Operating and financing economics differ.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqff-q11",
      "question": "Đầu tư nhà máy ba năm trước vận hành nên phản ánh thế nào?|A plant takes three years of investment before operations. Appropriate treatment?",
      "options": [
        "Tăng doanh thu ngay, bỏ capex|Raise sales immediately and omit capex",
        "Lịch capex, công suất, khấu hao và nguồn vốn theo thời điểm|Time capex, capacity, depreciation and funding",
        "Chỉ đổi giá mục tiêu|Only change the target price"
      ],
      "correct": 1,
      "explanation": "Phải nối dự án với báo cáo và thời điểm tạo tiền.|Connect the project to statements and cash timing.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqff-q12",
      "question": "Doanh nghiệp tăng 30%, ngành tăng 5%, cùng phạm vi. Giả định ngầm nào cần kiểm tra?|Company growth 30%, industry 5%, matched scope. Which implicit assumption needs checking?",
      "options": [
        "Share không đổi chắc chắn|Share certainly stays constant",
        "Thuế tự giảm|Taxes automatically fall",
        "Thị phần tăng hoặc khác driver cần chứng minh|Share gains or other drivers requiring evidence"
      ],
      "correct": 2,
      "explanation": "Top-down giúp phản biện bottom-up.|Top-down challenges bottom-up.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqff-q13",
      "question": "NI 56,25, DA 30, capex 50, ΔNWC 18, NB 10. FCFE?|NI 56.25, DA 30, capex 50, ΔNWC 18, NB 10. FCFE?",
      "options": [
        "28,25|28.25",
        "56,25|56.25",
        "8,25|8.25"
      ],
      "correct": 0,
      "explanation": "56,25+30−50−18+10=28,25.|56.25+30−50−18+10=28.25.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "eqff-q14",
      "question": "FCFE1 28, N 10, ke 10%, g 3%, không tài sản điều chỉnh. Giá mỗi cổ phần?|FCFE1 28, N 10, ke 10%, g 3%, no asset adjustments. Per-share value?",
      "options": [
        "400|400",
        "40|40",
        "28|28"
      ],
      "correct": 1,
      "explanation": "28/(0,07×10)=40.|28/(.07×10)=40.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "eqff-q15",
      "question": "FCFE1 còn 21, N 10, ke 10%, g 3% bền vững, không điều chỉnh khác. Giá?|FCFE1 falls to 21, N 10, ke 10%, stable g 3%, no other adjustments. Value?",
      "options": [
        "40|40",
        "21|21",
        "30|30"
      ],
      "correct": 2,
      "explanation": "21/(0,07×10)=30.|21/(.07×10)=30.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "eqff-q16",
      "question": "Kịch bản đầu tư thêm tạm thời một năm có nên mặc định giảm FCFE mãi mãi không?|Should one temporary investment year automatically reduce FCFE forever?",
      "options": [
        "Không; mô hình phải đúng thời gian và tính kéo dài|No; model timing and persistence correctly",
        "Có vì mọi capex là vĩnh viễn|Yes because all capex is perpetual",
        "Có nếu capex lớn|Yes if capex is large"
      ],
      "correct": 0,
      "explanation": "Phân biệt cú sốc nhất thời và đổi trạng thái bền vững.|Distinguish temporary shocks from persistent state changes.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqff-q17",
      "question": "Giá trị nhạy nhất với g dài hạn. Báo cáo nên làm gì?|Value is most sensitive to long-run g. What should the report do?",
      "options": [
        "Chỉ đưa một con số đẹp|Present only one attractive number",
        "Trình dải, lý do g và nhu cầu tái đầu tư tương ứng|Show ranges, support for g and matching reinvestment",
        "Giấu terminal value|Hide terminal value"
      ],
      "correct": 1,
      "explanation": "Minh bạch giả định giúp phản biện.|Transparent assumptions support challenge.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqff-q18",
      "question": "FCFE đã bao gồm tiền tương lai sẵn phân phối. Cộng thêm đúng tiền giữ lại từ các kỳ đó vào giá trị hiện tại có rủi ro gì?|FCFE already includes future available cash. Adding the same retained future cash again risks what?",
      "options": [
        "Không có vì cash luôn cộng|None because cash is always added",
        "Chỉ đổi thuế suất|Only changes taxes",
        "Đếm hai lần dòng tiền|Double-counting cash"
      ],
      "correct": 2,
      "explanation": "Chỉ cộng tài sản ngoài hoạt động chưa có trong mô hình theo cùng ngày.|Add only excluded nonoperating assets on a consistent date.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqff-q19",
      "question": "NOPAT 100, FCFF 60, vốn đầu kỳ 1.000, giả định tăng trưởng ổn định phù hợp. g theo tái đầu tư?|NOPAT 100, FCFF 60, opening capital 1,000, valid stable-growth assumptions. Reinvestment-implied g?",
      "options": [
        "4%|4%",
        "10%|10%",
        "40%|40%"
      ],
      "correct": 0,
      "explanation": "Tỷ lệ 40% nhân return 10% bằng 4%, không nhân return lặp.|40% reinvestment times 10% return gives 4%, without a repeated return factor.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "eqff-q20",
      "question": "FCFF1 60, WACC 9%, g 4% bền vững, không tài sản khác. EV 0?|FCFF1 60, WACC 9%, stable g 4%, no other assets. EV 0?",
      "options": [
        "600|600",
        "1.200|1,200",
        "1.500|1,500"
      ],
      "correct": 1,
      "explanation": "60/(0,09−0,04)=1.200.|60/(.09−.04)=1,200.",
      "type": "numerical"
    }
  ],
  "recall": "Vì sao forecast có lợi nhuận vẫn cần bảng tiền mặt và kiểm tra cân đối?|Why does a profitable forecast still need cash and balance-sheet checks?",
  "recallAnswer": "Bán chịu, tồn kho, capex, nợ và phân phối làm tiền khác lợi nhuận; kiểm tra nối báo cáo giúp phát hiện nhu cầu tài trợ và giả định thiếu.|Receivables, inventory, capex, debt and distributions separate cash from profit; statement reconciliation reveals financing needs and missing assumptions."
});})();
