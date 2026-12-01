/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-yield-duration",
  "batch": 60,
  "pdfPage": 21,
  "moduleTitle": "Yield-Based Bond Duration Measures and Properties",
  "title": "Modified duration, money duration và PVBP|Yield-Based Bond Duration Measures and Properties",
  "lead": "Modified duration chuyển thay đổi yield thành ước lượng phần trăm thay đổi full price. Money duration và PVBP đưa độ nhạy đó về số tiền của vị thế, giúp bạn nhìn rõ quy mô rủi ro.|Modified duration translates yield changes into estimated percentage full-price changes. Money duration and PVBP express that sensitivity in position currency and reveal risk scale.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-duration-measures-and-properties"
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
    "Tính và diễn giải modified duration, money duration và PVBP.|Calculate and interpret modified duration, money duration and PVBP.",
    "Giải thích ảnh hưởng của maturity, coupon và yield tới rate risk.|Explain how maturity, coupon and yield affect rate risk."
  ],
  "losLinks": [
    [
      [
        "fi11-mod",
        "fi11-money",
        "fi11-pvbp",
        "fi11-approx"
      ],
      [
        "fi11-mod-formula",
        "fi11-pct",
        "fi11-money-formula",
        "fi11-pvbp-formula",
        "fi11-finite"
      ]
    ],
    [
      [
        "fi11-coupon",
        "fi11-maturity",
        "fi11-yield"
      ],
      [
        "fi11-mod-formula"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi11-definition",
      "title": "1. Modified duration là độ nhạy, không thời gian thu tiền|1. Modified duration is sensitivity, not receipt time",
      "text": "Macaulay là PV-weighted time; modified duration đo fractional full-price sensitivity với bond own YTM. Với quotation annual nominal y có m kỳ, chia Macaulay bằng năm cho một cộng y/m. Kết quả annual modified duration phù hợp với thay đổi y nominal annual decimal. Không vừa annualize Macaulay rồi chia m lần nữa. Một duration 5 hàm ý yield tăng 1 percentage point làm price giảm khoảng 5%, không giảm 5 đơn vị tiền ở mọi face.|Macaulay is PV-weighted receipt time; modified duration measures fractional full-price sensitivity to the bond’s own YTM. For nominal annual y with m periods divide Macaulay years by one plus y/m. Annual modified duration then matches nominal annual decimal yield changes. Do not annualize Macaulay and divide by m again. Duration 5 implies roughly 5% price loss for a 1-percentage-point yield rise, not 5 currency units for every face."
    },
    {
      "los": [
        1
      ],
      "id": "fi11-linear",
      "title": "2. Dấu âm và scale của shock|2. The negative sign and shock scale",
      "text": "Dùng Δy dạng decimal: 100 bp=0,01;80 bp=0,008;1 bp=0,0001. Duration positive của plain long bond tạo signed price change âm khi yield tăng. Đây là tangent approximation, tốt hơn với small changes và fixed cash flows. Tại yield giảm dùng Δy âm nên estimate dương. Không dùng 80 trong formula thay 0,008 hoặc gọi percentage-point change là relative percent của yield level. Convexity sẽ bổ sung curvature ở module kế, không chữa assumptions sai về cash flows.|Use decimal Δy:100 bp=.01,80 bp=.008,1 bp=.0001. Positive duration of a plain long bond gives negative signed price change when yield rises. This tangent approximation works better for small changes and fixed CFs. A negative Δy gives a positive estimate. Do not insert 80 instead of 0.008 or confuse yield percentage points with a relative percentage change. Later convexity adds curvature rather than repairing incorrect CF assumptions."
    },
    {
      "los": [
        1
      ],
      "id": "fi11-money-section",
      "title": "3. Từ phần trăm tới currency exposure|3. From percentages to currency exposure",
      "text": "Money duration bằng annual modified duration nhân full market value của cả position. Nếu full quote per 100 thì nhân face position chia 100 trước; không coi quote 100 là vị thế 100 khi face là một triệu. Money duration là slope scale theo một unit decimal yield, không tự là loss dự báo khi chưa cho shock. Signed currency estimate là âm money duration nhân Δy. Cùng duration nhưng position gấp đôi có money risk gấp đôi; so chỉ duration bỏ qua capital exposure.|Money duration is annual modified duration times full position market value. Convert a per 100 full quote using face/100 first; quote 100 does not mean a 100 position when face is a million. Money duration scales the slope per unit decimal yield, not a loss forecast without a shock. Signed currency change is negative money duration times Δy. Twice the position at the same duration has twice the money exposure; duration alone omits invested capital."
    },
    {
      "los": [
        1
      ],
      "id": "fi11-pvbp-section",
      "title": "4. PVBP/DV 01: magnitude và signed sensitivity|4. PVBP/DV 01: magnitude versus signed sensitivity",
      "text": "Bài dùng PVBP hoặc DV 01 là positive magnitude của first-order price move cho 1 bp. Long plain bond: yield+1 bp cho signed change khoảng âm PVBP; yield−1 bp cho khoảng dương PVBP. Trading systems có thể báo signed DV 01 với convention khác, nên đọc định nghĩa trước hedge. Một short position đảo dấu exposure. Ước lượng cho 10 bp bằng PVBP nhân 10 chỉ là linear approximation; actual up/down price differences không hoàn toàn đối xứng do convexity.|Here PVBP or DV 01 is the positive magnitude of a first-order 1 bp price move. A plain long gives about minus PVBP for+1 bp and plus PVBP for−1 bp. Trading systems can use other signed-DV 01 conventions; inspect definitions before hedging. Shorts reverse exposure. Scaling by 10 for 10 bp is linear approximation; actual up/down changes differ because of convexity."
    },
    {
      "los": [
        1
      ],
      "id": "fi11-finite-section",
      "title": "5. Kiểm tra duration bằng hai lần reprice|5. Check duration by repricing twice",
      "text": "Tính Pminus tại y−h và Pplus tại y+h với cùng fixed contractual CF, settlement và yield basis; central difference chia 2 hP 0 cho approximate modified duration. Đây là own-yield bump, chưa là effective duration cho option model thay cash flows. h phải decimal annual cùng y; shock quá nhỏ có rounding error, quá lớn có curvature error. So derivative-based value và finite-difference value là numerical check, không bằng chứng market sẽ thật move theo một parallel yield shock.|Compute Pminus at y−h and Pplus at y+h with identical fixed CFs, settlement and yield basis; central difference over 2 hP 0 estimates modified duration. This bumps own yield, not effective duration with option-dependent CFs. h must be annual decimal like y; tiny bumps risk rounding, large bumps curvature error. Agreement checks numerical implementation rather than predicts a market parallel-yield move."
    },
    {
      "los": [
        2
      ],
      "id": "fi11-properties",
      "title": "6. Coupon và yield: giữ các thứ khác cố định|6. Coupon and yield: hold other attributes fixed",
      "text": "Với plain positive-CF bonds cùng maturity và yield, coupon thấp thường kéo PV weight về cuối, tăng duration; zero có Macaulay bằng maturity. Với cùng CF schedule, yield cao thường giảm Macaulay/modified duration vì distant receipts bị discount mạnh hơn. Kết luận cần cùng yield quotation và settlement. Coupon cao không tự làm dollar risk thấp nếu position value lớn hơn; dùng money duration/PVBP để so positions thực. Callable/putable, floating và credit changes cần mở rộng model, không áp property này vô điều kiện.|For plain positive-CF bonds with equal maturity/yield, lower coupons put more PV weight late and generally increase duration; zero Macaulay equals maturity. Higher yield generally reduces duration for the same CF schedule by discounting distant receipts more. Use consistent quotations/settlement. High coupons do not ensure low dollar risk if position value is larger; compare money duration/PVBP. Options, floaters and credit changes need richer models rather than unconditional rules."
    },
    {
      "los": [
        2
      ],
      "id": "fi11-maturity",
      "title": "7. Maturity dài hơn không luôn tăng duration|7. Longer maturity does not always increase duration",
      "text": "Trong nhiều so sánh thông thường, kéo maturity tăng duration nhưng đây không là định lý mọi coupon/yield. Deep-discount low-coupon bond có thể có duration đạt đỉnh rồi giảm khi maturity dài: terminal principal PV rất nhỏ, coupon stream gần perpetuity chi phối. Ví dụ face 100,coupon 1 annual,YTM 10% cho Macaulay 30 năm≈17,049286,50 năm≈13,690068. Trái lại zero cùng settings có duration bằng 30/50 năm. Không nhầm price level với sensitivity: bond rẻ hơn không tự ít hoặc nhiều risk hơn.|Maturity often increases duration in conventional comparisons but not for every coupon/yield. A deep-discount low-coupon bond can reach a duration peak then decline: terminal principal PV becomes tiny and a near-perpetuity coupon stream dominates. Face 100,annual coupon 1,YTM 10% gives Macaulay≈17.049286 for 30 years and≈13.690068 for 50. Zeros instead have durations 30/50 years. Price levels and sensitivity differ; cheaper does not itself establish more or less risk."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi11-use",
      "title": "8. Phiếu risk trước quyết định|8. A pre-decision risk sheet",
      "text": "Ghi full position value, yield/frequency, Macaulay years, modified years, money duration, PVBP và signed impact cho shock đã chọn. Nêu fixed-CF assumption, date, credit/option status và exposure currency. So approximate price với reprice thực từ CF để biết approximation error. Duration thay theo time và yield, nên cập nhật lại sau payments hoặc market moves. Tránh ghi một PVBP mà không nói magnitude/signed, long/short và currency; một số giống nhau có thể đại diện opposite exposures.|Record full position value,yield/frequency,Macaulay years,modified years,money duration,PVBP and signed impact for a specified shock. State fixed CF,date,credit/options and currency. Compare approximation with direct repricing to measure error. Duration changes over time/yields and needs refresh after payments/moves. Do not report PVBP without magnitude/signed,long/short and currency conventions; identical numbers can represent opposite exposures."
    }
  ],
  "concepts": [
    {
      "id": "fi11-mod",
      "title": "Modified duration|Modified duration",
      "preview": "Fractional price sensitivity theo own yield.|Fractional price sensitivity to own yield.",
      "text": "Macaulay years chia 1+y/m. Không là maturity/horizon target.|Macaulay years divided by 1+y/m. Not maturity or the horizon target.",
      "example": "Mac 5,2,y 8%,m 2 →Mod 5.|Mac 5.2,y 8%,m 2 →Mod 5.",
      "aliases": [
        "modified duration"
      ],
      "related": []
    },
    {
      "id": "fi11-money",
      "title": "Money duration|Money duration",
      "preview": "Duration nhân full position value.|Duration times full position value.",
      "text": "Gắn percent slope với currency scale. Chưa là loss khi chưa cho shock.|Links percentage slope to currency scale. Not a loss until a shock is specified.",
      "example": "Mod 5,V 2 triệu →10 triệu currency slope.|Mod 5,V 2 million →10 million currency slope.",
      "aliases": [
        "money duration"
      ],
      "related": []
    },
    {
      "id": "fi11-pvbp",
      "title": "PVBP và DV 01|PVBP and DV 01",
      "preview": "Bài dùng positive 1 bp magnitude.|Positive 1 bp magnitude here.",
      "text": "Bài dùng positive magnitude; signed exposure tùy long/short và convention. Long plain bond với yield+1bp cho khoảng−PVBP; riêng ví dụ ModD5,value2 triệu thì khoảng−1000.|Here PVBP is a positive magnitude; signed exposure depends on long/short and convention. A plain long at yield+1bp gives about−PVBP; specifically ModD5 and value2 million give about−1000.",
      "example": "Mod 5,V 2 triệu →PVBP 1000.|Mod 5,V 2 million →PVBP 1000.",
      "aliases": [
        "PVBP",
        "DV01"
      ],
      "related": []
    },
    {
      "id": "fi11-approx",
      "title": "Duration approximation|Duration approximation",
      "preview": "Local linear estimate.|Local linear estimate.",
      "text": "Giữ CF cố định và dùng decimal yield move. Không exact cho shock lớn.|Hold CF fixed and use decimal yield changes. Not exact for large shocks.",
      "example": "Mod 5,Δy 1% →ΔP/P≈−5%.|Mod 5,Δy 1% →ΔP/P≈−5%.",
      "aliases": [
        "duration approximation"
      ],
      "related": []
    },
    {
      "id": "fi11-coupon",
      "title": "Coupon và duration|Coupon and duration",
      "preview": "Early cash thay PV timing.|Early cash changes PV timing.",
      "text": "Lower coupon thường tăng duration cùng maturity/yield. Giữ các features khác cố định.|Lower coupons generally increase duration at matched maturity/yield. Hold other features fixed.",
      "example": "Zero nhận toàn value cuối.|Zeros receive all value at the end.",
      "aliases": [
        "coupon effect"
      ],
      "related": []
    },
    {
      "id": "fi11-maturity",
      "title": "Deep-discount exception|Deep-discount exception",
      "preview": "Duration không tăng mãi theo maturity.|Duration need not grow forever with maturity.",
      "text": "Terminal principal PV có thể trở nên nhỏ. Zero vẫn MacD=T.|Terminal principal PV can become small. Zeros still have MacD=T.",
      "example": "Coupon 1%,yield 10%,50 yr có MacD thấp hơn 30 yr.|1% coupon,10% yield,50 yr has lower MacD than 30 yr.",
      "aliases": [
        "deep-discount",
        "deep discount"
      ],
      "related": []
    },
    {
      "id": "fi11-yield",
      "title": "Yield-duration relation|Yield-duration relation",
      "preview": "Discount xa mạnh hơn khi rate tăng.|Higher rates discount distant cash more.",
      "text": "So cùng CF schedule và quotation basis. Không thay cash flows nếu đang đo own-yield fixed-CF duration.|Compare matching CF schedule and quotation. Do not change cash flows within fixed-CF own-yield duration.",
      "example": "Higher yield thường giảm modified duration.|Higher yield generally lowers modified duration.",
      "aliases": [
        "yield-duration"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi11-mod-formula",
      "name": "Annual modified duration|Annual modified duration",
      "eq": "D_Mod=frac(D_Mac;1+frac(y;m))",
      "vars": "D_Mac: Macaulay years; y: nominal annual YTM decimal; m: periods/year; D_Mod: annual modified duration for nominal annual yield shifts.|D_Mac: Macaulay years; y: nominal annual decimal YTM; m: periods/year; D_Mod: annual modified duration against nominal annual yield shifts.",
      "example": "5,2/(1+8%/2)=5.|5.2/(1+8%/2)=5.",
      "trap": "Không chia m lần nữa.|Do not divide by m again."
    },
    {
      "id": "fi11-pct",
      "name": "Signed fractional price estimate|Signed fractional price estimate",
      "eq": "frac(ΔP;P_full)≈−D_Mod×Δy",
      "vars": "P_full: full price; Δy: nominal annual yield change decimal cùng basis D_Mod; ΔP: signed price change; fixed CFs.|P_full: full price; Δy: matching nominal annual decimal yield change; ΔP: signed change with fixed CFs.",
      "example": "D 5,Δy 0,01 →−5%.|D 5,Δy 0.01 →−5%.",
      "trap": "80 bp=0,008.|80 bp=0.008."
    },
    {
      "id": "fi11-money-formula",
      "name": "Money duration|Money duration",
      "eq": "MD=D_Mod×V_full",
      "vars": "V_full: currency market value toàn position; D_Mod: annual modified duration; MD: currency slope per unit decimal yield.|V_full: full position market value; D_Mod: annual modified duration; MD: currency slope per unit decimal yield.",
      "example": "5×2.000.000=10.000.000.|5×2,000,000=10,000,000.",
      "trap": "Dùng total position, không chỉ per 100 quote.|Use the total position, not just per 100 quote."
    },
    {
      "id": "fi11-pvbp-formula",
      "name": "Positive PVBP magnitude|Positive PVBP magnitude",
      "eq": "PVBP=D_Mod×V_full×0.0001",
      "vars": "D_Mod: annual modified duration; V_full: long positive-CF position full value; PVBP: positive approximate currency magnitude per 1 bp.|D_Mod: annual modified duration; V_full: full value of a long positive-CF position; PVBP: positive approximate currency magnitude per 1 bp.",
      "example": "5×2 triệu×0,0001=1000.|5×2 million×0.0001=1000.",
      "trap": "Signed +1 bp impact≈−PVBP; short reverses.|Signed+1 bp impact≈−PVBP; shorts reverse."
    },
    {
      "id": "fi11-finite",
      "name": "Central-difference modified duration|Central-difference modified duration",
      "eq": "D_Mod≈frac(P_minus−P_plus;2×h×P₀)",
      "vars": "P_minus/P_plus: full prices tại y−h/y+h; P₀: full tại y; h: decimal annual yield bump>0. Same fixed CFs/settlement/quotation.|P_minus/P_plus: full prices at y−h/y+h; P₀: full at y; h>0: decimal annual yield bump; same fixed CFs/settlement/quotation.",
      "example": "Annual CF 5,5,105 tại 5%,h 1 bp →D≈2,723248.|Annual CF 5,5,105 at 5%,h 1 bp →D≈2.723248.",
      "trap": "Không đổi option exercise model gọi đó own-yield duration.|Do not change option exercise and call it fixed-CF own-yield duration."
    }
  ],
  "examples": [
    {
      "id": "fi11-case-own",
      "los": [
        1
      ],
      "title": "Từ weighted time sang price sensitivity|From weighted time to price sensitivity",
      "facts": "Annual CF 5,5,105,YTM 5%,full 100,Mac 2,8594104308 năm. Yield ngay lập tức tăng 100 bp lên 6%; no options/default.|Annual CF 5,5,105,YTM 5%,full 100,Mac 2.8594104308 years. Yield immediately rises 100 bp to 6%; no options/default.",
      "answer": "Mod≈2,723248; duration-only price≈97,276752. Direct repricing CF ở 6% cho khoảng 97,326988; difference là curvature error, không cash kiếm thêm. Annual nominal frequency 1 nên Mac chia 1,05.|Mod≈2.723248; duration-only price≈97.276752. Direct 6% CF repricing gives about 97.326988; difference is curvature error, not earned cash. Annual frequency 1 makes the denominator 1.05."
    },
    {
      "id": "fi11-case-size",
      "los": [
        1
      ],
      "title": "Cùng slope, vị thế khác tiền|Same slope, different currency size",
      "facts": "Mac 5,2 năm,nominal yield 8% semiannual, full position value 2 triệu USD,long plain positive CF. Shock+10 bp; dùng first-order approximation.|Mac 5.2 years,nominal semiannual yield 8%,full position value$2 million,long plain positive CF. Shock+10 bp,first-order approximation.",
      "answer": "Mod 5, money duration 10 triệu, positive PVBP 1000 USD/bp; signed impact≈−10.000 USD cho+10 bp. Nếu position value 1 triệu thì PVBP 500, không cùng currency risk. Hướng short sẽ đảo dấu.|Mod 5,money duration 10 million,positive PVBP$1000/bp; signed impact≈−10,000 for+10 bp. At 1 million position PVBP is 500,not equal currency risk. A short reverses sign."
    },
    {
      "id": "fi11-case-exception",
      "los": [
        2
      ],
      "title": "Kỳ hạn 50 năm nhưng duration thấp hơn 30|Fifty-year maturity with lower duration than thirty",
      "facts": "Annual face 100,coupon 1,YTM 10%,option-free,full positive promised cash. So maturity 30 và 50 năm; cùng settlement ngay sau coupon.|Annual face 100,coupon 1,YTM 10%,option-free,positive promised CFs. Compare 30/50 years at just-after-coupon settlement.",
      "answer": "Tính PV weights trên toàn cash schedule: Mac 30≈17,049286 năm,Mac 50≈13,690068. Terminal face PV suy giảm mạnh, coupon stream chi phối khi tenor dài. Không extrapolate quy tắc longer=higher; zero coupon thì Mac vẫn bằng tenor.|PV-weight all receipts: Mac 30≈17.049286 years,Mac 50≈13.690068. Terminal face PV shrinks and the coupon stream dominates at long tenors. Do not extrapolate longer=higher; zero Macaulay still equals tenor."
    },
    {
      "id": "fi11-case-finite",
      "los": [
        1
      ],
      "title": "Reprice hai phía để tự kiểm tra slope|Reprice both sides to check the slope",
      "facts": "Annual CF5,5,105,settlement ngay sau coupon,initial y5%. Bump h0,0001: Pminus100,027237583909 và Pplus99,972772621715; P0=100. Không thay cash flows.|Annual CF5,5,105,just-after-coupon settlement,initial y5%. Bump h0.0001: Pminus100.027237583909,Pplus99.972772621715,P0=100;unchanged CFs.",
      "answer": "Chênh giá0,054464962194 chia2×0,0001×100=0,02 cho approximate annual modified duration2,7232481097. Analytic value2,7232480294 gần bằng; nhỏ khác do finite bump. Không chia kết quả cho frequency vì examples annual.|Price difference0.054464962194 divided by2×0.0001×100=.02 gives approximate annual modified duration2.7232481097. Analytic2.7232480294 is close; the tiny difference reflects the finite bump. Do not divide again by frequency; examples are annual."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi11-q01",
      "question": "Mac 5,2 năm,nominal yield 8%,semiannual. Annual ModD?|Mac 5.2 years,nominal yield 8%,semiannual. Annual ModD?",
      "options": [
        "5|5",
        "2,5|2.5",
        "5,408|5.408"
      ],
      "correct": 0,
      "explanation": "5,2/1,04.|5.2/1.04.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi11-q02",
      "question": "Annual ModD 5,yield+100 bp. Approx percentage price change?|Annual ModD 5,yield+100 bp. Approximate percentage price change?",
      "options": [
        "−5%|−5%",
        "+5%|+5%",
        "−500%|−500%"
      ],
      "correct": 0,
      "explanation": "−5×0,01.|−5×0.01.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi11-q03",
      "question": "Annual ModD 5,full position 2 triệu. Money duration?|Annual ModD 5,full position 2 million. Money duration?",
      "options": [
        "10.000.000|10,000,000",
        "1.000|1,000",
        "400.000|400,000"
      ],
      "correct": 0,
      "explanation": "D nhân full currency value.|D times full currency value.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi11-q04",
      "question": "ModD 5,full position 2 triệu long. Positive PVBP?|ModD 5,full long position 2 million. Positive PVBP?",
      "options": [
        "1.000|1,000",
        "10.000|10,000",
        "−1.000|−1,000"
      ],
      "correct": 0,
      "explanation": "Money duration nhân 0,0001; đây magnitude.|Money duration times 0.0001, a magnitude.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi11-q05",
      "question": "Zero 4 năm,annual YTM 5%. Annual ModD?|Four-year zero,annual YTM 5%. Annual ModD?",
      "options": [
        "3,809524|3.809524",
        "4|4",
        "4,2|4.2"
      ],
      "correct": 0,
      "explanation": "Mac 4 chia 1,05.|Mac 4 divided by 1.05.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi11-q06",
      "question": "Long plain bond,positive PVBP 1000. Signed estimate cho+1 bp?|Long plain bond,positive PVBP 1000. Signed estimate for+1 bp?",
      "options": [
        "−1000|−1000",
        "+1000|+1000",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Yield tăng làm price giảm.|Higher yield lowers price.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi11-q07",
      "question": "Cùng maturity/yield và plain positive CF, coupon thấp thường làm duration?|Same maturity/yield,plain positive CFs;lower coupon commonly makes duration?",
      "options": [
        "Cao hơn|Higher",
        "Thấp hơn|Lower",
        "Luôn bằng 0|Always 0"
      ],
      "correct": 0,
      "explanation": "PV timing dịch về cuối.|PV timing moves later.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi11-q08",
      "question": "Cùng CF schedule, yield tăng thường làm duration?|Same CF schedule,higher yield generally makes duration?",
      "options": [
        "Giảm|Lower",
        "Tăng|Higher",
        "Giữ nguyên mọi bond|Unchanged for every bond"
      ],
      "correct": 0,
      "explanation": "Distant PV bị discount mạnh hơn.|Distant PV is discounted more.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi11-q09",
      "question": "Mọi longer-maturity coupon bond đều duration cao hơn?|Does every longer-maturity coupon bond have higher duration?",
      "options": [
        "Không; deep-discount exceptions tồn tại|No;deep-discount exceptions exist",
        "Có|Yes",
        "Có nếu positive CF|Yes with positive CFs"
      ],
      "correct": 0,
      "explanation": "Terminal face PV có thể nhỏ khi tenor dài.|Terminal principal PV can become small at long tenors.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi11-q10",
      "question": "Zero coupon remaining maturity 10 năm có MacD?|A zero with 10-year remaining maturity has MacD?",
      "options": [
        "10 năm|10 years",
        "Luôn thấp hơn 10|Always below 10",
        "Coupon rate|Coupon rate"
      ],
      "correct": 0,
      "explanation": "Chỉ một receipt ở maturity.|Only one maturity receipt.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi11-q11",
      "question": "Cùng annual ModD, position full value gấp đôi thì PVBP?|Same annual ModD,double full position value. PVBP?",
      "options": [
        "Gấp đôi|Doubles",
        "Giữ nguyên|Unchanged",
        "Giảm nửa|Halves"
      ],
      "correct": 0,
      "explanation": "Currency risk scale theo position.|Currency risk scales with position.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi11-q12",
      "question": "Yield-duration property plain fixed CF có áp nguyên xi cho callable cash flows thay đổi?|Apply plain fixed-CF yield-duration properties unchanged to callable changing CFs?",
      "options": [
        "Không; cần model optionality phù hợp|No;use an appropriate optionality model",
        "Có|Yes",
        "Có nếu coupon cao|Yes with high coupons"
      ],
      "correct": 0,
      "explanation": "Không cố định CF khi option làm schedule đổi.|Do not hold CFs fixed when options change the schedule.",
      "type": "application"
    },
    {
      "id": "fi11-q13",
      "los": 1,
      "question": "Giữ fixed CF: Pminus100,027237584 tại y−h, Pplus99,972772622 tại y+h,P0=100,h0,0001 annual decimal. Approx annual ModD?|Fixed CFs:Pminus100.027237584 at y−h,Pplus99.972772622 at y+h,P0=100,h0.0001 annual decimal. Approx annual ModD?",
      "options": [
        "2,723248|2.723248",
        "0,027232|0.027232",
        "5,446496|5.446496"
      ],
      "correct": 0,
      "explanation": "Chênh prices chia2hP0; denominator0,02.|Price difference divided by2hP0;denominator.02.",
      "type": "numerical"
    }
  ],
  "recall": "Khi báo cáo DV 01 cần ghi gì để tránh hiểu ngược exposure?|What must a DV 01 report state to avoid reversing exposure?",
  "recallAnswer": "Currency,position full value,long/short,yield basis,positive magnitude hay signed slope và shock direction; nêu assumptions fixed CF.|Currency,full position value,long/short,yield basis,magnitude versus signed slope and shock direction;state fixed-CF assumptions."
});})();
