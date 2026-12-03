/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "swap-pricing-valuation",
  "batch": 75,
  "pdfPage": 24,
  "moduleTitle": "Pricing and Valuation of Interest Rate and Other Swaps",
  "title": "Định giá và giá trị interest-rate swap cùng các swap khác|Pricing and Valuation of Interest Rate and Other Swaps",
  "lead": "Bắt đầu bằng nhu cầu của borrower và investor, dựng hai leg cash flows, rồi suy ra par rate và giá trị swap cũ. Mở rộng sang commodity, currency và equity swaps với đúng đơn vị và nghĩa vụ.|Start from borrower and investor needs, build both cash-flow legs, then derive the par rate and an old swap’s value. Extend to commodity, currency and equity swaps with the correct units and obligations.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-valuation-interest-rate-swaps"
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
      "Columbia · M. Haugh, swaps as dated forward commitments",
      "https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích swap giống và khác một chuỗi forward commitments như thế nào.|Explain how swaps resemble and differ from a strip of forward commitments.",
    "Phân biệt mức giá hoặc lãi suất cố định của swap với giá trị hiện tại của hợp đồng.|Distinguish a swap’s fixed price or rate from its current contract value."
  ],
  "losLinks": [
    [
      [
        "d07-payer",
        "d07-strip",
        "d07-spread",
        "d07-commodity",
        "d07-currency",
        "d07-equity"
      ],
      [
        "d07-net",
        "d07-forward",
        "d07-commodity-par",
        "d07-currency-value",
        "d07-equity-net"
      ]
    ],
    [
      [
        "d07-annuity",
        "d07-par",
        "d07-weighted",
        "d07-start",
        "d07-old",
        "d07-known",
        "d07-payment",
        "d07-curve"
      ],
      [
        "d07-annuity",
        "d07-par",
        "d07-value",
        "d07-replacement",
        "d07-known-pv",
        "d07-prepost",
        "d07-commodity-par",
        "d07-commodity-value",
        "d07-currency-value"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d07-contract",
      "title": "1. Swap có hai leg, không phải một khoản vay mới|1. A swap has two legs; it is not a new loan",
      "text": "Vanilla same-currency interest-rate swap thường trao đổi fixed interest lấy floating interest trên notional N. Phía pay-fixed/receive-floating trả fixed rate K và nhận reference rate L theo từng kỳ; phía kia đảo dấu. Swap không tự cung cấp principal cho doanh nghiệp; loan hoặc bond là contract riêng. Trong case chuẩn cùng currency và matching dates, hai interest legs có thể net: cash cho fixed payer là Nα(L−K). Nếu α, notional hoặc payment dates hai legs khác nhau thì tính riêng từng leg, không tự net cùng một α. Notional dùng để tính cash, thường không trao đổi principal ở vanilla IRS. Fees, off-market upfront, credit và collateral có thể tạo cash khác; đừng áp câu “swap luôn không có cash ban đầu” cho mọi swap.|A vanilla same-currency interest-rate swap exchanges fixed for floating interest on notionalN. The pay-fixed/receive-floating party paysK and receives the reference rateL each period; the other party reverses the signs. The swap does not itself fund the business; a loan or bond is separate. With matching same-currency dates and accruals, net cash to the fixed payer isNα(L−K). Different accruals, notionals or payment dates require separate leg calculations. Notional usually changes no hands in a vanilla IRS. Fees, off-market upfront payments, credit and collateral can create other cash; do not claim every swap has no initial cash."
    },
    {
      "los": [
        1
      ],
      "id": "d07-strip",
      "title": "2. Vì sao một swap giống chuỗi forward?|2. Why does a swap resemble a strip of forwards?",
      "text": "Mỗi kỳ của pay-fixed swap tạo một cam kết nhận floating, trả fixed K tại payment date; nhiều kỳ ghép thành strip. Điểm khác quan trọng: vanilla swap dùng cùng K cho nhiều kỳ, trong khi fair forward rates f_i riêng từng kỳ thường khác nhau theo curve. Một strip có cùng K là replication của swap cash; không có nghĩa từng commitment trong strip đều fair zero-value lúc ký. Ví dụ annual D1=0,96,D2=0,91,D3=0,85 tạo f1≈4,166667%,f2≈5,494505%,f3≈7,058824%. Par swap K≈5,514706% làm tổng PV0: kỳ đầu fixed payer dự kiến trả ròng trong model, kỳ cuối nhận ròng, PV triệt tiêu. Nếu ký riêng từng fair FRA theo f_i thì locked rates không còn flat K. FRA advance settlement phải chuyển về end-equivalent đúng convention trước khi so với swap coupon trả cuối kỳ.|Each pay-fixed swap period commits to receive floating and pay fixedK on a payment date; multiple periods form a strip. A vanilla swap sharesK across periods, while individually fair forward ratesf_i generally differ along the curve. A common-K strip replicates the swap cash, but its components are not necessarily individually fair, zero-value commitments at inception. AnnualD1=0.96,D2=0.91,D3=0.85 imply forward rates about4.166667%,5.494505%,7.058824%. A par swapK≈5.514706% has totalPV0: the fixed payer’s early negative model cash and later positive cash offset in PV. Individually fair FRAs at eachf_i do not lock a flatK. Convert advance-settled FRA cash to a consistent end-equivalent before comparing it with an end-paid swap coupon."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d07-annuity",
      "title": "3. Annuity là thước đo leg cố định|3. The annuity measures the fixed leg",
      "text": "Chọn valuation date t, payment dates T_i, accrual α_i và discount factors D(t,T_i). Fixed-leg annuity A bằng tổng α_iD_i. Đây là discounted year-fraction sum, không phải dollar PV; PV fixed coupons =NK A. Trong annual 3 kỳ với D0,96/0,91/0,85, A2,72 năm-equivalent. N10triệu,K5% cho PV fixed1,36triệu, không phải N+1,36triệu vì swap IRS không trả principal. Nếu dùng bond-replication có principal giả định ở cả hai legs, chỉ thêm và cancel khi cùng currency/amount/date; đừng làm một leg có principal còn leg kia không. Nếu schedule irregular phải đưa từng α_i, không dùng payment frequency để thay tất cả.|At valuation datet specify payment datesT_i, accrualsα_i and discount factorsD(t,T_i). The fixed-leg annuityA is the sum ofα_iD_i. It is a discounted year-fraction sum, not a dollar PV; fixed couponPV=NK A. Three annual periods with discount factors0.96/0.91/0.85 giveA2.72year-equivalent. N10million andK5% give fixedPV1.36million, without adding principal because a vanilla IRS does not exchange it. Bond replication may add matching hypothetical principals to both legs and cancel them only when currency, amount and date match. Irregular schedules require each accrual rather than one assumed frequency."
    },
    {
      "los": [
        2
      ],
      "id": "d07-par",
      "title": "4. Par rate là weighted rate theo discounted accruals|4. The par rate is a discounted-accrual weighted rate",
      "text": "Trong single-curve case, kỳ i có forward simple rate f_i=(D_{i−1}/D_i−1)/α_i. Floating coupon PV=NΣα_i f_iD_i=N(D_start−D_end); các DF trung gian triệt tiêu. Par K bằng PV floating chia N A. Spot-start ngay hôm nay D_start1, nên K=(1−D_end)/A. Với D1=0,96,D2=0,91,D3=0,85, A2,72, K0,15/2,72≈5,514706%. Arithmetic average của f_i≈5,573332% không phải par rate vì bỏ trọng số α_iD_i. Không có guarantee future fixings bằng các f_i; chúng là model break-even rates. Khi projection curve và discount curve khác nhau, dùng PV của từng forecast coupon theo đúng curve, không tự dùng telescoping1−D_end.|In the single-curve case, each simple forward isf_i=(D_{i−1}/D_i−1)/α_i. Floating couponPV=NΣα_i f_iD_i=N(D_start−D_end) because intermediate factors telescope. ParK equals floatingPV divided byN A. A spot start today hasD_start1, givingK=(1−D_end)/A. WithD1=0.96,D2=0.91,D3=0.85 andA2.72,K=0.15/2.72≈5.514706%. The arithmetic average of forwards≈5.573332% is not the par rate because it ignoresα_iD_i weights. Forward rates are model break-even rates, not guaranteed fixings. Separate projection and discount curves require explicit forecast-coupon PVs rather than the single-curve telescoping shortcut."
    },
    {
      "los": [
        2
      ],
      "id": "d07-start",
      "title": "5. Forward-start và irregular schedule|5. Forward starts and irregular schedules",
      "text": "Nếu swap bắt đầu ở T0 tương lai, numerator là D(t,T0)−D(t,Tn), không1−D_end. Case D_start0,99,D1=0,97,D2=0,94,α0,5 cho mỗi coupon: A0,955,K0,05/0,955≈5,235602%. Không có initial stub coupon cho thời gian trước T0 trừ contract quy định. Case spot-start irregular α=[0,25;0,5;0,25],D=[0,99;0,97;0,955]: A0,97125,K0,045/0,97125≈4,633205%. Annualized K4,633205% vẫn nhân α của từng kỳ; không trả full annual rate cho một quarter. Nếu leg fixed và floating có frequency khác nhau, tính A theo fixed schedule và floatingPV theo floating schedule riêng.|For a forward-start swap at futureT0, the numerator isD(t,T0)−D(t,Tn), not1−D_end. WithD_start0.99,D1=0.97,D2=0.94 and two0.5 accruals,A0.955 andK0.05/0.955≈5.235602%. There is no extra pre-start stub coupon unless specified. For a spot-start irregular scheduleα=[0.25,0.5,0.25] andD=[0.99,0.97,0.955],A0.97125 andK≈4.633205%. That annualizedK still multiplies each period’s ownα; a quarter does not pay a full annual coupon. If fixed and floating frequencies differ, use the fixed schedule forA and the separate floating schedule for floatingPV."
    },
    {
      "los": [
        2
      ],
      "id": "d07-old",
      "title": "6. K cũ không đổi khi thị trường đổi|6. The old K stays fixed when markets move",
      "text": "Price của IRS thường là fixed rate K được báo lúc ký, không phải dollar market value. Fair no-upfront inception có PV0 vì K=par rate. Sau đó contractual K cũ không tự đổi; market par K_new cho remaining matched schedule có thể khác, tạo dollar value cho old swap. Fixed-payer value =PV floating−PV fixed. Trong eligible reset/start single-curve case có cùng schedules, value=N A(K_new−K_old). Curve cho A2,72,K_new≈5,514706%, oldK5%,N10triệu thì value+140.000; receiver fixed−140.000. Không trả140.000 mỗi kỳ; đây là current PV của cả phần còn lại, không cash đã settled. Rise in rates thường giúp fixed payer trong matched vanilla exposure, nhưng actual sign/value cần đủ curve và cash history, không chỉ một headline rate.|An IRS price is commonly its quoted fixed rateK, not its dollar market value. At fair no-upfront inception,PV is zero becauseK is par. Later, the old contractualK does not reset automatically; the market parK_new for a matched remaining schedule can differ and create dollar value. Fixed-payer value is floatingPV minus fixedPV. Under eligible reset/start single-curve assumptions with matching schedules, value=N A(K_new−K_old). WithA2.72,K_new≈5.514706%,oldK5% andN10million, the payer has+140,000 and the receiver−140,000. That is the current PV of remaining obligations, not140,000 paid each period or already-settled cash. Rising rates usually favor a fixed payer in the matched vanilla exposure, but valuation requires the actual curve and cash history."
    },
    {
      "los": [
        2
      ],
      "id": "d07-between",
      "title": "7. Giữa hai reset: coupon đầu đã biết|7. Between resets: the next coupon is already known",
      "text": "Shortcut PV floating=N(1−D_end) chỉ đúng dưới reset/start conditions phù hợp, không dùng cho mọi ngày. Xét simple floating rate reset-in-advance, paid-in-arrears, constant N, single curve; next coupon L_known đã chốt cho full accrual α_next. Floating coupon PV=N[(1+L_knownα_next)D_next−D_end]. N1triệu,L_known4%,α_next0,5,D_next0,99,D_end0,97 cho39.800. Fixed leg có hai remaining full accruals0,5,K5%: PV49.000; fixed-payer value−9.200. Dùng1−0,97 cho30.000 là sai9.800 vì bỏ coupon đã fixed. α_next là toàn accrual tạo next coupon, không chỉ thời gian còn lại từ hôm nay. Công thức riêng này không tự xử lý overnight compounded-in-arrears, amortizing notional hoặc index basis.|The shortcut floatingPV=N(1−D_end) requires suitable reset/start conditions; it is not valid on every date. For a simple reset-in-advance, paid-in-arrears floater with constantN and one curve, the next coupon uses its already fixedL_known and fullα_next. Floating couponPV=N[(1+L_knownα_next)D_next−D_end]. N1million,L_known4%,α_next0.5,D_next0.99,D_end0.97 give39,800. Two remaining fixed full accruals0.5 atK5% havePV49,000, leaving fixed-payer value−9,200. Using1−0.97 gives30,000 and misses9,800 from the known coupon. α_next is the full coupon accrual, not merely time left from today. This special formula does not automatically cover compounded-in-arrears overnight indices, amortization or basis."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d07-date",
      "title": "8. Trước và sau payment: không đếm coupon hai lần|8. Before and after payment: count a coupon once",
      "text": "Value ngay trước payment gồm signed cash due ngay lúc đó cộng PV mọi future payments. Ngay sau payment, cash due đã trả nên value chỉ còn remaining payments; holding market inputs fixed, difference bằng cash vừa settle. Case receive10.000 ngay hôm nay, ex-payment remainingPV5.000: pre-payment value15.000, post-payment5.000 và cash10.000. Không nói trader mất10.000 khi mark giảm, vì đã nhận cash; cũng không cộng due coupon thêm vào post value nếu engine đã bao gồm nó. Chọn clean/dirty/accrual reporting nhất quán; bài dùng full cash-flow PV và nói rõ pre/post. Nếu hai legs settle khác ngày phải xử lý mỗi leg theo lịch thật.|Immediately before a payment, value includes the signed cash due now plus the PV of all later payments. Immediately after payment, that settled cash leaves the remaining-contract value; with market inputs unchanged, the difference equals the cash settled. A10,000 receipt now plus5,000 ex-payment remainingPV gives pre-payment value15,000, post-payment5,000 and cash10,000. The mark drop is not a10,000 loss because cash was received. Do not add the due coupon again if the engine already included it. Use consistent clean/dirty/accrual conventions; this lesson uses full cash-flow PV and explicit pre/post dates. Legs settling on different dates require their own actual schedules."
    },
    {
      "los": [
        1
      ],
      "id": "d07-borrow",
      "title": "9. Ghép swap vào loan hoặc asset|9. Combine the swap with a loan or asset",
      "text": "Borrower trả loan reference L+credit spread s; pay-fixed K/receive-L swap matched notional, accrual và index tạo net cost K+s, trước fees/collateral/funding. N1triệu,α0,5,L6%,s1%,K4%: loan trả35.000, swap nhận10.000, net25.000=5% annualized cho nửa năm. Không phải locked4% all-in vì spread còn1%; nếu spread floating, vẫn còn spread risk. Investor có asset nhận L và muốn fixed thì receive-fixed K/pay-L; cùng N,α,L6%,K4% cho asset30.000 và swap−10.000, net20.000. Swap một mình không tạo principal hoặc yield miễn phí. Nếu loan trả trước, asset bán hoặc notional amortize mà swap không đổi, phải close/rebalance để tránh overhedge.|A borrower paying loan referenceL plus spread s can pay fixedK/receiveL on a matched swap to obtain net costK+s before fees/collateral/funding. WithN1million,α0.5,L6%,s1%,K4%, loan interest35,000 less swap receipt10,000 leaves25,000: annualized5% for half a year. The all-in rate is not4% because the1% spread remains; a changing spread remains risky. An investor receivingL on an asset who wants fixed uses receive-fixedK/payL. The same size atL6%,K4% gives asset30,000 and swap−10,000, net20,000. The swap supplies no principal or free yield. Loan prepayment, asset sales or amortization can require closing or rebalancing the swap."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d07-commodity",
      "title": "10. Commodity swap: fixed price theo lượng hàng|10. Commodity swaps: a fixed price per physical unit",
      "text": "Cash-settled commodity swap giả định nhận floating commodity reference S_i, trả fixed K_c cho quantities Q_i tại T_i; cash=Q_i(S_i−K_c). Với matched quoted forwards F_i, PV floating=N/A không phù hợp: phải dùng ΣQ_iF_iD_i, fixedPV=K_cΣQ_iD_i. Par commodity price là weighted average theo quantities và DF. Q1=100,Q2=150 units,D0,97/0,93,F80/84 USD/unit cho K≈82,359408 USD/unit. Old fixed81 cho value321,50 USD. Commodity K có đơn vị tiền/unit, không phải annual interest rate, không nhân year fraction trừ contract thực sự dùng quantity flow theo thời gian. Doanh nghiệp dùng nhiên liệu khác reference grade/location vẫn chịu basis; delivery physical khác cash settlement phải phân tích riêng.|A fictional cash-settled commodity swap receives floating referenceS_i and pays fixedK_c on quantitiesQ_i atT_i, givingQ_i(S_i−K_c). With matched forward quotesF_i, value the floating leg asΣQ_iF_iD_i and fixed asK_cΣQ_iD_i. An interest-rate-style notional formula is inappropriate. Par commodity price weights by quantities and discount factors. Q1=100,Q2=150,D0.97/0.93 andF80/84USD/unit giveK≈82.359408USD/unit. An old fixed81 gives valueUSD321.50. CommodityK is money per unit, not an annualized interest rate; do not multiply an accrual unless the quantity convention explicitly requires it. A different fuel grade/location leaves basis. Physical delivery and cash settlement require separate analysis."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d07-currency",
      "title": "11. Currency swap: quy đổi từng leg và giữ principal|11. Currency swaps: convert each leg and retain principals",
      "text": "Currency swap có legs ở hai currencies và có thể exchange principal lúc đầu/cuối theo terms. Không cancel1triệu EUR với1triệu USD như hai principal cùng currency. Để value bằng USD: lấy PV receive-EUR leg tính bằng EUR, nhân spot USD/EUR tại valuation date, rồi trừ PV pay-USD leg bằng USD, với appropriate currency discounting/collateral assumptions. Nếu receiveEUR PV1,03triệu, payUSD PV1,12triệu, spot1,10 USD/EUR thì value+13.000 USD. Các leg PV đã gồm mọi contractual principal exchanges thì không cộng lại principal. Cross-currency basis và collateral curve ảnh hưởng projection/discounting; không dùng domestic IRS formula cho tất cả legs. Ngoại tệ notional và exchange terms phải ghi trong contract, không tự suy từ same numeric amounts.|A currency swap has legs in two currencies and may exchange principal initially and at maturity under its terms. EUR1million cannot cancel USD1million as though they were same-currency principals. For a USD value, multiply the EUR receive-leg PV, already computed in EUR, by current USD/EUR spot, then subtract the USD pay-leg PV under appropriate currency discounting/collateral assumptions. ReceiveEUR PV1.03million,payUSD PV1.12million and spot1.10USD/EUR give+USD13,000. Do not add principal again when leg PVs already include all contractual principal exchanges. Cross-currency basis and collateral affect projection/discounting; a domestic IRS shortcut does not value every leg. Specify foreign notional and exchange terms rather than equating numerical amounts."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d07-equity",
      "title": "12. Equity swap và kết luận trước một hợp đồng thật|12. Equity swaps and the checklist for an actual contract",
      "text": "Equity total-return swap có thể trao total equity return gồm price change và dividends lấy fixed/floating financing leg. Case một kỳ, notional1triệu USD cố định, specified total return−8%, financing annualized5%,α0,5: equity receiver trả net105.000 USD vì equity leg−80.000 trừ financing25.000. Không floor equity leg ở0 như call option. Price-return swap loại dividends, total-return swap gồm dividends theo terms; notional reset, corporate actions, tax và settlement cần specification. Trước khi định giá bất kỳ swap: ghi leg nhận/trả, currency, index, fixed quote, full schedule, known fixings, notional/principal rules, projection/discount curves, collateral và pre/post-payment date. Numerical extensions hỗ trợ LOS giải thích; bài này không thay một multi-curve trading model hoặc toàn bộ practical module.|An equity total-return swap can exchange price return plus dividends for a fixed or floating financing leg. In a one-period case with constantUSD1million notional, specified total return−8%,annualized financing5% andα0.5, the equity receiver pays netUSD105,000: equity leg−80,000 less financing25,000. Do not floor equity returns at0 like a call option. Price-return swaps exclude dividends; total-return swaps include them under the terms. Notional resets, corporate actions, taxes and settlement require specification. Before valuing any swap, record receive/pay legs, currencies, indices, fixed quote, full schedules, known fixings, notional/principal rules, projection/discount curves, collateral and pre/post-payment timing. Quantitative extensions support explanatory LOS; this is not a complete multi-curve trading model or practical module."
    }
  ],
  "concepts": [
    {
      "id": "d07-payer",
      "title": "Phía trả fixed, nhận floating|Fixed-rate payer",
      "preview": "Nhận L, trả K theo contract.|ReceiveL and payK under the contract.",
      "text": "Net coupon dương khi L>K với matched positive N và α. Không phải borrower principal được cấp bởi swap.|Net coupon is positive whenL>K for matched positiveN andα. The swap supplies no loan principal.",
      "example": "N1triệu,α0,5,L6%,K4% cho+10.000.|N1million,α0.5,L6%,K4% give+10,000.",
      "aliases": [
        "fixed-rate payer",
        "pay-fixed swap"
      ],
      "related": [
        "d07-strip",
        "d07-spread"
      ]
    },
    {
      "id": "d07-strip",
      "title": "Chuỗi forward chung một K|Common-strike forward strip",
      "preview": "Swap có thể gom các commitments khác ngày.|A swap can bundle commitments across dates.",
      "text": "Same K không có nghĩa từng commitment đều zero-value; fair forward rates riêng có thể khác K.|A sharedK does not make every component zero-value; each fair forward rate can differ.",
      "example": "Đầu kỳ PV âm và cuối kỳ PV dương có thể triệt tiêu ở par.|Negative early and positive later component PVs can offset at par.",
      "aliases": [
        "forward strip",
        "common-strike strip"
      ],
      "related": [
        "d07-par",
        "d07-weighted"
      ]
    },
    {
      "id": "d07-annuity",
      "title": "Annuity của fixed leg|Fixed-leg annuity",
      "preview": "Tổng α_iD_i cho đúng schedule.|The sum ofα_iD_i on the correct schedule.",
      "text": "Annuity nhân N K mới thành coupon PV; không phải principal và không phải arithmetic count.|Multiply the annuity byN K for coupon PV; it is neither principal nor a payment count.",
      "example": "Annual D0,96/0,91/0,85 cho A2,72.|AnnualD0.96/0.91/0.85 giveA2.72.",
      "aliases": [
        "fixed-leg annuity",
        "swap annuity"
      ],
      "related": [
        "d07-par",
        "d07-old"
      ]
    },
    {
      "id": "d07-par",
      "title": "Lãi suất swap tại par|Par swap rate",
      "preview": "Fixed rate làm hai leg PV bằng nhau.|The fixed rate equalizing the two leg PVs.",
      "text": "Fair no-upfront model value0; rate là quote, khác dollar contract value.|Fair no-upfront model value is0; the rate quote differs from dollar contract value.",
      "example": "PVfloat0,15N chia N×2,72 cho5,514706%.|FloatingPV0.15N divided byN×2.72 gives5.514706%.",
      "aliases": [
        "par swap rate",
        "swap price"
      ],
      "related": [
        "d07-weighted",
        "d07-start"
      ]
    },
    {
      "id": "d07-weighted",
      "title": "Trọng số discounted accrual|Discounted-accrual weights",
      "preview": "Par rate không phải simple average.|Par is not a simple average.",
      "text": "Trong matched single-curve model, weights α_iD_i/A cộng1.|In the matched single-curve model, weightsα_iD_i/A sum to1.",
      "example": "Rate5,514706% khác arithmetic mean5,573332%.|5.514706% differs from the5.573332% arithmetic mean.",
      "aliases": [
        "discounted-accrual weights",
        "weighted swap rate"
      ],
      "related": [
        "d07-strip",
        "d07-annuity"
      ]
    },
    {
      "id": "d07-start",
      "title": "Swap bắt đầu trong tương lai|Forward-start swap",
      "preview": "D_start không mặc định1.|D_start is not automatically1.",
      "text": "Chỉ có coupon periods sau contract start; pricing numerator cần đúng start/end discount factors.|Use coupon periods after the contractual start and the matching start/end factors.",
      "example": "D_start0,99,D_end0,94 cho numerator0,05.|D_start0.99 andD_end0.94 give numerator0.05.",
      "aliases": [
        "forward-start swap",
        "swap start date"
      ],
      "related": [
        "d07-par",
        "d07-curve"
      ]
    },
    {
      "id": "d07-old",
      "title": "Lãi suất cố định đã ký|Old contractual swap rate",
      "preview": "K cũ không reset theo market par.|OldK does not reset to market par.",
      "text": "Value đổi vì current curves/cash state; Chỉ amendment mới sửa K cũ; offset là vị thế đối ứng riêng hoặc đóng exposure theo terms.|Value changes with current curves/cash state; an amendment changes oldK; an offset creates a separate opposing position or closes exposure under the terms.",
      "example": "OldK5%,market par5,514706% tạo payer value dương theo case.|OldK5% versus par5.514706% gives the case payer a positive value.",
      "aliases": [
        "old swap rate",
        "contractual fixed rate"
      ],
      "related": [
        "d07-known",
        "d07-payment"
      ]
    },
    {
      "id": "d07-known",
      "title": "Coupon thả nổi đã chốt|Known floating coupon",
      "preview": "Reset-in-advance biết rate trước payment.|Reset-in-advance fixes the rate before payment.",
      "text": "Giữa resets dùng known L cho next full coupon; projected later forwards không thay thế fixing đã xảy ra.|Between resets use the knownL for the next full coupon; later projected forwards cannot replace an actual fixing.",
      "example": "Known4%×fullα0,5 cho coupon2% notional dù chỉ còn ít ngày tới pay.|Known4% times fullα0.5 gives2% of notional even shortly before payment.",
      "aliases": [
        "known floating coupon",
        "reset-in-advance"
      ],
      "related": [
        "d07-curve",
        "d07-payment"
      ]
    },
    {
      "id": "d07-payment",
      "title": "Giá trị trước và sau thanh toán|Pre/post-payment value",
      "preview": "Cash đã trả rời remaining PV.|Settled cash leaves the remaining PV.",
      "text": "Pre-payment mark =due cash+ex-payment value dưới cùng market state.|Pre-payment mark equals due cash plus ex-payment value under unchanged market inputs.",
      "example": "Pre15.000=receipt10.000+post5.000.|Pre15,000=receipt10,000+post5,000.",
      "aliases": [
        "pre-payment value",
        "ex-payment value"
      ],
      "related": [
        "d07-old",
        "d07-known"
      ]
    },
    {
      "id": "d07-curve",
      "title": "Projection khác discounting|Projection versus discounting",
      "preview": "Forecast coupon và discount factor khác vai trò.|Forecast coupons and discount factors play different roles.",
      "text": "Single-curve telescoping là special case; actual index/collateral curves có thể khác.|Single-curve telescoping is a special case; actual index and collateral curves can differ.",
      "example": "Nếu curves khác, tính ΣNα forecast_iD_i cho float thay shortcut.|With different curves useΣNα forecast_iD_i rather than the shortcut.",
      "aliases": [
        "projection curve",
        "single-curve swap"
      ],
      "related": [
        "d07-known",
        "d07-par"
      ]
    },
    {
      "id": "d07-spread",
      "title": "Chi phí loan còn credit spread|Residual loan spread",
      "preview": "Swap benchmark không tự hedge spread.|A benchmark swap does not automatically hedge spreads.",
      "text": "Matched loan L+s và swap K−L tạo K+s trước costs; spread đổi vẫn tạo risk.|A matchedL+s loan andK−L swap leaveK+s before costs; changing spreads remain risky.",
      "example": "K4%,s1% cho net5%, không4%.|K4%,s1% give net5%, not4%.",
      "aliases": [
        "residual loan spread",
        "synthetic fixed borrowing"
      ],
      "related": [
        "d07-payer",
        "d06-basis"
      ]
    },
    {
      "id": "d07-commodity",
      "title": "Giá fixed của commodity swap|Commodity swap fixed price",
      "preview": "Quote là money/unit thay annualized rate.|The quote is money/unit rather than an annualized rate.",
      "text": "Weights phải gồm quantities từng ngày và DF; không dùng accrual interest tùy tiện.|Weights include each date’s quantities and discount factors; do not insert arbitrary interest accruals.",
      "example": "Q100/150,F80/84,D0,97/0,93 cho82,359408 USD/unit.|Q100/150,F80/84,D0.97/0.93 give82.359408USD/unit.",
      "aliases": [
        "commodity swap fixed price",
        "commodity swap"
      ],
      "related": [
        "d07-strip",
        "d07-par"
      ]
    },
    {
      "id": "d07-currency",
      "title": "Principal của cross-currency swap|Cross-currency principal",
      "preview": "Hai currencies không cancel bằng numeric amount.|Different currencies do not cancel by numeric amount.",
      "text": "Value cần currency-specific PV và spot conversion; include principal theo contract đúng một lần.|Value needs currency-specific PVs and spot conversion; include contractual principals exactly once.",
      "example": "1,03triệu EUR×1,10−1,12triệu USD=13.000 USD.|EUR1.03million×1.10−USD1.12million=USD13,000.",
      "aliases": [
        "cross-currency principal",
        "currency swap"
      ],
      "related": [
        "d07-curve",
        "d07-payer"
      ]
    },
    {
      "id": "d07-equity",
      "title": "Leg total return của equity swap|Equity total-return leg",
      "preview": "Price return cộng dividends theo terms.|Price return plus dividends under the terms.",
      "text": "Total return có thể âm; equity receiver vẫn phải trả financing leg, không có floor của call.|Total return can be negative; its receiver still owes financing, without a call-like floor.",
      "example": "−8% total return và2,5% period financing cho−10,5% net.|−8% total return and2.5% period financing give−10.5% net.",
      "aliases": [
        "equity total-return swap",
        "equity swap"
      ],
      "related": [
        "d07-payer",
        "d07-spread"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d07-net",
      "name": "Net coupon cho fixed payer|Fixed-payer net coupon",
      "eq": "CF_i=N×α_i×(L_i−K)",
      "vars": "N là notional USD, α_i year fraction chung của hai legs, L_i decimal floating rate và K decimal fixed rate; CF_i là USD tại T_i. Chỉ cho matching schedules/notionals.|N is USD notional, α_i the common year fraction, L_i decimal floating andK decimal fixed; CF_i is USD atT_i. This assumes matching schedules/notionals.",
      "example": "N1triệu,α0,5,L6%,K4%:receive10.000 USD.|N1million,α0.5,L6%,K4%:receiveUSD10,000.",
      "trap": "Không có principal advance qua coupon formula; schedules khác cần tính hai legs riêng.|No principal advance is supplied; different schedules require separate legs."
    },
    {
      "id": "d07-annuity",
      "name": "Fixed annuity và coupon PV|Fixed annuity and coupon PV",
      "eq": "A=Σα_i×D_i , PV_fixed=N×K×A",
      "vars": "D_i=D(t,T_i), giá hiện tại của1unit cash tại T_i; α_i là fixed-leg year fraction; A là discounted year-fraction sum; N currency notional,K decimal annualized. PV_fixed cùng currency với N.|D_i=D(t,T_i) is the current price of1currency unit atT_i; α_i is the fixed-leg year fraction; A a discounted year-fraction sum; N currency notional andK decimal annualized. FixedPV is inN’s currency.",
      "example": "Annual α1, D0,96/0,91/0,85: A2,72; N10triệu,K5% cho1,36triệu.|Annualα1,D0.96/0.91/0.85 giveA2.72;N10million,K5% give1.36million.",
      "trap": "A không phải dollar amount; không cộng principal chỉ vào một leg.|A is not a dollar amount; do not add principal to only one leg."
    },
    {
      "id": "d07-forward",
      "name": "Forward đơn kỳ từ single curve|Single-period forward from one curve",
      "eq": "f_i=frac(frac(D_{i−1};D_i)−1;α_i)",
      "vars": "D_{i−1},D_i là discount factors tới start/end kỳ; α_i floating accrual năm; f_i là decimal annualized simple forward. Cùng projection/discount curve.|D_{i−1},D_i are start/end discount factors, α_i the floating accrual in years and f_i a decimal annualized simple forward. Projection and discount curves coincide.",
      "example": "D1=0,96,D2=0,91,α1 cho f2≈5,494505%.|D1=0.96,D2=0.91,α1 givef2≈5.494505%.",
      "trap": "Không lấy difference giữa zero rates; forward không phải guaranteed fixing.|Do not subtract zero rates; a forward is not a guaranteed fixing."
    },
    {
      "id": "d07-par",
      "name": "Par swap rate single-curve|Single-curve par swap rate",
      "eq": "K_par=frac(Σα_i×f_i×D_i;A)=frac(D_start−D_end;A)",
      "vars": "f_i decimal simple forwards trên floating schedule; D_start/D_end là start/end DF; A=Σα_iD_i cho matched fixed schedule. K_par decimal annualized, N constant; same curves/schedules cho equality bên phải.|f_i are decimal simple forwards, D_start/D_end start/end DFs and A=Σα_iD_i for the matched fixed schedule. K_par is decimal annualized with constantN; the right-hand equality needs the same curves/schedules.",
      "example": "D_start1,D_end0,85,A2,72 cho5,514706%; forward-start D_start0,99,D_end0,94,A0,955 cho5,235602%.|D_start1,D_end0.85,A2.72 give5.514706%;D_start0.99,D_end0.94,A0.955 give5.235602%.",
      "trap": "1−D_end chỉ cho eligible spot/reset start; multi-curve phải tính explicit floatingPV.|Use1−D_end only for eligible spot/reset starts; multi-curve cases need explicit floatingPV."
    },
    {
      "id": "d07-value",
      "name": "Giá trị swap cũ cho fixed payer|Old swap value to the fixed payer",
      "eq": "V_payer=PV_float−N×K_old×A",
      "vars": "PV_float là PV tất cả remaining floating coupons bằng USD; K_old là annualized decimal contractual rate; N USD,A fixed annuity. Không gồm principal IRS không có trong contract.|PV_float is USD PV of remaining floating coupons, K_old the contractual decimal annualized rate, N USD and A the fixed annuity. Exclude principal not owed by the IRS.",
      "example": "FloatPV1,5triệu,fixedPV1,36triệu =>payer+140.000 USD.|FloatingPV1.5million,fixedPV1.36million givepayer+USD140,000.",
      "trap": "Receiver value đổi dấu; current mark không tự là cash đã nhận.|Receiver value reverses sign; a current mark is not automatically received cash."
    },
    {
      "id": "d07-replacement",
      "name": "Value theo remaining market par rate|Value using the matched remaining par rate",
      "eq": "V_payer=N×A×(K_new−K_old)",
      "vars": "K_new là break-even fixed rate cho đúng remaining cash-state và schedule của swap, K_old contractual; N currency notional,A fixed annuity. Chỉ dùng khi PV_float=N A K_new dưới assumptions matching.|K_new is the break-even fixed rate for exactly the same remaining cash state and schedule; K_old is contractual, N currency notional and A the fixed annuity. RequiresPV_float=N A K_new.",
      "example": "N10triệu,A2,72,K_new≈5,514706%,K_old5% cho+140.000.|N10million,A2.72,K_new≈5.514706%,K_old5% give+140,000.",
      "trap": "Một new spot-start quote không tự match old between-reset known coupon.|A new spot-start quote need not match an old between-reset known coupon."
    },
    {
      "id": "d07-known-pv",
      "name": "Floating coupon PV giữa resets|Floating coupon PV between resets",
      "eq": "PV_float=N×[(1+L_known×α_next)×D_next−D_end]",
      "vars": "N notional không đổi; L_known decimal rate đã reset cho next full accrual α_next; D_next/ D_end discount tới next/final payment. Single-curve simple reset-in-advance/paid-in-arrears, chưa bao gồm cash vừa thanh toán.|N is constant notional; L_known the fixed decimal rate for the next full accrualα_next; D_next/D_end discount the next/final payments. Single-curve simple reset-in-advance/paid-in-arrears, excluding cash already paid.",
      "example": "N1triệu,L_known4%,α_next0,5,D_next0,99,D_end0,97 cho39.800 USD.|N1million,L_known4%,α_next0.5,D_next0.99,D_end0.97 giveUSD39,800.",
      "trap": "Không dùng partial remaining days thay full accrual; overnight in-arrears cần cách riêng.|Do not replace full accrual by remaining days; overnight in-arrears needs separate treatment."
    },
    {
      "id": "d07-prepost",
      "name": "Value trước và sau payment|Pre- and post-payment values",
      "eq": "V_before=CF_today+V_after",
      "vars": "CF_today là signed net cash due ngay valuation time; V_after là ex-payment remaining PV; market state giữ nguyên. Tất cả cùng currency và date.|CF_today is signed cash due at valuation time; V_after is ex-payment remaining PV with market state unchanged. All amounts share a currency and date.",
      "example": "Receipt10.000 và remainingPV5.000 cho pre15.000, post5.000.|A10,000 receipt and remainingPV5,000 give pre15,000 and post5,000.",
      "trap": "Không đếm due coupon hai lần hoặc gọi mark drop bằng cash receipt là loss.|Do not count the due coupon twice or call a mark drop equal to cash received a loss."
    },
    {
      "id": "d07-commodity-par",
      "name": "Par commodity price theo quantities|Par commodity price by quantities",
      "eq": "K_c=frac(ΣQ_i×F_i×D_i;ΣQ_i×D_i)",
      "vars": "Q_i là physical units tại T_i; F_i forward USD/unit tương ứng; D_i discount factor; K_c USD/unit; matching reference/payment/quantity và performing contracts.|Q_i is physical units atT_i, F_i the matching forwardUSD/unit, D_i its discount factor andK_c USD/unit, with matching reference/payment/quantity and performing contracts.",
      "example": "Q100/150,F80/84,D0,97/0,93 cho K82,359408 USD/unit.|Q100/150,F80/84,D0.97/0.93 giveK82.359408USD/unit.",
      "trap": "Không dùng α interest nếu Q đã là quantity kỳ; equal-weight average sai khi weights khác.|Do not add interest accrual whenQ is already period quantity; unequal weights invalidate a simple average."
    },
    {
      "id": "d07-commodity-value",
      "name": "Commodity swap cũ trả fixed|Old pay-fixed commodity swap",
      "eq": "V_c=ΣQ_i×(F_i−K_c)×D_i",
      "vars": "K_c là old fixed USD/unit, F_i current matching forward USD/unit, Q_i quantities, D_i payment DFs; V_c USD cho receive floating/pay fixed.|K_c is old fixedUSD/unit, F_i current matching forwardsUSD/unit, Q_i quantities and D_i paymentDFs; V_c isUSD to receive floating/pay fixed.",
      "example": "Q100/150,F80/84,D0,97/0,93,K81 cho−97+418,5=321,5 USD.|Q100/150,F80/84,D0.97/0.93,K81 give−97+418.5=USD321.5.",
      "trap": "K_old cố định; spot hôm nay không thay cho tất cả future forward quotes.|OldK stays fixed; current spot does not replace all future forward quotes."
    },
    {
      "id": "d07-currency-value",
      "name": "Value nhận foreign, trả domestic|Receive-foreign/pay-domestic value",
      "eq": "V_d=S×PV_f−PV_d",
      "vars": "S là domestic/foreign spot tại valuation date; PV_f là receive-leg PV bằng foreign currency; PV_d pay-leg PV bằng domestic, đã gồm mọi contractual principal exchanges. V_d domestic currency.|S is current domestic/foreign spot; PV_f is receive-leg PV in foreign currency andPV_d pay-leg PV in domestic, including all contractual principal exchanges. V_d is domestic.",
      "example": "EUR receivePV1,03triệu,USD payPV1,12triệu,S1,10USD/EUR cho13.000 USD.|EUR receivePV1.03million,USD payPV1.12million,S1.10USD/EUR giveUSD13,000.",
      "trap": "Không cancel principals khác currencies hoặc cộng principal đã trong leg PV lần nữa.|Do not cancel different-currency principals or add principal already included in leg PVs."
    },
    {
      "id": "d07-equity-net",
      "name": "Equity total return trừ financing|Equity total return less financing",
      "eq": "CF_equity=N×(R_total−r_f×α)",
      "vars": "N là constant USD notional cho một kỳ; R_total là decimal equity total return cả kỳ theo terms; r_f annualized decimal financing, α year fraction. CF cho equity receiver, financing payer.|N is constantUSD notional for one period, R_total its contractual decimal total return, r_f decimal annualized financing and α the year fraction. CF is to the equity receiver/financing payer.",
      "example": "N1triệu,R_total−8%,r_f5%,α0,5 cho−105.000 USD.|N1million,R_total−8%,r_f5%,α0.5 give−USD105,000.",
      "trap": "Total return đã cả kỳ, không nhân α lần nữa; không floor downside như option.|The total return already spans the period; do not multiply it byα again or floor the downside like an option."
    }
  ],
  "examples": [
    {
      "id": "d07-case-strip",
      "los": [
        1,
        2
      ],
      "title": "Case 1 · Ba forward rates nhưng một fixed swap rate|Case1 · Three forward rates, one fixed swap rate",
      "facts": "Swap spot-start3năm,annual accrual1,notional10triệu USD, single curve D1=0,96,D2=0,91,D3=0,85. Derive fair fixed rate. Một đồng nghiệp dùng arithmetic average của forwards và cho rằng từng period ở fixed swap rate đều zero-value.|A spot-start three-year swap has annual accrual1,NUSD10million and one curveD1=0.96,D2=0.91,D3=0.85. Derive the fair fixed rate. A colleague averages forwards and says each period at the fixed swap rate has zero value.",
      "answer": "f1=4,166667%,f2=5,494505%,f3=7,058824%; A2,72,floatPV1,5triệu; K=0,15/2,72=5,514706%. Period commitments cùng K có thể nonzero PV riêng nhưng total0. Arithmetic average≈5,573332% bỏ discount weights. Không có guaranteed future fixing bằng f_i.|Forwards are4.166667%,5.494505%,7.058824%;A2.72,floatingPV1.5million andK5.514706%. Common-K commitments can each have nonzero PV while totaling0. The arithmetic mean≈5.573332% ignores discount weights. Forward rates are not guaranteed future fixings."
    },
    {
      "id": "d07-case-old",
      "los": [
        2
      ],
      "title": "Case 2 · CFO muốn sửa K vì rates đã tăng|Case2 · A CFO wants to reset K after rates rise",
      "facts": "Ngay sau reset/payment, old payer swap còn3annual periods, oldK5%,N10triệu. Current single curve D0,96/0,91/0,85; next floating coupon reset theo cùng curve. Không upfront/credit/fees. CFO muốn sửa K thành market par và nói gain140.000 đã nằm trong bank account.|Just after reset/payment, an old payer swap has three annual periods left,oldK5%,N10million and current one-curveDFs0.96/0.91/0.85; its next coupon has reset consistently with that curve. No upfront/credit/fees. The CFO wants to replaceK with market par and calls the140,000 gain bank cash.",
      "answer": "FloatPV=1,5triệu, fixedPV=10triệu×5%×2,72=1,36triệu,value+140.000; receiver−140.000. K5% vẫn contractual. Market par≈5,514706% dùng để so new contract, không rewrite K. Mark là PV còn lại; cash chỉ nhận theo settlement/close-out/collateral terms.|FloatingPV1.5million less fixedPV1.36million gives+140,000 to the payer and−140,000 to the receiver. ContractualK remains5%. The5.514706% market par rate prices a new contract; it does not rewriteK. The mark is remainingPV, with cash governed by settlement/close-out/collateral terms."
    },
    {
      "id": "d07-case-known",
      "los": [
        2
      ],
      "title": "Case 3 · Định giá giữa hai ngày reset|Case3 · Valuation between reset dates",
      "facts": "Simple reset-in-advance IRS,N1triệu USD; next known L4% áp fullα0,5; D_next0,99,D_final0,97. Còn2fixed coupons đềuα0,5,K5%; same single curve cho later floating period,no principal exchange. Analyst dùngN(1−D_final) làm floatPV.|A simple reset-in-advance IRS hasNUSD1million,next knownL4% on fullα0.5,D_next0.99,D_final0.97. Two fixed coupons remain,eachα0.5,K5%; later floating uses the same curve, with no principal exchange. An analyst usesN(1−D_final) as floatingPV.",
      "answer": "Known next couponPV=20.000×0,99=19.800; later floating couponPV=N(0,99−0,97)=20.000; total39.800. FixedPV=1triệu×5%×0,5×(0,99+0,97)=49.000. Payer−9.200. Shortcut30.000 bỏ9.800; không dùng remaining days thay fullα của known coupon.|The known next couponPV is20,000×0.99=19,800; later floatingPV isN(0.99−0.97)=20,000; total39,800. FixedPV is49,000 and payer value−9,200. The30,000 shortcut misses9,800. Do not substitute remaining days for the known coupon’s full accrual."
    },
    {
      "id": "d07-case-hedge",
      "los": [
        1
      ],
      "title": "Case 4 · Loan lãi thả nổi và asset lãi thả nổi|Case4 · A floating-rate loan and a floating-rate asset",
      "facts": "Borrower có loanN1triệu USD,L6%+spread1%,α0,5. Swap matched payK4%/receiveL. Riêng investor khác có asset cùngN,α nhậnL6% và receiveK4%/payL. Không fees, floors, basis hoặc tax.|A borrower owes onNUSD1million atL6% plus1% spread forα0.5 and uses a matched payK4%/receiveL swap. A separate investor receivesL6% on an asset of the same size/accrual and uses receiveK4%/payL. No fees,floors,basis or tax.",
      "answer": "Borrower loan35.000−swap receipt10.000=25.000, synthetic fixed5% all-in gồm spread. Investor asset30.000+swap−10.000=20.000, equivalent4% annualized. Hai người cần swap opposite direction; nếu canceled exposure thì residual swap vẫn tồn tại.|The borrower pays35,000 on the loan less10,000 swap receipt=25,000, or synthetic fixed5% including spread. The investor receives30,000 on the asset and pays10,000 on the swap, leaving20,000 or annualized4%. They need opposite directions; cancellation of an exposure leaves its swap outstanding."
    },
    {
      "id": "d07-case-commodity",
      "los": [
        1,
        2
      ],
      "title": "Case 5 · Nhà máy mua hàng theo hai quantities khác nhau|Case5 · A factory purchases different quantities on two dates",
      "facts": "Cash-settled commodity swap receive floating/pay fixed. Q100 và150 units,matching forward prices80 và84 USD/unit,DF0,97/0,93. Derive fair fixed price; rồi value old fixed81USD/unit. Bỏ credit/funding/basis.|A cash-settled commodity swap receives floating/pays fixed on100 and150 units. Matched forwards are80 and84USD/unit,DFs0.97/0.93. Derive the fair fixed price, then value an old fixed81USD/unit swap. Ignore credit/funding/basis.",
      "answer": "Discounted quantity denominator97+139,5=236,5units; floatingPV7.760+11.718=19.478USD; par82,359408USD/unit. Old value=100(80−81)0,97+150(84−81)0,93=−97+418,5=321,5USD. Arithmetic average82 không weighted đủ. Không thêmα interest vào physical quantities đã cho.|Discounted quantities total236.5units; floatingPV isUSD19,478, giving par82.359408USD/unit. Old value is−97+418.5=USD321.5. An arithmetic82 average misses the quantity/discount weights. Do not multiply the given physical quantities by an extra interest accrual."
    },
    {
      "id": "d07-case-other",
      "los": [
        1,
        2
      ],
      "title": "Case 6 · Hai proposal khác loại không dùng một công thức|Case6 · Two different proposals need different cash models",
      "facts": "ProposalA currency swap: receive-EUR legPV1,03triệu EUR,pay-USD legPV1,12triệu USD,spot1,10USD/EUR; PVs đã gồm mọi principal exchanges theo contract. ProposalB one-period equity swap:constantN1triệu USD,receive total return−8%,pay financing5% annualized,α0,5. Tính mỗi cái riêng.|ProposalA currency swap receives aEUR legPV1.03million and pays aUSD legPV1.12million at spot1.10USD/EUR; leg PVs already include all contractual principal exchanges. ProposalB is a one-period equity swap on constantNUSD1million,receiving total return−8% and paying annualized5% financing forα0.5. Calculate separately.",
      "answer": "A:valueUSD=1,03triệu×1,10−1,12triệu=+13.000; không cộng principal lần nữa. B:cash=1triệu(−0,08−0,05×0,5)=−105.000; downside không floor0,total return không nhânα lần nữa. Hai con số khác một cái currentPV,một cái period settlement; không cộng như cùng cash date nếu chưa đồng bộ thời điểm.|A hasUSD value+13,000; do not add principal again. B pays105,000; do not floor equity downside at0 or multiply its period total return byα again. One number is currentPV and the other a period settlement; do not combine them as same-date cash without aligning dates."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d07-q01",
      "question": "N1triệu,α0,5,L6%,K4%,matched IRS. Fixed payer net coupon USD?|N1million,α0.5,L6%,K4%,matched IRS. Fixed-payer net USD coupon?",
      "options": [
        "+10.000|+10,000",
        "−10.000|−10,000",
        "+1.010.000|+1,010,000"
      ],
      "correct": 0,
      "explanation": "Nα(L−K)=10.000, không principal.|Nα(L−K)=10,000, without principal.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q02",
      "question": "Swap flat K trên nonflat curve có nghĩa mọi period commitment riêng đều zero-value?|Does a flat-K swap on a nonflat curve mean every component commitment is individually zero-value?",
      "options": [
        "Không; tổng PV có thể0 dù components khác0|No; totalPV can be0 while components are nonzero",
        "Có luôn|Always yes",
        "Chỉ period cuối có giá trị|Only the final period has value"
      ],
      "correct": 0,
      "explanation": "Common K khác individually fair forwards f_i.|CommonK differs from individually fair forward ratesf_i.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d07-q03",
      "question": "D1=0,96,D2=0,91, annualα1, single curve. Forward rate năm1→2 tính theo%?|D1=0.96,D2=0.91,annualα1,one curve. Year1→2 forward rate in%?",
      "options": [
        "5,494505|5.494505",
        "5|5",
        "0,05|0.05"
      ],
      "correct": 0,
      "explanation": "(0,96/0,91−1)×100≈5,494505%.|(0.96/0.91−1)×100≈5.494505%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q04",
      "question": "Borrower loan1triệu,L6%+s1%,α0,5;matched swap payK4%/receiveL. Net interest cost USD?|A borrower owes1million atL6%+s1%,α0.5;matched swap paysK4%/receivesL. Net USD interest cost?",
      "options": [
        "25.000|25,000",
        "20.000|20,000",
        "35.000|35,000"
      ],
      "correct": 0,
      "explanation": "Loan35.000−swap receipt10.000=25.000.|Loan35,000−swap receipt10,000=25,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q05",
      "question": "Investor nhậnL6% trên asset1triệu,α0,5 và swap receiveK4%/payL. Net receipt USD?|An investor receivesL6% on a1million asset,α0.5,and swaps receiveK4%/payL. Net USD receipt?",
      "options": [
        "20.000|20,000",
        "40.000|40,000",
        "10.000|10,000"
      ],
      "correct": 0,
      "explanation": "Asset30.000+swap−10.000=20.000.|Asset30,000+swap−10,000=20,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q06",
      "question": "Vanilla same-currency IRS notional1triệu thường cung cấp principal loan1triệu cho borrower không?|Does a vanilla same-currency IRS on1million usually provide the borrower a1million principal loan?",
      "options": [
        "Không; underlying loan là separate contract|No; the underlying loan is separate",
        "Có lúc ký|Yes at inception",
        "Có khi payer nhận floating|Yes if the payer receives floating"
      ],
      "correct": 0,
      "explanation": "Notional là cơ sở interest calculation.|Notional is the interest calculation base.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d07-q07",
      "question": "Commodity swap Q100/150units,F80/84USD/unit,D0,97/0,93. Par fixed price USD/unit?|A commodity swap hasQ100/150units,F80/84USD/unit,D0.97/0.93. Par fixedUSD/unit?",
      "options": [
        "82,359408|82.359408",
        "82|82",
        "84|84"
      ],
      "correct": 0,
      "explanation": "19.478/236,5≈82,359408.|19,478/236.5≈82.359408.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q08",
      "question": "Currency swap receive-EUR PV1,03triệu,pay-USD PV1,12triệu,spot1,10USD/EUR,PVs đã gồm principal. USD value?|A currency swap has receiveEURPV1.03million,payUSDPV1.12million,spot1.10USD/EUR;PVs include principals. USD value?",
      "options": [
        "+13.000|+13,000",
        "−90.000|−90,000",
        "+113.000|+113,000"
      ],
      "correct": 0,
      "explanation": "1,03triệu×1,10−1,12triệu=13.000.|1.03million×1.10−1.12million=13,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q09",
      "question": "Equity receiver N1triệu,total return−8% cả kỳ,pay financing5% annualized,α0,5. Net USD cash?|An equity receiver hasN1million,period total return−8%,and pays5% annualized financing forα0.5. NetUSDcash?",
      "options": [
        "−105.000|−105,000",
        "−65.000|−65,000",
        "0|0"
      ],
      "correct": 0,
      "explanation": "−80.000−25.000=−105.000; total return đã cả kỳ.|−80,000−25,000=−105,000; total return already spans the period.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d07-q10",
      "question": "Loan trảL+s và swap payK/receiveL chỉ khóa benchmark. Chi phí nào có thể còn thay đổi?|A loan paysL+s and a swap paysK/receivesL,fixing the benchmark. What can still vary?",
      "options": [
        "Credit spread và funding/fees|Credit spread and funding/fees",
        "Contract K tự đổi hằng ngày|ContractualK automatically changes daily",
        "Không còn bất kỳ cost nào|No cost can remain"
      ],
      "correct": 0,
      "explanation": "Hedge reference không tự hedge mọi borrowing cost.|A reference hedge does not hedge every borrowing cost.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d07-q11",
      "question": "FRA advance settlement và swap coupon end-paid có thể so cash nominal trực tiếp không?|Can an advance-settled FRA and end-paid swap coupon be compared by nominal cash alone?",
      "options": [
        "Cần align dates bằng đúng funding/discount convention|Align dates using the appropriate funding/discount convention",
        "Có vì cùng notional|Yes because notional matches",
        "Có nếu K cùng số|Yes ifK matches numerically"
      ],
      "correct": 0,
      "explanation": "Cash dates là một phần của replication.|Cash dates are part of replication.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d07-q12",
      "question": "Currency swap legPV đã include principal. Khi đổi sang reporting currency nên làm gì?|Currency-swap legPVs already include principal. What should happen when converting to reporting currency?",
      "options": [
        "Convert từng leg nhất quán, không thêm principal lần nữa|Convert consistently without adding principal again",
        "Cancel principal khác currency theo numeric amount|Cancel different-currency principals numerically",
        "Cộng tất cả principal thêm lần nữa|Add all principals again"
      ],
      "correct": 0,
      "explanation": "Different currencies không cancel như matching domestic principals.|Different currencies do not cancel like matching domestic principals.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d07-q13",
      "question": "3 annual fixed coupons với D0,96/0,91/0,85. Annuity year-equivalent?|Three annual fixed coupons haveD0.96/0.91/0.85. Annuity in year-equivalent?",
      "options": [
        "2,72|2.72",
        "3|3",
        "0,15|0.15"
      ],
      "correct": 0,
      "explanation": "A=ΣαD=0,96+0,91+0,85.|A=ΣαD=0.96+0.91+0.85.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q14",
      "question": "Spot-start single-curve swap D_end0,85,A2,72. Par rate theo%?|Spot-start single-curve swapD_end0.85,A2.72. Par rate in%?",
      "options": [
        "5,514706|5.514706",
        "15|15",
        "5,573332|5.573332"
      ],
      "correct": 0,
      "explanation": "(1−0,85)/2,72×100≈5,514706%.|(1−0.85)/2.72×100≈5.514706%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q15",
      "question": "N10triệu,K5%,A2,72. Fixed couponPV USD, không principal?|N10million,K5%,A2.72. Fixed couponPV inUSD,excluding principal?",
      "options": [
        "1.360.000|1,360,000",
        "1.500.000|1,500,000",
        "11.360.000|11,360,000"
      ],
      "correct": 0,
      "explanation": "NKA=1.360.000.|NKA=1,360,000.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q16",
      "question": "Ngay reset theo single curve:old payerN10triệu,K5%,A2,72,floatPV1,5triệu. Current USD value?|At a consistent one-curve reset:old payerN10million,K5%,A2.72,floatingPV1.5million. Current USD value?",
      "options": [
        "+140.000|+140,000",
        "−140.000|−140,000",
        "0|0"
      ],
      "correct": 0,
      "explanation": "1,5triệu−1,36triệu=140.000.|1.5million−1.36million=140,000.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q17",
      "question": "Forward-start swap D_start0,99,D_end0,94,A0,955. Par rate theo%?|Forward-start swapD_start0.99,D_end0.94,A0.955. Par rate in%?",
      "options": [
        "5,235602|5.235602",
        "6,282723|6.282723",
        "5|5"
      ],
      "correct": 0,
      "explanation": "D_start−D_end=0,05, không1−D_end=0,06.|D_start−D_end=0.05,not1−D_end=0.06.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q18",
      "question": "Spot-start single-curve irregularα0,25/0,5/0,25,D0,99/0,97/0,955. Par rate theo%?|Spot-start single-curve irregularα0.25/0.5/0.25,D0.99/0.97/0.955. Par rate in%?",
      "options": [
        "4,633205|4.633205",
        "1,543302|1.543302",
        "4,5|4.5"
      ],
      "correct": 0,
      "explanation": "A0,97125;0,045/A×100≈4,633205%.|A0.97125;0.045/A×100≈4.633205%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q19",
      "question": "Between resets simple floater:N1triệu,knownL4%,fullα_next0,5,D_next0,99,D_end0,97,one curve. Floating couponPV USD?|Between resets on a simple floater:N1million,knownL4%,fullα_next0.5,D_next0.99,D_end0.97,one curve. Floating couponPV inUSD?",
      "options": [
        "39.800|39,800",
        "30.000|30,000",
        "19.800|19,800"
      ],
      "correct": 0,
      "explanation": "N[(1+0,04×0,5)0,99−0,97]=39.800.|N[(1+0.04×0.5)0.99−0.97]=39,800.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q20",
      "question": "Old payer swap:floatPV39.800USD,N1triệu,K5%,2remaining fixedα0,5,DF0,99/0,97. Value USD?|Old payer swap:floatingPV39,800USD,N1million,K5%,two remaining fixedα0.5,DF0.99/0.97. Value inUSD?",
      "options": [
        "−9.200|−9,200",
        "+9.200|+9,200",
        "−19.000|−19,000"
      ],
      "correct": 0,
      "explanation": "FixedPV49.000;39.800−49.000=−9.200.|FixedPV49,000;39,800−49,000=−9,200.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q21",
      "question": "Cash due receipt10.000 ngay hôm nay,post-payment remainingPV5.000; market inputs không đổi. Pre-payment value USD?|Cash receipt10,000 is due now;post-payment remainingPV5,000,unchanged market inputs. Pre-payment value inUSD?",
      "options": [
        "15.000|15,000",
        "5.000|5,000",
        "−5.000|−5,000"
      ],
      "correct": 0,
      "explanation": "Due cash+remainingPV, cash chỉ đếm một lần.|Due cash plus remainingPV; count the cash once.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q22",
      "question": "Old commodity receive-float/pay-fixedK81USD/unit,Q100/150,F80/84,D0,97/0,93. Current USD value?|Old commodity receive-float/pay-fixedK81USD/unit,Q100/150,F80/84,D0.97/0.93. CurrentUSDvalue?",
      "options": [
        "+321,50|+321.50",
        "+250|+250",
        "−321,50|−321.50"
      ],
      "correct": 0,
      "explanation": "−97+418,5=321,5.|−97+418.5=321.5.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d07-q23",
      "question": "Market par đổi nhưng old swap chưa amendment. K_old có tự đổi không?|Market par changes but the old swap has no amendment. DoesK_old automatically change?",
      "options": [
        "Không; mark đổi theo remaining cash và curve|No; the mark changes with remaining cash and curves",
        "Có bằng K_new|Yes, toK_new",
        "Có bằng next floating fixing|Yes, to the next floating fixing"
      ],
      "correct": 0,
      "explanation": "Price của new swap khác contractual quote của old swap.|A new swap price differs from the old swap’s contractual quote.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d07-q24",
      "question": "Known next fixing đã xảy ra, projection curve khác discount curve. Dùng N(1−D_end) cho floatPV có luôn đúng?|The next fixing is known and projection differs from discounting. IsN(1−D_end) always valid for floatingPV?",
      "options": [
        "Không; tính known coupon và later projected coupons đúng curves|No; value the known and later projected coupons with appropriate curves",
        "Có nếu N không đổi|Yes ifN is constant",
        "Có nếu có collateral|Yes if collateral exists"
      ],
      "correct": 0,
      "explanation": "Telescoping shortcut có conditions, collateral không tự làm curves trùng.|The shortcut has conditions; collateral does not automatically equate curves.",
      "type": "application"
    }
  ],
  "recall": "Dựng hai leg từ schedule, suy par K rồi value old K. Tại sao floating PV giữa resets không tự bằng N(1−D_end), và tại sao currency principal không cancel như IRS?|Build both legs from the schedule, derive parK and value oldK. Why is between-reset floatingPV not automaticallyN(1−D_end), and why do currency principals not cancel like an IRS?",
  "recallAnswer": "Par K=PVfloat/(NA), old payer=PVfloat−NK_oldA. Giữa resets next coupon đã fixed cho full accrual; dùng known coupon và later projections. Currency legs cần own-currency PV, spot conversion và contractual principal đúng một lần.|ParK=PVfloat/(NA), old payer=PVfloat−NK_oldA. Between resets the next coupon is fixed for its full accrual; use that known coupon and later projections. Currency legs need own-currency PVs, spot conversion and contractual principals counted once."
});})();
