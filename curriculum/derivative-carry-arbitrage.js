/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "derivative-carry-arbitrage",
  "batch": 72,
  "pdfPage": 23,
  "moduleTitle": "Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives",
  "title": "Arbitrage, replication và chi phí nắm giữ tài sản|Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives",
  "lead": "Tự dựng danh mục sao chép và ghi cash ở từng ngày trước khi dùng công thức. Phân biệt giá được ràng buộc bởi no-arbitrage với dự báo spot tương lai; mọi ví dụ số là luyện thêm cho mục tiêu giải thích.|Build replicating portfolios and date every cash flow before applying formulas. Distinguish no-arbitrage prices from future-spot forecasts; all numerical illustrations enrich explanatory outcomes.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/arbitrage-replication-cost-of-carry-in-pricing-derivatives"
    ],
    [
      "CFA · 2027 scope",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ],
    [
      "CME · dated carry/fair-value conventions",
      "https://www.cmegroup.com/trading/equity-index/fairvalue.html"
    ]
  ],
  "outcomes": [
    "Giải thích cách no-arbitrage và replication liên kết giá phái sinh với danh mục cash-market.|Explain how no-arbitrage and replication link derivatives to cash-market portfolios.",
    "Phân biệt spot, expected future spot và forward price; giải thích chi phí và lợi ích nắm giữ underlying.|Distinguish spot, expected future spot and forward prices, and explain underlying holding costs and benefits."
  ],
  "losLinks": [
    [
      [
        "d04-arbitrage",
        "d04-replication",
        "d04-law",
        "d04-df",
        "d04-cashcarry",
        "d04-reverse",
        "d04-funding"
      ],
      [
        "d04-fair-df",
        "d04-fair-effective",
        "d04-fair-simple",
        "d04-locked-spread"
      ]
    ],
    [
      [
        "d04-carry",
        "d04-income",
        "d04-storage",
        "d04-convenience",
        "d04-forecast",
        "d04-contango",
        "d04-backwardation",
        "d04-prepaid"
      ],
      [
        "d04-cash-carry",
        "d04-continuous",
        "d04-convenience-implied"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d04-law",
      "title": "1. No-arbitrage là kiểm tra cash theo mọi trạng thái|1. No-arbitrage checks cash across states",
      "text": "Arbitrage theo mô hình cơ bản là chiến lược không cần initial net investment dương hoặc external cash injection, self-financing và không mất tiền ở bất kỳ trạng thái cho phép và có gain chắc chắn hoặc positive gain trong ít nhất một trạng thái có xác suất dương, tùy định nghĩa. Để học định giá forward, ta dùng cash spread chắc chắn khi hai danh mục tạo cùng delivery mà khác chi phí. Không gọi một expected return cao, một spread positive trước fees hay một dự báo bullish là arbitrage. Law of one price nói hai claims có cùng dated cash trong mọi trạng thái, cùng legal/performance và trading assumptions phải có cùng giá; nếu khác, mua cái rẻ và bán cái đắt nếu thực hiện được. Phải kiểm tra dates, units, dividends, collateral, credit và quyền short; cùng terminal average không phải same-state cash. Ví dụ danh mục A trả 120 nếu up và 80 nếu down; B cũng trả 120/80 thì có thể so giá trực tiếp, còn C trả 100/100 không giống A dù expected payoff có thể cùng 100.|In a basic model, arbitrage requires zero or nonpositive initial net investment, no external cash injection, and a self-financing strategy with no loss in any admissible state and a sure gain or a positive gain in a positive-probability state, depending on the definition. Here we construct locked cash spreads from identical deliveries with different costs. A high expected return, a spread before fees or a bullish forecast is not automatically arbitrage. The law of one price applies to claims with identical dated, statewise cash under matched legal/performance and trading assumptions. Buy the cheaper and sell the dearer only if feasible. Match dates, units, dividends, collateral, credit and shorting rights. Payoffs 120/80 in up/down states match another 120/80 claim, not a 100/100 claim merely sharing an expected value."
    },
    {
      "los": [
        1
      ],
      "id": "d04-replicate",
      "title": "2. Long forward được sao chép từ spot và vay|2. Replicate a long forward using spot and borrowing",
      "text": "Xét một unit tài sản không trả income, không storage/default, delivery tại T. Long forward với delivery price K tạo terminal payoff S_T−K. Mua một asset hôm nay và vay PV(K) tạo cùng terminal asset value trừ debt K; initial net investment là S_0−K D(0, T). Đây là current value của off-market forward theo assumptions, không phải luôn bằng 0. Khi ký fair forward mới không upfront, chọn K=S_0/D(0, T) để replication initial cost 0. Nếu Q units, nhân toàn bộ payoff, value và funding với Q. Borrowed amount là K×discount factor, không mặc định spot price khi K đang off-market. Replication cần nắm giữ, financing và delivery thật sự match; short version đổi dấu các legs, không đổi tùy tiện K. Bài sau mở rộng sang interim valuation.|For one non-income-paying asset with no storage/default and delivery at T, a long forward with delivery price K pays S_T−K. Buying the asset and borrowing PV(K) creates the same terminal asset value less debt K, at initial net cost S_0−K D(0, T). That is an off-market contract value under the assumptions, not necessarily zero. A fair no-upfront new forward selects K=S_0/D(0, T), making initial replication cost zero. Multiply all legs by Q for multiple units. The borrowing is K times the discount factor, not automatically spot for an off-market K. Holdings, financing and delivery must match; reverse the complete portfolio for a short. Interim valuation follows in the next lesson."
    },
    {
      "los": [
        1
      ],
      "id": "d04-clock",
      "title": "3. Discount factor là cầu nối thống nhất thời điểm|3. Discount factors align dates and conventions",
      "text": "D(0, T) là giá hôm nay của một unit tiền chắc chắn nhận tại T trong mô hình một đường cong; gọi tắt DF. Với annual effective rate r không đổi, D=(1+r)^(−T); với simple annual quote cho đúng khoảng T, D=1/(1+r T); với continuously compounded r, D=exp(−r T). Không thay r 5% vào mọi công thức rồi cho cùng kết quả nếu conventions khác. Ví dụ 100 ở năm 1, annual effective 5% cho future 105;100 ở nửa năm cho 102,469508, không 102,5 của simple 5% annual. Một DF có thể lớn 1 khi rate âm, miễn discount/accumulation coherent và positive; đừng mặc định forward luôn cao hơn spot. Time fractions cần day-count phù hợp. Đường cong thường không flat; dùng DF cho đúng maturity tốt hơn lấy một rate chung không được nêu.|D(0, T) is today’s price of one certain currency unit at T in the single-curve model. At constant annual-effective r, D=(1+r)^(−T); for a simple annual quote on that period, D=1/(1+r T); for continuous compounding, D=exp(−r T). Identical numerical rate quotes under different conventions are not interchangeable.100 at annual-effective 5% becomes 105 in one year but 102.469508 in half a year, versus 102.5 under simple 5%. Negative rates can produce discount factors above 1 and forwards below spot, with coherent positive accumulation factors. Match time/day-count conventions and maturity-specific discount factors rather than assume a flat curve."
    },
    {
      "los": [
        1
      ],
      "id": "d04-cashcarry",
      "title": "4. Cash-and-carry: khi forward quá cao|4. Cash-and-carry when the forward is too high",
      "text": "Giả asset có spot 100, không income/costs, borrow/lend 5% annual effective, T 1 và có thể giao đúng asset. Fair forward 105. Dealer chào contract sell forward K 110 không upfront: borrow 100, buy asset 100, short forward 110. Initial netcash 0. Tại T, giao asset nhận 110, trả debt 105, còn 5 chắc chắn trong mô hình. Nếu contract cash settled, short receipt 110−S_T cộng bán asset S_T cũng cho 110 trước trảdebt. Không vừa tính physical proceeds 110 vừa cộng short cash payoff thêm lần nữa. Giá 110 phải là executable sell/bid quote; midquote hoặc giá chỉ có thể mua không đủ. Fees, storage, short-sale constraints, credit/collateral và funding costs có thể làm gain khác; phải include trước gọi real arbitrage.|Assume spot 100, no income/costs,5% annual-effective borrowing/lending, one year and matching delivery. Fair forward is 105. If an executable no-upfront forward sells at 110, borrow 100, buy the asset and sell forward. Initial net cash is zero. At T, deliver for 110, repay 105 and retain 5 in the model. Under cash settlement, sell the asset at S_T and receive 110−S_T, again totaling 110 before debt repayment. Never add cash settlement again to physical-delivery proceeds.110 must be an executable selling/bid quote, not an unavailable midpoint or buying quote. Include fees, storage, credit/collateral and funding feasibility before claiming a real arbitrage."
    },
    {
      "los": [
        1
      ],
      "id": "d04-reverse",
      "title": "5. Reverse cash-and-carry: khi forward quá thấp|5. Reverse cash-and-carry when the forward is too low",
      "text": "Cùng spot 100/r 5%/T 1, executable buy forward K 100 thấp hơn 105. Borrow asset và shortsell nhận 100, invest 100 tới 105, buy forward để nhận asset tại 100, trả asset borrowed, còn 5. Profit không cần dự đoán S_T. Nhưng asset phải borrow được suốt kỳ với costs đã biết, short proceeds phải sử dụng được và bạn phải bù dividends hoặc benefits phải trả lender. Physical commodity thiếu hàng, ban short, repo haircuts hoặc recall có thể chặn reverse trade. Vì vậy có thể tồn tại upper carry bound dễ thiết lập hơn lower equality cho consumption commodity. Không lấy formula 105 rồi kết luận mọi quote 100 ngoài đời là free money. Ghi rõ exposure nào đã locked và điều kiện nào có thể phá replication.|With the same spot 100,5% rate and one year, an executable buy-forward price 100 is below 105. Borrow/short the asset for 100, invest proceeds to 105, buy the asset forward for 100 and return it, leaving 5 without forecasting S_T. But borrowing must remain available at known costs, short proceeds must be usable, and owed dividends/benefits must be compensated. Commodity scarcity, shorting restrictions, haircuts or recall can block the reverse trade. An upper carry bound may be easier to establish than a lower equality for consumption goods. A theoretical 105 does not make every actual 100 quote free money; identify locked exposures and replication-breaking conditions."
    },
    {
      "los": [
        1
      ],
      "id": "d04-frictions",
      "title": "6. Hai mức lãi suất và bid–ask tạo vùng giá|6. Funding spreads and bid–ask create a price region",
      "text": "Trong simple one-year case spot 100, no income/storage, có thể short và dùng proceeds, borrow 6% nhưng lend 4%. Cash-and-carry phải trả 106; reverse chỉ tích lũy 104. Không-cost model không loại quote 105 chỉ vì bạn chọn midpoint rate 5%: giá nằm trong vùng 104–106 chưa tạo trade lời chắc theo hai directions. Thêm assetbid/ask, forward bid/ask, transaction costs và loanfees làm vùng rộng hoặc khác nhau. Để testoverpricing, mua asset ởask và bán forward ởbid với actual borrowing; để testunderpricing, bán asset ởbid và mua forward ởask với actual lending/borrow assetcost. Initialcapital/margin có funding costs và cash calls ngay cả khi terminal spreadlocked. Vùng này là hypothetical illustration, không marketrule cố định.|In a one-year case with spot 100, no income/storage, feasible shorting and usable proceeds, borrowing costs 6% while lending earns 4%. Cash-and-carry repays 106; reverse carry accumulates only 104. A quote 105 inside 104–106 does not create a locked gain merely because a 5% midpoint rate gives 105. Asset and forward bid–ask, fees and asset-borrow costs change the region. Test expensive forwards by buying spot atask and selling forward atbid using actual funding. Reverse the executable sides for cheap forwards. Capital/margin has funding and interim-cash costs even when terminal spreads are locked. This is a hypothetical region, not a universal market rule."
    },
    {
      "los": [
        2
      ],
      "id": "d04-costs",
      "title": "7. Known cash costs và income: đưa về cùng date|7. Known cash costs and income on one date",
      "text": "Để cầm asset tới T, bạn có thể trả storage/insurance/other agreed costs và nhận income/dividends. Trong mô hình known deterministic cash flows, prepaid delivery cost hôm nay là spot cộng PV cost trừ PV income; fair forward chia cho D(0, T). Spot 100, storage 2 trảtime 0, income 3 nhận đúng T 1, r 5%annual-effective: finance 102, terminaldebt 107,1, nhậnincome 3 nên forwardfair 104,1. Cách PV:(100+2−3/1,05)× 1,05=104,1. Không cộng 3 income làm giá tăng, không trừ cost 2 như benefit, và không cộng 2 ởT nếu nó đã trả/financedở 0. Dated income uncertain cần model riêng; không dùng forecast dividend như cash chắc rồi gọi exactarbitrage. Seller giữ income trướcdelivery; buyer forward chỉ nhận asset theo deliveredterms.|Asset holders may pay storage, insurance or agreed costs and receive income. With known deterministic cash flows, prepaid delivery cost is spot plus PV costs minus PV income; divide by D(0, T) for the fair forward. Spot 100, storage 2 paid now, income 3 at T 1 and annual-effective 5% imply financing 102, debt 107.1 and income 3, so forward 104.1. Equivalently,(100+2−3/1.05)× 1.05=104.1. Income lowers the delivery price; costs raise it. Do not shift or count a time 0 cost twice. Forecast uncertain dividends need a separate model rather than an exact-cash arbitrage claim. Holders retain pre-delivery income while forward buyers receive the specified delivered asset."
    },
    {
      "los": [
        2
      ],
      "id": "d04-yields",
      "title": "8. Continuous yield: đổi cách biểu diễn, không đổi đơn vị|8. Continuous yields: another convention, not different units",
      "text": "Với flat continuous financing r, storageyield u, incomeyield q và convenienceyield y, một proportional carry model viết F=S exp[(r+u−q−y)T]. Tất cả là annual continuous decimalrates vàTnăm; không đưa storage cash 2 trực tiếp vào u=2 hay dùng dividendcash 3 như q 3%. Nếu q là yieldtáiđầu tư liên tục, đừng đồng thời trừ PVfixeddividends cho cùng income. Model cho assetcó nontradable conveniencebenefit thường là representation/impliedparameter, chưa chứng minh cash replication hai chiều. Ví dụS 100, r 5%, u 2%, q 0, y 3%, T 1 cho F≈104,081077. Thay y 7% thì netcarry 0 vàF 100. Cost ofcarry có thể âm nếu benefits lớn hơn costs; đó không tự là arbitrage.|A proportional carry representation with flat continuous financing r, storage yield u, income yield q and convenience yield y is F=S exp[(r+u−q−y)T]. Rates are annual continuous decimals and T is years. A storage cash amount 2 is not a yield u=2, and income cash 3 is not automatically 3%. Do not subtract fixed dividends again if a yield already represents the same income. With nontradable convenience benefits, this may be an implied-parameter representation rather than two-way cash replication. S 100, r 5%, u 2%, q 0, y 3%, T 1 gives 104.081077. At y 7%, net carry is zero and F 100. Benefits can exceed costs without creating arbitrage."
    },
    {
      "los": [
        2
      ],
      "id": "d04-convenience",
      "title": "9. Convenience yield: lợi ích giữ hàng thật|9. Convenience yield: benefits of physical availability",
      "text": "Nhà máy có thể cần tồn kho để tránh dừng sản xuất hoặc đáp ứng orderđộtxuất. Lợi ích có hàng ngay không nhất thiết là cash coupon bạn có thể chuyển cho nhà đầu tư hoặc dùng repayloan. Convenienceyield thường inferred từ giá và model inputs, không trực tiếp quan sát như warehouse invoice. Với S 100, F 100, T 1, r 5%, u 2%, q 0 trong modelcontinuous, implied y 7%; không được ghi nhận cash income 7. Nếu tradeforward thayphysicalinventory làm mất khả năng chạy máy, hai strategies không có cùng full benefits. Đây là lý do commodity consumptionasset cần nêu feasibility/benefit assumptions trước so vớistock có tradable dividends. Không suy convenience cao bảo đảm future spot tăng hoặc giảm.|A factory may value inventory that avoids production outages or fills unexpected orders. Availability benefits need not be cash coupons an investor can sell or use to repay borrowing. Convenience yield is often inferred from prices/model inputs rather than observed as a warehouse invoice. With S 100, F 100, T 1, r 5%, u 2%, q 0 in the continuous representation, implied y is 7%, not cash income 7. Replacing physical inventory with a forward can remove production availability, so the strategies no longer provide identical benefits. State feasibility/benefit assumptions for consumption commodities rather than equate them mechanically with dividend-paying shares. High convenience yield does not guarantee a future spot direction."
    },
    {
      "los": [
        2
      ],
      "id": "d04-forecast",
      "title": "10. Spot, forward và expected spot là ba ý khác|10. Spot, forward and expected spot differ",
      "text": "Spot là giá exchangehiện tại; forward là agreed future-delivery price từ market/model; expected future spot là kỳ vọng dưới probability/view đã chọn. No-arbitrage liên kết spot, carry vàforward dưới assumptions, không buộc forward bằng actualprobability expected spot. Riskpremia, hedging pressure và forecastuncertainty có thể làm expected spot khácforward. Trong example S 100, r 5%, no income, T 1, F 105, một analystforecast E[S_T]=112 không chứng minh arbitrage; longforward có expected payoff 7 nhưng vẫn có thể lỗ nếu actual S_T 90. Một forward curve cao dần gọi contango trong conventionso nearby/far futuresprices; backwardation ngược lại. Curve shape không tự là forecastpath của spot và phải phân biệt so futures với spot tại cùngdate từ so các maturities.|Spot is the current exchange price; forward is a future-delivery contract price; expected future spot uses a specified probability/view. No-arbitrage links spot, carry and forwards under assumptions but does not force equality with real-world expected spot. Risk premia, hedging pressure and forecast uncertainty can separate them. If spot 100, no income, r 5%, T 1 gives fair 105, an analyst expectation 112 does not establish arbitrage. The long forward has expected payoff 7 yet loses if actual spot 90. Contango/backwardation describe specified comparisons of nearby/far contract prices, not a guaranteed future spot path. Distinguish cross-maturity comparisons from spot-versus-forward comparisons at one date."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d04-checklist",
      "title": "11. Checklist trước khi dùng một carry formula|11. A checklist before using a carry formula",
      "text": "Ghi targetdelivery, quantity, currency và dates. Lập holdings/funding/income/cost ởtime 0, intermediate vàT; kiểm tra từng state netoutcome. Chọn discountcurve/compounding phù hợp; income đã biết dùng PV hoặc yield representation nhất quán. Xem short availability, deliveryquality, storage capacity, recall, counterparty vàcollateral. Sau đó dùng executablebid/ask thay midpoint và include fees. Báo cáo kết luận là model price, feasiblearbitrage hay chỉ deviation cần giải thích. Bài tập thực tế: warehouse có thể giao hàng nhưng credit line chỉ chạy 6 tháng trong khi forward 12 tháng; spread nhìn chắc không tự finance được phần sau. Khi funding renewal chưa locked, phải nêu rolloverrisk thay gọi risklessprofit.|Define delivery, quantity, currency and dates. List holdings, funding, income and costs at inception, intermediate dates and T; check statewise net outcomes. Choose coherent curves/compounding and represent income consistently by PV or yield. Review short availability, delivery quality, storage, recall, counterparties and collateral. Use executable bid/ask and fees. Report a model price, a feasible arbitrage or an unexplained deviation rather than treating them as identical. A warehouse may deliver goods while its credit line expires after 6 months against a 12-month forward; unlocked refinancing introduces rollover risk even when a headline terminal spread appears certain."
    }
  ],
  "concepts": [
    {
      "id": "d04-arbitrage",
      "title": "Kinh doanh chênh lệch giá|Arbitrage",
      "preview": "Cash/statewise gain theo assumptions cụ thể.|Statewise cash gain under specified assumptions.",
      "text": "Không chỉ expectedprofit cao. Kiểm tra self-financing, execution, costs và các trạng thái.|Not merely high expected profit; check self-financing, execution, costs and all states.",
      "example": "Borrow 100, buyspot, short 110, repay 105⇒5 trong model.|Borrow 100, buy spot, short 110, repay 105⇒5 in the model.",
      "aliases": [
        "arbitrage"
      ],
      "related": [
        "d04-replication",
        "d04-law",
        "d04-funding"
      ]
    },
    {
      "id": "d04-replication",
      "title": "Danh mục sao chép|Replication",
      "preview": "Tạo cùng dated cash/payoffs.|Produces the same dated cash/payoffs.",
      "text": "Match mọi state, không chỉ meanreturn; legal/performance differences có thể phá equivalence.|Match every state, not only mean returns; legal/performance differences can break equivalence.",
      "example": "Longspot+debt K có terminal S_T−K.|Long spot plus debt K has terminal S_T−K.",
      "aliases": [
        "replication",
        "replicating portfolio"
      ],
      "related": []
    },
    {
      "id": "d04-law",
      "title": "Quy luật một giá|Law of one price",
      "preview": "Same claims dưới same assumptions có sameprice.|Identical claims under matching assumptions have equal prices.",
      "text": "Cần thực hiện được buy/sell và matchedrights. Khác credit hoặc ngàycash không same claim.|Requires feasible trades and matching rights; different credit or cash dates are not identical claims.",
      "example": "120/80 theo states khác 100/100 dù cùng mean 100.|State payoffs 120/80 differ from 100/100 despite equal mean 100.",
      "aliases": [
        "law of one price"
      ],
      "related": []
    },
    {
      "id": "d04-df",
      "title": "Hệ số chiết khấu|Discount factor",
      "preview": "Giá hiện tại của 1 tiền chắc chắn ở ngày tương lai.|Present price of one certain future currency unit.",
      "text": "Khớp currency, date, curve và convention. Rates âm có thể cho DF>1.|Match currency, date, curve and convention; negative rates can give DF>1.",
      "example": "5%annual-effective,1 year⇒D 1/1,05.|5%annual-effective,1 year⇒D 1/1.05.",
      "aliases": [
        "discount factor",
        "DF"
      ],
      "related": []
    },
    {
      "id": "d04-cashcarry",
      "title": "Mua spot và bán forward|Cash-and-carry arbitrage",
      "preview": "Buy/carry asset, finance và short forward.|Buy/carry an asset, finance it and sell forward.",
      "text": "Test executable forward bid so với spot ask/funding/costs.|Compare executable forward bid with spot ask, funding and costs.",
      "example": "Fbid 110 so carry 105 tạo 5 nếu assumptions fit.|Forward bid 110 versus carry 105 leaves 5 if assumptions fit.",
      "aliases": [
        "cash-and-carry",
        "cash and carry"
      ],
      "related": [
        "d04-reverse",
        "d04-storage",
        "d04-income"
      ]
    },
    {
      "id": "d04-reverse",
      "title": "Bán khống spot và mua forward|Reverse cash-and-carry",
      "preview": "Shortspot, invest proceeds, buy forward.|Short spot, invest proceeds and buy forward.",
      "text": "Cần borrow asset, usable proceeds và bù distributions; không mọi commodity làm được.|Requires asset borrowing, usable proceeds and distribution compensation; not feasible for every commodity.",
      "example": "Invest 100 tới 105, muaasset 100, returnborrowedasset⇒5.|Invest 100 to 105, buy asset 100, return borrowed asset⇒5.",
      "aliases": [
        "reverse cash-and-carry",
        "reverse cash and carry"
      ],
      "related": []
    },
    {
      "id": "d04-carry",
      "title": "Chi phí và lợi ích nắm giữ|Cost of carry",
      "preview": "Funding+holding costs−ownership benefits.|Funding plus holding costs less ownership benefits.",
      "text": "Cashamounts khác yield inputs; không double count.|Cash amounts differ from yield inputs; avoid double-counting.",
      "example": "Storage 2 time 0, income 3 at T phải date riêng.|Storage 2 now and income 3 at T need separate dates.",
      "aliases": [
        "cost of carry",
        "carry"
      ],
      "related": [
        "d04-income",
        "d04-storage",
        "d04-convenience",
        "d04-prepaid"
      ]
    },
    {
      "id": "d04-income",
      "title": "Thu nhập trước delivery|Pre-delivery income",
      "preview": "Cash ownernhận trước forwarddelivery.|Cash received by the owner before forward delivery.",
      "text": "Knownincome giảm prepaid delivery cost. Forecastincome không automatically exact cash.|Known income reduces prepaid delivery cost; forecast income is not automatically exact cash.",
      "example": "Dividend 3 at T trừ 3 khỏi financedfuturecost.|Income 3 at T subtracts 3 from financed future cost.",
      "aliases": [
        "pre-delivery income",
        "known income"
      ],
      "related": []
    },
    {
      "id": "d04-storage",
      "title": "Chi phí lưu giữ|Storage cost",
      "preview": "Chi phí holdgoods đúng chất lượng/date.|Costs to hold goods at the required quality/date.",
      "text": "Nêu invoicecashdate hoặc continuousyield, không dùng cảhai cho cùng cost.|State cash dates or a continuous yield, not both for the same cost.",
      "example": "2 trảnow phải financed từnow.|A cost 2 paid now must be financed from now.",
      "aliases": [
        "storage cost",
        "storage yield"
      ],
      "related": []
    },
    {
      "id": "d04-convenience",
      "title": "Lợi ích sẵn có của hàng thật|Convenience yield",
      "preview": "Noncash availability benefit.|Noncash availability benefit.",
      "text": "Thường impliedmodel parameter, không guaranteed coupon hoặc cash arbitrage leg.|Often an implied model parameter, not a guaranteed coupon or cash arbitrage leg.",
      "example": "Inventory tránh stoppage nhưng không trả debt bằng y.|Inventory avoids stoppages but y itself does not repay debt.",
      "aliases": [
        "convenience yield"
      ],
      "related": []
    },
    {
      "id": "d04-forecast",
      "title": "Kỳ vọng spot tương lai|Expected future spot",
      "preview": "Expectation dưới probability/view đã chọn.|Expectation under a specified probability/view.",
      "text": "Khác contractforward; positiveexpected payoff vẫn có statesloss.|Differs from a contractual forward; positive expected payoff can coexist with losing states.",
      "example": "Espot 112, F 105 không tự arbitrage.|Expectedspot 112, forward 105 is not automatically arbitrage.",
      "aliases": [
        "expected future spot",
        "expected spot"
      ],
      "related": [
        "d04-contango",
        "d04-backwardation"
      ]
    },
    {
      "id": "d04-contango",
      "title": "Đường giá kỳ hạn contango|Contango",
      "preview": "Xa hơn cao hơn theo conventionđã nêu.|Further contracts higher under the stated comparison.",
      "text": "Cần dates/contracts rõ; không guarantee actualspot sẽ tăng.|Specify dates/contracts; does not guarantee spot appreciation.",
      "example": "Fnear 80, Ffar 82 nói curve, không actualfuture price.|Near 80, far 82 describes a curve, not realized future prices.",
      "aliases": [
        "contango"
      ],
      "related": []
    },
    {
      "id": "d04-backwardation",
      "title": "Đường giá kỳ hạn backwardation|Backwardation",
      "preview": "Xa hơn thấp hơn theo conventionđã nêu.|Further contracts lower under the stated comparison.",
      "text": "Có thể do holding benefits/supply và market forces; không tự risklessprofit.|Can reflect holding benefits/supply and market forces; not automatically riskless profit.",
      "example": "Highconvenience có thể làm F dưới spot.|High convenience can place forwards below spot.",
      "aliases": [
        "backwardation"
      ],
      "related": []
    },
    {
      "id": "d04-funding",
      "title": "Chênh lệch borrowing và lending|Funding spread",
      "preview": "Borrowrate có thể khác lendrate.|Borrowing rates may differ from lending rates.",
      "text": "Two-way replication boundaries có thể thành region. Include collateral/funding renewal.|Two-way replication can produce a region; include collateral and funding renewal.",
      "example": "Spot 100, borrow 6/lend 4⇒bounds 104–106 trong case.|Spot 100, borrow 6/lend 4⇒case bounds 104–106.",
      "aliases": [
        "funding spread",
        "borrowing-lending spread"
      ],
      "related": []
    },
    {
      "id": "d04-prepaid",
      "title": "Giá giao trước tiền|Prepaid forward price",
      "preview": "Trảnow để nhậnasset tại T, khác trảK tại T.|Pay now for asset delivery at T, rather than K at T.",
      "text": "Known deterministic cost/income-adjusted spot trong model; không giống regularforward deliveryquote.|Known cash-adjusted spot in the model, not a regular forward delivery quote.",
      "example": "Prepaid P=S+PV cost−PV income; F=P/DF.|Prepaid P=S+PV cost−PV income; F=P/DF.",
      "aliases": [
        "prepaid forward",
        "prepaid delivery cost"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "d04-fair-df",
      "name": "Fair forward không income/costs|No-income/cost fair forward",
      "eq": "F_0=frac(S_0;D(0;T))",
      "vars": "S_0: giá spot, currency/unit; D(0; T): hệ số chiết khấu dương từT về 0, cùng currency và đường cong; F_0: giá giao nhận mới. Giả định không income/storage/default/phí và funding, shorting thực hiện được.|S_0: spot currency/unit; D(0; T): positive single-curve currency discount factor to T; F_0: new delivery price; no income/storage/default/fees, feasible funding/shorting.",
      "example": "100/(1/1,05)=105.|100/(1/1.05)=105.",
      "trap": "DF khác rate; F không expected spot.|A discount factor is not a rate; F is not expected spot."
    },
    {
      "id": "d04-fair-effective",
      "name": "Forward với annual effective rate|Forward with an annual-effective rate",
      "eq": "F_0=S_0(1+r)^T",
      "vars": "r: lãi suất hiệu dụng năm, dạng thập phân; T: số năm; S_0: giá spot/unit; F_0: giá forward/unit. Giả đường cong phẳng, không income/costs.|r: annual-effective decimal; T: years; S_0: spot/unit; flat curve, no income/costs; F_0: currency/unit.",
      "example": "100 × 1,05^0,5≈102,469508.|100 × 1.05^0.5≈102.469508.",
      "trap": "Không dùng simple quote r nếu muốn exactequivalence.|Do not substitute a simple-rate quote as an exact equivalent."
    },
    {
      "id": "d04-fair-simple",
      "name": "Forward với simple rate cho khoảngτ|Forward with a simple rate overτ",
      "eq": "F_0=S_0(1+r_sτ)",
      "vars": "r_s: lãi suất đơn quy đổi năm cho đúng khoảngτ; τ: tỷ phần năm accrual; S_0, F_0: cùng currency/unit. Không income/costs.|r_s: simple annualized decimal for the periodτ; τ: accrual year fraction; no income/costs; F_0, S_0: currency/unit.",
      "example": "100 ×(1+0,05 × 0,5)=102,5.|100 ×(1+0.05 × 0.5)=102.5.",
      "trap": "Đây không là annual-effective 5% ở nửa năm.|This is not annual-effective 5% over half a year."
    },
    {
      "id": "d04-cash-carry",
      "name": "Forward có known cash costs/income|Forward with known cash costs/income",
      "eq": "F_0=frac(S_0+U_0−I_0;D(0;T))",
      "vars": "U_0: PV chi phí nắm giữ; I_0: PV income chủ tài sản giữ lại trước hoặc tại giao nhận; S_0: giá spot. Tất cả currency/unit, cash flows xác định và có thể sao chép; khớp curves/dates.|U_0: PV holding costs; I_0: PV income received by the holder before/at delivery; S_0: spot; currency/unit; deterministic replicable cash flows, matched curves/dates.",
      "example": "(100+2−3/1,05)× 1,05=104,1.|(100+2−3/1.05)× 1.05=104.1.",
      "trap": "Cùng cash flow chỉ tính một lần; uncertain income cần assumptions khác.|Count each cash flow once; uncertain income requires other assumptions."
    },
    {
      "id": "d04-continuous",
      "name": "Continuous proportional carry model|Continuous proportional carry model",
      "eq": "F_0=S_0e^{(r+u−q−y)T}",
      "vars": "r: lãi financing; u: storage yield; q: income yield; y: convenience yield. Các rates là continuous annual decimals; T: số năm; S_0, F_0: cùng currency/unit. Với y không giao dịch được, đây là model representation.|r: financing, u: storage, q: income, y: convenience yield; annual continuous decimals; T: years; S_0, F_0: currency/unit. Model representation, not universal cash arbitrage with nontradable y.",
      "example": "100 exp[(0,05+0,02−0−0,03)× 1]≈104,081077.|100 exp[(0.05+0.02−0−0.03)× 1]≈104.081077.",
      "trap": "Không cộng lại cashdividends/storage đã biểu diễn bằng yields.|Do not add cash dividends/storage already represented by yields."
    },
    {
      "id": "d04-convenience-implied",
      "name": "Implied convenience yield trong model|Model-implied convenience yield",
      "eq": "y=r+u−q−frac(ln(F_0/S_0);T)",
      "vars": "F_0, S_0: giá dương, cùng currency/unit; T: số năm>0; r, u, q, y: continuous annual decimals của mô hình. y là implied parameter, không tự là tiền nhận được.|F_0, S_0>0; T>0 years; r, u, q, y: annual continuous decimals under the carry model; not a cash receipt.",
      "example": "S 100, F 100, r 0,05, u 0,02, q 0⇒y 0,07.|S 100, F 100, r 0.05, u 0.02, q 0⇒y 0.07.",
      "trap": "Impliedparameter nhạy model inputs, không lợi tức đảm bảo.|An implied parameter depends on model inputs, not a promised return."
    },
    {
      "id": "d04-locked-spread",
      "name": "Cash-and-carry terminal spread đơn giản|Simple cash-and-carry terminal spread",
      "eq": "G_T=K−S_0(1+r)^T",
      "vars": "K: giá forward có thể bán thực tế; S_0: giá spot có thể mua; r: lãi vay hiệu dụng năm; T: số năm; G_T: cash/unit. Giả trade thực hiện được, không income/storage/phí/default.|K: executable sell-forward price; S_0: executable buy-spot; r: annual-effective borrowing; T: years; G_T: cash/unit, no income/storage/fees/default, feasible hypothetical trade.",
      "example": "110−100 × 1,05=5.|110−100 × 1.05=5.",
      "trap": "Phải include mọi costs trước claim realarbitrage.|Include all costs before claiming realizable arbitrage."
    }
  ],
  "examples": [
    {
      "id": "d04-case-law",
      "los": [
        1
      ],
      "title": "Cùng kỳ vọng chưa cùng claim|Equal expectation is not an identical claim",
      "facts": "Hai statesup/down xác suất 0,5. A pays 120/80, Bpays 120/80, Cpays 100/100 cùngdate. Aprice 95, Bprice 97, feasible buy/sell, no costs/credit differences.|Up/down states each probability 0.5. A pays 120/80, B pays 120/80, C pays 100/100 on the same date. A costs 95, B 97, feasible buys/sales, no costs/credit differences.",
      "answer": "Mua A 95, bán B 97 nhận 2 time 0; netterminal 0 mỗi state. Cmean 100 bằng A nhưng payoff không same nên không suy Cprice=Aprice.|Buy A 95, sell B 97, receive 2 now and zero net terminal cash in each state. C has the same mean 100 but different state payoffs, so equal pricing with A does not follow."
    },
    {
      "id": "d04-case-high",
      "los": [
        1
      ],
      "title": "Dealer chào forward 110 khi carry 105|Dealer forward 110 versus carry 105",
      "facts": "Assetspot 100, no income/costs,1 yearborrow 5%annual-effective; short forward bid 110, no upfront, matching physical delivery, providerperforms.|Asset spot 100, no income/costs, one-year borrowing 5%annual-effective; executable short-forward bid 110, no upfront, matched physical delivery, performance assumed.",
      "answer": "Time 0: borrow 100, buy asset 100=>0. T: deliverassetreceive 110, repay 105=>5. S_T 80/120 đều cùng 5; cash settlement nếu dùng phải cộng saleasset và shortpayoff đúng một lần.|At 0: borrow 100, buy asset 100, net 0. At T: deliver for 110, repay 105, net 5. Both S_T 80 and 120 yield 5. Under cash settlement, count the asset sale and short payoff once."
    },
    {
      "id": "d04-case-low",
      "los": [
        1
      ],
      "title": "Forward 100 thấp hơn carry 105|Forward 100 below carry 105",
      "facts": "Sameassetspot 100, lend 5%annual-effective, T 1, buy forward ask 100. Assetborrowavailablefree, usable short-sale proceeds, no income/costs/recall/default.|Sameasset spot 100, lending 5%annual-effective, T 1, buy-forward ask 100. Asset borrowing free/available, short proceeds usable, no income/costs/recall/default.",
      "answer": "Shortasset nhận 100, invest tới 105. Tpay 100 nhậnasset, trảlenderasset, còn 5. Nếu borrowunavailable hoặc fees làmspreadhết, không kết luận arbitrage thực thi được.|Short for 100, invest to 105. At T, pay 100 for the asset, return it to the lender, retain 5. Unavailable borrowing or sufficient fees can remove an executable arbitrage."
    },
    {
      "id": "d04-case-cost",
      "los": [
        2
      ],
      "title": "Warehouse invoice và income phải đúng ngày|Date warehouse costs and income correctly",
      "facts": "Spot 100, storage 2 cash paidnow, income 3 receivedexactly T 1, flat annual-effective 5%, no othercosts/default.|Spot 100, storage 2 paidnow, income 3 received exactly at T 1, flat annual-effective 5%, no other costs/default.",
      "answer": "Finance 102=>107,1 T. Income 3 bù repayment nên F 104,1. PV income 2,857142857; prepaid 99,142857143. ChỉF 104,1+income 3 trả debt 107,1, không cộngstorage 2 lần nữa tại T.|Finance 102 to 107.1 at T. Income 3 offsets repayment, so F 104.1. PV income 2.857142857, prepaid 99.142857143. F 104.1 plusincome 3 repays 107.1; do not add the already financed storage 2 again."
    },
    {
      "id": "d04-case-yield",
      "los": [
        2
      ],
      "title": "Convenience không phải coupon tiền|Convenience is not a cash coupon",
      "facts": "Continuous model: S 100, r 5%, u 2%, q 0, y 3%, T 1. Scenarioseparate observed F 100, same r/u/q/T, solveimpliedy.|Continuous model: S 100, r 5%, u 2%, q 0, y 3%, T 1. Separate scenario: observed F 100 with same r/u/q/T; solve impliedy.",
      "answer": "First F 100 exp 0,04≈104,081077. Separate F 100 impliesy 7%, not cash 7 guaranteed. Highy may reflect availability benefit; hai scenarios không cùngquote.|First F 100 exp 0.04≈104.081077. Separate F 100 impliesy 7%, not guaranteed cash 7. Highy may reflect availability benefits; the two scenarios do not share one quote."
    },
    {
      "id": "d04-case-view",
      "los": [
        2
      ],
      "title": "Forecast 112 không chứng minh arbitrage|A forecast 112 does not establish arbitrage",
      "facts": "Spot 100, no carry benefits/costs except 5%funding, T 1, fair F 105. Analystexpects 112; actual S_Tcould 90. Borrow 6%/lend 4% là scenariofunding khác.|Spot 100, no income/costs except 5% funding, T 1, fair F 105. Analyst expects 112; actual S_Tcould 90. Borrow 6%/lend 4% is a separate funding scenario.",
      "answer": "Theo view expected long payoff 7, actualat 90=>−15. Không locked gain. Trong separatefundingscenario, carryregion 104–106 nênquote 105 không đủ chứng minh arbitrage.|Under the view, expected long payoff 7, but actual 90 gives−15, not a locked gain. In the separate funding-spread scenario, a 104–106 region means 105 alone establishes no arbitrage."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d04-q01",
      "question": "Hai claims cùng expected payoff có tự cùng giá theo law of one price?|Do equal expected payoffs establish equal prices under the law of one price?",
      "options": [
        "Không; dated statewise cash và rights phải match|No; dated statewise cash and rights must match",
        "Có|Yes",
        "Có nếu mean positive|Yes if the mean is positive"
      ],
      "correct": 0,
      "explanation": "120/80 khác 100/100 dù mean 100.|120/80 differs from 100/100 despite equal mean 100.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d04-q02",
      "question": "No-incomeasset S 100, DF(0, T)=1/1,05, no frictions: fair new forward?|No-income asset S 100, DF(0, T)=1/1.05, no frictions: fair new forward?",
      "options": [
        "105|105",
        "100|100",
        "95,238095|95.238095"
      ],
      "correct": 0,
      "explanation": "S/DF=105; enrichment.|S/DF=105; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q03",
      "question": "S 100, r 5%annual-effective, T 0,5, no income/costs: forward?|S 100, r 5%annual-effective, T 0.5, no income/costs: forward?",
      "options": [
        "102,469508|102.469508",
        "102,5|102.5",
        "105|105"
      ],
      "correct": 0,
      "explanation": "100 sqrt(1,05), khác simple quote. Enrichment.|100 sqrt(1.05), different from a simple quote. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q04",
      "question": "S 100, r 5%simple annualized, τ 0,5, no income/costs: forward?|S 100, r 5%simple annualized, τ 0.5, no income/costs: forward?",
      "options": [
        "102,5|102.5",
        "102,469508|102.469508",
        "105|105"
      ],
      "correct": 0,
      "explanation": "100(1+0,05 × 0,5). Enrichment.|100(1+0.05 × 0.5). Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q05",
      "question": "S 100, borrow 5%annual-effective, T 1 năm, executable forward bid 110, no income/costs: cash-and-carry gain/unit?|S 100, borrow 5%annual-effective, T 1 year, executable forward bid 110, no income/costs: cash-and-carry gain/unit?",
      "options": [
        "5|5",
        "10|10",
        "−5|−5"
      ],
      "correct": 0,
      "explanation": "110−105=5 theo feasible assumptions; enrichment.|110−105=5 under feasible assumptions; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q06",
      "question": "S 100, lend 5%, T 1 năm, buy forward ask 100, free shortborrow/no income, costs: reversegain/unit?|S 100, lend 5%, T 1 year, buy-forward ask 100, free short borrowing, no income/costs: reverse gain/unit?",
      "options": [
        "5|5",
        "0|0",
        "−5|−5"
      ],
      "correct": 0,
      "explanation": "Investproceeds 105−delivery 100. Enrichment.|Invested proceeds 105 less delivery 100. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q07",
      "question": "Tại sao không dùng forwardmidquote để khẳng định cash-and-carry gain?|Why is a forward midpoint insufficient to establish cash-and-carry gains?",
      "options": [
        "Cần executable sellbid và actualbuy/funding costs|Need executable sell bid and actual buying/funding costs",
        "Mọi midpoint đều tradable|Every midpoint is tradable",
        "Midpoint loại creditrisk|Midpoints eliminate credit risk"
      ],
      "correct": 0,
      "explanation": "No-arbitrage test cần thực hiện được từng leg.|Each leg must be executable.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d04-q08",
      "question": "Cash-and-carry overpricedforward dùng direction nào?|Which direction trades an overpriced forward?",
      "options": [
        "Borrow, buy asset, sell forward|Borrow, buy the asset, sell forward",
        "Shortasset, buy forward|Short the asset, buy forward",
        "Chỉ buy forward không funding|Only buy forward without funding"
      ],
      "correct": 0,
      "explanation": "Assetdelivery khớp short forward obligation.|Asset delivery matches the short-forward obligation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d04-q09",
      "question": "Reversecarry thiếu asset borrow dài hạn có locked gain chắc?|Does reverse carry have a locked gain without term asset borrowing?",
      "options": [
        "Không; borrow/recall/funding constraints có thể phá trade|No; borrowing, recall/funding constraints can break the trade",
        "Có, vì formula|Yes, because of the formula",
        "Có nếu expected spot đúng|Yes if the forecast is right"
      ],
      "correct": 0,
      "explanation": "Feasibility là assumption cần thiết.|Feasibility is a required assumption.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d04-q10",
      "question": "Spot 100, borrow 6%/lend 4%, T 1 năm, no income/costs, feasible shorting: quote 105 có tự arbitrage?|Spot 100, borrow 6%/lend 4%, T 1 year, no income/costs, feasible shorting: does 105 alone imply arbitrage?",
      "options": [
        "Không; nằm trong hypothetical region 104–106|No; it lies within the hypothetical 104–106 region",
        "Có, lendinggain 1 chắc|Yes, a certain lending gain 1",
        "Có, borrowinggain 1 chắc|Yes, a certain borrowing gain 1"
      ],
      "correct": 0,
      "explanation": "Dùng actualdirectionrate, không tùy chọn 5%.|Use directional funding rates, not an arbitrary 5%.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d04-q11",
      "question": "S 100, DF 1,02, no income/costs: fair forward?|S 100, DF 1.02, no income/costs: fair forward?",
      "options": [
        "98,039216|98.039216",
        "102|102",
        "100|100"
      ],
      "correct": 0,
      "explanation": "100/1,02; DF>1 có thể hợp lệ với negative rate. Enrichment.|100/1.02; DF>1 can reflect negative rates. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d04-q12",
      "question": "Mua claim 95, bán identicalclaim 97, cùngcashmọistate, nocosts: time 0 cash?|Buy a claim 95, sell an identical claim 97, same cash in all states, no costs: time 0 cash?",
      "options": [
        "+2|+2",
        "−2|−2",
        "+192|+192"
      ],
      "correct": 0,
      "explanation": "97−95=2, terminalnet 0; enrichment.|97−95=2, terminalnet 0; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q13",
      "question": "S 100, storage 2 time 0, income 3 T 1 năm,5%annual-effective, no othercosts: forward?|S 100, storage 2 now, income 3 at T 1 year,5%annual-effective, no other costs: forward?",
      "options": [
        "104,1|104.1",
        "110,1|110.1",
        "105|105"
      ],
      "correct": 0,
      "explanation": "(100+2)× 1,05−3=104,1. Enrichment.|(100+2)× 1.05−3=104.1. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q14",
      "question": "Knownincome trướcdelivery thường ảnh hưởng fair forward thế nào, các thứ khác giữ nguyên?|What does known pre-delivery income do to the fair forward, other things equal?",
      "options": [
        "Giảm prepaidcost và forward|Reduces prepaid cost and forward",
        "Tăng vì thêmincome|Raises it because it is income",
        "Không bao giờ ảnh hưởng|Never affects it"
      ],
      "correct": 0,
      "explanation": "Assetholder nhậnincome, forwardbuyer không nhận riêng income đó.|The asset holder receives income not separately paid to the forward buyer.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d04-q15",
      "question": "Storagecash 2 và storageyield 2% có thể luôn cộng cảhai?|Can storage cash 2 and storage yield 2% always both be added?",
      "options": [
        "Không; nếu cùng cost sẽ double count|No; if they represent one cost it double-counts",
        "Có|Yes",
        "Có nếu DFnhỏ 1|Yes if DF is below 1"
      ],
      "correct": 0,
      "explanation": "Chọn representation và dates rõ.|Choose clear representations and dates.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d04-q16",
      "question": "Continuous model S 100, r 5%, u 2%, q 0, y 3%, T 1 năm: F?|Continuous model S 100, r 5%, u 2%, q 0, y 3%, T 1 year: F?",
      "options": [
        "104,081077|104.081077",
        "110|110",
        "100|100"
      ],
      "correct": 0,
      "explanation": "100 exp 0,04. Enrichment, model representation.|100 exp 0.04. Enrichment, model representation.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q17",
      "question": "S 100, F 100, continuousr 5%, u 2%, q 0, T 1 năm: impliedy?|S 100, F 100, continuousr 5%, u 2%, q 0, T 1 year: impliedy?",
      "options": [
        "7%|7%",
        "3%|3%",
        "0%|0%"
      ],
      "correct": 0,
      "explanation": "y=0,05+0,02−ln 1=0,07; không cashyieldguarantee. Enrichment.|y=.05+.02−ln 1=.07; not a guaranteed cash yield. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q18",
      "question": "Convenienceyield có phải couponcash sẵn để repayloan?|Is convenience yield a cash coupon available to repay borrowing?",
      "options": [
        "Không; availability benefit có thể nontradable|No; availability benefits can be nontradable",
        "Có luôn|Always",
        "Có nếu modelimplies 7%|Yes if the model implies 7%"
      ],
      "correct": 0,
      "explanation": "Không dùng noncashbenefit như tradablecash arbitrage leg.|Do not treat noncash benefits as tradable cash-arbitrage legs.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d04-q19",
      "question": "E[S_T]112, F 105: expected long payoff theo view, per unit?|E[S_T]112, F 105: expected long payoff under that view, per unit?",
      "options": [
        "7|7",
        "12|12",
        "0|0"
      ],
      "correct": 0,
      "explanation": "112−105=7, expectedkhácguaranteed. Enrichment.|112−105=7, expected is not guaranteed. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q20",
      "question": "Actual S_T 90, K 105: longterminal payoff/unit?|Actual S_T 90, K 105: long terminal payoff/unit?",
      "options": [
        "−15|−15",
        "+15|+15",
        "7|7"
      ],
      "correct": 0,
      "explanation": "90−105=−15, forecastgain không locked. Enrichment.|90−105=−15, the forecast gain was not locked. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q21",
      "question": "Contango có tự chứng minh actualspot sẽ tăng?|Does contango establish that actual spot will rise?",
      "options": [
        "Không; curve comparison khác realizedpath|No; curve comparisons differ from realized paths",
        "Có|Yes",
        "Có nếu financingpositive|Yes with positive financing"
      ],
      "correct": 0,
      "explanation": "Carry vàrisk premia có thể ảnh hưởngcurve.|Carry and risk premia can affect the curve.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d04-q22",
      "question": "Knowncash income 3 nhận T 1 năm, r 5%annual-effective: PV?|Known cash income 3 at T 1 year, r 5%annual-effective: PV?",
      "options": [
        "2,857143|2.857143",
        "3,15|3.15",
        "3|3"
      ],
      "correct": 0,
      "explanation": "3/1,05; enrichment.|3/1.05; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d04-q23",
      "question": "Forward 105 và analystexpect 112 khác nhau có tự là pricingerror?|Is forward 105 versus an analyst expectation 112 automatically a pricing error?",
      "options": [
        "Không; physical expectation và no-arbitrageprice khác|No; physical expectation and no-arbitrage pricing differ",
        "Có, mustequal|Yes, they must equal",
        "Có nếu analyst tự tin|Yes if the analyst is confident"
      ],
      "correct": 0,
      "explanation": "Riskpremia và assumptions matter.|Risk premia and assumptions matter.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d04-q24",
      "question": "Modelcarry có uncertaindividends nhưng gọi exact cash replication: thiếu gì?|A carry model uses uncertain dividends but claims exact cash replication. What is missing?",
      "options": [
        "Cách hedge/model dividenduncertainty và assumptions|A hedge/model for dividend uncertainty and assumptions",
        "Chỉ thêm expecteddividends là đủ|Expected dividends alone suffice",
        "Không cần gì|Nothing"
      ],
      "correct": 0,
      "explanation": "Expectedcash không tự certaincash.|Expected cash is not automatically certain cash.",
      "type": "application"
    }
  ],
  "outcomePages": [
    23,
    24
  ],
  "recall": "Hãy tự dựng cash-and-carry và reversecarry, ghi từng ngày, chi phí và điều kiện execution; rồi giải thích vì sao forward không là dự báo spot chắc chắn.|Build cash-and-carry and its reverse with dates, costs and execution conditions, then explain why a forward is not a certain spot forecast.",
  "recallAnswer": "Match statewise cash, financing và delivery; includeincome/costs đúng dates; test tradability/bid–ask/funding; phân biệt model price với expected spot và actual outcome.|Match statewise cash, financing and delivery; date income/costs; test tradability, bid–ask and funding; distinguish model prices, expected spot and realized outcomes."
});})();
