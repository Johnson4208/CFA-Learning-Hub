/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-rate-risk-return",
  "batch": 59,
  "pdfPage": 20,
  "moduleTitle": "Interest Rate Risk and Return",
  "title": "Rủi ro lãi suất, horizon và lợi suất thực nhận|Interest Rate Risk and Return",
  "lead": "Macaulay duration nối lịch cash flows với horizon của bạn. Cùng một bond, người bán sau một năm và người giữ tới maturity chịu price risk và reinvestment risk khác nhau.|Macaulay duration connects cash-flow timing with your horizon. One bond exposes a one-year seller and a maturity holder to different price and reinvestment risks.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/interest-rate-risk-and-return"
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
    "Tính và diễn giải nguồn return của fixed-rate bond.|Calculate and interpret sources of fixed-rate bond returns.",
    "Giải thích quan hệ horizon, holding-period return và Macaulay duration.|Explain horizon, holding-period return and Macaulay duration relationships.",
    "Tính và diễn giải Macaulay duration.|Calculate and interpret Macaulay duration."
  ],
  "losLinks": [
    [
      [
        "fi10-wealth",
        "fi10-reinvest",
        "fi10-sale"
      ],
      [
        "fi10-wealth-formula",
        "fi10-return",
        "fi10-sale-price"
      ]
    ],
    [
      [
        "fi10-horizon",
        "fi10-immunity"
      ],
      [
        "fi10-return"
      ]
    ],
    [
      [
        "fi10-mac",
        "fi10-weight"
      ],
      [
        "fi10-weights",
        "fi10-duration"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi10-sources",
      "title": "1. Ba nguồn cash, không đếm hai lần|1. Three cash sources without double counting",
      "text": "Nguồn return gồm coupon và principal nhận theo lịch, interest kiếm thêm khi reinvest coupons, và sale gain/loss nếu bán trước maturity. Principal hoàn trả không tự là profit: so tổng receipts với price và dates. Nếu tính terminal wealth bằng FV toàn coupons cộng sale price, không cộng coupon lần nữa vào gain. Người cần chi tiêu coupons có consumption return khác người reinvest; một terminal-wealth annualized return giả cash được giữ tới horizon hoặc mô hình hóa withdrawals riêng.|Return sources include scheduled coupon/principal cash, additional coupon-reinvestment interest, and sale gain/loss before maturity. Redeemed principal is not itself profit: compare receipts with price and timing. When terminal wealth sums coupon FV and sale price, do not add coupons again. Spending coupons differs from reinvesting them; terminal-wealth annualization assumes retention to the horizon or separately modeled withdrawals."
    },
    {
      "los": [
        1
      ],
      "id": "fi10-timeline",
      "title": "2. Ghi horizon và quyền coupon trước tính sale price|2. Fix horizon and coupon entitlement before sale price",
      "text": "Bài dùng annual option-free bullet, mua ngay sau coupon, horizon ở coupon date sau khi nhận coupon của ngày đó; sale price là ex-coupon PV các receipts còn lại. Khi horizon trùng maturity, terminal redemption thay sale price: không cộng cả face redemption và giá bond sau maturity. Nếu bán giữa kỳ, sale full price và AI phải theo đúng settlement convention. Chỉ lấy clean price rồi quên AI hoặc discount một coupon đã nhận sẽ làm sai holding return.|Examples use annual option-free bullets, purchase just after coupon, and a coupon-date horizon after that date’s coupon is received. Sale price is ex-coupon PV of remaining receipts. At maturity redemption replaces sale price; do not add both redemption and a post-maturity bond value. Between dates use full sale price and correct settlement AI. Clean-only proceeds or discounting an already-received coupon misstate holding return."
    },
    {
      "los": [
        1
      ],
      "id": "fi10-yields",
      "title": "3. Purchase YTM khác realized compound return|3. Purchase YTM versus realized compound return",
      "text": "Purchase YTM là promised-cash-flow IRR. Để terminal compound return bằng nó trong maturity-hold scenario, issuer phải trả đủ đúng ngày và coupons được reinvest theo rate phù hợp. Exit yield đổi thì sale price đổi; reinvestment rate đổi thì coupon FV đổi. Có thể tách exit yield và reinvestment rate, không buộc hai biến luôn bằng nhau trong thực tế. Bài dùng một post-shock rate chung khi minh họa duration, và nói rõ giả định này. Coupon rate không thay đổi khi required yield tăng.|Purchase YTM is the promised-CF IRR. Matching it as a maturity-hold compound terminal return needs full timely payments and suitable coupon reinvestment. Exit yields change sale price; reinvestment rates change coupon FV. They can be separate inputs rather than always equal in practice. Duration illustrations explicitly use a common post-shock rate. Contractual coupon rates do not change when required yield rises."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi10-price-reinvest",
      "title": "4. Một shock có hai chiều tác động|4. One shock acts through two channels",
      "text": "Rates tăng làm giá bán của fixed CF giảm, nhưng future coupon reinvestment có thể kiếm nhiều hơn. Rates giảm làm price tăng và reinvestment income giảm. Cash đã reinvest ở fixed rate cũ không tự được repriced về rate mới; phải giữ từng investment leg nếu shocks xảy ra nhiều lần. Với người bán sớm, price effect thường trội; người có horizon dài hơn có nhiều thời gian tích lũy reinvestment effect. Chưa thể kết luận chỉ từ maturity nếu không biết coupon timing, yield và horizon.|Higher rates lower the sale price of fixed CFs but may improve future coupon reinvestment. Lower rates raise price and reduce reinvestment income. Cash already reinvested at a locked rate does not automatically reprice; track each leg under multiple shocks. Price effects commonly dominate short horizons; longer horizons allow reinvestment to accumulate. Maturity alone is insufficient without coupons, yield and horizon."
    },
    {
      "los": [
        3
      ],
      "id": "fi10-mac-section",
      "title": "5. Macaulay là PV-weighted time, không average dates|5. Macaulay is PV-weighted time, not average dates",
      "text": "Tính PV mỗi cash flow ở bond yield cùng quotation basis, chia từng PV cho full price để có weights tổng 1. Nhân mỗi weight với time to receipt tính bằng năm rồi cộng. Một zero chỉ có một receipt nên Macaulay duration bằng remaining maturity, bất kể price khác face. Coupon bond có positive CF trước maturity thường có duration thấp hơn maturity vì một phần value về sớm. Không dùng weight coupon cash trên tổng undiscounted cash: weights phải trên PV.|Discount each CF at the bond’s consistently quoted yield and divide by full price for weights summing to 1. Sum weights times receipt times in years. A zero has a single receipt so Macaulay equals remaining maturity even when price differs from face. Positive-coupon debt normally has duration below maturity because value arrives earlier. Do not weight undiscounted coupon cash over undiscounted total; use PV weights."
    },
    {
      "los": [
        3
      ],
      "id": "fi10-frequencies",
      "title": "6. Periods và years phải tách|6. Separate periods from years",
      "text": "Với semiannual bond, receipt thứ i ở i/2 năm tại coupon-date settlement. Tính duration bằng periods rồi chia 2, hoặc dùng years trực tiếp; không chia frequency thêm lần nữa. Giữa coupon dates, time tới receipt đầu là phần period còn lại, không một full period; weights cũng dùng full price giữa kỳ. Ví dụ face 100 coupon 6% semiannual hai năm, nominal YTM 6%, PV par 100: duration≈3,828611 periods hoặc 1,914306 năm. Đây là Macaulay, chưa là modified duration.|For a semiannual bond, receipt i is i/2 years away at coupon-date settlement. Compute periods then divide by 2, or use years directly, without dividing twice. Between coupons the first receipt is a fraction of a period away and weights use the between-date full price. Face 100,6% semiannual,two years,nominal YTM 6% gives par 100: Macaulay≈3.828611 periods or 1.914306 years. This is not yet modified duration."
    },
    {
      "los": [
        2
      ],
      "id": "fi10-horizon-section",
      "title": "7. Horizon so với Macaulay|7. Horizon relative to Macaulay",
      "text": "Trong mô hình fixed promised CF, một immediate small parallel yield shift và cùng rate cho reinvestment/exit valuation, horizon dưới Macaulay khiến price risk trội; horizon trên khiến reinvestment risk trội. Ở horizon bằng Macaulay, sensitivity bậc nhất của horizon wealth với yield triệt tiêu tại rate ban đầu. Đây là local immunization, không guarantee absolute wealth hoặc return khi shocks lớn, curve đổi shape, credit đổi hoặc coupons bị call. Không dùng modified duration làm target horizon thay Macaulay.|For fixed promised CFs, an immediate small parallel yield shift and a common rate for reinvestment/exit pricing, horizons below Macaulay favor price-risk dominance and those above favor reinvestment dominance. At Macaulay the first-order horizon-wealth sensitivity cancels at the initial rate. This is local immunization, not a wealth/return guarantee under large moves, curve reshaping, credit changes or calls. Do not substitute modified duration as the target horizon."
    },
    {
      "los": [
        2
      ],
      "id": "fi10-maintenance",
      "title": "8. Immunization cần theo dõi lại|8. Immunization needs maintenance",
      "text": "Duration thay khi time trôi, yields đổi và coupons được trả. Một kế hoạch match horizon hôm nay cần được đánh giá lại cùng remaining liability horizon, funding và transaction costs. Duration matching không thay cash-flow matching đầy đủ; cũng không tự hedge default, FX hoặc liquidity risk. Nếu liability có nhiều dates, dùng asset/liability PV và duration trong framework portfolio ở phần sau, không chỉ chọn một bond có maturity gần ngày chi. Ghi chính xác risk được kiểm soát và assumptions chưa thỏa.|Duration changes with time, yields and coupon payments. Today’s horizon match needs reassessment against the remaining liability horizon, funding and trading costs. Duration matching is not full cash-flow matching and does not automatically hedge default, FX or liquidity. Multiple liability dates need an asset/liability PV-duration framework later rather than selecting a bond with a nearby maturity. State the controlled risk and unmet assumptions."
    }
  ],
  "concepts": [
    {
      "id": "fi10-wealth",
      "title": "Terminal wealth|Terminal wealth",
      "preview": "Cash tương đương tại horizon.|Cash-equivalent wealth at the horizon.",
      "text": "FV coupons cộng sale hoặc redemption, không đếm hai lần. Coupon được chi tiêu cần mô hình riêng.|Coupon FV plus sale or redemption without duplication. Consumed coupons need separate modeling.",
      "example": "Horizon maturity dùng redemption thay sale.|At maturity use redemption instead of sale.",
      "aliases": [
        "terminal wealth"
      ],
      "related": []
    },
    {
      "id": "fi10-reinvest",
      "title": "Rủi ro tái đầu tư|Reinvestment risk",
      "preview": "Future coupon accumulation có thể khác kỳ vọng.|Coupon accumulation may differ from expectations.",
      "text": "Rates giảm có thể giảm FV coupons. Không sửa return của leg đã lock.|Falling rates may lower coupon FV. Do not reprice already locked legs.",
      "example": "Coupon 5 giữ hai năm ở 4% thành 5,408.|Coupon 5 at 4% for two years becomes 5.408.",
      "aliases": [
        "reinvestment risk",
        "rủi ro tái đầu tư"
      ],
      "related": []
    },
    {
      "id": "fi10-sale",
      "title": "Exit yield và sale price|Exit yield and sale price",
      "preview": "Discount remaining CF ở horizon.|Discount remaining CF at the horizon.",
      "text": "Đã nhận coupon tại horizon thì không đưa nó vào sale CF. Dùng full cash proceeds.|A received horizon coupon is excluded from sale CF. Use full cash proceeds.",
      "example": "Hai CF 5 và 105 ở 6% cho 98,166607.|Two CFs 5 and 105 at 6% give 98.166607.",
      "aliases": [
        "exit yield",
        "sale price"
      ],
      "related": []
    },
    {
      "id": "fi10-horizon",
      "title": "Investment horizon|Investment horizon",
      "preview": "Thời gian tới ngày dùng tiền.|Time to the cash-use date.",
      "text": "So bằng years với duration bằng years. Không tự bằng maturity.|Compare year horizons with year durations. Not automatically maturity.",
      "example": "Horizon 1 năm khác maturity 3 năm.|One-year horizon differs from three-year maturity.",
      "aliases": [
        "investment horizon",
        "horizon"
      ],
      "related": []
    },
    {
      "id": "fi10-immunity",
      "title": "Local immunization|Local immunization",
      "preview": "Sensitivity bậc nhất triệt tiêu trong model.|First-order sensitivity cancels in the model.",
      "text": "Cần fixed CF và consistent small-shift assumptions. Không guarantee mọi path.|Requires fixed CFs and consistent small-shift assumptions. Not a guarantee for every path.",
      "example": "Horizon bằng Macaulay tại yield ban đầu.|Horizon equals Macaulay at the initial yield.",
      "aliases": [
        "local immunization"
      ],
      "related": []
    },
    {
      "id": "fi10-mac",
      "title": "Macaulay duration|Macaulay duration",
      "preview": "PV-weighted receipt time.|PV-weighted receipt time.",
      "text": "Weights chia full price; times dùng years hoặc periods có conversion. Không là maturity hay modified duration.|Weights divide by full price; convert periods to years. Neither maturity nor modified duration.",
      "example": "Coupon 5%,par 100,annual 3 năm →2,859410 năm.|5% annual coupon,par 100,three years →2.859410 years.",
      "aliases": [
        "Macaulay duration"
      ],
      "related": []
    },
    {
      "id": "fi10-weight",
      "title": "PV weight|PV weight",
      "preview": "PV mỗi CF chia full price.|Each CF PV over full price.",
      "text": "Tổng weights bằng 1 với đầy đủ CF. Không dùng clean denominator khi AI khác 0.|Weights sum to 1 for complete CFs. Do not use a clean denominator with nonzero AI.",
      "example": "CF cuối gồm coupon và face.|Final CF includes coupon and face.",
      "aliases": [
        "PV weight"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi10-wealth-formula",
      "name": "Wealth tại coupon-date horizon|Coupon-date horizon wealth",
      "eq": "W_H=ΣC_t×(1+r)^{H−t}+P_H",
      "vars": "H: horizon năm; t: coupon dates≤H; C_t: coupon cash; r: annual reinvestment decimal; P_H: ex-coupon sale price tại H, hoặc principal redemption nếu maturity; W_H: tiền cuối. Không flows khác.|H: horizon years; t: coupon dates≤H; C_t: coupon cash; r: annual reinvestment decimal; P_H: ex-coupon sale price or maturity principal redemption; W_H: terminal cash; no other flows.",
      "example": "C 5 annual, H 3, r 6%, redemption 100 →W 115,918.|Annual C 5,H 3,r 6%,redemption 100 →W 115.918.",
      "trap": "Không cộng face hai lần khi H=maturity.|Do not count face twice at maturity."
    },
    {
      "id": "fi10-return",
      "name": "Annualized horizon return|Annualized horizon return",
      "eq": "R_H=(frac(W_H;P₀))^{1/H}−1",
      "vars": "W_H: terminal wealth; P₀: full purchase cash; H>0: years; R_H: annual compounded return. Cash retention/reinvestment đã mô hình hóa.|W_H: terminal wealth; P₀: full purchase cash; H>0: years; R_H: annual compound return with modeled cash retention/reinvestment.",
      "example": "W 115,918, P 100,H 3 →5,046993%.|W 115.918,P 100,H 3 →5.046993%.",
      "trap": "Không chia total HPR cho H gọi compound.|Do not divide total HPR by H and call it compounded."
    },
    {
      "id": "fi10-sale-price",
      "name": "Ex-coupon sale PV annual|Annual ex-coupon sale PV",
      "eq": "P_H=Σ frac(CF_k;(1+y_H)^k)",
      "vars": "k: years từ horizon tới remaining receipt; CF_k: remaining cash; y_H: annual-effective exit yield; P_H: full price ngay sau horizon coupon.|k: years from horizon to remaining receipt; CF_k: remaining cash; y_H: annual-effective exit yield; P_H: full price just after horizon coupon.",
      "example": "5/1,06+105/1,06 ²=98,166607.|5/1.06+105/1.06 ²=98.166607.",
      "trap": "Không đưa horizon coupon đã nhận vào PV.|Exclude the already-received horizon coupon."
    },
    {
      "id": "fi10-weights",
      "name": "PV weights của receipts|Receipt PV weights",
      "eq": "w_i=frac(CF_i;(1+r)^{n_i}×P_full)",
      "vars": "CF_i: cash; r: periodic yield; n_i: periods tới receipt; P_full: full price cùng units; w_i: decimal weight.|CF_i: cash; r: periodic yield; n_i: periods to receipt; P_full: matching-unit full price; w_i: decimal weight.",
      "example": "5/1,05/100≈0,047619.|5/1.05/100≈0.047619.",
      "trap": "Đủ CF thì Σw=1.|Complete CFs give Σw=1."
    },
    {
      "id": "fi10-duration",
      "name": "Macaulay bằng năm|Macaulay in years",
      "eq": "D_Mac=Σ frac(n_i;m)×w_i",
      "vars": "n_i: periods tới CF_i; m: periods/năm; w_i: PV weights; D_Mac: năm. Cùng settlement và periodic yield.|n_i: periods to CF_i; m: periods/year; w_i: PV weights; D_Mac: years with consistent settlement/yield.",
      "example": "CF 5,5,105 ở 5% annual cho 2,859410 năm.|CF 5,5,105 at 5% annual gives 2.859410 years.",
      "trap": "Nếu times đã years không chia m lần nữa.|Do not divide by m again when times are already years."
    }
  ],
  "examples": [
    {
      "id": "fi10-case-short",
      "los": [
        1,
        2
      ],
      "title": "Cùng bond, người cần tiền sau một năm|One bond, cash needed in one year",
      "facts": "Mua face 100 coupon 5 annual 3 năm giá 100 ngay sau coupon, initial YTM 5%. Shock ngay sau mua lên 6% rồi giữ nguyên; H 1 sau nhận coupon 5, bán remaining bond; no credit/options/fees.|Buy face 100,annual coupon 5,three years at 100 just after coupon,initial YTM 5%. Immediate yield shock to 6% then constant; H 1 after receiving 5 and selling the remaining bond; no credit/options/fees.",
      "answer": "Sale ex-coupon 98,166607; wealth 103,166607; annual return 3,166607%. Không có reinvestment interest vì coupon vừa nhận ở H. Nếu rate 4% thì sale 101,886095,wealth 106,886095,return 6,886095%. Short-horizon price effect trội.|Ex-coupon sale 98.166607; wealth 103.166607; annual return 3.166607%. The coupon arrives at H, so no reinvestment interest yet. At 4% sale 101.886095,wealth 106.886095,return 6.886095%. Price effects dominate this short horizon."
    },
    {
      "id": "fi10-case-long",
      "los": [
        1,
        2
      ],
      "title": "Người giữ cùng bond tới đáo hạn|Hold the same bond to maturity",
      "facts": "Cùng bond/P 100 như case trước, H 3, immediate common rate 6% dùng reinvestment rồi giữ nguyên; trả đủ coupon 5 mỗi năm và face 100 cuối năm 3.|Same bond/P 100,H 3,immediate common rate 6% used for reinvestment then held constant; all annual 5 coupons and 100 final principal paid.",
      "answer": "Coupon FV 5×1,06 ²+5×1,06+5=15,918; cộng principal 100 cho 115,918; annual return 5,046993%. Ở 4% wealth 115,608,return 4,953267%. Maturity không có sale-price uncertainty, nhưng reinvestment còn thay terminal return.|Coupon FV 5×1.06 ²+5×1.06+5=15.918; plus principal 100 gives 115.918; annual return 5.046993%. At 4% wealth 115.608,return 4.953267%. Maturity removes sale-price uncertainty, not reinvestment effects."
    },
    {
      "id": "fi10-case-duration",
      "los": [
        3
      ],
      "title": "Tính duration từng dòng tiền|Compute duration receipt by receipt",
      "facts": "Annual CF 5,5,105 ở năm 1/2/3, YTM 5%,full 100. So thêm bond semiannual face 100 coupon 6% hai năm,YTM nominal 6%.|Annual CF 5,5,105 in years 1/2/3,YTM 5%,full 100. Also compare face 100,6% semiannual,two years,nominal YTM 6%.",
      "answer": "Annual PV weights≈0,047619;0,045351;0,907029. Weighted time≈2,859410 năm. Semiannual weights dùng CF 3,3,3,103 và rate 3%/kỳ; duration 3,828611 periods chia 2=1,914306 năm. Không dùng simple average dates.|Annual PV weights≈0.047619,0.045351,0.907029; weighted time≈2.859410 years. Semiannual CFs 3,3,3,103 use 3% per period; duration 3.828611 periods divided by 2=1.914306 years, not a simple average of dates."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi10-q01",
      "question": "P 100, coupon 5 nhận ở horizon 1 năm, sale ex-coupon 98,166607, không reinvestment interest/fees. Wealth?|P 100,coupon 5 at one-year horizon,ex-coupon sale 98.166607,no reinvestment interest/fees. Wealth?",
      "options": [
        "103,166607|103.166607",
        "98,166607|98.166607",
        "108,166607|108.166607"
      ],
      "correct": 0,
      "explanation": "Coupon cộng sale một lần.|Coupon plus sale once.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi10-q02",
      "question": "Annual coupon 5,face 100,maturity 3 năm; reinvest 6% cố định, trả đủ. Terminal wealth?|Annual coupon 5,face 100,three-year maturity,constant 6% reinvestment,full payment. Terminal wealth?",
      "options": [
        "115,918|115.918",
        "115|115",
        "215,918|215.918"
      ],
      "correct": 0,
      "explanation": "FV coupons 15,918 cộng redemption 100.|Coupon FV 15.918 plus redemption 100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi10-q03",
      "question": "W 115,918,P 100,H 3 năm. Annual compound return gần nhất?|W 115.918,P 100,H 3 years. Closest annual compound return?",
      "options": [
        "5,046993%|5.046993%",
        "5,306%|5.306%",
        "15,918%|15.918%"
      ],
      "correct": 0,
      "explanation": "Root 3 của wealth ratio trừ 1.|Cube root of wealth ratio minus 1.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi10-q04",
      "question": "Đã nhận coupon tại sale horizon. Sale PV nên gồm coupon đó không?|Already received the coupon at sale horizon. Include it in sale PV?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu YTM đổi|Yes if YTM changed"
      ],
      "correct": 0,
      "explanation": "Tránh đếm hai lần.|Avoid double counting.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi10-q05",
      "question": "Giữ tới maturity có guarantee realized compound return bằng purchase YTM?|Does holding to maturity guarantee the purchase YTM as realized compound return?",
      "options": [
        "Không; payment và reinvestment assumptions còn cần thỏa|No; payment and reinvestment assumptions still matter",
        "Có|Yes",
        "Có nếu coupon fixed|Yes if coupon is fixed"
      ],
      "correct": 0,
      "explanation": "Fixed coupon không lock reinvestment.|Fixed coupons do not lock reinvestment.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi10-q06",
      "question": "Sale bond còn annual CF 5 và 105, exit yield 6%. Full ex-coupon price?|Remaining annual CFs 5 and 105,exit yield 6%. Full ex-coupon price?",
      "options": [
        "98,166607|98.166607",
        "100|100",
        "101,886095|101.886095"
      ],
      "correct": 0,
      "explanation": "PV receipts còn lại ở 6%.|PV remaining receipts at 6%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi10-q07",
      "question": "Fixed CF, immediate small parallel shift bền vững, cùng rate cho exit/reinvestment. H dưới MacD thì risk nào thường trội?|Fixed CFs,an immediate small lasting parallel shift and a common exit/reinvestment rate. H below MacD favors which risk?",
      "options": [
        "Price risk|Price risk",
        "Reinvestment risk|Reinvestment risk",
        "Không có risk|No risk"
      ],
      "correct": 0,
      "explanation": "Horizon ngắn ít thời gian tích lũy coupon FV.|Short horizons have less coupon accumulation.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi10-q08",
      "question": "Fixed CF, immediate small lasting parallel shift,cùng rate exit/reinvestment,H trên MacD. Khi rates tăng, kênh nào thường trội?|Fixed CFs,an immediate small lasting parallel shift,a common exit/reinvestment rate,H above MacD. Which higher-rate effect commonly dominates?",
      "options": [
        "Reinvestment benefit|Reinvestment benefit",
        "Price benefit|Price benefit",
        "Coupon contract giảm|Contractual coupon falls"
      ],
      "correct": 0,
      "explanation": "Price giảm nhưng FV coupon được hỗ trợ.|Price falls but coupon FV benefits.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi10-q09",
      "question": "Target horizon local immunization dùng measure nào?|Which measure sets the local-immunization target horizon?",
      "options": [
        "Macaulay bằng cùng time units|Macaulay in matching time units",
        "Modified duration thay nguyên xi|Unadjusted modified duration",
        "Coupon rate|Coupon rate"
      ],
      "correct": 0,
      "explanation": "Macaulay nối timing với horizon.|Macaulay connects timing to horizon.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi10-q10",
      "question": "H=MacD bảo vệ tuyệt đối với mọi yield path?|Does H=MacD protect absolutely against every yield path?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có với mọi callable|Yes for every callable"
      ],
      "correct": 0,
      "explanation": "Chỉ local first-order dưới assumptions.|Only local first-order under assumptions.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi10-q11",
      "question": "Time trôi và coupon trả làm duration thế nào?|What happens to duration as time passes and coupons pay?",
      "options": [
        "Thay đổi, cần reassess|Changes, requiring reassessment",
        "Giữ nguyên vĩnh viễn|Fixed forever",
        "Luôn bằng maturity gốc|Always equals original maturity"
      ],
      "correct": 0,
      "explanation": "Match hôm nay không tự giữ ngày mai.|Today’s match need not persist.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi10-q12",
      "question": "Một cú shift không parallel có thể phá duration-only hedge?|Can a nonparallel shift undermine a duration-only hedge?",
      "options": [
        "Có|Yes",
        "Không|No",
        "Chỉ khi không có coupons|Only without coupons"
      ],
      "correct": 0,
      "explanation": "Single yield shift không mô tả mọi curve move.|One yield shift does not describe every curve move.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi10-q13",
      "question": "CF 5,5,105 annual,5% yield,full 100. MacD năm?|Annual CF 5,5,105,5% yield,full 100. MacD in years?",
      "options": [
        "2,859410|2.859410",
        "3|3",
        "2|2"
      ],
      "correct": 0,
      "explanation": "PV-weighted times.|PV-weighted times.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi10-q14",
      "question": "Zero còn 4 năm,annual yield 5%,không default. MacD?|Four-year zero,annual yield 5%,no default. MacD?",
      "options": [
        "4 năm|4 years",
        "3,809524 năm|3.809524 years",
        "5 năm|5 years"
      ],
      "correct": 0,
      "explanation": "Chỉ một receipt ở năm 4.|One receipt in year 4.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi10-q15",
      "question": "Macaulay 3,828611 semiannual periods. Years?|Macaulay 3.828611 semiannual periods. Years?",
      "options": [
        "1,914306|1.914306",
        "7,657222|7.657222",
        "3,828611|3.828611"
      ],
      "correct": 0,
      "explanation": "Chia 2 periods/year.|Divide by 2 periods/year.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi10-q16",
      "question": "PV weights phải tổng bao nhiêu với positive complete CF?|What do PV weights sum to for complete positive CFs?",
      "options": [
        "1|1",
        "Coupon rate|Coupon rate",
        "Maturity|Maturity"
      ],
      "correct": 0,
      "explanation": "PV tổng bằng full price.|Total PV equals full price.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi10-q17",
      "question": "Denominator đúng khi tính PV weights giữa coupons?|Correct denominator for PV weights between coupons?",
      "options": [
        "Full price|Full price",
        "Clean price bất kể AI|Clean regardless of AI",
        "Face luôn|Always face"
      ],
      "correct": 0,
      "explanation": "AI thuộc full pricing equation.|AI belongs to full pricing.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi10-q18",
      "question": "Annual coupon bond có positive CF trước maturity, MacD thường so maturity?|Positive annual coupon CFs before maturity;MacD versus maturity?",
      "options": [
        "Thấp hơn|Lower",
        "Cao hơn|Higher",
        "Luôn bằng|Always equal"
      ],
      "correct": 0,
      "explanation": "Một phần PV về trước.|Some PV arrives earlier.",
      "type": "application"
    }
  ],
  "recall": "Tại sao hai người giữ cùng bond lại có rate risk khác nhau?|Why can holders of the same bond have different rate risk?",
  "recallAnswer": "Horizon khác làm tầm quan trọng sale price và coupon reinvestment khác; so horizon với Macaulay trong assumptions rõ ràng.|Different horizons change sale-price and reinvestment importance; compare horizon with Macaulay under explicit assumptions."
});})();
