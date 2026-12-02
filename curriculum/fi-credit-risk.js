/* Original bilingual instruction and fictional cases. CFA2027 LevelI. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-credit-risk",
  "batch": 63,
  "pdfPage": 21,
  "moduleTitle": "Credit Risk",
  "title": "Credit risk, expected loss và credit rating|Credit Risk",
  "lead": "Credit risk gồm khả năng không trả đầy đủ đúng hạn và mức mất khi điều đó xảy ra. Phân biệt xác suất, mức tổn thất, rating và market spread sẽ giúp bạn không nhầm một coupon cao với một khoản đầu tư an toàn.|Credit risk combines failure to pay fully on time with loss when failure occurs. Separate probability,severity,ratings and market spreads rather than mistake a high coupon for safety.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/credit-risk"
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
    "Giải thích credit risk,PD và LGD.|Explain credit risk,PD and LGD.",
    "Giải thích ứng dụng và giới hạn của credit ratings.|Explain credit-rating uses and limitations.",
    "Phân tích macro,market và issuer drivers của yield spreads.|Analyze macro,market and issuer drivers of yield spreads."
  ],
  "losLinks": [
    [
      [
        "fi14-credit",
        "fi14-pd",
        "fi14-lgd",
        "fi14-ead",
        "fi14-el",
        "fi14-recovery"
      ],
      [
        "fi14-lgd-formula",
        "fi14-el-formula",
        "fi14-portfolio-el"
      ]
    ],
    [
      [
        "fi14-rating",
        "fi14-migration",
        "fi14-issue"
      ],
      []
    ],
    [
      [
        "fi14-spread",
        "fi14-liquidity"
      ],
      [
        "fi14-spread-formula",
        "fi14-price-change",
        "fi14-execution"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi14-credit-section",
      "title": "1. Credit loss không chỉ là bankruptcy headline|1. Credit loss is more than a bankruptcy headline",
      "text": "Credit risk là khả năng economic loss do bên nợ không trả đầy đủ đúng hạn. Missed payment,restructuring hoặc distressed exchange có thể liên quan default theo định nghĩa rating/contract; không tự gán cùng event definition cho mọi agency hoặc covenant. Loss có thể xuất hiện trước actual default khi market đòi spread cao và price giảm. Phân biệt payment default,technical covenant breach và rating downgrade:chúng liên quan nhưng không là cùng một sự kiện. Bắt đầu từ issuer pháp lý,claim,currency,dates và source of repayment.|Credit risk concerns economic loss from incomplete or late payment. Missed payments,restructuring or distressed exchanges may constitute default under relevant rating/contract definitions,which are not universal. Loss can precede default when required spreads rise and prices fall. Payment default,covenant breach and downgrade are related but distinct. Start with the legal issuer,claim,currency,dates and repayment resources."
    },
    {
      "los": [
        1
      ],
      "id": "fi14-pd-section",
      "title": "2. PD phải có horizon và conditioning|2. PD needs a horizon and conditioning",
      "text": "Probability of default đo khả năng xảy ra default trong một horizon đã xác định,conditional trên thông tin/model đang dùng. One-year PD không tự là lifetime PD; không cộng ba annual PD 2% thành đúng 6% khi có survival conditioning. Rating-based historical average PD không tự là forecast cho một issuer hiện tại hoặc risk-neutral PD implied từ pricing. Khi stress macro thay,PD forecast có thể thay trước rating action. Ghi default definition,horizon,sample/model và thời điểm dữ liệu trước so hai PDs.|PD measures default over a stated horizon conditional on the information/model used. One-year is not lifetime PD; three annual 2% probabilities do not automatically sum to exactly 6% under survival conditioning. Historical rating averages are not automatically an issuer forecast or pricing-implied risk-neutral PD. PD may change before a rating action. Record definition,horizon,sample/model and data date before comparing probabilities."
    },
    {
      "los": [
        1
      ],
      "id": "fi14-recovery",
      "title": "3. LGD,recovery và giá trị thời gian|3. LGD,recovery and timing",
      "text": "Loss given default là severity conditional on default,theo exposure basis đã chọn. Nếu recovery rate là phần cùng EAD thu lại theo convention nhất quán,LGD bằng 1−RR. Recovery có thể chậm,có legal/workout costs và nhận bằng securities thay cash;nominal 40 nhận sau nhiều năm không cùng economic recovery với 40 nhận ngay. Security,seniority,guarantor và asset quality ảnh hưởng recovery nhưng không guarantee full payment. Đừng lấy cổ phiếu giảm 60% làm LGD 60% cho senior bond:claim khác và event basis khác.|LGD is loss severity conditional on default under a chosen exposure basis. With recovery measured on the same EAD/convention,LGD is 1−RR. Recovery can be delayed,costly or paid in securities;40 currency units received years later differ economically from 40 now. Collateral,priority,guarantees and assets affect recovery without guaranteeing full payment. A 60% equity drawdown is not automatically 60% senior-bond LGD."
    },
    {
      "los": [
        1
      ],
      "id": "fi14-el-section",
      "title": "4. Expected loss khác worst loss và capital buffer|4. Expected loss differs from worst loss and capital buffers",
      "text": "Trong bài đơn giản,EAD cố định và LGD là expected fraction conditional on default cùng horizon,EL currency bằng PD×LGD×EAD. LGD có thể ngẫu nhiên:fixed EAD vẫn dùng expected LGD conditional on default. Nếu EAD cũng ngẫu nhiên,phải dùng conditional mean của tích EAD×LGD;không nhân arbitrary unconditional averages. Expected loss là average outcome qua scenarios,không khoản chắc sẽ mất từng năm. Hai portfolios cùng EL có thể khác tail risk vì defaults/recoveries co-move trong recession. Diversification có thể giảm idiosyncratic dispersion nhưng không xóa systemic default/recovery risk. Accounting provision hoặc regulatory capital còn phụ thuộc rules riêng,không tự đồng nhất với một EL minh họa.|With fixed EAD and expected conditional-default LGD on the same horizon,simple currency EL is PD×LGD×EAD. Random LGD is already accommodated by conditional expected LGD with fixed EAD. If EAD is random,use the conditional mean of EAD×LGD rather than arbitrary unconditional products. EL is a scenario average,not a certain yearly loss. Equal-EL portfolios can have different tails because defaults/recoveries co-move in recessions. Diversification does not erase systemic risk. Accounting provisions and regulatory capital follow additional rules,not this simple illustration alone."
    },
    {
      "los": [
        2
      ],
      "id": "fi14-ratings",
      "title": "5. Rating dùng làm gì?|5. What are ratings used for?",
      "text": "Credit ratings là agency opinions về relative creditworthiness theo scale/methodology của họ. Dùng chúng làm common language,screening,mandate eligibility và input cho analysis,không là buy/sell recommendation hoặc price target. Investment grade thường bắt đầu Baa3 của Moody’s,BBB− của S&P/Fitch theo long-term scales;HY ở dưới thresholds này. Scales,time horizons và recovery treatment cần đọc cụ thể. Không gán mỗi letter một PD chính xác mọi issuer,year hay agency;rating cao cũng không guarantee không default.|Ratings are agency opinions of relative creditworthiness under their scales/methodologies. They support common language,screening,mandate eligibility and analysis,not buy/sell recommendations or price targets. Long-term IG commonly begins at Moody’s Baa3 and S&P/Fitch BBB−,with HY below. Inspect horizons/scales/recovery treatment. Letters do not assign one exact PD for every issuer,year or agency and high ratings do not guarantee no default."
    },
    {
      "los": [
        2
      ],
      "id": "fi14-issue-rating",
      "title": "6. Issuer rating khác issue rating|6. Issuer versus issue ratings",
      "text": "Issuer-level view không thay instrument-level claim. Hai bonds cùng issuer có thể khác seniority,collateral,guarantees và recovery,đưa tới issue rating khác theo agency framework. Notching là adjustment relative to a reference rating;không một universal số notches cho mọi secured bond. Parent/subsidiary và structural subordination cũng cần map đúng. Khi so rating với market price,hãy chắc rating áp đúng issue,currency và date,không lấy tên tập đoàn thay legal obligor.|Issuer-level views do not replace claim-level analysis. Debt from one issuer can differ in priority,collateral,guarantees and recovery,resulting in issue-rating differences under agency rules. Notching adjusts relative to a reference rating rather than prescribing universal secured-debt increments. Map parent/subsidiary claims and structural subordination. Match issue,currency and date rather than use the group name as legal obligor."
    },
    {
      "los": [
        2
      ],
      "id": "fi14-rating-limits",
      "title": "7. Migration,watch và khoảng trống của opinions|7. Migration,watches and opinion limits",
      "text": "Upgrade/downgrade là rating migration;outlook hoặc watch biểu thị agency view theo định nghĩa riêng,không chắc sẽ xảy ra action. Rating action có thể lag traded prices hoặc miss risks khi dữ liệu thiếu,model sai hoặc events mới. Conflicts và incentive structures cần xét cùng governance/disclosure,không suy mọi rating sai hoặc độc lập hoàn hảo. Credit analyst phải theo cash flows,maturity wall,covenants và stress ngay cả khi rating chưa đổi. Threshold downgrade có thể gây forced selling theo mandate,index hoặc capital rules,mức tác động tùy điều kiện.|Up/down ratings are migration;outlooks/watches have agency-specific meanings and do not guarantee action. Ratings may lag prices or miss risks from missing data,models or events. Assess incentives/conflicts and governance without assuming all opinions are wrong or perfectly independent. Monitor cash,maturities,covenants and stress before rating changes. Threshold downgrades may trigger mandate,index or capital-related selling under applicable terms."
    },
    {
      "los": [
        3
      ],
      "id": "fi14-macro",
      "title": "8. Macro và market channels tới spread|8. Macro and market channels into spreads",
      "text": "Recession có thể làm revenues/cash giảm và default forecasts tăng;inflation/rates tăng có thể siết margins,debt service và refinancing. Risk appetite,liquidity,funding và investor flows cũng đổi required spreads dù expected loss estimate chưa đổi nhiều. Flight to quality có thể làm benchmark yields giảm trong khi corporate spreads rộng hơn. Tách benchmark yield move và spread move trước suy own-yield price effect;không mặc định mọi recession làm mọi issuer cùng mức risk. Currency mismatch,industry cyclicality và maturity cấu trúc tạo khác biệt.|Recessions can weaken cash and increase default forecasts;inflation/rates can pressure margins,debt service and refinancing. Risk appetite,liquidity,funding and flows can move spreads even with little expected-loss change. Flights to quality may lower benchmark yields while corporate spreads widen. Separate benchmark and spread moves before inferring own-yield price effects. Industry,currency mismatches and maturities make issuers respond differently."
    },
    {
      "los": [
        3
      ],
      "id": "fi14-issuer",
      "title": "9. Issuer drivers và price sensitivity|9. Issuer drivers and price sensitivity",
      "text": "Leverage,cash generation,profitability,liquidity,covenants,governance,event risk và funding access ảnh hưởng credit view. Acquisition funded bằng debt hoặc dividend recap có thể làm risk đổi nhanh;cash buffer cao không thay sustainable cash flows. Cùng spread move,bond duration cao thường có price effect lớn hơn trong fixed-CF local model. Nếu yield decomposition y=benchmark+spread hợp lệ cùng basis,benchmark−50 bp và spread+100 bp cho total yield+50 bp;D 4 cho estimate−2%,không phải gain vì government rates giảm.|Leverage,cash,profitability,liquidity,covenants,governance,events and funding affect credit. Debt-funded acquisitions or distributions can change risk quickly;cash buffers do not replace sustainable cash generation. The same spread move usually has greater price impact at higher duration under a fixed-CF local model. With a consistent y=benchmark+spread decomposition,benchmark−50 bp and spread+100 bp mean total+50 bp;D 4 estimates−2%,not a gain merely because government rates fell."
    },
    {
      "los": [
        3
      ],
      "id": "fi14-liquidity",
      "title": "10. Spread không là PD và mid không là executable price|10. Spread is not PD;mid is not execution",
      "text": "Quoted spread có thể gồm default/recovery compensation,risk premia,liquidity,tax và options;không đọc 250 bp thành PD 2,5% hoặc guaranteed excess return. Bid/ask spread là price execution gap,khác yield spread. Buyer thường pay ask,seller nhận bid cho đúng size/date. Mid chỉ reference;wide bid/ask có thể tăng cost và uncertainty của credit marks. Trong một risk report,ghi issue,date,clean/full,bid/ask,size,benchmark và yield convention;những chi tiết này quyết định phép so sánh có ý nghĩa không.|Quoted spreads can include default/recovery compensation,risk premia,liquidity,taxes and options;250 bp is not 2.5% PD or guaranteed excess return. Bid/ask is an execution-price gap,not a yield spread. Buyers normally pay ask and sellers receive bid for the stated size/date. Mid is a reference;wide quotes add costs and mark uncertainty. Record issue,date,clean/full,size,benchmark and yield convention."
    }
  ],
  "concepts": [
    {
      "id": "fi14-credit",
      "title": "Credit risk|Credit risk",
      "preview": "Rủi ro trả thiếu hoặc trễ và economic loss.|Incomplete/late payment and economic-loss risk.",
      "text": "Phân biệt default,migration và covenant breach. Không chỉ bankruptcy headline.|Separate default,migration and covenant breaches. Not only bankruptcy headlines.",
      "example": "Spread rộng trước khi missed payment.|Spreads can widen before missed payments.",
      "aliases": [
        "credit risk"
      ],
      "related": []
    },
    {
      "id": "fi14-pd",
      "title": "Probability of default|Probability of default",
      "preview": "Xác suất trên horizon xác định.|Probability over a defined horizon.",
      "text": "Default definition và conditioning phải rõ. Historical average không tự là forecast.|Define default and conditioning. Historical averages are not automatically forecasts.",
      "example": "PD một năm 2% không là lifetime 2%.|2% one-year PD is not 2% lifetime PD.",
      "aliases": [
        "probability of default",
        "PD"
      ],
      "related": []
    },
    {
      "id": "fi14-lgd",
      "title": "Loss given default|Loss given default",
      "preview": "Severity conditional on default.|Severity conditional on default.",
      "text": "Cùng recovery/EAD basis thì 1−RR. Có thể cần time/cost adjustment.|1−RR on a consistent recovery/EAD basis. Timing/cost adjustments may matter.",
      "example": "RR 40% cho LGD 60%.|RR 40% gives LGD 60%.",
      "aliases": [
        "loss given default",
        "LGD"
      ],
      "related": []
    },
    {
      "id": "fi14-ead",
      "title": "Exposure at default|Exposure at default",
      "preview": "Exposure tại event theo model.|Exposure at the event under the model.",
      "text": "Không luôn bằng current drawn balance hoặc face. Bài dùng fixed EAD khi tính simple EL.|Not always current drawn balance or face. Simple EL examples use fixed EAD.",
      "example": "Committed facility có thể draw thêm trước default.|Facilities may draw further before default.",
      "aliases": [
        "exposure at default",
        "EAD"
      ],
      "related": []
    },
    {
      "id": "fi14-el",
      "title": "Expected loss|Expected loss",
      "preview": "Average loss qua scenarios.|Average loss across scenarios.",
      "text": "Fixed EAD và conditional expected LGD cho simple product. Không guaranteed yearly loss hay worst loss.|Fixed EAD and conditional expected LGD support the simple product. Neither certain yearly loss nor worst loss.",
      "example": "2%×60%×1 triệu=12.000.|2%×60%×1 million=12,000.",
      "aliases": [
        "expected loss"
      ],
      "related": []
    },
    {
      "id": "fi14-rating",
      "title": "Credit rating|Credit rating",
      "preview": "Agency opinion,không recommendation.|Agency opinion,not a recommendation.",
      "text": "Đọc scale,date và methodology. Không exact universal PD.|Read scale,date and methodology. Not an exact universal PD.",
      "example": "IG thường BBB−/Baa3 trở lên.|IG commonly BBB−/Baa3 or above.",
      "aliases": [
        "credit rating",
        "credit ratings"
      ],
      "related": []
    },
    {
      "id": "fi14-migration",
      "title": "Rating migration|Rating migration",
      "preview": "Credit category thay đổi.|Credit category changes.",
      "text": "Outlook/watch không là guaranteed downgrade. Không thay ongoing analysis.|Outlooks/watches are not guaranteed downgrades. Not a substitute for ongoing analysis.",
      "example": "Market có thể reprice trước action.|Markets may reprice before action.",
      "aliases": [
        "rating migration",
        "downgrade"
      ],
      "related": []
    },
    {
      "id": "fi14-issue",
      "title": "Issue rating và notching|Issue rating and notching",
      "preview": "Claim-specific view so issuer reference.|Claim-specific view relative to issuer reference.",
      "text": "Priority/security/guarantee ảnh hưởng. Không universal secured notch rule.|Priority,security and guarantees matter. No universal secured-notch rule.",
      "example": "Cùng issuer có issue ratings khác.|One issuer can have different issue ratings.",
      "aliases": [
        "issue rating",
        "notching"
      ],
      "related": []
    },
    {
      "id": "fi14-spread",
      "title": "Credit spread drivers|Credit spread drivers",
      "preview": "Macro,market và issuer channels.|Macro,market and issuer channels.",
      "text": "Spread không pure expected loss. Không đồng nhất PD và spread.|Spreads are not pure expected loss. Do not equate PD and spread.",
      "example": "Benchmark giảm,spread tăng vẫn có price loss.|Lower benchmark plus wider spread can still lose price.",
      "aliases": [
        "credit spread",
        "yield spreads"
      ],
      "related": []
    },
    {
      "id": "fi14-liquidity",
      "title": "Liquidity và execution|Liquidity and execution",
      "preview": "Mid và executable quotes khác nhau.|Mid differs from executable quotes.",
      "text": "Size,side,date và costs quan trọng. Không price points thành yield bp tùy ý.|Size,side,date and costs matter. Do not arbitrarily convert price points to yield bp.",
      "example": "Bid 99,ask 100 cho roundtrip 1 trên 100.|Bid 99,ask 100 gives 1 per 100 roundtrip.",
      "aliases": [
        "bid/ask",
        "liquidity premium"
      ],
      "related": []
    },
    {
      "id": "fi14-recovery",
      "title": "Recovery rate|Recovery rate",
      "preview": "Phần exposure thu hồi theo convention.|Exposure fraction recovered under the convention.",
      "text": "Đo recovery conditional on default trên cùng exposure basis,net/gross costs và timing đã định. Không bằng LGD;với basis nhất quán LGD=1−RR.|Recovery conditional on default uses a stated exposure basis,cost treatment and timing. It is not LGD;on consistent bases LGD=1−RR.",
      "example": "Recovery40% và LGD60% cùng basis cộng thành100%.|Recovery40% and LGD60% on matching bases sum to100%.",
      "aliases": [
        "recovery rate"
      ],
      "related": [
        "fi14-lgd"
      ]
    }
  ],
  "formulas": [
    {
      "id": "fi14-lgd-formula",
      "name": "LGD từ recovery cùng basis|LGD from consistent recovery",
      "eq": "LGD=1−RR",
      "vars": "RR: expected recovery fraction conditional on default trên EAD basis đã nêu;LGD: expected lost fraction cùng basis/horizon.|RR:expected conditional-default recovery fraction on stated EAD basis;LGD:expected lost fraction on matching basis/horizon.",
      "example": "RR 40% →LGD 60%.|RR 40% →LGD 60%.",
      "trap": "Recovery timing và costs phải nhất quán.|Recovery timing/costs must be consistent."
    },
    {
      "id": "fi14-el-formula",
      "name": "Simple expected loss currency|Simple currency expected loss",
      "eq": "EL=PD×LGD×EAD",
      "vars": "PD: probability cùng horizon;LGD: expected loss fraction conditional on default;EAD: fixed currency exposure;EL: expected currency loss. Không dùng arbitrary unconditional severity averages.|PD:matching-horizon default probability;LGD:expected conditional-default loss fraction;EAD:fixed currency exposure;EL:expected currency loss,not arbitrary unconditional severity averages.",
      "example": "2%×60%×1 triệu=12.000.|2%×60%×1 million=12,000.",
      "trap": "EAD cố định cho phép LGD ngẫu nhiên nếu dùng expected LGD conditional on default. Với EAD ngẫu nhiên cần conditional mean của tích EAD×LGD,không tùy ý nhân riêng các averages.|Fixed EAD permits random LGD when LGD means expected severity conditional on default. Random EAD requires the conditional mean of EAD×LGD,not arbitrary products of separate averages."
    },
    {
      "id": "fi14-portfolio-el",
      "name": "Tổng expected loss|Total expected loss",
      "eq": "EL_p=ΣEL_i",
      "vars": "EL_i: expected currency loss khoản i cùng horizon/currency;EL_p: portfolio mean loss. Linearity of expectation,không đòi defaults independent.|EL_i:expected currency loss of exposure i,same horizon/currency;EL_p:portfolio mean;linearity does not require independent defaults.",
      "example": "100 loans,mỗi EAD 10.000,PD 2%,LGD 60% →12.000.|100 loans each EAD 10,000,PD 2%,LGD 60% →12,000.",
      "trap": "Independence ảnh hưởng distribution/tail,chưa làm sum mean sai.|Dependence changes tails,not linear summation of means."
    },
    {
      "id": "fi14-spread-formula",
      "name": "Spread bằng basis points|Spread in basis points",
      "eq": "s_bp=(y_b−y_ref)×10000",
      "vars": "y_b,y_ref: decimal yields cùng currency,maturity,convention/date; s_bp:bps. Benchmark definition cần nêu.|y_b,y_ref:decimal yields with matching currency,maturity,convention/date;s_bp:bps;state benchmark.",
      "example": "6%−4%=200 bp.|6%−4%=200 bp.",
      "trap": "Không suy PD 200 bp.|Do not infer PD from 200 bp."
    },
    {
      "id": "fi14-price-change",
      "name": "Price effect của yield decomposition|Price effect under a yield decomposition",
      "eq": "frac(ΔP;P₀)≈−D×(Δb+Δs)",
      "vars": "D: annual modified duration;Δb:benchmark decimal change;Δs:consistent yield-spread decimal change;P₀:full price. Assumed own y=b+s,fixed CF,local first order.|D:annual modified duration;Δb:decimal benchmark change;Δs:consistent decimal spread change;P₀:full price;assume own y=b+s,fixed CFs,local first order.",
      "example": "D 4,Δb−0,005,Δs+0,01 →−2%.|D 4,Δb−.005,Δs+.01 →−2%.",
      "trap": "Z/OAS và YTM spreads không tự cộng cùng cách.|Z/OAS and YTM spreads are not automatically interchangeable."
    },
    {
      "id": "fi14-execution",
      "name": "Roundtrip quoted spread currency|Roundtrip quoted-spread cash",
      "eq": "Cost=frac(F×(Ask−Bid);100)",
      "vars": "F:face currency;Ask,Bid:executable per 100 quotes cùng size/date/settlement;Cost:unchanged-quote roundtrip gap,không fees/AI changes.|F:currency face;Ask,Bid:executable per 100 quotes,same size/date/settlement;Cost:unchanged-quote roundtrip gap before fees/AI changes.",
      "example": "Face 1 triệu,bid 99,ask 100 →10.000.|Face 1 million,bid 99,ask 100 →10,000.",
      "trap": "Mid không là guaranteed execution.|Mid is not guaranteed execution."
    }
  ],
  "examples": [
    {
      "id": "fi14-case-el",
      "los": [
        1
      ],
      "title": "Expected loss 12.000 không là invoice năm sau|Expected loss 12,000 is not next year’s invoice",
      "facts": "Fixed EAD 1 triệu USD,one-year PD 2%,expected conditional LGD 60%. Default payment outcome simplified:loss 600 k nếu default,0 nếu không default;không discount hoặc other loss modes.|Fixed EAD$1 million,one-year PD 2%,expected conditional LGD 60%. Simplified loss 600 k if default,0 otherwise;no discounting or other loss modes.",
      "answer": "Mean loss 12.000 nhưng scenario thực là 0 hoặc 600.000 trong model này. Thay default probability bằng 3% cho mean 18.000;giữ exposure và LGD. EL không cho biết một issuer chắc mất 12.000,hay đủ capital chống mọi tail.|Mean 12,000,but this model’s realized scenario is 0 or 600,000. PD 3% instead gives 18,000 at unchanged exposure/LGD. EL does not mean a certain 12,000 loss or sufficient capital for every tail."
    },
    {
      "id": "fi14-case-rating",
      "los": [
        2
      ],
      "title": "Rating chưa đổi nhưng analyst phải hành động|Rating unchanged,but analysis must update",
      "facts": "Issuer rating IG chưa đổi. Operating cash giảm,maturity lớn tới trong 6 tháng,backup line chưa committed. Hai issues:senior unsecured và subordinated không guarantee mới. Không đủ data để assign rating/PD mới.|IG issuer rating unchanged;operating cash weakens,a large maturity arrives in 6 months,backup is uncommitted. Two issues:senior unsecured and subordinated,with no new guarantee. Insufficient inputs for a new rating/PD.",
      "answer": "Cập nhật liquidity/refinancing stress,contract rights và source data trước đầu tư. Không chờ agency để nhận risk;không tự gọi cả hai issues cùng recovery. Credit action cần thêm facts,không invent rating/PD chỉ từ headline.|Update liquidity/refinancing stress,contracts and evidence. Do not wait for agency action or assume equal recovery for both claims. More facts are needed;do not invent a new rating/PD from headlines."
    },
    {
      "id": "fi14-case-spread",
      "los": [
        3
      ],
      "title": "Government yields giảm nhưng credit price vẫn mất|Government yields fall but credit price loses",
      "facts": "Assume annual own yield=b+s,cùng basis,date,plain fixed CF;D 4,full position 1 triệu USD. Benchmark−50 bp,spread+100 bp;local first order,no fees/carry/convexity.|Assume annual own yield=b+s,same basis/date,plain fixed CF,D 4,full position$1 million. Benchmark−50 bp,spread+100 bp;local first order,no fees/carry/convexity.",
      "answer": "Net yield+50 bp;fractional price estimate−2%,currency−20.000. Đây là mark-to-market scenario,không expected default loss 20.000 hoặc guaranteed realized loss. Spread component có cả liquidity/risk premia.|Net yield+50 bp;price estimate−2%,currency−20,000. This is mark-to-market,not 20,000 expected default loss or a guaranteed realized loss. Spread can include liquidity/risk premia."
    },
    {
      "id": "fi14-case-execution",
      "los": [
        3
      ],
      "title": "Mid tốt không có nghĩa cash execution tốt|A favorable mid is not a favorable cash execution",
      "facts": "Dealer executable per 100 bid 99,ask 100 cho face 1 triệu USD,AI 0,no fees,quote không đổi. Một portfolio mark dùng midpoint 99,5.|Dealer executable per 100 bid 99,ask 100 for face$1 million,AI 0,no fees,unchanged quote;portfolio mark uses mid 99.5.",
      "answer": "Buyer pays 1.000.000,seller receives 990.000;roundtrip gap 10.000. One-way so mid 5.000 mỗi phía. Chênh price 1 point không tự là 100 bp yield spread;yield cần CF schedule.|Buyer pays 1,000,000,seller receives 990,000;roundtrip gap 10,000,one-way versus mid 5,000 each side. One price point is not automatically 100 bp yield spread;yield needs a CF schedule."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi14-q01",
      "question": "Recovery rate 40% cùng EAD basis. LGD?|Recovery 40% on the same EAD basis. LGD?",
      "options": [
        "60%|60%",
        "40%|40%",
        "140%|140%"
      ],
      "correct": 0,
      "explanation": "1−RR.|1−RR.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi14-q02",
      "question": "Ứng dụng:fixed EAD 1 triệu,one-year PD 2%,conditional LGD 60%. EL?|Enrichment:fixed EAD 1 million,one-year PD 2%,conditional LGD 60%. EL?",
      "options": [
        "12.000|12,000",
        "20.000|20,000",
        "600.000|600,000"
      ],
      "correct": 0,
      "explanation": "Mean product dưới assumptions đã cho.|Mean product under stated assumptions.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi14-q03",
      "question": "Ứng dụng:100 loans,each fixed EAD 10.000,PD 2%,LGD 60%,same horizon/currency. Total EL?|Enrichment:100 loans,each fixed EAD 10,000,PD 2%,LGD 60%,same horizon/currency. Total EL?",
      "options": [
        "12.000|12,000",
        "120|120",
        "1.200.000|1,200,000"
      ],
      "correct": 0,
      "explanation": "Mỗi mean 120,nhân 100.|Each mean 120 times 100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi14-q04",
      "question": "One-year PD có tự bằng lifetime PD?|Is one-year PD automatically lifetime PD?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu same issuer|Yes for the same issuer"
      ],
      "correct": 0,
      "explanation": "Horizon và conditioning khác.|Horizon and conditioning differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi14-q05",
      "question": "Hai portfolios cùng EL có chắc cùng tail loss?|Does equal EL guarantee equal tail loss?",
      "options": [
        "Không;dependence và severity distribution ảnh hưởng|No;dependence and severity distributions matter",
        "Có|Yes",
        "Có nếu cùng số loans|Yes with equal loan counts"
      ],
      "correct": 0,
      "explanation": "Mean không định nghĩa cả distribution.|A mean does not determine a distribution.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi14-q06",
      "question": "Recovery 40 nhận ngay và 40 nhận sau 5 năm có tự cùng economic value?|Do recovery 40 now and 40 in 5 years automatically have equal economic value?",
      "options": [
        "Không;timing/costs/discounting cần xét|No;timing,costs and discounting matter",
        "Có|Yes",
        "Có nếu same face|Yes with equal face"
      ],
      "correct": 0,
      "explanation": "Nominal cash khác economic PV.|Nominal cash differs from economic PV.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q07",
      "question": "Rating chủ yếu là gì?|What is a rating principally?",
      "options": [
        "Opinion về creditworthiness|A creditworthiness opinion",
        "Buy recommendation|A buy recommendation",
        "Guaranteed return|A guaranteed return"
      ],
      "correct": 0,
      "explanation": "Không thay investment valuation.|Not a substitute for investment valuation.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q08",
      "question": "Cùng issuer,secured và subordinated issues có tự cùng rating?|Must secured/subordinated issues of one issuer have the same rating?",
      "options": [
        "Không;claim terms/recovery khác|No;claim terms/recovery differ",
        "Có|Yes",
        "Có nếu cùng currency|Yes in one currency"
      ],
      "correct": 0,
      "explanation": "Issue-specific analysis cần thiết.|Issue-specific analysis matters.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q09",
      "question": "Rating unchanged nhưng refinancing risk tăng. Analyst nên?|Rating unchanged but refinancing risk rises. What should the analyst do?",
      "options": [
        "Cập nhật cash/contract stress và evidence|Update cash/contract stress and evidence",
        "Chờ downgrade mới đọc|Wait for downgrade",
        "Gán ngay PD 100%|Immediately assign PD 100%"
      ],
      "correct": 0,
      "explanation": "Neither ignore nor invent precision.|Neither ignore nor invent precision.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q10",
      "question": "Watch/outlook có guarantee rating action?|Does a watch/outlook guarantee an action?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu issuer lớn|Yes for large issuers"
      ],
      "correct": 0,
      "explanation": "Theo agency definitions và uncertainty.|Agency definitions and uncertainty matter.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q11",
      "question": "Credit ratings có thể lag traded spread không?|Can ratings lag traded spreads?",
      "options": [
        "Có|Yes",
        "Không|No",
        "Chỉ nếu không có coupon|Only without coupons"
      ],
      "correct": 0,
      "explanation": "Market repricing có thể trước action.|Markets may reprice before action.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi14-q12",
      "question": "IG rating có loại default risk bằng 0?|Does IG make default risk zero?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu niêm yết|Yes if listed"
      ],
      "correct": 0,
      "explanation": "Category không guarantee.|A category is not a guarantee.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi14-q13",
      "question": "Spread 250 bp có suy ngay PD 2,5%?|Does 250 bp directly imply PD 2.5%?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu cùng maturity|Yes with matching maturity"
      ],
      "correct": 0,
      "explanation": "Recovery,risk premia/liquidity và model ảnh hưởng.|Recovery,premia,liquidity and models matter.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi14-q14",
      "question": "Spread có thể rộng dù EL estimate không đổi nhiều vì đâu?|Why can spreads widen with little EL-estimate change?",
      "options": [
        "Liquidity/risk appetite/funding/flows|Liquidity,risk appetite,funding and flows",
        "Coupon tự default|Coupon automatically defaults",
        "Không thể xảy ra|Impossible"
      ],
      "correct": 0,
      "explanation": "Expected loss không là mọi compensation.|Expected loss is not all compensation.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi14-q15",
      "question": "Yield 6%,matched benchmark 4%,same basis. Spread bp?|Yield 6%,matched benchmark 4%,same basis. Spread bp?",
      "options": [
        "200|200",
        "2|2",
        "20|20"
      ],
      "correct": 0,
      "explanation": "Decimal difference×10000.|Decimal difference×10000.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi14-q16",
      "question": "Assume y=b+s,fixed CF,D 4. Benchmark−50 bp,spread+100 bp. First-order percent price change?|Assume y=b+s,fixed CF,D 4. Benchmark−50 bp,spread+100 bp. First-order percentage price change?",
      "options": [
        "−2%|−2%",
        "+2%|+2%",
        "−4%|−4%"
      ],
      "correct": 0,
      "explanation": "Net yield+0,005.|Net yield+.005.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi14-q17",
      "question": "Mid price có guarantee buy/sell execution?|Does mid guarantee buy/sell execution?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu issuer IG|Yes for IG issuers"
      ],
      "correct": 0,
      "explanation": "Size,side và executable quotes cần kiểm tra.|Check size,side and executable quotes.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi14-q18",
      "question": "Face 1 triệu,bid 99,ask 100 per 100,AI 0,no fees,unchanged quotes. Roundtrip gap?|Face 1 million,bid 99,ask 100 per 100,AI 0,no fees,unchanged quotes. Roundtrip gap?",
      "options": [
        "10.000|10,000",
        "5.000|5,000",
        "1.000|1,000"
      ],
      "correct": 0,
      "explanation": "Face×1/100.|Face×1/100.",
      "type": "numerical"
    }
  ],
  "recall": "Bạn cần biết gì trước khi gọi một spread cao là hấp dẫn?|What must be known before calling a high spread attractive?",
  "recallAnswer": "Claim,PD/LGD horizon,price/liquidity,benchmark/conventions,options và stress/funding assumptions;spread không guarantee excess return.|Claim,PD/LGD horizon,price/liquidity,benchmark/conventions,options and stress/funding assumptions;spread is not guaranteed excess return."
});})();
