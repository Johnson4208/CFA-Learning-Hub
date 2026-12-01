/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-valuation-introduction",
  "batch": 42,
  "pdfPage": 16,
  "moduleTitle": "Introduction to Equity Valuation",
  "title": "Giá, giá trị và lựa chọn mô hình định giá|Introduction to Equity Valuation",
  "lead": "Xây cầu nối giữa những con số nhìn trên màn hình và quyền kinh tế cần định giá; chọn mô hình theo dữ liệu, doanh nghiệp và giả định.|Connect screen prices to the economic claims being valued; choose models according to data, business characteristics and assumptions.",
  "refs": [
    [
      "CFA · Equity Valuation: Concepts and Basic Tools (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
    ],
    [
      "SEC · Stocks",
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"
    ]
  ],
  "outcomes": [
    "Tách giá giao dịch khỏi ước tính giá trị và đánh giá bất định.|Separate transaction price from estimated value and assess uncertainty.",
    "Diễn giải vốn chủ sổ sách, vốn hóa và enterprise value.|Interpret book equity, market capitalization and enterprise value.",
    "Lựa chọn và phản biện các nhóm mô hình định giá.|Select and challenge major valuation model families."
  ],
  "losLinks": [
    [
      [
        "ei-price",
        "ei-intrinsic",
        "ei-margin"
      ],
      [
        "ei-upside"
      ]
    ],
    [
      [
        "ei-book",
        "ei-marketcap",
        "ei-ev"
      ],
      [
        "ei-book-equity",
        "ei-market-cap",
        "ei-ev-bridge"
      ]
    ],
    [
      [
        "ei-dcf",
        "ei-relative",
        "ei-assets"
      ],
      [
        "ei-scenario"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "ei-price-section",
      "title": "1. Giá quan sát được, giá trị phải ước tính|1. Price is observed; value is estimated",
      "text": "Giá thị trường là mức giao dịch hoặc báo giá cho một quyền tại một thời điểm và quy mô. Giá trị nội tại là ước tính dựa trên triển vọng dòng tiền, rủi ro và mô hình. Hai con số có thể khác vì thông tin, giả định hoặc mô hình của bạn sai, không chỉ vì thị trường sai. Một cổ phiếu giá 5 không tự rẻ hơn cổ phiếu giá 100: cần số cổ phần và quyền mà mỗi đơn vị đại diện. Ghi ngày giá, tiền tệ, loại cổ phần và nguồn dữ liệu trước khi so với giá trị ước tính.|Market price is a trade or quotation for a claim at a time and size. Intrinsic value is an estimate based on cash-flow prospects, risk and a model. They can differ because your information, assumptions or model are wrong, not only because the market is wrong. A share at 5 is not automatically cheaper than one at 100; share count and represented rights matter. Record price date, currency, share class and data source before comparing with estimated value."
    },
    {
      "los": [
        1
      ],
      "id": "ei-uncertainty",
      "title": "2. Khoảng giá trị, sai số và điều kiện bác bỏ|2. Value ranges, error and falsification",
      "text": "Thay một mục tiêu giá đơn lẻ bằng kịch bản cơ sở, thuận lợi và bất lợi có giả định vận hành cụ thể. Tách biến có thể quan sát như hợp đồng đã ký khỏi giả định như biên lợi nhuận bền vững. Margin of safety là khoảng đệm giữa giá và một cơ sở giá trị thận trọng do người dùng định nghĩa; không xóa rủi ro mô hình. Đặt điều kiện xem xét lại: mất khách lớn, chi phí vốn tăng hoặc nhu cầu tái đầu tư cao hơn. Một luận điểm có thể kiểm tra được nói rõ dữ kiện nào khiến bạn thay đổi kết luận.|Replace a single target with operating assumptions for base, favorable and adverse scenarios. Separate evidence such as signed contracts from estimates such as sustainable margins. A margin of safety is a user-defined buffer between price and a conservative value basis; it does not remove model risk. Specify review triggers such as lost customers, higher required returns or larger reinvestment needs. A testable thesis identifies evidence that would change the conclusion."
    },
    {
      "los": [
        2
      ],
      "id": "ei-book-section",
      "title": "3. Vốn chủ sổ sách đo kế toán, không đo toàn bộ lợi thế|3. Book equity is accounting, not every advantage",
      "text": "Vốn chủ sổ sách là tài sản trừ nợ phải trả trên cùng phạm vi báo cáo. Tài sản vô hình tự tạo có thể không được ghi nhận như thương hiệu, năng lực tổ chức hoặc quan hệ khách hàng; giá trị ghi sổ cũng chịu chính sách khấu hao và suy giảm. Doanh nghiệp vốn chủ âm vẫn có thể có cổ phần giá dương nhờ kỳ vọng tương lai, nhưng điều đó không tự chứng minh an toàn. Book value hữu ích khi tài sản và nợ đo gần giá trị kinh tế hoặc làm nền cho residual income, sau khi kiểm tra chất lượng và khả năng thu hồi.|Book equity is assets less liabilities within one reporting perimeter. Internally generated brands, organization and customer relationships may be unrecognized; carrying values depend on depreciation and impairment. Negative book equity can coexist with a positive share price because of future expectations, without proving safety. Book value can be useful when assets and liabilities approximate economic value or anchor residual-income analysis, after assessing quality and recoverability."
    },
    {
      "los": [
        2
      ],
      "id": "ei-market-cap-section",
      "title": "4. Vốn hóa trả lời giá của quyền vốn chủ nào?|4. Which equity claim does market capitalization price?",
      "text": "Vốn hóa cổ phần phổ thông bằng giá mỗi cổ phần nhân số lưu hành cùng lớp hoặc tổng qua các lớp tương ứng. Không dùng số cổ phần bình quân EPS thay số cuối kỳ mà không giải thích; cổ phiếu quỹ và tiềm năng pha loãng cần nhất quán. Vốn hóa là giá trị thị trường quyền cổ phần, không tiền công ty đang có và không giá mua mọi tài sản bằng sổ sách. Một thương vụ kiểm soát còn có thể có điều kiện, chi phí và giá khác giá một cổ phần thiểu số giao dịch thông thường.|Common market capitalization is price times matching outstanding shares, aggregated across classes where appropriate. Do not silently substitute EPS weighted-average shares for current shares; treasury stock and potential dilution require consistency. Capitalization is market equity value, not company cash or book asset value. A control transaction can include terms, costs and pricing different from a normal minority share trade."
    },
    {
      "los": [
        2
      ],
      "id": "ei-ev-section",
      "title": "5. Enterprise value và cầu nối về phổ thông|5. Enterprise value and the common-equity bridge",
      "text": "Trong quy ước đơn giản của bài, EV hoạt động bằng vốn hóa phổ thông cộng nợ chịu lãi, cổ phần ưu đãi và lợi ích không kiểm soát, trừ tiền dư không vận hành. Dùng giá trị thị trường của quyền đòi khi có; nêu khi dùng số sổ sách thay thế. EV cần khớp phạm vi dòng tiền: EBIT hợp nhất gồm hoạt động công ty con thì NCI phải được xử lý; tiền vận hành đã cần để tạo dòng tiền không được tự trừ toàn bộ. Khoản thuê, đầu tư ngoài hoạt động và nghĩa vụ khác cần điều chỉnh nhất quán thay vì học một cầu nối rồi áp mọi công ty.|Under this lesson’s simplified convention, operating EV equals common capitalization plus interest-bearing debt, preferred claims and noncontrolling interests, less surplus nonoperating cash. Use market claim values when available and identify book proxies. Match EV to cash-flow scope: consolidated EBIT can require NCI treatment; operational cash needed to produce forecast flows should not automatically all be subtracted. Leases, nonoperating investments and other obligations need consistent adjustments rather than one universal bridge."
    },
    {
      "los": [
        3
      ],
      "id": "ei-models",
      "title": "6. Ba nhóm mô hình và câu hỏi chúng trả lời|6. Three model families and their questions",
      "text": "Mô hình hiện giá hỏi quyền sẽ tạo tiền bao nhiêu và rủi ro ra sao; DDM định giá cổ tức, FCFE tiền sẵn cho cổ đông và FCFF dòng tiền hoạt động cho các nguồn vốn. Mô hình tương đối suy từ mức thị trường trả cho đặc tính hoặc kết quả của công ty so sánh; nhanh nhưng có thể lan truyền định giá sai của cả nhóm. Mô hình dựa tài sản ước tính giá trị tài sản trừ nghĩa vụ, hữu ích cho một số holding hoặc thanh lý; khó phản ánh hoạt động đang tạo tài sản vô hình. Không chọn chỉ vì mô hình cho giá cao nhất.|Present-value models ask what cash the claim generates and at what risk: DDM values dividends, FCFE equity-available cash and FCFF operating cash for capital providers. Relative models infer what the market pays for comparable characteristics or results; they can transmit peer-group mispricing. Asset-based approaches estimate assets less obligations and can suit some holdings or liquidation settings, but struggle with internally generated operating intangibles. Do not choose whichever method gives the highest answer."
    },
    {
      "los": [
        3
      ],
      "id": "ei-selection",
      "title": "7. Chọn mô hình theo đặc điểm công ty|7. Match models to the company",
      "text": "Công ty cổ tức ổn định và gần khả năng phân phối có thể dùng DDM làm một góc nhìn. Công ty không trả cổ tức nhưng có dòng tiền dự báo được có thể hợp FCFE; cấu trúc nợ thay đổi mạnh thường thuận lợi hơn khi bắt đầu FCFF và cầu nối. Ngân hàng cần xử lý nợ như một phần mô hình hoạt động, nên EV/EBITDA công nghiệp không tự thích hợp. Công ty âm lợi nhuận có thể cần mô hình giai đoạn và kịch bản thay P/E vô nghĩa; sales multiple vẫn phải giải thích khả năng chuyển doanh thu thành tiền.|Stable dividends close to distribution capacity can support DDM. A nonpayer with forecastable cash may suit FCFE; materially changing debt can favor starting with FCFF and a bridge. Bank debt is part of operations, so an industrial EV/EBITDA approach is not automatically suitable. Loss-making firms may need staged scenarios rather than meaningless P/E; sales multiples still require a path from revenue to cash."
    },
    {
      "los": [
        1,
        2,
        3
      ],
      "id": "ei-reconcile",
      "title": "8. Đối chiếu mô hình là tìm lý do khác nhau|8. Reconciliation means explaining differences",
      "text": "Nếu DCF cho 30, peers cho 45 và giá thị trường 35, không lấy trung bình 37 rồi gọi là chính xác. Kiểm tra DCF có tăng trưởng quá thấp, peers có rủi ro khác, mẫu số có cùng kỳ và cash/debt có tính hai lần không. Chỉ gán trọng số khi có lý do về độ tin cậy, không phải để tạo giá mong muốn. Báo cáo kết luận cùng dải giá trị, các giả định chi phối và rủi ro thực hiện; target price tương lai còn cần khớp thời điểm với giá trị hiện tại.|If DCF gives 30, peers 45 and price is 35, simply averaging to 37 does not establish accuracy. Examine growth assumptions, peer risk, matched periods and double-counted cash or debt. Assign weights only with a reliability rationale, not to produce a desired price. Report value ranges, dominant assumptions and implementation risks; a future target price also needs timing consistency with present value."
    }
  ],
  "concepts": [
    {
      "id": "ei-price",
      "title": "Giá thị trường|Market price",
      "preview": "Mức giao dịch hoặc báo giá quan sát được.|An observed trade or quotation.",
      "text": "Thời điểm, thanh khoản và loại quyền ảnh hưởng diễn giải. Giá thấp mỗi cổ phần không tự rẻ.|Timing, liquidity and claim type affect interpretation. Low per-share price does not imply cheapness.",
      "example": "Giá một lệnh nhỏ không đảm bảo mua cả vị thế ở đó.|A small trade does not guarantee an entire position at that price.",
      "aliases": [
        "giá thị trường",
        "market price"
      ],
      "related": []
    },
    {
      "id": "ei-intrinsic",
      "title": "Giá trị nội tại|Intrinsic value",
      "preview": "Ước tính giá trị dựa triển vọng và rủi ro.|An estimate based on prospects and risk.",
      "text": "Là kết quả có điều kiện theo mô hình và giả định. Chênh giá không tự chứng minh thị trường sai.|Conditional on the model and assumptions. A price gap does not automatically prove market error.",
      "example": "WACC khác nhau tạo dải giá trị khác nhau.|Different WACCs produce different values.",
      "aliases": [
        "giá trị nội tại",
        "intrinsic value"
      ],
      "related": []
    },
    {
      "id": "ei-margin",
      "title": "Biên an toàn|Margin of safety",
      "preview": "Khoảng đệm theo một cơ sở giá trị xác định.|A buffer against a specified value basis.",
      "text": "Định nghĩa mẫu số và mức thận trọng trước khi dùng. Không phải bảo lãnh không lỗ.|Define denominator and conservatism first. It is not a loss guarantee.",
      "example": "Giá 80 so giá trị thận trọng 100 có chiết khấu 20% giá trị.|Price 80 versus conservative value 100 is a 20% value discount.",
      "aliases": [
        "biên an toàn",
        "margin of safety"
      ],
      "related": []
    },
    {
      "id": "ei-book",
      "title": "Vốn chủ sổ sách|Book equity",
      "preview": "Phần kế toán còn lại sau nợ.|The accounting residual after liabilities.",
      "text": "Không bao gồm mọi giá trị tài sản vô hình tự tạo. Cần cùng phạm vi báo cáo.|Does not capture every internally generated intangible. Use the same reporting perimeter.",
      "example": "Tài sản 500, nợ 350 cho book equity 150.|Assets 500 minus liabilities 350 give book equity 150.",
      "aliases": [
        "vốn chủ sổ sách",
        "book equity"
      ],
      "related": []
    },
    {
      "id": "ei-marketcap",
      "title": "Vốn hóa thị trường|Market capitalization",
      "preview": "Giá thị trường tổng quyền cổ phần đang xét.|Market value of the equity claims concerned.",
      "text": "Dùng số cổ phần và giá cùng lớp, ngày và cơ sở. Không phải enterprise value.|Match share count and price by class, date and basis. It is not enterprise value.",
      "example": "20 triệu cổ phần giá 8 tạo vốn hóa 160 triệu.|20 million shares at 8 imply 160 million capitalization.",
      "aliases": [
        "vốn hóa",
        "market capitalization"
      ],
      "related": []
    },
    {
      "id": "ei-ev",
      "title": "Giá trị doanh nghiệp hoạt động|Enterprise value",
      "preview": "Giá trị hoạt động trước phân chia cho các quyền tài trợ trong quy ước bài.|Operating value before allocation across funding claims under this convention.",
      "text": "Cầu nối cần nợ, ưu đãi, NCI và tiền ngoài hoạt động nhất quán. Không trừ mọi tiền vận hành tự động.|Bridge debt, preferred, NCI and nonoperating cash consistently. Do not automatically subtract all operating cash.",
      "example": "Equity 160+nợ 80−tiền dư 20 cho EV 220 khi không quyền khác.|Equity 160 plus debt 80 less surplus cash 20 gives EV 220 without other claims.",
      "aliases": [
        "enterprise value",
        "EV hoạt động"
      ],
      "related": []
    },
    {
      "id": "ei-dcf",
      "title": "Mô hình hiện giá|Present-value model",
      "preview": "Chiết khấu dòng tiền phù hợp với quyền cần định giá.|Discounts cash flows matched to the claim.",
      "text": "Loại dòng tiền quyết định suất chiết khấu và cầu nối. Không trộn dòng tiền với suất khác quyền.|Cash-flow type determines discount rate and value bridge. Do not mismatch flows and required returns.",
      "example": "FCFF với WACC cho giá trị hoạt động; FCFE với ke cho vốn chủ.|FCFF at WACC gives operating value; FCFE at ke gives equity.",
      "aliases": [
        "mô hình hiện giá",
        "present-value model",
        "DCF"
      ],
      "related": []
    },
    {
      "id": "ei-relative",
      "title": "Định giá tương đối|Relative valuation",
      "preview": "Suy giá trị từ mức định giá so sánh.|Infers value from comparable pricing.",
      "text": "Phải kiểm tra tăng trưởng, rủi ro và chính sách kế toán. Peer cũng có thể bị định giá sai.|Check growth, risk and accounting policies. Peers can also be mispriced.",
      "example": "Peer P/E 12×EPS chuẩn hóa 2 cho 24 nếu phù hợp.|A suitable peer P/E of 12 times normalized EPS 2 gives 24.",
      "aliases": [
        "định giá tương đối",
        "relative valuation"
      ],
      "related": []
    },
    {
      "id": "ei-assets",
      "title": "Định giá dựa tài sản|Asset-based valuation",
      "preview": "Giá trị tài sản điều chỉnh trừ nghĩa vụ phù hợp.|Adjusted asset value less matching obligations.",
      "text": "Có thể cần chi phí thanh lý, thuế và thời gian thực hiện. Không dùng giá sổ sách làm giá thu hồi mặc định.|May require liquidation costs, taxes and execution time. Do not assume book value equals recovery.",
      "example": "Tài sản thu hồi 300 trừ nghĩa vụ 220 còn 80.|Recoverable assets 300 less obligations 220 leave 80.",
      "aliases": [
        "dựa tài sản",
        "asset-based"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "ei-upside",
      "name": "Upside và chiết khấu so giá trị|Upside and discount to value",
      "eq": "U=frac(V−P;P)",
      "vars": "U upside so giá hiện tại; V giá trị ước tính cùng ngày; P giá dương; chiết khấu so giá trị dùng (V−P)/V.|U upside on current price; V same-date estimated value; P positive price; discount to value uses (V−P)/V.",
      "example": "V=100, P=80: upside 25%, chiết khấu 20%.|V=100, P=80: upside 25%, discount 20%.",
      "trap": "Hai mẫu số khác nhau; upside chưa bao gồm thời gian và rủi ro.|Different denominators; upside excludes timing and risk."
    },
    {
      "id": "ei-book-equity",
      "name": "Vốn chủ theo bảng cân đối|Balance-sheet equity",
      "eq": "B=A−L",
      "vars": "B vốn chủ sổ sách; A tài sản; L tổng nợ phải trả theo cùng chuẩn, ngày và phạm vi.|B book equity; A assets; L total liabilities on one basis, date and perimeter.",
      "example": "500−350=150.|500−350=150.",
      "trap": "Không thay L bằng riêng nợ vay.|Do not replace total liabilities with borrowing alone."
    },
    {
      "id": "ei-market-cap",
      "name": "Vốn hóa phổ thông|Common market capitalization",
      "eq": "M=P×N",
      "vars": "M vốn hóa; P giá mỗi cổ phần; N số lưu hành tương ứng; tổng từng lớp nếu khác giá.|M capitalization; P price; N matching outstanding shares; sum classes separately if prices differ.",
      "example": "8×20 triệu=160 triệu.|8×20 million=160 million.",
      "trap": "Không dùng số bình quân EPS không giải thích.|Do not silently use EPS average shares."
    },
    {
      "id": "ei-ev-bridge",
      "name": "Cầu nối EV và vốn chủ phổ thông|EV and common-equity bridge",
      "eq": "EV=M+D+Pᵣ+NCI−C_x",
      "vars": "EV giá trị hoạt động; M vốn hóa phổ thông; D nợ chịu lãi; Pᵣ ưu đãi; NCI lợi ích không kiểm soát; C_x tiền dư ngoài hoạt động; giả sử không điều chỉnh khác.|EV operating value; M common cap; D interest-bearing debt; Pᵣ preferred; NCI noncontrolling interests; C_x surplus nonoperating cash; assume no other adjustments.",
      "example": "M=160, D=80, Pᵣ=10, NCI=5, C_x=20: EV=235.|M=160, D=80, Pᵣ=10, NCI=5, C_x=20: EV=235.",
      "trap": "Khớp phạm vi dòng tiền và giá trị các quyền.|Match cash-flow scope and claim values."
    },
    {
      "id": "ei-scenario",
      "name": "Giá trị kỳ vọng theo kịch bản|Scenario-weighted value",
      "eq": "V=∑pᵢ×Vᵢ",
      "vars": "pᵢ xác suất kịch bản loại trừ nhau, tổng 1; Vᵢ giá trị cùng quyền và ngày; V giá trị có trọng số.|pᵢ mutually exclusive scenario probabilities summing to 1; Vᵢ same-claim, same-date value; V weighted value.",
      "example": "0,6×30+0,4×15=24.|.6×30+.4×15=24.",
      "trap": "Xác suất chủ quan cần bằng chứng; không chiết khấu rủi ro hai lần.|Support subjective probabilities and avoid double-counting risk."
    }
  ],
  "examples": [
    {
      "id": "ei-price-case",
      "los": [
        1
      ],
      "title": "Một câu chuyện có upside không phải bảo đảm|An upside thesis is not a guarantee",
      "facts": "Giá 80; mô hình cơ sở 100 nhưng kịch bản bất lợi 60. Nhà phân tích nói cổ phiếu có upside 25% và margin 25%. Bỏ phân phối và thời gian trong phép so đơn giản.|Price is 80; base value 100 but adverse value 60. An analyst calls upside and margin both 25%. Ignore distributions and time for this simple comparison.",
      "answer": "Upside so giá là 20/80=25%; chiết khấu so giá trị cơ sở là 20/100=20%. Kịch bản 60 còn thấp hơn giá. Báo rõ mẫu số và cơ sở thận trọng; không biến ước tính 100 thành chắc chắn nhận tiền.|Upside is 20/80=25%; discount to base value is 20/100=20%. The adverse 60 is below price. State denominators and the conservative basis; an estimate of 100 is not guaranteed cash."
    },
    {
      "id": "ei-bridge-case",
      "los": [
        2
      ],
      "title": "Từ hoạt động hợp nhất về cổ phần phổ thông|From consolidated operations to common shares",
      "facts": "Vốn hóa phổ thông 160 triệu, nợ thị trường 80, ưu đãi 10, NCI 5, tiền dư không hoạt động 20. EV từ dòng tiền hợp nhất cùng phạm vi, không điều chỉnh khác.|Common cap 160 million, market debt 80, preferred 10, NCI 5 and surplus nonoperating cash 20. EV and consolidated flows share a perimeter; no other adjustments.",
      "answer": "EV=235. Đi ngược từ EV 235: trừ 80, 10 và 5, cộng tiền 20 để trở về 160. Tổng nợ phải trả kế toán không được thay toàn bộ nợ chịu lãi nếu các khoản vận hành đã nằm trong dòng tiền.|EV=235. Reverse the bridge: 235−80−10−5+20=160. Total accounting liabilities should not replace interest-bearing debt if operating obligations are already reflected in cash flows."
    },
    {
      "id": "ei-model-case",
      "los": [
        3
      ],
      "title": "Không trả cổ tức, tài sản vô hình lớn|No dividends, substantial intangibles",
      "facts": "Một công ty phần mềm giữ tiền để tăng trưởng, dự báo thu tiền và tái đầu tư có thể kiểm tra, ít nợ và thương hiệu tự tạo không ghi nhận. Peers có tốc độ tăng trưởng rất khác nhau.|A software firm retains cash for growth, has testable cash and reinvestment forecasts, little debt and unrecorded internally generated brand value. Peers have very different growth rates.",
      "answer": "FCFE theo giai đoạn có thể là mô hình chính nếu giả định dự báo đáng tin. DDM 0 cổ tức mãi mãi không mô tả giá trị khả năng phân phối nếu chính sách sẽ thay đổi. Asset-based dễ bỏ sót vô hình; multiples chỉ là đối chiếu sau điều chỉnh tăng trưởng và rủi ro. Đây là lý do chọn, không một kết quả giá sẵn có.|Staged FCFE can be a main model if forecasts are credible. A perpetual zero-dividend model misses distribution capacity if policy will change. Asset-based methods can omit intangibles; multiples serve as checks after growth and risk adjustments. This is a selection rationale, not a predetermined price."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "ei-q01",
      "question": "Giá 80, giá trị ước tính 100. Upside theo giá hiện tại?|Price 80, estimated value 100. Upside on current price?",
      "options": [
        "25%|25%",
        "20%|20%",
        "80%|80%"
      ],
      "correct": 0,
      "explanation": "(100−80)/80=25%.|(100−80)/80=25%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ei-q02",
      "question": "Cùng giá 80 và giá trị 100. Chiết khấu so giá trị?|Same price 80 and value 100. Discount to value?",
      "options": [
        "25%|25%",
        "20%|20%",
        "125%|125%"
      ],
      "correct": 1,
      "explanation": "20/100=20%, khác mẫu số upside.|20/100=20%, unlike upside’s denominator.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ei-q03",
      "question": "DCF lớn hơn giá thị trường. Điều nào đã được chứng minh?|DCF exceeds market price. What has been established?",
      "options": [
        "Thị trường chắc sai|The market is certainly wrong",
        "Giá sẽ đạt DCF trong một tuần|Price will reach DCF in a week",
        "Có chênh lệch theo mô hình; cần phản biện giả định và dữ liệu|A model-based gap exists; challenge assumptions and data"
      ],
      "correct": 2,
      "explanation": "Sai số có thể nằm trong mô hình của nhà phân tích.|The analyst’s model can contain the error.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "ei-q04",
      "question": "Cổ phiếu giá 5 so với cổ phiếu giá 100. Có thể suy gì về độ rẻ?|A share at 5 versus one at 100. What follows about cheapness?",
      "options": [
        "Chưa đủ; cần quyền, số cổ phần và khả năng tạo giá trị|Insufficient; claims, share count and value generation matter",
        "Giá 5 luôn rẻ hơn 20 lần|The 5 share is always 20 times cheaper",
        "Giá 100 luôn chất lượng hơn|The 100 share is always better quality"
      ],
      "correct": 0,
      "explanation": "Mức giá một đơn vị không phải tỷ số định giá.|Unit price is not a valuation ratio.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "ei-q05",
      "question": "Điều kiện bác bỏ luận điểm đầu tư hữu ích nhất là gì?|Which thesis-falsification condition is most useful?",
      "options": [
        "Giữ kết luận dù dữ kiện đổi|Keep the conclusion regardless of evidence",
        "Một chỉ báo cụ thể làm phải sửa dự báo, như mất khách chủ lực|A specific forecast-changing signal, such as losing a key customer",
        "Chỉ viết thị trường có thể biến động|Only say markets can fluctuate"
      ],
      "correct": 1,
      "explanation": "Luận điểm có thể kiểm tra cần điều kiện cụ thể.|A testable thesis needs concrete conditions.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "ei-q06",
      "question": "Margin of safety có tác dụng gì?|What does a margin of safety do?",
      "options": [
        "Xóa rủi ro mô hình|Eliminate model risk",
        "Bảo lãnh không lỗ|Guarantee against losses",
        "Tạo khoảng đệm theo cơ sở giá trị vẫn có thể sai|Provide a buffer against a value estimate that can still be wrong"
      ],
      "correct": 2,
      "explanation": "Khoảng đệm không biến giả định thành chắc chắn.|A buffer does not make assumptions certain.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "ei-q07",
      "question": "Tài sản 500, tổng nợ phải trả 350. Book equity?|Assets 500, total liabilities 350. Book equity?",
      "options": [
        "150|150",
        "500|500",
        "350|350"
      ],
      "correct": 0,
      "explanation": "500−350=150.|500−350=150.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ei-q08",
      "question": "20 triệu cổ phần lưu hành, giá 8. Vốn hóa?|20 million outstanding shares at 8. Capitalization?",
      "options": [
        "20 triệu|20 million",
        "160 triệu|160 million",
        "2,5 triệu|2.5 million"
      ],
      "correct": 1,
      "explanation": "20×8=160 triệu.|20×8=160 million.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ei-q09",
      "question": "Vốn hóa 160, nợ 80, ưu đãi 10, NCI 5, tiền dư 20. EV theo quy ước bài?|Cap 160, debt 80, preferred 10, NCI 5, surplus cash 20. EV under this convention?",
      "options": [
        "225|225",
        "255|255",
        "235|235"
      ],
      "correct": 2,
      "explanation": "160+80+10+5−20=235.|160+80+10+5−20=235.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ei-q10",
      "question": "EV 235, nợ 80, ưu đãi 10, NCI 5, tiền dư 20. Giá trị phổ thông?|EV 235, debt 80, preferred 10, NCI 5, surplus cash 20. Common value?",
      "options": [
        "160|160",
        "120|120",
        "350|350"
      ],
      "correct": 0,
      "explanation": "235−80−10−5+20=160.|235−80−10−5+20=160.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ei-q11",
      "question": "Book equity âm nhưng vốn hóa dương có mâu thuẫn bắt buộc không?|Is negative book equity with positive capitalization necessarily contradictory?",
      "options": [
        "Có vì mọi giá trị phải bằng sổ sách|Yes because all value equals book",
        "Không; kế toán và kỳ vọng dòng tiền là cơ sở khác nhau|No; accounting and expected cash flows use different bases",
        "Có vì cổ phiếu phải có giá âm|Yes because shares must have negative prices"
      ],
      "correct": 1,
      "explanation": "Nhưng vốn hóa dương không bảo đảm sức khỏe tài chính.|Positive capitalization still does not guarantee financial health.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "ei-q12",
      "question": "EV từ EBIT hợp nhất gồm công ty con nhưng bridge bỏ NCI. Rủi ro?|EV based on consolidated EBIT includes subsidiaries but omits NCI in the bridge. Risk?",
      "options": [
        "Không có vì NCI luôn bằng không|None because NCI is always zero",
        "Chỉ đổi đơn vị tiền|Only a currency-unit change",
        "Gán giá trị thuộc chủ khác cho cổ đông mẹ|Attributing other owners’ value to parent shareholders"
      ],
      "correct": 2,
      "explanation": "Phạm vi hoạt động và quyền sở hữu phải khớp.|Match operating perimeter and ownership claims.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ei-q13",
      "question": "Công ty không cổ tức, tiền dự báo được, ít nợ. Mô hình có thể phù hợp?|No dividends, forecastable cash and little debt. A potentially suitable model?",
      "options": [
        "FCFE theo giai đoạn|Staged FCFE",
        "P/E dù mọi kỳ lỗ lớn|P/E despite losses in every period",
        "Giá sổ sách luôn đủ|Book price is always sufficient"
      ],
      "correct": 0,
      "explanation": "Lựa chọn còn cần độ tin cậy dự báo và cấu trúc vốn.|Selection still requires forecast and capital-structure assessment.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ei-q14",
      "question": "Hạn chế của relative valuation?|A limitation of relative valuation?",
      "options": [
        "Không cần dữ liệu|Needs no data",
        "Có thể truyền định giá sai của nhóm so sánh|Can transmit peer-group mispricing",
        "Luôn cho giá trị thanh lý|Always produces liquidation value"
      ],
      "correct": 1,
      "explanation": "Thị trường trả mức nào không tự chứng minh mức đó hợp lý.|Observed market pricing need not be justified.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ei-q15",
      "question": "Doanh nghiệp có thương hiệu tự tạo lớn. Asset-based book approach dễ bỏ gì?|A firm has a substantial internally created brand. What can a book asset approach miss?",
      "options": [
        "Tổng số cổ phần|Total shares",
        "Ngày niêm yết|Listing date",
        "Giá trị vô hình không được ghi nhận đầy đủ|Intangible value not fully recognized"
      ],
      "correct": 2,
      "explanation": "Không ghi nhận kế toán không có nghĩa không có giá trị kinh tế.|Nonrecognition does not mean no economic value.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ei-q16",
      "question": "Giá trị cùng ngày: 30 với xác suất 60%, 15 với 40%. Giá trị có trọng số?|Same-date values 30 with 60% probability and 15 with 40%. Weighted value?",
      "options": [
        "24|24",
        "22,5|22.5",
        "45|45"
      ],
      "correct": 0,
      "explanation": "0,6×30+0,4×15=24.|.6×30+.4×15=24.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "ei-q17",
      "question": "DCF 30 và peers 45. Việc đầu tiên trước lấy trung bình?|DCF 30 and peers 45. First step before averaging?",
      "options": [
        "Chọn 45 vì đẹp hơn|Choose 45 because it is higher",
        "Đối chiếu tăng trưởng, rủi ro, kỳ số liệu và bridge|Reconcile growth, risk, periods and bridge",
        "Luôn chia đôi vì hai mô hình|Always split equally because there are two models"
      ],
      "correct": 1,
      "explanation": "Mức tin cậy và khác giả định cần giải thích.|Explain reliability and assumption differences.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ei-q18",
      "question": "Dòng FCFF cần khớp với suất nào trong mô hình chuẩn?|Which rate matches standard FCFF?",
      "options": [
        "Chỉ lãi vay trước thuế|Only pretax debt interest",
        "Chỉ tỷ lệ cổ tức|Only dividend yield",
        "WACC phù hợp rủi ro hoạt động|WACC matching operating risk"
      ],
      "correct": 2,
      "explanation": "FCFE mới được chiết khấu bằng chi phí vốn chủ trong mô hình chuẩn.|Standard FCFE instead uses cost of equity.",
      "type": "application"
    }
  ],
  "recall": "Khi nào một định giá thấp hơn peers có thể hợp lý?|When can a valuation below peers be justified?",
  "recallAnswer": "Khi tăng trưởng, biên lợi nhuận, tái đầu tư, rủi ro, kế toán hoặc quyền khác nhau; cần giải thích bằng drivers, không chỉ gắn nhãn rẻ.|When growth, margins, reinvestment, risk, accounting or rights differ; explain through drivers rather than simply labeling it cheap."
});})();
