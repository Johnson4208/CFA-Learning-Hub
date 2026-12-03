/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "option-put-call-parity",
  "batch": 77,
  "pdfPage": 24,
  "moduleTitle": "Option Replication Using Put–Call Parity",
  "title": "Put–call parity: sao chép quyền chọn và forward|Option Replication Using Put–Call Parity",
  "lead": "Dựng hai danh mục có cùng payoff trong mọi trạng thái để suy giá, synthetic exposure và trade khi parity lệch. Luôn khớp European rights, strike, expiry, income và currency.|Build portfolios with identical statewise payoffs to derive prices, synthetic exposures and trades when parity fails. Match European rights, strike, expiry, income and currency.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/option-replication-using-put-call-parity"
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
      "Columbia · M. Haugh, parity and dated replication",
      "https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích put–call parity European bằng các danh mục sao chép và cash flows khớp từng trạng thái.|Explain European put–call parity using replicating portfolios and statewise cash flows.",
    "Giải thích put–call forward parity và mối liên hệ giữa option premiums với giá trị forward.|Explain put–call forward parity and the link between option premiums and forward value."
  ],
  "losLinks": [
    [
      [
        "d09-matched",
        "d09-protective",
        "d09-fiduciary",
        "d09-parity",
        "d09-syntheticcall",
        "d09-syntheticput",
        "d09-spread",
        "d09-income"
      ],
      [
        "d09-spot-parity",
        "d09-put-price",
        "d09-call-price",
        "d09-prepaid-parity",
        "d09-surplus"
      ]
    ],
    [
      [
        "d09-forward",
        "d09-syntheticforward",
        "d09-forwardmoney",
        "d09-fx",
        "d09-spread"
      ],
      [
        "d09-synthetic-payoff",
        "d09-forward-parity",
        "d09-forward-implied",
        "d09-fx-parity"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d09-match",
      "title": "1. Parity cần khớp những gì?|1. What must match for parity?",
      "text": "Bắt đầu với European call và put cùng underlying, strike K, expiry T, settlement và multiplier. Spot asset không trả income trước T trong base case; rates và risk-free cash claim dùng đúng cùng currency, collateral/trading assumptions. Call c và put p là premium mỗi underlying unit tại cùng valuation time. Chỉ cùng ticker hoặc cùng tên tháng chưa đủ nếu expiry date, settlement hoặc quyền exercise khác. American options có additional early-exercise rights nên equality European không tự áp nguyên dạng; có thể có inequalities và early-exercise adjustments. Parity là statewise no-arbitrage relation, không dùng physical probability stock tăng và không khẳng định call và put luôn cùng giá.|Start with European calls and puts on the same underlying, strike K, expiry T, settlement and multiplier. The base spot asset pays no interim income; risk-free cash claims use the same currency and matching collateral/trading assumptions. c andp are per-unit premiums at the same valuation time. A shared ticker or month name is insufficient if expiry dates, settlement or exercise rights differ. American early-exercise rights prevent automatic use of the European equality; inequalities and early-exercise adjustments may apply. Parity is a statewise no-arbitrage relation, not a physical up-probability model, and does not say calls and puts always have equal prices."
    },
    {
      "los": [
        1
      ],
      "id": "d09-portfolios",
      "title": "2. Protective put và fiduciary call có cùng kết quả|2. A protective put and a fiduciary call have matching outcomes",
      "text": "Protective put là long một stock và long một put K: terminal value S_T+max(K−S_T,0)=max(S_T, K). Fiduciary call là long một call K và risk-free claim trả K tại T: terminal value max(S_T−K,0)+K cũng bằng max(S_T, K). Khi S_T<K, cả hai trả K; khi S_T≥K, cả hai trả S_T. Vì cùng cash tại cùng date trong mọi state, current costs phải bằng nhau: S+p=c+KD, với D là discount factor đến T. Claim trả K chỉ có cost KD hôm nay, không phải K trừ khi D 1. Đây là portfolio terminal value, chưa trừ initial cost và funding để ra profit. Protective put tạo terminal floor K nhưng mua protection có cost, không đảm bảo không lỗ toàn chiến lược.|A protective put holds one share and one K-strike put: terminal value S_T+max(K−S_T,0)=max(S_T, K). A fiduciary call holds one call plus a risk-free claim paying K at T: terminal value max(S_T−K,0)+K gives the same result. Below K, both pay K; at or above K, both pay S_T. Equal dated statewise cash requires equal current costs: S+p=c+KD, where D discounts T. A claim paying K costs KD now, not K unless D 1. This is portfolio terminal value, not profit after initial costs and funding. A protective put supplies a terminal floor but protection costs money and does not guarantee a loss-free strategy."
    },
    {
      "los": [
        1
      ],
      "id": "d09-solve",
      "title": "3. Suy premium còn thiếu và kiểm tra units|3. Solve a missing premium and check units",
      "text": "No-income S 100, K 100, D 0,95, c 12 cho p=c+KD−S=7. Call−put=5 bằng S−KD; không được lấy c−p=S−K=0 vì strike trả ở T. Nếu có 3 contracts, multiplier 100, premium p 7/share nghĩa total 2.100 USD, còn parity vẫn nên giải per share trước. Với c 12, p 8, left fiduciary cost 107 còn protective 108: không phải sửa thành p 7 nếu quote 8 thực sự executable—đó là discrepancy cần trade/feasibility analysis. Nếu lãi suất annual-effective 5%, T 1 thì D 1/1,05≈0,952381, không 0,95; hãy dùng input được cho, đừng trộn hai conventions cho tiện số.|With no-income S 100, K 100, D 0.95 andc 12, putp=c+KD−S=7. Call minus put equals 5=S−KD, not S−K=0 because the strike is paid at T. Three 100-share contracts atp 7/share require USD 2,100; solve parity per share before scaling. Ifc 12 andp 8 are genuinely executable, fiduciary cost 107 differs from protective 108; do not simply overwrite the quote with 7—analyze the discrepancy and trade feasibility. Annual-effective 5% for one year gives D≈0.952381, not 0.95. Use the stated discount factor rather than mixing conventions for convenient arithmetic."
    },
    {
      "los": [
        1
      ],
      "id": "d09-synthetics",
      "title": "4. Synthetic positions: kiểm tra dấu từng leg|4. Synthetic positions: check every leg’s sign",
      "text": "Chuyển vế parity để hiểu exposures. Synthetic long call =long stock+long put−risk-free K claim, tức có borrowing KD. Synthetic long put =long call+long K claim−stock. Long call−long put =long forward-style payoff S_T−K, current value S−KD. Long stock−long call có terminal min(S_T, K); đó là covered-call terminal value, cùng payoff với long bond K−long put, không phải protective put. Nếu initial premiums hoặc financing khác thì profit comparison phải include đúng cash. Không biến một equality thành lời khuyên miễn phí leverage: short stock, option writing và borrowing đều có margin/performance requirements ngoài model.|Rearrange parity to understand exposures. A synthetic long call is long stock plus long put minus the risk-free K claim, requiring borrowing KD. A synthetic long put is long call plus the K claim minus stock. Long call minus long put produces S_T−K, with current value S−KD. Stock minus call pays min(S_T, K), a covered-call terminal value matching the K claim minus put, not a protective put. Profit comparisons must include initial premiums and financing. These equalities do not grant free leverage; stock shorting, option writing and borrowing have real margin/performance requirements."
    },
    {
      "los": [
        1
      ],
      "id": "d09-arbitrage",
      "title": "5. Hai chiều trade khi parity lệch|5. Both trade directions when parity fails",
      "text": "Case c 12, p 8, S 100, K 100, D 0,95, frictionless executable prices. Fiduciary portfolio 107 rẻ hơn protective 108. Buy call 12+bond 95, short put nhận 8 và short stock nhận 100: initial surplus 1. Terminal obligations triệt tiêu chính xác ở S_T 80,100,120 và mọi state; invest 1 cho payoff 1/D≈1,052632 chắc chắn. Nếu c 14 thayc 12 thì fiduciary 109 đắt hơn protective 108: short call và borrow KD, buy put và stock, cũng surplus 1. Đừng đổi chỉ một leg hoặc short danh mục rẻ. Các cash claims phải là tradable funding legs cùng rates; short proceeds/margins có thể bị hạn chế ngoài model. Trong real quotes phải dùng ask đểmua, bid đểbán và include borrow/fees.|With executable frictionless c 12, p 8, S 100, K 100, D 0.95, the fiduciary 107 is cheaper than protective 108. Buy call 12+bond 95, short put for 8 and short stock for 100, leaving 1 now. Terminal obligations cancel exactly at 80,100,120 and every other state; investing 1 guarantees 1/D≈1.052632 at T. Ifc 14 replaces 12, the fiduciary 109 is dearer than protective 108: short the call and borrow KD, buy the put and stock, again leaving 1. Do not reverse only one leg or short the cheaper portfolio. Cash claims must be tradable at matching rates; short proceeds and margin can be restricted. Actual trades buy atask, sell atbid and include borrowing costs/fees."
    },
    {
      "los": [
        1
      ],
      "id": "d09-income",
      "title": "6. Income trước expiry phải được tách đúng|6. Separate pre-expiry income correctly",
      "text": "Nếu stock trả known hedgeable deterministic dividends trước T, long stock trong protective portfolio còn nhận cash sớm mà fiduciary call không nhận. Tách quyền income để dùng prepaid B=S−PVdiv: c+KD=p+B. S 100, PVdiv 2, K 100, D 0,95, c 10 cho p 7. Nếu vô tình dùng S thay B thì tính p 5, sai 2. Income đã trả trước valuation date không trừ lần nữa; ex-dividend timing quyết định entitlement. Nếu future dividends uncertain, không tự biến expected dividends thành guaranteed cash để claim exact arbitrage; cần consistent model/hedge assumptions. Với continuous yield q trong idealized model, B=Sexp(−q T), nhưng không trộn q annualized với known cash amount 2.|Known hedgeable deterministic pre-expiry dividends add early cash to a stock-based protective portfolio that the fiduciary call does not receive. Strip that income to use prepaid B=S−PVdiv: c+KD=p+B. S 100, PVdiv 2, K 100, D 0.95, c 10 implyp 7. Using S instead of B incorrectly gives 5. Do not deduct income already paid before valuation; ex-dividend entitlement matters. Uncertain future dividends cannot automatically turn expected amounts into guaranteed arbitrage cash. A continuous-yield idealization instead uses B=Sexp(−q T); do not mix an annualized yield with a known cash amount 2."
    },
    {
      "los": [
        2
      ],
      "id": "d09-forward",
      "title": "7. Forward parity xuất phát từ prepaid price|7. Forward parity starts from the prepaid price",
      "text": "Với current fair forward quote F cho cùng underlying và T, prepaid B=D F trong matched model. Thay vào parity: c−p=D(F−K). Đây là current value của long forward có delivery price K, F−K là maturity difference khóa được khi thực sự thêm short forward tại F, còn standalone long trả S_T−K; cần discount để so với current value. Khi K=F thì c=p; khi K khác F thì premiums không nhất thiết bằng nhau. K cũ trong options giữ nguyên, market F là quote contract mới ở valuation time. Nếu forward được ký tại fair K=F và không upfront thì value 0; synthetic call-put tại cùng K=F cũng net premium 0, nhưng từng option vẫn có premium và writer vẫn có obligations. Long call-short put là firm exposure có downside, khác long call một mình.|For the current fair forward quote F on the same underlying and T, prepaid B=D F in the matched model. Substitution givesc−p=D(F−K), the current value of a long forward at delivery price K. F−K is the maturity difference locked by an actually added short forward at F; the standalone long pays S_T−K. Discount the locked difference to current value. Calls and puts have equal premiums when K=F, not for every K. Contractual option K stays fixed while market F prices a new commitment. A fair no-upfront forward at K=F has value 0; the matched call-minus-put also has net premium 0, although each option still has a premium and the writer still owes performance. A long call/short put is firm exposure with downside, unlike a lone long call."
    },
    {
      "los": [
        2
      ],
      "id": "d09-forward-synthetic",
      "title": "8. Synthetic forward và cash claim K|8. A synthetic forward and the strike cash claim",
      "text": "Long call−short? Cần đọc cẩn thận: synthetic long forward là long call cộng short put, nghĩa value c−p. Terminal khi S_T>K: call nhận S_T−K, put 0; khi S_T<K: call 0, short put trả K−S_T nên net S_T−K. Tại S_T 0, vẫn phải trả K, trái với lone call chỉ mất premium. Thêm risk-free claim trả K tại T sẽ tạo terminal S_T, chi phí c−p+KD=B. Đây là synthetic prepaid underlying, không tự là spot stock có quyền nhận interim income. Trên bảng ghi cần phân biệt “short put” là position, không phải lấy hai lần dấu âm trước put payoff.|A synthetic long forward is long call plus short put, with valuec−p. Above K, the call pays S_T−K and the put 0; below K, the call 0 and short put owes K−S_T, again giving S_T−K. At S_T 0, it still owes K, unlike a lone call whose buyer loses its premium. Adding a risk-free claim paying K creates terminal S_T at costc−p+KD=B. This replicates prepaid underlying, not automatically spot stock with interim-income rights. Distinguish a short put position from incorrectly applying a second negative sign to its payoff."
    },
    {
      "los": [
        2
      ],
      "id": "d09-fwd-case",
      "title": "9. Maturity spread và current value là hai ngày khác nhau|9. A maturity spread and current value live on different dates",
      "text": "Cho F 110, K 105, D 0,96, p 8. Parity cho c 12,8 vì c−p 4,8=D× 5. Với 100 units, synthetic net premium 480 hôm nay, còn long forward maturity reference payoff là 100(S_T−105), không cố định 500 khi chỉ giữ long. Nếu thực sự offset bằng shortnew forward F 110 thì net maturity cash 500. Hai positions có giá trị hiện tại 480 dù one-sided future payoff bất định. Không nói call 12,8 cộng put 8 đều phải trả: synthetic long forward mua call 12,8, bán put 8, nên net outlay 4,8. Không gộp current premium với terminal payoff mà không growth/discount.|With F 110, K 105, D 0.96 andp 8, parity givesc 12.8 becausec−p 4.8=D× 5. For 100 units, net synthetic premium is 480 today, while the standalone long forward pays 100(S_T−105), not a guaranteed 500. An actually executed new short forward at 110 locks 500 maturity cash. The current mark 480 can coexist with uncertain standalone terminal payoff. The synthetic buys call 12.8 and sells put 8, so netoutlay is 4.8 rather than the sum 20.8. Align premium and terminal dates before computing profit."
    },
    {
      "los": [
        2
      ],
      "id": "d09-fx",
      "title": "10. FX parity cần foreign interest và quote direction|10. FX parity needs foreign interest and quote direction",
      "text": "Extension: FX quote S là domestic currency/foreign unit; European options có K cùngquote và payoffs bằng domestic cho 1 foreign unit. Holding foreign earns foreign interest, so prepaid B=S D_f; strike PV=K D_d. Parity c−p=S D_f−K D_d=D_d(F−K). Case S 1,20 USD/EUR, D_f 0,98, D_d 0,95, K 1,22 USD/EUR cho c−p 0,017 USD/EUR. Nếu put premium 0,03 thì call 0,047. FX K=spot không tự làm call=put vìtwo currency discount factors khác. Cần currency collateral/basis conventions phùhợp; không kéo domestic stock parity S−KD bỏforeign income.|Extension: let S be domestic currency per foreign unit, and European options have K in the same quote with domestic payoffs per foreign unit. Foreign currency earns interest, so prepaid B=S D_f and strike PV=K D_d. Thusc−p=S D_f−K D_d=D_d(F−K). At S 1.20 USD/EUR, D_f 0.98, D_d 0.95, K 1.22 USD/EUR, the spread is 0.017 USD/EUR; put 0.03 implies call 0.047. Setting K to spot does not make premiums equal when currency discount factors differ. Match collateral/basis conventions rather than dropping foreign income from a stock-style equation."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d09-execution",
      "title": "11. Quy trình kiểm tra một proposal synthetic|11. Evaluate a proposed synthetic trade",
      "text": "Đầu tiên viết payoff từng leg tại S_T thấp, bằng, cao hơn K; kiểm tra cùng cash dates và income. Sau đó so executable costs: buy ask, sellbid, funding và borrow. Case cask 13, pbid 8, Sbid 100, K 100, DF 0,95: buy call+bond cost 108, sell protective thu 108, spread 0 trước fees; không có arbitrage profit từ lý thuyết mid quotes. Cuối cùng kiểm tra exercise/assignment timing, margin, short availability và termination terms. Corporate finance có thể dùng option synthetics để thay đổi exposure, nhưng parity không tự làm các contracts có cùng liquidity, accounting hoặc legal rights. Bài này dùng original portfolio labels: protective put luôn stock+put, fiduciary call luôn call+Kclaim, để tránh caption nhầm đã được official errata sửa.|First write each leg’s payoff below, at and above K and match dates/income. Next compare executable costs: buy ask, sellbid, funding and borrowing. If call ask 13, put bid 8, stock bid 100, K 100 and D 0.95, buying call+bond costs 108 while selling protective receives 108: zero spread before fees, not an arbitrage from mid quotes. Finally check exercise/assignment timing, margin, short availability and termination terms. Synthetics can change corporate exposure, but parity does not give contracts identical liquidity, accounting or legal rights. Original labels here consistently use stock+put for protective put and call+Kclaim for fiduciary call, avoiding the captions corrected by official errata."
    }
  ],
  "concepts": [
    {
      "id": "d09-matched",
      "title": "Điều kiện matched parity|Matched parity conditions",
      "preview": "Cùng rights, underlying, K, T vàsettlement.|Match rights, underlying, K, T and settlement.",
      "text": "Equality cơ bản áp European; American thêm exercise rights nên không tự dùng nguyên dạng.|The base equality is European; extra American exercise rights prevent automatic reuse.",
      "example": "Hai options cùng ticker nhưng khác expiry không đủ match.|A shared ticker with different expiries is not enough.",
      "aliases": [
        "matched parity",
        "European parity conditions"
      ],
      "related": [
        "d09-protective"
      ]
    },
    {
      "id": "d09-protective",
      "title": "Stock cộng put|Protective put portfolio",
      "preview": "Terminal max(S_T, K).|Terminal max(S_T, K).",
      "text": "Long asset và put tạo floor tại expiry nhưng cần premium và funding khi tính profit.|Long asset plus put creates an expiry floor but premium/funding still affect profit.",
      "example": "S_T 80, K 100 cho terminal 100.|S_T 80, K 100 give terminal 100.",
      "aliases": [
        "protective put portfolio",
        "protective put"
      ],
      "related": [
        "d09-fiduciary"
      ]
    },
    {
      "id": "d09-fiduciary",
      "title": "Call cộng risk-free K claim|Fiduciary call portfolio",
      "preview": "Terminal max(S_T, K).|Terminal max(S_T, K).",
      "text": "Kclaimcost KD hôm nay; không dùng undiscounted K để so current costs.|The K claim costs KD now; do not compare current costs using undiscounted K.",
      "example": "Call 12+Kclaim 95=cost 107.|Call 12+Kclaim 95 cost 107.",
      "aliases": [
        "fiduciary call",
        "strike cash claim"
      ],
      "related": [
        "d09-parity"
      ]
    },
    {
      "id": "d09-parity",
      "title": "No-arbitrage giữa hai danh mục|Put–call parity",
      "preview": "Cùng terminal cash nên current cost bằng nhau.|Matching terminal cash requires equal current cost.",
      "text": "S+p=c+KD cho no-income/no-cost European setup; income cần prepaid adjustment.|S+p=c+KD in the no-income/no-cost European setup; income requires a prepaid adjustment.",
      "example": "S 100, K 100, D 0,95, c 12 chop 7.|S 100, K 100, D 0.95, c 12 givep 7.",
      "aliases": [
        "put–call parity",
        "put-call parity"
      ],
      "related": [
        "d09-syntheticcall"
      ]
    },
    {
      "id": "d09-syntheticcall",
      "title": "Synthetic long call|Synthetic long call",
      "preview": "Stock+put−Kclaim.|Stock+put−Kclaim.",
      "text": "Borrow PV strike là leg âm của cash claim, không phải nhận loan miễn phí.|Borrowed PV strike is the negative cash-claim leg, not free funding.",
      "example": "100+7−95=call 12.|100+7−95=call 12.",
      "aliases": [
        "synthetic long call"
      ],
      "related": [
        "d09-syntheticput"
      ]
    },
    {
      "id": "d09-syntheticput",
      "title": "Synthetic long put|Synthetic long put",
      "preview": "Call+Kclaim−stock.|Call+Kclaim−stock.",
      "text": "Short asset phải include borrowing và income obligations đúng terms.|Short asset positions require matching borrowing and income obligations.",
      "example": "12+95−100=put 7.|12+95−100=put 7.",
      "aliases": [
        "synthetic long put"
      ],
      "related": [
        "d09-spread"
      ]
    },
    {
      "id": "d09-spread",
      "title": "Chênh lệch parity thực thi|Executable parity discrepancy",
      "preview": "Buy ask, sellbid, include costs.|Buy ask, sellbid and include costs.",
      "text": "Midquoteviolation chưa đảm bảo executable arbitrage.|A midquote violation does not ensure executable arbitrage.",
      "example": "Call ask 13+bond 95=sell put 8+stock 100: gap 0.|Call ask 13+bond 95 equals selling put 8+stock 100: gap 0.",
      "aliases": [
        "executable parity discrepancy",
        "parity arbitrage"
      ],
      "related": [
        "d09-income"
      ]
    },
    {
      "id": "d09-income",
      "title": "Tách quyền hưởng income|Income-stripped parity",
      "preview": "Prepaid B thay spot S.|Prepaid B replaces spot S.",
      "text": "Known hedgeable income PV được trừ đúng một lần; uncertain expected income không là guaranteed claim.|Deduct known hedgeable income PV once; uncertain expected income is not a guaranteed claim.",
      "example": "S 100−PVdiv 2=B 98.|S 100−dividend PV 2 gives B 98.",
      "aliases": [
        "income-stripped parity",
        "dividend-adjusted parity"
      ],
      "related": [
        "d09-forward"
      ]
    },
    {
      "id": "d09-forward",
      "title": "Call trừ put bằng old forward value|Put–call forward parity",
      "preview": "c−p=D(F−K).|c−p=D(F−K).",
      "text": "Fcurrentmatch T, Kcontractualfixed; discount current value khác maturity spread.|Match current F to T; K remains contractual and current PV differs from maturity spread.",
      "example": "F 110, K 105, D 0,96 cho 4,8/unit.|F 110, K 105, D 0.96 give 4.8/unit.",
      "aliases": [
        "put–call forward parity",
        "put-call forward parity"
      ],
      "related": [
        "d09-syntheticforward"
      ]
    },
    {
      "id": "d09-syntheticforward",
      "title": "Long call cộng short put|Synthetic long forward",
      "preview": "Firm payoff S_T−K.|Firm payoff S_T−K.",
      "text": "Short put tạo downside obligation; không giống lone call limited premium model.|The short put creates downside obligations unlike a lone call buyer’s premium loss.",
      "example": "S_T 0, K 100 cho−100/unit.|S_T 0, K 100 give−100/unit.",
      "aliases": [
        "synthetic long forward",
        "long call short put"
      ],
      "related": [
        "d09-forwardmoney"
      ]
    },
    {
      "id": "d09-forwardmoney",
      "title": "Strike bằng fair forward quote|At-the-money-forward strike",
      "preview": "K=F làmc=p với matched rights.|K=F makesc=p for matching rights.",
      "text": "K=spot không đủ khi income/rates làm Fkhácspot.|K=spot is insufficient when income/rates separate F from spot.",
      "example": "F 105, K 105 cho equal premiums, không bắt buộc premiums 0.|F 105, K 105 give equal premiums, not necessarily zero premiums.",
      "aliases": [
        "at-the-money-forward",
        "ATM forward"
      ],
      "related": [
        "d09-fx"
      ]
    },
    {
      "id": "d09-fx",
      "title": "Parity trên hai currency curves|FX option parity",
      "preview": "S D_f−K D_d.|S D_f−K D_d.",
      "text": "S domestic/foreign; premium domestic/foreign unit; leg PV phải đúng currency.|S is domestic/foreign; premium is domestic per foreign unit; leg PVs require matching currencies.",
      "example": "1,20 × 0,98−1,22 × 0,95=0,017 USD/EUR.|1.20 × 0.98−1.22 × 0.95=0.017 USD/EUR.",
      "aliases": [
        "FX option parity",
        "currency option parity"
      ],
      "related": [
        "d09-matched"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d09-spot-parity",
      "name": "European spot parity|European spot parity",
      "eq": "c+K×D=p+S",
      "vars": "c, p current premiums/unit, cùng K, T và European rights; S no-income/no-cost spot; D current risk-free DF đến T; K strike cùng currency/unit.|c, p are current premiums/unit with common K, T and European rights; S is no-income/no-cost spot; D discounts T; K is strike in matching currency/unit.",
      "example": "S 100, K 100, D 0,95, c 12 cho p 7.|S 100, K 100, D 0.95, c 12 implyp 7.",
      "trap": "Không dùng American equality hoặc unmatched expiry; claim Kcost KD.|Do not impose the equality on American or unmatched-expiry options; the K claim costs KD."
    },
    {
      "id": "d09-put-price",
      "name": "Synthetic put price|Synthetic put price",
      "eq": "p=c+K×D−S",
      "vars": "Các inputs theo matched no-income/no-cost European parity, per underlying unit; tính current costs cùng date.|Inputs follow matched no-income/no-cost European parity per underlying unit, with all current costs on one date.",
      "example": "12+95−100=7.|12+95−100=7.",
      "trap": "Negativeimpliedp báo inconsistent inputs/bounds, không đơn thuần cho phép negative option premium.|A negative impliedp flags inconsistent inputs/bounds, not permission for a negative option premium."
    },
    {
      "id": "d09-call-price",
      "name": "Synthetic call price|Synthetic call price",
      "eq": "c=p+S−K×D",
      "vars": "c, p premium currency/unit; Sspot, Kstrike, Dexpiry DF, matched European no-income/no-cost setup.|c, p are currency premiums/unit; S spot, K strike, D expiry DF under matched European no-income/no-cost assumptions.",
      "example": "p 8, S 100, K 100, D 0,95 cho c 13.|p 8, S 100, K 100, D 0.95 givec 13.",
      "trap": "Borrowed KD là financing leg; không tự unlimited market credit.|Borrowed KD is a financing leg, not unlimited market credit."
    },
    {
      "id": "d09-synthetic-payoff",
      "name": "Terminal payoff synthetic long forward|Synthetic long-forward terminal payoff",
      "eq": "H_T=max(S_T−K;0)−max(K−S_T;0)=S_T−K",
      "vars": "H_T terminal currency/unit cho long call+short put; cùng K, T và underlying. Không trừ initial net premium trong payoff.|H_T is terminal currency/unit for long call+short put with common K, T and underlying. Payoff excludes initial net premium.",
      "example": "S_T 80, K 100 cho−20; S_T 120 cho+20.|S_T 80, K 100 give−20; S_T 120 give+20.",
      "trap": "Long call một mình không có negative exercise payoff; short put thay exposure.|A lone call has no negative exercise payoff; the short put changes exposure."
    },
    {
      "id": "d09-prepaid-parity",
      "name": "Parity với prepaid underlying|Parity with prepaid underlying",
      "eq": "c−p=B−K×D , B=S−PV_income",
      "vars": "B current prepaid asset value; income known deterministic vàhedgeable, không costs ngoài setup; D expiry DF, c/p current European premiums/unit.|B is current prepaid asset value with known deterministic hedgeable income and no unmodeled costs; D expiry DF andc/p current European premiums/unit.",
      "example": "S 100, PV income 2, K 100, D 0,95, c 10 cho p 7.|S 100, income PV 2, K 100, D 0.95, c 10 givep 7.",
      "trap": "Không dùng expected dividend như risk-free claim nếu uncertain.|Do not treat an uncertain expected dividend as a risk-free claim."
    },
    {
      "id": "d09-forward-parity",
      "name": "Put–call forward parity|Put–call forward parity",
      "eq": "c−p=D×(F−K)",
      "vars": "F là current fair forward quote cho cùng delivery T và underlying; K contractual option strike; D matching DF; c, p European premiums cùng unit. B=D F trong model matching.|F is the current fair forward quote for matching delivery T and underlying, K the contractual option strike, D matching DF, c/p European premiums in the same unit. B=D F in the matched model.",
      "example": "F 110, K 105, D 0,96, p 8 cho c 12,8.|F 110, K 105, D 0.96, p 8 givec 12.8.",
      "trap": "F−K là maturity spread; current value phải D×spread.|F−K is the maturity spread; current value discounts it."
    },
    {
      "id": "d09-forward-implied",
      "name": "Forward quote suy từ matched options|Forward quote implied by matched options",
      "eq": "F=K+frac(c−p;D)",
      "vars": "F, K currency/unit; c, p premium currency/unit; D>0 matched expiry DF. Inference under consistent European contracts, not unadjusted American quotes.|F, K are currency/unit, c, p premium currency/unit and D>0 the matching expiry DF, under consistent European contracts rather than unadjusted American quotes.",
      "example": "K 105, c 12,8, p 8, D 0,96 cho F 110.|K 105, c 12.8, p 8, D 0.96 give F 110.",
      "trap": "c−p không được divide by T hoặc undiscounted strike.|Do not dividec−p by T or undiscounted strike."
    },
    {
      "id": "d09-fx-parity",
      "name": "European FX parity|European FX parity",
      "eq": "c−p=S×D_f−K×D_d",
      "vars": "S, K domestic currency/foreign unit; D_f foreign DF, D_d domestic DF đến matched expiry; c, p premium domestic/foreign unit. Single matched funding/collateral model.|S, K are domestic currency/foreign unit, D_f foreign and D_d domestic DFs to matched expiry, c/p domestic currency premium/foreign unit under a matched funding/collateral model.",
      "example": "S 1,20, K 1,22, D_f 0,98, D_d 0,95 cho c−p 0,017 USD/EUR.|S 1.20, K 1.22, D_f 0.98, D_d 0.95 givec−p 0.017 USD/EUR.",
      "trap": "Không bỏforeign income hoặc đảo quote màgiữ nguyên DF roles.|Do not drop foreign income or invert the quote without changing DF roles."
    },
    {
      "id": "d09-surplus",
      "name": "Future value của parity surplus|Future value of a parity surplus",
      "eq": "G_T=frac(G_0;D)",
      "vars": "G_0≥0 initial surplus từ matched replication trade; Dexpiry DF ởfunding model; G_T terminal cash từ invest surplus riêng, ngoài matched legs triệt tiêu.|G_0≥0 is initial surplus from the matched replication trade, D the model expiry DF and G_T terminal cash from separately investing it after matching legs cancel.",
      "example": "G 0=1, D 0,95 cho GT 1,052632.|G 0=1, D 0.95 give GT 1.052632.",
      "trap": "Chỉ self-financing/executable zero-risk legs dưới assumptions mới có arbitrage claim; fees có thể xóa spread.|An arbitrage claim requires executable self-financing riskless matching under assumptions; fees can erase the spread."
    }
  ],
  "examples": [
    {
      "id": "d09-case-portfolios",
      "los": [
        1
      ],
      "title": "Case 1 · Chọn protection bằng hai cấu trúc|Case 1 · Two structures for the same protection",
      "facts": "European, no income/no holding costs, S 100, K 100, D 0,95, c 12. Find put premium vàso terminal portfolios stock+put với call+Kclaim tại S_T 80 và 120.|European, no income/holding costs, S 100, K 100, D 0.95, c 12. Find the put premium and compare stock+put with call+Kclaim at S_T 80 and 120.",
      "answer": "p 7; hai portfolios cost 107. At 80, both 100; at 120, both 120. Đây terminal value, không profit 107 được hoàn vốn miễn phí.|p 7; both portfolios cost 107. At 80, both pay 100; at 120, both pay 120. These are terminal values, not cost-free profits or a free return of 107."
    },
    {
      "id": "d09-case-arb",
      "los": [
        1
      ],
      "title": "Case 2 · Quote put 8 tạo discrepancy|Case 2 · A put quote 8 creates a discrepancy",
      "facts": "Frictionless executable European quotes: c 12, p 8, S 100, K 100, D 0,95, no income/costs. Build trade và show cash tại T.|Frictionless executable European quotes: c 12, p 8, S 100, K 100, D 0.95, no income/costs. Build the trade and show T cash.",
      "answer": "Buy call 12+bond 95, short put 8+stock 100, receive surplus 1. Terminal same-state claims cancel 0; invest 1 gives 1,052632 at T. Reverse quotes c 14 giữ others thì buy protective/short fiduciary, không short cheaper portfolio.|Buy call 12+bond 95, short put 8+stock 100, receive 1 now. Terminal matched claims cancel 0; investing 1 gives 1.052632 at T. Withc 14 and others unchanged, buy protective/short fiduciary; never short the cheaper portfolio."
    },
    {
      "id": "d09-case-dividend",
      "los": [
        1,
        2
      ],
      "title": "Case 3 · Dividend làm synthetic stock thiếu một quyền|Case 3 · A dividend separates stock from prepaid exposure",
      "facts": "European S 100 gồm known hedgeable dividend PV 2 trước T, K 100, D 0,95, c 10. Find put và current prepaid exposurecostc−p+KD.|European S 100 includes known hedgeable dividend PV 2 before T, K 100, D 0.95, c 10. Find put and the prepaid exposurecostc−p+KD.",
      "answer": "p 7; synthetic prepaidcost 10−7+95=98=S−PVdiv. Không phải spot 100 vì synthetic không nhận interim dividend.|p 7; synthetic prepaidcost 10−7+95=98=S−dividend PV. It is not spot 100 because the synthetic lacks the interim dividend."
    },
    {
      "id": "d09-case-forward",
      "los": [
        2
      ],
      "title": "Case 4 · Forward mark 480 không phải terminal gain chắc chắn|Case 4 · A forward mark 480 is not a guaranteed standalone gain",
      "facts": "Matched European options K 105, p 8, Fcurrent 110, D 0,96, Q 100 units. Find call, current net premium, synthetic payoff tại S_T 80 và 120.|Matched European options have K 105, p 8, current F 110, D 0.96, Q 100 units. Find call, current net premium and synthetic payoff at S_T 80 and 120.",
      "answer": "c 12,8; net premium 480. Terminal payoffs−2.500/+1.500 tùy spot. Nếu execute offset short forward 110 thì combined terminal 500, PV 480; không gọi standalone long có fixed terminal 500.|c 12.8; net premium 480. Terminal payoffs are−2,500/+1,500. An executed offset short forward at 110 locks combined 500 at T with PV 480; the standalone long does not guarantee 500."
    },
    {
      "id": "d09-case-fx",
      "los": [
        2
      ],
      "title": "Case 5 · EUR exposure và USD premium|Case 5 · EUR exposure with USD premium",
      "facts": "FX European per EUR, S 1,20 USD/EUR, K 1,22, D_f 0,98, D_d 0,95, put 0,03 USD/EUR, Q 100.000 EUR. Find call và net call-put cost USD.|European FX per EUR: S 1.20 USD/EUR, K 1.22, D_f 0.98, D_d 0.95, put 0.03 USD/EUR, Q 100,000 EUR. Find call and net call-put cost USD.",
      "answer": "Spread 0,017 USD/EUR, call 0,047; net 1.700 USD. Foreign income không được bỏ; premium 0,047 là USD/EUR, không 4,7%rate hoặc 0,047 USD cho toàn contract.|Spread 0.017 USD/EUR, call 0.047; net USD 1,700. Retain foreign income. The 0.047 premium is USD/EUR, not a 4.7%rate or USD 0.047 for the whole contract."
    },
    {
      "id": "d09-case-execution",
      "los": [
        1,
        2
      ],
      "title": "Case 6 · Mid price đẹp nhưng executable spread bằng 0|Case 6 · Attractive mid prices leave no executable spread",
      "facts": "No income European, K 100, D 0,95. Available call ask 13, put bid 8, stock bid 100. Traderproposesbuycall+bond, sell put+stock. No other quotes/costs given.|No income European, K 100, D 0.95. Available call ask 13, put bid 8, stock bid 100. A trader proposes buy call+bond, sell put+stock. No other quotes/costs are given.",
      "answer": "Buy cost 108, sell proceeds 108, initial spread 0 trước fees. Không positive arbitrage từ trade này; fees có thể làm âm. Không suy reverse profitable vì reverse cần opposite bid/ask quotes chưa được cho.|Buy cost 108, sell proceeds 108, spread 0 before fees. This trade has no positive arbitrage; fees can make it negative. The reverse needs opposite bid/ask quotes not provided, so profitability cannot be inferred."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d09-q01",
      "question": "European, no income S 100, K 100, D 0,95, c 12. Put premium/unit?|European, no income S 100, K 100, D 0.95, c 12. Put premium/unit?",
      "options": [
        "7|7",
        "12|12",
        "17|17"
      ],
      "correct": 0,
      "explanation": "12+95−100=7.|12+95−100=7.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q02",
      "question": "European, no income S 100, K 100, D 0,95, p 8. Call premium/unit?|European, no income S 100, K 100, D 0.95, p 8. Call premium/unit?",
      "options": [
        "13|13",
        "8|8",
        "3|3"
      ],
      "correct": 0,
      "explanation": "8+100−95=13.|8+100−95=13.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q03",
      "question": "Call 12, K 100, DF 0,95. Fiduciary call current cost/unit?|Call 12, K 100, DF 0.95. Fiduciary call current cost/unit?",
      "options": [
        "107|107",
        "112|112",
        "95|95"
      ],
      "correct": 0,
      "explanation": "12+100 × 0,95=107.|12+100 × 0.95=107.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q04",
      "question": "Spot 100, put 8. Protective put current cost/unit?|Spot 100, put 8. Protective put current cost/unit?",
      "options": [
        "108|108",
        "92|92",
        "100|100"
      ],
      "correct": 0,
      "explanation": "100+8=108.|100+8=108.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q05",
      "question": "Executable c 12, p 8, S 100, K 100, D 0,95, no income/frictions. Buy fiduciary, sell protective: initial surplus?|Executable c 12, p 8, S 100, K 100, D 0.95, no income/frictions. Buy fiduciary, sell protective: initial surplus?",
      "options": [
        "1|1",
        "−1|−1",
        "5|5"
      ],
      "correct": 0,
      "explanation": "108−107=1.|108−107=1.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q06",
      "question": "Matched parity legs cancel tại T, initial surplus 1 được invest với DF 0,95. Terminal surplus?|Matched parity legs cancel at T; initial surplus 1 is invested with DF 0.95. Terminal surplus?",
      "options": [
        "1,052632|1.052632",
        "0,95|0.95",
        "1|1"
      ],
      "correct": 0,
      "explanation": "1/0,95≈1,052632.|1/0.95≈1.052632.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q07",
      "question": "European parity cóáp nguyên equality cho American options không?|Does European parity equality automatically apply unchanged to American options?",
      "options": [
        "Không; early rights cần xét riêng|No; analyze early rights separately",
        "Có luôn|Always yes",
        "Có vì cùng ticker|Yes because ticker matches"
      ],
      "correct": 0,
      "explanation": "Early exercise thay cash/rights.|Early exercise changes rights/cash.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d09-q08",
      "question": "Synthetic long call gồm gì trong no income parity?|What creates a synthetic long call under no income parity?",
      "options": [
        "Stock+put−Kclaim|Stock+put−Kclaim",
        "Stock−put+Kclaim|Stock−put+Kclaim",
        "Call+put|Call+put"
      ],
      "correct": 0,
      "explanation": "Rearrange c=p+S−KD.|Rearrange c=p+S−KD.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d09-q09",
      "question": "S 100, known hedgeable dividend PV 2, K 100, DF 0,95, c 10, European. Put premium?|S 100, known hedgeable dividend PV 2, K 100, DF 0.95, c 10, European. Put premium?",
      "options": [
        "7|7",
        "5|5",
        "9|9"
      ],
      "correct": 0,
      "explanation": "10+95−98=7.|10+95−98=7.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q10",
      "question": "Call và put cùng ticker nhưng khác strike. Có đủ dùng basic parity không?|Call/put share ticker but different strikes. Is that enough for basic parity?",
      "options": [
        "Không; cần matched K, T và rights|No; match K, T and rights",
        "Có|Yes",
        "Có nếu put ITM|Yes ifput ITM"
      ],
      "correct": 0,
      "explanation": "Terminal claims sẽ khác.|The terminal claims differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d09-q11",
      "question": "Stock+put K 100 tại expiry S_T 80. Portfolio terminal value/unit?|Stock+put K 100 at expiry S_T 80. Portfolio terminal value/unit?",
      "options": [
        "100|100",
        "80|80",
        "20|20"
      ],
      "correct": 0,
      "explanation": "80+max(100−80,0)=100.|80+max(100−80,0)=100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d09-q12",
      "question": "3 put contracts, m 100, premium 7/unit. Total premium?|Three put contracts, m 100, premium 7/unit. Total premium?",
      "options": [
        "2.100|2,100",
        "21|21",
        "700|700"
      ],
      "correct": 0,
      "explanation": "3 × 100 × 7=2.100.|3 × 100 × 7=2,100.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q13",
      "question": "Matched European, F 110, K 105, D 0,96, p 8. Call premium/unit?|Matched European, F 110, K 105, D 0.96, p 8. Call premium/unit?",
      "options": [
        "12,8|12.8",
        "13|13",
        "8|8"
      ],
      "correct": 0,
      "explanation": "8+0,96 × 5=12,8.|8+0.96 × 5=12.8.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q14",
      "question": "Forward F 110, K 105, D 0,96. Synthetic call-put current value/unit?|Forward F 110, K 105, D 0.96. Synthetic call-put current value/unit?",
      "options": [
        "4,8|4.8",
        "5|5",
        "0|0"
      ],
      "correct": 0,
      "explanation": "D(F−K)=4,8.|D(F−K)=4.8.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q15",
      "question": "100 synthetic forward units, c 12,8, p 8. Net current premium?|100 synthetic forward units, c 12.8, p 8. Net current premium?",
      "options": [
        "480|480",
        "2.080|2,080",
        "500|500"
      ],
      "correct": 0,
      "explanation": "100 ×(12,8−8)=480.|100 ×(12.8−8)=480.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q16",
      "question": "Long call+short put, K 105, Q 100, expiry S_T 80. Terminal payoff?|Long call+short put, K 105, Q 100, expiry S_T 80. Terminal payoff?",
      "options": [
        "−2.500|−2,500",
        "0|0",
        "+2.500|+2,500"
      ],
      "correct": 0,
      "explanation": "100 ×(80−105)=−2.500.|100 ×(80−105)=−2,500.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q17",
      "question": "Matched European K=current F. Relation giữac vàp?|Matched European K=current F. Relation betweenc andp?",
      "options": [
        "c=p, không bắt buộc cả hai 0|c=p, not necessarily both 0",
        "c=p=0 luôn|c=p=0 always",
        "c luôn cao hơnp|c always exceeds p"
      ],
      "correct": 0,
      "explanation": "D(F−K)=0 là net premium, không mỗi premium.|D(F−K)=0 is net premium, not each premium.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d09-q18",
      "question": "Old long forward K 105, Q 100, execute offset short F 110 cùng T. Locked maturity cash?|Old long forward K 105, Q 100, executed matched short F 110. Locked maturity cash?",
      "options": [
        "500|500",
        "480|480",
        "0|0"
      ],
      "correct": 0,
      "explanation": "100 ×(110−105)=500 tại T.|100 ×(110−105)=500 at T.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q19",
      "question": "FX European S 1,20 USD/EUR, K 1,22, Df 0,98, Dd 0,95. c−p USD/EUR?|European FXS 1.20 USD/EUR, K 1.22, Df 0.98, Dd 0.95. c−p USD/EUR?",
      "options": [
        "0,017|0.017",
        "−0,02|−0.02",
        "0,041|0.041"
      ],
      "correct": 0,
      "explanation": "1,176−1,159=0,017.|1.176−1.159=0.017.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q20",
      "question": "Matched FXc−p 0,017 USD/EUR, put 0,03 USD/EUR. Call premium?|Matched FXc−p 0.017 USD/EUR, put 0.03 USD/EUR. Call premium?",
      "options": [
        "0,047|0.047",
        "0,013|0.013",
        "0,017|0.017"
      ],
      "correct": 0,
      "explanation": "0,03+0,017=0,047.|0.03+0.017=0.047.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q21",
      "question": "No income K 100, D 0,95, call ask 13, put bid 8, stock bid 100. Buy fiduciary/sell protective initial spread?|No income K 100, D 0.95, call ask 13, put bid 8, stock bid 100. Buy fiduciary/sell protective initial spread?",
      "options": [
        "0|0",
        "1|1",
        "−1|−1"
      ],
      "correct": 0,
      "explanation": "108−108=0 trước fees.|108−108=0 before fees.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q22",
      "question": "Synthetic long forward K 100 tại S_T 0. Payoff/unit?|Synthetic long forward K 100 at S_T 0. Payoff/unit?",
      "options": [
        "−100|−100",
        "0|0",
        "+100|+100"
      ],
      "correct": 0,
      "explanation": "Short putcó obligation K−S.|The short put owes K−S.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d09-q23",
      "question": "Thêm Kclaim vào long call/short put thì replicate gì?|Adding a Kclaim to long call/short put replicates what?",
      "options": [
        "Prepaid underlying, không tựgồm interim income|Prepaid underlying, not automatically interim income",
        "Call một mình|A lone call",
        "Risk-freecashởmọi S_T|Risk-free cash in every S_T"
      ],
      "correct": 0,
      "explanation": "S_T−K+K=S_T.|S_T−K+K=S_T.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d09-q24",
      "question": "Net premiumc−p có bằng F−K mà không discount không?|Isc−p equal to F−K without discounting?",
      "options": [
        "Không; D(F−K) cho current value|No; D(F−K) gives current value",
        "Có luôn|Always yes",
        "Có nếu underlying là stock|Yes if underlying is stock"
      ],
      "correct": 0,
      "explanation": "Align cash dates trước so.|Align cash dates before comparison.",
      "type": "application"
    }
  ],
  "recall": "Dựng payoff hai portfolio, kể từng leg của synthetic forward vànêu khi nàoc=p. Nếu parity lệch, hãy mua danh mụcrẻ, bán danh mục đắt và kiểm tra mọi cash date.|Build both portfolio payoffs, list synthetic forward legs and explain whenc=p. If parity fails, buy the cheaper and sell the dearer portfolio, checking every cash date.",
  "recallAnswer": "Stock+put và call+Kclaim cùng max(S_T, K), nênc−p=B−KD=D(F−K). K=F làmc=p. Match rights, income, units và expiry; executablebid/ask, funding và margin quyết định trade có thực hiệnđược không.|Stock+put and call+Kclaim match max(S_T, K), soc−p=B−KD=D(F−K). K=F makesc=p. Match rights, income, units and expiry; executable bid/ask, funding and margin determine feasibility."
});})();
