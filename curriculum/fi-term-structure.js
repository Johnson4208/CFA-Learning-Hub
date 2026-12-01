/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-term-structure",
  "batch": 58,
  "pdfPage": 20,
  "moduleTitle": "The Term Structure of Interest Rates: Spot, Par, and Forward Curves",
  "title": "Đường cong spot, par và forward|The Term Structure of Interest Rates: Spot, Par, and Forward Curves",
  "lead": "Spot rate định giá một cash flow đúng ngày, par rate định giá cả coupon schedule ở par, forward rate nối hai khoảng đầu tư. Hiểu discount factor trước sẽ giúp bạn suy ra cả ba thay vì học thuộc từng công thức rời.|A spot rate prices one dated cash flow, a par rate prices an entire coupon schedule at par, and a forward rate links investment intervals. Start from discount factors to derive all three rather than memorize disconnected formulas.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-term-structure-of-interest-rates-spot-par-and-forward-curves"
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
    "Định nghĩa spot curve và định giá bond bằng dated spot rates.|Define spot curves and price bonds using dated spot rates.",
    "Tính par, forward, spot từ forward và bond price qua forward factors.|Calculate par/forward rates, recover spots from forwards and price bonds through forward factors.",
    "So sánh spot, par và forward curves có cùng conventions.|Compare spot, par and forward curves under consistent conventions."
  ],
  "losLinks": [
    [
      [
        "fi9-spot",
        "fi9-df",
        "fi9-bootstrap"
      ],
      [
        "fi9-df-formula",
        "fi9-price"
      ]
    ],
    [
      [
        "fi9-par",
        "fi9-forward"
      ],
      [
        "fi9-par-formula",
        "fi9-forward-formula",
        "fi9-spot-forward",
        "fi9-bootstrap-formula",
        "fi9-forward-price"
      ]
    ],
    [
      [
        "fi9-shape",
        "fi9-forward"
      ],
      [
        "fi9-forward-formula"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi9-timeline",
      "title": "1. Một rate cho một horizon|1. One rate for one horizon",
      "text": "Spot rate tại T là zero-coupon rate từ hôm nay tới T cho curve và credit/collateral basis đã chọn. Discount factor D(T) là giá hôm nay của một đơn vị tiền nhận tại T. Annual-effective convention của các ví dụ dùng D(T) bằng nghịch đảo accumulation factor; semiannual nominal phải đổi frequency trước. Một curve không tự dùng cho mọi currency hoặc credit claim. Bài dùng consistent benchmark curve và promised cash flows, không tax, default, option hoặc phí để cô lập time value.|A spot rate at T is the zero-coupon rate from today to T for the chosen curve and credit/collateral basis. D(T) is today’s price of one unit received at T. Examples use annual-effective discounting; semiannual nominal inputs require frequency conversion. One curve is not automatically valid for every currency or credit claim. Use a consistent benchmark and promised cash flows without taxes, default, options or fees to isolate time value."
    },
    {
      "los": [
        1
      ],
      "id": "fi9-dated",
      "title": "2. Coupon bond không dùng par rate để discount từng CF|2. Do not discount every coupon at a par rate",
      "text": "Price bằng tổng cash mỗi ngày nhân discount factor đúng ngày. Hai annual cash 4 và 104 dùng spot một năm và hai năm riêng; không chọn spot hai năm discount cả hai chỉ vì bond maturity hai năm. YTM là một single IRR tái tạo cùng price, có thể tính sau khi có price nhưng không đồng nghĩa các spots bằng nhau. Par yield cũng không là dated zero rate; dùng nhầm coupon/par curve làm discount curve sẽ sai giá khi curve dốc.|Price is the sum of dated cash times the appropriate discount factor. Annual CFs 4 and 104 use separate one- and two-year spots; do not discount both at the two-year spot just because maturity is two years. YTM is a single IRR reproducing the price, obtainable afterward, without implying equal spots. A par yield is not a zero rate either; substituting a coupon/par curve for dated discounting misprices sloped curves."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi9-bootstrap",
      "title": "3. Bootstrapping từ giá trái phiếu|3. Bootstrap from bond prices",
      "text": "Bắt đầu zero hoặc instrument đầu tiên cho D1. Khi biết các DFs trước, trừ PV coupons trước khỏi full price của bond kế, rồi chia cash cuối để ra DF mới. Ví dụ annual par 100 coupon 4 còn hai năm, D1=1/1,03: residual price sau coupon đầu chia 104 cho D2. Cần đủ independent price equations cho unknown DFs và cùng settlement/curve; dùng clean chưa cộng AI sẽ làm sai residual. Trong thị trường thật, calendars, liquidity, interpolation và instrument selection tạo model choices; bootstrap không tự bảo đảm mọi noisy quote nhất quán.|Start with a zero or first instrument to obtain D1. Subtract known earlier coupon PVs from the next bond’s full price and divide the residual by final cash to obtain its new DF. For annual par 100 coupon 4 with two years left and D1=1/1.03, subtract the first coupon PV then divide by 104 for D2. You need enough independent equations and consistent settlement/curve; clean without AI corrupts residuals. Actual calendars, liquidity, interpolation and instrument selection introduce choices; bootstrapping does not automatically reconcile noisy quotes."
    },
    {
      "los": [
        2
      ],
      "id": "fi9-par",
      "title": "4. Par coupon được giải từ price bằng face|4. Solve the par coupon from face price",
      "text": "Đặt PV coupons cộng PV principal bằng face và giải coupon đều. Annual par coupon rate bằng một trừ terminal DF chia tổng tất cả coupon-date DFs. Nếu m payments/năm đều nhau, nhân m ở numerator và dùng đúng N dated DFs. Par rate là coupon rate làm hypothetical bond giá par, không phải average arithmetic của spots và không nhất thiết coupon của bond đang trade. Rate của horizon dài phản ánh tất cả coupon dates, nên early DFs vẫn quan trọng.|Set coupon PV plus principal PV equal to face and solve equal coupons. Annual par rate is one minus terminal DF divided by all coupon-date DFs. With m regular payments/year multiply by m and use all N dated DFs. The par rate is the coupon making a hypothetical bond trade at par, not an arithmetic average of spots or necessarily the coupon of a traded bond. Longer par rates depend on every coupon date, including earlier DFs."
    },
    {
      "los": [
        2
      ],
      "id": "fi9-forward",
      "title": "5. Forward là rate nào trong khoảng nào?|5. Which forward rate over which interval?",
      "text": "f(a,b) bắt đầu a năm từ hôm nay và kết thúc b năm từ hôm nay; length là b−a, không b. Dùng annual-effective convention: accumulation hôm nay tới b bằng accumulation tới a nhân accumulation forward trong b−a năm. Suy forward từ tỷ lệ D(a)/D(b). Với spots 1 năm 3% và 2 năm 4%, one-year forward bắt đầu sau 1 năm khoảng 5,009709%. Không lấy 4% trừ 3% hoặc gọi 4% là forward một năm. Các rate cùng currency và convention là điều kiện để so hai chiến lược.|f(a,b) starts a years from today and ends b years from today; length is b−a, not b. Under annual-effective convention, accumulation to b equals accumulation to a times forward accumulation over b−a years. Derive the forward from D(a)/D(b). One- and two-year spots 3%/4% imply a one-year forward starting in one year about 5.009709%. Neither 4%−3% nor the two-year spot is that forward. Matching currency and conventions are necessary for comparing strategies."
    },
    {
      "los": [
        2
      ],
      "id": "fi9-rebuild",
      "title": "6. Từ forward về spot và về price|6. Rebuild spots and prices from forwards",
      "text": "Với adjacent one-year forwards, nhân các annual accumulation factors từ hôm nay tới n; lấy root n để có n-year annual spot. Để price CF năm ba, discount qua cả ba factors chứ không chỉ forward năm ba. Hai cách spot-PV và forward-factor-PV phải trùng nếu cùng inputs; đây là kiểm tra tốt cho sai exponent hoặc decimal. Khi rates nominal semiannual, period là half-year và annualization cần thực hiện sau, không nhân rate đã annualized thêm lần nữa.|Multiply adjacent annual accumulation factors and take the n-th root for an n-year annual spot. A year-three CF is discounted through all three factors, not only the final forward. Spot-PV and forward-factor-PV must agree with consistent inputs, a useful exponent/decimal check. With nominal semiannual rates periods are half-years and annualization follows afterward rather than doubling already annualized rates again."
    },
    {
      "los": [
        3
      ],
      "id": "fi9-shapes",
      "title": "7. Hình dạng khác nhau nhưng cùng discount information|7. Different shapes, shared discount information",
      "text": "Trong ví dụ spots annual 3%,4%,5% ở 1/2/3 năm, par ba năm khoảng 4,934730%, spot ba năm 5%, adjacent forward từ năm hai tới ba 7,028939%. Ở một curve dốc lên đều, forward marginal thường nằm trên spot tới cùng ngày cuối và par thấp hơn terminal spot vì coupons có early lower rates. Flat curve cùng basis cho ba curve phẳng ở cùng rate. Với hump, inversion hoặc forwards khác tenor, không áp thứ tự này máy móc; xác định đúng horizon pair trước. So par maturity ba năm với forward length ba năm nhưng bắt đầu ngày khác là so horizons khác. Ví dụ descending: spot một năm5%, hai năm4% annual; par hai năm≈4.019516%, forward một năm bắt đầu sau năm một≈3.009524%. Par trên terminal spot4%, forward dưới4%.|For annual spots 3%,4%,5% at 1/2/3 years, three-year par is about 4.934730%, terminal spot 5%, and the adjacent forward from year two to three 7.028939%. Under a steadily rising curve the marginal forward commonly exceeds the end-date spot and par is below terminal spot because coupons use earlier lower rates. A flat consistent curve gives the same flat rates. Humps, inversions and different forward tenors require actual calculations rather than mechanical rankings. A three-year par and three-year forward starting later are different horizons. Descending example: annual spots5% at one year and4% at two give two-year par≈4.019516% and a one-year forward starting in one year≈3.009524%. Par is above the terminal4% spot and the forward below4%."
    },
    {
      "los": [
        3
      ],
      "id": "fi9-forecast",
      "title": "8. Forward không là dự báo chắc chắn|8. A forward is not a certain forecast",
      "text": "Forward là breakeven reinvestment rate để hai phương án term investments có cùng accumulation trong model. Future realized spot có thể khác do shocks và risk premia; expectations hypothesis cần giả định riêng, không suy tự động từ no-arbitrage. Một investor mua 2-year bond và investor roll 1-year bond chỉ lock cùng kết quả nếu có thể lock forward tương ứng và các điều kiện implementation thỏa; không lock thì còn reinvestment risk. Chi phí giao dịch, funding, short-sale và credit differences giới hạn textbook arbitrage trong thực tế.|A forward is the breakeven reinvestment rate equating accumulation across term strategies. Future realized spots can differ because of shocks and risk premia; expectations hypotheses need additional assumptions beyond no-arbitrage. Buying a two-year zero-coupon investment and rolling one-year zero-coupon investments lock equal outcomes only if the relevant forward and implementation conditions can be secured; otherwise reinvestment risk remains. Costs, funding, shorting and credit differences limit textbook arbitrage in practice."
    },
    {
      "los": [
        1,
        2,
        3
      ],
      "id": "fi9-application",
      "title": "9. Khi cần valuation, funding hay dự báo?|9. Valuation, funding or forecasting?",
      "text": "CFO biết cần cash sau hai năm: spot curve giúp valuation khoản chi, forward giúp tính mức break-even cho funding interval tương lai, còn macro forecast là bài toán khác. Với callable hoặc credit-risky CFs cần models bổ sung chứ không gọi benchmark PV là fair price hoàn chỉnh. Hãy ghi input curve/date, day count, compounding, cash dates, DF table và assumptions; rồi dùng cả spot và forwards tính lại cùng price. Một bảng ba cột rất hữu ích nếu mỗi cột rate được định nghĩa đúng.|A CFO expects a payment in two years: spots value the obligation, forwards provide a future-funding breakeven, and macro forecasts are separate. Callable or credit-risky flows need further models rather than treating benchmark PV as complete fair value. Record curve/date, day count, compounding, cash dates, DFs and assumptions, then reprice via both spots and forwards. A three-column table is useful only with well-defined rates."
    }
  ],
  "concepts": [
    {
      "id": "fi9-spot",
      "title": "Spot rate|Spot rate",
      "preview": "Zero rate từ hôm nay tới một ngày.|Zero rate from today to a date.",
      "text": "Horizon và compounding phải rõ. Không là coupon rate.|Specify horizon and compounding. Not a coupon rate.",
      "example": "Spot 2 năm 4% annual cho DF 1/1,04 ².|Two-year annual spot 4% gives DF 1/1.04 ².",
      "aliases": [
        "spot rate",
        "spot rates"
      ],
      "related": []
    },
    {
      "id": "fi9-df",
      "title": "Discount factor|Discount factor",
      "preview": "PV một đơn vị tiền tương lai.|PV of one future currency unit.",
      "text": "Dated DF chuyển CF về hôm nay. Negative rates có thể cho DF trên 1.|A dated DF discounts its CF. Negative rates may give DF above 1.",
      "example": "DF 2≈0,924556 ở spot 4% hai năm.|DF 2≈0.924556 at a two-year 4% spot.",
      "aliases": [
        "discount factor",
        "discount factors"
      ],
      "related": []
    },
    {
      "id": "fi9-bootstrap",
      "title": "Bootstrapping|Bootstrapping",
      "preview": "Giải lần lượt unknown DFs.|Solve unknown DFs sequentially.",
      "text": "Trừ coupons có known DFs trước. Dùng full price đúng entitlement.|First subtract coupons at known DFs. Use full price and correct entitlement.",
      "example": "P hai năm trừ 4 D 1 rồi chia 104.|Subtract 4 D 1 from the two-year price then divide by 104.",
      "aliases": [
        "bootstrapping"
      ],
      "related": []
    },
    {
      "id": "fi9-par",
      "title": "Par rate|Par rate",
      "preview": "Coupon làm hypothetical bond giá par.|Coupon making a hypothetical bond par.",
      "text": "Dựa mọi coupon-date DFs. Không discount mọi CF bằng par rate.|Uses every coupon-date DF. Do not discount every CF at a par rate.",
      "example": "Three-year par không là mean 3/4/5%.|Three-year par is not the mean of 3/4/5%.",
      "aliases": [
        "par rate",
        "par curve"
      ],
      "related": []
    },
    {
      "id": "fi9-forward",
      "title": "Implied forward rate|Implied forward rate",
      "preview": "Breakeven cho một interval tương lai.|Breakeven for a future interval.",
      "text": "Ghi start,end,length và basis. Không hứa future spot bằng forward.|Specify start,end,length and basis. Does not promise future spots equal forwards.",
      "example": "f(1,2) là một năm bắt đầu sau một năm.|f(1,2) is one year starting in one year.",
      "aliases": [
        "forward rate",
        "forward rates"
      ],
      "related": []
    },
    {
      "id": "fi9-shape",
      "title": "Term structure|Term structure",
      "preview": "Rates theo horizons và convention.|Rates across horizons under a convention.",
      "text": "Shape của spot/par/forward liên hệ qua DFs. Không xếp mọi hump theo quy tắc rising curve.|Spot/par/forward shapes relate through DFs. Do not rank every hump like a rising curve.",
      "example": "Flat consistent curves cho rates bằng nhau.|Consistent flat curves give equal rates.",
      "aliases": [
        "term structure",
        "spot curve"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi9-df-formula",
      "name": "Annual-effective discount factor|Annual-effective discount factor",
      "eq": "D_t=frac(1;(1+s_t)^t)",
      "vars": "s_t: spot annual-effective decimal tới t năm; D_t: PV 1; t: năm. Chung curve/currency.|s_t: annual-effective decimal spot to t years; D_t: PV 1; t: years, consistent curve/currency.",
      "example": "s 2=4% → D2=0,924556213.|s 2=4% → D2=0.924556213.",
      "trap": "Nominal semiannual cần conversion.|Convert nominal semiannual rates first."
    },
    {
      "id": "fi9-price",
      "name": "Price từ dated DFs|Price from dated DFs",
      "eq": "P=ΣCF_t×D_t",
      "vars": "CF_t: cash đúng ngày t; D_t: dated DF; P: full PV cùng currency. Σ mọi receipts.|CF_t: cash at date t; D_t: dated DF; P: same-currency full PV; sum all receipts.",
      "example": "CF 4,4,104 và spots 3/4/5% →97,420830.|CF 4,4,104 at spots 3/4/5% →97.420830.",
      "trap": "Không dùng terminal spot cho mọi CF.|Do not use terminal spot for every CF."
    },
    {
      "id": "fi9-par-formula",
      "name": "Par coupon rate với kỳ đều|Par coupon rate for regular periods",
      "eq": "c=frac(m×(1−D_N);ΣD_i)",
      "vars": "m: payments/năm; i:1..N coupon dates; D_i: DFs đúng dates; c: annual nominal coupon decimal làm price bằng face. Không options.|m: payments/year; i:1..N coupon dates; D_i: dated DFs; c: annual nominal coupon decimal giving par, no options.",
      "example": "Annual spots 3/4/5% cho par 3 năm≈4,934730%.|Annual spots 3/4/5% give three-year par≈4.934730%.",
      "trap": "Σ gồm DF cuối.|The sum includes the final DF."
    },
    {
      "id": "fi9-forward-formula",
      "name": "Annual-effective forward|Annual-effective forward",
      "eq": "f=frac(D_a;D_b)^{1/(b−a)}−1",
      "vars": "D_a,D_b: DFs từ hôm nay tới a,b năm, b>a; f: annual-effective rate trên interval a..b. Same curve và conventions.|D_a,D_b: DFs from today to a,b years, b>a; f: annual-effective rate over a..b; same curve/conventions.",
      "example": "D1/D2−1 ở spots 3%,4% →5,009709%.|D1/D2−1 at spots 3%,4% →5.009709%.",
      "trap": "Root length b−a, không b.|Root length is b−a, not b."
    },
    {
      "id": "fi9-spot-forward",
      "name": "Spot từ adjacent annual forwards|Spot from adjacent annual forwards",
      "eq": "s_n=(Π(1+f_i))^{1/n}−1",
      "vars": "i:1..n one-year intervals, f 1 bắt đầu hôm nay; f_i: annual interval rate; s_n: annual-effective n-year spot; Π: tích n factors.|i:1..n one-year intervals, f 1 starts today; f_i: interval rates; s_n: annual-effective n-year spot; Π: product of n factors.",
      "example": "f 1=3%, f 2≈5,009709% →s 2=4%.|f 1=3%, f 2≈5.009709% →s 2=4%.",
      "trap": "Dùng unrounded rates khi kiểm tra.|Use unrounded rates when checking."
    },
    {
      "id": "fi9-bootstrap-formula",
      "name": "DF mới từ annual coupon bond|New DF from an annual coupon bond",
      "eq": "D_N=frac(P−C×ΣD_i;F+C)",
      "vars": "Σ i:1..N−1; P: full price; C: coupon tiền mỗi năm; F: redemption face; D_N: unknown terminal DF; earlier DFs known. Settlement ngay sau coupon.|Σ i:1..N−1; P: full price; C: annual coupon cash; F: face redemption; D_N: unknown terminal DF; earlier DFs known; just-after-coupon settlement.",
      "example": "P 100, C 4, F 100, D1=1/1,03 → D2≈0,924197162.|P 100, C 4, F 100, D1=1/1.03 → D2≈0.924197162.",
      "trap": "Cùng input curve và đầy đủ payments.|Use consistent curve inputs and complete payments."
    },
    {
      "id": "fi9-forward-price",
      "name": "Price qua adjacent forward factors|Price through adjacent forward factors",
      "eq": "P=Σ frac(CF_t;Π(1+f_i))",
      "vars": "t:1..N annual receipt dates; trong mỗi denominator, i chạy1..t; f_i: annual-effective forward của khoảng i−1 tới i; CF_t: tiền nhận; P: full PV. Chung curve/conventions.|t:1..N annual receipt dates; each denominator multiplies i=1..t; f_i: annual-effective forward over i−1 to i; CF_t: receipt cash; P: full PV, consistent curve/conventions.",
      "example": "CF4,4,104; factors1,03;1,050097087;1,070289386 →P≈97,420830.|CF4,4,104; factors1.03;1.050097087;1.070289386 →P≈97.420830.",
      "trap": "Mỗi CF cần tất cả factors tới date đó, không chỉ factor cuối.|Each CF needs all factors through its date, not only the final factor."
    }
  ],
  "examples": [
    {
      "id": "fi9-case-curves",
      "los": [
        1,
        2,
        3
      ],
      "title": "Một doanh nghiệp cần bảng chiết khấu ba năm|A business needs a three-year discount table",
      "facts": "Annual-effective benchmark spots 1/2/3 năm là 3/4/5%; annual bond face 100 coupon 4 còn 3 payments, settlement sau coupon; không risk adjustments/fees.|Annual-effective benchmark spots 1/2/3 years are 3/4/5%; annual face 100 coupon 4 has three payments, just after coupon; no risk adjustments/fees.",
      "answer": "DFs≈0,970873786;0,924556213;0,863837599. Price≈97,420830. Par 3-year≈4,934730%, không 4% simple mean. Cần credit/option models nếu claim khác benchmark.|DFs≈0.970873786,0.924556213,0.863837599. Price≈97.420830. Three-year par≈4.934730%, not the 4% arithmetic mean. Different credit/option claims require further models."
    },
    {
      "id": "fi9-case-forward",
      "los": [
        2,
        3
      ],
      "title": "Khóa hai năm hay roll một năm?|Lock two years or roll one year?",
      "facts": "Spot 1 năm 3%,2 năm 4%,3 năm 5% annual-effective. Ignore costs, same benchmark, có thể lock forward trong model.|Annual-effective spots one year 3%,two 4%,three 5%. Ignore costs, same benchmark, forward lock available in model.",
      "answer": "f(1,2)≈5,009709%, f(2,3)≈7,028939%. 1,03 nhân 1,050097... bằng 1,04 ²; nhân tiếp 1,070289... bằng 1,05 ³. Discount CF qua các cumulative factors tái tạo price 97,420830. Không lock forward thì roll strategy chưa chắc cùng realized wealth. PV từng receipt: 4/1,03≈3,883495; 4/(1,03×1,050097087...)≈3,698225; 104/(1,03×1,050097087...×1,070289386...)≈89,839110; tổng97,420830. So chiến lược zero-coupon hai năm với roll zero-coupon một năm, không gộp coupon schedules khác nhau.|f(1,2)≈5.009709%, f(2,3)≈7.028939%. 1.03 times 1.050097... equals 1.04 ²; times 1.070289... equals 1.05 ³. Cumulative-factor discounting reproduces 97.420830. Without locking the forward the rolling strategy need not realize the same wealth. Receipt PVs: 4/1.03≈3.883495; 4/(1.03×1.050097087...)≈3.698225; 104/(1.03×1.050097087...×1.070289386...)≈89.839110; total97.420830. Compare a two-year zero-coupon investment with rolling one-year zero-coupon investments, not unmatched coupon schedules."
    },
    {
      "id": "fi9-case-bootstrap",
      "los": [
        1,
        2
      ],
      "title": "Tách coupon trước khi giải zero rate|Strip earlier coupons before the zero rate",
      "facts": "D1=1/1,03. Annual coupon 4, face 100, hai năm còn lại, full price 100 ngay sau coupon. No options/default.|D1=1/1.03. Annual coupon 4,face 100,two years left,full price 100 just after coupon,no options/default.",
      "answer": "PV coupon đầu≈3,883495; còn 96,116505 chia 104 cho D2≈0,924197162. Spot 2≈4,020200%; không gọi coupon 4% là exact spot. Substitution 4 D 1+104 D 2 cho 100.|First coupon PV≈3.883495; remaining 96.116505 divided by 104 gives D2≈0.924197162. Spot 2≈4.020200%; coupon 4% is not the exact spot. Substitution 4 D 1+104 D 2 gives 100."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi9-q01",
      "question": "Annual spot 1 năm 3%. DF 1 gần nhất?|Annual one-year spot 3%. Closest DF 1?",
      "options": [
        "0,970874|0.970874",
        "1,03|1.03",
        "0,97|0.97"
      ],
      "correct": 0,
      "explanation": "Nghịch đảo 1,03.|Reciprocal of 1.03.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi9-q02",
      "question": "Annual spot 2 năm 4%. DF 2?|Two-year annual spot 4%. DF 2?",
      "options": [
        "0,924556|0.924556",
        "0,961538|0.961538",
        "1,0816|1.0816"
      ],
      "correct": 0,
      "explanation": "1/1,04 ².|1/1.04 ².",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi9-q03",
      "question": "CF 4 sau năm 1 và 104 sau năm 2, annual spots 3%/4%. Price?|CF 4 at year 1 and 104 at year 2,annual spots 3%/4%. Price?",
      "options": [
        "100,037341|100.037341",
        "100|100",
        "96|96"
      ],
      "correct": 0,
      "explanation": "4/1,03+104/1,04 ².|4/1.03+104/1.04 ².",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi9-q04",
      "question": "Bootstrap cần price input nào tại settlement?|Which settlement price does bootstrap need?",
      "options": [
        "Full đúng cash entitlement|Full with correct cash entitlement",
        "Clean bất kể AI|Clean regardless of AI",
        "Face bất kể market price|Face regardless of price"
      ],
      "correct": 0,
      "explanation": "Cần PV equation đầy đủ.|Use the full PV equation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi9-q05",
      "question": "Terminal spot có dùng cho mọi coupon dates không?|Use the terminal spot for all coupon dates?",
      "options": [
        "Không, mỗi CF dùng dated DF|No, each CF uses its dated DF",
        "Có|Yes",
        "Chỉ cần annual coupon|Only annual coupon matters"
      ],
      "correct": 0,
      "explanation": "Maturity của cash flows khác nhau.|CF horizons differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi9-q06",
      "question": "Negative annual spots hợp lệ có thể cho DF trên 1 không?|Can valid negative annual spots give a DF above 1?",
      "options": [
        "Có|Yes",
        "Không|No",
        "Chỉ khi có default|Only with default"
      ],
      "correct": 0,
      "explanation": "Accumulation factor có thể dưới 1.|Accumulation may be below 1.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi9-q07",
      "question": "Annual spots 1/2/3 năm 3/4/5%. Par 3 năm gần nhất?|Annual spots 1/2/3 years 3/4/5%. Closest three-year par?",
      "options": [
        "4,934730%|4.934730%",
        "4%|4%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "(1−D3)/(D1+D2+D3).|(1−D3)/(D1+D2+D3).",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi9-q08",
      "question": "Annual spots 1 năm 3%,2 năm 4%. f(1,2)?|Annual spots 1 yr 3%,2 yr 4%. f(1,2)?",
      "options": [
        "5,009709%|5.009709%",
        "1%|1%",
        "4%|4%"
      ],
      "correct": 0,
      "explanation": "1,04 ²/1,03−1.|1.04 ²/1.03−1.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi9-q09",
      "question": "Annual spots 2 năm 4%,3 năm 5%. f(2,3)?|Annual spots 2 yr 4%,3 yr 5%. f(2,3)?",
      "options": [
        "7,028939%|7.028939%",
        "1%|1%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "1,05 ³/1,04 ²−1.|1.05 ³/1.04 ²−1.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi9-q10",
      "question": "Adjacent annual forwards 3% rồi 5,0097087379%. Spot 2 năm?|Adjacent annual forwards 3% then 5.0097087379%. Two-year spot?",
      "options": [
        "4%|4%",
        "8,009709%|8.009709%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "Root 2 của tích factors rồi trừ 1.|Square root of the product minus 1.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi9-q11",
      "question": "DF 1=1/1,03, annual bond coupon 4 face 100, full 100, hai năm. DF 2 gần nhất?|DF 1=1/1.03, annual coupon 4 face 100 bond,full 100,two years. Closest DF 2?",
      "options": [
        "0,924197|0.924197",
        "1|1",
        "0,961165|0.961165"
      ],
      "correct": 0,
      "explanation": "(100−4 D 1)/104.|(100−4 D 1)/104.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi9-q12",
      "question": "Price từ forward factors phải thế nào so spot PV với inputs nhất quán?|How must forward-factor price compare with consistent spot PV?",
      "options": [
        "Bằng nhau|Equal",
        "Luôn cao hơn|Always higher",
        "Không liên quan|Unrelated"
      ],
      "correct": 0,
      "explanation": "Cùng cumulative discount factors.|Same cumulative discount factors.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q13",
      "question": "Forward có chắc bằng future realized spot?|Must a forward equal future realized spot?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu số lẻ đẹp|Yes if neatly rounded"
      ],
      "correct": 0,
      "explanation": "Breakeven khác forecast guarantee.|Breakeven differs from a forecast guarantee.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q14",
      "question": "Curve flat 4% annual-effective mọi tenor, par và adjacent forwards?|Flat annual-effective 4% at all tenors. Par and adjacent forwards?",
      "options": [
        "Cùng 4% trong model|Both 4% in the model",
        "Par 0%,forward 8%|Par 0%,forward 8%",
        "Không suy được|Cannot infer"
      ],
      "correct": 0,
      "explanation": "DFs cùng accumulation 4%.|DFs use the same 4% accumulation.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q15",
      "question": "Curve annual spots 3/4/5% tại 1/2/3 năm. Par 3 năm so terminal spot 5%?|Annual spots 3/4/5% at 1/2/3 years. Three-year par versus terminal spot 5%?",
      "options": [
        "Thấp hơn|Lower",
        "Cao hơn|Higher",
        "Luôn bằng|Always equal"
      ],
      "correct": 0,
      "explanation": "Early coupons discounted ở lower rates.|Earlier coupons use lower rates.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q16",
      "question": "So curve cần match điều gì?|What must match for curve comparisons?",
      "options": [
        "Currency, basis, horizons và credit/collateral framework|Currency,basis,horizons and credit/collateral framework",
        "Chỉ màu đồ thị|Only chart color",
        "Chỉ maturity label|Only maturity label"
      ],
      "correct": 0,
      "explanation": "Curve labels không thay assumptions.|Labels do not replace assumptions.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q17",
      "question": "Trong hump curve có nên mặc định mọi forward trên spot?|In a humped curve, assume every forward exceeds spot?",
      "options": [
        "Không, tính đúng interval|No, calculate the interval",
        "Có|Yes",
        "Có nếu par quote|Yes with par quotes"
      ],
      "correct": 0,
      "explanation": "Rising-curve intuition không phổ quát.|Rising-curve intuition is not universal.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi9-q18",
      "question": "Roll 1 năm không lock future rate có gì khác mua 2 năm?|How does rolling one year without locking the next rate differ from buying two years?",
      "options": [
        "Có reinvestment risk|Has reinvestment risk",
        "Chắc wealth bằng nhau|Certain equal wealth",
        "Không cần principal|Needs no principal"
      ],
      "correct": 0,
      "explanation": "Future rate chưa lock có thể khác implied forward.|The unlocked future rate can differ from implied forward.",
      "type": "application"
    },
    {
      "id": "fi9-q19",
      "los": 2,
      "question": "Annual CF4,4,104 ở năm1/2/3. Adjacent annual forward factors chính xác1,03;1,04²/1,03;1,05³/1,04². Price gần nhất?|Annual CF4,4,104 at years1/2/3. Exact adjacent annual forward factors1.03;1.04²/1.03;1.05³/1.04². Closest price?",
      "options": [
        "97,420830|97.420830",
        "100|100",
        "112|112"
      ],
      "correct": 0,
      "explanation": "Discount mỗi CF qua tích tất cả factors tới date của nó; kết quả trùng dated spot PV.|Discount each CF through the product of all factors to its date; result matches dated-spot PV.",
      "type": "numerical"
    }
  ],
  "recall": "Bạn chọn curve nào cho dated cash, par coupon và breakeven tương lai?|Which curve serves dated cash, par coupons and future breakevens?",
  "recallAnswer": "Spot/DF để PV từng cash; par là coupon giải price bằng face; forward nối horizons. Cùng DFs nên valuation nhất quán, nhưng forward không hứa future spot.|Spots/DFs price dated cash; par solves face-price coupons; forwards connect horizons. Shared DFs ensure consistent values, not certain future spots."
});})();
