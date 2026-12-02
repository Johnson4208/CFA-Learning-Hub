/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "forward-contingent-instruments",
  "batch": 70,
  "pdfPage": 23,
  "moduleTitle": "Forward Commitment and Contingent Claim Features and Instruments",
  "title": "Forward, futures, swap, option và credit derivatives|Forward Commitment and Contingent Claim Features and Instruments",
  "lead": "Vẽ cash timeline và tính từng vị thế. Bài dùng vanilla contracts, không default/fees trừ khi nêu; phân biệt terminal payoff, simple profit và terminal profit đã tính chi phí tài trợ premium.|Draw cash timelines and calculate each position. Vanilla contracts exclude default/fees unless stated; distinguish terminal payoff, simple profit and premium-financed terminal profit.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/forward-commitment-contingent-claim-features-instruments"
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
      "OCC/OIC · vanilla equity option terminology and risk",
      "https://www.optionseducation.org/optionsoverview/leverage-risk"
    ]
  ],
  "outcomes": [
    "So sánh forward, futures, swap, call/put và credit derivatives theo nghĩa vụ và settlement.|Compare forwards, futures, swaps, calls/puts and credit derivatives through obligations and settlement.",
    "Tính terminal payoff và profit cho long/short call hoặc put theo premium/timing đã nêu.|Calculate terminal payoffs and profits for long/short calls and puts under stated premium/timing conventions.",
    "Phân biệt firm commitments với contingent claims và cách phân bổ quyền/rủi ro.|Distinguish firm commitments from contingent claims and their rights/risk allocation."
  ],
  "losLinks": [
    [
      [
        "d02-forward",
        "d02-futures",
        "d02-swap",
        "d02-call",
        "d02-put",
        "d02-writer",
        "d02-style",
        "d02-cds",
        "d02-credit-event",
        "d02-reference-entity"
      ],
      [
        "d02-forward-payoff",
        "d02-swap-cash",
        "d02-cds-gross"
      ]
    ],
    [
      [
        "d02-call",
        "d02-put",
        "d02-writer",
        "d02-strike",
        "d02-premium",
        "d02-payoff",
        "d02-profit",
        "d02-moneyness"
      ],
      [
        "d02-lc-pay",
        "d02-sc-pay",
        "d02-lp-pay",
        "d02-sp-pay",
        "d02-lc-profit",
        "d02-sc-profit",
        "d02-lp-profit",
        "d02-sp-profit",
        "d02-financed-profit"
      ]
    ],
    [
      [
        "d02-commitment",
        "d02-contingent",
        "d02-forward",
        "d02-swap",
        "d02-call",
        "d02-cds"
      ],
      [
        "d02-forward-payoff",
        "d02-lc-pay"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1,
        3
      ],
      "id": "d02-forward",
      "title": "1. Forward: khóa điều khoản, không có quyền bỏ vì bất lợi|1. Forwards: agreed terms, not a right to walk away",
      "text": "Long forward đồng ý mua underlying ở future settlement tại K; short đồng ý bán. Khi final reference S_T cao hơn K, long có terminal economic payoff dương, short âm; ngược lại khi giá thấp. Fair inception thường value 0 nếu K được chọn phù hợp và không upfront, còn K vẫn khác 0. Forward không tự là dự báo spot tương lai; pricing/valuation bằng no-arbitrage sẽ học trong module sau. Trong physical delivery, buyer trả KQ nhận Q goods; cash settlement trả Q(S_T−K) theo reference. Khi market bất lợi, forward holder không được tự để hết hạn như option; close-out cần terms, counterparty consent hoặc giao dịch offset phù hợp. Hãy xác định exposure gốc: người cần mua commodity tương lai thường dùng long, producer cần bán thường dùng short.|A long forward commits to buy an underlying at K on future settlement; the short commits to sell. A final reference above K creates positive terminal economic payoff for the long and negative for the short. A fairly set no-upfront forward commonly starts at value 0 while K remains nonzero. K is not automatically a spot forecast; no-arbitrage pricing comes later. Physical settlement exchanges KQ for Q goods; cash settlement pays Q(S_T−K). An unfavorable forward cannot simply be allowed to expire unused like an option; termination or a suitable offset follows terms. Future buyers often use longs and future sellers shorts, depending on actual exposure."
    },
    {
      "los": [
        1
      ],
      "id": "d02-futures",
      "title": "2. Futures: cùng hướng payoff nhưng khác timing cash|2. Futures: similar direction, different cash timing",
      "text": "Futures thường có standard reference, quantity, maturity và exchange/clearing rules. Daily gains/losses được settled thay vì tích lũy toàn bộ tới một cuối kỳ như simplified forward. Sum daily changes telescopes thành n×q×(F_T−F_0) nếu không đổi quantity và bỏ financing/fees; đây không chứng minh futures price luôn bằng forward price vì reinvestment/funding cash và rate correlation matter. Final futures reference không tự bằng physical spot bạn mua nếu khác grade/location hoặc đóng trước delivery. Margin call có thể xảy ra dù hedge tốt về total economics. Một opposite trade đúng contract có thể close futures under rules; short khác month chỉ tạo calendar spread. Khi đọc examples, không cộng terminal payoff thêm vào daily settlements đã nhận, nếu không sẽ double count.|Futures generally standardize reference, quantity, maturity and exchange/clearing rules. Daily gains/losses settle instead of all cash waiting until the end as in a simplified forward. Daily changes sum to n×q×(F_T−F_0) for constant quantity before funding/fees. That does not prove equal futures/forward prices because cash timing and interest-rate correlation matter. A final futures quote need not equal the local physical price, especially for different quality/location or early close-out. Margin calls can occur despite a successful economic hedge. A matched opposite trade can close a future; another month creates a spread. Do not add terminal payoff on top of already received daily settlement."
    },
    {
      "los": [
        1
      ],
      "id": "d02-swap",
      "title": "3. Swap: trao một chuỗi dòng tiền|3. Swaps: exchange a series of cash flows",
      "text": "Vanilla same-currency interest-rate swap có fixed payer/float receiver và phía ngược lại. Trong case, notional chỉ tính interest và không trao principal; currency swap có thể trao principal và FX obligations khác. Mỗi period cần reset index, accrual fraction, notional và payment date. Pay-fixed receive-floating nhận net Nα(L−K) khi cùng payment date/currency và hợp lệ netting. N 1 triệu, K 4%, L 6%, α 0,5 cho receipt 10.000; L 2% cho payment 10.000. Đây là one-period cash sau khi L đã biết, không current market value của toàn swap. Fair fixed swap rate chọn để initial value cân bằng có thể khác từng forward rate cho từng period; swap không chỉ một option được bỏ khi rate bất lợi. Không dùng gross fixed leg 40.000 làm net annual cost nếu còn floating receipt.|A vanilla same-currency rate swap has a fixed-payer/floating-receiver side and its reverse. In our case, notional calculates interest without principal exchange; currency swaps can differ. Each period needs an index/reset, accrual fraction, notional and date. A pay-fixed side receives Nα(L−K) when cash dates/currencies match and netting applies. N 1 million, K 4%, L 6%, α 0.5 gives 10,000 received; L 2% gives 10,000 paid. This is one known period’s cash, not the entire swap’s present value. A fair fixed swap rate need not equal each period’s forward rate. Swaps cannot simply be abandoned like options, and gross fixed interest alone is not net cash."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "d02-option",
      "title": "4. Option: quyền của buyer và nghĩa vụ của writer|4. Options: buyer rights, writer obligations",
      "text": "Long call mua quyền mua underlying tại strike K; long put mua quyền bán. Writer nhận premium và có obligation nếu option được exercised/assigned theo rules. Trong European examples chỉ exercise tại expiry; American style cho exercise trong permitted period, không liên quan quốc tịch nơi giao dịch. Một cash-settled option chuyển chênh lệch thay delivery. Quyền của buyer không làm writer có quyền từ chối payoff bất lợi. Premium thường trả ban đầu, khác collateral; đóng position bằng trade khác exercise. Đừng gọi short option value là giá niêm yết âm: option price không âm trong vanilla assumptions, nhưng short position là liability có signed value âm. Các bài tính terminal dưới đây dùng mỗi unit, nhân contracts×multiplier nếu muốn total.|A long call buys a right to buy at K; a long put buys a right to sell. The writer receives premium and bears obligations upon exercise/assignment under contract rules. European examples exercise only at expiry; American style permits exercise during an allowed period, not a geographic classification. Cash settlement pays differences rather than delivers assets. The buyer’s discretion does not give the writer a right to refuse unfavorable payment. Premium usually pays initially and differs from collateral; closing differs from exercise. A short option liability does not mean the quoted option price is negative. Terminal examples are per unit unless contracts/multipliers are explicitly included."
    },
    {
      "los": [
        2
      ],
      "id": "d02-call",
      "title": "5. Call payoff và profit: ITM vẫn có thể lỗ|5. Call payoff and profit: ITM can still lose money",
      "text": "Long call terminal payoff=max(S_T−K,0); writer payoff là dấu âm của nó. Simple long profit trừ premium c_0; short profit cộng premium rồi trừ payoff. Với K 100, premium 8, S_T 105: call ITM 5 nhưng buyer profit−3 và writer+3 nếu bỏ fees/funding. Tại S_T 115: payoff 15, profit 7. Break-even 108 trong simple convention, không phải strike 100. Premium là sunk khi quyết định terminal exercise: exercise có payoff 5 vẫn tốt hơn bỏ dù whole trade lỗ 3, giả không cost. Long vanilla option trước khi exercise chỉ mất tối đa paid premium trong convention này; uncovered short call trên stock không có upper bound khi stock tăng không giới hạn. Sau exercise nếu giữ underlying, một position mới có risk riêng.|Long-call terminal payoff is max(S_T−K,0), and writer payoff has the opposite sign. Simple long profit subtracts premium c_0; short profit adds premium then subtracts payoff. With K 100, premium 8 and S_T 105, the call is ITM 5 but buyer profit is−3 and writer profit+3 before funding/fees. At 115, payoff 15 and long profit 7. Simple break-even is 108, not strike 100. Premium is sunk when choosing terminal exercise: receiving 5 beats abandoning the right despite total trade loss 3, without costs. A standalone long vanilla option’s loss before exercise is limited to premium in this convention; an uncovered stock call has no finite loss bound if the stock has no price ceiling. Retaining stock after exercise creates another exposure."
    },
    {
      "los": [
        2
      ],
      "id": "d02-put",
      "title": "6. Put payoff và profit: quyền bán không phải short stock|6. Put payoff and profit: a right to sell is not short stock",
      "text": "Long put payoff=max(K−S_T,0); short put payoff là âm của nó. Với K 100, premium 6, S_T 80: long payoff 20, profit 14; writer payoff−20, profit−14. Khi S_T 98, put ITM 2 nhưng long profit−4. Khi S_T 120, put hết hạn vô giá trị, long loss 6, writer profit 6 nếu không costs. Simple break-even 94. Với stock price giả không âm, maximum long-put terminal payoffK và simple profitK−premium; short-put worst profit premium−K ở S_T 0. Đây không là universal bound cho underlying có thể âm hoặc exotic terms. Long put không tự là short underlying ownership; buyer nắm right với asymmetric payoff. Physical put exercise cần giao eligible underlying theo contract, không nhận strike cash rồi giữ cùng shares như thể miễn phí.|Long-put payoff is max(K−S_T,0), with the short payoff its negative. At K 100, premium 6 and S_T 80, the long receives 20 and earns 14; the writer pays 20 and loses 14. At 98, the put is ITM 2 but long profit−4. At 120, it expires worthless, long loss 6 and writer profit 6 before costs. Simple break-even is 94. Assuming a nonnegative stock price, the maximum long-put payoff is K and simple profit K−premium; short-put worst profit is premium−K at zero. This bound is not universal for negative-price underlyings or exotics. A long put owns a contingent right rather than short stock. Physical exercise requires delivery of eligible shares, not strike cash plus free retention of those same shares."
    },
    {
      "los": [
        2
      ],
      "id": "d02-timing",
      "title": "7. Premium ở ngày 0, payoff ở ngàyT|7. Premium at time 0, payoff at timeT",
      "text": "Basic payoff diagrams thường tính simple P&L bằng terminal payoff trừ premium ban đầu, ngầm bỏ financing/opportunity cost. Nếu đo economic profit tại T, đưa premium về cùng date bằng annual effective r: T-year premium future value bằng premium×(1+r)^T. CallK 100, premium 8, S_T 115, T 1, r 5%: payoff 15, simple profit 7, financed terminal profit 6,6. Writer với cùng accumulation convention có−6,6 trước fees/default. Có thể dùng present-value profit=discounted payoff−premium thay vì terminal, but không trộn dates. T trong năm và r annual effective; với rate convention khác, đổi accumulation đúng. Financing là phần mở rộng để tránh hiểu sai, không thay đáp án simple quiz khi câu đã yêu cầu bỏ funding.|Basic payoff diagrams often use terminal payoff minus initial premium, ignoring funding/opportunity cost. For economic profit measured at T, accumulate the premium to that date: premium×(1+r)^T for annual-effective r and T years. K 100, premium 8, S_T 115, T 1, r 5% gives payoff 15, simple profit 7 and financed terminal profit 6.6. The writer has−6.6 under the same accumulation convention before costs/default. Alternatively discount payoff to time 0 and subtract premium, but never mix dates. Rates and time units must match. Financing is enrichment and does not change a question explicitly asking for simple profit without funding."
    },
    {
      "los": [
        1
      ],
      "id": "d02-cds",
      "title": "8. Credit derivatives: chuyển credit exposure|8. Credit derivatives: transfer credit exposure",
      "text": "CDS protection buyer trả running fees và có thể upfront theo contract để nhận protection khi specified credit event xảy ra. Seller nhận phí và chịu contingent payment: buyer thường short credit, seller long credit, chứ không suy từ chữ buy rằng buyer muốn credit quality tăng. Reference entity và covered obligations không nhất thiết là counterparty. Counterparty của CDS vẫn có thể không trả khi reference entity default, nhất là correlated stress. Cash settlement có thể dùng auction price: illustration N 5 triệu, R 40% trả gross 3 triệu. Đó không phải net profit sau fees/upfront/funding và auction price không tự là ultimate recovery của bond bạn giữ. Physical settlement thường giao eligible debt lấy contractual payment; không được tính giữ bond cộng full par cash. Credit derivatives còn có total-return swaps hoặc index exposure với obligations khác, không mọi contract là CDS.|A CDS protection buyer pays contractual running fees and possibly upfront amounts for protection after specified credit events. The seller earns fees and owes contingent payment: the buyer is generally short credit, the seller long credit. The reference entity/covered obligations are distinct from the CDS counterparty. The counterparty can fail to perform precisely when reference credit deteriorates. Cash settlement may use an auction price; N 5 million and R 40% gives gross 3 million in the illustration. This is not net profit after fees/upfront/funding, and auction prices need not equal ultimate recovery on a retained bond. Physical settlement exchanges eligible debt for contractual payment, not retained debt plus full-par cash. Other credit derivatives, such as total-return swaps or indices, have different obligations."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "d02-compare",
      "title": "9. Firm commitment và contingent claim|9. Firm commitments and contingent claims",
      "text": "Forward/futures buộc cả hai phía thực hiện exchange theo terms; swap là chuỗi firm cash obligations dù floating amount chưa biết trước. Option buyer có quyền, writer obligation phụ thuộc exercise/settlement conditions. Contingency không luôn là discretion của holder: CDS payment phụ thuộc specified credit event. Linear terminal payoff của vanilla forward không có kink như max của vanilla option; không suy mọi derivative khác đều globally linear trong mọi market factor hoặc current PV. Một contract value 0 vẫn có risk, còn option premium nonzero mua asymmetry. So sánh economics với financing: forward không tự free vì không upfront; option không tự tốt hơn vì downside cap nếu premium quá lớn so mục tiêu hedge.|Forwards/futures bind both sides to contractual exchange; swaps create a series of firm obligations despite unknown floating amounts. Option buyers have rights while writers face conditional obligations. Contingency need not be holder discretion: a CDS depends on specified credit events. Vanilla forward terminal payoffs lack the kink in vanilla-option max functions, but other contracts/current present values need not be globally linear in every market factor. Zero contract value still carries risk; option premium buys asymmetry. No-upfront forwards are not free of economic cost, and option downside limits do not make any premium attractive for a hedge objective."
    },
    {
      "los": [
        1,
        2,
        3
      ],
      "id": "d02-business",
      "title": "10. Một nhu cầu USD: forward hay call?|10. One dollar need: forward or call?",
      "text": "Importer chắc cần 100.000 USD tại T. Forward 26.000 VND/USD khóa 2,6 tỷ nếu matched terms. USD call strike 26.000, premium 300 VND/USD trả time 0 giữ quyền hưởng USD rẻ hơn nếu spot xuống. Khi spot 27.000, call cash payoff 100 triệu, physical purchase 2,7 tỷ, net terminal purchase 2,6 tỷ cộng premium 30 triệu theo simple convention. Khi spot 25.000, call payoff 0, cost 2,5 tỷ cộng 30 triệu. Forward cost vẫn 2,6 tỷ ở cả hai, nhưng có derivative loss khi USD rẻ hơn. Không nói call miễn phí giữ upside hoặc forward loss là hedge thất bại. Nếu USD payment chỉ có xác suất xảy ra, forward có thể tạo exposure khi invoice bị hủy; option có flexibility với premium cost.|An importer certainly needs 100,000 USD at T. A matched 26,000 VND/USD forward fixes 2.6 billion. A dollar call with strike 26,000 and initial premium 300 VND/USD preserves benefit from cheaper dollars. At spot 27,000, the call pays 100 million, the physical purchase costs 2.7 billion, and net terminal purchase is 2.6 billion plus initial 30-million premium in simple P&L. At 25,000, it pays zero and cost is 2.5 billion plus 30 million. Forward cost remains 2.6 billion in both cases, although it loses when dollars cheapen. Option flexibility costs premium; forward losses do not prove hedge failure. If the invoice is uncertain, a forward may create exposure after cancellation."
    },
    {
      "los": [
        2
      ],
      "id": "d02-units",
      "title": "11. Từ mỗi unit tới toàn bộ position|11. From a per-unit payoff to a position",
      "text": "Quote premium và strike có thể là mỗi share, point hoặc currency unit. Trong fictional equity option case, một contract được quy định 100 shares; hai calls premium 8 có opening cash 1.600, không 16. Tại S_T 115, K 100, total payoff 3.000 và simple profit 1.400. Standard options thực tế có adjustments sau corporate actions nên không mặc định mọi contract 100 shares. Tính một unit trước rồi nhân stated multiplier×contracts và kiểm tra currency. Với writer, cùng premium nhận 1.600 nhưng payoff liability−3.000, profit−1.400; margin requirements không được trừ như permanent tradingloss và funding costs là dòng riêng. Không thêm principal delivery cash vào economic payoff sau khi đã dùng S_T−K.|Premiums and strikes may quote per share, point or currency unit. In the fictional equity example, a contract explicitly covers 100 shares: two calls at premium 8 cost 1,600, not 16. At S_T 115, K 100, total payoff 3,000 and simple profit 1,400. Actual contracts can adjust after corporate actions, so 100 shares is not universal. Compute per-unit cash before multiplying by stated size/count and checking currency. The writer receives 1,600 but owes 3,000, for profit−1,400. Margin is not a permanent trading loss; funding is separate. Do not add delivery principal cash again after already measuring S_T−K economic payoff."
    }
  ],
  "concepts": [
    {
      "id": "d02-forward",
      "title": "Hợp đồng kỳ hạn|Forward contract",
      "preview": "Hai phía cam kết settlement tương lai.|Both sides commit to future settlement.",
      "text": "K agreed khác current value. Không có quyền bỏ chỉ vì payoff âm.|Agreed K differs from current value; negative payoff does not create a walk-away right.",
      "example": "Long 100 units tại 50, spot 54⇒+400.|Long 100 at 50, spot 54⇒+400.",
      "aliases": [
        "forward contract",
        "forward"
      ],
      "related": []
    },
    {
      "id": "d02-futures",
      "title": "Hợp đồng tương lai|Futures contract",
      "preview": "Standard contract với daily settlement.|Standard contract with daily settlement.",
      "text": "Daily cash timing tạo funding exposure. Không cộng payoff cuối kỳ lần nữa vào realized VM.|Daily cash creates funding exposure; do not add terminal payoff again to realized VM.",
      "example": "80→77→82 có sum+2 quote units.|80→77→82 sums to+2 quote units.",
      "aliases": [
        "futures contract",
        "futures"
      ],
      "related": []
    },
    {
      "id": "d02-swap",
      "title": "Hợp đồng hoán đổi|Swap",
      "preview": "Trao chuỗi cash flows theo rules.|Exchanges a series of cash flows.",
      "text": "Same-currency vanilla rate swap thường không principal exchange; currency swap có thể khác.|Vanilla same-currency rate swaps generally do not exchange principal; currency swaps may differ.",
      "example": "Pay fixed 4% receive 6% trên 1 triệu nửa năm⇒+10.000.|Pay 4%/receive 6% on 1 million for half a year⇒+10,000.",
      "aliases": [
        "interest-rate swap",
        "swap"
      ],
      "related": []
    },
    {
      "id": "d02-call",
      "title": "Quyền chọn mua|Call option",
      "preview": "Buyer có quyền mua tại strike.|Buyer has the right to buy at strike.",
      "text": "Long payoff không âm; short position liability có dấu âm. ITM chưa chắc profit.|Long payoff is nonnegative; the short liability is signed negative. ITM need not mean profitable.",
      "example": "K 100, S 105, c 8⇒payoff 5, profit−3.|K 100, S 105, c 8⇒payoff 5, profit−3.",
      "aliases": [
        "call option",
        "call"
      ],
      "related": [
        "d02-put",
        "d02-premium",
        "d02-payoff",
        "d02-profit"
      ]
    },
    {
      "id": "d02-put",
      "title": "Quyền chọn bán|Put option",
      "preview": "Buyer có quyền bán tại strike.|Buyer has the right to sell at strike.",
      "text": "Không đồng nghĩa short stock; physical exercise cần giao eligible underlying.|Not the same as short stock; physical exercise requires eligible delivery.",
      "example": "K 100, S 80, p 6⇒payoff 20, profit 14.|K 100, S 80, p 6⇒payoff 20, profit 14.",
      "aliases": [
        "put option",
        "put"
      ],
      "related": [
        "d02-call",
        "d02-writer",
        "d02-moneyness"
      ]
    },
    {
      "id": "d02-writer",
      "title": "Bên viết quyền chọn|Option writer",
      "preview": "Nhận premium, chấp nhận contingent obligation.|Receives premium and accepts contingent obligations.",
      "text": "Không có quyền bỏ obligation khi payoff bất lợi. Shortcall và short put risk khác.|Cannot abandon unfavorable obligations; short-call and short-put risks differ.",
      "example": "Writer call nhận 8 nhưng có thể phải trả 15.|A call writer receives 8 but may owe 15.",
      "aliases": [
        "option writer",
        "writer",
        "short option"
      ],
      "related": []
    },
    {
      "id": "d02-strike",
      "title": "Giá thực hiện|Strike price",
      "preview": "Price quy định cho quyền exercise.|Price specified for exercise rights.",
      "text": "Không phải premium hoặc break-even. Style/date và multiplier phải rõ.|Not the premium or break-even; identify style, date and multiplier.",
      "example": "CallK 100, c 8 có simple break-even 108.|CallK 100, c 8 has simple break-even 108.",
      "aliases": [
        "strike price",
        "strike",
        "exercise price"
      ],
      "related": []
    },
    {
      "id": "d02-premium",
      "title": "Phí mua quyền|Option premium",
      "preview": "Giá quyền, thường trả ban đầu.|Price of the right, often paid initially.",
      "text": "Sunk cho terminal exercise choice; include in trade profit với timing convention.|Sunk for terminal exercise; include in trade profit with a stated timing convention.",
      "example": "ITM 5 sau premium 8 vẫn lỗ 3 simple.|ITM 5 after premium 8 still loses 3 simple.",
      "aliases": [
        "option premium",
        "premium"
      ],
      "related": []
    },
    {
      "id": "d02-payoff",
      "title": "Giá trị thanh toán cuối kỳ|Terminal payoff",
      "preview": "Cash/economic settlement trước initial premium.|Cash/economic settlement before initial premium.",
      "text": "Không interim market value; writer payoff âm không negative quoted option price.|Not interim market value; a negative writer payoff is not a negative quoted price.",
      "example": "Long call payoff 15 khác profit 7.|Long-call payoff 15 differs from profit 7.",
      "aliases": [
        "terminal payoff",
        "payoff"
      ],
      "related": []
    },
    {
      "id": "d02-profit",
      "title": "Lợi nhuận theo quy ước thời điểm|Option profit",
      "preview": "Payoff trừ/ cộng premium và costs đã nêu.|Payoff adjusted for stated premium/costs.",
      "text": "Simple P&L bỏ funding; terminal economic profit cần premium FV.|Simple P&L ignores funding; terminal economic profit needs premium FV.",
      "example": "15−8=7 simple;15−8 × 1,05=6,6 tạiT.|15−8=7 simple;15−8 × 1.05=6.6 atT.",
      "aliases": [
        "option profit",
        "simple profit"
      ],
      "related": [
        "d02-payoff",
        "d02-premium",
        "d02-strike"
      ]
    },
    {
      "id": "d02-moneyness",
      "title": "Trạng thái lời nội tại|Moneyness",
      "preview": "So underlying với strike, không với total cost.|Compare underlying with strike, not total cost.",
      "text": "Call ITM khi S>K, put ITM khi S<K trong vanilla equity setup. Không là profit test.|Calls are ITM at S>K, puts at S<K in the vanilla equity setup; not a profit test.",
      "example": "S 105, K 100 call ITM nhưng premium 8 tạo loss.|S 105, K 100 call ITM but premium 8 creates a loss.",
      "aliases": [
        "moneyness",
        "in-the-money",
        "ITM"
      ],
      "related": []
    },
    {
      "id": "d02-style",
      "title": "European và American exercise|Exercise style",
      "preview": "Quyền exercise chỉ tại expiry hay trong allowed period.|Exercise only at expiry or during an allowed period.",
      "text": "Style là contractual, không geographic; close by sale khác exercise.|Style is contractual, not geographic; selling to close differs from exercise.",
      "example": "European call chờ expiry để exercise.|A European call exercises only at expiry.",
      "aliases": [
        "European option",
        "American option",
        "exercise style"
      ],
      "related": []
    },
    {
      "id": "d02-cds",
      "title": "Hoán đổi rủi ro tín dụng|Credit default swap",
      "preview": "Protection fees đổi contingent credit-event payment.|Protection fees for contingent credit-event payments.",
      "text": "Reference entity khác counterparty; gross protection cash khác total profit.|Reference entity differs from counterparty; gross protection differs from total profit.",
      "example": "N 5 triệu, R 40%⇒gross 3 triệu.|N 5 million, R 40%⇒gross 3 million.",
      "aliases": [
        "credit default swap",
        "CDS"
      ],
      "related": [
        "d02-credit-event",
        "d02-contingent"
      ]
    },
    {
      "id": "d02-credit-event",
      "title": "Sự kiện tín dụng theo hợp đồng|Contractual credit event",
      "preview": "Trigger protection theo documents.|Triggers protection under documents.",
      "text": "Không mọi price decline là event. Definitions, obligations và settlement terms quyết định.|Not every price decline is an event; definitions, obligations and settlement govern.",
      "example": "Credit spread tăng có thể đổi value mà chưa trigger payment.|A wider spread can change value without triggering payment.",
      "aliases": [
        "credit event"
      ],
      "related": []
    },
    {
      "id": "d02-commitment",
      "title": "Cam kết bắt buộc|Forward commitment",
      "preview": "Both sides phải perform theo terms.|Both sides must perform under terms.",
      "text": "Floating amount chưa biết không làm swap thành discretionary option.|Unknown floating amounts do not make a swap discretionary.",
      "example": "Pay-fixed side phải pay khi L<K.|A fixed payer owes cash when L<K.",
      "aliases": [
        "forward commitment",
        "firm commitment"
      ],
      "related": [
        "d02-contingent",
        "d02-forward",
        "d02-swap"
      ]
    },
    {
      "id": "d02-contingent",
      "title": "Quyền/nghĩa vụ phụ thuộc điều kiện|Contingent claim",
      "preview": "Cash phụ thuộc exercise hoặc specified event.|Cash depends on exercise or a specified event.",
      "text": "Option buyer có choice; CDS event không do buyer tùy ý quyết định.|Options give buyer choice; CDS events are not arbitrarily chosen by the buyer.",
      "example": "Callmax có kink ở strike.|Callmax has a kink at strike.",
      "aliases": [
        "contingent claim"
      ],
      "related": []
    },
    {
      "id": "d02-reference-entity",
      "title": "Chủ thể được tham chiếu tín dụng|Reference entity",
      "preview": "Issuer/borrower credit được contract tham chiếu.|Issuer/borrower whose credit the contract references.",
      "text": "Khác protection buyer, seller và covered credit event. Eligible obligations, seniority và successor rules theo documents.|Distinct from protection buyer, seller and a covered credit event. Documents define eligible obligations, seniority and successor rules.",
      "example": "Mua CDS từ dealerA cho credit companyB: referenceB, counterpartyA.|Buy CDS from dealerA on companyB: referenceB, counterpartyA.",
      "aliases": [
        "reference entity"
      ],
      "related": [
        "d02-cds",
        "d02-credit-event"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d02-forward-payoff",
      "name": "Long forward terminal payoff|Long forward terminal payoff",
      "eq": "V_T=Q×(S_T−K)",
      "vars": "Q: underlying units; S_T, K: currency/unit; V_T: terminal payoff, no premium/default/fees.|Q: underlying units; S_T, K: currency/unit; V_T: terminal payoff, no premium/default/fees.",
      "example": "100 ×(54−50)=400.|100 ×(54−50)=400.",
      "trap": "Short là dấu âm; không interim PV.|Short is the opposite sign; not interim PV."
    },
    {
      "id": "d02-lc-pay",
      "name": "Payoff long call|Long-call payoff",
      "eq": "C_T=max(S_T−K;0)",
      "vars": "S_T: stock/reference price tại expiry; K: strike, cùng currency/unit; per-unit European terminal economic payoff, bỏ fees/default.|S_T: expiry stock/reference price; K: strike, same currency/unit; per-unit European terminal economic payoff, no fees/default.",
      "example": "K 100, S 115⇒15.|K 100, S 115⇒15.",
      "trap": "Premium chưa nằm trong payoff; nhân stated quantity nếu total.|Premium is excluded from payoff; multiply by stated quantity for totals."
    },
    {
      "id": "d02-sc-pay",
      "name": "Payoff short call|Short-call payoff",
      "eq": "V_{SC}=−max(S_T−K;0)",
      "vars": "S_T: stock/reference price tại expiry; K: strike, cùng currency/unit; per-unit European terminal economic payoff, bỏ fees/default.|S_T: expiry stock/reference price; K: strike, same currency/unit; per-unit European terminal economic payoff, no fees/default.",
      "example": "K 100, S 115⇒−15.|K 100, S 115⇒−15.",
      "trap": "Premium chưa nằm trong payoff; nhân stated quantity nếu total.|Premium is excluded from payoff; multiply by stated quantity for totals."
    },
    {
      "id": "d02-lp-pay",
      "name": "Payoff long put|Long-put payoff",
      "eq": "P_T=max(K−S_T;0)",
      "vars": "S_T: stock/reference price tại expiry; K: strike, cùng currency/unit; per-unit European terminal economic payoff, bỏ fees/default.|S_T: expiry stock/reference price; K: strike, same currency/unit; per-unit European terminal economic payoff, no fees/default.",
      "example": "K 100, S 80⇒20.|K 100, S 80⇒20.",
      "trap": "Premium chưa nằm trong payoff; nhân stated quantity nếu total.|Premium is excluded from payoff; multiply by stated quantity for totals."
    },
    {
      "id": "d02-sp-pay",
      "name": "Payoff short put|Short-put payoff",
      "eq": "V_{SP}=−max(K−S_T;0)",
      "vars": "S_T: stock/reference price tại expiry; K: strike, cùng currency/unit; per-unit European terminal economic payoff, bỏ fees/default.|S_T: expiry stock/reference price; K: strike, same currency/unit; per-unit European terminal economic payoff, no fees/default.",
      "example": "K 100, S 80⇒−20.|K 100, S 80⇒−20.",
      "trap": "Premium chưa nằm trong payoff; nhân stated quantity nếu total.|Premium is excluded from payoff; multiply by stated quantity for totals."
    },
    {
      "id": "d02-lc-profit",
      "name": "Simple profit long call|Simple long-call profit",
      "eq": "Π_{LC}=max(S_T−K;0)−c_0",
      "vars": "S_T, K: currency/unit tại expiry và strike; c_0, p_0: initial call/put premium mỗi unit. Simple P&L bỏ funding/opportunity cost, taxes/fees/default.|S_T, K: expiry reference and strike, currency/unit; c_0, p_0: initial per-unit call/put premiums. Simple P&L excludes funding/opportunity costs, taxes/fees/default.",
      "example": "S 115, K 100, c 8⇒7.|S 115, K 100, c 8⇒7.",
      "trap": "ITM chưa chắc profit; writer payoff không phải negative quoted price.|ITM need not mean profit; a writer liability is not a negative quoted price."
    },
    {
      "id": "d02-sc-profit",
      "name": "Simple profit short call|Simple short-call profit",
      "eq": "Π_{SC}=c_0−max(S_T−K;0)",
      "vars": "S_T, K: currency/unit tại expiry và strike; c_0, p_0: initial call/put premium mỗi unit. Simple P&L bỏ funding/opportunity cost, taxes/fees/default.|S_T, K: expiry reference and strike, currency/unit; c_0, p_0: initial per-unit call/put premiums. Simple P&L excludes funding/opportunity costs, taxes/fees/default.",
      "example": "S 115, K 100, c 8⇒−7.|S 115, K 100, c 8⇒−7.",
      "trap": "ITM chưa chắc profit; writer payoff không phải negative quoted price.|ITM need not mean profit; a writer liability is not a negative quoted price."
    },
    {
      "id": "d02-lp-profit",
      "name": "Simple profit long put|Simple long-put profit",
      "eq": "Π_{LP}=max(K−S_T;0)−p_0",
      "vars": "S_T, K: currency/unit tại expiry và strike; c_0, p_0: initial call/put premium mỗi unit. Simple P&L bỏ funding/opportunity cost, taxes/fees/default.|S_T, K: expiry reference and strike, currency/unit; c_0, p_0: initial per-unit call/put premiums. Simple P&L excludes funding/opportunity costs, taxes/fees/default.",
      "example": "S 80, K 100, p 6⇒14.|S 80, K 100, p 6⇒14.",
      "trap": "ITM chưa chắc profit; writer payoff không phải negative quoted price.|ITM need not mean profit; a writer liability is not a negative quoted price."
    },
    {
      "id": "d02-sp-profit",
      "name": "Simple profit short put|Simple short-put profit",
      "eq": "Π_{SP}=p_0−max(K−S_T;0)",
      "vars": "S_T, K: currency/unit tại expiry và strike; c_0, p_0: initial call/put premium mỗi unit. Simple P&L bỏ funding/opportunity cost, taxes/fees/default.|S_T, K: expiry reference and strike, currency/unit; c_0, p_0: initial per-unit call/put premiums. Simple P&L excludes funding/opportunity costs, taxes/fees/default.",
      "example": "S 80, K 100, p 6⇒−14.|S 80, K 100, p 6⇒−14.",
      "trap": "ITM chưa chắc profit; writer payoff không phải negative quoted price.|ITM need not mean profit; a writer liability is not a negative quoted price."
    },
    {
      "id": "d02-financed-profit",
      "name": "Terminal financed long-call profit · mở rộng|Financed terminal long-call profit · enrichment",
      "eq": "Π_T=max(S_T−K;0)−c_0(1+r)^T",
      "vars": "c_0: premium trả time 0; r: annual effective funding/opportunity rate; T: năm tới expiry; S_T, K: currency/unit; no costs/default.|c_0: time 0 premium; r: annual-effective funding/opportunity rate; T: years to expiry; S_T, K: currency/unit; no costs/default.",
      "example": "15−8 × 1,05=6,6 vớiT 1.|15−8 × 1.05=6.6 atT 1.",
      "trap": "Dùng cùng convention cho seller counterpart; không trộn payoffT với PVpremium.|Use the same convention for the counterpart; do not mix timeT payoff with time 0 premium."
    },
    {
      "id": "d02-swap-cash",
      "name": "Pay-fixed receive-floating period cash|Pay-fixed/receive-floating period cash",
      "eq": "CF=N×α×(L−K)",
      "vars": "N: notional currency; α: accrual year fraction theo contract; L: reset floating rate decimal; K: fixed decimal; cùng date/currency, no principal exchange.|N: notional currency; α: contractual accrual year fraction; L: reset floating decimal rate; K: fixed decimal rate; same date/currency, no principal exchange.",
      "example": "1.000.000 × 0,5 ×(0,06−0,04)=10.000.|1,000,000 × 0.5 ×(0.06−0.04)=10,000.",
      "trap": "Period cash không current PV toàn swap.|Period cash is not the entire swap present value."
    },
    {
      "id": "d02-cds-gross",
      "name": "Gross CDS cash illustration|Gross CDS cash illustration",
      "eq": "G=N×(1−R)",
      "vars": "N: covered notional; R: assumed contractual cash-settlement recovery fraction; G: gross buyer protection cash receipt sau covered event; no fees/upfront/funding netted.|N: covered notional; R: assumed contractual cash-settlement recovery fraction; G: gross buyer protection cash receipt after a covered event; fees/upfront/funding not netted.",
      "example": "5.000.000 ×(1−0,4)=3.000.000.|5,000,000 ×(1−0.4)=3,000,000.",
      "trap": "Auction recovery khác ultimate debt recovery; physical settlement có delivery.|Auction recovery differs from ultimate debt recovery; physical settlement includes delivery."
    }
  ],
  "examples": [
    {
      "id": "d02-case-instruments",
      "los": [
        1,
        3
      ],
      "title": "Bốn hợp đồng cùng nhìn underlying|Four contracts referencing an underlying",
      "facts": "Long forwardK 100; long callK 100, premium 8; long putK 100, premium 6. European, no default/fees/funding. Xét S_T 80/100/115; swap và CDS có cash trigger khác.|Long forwardK 100, long callK 100/premium 8, long putK 100/premium 6. European, no default/fees/funding. Compare S_T 80/100/115; swaps/CDS use other cash triggers.",
      "answer": "Forward payoffs−20/0/15; call 0/0/15; put 20/0/0. Buyer options có asymmetry sau trả premium; forward có obligation cả hai phía. Swap là chuỗi obligations; CDS tùy credit event, không tùy ý buyer chọn default.|Forward payoffs−20/0/15; call 0/0/15; put 20/0/0. Options buy asymmetry with premium while forwards commit both sides. Swaps have a series of obligations; CDS depends on contractual credit events, not buyer discretion."
    },
    {
      "id": "d02-case-call",
      "los": [
        2
      ],
      "title": "ITM nhưng chưa hòa vốn|ITM but below break-even",
      "facts": "European callK 100, c 8, per share, S_T 105 hoặc 115, no costs/funding. Một fictional contract 100 shares, buy 2 contracts.|European callK 100, c 8 per share, S_T 105 or 115, no costs/funding. One fictional contract covers 100 shares; buy 2.",
      "answer": "105: payoff 5, profit−3 mỗi share; total 1.000 payoff,−600 profit.115: payoff 15, profit 7; total 3.000 payoff,1.400 profit. Initial premium 1.600, simple break-even 108. Writer profits ngược dấu nếu cùng assumptions.|At 105: payoff 5/profit−3 per share, total payoff 1,000/profit−600. At 115: payoff 15/profit 7, total payoff 3,000/profit 1,400. Initial premium 1,600, simple break-even 108. Writer profits reverse under the same assumptions."
    },
    {
      "id": "d02-case-put",
      "los": [
        2
      ],
      "title": "Học đủ long và short put|Both long and short puts",
      "facts": "European putK 100, p 6, mỗi share, stock nonnegative. S_T 80/98/120/0, no funding/fees/default.|European putK 100, p 6 per share, nonnegative stock. S_T 80/98/120/0, no funding/fees/default.",
      "answer": "Long payoff 20/2/0/100; profit 14/−4/−6/94. Short payoff−20/−2/0/−100; profit−14/4/6/−94. Simple break-even 94. Max loss 6 của buyer nói riêng option trước exercise, không thêm underlying position sau exercise.|Long payoffs 20/2/0/100; profits 14/−4/−6/94. Short payoffs−20/−2/0/−100; profits−14/4/6/−94. Simple break-even 94. Buyer loss cap 6 concerns the standalone option before exercise, not any retained underlying after exercise."
    },
    {
      "id": "d02-case-finance",
      "los": [
        2
      ],
      "title": "Đưa premium và payoff về cùng ngày|Put premium and payoff on one date",
      "facts": "CallK 100, c 8, time 0; S_T 115, T 1 năm, annual effective financing 5%, no other costs/default.|CallK 100, c 8 paid at time 0; S_T 115, T 1 year, annual-effective financing 5%, no other costs/default.",
      "answer": "Payoff 15; simple profit 7; FVpremium 8,4; terminal financedprofit 6,6. Discountedprofit 15/1,05−8≈6,285714; nhân 1,05 về 6,6. Short là−6,6 nếu cùng accumulation convention.|Payoff 15, simple profit 7, premium FV 8.4, terminal financed profit 6.6. Present-value profit 15/1.05−8≈6.285714; accumulating yields 6.6. Short profit is−6.6 under the same convention."
    },
    {
      "id": "d02-case-swap",
      "los": [
        1,
        3
      ],
      "title": "Swap coupon một kỳ|One swap coupon period",
      "facts": "Pay fixed 4%, receive reset floating 6%, notional 1 triệu, accrual 0,5, same currency/date, no principal exchange. Scenario khác L 2%.|Pay fixed 4%, receive reset floating 6%, notional 1 million, accrual 0.5, same currency/date, no principal exchange. Alternative L 2%.",
      "answer": "Kỳ 6%: receive floating 30.000, pay fixed 20.000, net+10.000. Kỳ 2%: receive 10.000, pay 20.000, net−10.000. Không định giá full swap bằng một known coupon.|At 6%: receive 30,000, pay 20,000, net+10,000. At 2%: receive 10,000, pay 20,000, net−10,000. A single known coupon does not value the whole swap."
    },
    {
      "id": "d02-case-cds",
      "los": [
        1,
        3
      ],
      "title": "Credit event và gross protection|Credit events and gross protection",
      "facts": "Covered CDS N 5 triệu, cash settlement recovery 40%, covered event xảy ra, provider performs. Không cho cumulative premiums/upfront, không đủ data net profit.|Covered CDS N 5 million, cash-settlement recovery 40%, covered event occurs, provider performs. Premium/upfront history unspecified; net profit is not determined.",
      "answer": "Gross receipt 3 triệu. Nếu held bond exact matched có post-event value 2 triệu thì bond+protection 5 triệu trước costs, không 8 triệu. Physical delivery sẽ đổi eligible debt lấy contractual payment, không giữ cùng debt và thu par.|Gross receipt 3 million. An exactly matched held bond worth 2 million plus protection totals 5 million before costs, not 8 million. Physical delivery exchanges eligible debt for contractual payment, rather than retaining that same debt plus par."
    },
    {
      "id": "d02-case-import",
      "los": [
        1,
        2,
        3
      ],
      "title": "Importer chọn certainty hay flexibility|Importer certainty versus flexibility",
      "facts": "Cần 100.000 USD chắc chắn tạiT. Forward 26.000 VND/USD hoặc cash-settled callK 26.000, premium 300 VND/USD time 0; spotT 27.000 hoặc 25.000. Ignore financing/fees/default; matching reference/date.|Certain 100,000-USD need atT. Forward 26,000 VND/USD or cash-settled callK 26,000, premium 300 VND/USD time 0; terminal spot 27,000 or 25,000. Ignore funding/fees/default; matched dates/reference.",
      "answer": "Forward effective cost 2,6 tỷ mỗi scenario. Call premium 30 triệu: spot 27.000, total simple cost 2,63 tỷ; spot 25.000, cost 2,53 tỷ. Call giữ benefit giá giảm nhưng mất premium; không quyết định instrument tốt nhất nếu chưa biết risk budget.|Forward effective cost 2.6 billion in either scenario. Call premium 30 million: spot 27,000 gives simple total cost 2.63 billion; spot 25,000 gives 2.53 billion. Flexibility costs premium; instrument choice still needs the risk budget."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d02-q01",
      "question": "Hợp đồng nào thường daily settled theo exchange rules?|Which contract is typically daily-settled under exchange rules?",
      "options": [
        "Futures|Futures",
        "Mọi bilateral forward|Every bilateral forward",
        "Mọi European option không premium|Every European option without premium"
      ],
      "correct": 0,
      "explanation": "Cash timing phân biệt futures với simplified forward.|Cash timing distinguishes futures from a simplified forward.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d02-q02",
      "question": "Same-currency vanilla interest-rate swap trong case có trao principal?|Does the case vanilla same-currency rate swap exchange principal?",
      "options": [
        "Không; notional tính interest|No; notional calculates interest",
        "Luôn có|Always",
        "Mỗi ngày trao toàn bộ notional|Full notional each day"
      ],
      "correct": 0,
      "explanation": "Không generalize sang currency swap.|Do not generalize to currency swaps.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d02-q03",
      "question": "Pay-fixed 4%, receive 6%, N 1 triệu, α 0,5: net cash?|Pay 4% fixed/receive 6%, N 1 million, α 0.5: net cash?",
      "options": [
        "+10.000|+10,000",
        "−10.000|−10,000",
        "+30.000|+30,000"
      ],
      "correct": 0,
      "explanation": "Nα(L−K); mechanism enrichment.|Nα(L−K); mechanism enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d02-q04",
      "question": "CDS protection buyer thường có exposure nào?|Which credit exposure does a CDS protection buyer generally take?",
      "options": [
        "Short credit qua mua protection và trả phí|Short credit through protection, while paying protection fees",
        "Long credit vì chữ buyer|Long credit because it is a buyer",
        "Không có counterparty risk|No counterparty risk"
      ],
      "correct": 0,
      "explanation": "Seller chịu credit-event contingent obligation.|The seller bears the contingent credit-event obligation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d02-q05",
      "question": "CDS N 5 triệu, cash settlement recovery 40%, covered event: gross protection cash?|CDS N 5 million, cash-settlement recovery 40%, covered event: gross protection cash?",
      "options": [
        "3.000.000|3,000,000",
        "5.000.000|5,000,000",
        "2.000.000|2,000,000"
      ],
      "correct": 0,
      "explanation": "N(1−R); không totalprofit sau fees. Enrichment.|N(1−R), not total profit after fees. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d02-q06",
      "question": "Reference entity của CDS có nhất thiết là protection seller?|Must a CDS reference entity be its protection seller?",
      "options": [
        "Không; reference và counterparty khác roles|No; reference and counterparty are different roles",
        "Có|Yes",
        "Có khi buyer giữ bond|Yes when the buyer holds a bond"
      ],
      "correct": 0,
      "explanation": "Counterparty performance vẫn cần riêng.|Counterparty performance requires separate analysis.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d02-q07",
      "question": "Physical CDS settlement có cho giữ eligible bond và thu full par như hai assets?|Does physical CDS settlement leave the same eligible bond plus full par cash?",
      "options": [
        "Không; giao debt để nhận payment theo terms|No; deliver debt for contractual payment",
        "Có|Yes",
        "Có nếu bond giá giảm|Yes if the bond price fell"
      ],
      "correct": 0,
      "explanation": "Không double count delivered debt.|Do not double-count delivered debt.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d02-q08",
      "question": "Một known swap coupon đủ định giá full swap?|Does one known swap coupon value the full swap?",
      "options": [
        "Không; còn future legs và discounting|No; future legs and discounting remain",
        "Có|Yes",
        "Có nếu notional không đổi|Yes with constant notional"
      ],
      "correct": 0,
      "explanation": "Cash period khác present value toàn chuỗi.|A period cash flow differs from present value of the series.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d02-q09",
      "question": "European long callK 100, premium 8, S_T 115, no costs/funding: payoff/unit?|European long callK 100, premium 8, S_T 115, no costs/funding: payoff/unit?",
      "options": [
        "15|15",
        "7|7",
        "−15|−15"
      ],
      "correct": 0,
      "explanation": "max(115−100,0)=15; premium chỉ vào profit.|max(115−100,0)=15; premium enters profit.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q10",
      "question": "Cùng callK 100, c 8, S_T 115, no funding/fees: simple long profit?|Same callK 100, c 8, S_T 115, no funding/fees: simple long profit?",
      "options": [
        "7|7",
        "15|15",
        "−7|−7"
      ],
      "correct": 0,
      "explanation": "15−8=7.|15−8=7.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q11",
      "question": "Short callK 100, c 8, S_T 115, no funding/fees: terminal signed payoff?|Short callK 100, c 8, S_T 115, no funding/fees: terminal signed payoff?",
      "options": [
        "−15|−15",
        "15|15",
        "−7|−7"
      ],
      "correct": 0,
      "explanation": "Writer owes 15 before premium.|The writer owes 15 before premium.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q12",
      "question": "Short callK 100, c 8, S_T 115, no funding/fees: simple profit?|Short callK 100, c 8, S_T 115, no funding/fees: simple profit?",
      "options": [
        "−7|−7",
        "7|7",
        "−15|−15"
      ],
      "correct": 0,
      "explanation": "8−15=−7.|8−15=−7.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q13",
      "question": "Long putK 100, p 6, S_T 80, no funding/fees: payoff?|Long putK 100, p 6, S_T 80, no funding/fees: payoff?",
      "options": [
        "20|20",
        "14|14",
        "−20|−20"
      ],
      "correct": 0,
      "explanation": "max(100−80,0)=20.|max(100−80,0)=20.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q14",
      "question": "Long putK 100, p 6, S_T 80, no funding/fees: simple profit?|Long putK 100, p 6, S_T 80, no funding/fees: simple profit?",
      "options": [
        "14|14",
        "20|20",
        "−14|−14"
      ],
      "correct": 0,
      "explanation": "20−6=14.|20−6=14.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q15",
      "question": "Short putK 100, p 6, S_T 80, no funding/fees: signed payoff?|Short putK 100, p 6, S_T 80, no funding/fees: signed payoff?",
      "options": [
        "−20|−20",
        "20|20",
        "−14|−14"
      ],
      "correct": 0,
      "explanation": "Writer pays 20 before received premium.|The writer pays 20 before received premium.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q16",
      "question": "Short putK 100, p 6, S_T 80, no funding/fees: simple profit?|Short putK 100, p 6, S_T 80, no funding/fees: simple profit?",
      "options": [
        "−14|−14",
        "14|14",
        "6|6"
      ],
      "correct": 0,
      "explanation": "6−20=−14.|6−20=−14.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q17",
      "question": "CallK 100, c 8, S_T 105, no funding/fees: simple long profit?|CallK 100, c 8, S_T 105, no funding/fees: simple long profit?",
      "options": [
        "−3|−3",
        "5|5",
        "3|3"
      ],
      "correct": 0,
      "explanation": "ITM 5 nhưng 5−8=−3.|ITM 5 but 5−8=−3.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q18",
      "question": "PutK 100, p 6, S_T 98, no funding/fees: simple long profit?|PutK 100, p 6, S_T 98, no funding/fees: simple long profit?",
      "options": [
        "−4|−4",
        "2|2",
        "4|4"
      ],
      "correct": 0,
      "explanation": "ITM 2 nhưng 2−6=−4.|ITM 2 but 2−6=−4.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q19",
      "question": "CallK 100, c 8, S_T 115, T 1, r 5% effective: terminal financed profit?|CallK 100, c 8, S_T 115, T 1, r 5% effective: financed terminal profit?",
      "options": [
        "6,6|6.6",
        "7|7",
        "6,285714|6.285714"
      ],
      "correct": 0,
      "explanation": "15−8 × 1,05=6,6. Financing enrichment.|15−8 × 1.05=6.6. Financing enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q20",
      "question": "Fictional contract 100 shares, long 2 callsK 100, c 8, S_T 115, no funding/fees: total simple profit?|Fictional 100-share contract, long 2 callsK 100, c 8, S_T 115, no funding/fees: total simple profit?",
      "options": [
        "1.400|1,400",
        "7|7",
        "3.000|3,000"
      ],
      "correct": 0,
      "explanation": "2 × 100 ×(15−8)=1.400.|2 × 100 ×(15−8)=1,400.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q21",
      "question": "CallK 100, c 8, ignore funding/fees: simple break-even?|CallK 100, c 8, ignore funding/fees: simple break-even?",
      "options": [
        "108|108",
        "100|100",
        "92|92"
      ],
      "correct": 0,
      "explanation": "K+c=108.|K+c=108.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q22",
      "question": "PutK 100, p 6, ignore funding/fees: simple break-even?|PutK 100, p 6, ignore funding/fees: simple break-even?",
      "options": [
        "94|94",
        "106|106",
        "100|100"
      ],
      "correct": 0,
      "explanation": "K−p=94.|K−p=94.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d02-q23",
      "question": "Standalone vanilla long option loss bound trước exercise, no fees/funding?|Standalone vanilla long-option loss bound before exercise, no fees/funding?",
      "options": [
        "Paid premium|Paid premium",
        "Không giới hạn với mọi long call|Unlimited for every long call",
        "Luôn bằng notional|Always notional"
      ],
      "correct": 0,
      "explanation": "Không gộp subsequent underlying position.|Do not include a subsequent underlying position.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d02-q24",
      "question": "Khi terminal call ITM 5 và premium đã trả 8, rational frictionless exercise có thể vẫn tốt?|With terminal call ITM 5 and sunk premium 8, can frictionless exercise still make sense?",
      "options": [
        "Có; nhận 5 tốt hơn bỏ, whole trade vẫn lỗ 3|Yes; receiving 5 beats abandonment, while trade loss remains 3",
        "Không vì trade profit âm|No because trade profit is negative",
        "Không, buyer phải thu ít nhất 8|No, the buyer must recover 8"
      ],
      "correct": 0,
      "explanation": "Exercise decision khác overall profit.|Exercise choice differs from overall profit.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q25",
      "question": "Firm commitment có thể tự bỏ khi price bất lợi?|Can a firm commitment be abandoned because price is unfavorable?",
      "options": [
        "Không; termination/offset phải theo terms|No; termination/offset follows terms",
        "Có như option|Yes like an option",
        "Có nếu initial value 0|Yes if initial value 0"
      ],
      "correct": 0,
      "explanation": "No-upfront khác no-obligation.|No upfront payment differs from no obligation.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q26",
      "question": "Contingent CDS payment có phải buyer tùy ý chọn event?|Can the CDS buyer arbitrarily choose its credit event?",
      "options": [
        "Không; event theo contract definitions|No; events follow contractual definitions",
        "Có mọi contingent claim|Yes for every contingent claim",
        "Có nếu trả premium|Yes after premium payment"
      ],
      "correct": 0,
      "explanation": "Contingency không luôn holder discretion.|Contingency is not always holder discretion.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q27",
      "question": "Floating amount chưa biết có biến swap thành option?|Does an unknown floating amount turn a swap into an option?",
      "options": [
        "Không; obligation vẫn theo contract|No; the contractual obligation remains",
        "Có|Yes",
        "Có nếu rate giảm|Yes when rates fall"
      ],
      "correct": 0,
      "explanation": "Unknown amount khác optional performance.|Unknown amounts differ from optional performance.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q28",
      "question": "Forward zero initial value có nghĩa free hedge mọi nghĩa?|Does a zero-value forward mean a free hedge in every sense?",
      "options": [
        "Không; opportunity, funding/credit và adverse obligation còn|No; opportunity, funding/credit and adverse obligations remain",
        "Có vì không premium|Yes because no premium",
        "Có nếu physical delivery|Yes with physical delivery"
      ],
      "correct": 0,
      "explanation": "Cost/risk rộng hơn upfront cash.|Cost/risk exceeds upfront cash.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q29",
      "question": "Importer invoice có thể bị hủy: điều gì cần cân nhắc?|An importer invoice may cancel. What matters?",
      "options": [
        "Forward có thể tạo exposure dư; option đổi flexibility lấy premium|A forward can leave excess exposure; an option buys flexibility with premium",
        "Hedge quantity không quan trọng|Hedge quantity is irrelevant",
        "Option luôn miễn phí|Options are always free"
      ],
      "correct": 0,
      "explanation": "Need certainty và cash budget quyết định suitability.|Need certainty and cash budget affect suitability.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d02-q30",
      "question": "American/European exercise style nói về gì?|What do American/European exercise styles identify?",
      "options": [
        "Contractual exercise timing|Contractual exercise timing",
        "Quốc tịch của underlying|Underlying nationality",
        "Luôn exchange so với OTC|Always exchange versus OTC"
      ],
      "correct": 0,
      "explanation": "Không geographic.|Not geographic.",
      "type": "application"
    }
  ],
  "recall": "Hãy tính payoff và profit của cả buyer lẫn writer, ghi premium ở đúng ngày và chỉ rõ cái gì là obligation, cái gì là right.|Compute both buyer and writer payoffs/profits, date the premium correctly and identify obligations versus rights.",
  "recallAnswer": "Forward/swap có commitments; option buyer mua quyền bằng premium; writer chịu conditional obligation. Dùngmax cho option, đổi dấu cho short, trừ/cộng premium theo timing; CDS dùng specified event và settlement, không gọi gross receipt là net profit.|Forwards/swaps commit; option buyers buy rights with premium and writers owe conditionally. Use max, reverse short signs and adjust dated premiums; CDS uses specified events/settlement, and gross receipts are not net profit."
});})();
