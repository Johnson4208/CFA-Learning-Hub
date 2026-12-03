/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "option-pricing-valuation",
  "batch": 76,
  "pdfPage": 24,
  "moduleTitle": "Pricing and Valuation of Options",
  "title": "Định giá option: giá trị, giới hạn và các yếu tố tác động|Pricing and Valuation of Options",
  "lead": "Đọc một option từ quyền thực hiện, premium và cash dates trước khi dùng mô hình. Hiểu giá trị thực hiện, time value, giới hạn no-arbitrage và tác động của từng yếu tố trong đúng điều kiện.|Read an option through its exercise rights, premium and cash dates before applying a model. Understand exercise value, time value, no-arbitrage bounds and each valuation driver under explicit conditions.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-valuation-options"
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
      "Columbia · M. Haugh, option payoffs and replication",
      "https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích moneyness, giá trị thực hiện và phần chênh giữa premium với giá trị thực hiện.|Explain moneyness, exercise value and the difference between premium and exercise value.",
    "So sánh vai trò của no-arbitrage và replication khi định giá cam kết tuyến tính với quyền chọn.|Compare no-arbitrage and replication for linear commitments and contingent claims.",
    "Giải thích các yếu tố tác động tới option value và điều kiện của từng hướng tác động.|Explain option-value drivers and the conditions behind each directional effect."
  ],
  "losLinks": [
    [
      [
        "d08-intrinsic",
        "d08-moneyness",
        "d08-timevalue",
        "d08-style",
        "d08-premium",
        "d08-profit"
      ],
      [
        "d08-exercise",
        "d08-residual",
        "d08-call-profit",
        "d08-put-profit",
        "d08-total-premium"
      ]
    ],
    [
      [
        "d08-bound",
        "d08-prepaid",
        "d08-replication",
        "d08-style"
      ],
      [
        "d08-bounds",
        "d08-prepaid"
      ]
    ],
    [
      [
        "d08-vol",
        "d08-carry",
        "d08-tenor",
        "d08-profit"
      ],
      [
        "d08-breakeven"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d08-rights",
      "title": "1. Quyền chọn bắt đầu từ quyền, không phải dự báo|1. Start with the right, not a market forecast",
      "text": "Call cho buyer quyền mua underlying theo strike K; put cho quyền bán. European thực hiện tại expiry, American cho phép thực hiện trong khoảng thời gian hợp đồng quy định. Buyer trả premium để mua quyền; writer nhận premium và chịu nghĩa vụ nếu exercise/assignment xảy ra. Strike là mức giao dịch khi exercise, không phải premium. Đọc settlement cash hay physical, số units mỗi contract, expiry và exercise rules trước khi tính. Giá niêm yết mỗi share không phải total contract cost. Một call quote 8 USD/share, multiplier 100 shares và 2 contracts cần premium 1.600 USD trước fees; không phải 16 USD. Buyer có thể mất toàn premium dù dự báo hướng giá không hoàn toàn sai, vì mức tăng và thời gian đều quan trọng.|A call gives its buyer the right to buy at strike K; a put gives the right to sell. European exercise occurs at expiry, while American exercise is allowed within the contractual exercise window. The buyer pays premium for the right; the writer receives premium and owes performance after exercise/assignment. Strike is the exercise transaction price, not premium. Read cash versus physical settlement, units per contract, expiry and exercise rules first. A per-share quote is not total contract cost. A call quoted at USD 8/share with 100 shares per contract costs USD 1,600 for two contracts before fees. Buyers can lose the whole premium despite a partly correct directional forecast because the size and timing of the move matter."
    },
    {
      "los": [
        1
      ],
      "id": "d08-moneyness",
      "title": "2. Moneyness chỉ so spot với strike|2. Moneyness compares spot with strike",
      "text": "Với call, S>K là in the money (ITM), S=K là at the money, S<K là out of the money (OTM). Put đảo bất đẳng thức. Exercise value hoặc intrinsic value theo current spot là max(S−K,0) cho call, max(K−S,0) cho put. Đây là giá trị của immediate exercise về mặt số học, không khẳng định European được phép exercise ngay. Moneyness không trừ premium, fees hoặc funding; không phải lợi nhuận. S 105, K 100, call premium 8: intrinsic 5 nhưng nếu expiry ở 105 thì simple profit−3/share. Một OTM option chưa hết hạn có thể có premium dương do khả năng payoff tương lai; không phải chỉ ITM option mới có giá.|For a call, S>K is in the money, S=K at the money and S<K out of the money; a put reverses the inequalities. Current-spot exercise or intrinsic value ismax(S−K,0) for a call and max(K−S,0) for a put. This is the arithmetic value of immediate exercise, not permission for early European exercise. Moneyness ignores premium, fees and funding and therefore does not identify profit. At S 105, K 100 and call premium 8, intrinsic is 5 but expiry at 105 gives simple profit−3/share. An unexpired OTM option can have a positive premium because of potential future payoffs."
    },
    {
      "los": [
        1
      ],
      "id": "d08-time",
      "title": "3. Premium, time value và quyền exercise sớm|3. Premium, time value and early exercise",
      "text": "Định nghĩa residual time value = current option premium − current-spot intrinsic value. American holder có quyền exercise ngay trong allowed window, nên trong frictionless model option value không thấp hơn immediate exercise value và residual này không âm. European không có quyền đó; residual so với immediate intrinsic có thể âm, nhất là deep-ITM put với positive rates. Ví dụ non-dividend stock S 10, K 100,1 năm, r 5% annual-effective; deterministic terminal stock 10,5, put payoff 89,5 nên value 85,238095 và residual 85,238095−90=−4,761905. Không vi phạm no-arbitrage: không thể exercise European ngay lấy 90. Khi rates âm, một European call cũng có thể có residual âm. Không gọi mọi negative residual là lỗi data trước khi kiểm tra exercise style, rates, dividends và quote thực thi.|Define residual time value as current option premium minus current-spot intrinsic value. An American holder who can exercise now has a frictionless value at least equal to immediate exercise value, so this residual is nonnegative. A European holder lacks that right; the residual can be negative, particularly for a deep-ITM put at positive rates. A non-dividend stock at 10 with K 100, one-year annual-effective 5% and deterministic terminal stock 10.5 gives put payoff 89.5, value 85.238095 and residual−4.761905 relative to intrinsic 90. There is no arbitrage because European exercise cannot realize 90 now. Negative rates can also produce negative call residuals. Check exercise style, rates, dividends and executable quotes before treating every negative residual as a data error."
    },
    {
      "los": [
        1
      ],
      "id": "d08-profit",
      "title": "4. Exercise payoff khác current value và profit|4. Exercise payoff differs from current value and profit",
      "text": "Tại expiry, option value bằng contractual exercise payoff nếu không còn quyền khác. Trước expiry, current value phản ánh remaining rights và không chỉ bằng payoff trên spot hôm nay. Long call K 100, premium 8 trả hôm nay, expiry 115: payoff 15, simple profit 7. Nếu premium được funded 1 năm ở 5%, terminal financed profit=15−8 × 1,05=6,6. Với 2 contracts,100 shares mỗi contract: payoff 3.000, nominal profit 1.400, financed profit 1.320 USD. Đây là các conventions khác nhau, không cộng chúng. Short payoff đổi dấu nhưng không có nghĩa writer chỉ risk premium đã nhận; uncovered call có downside không bị chặn khi underlying tăng. Cash exercise proceeds khác gross physical delivery amounts.|At expiry, option value equals its contractual exercise payoff when no other rights remain. Before expiry, value reflects remaining rights rather than only today’s spot payoff. A long call at K 100 bought for 8 and expiring at 115 pays 15, with simple profit 7. Financing premium for a year at 5% gives terminal profit 15−8 × 1.05=6.6. For two 100-share contracts, payoff is USD 3,000, nominal profit 1,400 and financed profit 1,320. These are different conventions, not amounts to add together. Short payoff reverses sign, but a writer does not risk only received premium; an uncovered call has unbounded downside as the underlying rises. Economic exercise payoffs differ from gross physical delivery exchanges."
    },
    {
      "los": [
        2
      ],
      "id": "d08-linear",
      "title": "5. Replication của forward khác replication của option|5. Forward replication differs from option replication",
      "text": "Forward long có terminal payoff S_T−K, tuyến tính và cùng slope 1 ở mọi S_T. Với no-income asset, một asset cộng khoản vay PV(K) sao chép trực tiếp. Call payoff max(S_T−K,0) có kink tại K và slope 0/1, nên một fixed quantity stock cộng fixed debt không sao chép trên mọi mức giá liên tục. Không được thay S−PV(K) làm call price, vì đó là signed forward value và có thể âm. Trong mô hình đúng hai terminal states, hai công cụ độc lập (stock và risk-free cash) đủ giải hai equations cho option; bài binomial sau dựng cụ thể. Với nhiều dates/states có thể cần dynamic rebalancing hoặc mô hình phong phú hơn. Replication phụ thuộc tradability, shorting, funding và cash dates; không có unlimited borrowing ngoài model.|A long forward pays S_T−K, linear with slope 1 in every state. A no-income asset plus borrowing PV(K) replicates it directly. A call’smax(S_T−K,0) payoff has a kink and slopes 0/1, so one fixed stock position plus fixed debt cannot replicate it across every continuous terminal price. S−PV(K) is a signed forward value, not a call price, and can be negative. With exactly two terminal states, two independent instruments—stock and risk-free cash—can solve two replication equations; the later binomial lesson constructs them. More dates/states can require dynamic rebalancing or a richer model. Replication assumes tradability, shorting, funding and matching cash dates rather than unlimited real-world borrowing."
    },
    {
      "los": [
        2
      ],
      "id": "d08-bounds",
      "title": "6. Bounds European: dùng prepaid underlying và PV strike|6. European bounds use prepaid underlying and PV strike",
      "text": "Giả underlying không âm, strike K≥0, European option, performing contracts và frictionless trading. Gọi B là prepaid forward price: chi phí hôm nay để có underlying tại expiry, không interim income. Với no income và không holding costs B=S; known deterministic income có thể tách và hedge thì B=S−PV(income). Discount factor D cho 1 cash tại expiry. Bounds call: max(0, B−KD)≤c≤B; put: max(0, KD−B)≤p≤KD. S 100, K 100, D 0,95, no income cho call lower 5, upper 100; put lower 0, upper 95. Lower bound không phải fair price duy nhất—c 8 vàc 12 đều có thể trong bounds. Với negative rates D có thể>1, put upper KD có thể>K; không áp K upper từ positive-rate intuition. Nếu không xác định được hedge income, không tự dùng prepaid adjustment này.|Assume a nonnegative underlying, K≥0, European options, performing contracts and frictionless trading. Let B be the prepaid forward price: today’s cost of obtaining the asset at expiry without interim income. With neither income nor holding costs, B=S; separately hedgeable known deterministic income gives B=S−PV(income). Let D discount one expiry currency unit. Bounds are max(0, B−KD)≤c≤B and max(0, KD−B)≤p≤KD. S 100, K 100, D 0.95 and no income give call lower 5, upper 100 and put lower 0, upper 95. A lower bound is not a unique fair price—both 8 and 12 can lie within bounds. Negative rates can make D>1 and the put upper bound KD exceed K. Do not apply prepaid-income adjustments when the income hedge is not specified."
    },
    {
      "los": [
        2
      ],
      "id": "d08-bound-trade",
      "title": "7. Kiểm tra vi phạm bằng cash ở mọi trạng thái|7. Check a bound violation with statewise cash",
      "text": "Case no-income stock S 100, K 100, D 0,95, European call quote 3, thực thi được và không fees/short restrictions. Buy call 3, buy bond trả 100 ở T với cost 95, short stock nhận 100: initial surplus 2. Tại T, call payoff+100−S_T=max(100−S_T,0)≥0; đầu tư surplus 2 có thể bảo đảm thêm 2/D tại T. Đây là actual statewise construction, không chỉ nói call rẻ vì analyst forecast giá tăng. Nếu quote ask call 6 thay vì executable 3, trade không còn surplus. Cần match settlement, units, strike, maturity và income. Bounds xét option rights, không đảm bảo mọi spread trong real market là arbitrage sau bid–ask, stock borrow, margin hoặc transaction costs.|For a no-income stock at 100, K 100, D 0.95 and an executable European call quote 3, assume no fees or shorting restrictions. Buy the call for 3 and an expiry 100 bond for 95; short the stock for 100, leaving initial surplus 2. Terminal option payoff plus 100 minus S_T ismax(100−S_T,0)≥0. Investing the surplus guarantees an additional 2/D at expiry. This is a statewise construction, not a forecast that the stock rises. An actual call ask 6 rather than executable 3 removes that surplus. Match settlement, units, strike, maturity and income. Bounds do not make every real spread an arbitrage after bid–ask, stock borrowing, margin and transaction costs."
    },
    {
      "los": [
        3
      ],
      "id": "d08-spotstrike",
      "title": "8. Spot và strike: giữ các yếu tố khác cố định|8. Spot and strike: hold other inputs fixed",
      "text": "Trong cùng vanilla model và rights, spot tăng làm call có giá trị hơn và put kém hơn; strike tăng làm call kém hơn và put có giá trị hơn. Giải thích từ payoff states: call có quyền mua rẻ hơn tương đối, put có quyền bán ở mức cao hơn tương đối. Đây là comparative statics với volatility, expiry, rates, income và các inputs khác giữ nguyên, không phải dự báo option quote sẽ đổi bao nhiêu sau một phiên. Stock tăng nhưng implied volatility giảm mạnh hoặc expiry đến gần vẫn có thể làm call market price giảm. So sánh quotes khác strike phải kiểm tra mỗi contract cùng unit và expiry; không suy call rẻ nhất là “đáng mua nhất” vì tail probability và leverage khác.|Within the same vanilla model and rights, a higher spot increases call value and reduces put value; a higher strike reduces call value and increases put value. Calls gain relatively cheap purchase rights and puts gain relatively high sale rights. These are comparative statics holding volatility, expiry, rates, income and other inputs fixed, not a prediction of the exact quote after a trading day. A stock can rise while a call falls if implied volatility drops sufficiently or time passes. Strike comparisons require matching units and expiry. The cheapest call is not automatically the best purchase because tail exposure and leverage differ."
    },
    {
      "los": [
        3
      ],
      "id": "d08-vol",
      "title": "9. Volatility: độ phân tán, không phải hướng giá|9. Volatility measures dispersion, not direction",
      "text": "Vanilla call và put có convex payoff: upside tail giúp option buyer, downside bị chặn ở 0 payoff. Trong standard model với cùng spot, carry, expiry và mean-preserving increase in uncertainty, volatility cao hơn thường làm cả call và put đắt hơn. Không phải mọi thay đổi distribution được tóm tắt bằng một sốσ đều cho kết luận tổng quát nếu skew, jumps hoặc inputs khác cũng đổi. Historical volatility đo realized sample quá khứ; implied volatility là model input suy từ market premium, không phải physical forecast đảm bảo. Khi earnings announcement qua đi, implied volatility có thể giảm dù stock đi đúng hướng, giải thích vì sao option buyer vẫn lỗ. Không dùng “vol tăng nên call bullish, put bearish” để gán market direction.|Vanilla calls and puts have convex payoffs: tail upside benefits buyers while payoff downside is floored at 0. In a standard model with fixed spot, carry and expiry, a mean-preserving increase in uncertainty generally increases both values. Not every distribution change summarized by oneσ supports an unconditional claim if skew, jumps or other inputs also change. Historical volatility measures a realized past sample; implied volatility is a model input inferred from market premium, not a guaranteed physical forecast. After an earnings announcement, implied volatility can fall even when the stock moves in the expected direction, leaving an option buyer with a loss. Higher volatility alone is not a bullish-call/bearish-put market-direction forecast."
    },
    {
      "los": [
        3
      ],
      "id": "d08-ratesincome",
      "title": "10. Rates và income: hai cơ chế khác nhau|10. Rates and income work through different mechanisms",
      "text": "Trong standard European equity-option comparison với spot và các yếu tố khác cố định, higher risk-free rate thường tăng call value và giảm put value: PV của strike trả sau giảm và forward carry đổi. Expected dividends/asset income cao hơn, tại cùng spot, thường giảm call và tăng put vì phần giá trị stock phân phối trước expiry không vào terminal share. Call buyer không tự nhận dividend như shareholder trước khi exercise. Phải match ex-dividend entitlement, không chỉ payment date. American call trước ex-dividend date có thể có incentive exercise nếu lợi ích dividend vượt giá trị quyền còn lại và funding considerations; không có quy tắc exercise mọi ITM call. Khi rates âm, standard nonnegative-rate early-exercise intuition có thể không áp dụng. Với commodity có ownership/storage costs được mô hình hóa và hedge được, tăng replicable carry cost tại cùng spot và các inputs khác thường nâng forward exposure, tăng call và giảm put trong standard model. Convenience yield là lợi ích phi tiền mặt khác storage expense; costs không hedge được ngoài đời không tự tạo exact arbitrage. Bounds ở mục trước giả không có holding costs ngoài prepaid claim đã xác định.|In a standard European equity-option comparison holding spot and other inputs fixed, higher risk-free rates generally increase call value and reduce put value through discounted strike payments and forward carry. Higher expected dividends or asset income at the same spot generally reduce calls and increase puts because value distributed before expiry is absent from the terminal share. Call holders do not automatically receive shareholder dividends before exercise. Match ex-dividend entitlement rather than only payment dates. An American call can have an exercise incentive before ex-dividend if dividend benefits exceed remaining option and funding considerations; do not exercise every ITM call. Negative rates can invalidate familiar nonnegative-rate early-exercise intuition. For a commodity with modeled, hedgeable ownership/storage costs, higher replicable carry cost at fixed spot and other inputs generally raises forward exposure, favoring calls and reducing puts in the standard model. Convenience yield is a noncash benefit distinct from storage expense; unhedgeable real-world costs do not automatically create exact arbitrage. The earlier bounds assume no holding costs outside the specified prepaid claim."
    },
    {
      "los": [
        3
      ],
      "id": "d08-tenor",
      "title": "11. Thời gian còn lại không có một dấu cho mọi option|11. Remaining time has no universal sign for every option",
      "text": "American option với cùng K và rights, cho thêm allowed exercise opportunities không thể kém hơn option ngắn khi rights của ngắn là subset thực sự. European dài hơn chỉ exercise ở ngày muộn hơn, không bao gồm quyền exercise ở ngày expiry của option ngắn. Non-dividend European call dưới nonnegative deterministic rates có usual nondecreasing maturity relation, nhưng European put có thể giảm theo maturity; dividend schedules cũng làm call maturity comparisons phức tạp. Theta là sensitivity cục bộ khi time trôi qua với inputs cố định, không phải cash deduction hằng ngày hoặc guaranteed daily option loss. Case deep-ITM European put trước đó có longer maturity làm PV strike giảm mạnh; không dùng câu “càng dài luôn càng đắt” vô điều kiện.|An American option with the same K and rights cannot lose value from genuinely adding allowed exercise opportunities when the shorter option’s rights are a subset. A later-expiring European option cannot exercise on the earlier European expiry. Non-dividend European calls under nonnegative deterministic rates have the usual nondecreasing-maturity relation, but European puts can decline with maturity; dividend schedules also complicate call comparisons. Theta is a local sensitivity to time passage holding other inputs fixed, not a daily cash deduction or a guaranteed daily loss. A deep-ITM European put can lose substantial strike PV with a longer wait. Avoid saying longer always means dearer without conditions."
    },
    {
      "los": [
        1,
        2,
        3
      ],
      "id": "d08-desk",
      "title": "12. Tình huống phân tích: mua quyền bảo vệ hay cược direction?|12. Analyst decision: protection or a directional bet?",
      "text": "Bạn quản lý stock exposure có future cash needs. Trước khi mua put, ghi quantity, protection strike, horizon, premium budget và số tiền chấp nhận mất. Nếu cần bán stock trước option expiry, terminal floor không bảo đảm interim sale price cộng option mark sẽ đúng bằng K; cần current valuation và executable close-out. Nếu chỉ mua call vì forecast lên, ghi terminal break-even gồm premium và funding convention; so sánh alternative exposure và liquidity chứ không chỉ premium nhỏ. Với mỗi proposal, trả lời: quyền gì, exercise lúc nào, income thuộc ai, premium theo unit nào, bounds nào hợp lệ, và factor nào đang bị giả định giữ nguyên? Các numerical drills ở đây là phần luyện thêm cho LOS giải thích, không phải một pricing model đầy đủ cho exotic options.|For stock exposure with future cash needs, document quantity, put protection strike, horizon, premium budget and the acceptable loss. Selling stock before option expiry means the terminal floor does not guarantee a combined interim exit exactly at K; use current valuations and executable close-outs. For a directional call purchase, record terminal break-even including the premium/funding convention and compare alternative exposure and liquidity rather than just a small upfront quote. Ask: which right, when can it be exercised, who receives income, what is the quote unit, which bounds apply, and which inputs are assumed fixed? Numerical drills enrich explanatory outcomes rather than provide a complete exotic-option model."
    }
  ],
  "concepts": [
    {
      "id": "d08-intrinsic",
      "title": "Giá trị thực hiện|Exercise value",
      "preview": "Payoff theo spot hiện tại.|The payoff evaluated at current spot.",
      "text": "Call max(S−K,0), put max(K−S,0). European không được immediate exercise trước expiry.|Call max(S−K,0), put max(K−S,0); European early exercise is unavailable.",
      "example": "S 105, K 100 cho call 5, put 0.|S 105, K 100 give call 5, put 0.",
      "aliases": [
        "exercise value",
        "intrinsic value"
      ],
      "related": [
        "d08-moneyness"
      ]
    },
    {
      "id": "d08-moneyness",
      "title": "So sánh spot và strike|Moneyness",
      "preview": "ITM không có nghĩa đã lời.|ITM does not mean profitable.",
      "text": "Moneyness không trừ premium; call và put đảo điều kiện ITM.|Moneyness ignores premium; calls and puts reverse ITM conditions.",
      "example": "Call intrinsic 5, premium 8 có thể lỗ 3 tại expiry.|A call with intrinsic 5 and premium 8 can lose 3 at expiry.",
      "aliases": [
        "moneyness",
        "in the money"
      ],
      "related": [
        "d08-timevalue"
      ]
    },
    {
      "id": "d08-timevalue",
      "title": "Phần premium ngoài intrinsic|Residual time value",
      "preview": "Premium trừ current intrinsic.|Premium minus current intrinsic.",
      "text": "American exercisable-now có residual không âm trong model; European có thể âm do restrictions và carry.|Exercisable-now American residuals are nonnegative in the model; European residuals can be negative due to restrictions and carry.",
      "example": "European put 85,238095 so intrinsic 90 có residual−4,761905.|A European put 85.238095 versus intrinsic 90 has residual−4.761905.",
      "aliases": [
        "residual time value",
        "time value"
      ],
      "related": [
        "d08-style"
      ]
    },
    {
      "id": "d08-style",
      "title": "Quyền exercise theo thời gian|Exercise style",
      "preview": "European và American khác allowed dates.|European and American rights differ by allowed dates.",
      "text": "Không tự exercise European sớm; American quyền rộng hơn với matched terms nên value không thấp hơn European.|Do not exercise European options early; matched American rights are broader and cannot have lower value.",
      "example": "Negative European residual không tự là arbitrage.|A negative European residual is not automatically arbitrage.",
      "aliases": [
        "exercise style",
        "European exercise"
      ],
      "related": [
        "d08-premium"
      ]
    },
    {
      "id": "d08-premium",
      "title": "Premium theo unit và contract|Option premium scale",
      "preview": "Quote mỗi share cần nhân multiplier.|A per-share quote needs its multiplier.",
      "text": "Premium là cost mua quyền; strike là payment khi exercise.|Premium buys the right; strike is the exercise transaction price.",
      "example": "8 USD/share× 100 × 2=1.600 USD.|USD 8/share× 100 × 2=USD 1,600.",
      "aliases": [
        "option premium scale",
        "per-share premium"
      ],
      "related": [
        "d08-profit"
      ]
    },
    {
      "id": "d08-profit",
      "title": "Profit sau premium và funding|Premium-funded profit",
      "preview": "Profit cần cùng cash date.|Profit requires aligned cash dates.",
      "text": "Terminal financed profit trừ future value premium, khác simple nominal profit.|Terminal funded profit subtracts premium future value rather than only nominal premium.",
      "example": "Payoff 15, premium 8, annual 5% cho 6,6 sau 1 năm.|Payoff 15, premium 8 and annual 5% give 6.6 after one year.",
      "aliases": [
        "premium-funded profit",
        "financed option profit"
      ],
      "related": [
        "d08-bound"
      ]
    },
    {
      "id": "d08-bound",
      "title": "Giới hạn option European|European option bounds",
      "preview": "Bounds không phải unique price.|Bounds do not identify one price.",
      "text": "Dùng prepaid underlying B và discounted strike KD trong model matching; negative rates có thể cho D>1.|Use prepaid underlying B and discounted strike KD under matching assumptions; negative rates can give D>1.",
      "example": "S 100, K 100, D 0,95 cho call lower 5.|S 100, K 100, D 0.95 give call lower 5.",
      "aliases": [
        "European option bounds",
        "option lower bound"
      ],
      "related": [
        "d08-prepaid"
      ]
    },
    {
      "id": "d08-prepaid",
      "title": "Chi phí nhận asset ở expiry|Prepaid underlying value",
      "preview": "B không nhận interim income.|B excludes interim income.",
      "text": "Known hedgeable deterministic income cho B=S−PV income; không tự áp cho unknown cash flows.|Known hedgeable deterministic income gives B=S−PV income; do not impose it on unspecified cash flows.",
      "example": "S 100, PV income 2 cho B 98.|S 100, PV income 2 give B 98.",
      "aliases": [
        "prepaid underlying value",
        "prepaid forward"
      ],
      "related": [
        "d08-replication"
      ]
    },
    {
      "id": "d08-replication",
      "title": "Sao chép payoff phi tuyến|Contingent-claim replication",
      "preview": "Option có kink, forward tuyến tính.|Options have a kink; forwards are linear.",
      "text": "Hai-state model cho phép stock và cash match hai payoffs; không suy static hedge match mọi continuous state.|Two states permit stock/cash matching of two payoffs, not automatic static replication across continuous states.",
      "example": "Call K 100 có slope 0 dưới K,1 trên K.|A K 100 call has slope 0 below K and 1 above K.",
      "aliases": [
        "contingent-claim replication",
        "nonlinear payoff"
      ],
      "related": [
        "d08-vol"
      ]
    },
    {
      "id": "d08-vol",
      "title": "Volatility và độ phân tán|Option volatility",
      "preview": "Không phải dự báo hướng.|Not a directional forecast.",
      "text": "Standard ceteris-paribus convex-payoff model làm higher volatility tăng call và put; distribution changes khác cần kiểm tra.|Standard convex-payoff comparative statics favor both calls and puts as volatility rises; other distribution changes need checking.",
      "example": "IV giảm sau earnings có thể làm call mất giá dù stock tăng.|An earnings IV drop can reduce a call despite a rising stock.",
      "aliases": [
        "option volatility",
        "implied volatility"
      ],
      "related": [
        "d08-carry"
      ]
    },
    {
      "id": "d08-carry",
      "title": "Rates và dividend entitlement|Rates and dividend effects",
      "preview": "Giữ spot và inputs khác cố định.|Hold spot and other inputs fixed.",
      "text": "Trong standard model, higher rates giúp call/hại put, higher income ngược lại. American exercise cần phân tích riêng. Higher replicable ownership/storage carry costs thường tăng call và giảm put tại cùng spot; khác convenience yield và cần model assumptions.|In the standard model, higher rates favor calls and hurt puts; income reverses this. Analyze American exercise separately. Higher replicable ownership/storage carry costs generally raise calls and reduce puts at fixed spot; distinguish convenience yield and state the model assumptions.",
      "example": "Call holder chưa exercise không tự nhận dividend.|An unexercised call does not automatically receive dividends.",
      "aliases": [
        "dividend entitlement",
        "option carry effect"
      ],
      "related": [
        "d08-tenor"
      ]
    },
    {
      "id": "d08-tenor",
      "title": "Tenor và decay có điều kiện|Conditional maturity effects",
      "preview": "Longer European expiry không thêm early rights.|A later European expiry adds no earlier exercise right.",
      "text": "American superset rights khác European maturity comparisons; theta là local sensitivity, không cash fee.|American superset rights differ from European maturity comparisons; theta is a local sensitivity, not a cash fee.",
      "example": "European put dài hơn có thể thấp hơn vì discounted strike giảm.|A longer European put can be cheaper as strike PV falls.",
      "aliases": [
        "conditional maturity effect",
        "time decay"
      ],
      "related": [
        "d08-intrinsic"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d08-exercise",
      "name": "Current exercise value và expiry payoff|Current exercise value and expiry payoff",
      "eq": "I_call=max(S−K;0) , I_put=max(K−S;0)",
      "vars": "S là current spot hoặc S_T nếu tại expiry; K≥0 là strike cùng currency/unit; I là payoff mỗi unit. European current intrinsic là comparison, không quyền exercise ngay.|S is current spot or S_T at expiry; K≥0 is strike in the same currency/unit; I is payoff per unit. Current European intrinsic is a comparison, not an immediate exercise right.",
      "example": "S 105, K 100 cho call 5, put 0; S 80 cho call 0, put 20.|S 105, K 100 give call 5, put 0; S 80 gives call 0, put 20.",
      "trap": "Không trừ premium trong intrinsic hoặc moneyness.|Do not subtract premium in intrinsic or moneyness."
    },
    {
      "id": "d08-residual",
      "name": "Residual time value|Residual time value",
      "eq": "TV=V−I",
      "vars": "V là current premium mỗi unit, I là current-spot intrinsic cùng unit; TV là residual. American exercisable-now V≥I; European không luôn có điều kiện này.|V is current premium per unit, I current-spot intrinsic in the same unit and TV the residual. Exercisable-now American V≥I; European options do not always satisfy this condition.",
      "example": "V 8, I 5 cho TV 3; European deep-ITM put 85,238095−90=−4,761905.|V 8, I 5 give TV 3; the deep-ITM European put gives 85.238095−90=−4.761905.",
      "trap": "Negative European residual không tự là arbitrage.|A negative European residual is not automatically arbitrage."
    },
    {
      "id": "d08-call-profit",
      "name": "Long call profit tại expiry sau funding|Funded long-call profit at expiry",
      "eq": "Π_call=Q×[max(S_T−K;0)−c_0×a]",
      "vars": "Q là underlying units=ncontracts×multiplier; c_0 premium/unit trả tại 0; a là funding accumulation đến T, ví dụ(1+r)^T với annual-effective r; Π cùng currency. Simple profit dùnga 1.|Q is underlying units=contracts× multiplier; c_0 is time 0 premium/unit; a the funding accumulation to T, e.g.(1+r)^T for annual-effective r; Π is currency profit. Simple profit setsa 1.",
      "example": "Q 200, S_T 115, K 100, c 8, a 1,05 cho 1.320 USD.|Q 200, S_T 115, K 100, c 8, a 1.05 give USD 1,320.",
      "trap": "Payoff và profit khác; short đảo signed payoff và premium cash theo đúng funding.|Payoff differs from profit; short positions reverse signed payoff and premium cash under consistent funding."
    },
    {
      "id": "d08-put-profit",
      "name": "Long put profit tại expiry sau funding|Funded long-put profit at expiry",
      "eq": "Π_put=Q×[max(K−S_T;0)−p_0×a]",
      "vars": "Q units, p_0 premium/unit, K strike, S_T terminal spot, a funding accumulation. Bỏ fees/tax; payoff theo economic exercise value.|Q is units, p_0 premium/unit, K strike, S_T terminal spot and a funding accumulation. Excludes fees/tax and uses economic exercise payoff.",
      "example": "Q 100, K 100, S_T 80, p 6, a 1,05 cho 100 ×(20−6,3)=1.370 USD.|Q 100, K 100, S_T 80, p 6, a 1.05 give USD 1,370.",
      "trap": "Không thêm gross physical stock delivery vào payoff lần nữa.|Do not add gross physical stock delivery to economic payoff again."
    },
    {
      "id": "d08-bounds",
      "name": "Bounds European với prepaid underlying|European bounds with prepaid underlying",
      "eq": "max(0;B−K×D)≤c≤B , max(0;K×D−B)≤p≤K×D",
      "vars": "B là prepaid underlying value≥0; D>0 discount factor tới expiry; c, p cùng strike K và expiry, nonnegative underlying, no frictions. B=S nếu không income và không holding costs ngoài model.|B≥0 is prepaid underlying value; D>0 discounts expiry; c, p share K and expiry, with a nonnegative underlying and no frictions. B=S without income or other holding costs.",
      "example": "B 100, K 100, D 0,95: call 5..100, put 0..95.|B 100, K 100, D 0.95: call 5..100, put 0..95.",
      "trap": "D>1 ở negative rates cho put upper>K; bounds không xác định unique model price.|D>1 at negative rates permits put upper>K; bounds do not identify a unique price."
    },
    {
      "id": "d08-prepaid",
      "name": "Prepaid asset với income đã biết|Prepaid asset with known income",
      "eq": "B=S−PV_income",
      "vars": "S là spot gồm quyền hưởng income; PV_income là PV của known, hedgeable deterministic income trước expiry; B currency/unit. Matching financing/trading assumptions required.|S is spot including income entitlement; PV_income is the PV of known, hedgeable deterministic income before expiry; B is currency/unit. Requires matching financing/trading assumptions.",
      "example": "S 100, PV income 2 cho B 98; K 100, D 0,95 cho call lower 3.|S 100, PV income 2 give B 98; K 100, D 0.95 give call lower 3.",
      "trap": "Không trừ income đã paid hoặc trừ lần nữa khi input đã là prepaid.|Do not deduct paid income or adjust an already prepaid input twice."
    },
    {
      "id": "d08-total-premium",
      "name": "Tổng premium theo số contracts|Total premium by contracts",
      "eq": "Cost=n×m×V",
      "vars": "n số contracts, m underlying units/contract, V premium currency/unit; Cost là upfront currency. Không gồm margin của writer.|n is contracts, m underlying units/contract and V currency premium/unit; Cost is upfront currency, excluding writer margin.",
      "example": "2 contracts× 100 shares× 8 USD/share=1.600 USD.|2 contracts× 100 shares× USD 8/share=USD 1,600.",
      "trap": "Multiplier của equity option không tự là multiplier của mọi option khác.|An equity-option multiplier does not define every other option contract."
    },
    {
      "id": "d08-breakeven",
      "name": "Terminal break-even của long vanilla options|Terminal break-even for long vanilla options",
      "eq": "S_call=K+c_0×a , S_put=K−p_0×a",
      "vars": "Break-even trước fees/tax với premium future value; c_0, p_0 per unit, a funding factor. Put break-even có thể ngoài feasible nonnegative spot nếu premium quá cao.|Break-even before fees/tax using premium future value; c_0, p_0 are per unit, a the funding factor. A put break-even can lie outside feasible nonnegative spot if premium is too large.",
      "example": "K 100, c 8, a 1,05 cho call 108,4; K 100, p 6 cùnga cho put 93,7.|K 100, c 8, a 1.05 give call 108.4; K 100, p 6 give put 93.7.",
      "trap": "Đây là terminal profit break-even, không strike và không current fair price.|This is terminal-profit break-even, not strike or current fair price."
    }
  ],
  "examples": [
    {
      "id": "d08-case-premium",
      "los": [
        1
      ],
      "title": "Case 1 · ITM nhưng tài khoản vẫn lỗ|Case 1 · ITM yet the position loses money",
      "facts": "Long 2 call contracts, m 100 shares, K 100, premium 8 USD/share. Expiry spot 105, no fees, no funding. Một đồng nghiệp nói ITM nghĩa lời.|Two long calls, m 100 shares, K 100, premium USD 8/share, expiry spot 105, no fees/funding. A colleague says ITM means profitable.",
      "answer": "Intrinsic/payoff 5/share, total 1.000 USD; premium 1.600; simple profit−600. ITM chỉ mô tả S>K. Break-even 108, chưa tính funding.|Intrinsic/payoff 5/share, total USD 1,000; premium 1,600; simple profit−600. ITM only means S>K. Break-even 108 before funding."
    },
    {
      "id": "d08-case-negative",
      "los": [
        1,
        2
      ],
      "title": "Case 2 · Time value âm có nhất thiết sai?|Case 2 · Must negative time value be wrong?",
      "facts": "European put, no-income stock S 10, K 100,1 year annual-effective 5%; stock terminal 10,5 chắc chắn theo case. Quote put 85,238095. American put cùng terms có immediate exercise.|A European put hasno-income stock S 10, K 100, one-year annual-effective 5% and certain terminal stock 10.5. Its quote is 85.238095. A matched American put allows immediate exercise.",
      "answer": "Terminal put 89,5, PV 85,238095; current intrinsic 90 nên residual−4,761905. European không lấy 90 ngay nên không tự arbitrage; American value≥90. Dùng European quyền exercise tại T, cash flow dates và discount thay universal TV≥0.|Expiry put 89.5 discounts to 85.238095; current intrinsic 90 gives residual−4.761905. European cannot realize 90 now; American value≥90. Apply the actual rights and dates rather than universal TV≥0."
    },
    {
      "id": "d08-case-bound",
      "los": [
        2
      ],
      "title": "Case 3 · Dựng trade khi call dưới lower bound|Case 3 · Build the trade below a call lower bound",
      "facts": "European call executable 3, no-income S 100, K 100, DF 0,95, no fees/borrow limits. Cho phép short stock và mua risk-free cash claim 100 ở T.|An executable European call costs 3, no-income S 100, K 100, DF 0.95, no fees/borrow limits. Shorting and buying an expiry 100 risk-free claim are permitted.",
      "answer": "Buy call 3+bond 95, short stock 100 tạo surplus 2 hôm nay. Terminal portfolio=call payoff+100−S_T=max(100−S_T,0)≥0. Invest surplus 2 cho thêm 2/0,95≈2,105263 tại T. Không gọi một forecast up là arbitrage; đây là statewise cash.|Buy call 3+bond 95, short stock 100 leaves 2 now. Terminal portfolio=max(100−S_T,0)≥0. Investing 2 adds 2.105263 at T. This is statewise cash, not an upward forecast."
    },
    {
      "id": "d08-case-income",
      "los": [
        2,
        3
      ],
      "title": "Case 4 · Cổ tức trước expiry làm đổi phép so|Case 4 · A pre-expiry dividend changes the comparison",
      "facts": "Spot 100 đã gồm known hedgeable dividend PV 2, K 100, DF 0,95, European options. Tính call lower bound; analyst dùng 5 từ no-income case.|Spot 100 includes a known hedgeable dividend PV 2, K 100, DF 0.95, European options. Find the call lower bound; an analyst uses 5 from the no-income case.",
      "answer": "Prepaid B 98, lower max(0,98−95)=3. Không trừ dividend thêm nếu input đã B 98. Higher income tại same spot thường giảm call/tăng put trong standard model; call holder chưa exercise không tự nhận dividend.|Prepaid B 98 gives lower 3. Do not deduct income again from an already prepaid 98. More income at the same spot generally lowers calls/raises puts in the standard model; unexercised calls receive no automatic dividend."
    },
    {
      "id": "d08-case-budget",
      "los": [
        1,
        3
      ],
      "title": "Case 5 · Budget premium và mức giá cần đạt|Case 5 · Budget the premium and required ending price",
      "facts": "Long call K 100, c 8, Q 200 units,1 year 5% premium funding, expiry 115. CFO cần terminal profit 1.400 USD và dùng simple profit để budget.|A long call has K 100, c 8, Q 200 units, one-year 5% premium funding and expiry 115. The CFO targets USD 1,400 terminal profit and budgets simple profit.",
      "answer": "Payoff 3.000, premium FV 1.680, financedprofit 1.320; simple profit 1.400 bỏ funding. Funded break-even 108,4; để profit 1.400 cần terminal spot 115,4. Không kết luận stock tăng là call chắc lời bất kể premium.|Payoff 3,000, premium FV 1,680, financedprofit 1,320; simple profit 1,400 omits funding. Funded break-even 108.4; profit 1,400 requires terminal spot 115.4. A rising stock alone does not guarantee call profit."
    },
    {
      "id": "d08-case-drivers",
      "los": [
        3
      ],
      "title": "Case 6 · Sau earnings, đúng direction vẫn mất premium|Case 6 · After earnings, right direction can still lose premium",
      "facts": "Bạn mua European call trước earnings. Stock hôm sau tăng 2%, nhưng implied volatility giảm mạnh và expiry gần hơn. Đồng nghiệp dùng rule “spot↑, call↑” để khẳng định quote phải tăng.|You buy a European call before earnings. Next day stock rises 2%, implied volatility drops sharply and expiry approaches. A colleague uses spot↑/call↑ to insist the quote must rise.",
      "answer": "Rule là ceteris paribus, chưa giữ vol/time cố định. Không đủ data để tính net price change. Phân tích từng driver và executable bid/ask; implied vol không phải guarantee market direction. Longer European tenor cũng không luôn dearer trong mọi put/dividend case.|The rule holds other inputs fixed; volatility and time changed. Data are insufficient to compute the net price move. Analyze drivers and executablebid/ask; IV does not guarantee direction. Longer European tenor is not universally dearer for puts/dividend cases."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d08-q01",
      "question": "Call S 105, K 100 đang ITM có đảm bảo profit dương không?|Does an ITM call at S 105, K 100 guarantee a profit?",
      "options": [
        "Không; premium và costs còn cần tính|No; premium and costs still matter",
        "Có luôn|Always yes",
        "Có nếu European|Yes if European"
      ],
      "correct": 0,
      "explanation": "Moneyness chưa trừ cost.|Moneyness ignores cost.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d08-q02",
      "question": "Call S 105, K 100. Current exercise value mỗi unit?|Call S 105, K 100. Current exercise value per unit?",
      "options": [
        "5|5",
        "105|105",
        "0|0"
      ],
      "correct": 0,
      "explanation": "max(105−100,0)=5.|max(105−100,0)=5.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q03",
      "question": "Put S 80, K 100. Intrinsic mỗi unit?|Put S 80, K 100. Intrinsic per unit?",
      "options": [
        "20|20",
        "−20|−20",
        "0|0"
      ],
      "correct": 0,
      "explanation": "max(100−80,0)=20.|max(100−80,0)=20.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q04",
      "question": "Call premium 8, current intrinsic 5. Residual time value?|Call premium 8, current intrinsic 5. Residual time value?",
      "options": [
        "3|3",
        "13|13",
        "−3|−3"
      ],
      "correct": 0,
      "explanation": "8−5=3.|8−5=3.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q05",
      "question": "2 call contracts, m 100, premium 8 USD/unit. Upfront premium USD?|Two call contracts, m 100, premium USD 8/unit. Upfront premium USD?",
      "options": [
        "1.600|1,600",
        "16|16",
        "800|800"
      ],
      "correct": 0,
      "explanation": "2 × 100 × 8=1.600.|2 × 100 × 8=1,600.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q06",
      "question": "Long 200 call units, K 100, c 8, expiry 105, no fees/funding. Simple profit USD?|Long 200 call units, K 100, c 8, expiry 105, no fees/funding. Simple USD profit?",
      "options": [
        "−600|−600",
        "+1.000|+1,000",
        "+600|+600"
      ],
      "correct": 0,
      "explanation": "200 ×(5−8)=−600.|200 ×(5−8)=−600.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q07",
      "question": "Long call K 100, c 8, expiry 115, one-year funding 5%. Terminal profit/unit?|Long call K 100, c 8, expiry 115, one-year funding 5%. Terminal profit/unit?",
      "options": [
        "6,6|6.6",
        "7|7",
        "15|15"
      ],
      "correct": 0,
      "explanation": "15−8 × 1,05=6,6.|15−8 × 1.05=6.6.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d08-q08",
      "question": "European put value 85,238095, current intrinsic 90. Residual time value?|European put value 85.238095, current intrinsic 90. Residual time value?",
      "options": [
        "−4,761905|−4.761905",
        "+4,761905|+4.761905",
        "0|0"
      ],
      "correct": 0,
      "explanation": "European exercise restriction có thể cho residual âm.|European exercise restrictions can allow a negative residual.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d08-q09",
      "question": "Vì sao fixed stock+fixed debt không replicate call trên mọi continuous S_T?|Why does fixed stock+fixed debt not replicate a call across all continuous S_T?",
      "options": [
        "Call payoff có kink; stock/debt payoff tuyến tính|Call payoff has a kink; stock/debt payoff is linear",
        "Call luôn zero|Calls are always zero",
        "Stock không có price|Stock has no price"
      ],
      "correct": 0,
      "explanation": "Two-state replication là model khác continuous state static claim.|Two-state replication differs from a static continuous-state claim.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d08-q10",
      "question": "European, no income S 100, K 100, DF 0,95. Call lower bound?|European, no income S 100, K 100, DF 0.95. Call lower bound?",
      "options": [
        "5|5",
        "0|0",
        "95|95"
      ],
      "correct": 0,
      "explanation": "S−KDF=5.|S−KDF=5.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d08-q11",
      "question": "European put, K 100, DF 0,95, nonnegative underlying. Upper bound?|European put, K 100, DF 0.95, nonnegative underlying. Upper bound?",
      "options": [
        "95|95",
        "100|100",
        "105|105"
      ],
      "correct": 0,
      "explanation": "KDF=95, not undiscounted K.|KDF=95, not undiscounted K.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d08-q12",
      "question": "European, S 100, known hedgeable income PV 2, K 100, DF 0,95. Call lower bound?|European, S 100, known hedgeable income PV 2, K 100, DF 0.95. Call lower bound?",
      "options": [
        "3|3",
        "5|5",
        "7|7"
      ],
      "correct": 0,
      "explanation": "B 98−KD 95=3.|B 98−KD 95=3.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d08-q13",
      "question": "Executable European call 3, S 100, K 100, DF 0,95, no income/frictions. Buy call+bond, short stock: initial surplus?|Executable European call 3, S 100, K 100, DF 0.95, no income/frictions. Buy call+bond, short stock: initial surplus?",
      "options": [
        "2|2",
        "−2|−2",
        "5|5"
      ],
      "correct": 0,
      "explanation": "100−3−95=2.|100−3−95=2.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d08-q14",
      "question": "DF>1 do rates âm. European put upper KD có thể lớn hơn K không?|With DF>1 from negative rates, can a European put upper KD exceed K?",
      "options": [
        "Có; dùng dated cash bounds|Yes; use dated-cash bounds",
        "Không bao giờ|Never",
        "Chỉ khi underlying âm|Only with a negative underlying"
      ],
      "correct": 0,
      "explanation": "Không áp nonnegative rate intuition cho mọi rates.|Do not impose nonnegative-rate intuition on every rate.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d08-q15",
      "question": "Call price nằm trong lower/upper bounds có xác định unique fair value không?|Do a call’s lower/upper bounds identify a unique fairvalue?",
      "options": [
        "Không; cần model hoặc market inputs thêm|No; more model or market inputs are needed",
        "Có, lấy midpoint|Yes, use the midpoint",
        "Có, lấy lower bound|Yes, use the lower bound"
      ],
      "correct": 0,
      "explanation": "Bounds là necessary constraints, chưa đủ model price.|Bounds are necessary constraints, not a complete model price.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d08-q16",
      "question": "European put current premium thấp hơn immediate intrinsic. Kiểm tra gì trước?|A European put premium is below immediate intrinsic. What should be checked first?",
      "options": [
        "Exercise style, rates, dates và executable quotes|Exercise style, rates, dates and executable quotes",
        "Exercise European ngay|Exercise the European immediately",
        "Declarearbitrage không cần terms|Declare arbitrage without terms"
      ],
      "correct": 0,
      "explanation": "European không có quyền exercise sớm.|European early exercise is unavailable.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q17",
      "question": "Standard vanilla model, inputs khác cố định: spot↑ tác động call/put?|In a standard vanilla model with other inputs fixed, spot↑ affects call/put how?",
      "options": [
        "Call↑, put↓|Call↑, put↓",
        "Cả hai↑|Both↑",
        "Call↓, put↑|Call↓, put↑"
      ],
      "correct": 0,
      "explanation": "So sánh rights mua/bán tại fixed K.|Compare buy/sell rights at fixed K.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q18",
      "question": "Inputs khác cố định, strike↑ tác động call/put?|Other inputs fixed, strike↑ affects call/put how?",
      "options": [
        "Call↓, put↑|Call↓, put↑",
        "Call↑, put↓|Call↑, put↓",
        "Cả hai↓|Both↓"
      ],
      "correct": 0,
      "explanation": "Call mua đắt hơn, put bán cao hơn.|The call buys at a higher price; the put sells at a higher price.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q19",
      "question": "Standard convex payoff model, ceteris paribus volatility↑ thì sao?|In a standard convex-payoff model, ceteris paribus volatility↑ does what?",
      "options": [
        "Thường tăng cả call và put|Generally raises both calls and puts",
        "Luôn chỉ call tăng|Only calls can ever rise",
        "Chứng minh stock sẽ tăng|Proves the stock will rise"
      ],
      "correct": 0,
      "explanation": "Volatility nói uncertainty, không direction forecast.|Volatility concerns uncertainty, not a directional forecast.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q20",
      "question": "Standard European comparison, spot và inputs khác cố định: risk free rate↑?|Standard European comparison with spot/other inputs fixed: risk free rate↑?",
      "options": [
        "Call thường↑, put thường↓|Calls generally↑, puts generally↓",
        "Call↓, put↑|Call↓, put↑",
        "Cả hai luôn không đổi|Both always unchanged"
      ],
      "correct": 0,
      "explanation": "Discounted strike và carry đổi.|Discounted strike and carry change.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q21",
      "question": "Expected income↑, spot và inputs khác cố định trong standard model?|Expected income↑ with spot/other inputs fixed in the standard model?",
      "options": [
        "Call thường↓, put thường↑|Calls generally↓, puts generally↑",
        "Call↑, put↓|Call↑, put↓",
        "Call holder tự nhận income như stock holder|Call holders automatically receive shareholder income"
      ],
      "correct": 0,
      "explanation": "Income được phân phối trước expiry ảnh hưởng terminal share.|Income distributed before expiry affects the terminal share.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q22",
      "question": "Call K 100, premium 8, one-year funding 5%. Funded terminal break-even spot?|Call K 100, premium 8, one-year funding 5%. Funded terminal break-even spot?",
      "options": [
        "108,4|108.4",
        "108|108",
        "100|100"
      ],
      "correct": 0,
      "explanation": "100+8 × 1,05=108,4.|100+8 × 1.05=108.4.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "d08-q23",
      "question": "Longer European expiry có luôn expensive hơn không?|Is a longer European expiry always more expensive?",
      "options": [
        "Không; style, rates, dividends và put/call matter|No; style, rates, dividends and put/call matter",
        "Có trong mọi trường hợp|Yes in every case",
        "Có vì theta là cash fee|Yes because theta is a cash fee"
      ],
      "correct": 0,
      "explanation": "European later date không chứa early exercise right.|A later European date does not include earlier exercise rights.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "d08-q24",
      "question": "Stock↑ nhưng call↓ sau earnings. Có mâu thuẫn spot sensitivity không?|Stock↑ but call↓ after earnings. Does this contradict spot sensitivity?",
      "options": [
        "Không; IV, time và other inputs có thể đổi|No; IV, time and other inputs can change",
        "Có, data phải sai|Yes; data must be wrong",
        "Có, call không thể giảm|Yes; calls cannot fall"
      ],
      "correct": 0,
      "explanation": "Ceteris paribus không là forecast net move.|Ceteris paribus is not a net-move forecast.",
      "type": "application"
    }
  ],
  "recall": "Giải thích vì sao ITM chưa chắc lời, European residual có thể âm, bounds không là unique price và direction rules cần ceteris paribus.|Explain why ITM need not mean profitable, European residuals can be negative, bounds do not give a unique price and directional rules need ceteris paribus.",
  "recallAnswer": "Tách current value, intrinsic, premium và dated profit. Exercise restrictions làm American/European khác nhau. Dùng prepaid B và KD cho bounds; nonlinear payoff cần replication phùhợp. Spot, strike, vol, rates, income, tenor tác động dưới conditions rõ.|Separate current value, intrinsic, premium and dated profit. Exercise restrictions distinguish American/European rights. Use prepaid B and KD for bounds; nonlinear payoffs need appropriate replication. Spot, strike, vol, rates, income and tenor effects require explicit conditions."
});})();
