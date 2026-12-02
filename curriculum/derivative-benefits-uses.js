/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "derivative-benefits-uses",
  "batch": 71,
  "pdfPage": 23,
  "moduleTitle": "Derivative Benefits, Risks, and Issuer and Investor Uses",
  "title": "Ứng dụng phái sinh: hedge, exposure và quản trị rủi ro|Derivative Benefits, Risks, and Issuer and Investor Uses",
  "lead": "Bắt đầu từ rủi ro kinh doanh hoặc mục tiêu portfolio, rồi chọn contract. Đánh giá combined position, dated cash needs và basis thay vì chỉ nhìn derivative P&L.|Start from a business risk or portfolio objective, then select a contract. Evaluate the combined position, dated cash needs and basis rather than derivative P&L alone.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/derivative-benefits-risks-and-issuer-and-investor-uses"
    ],
    [
      "CFA · 2027 scope",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "Phân tích lợi ích và rủi ro của việc dùng phái sinh.|Assess the benefits and risks of derivatives.",
    "So sánh ứng dụng của doanh nghiệp phát hành và nhà đầu tư.|Compare corporate-issuer and investment applications."
  ],
  "losLinks": [
    [
      [
        "d03-hedge",
        "d03-speculation",
        "d03-basis",
        "d03-wrongway",
        "d03-liquidity",
        "d03-accounting",
        "d03-discovery"
      ],
      [
        "d03-commodity-cost",
        "d03-protective-profit",
        "d03-covered-profit"
      ]
    ],
    [
      [
        "d03-hedge",
        "d03-basis",
        "d03-overlay",
        "d03-equitization",
        "d03-protective",
        "d03-covered",
        "d03-mismatch",
        "d03-total-return-swap"
      ],
      [
        "d03-fx-receipts",
        "d03-commodity-cost",
        "d03-floating-debt",
        "d03-equitize",
        "d03-protective-profit",
        "d03-covered-profit"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d03-purpose",
      "title": "1. Hedge, speculation và arbitrage là mục đích khác|1. Hedging, speculation and arbitrage differ",
      "text": "Hedging nhằm giảm một exposure đang có hoặc dự kiến; speculation chủ động nhận risk theo view; arbitrage khai thác pricing inconsistency bằng các legs theo assumptions, không phải mọi trade nhìn có vẻ chắc lời. Một long oil future có thể là hedge cho airline cần mua fuel nhưng speculation cho người không có exposure liên quan. Derivatives có thể thay exposure nhanh, với ít initial cash hơn mua underlying; đó là capital efficiency nhưng cũng tạo leverage và funding demands. Price discovery có thể truyền thông tin từ active futures markets sang cash markets; market completeness cho phép tách và giao rủi ro tới người sẵn sàng chịu. Lợi ích không guarantee liquidity hoặc social outcome cho mọi product. Gọi một trade hedge cần chứng minh exposure, quantity, timing và reference match, không chỉ gắn nhãn.|Hedging reduces an existing/expected exposure; speculation intentionally takes risk based on a view; arbitrage combines legs against inconsistent prices under stated assumptions, rather than labels any apparently safe bet. Long oil futures can hedge an airline input or speculate for an unrelated trader. Derivatives can adjust exposure quickly with less initial cash than cash assets, providing capital efficiency alongside leverage and funding demands. Active futures can aid price discovery; additional contracts let risks be separated and allocated to willing bearers. Benefits do not guarantee universal liquidity or favorable outcomes. Establish exposure, quantity, timing and reference fit before calling a trade a hedge."
    },
    {
      "los": [
        1
      ],
      "id": "d03-risks",
      "title": "2. Risk không biến mất: nó đổi vị trí và thời điểm|2. Risk moves rather than disappears",
      "text": "Derivatives có market, leverage, counterparty, basis, liquidity, operational, legal và model risks. Market risk giảm ở một factor có thể đổi thành margin-funding hoặc counterparty exposure. Ví dụ exporter short USD forward để giảm VND revenue volatility: USD lên giá làm derivative lỗ nhưng invoice worth nhiềuVND hơn; cash hai legs có thể tới khác ngày. Wrong-way risk là counterparty suy yếu đúng lúc contract exposure tăng, không chỉ hai rủi ro độc lập. Model outputs phụ thuộc inputs, valuation assumptions và liquidity; mark dương không đảm bảo close-out đúng giá. Netting/collateral có điều kiện và không xử lý sai hedge size. Quản trị cần position limits, independent valuation, reconciliation, approval và liquidity plan trước trade, không đợi loss xuất hiện.|Derivatives carry market, leverage, counterparty, basis, liquidity, operational, legal and model risks. Reducing one factor can introduce margin funding or counterparty exposure. An exporter’s short-dollar forward loses when dollars rise while its invoice gains VND value; cash dates can differ. Wrong-way risk means counterparty weakness coincides with rising exposure, not simply two unrelated risks. Marks depend on inputs, models and liquidity; positive value need not be realizable at the model price. Conditional netting/collateral cannot fix hedge sizing. Use limits, independent valuation, reconciliation, approval and liquidity planning before trading."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d03-fx",
      "title": "3. FX: hedge phải theo chiều của invoice|3. FX: hedge the invoice direction",
      "text": "Importer cần mua foreign currency thường long currency forward để khóa domestic cost; exporter sẽ nhận foreign currency thường short để khóa domestic proceeds. Quote ở đây VND/USD: sốVND để mua 1 USD. Exporter nhận 100.000 USD, short 26.000; spot 27.000: invoice 2,7 tỷ, forward−100 triệu, total 2,6 tỷ. Spot 25.000: invoice 2,5 tỷ, forward+100 triệu, total 2,6 tỷ. Không kết luận hedge thất bại vì lỗ 100 triệu riêngforward. Nếu actual receipt chỉ 80.000 USD nhưng short 100.000, extra 20.000 tạo exposure; match quantity, date và certainty. Option giữ favorable FX upside đổi premium; FX swap/cross-currency swap có mục đích liquidity/cash-stream khác single outrightforward. Bài không suy mọi currency denomination có cùng legal/collateral risk.|Importers needing foreign currency often buy it forward; exporters expecting it often sell forward. Our quote is VND/USD, VND per dollar. An exporter receiving 100,000 USD and selling at 26,000 gets invoice value 2.7 billion at spot 27,000 plus forward−100 million, total 2.6 billion. At 25,000, it gets 2.5 billion plus 100 million, total 2.6 billion. A derivative loss alone does not show hedge failure. An actual receipt of 80,000 against 100,000 sold leaves excess 20,000 exposure. Match amount, date and certainty. Options preserve favorable movements for premium; FX/cross-currency swaps can address different liquidity/cash-stream objectives from outright forwards."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d03-commodity",
      "title": "4. Commodity hedge và basis phải ghi dấu|4. Commodity hedges require a basis sign",
      "text": "Dùng basis b=S−F, spot local trừ futures quote tại lúc close hedge. Producer bán future để bảo vệ sale price; buyer mua future để bảo vệ purchase cost. Với matched quantity Q, no funding/fees, cumulative long futures cashQ(F_T−F_0): buyer physical costQS_T trừ hedgecash bằngQ(F_0+b_T). Short producer physical receiptsQS_T cộng shortcashQ(F_0−F_T) cũng bằngQ(F_0+b_T). F_0=80, S_T=76, F_T=75, b_T=1: effective price 81. Buyer không khóa đúng 80 vì basis; producer có effective sale 81. Trên 10.000 units, long futuresloss 50.000, physicalcost 760.000, netcost 810.000. Grade, location, maturity, close-out date và quantity làm basis đổi. Không lấy identity này làm dự báobasis hoặc bỏ funding risk khi derivatives cash đã settled hàng ngày.|Use basis b=S−F, local spot minus the futures quote at hedge close. Producers short futures against sales; buyers go long against purchases. With matched Q, no funding/fees and long cash Q(F_T−F_0), buyer spot cost less hedge cash equals Q(F_0+b_T). Producer spot receipts plus short cash also equal Q(F_0+b_T). At F_0=80, S_T=76, F_T=75, b_T=1, effective price is 81 rather than exactly 80. On 10,000 units, the buyer’s futures loss 50,000 plus physical cost 760,000 gives net cost 810,000. Grade, location, maturity, close date and quantity affect basis. This identity forecasts neither basis nor the funding cost of daily cash settlement."
    },
    {
      "los": [
        2
      ],
      "id": "d03-rates",
      "title": "5. Borrower floating debt cộng swap|5. Floating-rate debt plus a swap",
      "text": "Issuer vay N với interest rate L+s, muốn bớt benchmark-rate volatility. Payfixed K/receivefloating L cùng notional, reset, index, accrual và dates tạo total interest costNα(K+s), nếu credit spread s cố định và không other costs. N 10 triệu, s 1,5%, K 4%, annualα 1. L 6%: debt 750.000, swap receipt 200.000, net 550.000. L 2%: debt 350.000, swap payment 200.000, net 550.000. Hedge không xóa issuer credit risk hoặc spread/covenant/refinancing risk; index mismatch, reset lag, notional amortization và collateral funding có thể làm cost khác. Issuer đã vay fixed mà muốn floating có thể receivefixed/payfloating; phải kiểm tra có đang offset đúng underlying hay chỉ tạo thêm rate bet.|An issuer owing N at L+s can payfixed K/receivefloating L to reduce benchmark-rate variability. Matched notional, index, resets, accrual and dates yield total interest Nα(K+s), with fixed spread and no extra costs. N 10 million, s 1.5%, K 4%, α 1: at L 6%, debt 750,000 less swap receipt 200,000 gives 550,000. At L 2%, debt 350,000 plus swap payment 200,000 also gives 550,000. Credit, spread, covenant and refinancing risks remain. Index/reset mismatches, amortization and collateral costs can break the simple result. A fixed borrower seeking floating exposure may use the reverse swap, but must establish whether it offsets debt or adds a rate bet."
    },
    {
      "los": [
        2
      ],
      "id": "d03-investor",
      "title": "6. Investor overlays và cash equitization|6. Investor overlays and cash equitization",
      "text": "Investor có thể giữ cash để thanh khoản nhưng dùng equity-index futures tạo temporary market exposure, còn gọi cash equitization. Với futures reference 4.000, multiplier 50, index exposure mỗi contract 200.000. Muốn thêm 2 triệu beta-one index notional trong simplified case, dùng 10 contracts; đó không purchase underlying shares và chưa bảo đảm actual portfolio beta/return. Futures cho directional exposure không tự thay dividend, cash interest, fees và funding conditions; cash không phải luôn fully available vì collateral cần. Investor muốn giảm market beta có thể short index overlay, nhưng stock-specific risk và hedge mismatch còn. Duration overlays dùng bond futures/swaps cần DV 01/duration matching thay dollar notional đơn thuần; sizing đó ở module sau. Đừng dùng 10 contracts như universal rule cho mọi index/portfolio.|An investor can retain cash while using index futures for temporary equity exposure, called cash equitization. At quote 4,000 and multiplier 50, reference exposure is 200,000 per contract. A simplified 2-million beta-one target requires 10 contracts, not purchase of the underlying shares or guaranteed portfolio beta/return. Futures do not automatically reproduce dividends, cash interest, fees or funding conditions; some cash supports collateral. Short index overlays can reduce market beta while leaving stock-specific and mismatch risks. Duration overlays require DV 01/duration matching rather than dollar notionals alone, developed later. Ten contracts is not universal across indices or portfolios."
    },
    {
      "los": [
        2
      ],
      "id": "d03-downside",
      "title": "7. Protective put và covered call: bảo vệ gì?|7. Protective puts and covered calls: what is protected?",
      "text": "Investor mua stock 100 và putK 95, premium 3, mỗishare, no dividends/funding/fees; terminal combined value S_T+max(95−S_T,0)=max(S_T,95). Stock xuống 70 thì combinedvalue 95, simple profit 95−103=−8; stock 120 thì profit 17. Put tạo terminal floor sau trả premium, không bảo đảm không lỗ. Floor này giả put counterparty/clearing performs và position được giữ matched tớiT; interim price/close-out có thể khác. Covered call nhận premium đổi việc giao upside vượt strike; không insurance đầy đủ cho stock crash. Với callK 110, premium 4, stock 100: S_T 70 cho stock 70+call 0+premium 4, simple profit−26. Tại 120: stockgain 20−callpay 10+premium 4=14. Nhìn portfolio payoffs thay vì gán nhận premium là income khôngrisk.|Buy stock 100 plus a putK 95/premium 3 per share, without dividends, funding or fees. Terminal stock+put value is max(S_T,95). At 70, value 95 and simple profit 95−103=−8; at 120, profit 17. The put buys a terminal floor, not zero-loss insurance. It assumes matched positions held toT and performance; interim liquidation can differ. A covered call earns premium by giving up upside above strike rather than fully insuring crashes. Stock 100 plus short callK 110/premium 4 yields simple profit−26 at stock 70 and 14 at 120. Assess combined payoffs rather than treat premium as risk-free income."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d03-credit",
      "title": "8. Credit overlay và residual risk|8. Credit overlays and residual risk",
      "text": "Bond investor mua CDS protection để giảm default exposure, hoặc seller bán protection để thêm credit exposure mà không mua cashbond. Hedged bond+CDS vẫn có basis giữa deliverable obligations, seniority, maturity, reference entity và cashbond, phí protection, funding, counterparty và event-definition risks. Mark-to-market spread hedging trước default không bảo đảm bằng simple terminal loss formula. Total-return swap có thể đổi totalreturn một asset lấy financing leg, thêm market/income exposure; không đồng nhất với CDS chỉ bảo vệ defined credit events. Issuer/corporate có thể quản trị customer/counterparty exposure nhưng phải hợp lệ theo docs. Không suy transfer creditrisk xóa default của underlying borrower hoặc biến derivative thành sovereignguaranteed.|Bond investors can buy CDS protection to reduce default exposure; selling protection can add credit exposure without buying cash bonds. Bond-plus-CDS still has deliverability, seniority, maturity, reference, basis, fees, funding, counterparty and event-definition risks. Pre-default spread-value hedging is not guaranteed by a simple terminal-loss formula. A total-return swap exchanges an asset total-return leg for financing, creating broader market/income exposure than a CDS. Corporates can manage customer/counterparty exposure subject to actual documents. Credit-risk transfer neither prevents borrower default nor creates a sovereign guarantee."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d03-governance",
      "title": "9. Hedge policy: từ mục tiêu đến kiểm tra|9. Hedge policy: objective, implementation and review",
      "text": "Viết exposure amount, currency, factor và dates; định nghĩa mục tiêu như ổn định domestic cash cost hoặc giảm portfolio beta; chọn instrument phù hợp certainty/asymmetry; size theo units hoặc sensitivity; test base/stress, cancellation, basis và liquidity. Đặt approved counterparties, tenor/size limits, collateral plan, independent marks, confirmation và monitoring. Đánh giá success theo combined cash/economic objective, không chỉ derivative P&L. Economic hedge khác hedge accounting: designation/documentation/effectiveness requirements theo reporting framework cần phân tích riêng; gọi hedge không tự làm P&L/OCI treatment đúng. Sau trade, reconcile invoice/debt/portfolio thực tế với hedge và resize có kiểm soát khi exposure đổi. Nếu không hiểu settlement và worst cash need, đừng dùng low initial margin làm lý do tăng notional.|Document amount, currency, factor and dates; define an objective such as domestic cash-cost stability or lower portfolio beta; choose certainty/asymmetry; size by units or sensitivities; stress cancellation, basis and liquidity. Set counterparties, tenor/size limits, collateral plans, independent marks, confirmation and monitoring. Judge combined cash/economic outcomes rather than derivative P&L alone. An economic hedge does not automatically meet accounting designation, documentation or effectiveness requirements; reporting is a separate analysis. Reconcile changing invoices, debt or portfolio exposure and resize with controls. Low initial margin is no reason to enlarge a position when settlement and stressed cash needs are unclear."
    }
  ],
  "concepts": [
    {
      "id": "d03-hedge",
      "title": "Phòng ngừa rủi ro|Hedge",
      "preview": "Giảm exposure có sẵn/dự kiến theo mục tiêu.|Reduces existing/expected exposure against an objective.",
      "text": "Phải đánh giá underlying+derivative. Derivative loss không tự hedge failure.|Evaluate underlying plus derivative; derivative losses alone do not imply failure.",
      "example": "Exporter invoice tăng 100 triệu, forward giảm 100 triệu.|Exporter invoice gains 100 million while the forward loses 100 million.",
      "aliases": [
        "hedge",
        "hedging"
      ],
      "related": [
        "d03-speculation",
        "d03-basis",
        "d03-mismatch",
        "d03-liquidity"
      ]
    },
    {
      "id": "d03-speculation",
      "title": "Đầu cơ theo nhận định|Speculation",
      "preview": "Chủ động nhận market risk.|Intentionally takes market risk.",
      "text": "Cùng contract có thể hedge hoặc speculate tùy underlying exposure.|The same contract hedges or speculates depending on underlying exposure.",
      "example": "Long oil không có input need là directional bet.|Long oil without an input need is a directional bet.",
      "aliases": [
        "speculation"
      ],
      "related": []
    },
    {
      "id": "d03-basis",
      "title": "Chênh lệch spot–futures|Basis",
      "preview": "Bài dùng b=S−F.|Here, b=S−F.",
      "text": "Basis sign không universal; match location, grade, maturity và close-date.|Sign conventions vary; match location, grade, maturity and close dates.",
      "example": "S 76, F 75⇒basis+1.|S 76, F 75⇒basis+1.",
      "aliases": [
        "basis",
        "basis risk"
      ],
      "related": []
    },
    {
      "id": "d03-wrongway",
      "title": "Rủi ro tương quan bất lợi với counterparty|Wrong-way risk",
      "preview": "Exposure tăng khi khả năng trả của counterparty giảm.|Exposure rises as counterparty strength deteriorates.",
      "text": "Không chỉ credit risk và market risk tồn tại độc lập.|Not merely independent credit and market risks.",
      "example": "Protection seller yếu đúng lúc reference credit default.|A protection seller weakens when reference credit defaults.",
      "aliases": [
        "wrong-way risk"
      ],
      "related": []
    },
    {
      "id": "d03-overlay",
      "title": "Lớp điều chỉnh exposure|Derivative overlay",
      "preview": "Thay factor exposure bên trên portfolio đang có.|Adjusts factor exposure over an existing portfolio.",
      "text": "Notional chỉ sizing sơ bộ; beta, DV 01 và cash constraints cần match.|Notional is preliminary sizing; match beta, DV 01 and cash constraints.",
      "example": "Short index có thể giảm beta nhưng giữ stock risk.|Short indices can reduce beta while stock-specific risk remains.",
      "aliases": [
        "derivative overlay",
        "overlay"
      ],
      "related": [
        "d03-equitization",
        "d03-protective",
        "d03-covered"
      ]
    },
    {
      "id": "d03-equitization",
      "title": "Dùng futures tạo equity exposure cho cash|Cash equitization",
      "preview": "Temporary market exposure bằng index futures.|Temporary equity exposure via index futures.",
      "text": "Không mua shares hoặc guarantee exact equityreturn; cash interest, dividends, fees và margin matter.|Not share ownership or guaranteed exact equity returns; cash interest, dividends, fees and margin matter.",
      "example": "Target 2 triệu, contract 200 k⇒10 trong simplified case.|Target 2 million, contract 200 k⇒10 in the simplified case.",
      "aliases": [
        "cash equitization"
      ],
      "related": []
    },
    {
      "id": "d03-protective",
      "title": "Cổ phiếu cộng quyền chọn bán|Protective put",
      "preview": "Mua downside floor đổi premium.|Buys a downside floor for premium.",
      "text": "Terminal floor giả held matched đến expiry và performance; không floor interim market price hoặc zero loss.|Terminal floor assumes matching/performance to expiry; not an interim price or zero-loss guarantee.",
      "example": "Stock 100, put 95/p 3⇒worst simple profit−8.|Stock 100, put 95/p 3⇒worst simple profit−8.",
      "aliases": [
        "protective put"
      ],
      "related": [
        "d03-covered",
        "d03-hedge"
      ]
    },
    {
      "id": "d03-covered",
      "title": "Cổ phiếu cộng bán call|Covered call",
      "preview": "Premium đổi upside vượt strike.|Premium in exchange for upside above strike.",
      "text": "Không full downside insurance; underlying crash risk còn.|Not full downside insurance; underlying crash risk remains.",
      "example": "Stock 100, call 110/p 4, S 70⇒profit−26.|Stock 100, call 110/p 4, S 70⇒profit−26.",
      "aliases": [
        "covered call"
      ],
      "related": []
    },
    {
      "id": "d03-mismatch",
      "title": "Hedge không khớp exposure|Hedge mismatch",
      "preview": "Khác quantity, timing, reference hoặc sensitivity.|Different quantity, timing, reference or sensitivity.",
      "text": "Cần monitor exposure thực tế. Forecast invoice có thể không materialize.|Monitor actual exposure; forecast invoices may not materialize.",
      "example": "Receipt 80 k USD nhưng short 100 k tạo excess 20 k.|An 80 k-USD receipt against 100 k short leaves 20 k excess.",
      "aliases": [
        "hedge mismatch",
        "overhedge"
      ],
      "related": []
    },
    {
      "id": "d03-liquidity",
      "title": "Thanh khoản và funding của hedge|Hedge liquidity risk",
      "preview": "Khả năng close trade và trả cash đúng ngày.|Ability to close positions and fund dated cash.",
      "text": "Terminal offset không đảm bảo collateral lúc giữa kỳ; market depth có thể giảm trong stress.|Terminal offsets do not ensure interim collateral; market depth can deteriorate in stress.",
      "example": "Asset sale chưa tới nhưng margin call hôm nay.|The asset sale is later but margin is due today.",
      "aliases": [
        "hedge liquidity risk",
        "funding risk"
      ],
      "related": []
    },
    {
      "id": "d03-accounting",
      "title": "Economic hedge và hedge accounting|Economic hedge versus hedge accounting",
      "preview": "Giảm risk khác reporting qualification.|Risk reduction differs from accounting qualification.",
      "text": "Không infer treatment P&L/OCI từ label; framework và documentation cần riêng.|Do not infer P&L/OCI treatment from labels; frameworks/documentation require separate analysis.",
      "example": "Invoice hedge đúng direction chưa tự qualify reporting.|A correctly directed invoice hedge does not automatically qualify for reporting.",
      "aliases": [
        "hedge accounting",
        "economic hedge"
      ],
      "related": [
        "d03-hedge"
      ]
    },
    {
      "id": "d03-discovery",
      "title": "Khám phá giá|Price discovery",
      "preview": "Markets góp thông tin vào reference prices.|Markets contribute information to reference prices.",
      "text": "Không bảo đảm futures là unbiased forecast cho mọi asset/horizon.|Does not guarantee an unbiased futures forecast for every asset/horizon.",
      "example": "Active commodity futures phản ánh supply/demand và carry.|Active commodity futures reflect supply/demand and carry.",
      "aliases": [
        "price discovery"
      ],
      "related": []
    },
    {
      "id": "d03-total-return-swap",
      "title": "Hoán đổi tổng lợi suất|Total-return swap",
      "preview": "Trao totalreturn asset lấy financing leg theo terms.|Exchanges an asset total-return leg for financing under terms.",
      "text": "Total-return receiver nhận/pays asset price changes và income đã định, đổi financing payments. Có market, credit, counterparty và funding exposure, không chỉ credit-event protection.|The total-return receiver receives/pays defined asset price changes and income in exchange for financing. Market, credit, counterparty and funding exposures remain; this is not only credit-event protection.",
      "example": "Bond total-return leg có thể gồm coupon và price loss, khác CDS chỉ trả khi event theo terms.|A bond total-return leg may include coupon and price losses, unlike event-contingent CDS protection.",
      "aliases": [
        "total-return swap",
        "total return swap"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "d03-fx-receipts",
      "name": "Exporter short FX forward: combined proceeds|Exporter short-FX-forward combined proceeds",
      "eq": "R=Q×S_T+Q×(K−S_T)=Q×K",
      "vars": "Q: USD received và hedged, cùng size/date; S_T, K: VND/USD; R: VND proceeds; cash-settled matched forward, no costs/default/funding.|Q: USD received and hedged, same size/date; S_T, K: VND/USD; R: VND proceeds; matched cash-settled forward, no costs/default/funding.",
      "example": "100.000 × 27.000+100.000 ×(26.000−27.000)=2,6 tỷ.|100,000 × 27,000+100,000 ×(26,000−27,000)=2.6 billion.",
      "trap": "Không dùng derivative P&L riêng để judge hedge.|Do not judge the hedge by derivative P&L alone."
    },
    {
      "id": "d03-commodity-cost",
      "name": "Long commodity hedge: effective purchase cost|Long commodity hedge: effective purchase cost",
      "eq": "C=Q×S_T−Q×(F_T−F_0)=Q×(F_0+b_T)",
      "vars": "Q: matched units; S_T: local spot currency/unit; F_T, F_0: futures quotes same units; b_T=S_T−F_T; C: cost, no fees/funding/default.|Q: matched units; S_T: local spot currency/unit; F_T, F_0: matched-unit futures quotes; b_T=S_T−F_T; C: cost, no fees/funding/default.",
      "example": "10.000 × 76−10.000 ×(75−80)=810.000.|10,000 × 76−10,000 ×(75−80)=810,000.",
      "trap": "Basis làm effective price khác F_0; short-sale proceeds có cùng identity.|Basis can move effective price away from F_0; short-sale proceeds follow the same identity."
    },
    {
      "id": "d03-floating-debt",
      "name": "Floating debt cộng pay-fixed swap|Floating debt plus pay-fixed swap",
      "eq": "C=N×α×(L+s)−N×α×(L−K)=N×α×(K+s)",
      "vars": "N: matched notional; α: accrual year fraction; L: same floating index/reset; s: fixed credit spread; K: swapfixed rate; C: net interest cost, no fees/default/funding.|N: matched notional; α: accrual year fraction; L: same floating index/reset; s: fixed debt spread; K: swap fixed rate; C: net interest cost, no fees/default/funding.",
      "example": "10 triệu×(4%+1,5%)=550.000 mỗi năm.|10 million×(4%+1.5%)=550,000 annually.",
      "trap": "Index/date/size mismatch hoặc changing spread làm identity không fit.|Index/date/size mismatches or changing spreads can break the fit."
    },
    {
      "id": "d03-equitize",
      "name": "Index contract count đơn giản|Simple index contract count",
      "eq": "n=frac(E;F×q)",
      "vars": "E: desired beta-one index reference exposure, currency; F: quote indexpoints; q: currency/point/contract; n: contracts; rounding/actual beta/basis ngoài simple case.|E: desired beta-one index reference exposure, currency; F: index-point quote; q: currency/point/contract; n: contracts; rounding/actual beta/basis outside the simple case.",
      "example": "2.000.000/(4.000 × 50)=10.|2,000,000/(4,000 × 50)=10.",
      "trap": "Notional match không guarantee hedge/return hoàn hảo.|Notional matching does not guarantee perfect hedging/returns."
    },
    {
      "id": "d03-protective-profit",
      "name": "Simple protective-put profit/unit|Simple protective-put profit/unit",
      "eq": "Π=S_T+max(K−S_T;0)−S_0−p_0",
      "vars": "S_0: stock purchase cost; p_0: put premium; K: put strike; S_T: stock price expiry; matched Europeanput, per share, no dividends/funding/fees/default.|S_0: stock purchase cost; p_0: put premium; K: put strike; S_T: expiry stock price; matched European put, per share, no dividends/funding/fees/default.",
      "example": "70+25−100−3=−8.|70+25−100−3=−8.",
      "trap": "Protection không nghĩa zero loss.|Protection does not mean zero loss."
    },
    {
      "id": "d03-covered-profit",
      "name": "Simple covered-call profit/unit|Simple covered-call profit/unit",
      "eq": "Π=S_T−S_0+c_0−max(S_T−K;0)",
      "vars": "S_0: stock cost; c_0: call premium received; K: call strike; S_T: expiry price; one matched short call per stockunit; no dividends/funding/fees/default.|S_0: stock cost; c_0: call premium received; K: call strike; S_T: expiry price; one matched short call per stock unit; no dividends/funding/fees/default.",
      "example": "120−100+4−10=14.|120−100+4−10=14.",
      "trap": "Crash risk còn dù short call covered.|Stock crash risk remains despite covered delivery."
    }
  ],
  "examples": [
    {
      "id": "d03-case-export",
      "los": [
        1,
        2
      ],
      "title": "Exporter không muốn đánh cược USD|An exporter avoids a dollar bet",
      "facts": "Receipt 100.000 USD tạiT, short forward 26.000 VND/USD; spot 27.000 hoặc 25.000, no fees/funding/default, exact match.|Receipt 100,000 USD atT, short forward 26,000 VND/USD; spot 27,000 or 25,000, no fees/funding/default, exact match.",
      "answer": "Spot 27.000: invoice 2,7 tỷ+forward−100 triệu=2,6 tỷ.25.000:2,5 tỷ+100 triệu=2,6 tỷ. Nếu receipt chỉ 80.000, bị overhedge 20.000; vẫn phải settlefull 100.000 theo terms.|At 27,000: invoice 2.7 billion plus forward−100 million=2.6 billion. At 25,000:2.5 billion plus 100 million=2.6 billion. An actual 80,000 receipt leaves 20,000 overhedged; the full forward obligation remains."
    },
    {
      "id": "d03-case-basis",
      "los": [
        1,
        2
      ],
      "title": "Buyer hedge và local basis|A buyer hedges local basis",
      "facts": "Need 10.000 commodityunits, long futures F_0=80; atclose local spot 76, futures 75; equal quantity and dates, no fees/funding/default. Defineb=S−F.|Need 10,000 commodity units, long futures F_0=80; at close, local spot 76/futures 75; equal quantity/dates, no fees/funding/default. Defineb=S−F.",
      "answer": "b_T=1; physicalcost 760.000; futurescash−50.000; effectivecost 810.000=81/unit. Futuresloss bù physical cheaper, but basis không khóa cost 80. Producer shortsame amount có receipts 810.000 trong separate case.|b_T=1, physical cost 760,000, futures cash−50,000, effective cost 810,000=81/unit. Futures losses accompany cheaper physical inputs, but basis prevents exactly 80. A producer short the same amount has 810,000 receipts in a separate case."
    },
    {
      "id": "d03-case-debt",
      "los": [
        2
      ],
      "title": "CFO chuyển floating benchmark thành fixed|A CFO fixes a floating benchmark",
      "facts": "DebtN 10 triệu tạiL+1,5%, swap pay 4%receiveL, annualα 1, all matching, no fees/funding/default. L 6% hoặc 2%.|DebtN 10 million atL+1.5%, swap pay 4%/receiveL, annualα 1, all terms match, no fees/funding/default. L 6% or 2%.",
      "answer": "L 6%: pay debt 750.000, swap receive 200.000, net 550.000. L 2%: pay debt 350.000, swap pay 200.000, net 550.000. s 1,5%credit spread vẫn trong cost; kết quả không xóa refinancing hoặc margin cash.|At 6%: debt 750,000 less swap receipt 200,000 gives 550,000. At 2%: debt 350,000 plus swap payment 200,000 gives 550,000. Debt spread 1.5% remains; refinancing and margin cash risks remain."
    },
    {
      "id": "d03-case-overlay",
      "los": [
        2
      ],
      "title": "Cash tạm chờ giải ngân nhưng cần market exposure|Cash awaiting investment needs market exposure",
      "facts": "Target 2 triệu beta-one index exposure; F 4.000, multiplier 50 currency/point/contract. Exact divisibility, no costs; cash vẫn phải hỗ trợ margin.|Target 2-million beta-one index reference exposure; F 4,000, multiplier 50 currency/point/contract. Exact divisibility, no costs; cash must still support margin.",
      "answer": "Contract 200.000, needlong 10. Đây là exposure scale, không full investment 200.000 cash/contract hoặc guarantee indexreturn. Kiểm tra dividends/basis, cash interest và stress margin.|Each contract references 200,000, so go long 10. This measures exposure, not full 200,000 cash invested per contract or guaranteed index returns. Review dividends/basis, cash interest and stressed margin."
    },
    {
      "id": "d03-case-options",
      "los": [
        1,
        2
      ],
      "title": "Downside floor so với premium income|A downside floor versus premium income",
      "facts": "Separate strategies trênstock cost 100/share: protective putK 95, p 3; covered callK 110, c 4. ExpiryS 70 hoặc 120; no dividends/funding/fees/default, European, one optionunit/share.|Separate strategies on stock bought 100/share: protective putK 95/p 3; covered callK 110/c 4. ExpiryS 70 or 120; no dividends/funding/fees/default, European, one option unit/share.",
      "answer": "Protectiveput: S 70⇒70+25−103=−8; S 120⇒120−103=17. Coveredcall: S 70⇒70−100+4=−26; S 120⇒120−100+4−10=14. Hai strategies khác, không cộng chung premiums hoặc claims.|Protective put: at 70,70+25−103=−8; at 120,120−103=17. Covered call: at 70,70−100+4=−26; at 120,120−100+4−10=14. These are separate strategies; do not combine their premiums/claims."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d03-q01",
      "question": "Một long oilfuture là hedge hay speculation?|Is a long oil future a hedge or speculation?",
      "options": [
        "Phụ thuộc exposure và mục tiêu|Depends on exposure and objective",
        "Luôn hedge|Always a hedge",
        "Luôn arbitrage|Always arbitrage"
      ],
      "correct": 0,
      "explanation": "Airline input need khác trader không underlying need.|Airline input needs differ from a trader without underlying needs.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d03-q02",
      "question": "Derivative lỗ nhưng underlying gain offset có tự hedge failure?|Does a derivative loss offset by underlying gains establish hedge failure?",
      "options": [
        "Không; judge combined objective và cash timing|No; judge combined objectives and cash timing",
        "Có, mọi hedges phải derivativeprofit|Yes, every hedge must profit on the derivative",
        "Có nếu useforward|Yes with forwards"
      ],
      "correct": 0,
      "explanation": "Hedge nhằm risk reduction, không từng leg lời.|Hedges target risk reduction, not profits on every leg.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d03-q03",
      "question": "b=S−F, S 76, F 75: basis?|b=S−F, S 76, F 75: basis?",
      "options": [
        "+1|+1",
        "−1|−1",
        "151|151"
      ],
      "correct": 0,
      "explanation": "76−75=1; enrichment.|76−75=1; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d03-q04",
      "question": "BuyerQ 10.000, S 76, long futures 80→75, no fees/funding: effective purchasecost?|BuyerQ 10,000, S 76, long futures 80→75, no fees/funding: effective purchase cost?",
      "options": [
        "810.000|810,000",
        "760.000|760,000",
        "710.000|710,000"
      ],
      "correct": 0,
      "explanation": "760.000−(−50.000)=810.000; enrichment.|760,000−(−50,000)=810,000; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d03-q05",
      "question": "Wrong-wayrisk nghĩa là gì?|What is wrong-way risk?",
      "options": [
        "Counterparty yếu khi exposure với họ tăng|Counterparty weakens as exposure to it rises",
        "Bất kỳtrade nào lỗ|Any losing trade",
        "Underlying luôn giảm|Underlying always falls"
      ],
      "correct": 0,
      "explanation": "Dependence giữa exposure và khả năng trả.|Dependence between exposure and ability to pay.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d03-q06",
      "question": "Collateral/CCP có sửa sai notional 10 lần không?|Will collateral/a CCP correct a tenfold notional error?",
      "options": [
        "Không; confirmation và limits vẫn cần|No; confirmation and limits remain necessary",
        "Có, CCP tự biết invoice|Yes, the CCP knows the invoice",
        "Có, marginalwayscapped|Yes, margin is always capped"
      ],
      "correct": 0,
      "explanation": "Operational controls khác clearingmitigation.|Operational controls differ from clearing mitigation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d03-q07",
      "question": "Economichedge có tự qualify hedgeaccounting?|Does an economic hedge automatically qualify for hedge accounting?",
      "options": [
        "Không; framework/documentation/effectiveness cần riêng|No; framework, documentation and effectiveness need separate analysis",
        "Có, nếu gọi là hedge|Yes if called a hedge",
        "Có nếu fairvalue 0|Yes with fair value 0"
      ],
      "correct": 0,
      "explanation": "Reporting qualification khác direction đúng.|Reporting qualification differs from correct direction.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d03-q08",
      "question": "Protectiveput stock 100, K 95, p 3, S 70, no costs/funding: simple profit?|Protective put stock 100, K 95, p 3, S 70, no costs/funding: simple profit?",
      "options": [
        "−8|−8",
        "0|0",
        "−5|−5"
      ],
      "correct": 0,
      "explanation": "70+25−100−3=−8. Enrichment.|70+25−100−3=−8. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d03-q09",
      "question": "Coveredcall stock 100, K 110, c 4, S 70, no costs/funding: simple profit?|Covered call stock 100, K 110, c 4, S 70, no costs/funding: simple profit?",
      "options": [
        "−26|−26",
        "+4|+4",
        "−30|−30"
      ],
      "correct": 0,
      "explanation": "70−100+4−0=−26. Enrichment.|70−100+4−0=−26. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d03-q10",
      "question": "Exporter nhậnUSD muốn ổn địnhVND proceeds, quoteVND/USD: direction?|An exporter receivingUSD stabilizes VND proceeds, quoteVND/USD: direction?",
      "options": [
        "ShortUSDforward theo matchingexposure|SellUSDforward to match the exposure",
        "LongUSDforward gấp đôi|Buy twice theUSDforward",
        "Longcall là cách duy nhất|A long call is the only method"
      ],
      "correct": 0,
      "explanation": "Exposure gốc là futureUSDreceipt.|The original exposure is a future dollar receipt.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d03-q11",
      "question": "Receipt 100.000 USD, shortK 26.000, spot 27.000, no costs: combinedVNDproceeds?|Receipt 100,000 USD, shortK 26,000, spot 27,000, no costs: combined VND proceeds?",
      "options": [
        "2.600.000.000|2,600,000,000",
        "2.700.000.000|2,700,000,000",
        "2.800.000.000|2,800,000,000"
      ],
      "correct": 0,
      "explanation": "Invoice 2,7 tỷ−forward 100 triệu=2,6 tỷ. Enrichment.|Invoice 2.7 billion less forward 100 million=2.6 billion. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d03-q12",
      "question": "DebtN 10 triệu, L 6%+spread 1,5%, swap pay 4%receiveL, α 1, no costs: netannual interest?|DebtN 10 million, L 6%+spread 1.5%, swap pay 4%/receiveL, α 1, no costs: net annual interest?",
      "options": [
        "550.000|550,000",
        "400.000|400,000",
        "750.000|750,000"
      ],
      "correct": 0,
      "explanation": "10 triệu×(4%+1,5%)=550.000. Enrichment.|10 million×(4%+1.5%)=550,000. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d03-q13",
      "question": "Cash equitization target 2 triệu, index 4.000, multiplier 50: contracts trong beta-one simple case?|Cash equitization target 2 million, index 4,000, multiplier 50: contracts in the beta-one simple case?",
      "options": [
        "10|10",
        "500|500",
        "40|40"
      ],
      "correct": 0,
      "explanation": "2.000.000/(4.000 × 50)=10. Enrichment.|2,000,000/(4,000 × 50)=10. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d03-q14",
      "question": "Dùng indexfutures overlay có eliminate stock-specificrisk?|Does an index-futures overlay eliminate stock-specific risk?",
      "options": [
        "Không; chủ yếu điều chỉnh market exposure|No; primarily adjusts market exposure",
        "Có mọistock|Yes, every stock",
        "Có nếu long 10 contracts|Yes with 10 longcontracts"
      ],
      "correct": 0,
      "explanation": "Basis và idiosyncratic risks còn.|Basis and idiosyncratic risks remain.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d03-q15",
      "question": "Receipt thực 80 kUSD nhưng short 100 kUSD, cùngdate: excesshedge quantity?|Actual receipt 80 kUSD but short 100 kUSD, same date: excess hedge quantity?",
      "options": [
        "20.000 USD|20,000 USD",
        "80.000 USD|80,000 USD",
        "0|0"
      ],
      "correct": 0,
      "explanation": "100 k−80 k=20 k; enrichment.|100 k−80 k=20 k; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d03-q16",
      "question": "Corporateissuer và investor dùng derivatives có mục tiêu bắt buộc giống nhau?|Must issuers and investors have identical derivative objectives?",
      "options": [
        "Không; businesscash ổn định khác portfolioexposure/risk budget|No; stable business cash differs from portfolio exposure/risk budgets",
        "Có, tất cảspeculation|Yes, all speculation",
        "Có, tất cảmaximizepremium|Yes, all maximize premium"
      ],
      "correct": 0,
      "explanation": "Need xác định objective trước product.|Define the objective before selecting a product.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d03-q17",
      "question": "Bond+CDS protection loại mọi basis/counterparty risk?|Does bond+CDS protection eliminate all basis/counterparty risk?",
      "options": [
        "Không; deliverability, maturity, fees và provider performance còn|No; deliverability, maturity, fees and provider performance remain",
        "Có, chắc par ở mọi ngày|Yes, par at every date",
        "Có nếu held bondsame issuer|Yes for the same issuer"
      ],
      "correct": 0,
      "explanation": "Reference alignment và actual docs matter.|Reference alignment and actual documents matter.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d03-q18",
      "question": "Durationoverlay nên size chỉ theo equal dollar notional?|Should a duration overlay be sized only by equal dollar notional?",
      "options": [
        "Không; DV 01/duration, curve, basis và cashconstraints cần|No; DV 01/duration, curve, basis and cash constraints matter",
        "Có|Yes",
        "Có nếu bondcouponsame|Yes with equal coupons"
      ],
      "correct": 0,
      "explanation": "Dollar scale khác sensitivity.|Dollar scale differs from sensitivity.",
      "type": "application"
    }
  ],
  "recall": "Bạn là CFO hoặc portfolio manager: hãy đề xuất hedge có objective, exposure, contract, size, basis/stresscash và success measure.|As a CFO or portfolio manager, propose a hedge with an objective, exposure, contract, size, basis/stressed cash and a success measure.",
  "recallAnswer": "Map original position và derivatives thành combined cash/exposure; state matching assumptions; test quantity/timing/reference changes, margin và counterparty; review limits và accounting riêng.|Map original positions and derivatives into combined cash/exposure; state matching assumptions; stress amount, timing, reference, margin and counterparties; review limits and accounting separately."
});})();
