/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-dcf-growth",
  "batch": 43,
  "pdfPage": 16,
  "moduleTitle": "Discounted Cash Flow (DCF) and Growth Models",
  "title": "Chiết khấu dòng tiền và mô hình tăng trưởng|Discounted Cash Flow (DCF) and Growth Models",
  "lead": "Từ lợi nhuận kế toán đến tiền có thể phân phối, dựng dòng thời gian rồi chọn đúng suất chiết khấu; kiểm tra xem giá trị có đang phụ thuộc quá nhiều vào tương lai xa hay không.|Move from accounting income to distributable cash, build the timeline and match the discount rate; test whether distant assumptions dominate value.",
  "refs": [
    [
      "CFA · Equity Valuation: Concepts and Basic Tools (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
    ],
    [
      "CFA · Free Cash Flow Valuation (2026 Level II supplementary mechanics)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"
    ],
    [
      "CFA · Current 2027 errata, December 2026",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "Xác định dòng tiền và đầu vào cho DDM, FCFE, FCFF và residual income.|Identify cash flows and inputs for DDM, FCFE, FCFF and residual income.",
    "Tính giá trị hiện tại với tăng trưởng ổn định và nhiều giai đoạn.|Calculate present values with constant and multistage growth.",
    "Phản biện giả định tăng trưởng và giới hạn của mô hình.|Challenge growth assumptions and model limitations.",
    "Định giá ưu đãi không quyền chọn và phân tích tác động điều khoản tùy chọn.|Value plain preferred shares and analyze contingent provisions."
  ],
  "losLinks": [
    [
      [
        "ed-ddm",
        "ed-fcfe",
        "ed-fcff",
        "ed-ri"
      ],
      [
        "ed-fcfe-formula",
        "ed-fcff-formula",
        "ed-residual",
        "ed-ri-value"
      ]
    ],
    [
      [
        "ed-terminal",
        "ed-growth"
      ],
      [
        "ed-gordon",
        "ed-multistage",
        "ed-terminal-value"
      ]
    ],
    [
      [
        "ed-growth",
        "ed-reinvestment",
        "ed-duration"
      ],
      [
        "ed-sustainable"
      ]
    ],
    [
      [
        "ed-preferred",
        "ed-call"
      ],
      [
        "ed-preferred-value",
        "ed-finite-pref"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "ed-claim",
      "title": "1. Bắt đầu từ quyền cần định giá|1. Begin with the claim",
      "text": "DDM chiết khấu cổ tức kỳ vọng tới cổ đông bằng chi phí vốn chủ. FCFE đo khả năng phân phối cho vốn chủ sau đầu tư và tài trợ nợ, cũng dùng chi phí vốn chủ. FCFF đo tiền hoạt động sẵn cho cả nợ và vốn chủ, dùng WACC phù hợp để ra giá trị hoạt động rồi qua cầu nối về phổ thông. Residual income bắt đầu từ book equity và hiện giá lợi nhuận sau khoản phí cơ hội vốn chủ. Bốn cách có thể nhất quán khi dữ liệu và giả định nhất quán; chúng không phải bốn quyền giá trị độc lập để cộng lại.|DDM discounts expected dividends at cost of equity. FCFE measures equity distribution capacity after investment and debt financing, also using cost of equity. FCFF measures operating cash available to debt and equity, discounted at an appropriate WACC to operating value, then bridged to common equity. Residual income starts with book equity and adds the present value of income after an equity capital charge. Consistent assumptions can reconcile the approaches; they are not four independent values to add together."
    },
    {
      "los": [
        1
      ],
      "id": "ed-ddm-section",
      "title": "2. Cổ tức thực trả khác khả năng trả|2. Dividends paid differ from capacity",
      "text": "Công ty có thể giữ tiền dù đủ khả năng trả; cũng có thể vay để duy trì cổ tức khi tiền nội sinh yếu. DDM cần dự báo chính sách phân phối dài hạn, không chỉ kéo cổ tức hiện tại mãi mãi. FCFE có ích khi chính sách tạm khác khả năng tạo tiền, nhưng cần xem người kiểm soát sẽ sử dụng khoản sẵn phân phối thế nào. Chiết khấu FCFE giả định quyền lợi đối với tiền đó có giá trị cho cổ đông; quản trị kém, hạn chế chuyển tiền hoặc tiền bị ràng buộc cần phản ánh thay vì mặc định mọi tiền có thể lấy ngay.|A company can retain cash despite payout capacity or borrow to support dividends during weak internal cash generation. DDM needs a long-run distribution policy, not merely perpetual current dividends. FCFE can help when policy differs temporarily from cash capacity, but control over the cash matters. Discounting FCFE assumes that capacity has value for shareholders; poor governance, transfer restrictions or trapped cash need explicit treatment rather than assuming immediate access."
    },
    {
      "los": [
        1
      ],
      "id": "ed-fcfe-section",
      "title": "3. FCFE: cầu nối từ thu nhập đến tiền sẵn cho cổ đông|3. FCFE: income to equity-available cash",
      "text": "Bắt đầu thu nhập ròng thuộc phổ thông sau lãi và thuế. Cộng lại khấu hao không chi tiền; trừ đầu tư tài sản cố định và phần tăng vốn lưu động vận hành không gồm tiền, không gồm nợ tài trợ. Cộng vay ròng bằng nợ mới trừ hoàn nợ gốc. Thu nhập tăng chưa đủ nếu bán chịu hoặc đầu tư tăng mạnh hút tiền. Công thức giản lược giả định các điều chỉnh phi tiền, thuế và khoản bất thường khác đã xử lý; khi thực tế phức tạp phải lập cầu nối từng khoản, không coi khấu hao là điều chỉnh duy nhất.|Start with common-attributable net income after interest and tax. Add noncash depreciation; subtract capital investment and increases in noncash operating working capital excluding financing debt. Add net borrowing, new debt less principal repaid. Income growth alone is insufficient if credit sales or investment absorb cash. The simplified formula assumes other noncash, tax and unusual adjustments are already handled; real complexity requires a line-by-line bridge rather than depreciation as the only adjustment."
    },
    {
      "los": [
        1
      ],
      "id": "ed-erratum",
      "title": "4. Đính chính quan trọng: FCFE không phải mua lại cộng cổ tức|4. Key correction: FCFE is not dividends plus buybacks",
      "text": "Đính chính cho giáo trình 2027, đề ngày 18/8/2026 và còn trong thông báo tháng 12/2026, xác nhận FCFE là tiền sẵn phân phối. Mua lại và phát hành cổ phần không trực tiếp đi vào công thức FCFE; chúng là quyết định sử dụng hoặc huy động vốn chủ. Giữ lại tiền vẫn sẵn cho cổ đông sau nhu cầu đầu tư và tài trợ không làm FCFE giảm. Ví dụ FCFE 40, cổ tức 10, mua lại 12, phát hành 3: FCFE vẫn 40, còn dòng tiền ròng thực trả cho cổ đông ở các giao dịch này là 19. Không đồng nhất hai thước đo hoặc trừ mua lại hai lần.|The 18 August 2026 correction to the 2027 curriculum, retained in the December 2026 notice, confirms FCFE measures distribution capacity. Share repurchases and share issuance do not directly enter its formula; they use or raise equity funding. Retaining cash still available after investment and financing needs does not reduce FCFE. With FCFE 40, dividends 10, repurchases 12 and issuance 3, FCFE remains 40 while those shareholder transactions distribute net cash of 19. Do not conflate the measures or subtract repurchases twice."
    },
    {
      "los": [
        1
      ],
      "id": "ed-fcff-section",
      "title": "5. FCFF và cầu nối EV về vốn chủ|5. FCFF and the EV-to-equity bridge",
      "text": "FCFF giản lược dùng EBIT sau thuế hoạt động cộng khấu hao, trừ capex và tăng vốn lưu động vận hành. Không trừ lãi vay rồi lại dùng WACC để tính thêm chi phí nợ; lãi đã thuộc phân phối giữa nguồn tài trợ. Sau khi ra EV hoạt động, trừ giá trị quyền nợ, ưu đãi và NCI phù hợp, cộng tài sản ngoài hoạt động chưa có trong dự báo. Nợ trả ở tương lai đã tính trong FCFE không được lại trừ toàn bộ khi dùng mô hình vốn chủ trực tiếp. Lập bảng quyền và phạm vi trước khi tính mỗi cổ phần.|Simplified FCFF takes after-operating-tax EBIT, adds depreciation and subtracts capex and operating working-capital investment. Do not deduct financing interest and then also use WACC as though debt cost were absent; interest allocates cash between capital providers. From operating EV deduct matching debt, preferred and NCI claims and add nonoperating assets excluded from forecasts. A direct equity FCFE model should not then subtract the full debt value again. Map claims and perimeter before calculating per-share value."
    },
    {
      "los": [
        1
      ],
      "id": "ed-ri-section",
      "title": "6. Residual income: lợi nhuận sau phí cơ hội vốn chủ|6. Residual income: profit after an equity charge",
      "text": "Một doanh nghiệp có lãi kế toán vẫn có thể tạo lợi nhuận kinh tế âm nếu lợi nhuận không bù chi phí vốn chủ. Residual income kỳ t bằng thu nhập phổ thông trừ ke nhân book equity đầu kỳ. Giá trị vốn chủ bằng book equity hiện tại cộng hiện giá residual income tương lai trong hệ thống nhất quán. Điều kiện clean surplus giản lược nối book equity cuối kỳ bằng đầu kỳ cộng thu nhập trừ phân phối khi không phát hành hoặc giao dịch khác. OCI, đánh giá lại, mua lại và ghi nhận kế toán có thể cần điều chỉnh; không cộng book equity lần nữa vào DDM.|Accounting profit can coexist with negative economic profit if it fails to cover the equity opportunity cost. Period-t residual income equals common income less ke times beginning book equity. In a consistent system, equity value equals current book equity plus discounted future residual income. A simplified clean-surplus relation links ending book to beginning book plus income less distributions absent issuance or other transactions. OCI, revaluations, repurchases and accounting measurement may need adjustments; do not add book equity again to DDM."
    },
    {
      "los": [
        2
      ],
      "id": "ed-timeline",
      "title": "7. Dòng thời gian trước máy tính|7. Build a timeline before calculating",
      "text": "Đặt hiện tại ở t=0, xác định dòng tiền mỗi cuối kỳ và tiền tệ. D0 là cổ tức vừa trả, D1 là kỳ tới; Gordon dùng D1. Với dự báo rõ n năm, cộng hiện giá từng khoản tới n, tính giá trị tiếp diễn ngay cuối n từ dòng tiền n+1 rồi chiết khấu giá trị đó n kỳ. Không lấy dòng tiền n làm đầu vào tăng trưởng tương lai mà quên nhân thêm (1+g), hoặc chiết khấu terminal value n+1 lần vì tử số mang chỉ số n+1. Đơn vị tỷ, triệu và mỗi cổ phần cần tách từ đầu.|Set today at t=0 and specify each period-end flow and currency. D0 is just-paid dividend and D1 next period’s dividend; Gordon uses D1. For n explicit forecast years, discount each flow through n, calculate continuing value at the end of n using the n+1 flow, then discount that value n periods. Do not forget to grow the year-n flow once, or discount terminal value n+1 periods merely because its numerator has index n+1. Separate billions, millions and per-share units at the outset."
    },
    {
      "los": [
        2
      ],
      "id": "ed-stages",
      "title": "8. Tăng trưởng ổn định và nhiều giai đoạn|8. Constant and multistage growth",
      "text": "Gordon đòi hỏi tăng trưởng g dài hạn thấp hơn suất chiết khấu k, dòng tiền và rủi ro ổn định đủ để tiếp diễn. Doanh nghiệp tăng nhanh thường cần giai đoạn rõ để dự báo doanh thu, biên, đầu tư và tài trợ trước trạng thái bền vững. Mô hình hai giai đoạn không có nghĩa mọi thứ nhảy ngay theo một g ở năm cuối: cần kiểm tra công suất, cạnh tranh và tỷ lệ tái đầu tư. Chuyển sang ổn định cũng có thể đổi ke hoặc WACC; công thức phải phản ánh suất cuối kỳ và chiết khấu trước đó đúng thời điểm.|Gordon requires long-run growth g below discount rate k and sufficiently stable cash generation and risk. Fast-growing firms often need explicit revenue, margin, investment and financing forecasts before a sustainable state. A two-stage model does not justify every driver jumping to a terminal g: test capacity, competition and reinvestment. Transition can also change ke or WACC, so the terminal rate and discounting path must reflect their respective timing."
    },
    {
      "los": [
        3
      ],
      "id": "ed-reinvest-section",
      "title": "9. Tăng trưởng cần tiền và lợi nhuận trên vốn|9. Growth needs reinvestment and returns",
      "text": "Trong mô hình ổn định đơn giản, tăng trưởng vốn chủ g=b×ROE với b tỷ lệ giữ lại, khi ROE và cấu trúc tài trợ phù hợp giữ ổn định. Không thể vừa tăng trưởng cao, vừa trả gần toàn bộ thu nhập, vừa không có nguồn tài trợ bổ sung nếu mô hình đòi vốn. Tăng trưởng chỉ tạo giá trị khi lợi nhuận tăng thêm bù chi phí vốn tương ứng; tăng doanh thu bằng dự án có NPV âm không là lợi thế. Công thức b×ROE là công cụ kiểm tra nhất quán, không máy dự đoán mọi doanh nghiệp, nhất là khi book equity âm hoặc ROE bị méo.|In a simple stable-equity setting, g=b×ROE with retention b, assuming compatible stable ROE and financing. High growth, near-total earnings payout and no additional financing cannot coexist if the business needs capital. Growth creates value when incremental returns cover the relevant capital cost; negative-NPV revenue expansion is not an advantage. The retention relation is a consistency check rather than a universal forecast, especially with negative book equity or distorted ROE."
    },
    {
      "los": [
        3
      ],
      "id": "ed-sensitivity",
      "title": "10. Terminal value và khoảng cách k−g|10. Terminal value and the k−g gap",
      "text": "Khi k−g nhỏ, một thay đổi nhẹ của suất hoặc tăng trưởng làm giá trị thay đổi lớn. Với D1=2, k=10%, g=4%, giá trị 33,33; đổi g=5% cho 40, còn k=11% và g=4% cho 28,57. Không tăng g chỉ để đạt target price. Kiểm tra phần giá trị từ giai đoạn tiếp diễn, tốc độ tăng trưởng dài hạn so với kinh tế và tái đầu tư cần thiết. Nếu g≥k trong perpetuity, công thức không cho một giá trị hữu hạn hợp lệ; số âm từ phép chia không phải giá cổ phiếu hợp lý.|A narrow k−g gap makes value highly sensitive to rate and growth changes. With D1=2, k=10% and g=4%, value is 33.33; g=5% gives 40, while k=11% and g=4% gives 28.57. Do not raise g merely to reach a target. Examine terminal-value dependence, long-run growth relative to the economy and required reinvestment. If perpetual g≥k, the formula does not provide a valid finite value; a negative quotient is not a sensible share valuation."
    },
    {
      "los": [
        4
      ],
      "id": "ed-preferred-section",
      "title": "11. Ưu đãi không mua lại, không chuyển đổi|11. Noncallable, nonconvertible preferred",
      "text": "Với cổ tức cố định được kỳ vọng trả mãi mãi, không đáo hạn, không quyền mua lại hay chuyển đổi, ưu đãi có thể được mô hình hóa như perpetuity Dp/kp. Cổ tức quy định phải dựa trên cơ sở hợp đồng, còn kp phản ánh rủi ro công cụ và điều kiện thị trường. Nếu có ngày hoàn trả và số tiền hoàn trả xác định, dùng hiện giá dòng cổ tức hữu hạn cộng giá trị hoàn trả; không tự dùng mô hình vĩnh viễn. Khả năng bỏ cổ tức, rủi ro phát hành và thuế có thể làm đơn giản hóa không phù hợp.|A fixed dividend expected forever, without maturity, call or conversion, can be modeled as a perpetuity Dp/kp. Stated dividends come from contract terms; kp reflects instrument risk and market conditions. A specified redemption date and amount instead require the present value of finite dividends plus redemption, not automatic perpetuity treatment. Omission rights, issuer risk and taxes can make the simplification inappropriate."
    },
    {
      "los": [
        4
      ],
      "id": "ed-options",
      "title": "12. Khi điều khoản làm công thức đơn giản không còn đủ|12. When provisions break the simple formula",
      "text": "Callable cho công ty quyền mua lại, thường có lợi cho công ty khi chi phí vốn giảm; người nắm chịu tái đầu tư ở lợi suất thấp hơn. Convertible cho người nắm quyền đổi thành phổ thông theo tỷ lệ, nên giá còn gắn với cổ phiếu cơ sở. Puttable có thể cho nhà đầu tư quyền bán lại nhưng khả năng thực hiện còn phụ thuộc điều kiện và khả năng trả của công ty. Không cộng hay trừ một giá trị tùy chọn tùy ý để có đáp án; trước hết vẽ các nhánh quyền, thời điểm và người lựa chọn. Định giá tùy chọn chi tiết là học phần nâng cao, ở đây cần nhận diện giới hạn của mô hình không quyền chọn.|An issuer call can be favorable when financing costs fall, exposing holders to lower-yield reinvestment. Conversion lets holders exchange into common shares, linking value to the underlying stock. A put can give investor redemption discretion, subject to terms and issuer payment ability. Do not add or subtract an arbitrary option value: first map available branches, dates and the decision maker. Detailed option valuation is advanced; here the task is to recognize limits of a plain model."
    }
  ],
  "concepts": [
    {
      "id": "ed-ddm",
      "title": "Mô hình chiết khấu cổ tức|Dividend discount model",
      "preview": "Hiện giá cổ tức kỳ vọng theo quyền đang xét.|Present value of expected dividends on the claim.",
      "text": "Dùng chi phí vốn chủ và dự báo chính sách phân phối nhất quán. D0 không thay trực tiếp D1.|Use cost of equity and a consistent distribution policy. Do not directly substitute D0 for D1.",
      "example": "D1=2, ke=10%, g=4% cho 33,33.|D1=2, ke=10%, g=4% gives 33.33.",
      "aliases": [
        "DDM",
        "mô hình chiết khấu cổ tức"
      ],
      "related": []
    },
    {
      "id": "ed-fcfe",
      "title": "Dòng tiền tự do vốn chủ|Free cash flow to equity",
      "preview": "Tiền sẵn phân phối sau đầu tư và vay ròng.|Cash available after investment and net borrowing.",
      "text": "Không đồng nghĩa tiền đã trả; mua lại và phát hành không trực tiếp vào công thức. Giữ tiền còn sẵn cho cổ đông không tự giảm FCFE.|Not cash actually paid; repurchases and issuance do not directly enter its calculation. Retaining still-available cash does not itself reduce FCFE.",
      "example": "50+8−20−5+7=40.|50+8−20−5+7=40.",
      "aliases": [
        "FCFE",
        "dòng tiền tự do vốn chủ"
      ],
      "related": []
    },
    {
      "id": "ed-fcff",
      "title": "Dòng tiền tự do doanh nghiệp|Free cash flow to firm",
      "preview": "Tiền hoạt động sẵn cho các nguồn vốn.|Operating cash available to capital providers.",
      "text": "Chiết khấu với WACC phù hợp để ra giá trị hoạt động. Không trừ lãi lần nữa trong cầu nối EBIT này.|Discount at matching WACC to operating value. Do not deduct interest again in this EBIT bridge.",
      "example": "80×75%+10−30−5=35.|80×75%+10−30−5=35.",
      "aliases": [
        "FCFF",
        "dòng tiền tự do doanh nghiệp"
      ],
      "related": []
    },
    {
      "id": "ed-ri",
      "title": "Lợi nhuận thặng dư|Residual income",
      "preview": "Thu nhập sau phí cơ hội vốn chủ.|Income after an equity opportunity charge.",
      "text": "Phí dùng book equity đầu kỳ và chi phí vốn chủ phù hợp. Lãi kế toán dương chưa đủ tạo RI dương.|The charge uses beginning book equity and appropriate cost of equity. Positive accounting profit need not imply positive RI.",
      "example": "NI 15, B0 100, ke 10% cho RI 5.|NI 15, B0 100, ke 10% give RI 5.",
      "aliases": [
        "residual income",
        "lợi nhuận thặng dư"
      ],
      "related": []
    },
    {
      "id": "ed-terminal",
      "title": "Giá trị tiếp diễn|Terminal value",
      "preview": "Giá trị tại cuối kỳ dự báo rõ của dòng tiền tiếp theo.|End-of-explicit-period value of subsequent cash flows.",
      "text": "Dòng tiền n+1 dùng để định giá tại n trong Gordon. Không chiết khấu ba kỳ chỉ vì D3.|The n+1 flow determines value at n under Gordon. D3 does not imply three-period discounting of TV2.",
      "example": "TV2 dùng D3 rồi chiết khấu hai kỳ về hôm nay.|TV2 uses D3 and is discounted two periods to today.",
      "aliases": [
        "giá trị tiếp diễn",
        "terminal value"
      ],
      "related": []
    },
    {
      "id": "ed-growth",
      "title": "Tăng trưởng ổn định|Stable growth",
      "preview": "Tốc độ dài hạn g tương thích với trạng thái bền vững.|Long-run g compatible with a sustainable state.",
      "text": "Trong perpetuity cần g thấp hơn suất chiết khấu. Ổn định không chỉ là chọn một con số nhỏ.|Perpetuity requires g below the discount rate. Stability is more than choosing a small number.",
      "example": "D1=2, ke−g=6% cho 33,33.|D1=2 and ke−g=6% give 33.33.",
      "aliases": [
        "tăng trưởng ổn định",
        "stable growth"
      ],
      "related": []
    },
    {
      "id": "ed-reinvestment",
      "title": "Tái đầu tư hỗ trợ tăng trưởng|Growth-supporting reinvestment",
      "preview": "Vốn cần giữ hoặc huy động để tạo dòng tiền tương lai.|Capital retained or raised to support future flows.",
      "text": "Tốc độ tăng trưởng và khả năng phân phối cần khớp nhu cầu vốn. Không giữ g cao đồng thời bỏ mọi tái đầu tư vô căn cứ.|Growth and distribution capacity must match capital needs. Do not combine high growth with unsupported zero reinvestment.",
      "example": "Giữ 40%, ROE ổn định 15% cho g 6% trong mô hình.|40% retention and stable 15% ROE imply 6% g in the model.",
      "aliases": [
        "tái đầu tư",
        "reinvestment"
      ],
      "related": []
    },
    {
      "id": "ed-duration",
      "title": "Độ nhạy giả định dài hạn|Long-horizon assumption sensitivity",
      "preview": "Phần giá trị xa làm mô hình nhạy với k và g.|Distant value can make the model sensitive to k and g.",
      "text": "Phân tích kịch bản và tỷ trọng terminal value để nhận diện phụ thuộc. Độ nhạy không chứng minh chọn giả định lạc quan.|Use scenarios and terminal-value share to reveal dependence. Sensitivity does not justify optimistic assumptions.",
      "example": "Từ g 4% lên 5%, ke 10%, D1 2: giá từ 33,33 lên 40.|Raising g 4% to 5% at ke 10%, D1 2 moves value 33.33 to 40.",
      "aliases": [
        "độ nhạy",
        "sensitivity"
      ],
      "related": []
    },
    {
      "id": "ed-preferred",
      "title": "Ưu đãi vĩnh viễn đơn giản|Plain perpetual preferred",
      "preview": "Cổ tức cố định vô hạn không quyền tùy chọn.|An infinite fixed dividend without contingencies.",
      "text": "Dùng Dp/kp khi điều kiện perpetuity phù hợp. Ngày hoàn trả hữu hạn cần mô hình khác.|Use Dp/kp when perpetuity conditions hold. Finite redemption needs another model.",
      "example": "Dp 6, kp 8% cho 75.|Dp 6 and kp 8% give 75.",
      "aliases": [
        "ưu đãi không mua lại",
        "plain preferred"
      ],
      "related": []
    },
    {
      "id": "ed-call",
      "title": "Quyền mua lại của tổ chức phát hành|Issuer call",
      "preview": "Quyền chọn hoàn trả theo điều khoản thuộc công ty.|Issuer discretion to redeem under specified terms.",
      "text": "Có thể hạn chế tăng giá khi suất yêu cầu giảm. Không coi nhà đầu tư là người quyết định call.|Can restrict upside when required yields fall. The investor does not control an issuer call.",
      "example": "Ưu đãi cổ tức 6 có thể bị gọi lại theo mức hợp đồng.|A 6-dividend preferred may be called at its contractual amount.",
      "aliases": [
        "callable",
        "quyền mua lại"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "ed-fcfe-formula",
      "name": "Cầu nối FCFE giản lược|Simplified FCFE bridge",
      "eq": "FCFE=NI+DA−CapEx−ΔNWC+NB",
      "vars": "NI thu nhập thuộc phổ thông; DA khấu hao cộng lại; CapEx đầu tư tài sản cố định; ΔNWC tăng vốn lưu động vận hành không tiền, không nợ tài trợ; NB nợ mới trừ trả gốc. Cùng kỳ, cùng tiền tệ.|NI common-attributable income; DA depreciation added back; CapEx capital investment; ΔNWC increase in noncash operating working capital excluding funding debt; NB new borrowing less principal repaid. Same period and currency.",
      "example": "50+8−20−5+7=40.|50+8−20−5+7=40.",
      "trap": "Giả định điều chỉnh khác đã xử lý; không cộng phát hành cổ phần hoặc trừ mua lại.|Assumes other adjustments handled; do not add equity issuance or subtract repurchases."
    },
    {
      "id": "ed-fcff-formula",
      "name": "Cầu nối FCFF từ EBIT|FCFF bridge from EBIT",
      "eq": "FCFF=EBIT×(1−T)+DA−CapEx−ΔNWC",
      "vars": "EBIT lợi nhuận hoạt động trước lãi thuế; T thuế suất hoạt động áp dụng; DA khấu hao; CapEx đầu tư; ΔNWC tăng vốn lưu động vận hành; FCFF tiền trước phân chia nguồn tài trợ.|EBIT operating earnings before interest and tax; T applicable operating tax rate; DA depreciation; CapEx capital investment; ΔNWC operating working-capital increase; FCFF pre-financing cash.",
      "example": "80×(1−25%)+10−30−5=35.|80×(1−25%)+10−30−5=35.",
      "trap": "Không dùng máy móc T danh nghĩa khi lỗ, thuế hoãn lại hoặc lợi ích thuế chưa dùng được.|Do not blindly use statutory T with losses, deferred tax or unusable shields."
    },
    {
      "id": "ed-residual",
      "name": "Residual income một kỳ|One-period residual income",
      "eq": "RIₜ=NIₜ−kₑ×B_{t-1}",
      "vars": "RIₜ lợi nhuận thặng dư kỳ t; NIₜ thu nhập phổ thông kỳ t; kₑ chi phí vốn chủ mỗi kỳ; B_{t-1} book equity đầu kỳ.|RIₜ period-t residual income; NIₜ common income; kₑ periodic cost of equity; B_{t-1} beginning book equity.",
      "example": "15−10%×100=5.|15−10%×100=5.",
      "trap": "Dùng vốn đầu kỳ, không tự thay bằng vốn cuối kỳ.|Use beginning, not automatically ending, equity."
    },
    {
      "id": "ed-ri-value",
      "name": "Giá trị theo residual income, minh họa hai kỳ|Residual-income value, two-period illustration",
      "eq": "V₀=B₀+frac(RI₁;1+kₑ)+frac(RI₂+TV₂;(1+kₑ)²)",
      "vars": "V₀ giá trị vốn chủ hiện tại; B₀ book equity hiện tại; RI₁,RI₂ residual income hai kỳ; TV₂ giá trị residual income sau kỳ 2 tại t=2; kₑ chi phí vốn chủ.|V₀ current equity value; B₀ current book equity; RI₁,RI₂ first two residual incomes; TV₂ value at t=2 of residual incomes after year 2; kₑ cost of equity.",
      "example": "B₀=100, RI₁=RI₂=5, kₑ=10%, TV₂=50: V₀=150.|B₀=100, RI₁=RI₂=5, kₑ=10%, TV₂=50: V₀=150.",
      "trap": "Đòi hệ thống kế toán và clean surplus đã điều chỉnh nhất quán.|Requires consistent adjusted accounting and clean-surplus treatment."
    },
    {
      "id": "ed-gordon",
      "name": "Gordon cho cổ tức tăng đều|Gordon dividend growth",
      "eq": "V₀=frac(D₁;kₑ−g)",
      "vars": "V₀ giá trị một cổ phần hiện tại; D₁ cổ tức kỳ tới; kₑ suất yêu cầu vốn chủ mỗi kỳ; g tăng trưởng cùng kỳ vĩnh viễn, g<kₑ.|V₀ current share value; D₁ next-period dividend; kₑ periodic required equity return; g matching perpetual growth with g<kₑ.",
      "example": "D₁=2, kₑ=10%, g=4%: V₀≈33,33.|D₁=2, kₑ=10%, g=4%: V₀≈33.33.",
      "trap": "D₀ cần nhân (1+g) trước nếu đang ở trạng thái tăng đều.|Grow D₀ by (1+g) first when already in stable growth."
    },
    {
      "id": "ed-multistage",
      "name": "DDM hai năm rõ rồi tiếp diễn|Two explicit years then continuation",
      "eq": "V₀=frac(D₁;1+kₑ)+frac(D₂+TV₂;(1+kₑ)²)",
      "vars": "D₁,D₂ cổ tức cuối năm 1,2; TV₂ giá trị cổ tức sau năm 2 tại cuối năm 2; kₑ suất năm giả định không đổi; V₀ giá trị hiện tại.|D₁,D₂ year-end 1,2 dividends; TV₂ year-2-end value of later dividends; kₑ constant annual equity rate; V₀ current value.",
      "example": "D₁=2,2; D₂=2,42; TV₂=41,9467; kₑ=10%: V₀≈38,6667.|D₁=2.2; D₂=2.42; TV₂=41.9467; kₑ=10%: V₀≈38.6667.",
      "trap": "Không cộng TV₂ chưa chiết khấu; không chiết khấu TV₂ ba năm.|Do not add undiscounted TV₂ or discount it three years."
    },
    {
      "id": "ed-terminal-value",
      "name": "Giá trị tiếp diễn tại năm n|Continuing value at year n",
      "eq": "TV_n=frac(CF_{n+1};k−g)",
      "vars": "TV_n giá trị tại cuối n; CF_{n+1} dòng tiền năm kế tiếp; k suất phù hợp loại dòng tiền; g tăng trưởng dài hạn cùng kỳ và thấp hơn k.|TV_n end-n value; CF_{n+1} next-year flow; k rate matching the cash-flow claim; g matching long-run growth below k.",
      "example": "D₃=2,5168; k=10%, g=4%: TV₂≈41,9467.|D₃=2.5168; k=10%, g=4%: TV₂≈41.9467.",
      "trap": "FCFF dùng WACC, dòng vốn chủ dùng kₑ; TV có cùng đơn vị CF.|FCFF uses WACC, equity flows use kₑ; TV has the same units as CF."
    },
    {
      "id": "ed-sustainable",
      "name": "Tăng trưởng vốn chủ ổn định giản lược|Simplified stable equity growth",
      "eq": "g=b×ROE",
      "vars": "g tăng trưởng; b tỷ lệ giữ lại thu nhập; ROE lợi nhuận trên vốn chủ phù hợp; giả định ROE và chính sách tài trợ ổn định.|g growth; b earnings retention; ROE consistent return on equity; assumes stable ROE and financing policy.",
      "example": "40%×15%=6%.|40%×15%=6%.",
      "trap": "Đây là quan hệ kiểm tra trong mô hình, không dự báo chắc chắn; book equity âm cần thận trọng.|A model consistency relation, not a guaranteed forecast; negative book equity complicates interpretation."
    },
    {
      "id": "ed-preferred-value",
      "name": "Ưu đãi vĩnh viễn không quyền chọn|Plain perpetual preferred value",
      "eq": "Vₚ=frac(Dₚ;kₚ)",
      "vars": "Vₚ giá trị ưu đãi; Dₚ cổ tức cố định mỗi kỳ dự kiến trả vô hạn; kₚ suất yêu cầu cùng kỳ dương; không callable hoặc convertible.|Vₚ preferred value; Dₚ fixed periodic dividend expected indefinitely; kₚ positive matched-period required return; no call or conversion.",
      "example": "6/8%=75.|6/8%=75.",
      "trap": "Có kỳ hoàn trả hay tùy chọn thì phải sửa mô hình.|Redemption dates or options require model changes."
    },
    {
      "id": "ed-finite-pref",
      "name": "Ưu đãi hai kỳ có hoàn trả|Two-period redeeming preferred",
      "eq": "Vₚ=frac(Dₚ;1+kₚ)+frac(Dₚ+F;(1+kₚ)²)",
      "vars": "Dₚ cổ tức cuối mỗi kỳ; F khoản hoàn trả cuối kỳ 2; kₚ suất yêu cầu mỗi kỳ; Vₚ giá trị hiện tại. Giả định trả đủ, không quyền chọn khác.|Dₚ each period-end dividend; F redemption at end 2; kₚ periodic required return; Vₚ present value. Assumes full payment and no other options.",
      "example": "Dₚ=6, F=100, kₚ=6%: Vₚ=100.|Dₚ=6, F=100, kₚ=6%: Vₚ=100.",
      "trap": "Công thức hữu hạn này không phải perpetuity Dₚ/kₚ theo mặc định.|This finite model is not automatically the perpetuity Dₚ/kₚ."
    }
  ],
  "examples": [
    {
      "id": "ed-fcfe-case",
      "los": [
        1
      ],
      "title": "Tiền sẵn phân phối và tiền thực trả|Capacity versus actual distribution",
      "facts": "Thu nhập phổ thông 50 triệu, khấu hao 8, capex 20, tăng vốn lưu động vận hành không tiền 5, vay ròng 7. Công ty trả cổ tức 10, mua lại 12, phát hành cổ phần 3. Không điều chỉnh khác.|Common income 50 million, depreciation 8, capex 20, noncash operating working-capital investment 5, net borrowing 7. Dividends 10, repurchases 12, equity issuance 3. No other adjustments.",
      "answer": "FCFE=40. Dòng tiền ròng của ba giao dịch với cổ đông là 10+12−3=19, không phải FCFE. Giữ phần tiền sẵn phân phối không đổi định nghĩa FCFE; phát hành mới ảnh hưởng số cổ phần và phân phối quyền, cần xử lý nhất quán trong mô hình mỗi cổ phần, không cộng 3 trực tiếp vào FCFE.|FCFE=40. Net cash in the three shareholder transactions is 10+12−3=19, not FCFE. Retaining available cash does not change its definition; new issuance affects shares and claims and needs consistent per-share treatment, not a direct addition of 3 to FCFE."
    },
    {
      "id": "ed-two-stage-case",
      "los": [
        2,
        3
      ],
      "title": "Hai năm tăng nhanh rồi bền vững|Two high-growth years then stability",
      "facts": "D0 vừa trả 2 mỗi cổ phần. Dự báo cổ tức tăng 10% trong hai năm, rồi 4% mãi mãi từ năm 3. ke=10% không đổi, cổ tức cuối năm, bỏ thuế và phí.|Just-paid D0 is 2 per share. Dividends grow 10% for two years then 4% forever from year 3. Constant ke=10%, year-end payments, no taxes or fees.",
      "answer": "D1=2,2; D2=2,42; D3=2,5168. TV2=D3/0,06=41,9467. V0=2,2/1,1+(2,42+41,9467)/1,1²=38,6667. Hiện giá TV≈34,6667 chiếm khoảng 89,66% giá trị: cần phản biện g, ke và khả năng duy trì cổ tức, không chỉ báo con số 38,67.|D1=2.2; D2=2.42; D3=2.5168. TV2=D3/.06=41.9467. V0=2.2/1.1+(2.42+41.9467)/1.1²=38.6667. PV of TV≈34.6667 is about 89.66% of value: challenge growth, required return and payout sustainability rather than report 38.67 alone."
    },
    {
      "id": "ed-fcff-case",
      "los": [
        1,
        2
      ],
      "title": "Không dùng nhầm FCFF làm giá phổ thông|Do not mistake FCFF value for common equity",
      "facts": "FCFF kỳ tới 6 triệu, tăng đều 2%, WACC 8%. Nợ thị trường 30 triệu, tiền dư ngoài hoạt động 5 triệu không có trong FCFF. Không ưu đãi hay NCI, 10 triệu cổ phần.|Next-year FCFF 6 million grows at 2%, WACC 8%. Market debt 30 million and surplus nonoperating cash 5 million excluded from FCFF. No preferred or NCI; ten million shares.",
      "answer": "EV=6/(8%−2%)=100 triệu. Phổ thông=100−30+5=75 triệu, mỗi cổ phần 7,50. Dùng ke thay WACC hoặc lấy 100/10 làm giá cổ phần sẽ sai quyền. Nếu 5 tiền đã có trong mô hình định giá thì không cộng lần nữa.|EV=6/(8%−2%)=100 million. Common equity=100−30+5=75 million, or 7.50 per share. Using ke instead of WACC or calling 100/10 the share price mismatches claims. Do not add the cash twice if already valued."
    },
    {
      "id": "ed-ri-case",
      "los": [
        1
      ],
      "title": "Có lãi bao nhiêu mới bù chi phí vốn?|How much income covers equity cost?",
      "facts": "B0=100 mỗi cổ phần, thu nhập 15 mỗi năm, ke=10%. Giả định book equity giữ 100 do phân phối bằng thu nhập, clean surplus, không phát hành khác và RI=5 duy trì vô hạn.|B0=100 per share, annual income 15, ke=10%. Book stays 100 because distributions equal income, clean surplus holds, no other issuance and RI=5 continues forever.",
      "answer": "Phí vốn chủ 10, RI=5, V0=100+5/10%=150. Nếu NI chỉ 8 với book đầu kỳ 100, RI kỳ đó là −2 dù vẫn có lãi kế toán. Perpetuity RI=5 là giả định mạnh cần phản biện, không mặc định doanh nghiệp nào cũng giữ mãi lợi thế.|Equity charge is 10, RI=5 and V0=100+5/10%=150. NI of 8 on beginning book 100 instead gives period RI=−2 despite positive accounting profit. Perpetual RI=5 is a strong assumption, not an automatic permanent competitive advantage."
    },
    {
      "id": "ed-preferred-case",
      "los": [
        4
      ],
      "title": "Ưu đãi 6% bán dưới mệnh giá|A 6% preferred below par",
      "facts": "Ưu đãi mệnh giá 100, cổ tức cố định 6 mỗi năm, không mua lại, không chuyển đổi, không đáo hạn, dự kiến trả đầy đủ. Nhà đầu tư yêu cầu 8%. So với công cụ có quyền gọi lại.|Par is 100 with fixed annual dividend 6, no call, conversion or maturity and full expected payment. Required return is 8%. Compare a callable instrument.",
      "answer": "Giá mô hình plain là 6/8%=75, không phải 100. Thêm call làm payoff phụ thuộc lựa chọn công ty và điều khoản; không giữ nguyên công thức vĩnh viễn rồi bảo đảm vẫn đúng. Nếu suất yêu cầu giảm, giá plain tăng nhưng call có thể hạn chế tăng giá của công cụ thực tế.|Plain value is 6/8%=75, not 100. A call makes payoff depend on issuer choices and terms; the perpetuity cannot remain an assured answer. Falling required returns raise plain value, while a call can constrain actual upside."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "ed-q01",
      "question": "NI phổ thông 50, DA 8, capex 20, tăng NWC vận hành 5, vay ròng 7. FCFE?|Common NI 50, DA 8, capex 20, operating NWC increase 5, net borrowing 7. FCFE?",
      "options": [
        "40|40",
        "26|26",
        "43|43"
      ],
      "correct": 0,
      "explanation": "50+8−20−5+7=40.|50+8−20−5+7=40.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ed-q02",
      "question": "FCFE theo vận hành/đầu tư/vay là 40. Cổ tức 10, mua lại 12, phát hành 3, không ảnh hưởng gián tiếp khác. FCFE sau các giao dịch này?|Operating/investment/borrowing FCFE is 40. Dividends 10, repurchases 12, issuance 3, no other indirect changes. FCFE after these transactions?",
      "options": [
        "19|19",
        "40|40",
        "21|21"
      ],
      "correct": 1,
      "explanation": "Mua lại và phát hành không trực tiếp đi vào FCFE; 19 là phân phối ròng thực tế ở các giao dịch đã nêu.|Repurchases and issuance do not directly enter FCFE; 19 is these transactions’ actual net distribution.",
      "type": "misconception"
    },
    {
      "los": 1,
      "id": "ed-q03",
      "question": "EBIT 80, T=25%, DA 10, capex 30, tăng NWC 5. FCFF?|EBIT 80, T=25%, DA 10, capex 30, NWC increase 5. FCFF?",
      "options": [
        "55|55",
        "15|15",
        "35|35"
      ],
      "correct": 2,
      "explanation": "80×0,75+10−30−5=35.|80×.75+10−30−5=35.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ed-q04",
      "question": "B0=100, NI kỳ tới 15, ke=10%. RI kỳ tới?|B0=100, next-period NI 15, ke=10%. Next-period RI?",
      "options": [
        "5|5",
        "15|15",
        "−5|−5"
      ],
      "correct": 0,
      "explanation": "15−0,1×100=5.|15−.1×100=5.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ed-q05",
      "question": "B0=100, NI=8, ke=10%. RI?|B0=100, NI=8, ke=10%. RI?",
      "options": [
        "2|2",
        "−2|−2",
        "8|8"
      ],
      "correct": 1,
      "explanation": "8−10=−2; lãi kế toán dương chưa đủ.|8−10=−2; positive accounting income is insufficient.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "ed-q06",
      "question": "FCFE được chiết khấu bằng ke rồi cần trừ toàn bộ nợ thị trường lần nữa không?|After discounting FCFE at ke, should full market debt be subtracted again?",
      "options": [
        "Có vì mọi mô hình đều trừ nợ|Yes because all models subtract debt",
        "Có nếu có cổ tức|Yes if dividends exist",
        "Không trong mô hình vốn chủ nhất quán; dòng tiền đã sau tài trợ nợ|No in a consistent equity model; flows already reflect debt financing"
      ],
      "correct": 2,
      "explanation": "Cầu nối trừ nợ thuộc định giá trước quyền tài trợ như FCFF.|Debt subtraction bridges a pre-financing claim such as FCFF.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "ed-q07",
      "question": "D1=2, ke=10%, g=4% vĩnh viễn. Giá trị Gordon?|D1=2, ke=10%, perpetual g=4%. Gordon value?",
      "options": [
        "33,33|33.33",
        "20|20",
        "50|50"
      ],
      "correct": 0,
      "explanation": "2/(0,1−0,04)=33,3333.|2/(.1−.04)=33.3333.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ed-q08",
      "question": "D0=2 vừa trả, g=4% ổn định, ke=10%. Giá trị?|Just-paid D0=2, stable g=4%, ke=10%. Value?",
      "options": [
        "33,33|33.33",
        "34,67|34.67",
        "32|32"
      ],
      "correct": 1,
      "explanation": "D1=2,08; 2,08/0,06=34,6667.|D1=2.08; 2.08/.06=34.6667.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ed-q09",
      "question": "D1=2,2, D2=2,42, D3=2,5168, g dài hạn 4%, ke=10%. TV tại cuối năm 2?|D1=2.2, D2=2.42, D3=2.5168, long-run g=4%, ke=10%. TV at end 2?",
      "options": [
        "40,33|40.33",
        "38,67|38.67",
        "41,95|41.95"
      ],
      "correct": 2,
      "explanation": "2,5168/0,06=41,9467; dùng D3 tại thời điểm 2.|2.5168/.06=41.9467; D3 prices continuation at time 2.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ed-q10",
      "question": "D1=2,2, D2=2,42, TV2=41,9466667, ke=10%. V0?|D1=2.2, D2=2.42, TV2=41.9466667, ke=10%. V0?",
      "options": [
        "38,67|38.67",
        "45,57|45.57",
        "35,52|35.52"
      ],
      "correct": 0,
      "explanation": "2,2/1,1+(2,42+41,9466667)/1,1²≈38,6667.|2.2/1.1+(2.42+41.9466667)/1.1²≈38.6667.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ed-q11",
      "question": "FCFF1=6 triệu, g=2%, WACC=8%, nợ 30, tiền dư 5, không quyền khác, 10 triệu cổ phần. Giá trị mỗi cổ phần?|FCFF1=6 million, g=2%, WACC=8%, debt 30, surplus cash 5, no other claims, ten million shares. Per share?",
      "options": [
        "10|10",
        "7,50|7.50",
        "6,50|6.50"
      ],
      "correct": 1,
      "explanation": "[6/0,06−30+5]/10=7,50.|[6/.06−30+5]/10=7.50.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "ed-q12",
      "question": "B0=100, RI 5 mỗi năm mãi mãi, ke=10%, giả định residual-income nhất quán. V0?|B0=100, perpetual annual RI 5, ke=10%, consistent residual-income assumptions. V0?",
      "options": [
        "50|50",
        "105|105",
        "150|150"
      ],
      "correct": 2,
      "explanation": "100+5/0,1=150.|100+5/.1=150.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "ed-q13",
      "question": "b=40%, ROE ổn định 15%, giả định tài trợ phù hợp. g?|b=40%, stable ROE=15%, compatible financing. g?",
      "options": [
        "6%|6%",
        "15%|15%",
        "40%|40%"
      ],
      "correct": 0,
      "explanation": "0,4×0,15=0,06.|.4×.15=.06.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "ed-q14",
      "question": "Gordon có g≥ke mãi mãi. Kết luận đúng?|Gordon assumes perpetual g≥ke. Correct conclusion?",
      "options": [
        "Chấp nhận số âm như giá cổ phần|Accept a negative quotient as share price",
        "Không có giá trị hữu hạn hợp lệ theo điều kiện mô hình|No valid finite value under the model conditions",
        "Giá trị luôn bằng mệnh giá|Value always equals par"
      ],
      "correct": 1,
      "explanation": "Giả định vi phạm điều kiện hội tụ.|The assumption violates convergence conditions.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ed-q15",
      "question": "D1=2, ke=10%, g tăng từ 4% lên 5%, D1 giữ nguyên. Giá trị mới?|D1=2, ke=10%, g rises from 4% to 5%, D1 fixed. New value?",
      "options": [
        "33,33|33.33",
        "28,57|28.57",
        "40|40"
      ],
      "correct": 2,
      "explanation": "2/(0,1−0,05)=40; minh họa độ nhạy.|2/(.1−.05)=40, illustrating sensitivity.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "ed-q16",
      "question": "D1=2, g=4%, ke tăng lên 11%. Giá trị?|D1=2, g=4%, ke rises to 11%. Value?",
      "options": [
        "28,57|28.57",
        "40|40",
        "33,33|33.33"
      ],
      "correct": 0,
      "explanation": "2/(0,11−0,04)=28,5714.|2/(.11−.04)=28.5714.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "ed-q17",
      "question": "Dự báo tăng trưởng cao nhưng capex và NWC bằng không, không giải thích. Nên làm gì?|High growth with zero capex and NWC investment, unexplained. What should be done?",
      "options": [
        "Chấp nhận vì tăng trưởng luôn tốt|Accept because growth is always good",
        "Kiểm tra cơ chế tạo tăng trưởng và nhu cầu vốn|Examine growth mechanisms and capital needs",
        "Chỉ nâng g để đạt target|Only raise g to meet the target"
      ],
      "correct": 1,
      "explanation": "Cần mô hình vận hành nhất quán, không chỉ phép chia.|A consistent operating model matters beyond arithmetic.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "ed-q18",
      "question": "90% giá trị đến từ terminal value. Điều gì hợp lý nhất?|90% of value comes from terminal value. Most appropriate response?",
      "options": [
        "Chắc chắn sai toàn bộ|The model is certainly entirely wrong",
        "Chắc chắn đúng vì tương lai dài|Certainly correct because the future is long",
        "Tăng kiểm tra k, g, trạng thái ổn định và dải giá trị|Stress k, g, the stable state and value ranges"
      ],
      "correct": 2,
      "explanation": "Tỷ trọng lớn nêu phụ thuộc giả định, chưa tự kết luận đúng sai.|A large share shows assumption dependence, not automatic validity or invalidity.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "ed-q19",
      "question": "Ưu đãi cổ tức 6 cố định vô hạn, kp=8%, không quyền chọn, trả đủ. Giá trị?|Perpetual fixed dividend 6, kp=8%, no options, full payment. Value?",
      "options": [
        "75|75",
        "100|100",
        "48|48"
      ],
      "correct": 0,
      "explanation": "6/0,08=75.|6/.08=75.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "ed-q20",
      "question": "Cổ tức ưu đãi 6, kp giảm từ 8% xuống 6%, công cụ plain vĩnh viễn. Giá trị mới?|Plain perpetual preferred dividend 6; kp falls from 8% to 6%. New value?",
      "options": [
        "75|75",
        "100|100",
        "6|6"
      ],
      "correct": 1,
      "explanation": "6/0,06=100 trong mô hình không quyền chọn.|6/.06=100 in the no-option model.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "ed-q21",
      "question": "Thêm quyền call cho công ty có thể làm gì khi suất yêu cầu giảm?|What can an issuer call do when required returns fall?",
      "options": [
        "Bảo đảm người nắm hưởng toàn bộ tăng giá perpetuity|Guarantee all perpetuity upside for holders",
        "Biến call thành quyền của nhà đầu tư|Turn the call into investor discretion",
        "Giới hạn tăng giá và gây rủi ro tái đầu tư|Constrain upside and create reinvestment risk"
      ],
      "correct": 2,
      "explanation": "Quyền thuộc bên phát hành, phụ thuộc điều khoản.|The issuer controls the right under its terms.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "ed-q22",
      "question": "Ưu đãi trả 6 cuối mỗi năm, hoàn trả 100 cuối năm 2, kp=6%, không quyền khác. Giá trị?|Preferred pays 6 at each year-end and redeems 100 at end 2, kp=6%, no other rights. Value?",
      "options": [
        "100|100",
        "75|75",
        "112|112"
      ],
      "correct": 0,
      "explanation": "6/1,06+106/1,06²=100.|6/1.06+106/1.06²=100.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "ed-q23",
      "question": "Ưu đãi convertible khác plain ở đâu?|How does convertible preferred differ from plain preferred?",
      "options": [
        "Không bao giờ trả cổ tức|It never pays dividends",
        "Có nhánh đổi sang công cụ khác cần đánh giá|It has an exchange branch requiring evaluation",
        "Luôn có giá bằng Dp/kp|Its value always equals Dp/kp"
      ],
      "correct": 1,
      "explanation": "Quyền chuyển đổi gắn với tỷ lệ, thời điểm và giá trị công cụ nhận.|Conversion depends on ratio, timing and the received instrument’s value.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "ed-q24",
      "question": "Trước dùng Dp/kp cần kiểm tra gì?|Before using Dp/kp, what should be checked?",
      "options": [
        "Chỉ tên công ty|Only issuer name",
        "Chỉ mệnh giá|Only par value",
        "Tính vô hạn, dòng cổ tức kỳ vọng, suất cùng kỳ và quyền tùy chọn|Perpetuity, expected dividends, matched rate and contingencies"
      ],
      "correct": 2,
      "explanation": "Giả định plain perpetuity không đúng cho mọi cổ phần ưu đãi.|Plain perpetuity assumptions do not fit every preferred share.",
      "type": "application"
    }
  ],
  "recall": "FCFE bằng 40 nhưng công ty chỉ trả cổ tức 10 có nghĩa FCFE sai không?|Does FCFE 40 with dividends of only 10 mean FCFE is wrong?",
  "recallAnswer": "Không tự động. FCFE là khả năng phân phối sau đầu tư và vay ròng, cổ tức là quyết định thực trả; kiểm tra tiền giữ lại có thực sẵn cho cổ đông và tránh tính hai lần.|Not automatically. FCFE is capacity after investment and net borrowing, while dividends are actual payouts; verify retained cash availability and avoid double counting."
});})();
