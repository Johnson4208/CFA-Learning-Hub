/* Original bilingual instruction and fictional cases. CFA2027 LevelI. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-securitization",
  "batch": 66,
  "pdfPage": 21,
  "moduleTitle": "Fixed-Income Securitization",
  "title": "Cơ chế chứng khoán hóa và vai trò từng bên|Fixed-Income Securitization",
  "lead": "Securitization chuyển cash flows từ một asset pool sang các claims do special-purpose issuer phát hành. Nó thay cách tài trợ,phân bổ rủi ro và quản lý dòng tiền;không biến các khoản vay rủi ro thành tài sản không thể lỗ.|Securitization channels asset-pool cash flows to claims issued by a special-purpose issuer. It changes funding,risk allocation and cash management without making risky loans loss-proof.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-securitization"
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
    "Giải thích benefits và trade-offs cho issuer,investor,economy và markets.|Explain benefits and trade-offs for issuers,investors,economies and markets.",
    "Mô tả process,parties và roles của securitization.|Describe securitization processes,parties and roles."
  ],
  "losLinks": [
    [
      [
        "fi17-securitization",
        "fi17-funding",
        "fi17-risk",
        "fi17-accounting"
      ],
      [
        "fi17-net-proceeds"
      ]
    ],
    [
      [
        "fi17-originator",
        "fi17-spe",
        "fi17-servicer",
        "fi17-trustee",
        "fi17-waterfall",
        "fi17-loss"
      ],
      [
        "fi17-cash-residual",
        "fi17-junior-loss",
        "fi17-senior-loss"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi17-idea",
      "title": "1. Bắt đầu từ underlying borrowers và cash|1. Start with underlying borrowers and cash",
      "text": "Securitization dùng một pool loans/receivables làm nguồn trả cho securities. Borrowers trả interest/principal theo contracts;pool cash được collected và phân phối theo transaction documents. Investors cần hiểu assets,eligibility,credit quality,prepayments,maturities và concentration trước đọc tranche rating. Pooling không tự xóa defaults;tranching thay thứ tự ai nhận cash và ai chịu loss trước. Bài dùng traditional funded true-sale illustration;synthetic risk transfer có cấu trúc khác,không phải mọi transaction đều chuyển legal ownership cùng cách.|Loans/receivables supply cash to securities. Borrowers pay under their contracts;collected pool cash follows transaction documents. Analyze assets,eligibility,credit,prepayments,maturities and concentration before tranche ratings. Pooling does not erase defaults;tranching changes payment/loss priority. This lesson uses a traditional funded true-sale illustration;synthetic transfers differ and ownership does not move identically in every structure."
    },
    {
      "los": [
        1
      ],
      "id": "fi17-issuer",
      "title": "2. Issuer/originator benefits cần trừ costs và retained risks|2. Funding benefits net of costs and retained risk",
      "text": "Một lender có thể monetise illiquid loans,đa dạng funding và tiếp cận investors đánh giá pool thay chỉ corporate balance sheet. Match funding với asset cash flows có thể giảm mismatch;originator có thể giữ servicing fee và mở capacity mới. Nhưng arrangement,legal,servicing,hedging và enhancement costs cần tính;retained junior interests/guarantees vẫn chịu risk. Không suy sale headline tự giảm leverage,regulatory capital hoặc accounting assets;đó là conclusions conditional riêng.|Lenders can monetize illiquid loans,diversify funding and reach investors focused on pools rather than corporate balance sheets alone. Funding alignment can reduce mismatch and support new lending/servicing fees. Deduct arrangement,legal,servicing,hedge and enhancement costs;retained juniors/guarantees retain risk. Sale headlines do not automatically establish lower leverage,capital relief or asset derecognition."
    },
    {
      "los": [
        1
      ],
      "id": "fi17-investor",
      "title": "3. Investor và economy benefits không guarantee outcomes|3. Investor and economy benefits are conditional",
      "text": "Investors có thể chọn cash timing,priority,credit enhancement và exposures khó mua trực tiếp. Pool diversification có thể giảm borrower-specific concentration;senior/junior allocation có thể fit different risk budgets. Hệ thống có thể thêm funding capacity,liquidity và price discovery. Trade-offs gồm opacity,incentives underwriting-to-distribute,model/servicing risk và correlated stress. Nhiều loans cùng bị housing/job shock không đa dạng như assumption independence;tranching không làm aggregate underlying credit loss biến mất.|Investors can select timing,priority,enhancements and otherwise inaccessible exposures. Diversification can reduce borrower-specific concentration;tranches fit different risk budgets. Markets may gain funding capacity,liquidity and price discovery. Opacity,origination incentives,models,servicing and correlated stress remain. Loans exposed to shared shocks are not independent diversification,and tranching does not erase aggregate pool credit losses."
    },
    {
      "los": [
        2
      ],
      "id": "fi17-process",
      "title": "4. Traditional true-sale process từng bước|4. Traditional true-sale steps",
      "text": "Originator tạo hoặc sở hữu assets;chọn eligible pool và due diligence;transfer assets theo sale documents tới SPE. SPE phát hành securities tới investors;issue proceeds tài trợ asset purchase. Borrowers tiếp tục trả qua servicer;trustee/paying agent áp contractual distributions và reporting. Underwriter/arranger hỗ trợ cấu trúc và placement;lawyers/accountants đánh giá legal/accounting matters;rating agencies cung cấp opinions. Không một role tự thay mọi role khác;originator có thể đồng thời làm servicer nhưng trách nhiệm phải tách.|Originators create/own assets,select eligible pools and perform diligence,then transfer through sale documents to an SPE. Securities proceeds fund purchase;borrowers pay through servicers and trustees/paying agents administer distributions/reporting. Arrangers/underwriters structure/place;legal/accounting professionals assess relevant issues;ratings are opinions. One party can hold several roles but duties remain distinct."
    },
    {
      "los": [
        2
      ],
      "id": "fi17-legal",
      "title": "5. Bankruptcy-remoteness không bankruptcy-proof|5. Bankruptcy-remoteness is not bankruptcy-proof",
      "text": "SPE và asset transfer được thiết kế để tách pool khỏi originator insolvency risks. Hiệu lực true sale,asset perfection,clawback/consolidation và enforceability phụ thuộc jurisdiction/terms/facts. SPE vẫn có transaction obligations và có thể chịu own insolvency/legal/operational risks. Không gọi ABS là sovereign-guaranteed hoặc originator-guaranteed trừ khi documents nêu. Investors phải map quyền đối với pool,recourse,representations/warranties và third-party support thay chỉ tin tên SPV.|SPEs/transfers aim to separate pool assets from originator insolvency. True sale,perfection,clawback/consolidation and enforcement depend on law,terms and facts. SPEs retain transaction obligations and their own legal/operational risks. ABS is not sovereign/originator-guaranteed unless documented. Map pool rights,recourse,representations and support rather than trust the SPV label."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi17-accounting-section",
      "title": "6. Legal sale,accounting và capital là ba câu hỏi|6. Legal sale,accounting and capital are separate",
      "text": "Một legally transferred pool có thể vẫn consolidated hoặc không được derecognize nếu accounting framework/retained control/risk conditions chưa thỏa. Regulatory capital relief có tiêu chuẩn riêng về transfer/support. Đánh giá cash funding benefit trước,sau đó kiểm tra reporting/capital conclusion theo rules áp dụng;không infer tất cả từ một cash receipt. Với retained junior stake,borrower defaults vẫn có thể làm originator mất giá trị dù đã bán senior claims.|A legally transferred pool may still be consolidated or fail derecognition under accounting/control/risk rules. Regulatory relief has separate standards. Assess funding cash,then apply reporting/capital requirements rather than infer all from receipts. Retained junior stakes can lose value after senior claims are sold."
    },
    {
      "los": [
        2
      ],
      "id": "fi17-service",
      "title": "7. Servicer,trustee và continuity|7. Servicers,trustees and continuity",
      "text": "Servicer collects,administers delinquencies/workouts và remits cash theo contract;không tự guarantee borrowers trả. Commingling xảy ra khi pool collections lẫn funds của servicer trước chuyển;timing,segregation,backup servicing và data transfer matters. Trustee bảo vệ/administers contractual interests theo defined duties,không tự insurance fund. Paying agent thực hiện payments;liquidity provider có thể bridge timing gap theo conditions,không nhất thiết absorb credit losses. Kiểm tra triggers,replacement và counterparty strength của mỗi support role.|Servicers collect,administer delinquencies/workouts and remit under contract,not automatically guarantee borrowers. Commingling before remittance,segregation,backup servicing/data transfer affect continuity. Trustees act under defined duties rather than insure losses. Paying agents process payments;liquidity facilities may bridge timing gaps without absorbing credit losses. Inspect triggers,replacement and each support counterparty."
    },
    {
      "los": [
        2
      ],
      "id": "fi17-waterfall-section",
      "title": "8. Cash waterfall khác loss waterfall|8. Cash versus loss waterfalls",
      "text": "Cash waterfall quyết định period receipts đi tới fees,interest,principal,reserves và residual theo order đã cho. Loss waterfall quyết định write-downs được hấp thụ ở equity/junior,mezzanine,senior theo terms. Hai thứ liên quan nhưng không cùng một calculation;không vừa giảm pool asset vì loss vừa deduct cùng loss lần nữa khi đã tính net collections. Sequential principal,pro rata và trigger-driven switches cần transaction-specific schedule;ABS module sau sẽ đi sâu enhancements. Ghi rõ case là operating cash hay terminal principal loss allocation.|Cash waterfalls prioritize fees,interest,principal,reserves and residuals. Loss waterfalls allocate write-downs through junior/mezzanine/senior under terms. Do not double-count loss already reflected in net collections. Sequential/pro-rata principal and trigger switches need transaction schedules;the next ABS module expands enhancement structures. Identify whether a case concerns period cash or terminal principal loss."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi17-risk-section",
      "title": "9. Due diligence toàn chuỗi thay tranche label|9. Diligence across the chain,not only tranche labels",
      "text": "Check underwriting standards,asset data eligibility,concentration,legal transfer,servicing/reporting,hedges,enhancements và investor cash priority. Credit enhancement có thể absorb một mức loss nhưng có finite capacity;guarantees chuyển exposure tới provider,không ngăn underlying defaults. Funding capacity tăng không có nghĩa socially beneficial trong mọi case nếu incentives tạo weak loans. Trình base/stress pool losses/prepayments và allocation để người học hiểu cơ chế trước khi đánh giá actual ABS/MBS.|Check origination,data,concentration,transfer,servicing,hedges,enhancements and cash priority. Enhancements have finite capacity;guarantees shift exposure without preventing borrower defaults. More funding is not always socially beneficial if incentives weaken loans. Show base/stress pool losses/prepayments and allocation before evaluating actual ABS/MBS."
    }
  ],
  "concepts": [
    {
      "id": "fi17-securitization",
      "title": "Securitization|Securitization",
      "preview": "Pool cash flows tài trợ securities.|Pool cash flows support securities.",
      "text": "Claims và asset pool phải map rõ. Không xóa aggregate credit loss.|Map claims and assets. Does not erase aggregate credit loss.",
      "example": "Loans 100 có thể tài trợ senior 90/junior 10.|Loans 100 may support senior 90/junior 10.",
      "aliases": [
        "securitization"
      ],
      "related": []
    },
    {
      "id": "fi17-funding",
      "title": "Funding diversification|Funding diversification",
      "preview": "Thêm nguồn funding theo pool.|Additional pool-based funding sources.",
      "text": "Trừ costs,retained risk và conditions. Không tự capital relief.|Account for costs,retained risks and conditions. Not automatic capital relief.",
      "example": "Senior 90,fees 2 cho net cash 88.|Senior 90,fees 2 leaves net cash 88.",
      "aliases": [
        "funding diversification"
      ],
      "related": []
    },
    {
      "id": "fi17-risk",
      "title": "Risk redistribution|Risk redistribution",
      "preview": "Chuyển thứ tự và người chịu risk.|Change risk order and bearers.",
      "text": "Tranching khác diversification. Risk transferred chưa chắc risk eliminated.|Tranching differs from diversification. Transferred is not eliminated risk.",
      "example": "Junior 10 chịu trước senior trong case.|Junior 10 absorbs before senior in the case.",
      "aliases": [
        "risk redistribution"
      ],
      "related": []
    },
    {
      "id": "fi17-accounting",
      "title": "Derecognition và consolidation|Derecognition and consolidation",
      "preview": "Reporting conclusions có conditions.|Reporting conclusions have conditions.",
      "text": "Legal sale không quyết định mọi accounting test. Tách regulatory capital test.|Legal sale does not settle every accounting test. Separate regulatory capital tests.",
      "example": "Retained control/risk có thể ảnh hưởng.|Retained control/risk may matter.",
      "aliases": [
        "derecognition",
        "consolidation"
      ],
      "related": []
    },
    {
      "id": "fi17-originator",
      "title": "Originator|Originator",
      "preview": "Tạo hoặc sở hữu underlying assets.|Creates or owns underlying assets.",
      "text": "Có thể đồng thời service nhưng roles khác. Không tự là guarantor securities.|May also service,but roles differ. Not automatically a securities guarantor.",
      "example": "Lender bán eligible pool.|A lender sells an eligible pool.",
      "aliases": [
        "originator"
      ],
      "related": []
    },
    {
      "id": "fi17-spe",
      "title": "Special-purpose entity|Special-purpose entity",
      "preview": "Issuer/asset owner theo structure.|Issuer/asset owner under the structure.",
      "text": "Legal separateness cần actual documents. Bankruptcy-remote không bankruptcy-proof.|Legal separateness needs actual documents. Bankruptcy-remote is not bankruptcy-proof.",
      "example": "Pool transfer tới SPE trong true-sale case.|Pool transfers to an SPE in the true-sale case.",
      "aliases": [
        "SPE",
        "SPV",
        "bankruptcy-remoteness"
      ],
      "related": []
    },
    {
      "id": "fi17-servicer",
      "title": "Servicer|Servicer",
      "preview": "Collect/administer/remit cash.|Collects,administers and remits cash.",
      "text": "Operational continuity và commingling matter. Không tự guarantee loan payment.|Continuity and commingling matter. Does not automatically guarantee loans.",
      "example": "Backup cần data access/appointment mechanism.|Backups need data and appointment mechanisms.",
      "aliases": [
        "servicer",
        "commingling"
      ],
      "related": []
    },
    {
      "id": "fi17-trustee",
      "title": "Trustee và paying agent|Trustee and paying agent",
      "preview": "Duties theo transaction documents.|Duties follow transaction documents.",
      "text": "Không thay credit insurer. Liquidity support không luôn credit support.|Not a credit insurer. Liquidity support is not always credit support.",
      "example": "Paying agent thực hiện cash distributions.|Paying agents execute distributions.",
      "aliases": [
        "trustee",
        "paying agent"
      ],
      "related": []
    },
    {
      "id": "fi17-waterfall",
      "title": "Cash waterfall|Cash waterfall",
      "preview": "Thứ tự phân bổ period cash.|Priority of period cash allocation.",
      "text": "Fees/coupons/principal/reserves theo terms. Khác loss allocation.|Fees,coupons,principal,reserves follow terms. Different from loss allocation.",
      "example": "Cash 12−fees 1−interest 4−2=principal 5.|Cash 12−fees 1−interest 4−2 leaves principal 5.",
      "aliases": [
        "cash waterfall"
      ],
      "related": []
    },
    {
      "id": "fi17-loss",
      "title": "Loss waterfall|Loss waterfall",
      "preview": "Thứ tự absorb pool write-downs.|Priority for pool write-down absorption.",
      "text": "Ví dụ junior-first không universal schedule. Không double count pool losses.|Junior-first examples are not universal schedules. Do not double-count pool losses.",
      "example": "Loss 15,junior 10,senior 90 →senior loss 5.|Loss 15,junior 10,senior 90 →senior loss 5.",
      "aliases": [
        "loss waterfall"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi17-net-proceeds",
      "name": "Net funding cash trong case|Case net funding cash",
      "eq": "Net=Gross−Fees",
      "vars": "Gross:cash securities proceeds tới originator trong case;Fees:cash costs originator trả;Net:cash còn,no other flows. Retained interests không là cash.|Gross:cash securities proceeds reaching originator in the case;Fees:cash costs paid by originator;Net:remaining cash,no other flows;retained interests are not cash.",
      "example": "90−2=88.|90−2=88.",
      "trap": "Không gọi retained junior 10 là cash 10.|Retained junior 10 is not cash 10."
    },
    {
      "id": "fi17-cash-residual",
      "name": "Cash còn sau priority payments|Cash after priority payments",
      "eq": "R=Cash−Fees−I_s−I_j",
      "vars": "Cash:available period receipts;Fees:priority fees;I_s/I_j:senior/junior interest paid theo case;R:residual cash before principal/reserves. Giả các amounts trên được trả đủ.|Cash:period receipts;Fees:priority fees;I_s/I_j:senior/junior interest paid per case;R:cash before principal/reserves;assume these prior amounts paid fully.",
      "example": "12−1−4−2=5.|12−1−4−2=5.",
      "trap": "Nếu cash không đủ,apply priority caps trước.|If cash is insufficient,apply priority caps first."
    },
    {
      "id": "fi17-junior-loss",
      "name": "Junior-first loss trong case|Case junior-first loss",
      "eq": "L_j=min(L;J)",
      "vars": "L:pool principal loss from 0 toJ+S;J:junior face;L_j:junior write-down;S:senior face. Terminal allocation,no fees/other enhancements.|L:pool principal loss from 0 toJ+S;J:junior face;L_j:junior write-down;S:senior face;terminal allocation,no fees/other enhancements.",
      "example": "L 15,J 10 →junior loss 10.|L 15,J 10 →junior loss 10.",
      "trap": "Không cash interest waterfall.|Not an interest-payment waterfall."
    },
    {
      "id": "fi17-senior-loss",
      "name": "Senior loss sau junior trong case|Case senior loss after junior",
      "eq": "L_s=min(S;max(L−J;0))",
      "vars": "S:senior face;J:junior face;L:terminal pool principal loss;L_s:senior write-down. Junior-first,no other claims/costs/support.|S:senior face;J:junior face;L:terminal pool principal loss;L_s:senior write-down;junior-first,no other claims/costs/support.",
      "example": "S 90,J 10,L 15 →senior loss 5.|S 90,J 10,L 15 →senior loss 5.",
      "trap": "Senior vẫn chịu tail loss.|Senior still bears tail loss."
    }
  ],
  "examples": [
    {
      "id": "fi17-case-funding",
      "los": [
        1,
        2
      ],
      "title": "Cash mới khác retained risk|New cash differs from retained risk",
      "facts": "Fictional pool 100 transferred to SPE. SPE issues senior 90 cash to outside investors and junior 10 retained by originator as part of asset-purchase consideration. SPE remits cash 90 to originator;originator separately pays fees 2. No other flows;not an accounting derecognition test.|Fictional pool 100 transferred to SPE;senior 90 sold for cash,junior 10 retained by originator as asset-purchase consideration;SPE remits 90 to originator,who pays separate fees 2. No other flows;not an accounting derecognition test.",
      "answer": "Cash 90−fees 2=88,retained junior claim 10 remains risky. Pool 100 supports senior 90+junior 10;cash 88 is not 100 of risk-free wealth. Sale/accounting/capital conclusions require their own tests;fees reduce originator resources.|Cash 90−fees 2=88;retained junior 10 stays risky. Pool 100 supports senior 90+junior 10;cash 88 is not 100 risk-free wealth. Legal/accounting/capital tests remain separate;fees reduce originator resources."
    },
    {
      "id": "fi17-case-cash",
      "los": [
        2
      ],
      "title": "Một period receipts 12 đi đâu?|Where do period receipts 12 go?",
      "facts": "Separate operating-period case:available pool cash 12;pay fees 1,senior interest 4,junior interest 2,then all residual to senior principal 90;no reserve requirement/other claims. This is not the terminal-loss case.|Separate operating-period case:cash 12;fees 1,senior interest 4,junior interest 2,then residual to senior principal 90;no reserves/other claims;not the terminal-loss case.",
      "answer": "Sau payments trước còn 5,senior principal trả 5,ending 85;junior principal không trả trong period này. Tổng phân phối 1+4+2+5=12. Không gọi toàn 12 là principal repayment.|Residual 5 pays senior principal,ending 85;junior principal gets none this period. Distributions 1+4+2+5=12. Not all 12 is principal."
    },
    {
      "id": "fi17-case-loss",
      "los": [
        1,
        2
      ],
      "title": "Junior hấp thụ trước nhưng senior không miễn loss|Junior first does not make senior loss-free",
      "facts": "Separate terminal-principal liquidation:pool principal 100,senior 90,junior 10,pool loss 15,remaining principal 85. Junior-first losses,no interest/fees/other claims/enhancements;not cumulative with period-cash case.|Separate terminal-principal liquidation:pool 100,senior 90,junior 10,loss 15,remaining 85;junior-first,no interest/fees/other enhancements;not cumulative with period-cash case.",
      "answer": "Junior write-down 10,senior 5;principal recovery senior 85,junior 0;allocated losses 10+5=15. Senior loss rate 5/90≈5,555556%,khác pool 15%;tranching chỉ reallocates total loss.|Junior loses 10,senior 5;principal recoveries 85/0;allocated losses total 15. Senior loss rate 5/90≈5.555556%,not pool 15%;tranching reallocates rather than eliminates total loss."
    },
    {
      "id": "fi17-case-servicing",
      "los": [
        2
      ],
      "title": "Servicer gặp khó không có nghĩa pool cash tự tới đúng hạn|Servicer stress does not deliver cash automatically",
      "facts": "Originator is also servicer. Borrowers still pay,but collections are temporarily in servicer accounts. Documents include backup appointment mechanism;access/data transfer and segregation need verification. No automatic third-party payment guarantee.|Originator also services;borrowers pay but collections sit temporarily in servicer accounts. Backup appointment exists,but access,data transfer and segregation need verification;no automatic third-party guarantee.",
      "answer": "Phân tích commingling và operational continuity,trigger/replacement timing,who controls accounts và liquidity bridge terms. Không suy no borrower default đồng nghĩa securities được paid đúng hạn;không suy servicer duty là guarantee.|Analyze commingling,continuity,replacement timing,account control and liquidity terms. No borrower default does not ensure timely security payments;servicing duties are not guarantees."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi17-q01",
      "question": "Tranching có xóa aggregate pool credit loss?|Does tranching erase aggregate pool credit loss?",
      "options": [
        "Không,reallocates loss/timing|No,it reallocates loss/timing",
        "Có|Yes",
        "Có nếu senior rated cao|Yes with high senior ratings"
      ],
      "correct": 0,
      "explanation": "Pool assets vẫn có risk.|Pool assets remain risky.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi17-q02",
      "question": "Originator benefit nào có thể có nhưng conditional?|Which originator benefit may arise conditionally?",
      "options": [
        "Funding diversification/liquidity net costs|Funding diversification/liquidity net of costs",
        "Automatic risk-free assets|Automatic risk-free assets",
        "Không còn retained risk|No retained risk"
      ],
      "correct": 0,
      "explanation": "Trừ fees và retained exposure.|Deduct fees and retained exposures.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi17-q03",
      "question": "Legal sale có tự chứng minh accounting derecognition/capital relief?|Does legal sale prove derecognition/capital relief?",
      "options": [
        "Không,separate conditional tests|No,separate conditional tests",
        "Có|Yes",
        "Có nếu có SPV name|Yes with an SPV name"
      ],
      "correct": 0,
      "explanation": "Frameworks khác nhau.|Frameworks differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi17-q04",
      "question": "Ứng dụng:cash proceeds 90 tới originator,fees 2 trả riêng,no other flows. Net cash?|Enrichment:cash proceeds 90 to originator,fees 2 paid separately,no other flows. Net cash?",
      "options": [
        "88|88",
        "100|100",
        "92|92"
      ],
      "correct": 0,
      "explanation": "90−2.|90−2.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi17-q05",
      "question": "Diversified asset pool có loại correlated macro risk?|Does a diversified pool eliminate correlated macro risk?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu nhiều loans|Yes with many loans"
      ],
      "correct": 0,
      "explanation": "Common shocks ảnh hưởng nhiều assets.|Common shocks affect many assets.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi17-q06",
      "question": "Retained junior claim có là cash proceeds?|Is a retained junior claim cash proceeds?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu par 10|Yes at par 10"
      ],
      "correct": 0,
      "explanation": "Claim value/risk khác cash.|Claim value/risk differs from cash.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi17-q07",
      "question": "Servicer primary role?|A servicer’s primary role?",
      "options": [
        "Collect/administer/remit theo contract|Collect,administer and remit under contract",
        "Guarantee every borrower|Guarantee every borrower",
        "Assign all credit ratings|Assign all ratings"
      ],
      "correct": 0,
      "explanation": "Servicing không tự guarantee.|Servicing is not an automatic guarantee.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi17-q08",
      "question": "Bankruptcy-remote có nghĩa bankruptcy-proof?|Does bankruptcy-remote mean bankruptcy-proof?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu traditional sale|Yes for traditional sales"
      ],
      "correct": 0,
      "explanation": "Legal design mục tiêu,không absolute immunity.|A legal design objective,not absolute immunity.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi17-q09",
      "question": "Ứng dụng:cash 12,fees 1,senior interest 4,junior interest 2 rồi residual senior principal 90;no other claims/reserves. Principal repaid?|Enrichment:cash 12,fees 1,senior interest 4,junior interest 2 then residual to senior principal 90;no other claims/reserves. Principal repaid?",
      "options": [
        "5|5",
        "12|12",
        "7|7"
      ],
      "correct": 0,
      "explanation": "12−1−4−2.|12−1−4−2.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi17-q10",
      "question": "Ứng dụng:terminal pool 100,senior 90,junior 10,loss 15,junior-first,no other claims/fees. Senior loss?|Enrichment:terminal pool 100,senior 90,junior 10,loss 15,junior-first,no other claims/fees. Senior loss?",
      "options": [
        "5|5",
        "15|15",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Loss 15 trừ junior 10.|Loss 15 less junior 10.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi17-q11",
      "question": "Trustee có tự là credit insurance provider?|Is a trustee automatically a credit insurer?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu collect fees|Yes if it collects fees"
      ],
      "correct": 0,
      "explanation": "Duties theo documents,không guarantee.|Documented duties are not guarantees.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi17-q12",
      "question": "Borrowers trả vào account không tách biệt,collections trộn với tiền riêng servicer trước remittance:risk nào?|Borrowers pay into an unsegregated account,collections mix with the servicer’s own funds before remittance:which risk?",
      "options": [
        "Commingling/operational continuity|Commingling/operational continuity",
        "Borrower default đã chắc|Certain borrower default",
        "Không có risk|No risk"
      ],
      "correct": 0,
      "explanation": "Cash phải được chuyển đúng legal/operational path.|Cash needs the right legal/operational path.",
      "type": "application"
    }
  ],
  "recall": "Trước mua một tranche,bạn cần map gì ngoài rating?|What must be mapped beyond a tranche rating?",
  "recallAnswer": "Underlying assets/borrowers,transfer/legal recourse,party roles,cash/loss waterfall,enhancement capacity,counterparty/servicing risk và stress.|Underlying assets/borrowers,transfer/recourse,roles,cash/loss waterfalls,enhancement capacity,counterparty/servicing risk and stress."
});})();
