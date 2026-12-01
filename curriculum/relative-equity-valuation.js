/* Original bilingual instruction; current December 2026 CFA 2027 errata cross-check. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "relative-equity-valuation",
  "batch": 44,
  "pdfPage": 16,
  "moduleTitle": "Relative Value Equity Valuation Approaches",
  "title": "Định giá tương đối và các bội số|Relative Value Equity Valuation Approaches",
  "lead": "Một bội số thấp chỉ là điểm bắt đầu: giải thích nhà đầu tư đang trả cho dòng lợi ích nào, kỳ nào và những khác biệt nào cần điều chỉnh.|A low multiple is only a starting point: explain the claim being priced, the metric period and the differences requiring adjustment.",
  "refs": [
    [
      "CFA · Market-Based Valuation (2026 Level II supplementary mechanics)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples"
    ],
    [
      "CFA · Equity Valuation: Concepts and Basic Tools (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
    ]
  ],
  "outcomes": [
    "Phân biệt suy giá trị từ công ty so sánh và từ các yếu tố nền tảng dự báo.|Distinguish valuation using comparables from valuation using forecast fundamentals.",
    "Tính bội số theo giá và enterprise value, rồi kiểm tra tính phù hợp.|Compute price and enterprise-value multiples and test their suitability.",
    "Xây nhóm so sánh theo ngành và động lực lợi suất có bằng chứng.|Build peer groups using industry and evidenced return drivers.",
    "Khớp kỳ lịch sử, hiện tại và dự báo khi áp dụng bội số.|Match historical, current and forecast periods when applying multiples."
  ],
  "losLinks": [
    [
      [
        "eqrv-comparable",
        "eqrv-justified",
        "eqrv-forward-ev-concept"
      ],
      [
        "eqrv-justified-pe",
        "eqrv-fcff-ebitda",
        "eqrv-fundamental-ev"
      ]
    ],
    [
      [
        "eqrv-pe",
        "eqrv-ev",
        "eqrv-negative",
        "eqrv-forward-ev-concept"
      ],
      [
        "eqrv-pe-formula",
        "eqrv-pb",
        "eqrv-ps",
        "eqrv-ev-ebitda",
        "eqrv-bridge",
        "eqrv-fcff-ebitda",
        "eqrv-fundamental-ev"
      ]
    ],
    [
      [
        "eqrv-peer",
        "eqrv-beta"
      ],
      [
        "eqrv-beta-formula"
      ]
    ],
    [
      [
        "eqrv-forward",
        "eqrv-normalize",
        "eqrv-forward-ev-concept"
      ],
      [
        "eqrv-implied-price",
        "eqrv-normal-earnings",
        "eqrv-fcff-ebitda",
        "eqrv-fundamental-ev"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "eqrv-process",
      "title": "1. Hai câu hỏi khác nhau sau cùng một P/E|1. Two questions behind the same P/E",
      "text": "Phương pháp công ty so sánh hỏi thị trường đang trả bao nhiêu cho một đơn vị lợi nhuận, tài sản hoặc doanh thu của những doanh nghiệp đủ tương đồng. Phương pháp yếu tố nền tảng dự báo suy bội số từ khả năng phân phối, tăng trưởng và rủi ro, chẳng hạn chia công thức Gordon cho EPS kỳ tới. Một bên dùng giá của peers làm đầu vào, một bên dùng giả định kinh tế. Cả hai đều có thể sai: cả nhóm bị định giá quá cao hoặc dự báo của bạn quá lạc quan. Không gọi bội số trung vị là giá trị nội tại đã được chứng minh.|Comparables ask what the market pays for earnings, assets or sales of sufficiently similar businesses. Forecast-fundamental methods derive multiples from payout capacity, growth and risk, for example by dividing Gordon value by next-period EPS. One uses peer prices as inputs; the other uses economic assumptions. Either can fail through peer-wide mispricing or optimistic forecasts. A median observed multiple is not proven intrinsic value."
    },
    {
      "los": [
        1
      ],
      "id": "eqrv-fundamentals",
      "title": "2. Giải thích một bội số bằng kinh tế|2. Explain a multiple through economics",
      "text": "Trong mô hình Gordon ổn định, forward P/E bằng payout ratio chia cho ke trừ g. Payout cao làm tăng tiền phân phối ngay khi các giả định khác giữ nguyên, nhưng không thể tùy ý tăng payout mà vẫn giữ g nếu tăng trưởng cần tái đầu tư. Rủi ro cao hơn làm tăng ke và thường giảm bội số; tăng trưởng có chất lượng có thể hỗ trợ bội số cao hơn. Quan hệ này chỉ có ích khi g thấp hơn ke, EPS và cổ tức có cơ sở dương phù hợp và trạng thái ổn định đủ hợp lý. Đây là công cụ phản biện, không giấy phép gán mọi công ty một P/E theo công thức.|In stable Gordon valuation, forward P/E is payout ratio divided by ke minus g. A larger payout distributes more now holding other inputs fixed, but cannot be raised arbitrarily while retaining growth if growth needs investment. Higher risk raises ke and ordinarily reduces the multiple; valuable growth can support a higher one. The relation requires g below ke, meaningful positive EPS and dividends, and a plausible stable state. It is a diagnostic rather than a universal P/E assignment rule."
    },
    {
      "los": [
        1,
        2,
        4
      ],
      "id": "eqrv-forward-ev",
      "title": "3. EV/EBITDA nền tảng và đầu vào kỳ tới|3. Fundamental EV/EBITDA and next-period inputs",
      "text": "Đính chính 23/11/2026 trong thông báo tháng 12 làm rõ EV hiện tại dùng FCFF kỳ tới và EBITDA, khấu hao, thuế, capex, vốn lưu động của cùng kỳ tới. Từ EBITDA, nhân (1−T), chỉ cộng DA nhân T rồi trừ capex và ΔNWC; không cộng toàn DA lần nữa sau khi đã bắt đầu từ EBITDA. Chia FCFF1 cho EBITDA 1 và cho khoảng WACC−g sẽ ra multiple nền tảng forward. Multiple so với EBITDA 0 có cơ sở khác; nếu muốn đổi phải tăng EBITDA nhất quán, không dùng lẫn chỉ số thời gian.|The 23 November 2026 correction in the December notice clarifies that current EV uses next-period FCFF and matching next-period EBITDA, depreciation, tax, capex and working capital. Starting from EBITDA, multiply by (1−T), add only DA times T and subtract capex and NWC investment; do not add full DA again. Divide FCFF1 by EBITDA 1 and the WACC−g gap to obtain the fundamental forward multiple. A multiple over EBITDA 0 has a different basis; convert with consistent growth rather than mix time indices."
    },
    {
      "los": [
        2
      ],
      "id": "eqrv-equity-metrics",
      "title": "4. P/E, P/B, P/S và P/CF mua quyền gì?|4. What do P/E, P/B, P/S and P/CF price?",
      "text": "P/E ghép giá cổ phần với thu nhập thuộc đúng cổ đông phổ thông; EPS có thể cơ bản hoặc pha loãng nên cần nói rõ. P/B dùng book value cùng quyền; hữu ích hơn khi giá trị kế toán có ý nghĩa kinh tế và cần xem ROE, rủi ro, tài sản vô hình. P/S vẫn tính được khi lỗ nhưng doanh thu không tự thuộc về cổ đông: nợ, chi phí và nhu cầu vốn còn đứng trước. P/CF phụ thuộc định nghĩa cash flow đang dùng, không có một mẫu số CF duy nhất. So công ty có mức nợ và biên khác nhau bằng P/S mà không điều chỉnh có thể gây sai lệch lớn.|P/E pairs share price with earnings attributable to the relevant common holders; specify basic or diluted EPS. P/B uses matching book equity and is more informative when accounting values have economic meaning, alongside ROE, risk and intangibles. P/S can remain calculable during losses, but sales do not all belong to shareholders: debt, costs and capital needs matter. P/CF depends on the chosen cash-flow definition; no single universal CF denominator exists. Comparing different margins and leverage through P/S without adjustment can mislead."
    },
    {
      "los": [
        2
      ],
      "id": "eqrv-enterprise",
      "title": "5. EV/EBITDA không phải một máy xóa mọi khác biệt|5. EV/EBITDA does not erase every difference",
      "text": "Enterprise multiple ghép giá trị hoạt động trước phân chia tài trợ với kết quả cùng phạm vi. EBITDA hợp nhất gồm toàn bộ hoạt động công ty con thì EV cần xử lý lợi ích không kiểm soát phù hợp. EBITDA bỏ khấu hao nhưng không biến capex bảo trì thành miễn phí; doanh nghiệp phải thay máy nhiều có thể tạo ra dòng tiền tự do thấp hơn công ty ít tài sản dù cùng EBITDA. Thuê tài sản, vốn hóa chi phí, thuế, nợ và tiền ngoài hoạt động cần cơ sở nhất quán. EV/Sales cũng cần giải thích biên và vốn quay vòng, không đơn giản chọn multiple cao vì doanh thu lớn.|An enterprise multiple pairs pre-financing operating value with a matching operating metric. Consolidated EBITDA can require matching noncontrolling claims in EV. Excluding depreciation does not make maintenance capex free: a replacement-intensive business can generate less cash than an asset-light firm with the same EBITDA. Leases, capitalization, taxes, debt and nonoperating cash need consistency. EV/Sales also requires margin and capital-turnover analysis rather than a high multiple merely because sales are large."
    },
    {
      "los": [
        2,
        4
      ],
      "id": "eqrv-normalize-section",
      "title": "6. Mẫu số âm, một lần và chu kỳ|6. Negative, nonrecurring and cyclical denominators",
      "text": "EPS âm làm P/E âm có thể tính số học nhưng thường không có ý nghĩa xếp hạng rẻ theo thứ tự nhỏ hơn. Thu nhập gần không tạo bội số cực lớn; đỉnh chu kỳ tạo P/E thấp đúng khi lợi nhuận có thể sắp giảm. Chuẩn hóa bắt đầu từ giải thích khoản nào không lặp lại và bằng chứng, rồi điều chỉnh sau thuế trên cùng số cổ phần. Không xóa mọi chi phí khó chịu dưới nhãn one-off nếu công ty liên tục có khoản tương tự. Dùng cả số báo cáo và số điều chỉnh, lưu cầu nối và kiểm tra lại dòng tiền.|Negative EPS produces an arithmetically negative P/E but ordinarily not a meaningful cheaper-is-lower ranking. Near-zero income creates extreme multiples; peak-cycle profits can produce low P/E just before decline. Normalization needs reasons and evidence, then after-tax adjustments over consistent shares. Do not remove every inconvenient cost as one-off when similar charges recur. Show reported and adjusted figures, retain the bridge and verify cash generation."
    },
    {
      "los": [
        3
      ],
      "id": "eqrv-peer-section",
      "title": "7. Nhóm so sánh là một lập luận có thể kiểm tra|7. A peer group is a testable argument",
      "text": "Bắt đầu cùng nhu cầu khách hàng và mô hình kiếm tiền, sau đó so tăng trưởng, biên, tỷ suất trên vốn, đòn bẩy, địa lý, quy mô và chất lượng quản trị. Phân loại ngành là điểm xuất phát; công ty nền tảng chỉ ghi phí ròng không so doanh thu thô trực tiếp với retailer sở hữu hàng. Có thể dùng nhiều nhóm và dải kết quả khi không có peer hoàn hảo, thay vì nới nhóm chỉ để tăng số lượng. Đặt tiêu chí trước khi thấy giá trị đầu ra để giảm cherry-picking. Giải thích vì sao loại một công ty chứ không chỉ báo trung vị của nhóm còn lại.|Begin with customer needs and business economics, then compare growth, margins, capital returns, leverage, geography, scale and governance. Industry classification is a starting point; a net-fee platform is not directly sales-comparable with an inventory-owning retailer. Use several justified groups and ranges when no perfect peer exists rather than add names merely for sample size. Set criteria before viewing the valuation output to reduce cherry-picking. Explain exclusions rather than only report the remaining median."
    },
    {
      "los": [
        3
      ],
      "id": "eqrv-beta-section",
      "title": "8. Rủi ro so sánh: beta khác tương quan|8. Comparable risk: beta differs from correlation",
      "text": "Đính chính 26/10/2026 nêu beta bằng tương quan với thị trường nhân tỷ lệ độ lệch chuẩn cổ phiếu trên thị trường. Tương quan 0,6 và biến động cổ phiếu gấp đôi thị trường cho beta 1,2, không phải 0,6. Beta là một góc rủi ro hệ thống trong mô hình, không thay đánh giá thanh khoản, đòn bẩy, dòng tiền và mức độ thông tin. Khi dùng làm căn cứ peer hoặc ke, giữ cùng benchmark, cửa sổ ước lượng, tần suất và cơ sở tiền tệ; beta quá khứ có thể thay khi mô hình kinh doanh hoặc nợ thay đổi.|The 26 October 2026 correction defines beta as market correlation times stock volatility divided by market volatility. Correlation .6 with twice market volatility gives beta 1.2, not .6. Beta is one modeled systematic-risk dimension, not a substitute for liquidity, leverage, cash and information analysis. For peers or ke, match benchmark, estimation window, frequency and currency; historical beta can change with the business or financing."
    },
    {
      "los": [
        4
      ],
      "id": "eqrv-period",
      "title": "9. Trailing, forward và ngày định giá|9. Trailing, forward and valuation dates",
      "text": "Trailing P/E thường lấy giá hiện tại chia EPS 12 tháng đã qua; forward P/E lấy cùng giá chia EPS kỳ dự báo được nêu rõ. Giá hiện tại chia EPS năm sau không tự là giá mục tiêu năm sau. Nếu áp multiple tại thời điểm tương lai để ra target price, cần nêu kỳ lợi nhuận phía sau target và phân phối tới lúc đó, rồi chiết khấu khi cần so giá trị hôm nay. Năm tài chính khác nhau cần calendarization hoặc kỳ 12 tháng cùng cơ sở. Không ghép multiple trailing của peer với EPS forward của mục tiêu mà gọi đó là phép so ngang hàng.|Trailing P/E commonly divides today’s price by the past twelve months’ EPS; forward P/E uses the same price and a specified forecast period. Today’s price over next-year EPS is not automatically a next-year target price. A future-dated multiple target requires its earnings period and interim distributions, with discounting for comparison to present value. Different fiscal years need calendarization or a common twelve-month basis. Do not pair peer trailing multiples with target forward EPS as though periods matched."
    },
    {
      "los": [
        1,
        2,
        3,
        4
      ],
      "id": "eqrv-apply",
      "title": "10. Quy trình áp dụng và kết luận|10. Application and conclusion",
      "text": "Xác định quyền cần định giá và kỳ, chọn chỉ tiêu, chuẩn hóa dữ liệu, lập nhóm theo tiêu chí, rồi tính một dải multiple hợp lý. Nhân chỉ tiêu của công ty mục tiêu đúng đơn vị; nếu ra EV thì qua cầu nối mới tới phổ thông và mỗi cổ phần. Kiểm tra ngược bằng nền tảng dự báo: mức giá này đòi hỏi tăng trưởng, payout hoặc biên nào? Báo kết quả kèm dữ liệu bị thiếu và điều kiện khiến peer không còn phù hợp. Bội số là cách nén giả định; viết rõ giả định giúp người khác phản biện.|Specify claim and period, choose a metric, normalize data, build a rule-based peer set and derive a reasoned multiple range. Apply it to the target’s metric with matching units; an EV output needs a bridge before common per-share value. Reverse-check against fundamentals: what growth, payout or margin does the price require? Report missing information and conditions that undermine comparability. Multiples compress assumptions; making them explicit permits challenge."
    }
  ],
  "concepts": [
    {
      "id": "eqrv-comparable",
      "title": "Phương pháp công ty so sánh|Method of comparables",
      "preview": "Suy giá trị từ giá các quyền đủ tương đồng.|Infer value from prices of comparable claims.",
      "text": "Đòi hỏi giải thích vì sao các công ty và thước đo có thể so. Giá nhóm có thể sai cùng chiều.|Requires reasons for company and metric comparability. The entire group can be mispriced.",
      "example": "Peer forward P/E 12 nhân EPS1 2 tạo giá trị chỉ báo 24.|Peer forward P/E 12 times EPS1 2 indicates 24.",
      "aliases": [
        "phương pháp công ty so sánh",
        "comparables"
      ],
      "related": []
    },
    {
      "id": "eqrv-justified",
      "title": "Bội số theo yếu tố nền tảng|Fundamentals-justified multiple",
      "preview": "Bội số suy từ giả định kinh tế của mô hình.|A multiple derived from economic model assumptions.",
      "text": "Khác trung vị quan sát từ peers. Tăng payout và giữ g cần nguồn vốn nhất quán.|Different from an observed peer median. Higher payout and unchanged growth need consistent funding.",
      "example": "Payout 60%, ke 10%, g 4% cho forward P/E 10.|Payout 60%, ke 10%, g 4% imply forward P/E 10.",
      "aliases": [
        "yếu tố nền tảng dự báo",
        "forecast fundamentals",
        "justified multiple"
      ],
      "related": []
    },
    {
      "id": "eqrv-pe",
      "title": "Bội số P/E|Price-to-earnings multiple",
      "preview": "Giá cổ phần trên thu nhập mỗi cổ phần tương ứng.|Share price over matching earnings per share.",
      "text": "Thu nhập thuộc cổ đông và kỳ số liệu phải rõ. Không xếp P/E âm là rẻ nhất.|Specify attributable income and earnings period. Do not rank negative P/E as cheapest.",
      "example": "Giá 30, EPS 2 cho P/E 15.|Price 30, EPS 2 give P/E 15.",
      "aliases": [
        "P/E",
        "price-to-earnings"
      ],
      "related": []
    },
    {
      "id": "eqrv-ev",
      "title": "Bội số giá trị doanh nghiệp|Enterprise-value multiple",
      "preview": "EV trên chỉ tiêu hoạt động cùng phạm vi.|EV over a matched operating metric.",
      "text": "Không ghép EV với thu nhập đã sau chi phí nợ một cách tùy tiện. EBITDA không phải dòng tiền tự do.|Do not casually pair EV with after-debt income. EBITDA is not free cash flow.",
      "example": "EV 240, EBITDA 30 cho 8 lần.|EV 240, EBITDA 30 give 8 times.",
      "aliases": [
        "enterprise multiple",
        "EV/EBITDA"
      ],
      "related": []
    },
    {
      "id": "eqrv-negative",
      "title": "Mẫu số âm hoặc gần không|Negative or near-zero denominator",
      "preview": "Có thể làm bội số mất khả năng diễn giải thông thường.|Can undermine a multiple’s conventional interpretation.",
      "text": "Chu kỳ và khoản một lần có thể bóp méo thứ hạng. Thử chỉ tiêu khác và dự báo khả năng phục hồi.|Cycles and unusual items can distort rankings. Use other metrics and forecast recovery.",
      "example": "EPS −1 cho P/E −20 ở giá 20, chưa nói rẻ hơn P/E 10.|EPS −1 at price 20 yields P/E −20, not proof of cheapness versus 10.",
      "aliases": [
        "EPS âm",
        "negative EPS"
      ],
      "related": []
    },
    {
      "id": "eqrv-peer",
      "title": "Nhóm so sánh|Peer group",
      "preview": "Các doanh nghiệp phù hợp mục đích so sánh cụ thể.|Companies suitable for a specific comparison.",
      "text": "Ngành, tăng trưởng, rủi ro và nhu cầu vốn cùng quan trọng. Không chọn nhóm sau khi đã chọn giá mục tiêu.|Industry, growth, risk and capital needs all matter. Do not choose peers after choosing the desired price.",
      "example": "Hai retailer cùng ngành nhưng một bên đi thuê toàn bộ cần điều chỉnh.|Two retailers in one industry may need lease adjustments.",
      "aliases": [
        "nhóm so sánh",
        "peer group"
      ],
      "related": []
    },
    {
      "id": "eqrv-beta",
      "title": "Beta dùng khi so rủi ro|Beta in risk comparison",
      "preview": "Độ nhạy hệ thống, không phải riêng tương quan.|Systematic sensitivity, not correlation alone.",
      "text": "Bằng tương quan nhân tỷ lệ biến động trên cùng cơ sở. Không giới hạn beta trong khoảng −1 tới 1.|Equals correlation times the volatility ratio on matched data. Beta is not bounded between −1 and 1.",
      "example": "0,6×30%/15%=1,2.|.6×30%/15%=1.2.",
      "aliases": [
        "beta",
        "β"
      ],
      "related": []
    },
    {
      "id": "eqrv-forward",
      "title": "Trailing và forward|Trailing versus forward",
      "preview": "Chọn kỳ lịch sử hay dự báo cho mẫu số.|Historical versus forecast denominator periods.",
      "text": "Cùng giá hiện tại có thể cho hai P/E khác nhau. Không trộn kỳ của peers và mục tiêu.|One current price can produce different P/Es. Do not mix peer and target periods.",
      "example": "Giá 30, EPS cũ 2, EPS tới 3: 15 lần và 10 lần.|Price 30, past EPS 2 and next EPS 3 imply 15 and 10 times.",
      "aliases": [
        "trailing",
        "forward P/E"
      ],
      "related": []
    },
    {
      "id": "eqrv-normalize",
      "title": "Chuẩn hóa thu nhập|Earnings normalization",
      "preview": "Điều chỉnh theo cơ sở lợi nhuận kinh tế đại diện có bằng chứng.|Evidence-based adjustment toward representative earnings.",
      "text": "Giữ cầu nối báo cáo tới điều chỉnh và xử lý thuế. Không loại chi phí lặp lại chỉ vì tên tái cấu trúc.|Retain reported-to-adjusted reconciliation and tax effects. Do not exclude recurring charges merely labeled restructuring.",
      "example": "NI 14 gồm lãi một lần sau thuế 4: NI chuẩn hóa 10.|NI 14 includes after-tax one-off gain 4: normalized NI 10.",
      "aliases": [
        "chuẩn hóa",
        "normalization"
      ],
      "related": []
    },
    {
      "id": "eqrv-forward-ev-concept",
      "title": "EV/EBITDA theo nền tảng forward|Forward fundamental EV/EBITDA",
      "preview": "Giá trị hiện tại trên EBITDA kỳ tới cùng cơ sở.|Current enterprise value over matched next-period EBITDA.",
      "text": "Suy từ FCFF1/EBITDA 1 chia WACC−g trong trạng thái tăng trưởng phù hợp. Bắt đầu từ EBITDA chỉ cộng tax shield DA×T.|Derived from FCFF1/EBITDA 1 divided by WACC−g under suitable growth assumptions. Starting from EBITDA adds only the DA×T tax shield.",
      "example": "EBITDA 1 100, FCFF1 45, gap 8% cho multiple 5,625.|EBITDA 1 100, FCFF1 45, gap 8% imply multiple 5.625.",
      "aliases": [
        "EV/EBITDA nền tảng",
        "fundamental forward multiple"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "eqrv-justified-pe",
      "name": "Forward P/E theo Gordon ổn định|Stable-Gordon forward P/E",
      "eq": "frac(P₀;EPS₁)=frac(p;kₑ−g)",
      "vars": "P₀ giá trị mô hình hôm nay; EPS₁ thu nhập mỗi cổ phần kỳ tới; p payout; kₑ chi phí vốn chủ; g tăng trưởng cùng kỳ thấp hơn kₑ. Giả định trạng thái ổn định.|P₀ modeled current value; EPS₁ next-period EPS; p payout; kₑ equity cost; g matched growth below kₑ. Assumes a stable state.",
      "example": "0,6/(0,10−0,04)=10 lần.|.6/(.10−.04)=10 times.",
      "trap": "Payout và g phải cùng thỏa nhu cầu tái đầu tư.|Payout and g must jointly support reinvestment."
    },
    {
      "id": "eqrv-pe-formula",
      "name": "P/E cùng cơ sở|Matched-basis P/E",
      "eq": "PE=frac(P;EPS)",
      "vars": "PE bội số; P giá mỗi cổ phần; EPS thu nhập trên cùng quyền và đơn vị cổ phần, kỳ nêu rõ.|PE multiple; P share price; EPS matching-claim, matching-share-unit earnings for a stated period.",
      "example": "30/2=15 lần.|30/2=15 times.",
      "trap": "EPS âm hoặc gần không cần diễn giải khác.|Negative or near-zero EPS needs different interpretation."
    },
    {
      "id": "eqrv-pb",
      "name": "P/B|Price to book",
      "eq": "PB=frac(P;BPS)",
      "vars": "PB bội số; P giá; BPS vốn chủ thuộc phổ thông mỗi cổ phần cùng cơ sở.|PB multiple; P price; BPS matching common book equity per share.",
      "example": "30/10=3 lần.|30/10=3 times.",
      "trap": "Cần kiểm tra chất lượng và dấu của book equity.|Assess book equity quality and sign."
    },
    {
      "id": "eqrv-ps",
      "name": "P/S|Price to sales",
      "eq": "PS=frac(M;S)",
      "vars": "PS bội số; M vốn hóa phổ thông; S doanh thu năm cùng phạm vi; bằng P/SPS nếu số cổ phần nhất quán.|PS multiple; M common capitalization; S same-perimeter annual sales; equals P/SPS with consistent shares.",
      "example": "M=300, S=600: PS=0,5.|M=300, S=600: PS=.5.",
      "trap": "Đòn bẩy và biên khác nhau có thể làm P/S thiếu so sánh.|Different leverage and margins can impair comparability."
    },
    {
      "id": "eqrv-ev-ebitda",
      "name": "EV/EBITDA|EV to EBITDA",
      "eq": "m=frac(EV;EBITDA)",
      "vars": "m bội số; EV giá trị hoạt động; EBITDA kết quả trước lãi, thuế, khấu hao cùng phạm vi và kỳ.|m multiple; EV operating enterprise value; EBITDA matching-perimeter, stated-period earnings before interest, tax, depreciation and amortization.",
      "example": "240/30=8 lần.|240/30=8 times.",
      "trap": "Chưa trừ tái đầu tư, vốn lưu động và thuế tiền.|Does not deduct reinvestment, working capital or cash taxes."
    },
    {
      "id": "eqrv-bridge",
      "name": "Từ multiple EV về phổ thông|From multiple EV to common equity",
      "eq": "Vₑ=m×X−D−Pᵣ−NCI+C_x",
      "vars": "Vₑ giá trị phổ thông; m multiple EV; X chỉ tiêu hoạt động; D nợ, Pᵣ ưu đãi, NCI quyền không kiểm soát; C_x tiền dư đã loại khỏi X và EV; không quyền khác.|Vₑ common value; m EV multiple; X operating metric; D debt, Pᵣ preferred, NCI noncontrolling claims; C_x surplus cash excluded from operating valuation; no other claims.",
      "example": "8×30−50−10−5+15=190.|8×30−50−10−5+15=190.",
      "trap": "Mỗi cổ phần còn phải chia số cổ phần phù hợp.|Divide by appropriate shares for per-share value."
    },
    {
      "id": "eqrv-beta-formula",
      "name": "Beta và tương quan|Beta and correlation",
      "eq": "β=ρ×frac(σᵢ;σₘ)",
      "vars": "β beta; ρ tương quan cổ phiếu/thị trường; σᵢ,σₘ độ lệch chuẩn lợi suất cùng cửa sổ và kỳ; σₘ>0.|β beta; ρ stock-market correlation; σᵢ,σₘ matched-window, matched-frequency return standard deviations; σₘ>0.",
      "example": "0,6×30%/15%=1,2.|.6×30%/15%=1.2.",
      "trap": "Tương quan riêng 0,6 không phải beta 1,2.|Correlation .6 alone is not beta 1.2."
    },
    {
      "id": "eqrv-implied-price",
      "name": "Giá chỉ báo từ multiple theo giá|Price indicated by a price multiple",
      "eq": "P*=m×EPS",
      "vars": "P* giá chỉ báo; m P/E cùng kỳ; EPS lợi nhuận mỗi cổ phần mục tiêu cùng cơ sở.|P* indicated price; m matched-period P/E; EPS target earnings per share on a consistent basis.",
      "example": "12×2=24.|12×2=24.",
      "trap": "Nếu m là forward, EPS cũng phải đúng kỳ forward.|If m is forward, EPS must match that forward period."
    },
    {
      "id": "eqrv-normal-earnings",
      "name": "EPS điều chỉnh đơn giản|Simplified adjusted EPS",
      "eq": "EPSₐ=frac(NI−G;N)",
      "vars": "EPSₐ EPS điều chỉnh; NI thu nhập thuộc phổ thông; G lãi một lần sau thuế cần loại; N số cổ phần bình quân nhất quán, không đổi trong ví dụ.|EPSₐ adjusted EPS; NI common income; G excluded after-tax one-off gain; N consistent weighted-average shares, constant in the example.",
      "example": "(14−4)/5=2.|(14−4)/5=2.",
      "trap": "Điều chỉnh chi phí hoặc thuế phức tạp cần cầu nối riêng.|Complex expense and tax adjustments need a separate bridge."
    },
    {
      "id": "eqrv-fcff-ebitda",
      "name": "FCFF kỳ tới từ EBITDA|Next-period FCFF from EBITDA",
      "eq": "FCFF₁=EBITDA₁×(1−T₁)+DA₁×T₁−CapEx₁−ΔNWC₁",
      "vars": "FCFF₁ tiền tự do doanh nghiệp; EBITDA₁ trước lãi, thuế và khấu hao; T₁ thuế hoạt động; DA₁ khấu hao; CapEx₁ đầu tư; ΔNWC₁ tăng vốn vận hành không tiền; tất cả kỳ tới, không điều chỉnh khác.|FCFF₁ free firm cash; EBITDA₁ before interest, tax and depreciation; T₁ operating tax; DA₁ depreciation; CapEx₁ investment; ΔNWC₁ noncash operating-capital investment; all next period, no other adjustments.",
      "example": "100×75%+20×25%−25−10=45.|100×75%+20×25%−25−10=45.",
      "trap": "Tương đương EBIT(1−T)+DA; không cộng full DA vào EBITDA sau thuế.|Equivalent to EBIT(1−T)+DA; do not add full DA to after-tax EBITDA."
    },
    {
      "id": "eqrv-fundamental-ev",
      "name": "EV/EBITDA₁ nền tảng|Fundamental EV/EBITDA₁",
      "eq": "frac(EV₀;EBITDA₁)=frac((1−T₁)+frac(DA₁×T₁;EBITDA₁)−frac(CapEx₁;EBITDA₁)−frac(ΔNWC₁;EBITDA₁);WACC−g)",
      "vars": "EV₀ giá trị hoạt động hôm nay; EBITDA₁ dương kỳ tới; DA₁,T₁,CapEx₁,ΔNWC₁ cùng kỳ; WACC chi phí vốn; g tăng FCFF ổn định thấp hơn WACC, không tài sản ngoài hoạt động.|EV₀ current operating value; positive next-period EBITDA₁; matching DA₁,T₁,CapEx₁,ΔNWC₁; WACC capital cost; g stable FCFF growth below WACC, excluding nonoperating assets.",
      "example": "FCFF₁ 45/EBITDA₁ 100/(10%−2%)=5,625 lần.|FCFF₁ 45/EBITDA₁ 100/(10%−2%)=5.625 times.",
      "trap": "Không ghép EV₀ với EBITDA₀ mà gọi cùng multiple forward.|Do not pair EV₀ with EBITDA₀ and call it the same forward multiple."
    }
  ],
  "examples": [
    {
      "id": "eqrv-peer-case",
      "los": [
        1,
        2
      ],
      "title": "Hai cách tìm cùng một giá chỉ báo|Two routes to an indicated value",
      "facts": "EPS1 mục tiêu 2. Nhóm peer phù hợp có forward P/E 10. Dự báo nền tảng ổn định có payout 60%, ke 10%, g 4%, phù hợp nhu cầu vốn. Không ưu đãi hay khác quyền.|Target EPS1 is 2. Suitable peers trade at forward P/E 10. Stable fundamentals assume 60% payout, ke 10%, g 4%, consistent with capital needs; no other class complications.",
      "answer": "Comparables cho 20. Nền tảng cũng cho P/E 10 và giá trị 20. Trùng đáp án không là bằng chứng độc lập nếu cả hai cùng dựa giả định tăng trưởng tương tự. Thử ke 12% trong mô hình nền tảng: P/E còn 7,5 và giá trị 15, cho thấy vai trò rủi ro.|Comparables indicate 20. Fundamentals also imply P/E 10 and value 20. Agreement is not independent proof if both embed similar growth beliefs. At ke 12%, fundamental P/E falls to 7.5 and value 15, demonstrating risk sensitivity."
    },
    {
      "id": "eqrv-ev-case",
      "los": [
        2,
        3
      ],
      "title": "Doanh nghiệp cùng EBITDA, khác tiền thật|Same EBITDA, different cash economics",
      "facts": "Target EBITDA kỳ tới 30 triệu; multiple EV phù hợp giả định 8. Nợ 50, ưu đãi 10, NCI 5, tiền dư 15, không điều chỉnh khác; 10 triệu cổ phần. Peer khác có capex bảo trì cao hơn nhiều.|Target next-year EBITDA 30 million; assumed suitable EV multiple 8. Debt 50, preferred 10, NCI 5, surplus cash 15, no other adjustments; ten million shares. Another peer requires much higher maintenance capex.",
      "answer": "EV 240, phổ thông 190, mỗi cổ phần 19. Không so ngang chỉ vì EBITDA: capex bảo trì khác có thể làm multiple phù hợp khác. Kiểm tra NCI, thuê và dòng tiền trước quyết định peer có đủ tương đồng.|EV 240, common 190, or 19 per share. Equal EBITDA does not establish comparable cash generation: different maintenance capex may justify a different multiple. Check NCI, leases and cash before accepting comparability."
    },
    {
      "id": "eqrv-period-case",
      "los": [
        3,
        4
      ],
      "title": "Một giá hiện tại, ba EPS|One current price, three EPS figures",
      "facts": "Giá hôm nay 30. EPS 12 tháng qua 3 gồm lãi một lần sau thuế 1/cổ phần; EPS kỳ tới dự báo 2,5. Tất cả số đã cùng quyền và cổ phần. Peer chỉ cung cấp trailing P/E.|Current price 30. Past-twelve-month EPS 3 includes a one-off after-tax gain of 1/share; forecast next EPS 2.5. All figures match claims and share units. Peers supply only trailing P/E.",
      "answer": "Reported trailing P/E 10; chuẩn hóa trailing 15; forward 12. Thứ hạng rẻ có thể thay chỉ vì mẫu số. Không lấy peer trailing nhân EPS tới mà bỏ qua khác kỳ; yêu cầu số forward hoặc chuẩn hóa đồng nhất.|Reported trailing P/E is 10; normalized trailing 15; forward 12. Apparent cheapness can change solely with the denominator. Do not apply trailing peers to next EPS without addressing periods; obtain matched forward or normalized inputs."
    },
    {
      "id": "eqrv-december-case",
      "los": [
        1,
        2,
        4
      ],
      "title": "Current value dùng next-year denominator|Current value, next-year denominator",
      "facts": "Case riêng: EBITDA 1 100 triệu, DA 1 20, thuế hoạt động 25%, capex 1 25, ΔNWC 1 10. WACC 10%, g FCFF 2% bền vững được giả định hợp lệ. EBITDA 0 90; không tài sản ngoài hoạt động.|Separate case: next EBITDA 1 100 million, DA 1 20, operating tax 25%, capex 1 25, NWC investment 1 10. WACC 10%, valid assumed stable FCFF growth 2%. EBITDA 0 90; no nonoperating assets.",
      "answer": "EBIT 1 80, NOPAT 1 60, FCFF1 45. EV 0 562,5. Forward EV 0/EBITDA 1=5,625; dùng EBITDA 0 cho 6,25 là một bội số trailing khác, không sửa EV thành khác. Ghi rõ chỉ số thời gian và tax shield khấu hao.|EBIT 1 80, NOPAT 1 60, FCFF1 45. EV 0 562.5. Forward EV 0/EBITDA 1=5.625; EBITDA 0 instead gives 6.25, a different trailing multiple without changing EV. State time indices and the depreciation tax shield."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "eqrv-q01",
      "question": "Payout 60%, ke 10%, g 4%, trạng thái Gordon phù hợp. Forward P/E nền tảng?|Payout 60%, ke 10%, g 4%, valid stable Gordon state. Fundamental forward P/E?",
      "options": [
        "10|10",
        "15|15",
        "6|6"
      ],
      "correct": 0,
      "explanation": "0,6/0,06=10.|.6/.06=10.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqrv-q02",
      "question": "Peer forward P/E 12, EPS tới mục tiêu 2, cùng cơ sở. Giá chỉ báo?|Peer forward P/E 12, target next EPS 2, matched basis. Indicated price?",
      "options": [
        "6|6",
        "24|24",
        "14|14"
      ],
      "correct": 1,
      "explanation": "12×2=24.|12×2=24.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqrv-q03",
      "question": "Trung vị P/E của cả nhóm tăng mà dự báo dòng tiền không đổi. Điều gì có thể xảy ra?|Peer median P/E rises with unchanged cash forecasts. What can happen?",
      "options": [
        "Giá trị nội tại chắc tăng cùng tỷ lệ|Intrinsic value certainly rises proportionally",
        "Mọi mô hình DCF phải tăng|Every DCF must rise",
        "Comparables tăng dù mức giá cả nhóm có thể sai|Comparable indications rise even if group pricing is wrong"
      ],
      "correct": 2,
      "explanation": "Bội số quan sát và bội số từ nền tảng là hai cơ sở.|Observed and fundamental multiples use different bases.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "eqrv-q04",
      "question": "Nâng payout giữ nguyên g nhưng doanh nghiệp cần tái đầu tư thêm. Kiểm tra gì?|Payout rises with g held fixed despite more investment needs. What should be checked?",
      "options": [
        "Nguồn tài trợ và tính nhất quán tăng trưởng|Funding and growth consistency",
        "Chỉ giá cổ phiếu cuối ngày|Only the closing price",
        "Không cần vì payout càng cao càng tốt|Nothing because higher payout is always better"
      ],
      "correct": 0,
      "explanation": "Các biến kinh tế không thể chỉnh độc lập vô điều kiện.|Economic inputs cannot always be varied independently.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "eqrv-q05",
      "question": "Payout 60%, g 4%, ke tăng từ 10% lên 12%. Forward P/E mới?|Payout 60%, g 4%, ke rises from 10% to 12%. New forward P/E?",
      "options": [
        "10|10",
        "7,5|7.5",
        "15|15"
      ],
      "correct": 1,
      "explanation": "0,6/(0,12−0,04)=7,5.|.6/(.12−.04)=7.5.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqrv-q06",
      "question": "Hai mô hình cho cùng giá vì cùng giả định tăng trưởng. Cách diễn giải?|Two models agree because they share a growth assumption. Interpretation?",
      "options": [
        "Hai bằng chứng độc lập chắc chắn|Two certain independent proofs",
        "Không có rủi ro mô hình|No model risk",
        "Cần kiểm tra phụ thuộc chung, không đếm hai lần độ tin cậy|Check shared dependence rather than double-count confidence"
      ],
      "correct": 2,
      "explanation": "Sự đồng thuận có thể do cùng sai giả định.|Agreement can reflect a shared erroneous assumption.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqrv-q07",
      "question": "Giá 30, EPS tương ứng 2. P/E?|Price 30, matching EPS 2. P/E?",
      "options": [
        "15|15",
        "60|60",
        "0,067|0.067"
      ],
      "correct": 0,
      "explanation": "30/2=15.|30/2=15.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqrv-q08",
      "question": "EV 240, EBITDA 30 cùng phạm vi. EV/EBITDA?|EV 240 and matching EBITDA 30. EV/EBITDA?",
      "options": [
        "270|270",
        "8|8",
        "0,125|0.125"
      ],
      "correct": 1,
      "explanation": "240/30=8.|240/30=8.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqrv-q09",
      "question": "EV multiple 8×EBITDA 30; nợ 50, ưu đãi 10, NCI 5, tiền dư 15; không quyền khác. Common value?|EV multiple 8×EBITDA 30; debt 50, preferred 10, NCI 5, surplus cash 15; no other claims. Common value?",
      "options": [
        "240|240",
        "160|160",
        "190|190"
      ],
      "correct": 2,
      "explanation": "240−50−10−5+15=190.|240−50−10−5+15=190.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqrv-q10",
      "question": "Giá 30, book phổ thông mỗi cổ phần 10. P/B?|Price 30, common book per share 10. P/B?",
      "options": [
        "3|3",
        "20|20",
        "300|300"
      ],
      "correct": 0,
      "explanation": "30/10=3.|30/10=3.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "eqrv-q11",
      "question": "EPS âm khiến P/E âm. Điều gì hợp lý?|Negative EPS makes P/E negative. Appropriate interpretation?",
      "options": [
        "Âm nhỏ hơn là rẻ hơn mọi P/E dương|More negative means cheaper than all positive P/Es",
        "Không dùng thứ hạng cheapness thông thường; kiểm tra chỉ tiêu khác|Conventional cheapness ranking fails; examine other metrics",
        "Chắc không có giá trị cổ phần|The shares certainly have no value"
      ],
      "correct": 1,
      "explanation": "Giá trị có thể đến lợi nhuận tương lai nhưng cần mô hình phù hợp.|Future earnings may have value, requiring a suitable model.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqrv-q12",
      "question": "EBITDA cao nhưng capex bảo trì cao. Vì sao không gọi EBITDA là FCF?|High EBITDA but high maintenance capex. Why is EBITDA not FCF?",
      "options": [
        "EBITDA đã trừ toàn capex|EBITDA already deducts all capex",
        "Capex không chi tiền|Capex is noncash",
        "Chưa trừ đầu tư, vốn lưu động và thuế tiền|It omits investment, working capital and cash taxes"
      ],
      "correct": 2,
      "explanation": "Các khoản này quyết định tiền còn cho người tài trợ.|These uses determine cash left for capital providers.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqrv-q13",
      "question": "Cùng ngành nhưng nền tảng ghi doanh thu phí ròng, retailer ghi doanh thu hàng. Nên làm gì?|Same industry: a platform reports net fees, a retailer gross merchandise revenue. What should be done?",
      "options": [
        "Điều chỉnh mô hình và cơ sở số liệu trước dùng sales multiple|Adjust economics and measurement before using sales multiples",
        "Dùng P/S y hệt vì nhãn ngành giống|Use identical P/S because labels match",
        "Bỏ mọi chỉ tiêu dòng tiền|Ignore all cash measures"
      ],
      "correct": 0,
      "explanation": "Doanh thu có thể không đo cùng hoạt động kinh tế.|Revenues can measure different economic scopes.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqrv-q14",
      "question": "ρ=0,6; σ cổ phiếu 30%, σ thị trường 15%, cùng kỳ. Beta?|ρ=.6; stock σ=30%, market σ=15%, matched periods. Beta?",
      "options": [
        "0,6|0.6",
        "1,2|1.2",
        "2|2"
      ],
      "correct": 1,
      "explanation": "0,6×30/15=1,2, theo đính chính.|.6×30/15=1.2, consistent with the correction.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "eqrv-q15",
      "question": "Chọn peers sau khi nhìn giá mục tiêu mong muốn gây nguy cơ gì?|Choosing peers after viewing a desired target creates what risk?",
      "options": [
        "Tự bảo đảm giá hợp lý|Automatically ensures fair value",
        "Xóa sai lệch mẫu|Eliminates sample bias",
        "Cherry-picking nhóm để hợp kết luận|Cherry-picking to fit the conclusion"
      ],
      "correct": 2,
      "explanation": "Tiêu chí nên được lập trước kết quả.|Set criteria before the result.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqrv-q16",
      "question": "Hai công ty cùng tăng trưởng nhưng khác đòn bẩy và rủi ro. Kết luận?|Two firms have equal growth but different leverage and risk. Conclusion?",
      "options": [
        "Chưa đủ để dùng cùng P/E|Insufficient basis for the same P/E",
        "P/E phải bằng nhau|P/E must be equal",
        "Book equity phải bằng nhau|Book equity must be equal"
      ],
      "correct": 0,
      "explanation": "Bội số còn phản ánh ke, payout và chất lượng lợi nhuận.|Multiples also reflect required return, payout and income quality.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqrv-q17",
      "question": "Không có peer hoàn hảo. Cách tốt nhất?|No perfect peer exists. Best approach?",
      "options": [
        "Tăng nhóm tùy ý tới đủ mười tên|Add arbitrary firms until there are ten",
        "Giải thích nhóm, điều chỉnh và dải kết quả|Explain groups, adjustments and a value range",
        "Chọn công ty có multiple cao nhất|Choose the highest-multiple company"
      ],
      "correct": 1,
      "explanation": "Quy mô mẫu không thay thế tính tương đồng.|Sample size does not replace comparability.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "eqrv-q18",
      "question": "Beta thấp có đủ kết luận cổ phiếu thanh khoản cao không?|Does low beta establish high liquidity?",
      "options": [
        "Có vì beta đo spread|Yes because beta measures spread",
        "Có vì beta thấp bảo đảm bán ngay|Yes because low beta guarantees immediate sales",
        "Không; beta và khả năng thực hiện lệnh khác khái niệm|No; beta and execution liquidity differ"
      ],
      "correct": 2,
      "explanation": "Cần xem float, ADV, depth và quy mô lệnh.|Assess float, ADV, depth and order size.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "eqrv-q19",
      "question": "Giá 30, EPS trailing 3, EPS forward 2,5. Forward P/E?|Price 30, trailing EPS 3, forward EPS 2.5. Forward P/E?",
      "options": [
        "12|12",
        "10|10",
        "7,5|7.5"
      ],
      "correct": 0,
      "explanation": "30/2,5=12.|30/2.5=12.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "eqrv-q20",
      "question": "Giá 30, EPS reported 3 gồm lãi một lần sau thuế 1/cổ phần. P/E chuẩn hóa?|Price 30, reported EPS 3 includes after-tax one-off gain 1/share. Normalized P/E?",
      "options": [
        "10|10",
        "15|15",
        "30|30"
      ],
      "correct": 1,
      "explanation": "EPS chuẩn hóa 2, P/E=15.|Normalized EPS 2 gives P/E 15.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "eqrv-q21",
      "question": "Peer trailing P/E nhân target forward EPS mà không điều chỉnh có lỗi gì?|Peer trailing P/E applied to target forward EPS without adjustment has what issue?",
      "options": [
        "Không thể tính số học|Arithmetic is impossible",
        "Tự ra giá thanh lý|Automatically gives liquidation value",
        "Không khớp kỳ mẫu số|Denominator periods are mismatched"
      ],
      "correct": 2,
      "explanation": "Cần số liệu cùng kỳ và cơ sở.|Match period and basis.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "eqrv-q22",
      "question": "NI phổ thông 14 gồm lãi một lần sau thuế 4; 5 cổ phần bình quân cố định. EPS điều chỉnh?|Common NI 14 includes after-tax one-off gain 4; five constant average shares. Adjusted EPS?",
      "options": [
        "2|2",
        "2,8|2.8",
        "3,6|3.6"
      ],
      "correct": 0,
      "explanation": "(14−4)/5=2.|(14−4)/5=2.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "eqrv-q23",
      "question": "Giá hôm nay/EPS năm tới là forward P/E. Nó tự cho giá mục tiêu năm tới không?|Today’s price/next-year EPS is forward P/E. Does it itself give next-year target price?",
      "options": [
        "Có vì mẫu số tương lai|Yes because the denominator is future",
        "Không; ngày của giá và kỳ thu nhập phải được nêu riêng|No; price date and earnings period are separate",
        "Có nếu chia cho EPS dương|Yes whenever EPS is positive"
      ],
      "correct": 1,
      "explanation": "Tên forward chỉ kỳ lợi nhuận được dùng.|Forward identifies the earnings period.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "eqrv-q24",
      "question": "Công ty tái cấu trúc năm nào cũng có chi phí. Khi chuẩn hóa nên làm gì?|A firm incurs restructuring costs every year. Appropriate normalization?",
      "options": [
        "Loại tất cả vì tên one-off|Exclude all as one-off",
        "Chỉ loại trong năm lỗ|Exclude only in loss years",
        "Đánh giá tính lặp lại và giữ cầu nối minh bạch|Assess recurrence and retain a transparent bridge"
      ],
      "correct": 2,
      "explanation": "Nhãn quản trị không đủ chứng minh không lặp lại.|Management labels do not establish nonrecurrence.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "eqrv-q25",
      "question": "EBITDA 1 100, DA 1 20, tax 25%, capex 1 25, ΔNWC 1 10, không khoản khác. FCFF1?|EBITDA 1 100, DA 1 20, tax 25%, capex 1 25, ΔNWC 1 10, no other adjustments. FCFF1?",
      "options": [
        "45|45",
        "60|60",
        "75|75"
      ],
      "correct": 0,
      "explanation": "100×75%+20×25%−25−10=45; chỉ cộng tax shield DA×T khi bắt đầu EBITDA.|100×75%+20×25%−25−10=45; add only DA×T when starting from EBITDA.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "eqrv-q26",
      "question": "FCFF1 45, WACC 10%, g 2%, EBITDA 1 100, EBITDA 0 90. Forward EV 0/EBITDA 1?|FCFF1 45, WACC 10%, g 2%, EBITDA 1 100, EBITDA 0 90. Forward EV 0/EBITDA 1?",
      "options": [
        "6,25|6.25",
        "5,625|5.625",
        "4,5|4.5"
      ],
      "correct": 1,
      "explanation": "EV 0=562,5 rồi chia EBITDA 1 100=5,625, không dùng EBITDA 0.|EV 0=562.5 divided by EBITDA 1 100=5.625, not EBITDA 0.",
      "type": "numerical"
    }
  ],
  "recall": "Vì sao P/E 8 chưa chắc hấp dẫn hơn P/E 15?|Why might P/E 8 be less attractive than P/E 15?",
  "recallAnswer": "P/E thấp có thể phản ánh rủi ro, lợi nhuận đỉnh chu kỳ, tăng trưởng yếu hoặc khác kế toán; cần khớp kỳ, chất lượng và nhu cầu vốn.|Low P/E may reflect risk, peak-cycle income, weak growth or accounting differences; match periods, quality and capital needs."
});})();
