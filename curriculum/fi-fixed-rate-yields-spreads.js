/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-fixed-rate-yields-spreads",
  "batch": 56,
  "pdfPage": 20,
  "moduleTitle": "Yield and Yield Spread Measures for Fixed-Rate Bonds",
  "title": "Đổi quy ước yield và đọc đúng spread|Yield and Yield Spread Measures for Fixed-Rate Bonds",
  "lead": "Lợi suất danh nghĩa cần đi cùng tần suất compounding. Nominal annual yield, EAR, current yield và YTM trả lời những câu hỏi khác nhau; một spread cần benchmark, dates và conventions rõ ràng.|Nominal annual yield needs a compounding frequency. EAR, current yield and YTM answer different questions; a spread requires a benchmark, dates and explicit conventions.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-and-yield-spread-measures-for-fixed-rate-bonds"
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
    "Tính và so sánh annual yields với các tần suất compounding khác nhau.|Calculate and compare annual yields across compounding frequencies.",
    "Tính, so sánh và diễn giải yield/yield-spread measures của fixed-rate bonds.|Calculate, compare and interpret fixed-rate bond yield and spread measures."
  ],
  "losLinks": [
    [
      [
        "fi7-nominal",
        "fi7-ear"
      ],
      [
        "fi7-effective",
        "fi7-equivalent"
      ]
    ],
    [
      [
        "fi7-current",
        "fi7-call",
        "fi7-worst",
        "fi7-benchmark",
        "fi7-z",
        "fi7-oas",
        "fi7-bp",
        "fi7-street",
        "fi7-simple"
      ],
      [
        "fi7-cy",
        "fi7-ytc-one",
        "fi7-ytw",
        "fi7-spread",
        "fi7-z-price",
        "fi7-simple-formula",
        "fi7-date-yield",
        "fi7-simple-basis"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi7-conventions",
      "title": "1. Ba nhãn rate trên cùng một tăng trưởng|1. Three rate labels for the same growth",
      "text": "Lợi suất danh nghĩa annual j với m kỳ compounding có periodic rate j/m. Effective annual rate là tăng trưởng qua đủ m kỳ, đã phản ánh compounding. Một nominal quote cao hơn không chắc hiệu quả năm cao hơn nếu frequency khác. Ghi nominal/EAR, frequency và units ngay cạnh số; coupon frequency và yield quotation frequency có thể cần quy đổi trước khi price. Trong bài, equivalent rates giữ cùng annual accumulation và không thêm credit/liquidity differences.|A nominal annual yield j with m compounding periods has periodic rate j/m. EAR is growth over all m periods, including compounding. A higher nominal quote need not have higher annual growth if frequencies differ. Label nominal/EAR, frequency and units beside the number; coupon and yield quotation frequencies may need conversion before pricing. Equivalent rates here preserve annual accumulation without introducing credit/liquidity differences."
    },
    {
      "los": [
        1
      ],
      "id": "fi7-conversion",
      "title": "2. Đổi rate bằng accumulation factor|2. Convert through accumulation factors",
      "text": "Bắt đầu từ một cộng periodic rate, nâng theo số kỳ một năm để ra annual accumulation; từ đó lấy root theo frequency đích và annualize lại. Nominal 6% semiannual có periodic 3%, EAR 6,09%. Equivalent quarterly nominal khoảng 5,955663%, periodic khoảng 1,488916%; compounding bốn kỳ vẫn cho EAR 6,09%. Không chia 6,09 cho 4 vì đó là EAR, cũng không gọi 6% semiannual là EAR 6%. Khi làm calculator, giữ số chưa round tới bước cuối.|Start with one plus the period rate, compound over a year, take the destination-frequency root and annualize. Nominal 6% semiannual has a 3% period rate and EAR 6.09%. Equivalent quarterly nominal is about 5.955663%, or 1.488916% per quarter; four periods still give EAR 6.09%. Do not divide EAR 6.09 by four or call nominal 6% semiannual an EAR of 6%. Keep precision until final rounding."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-street-true",
      "title": "3. Street convention và actual payment dates|3. Street convention and actual payment dates",
      "text": "Street-convention yield thường dùng lịch coupon chuẩn và giả định period dates theo quotation convention, không điều chỉnh đầy đủ payment bị dời vì weekend/holiday. True yield dùng actual payment dates theo phương pháp date discounting được nêu. Nếu receipt bị dời, positive-yield return có thể thấp hơn ở cùng price; khác biệt phụ thuộc calendar và day count, không một premium cố định. Ví dụ zero mua 98, scheduled nhận 100 sau 365 ngày nhưng actual sau 367 ngày; annual-effective actual/365 yield là khoảng 2,029582%, thấp hơn scheduled 2,040816%. Trong instruments nhiều coupons phải giải dated CF IRR; không dùng shortcut một receipt cho mọi bond.|Street-convention yield commonly uses a standard coupon schedule and quotation-period assumptions without fully adjusting payments delayed by weekends/holidays. True yield uses actual payment dates under a stated dated-discounting method. A delayed receipt can lower a positive-yield return at the same price; the effect depends on calendars/day counts, not a fixed premium. A zero bought for 98 scheduled to pay 100 in 365 days but actually paying in 367 has an actual/365 effective annual yield about 2.029582%, below scheduled 2.040816%. Multiple coupons require dated-CF IRR rather than a one-receipt shortcut."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-simple-daycount",
      "title": "4. Simple yield và đổi day basis có phạm vi|4. Simple yield and limited day-basis restatements",
      "text": "Một simple-yield convention xấp xỉ annual income bằng coupon năm cộng phần gain/loss tới redemption chia số năm, rồi chia clean price; nó phân bổ gain/loss đều, bỏ compound discounting và reinvestment. Phải nêu đúng definition vì tên gọi thay theo thị trường. Face 100, price 98, coupon năm 4, maturity hai năm cho simple yield 5,102041%; YTM từ cash 4 và 104 khoảng 5,076780%, nên không thay hai số cho nhau. Với cùng khoản simple interest 1 trên principal 100 trong 90 ngày, annual rate trên 360 là 4%, trên 365 là 4,055556%. Scaling 365/360 chỉ hợp lệ cho phép restatement simple này, không cho arbitrary compounded bond YTM. Nếu government benchmark quote nominal semiannual, đổi EAR sang cùng nominal frequency bằng công thức equivalent yield trước so sánh.|One simple-yield convention approximates annual income as annual coupon plus redemption gain/loss divided by remaining years, then divides by clean price. It allocates gains/losses evenly and ignores compound discounting/reinvestment; define it because market names vary. Face 100, price 98, annual coupon 4 and two years give simple yield 5.102041%; cash-flow YTM from 4 and 104 is about 5.076780%, so they are not interchangeable. For the same simple interest 1 on principal 100 over 90 days, annual rate is 4% on 360 and 4.055556% on 365. Scaling 365/360 only restates this simple-interest basis, not an arbitrary compounded bond YTM. If a government benchmark quotes nominal semiannual yields, convert EAR to that frequency before comparing."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-current-section",
      "title": "5. Current yield chỉ đo coupon trên price|5. Current yield measures coupon over price",
      "text": "Current yield chia annual coupon cash cho price đã quy định, thường clean quote theo cùng face basis trong bài. Coupon 6 và price 95 cho 6,315789%. Chỉ tiêu bỏ premium/discount realization, sale price, coupon reinvestment và default. Nó hữu ích mô tả income so capital quote, nhưng không xếp hạng total return đầy đủ. Với discount bond current yield và YTM thường khác; phải biết maturity và redemption để tính YTM, không suy từ coupon/price một mình.|Current yield divides annual coupon cash by the stated price, using clean quotes on the same face basis here. Coupon 6 and price 95 give 6.315789%. It omits premium/discount realization, sale price, reinvestment and default. It describes income relative to quoted capital but is not a complete total-return ranking. Current yield and YTM differ for discount bonds; maturity and redemption are needed for YTM rather than coupon/price alone."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-call-section",
      "title": "6. Yield to call cần một lịch exercise cụ thể|6. Yield to call needs a specific exercise schedule",
      "text": "YTC là IRR dùng coupons tới một permitted call date và call redemption price tại ngày đó. Có nhiều call dates thì có nhiều YTCs; kiểm tra coupon có đi kèm call price hay đã gồm. Case của bài settlement ngay sau coupon, chỉ một call sau năm một trả 101 cộng coupon 6. Không lấy 101 trừ clean price rồi bỏ coupon. Nếu settlement giữa kỳ, full price và thời gian tới từng receipt phải được dùng nhất quán. Một call right có thể không exercise; yield scenario không là forecast chắc chắn.|YTC is the IRR using coupons through a permitted call date and that date’s redemption price. Several dates mean several YTCs; check whether quoted call cash includes the coupon. Here settlement is just after coupon and the sole call is after year one at 101 plus coupon 6. Do not subtract price from 101 and omit the coupon. Mid-period settlement requires full price and consistent times to receipts. Exercise is uncertain; the yield scenario is not a forecast guarantee."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-worst-section",
      "title": "7. Yield to worst không là worst-case default loss|7. Yield to worst is not a default-loss worst case",
      "text": "Trong issuer-call framework của bài, YTW là minimum của YTM và YTC tại các eligible dates được xét, với promised payments. Nó giúp tránh chỉ báo YTM bỏ khả năng issuer hoàn sớm nhưng không mô hình mọi path lãi suất, credit hay recovery. Holder put là quyền của investor nên không tự thêm mọi put vào min theo cách như issuer call; cần quotation conventions của security. Actual outcome có thể tệ hơn YTW nếu default hoặc bán trong stress. Không gọi YTW là mức sàn chắc chắn của khoản đầu tư.|Under this lesson’s issuer-call framework, YTW is the minimum of YTM and YTCs at considered eligible dates with promised payment. It avoids ignoring early issuer redemption but does not model every rate, credit or recovery path. A holder put belongs to the investor and is not mechanically added to an issuer-call minimum; inspect security-specific quotation conventions. Default or a stressed sale can produce worse outcomes. YTW is not a guaranteed investment floor."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-g-i",
      "title": "8. G-spread và I-spread thay benchmark|8. G-spread and I-spread change the benchmark",
      "text": "G-spread so bond yield với government benchmark yield có maturity/currency/basis phù hợp; maturity không trùng có thể cần interpolation đã nêu. I-spread so với swap rate phù hợp, không cùng benchmark G. Corporate yield 5%, interpolated government 3,5% và swap 3,8% cho G 150 bp, I 120 bp. Khác spread không tự là arithmetic error. Swap curve có credit/liquidity/collateral conventions riêng; government curve cũng có sovereign/liquidity/tax effects. Không coi benchmark là đồng nhất mọi rủi ro đã bị loại.|G-spread compares bond yield with a matched government maturity/currency/basis benchmark, with stated interpolation if needed. I-spread uses a matched swap rate instead. A corporate yield of 5%, government benchmark 3.5% and swap 3.8% give G 150 bp and I 120 bp. Different spreads need not be arithmetic errors. Swap curves have credit/liquidity/collateral conventions; government curves have sovereign/liquidity/tax effects. A benchmark does not remove every other risk."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-z-section",
      "title": "9. Z-spread dùng toàn bộ spot curve|9. Z-spread uses the whole spot curve",
      "text": "Z-spread là một spread constant được thêm vào từng dated spot rate để PV cash flows về full price, theo convention rate được chọn. Không dùng một yield benchmark duy nhất như G/I. Với nominal annual semiannual spots và nominal Z, phải cộng spot với Z rồi chia 2 trước discount từng half-year. Dùng EAR spot mà cộng nominal spread trực tiếp là trộn conventions. Curve shape và cash-flow timing khiến Z không nhất thiết bằng bond YTM trừ một benchmark YTM. Giải Z thường cần root-finding từ price; công thức cũng tính price khi Z đã cho.|Z-spread is a constant added to dated spot rates to reproduce full price under a chosen rate convention. It does not use one benchmark yield like G/I. With nominal annual semiannual spots and nominal Z, add spot and Z then divide by two before discounting each half-year. Adding a nominal spread directly to EAR spots mixes conventions. Curve shape and cash timing mean Z need not equal bond YTM minus one benchmark YTM. Solving Z generally needs a numerical root from price; the same formula prices given Z."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-z-solving",
      "title": "10. Giải Z từ full price thay vì chỉ price từ Z|10. Solve Z from full price, not only price from Z",
      "text": "Với CF dương và dated rates hợp lệ, price giảm khi Z tăng. Bắt đầu một interval có prices nằm hai phía market full price, thử midpoint rồi thu interval tới tolerance; đây là bisection. Case CF 3 và 103, spots nominal semiannual 4% và 5%, full price 99,5: Z 1% cho 100,014208, Z 2% cho khoảng 99,064223, nên nghiệm nằm giữa. Bisection cho Z khoảng 1,539485% nominal annual, hay 153,948508 bp. Tính lại price bằng Z đã tìm để xác nhận 99,5; không lấy YTM trừ average spot làm nghiệm.|With positive CFs and valid dated rates, price decreases as Z increases. Bracket the market full price with two trial spreads, test the midpoint and narrow to tolerance: bisection. For CFs 3 and 103, nominal semiannual spots 4% and 5%, and full price 99.5: Z 1% gives 100.014208 and Z 2% gives about 99.064223, so the root lies between. Bisection yields nominal annual Z about 1.539485%, or 153.948508 bp. Reprice with the solved Z to verify 99.5 rather than subtract an average spot from YTM."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-oas-section",
      "title": "11. OAS phải đi cùng option model|11. OAS requires an option model",
      "text": "Option-adjusted spread dùng interest-rate model và option behavior để định giá sau khi xử lý cash-flow optionality. Callable bond có issuer option làm giảm value cho investor so straight bond; put có quyền ngược lại. Vì hướng option khác, không khẳng định mọi security luôn có Z lớn hơn OAS. Với plain option-free bond và conventions/models nhất quán, Z và OAS có thể gần hoặc bằng nhau; không đồng nghĩa mọi market quote phải trùng. OAS phụ thuộc volatility, exercise và model assumptions; không phải số credit spread quan sát trực tiếp độc lập mô hình. Với cùng model, curve và spread-equivalent attribution, một minh họa issuer call có OAS 100 bp và option cost 30 bp cho Z 130 bp; holder put có thể có option benefit 20 bp cho Z 80 bp khi OAS 100 bp. Đây là attribution trong model đã chọn, không dùng dollar option value cộng vào bp, không là đẳng thức market-independent.|OAS uses an interest-rate model and option behavior to value cash-flow optionality. Issuer calls reduce holder value relative to straight debt; holder puts work in the other direction. Consequently Z is not universally greater than OAS for every security. For option-free debt under consistent models/conventions, Z and OAS may be close or equal; not every market quote must coincide. OAS depends on volatility, exercise and model assumptions rather than being a directly observed model-free credit spread. Under the same model, curve and spread-equivalent attribution, an illustrative issuer call with OAS 100 bp and option cost 30 bp gives Z 130 bp; a holder put with benefit 20 bp can give Z 80 bp at OAS 100 bp. This is chosen-model attribution, not addition of a dollar option value to bp or a model-independent identity."
    },
    {
      "los": [
        2
      ],
      "id": "fi7-components",
      "title": "12. Spread là compensation tổng hợp|12. Spreads combine several effects",
      "text": "Một basis point là 0,01 percentage point hoặc 0,0001 decimal. Spread 150 bp là 1,5 percentage points, không 150% và không default probability 1,5% được suy trực tiếp. Expected loss, recovery, liquidity, taxes, option và risk aversion có thể cùng ảnh hưởng spread; định lượng từng thành phần cần model và data. Khi spread thay, kiểm tra cả benchmark và bond yield: bond yield có thể giảm mà spread vẫn rộng nếu benchmark giảm nhiều hơn. Luôn ghi date, bid/ask/mid và source.|One bp is 0.01 percentage point or 0.0001 as a decimal. A 150-bp spread is 1.5 percentage points, neither 150% nor a directly inferred 1.5% default probability. Expected loss, recovery, liquidity, taxes, options and risk aversion may all affect spreads; attribution requires models/data. Bond yield can fall while its spread widens if the benchmark falls more. Record date, bid/ask/mid and source."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi7-workflow",
      "title": "13. Một workflow trước khi xếp hạng bond|13. A workflow before ranking bonds",
      "text": "Đổi mọi yield về basis tương đương; kiểm tra cash schedule và full price; tính income/current yield riêng; xét maturity và permitted call scenarios; chọn benchmark phù hợp; rồi mới so spreads hoặc OAS. Nếu hai báo giá không rõ frequency hoặc một dùng clean còn một full, dừng suy luận và làm rõ input. Một số có thêm chữ số không chữa sai conventions. Sau phần này, floating-rate yield, spot/par/forward curves, duration và credit sẽ đi sâu ở các modules tiếp theo.|Convert yields to equivalent bases, verify cash schedules/full price, separate income/current yield, consider maturity and permitted calls, select benchmarks, then compare spreads or OAS. If one quote lacks frequency or one input is clean and another full, resolve inputs before inference. More decimal places cannot repair mismatched conventions. Later modules extend floating yields, spot/par/forward curves, duration and credit."
    }
  ],
  "concepts": [
    {
      "id": "fi7-nominal",
      "title": "Lợi suất danh nghĩa|Nominal annual yield",
      "preview": "Annualized periodic rate, cần frequency.|Annualized periodic rate with frequency.",
      "text": "j_m/m là periodic rate của convention m. Không tự là EAR 6%.|j_m/m is the period rate under frequency m. Not automatically EAR 6%.",
      "example": "6% nominal semiannual → 3%/half-year.|6% nominal semiannual → 3%/half-year.",
      "aliases": [
        "lợi suất danh nghĩa",
        "nominal annual yield"
      ],
      "related": []
    },
    {
      "id": "fi7-ear",
      "title": "Effective annual rate|Effective annual rate",
      "preview": "Tăng trưởng đủ năm có compounding.|Full-year compounded growth.",
      "text": "So rates qua annual accumulation chung. Không chia EAR cho m để có periodic tương đương.|Compare rates through a common annual accumulation. Do not divide EAR by m for an equivalent periodic rate.",
      "example": "Nominal 6% semiannual → EAR 6,09%.|Nominal 6% semiannual → EAR 6.09%.",
      "aliases": [
        "EAR",
        "effective annual rate"
      ],
      "related": []
    },
    {
      "id": "fi7-current",
      "title": "Current yield|Current yield",
      "preview": "Annual coupon chia stated price.|Annual coupon divided by stated price.",
      "text": "Chưa tính price gain/loss hoặc reinvestment. Không là YTM.|Excludes price gain/loss and reinvestment. Not YTM.",
      "example": "6/95=6,315789%.|6/95=6.315789%.",
      "aliases": [
        "current yield"
      ],
      "related": []
    },
    {
      "id": "fi7-call",
      "title": "Yield to call|Yield to call",
      "preview": "IRR tới một call date/price.|IRR to a specific call date/price.",
      "text": "Coupon entitlement và settlement phải đồng nhất. Không hứa issuer sẽ call.|Coupon entitlement and settlement must match. Does not promise exercise.",
      "example": "P 102, receipt một năm 107 → YTC 4,901961%.|P 102, one-year receipt 107 → YTC 4.901961%.",
      "aliases": [
        "yield to call",
        "YTC"
      ],
      "related": []
    },
    {
      "id": "fi7-worst",
      "title": "Yield to worst|Yield to worst",
      "preview": "Min quoted permitted issuer-redemption yields.|Minimum quoted permitted issuer-redemption yields.",
      "text": "Cần xác định dates/scenarios được xét. Không là default floor.|Specify considered dates/scenarios. Not a default floor.",
      "example": "Min YTM 4,925525%, YTC 4,901961% → 4,901961%.|Min YTM 4.925525%, YTC 4.901961% → 4.901961%.",
      "aliases": [
        "yield to worst",
        "YTW"
      ],
      "related": []
    },
    {
      "id": "fi7-benchmark",
      "title": "G-spread và I-spread|G-spread and I-spread",
      "preview": "Government và swap benchmarks khác.|Government and swap benchmarks differ.",
      "text": "Match maturity, currency và yield conventions. Không phải pure PD.|Match maturity, currency and yield conventions. Not pure PD.",
      "example": "5%−3,5%=150 bp G-spread.|5%−3.5%=150-bp G-spread.",
      "aliases": [
        "G-spread",
        "I-spread"
      ],
      "related": []
    },
    {
      "id": "fi7-z",
      "title": "Z-spread|Z-spread",
      "preview": "Constant addition tới spot curve.|Constant addition to a spot curve.",
      "text": "Tính từng dated CF theo rate convention đã nêu. Không trộn EAR và nominal.|Price each dated CF under the stated rate convention. Do not mix EAR and nominal.",
      "example": "Nominal semiannual dùng (spot+Z)/2.|Nominal semiannual uses (spot+Z)/2.",
      "aliases": [
        "Z-spread"
      ],
      "related": []
    },
    {
      "id": "fi7-oas",
      "title": "Option-adjusted spread|Option-adjusted spread",
      "preview": "Spread sau xử lý optionality trong model.|Spread after modeled optionality.",
      "text": "Phụ thuộc rate paths, volatility và exercise assumptions. Không mặc định Z lớn hơn OAS mọi trường hợp.|Depends on rate paths, volatility and exercise assumptions. Z does not universally exceed OAS.",
      "example": "Callable/putable có option owner khác.|Callable/putable debt has different option owners.",
      "aliases": [
        "OAS",
        "option-adjusted spread"
      ],
      "related": []
    },
    {
      "id": "fi7-bp",
      "title": "Basis point|Basis point",
      "preview": "Một phần trăm của percentage point.|One hundredth of a percentage point.",
      "text": "Đổi decimal difference sang bp nhân 10.000. Không nhầm percent với percentage point.|Multiply a decimal rate difference by 10,000 for bp. Do not confuse percent and percentage points.",
      "example": "0,015=150 bp.|0.015=150 bp.",
      "aliases": [
        "basis point",
        "basis points"
      ],
      "related": []
    },
    {
      "id": "fi7-street",
      "title": "Street convention và true yield|Street convention and true yield",
      "preview": "Scheduled dates khác actual receipt dates.|Scheduled dates can differ from actual receipt dates.",
      "text": "Calendar/holiday adjustments có thể thay dated IRR; ghi rõ annualization basis. Không có một mức chênh cố định cho mọi bond.|Calendar/holiday adjustments can change dated IRR; state annualization. There is no fixed universal difference.",
      "example": "Nhận 100 sau 367 thay 365 ngày ở price 98 làm actual annual-effective yield thấp hơn.|Receiving 100 in 367 rather than 365 days at price 98 lowers the actual effective annual yield.",
      "aliases": [
        "street-convention yield",
        "true yield"
      ],
      "related": []
    },
    {
      "id": "fi7-simple",
      "title": "Simple yield|Simple yield",
      "preview": "Xấp xỉ không dùng full compound PV.|Approximation without full compound PV.",
      "text": "Definition trong bài dùng coupon năm cộng annualized redemption gain, chia price; không bằng IRR nói chung.|Here annual coupon plus annualized redemption gain is divided by price; it generally differs from IRR.",
      "example": "Coupon 4, face 100, price 98, hai năm → 5,102041%.|Coupon 4, face 100, price 98, two years → 5.102041%.",
      "aliases": [
        "simple yield"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi7-effective",
      "name": "Nominal tới EAR|Nominal to EAR",
      "eq": "EAR=(1+frac(j_m;m))^m−1",
      "vars": "j_m: nominal annual decimal; m: compounding periods/year; EAR: annual effective decimal. Matching accumulation assumed.|j_m: decimal nominal annual yield; m: periods/year; EAR: decimal effective annual yield under matching accumulation.",
      "example": "(1+6%/2)²−1=6,09%.|(1+6%/2)²−1=6.09%.",
      "trap": "Không coi j_m là EAR trước khi compound.|Do not treat j_m as EAR before compounding."
    },
    {
      "id": "fi7-equivalent",
      "name": "Equivalent nominal rate ở frequency khác|Equivalent nominal yield at another frequency",
      "eq": "j_q=q×((1+frac(j_m;m))^{m/q}−1)",
      "vars": "j_m: nominal decimal ở m kỳ/năm; q: kỳ/năm đích; j_q: equivalent nominal decimal; annual accumulation bằng nhau.|j_m: decimal nominal at m periods/year; q: destination periods/year; j_q: equivalent nominal decimal; annual accumulations equal.",
      "example": "j_m 6%, m 2, q 4 → j_q 5,955663%.|j_m 6%, m 2, q 4 → j_q 5.955663%.",
      "trap": "Không so hai nominal labels khác frequency trực tiếp.|Do not compare different-frequency nominal labels directly."
    },
    {
      "id": "fi7-cy",
      "name": "Current yield theo clean price đã cho|Current yield on stated clean price",
      "eq": "CY=frac(C_annual;P_clean)",
      "vars": "C_annual: coupon tiền cả năm; P_clean: clean price cùng face/currency; CY: decimal income ratio. Không gain/loss/reinvestment.|C_annual: annual coupon cash; P_clean: clean price on matching face/currency; CY: decimal income ratio; excludes gains/losses/reinvestment.",
      "example": "6/95=6,315789%.|6/95=6.315789%.",
      "trap": "Phải ghi price convention.|State the price convention."
    },
    {
      "id": "fi7-ytc-one",
      "name": "YTC một năm trong case|One-year case YTC",
      "eq": "y_call=frac(C+K;P_full)−1",
      "vars": "C: coupon nhận cuối một năm; K: call redemption riêng chưa coupon; P_full: price settlement ngay sau coupon; y_call: annual IRR, chỉ một receipt sau đúng năm.|C: coupon received in one year; K: call redemption excluding coupon; P_full: just-after-coupon settlement price; y_call: annual IRR for one receipt exactly a year later.",
      "example": "(6+101)/102−1=4,901961%.|(6+101)/102−1=4.901961%.",
      "trap": "Nhiều periods phải giải full CF IRR.|Multiple periods need the full CF IRR."
    },
    {
      "id": "fi7-ytw",
      "name": "YTW trong issuer-call framework|Issuer-call framework YTW",
      "eq": "YTW=min(YTM;YTC₁;YTC₂;…;YTC_n)",
      "vars": "YTM: promised maturity yield; YTC_i: yield tại từng permitted issuer call date i; n: số dates xét. Tất cả cùng quotation basis, không default scenario.|YTM: promised maturity yield; YTC_i: yield at permitted issuer call date i; n: considered dates. Matching quotation basis, not default scenarios.",
      "example": "Min 4,925525% và 4,901961% là 4,901961%.|The min of 4.925525% and 4.901961% is 4.901961%.",
      "trap": "Không mặc định holder puts xử lý bằng cùng minimum.|Do not automatically treat holder puts with the same minimum."
    },
    {
      "id": "fi7-spread",
      "name": "Yield spread bằng bp|Yield spread in basis points",
      "eq": "Spread_bp=(y_b−y_ref)×10000",
      "vars": "y_b: bond yield decimal; y_ref: benchmark decimal cùng currency/maturity/convention; Spread_bp: bp. Chọn government cho G, swap cho I.|y_b: decimal bond yield; y_ref: matched decimal benchmark; Spread_bp: basis points. Government for G, swap for I.",
      "example": "5%−3,5%=0,015 → 150 bp.|5%−3.5%=0.015 → 150 bp.",
      "trap": "Nếu nhập rate bằng số % thì scale khác.|Percentage-number inputs require a different scale."
    },
    {
      "id": "fi7-z-price",
      "name": "Price bằng nominal semiannual spot và Z|Price from nominal semiannual spots and Z",
      "eq": "P_full=Σ frac(CF_i;(1+frac(s_i+Z;m))^i)",
      "vars": "i: 1..N regular coupon periods sau coupon-date settlement; CF_i: cash kỳ i; s_i: nominal annual spot tới i; Z: nominal annual spread; m: periods/year, bằng 2 trong ví dụ; P_full: full PV. Rates decimal cùng basis.|i: 1..N regular periods after coupon-date settlement; CF_i: period cash; s_i: dated nominal annual spot; Z: nominal annual spread; m: periods/year, 2 in the example; P_full: full PV. Decimal rates on matching bases.",
      "example": "CF 3 và 103, spots 4% và 5%, Z 1%, m 2 → 100,014208.|CF 3 and 103, spots 4% and 5%, Z 1%, m 2 → 100.014208.",
      "trap": "Cộng spot và Z trước chia m; không dùng EAR spots trực tiếp.|Add spot and Z before dividing by m; do not directly use EAR spots."
    },
    {
      "id": "fi7-simple-formula",
      "name": "Simple-yield approximation đã định nghĩa|Defined simple-yield approximation",
      "eq": "SY=frac(C_annual+frac(F−P;T);P)",
      "vars": "C_annual: coupon tiền/năm; F: redemption tiền; P: clean price cùng face, settlement ngay sau coupon; T: năm tới redemption; SY: simple annual approximation, không options/default.|C_annual: coupon cash/year; F: redemption cash; P: same-face clean price just after coupon; T: years to redemption; SY: simple annual approximation, no options/default.",
      "example": "(4+(100−98)/2)/98=5,102041%.|(4+(100−98)/2)/98=5.102041%.",
      "trap": "Không đồng nhất với YTM từ compound CF.|Not identical to compound-CF YTM."
    },
    {
      "id": "fi7-date-yield",
      "name": "Actual-date yield cho một receipt|Actual-date yield for one receipt",
      "eq": "y=(frac(F;P))^{B/d}−1",
      "vars": "F: một cash receipt; P: full cash price; d: actual days; B: annual day basis 365 trong case; y: effective annual yield theo basis này; không CF khác.|F: single receipt; P: full price; d: actual days; B: annual day basis, 365 in the case; y: effective annual yield on this basis; no other CFs.",
      "example": "F 100, P 98, d 367, B 365 → khoảng 2,029582%.|F 100, P 98, d 367, B 365 → about 2.029582%.",
      "trap": "Nhiều receipts phải giải dated IRR.|Multiple receipts require dated IRR."
    },
    {
      "id": "fi7-simple-basis",
      "name": "Annualize simple interest cùng cash|Annualize the same simple-interest cash",
      "eq": "r_B=frac(I;P)×frac(B;d)",
      "vars": "I: simple interest cash; P: principal cash; d: ngày khoản vay; B: annual basis days; r_B: simple annual rate, không compounded YTM.|I: simple interest cash; P: principal; d: loan days; B: annual-basis days; r_B: simple annual rate, not compounded YTM.",
      "example": "I 1, P 100, d 90 → 4% với B 360, 4,055556% với B 365.|I 1, P 100, d 90 → 4% at B 360, 4.055556% at B 365.",
      "trap": "Không dùng 365/360 để đổi mọi bond yield.|Do not convert every bond yield with 365/360."
    }
  ],
  "examples": [
    {
      "id": "fi7-case-conversion",
      "los": [
        1
      ],
      "title": "Hai nominal quotes, một annual accumulation|Two nominal quotes, one annual accumulation",
      "facts": "Nominal annual yield 6%, semiannual compounding. Tìm EAR và equivalent quarterly nominal, không đổi underlying accumulation.|Nominal annual yield 6%, semiannual compounding. Find EAR and equivalent quarterly nominal without changing annual accumulation.",
      "answer": "Periodic semiannual 3%; EAR 6,09%; quarterly nominal 5,9556626%, quarterly periodic 1,4889157%. Kiểm tra quarterly accumulation bốn lần bằng 1,0609. Rate label khác nhưng equivalent annual growth bằng nhau.|Semiannual periodic 3%; EAR 6.09%; quarterly nominal 5.9556626%, quarterly periodic 1.4889157%. Four quarterly factors multiply to 1.0609. Different labels represent the same equivalent annual growth."
    },
    {
      "id": "fi7-case-call",
      "los": [
        2
      ],
      "title": "Callable giá 102: YTM chưa đủ|A callable at 102: YTM is insufficient",
      "facts": "Face 100, annual coupon 6, hai annual payments tới maturity, price 102 ngay sau coupon, chỉ allowed call cuối năm một giá 101 cộng coupon. No default/fees.|Face 100, annual coupon 6, two payments to maturity, price 102 just after coupon, sole allowed call at year one for 101 plus coupon. No default/fees.",
      "answer": "YTM giải PV của 6 và 106 bằng 102 → khoảng 4,925525%. YTC receipt 107 sau một năm → 4,901961%; YTW của hai scenarios là 4,901961%. Current yield 6/102=5,882353%, khác cả hai. Không tính scenario default nên YTW không bảo đảm return tối thiểu.|YTM prices 6 and 106 to 102, about 4.925525%. One-year call receipt 107 gives YTC 4.901961%; the two-scenario YTW is 4.901961%. Current yield 6/102=5.882353%, distinct from both. Default is not modeled, so YTW is not a guaranteed minimum return."
    },
    {
      "id": "fi7-case-benchmark",
      "los": [
        2
      ],
      "title": "Cùng corporate yield, hai spread đúng|One corporate yield, two valid spreads",
      "facts": "Bond ba năm annual yield 5%. Government yields matched basis: 2 năm 3%, 4 năm 4%, giả linear interpolation. Swap ba năm 3,8%; cùng currency/conventions/date.|Three-year bond yield 5%. Matched-basis government yields: two years 3%, four years 4%, assume linear interpolation. Three-year swap 3.8%, matching currency/conventions/date.",
      "answer": "Government ba năm estimate 3,5%; G-spread 150 bp. I-spread 120 bp. Hai spread không mâu thuẫn vì benchmarks khác. Chưa thể suy PD hoặc liquidity compensation riêng từ hai chênh này.|Estimated three-year government yield 3.5%; G-spread 150 bp. I-spread 120 bp. They differ because benchmarks differ, not because one is wrong. Neither separately identifies PD or liquidity compensation."
    },
    {
      "id": "fi7-case-z",
      "los": [
        2
      ],
      "title": "Đường spot dốc và spread constant|A sloped spot curve and constant spread",
      "facts": "Face 100, coupon năm 6% trả semiannual, còn hai payments 3 và 103, settlement ngay sau coupon. Dated spots nominal annual semiannual 4% và 5%; nominal annual Z 1%; không option.|Face 100, annual coupon 6% semiannual, two remaining payments 3 and 103, settlement just after coupon. Dated nominal annual semiannual spots 4% and 5%; nominal annual Z 1%; no option.",
      "answer": "Periodic discount rates 2,5% và 3%; PV 3/1,025 cộng 103/1,03 ² = 100,014208. Không dùng denominators 1,05 và 1,06 vì rate inputs đã annualized nominal. Đây là pricing given Z, chưa là root-solving Z từ một market price.|Periodic discount rates are 2.5% and 3%; PV is 3/1.025 plus 103/1.03 ² = 100.014208. Denominators 1.05 and 1.06 would misuse already annualized nominal inputs. This prices a given Z rather than solves Z from a market price."
    },
    {
      "id": "fi7-case-z-root",
      "los": [
        2
      ],
      "title": "Từ price 99,5 tới Z-spread|From price 99.5 to Z-spread",
      "facts": "Hai CF 3 sau half-year và 103 sau một năm, nominal annual semiannual spots 4% và 5%, market full price 99,5, settlement ngay sau coupon, không option.|CF 3 after half-year and 103 after one year, nominal annual semiannual spots 4% and 5%, market full price 99.5, settlement just after coupon, no option.",
      "answer": "Z là unknown làm spot-curve PV bằng 99,5. Bắt bracket 1% và 2%, bisection cho nominal Z 1,5394850783%, tức 153,948508 bp. Thay vào formula cho PV 99,5 trong tolerance. Đây không phải credit PD và còn phụ thuộc curve/conventions.|Solve for the constant Z making spot-curve PV 99.5. Starting between 1% and 2%, bisection gives nominal Z 1.5394850783%, or 153.948508 bp. Substitution reproduces PV 99.5 within tolerance. This is not credit PD and depends on curve/conventions."
    },
    {
      "id": "fi7-case-conventions",
      "los": [
        2
      ],
      "title": "Hai cách annualize cùng một hợp đồng|Two annualizations of the same contract",
      "facts": "Ví dụ riêng A: zero full price 98, receipt 100 sau actual 367 ngày thay scheduled 365, annual-effective actual/365. Ví dụ riêng B: coupon 4 annual, face 100, clean/full 98 ngay sau coupon, hai năm, no options/default.|Separate example A: zero full price 98, receipt 100 after actual 367 rather than scheduled 365 days, actual/365 annual-effective basis. Separate example B: annual coupon 4, face 100, clean/full 98 just after coupon, two years, no options/default.",
      "answer": "A: scheduled annual yield 2,040816%, actual khoảng 2,029582%. B: simple-yield approximation 5,102041%, cash-flow YTM khoảng 5,076780%. Tên rate không đủ; ghi timing và definition. Không dùng simple approximation hoặc day-basis scale thay mọi IRR.|A: scheduled annual yield 2.040816%, actual about 2.029582%. B: simple-yield approximation 5.102041%, cash-flow YTM about 5.076780%. Rate names are insufficient: record timing and definition. Do not substitute simple approximations or day-basis scaling for every IRR."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi7-q01",
      "question": "Lợi suất danh nghĩa năm 6%, ghép lãi nửa năm. Lợi suất hiệu dụng năm (EAR)?|Nominal annual 6%, semiannual compounding. EAR?",
      "options": [
        "6,09%|6.09%",
        "6%|6%",
        "12,36%|12.36%"
      ],
      "correct": 0,
      "explanation": "1,03 ²−1.|1.03 ²−1.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi7-q02",
      "question": "Danh nghĩa 6% ghép lãi nửa năm. Lợi suất danh nghĩa năm tương đương nếu ghép lãi theo quý?|Nominal 6% semiannual. Equivalent quarterly nominal annual?",
      "options": [
        "5,955663%|5.955663%",
        "6,09%|6.09%",
        "6%|6%"
      ],
      "correct": 0,
      "explanation": "Bốn lần periodic root của annual accumulation.|Four times the periodic root of annual accumulation.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi7-q03",
      "question": "Danh nghĩa năm 6%, ghép lãi nửa năm. Lãi suất mỗi nửa năm?|What is the half-year periodic rate of nominal 6% semiannual?",
      "options": [
        "3%|3%",
        "6%|6%",
        "6,09%|6.09%"
      ],
      "correct": 0,
      "explanation": "Annualized rate chia 2.|Annualized rate divided by two.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi7-q04",
      "question": "EAR 6,09% và quarterly nominal 5,955663% equivalent có annual accumulation khác không?|Do equivalent EAR 6.09% and quarterly nominal 5.955663% have different annual accumulation?",
      "options": [
        "Không, cùng khoảng 1,0609|No, both approximately 1.0609",
        "Có, vì labels khác|Yes because labels differ",
        "Có, quarterly luôn ít hơn|Yes, quarterly always less"
      ],
      "correct": 0,
      "explanation": "Equivalent nghĩa cùng annual factor.|Equivalent means equal annual factors.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi7-q05",
      "question": "Danh nghĩa năm 8%, ghép lãi theo quý. Lãi suất mỗi quý?|Nominal annual 8%, quarterly compounding. Quarterly periodic rate?",
      "options": [
        "2%|2%",
        "8%|8%",
        "4%|4%"
      ],
      "correct": 0,
      "explanation": "8%/4.|8%/4.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi7-q06",
      "question": "Danh nghĩa 8% ghép lãi theo quý. EAR gần bao nhiêu?|Nominal 8% quarterly. Approximate EAR?",
      "options": [
        "8,243216%|8.243216%",
        "8%|8%",
        "2%|2%"
      ],
      "correct": 0,
      "explanation": "1,02 mũ 4 trừ 1.|1.02 to the fourth minus one.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q07",
      "question": "Annual coupon 6, clean price cùng face 95. Current yield?|Annual coupon 6, same-face clean price 95. Current yield?",
      "options": [
        "6,315789%|6.315789%",
        "6%|6%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "6/95; bỏ price gain/loss.|6/95; excludes price gain/loss.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q08",
      "question": "Price full 102 ngay sau coupon; sole call sau một năm trả 101 cộng coupon 6. YTC?|Full price 102 just after coupon; sole call in one year pays 101 plus coupon 6. YTC?",
      "options": [
        "4,901961%|4.901961%",
        "−0,980392%|−0.980392%",
        "5,882353%|5.882353%"
      ],
      "correct": 0,
      "explanation": "107/102−1.|107/102−1.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q09",
      "question": "YTM 4,925525%, only permitted YTC 4,901961%, cùng basis. Issuer-call YTW?|YTM 4.925525%, only permitted YTC 4.901961%, matching basis. Issuer-call YTW?",
      "options": [
        "4,901961%|4.901961%",
        "4,925525%|4.925525%",
        "0%|0%"
      ],
      "correct": 0,
      "explanation": "Min các promised payment scenarios đã xét.|Minimum considered promised-payment scenarios.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q10",
      "question": "YTW có bảo đảm investor không nhận thấp hơn nếu default?|Does YTW guarantee no worse outcome after default?",
      "options": [
        "Không; default/recovery không là promised-call yield scenarios|No; default/recovery is outside promised-call yield scenarios",
        "Có, nghĩa là worst mọi path|Yes, worst of all paths",
        "Có nếu annual coupon|Yes for annual coupons"
      ],
      "correct": 0,
      "explanation": "Không là return floor.|Not a return floor.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi7-q11",
      "question": "Bond yield 5%, government matched 3,5%. G-spread bp?|Bond yield 5%, matched government 3.5%. G-spread bp?",
      "options": [
        "150|150",
        "1,5|1.5",
        "15|15"
      ],
      "correct": 0,
      "explanation": "Decimal difference 0,015×10.000.|Decimal difference 0.015×10,000.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q12",
      "question": "Bond yield 5%, matched swap 3,8%. I-spread bp?|Bond yield 5%, matched swap 3.8%. I-spread bp?",
      "options": [
        "120|120",
        "150|150",
        "1,2|1.2"
      ],
      "correct": 0,
      "explanation": "I dùng swap benchmark.|I uses the swap benchmark.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q13",
      "question": "150 bp bằng bao nhiêu percentage points?|How many percentage points are 150 bp?",
      "options": [
        "1,5|1.5",
        "150|150",
        "0,015|0.015"
      ],
      "correct": 0,
      "explanation": "Một bp bằng 0,01 percentage point.|One bp is 0.01 percentage point.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q14",
      "question": "Semiannual nominal spot 4%, nominal Z 1%. Period discount rate?|Semiannual nominal spot 4%, nominal Z 1%. Period discount rate?",
      "options": [
        "2,5%|2.5%",
        "5%|5%",
        "3%|3%"
      ],
      "correct": 0,
      "explanation": "(4%+1%)/2.|(4%+1%)/2.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q15",
      "question": "CF 3 sau half-year và 103 sau năm, nominal semiannual spots 4% và 5%, nominal Z 1%, ngay sau coupon. Full price?|CF 3 after half-year and 103 after one year, nominal semiannual spots 4% and 5%, nominal Z 1%, just after coupon. Full price?",
      "options": [
        "100,014208|100.014208",
        "97,638278|97.638278",
        "106|106"
      ],
      "correct": 0,
      "explanation": "3/1,025+103/1,03 ².|3/1.025+103/1.03 ².",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q16",
      "question": "Z-spread có tự bằng bond YTM trừ một government YTM không?|Is Z-spread automatically bond YTM minus one government YTM?",
      "options": [
        "Không; Z dùng dated spot curve và full cash flows|No; Z uses dated spots and full cash flows",
        "Có, luôn|Yes, always",
        "Chỉ khác tên|Only the name differs"
      ],
      "correct": 0,
      "explanation": "Curve shape và timing ảnh hưởng.|Curve shape and timing matter.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi7-q17",
      "question": "Z luôn lớn hơn OAS cho mọi option-containing bond?|Is Z always greater than OAS for every option-containing bond?",
      "options": [
        "Không; option owner và model assumptions ảnh hưởng|No; option owner and model assumptions matter",
        "Có, kể cả holder put|Yes, even for holder puts",
        "Có vì OAS không có model|Yes because OAS has no model"
      ],
      "correct": 0,
      "explanation": "Issuer call và holder put có giá trị khác dấu đối với holder.|Issuer calls and holder puts affect holder value in different directions.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi7-q18",
      "question": "Spread 150 bp có suy ngay PD 1,5% không?|Does 150 bp directly imply PD 1.5%?",
      "options": [
        "Không; recovery, liquidity, risk premia và các yếu tố khác cần model|No; recovery, liquidity, risk premia and other effects need a model",
        "Có, một-một|Yes, one-to-one",
        "Có nếu government benchmark|Yes with a government benchmark"
      ],
      "correct": 0,
      "explanation": "Spread không pure expected default loss.|Spread is not pure expected default loss.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi7-q19",
      "question": "CF 3 sau half-year, 103 sau năm; nominal semiannual spots 4%/5%, full price 99,5 ngay sau coupon. Nominal annual Z gần nhất?|CF 3 after half-year, 103 after one year; nominal semiannual spots 4%/5%, full price 99.5 just after coupon. Closest nominal annual Z?",
      "options": [
        "1,539485%|1.539485%",
        "0,539485%|0.539485%",
        "3,078970%|3.078970%"
      ],
      "correct": 0,
      "explanation": "Root của dated-spot PV bằng 99,5; phải chia spot+Z cho 2 trong mỗi denominator.|Root the dated-spot PV to 99.5; divide spot+Z by two in each denominator.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q20",
      "question": "Face 100, price 98 ngay sau coupon, annual coupon 4, còn hai năm, no options/default. Defined simple yield?|Face 100, price 98 just after coupon, annual coupon 4, two years, no options/default. Defined simple yield?",
      "options": [
        "5,102041%|5.102041%",
        "4,081633%|4.081633%",
        "2,040816%|2.040816%"
      ],
      "correct": 0,
      "explanation": "Coupon năm cộng gain 2 chia hai năm, rồi chia 98.|Annual coupon plus gain 2 over two years, divided by 98.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q21",
      "question": "Simple interest 1 trên principal 100 trong 90 ngày. Annual rate trên basis 365?|Simple interest 1 on principal 100 over 90 days. Annual rate on a 365 basis?",
      "options": [
        "4,055556%|4.055556%",
        "4%|4%",
        "1%|1%"
      ],
      "correct": 0,
      "explanation": "1/100×365/90; chỉ simple-interest convention.|1/100×365/90, a simple-interest convention only.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi7-q22",
      "question": "Zero full price 98, receipt 100 sau actual 367 ngày. Effective annual actual/365 yield gần nhất?|Zero full price 98, receipt 100 after actual 367 days. Closest actual/365 effective annual yield?",
      "options": [
        "2,029582%|2.029582%",
        "2,040816%|2.040816%",
        "4,055556%|4.055556%"
      ],
      "correct": 0,
      "explanation": "Annualize receipt factor theo exponent 365/367.|Annualize the receipt factor with exponent 365/367.",
      "type": "numerical"
    }
  ],
  "recall": "Tại sao hai bonds có cùng nominal yield vẫn chưa đủ so return?|Why is equal nominal yield insufficient to compare returns?",
  "recallAnswer": "Cần frequency, cash timing, options, price basis, credit, currency, horizon và reinvestment; spread còn cần benchmark và model phù hợp.|Frequency, cash timing, options, price basis, credit, currency, horizon and reinvestment matter; spreads also need a benchmark and appropriate model."
});})();
