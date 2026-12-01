/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-convexity-portfolio",
  "batch": 61,
  "pdfPage": 21,
  "moduleTitle": "Yield-Based Bond Convexity and Portfolio Properties",
  "title": "Convexity và độ nhạy danh mục trái phiếu|Yield-Based Bond Convexity and Portfolio Properties",
  "lead": "Convexity bổ sung độ cong mà duration tuyến tính bỏ qua. Tính ở cấp từng bond rồi tổng hợp theo full market value giúp bạn hiểu một danh mục có thể chịu cùng duration nhưng phản ứng khác khi yield đổi.|Convexity adds the curvature omitted by linear duration. Compute bond risk and aggregate by full market value to see why portfolios with equal duration can react differently to yield moves.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-convexity-and-portfolio-properties"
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
    "Tính convexity và giải thích convexity adjustment.|Calculate convexity and explain its adjustment.",
    "Ước tính percentage price change từ duration và convexity.|Estimate percentage price changes from duration and convexity.",
    "Tính portfolio duration/convexity và giải thích giới hạn.|Calculate portfolio duration/convexity and explain limitations."
  ],
  "losLinks": [
    [
      [
        "fi12-convexity",
        "fi12-annual",
        "fi12-finite"
      ],
      [
        "fi12-convexity-formula",
        "fi12-finite-formula",
        "fi12-money"
      ]
    ],
    [
      [
        "fi12-adjustment",
        "fi12-error"
      ],
      [
        "fi12-change"
      ]
    ],
    [
      [
        "fi12-weight",
        "fi12-portfolio",
        "fi12-parallel"
      ],
      [
        "fi12-weight-formula",
        "fi12-portfolio-formula"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi12-curvature",
      "title": "1. Đường cong price/yield và tangent|1. Price/yield curvature and its tangent",
      "text": "Modified duration mô tả slope tại yield hiện tại. Price/yield của plain option-free positive cash flows là đường cong: khi yield giảm, gain lớn hơn estimate tuyến tính; khi yield tăng, loss nhỏ hơn estimate tuyến tính trong local comparison. Convexity đo normalized second derivative, không phải một yield hoặc percentage return. Hãy phân biệt annual convexity với periodic convexity và với term một nửa convexity nhân shock bình phương: ba số này không cùng định nghĩa.|Modified duration describes slope at the current yield. Plain option-free positive-CF price/yield is curved: lower yields produce gains above linear estimates and higher yields losses below linear estimates locally. Convexity measures a normalized second derivative, not a yield or percentage return. Annual convexity, periodic convexity and the half-convexity-times-squared-shock adjustment are different quantities."
    },
    {
      "los": [
        1
      ],
      "id": "fi12-calculate",
      "title": "2. Tính từ toàn bộ cash flows|2. Calculate from all cash flows",
      "text": "Tại coupon date sau khi tách coupon, mỗi CF thứ i có PV weight bằng PV_i/full price; i tính bằng coupon periods. Periodic convexity dùng i nhân(i+1) nhân weight rồi chia(1+r)², với r=y/m. Để annual convexity tương thích annual nominal yield change, chia tiếp m². Không dùng(1+r) mũ−1 hoặc chia m thay m². Với CF 5,5,105 annual tại 5%,full 100,annual convexity≈10,205624; semiannual face 100,coupon 6%,nominal YTM 6%,còn 4 payments cho annual convexity≈4,444388.|Just after a coupon detaches, CF i has PV weight PV_i/full price and i counts coupon periods. Periodic convexity sums i(i+1) times weight divided by(1+r)², where r=y/m. Divide by m² for annual convexity compatible with nominal annual yield changes. Do not use exponent−1 or divide by m instead of m². Annual CFs 5,5,105 at 5%,full 100 give convexity≈10.205624; face 100,6% semiannual coupon/yield,four payments give annual convexity≈4.444388."
    },
    {
      "los": [
        1
      ],
      "id": "fi12-bump",
      "title": "3. Tính bằng repricing và kiểm soát bump|3. Repricing and bump control",
      "text": "Giữ fixed CFs, settlement và yield convention; tính Pminus ở y−h,P 0 ở y,Pplus ở y+h. Central second difference dùng tổng hai bumped prices trừ hai lần P 0, chia h²P 0. h là decimal annual yield move, không là số bp;5 bp=0,0005,50 bp=0,005. Sai bump gấp 10 làm h² sai gấp 100. Giữ nhiều chữ số vì numerator rất nhỏ; round bumped prices quá sớm có thể làm convexity gần 0 hoặc sai dấu. Tại bump hữu hạn, kết quả approximate gần analytic convexity nhưng không phải luôn bằng từng chữ số.|Hold CFs, settlement and quotation fixed; reprice at y−h,y,y+h. Central second difference is the sum of bumped prices less twice P 0 divided by h²P 0. h is a decimal annual yield move:5 bp=.0005,50 bp=.005. A tenfold bump error squares to 100. Retain precision because the numerator is tiny; early price rounding can erase or reverse curvature. A finite-bump estimate approximates analytic convexity rather than matching every decimal."
    },
    {
      "los": [
        1
      ],
      "id": "fi12-money-section",
      "title": "4. Convexity dương và money convexity|4. Positive and money convexity",
      "text": "Với fixed positive CF và r lớn hơn−1, yield convexity dương vì từng second-derivative contribution dương. Bài không suy mọi instrument luôn positive convexity: callable và mortgage cash flows thay theo rates cần model hiệu dụng ở module sau. Money convexity là annual convexity nhân full position value; currency contribution cho shock là một nửa money convexity nhân Δy². Đừng gọi toàn bộ money convexity là cash earned, hoặc cộng trực tiếp nó vào money duration mà chưa scale shock.|With fixed positive CFs and r above−1, yield convexity is positive because each second-derivative contribution is positive. This does not mean every instrument has positive convexity: callable/mortgage CFs need effective models next. Money convexity is annual convexity times full position value; its currency shock contribution is one-half money convexity times Δy². It is not earned cash and cannot be added to money duration without shock scaling."
    },
    {
      "los": [
        2
      ],
      "id": "fi12-taylor",
      "title": "5. Ghép duration và convexity đúng đơn vị|5. Combine duration and convexity in matching units",
      "text": "Approx fractional price change bằng âm annual modified duration nhân Δy cộng một nửa annual convexity nhân Δy². Đổi fractional thành percent bằng nhân 100 ở cuối. Với D 5,C 30,shock+1%: duration−5%,convexity+0,15%,total−4,85%. Với shock−1%: duration+5%,convexity vẫn+0,15%,total+5,15%. Bình phương giữ dấu dương của shock term nhưng sign của contribution vẫn phụ thuộc convexity. Không giữ dấu âm của Δy trong squared term.|Approximate fractional price change is minus annual modified duration times Δy plus one-half annual convexity times Δy². Multiply by 100 only at the end for percent. D 5,C 30,+1% gives−5% plus 0.15%=−4.85%;−1% gives+5% plus 0.15%=+5.15%. Squaring removes shock sign but contribution sign still depends on convexity. Do not retain a negative shock sign inside its square."
    },
    {
      "los": [
        2
      ],
      "id": "fi12-error-section",
      "title": "6. Second-order tốt hơn không đồng nghĩa exact|6. Second order is not exact repricing",
      "text": "Trong annual CF 5,5,105,YTM 5%,D≈2,723248,C≈10,205624,shock+100 bp: duration-only price≈97,276752; duration+convexity≈97,327780; exact CF reprice≈97,326988. Chênh nhỏ còn lại là higher-order error. Không coi phần adjustment là profit hoặc trading alpha chắc chắn. Shocks lớn hơn, spread/curve changes hoặc cash-flow options có thể làm approximation kém hơn; full scenario repricing là kiểm tra khi dữ liệu/model cho phép.|For annual CFs 5,5,105,YTM 5%,D≈2.723248,C≈10.205624,+100 bp gives duration-only 97.276752,second-order 97.327780 and exact 97.326988. The residual is higher-order error. The adjustment is not profit or certain alpha. Larger shocks, spreads/curve shifts and optional CFs can weaken approximations; full scenario repricing is the check when data/models permit."
    },
    {
      "los": [
        3
      ],
      "id": "fi12-weights",
      "title": "7. Portfolio weights là full market value|7. Portfolio weights use full market value",
      "text": "Với long-only positions, weight V_i chia tổng full market values, không face nếu prices khác par. Portfolio duration và convexity weighted-average mô tả response nếu mỗi bond own yield chịu cùng small Δy, CFs fixed và weights tại thời điểm đầu. Hai bonds có yields khác vẫn có thể dùng aggregate derivative cho common yield bump, nhưng không đồng nhất với duration tính bằng một artificial portfolio IRR cho aggregate CFs. Khi so benchmark shifts phải giữ assumptions về spreads và repricing mapping; long/short leverage cần net/gross exposure conventions khác.|For long-only holdings use V_i over total full market value, not face when off-par. Weighted duration/convexity describe a common small own-yield bump with fixed CFs and opening weights. Different yields can still support aggregate derivatives for that common bump, but not automatic identity with aggregate-CF duration computed at one artificial portfolio IRR. Benchmark shocks also require spread/mapping assumptions. Long/short leverage needs explicit net/gross conventions."
    },
    {
      "los": [
        3
      ],
      "id": "fi12-parallel-section",
      "title": "8. Giới hạn parallel shift và path|8. Parallel shifts and path limits",
      "text": "Weighted duration chỉ một con số: hai portfolios cùng number có thể phân bổ exposures ở 2-year/10-year nodes khác nhau. Steepening,flattening hoặc butterfly shifts không được mô tả bằng một Δy duy nhất. Key rate duration ở module sau sẽ tách từng bucket; second-order multi-factor risk còn có cross terms. Weights cũng đổi khi prices move, có flows hoặc rebalancing. Duration/convexity ở ngày đầu không tự là risk suốt năm, cũng không capture credit,FX hay liquidity đầy đủ.|Weighted duration is one number; equal-duration portfolios can distribute risk differently across 2-year/10-year nodes. Steepening,flattening and butterflies are not one Δy. Key rates next split buckets; multifactor second-order risk also has cross terms. Weights change with prices,flows and rebalancing. Opening risk statistics are not constant through a year and do not fully capture credit,FX or liquidity."
    },
    {
      "los": [
        3
      ],
      "id": "fi12-convexity-choice",
      "title": "9. Cùng duration, convexity cao hơn có free lunch?|9. Equal duration and higher convexity: free lunch?",
      "text": "Với cùng price và duration trong một comparison giữ mọi yếu tố khác, convexity dương cao hơn cải thiện second-order response cho cả hai hướng small yield moves. Nhưng thị trường có thể pricing benefit qua lower yield,higher price hoặc costs/risks khác. Barbell và bullet portfolios có thể khác key-rate exposures và liquidity ngay khi aggregate duration trùng. Vì vậy so total expected return,funding,credit,option và constraints trước chọn; không chọn solely largest convexity hoặc hứa outperform mọi curve scenario.|At the same price/duration with other conditions fixed,higher positive convexity improves second-order response in either small-yield direction. Markets may price that benefit through lower yield,higher price or other costs/risks. Barbell/bullet portfolios can differ in key rates and liquidity despite matching aggregate duration. Compare expected return,funding,credit,options and constraints rather than choose the largest convexity or promise outperformance under every curve move."
    }
  ],
  "concepts": [
    {
      "id": "fi12-convexity",
      "title": "Convexity|Convexity",
      "preview": "Normalized curvature của price/yield.|Normalized price/yield curvature.",
      "text": "Second derivative khác first-order duration. Không là return 30%.|Second derivative differs from duration. Not 30% return.",
      "example": "C 30,shock 1% cho adjustment 0,15%.|C 30,1% shock gives 0.15% adjustment.",
      "aliases": [
        "convexity"
      ],
      "related": []
    },
    {
      "id": "fi12-annual",
      "title": "Annual convexity|Annual convexity",
      "preview": "Period convexity chia m².|Periodic convexity divided by m².",
      "text": "Phải match annual yield convention. Không chia 2 thay 4.|Match the annual yield convention. Do not divide by 2 instead of 4.",
      "example": "Semiannual period C 17,777551 chia 4 cho 4,444388.|Semiannual periodic C 17.777551 divided by 4 gives 4.444388.",
      "aliases": [
        "annual convexity"
      ],
      "related": []
    },
    {
      "id": "fi12-finite",
      "title": "Convexity finite difference|Finite-difference convexity",
      "preview": "Dùng giá bumped hai phía.|Use both bumped prices.",
      "text": "Giữ precision và h decimal đúng. h² làm sai scale nghiêm trọng.|Keep precision and correct decimal h. h² magnifies scale errors.",
      "example": "5 bp dùng 0,0005.|5 bp uses 0.0005.",
      "aliases": [
        "central second difference"
      ],
      "related": []
    },
    {
      "id": "fi12-adjustment",
      "title": "Convexity adjustment|Convexity adjustment",
      "preview": "Một nửa C nhân shock bình phương.|One-half C times squared shock.",
      "text": "C dương hỗ trợ cả hai hướng local. Negative effective C cần dấu âm.|Positive C helps both directions locally. Negative effective C contributes negatively.",
      "example": "D 5,C 30,+1% cho−4,85%.|D 5,C 30,+1% gives−4.85%.",
      "aliases": [
        "convexity adjustment"
      ],
      "related": []
    },
    {
      "id": "fi12-error",
      "title": "Approximation error|Approximation error",
      "preview": "Second order còn bỏ higher orders.|Second order still omits higher orders.",
      "text": "So full reprice để thấy sai lệch. Không gọi adjustment là profit.|Compare full repricing for the error. The adjustment is not profit.",
      "example": "97,327780 so exact 97,326988.|97.327780 versus exact 97.326988.",
      "aliases": [
        "second-order",
        "higher-order"
      ],
      "related": []
    },
    {
      "id": "fi12-weight",
      "title": "Portfolio value weight|Portfolio value weight",
      "preview": "Full MV,tổng weights 1 cho long-only.|Full MV,weights sum 1 for long-only.",
      "text": "Face weights sai nếu prices khác. Nêu leverage conventions khi short.|Face weights can mislead off-par. Specify leverage conventions for shorts.",
      "example": "MV 60/40 cho weights 60/40%.|MV 60/40 gives 60/40% weights.",
      "aliases": [
        "market-value weights"
      ],
      "related": []
    },
    {
      "id": "fi12-portfolio",
      "title": "Portfolio duration và convexity|Portfolio duration and convexity",
      "preview": "Tổng weighted individual sensitivities.|Weighted individual sensitivities.",
      "text": "Đúng response common yield bump theo assumptions. Không hedge mọi curve shape.|Describes common-yield-bump response under assumptions. Does not hedge every curve shape.",
      "example": "D2 và 6,weights 60/40 →3,6.|D2 and 6,60/40 weights →3.6.",
      "aliases": [
        "portfolio duration",
        "portfolio convexity"
      ],
      "related": []
    },
    {
      "id": "fi12-parallel",
      "title": "Parallel shift assumption|Parallel shift assumption",
      "preview": "Cùng yield move theo risk mapping.|Same yield move under the risk mapping.",
      "text": "Benchmark shifts còn phụ thuộc spreads/options. Không từ một duration suy mọi path.|Benchmark shifts also depend on spreads/options. One duration does not describe every path.",
      "example": "Twist cần node sensitivities.|A twist needs node sensitivities.",
      "aliases": [
        "parallel shift"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi12-convexity-formula",
      "name": "Annual yield convexity tại coupon date|Annual yield convexity on a coupon date",
      "eq": "C=frac(Σi×(i+1)×w_i;m^2×(1+r)^2)",
      "vars": "i:1..N coupon periods; w_i: PV_i/Pfull theo own yield; r=y/m periodic decimal; m: periods/year; C: annual convexity cho nominal annual yield shifts;fixed CFs,ngay sau coupon.|i:1..N coupon periods; w_i: own-yield PV_i/Pfull; r=y/m: periodic decimal; m: periods/year; C: annual convexity against nominal annual yield changes;fixed CFs,just after coupon.",
      "example": "Annual CF 5,5,105 ở 5% →C 10,205624.|Annual CF 5,5,105 at 5% →C 10.205624.",
      "trap": "Σ phủ tất cả cash flows; không bỏ principal.|Sum all CFs including principal."
    },
    {
      "id": "fi12-finite-formula",
      "name": "Approximate annual convexity|Approximate annual convexity",
      "eq": "C≈frac(P_minus+P_plus−2×P₀;h^2×P₀)",
      "vars": "P_minus,P_plus: full prices at annual y−h/y+h; P₀: full at y; h>0: decimal annual bump; C: annual convexity. Same fixed CFs/settlement.|P_minus,P_plus: full prices at annual y−h/y+h; P₀: full at y; h>0: decimal annual bump; C: annual convexity; same fixed CFs/settlement.",
      "example": "P−100,5015,P+99,5015,P₀ = 100,h 0,001 →C 30.|P−100.5015,P+99.5015,P₀ = 100,h 0.001 →C 30.",
      "trap": "Không đưa 1/2 vào định nghĩa C này.|Do not include 1/2 in this definition of C."
    },
    {
      "id": "fi12-money",
      "name": "Money convexity|Money convexity",
      "eq": "MC=C×V_full",
      "vars": "C: annual convexity; V_full: full currency position value; MC: currency-scaled curvature,không là cash profit.|C: annual convexity; V_full: full currency position value; MC: currency-scaled curvature,not cash profit.",
      "example": "C 30,V 2 triệu →MC 60 triệu.|C 30,V 2 million →MC 60 million.",
      "trap": "Currency adjustment=½MC×Δy².|Currency adjustment=½MC×Δy²."
    },
    {
      "id": "fi12-change",
      "name": "Duration cộng convexity|Duration plus convexity",
      "eq": "frac(ΔP;P₀)≈−D×Δy+frac(1;2)×C×(Δy)^2",
      "vars": "D: annual modified duration; C: annual yield convexity; Δy: matching annual decimal own-yield shift; P₀: full price; fixed CFs.|D: annual modified duration; C: annual yield convexity; Δy: matching annual decimal own-yield shift; P₀: full price; fixed CFs.",
      "example": "D 5,C 30,Δy 0,01 →−0,0485=−4,85%.|D 5,C 30,Δy 0.01 →−0.0485=−4.85%.",
      "trap": "Kết quả là fraction,nhân 100 để ra percent.|Result is fractional,multiply 100 for percent."
    },
    {
      "id": "fi12-weight-formula",
      "name": "Long-only full-value weights|Long-only full-value weights",
      "eq": "w_i=frac(V_i;ΣV_j)",
      "vars": "V_i: full MV position i chung currency; ΣV_j: tổng long-only values>0; w_i: decimal weight.|V_i: full position MV in one currency; ΣV_j: positive long-only total; w_i: decimal weight.",
      "example": "600 k/(600 k+400 k)=60%.|600 k/(600 k+400 k)=60%.",
      "trap": "Không dùng face khi values khác.|Do not substitute face when values differ."
    },
    {
      "id": "fi12-portfolio-formula",
      "name": "Weighted portfolio measures|Weighted portfolio measures",
      "eq": "D_p=Σw_i×D_i; C_p=Σw_i×C_i",
      "vars": "w_i: opening full-value weights; D_i,C_i: compatible annual sensitivities; D_p,C_p: common own-yield-shift aggregate. Fixed CFs,no trades/flows during bump.|w_i: opening full-value weights; D_i,C_i: compatible annual sensitivities; D_p,C_p: common own-yield-shift aggregate; fixed CFs,no trades/flows in bump.",
      "example": "60/40% weights,D2/6,C 6/42 →Dp 3,6,Cp 20,4.|60/40% weights,D2/6,C 6/42 →Dp 3.6,Cp 20.4.",
      "trap": "Không automatically là benchmark parallel risk khi spreads đổi.|Not automatically benchmark-parallel risk if spreads change."
    }
  ],
  "examples": [
    {
      "id": "fi12-case-price",
      "los": [
        1,
        2
      ],
      "title": "Sửa ước lượng tuyến tính của bond đang học|Correct the familiar bond’s linear estimate",
      "facts": "Annual CF 5,5,105,YTM 5%,P 100,D2,72324802937,C 10,20562419979;shock+100 bp,no options/default.|Annual CF 5,5,105,YTM 5%,P 100,D2.72324802937,C 10.20562419979;shock+100 bp,no options/default.",
      "answer": "Duration term−2,723248%;convexity term+0,051028%;second-order price 97,327780 so exact 97,326988. Nếu shock−100 bp,second-order 102,774276 so exact 102,775091. Cả hai vẫn có approximation error.|Duration term−2.723248%;convexity+0.051028%;second-order 97.327780 versus exact 97.326988. At−100 bp second-order 102.774276 versus exact 102.775091. Both retain approximation error."
    },
    {
      "id": "fi12-case-bump",
      "los": [
        1
      ],
      "title": "Một bộ giá model để kiểm tra mẫu số|Model prices to check the denominator",
      "facts": "Full P₀ = 100;Pminus 100,5015;Pplus 99,5015 khi own annual yield bump±10 bp;fixed CFs model,unrounded supplied prices.|Full P₀ = 100;Pminus 100.5015;Pplus 99.5015 under±10 bp own annual yield bumps;fixed-CF model,supplied unrounded prices.",
      "answer": "Numerator 0,003;h²P 0=0,0001;C 30. Duration central difference 5. Nếu nhầm 10 bp thành 0,01 thì C thành 0,3,sai 100 lần. Đây là local model prices,không mô phỏng một cụ thể traded bond.|Numerator 0.003;h²P 0=.0001;C 30. Central-difference duration 5. Misreading 10 bp as 0.01 gives C 0.3,a 100 fold error. These are local model prices,not a specified traded bond."
    },
    {
      "id": "fi12-case-portfolio",
      "los": [
        2,
        3
      ],
      "title": "Một triệu USD chịu shock chung|One million dollars under a common shock",
      "facts": "Long MV 600.000 USD,D2,C 6;MV 400.000,D 6,C 42. Compatible annual sensitivities,common own-yield+100 bp,fixed CFs,no flows/fees.|Long MV$600,000,D2,C 6;MV$400,000,D 6,C 42. Compatible annual sensitivities,common own-yield+100 bp,fixed CFs,no flows/fees.",
      "answer": "Weights 0,6/0,4;Dp 3,6,Cp 20,4. ΔV/V≈−3,6%+0,102%=−3,498%;currency≈−34.980,value 965.020. Đây là shock estimate,không annual realized return.|Weights 0.6/.4;Dp 3.6,Cp 20.4. ΔV/V≈−3.6%+.102%=−3.498%;currency≈−34,980,value 965,020. This is a shock estimate,not annual realized return."
    },
    {
      "id": "fi12-case-choice",
      "los": [
        3
      ],
      "title": "Hai danh mục duration giống nhau|Equal-duration portfolios",
      "facts": "Hai long portfolios cùng value 1 triệu USD,D3,6. A có C 20,4,B có C 18;common own-yield+100 bp,fixed CFs. Không giả equal credit/liquidity/yield ngoài phép comparison curvature này.|Two long portfolios each value$1 million,D3.6;A has C 20.4,B C 18;common own-yield+100 bp,fixed CFs. No assumption of equal credit/liquidity/yield beyond this curvature comparison.",
      "answer": "A estimate−3,498%,B−3,51%;A tốt hơn 120 USD trong second-order scenario. Chưa đủ chọn A đầu tư vì compensation,liquidity và key rates có thể khác; cùng D không nói phân bố curve exposures.|A estimates−3.498%,B−3.51%;A is 120 dollars better in this second-order scenario. This alone does not select A:compensation,liquidity and key rates may differ;equal D does not establish equal curve exposure."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi12-q01",
      "question": "D 5,C 30,annual yield+1%. Convexity adjustment theo percentage points?|D 5,C 30,annual yield+1%. Convexity adjustment in percentage points?",
      "options": [
        "0,15|0.15",
        "0,3|0.3",
        "15|15"
      ],
      "correct": 0,
      "explanation": "½×30×0,01 ²×100.|½×30×0.01 ²×100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi12-q02",
      "question": "Periodic convexity 17,777551,semiannual. Annual convexity gần nhất?|Periodic convexity 17.777551,semiannual. Closest annual convexity?",
      "options": [
        "4,444388|4.444388",
        "8,888776|8.888776",
        "17,777551|17.777551"
      ],
      "correct": 0,
      "explanation": "Chia m²=4.|Divide by m²=4.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi12-q03",
      "question": "P₀ = 100,Pminus 100,5015,Pplus 99,5015,annual bump 10 bp. Approx C?|P₀ = 100,Pminus 100.5015,Pplus 99.5015,annual bump 10 bp. Approx C?",
      "options": [
        "30|30",
        "0,3|0.3",
        "60|60"
      ],
      "correct": 0,
      "explanation": "0,003/(0,001 ²×100).|0.003/(0.001 ²×100).",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi12-q04",
      "question": "Positive fixed-CF option-free bond có yield convexity dấu gì?|Positive fixed-CF option-free bond:yield convexity sign?",
      "options": [
        "Dương|Positive",
        "Luôn âm|Always negative",
        "Luôn 0|Always 0"
      ],
      "correct": 0,
      "explanation": "Mỗi second derivative contribution dương.|Each second derivative contribution is positive.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi12-q05",
      "question": "C 30,full MV 2 triệu. Money convexity?|C 30,full MV 2 million. Money convexity?",
      "options": [
        "60.000.000|60,000,000",
        "30|30",
        "60.000|60,000"
      ],
      "correct": 0,
      "explanation": "C nhân full currency value.|C times full currency value.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi12-q06",
      "question": "5 bp phải nhập decimal nào trước bình phương?|Which decimal represents 5 bp before squaring?",
      "options": [
        "0,0005|0.0005",
        "0,005|0.005",
        "5|5"
      ],
      "correct": 0,
      "explanation": "1 bp=0,0001.|1 bp=0.0001.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi12-q07",
      "question": "D 5,C 30,Δy+1%. Approx percent price change?|D 5,C 30,Δy+1%. Approx percentage price change?",
      "options": [
        "−4,85%|−4.85%",
        "−5,15%|−5.15%",
        "+5,15%|+5.15%"
      ],
      "correct": 0,
      "explanation": "−5%+0,15%.|−5%+0.15%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi12-q08",
      "question": "D 5,C 30,Δy−1%. Approx percent price change?|D 5,C 30,Δy−1%. Approx percentage price change?",
      "options": [
        "5,15%|5.15%",
        "4,85%|4.85%",
        "−4,85%|−4.85%"
      ],
      "correct": 0,
      "explanation": "+5%+0,15%.|+5%+0.15%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi12-q09",
      "question": "D3,6,C 20,4,Δy+1%. Approx fractional change?|D3.6,C 20.4,Δy+1%. Approx fractional change?",
      "options": [
        "−0,03498|−0.03498",
        "−3,498|−3.498",
        "0,03498|0.03498"
      ],
      "correct": 0,
      "explanation": "−0,036+0,00102.|−0.036+0.00102.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi12-q10",
      "question": "Second-order estimate có exact cho mọi large shock?|Is second-order exact for every large shock?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu C positive|Yes if C positive"
      ],
      "correct": 0,
      "explanation": "Higher-order terms còn bị bỏ.|Higher-order terms remain omitted.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi12-q11",
      "question": "Positive C,shock âm thì convexity contribution?|Positive C,negative shock. Convexity contribution?",
      "options": [
        "Dương do squared shock|Positive from squared shock",
        "Âm vì shock âm|Negative because shock is negative",
        "Luôn 0|Always 0"
      ],
      "correct": 0,
      "explanation": "Square shock trước nhân C.|Square shock before multiplying C.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi12-q12",
      "question": "Approx value 965.020 từ initial 1 triệu trong instantaneous shock. Có phải realized yearly return?|Approx value 965,020 from initial 1 million under an instantaneous shock. Realized yearly return?",
      "options": [
        "Không,đây là price scenario estimate|No,a price-scenario estimate",
        "Có,luôn|Yes,always",
        "Có nếu không fees|Yes without fees"
      ],
      "correct": 0,
      "explanation": "Horizon/reinvestment/cash chưa được mô hình hóa.|Horizon,reinvestment and cash are not modeled.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi12-q13",
      "question": "MV 600 k/400 k,D2/6. Portfolio D?|MV 600 k/400 k,D2/6. Portfolio D?",
      "options": [
        "3,6|3.6",
        "4|4",
        "8|8"
      ],
      "correct": 0,
      "explanation": "0,6×2+0,4×6.|0.6×2+0.4×6.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi12-q14",
      "question": "MV 600 k/400 k,C 6/42. Portfolio C?|MV 600 k/400 k,C 6/42. Portfolio C?",
      "options": [
        "20,4|20.4",
        "24|24",
        "48|48"
      ],
      "correct": 0,
      "explanation": "0,6×6+0,4×42.|0.6×6+0.4×42.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi12-q15",
      "question": "Cùng value 1 triệu,D3,6,A C 20,4,B C 18. Δy+1%. Advantage A theo second-order currency?|Equal value 1 million,D3.6,A C 20.4,B C 18,Δy+1%. Second-order currency advantage A?",
      "options": [
        "120|120",
        "1.200|1,200",
        "24.000|24,000"
      ],
      "correct": 0,
      "explanation": "½×(20,4−18)×0,01 ²×1 triệu.|½×(20.4−18)×0.01 ²×1 million.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi12-q16",
      "question": "Weights aggregate risk long-only nên dùng gì?|Which weights aggregate long-only risk?",
      "options": [
        "Full market values|Full market values",
        "Face bất kể prices|Face regardless of prices",
        "Số lượng bond lines|Count of bond lines"
      ],
      "correct": 0,
      "explanation": "Currency derivative scale theo MV.|Currency derivatives scale with MV.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi12-q17",
      "question": "Hai portfolios cùng D có chắc hedge twist giống nhau?|Do equal-D portfolios necessarily hedge twists equally?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu long-only|Yes if long-only"
      ],
      "correct": 0,
      "explanation": "Node exposure có thể khác.|Node exposure may differ.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi12-q18",
      "question": "Cao convexity có tự guarantee outperform mọi curve move?|Does greater convexity guarantee outperformance under every curve move?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu cùng D|Yes if equal D"
      ],
      "correct": 0,
      "explanation": "Costs,compensation và key rates vẫn quan trọng.|Costs,compensation and key rates still matter.",
      "type": "application"
    }
  ],
  "recall": "Vì sao thêm convexity vẫn chưa đo đủ mọi portfolio risk?|Why is adding convexity still insufficient for every portfolio risk?",
  "recallAnswer": "Second-order common-yield approximation không mô tả đầy đủ nonparallel curve,spread,credit,option,FX hay liquidity risks.|A second-order common-yield approximation does not fully describe nonparallel curves,spreads,credit,options,FX or liquidity."
});})();
