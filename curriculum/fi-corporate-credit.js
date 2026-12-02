/* Original bilingual instruction and fictional cases. CFA2027 LevelI. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-corporate-credit",
  "batch": 65,
  "pdfPage": 21,
  "moduleTitle": "Credit Analysis for Corporate Issuers",
  "title": "Phân tích tín dụng doanh nghiệp từ cash tới claim|Credit Analysis for Corporate Issuers",
  "lead": "Corporate credit bắt đầu từ business cash flows rồi đi tới từng nghĩa vụ theo ngày và từng claim theo pháp nhân. Một EBITDA đẹp hoặc tài sản bảo đảm lớn chưa đủ chứng minh doanh nghiệp trả được nợ.|Corporate credit starts with business cash flows,then dated obligations and entity-specific claims. Strong EBITDA or large collateral alone does not establish repayment capacity.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/credit-analysis-for-corporate-issuers"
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
    "Đánh giá các yếu tố qualitative/quantitative của corporate credit.|Assess qualitative and quantitative corporate-credit factors.",
    "Tính và diễn giải các tỷ số phân tích tín dụng.|Calculate and interpret credit-analysis ratios.",
    "Giải thích seniority,security và priority của claims và ảnh hưởng ratings.|Explain seniority,security,claim priority and rating implications."
  ],
  "losLinks": [
    [
      [
        "fi16-business",
        "fi16-liquidity",
        "fi16-adjustments"
      ],
      [
        "fi16-fcf"
      ]
    ],
    [
      [
        "fi16-leverage",
        "fi16-coverage",
        "fi16-ffo"
      ],
      [
        "fi16-margin",
        "fi16-leverage-formula",
        "fi16-net-debt",
        "fi16-coverage-formula",
        "fi16-cfo-debt",
        "fi16-debt-capital"
      ]
    ],
    [
      [
        "fi16-security",
        "fi16-deficiency",
        "fi16-structural",
        "fi16-notching"
      ],
      [
        "fi16-recovery"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi16-business-section",
      "title": "1. Business risk trước bảng ratios|1. Business risk before ratios",
      "text": "Khung bài này dành chủ yếu cho doanh nghiệp phi tài chính;ngân hàng cần capital,liquidity và regulatory analysis riêng. Corporate credit đánh giá khả năng tạo cash và duy trì access tới funding,không chỉ giá trị equity upside. Phân tích industry cyclicality,competition,pricing power,customer/supplier concentration,regulation và currency exposure. Contract backlog chỉ hữu ích nếu collect được và margins đủ;revenue growth có thể hút working capital. Một utility regulated khác retailer seasonal,khác commodity producer;peer ratios cần comparable business risk,không dùng một universal leverage threshold cho mọi ngành.|This framework primarily concerns non-financial companies;banks require separate capital,liquidity and regulatory analysis. Credit assesses cash generation and funding access rather than equity upside alone. Analyze cycles,competition,pricing power,concentration,regulation and FX. Backlogs matter only if collectible at adequate margins;growth can consume working capital. Utilities,seasonal retailers and commodity producers have different risks,so peer ratios need comparability rather than universal leverage thresholds."
    },
    {
      "los": [
        1
      ],
      "id": "fi16-management",
      "title": "2. Management,governance và event risk|2. Management,governance and event risk",
      "text": "Xem track record,disclosure,capital allocation,risk appetite và incentives. Shareholder-friendly acquisition,buyback hoặc dividend có thể làm creditor risk tăng nếu debt-funded hoặc cash buffers giảm. Related-party transfers,weak controls và aggressive accounting cần inquiry,không tự khẳng định fraud. Covenants có thể hạn chế asset sales hoặc distributions nhưng exceptions và permitted baskets quyết định. Rating hiện tại không thay dated stress plan khi issuer đổi strategy hoặc ownership.|Assess execution,disclosure,capital allocation,risk appetite and incentives. Debt-funded acquisitions,buybacks/dividends can benefit shareholders while weakening creditors. Related parties,weak controls and aggressive accounting warrant inquiry rather than automatic fraud accusations. Covenants depend on exceptions/baskets. Existing ratings do not replace dated stress plans after strategy or ownership changes."
    },
    {
      "los": [
        1
      ],
      "id": "fi16-cash",
      "title": "3. Profit,EBITDA,FFO và CFO không đổi tên cho nhau|3. Profit,EBITDA,FFO and CFO differ",
      "text": "EBITDA là earnings trước interest,tax và D&A;chưa trừ cash capex hoặc working-capital investment,và không là cash còn sau cash interest/tax để trả nợ. CFO từ cash-flow statement còn chịu accounting classifications và working-capital timing. FFO là analytic measure có agency-specific adjustments,thường nhìn operating cash trước working-capital changes;phải nêu reconciliation thay giả luôn bằng CFO hoặc EBITDA. Bài tính FCF đơn giản=CFO−cash capex sau khi nêu interest/tax treatment;không đồng nhất với FCFF/FCFE valuation khi financing items khác.|EBITDA adds back interest,taxes and D&A to earnings;it does not deduct cash capex or working-capital investment and is not cash remaining after cash interest and tax for debt service. CFO depends on classifications and working-capital timing. FFO has agency-specific adjustments,often before working-capital changes;reconcile it rather than equate it with CFO/EBITDA. Here simple FCF=CFO−cash capex under stated interest/tax treatment;not automatically valuation FCFF/FCFE."
    },
    {
      "los": [
        1
      ],
      "id": "fi16-liquidity-section",
      "title": "4. Maturity ladder và available liquidity|4. Maturities and available liquidity",
      "text": "Vẽ cash sources/uses theo tháng hoặc quý,đặc biệt seasonal peaks. Cash chỉ available nếu unrestricted,transferable và đúng currency;restricted cash không tự giảm gross debt. Committed revolver cần room,expiry và draw conditions;uncommitted quote không là assured source. Positive annual EBITDA vẫn có thể đi cùng maturity cash gap ngày mai. Phân biệt liquidity bridge với solvency:refinance một maturity có thể mua thời gian nhưng không tự sửa cash generation yếu kéo dài.|Map sources/uses by month/quarter,including seasonal peaks. Cash must be unrestricted,transferable and in the required currency;restricted cash does not automatically reduce debt. Revolvers need room,expiry and draw conditions;uncommitted quotes are not assured funding. Positive EBITDA can coexist with tomorrow’s cash gap. Refinancing buys time rather than necessarily repairs sustained weak generation."
    },
    {
      "los": [
        2
      ],
      "id": "fi16-ratios",
      "title": "5. Định nghĩa numerator và denominator trước tính|5. Define numerator and denominator first",
      "text": "Nhóm profitability dùng operating margin;leverage dùng debt/EBITDA,net debt/EBITDA hoặc debt/capital;coverage dùng EBIT/interest,EBITDA/interest hoặc cash-flow-to-debt. Không trộn adjusted numerator với unadjusted debt hoặc kỳ flow khác độ dài. Debt có thể cần leases,guarantees,pension hoặc securitization adjustments theo framework;không tự thêm cùng một item hai lần. Nếu EBITDA bằng 0 hoặc âm,leverage multiple có thể không meaningful;đừng gọi negative debt/EBITDA là low risk.|Profitability includes operating margins;leverage includes debt/EBITDA,net debt/EBITDA or debt/capital;coverage includes EBIT/interest,EBITDA/interest or cash-flow/debt. Match adjusted definitions and flow periods. Debt may include leases,guarantees,pensions or securitization adjustments under a framework without double counting. At zero/negative EBITDA,leverage multiples may be undefined/uninformative;negative debt/EBITDA is not evidence of low risk."
    },
    {
      "los": [
        2
      ],
      "id": "fi16-interpret",
      "title": "6. Ratios là evidence,không rating machine|6. Ratios are evidence,not a rating machine",
      "text": "So trends,peers và stress;cash-flow volatility và asset intensity quyết định ratio buffer cần thiết. Gross leverage và net leverage cho hai câu hỏi khác nhau:nợ hợp đồng không biến mất vì giữ cash có thể được chi hoặc bị restricted. Interest coverage khác principal repayment capacity:CFO sau tax/interest nhưng trước capex vẫn phải tài trợ maintenance assets. Balance-sheet snapshot có thể bỏ seasonal borrowing. Một ratio cải thiện bằng temporary asset sale không tương đương sustainable earnings improvement.|Compare trends,peers and stress;volatility/intensity affect buffers. Gross/net leverage answer different questions:contract debt remains when cash is spent or restricted. Interest coverage is not principal capacity;CFO after tax/interest still needs maintenance capex. Snapshots miss seasonal borrowing. Temporary asset sales are not the same as sustained operating improvement."
    },
    {
      "los": [
        2
      ],
      "id": "fi16-stress",
      "title": "7. Truyền operating stress tới debt service|7. Carry operating stress through service capacity",
      "text": "Tách volume,price,margin,working capital,capex và interest assumptions. EBITDA giảm trong khi floating interest tăng có thể làm leverage và coverage xấu đồng thời. Bài minh họa EBITDA 180→120,debt 540 không đổi làm gross leverage 3→4,5;D&A 30 cho EBIT 90 ở stress,interest 45 cho EBIT coverage 2. CFO 70−capex 80 cho FCF−10 dù EBITDA vẫn dương. Chưa thể assign default probability từ một scenario đơn lẻ;ghi timing,backup và covenant definitions để quyết định follow-up.|Separate volume,price,margins,working capital,capex and interest. Falling EBITDA with rising floating interest worsens leverage/coverage together. EBITDA 180→120 at debt 540 changes leverage 3→4.5;D&A 30 leaves stress EBIT 90 and interest 45 gives EBIT coverage 2. CFO 70 less capex 80 gives FCF−10 despite positive EBITDA. One scenario does not assign PD;record timing,backups and covenants."
    },
    {
      "los": [
        3
      ],
      "id": "fi16-priority",
      "title": "8. Contractual seniority và collateral|8. Contractual seniority and collateral",
      "text": "Secured debt có quyền đối với collateral xác định;senior/subordinated mô tả rank theo contract/law. Priority trong insolvency còn administrative costs,statutory claims,lien validity và permitted prior liens. Một secured creditor có thể nhận thiếu nếu collateral value không đủ;unsecured deficiency claim có tồn tại/priority ra sao phụ thuộc law/terms. Pari passu cùng rank không nghĩa guaranteed equal payout mọi claim khác pháp nhân/collateral. Dùng fictional waterfall chỉ khi assumptions được ghi đầy đủ.|Security attaches to specified collateral;senior/subordinated rank follows contract/law. Insolvency also involves costs,statutory claims,lien validity and prior liens. Collateral can be insufficient;deficiency claims depend on law/terms. Pari passu rank does not guarantee identical recoveries across entities/collateral. Fictional waterfalls require explicit assumptions."
    },
    {
      "los": [
        3
      ],
      "id": "fi16-structural",
      "title": "9. Structural subordination và guarantees|9. Structural subordination and guarantees",
      "text": "Holding-company creditor thường chỉ có claim ở parent;operating subsidiary creditors được trả từ subsidiary assets trước residual value chuyển lên,subject to law/guarantees. Đây khác contractual subordination trong cùng entity. Consolidated assets hoặc EBITDA không tự cấp parent holder quyền trực tiếp lên mọi subsidiary asset. Explicit upstream/downstream guarantees có thể thay map nhưng scope,currency,limits và enforceability phải đọc. Không suy guarantor luôn có assets đủ sau khi issuer default.|Parent debt holders commonly rely on parent claims while operating-company creditors are satisfied before residual value moves up,subject to law/guarantees. This differs from contractual rank within one entity. Consolidated figures do not grant direct claims on every subsidiary asset. Guarantees can change the map but need scope,limits/currency/enforceability analysis. A guarantor may also lack resources after issuer default."
    },
    {
      "los": [
        3
      ],
      "id": "fi16-rating",
      "title": "10. Issue recovery và rating implications|10. Issue recovery and rating implications",
      "text": "Issuer-level creditworthiness và issue-level recovery cần nối nhưng không gộp. Security,subordination và structural position có thể làm issue ratings khác issuer reference theo agency methodology;không một universal số notches cho secured/HY claims. Rating không thay legal review và current collateral valuation. Credit memo tốt nêu base/stress service,ratio definitions,liquidity gap,priority map và evidence thiếu;không chọn claim chỉ vì coupon hoặc secured label cao hơn.|Connect issuer capacity with issue recovery without conflating them. Security/subordination/structure may change issue ratings under agency rules,not universal notch counts. Ratings do not replace legal/current collateral review. A credit memo records service stress,ratio definitions,liquidity gaps,priority maps and missing evidence rather than picks by coupon/security labels."
    }
  ],
  "concepts": [
    {
      "id": "fi16-business",
      "title": "Corporate credit|Corporate credit",
      "preview": "Cash capacity và claim-specific loss.|Cash capacity and claim-specific loss.",
      "text": "Industry/business/governance hỗ trợ analysis. Không chỉ EBITDA headline.|Industry,business and governance support analysis. Not just headline EBITDA.",
      "example": "Growth có thể hút working capital.|Growth can consume working capital.",
      "aliases": [
        "corporate credit"
      ],
      "related": []
    },
    {
      "id": "fi16-liquidity",
      "title": "Available liquidity|Available liquidity",
      "preview": "Cash dùng được và committed access.|Usable cash and committed access.",
      "text": "Match dates,currency và draw conditions. Restricted cash không tự net debt.|Match dates,currency and draw conditions. Restricted cash does not automatically net debt.",
      "example": "Uncommitted line chưa assured funding.|Uncommitted lines are not assured funding.",
      "aliases": [
        "available liquidity",
        "restricted cash"
      ],
      "related": []
    },
    {
      "id": "fi16-adjustments",
      "title": "Credit adjustments|Credit adjustments",
      "preview": "Definitions cần đối chiếu statements.|Reconcile definitions with statements.",
      "text": "Leases/one-offs không tùy ý thêm bỏ. Tránh double count.|Do not arbitrarily add/remove leases/one-offs. Avoid double counting.",
      "example": "Adjusted EBITDA cần debt basis compatible.|Adjusted EBITDA needs a compatible debt basis.",
      "aliases": [
        "credit adjustments"
      ],
      "related": []
    },
    {
      "id": "fi16-leverage",
      "title": "Debt/EBITDA và net debt|Debt/EBITDA and net debt",
      "preview": "Gross và net leverage khác.|Gross/net leverage differ.",
      "text": "Net cash chỉ theo definition usable đã nêu. Negative EBITDA không low risk.|Net only usable cash under stated definitions. Negative EBITDA is not low risk.",
      "example": "Debt 540,cash 90,EBITDA 180 →gross 3,net 2,5.|Debt 540,cash 90,EBITDA 180 →gross 3,net 2.5.",
      "aliases": [
        "debt/EBITDA",
        "net debt"
      ],
      "related": []
    },
    {
      "id": "fi16-coverage",
      "title": "Interest coverage|Interest coverage",
      "preview": "EBIT hoặc EBITDA trên interest.|EBIT or EBITDA over interest.",
      "text": "Ghi rõ numerator/expense basis. Không là DSCR nếu bỏ principal.|State numerator and expense basis. Not DSCR if principal is omitted.",
      "example": "EBIT 150/interest 30=5.|EBIT 150/interest 30=5.",
      "aliases": [
        "interest coverage"
      ],
      "related": []
    },
    {
      "id": "fi16-ffo",
      "title": "Funds from operations|Funds from operations",
      "preview": "Agency-defined analytic cash measure.|Agency-defined analytical cash measure.",
      "text": "Cần reconciliation và treatment working capital. Không dùng một definition cho mọi agency.|Reconcile and specify working-capital treatment. No universal agency definition.",
      "example": "FFO không mặc định bằng CFO.|FFO need not equal CFO.",
      "aliases": [
        "FFO",
        "funds from operations"
      ],
      "related": []
    },
    {
      "id": "fi16-security",
      "title": "Secured versus unsecured|Secured versus unsecured",
      "preview": "Collateral rights khác rank.|Collateral rights differ from rank.",
      "text": "Check prior liens,costs và legal recourse. Không guarantee full recovery.|Check prior liens,costs and recourse. Not full-recovery guarantee.",
      "example": "Collateral 70 sau costs 5 còn 65.|Collateral 70 less costs 5 leaves 65.",
      "aliases": [
        "secured debt",
        "unsecured debt"
      ],
      "related": []
    },
    {
      "id": "fi16-deficiency",
      "title": "Deficiency claim|Deficiency claim",
      "preview": "Phần secured claim chưa trả từ collateral.|Secured claim unpaid by collateral.",
      "text": "Recourse/rank theo law và contract. Ví dụ chỉ giả claim được tham gia unsecured pool.|Recourse/rank depends on law/contract. Example expressly permits unsecured-pool participation.",
      "example": "Face 80,collateral net 65 →deficiency 15.|Face 80,net collateral 65 →deficiency 15.",
      "aliases": [
        "deficiency claim"
      ],
      "related": []
    },
    {
      "id": "fi16-structural",
      "title": "Structural subordination|Structural subordination",
      "preview": "Khác cấp pháp nhân,khác assets access.|Different entity levels and asset access.",
      "text": "OpCo creditor được xét trước residual parent value. Khác contractual rank cùng entity.|OpCo creditors precede residual parent value. Different from contractual rank in one entity.",
      "example": "Consolidation không tạo guarantee.|Consolidation does not create guarantees.",
      "aliases": [
        "structural subordination"
      ],
      "related": []
    },
    {
      "id": "fi16-notching",
      "title": "Credit notching|Credit notching",
      "preview": "Issue adjustment theo agency framework.|Issue adjustment under agency rules.",
      "text": "Security/recovery và structure có thể ảnh hưởng. Không universal secured notch count.|Security,recovery and structure can matter. No universal secured-notch count.",
      "example": "Cùng issuer có issue ratings khác nhau.|One issuer may have different issue ratings.",
      "aliases": [
        "notching"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi16-fcf",
      "name": "Simple FCF trong credit case|Simple credit-case FCF",
      "eq": "FCF=CFO−Capex",
      "vars": "CFO:operating cash sau cash interest/tax trong case;Capex:cash investment cùng kỳ;FCF:simple remainder,không tự FCFF/FCFE.|CFO:operating cash after cash interest/tax in this case;Capex:same-period cash investment;FCF:simple remainder,not automatically FCFF/FCFE.",
      "example": "120−60=60.|120−60=60.",
      "trap": "Ghi classifications trước so peers.|State classifications before peer comparison."
    },
    {
      "id": "fi16-margin",
      "name": "Operating margin|Operating margin",
      "eq": "OM=frac(EBIT;Revenue)",
      "vars": "EBIT:operating profit sau D&A;Revenue:same-period sales;OM:decimal ratio.|EBIT:operating profit after D&A;Revenue:same-period sales;OM:decimal ratio.",
      "example": "150/1000=15%.|150/1000=15%.",
      "trap": "Không EBITDA margin.|Not EBITDA margin."
    },
    {
      "id": "fi16-leverage-formula",
      "name": "Gross debt/EBITDA|Gross debt/EBITDA",
      "eq": "L=frac(Debt;EBITDA)",
      "vars": "Debt:defined debt stock;EBITDA:positive annual flow cùng framework;L:times.|Debt:defined debt stock;EBITDA:positive annual flow under matching framework;L:times.",
      "example": "540/180=3 lần.|540/180=3 times.",
      "trap": "EBITDA≤0 không meaningful low multiple.|EBITDA≤0 does not imply a low-risk multiple."
    },
    {
      "id": "fi16-net-debt",
      "name": "Defined net debt/EBITDA|Defined net debt/EBITDA",
      "eq": "NL=frac(Debt−Cash_usable;EBITDA)",
      "vars": "Cash_usable:unrestricted transferable cash được phép net trong case;Debt,EBITDA:matching definitions;NL:times.|Cash_usable:unrestricted transferable cash allowed to net in the case;Debt/EBITDA:matching definitions;NL:times.",
      "example": "(540−90)/180=2,5.|(540−90)/180=2.5.",
      "trap": "Restricted 20 không được net trong ví dụ.|Restricted 20 is excluded in the example."
    },
    {
      "id": "fi16-coverage-formula",
      "name": "EBIT interest coverage|EBIT interest coverage",
      "eq": "IC=frac(EBIT;Interest)",
      "vars": "EBIT:operating profit cùng kỳ;Interest:defined positive interest expense cùng kỳ;IC:times. EBITDA coverage dùng EBITDA thay EBIT và phải relabel.|EBIT:period operating profit;Interest:matching positive defined interest expense;IC:times. EBITDA coverage substitutes EBITDA and needs its own label.",
      "example": "150/30=5 lần.|150/30=5 times.",
      "trap": "Không bỏ principal rồi gọi debt-service coverage.|Do not omit principal and call it debt-service coverage."
    },
    {
      "id": "fi16-cfo-debt",
      "name": "CFO/debt|CFO/debt",
      "eq": "CD=frac(CFO;Debt)",
      "vars": "CFO:annual operating cash dưới classification đã nêu;Debt:stock defined cùng credit framework;CD:decimal cash-flow/debt ratio.|CFO:annual operating cash under stated classifications;Debt:matching defined stock;CD:decimal cash-flow/debt ratio.",
      "example": "120/540≈22,222222%.|120/540≈22.222222%.",
      "trap": "FFO/debt khác nếu FFO khác CFO.|FFO/debt differs when FFO differs from CFO."
    },
    {
      "id": "fi16-debt-capital",
      "name": "Debt/capital trong case|Case debt/capital",
      "eq": "DC=frac(Debt;Debt+Equity)",
      "vars": "Debt/Equity:defined book stocks trong case,no preferred;DC:decimal ratio. Other frameworks may adjust.|Debt/Equity:defined book stocks in the case,no preferred;DC:decimal ratio;other frameworks may adjust.",
      "example": "540/(540+360)=60%.|540/(540+360)=60%.",
      "trap": "Không trộn market equity với book peer ratio tùy ý.|Do not arbitrarily mix market equity with book peer ratios."
    },
    {
      "id": "fi16-recovery",
      "name": "Claim recovery ratio|Claim recovery ratio",
      "eq": "RR=frac(Recovered;Claim)",
      "vars": "Recovered:allocated currency value sau stated costs/waterfall;Claim:defined creditor claim cùng basis;RR:fraction. Fictional liquidation assumptions.|Recovered:currency allocated after stated costs/waterfall;Claim:matching creditor claim;RR:fraction under fictional liquidation assumptions.",
      "example": "71/80=88,75%.|71/80=88.75%.",
      "trap": "Waterfall thật cần applicable law/priority.|Actual waterfalls require law/priority review."
    }
  ],
  "examples": [
    {
      "id": "fi16-case-ratios",
      "los": [
        1,
        2
      ],
      "title": "Credit memo của nhà sản xuất|A manufacturer credit memo",
      "facts": "Annual sales 1000,EBIT 150,D&A 30,interest 30,CFO 120 sau interest/tax,capex 60,debt 540,unrestricted transferable cash 90,restricted 20,equity 360,no preferred. Same currency/accounting perimeter.|Annual sales 1000,EBIT 150,D&A 30,interest 30,CFO 120 after interest/tax,capex 60,debt 540,unrestricted transferable cash 90,restricted 20,equity 360,no preferred;same currency/perimeter.",
      "answer": "EBITDA 180;OM 15%;gross leverage 3;net leverage 2,5;EBIT coverage 5,EBITDA coverage 6;CFO/debt 22,222222%;debt/capital 60%;FCF 60. Ratios cần trend/peer/stress,không tự assign rating.|EBITDA 180,OM 15%,gross 3,net 2.5,EBIT coverage 5,EBITDA coverage 6,CFO/debt 22.222222%,debt/capital 60%,FCF 60. Trends/peers/stress remain needed,not automatic ratings."
    },
    {
      "id": "fi16-case-stress",
      "los": [
        1,
        2
      ],
      "title": "EBITDA dương nhưng cash thiếu|Positive EBITDA with a cash shortfall",
      "facts": "Debt 540,cash usable 90;stress EBITDA 120,D&A 30,interest 45,CFO 70 after cash interest/tax,capex 80,no other flows.|Debt 540,usable cash 90;stress EBITDA 120,D&A 30,interest 45,CFO 70 after interest/tax,capex 80,no other flows.",
      "answer": "Gross leverage 4,5;net 3,75;EBIT 90/interest 45=2;FCF−10. Không dùng EBITDA 120 để khẳng định có 120 cash trả principal. Cần cash calendar/refinancing terms.|Gross 4.5,net 3.75,EBIT 90/interest 45=2,FCF−10. EBITDA 120 does not establish 120 cash for principal;check cash calendars/refinancing."
    },
    {
      "id": "fi16-case-maturity",
      "los": [
        1
      ],
      "title": "Maturity 200 trước funding chắc chắn|Maturity 200 and uncertain funding",
      "facts": "Period sources usable opening cash 90+CFO 120 after interest/tax;capex 60,maturity principal 200;no fees/other flows. A separate committed revolver 80 has sufficient tenor and all draw conditions satisfied by case assumption.|Usable opening cash 90+CFO 120 after interest/tax,capex 60,principal maturity 200,no other flows/fees. Separate committed revolver 80 has enough tenor and all draw conditions satisfied in the case.",
      "answer": "Before borrowing available 150,gap 50. Draw 50 covers gap,leaves 30 undrawn facility capacity;không gọi điều này là earned profit hoặc sustainable solvency. Nếu draw conditions không thỏa thì backup chưa chắc accessible.|Pre-borrowing 150 leaves gap 50;drawing 50 covers it and leaves 30 undrawn capacity. This is not earned profit or proof of lasting solvency;failed draw conditions would change access."
    },
    {
      "id": "fi16-case-waterfall",
      "los": [
        3
      ],
      "title": "Secured recovery cộng deficiency đúng một lần|Secured recovery plus deficiency once",
      "facts": "Fictional single-entity liquidation:collateral proceeds 70,costs prior 5,secured claim 80. Deficiency expressly allowed as pari-passu general unsecured claim;other unsecured claims 85;net unencumbered assets 40. No other priority claims/taxes/costs,subordination or guarantees.|Fictional single-entity liquidation:collateral 70,prior costs 5,secured claim 80;deficiency allowed pari passu in general unsecured pool;other unsecured 85,net unencumbered assets 40;no other claims,costs,subordination or guarantees.",
      "answer": "Collateral pays 65;deficiency 15 enters unsecured pool 100. Distribute 40:secured deficiency receives 6,other unsecured 34. Secured total 71,recovery 88,75%;other unsecured 40%. Equity 0. Không distribute collateral 65 hai lần hoặc hứa framework này là luật mọi nước.|Collateral pays 65;deficiency 15 joins unsecured pool 100. Of 40,deficiency gets 6 and other unsecured 34. Secured total 71/recovery 88.75%;other unsecured 40%;equity 0. Do not double-count 65 or universalize this fictional law."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi16-q01",
      "question": "Positive EBITDA có tự đủ cash principal?|Does positive EBITDA prove enough principal cash?",
      "options": [
        "Không;WC,capex,tax/interest và timing còn cần|No;WC,capex,tax/interest and timing matter",
        "Có|Yes",
        "Có nếu issuer lớn|Yes for large issuers"
      ],
      "correct": 0,
      "explanation": "EBITDA không debt-service cash.|EBITDA is not debt-service cash.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi16-q02",
      "question": "Peer leverage threshold có áp mọi industry cùng mức?|One peer leverage threshold for every industry?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu all listed|Yes if all listed"
      ],
      "correct": 0,
      "explanation": "Business volatility và asset needs khác.|Business volatility/assets differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi16-q03",
      "question": "Sources cash 90+CFO 120,capex 60,maturity 200,no other flows. Pre-borrowing gap?|Cash 90+CFO 120,capex 60,maturity 200,no other flows. Pre-borrowing gap?",
      "options": [
        "50|50",
        "150|150",
        "110|110"
      ],
      "correct": 0,
      "explanation": "200−(90+120−60).|200−(90+120−60).",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi16-q04",
      "question": "Uncommitted funding quote có assured draw?|Does an uncommitted funding quote assure drawing?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu low coupon|Yes at low coupon"
      ],
      "correct": 0,
      "explanation": "Commitment/conditions cần xác minh.|Verify commitments/conditions.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi16-q05",
      "question": "Debt-funded buyback có thể tác động creditor risk?|Can a debt-funded buyback affect creditor risk?",
      "options": [
        "Có,leverage/liquidity có thể yếu đi|Yes,leverage/liquidity may weaken",
        "Không bao giờ|Never",
        "Luôn giảm risk|Always reduces risk"
      ],
      "correct": 0,
      "explanation": "Shareholder/creditor incentives có thể khác.|Shareholder/creditor incentives can differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi16-q06",
      "question": "FFO có mặc định bằng CFO hoặc EBITDA không?|Is FFO automatically equal to CFO or EBITDA?",
      "options": [
        "Không;agency definition và reconciliation cần rõ|No;specify agency definition/reconciliation",
        "Có|Yes",
        "Có nếu same currency|Yes with one currency"
      ],
      "correct": 0,
      "explanation": "Treatment WC/adjustments khác.|WC/adjustment treatment differs.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi16-q07",
      "question": "Debt 540,positive EBITDA 180. Gross leverage?|Debt 540,positive EBITDA 180. Gross leverage?",
      "options": [
        "3|3",
        "2,5|2.5",
        "0,333333|0.333333"
      ],
      "correct": 0,
      "explanation": "540/180.|540/180.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi16-q08",
      "question": "Debt 540,usable cash 90,restricted 20 không được net,EBITDA 180. Net leverage?|Debt 540,usable cash 90,restricted 20 excluded,EBITDA 180. Net leverage?",
      "options": [
        "2,5|2.5",
        "2,388889|2.388889",
        "3|3"
      ],
      "correct": 0,
      "explanation": "(540−90)/180.|(540−90)/180.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi16-q09",
      "question": "EBIT 150,interest 30. EBIT coverage?|EBIT 150,interest 30. EBIT coverage?",
      "options": [
        "5|5",
        "6|6",
        "0,2|0.2"
      ],
      "correct": 0,
      "explanation": "150/30.|150/30.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi16-q10",
      "question": "CFO 120 annual,defined debt 540. CFO/debt %?|Annual CFO 120,defined debt 540. CFO/debt %?",
      "options": [
        "22,222222%|22.222222%",
        "3%|3%",
        "45%|45%"
      ],
      "correct": 0,
      "explanation": "120/540×100.|120/540×100.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi16-q11",
      "question": "Debt 540,book equity 360,no preferred. Defined debt/capital?|Debt 540,book equity 360,no preferred. Defined debt/capital?",
      "options": [
        "60%|60%",
        "150%|150%",
        "40%|40%"
      ],
      "correct": 0,
      "explanation": "540/900.|540/900.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi16-q12",
      "question": "Debt/EBITDA âm do EBITDA âm có chứng minh low leverage risk?|Does negative debt/EBITDA from negative EBITDA prove low leverage risk?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu debt fixed|Yes for fixed debt"
      ],
      "correct": 0,
      "explanation": "Multiple có thể uninformative.|The multiple can be uninformative.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi16-q13",
      "question": "Secured có guarantee full recovery?|Does secured guarantee full recovery?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu senior|Yes if senior"
      ],
      "correct": 0,
      "explanation": "Collateral,costs và priority ảnh hưởng.|Collateral,costs and priority matter.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi16-q14",
      "question": "Structural subordination khác contractual subordination ở đâu?|How does structural differ from contractual subordination?",
      "options": [
        "Khác legal-entity asset access so rank cùng entity|Entity asset access versus rank within an entity",
        "Chỉ khác coupon|Only coupon differs",
        "Không khác|No difference"
      ],
      "correct": 0,
      "explanation": "Map legal claims trước consolidated ratios.|Map legal claims before consolidated ratios.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi16-q15",
      "question": "Theo fictional terms:secured 80 nhận collateral 65,deficiency 15 cùng rank unsecured 85;unencumbered 40,no other claims. Secured total recovery currency?|Fictional terms:secured 80 gets collateral 65,deficiency 15 pari passu with unsecured 85;unencumbered 40,no other claims. Secured total cash?",
      "options": [
        "71|71",
        "80|80",
        "105|105"
      ],
      "correct": 0,
      "explanation": "65+40×15/(15+85).|65+40×15/(15+85).",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi16-q16",
      "question": "Cùng fictional waterfall:secured total 71/claim 80. Recovery %?|Same fictional waterfall:secured total 71/claim 80. Recovery %?",
      "options": [
        "88,75%|88.75%",
        "100%|100%",
        "40%|40%"
      ],
      "correct": 0,
      "explanation": "71/80.|71/80.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi16-q17",
      "question": "Consolidated assets có tự parent bond claim lên all subsidiary assets?|Do consolidated assets automatically give parent bonds claims on all subsidiary assets?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu cùng logo|Yes with the same logo"
      ],
      "correct": 0,
      "explanation": "Entity/guarantee scope quyết định.|Entity/guarantee scope matters.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi16-q18",
      "question": "Secured issue rating luôn cao hơn đúng 2 notches?|Are secured issue ratings always exactly 2 notches higher?",
      "options": [
        "Không;agency/claim framework khác|No;agency/claim frameworks differ",
        "Có|Yes",
        "Có nếu HY|Yes for HY"
      ],
      "correct": 0,
      "explanation": "Không universal notching rule.|No universal notching rule.",
      "type": "application"
    }
  ],
  "recall": "Credit memo cần gì ngoài ratios để chọn đúng claim?|What does a credit memo need beyond ratios?",
  "recallAnswer": "Business stress,cash timing,funding access,definition adjustments,legal entity/security/priority,guarantees và evidence gaps.|Business stress,cash timing,funding access,adjustments,entity/security/priority,guarantees and evidence gaps."
});})();
