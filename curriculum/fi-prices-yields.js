/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-prices-yields",
  "batch": 55,
  "pdfPage": 20,
  "moduleTitle": "Fixed-Income Bond Valuation: Prices and Yields",
  "title": "Định giá, accrued interest và matrix pricing|Fixed-Income Bond Valuation: Prices and Yields",
  "lead": "Giá trái phiếu là present value của các cash flows còn thuộc người mua. Bắt đầu bằng settlement và coupon entitlement; chỉ sau đó đổi yield đúng kỳ, discount và tách full price khỏi clean quote.|Bond price is the present value of cash flows still belonging to the buyer. Begin with settlement and coupon entitlement, then match yield periods, discount and separate full price from the clean quote.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-bond-valuation-prices-and-yields"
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
    "Tính giá từ YTM tại và giữa các ngày coupon theo conventions đã cho.|Calculate price from YTM on and between coupon dates under stated conventions.",
    "Giải thích quan hệ price, coupon, maturity và yield.|Explain relationships among price, coupon, maturity and yield.",
    "Ước tính yield/price của bond chưa giao dịch bằng matrix pricing.|Estimate an untraded bond’s yield/price using matrix pricing."
  ],
  "losLinks": [
    [
      [
        "fi6-pv",
        "fi6-ytm",
        "fi6-full",
        "fi6-clean",
        "fi6-accrued"
      ],
      [
        "fi6-pv-formula",
        "fi6-zero",
        "fi6-between",
        "fi6-ai",
        "fi6-clean-formula",
        "fi6-invoice"
      ]
    ],
    [
      [
        "fi6-parity"
      ],
      [
        "fi6-pv-formula"
      ]
    ],
    [
      [
        "fi6-matrix"
      ],
      [
        "fi6-interpolation"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi6-schedule",
      "title": "1. Cash flows từ settlement, không từ ngày issue cũ|1. Cash flows from settlement, not historical issue",
      "text": "Present value cần đúng tập cash flows buyer được nhận sau settlement. Ghi face, annual coupon, frequency, next coupon, maturity, settlement, day count và option/default assumptions. Ví dụ bài là regular option-free fixed coupon, promised payments đầy đủ, không ex-coupon, không phí. Tại coupon date, coi coupon vừa được tách/trả cho người cũ: payment tiếp theo sau một full period. Nếu settlement khác quy ước, lịch đổi và giá đổi; không thêm coupon hôm nay khi nó không thuộc buyer.|Present value requires the cash flows the buyer is entitled to after settlement. Record face, annual coupon, frequency, next coupon, maturity, settlement, day count and option/default assumptions. Examples use regular option-free fixed coupons, full promised payment, no ex-coupon rules and no fees. At coupon-date settlement, the immediately preceding coupon is detached/paid to the prior holder; the next payment is a full period away. Other settlement conventions change schedule and price; do not add a current coupon the buyer does not own."
    },
    {
      "los": [
        1
      ],
      "id": "fi6-yield-period",
      "title": "2. Periodic rate và số kỳ|2. Period rate and number of periods",
      "text": "YTM nominal annual với m lần compounding cho rate kỳ bằng y/m; coupon kỳ bằng face nhân c/m. N là số payments còn lại, không luôn nguyên số năm. Với hai năm semiannual có N 4; annual nominal YTM 8% cho r 4%, không 8% mỗi nửa năm. YTM là single IRR khớp full price với promised cash flows, không khẳng định actual spot curve phẳng. Để nhận compounded terminal-wealth return bằng YTM với coupon giữa kỳ, cần thực hiện đủ cash và tái đầu tư theo rate đó; điều kiện tái đầu tư không là định nghĩa toán học của IRR.|A nominal annual YTM with m compounding periods gives periodic rate y/m; periodic coupon is face times c/m. N is remaining payments, not necessarily whole years. Two semiannual years mean N 4; nominal YTM 8% gives r 4%, not 8% each half-year. YTM is the single IRR matching full price to promised cash flows, not a claim the actual spot curve is flat. Realizing its compounded terminal-wealth return with interim coupons requires payments and reinvestment at that rate; reinvestment is not part of the mathematical IRR definition."
    },
    {
      "los": [
        1
      ],
      "id": "fi6-discount",
      "title": "3. PV từng payment và kiểm tra kết quả|3. Discount each payment and check the result",
      "text": "Với rate kỳ r và t từ 1 đến N, discount từng cash flow; payment cuối thêm face nếu bullet. Với zero chỉ còn redemption. Khi coupon rate bằng nominal yield cùng frequency, regular bond ở par tại coupon date. Cho phép negative yields nếu r lớn hơn −1 và pricing assumptions hợp lệ; không tự loại nghiệm chỉ vì negative. Cách kiểm tra bằng tay: giá phải phản ánh premium/discount đúng hướng, coupon cuối không đếm hai lần, rate và number of periods nhất quán. Calculator cần cash-flow sign đối nghịch giữa price trả và receipts.|With periodic rate r and t from 1 to N discount each payment, adding face to the final bullet payment. A zero has only redemption. A regular bond is at par on a coupon date when coupon and nominal yield match at the same frequency. Negative yields are allowed when r exceeds −1 and assumptions hold; do not reject a solution merely for being negative. Check premium/discount direction, avoid double-counting the final coupon, and align rate and periods. Calculators need opposite signs for paid price and received cash."
    },
    {
      "los": [
        1
      ],
      "id": "fi6-between-section",
      "title": "4. Giữa coupon dates: fraction phải có định nghĩa|4. Between coupons: define the fraction",
      "text": "Đặt f bằng số ngày đã qua chia tổng ngày coupon period theo day-count rule đã cho; w bằng 1−f là fraction tới coupon kế. Với N payments còn lại, exponents là 1−f, 2−f, ... N−f. Trong bài giả một period 180 ngày, settlement sau 60 ngày cho f 1/3 và coupon tiếp sau 120 ngày. Không tự dùng 365 ở mẫu khi đã cho coupon period 180. Irregular first/last coupons, ex-coupon, defaulted debt và nhiều convention thực tế cần công thức bổ sung.|Let f be elapsed days divided by coupon-period days under the specified day-count rule; w=1−f is the fraction until the next coupon. With N payments remaining, exponents are 1−f, 2−f, ... N−f. Here a stipulated 180-day period and 60 elapsed days give f one-third and 120 days to next coupon. Do not insert 365 when the given coupon-period denominator is 180. Irregular coupons, ex-coupon rules, defaulted debt and other conventions require additional treatment."
    },
    {
      "los": [
        1
      ],
      "id": "fi6-quotes",
      "title": "5. Full price, accrued interest, clean quote|5. Full price, accrued interest and clean quote",
      "text": "Full/dirty price là PV toàn cash flows người mua nhận. Với plain regular cum-coupon case, AI là coupon kỳ nhân f; clean bằng full trừ AI. Full price đã gồm AI nên không cộng lần nữa. Clean quote thường per 100 face, còn AI có thể per 100 hoặc tổng tiền; đồng nhất units trước cộng. Với yield dương không đổi, full tăng theo carry giữa các payment; yield bằng 0 cho carry phẳng, yield âm làm full giảm nhưng giảm khi coupon được trả; clean biến động mượt hơn, không có nghĩa fixed. Actual invoice còn fees, taxes hoặc adjustments theo giao dịch.|Full/dirty price is PV of entitled cash flows. In the plain regular cum-coupon case AI is the period coupon times f; clean equals full less AI. Full already includes AI, so do not add it twice. Clean quotes are often per 100 while AI may be per 100 or total currency; align units before addition. At a constant positive yield full price carries upward between payments; zero yield gives flat carry and negative yield gives declining carry and drops when the coupon is paid; clean is smoother, not fixed. Actual invoices may include fees, taxes or trade adjustments."
    },
    {
      "los": [
        2
      ],
      "id": "fi6-relations",
      "title": "6. Price/yield inverse và premium/discount|6. Inverse price/yield and premium/discount",
      "text": "Giữ cash flows không đổi cho option-free bond, yield tăng làm PV giảm; yield giảm làm PV tăng. Tại coupon date, cùng frequency, coupon trên yield cho premium, dưới yield cho discount và bằng cho par. Coupon cao không tự cho return cao vì người mua trả premium. Với promised redemption và constant yield, discount bond có xu hướng clean price tiến về par khi gần maturity; premium bond đi xuống par. Đây là pull-to-par dưới assumptions cố định, không dự báo giá nếu yields hoặc credit thay đổi.|For fixed cash flows of an option-free bond, higher yields reduce PV and lower yields increase it. On coupon dates with matched frequency, coupon above yield gives a premium, below yield a discount, equal gives par. High coupons do not alone mean high return because investors may pay a premium. With promised redemption and constant yield, a discount bond’s clean price tends toward par and a premium bond’s toward par from above. Pull-to-par assumes fixed conditions rather than forecasting prices under changing yields or credit."
    },
    {
      "los": [
        2
      ],
      "id": "fi6-maturity",
      "title": "7. Maturity và coupon: giữ gì cố định?|7. Maturity and coupon: what is held fixed?",
      "text": "Ở cùng yield và coupon, extending maturity thường làm discount bond xa par hơn về dưới, premium bond xa par hơn về trên; không nói mọi bond dài có giá thấp hơn. Rate sensitivity thường tăng với maturity và giảm với coupon trong so sánh conventional bonds, nhưng deep discount và options có qualifications; duration/convexity sẽ lượng hóa ở module sau. So raw dollar prices của bonds khác face cũng vô nghĩa. Luôn ghi đây là price level, sensitivity hay realized return trước khi so sánh.|At the same yield and coupon, extending maturity generally moves a discount farther below par and a premium farther above par; not every longer bond has a lower price. Rate sensitivity commonly increases with maturity and decreases with coupon for conventional comparisons, with deep-discount and option qualifications; later duration/convexity modules quantify this. Raw dollar prices across different face amounts are also uninformative. Specify whether comparing price levels, sensitivity or realized returns."
    },
    {
      "los": [
        3
      ],
      "id": "fi6-matrix-section",
      "title": "8. Matrix pricing ước lượng missing quote|8. Matrix pricing estimates a missing quote",
      "text": "Khi issue ít giao dịch, dùng yields hoặc spreads của comparables để suy một input cho target. Match currency, seniority, credit, option, tax, tenor và liquidity; cùng issuer chưa đủ nếu claim khác. Linear interpolation trong yield là một assumption, không quy luật no-arbitrage cho mọi curve. Sau tìm estimated yield phải PV cash flows riêng của target; không trung bình raw prices của bonds có coupons khác. Sparse data, stale quotes và bid/ask tạo uncertainty nên output là estimate có thể khác executable price.|For a thinly traded issue infer an input from comparable yields or spreads. Match currency, seniority, credit, options, taxes, tenor and liquidity; the same issuer is insufficient if claims differ. Linear yield interpolation is an assumption, not a universal no-arbitrage rule. After estimating yield, price the target’s own cash flows; do not average raw prices of different-coupon bonds. Sparse/stale quotes and bid/ask create uncertainty, so the output is an estimate rather than guaranteed execution."
    },
    {
      "los": [
        3
      ],
      "id": "fi6-matrix-check",
      "title": "9. Trọng số và đơn vị ở từng bước|9. Weights and units at every step",
      "text": "Nếu target nằm chính giữa hai maturities và giả linear yield thì weights bằng nhau. Nếu không chính giữa, dùng khoảng cách tương đối; không lấy simple average tùy tiện. Khi có hai estimate cùng weight 4,181% và 4,196%, mean đúng là 4,1885%; kiểm tra số thập phân trước round. Không trộn 4,4% với 4,4 decimal. Ghi source dates, bond identifiers, interpolation rule, estimated yield và resulting full/clean price để một người khác tái lập được.|At the midpoint of two maturities under linear yield interpolation, weights are equal. Otherwise use relative distance rather than an arbitrary average. Equally weighted estimates 4.181% and 4.196% average 4.1885%; retain precision before rounding. Do not mix 4.4% with 4.4 as a decimal. Record dates, identifiers, interpolation rule, estimated yield and full/clean output for reproducibility."
    }
  ],
  "concepts": [
    {
      "id": "fi6-pv",
      "title": "Present value của bond|Bond present value",
      "preview": "Discount cash flows còn được nhận.|Discount cash flows still receivable.",
      "text": "Cash entitlement và settlement quyết định tập CF. Không discount historical coupons.|Entitlement and settlement determine CFs. Do not discount historical coupons.",
      "example": "3, 3, 3, 103 là bốn CF của face 100, coupon 6% semiannual hai năm.|3, 3, 3, 103 are four CFs for face 100, 6% semiannual, two years.",
      "aliases": [
        "present value",
        "giá trái phiếu"
      ],
      "related": []
    },
    {
      "id": "fi6-ytm",
      "title": "Yield to maturity|Yield to maturity",
      "preview": "Single promised-cash-flow IRR.|Single promised-cash-flow IRR.",
      "text": "Nominal quotation cần frequency; realized return có assumptions khác. Không tự nghĩa spot curve phẳng.|A nominal quote needs frequency; realized returns need other assumptions. Does not imply a flat spot curve.",
      "example": "Nominal 8% semiannual cho 4% mỗi kỳ.|Nominal 8% semiannual gives 4% per period.",
      "aliases": [
        "yield to maturity",
        "YTM"
      ],
      "related": []
    },
    {
      "id": "fi6-full",
      "title": "Full/dirty price|Full/dirty price",
      "preview": "PV cả cash entitlement.|PV of the complete entitlement.",
      "text": "Có AI trong plain cum-coupon convention. Không cộng AI lần hai.|Includes AI under the plain cum-coupon convention. Do not add AI twice.",
      "example": "Full 97,638278 đã gồm AI 1.|Full 97.638278 already includes AI 1.",
      "aliases": [
        "full price",
        "dirty price"
      ],
      "related": []
    },
    {
      "id": "fi6-clean",
      "title": "Clean price|Clean price",
      "preview": "Full trừ accrued interest theo convention.|Full less accrued interest under convention.",
      "text": "Quote clean cần chuyển per 100 sang position cash. Clean không là invoice nếu AI khác 0.|Convert a clean per-100 quote to position cash. Clean is not invoice cash when AI is nonzero.",
      "example": "97,638278−1=96,638278.|97.638278−1=96.638278.",
      "aliases": [
        "clean price",
        "clean quote"
      ],
      "related": []
    },
    {
      "id": "fi6-accrued",
      "title": "Lãi dồn tích|Accrued interest",
      "preview": "Coupon kỳ nhân fraction đã qua trong case.|Period coupon times elapsed fraction here.",
      "text": "Day count và entitlement cần được nêu. Irregular/ex-coupon cần treatment khác.|Day count and entitlement must be specified. Irregular/ex-coupon cases need other treatment.",
      "example": "Coupon 3, 60/180 → AI 1.|Coupon 3, 60/180 → AI 1.",
      "aliases": [
        "accrued interest",
        "lãi dồn tích"
      ],
      "related": []
    },
    {
      "id": "fi6-parity",
      "title": "Premium, discount và pull-to-par|Premium, discount and pull-to-par",
      "preview": "So coupon với yield cùng basis.|Compare coupon and yield on the same basis.",
      "text": "Tại coupon date, coupon trên yield cho premium với plain bond. Không hứa giá hội tụ theo đường cũ nếu yield đổi.|At a coupon date coupon above yield gives a plain-bond premium. No fixed path is promised if yield changes.",
      "example": "Coupon 4%, yield 3%, hai năm → price trên 100.|Coupon 4%, yield 3%, two years → price above 100.",
      "aliases": [
        "pull-to-par",
        "premium bond",
        "discount bond"
      ],
      "related": []
    },
    {
      "id": "fi6-matrix",
      "title": "Matrix pricing|Matrix pricing",
      "preview": "Ước input từ comparables.|Estimate inputs from comparables.",
      "text": "Match features rồi interpolate yield/spread và price target CF. Không trung bình raw price khác coupon.|Match features, interpolate yield/spread and price target cash flows. Do not average unlike-coupon raw prices.",
      "example": "Yield 4,2% ở 2 năm và 4,6% ở 4 năm → 4,4% ở 3 năm theo linear assumption.|4.2% at two years and 4.6% at four → 4.4% at three under linear interpolation.",
      "aliases": [
        "matrix pricing"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi6-pv-formula",
      "name": "Giá tại coupon date|Coupon-date price",
      "eq": "P=Σ frac(CF_t;(1+r)^t)",
      "vars": "t: từ 1 tới N payments; CF_t: cash coupon và redemption đúng kỳ; r: rate kỳ decimal = nominal y/m; P: full price cùng units CF, ngay sau coupon.|t: 1 through N payments; CF_t: coupon/redemption at that date; r: decimal period rate = nominal y/m; P: full price in CF units just after a coupon.",
      "example": "Face 100, c 6%, m 2, y 8%, N 4 → P 96,370105.|Face 100, c 6%, m 2, y 8%, N 4 → P 96.370105.",
      "trap": "Σ chạy tất cả payments, chỉ cuối thêm face.|Sum every payment, adding face only at redemption."
    },
    {
      "id": "fi6-zero",
      "name": "Zero-coupon price|Zero-coupon price",
      "eq": "P=frac(F;(1+r)^N)",
      "vars": "F: redemption tiền; r: rate mỗi kỳ; N: kỳ tới redemption; P: PV. Giả trả đủ và rate basis đúng.|F: redemption cash; r: period rate; N: periods to redemption; P: PV, assuming full payment and matched basis.",
      "example": "100/(1,05)^2=90,702948.|100/(1.05)^2=90.702948.",
      "trap": "Không dùng c làm r chỉ vì c có nhãn rate.|Do not substitute coupon c for discount rate r."
    },
    {
      "id": "fi6-between",
      "name": "Full price giữa hai ngày coupon|Between-coupon full price",
      "eq": "P_full=Σ frac(CF_t;(1+r)^{t−f})",
      "vars": "t: 1..N remaining payments; f: elapsed days/period days trong [0,1), cùng day count; r: period yield; CF_t: tiền receipt. Regular cum-coupon, không default/ex-coupon.|t: 1..N remaining payments; f: elapsed/period days in [0,1) under given day count; r: period yield; CF_t: receipt cash. Regular cum-coupon, no default/ex-coupon.",
      "example": "CF 3,3,3,103; r 4%, f 1/3 → full 97,638278.|CF 3,3,3,103; r 4%, f 1/3 → full 97.638278.",
      "trap": "Exponent đầu là 2/3, không 1 hoặc 1/3.|First exponent is two-thirds, not one or one-third."
    },
    {
      "id": "fi6-ai",
      "name": "Accrued interest regular|Regular accrued interest",
      "eq": "AI=C×f",
      "vars": "C: coupon một kỳ cùng units giá; f: elapsed fraction theo convention; AI: lãi dồn tích. Giả regular cum-coupon.|C: one-period coupon in price units; f: convention-based elapsed fraction; AI: accrued interest. Regular cum-coupon assumed.",
      "example": "3×60/180=1.|3×60/180=1.",
      "trap": "Không dùng annual coupon nếu kỳ semiannual.|Do not use annual coupon for a semiannual period."
    },
    {
      "id": "fi6-clean-formula",
      "name": "Clean từ full|Clean from full",
      "eq": "P_clean=P_full−AI",
      "vars": "P_clean/P_full/AI: cùng units, ví dụ per 100; không phí. Full gồm quyền coupon còn lại.|P_clean/P_full/AI: matching units, e.g. per 100; no fees. Full includes remaining coupon entitlement.",
      "example": "97,638278−1=96,638278.|97.638278−1=96.638278.",
      "trap": "Nếu đầu vào là full, không cộng AI thêm.|Do not add AI to an input already full."
    },
    {
      "id": "fi6-invoice",
      "name": "Invoice không phí từ full per 100|No-fee invoice from full per 100",
      "eq": "Cash=frac(F×P_full;100)",
      "vars": "F: position face currency; P_full: full quote per 100; Cash: settlement currency, bỏ fees/taxes.|F: position face in currency; P_full: full per 100 quote; Cash: settlement currency, excluding fees/tax.",
      "example": "Face 10.000, full 101,2 → cash 10.120.|Face 10,000, full 101.2 → cash 10,120.",
      "trap": "AI per 100 phải convert cùng face.|Convert per 100 AI using the same face."
    },
    {
      "id": "fi6-interpolation",
      "name": "Linear interpolation yield giả định|Assumed linear yield interpolation",
      "eq": "y_T=y_a+frac(T−a;b−a)×(y_b−y_a)",
      "vars": "a,b,T: maturities cùng đơn vị, a≤T≤b; y_a,y_b: comparable yields cùng quotation basis; y_T: estimate. Linear assumption.|a,b,T: maturities in the same units, a≤T≤b; y_a,y_b: comparable yields on matching quotation basis; y_T: estimate under linearity.",
      "example": "a 2, b 4, T 3; 4,2% và 4,6% → 4,4%.|a 2, b 4, T 3; 4.2% and 4.6% → 4.4%.",
      "trap": "Không suy curve luôn linear hoặc price chắc khớp.|Neither a universally linear curve nor guaranteed execution."
    }
  ],
  "examples": [
    {
      "id": "fi6-case-coupondate",
      "los": [
        1
      ],
      "title": "Bốn dòng tiền thay một annual shortcut|Four cash flows instead of an annual shortcut",
      "facts": "Face 100 USD, coupon 6%/năm semiannual đều, còn 2 năm/4 payments, nominal YTM 8% semiannual, settlement ngay sau coupon, không options/default/fees.|Face $100, annual 6% semiannual regular coupon, two years/four payments remaining, nominal YTM 8% semiannual, settlement just after coupon, no options/default/fees.",
      "answer": "CF 3,3,3,103; rate kỳ 4%. PV lần lượt khoảng 2,884615; 2,773669; 2,666989; 88,044832; tổng 96,370105. Coupon dưới yield nên discount đúng hướng. Clean bằng full tại date này vì AI 0.|CFs 3,3,3,103 at 4% per period. PVs approximately 2.884615, 2.773669, 2.666989, 88.044832; total 96.370105. Coupon below yield correctly indicates a discount. Clean equals full here because AI is zero."
    },
    {
      "id": "fi6-case-between",
      "los": [
        1
      ],
      "title": "Người mua sau coupon 60 ngày|A buyer 60 days after the coupon",
      "facts": "Cùng face 100, coupon kỳ 3, nominal semiannual yield 8%; còn 4 payments. Settlement sau previous coupon 60 ngày trong period giả định 180 ngày; coupon tiếp 120 ngày nữa; không ex-coupon/fees.|Same face 100, period coupon 3, nominal semiannual yield 8%; four payments remain. Settlement is 60 days after the prior coupon in a stipulated 180-day period; next coupon in 120 days; no ex-coupon/fees.",
      "answer": "f 1/3; exponents 2/3, 5/3, 8/3, 11/3. Full 97,638278, AI 1, clean 96,638278. Full cũng bằng coupon-date PV 96,370105 nhân 1,04 mũ 1/3 vì không intervening payment. Face position 1 triệu sẽ trả khoảng 976.382,779 trước phí; không trả chỉ clean 966.382,779.|f one-third; exponents 2/3, 5/3, 8/3, 11/3. Full 97.638278, AI 1, clean 96.638278. Full also equals coupon-date PV 96.370105 carried by 1.04 to the one-third power without an intervening payment. A face-1-million position pays about 976,382.779 before fees rather than clean-only 966,382.779."
    },
    {
      "id": "fi6-case-relations",
      "los": [
        2
      ],
      "title": "Yield đổi làm cùng bond đổi premium/discount|A yield change alters the same bond’s premium/discount",
      "facts": "Face 100, coupon 4 trả annual, còn 2 payments 4 và 104, ngay sau coupon. So yields 5%, 4%, 3%; không options/default.|Face 100, annual coupon 4, two payments 4 and 104, just after coupon. Compare yields 5%, 4%, 3%; no options/default.",
      "answer": "Prices lần lượt 98,140590; 100; 101,913470. Yield giảm làm PV tăng; coupon bằng yield cho par. Không so coupon 4 với purchase yield 3 rồi gọi realized annual return 4%.|Prices are 98.140590, 100 and 101.913470. Lower yield raises PV; equal coupon and yield gives par. Comparing coupon 4 with purchase yield 3 does not establish a realized annual return of 4%."
    },
    {
      "id": "fi6-case-matrix",
      "los": [
        3
      ],
      "title": "Tìm yield rồi price đúng cash schedule|Find yield then price the correct schedule",
      "facts": "Comparables matched về currency/credit/options: maturity 2 năm yield 4,2%, maturity 4 năm yield 4,6%. Target 3 năm, giả linear yield, face 100, annual coupon 4, không AI. Hai estimates kiểm tra riêng 4,181% và 4,196% equally weighted.|Matched currency/credit/option comparables: two-year yield 4.2%, four-year yield 4.6%. Three-year target, assumed linear yield, face 100, annual coupon 4, no AI. Separately check equal-weight estimates 4.181% and 4.196%.",
      "answer": "Target yield 4,4%; price target bằng PV 4,4,104 ở 4,4%, khoảng 98,898337. Không average hai raw prices khác cash schedule. Mean riêng của 4,181 và 4,196 là 4,1885%, không 4,1855%. Estimates không bảo đảm executable.|Target yield 4.4%; discount 4,4,104 at 4.4% for approximately 98.898337. Do not average raw prices with unlike schedules. The separate mean of 4.181 and 4.196 is 4.1885%, not 4.1855%. Estimates do not guarantee execution."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi6-q01",
      "question": "Face 100, coupon 6% semiannual, 4 payments, nominal YTM 8% semiannual, settlement ngay sau coupon. Price?|Face 100, 6% semiannual coupon, four payments, nominal YTM 8% semiannual, just after coupon. Price?",
      "options": [
        "96,370105|96.370105",
        "100|100",
        "103,629895|103.629895"
      ],
      "correct": 0,
      "explanation": "Discount 3,3,3,103 ở 4%/kỳ.|Discount 3,3,3,103 at 4% per period.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi6-q02",
      "question": "Coupon kỳ 3, settlement 60/180 ngày đã qua, regular cum-coupon. AI per 100?|Period coupon 3, settlement 60/180 days elapsed, regular cum-coupon. AI per 100?",
      "options": [
        "1|1",
        "2|2",
        "3|3"
      ],
      "correct": 0,
      "explanation": "3×60/180.|3×60/180.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi6-q03",
      "question": "Full 97,638278 per 100 đã gồm AI 1. Clean quote?|Full 97.638278 per 100 already includes AI 1. Clean quote?",
      "options": [
        "96,638278|96.638278",
        "98,638278|98.638278",
        "97,638278|97.638278"
      ],
      "correct": 0,
      "explanation": "Clean=full−AI.|Clean=full−AI.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi6-q04",
      "question": "Face position 10.000, full quote 101,2 per 100, không fees/tax. Invoice?|Face position 10,000, full quote 101.2 per 100, no fees/tax. Invoice?",
      "options": [
        "10.120|10,120",
        "10.012|10,012",
        "101,2|101.2"
      ],
      "correct": 0,
      "explanation": "10.000×101,2/100.|10,000×101.2/100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi6-q05",
      "question": "Face 100 zero, 2 năm, annual yield 5%, no default. Price?|Face 100 zero, two years, 5% annual yield, no default. Price?",
      "options": [
        "90,702948|90.702948",
        "95|95",
        "110,25|110.25"
      ],
      "correct": 0,
      "explanation": "100/1,05 ².|100/1.05 ².",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi6-q06",
      "question": "Regular coupon period đã qua f 1/3. Exponent tới payment kế?|Elapsed fraction f one-third of a regular period. Exponent to next payment?",
      "options": [
        "2/3|2/3",
        "1/3|1/3",
        "1|1"
      ],
      "correct": 0,
      "explanation": "Tới next là 1−f.|Time to next is 1−f.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi6-q07",
      "question": "Option-free bond cash flows không đổi. Yield tăng làm price thế nào?|Fixed cash flows of an option-free bond. What does a yield rise do?",
      "options": [
        "Giảm|Decreases it",
        "Tăng|Increases it",
        "Luôn không đổi|Always unchanged"
      ],
      "correct": 0,
      "explanation": "Discount rate cao làm PV thấp.|A higher discount rate lowers PV.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi6-q08",
      "question": "Coupon 4%, nominal yield 3%, cùng frequency, regular option-free ngay sau coupon. Price so par?|Coupon 4%, nominal yield 3%, matching frequency, regular option-free just after coupon. Price versus par?",
      "options": [
        "Premium|Premium",
        "Discount|Discount",
        "Luôn par|Always par"
      ],
      "correct": 0,
      "explanation": "Coupon trên yield cùng basis.|Coupon exceeds yield on the same basis.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi6-q09",
      "question": "Face 100 annual coupon 4, 2 payments, annual yield 5%, ngay sau coupon. Price?|Face 100 annual coupon 4, two payments, annual yield 5%, just after coupon. Price?",
      "options": [
        "98,140590|98.140590",
        "101,913470|101.913470",
        "100|100"
      ],
      "correct": 0,
      "explanation": "4/1,05+104/1,05 ².|4/1.05+104/1.05 ².",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi6-q10",
      "question": "Cùng cash 4 và 104, annual yield giảm xuống 3%. Price?|Same cash 4 and 104, annual yield falls to 3%. Price?",
      "options": [
        "101,913470|101.913470",
        "98,140590|98.140590",
        "100|100"
      ],
      "correct": 0,
      "explanation": "4/1,03+104/1,03 ².|4/1.03+104/1.03 ².",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi6-q11",
      "question": "Pull-to-par của discount bond cần giả định gì?|What does discount-bond pull-to-par assume?",
      "options": [
        "Yield và promised payments giữ theo giả định|Yield and promised payments hold as assumed",
        "Yield phải tăng mỗi năm|Yield must rise yearly",
        "Không cần quan tâm default|Default never matters"
      ],
      "correct": 0,
      "explanation": "Không dự báo đường giá nếu market/credit đổi.|It does not forecast the price path under changing markets/credit.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi6-q12",
      "question": "Mọi bond dài hạn có price level thấp hơn bond ngắn không?|Is every longer bond’s price level lower than a shorter one?",
      "options": [
        "Không; coupon/yield, face và features cần cố định|No; coupon/yield, face and features must be controlled",
        "Có, luôn|Yes, always",
        "Có nếu premium|Yes if at a premium"
      ],
      "correct": 0,
      "explanation": "Premium và discount có hướng maturity-price khác khi giữ coupon/yield.|Premiums and discounts differ in maturity-price direction at fixed coupon/yield.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi6-q13",
      "question": "Comparable yields 4,2% ở 2 năm và 4,6% ở 4 năm, giả linear. Estimate ở 3 năm?|Comparable yields 4.2% at two years and 4.6% at four, assumed linear. Estimate at three?",
      "options": [
        "4,4%|4.4%",
        "4,8%|4.8%",
        "4,2%|4.2%"
      ],
      "correct": 0,
      "explanation": "Midpoint bằng mean hai yields.|The midpoint is the mean yield.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi6-q14",
      "question": "Comparable yields 4% ở 2 năm, 5% ở 6 năm; linear. Target 3 năm?|Comparable yields 4% at two years, 5% at six; linear. Three-year target?",
      "options": [
        "4,25%|4.25%",
        "4,5%|4.5%",
        "4,75%|4.75%"
      ],
      "correct": 0,
      "explanation": "Target đi 1/4 khoảng maturity.|Target is one-quarter along the maturity interval.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi6-q15",
      "question": "Mean equally weighted 4,181% và 4,196%?|Equally weighted mean of 4.181% and 4.196%?",
      "options": [
        "4,1885%|4.1885%",
        "4,1855%|4.1855%",
        "8,377%|8.377%"
      ],
      "correct": 0,
      "explanation": "Tổng 8,377 chia 2.|8.377 divided by two.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi6-q16",
      "question": "Sau tìm estimated yield, target coupon khác comparables. Bước kế?|After estimating yield, the target coupon differs from comparables. Next step?",
      "options": [
        "PV cash flows riêng của target ở yield đã estimate|PV the target’s own flows at estimated yield",
        "Average raw prices tùy ý|Arbitrarily average raw prices",
        "Gán target bằng par|Set target to par"
      ],
      "correct": 0,
      "explanation": "Yield input phải đi vào đúng CF schedule.|The yield input must price the right schedule.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi6-q17",
      "question": "Cùng issuer nhưng một callable, một noncallable. Có tự comparable tốt cho matrix?|Same issuer but one callable and one noncallable. Automatically good matrix comparables?",
      "options": [
        "Không, option value cần xử lý|No, account for option value",
        "Có vì cùng issuer|Yes because issuer matches",
        "Có nếu coupon gần nhau|Yes if coupons are close"
      ],
      "correct": 0,
      "explanation": "Claim features cần tương đồng.|Claim features must be comparable.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi6-q18",
      "question": "Matrix estimate có là executable quote chắc chắn?|Is a matrix estimate a certain executable quote?",
      "options": [
        "Không; liquidity, data age và method tạo uncertainty|No; liquidity, data age and method create uncertainty",
        "Có nếu ra 6 chữ số|Yes if it has six decimals",
        "Có nếu dùng hai bonds|Yes if using two bonds"
      ],
      "correct": 0,
      "explanation": "Precision số không bảo đảm accuracy/execution.|Numerical precision does not guarantee accuracy/execution.",
      "type": "application"
    }
  ],
  "recall": "Bạn kiểm tra full/clean và yield period bằng ba câu nào?|Which three questions check full/clean and yield periods?",
  "recallAnswer": "Cash flows nào còn thuộc buyer? Rate và time có cùng kỳ không? Đầu vào đã gồm AI chưa và mọi số có cùng units chưa?|Which flows belong to the buyer? Do rate and time periods match? Does the input already include AI, and do all units match?"
});})();
