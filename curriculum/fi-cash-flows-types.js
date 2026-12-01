/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-cash-flows-types",
  "batch": 51,
  "pdfPage": 19,
  "moduleTitle": "Fixed-Income Cash Flows and Types",
  "title": "Dòng tiền, quyền chọn và nơi phát hành|Fixed-Income Cash Flows and Types",
  "lead": "Dòng tiền là lịch số tiền có điều kiện, không chỉ một coupon. So sánh bullet, amortization, lãi thả nổi và các quyền làm thay đổi thời điểm hoặc loại claim.|Cash flow is a conditional schedule rather than a coupon alone. Compare bullet repayment, amortization, floating interest and rights that change timing or claim type.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-cash-flows-and-types"
    ],
    [
      "CFA · 2027 Level I outline",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "So sánh cấu trúc dòng tiền và quyền phụ thuộc điều kiện của issuer và investor.|Compare cash-flow structures and contingent issuer/investor rights.",
    "Giải thích tác động của môi trường pháp lý, quy định và thuế tới phát hành/giao dịch.|Explain how legal, regulatory and tax settings affect issuance and trading."
  ],
  "losLinks": [
    [
      [
        "fi2-bullet",
        "fi2-amortizing",
        "fi2-floating",
        "fi2-inflation",
        "fi2-call",
        "fi2-convertible"
      ],
      [
        "fi2-annuity",
        "fi2-principal",
        "fi2-floating-cash",
        "fi2-indexed-face",
        "fi2-conversion"
      ]
    ],
    [
      [
        "fi2-eurobond",
        "fi2-tax"
      ],
      [
        "fi2-after-tax",
        "fi2-tax-equivalent"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi2-repayment",
      "title": "1. Vẽ lịch trả gốc trước lịch trả lãi|1. Draw principal repayment before interest",
      "text": "Bullet bond hoàn gốc một lần ở ngày cuối, cùng coupon cuối nếu có. Zero-coupon không trả coupon định kỳ và thường phát hành discount; lợi tức đến từ chênh giá và hoàn trả, vẫn có default và rate risk. Fully amortizing trả hết gốc dần; partially amortizing để lại balloon cuối. Sinking fund yêu cầu issuer hoàn một phần theo cơ chế hợp đồng, có thể mua lại hoặc rút thăm; không đồng nghĩa mọi holder nhận cùng một phần gốc mỗi kỳ. Cash-flow waterfall phân bổ cash theo thứ tự ở mỗi kỳ: trong ví dụ có cash 12, senior interest 3 rồi senior principal 5 được trả trước, còn 4 cho tranche dưới theo terms. Đây là phân bổ cash đang hoạt động, khác liquidation waterfall khi xử lý tài sản; ABS modules sẽ đi sâu triggers và tranches. Khi so sánh instruments, lập bảng opening principal, interest, principal repaid và closing principal.|A bullet redeems principal once at the end, alongside the final coupon if applicable. A zero has no periodic coupon and often issues at a discount; return comes from price and redemption, with default and rate risk remaining. Fully amortizing debt repays all principal progressively; partial amortization leaves a final balloon. A sinking fund requires scheduled retirement under contractual mechanisms, potentially purchases or drawings; not every holder necessarily receives the same principal fraction each period. A cash-flow waterfall allocates periodic cash by priority: with cash 12, pay senior interest 3 and senior principal 5 first, leaving 4 for the junior tranche under stated terms. This ongoing allocation differs from an asset-liquidation waterfall; later ABS modules develop triggers and tranches. Compare opening principal, interest, principal repayment and closing principal."
    },
    {
      "los": [
        1
      ],
      "id": "fi2-amortization",
      "title": "2. Equal principal khác level payment|2. Equal principal versus level payment",
      "text": "Với equal principal, cùng tiền gốc được trả mỗi kỳ; interest tính trên dư nợ đầu kỳ nên tổng payment giảm nếu rate không đổi. Với level payment, tổng payment cố định và phần interest giảm, phần principal tăng. Công thức annuity áp dụng cho rate kỳ cố định, kỳ đều, trả cuối kỳ, không fee hoặc balloon. Nếu rate bằng 0, payment là face chia số kỳ thay vì dùng biểu thức chia 0. Không áp một công thức level-payment cho mọi bond có chữ amortizing; phải đọc lịch cụ thể.|Equal-principal debt repays the same principal amount each period; interest on declining opening balance makes total payments fall at a fixed rate. Level-payment debt keeps total payment constant while interest falls and principal repayment rises. The annuity formula assumes fixed period rate, regular end-period payments, no fee and no balloon. At zero rate payment is face divided by periods rather than a division-by-zero expression. Do not apply level-payment formulas to every amortizing bond; read the actual schedule."
    },
    {
      "los": [
        1
      ],
      "id": "fi2-floater",
      "title": "3. Floating rate: rate nào, quan sát lúc nào?|3. Floating rates: which rate observed when?",
      "text": "Floating-rate coupon thường dùng market reference rate cộng contractual spread. Tách reference observation, reset date, accrual period và payment date; rate có thể quan sát trước hoặc tổng hợp trong kỳ tùy hợp đồng. Spread hợp đồng không phải credit spread thị trường hiện tại. Cap giới hạn trần coupon, floor tạo sàn theo định nghĩa; phải biết chúng áp vào reference hay all-in rate. Reset có thể giảm sensitivity lãi suất nhưng không xóa credit, liquidity, basis hoặc reset-lag risk. Gần par ở reset chỉ là xấp xỉ với required margin phù hợp và điều kiện khác không đổi.|Floating coupons commonly use a market reference plus a contractual spread. Separate observation, reset, accrual and payment dates; rates may be observed in advance or compounded in arrears under the contract. The contractual margin is not today’s market credit spread. A cap limits and a floor supports the defined rate; identify whether each applies to the reference or all-in rate. Resetting may reduce interest-rate sensitivity but does not remove credit, liquidity, basis or reset-lag risk. Near-par reset pricing is only an approximation with a matching required margin and other conditions unchanged."
    },
    {
      "los": [
        1
      ],
      "id": "fi2-other-coupons",
      "title": "4. Step-up, PIK và inflation-linked|4. Step-up, PIK and inflation linkage",
      "text": "Step-up coupon tăng theo lịch đã định; một coupon thay đổi theo credit rating hoặc sustainability target lại có trigger cần kiểm tra. Payment-in-kind ghi thêm nợ thay vì chi cash ngay: income kế toán hoặc claim tăng không phải cash đã nhận. Deferred coupon dời thanh toán và có thể tích lũy theo điều khoản. Với inflation-linked principal, một index ratio có thể điều chỉnh face và nền tính coupon; real coupon rate không đồng nghĩa cash coupon cố định. Deflation floor, index lag và loại index phải đọc riêng; không áp sàn hoàn gốc của một sản phẩm cho mọi inflation-linked bond.|A step-up increases on a preset schedule; a rating- or sustainability-linked adjustment has triggers to inspect. Payment-in-kind adds debt instead of paying immediate cash: accounting income or a larger claim is not received cash. Deferred coupons postpone payment and may accrue under their terms. Inflation-linked principal can adjust face and the coupon base through an index ratio; a fixed real rate does not mean fixed cash coupons. Read deflation floors, index lags and index choice separately; one product’s redemption floor is not universal."
    },
    {
      "los": [
        1
      ],
      "id": "fi2-options",
      "title": "5. Ai sở hữu quyền thay đổi hợp đồng?|5. Who holds the option?",
      "text": "Call thường cho issuer quyền hoàn sớm theo ngày và giá quy định; khi market rates giảm, issuer có thể refinance, còn investor mất coupon cao và chịu reinvestment risk. Put thường cho holder quyền đòi hoàn sớm, hỗ trợ downside khi rates hoặc credit xấu đi nhưng phụ thuộc khả năng trả. Conversion thường cho holder đổi debt sang số shares theo ratio, từ bỏ các quyền nợ được thay thế. So với bond giống hệt không có option, issuer call có giá trị bất lợi cho holder, holder put có lợi; thực tế phải giữ mọi thuộc tính khác giống nhau. Giá callable không luôn bị chặn cứng ở call price vì call protection, notice và coupon entitlement.|A call commonly gives the issuer early redemption rights at specified dates and prices; falling rates may encourage refinancing while investors lose high coupons and face reinvestment risk. A put commonly lets the holder request early repayment, supporting downside under higher rates or weaker credit but subject to payment capacity. Conversion commonly exchanges debt for a specified number of shares and relinquishes replaced debt rights. Relative to otherwise identical straight debt, an issuer call disadvantages the holder while a holder put benefits it. A callable price is not always hard-capped at call price because protection periods, notice and coupon entitlement matter."
    },
    {
      "los": [
        1
      ],
      "id": "fi2-option-decision",
      "title": "6. Conversion value không tự là giá hợp lý|6. Conversion value is not automatically fair value",
      "text": "Conversion ratio nhân stock price cho giá trị cổ phiếu nhận nếu chuyển ngay; conversion price thường là par chia ratio, có thể điều chỉnh theo hợp đồng. Convertible còn straight-debt value và giá trị quyền chọn, chịu credit và equity risk. Không chọn chuyển chỉ vì stock tăng: so cash/claims nhận được, coupon bị bỏ, option còn lại và điều kiện forced conversion. Khi một quyền được kích hoạt bởi sự kiện, mô hình cần xét những cash flows khác nhau chứ không dùng nguyên lịch maturity ban đầu.|Conversion ratio times stock price gives shares received on immediate conversion; conversion price commonly equals par divided by ratio, subject to contractual adjustments. A convertible also has straight-debt and option value and faces credit and equity risk. Do not convert merely because the stock rose: compare received claims, lost coupons, remaining optionality and forced-conversion terms. A triggered option changes scenarios rather than leaving the original maturity schedule intact."
    },
    {
      "los": [
        2
      ],
      "id": "fi2-markets",
      "title": "7. Domestic, foreign và Eurobond|7. Domestic, foreign and Eurobond",
      "text": "Domestic bond thường do issuer trong nước phát hành trên thị trường nội địa theo tiền tệ/quy tắc nội địa. Foreign bond là issuer nước ngoài phát hành trong thị trường nội địa của nước khác, thường bằng đồng tiền thị trường đó. Eurobond là dạng phát hành quốc tế ngoài thị trường nội địa của đồng tiền định danh, không bắt buộc EUR; USD phát hành offshore có thể là Eurobond. Global bond có thể tiếp cận nhiều thị trường cùng lúc theo cấu trúc phát hành. Các nhãn giúp phân loại, không thay việc kiểm tra nơi offering, listing, settlement và luật áp dụng.|Domestic bonds commonly involve local issuers in their home market under domestic currency/rules. A foreign bond is a foreign issuer’s issue in another domestic market, commonly in that market’s currency. A Eurobond is an international issue outside the domestic market of its denomination currency, not necessarily EUR; an offshore USD issue may be a Eurobond. Global bonds may access several markets under a coordinated structure. Labels classify but do not replace checks on offering, listing, settlement and governing law."
    },
    {
      "los": [
        2
      ],
      "id": "fi2-law",
      "title": "8. Quy định và enforcement thay đổi access|8. Regulation and enforcement affect access",
      "text": "Luật chứng khoán có thể quyết định registration, disclosures, investor eligibility và resale restrictions; luật hợp đồng/insolvency quyết định quyền và cách thực thi. Một private placement không có nghĩa không chịu luật. Cross-border debt thêm câu hỏi về jurisdiction, currency controls, withholding và recognition của phán quyết. Với sovereign debt, enforcement khác doanh nghiệp; không suy có thể thu mọi tài sản công. Học cơ chế chung ở đây; khi dùng một sản phẩm thực tế, tra quy tắc tại ngày giao dịch và tư cách investor thay vì xem ví dụ giả định là tư vấn pháp luật.|Securities rules can govern registration, disclosure, eligible investors and resale; contract and insolvency law govern rights and enforcement. Private placement does not mean law-free. Cross-border debt adds jurisdiction, currency controls, withholding and judgment-recognition questions. Sovereign enforcement differs from corporate enforcement; do not assume all public assets can be seized. Learn mechanisms here, then check actual dated rules and investor status when using a real product rather than treating fictional cases as legal advice."
    },
    {
      "los": [
        2
      ],
      "id": "fi2-tax-section",
      "title": "9. Từ pretax quote tới after-tax cash|9. From pretax quotations to after-tax cash",
      "text": "Tax làm thay lựa chọn dù pretax yield giống nhau. Phân biệt tax on coupon, capital gain/loss, original issue discount, premium amortization và withholding; thời điểm tax có thể trước cash redemption. Không mặc định mọi zero chỉ đóng thuế lúc đáo hạn. Ví dụ đơn giản thuế chỉ trên interest dùng after-tax interest và tax-equivalent yield; giả toàn bộ income taxable cùng marginal rate, miễn thuế thật sự có hiệu lực với investor và không có khác biệt price/default. Không lấy after-tax coupon gọi là after-tax YTM khi còn capital gain hoặc reinvestment.|Taxes can change preferences even at equal pretax yields. Distinguish coupon tax, capital gains/losses, original issue discount, premium amortization and withholding; tax may precede redemption cash. Do not assume every zero is taxed only at maturity. Simple interest-only examples use after-tax interest and tax-equivalent yield with a common marginal rate, a valid exemption for that investor and no price/default differences. An after-tax coupon is not an after-tax YTM when capital gains or reinvestment also matter."
    }
  ],
  "concepts": [
    {
      "id": "fi2-bullet",
      "title": "Bullet và zero|Bullet and zero",
      "preview": "Gốc cuối kỳ; zero không coupon định kỳ.|Final principal; a zero has no periodic coupon.",
      "text": "Coupon và gốc là hai trục khác nhau: zero vẫn có ngày hoàn gốc. Zero vẫn chịu biến động giá.|Coupon and principal structure are separate: a zero still has redemption. A zero still has price risk.",
      "example": "Face 100 zero trả 100 cuối kỳ nếu thực hiện đủ.|A face-100 zero pays 100 at the end if honored.",
      "aliases": [
        "bullet bond",
        "zero-coupon"
      ],
      "related": []
    },
    {
      "id": "fi2-amortizing",
      "title": "Phân bổ hoàn gốc|Amortization",
      "preview": "Gốc giảm qua các kỳ.|Principal declines across periods.",
      "text": "Equal principal khác level payment; balloon là phần gốc còn cuối. Không gọi mọi payment giảm là default.|Equal principal differs from level payment; a balloon is final residual principal. Falling payments need not signal default.",
      "example": "Face 100 trả gốc 50/năm cho interest 10 rồi 5 ở rate 10%.|Face 100 repaying 50/year has interest 10 then 5 at 10%.",
      "aliases": [
        "fully amortizing",
        "level payment",
        "amortization"
      ],
      "related": []
    },
    {
      "id": "fi2-floating",
      "title": "Lãi thả nổi|Floating-rate coupon",
      "preview": "Reference cộng margin theo hợp đồng.|Reference plus contractual margin.",
      "text": "Cần observation/reset, day count, cap/floor và payment lag. Thả nổi không xóa credit risk.|Needs observation/reset, day count, cap/floor and lag. Floating does not remove credit risk.",
      "example": "Face 1 triệu, all-in 4%, 90/360 cho 10.000.|Face 1 million at 4% for 90/360 pays 10,000.",
      "aliases": [
        "floating-rate coupon",
        "lãi thả nổi"
      ],
      "related": []
    },
    {
      "id": "fi2-inflation",
      "title": "Gốc liên kết lạm phát|Inflation-linked principal",
      "preview": "Điều chỉnh theo index đã quy định.|Adjusted using a stated index.",
      "text": "Coupon có thể tính trên adjusted principal. Deflation floor không phổ quát.|Coupon may use adjusted principal. A deflation floor is not universal.",
      "example": "Face 100 với index ratio 1,03 cho base 103.|Face 100 with index ratio 1.03 gives base 103.",
      "aliases": [
        "inflation-linked principal"
      ],
      "related": []
    },
    {
      "id": "fi2-call",
      "title": "Call và put|Call and put",
      "preview": "Quyền issuer và holder phải tách.|Separate issuer and holder rights.",
      "text": "Call cho issuer; put cho holder theo dates và prices quy định. YTW không là worst default outcome.|Calls belong to issuers; puts to holders under stated dates/prices. YTW is not the worst default outcome.",
      "example": "Refinance có thể làm issuer call coupon cao.|Refinancing may prompt a high-coupon issuer call.",
      "aliases": [
        "call protection",
        "put option",
        "quyền hoàn sớm"
      ],
      "related": []
    },
    {
      "id": "fi2-convertible",
      "title": "Chuyển đổi sang cổ phần|Conversion",
      "preview": "Đổi debt claim sang equity claim.|Exchange debt for equity.",
      "text": "Giá trị chuyển ngay bằng ratio nhân share price. Conversion value không bao trọn option còn lại.|Immediate conversion value is ratio times share price. Conversion value does not capture remaining optionality.",
      "example": "20 shares ở giá 52 cho conversion value 1.040.|20 shares at 52 give conversion value 1,040.",
      "aliases": [
        "conversion ratio",
        "conversion value",
        "convertible"
      ],
      "related": []
    },
    {
      "id": "fi2-eurobond",
      "title": "Eurobond|Eurobond",
      "preview": "Phân loại thị trường, không chỉ EUR.|A market category, not just EUR.",
      "text": "Định danh tiền và nơi phát hành là hai thuộc tính khác. Không suy ra miễn mọi quy định.|Denomination and issuance setting differ. Do not infer exemption from all regulation.",
      "example": "USD offshore ở London có thể là Eurobond.|An offshore USD issue in London may be a Eurobond.",
      "aliases": [
        "eurobond"
      ],
      "related": []
    },
    {
      "id": "fi2-tax",
      "title": "Tax-equivalent yield|Tax-equivalent yield",
      "preview": "Lợi suất taxable tương đương trong ví dụ đơn giản.|Equivalent taxable yield in a simple case.",
      "text": "Chỉ có ý nghĩa với tư cách tax cụ thể và giả định income đồng nhất. Không tự áp cho capital gain và mọi quốc gia.|Meaningful for a specific tax status and uniform-income assumptions. Do not automatically apply to gains or all jurisdictions.",
      "example": "Exempt 4%, tax 25% tương đương taxable 5,3333%.|Exempt 4% at 25% tax equals taxable 5.3333%.",
      "aliases": [
        "tax-equivalent yield",
        "withholding"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi2-annuity",
      "name": "Payment cố định cuối kỳ|Level end-period payment",
      "eq": "A=frac(F×r;1−(1+r)^{−n})",
      "vars": "F: gốc ban đầu; r: rate mỗi kỳ cố định, dương; n: số kỳ đều; A: cash trả cuối kỳ; không fees/balloon. Với r 0 dùng F/n.|F: initial principal; r: positive fixed period rate; n: regular periods; A: end-period cash, no fees/balloon. At r 0 use F/n.",
      "example": "100, r 10%, n 2 → 57,619048.|100, r 10%, n 2 → 57.619048.",
      "trap": "Annual rate phải đổi về kỳ phù hợp.|Match the rate to the payment period."
    },
    {
      "id": "fi2-principal",
      "name": "Tách interest và principal|Separate interest and principal",
      "eq": "I_t=B_{t−1}×r; R_t=A−I_t; B_t=B_{t−1}−R_t",
      "vars": "B đầu/cuối: dư nợ tiền; r: rate kỳ; I: interest; R: principal repaid; A: total payment; t: kỳ.|B: opening/closing currency balance; r: period rate; I: interest; R: principal repaid; A: total payment; t: period.",
      "example": "Đầu 100, r 10%, A 57,619048 → I 10, R 47,619048, cuối 52,380952.|Opening 100, r 10%, A 57.619048 → I 10, R 47.619048, closing 52.380952.",
      "trap": "Không tính interest kỳ sau trên gốc cũ.|Do not calculate next interest on the original balance."
    },
    {
      "id": "fi2-floating-cash",
      "name": "Coupon floater kỳ đã reset|Reset floater coupon",
      "eq": "C=F×(R+s)×frac(d;B)",
      "vars": "F: face tiền; R: reference năm đã xác định; s: spread năm; d: accrual days; B: annual day basis; C: tiền kỳ; giả không cap/floor.|F: currency face; R: fixed annual reference observation; s: annual margin; d: accrual days; B: annual day basis; C: period cash; no cap/floor assumed.",
      "example": "1.000.000×(3%+1%)×90/360=10.000.|1,000,000×(3%+1%)×90/360=10,000.",
      "trap": "Compounded-in-arrears cần công thức theo hợp đồng khác.|Compounded-in-arrears contracts need their own formula."
    },
    {
      "id": "fi2-indexed-face",
      "name": "Gốc điều chỉnh index|Index-adjusted principal",
      "eq": "F_t=F₀×frac(Index_t;Index₀)",
      "vars": "F₀: gốc gốc; Index₀ và Index_t: chỉ số cơ sở/quan sát theo lag đã cho; F_t: gốc điều chỉnh. Chưa áp floor.|F₀: original principal; Index₀ and Index_t: base/observed index at specified lag; F_t: adjusted principal before any floor.",
      "example": "100×103/100=103.|100×103/100=103.",
      "trap": "Index và lag không chọn tùy ý.|Do not choose the index or lag arbitrarily."
    },
    {
      "id": "fi2-conversion",
      "name": "Giá trị chuyển ngay|Immediate conversion value",
      "eq": "V_c=N_s×P_s",
      "vars": "N_s: shares nhận khi chuyển một bond; P_s: giá/share cùng tiền tệ; V_c: equity value chuyển ngay.|N_s: shares on conversion per bond; P_s: share price in matching currency; V_c: immediate equity conversion value.",
      "example": "20×52=1.040.|20×52=1,040.",
      "trap": "Chưa tính option, lost coupon và restrictions.|Excludes remaining option, lost coupons and restrictions."
    },
    {
      "id": "fi2-after-tax",
      "name": "Interest sau thuế đơn giản|Simple after-tax interest",
      "eq": "I_net=I×(1−T)",
      "vars": "I: interest tiền trước thuế; T: marginal tax rate decimal; I_net: sau thuế. Không tax khác, không gain/loss.|I: pretax interest cash; T: decimal marginal tax; I_net: after-tax cash. No other tax or capital gain/loss.",
      "example": "Coupon 60, T 30% → 42.|Coupon 60, T 30% → 42.",
      "trap": "Không tự là after-tax total return.|Not automatically an after-tax total return."
    },
    {
      "id": "fi2-tax-equivalent",
      "name": "Yield taxable tương đương|Taxable-equivalent yield",
      "eq": "y_tax=frac(y_ex;1−T)",
      "vars": "y_ex: exempt income yield; T: tax rate từ 0 đến dưới 1; y_tax: taxable income yield tương đương; giả các thuộc tính khác bằng nhau.|y_ex: exempt income yield; T: tax rate from 0 to below 1; y_tax: equivalent taxable income yield; other attributes assumed equal.",
      "example": "4%/(1−25%)=5,333333%.|4%/(1−25%)=5.333333%.",
      "trap": "Chỉ so sánh trong đúng chế độ thuế giả định.|Compare only under the specified tax regime."
    }
  ],
  "examples": [
    {
      "id": "fi2-case-amort",
      "los": [
        1
      ],
      "title": "Một khoản vay, hai lịch trả|One loan, two repayment schedules",
      "facts": "Gốc 100 USD, 10%/năm, hai lần trả cuối năm, không phí. So equal principal với level payment.|Principal $100, 10% yearly, two year-end payments, no fees. Compare equal principal and level payment.",
      "answer": "Equal principal trả gốc 50 mỗi năm: interest 10 rồi 5, tổng payment 60 rồi 55. Level payment là 57,619048: năm một interest 10, principal 47,619048, cuối 52,380952; năm hai interest 5,238095 và principal 52,380952. Hai tổng cash khác vì lịch dư nợ khác; PV cả hai ở 10% bằng 100.|Equal principal repays 50 yearly: interest 10 then 5, total payments 60 then 55. Level payment is 57.619048: year-one interest 10, principal 47.619048, closing 52.380952; year-two interest 5.238095 plus principal 52.380952. Total cash differs because balances differ; both have PV 100 at 10%."
    },
    {
      "id": "fi2-case-floating",
      "los": [
        1
      ],
      "title": "Lập ngân sách cho coupon mới|Budget for a reset coupon",
      "facts": "Face 1 triệu USD, reference 3% cộng 1% margin, 90/360, reset đầu kỳ, không cap/floor. Kỳ tiếp theo reference 4%, cùng accrual.|Face $1 million, reference 3% plus 1% margin, 90/360, reset in advance, no cap/floor. Next reference 4% with the same accrual.",
      "answer": "Coupon hiện tại 10.000, kỳ sau 12.500. Margin hợp đồng giữ 1% trong khi reference thay đổi. Không suy bond có giá par hoặc return tăng đúng 2.500 vì còn purchase price, credit và horizon.|Current coupon 10,000, next 12,500. Contractual margin stays 1% as reference changes. This does not establish par pricing or a return increase of exactly 2,500; price, credit and horizon remain relevant."
    },
    {
      "id": "fi2-case-jurisdiction",
      "los": [
        2
      ],
      "title": "Phân loại trước, tính thuế sau|Classify first, then model taxes",
      "facts": "Issuer ở nước A phát hành tại thị trường nội địa B bằng tiền B; issue khác bằng USD offshore London. Ví dụ riêng: coupon taxable 60 USD, tax chỉ interest 30%. Một investor khác so exempt 4% với tax rate 25%, mọi yếu tố khác bằng nhau.|An A-domiciled issuer issues in B’s domestic market in B’s currency; a separate issue is USD offshore in London. Separate tax case: taxable coupon $60, interest-only tax 30%. Another investor compares exempt 4% at a 25% tax rate, other attributes equal.",
      "answer": "Đợt đầu là foreign bond trong B; đợt USD offshore có thể là Eurobond dù không dùng EUR. Coupon sau thuế của ví dụ là 42; taxable-equivalent yield của 4% là 5,333333%. Không trộn hai tax rates hoặc biến ví dụ thành luật hiện hành.|The first is a foreign bond in B; the offshore USD issue may be a Eurobond without EUR denomination. The coupon example nets 42; the 4% example has taxable-equivalent yield 5.333333%. Do not mix the two tax rates or treat examples as current law."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi2-q01",
      "question": "Face 100, trả gốc đều 50 cuối mỗi năm, rate 10%/năm. Total payment năm hai?|Face 100, equal principal 50 at each year-end, 10% yearly. Second-year total payment?",
      "options": [
        "55|55",
        "60|60",
        "50|50"
      ],
      "correct": 0,
      "explanation": "Dư đầu năm hai 50, interest 5, principal 50.|Second-year opening 50, interest 5 plus principal 50.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi2-q02",
      "question": "Gốc 100, 10%/năm, 2 level payments cuối năm, không phí. Payment?|Principal 100, 10% yearly, two level year-end payments, no fees. Payment?",
      "options": [
        "57,619048|57.619048",
        "55|55",
        "60|60"
      ],
      "correct": 0,
      "explanation": "Dùng annuity với r 10%, n 2.|Use an annuity with r 10%, n 2.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi2-q03",
      "question": "Floater face 1 triệu, reference 3%+margin 1%, 90/360, không caps. Coupon?|Floater face 1 million, reference 3% plus margin 1%, 90/360, no caps. Coupon?",
      "options": [
        "10.000|10,000",
        "40.000|40,000",
        "2.500|2,500"
      ],
      "correct": 0,
      "explanation": "All-in annual 4% nhân accrual 1/4.|Annual 4% times one-quarter accrual.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi2-q04",
      "question": "Khi lãi thị trường giảm, quyền nào thường làm issuer refinance và chấm dứt coupon cao?|When market rates fall, which right commonly lets an issuer refinance and end high coupons?",
      "options": [
        "Issuer call|Issuer call",
        "Holder put|Holder put",
        "Holder conversion luôn bắt buộc|Always-mandatory holder conversion"
      ],
      "correct": 0,
      "explanation": "Call thuộc issuer theo điều kiện; không hứa luôn thực hiện.|The call belongs to the issuer under its terms; exercise is not guaranteed.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi2-q05",
      "question": "Conversion ratio 20 shares/bond, giá/share 52. Immediate conversion value?|Conversion ratio 20 shares/bond, price/share 52. Immediate conversion value?",
      "options": [
        "1.040|1,040",
        "2,6|2.6",
        "20|20"
      ],
      "correct": 0,
      "explanation": "20×52, chưa là fair price của toàn convertible.|20×52, not the fair price of the whole convertible.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi2-q06",
      "question": "Inflation-linked principal gốc 100, index tăng từ 100 lên 103, không floor áp dụng. Adjusted principal?|Original principal 100, index rises from 100 to 103, no applicable floor. Adjusted principal?",
      "options": [
        "103|103",
        "3|3",
        "100|100"
      ],
      "correct": 0,
      "explanation": "100×103/100; cash coupon còn cần real rate và frequency.|100×103/100; coupon cash also needs real rate and frequency.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi2-q07",
      "question": "Eurobond bắt buộc dùng EUR không?|Must a Eurobond be denominated in EUR?",
      "options": [
        "Không; nhãn liên quan setting phát hành quốc tế|No; the label concerns an international issuance setting",
        "Có, luôn|Yes, always",
        "Chỉ nếu maturity dưới một năm|Only with maturity below one year"
      ],
      "correct": 0,
      "explanation": "Currency và market category khác nhau.|Currency and market category differ.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi2-q08",
      "question": "Issuer nước A phát hành trong domestic market B bằng currency B. Nhãn phù hợp?|An A issuer issues in B’s domestic market in B currency. Appropriate label?",
      "options": [
        "Foreign bond tại B|Foreign bond in B",
        "Domestic bond của issuer A|A domestic bond of issuer A",
        "Bắt buộc inflation-linked|Necessarily inflation-linked"
      ],
      "correct": 0,
      "explanation": "Foreign xét issuer nước ngoài vào domestic market khác.|Foreign describes a foreign issuer accessing another domestic market.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi2-q09",
      "question": "Coupon 60, tax chỉ interest 30%, không khoản khác. Net coupon?|Coupon 60, interest-only tax 30%, no other items. Net coupon?",
      "options": [
        "42|42",
        "18|18",
        "78|78"
      ],
      "correct": 0,
      "explanation": "60×70%=42; không phải total return.|60×70%=42; not total return.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi2-q10",
      "question": "Exempt income yield 4%, marginal tax 25%, các thuộc tính khác bằng nhau. Tax-equivalent yield?|Exempt income yield 4%, marginal tax 25%, other attributes equal. Tax-equivalent yield?",
      "options": [
        "5,333333%|5.333333%",
        "3%|3%",
        "4,25%|4.25%"
      ],
      "correct": 0,
      "explanation": "4%/75%. Không cộng 25 điểm % vào yield.|4%/75%. Do not add 25 percentage points.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi2-q11",
      "question": "Một zero-coupon có chắc chỉ đóng thuế lúc redemption?|Is a zero necessarily taxed only at redemption?",
      "options": [
        "Không; OID/accrual treatment phụ thuộc chế độ và investor|No; OID/accrual treatment depends on regime and investor",
        "Có vì không có coupon|Yes because no coupons exist",
        "Không có thuế ở mọi nơi|Never taxed anywhere"
      ],
      "correct": 0,
      "explanation": "Tax timing không luôn trùng cash timing.|Tax timing need not match cash timing.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi2-q12",
      "question": "Private placement có nghĩa được bỏ qua luật chứng khoán và hợp đồng?|Does private placement mean securities and contract law can be ignored?",
      "options": [
        "Không; exemptions và restrictions cần đọc cụ thể|No; read applicable exemptions and restrictions",
        "Có, giao dịch tư nhân không có luật|Yes, private transactions have no law",
        "Có nếu trả lãi thả nổi|Yes if interest floats"
      ],
      "correct": 0,
      "explanation": "Phân loại offering không tự xóa nghĩa vụ pháp lý.|Offering classification does not erase legal obligations.",
      "type": "application"
    }
  ],
  "recall": "Trước khi tính yield, bạn cần biết quyền nào có thể thay cash schedule?|Which rights might change the cash schedule before computing yield?",
  "recallAnswer": "Call, put, conversion, amortization, coupon reset/contingency và indexation; ghi ngày, giá, trigger, quyền ai nắm và luật/tax đang giả định.|Calls, puts, conversion, amortization, coupon resets/contingencies and indexation; record dates, prices, triggers, option owner and assumed law/tax.",
  "table": {
    "headers": [
      "Cấu trúc|Structure",
      "Cash định kỳ|Periodic cash",
      "Điều cần kiểm tra|What to inspect"
    ],
    "rows": [
      [
        "Bullet|Bullet",
        "Coupon, gốc cuối|Coupon, final principal",
        "Maturity và optional redemption|Maturity and optional redemption"
      ],
      [
        "Equal principal|Equal principal",
        "Gốc đều, interest giảm ở rate cố định|Equal principal, declining interest at fixed rate",
        "Dư đầu kỳ|Opening balance"
      ],
      [
        "Level payment|Level payment",
        "Tổng đều, principal tăng|Level total, rising principal",
        "Rate kỳ và balloon|Period rate and balloon"
      ],
      [
        "Floater|Floater",
        "Face × (reference + margin) × accrual fraction|Face × (reference + margin) × accrual fraction",
        "Reset, cap/floor, day count|Reset, cap/floor, day count"
      ]
    ]
  }
});})();
