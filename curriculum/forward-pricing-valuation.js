/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "forward-pricing-valuation",
  "batch": 73,
  "pdfPage": 24,
  "moduleTitle": "Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities",
  "title": "Định giá forward trong suốt vòng đời và lãi suất kỳ hạn|Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities",
  "lead": "Giữ delivery price K cũ cố định, định giá quyền/nghĩa vụ hôm nay bằng remaining cash flows. Dùng discount factor để tách price, value, FXquoting và FRA rate/settlement.|Keep the old delivery price K fixed and value today’s obligations using remaining cash flows. Discount factors separate prices, values, FX quotes and FRA rates/settlement.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-valuation-forward-contracts-underlying-varying-maturities"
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
      "Danske Bank · historical2018 contractual FRA mechanics,not current benchmark rules",
      "https://danskebank.no/-/media/pdf/danske-bank/no/finansielle-instrumenter/forward-rate-agreement--fra--en.pdf?hash=EEC60CE5F7B964B01C645E784EEFAE54&rev=d9eca085b74b47f9b4977a7264b1a5da"
    ],
    [
      "BIS · covered parity and cross-currency basis",
      "https://www.bis.org/publ/qtrpdf/r_qt1609e.htm"
    ]
  ],
  "outcomes": [
    "Giải thích forward price và contractvalue tại inception, giữa kỳ và expiry.|Explain forward prices and contract values at inception, during the contract and at expiry.",
    "Suy ra impliedforwardrates từ term structure và giải thích ứng dụng FRAs.|Derive implied forward rates from the term structure and explain FRA uses."
  ],
  "losLinks": [
    [
      [
        "d05-old-k",
        "d05-new-f",
        "d05-mtm",
        "d05-remaining",
        "d05-income",
        "d05-dirty",
        "d05-cip",
        "d05-fx-basis"
      ],
      [
        "d05-value-quote",
        "d05-value-spot",
        "d05-value-carry",
        "d05-expiry",
        "d05-bond-dirty",
        "d05-fx-fair",
        "d05-fx-value"
      ]
    ],
    [
      [
        "d05-term",
        "d05-implied",
        "d05-fra",
        "d05-accrual",
        "d05-fixing",
        "d05-advance",
        "d05-borrowhedge",
        "d05-curves"
      ],
      [
        "d05-simple-forward",
        "d05-effective-forward",
        "d05-fra-advance",
        "d05-fra-end"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d05-clock",
      "title": "1. Ba ký hiệu: K cũ, F mới và v hôm nay|1. Old K, new F and today’s valuev",
      "text": "K là delivery price đã ký cho maturity T; trừ amendment, không reset theo thị trường. F_t(T) là fair delivery price của một forwardmới ký tại t cho cùng underlying/date; v_t là marketvalue của hợp đồng cũ. Fair no-upfront inception cóK=F_0(T), v_0=0; off-market K có thể cần upfrontvalue khác 0. Khi marketđổi, F_t đổi vàv_t đổi trong khi K giữ nguyên. Long 100 units, K 105, new F 110, remaining DF 0,96 cóvalue 100 × 0,96 × 5=480, không 500. Đây không cash được nhận ngay trừ khi terminate/settle/collateral terms cho phép. Nếu sau đóS_T 103, terminal payoff 100 ×(103−105)=−200 dù markgiữa kỳ từng dương. Phải ghi date và quantity trước mọi con số.|K is the delivery price fixed for T unless amended. F_t(T) is the fair price of a new contract today for the same underlying/date; v_t is the old contract’s current value. Fair no-upfront inception has K=F_0(T), v_0=0; off-market terms can require upfront value. Market changes move F_t andv_t while K stays fixed. Long 100 units, K 105, new F 110 and remaining DF 0.96 gives 480, not 500. A positive mark is not immediate cash unless close-out, settlement or collateral terms permit it. If S_Tlater 103, terminal payoff is−200 despite an earlier positive mark. Date and size every number."
    },
    {
      "los": [
        1
      ],
      "id": "d05-offset",
      "title": "2. Offset cùng deliverydate để hiểu công thức value|2. Offset the same delivery date to understand value",
      "text": "Bạn đang longold forward K. Ký một fair shortnew forward tại F_t(T) cho cùng Q vàT, không upfront. Tạidelivery, hai nghĩa vụ underlying bù nhau; netcash Q(F_t−K) tại T trong modelperforming/matchedterms. Vì là cash tại T, discount vềt bằng D(t, T) để rav_t=QD(t, T)(F_t−K). Longold cóFnew>K thì positive; shortold ngượcdấu. Nếuoffsetcounterparty khác nhau, legalnetting không tự xảyra và counterparty/margin cash cần phân tích riêng. Discount chỉremaining T−t, khôngoriginal T. Nếu Fnew đã tính carry, đừng trừdividends/storage lần nữa. Close-out bid/ask, credit, collateral và funding adjustments có thể làm executablevalue khác frictionlessmodel.|An old long at K can be offset by a fair new short at F_t(T), same Q and T, no upfront. Matching deliveries cancel and leave Q(F_t−K) cash at T under performance assumptions. Discount that cash back tot: v_t=QD(t, T)(F_t−K). The old long gains value when new F exceeds K; the old short reverses sign. Different counterparties do not automatically legally net, and margin/credit remain. Discount only the remaining period, not the original tenor. If new F already includes carry, do not subtract income/storage again. Executable close-out values may differ after bid–ask, credit, collateral and funding adjustments."
    },
    {
      "los": [
        1
      ],
      "id": "d05-noincome",
      "title": "3. No-income underlying: spot trừ PV của K|3. No-income underlying: spot minus PV of K",
      "text": "Với assetkhôngincome/costs, F_t=S_t/D(t, T), nênvlong=Q[S_t−KD(t, T)]. Spotcurrent không phải S_0 ban đầu; rate/curve hiện tại cho remaining period không phải rate banđầu trừ khi được giữ. Ví dụold K 105, t 0,5 year, S_t 108, T 1 year, remainingannual-effectiver 4%: D≈0,980580676, Fnew≈110,138821, v≈5,039029 mỗiunit. Directmethod 108−105 D và new forwardmethod D(Fnew−105) phải khớp. Không dùng 108−105=3 vìK trả sau 6 tháng, chưa cùngdate. At T, D=1, F_T=S_T nên formula vềS_T−K. Nếu rateâm, DFcó thể>1 vàvalue vẫn dùng sameequation.|For a no-income/cost asset, F_t=S_t/D(t, T), so the old long is Q[S_t−KD(t, T)]. Use current spot and current remaining-period discounting, not inception values unless explicitly unchanged. With old K 105, currenttime 0.5 year, spot 108, expiry 1 year and remaining annual-effective 4%, D≈0.980580676, new F≈110.138821 and value≈5.039029 per unit. Direct and new-forward methods must agree.108−105=3 incorrectly compares current spot with a payment six months away. At expiry, D=1 and F_T=S_T, so value becomes S_T−K. Negative rates do not invalidate the equation when discount factors remain coherent."
    },
    {
      "los": [
        1
      ],
      "id": "d05-carry",
      "title": "4. Chỉ còn lại income/costs sau ngày định giá|4. Include only remaining income and costs",
      "text": "Giữa kỳ, tính prepaid deliverycost tại t bằng current S_t+PV_t(remaining costs)−PV_t(remaining income), rồi trừK D(t, T). Dividendsđã nhận trước t không được trừlại; ex-dividendspot đã phản ánh tácđộng mấtdividend tùy marketpath. Nếu quote F_t đầy đủcarry sẵn, dùng DF(F_t−K)trực tiếp. Một deliverablebond có full/dirty spot gồm accruedinterest; coupon trả trướcdelivery làm giảm prepaidcost, nhưng coupon saudelivery nằm trong deliverablebondvalue. Nếu forward quote làclean, đổi tới agreedfullsettlement gồm AI_T trước compare với dirty forward. Casefull spot 102, PVpre-deliverycoupon 1,95, DF 0,98 chofairdirty 102,091837; known AI_T 0,5 chofairclean 101,591837. Không trừ accruedinterest như couponcash thêm lần nữa.|At an interim date, use current spot plus PVremaining costs minus PVremaining income, then subtract KD(t, T). Do not subtract dividends already received beforet again. Ex-dividend spot already reflects the lost entitlement alongside other price moves. Use DF(F_t−K) directly if new F already incorporates carry. A deliverable bond’s full/dirty spot includes accrued interest; pre-delivery coupons reduce prepaid cost, while later coupons remain inside the delivered bond. Convert clean forward quotes to the specified full settlement including AI_T before comparison. Fullspot 102, PVpre-delivery coupon 1.95 and DF 0.98 give fairdirty 102.091837; known AI_T 0.5 gives clean 101.591837. Accrued interest is not another coupon cash deduction."
    },
    {
      "los": [
        1
      ],
      "id": "d05-fx",
      "title": "5. FX forward: xác định domestic/foreign trước|5. FX forwards: define domestic and foreign first",
      "text": "Quote S là domestic currency cho 1 foreign unit. Holdingforeign currency nhận foreign interestr_f, soforeign currency giống asset có income; domesticfunding dùngr_d. Trong covered single-curve illustration, F=S D_f(t, T)/D_d(t, T). Với annual-effectiveflat rates, Tnăm: F=S(1+r_d)^T/(1+r_f)^T; với simple quotes dùng cácaccrualfractions phù hợp từngcurrency. Longforeign Q tại K códomesticvalue Q[S_t D_f−K D_d], không Q[S_t−K D_d] vì bỏforeign interest. Case S 1,2 USD/EUR, r USD 5%, r EUR 2%, remaining 1 year, F 1,235294 USD/EUR. Old K 1,21, long 1 triệu EUR, value 24.089,635854 USD. Quoteđảo EUR/USD thì tỷ lệinterestrate/discount factors phải đảo theo định nghĩa. Không suy foreign currency premium là forecastcurrencyappreciation.|Let S mean domestic currency per foreign unit. Foreign currency earns its own interest, so domestic financing and foreign income both matter. In a covered single-curve illustration, F=S D_f(t, T)/D_d(t, T). Flat annual-effective rates give S(1+r_d)^T/(1+r_f)^T; simple quotes require each currency’s accrual convention. Long Q foreign at K has domesticvalue Q[S_t D_f−KD_d], not Q[S_t−KD_d]. At S 1.2 USD/EUR, USD 5%, EUR 2% and one remaining year, F=1.235294 USD/EUR. An old K 1.21 on 1 million EUR has value 24,089.635854 USD. Inverting to EUR/USD requires consistent inversion of rates/discount-factor roles. A forward currency premium is not a guaranteed appreciation forecast."
    },
    {
      "los": [
        1
      ],
      "id": "d05-fx-rep",
      "title": "6. FX replication và giới hạn của simple CIP|6. FX replication and limits of simple CIP",
      "text": "Để cóQforeign tại T, mua QD_f foreignhômnay, để foreign deposit tăngđến Q; domestic cash cost là S_t QD_f. Để trảQKdomestic tại T, vay QKD_d hômnay. Differenceđúng bằngold longvalue. Replication cần deposits/borrowing và currencyexchanges thực hiệnđược với matched credit, collateral vàsettlement. Cross-currencybasis, funding constraints, bid–ask vàinstitutionalbalance-sheetcost có thể khiến naïverate ratio không khớp quotesngoàiđời. Bài dùng covered idealized case để học mechanism, không tuyên bố mọi observeddeviation là arbitrage hoặc rate nào cũngthayđược. Dùngcurrentforward quote đã chứa marketbasis đểold contractvaluation dưới appropriate discounting, còn funding/credit adjustments là bước riêng.|To receive Q foreign at T, buy QD_f foreign now and deposit it to grow to Q; domestic cost is S_t QD_f. Borrow QKD_d domestic now to owe QK at T. The difference is the old long’s value. This requires executable deposits, borrowing and FX with matching credit, collateral and settlement. Cross-currency basis, funding constraints, bid–ask and balance-sheet costs can separate actual quotes from a naive rate ratio. This is an idealized covered illustration, not a claim that every observed deviation is arbitrage. A current forward quote can incorporate market basis; value old contracts with appropriate discounting and separate credit/funding adjustments."
    },
    {
      "los": [
        2
      ],
      "id": "d05-term",
      "title": "7. Underlying có term structure: rates cho nhiều maturity|7. Term-structured underlyings: rates across maturities",
      "text": "Lãi suất 6 tháng và 12 tháng là hai maturitykhác, không phải cùngunderlyinggiá như mộtstockđơn. Discountfactors D(0, T_1), D(0, T_2) cho phép tách mộtfutureinvestment period[T_1, T_2]. Tại 0, mua/shortzero-couponclaims đúng số tiền đểnetcash 0 vàtạo loan advance tại T_1, repayment tại T_2. Giáforwardrate là break-even roll rate của mô hình, khôngphysicalforecast chắc chắn của fixing. Với single curve, D 01=0,98, D 02=0,95, α 0,5:1+fα=D 01/D 02, nên f≈6,315789% simple annualized. Không lấyzero rate 12 tháng trừzero rate 6 tháng, hoặc lấy D 01−D 02 trực tiếp làmrate. Chỉ sốα là forward periodday count, khôngthời gianfromtodayto T_2.|Six- and twelve-month rates refer to distinct maturities rather than one stock price. Discount factors D(0, T_1) and D(0, T_2) isolate a future investment period[T_1, T_2]. Appropriate long/short zero-coupon claims can create a loan advance at T_1 and repayment at T_2 with zero initial net cost. The implied forward is a model break-even rollover rate, not a certain physical forecast. In a single curve, D 01=0.98, D 02=0.95 andα 0.5 imply 1+fα=D 01/D 02, so simple annualizedf≈6.315789%. Subtracting zero rates or discount factors does not compute this rate.α is the forward period’s day-count fraction, not time from today to T_2."
    },
    {
      "los": [
        2
      ],
      "id": "d05-simple",
      "title": "8. Từ simple zero quotes tới forward simple rate|8. From simple zero quotes to a simple forward rate",
      "text": "Giảsimple annualizedzeroquotez 1=4% đến 6 tháng, z 2=5% đến 1 năm. D 01=1/(1+0,04 × 0,5)=1/1,02; D 02=1/1,05. Forwardperiod 0,5 năm chof=[1,05/1,02−1]/0,5=5,882353%. Cảzero rates đều đãannualized, nhưng accumulation theo từng maturity cần timefractionsriêng. Nếu input làannual-effectivez thay vìsimple, DF=(1+z)^−T và annual-effectiveforward có thể đượcquotedkhác simple FRAf. TừDF 1 year=1/1,04 vàDF 2 year=1/(1,05)^2,1-year annual-effectiveforward≈6,009615%, không 5%−4%=1%. Cùng discount factor ratio có thể biểu diễn với differentcompounding; labels quyết định cách annualize.|With simple annualized zero quotes 4% to six months and 5% to one year, D 01=1/1.02 and D 02=1/1.05. Over the half-year forward period, f=[1.05/1.02−1]/0.5=5.882353%. Annualized zero quotes still need their own maturity fractions for accumulation. Annual-effective zero inputs instead require D=(1+z)^−T; annual-effective forward quotes differ from simple FRA rates. With D 1=1/1.04 and D 2=1/(1.05)^2, the one-year annual-effective forward is 6.009615%, not the zero-rate difference 1%. One discount-factor ratio supports several compounding representations; labels determine annualization."
    },
    {
      "los": [
        2
      ],
      "id": "d05-fra",
      "title": "9. FRA: mua bảo vệ benchmark borrowing rate|9. FRAs: protect a future borrowing benchmark",
      "text": "FRA quy định fixed K cho notional N trên future period T_1→T_2. Bài đứng phía pay fixed/receive floating, còn gọi long FRA theo conventionđãnêu: benefit khi actual fixing L>K. Không có principal N được cho vay qua chính FRA; loan riêng mới tạo principal advance. 3 × 9 nghĩa startmonth 3, endmonth 9, tenor 6 tháng; α theo actual day count không tựmọi 6 tháng=0,5 trừcaseassumption. Fairinception K bằng impliedforwardf dưới matchedmodel. L được biết trước hoặc tại T_1; fixingdate theo contract, có thể sớm hơn settlement. Contract thường advance-settle cashdifference đãdiscount cho accrual period. Không nhầmstartdate T_1 vớienddate T_2 hoặc interimsignedvalue vớigrossnotional.|An FRA fixes K on notional N for a future period T_1→T_2. We use the pay-fixed/receive-floating side, called long FRA under the stated convention; it benefits when the actual fixing L exceeds K. The FRA itself does not lend principal N; a separate loan supplies funding.3 × 9 starts in month 3 and ends in month 9, a six-month tenor; α follows the contract’s day count, not automatically 0.5 except by case assumption. Fair inception K equals the implied forward under matching assumptions. The period rate L is known by T_1; the contract’s fixing date can precede settlement. Conventional advance settlement pays the discounted interest difference then. Distinguish start/end dates, current signed value and notional."
    },
    {
      "los": [
        2
      ],
      "id": "d05-settle",
      "title": "10. Advance settlement: discount bằng actual fixing|10. Advance settlement: discount at the actual fixing",
      "text": "Trong traditional single-periodsimple FRA case, cuối accrual period chênh lệchinterest cho pay fixed làNα(L−K). Nếu settle ngay T_1, CF_T 1=Nα(L−K)/(1+Lα), giả 1+Lα>0 và đúngsettlementconvention. N 1 triệu, α 0,5, K 4%, L 6%: end-equivalent 10.000, advance 9.708,737864. Reinvestreceipt ởL 6% đúngperiod thìgrowđến 10.000 tại T_2; không được cộngcảhai thànhhai receipts. L 2% choadvancepayment 9.900,990099; shortsideđổi sign. Dùng K trong denominator tạo sốsai; dùngfull T_2 tenor từnowcũngsai vìchỉdiscount T_1→T_2. Actualproducts có conventionskhác và fees/collateral không includedtrongcase.|For a conventional simple single-period FRA, the pay-fixed end-period interest difference is Nα(L−K). Advance settlement at T_1 is Nα(L−K)/(1+Lα), assuming 1+Lα>0 and this contractual convention. N 1 million, α 0.5, K 4%, L 6% gives end-equivalent 10,000 and advance 9,708.737864. Investing that receipt at the same 6% over the period produces 10,000 at T_2; these are not two separate receipts. At L 2%, the advance payment is 9,900.990099; the opposite side reverses sign. Do not use K in the denominator or discount over the entire original tenor. Actual product conventions, fees and collateral can differ."
    },
    {
      "los": [
        2
      ],
      "id": "d05-borrow",
      "title": "11. FRA cộng loan: điều kiện để khóa benchmark|11. FRA plus a loan: conditions for fixing the benchmark",
      "text": "Borrowerloanseparate N 1 triệu tại L, periodα 0,5, no spread/fees vàmatchedfixing. Với L 6%, loan interest 30.000; FRA receipt 9.708,737864 tại T_1 đượcinvest ởsame L đến T_2 thành 10.000; netinterest 20.000=NKα. Với L 2%, loan interest 10.000; FRAadvancepayment 9.900,990099 nếu fundedởsame Lcost 10.000 tại T_2; combined 20.000. Identity cần reinvestment/funding assumption, exactdates/notional/index vàperformance; không tự all-inborrowingcost 4% nếu còn credit spread, basis, fees hoặc marginfunding. Nếu actual borrowingbịhủy, FRA đứngriêng thànhrate exposure. Học hedge bằng combined cash dates, không chỉ nói ratescao FRAcóprofit là đủ.|Take a separate 1-million loan at L forα 0.5, without spreads/fees and with matching fixing. At L 6%, loan interest 30,000 is offset by a 9,708.737864 advance FRA receipt invested at the same L to 10,000 at T_2, leaving 20,000=NKα. At L 2%, loan interest 10,000 plus a 9,900.990099 advance FRA payment funded at the same L costs another 10,000 at T_2, again 20,000. This requires matched funding/reinvestment, dates, notional, index and performance. It does not fix all-in borrowing costs when credit spreads, basis, fees or margin funding remain. A canceled loan leaves a standalone rate position."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d05-limit",
      "title": "12. Pricing model và điều kiện thực thi phải tách rõ|12. Separate model prices from execution conditions",
      "text": "Các bài dùng performingcontracts, single curvediscounting và marketcash flows đãchỉrõ để xây intuition. Marketthực có discountcurve theo collateral, projectioncurve của referenceindex, counterparty valuation adjustments, bid–ask và funding costs. Không lấy DF curvekhôngsameconvention rồi gọi mismatch là arbitrage. So sánh reportedmodel value với achievablecloseout, legalnetting, cash margin và realexposure; kiểmtra ratefixing đãxảyra chưa và incomeđãpaidchưa. Bài tậpcuối: old longpositive hômnay nhưng business cần sellasset sớm hơn T, liệu hedgecòn đúng? Cần đánh giá maturitymismatch và closeoutvalue, không dùng maturitypayoff như tiền có sẵn hômnay. Các ví dụđịnhlượng là phầnluyệnthêm cho LOS giải thích, chưa là fullmulti-curvederivativesmodel.|These lessons use performing contracts, explicit cash flows and single-curve discounting to build intuition. Real markets can use collateral-dependent discounting, separate index projection curves, counterparty adjustments, bid–ask and funding costs. A mismatch from inconsistent curves is not automatically arbitrage. Compare model values with achievable close-out, netting, margin and actual exposure; check whether rates have fixed and income has paid. If the business sells its asset before T, a previously positive old forward may still leave maturity mismatch. Maturity payoff is not cash available today. Quantitative exercises support explanatory LOS rather than constitute a complete multi-curve derivatives model."
    }
  ],
  "concepts": [
    {
      "id": "d05-old-k",
      "title": "Giá giao nhận đã khóa|Old delivery price",
      "preview": "K cũ giữ nguyên trừ khi amendment.|Old K remains fixed unless amended.",
      "text": "Khác fair price của contractmới và khác marketvalue của old contract.|Different from a new contract’s fair price and the old contract’s market value.",
      "example": "Old K 105, new F 110 không reset K thành 110.|Old K 105, new F 110 does not reset K to 110.",
      "aliases": [
        "old delivery price",
        "delivery price"
      ],
      "related": [
        "d05-new-f",
        "d05-mtm"
      ]
    },
    {
      "id": "d05-new-f",
      "title": "Giá forward mới cho cùng đáo hạn|Current forward quote",
      "preview": "F_t(T) áp contractmới, không old K.|F_t(T) is for a new contract, not old K.",
      "text": "Match underlying, deliverydate và quoteconvention. Đãincludecarry thì không adjustcarry lần nữa.|Match underlying, delivery date and quotation; do not adjust carry again if already included.",
      "example": "New F 110, old K 105, DF 0,96=>value 4,8/unit.|New F 110, old K 105, DF 0.96=>value 4.8/unit.",
      "aliases": [
        "current forward quote",
        "new forward price"
      ],
      "related": []
    },
    {
      "id": "d05-mtm",
      "title": "Giá trị thị trường giữa kỳ|Mark-to-market value",
      "preview": "Presentvalue của rights/obligations còn lại.|Present value of remaining rights/obligations.",
      "text": "Positivevalue không tự cashavailable nếu chưa closeout/settle/collateral transfer.|Positive value is not automatically available cash absent close-out, settlement or collateral transfer.",
      "example": "Long 100 units value 480 khác terminal fixed spread 500.|A 100-unit mark 480 differs from a terminal fixed spread 500.",
      "aliases": [
        "mark-to-market",
        "MTM",
        "interim value"
      ],
      "related": [
        "d05-remaining",
        "d05-income",
        "d05-dirty"
      ]
    },
    {
      "id": "d05-remaining",
      "title": "Thời hạn còn lại|Remaining tenor",
      "preview": "T−t chứ không original T.|T−t rather than original T.",
      "text": "Dùng current curve cho remaining cash. Match ngày và annualization.|Use current curves for remaining cash; match dates and annualization.",
      "example": "Contract 1 year tại halfway chỉ còn 0,5 year.|A one-year contract halfway through has 0.5 year remaining.",
      "aliases": [
        "remaining tenor",
        "remaining period"
      ],
      "related": []
    },
    {
      "id": "d05-income",
      "title": "Thu nhập còn lại sau ngày định giá|Remaining income",
      "preview": "Chỉ cashholder sẽ nhận từt đến T.|Only holder cash fromt to T.",
      "text": "Incomeđãpaid không deductlại; new F carry-adjusted không chỉnh lần hai.|Do not rededuct paid income or adjust an already carry-inclusive new F twice.",
      "example": "Coupontrướcdelivery trừPV khi dùngdirty spot.|Pre-delivery coupons reduce PV when using dirty spot.",
      "aliases": [
        "remaining income",
        "pre-delivery coupon"
      ],
      "related": []
    },
    {
      "id": "d05-dirty",
      "title": "Giá giao nhận bond full/dirty|Full/dirty forward price",
      "preview": "Settlementprice gồm agreed accruedinterest.|Settlement price including agreed accrued interest.",
      "text": "Cleanquote+AI_T=fullquote theo case. Accrual không same couponcash.|Case clean quote plus AI_T equals full quote; accrual is not the same as coupon cash.",
      "example": "Dirty 102,091837−AI 0,5=clean 101,591837.|Dirty 102.091837−AI 0.5=clean 101.591837.",
      "aliases": [
        "dirty forward",
        "full forward price",
        "clean forward"
      ],
      "related": []
    },
    {
      "id": "d05-cip",
      "title": "Quan hệ lãi suất có phòng hộ|Covered interest parity",
      "preview": "FXforward theo currencies và funding conditions.|FX forwards link currencies under funding conditions.",
      "text": "S domestic/foreign cho F=S×DFf/DFd trong covered idealized case. Actualbasis và constraints cần riêng.|For domestic/foreign S, F=S×DFf/DFd in the ideal covered case; actual basis/constraints require analysis.",
      "example": "S 1,2 USD/EUR,5%USD,2%EUR=>F 1,235294 oneyear.|S 1.2 USD/EUR,5%USD,2%EUR=>one-year F 1.235294.",
      "aliases": [
        "covered interest parity",
        "CIP"
      ],
      "related": [
        "d05-fx-basis",
        "d05-curves"
      ]
    },
    {
      "id": "d05-fx-basis",
      "title": "Basis và funding của FX|Cross-currency basis",
      "preview": "Marketquotes có thể khác naïve rate-ratio model.|Market quotes can differ from a naive rate-ratio model.",
      "text": "Không tự arbitrage: credit/collateral/funding/constraints và actualexecution cần kiểm tra.|Not automatic arbitrage; inspect credit, collateral, funding, constraints and execution.",
      "example": "Dùngquotedmarketforward cho old contract có thể capturebasis trong quote.|Using a market forward to value an old contract can capture quoted basis.",
      "aliases": [
        "cross-currency basis"
      ],
      "related": []
    },
    {
      "id": "d05-term",
      "title": "Cấu trúc kỳ hạn|Term structure",
      "preview": "Prices/rates/DF theo maturities.|Prices/rates/discount factors across maturities.",
      "text": "Không dùng mộtzero rate cho mọidate trừ flat curveassumption.|Do not use one zero rate at every date without a flat-curve assumption.",
      "example": "D 01=0,98, D 02=0,95 cho fperiodriêng.|D 01=0.98, D 02=0.95 imply a separate period forward.",
      "aliases": [
        "term structure"
      ],
      "related": []
    },
    {
      "id": "d05-implied",
      "title": "Lãi suất kỳ hạn hàm ý|Implied forward rate",
      "preview": "Break-evenrate của future period từDFs.|Break-even future-period rate from discount factors.",
      "text": "Forwardrate khác actual fixing/expectedphysicalrate. Simple hayeffective phải label.|Different from actual fixings/physical expectations; label simple versus effective rates.",
      "example": "(0,98/0,95−1)/0,5=6,315789%.|(0.98/0.95−1)/0.5=6.315789%.",
      "aliases": [
        "implied forward rate",
        "forward rate"
      ],
      "related": [
        "d05-term",
        "d05-fra",
        "d05-accrual"
      ]
    },
    {
      "id": "d05-fra",
      "title": "Thỏa thuận lãi suất kỳ hạn|Forward rate agreement",
      "preview": "Fix benchmarkrate cho notional future period.|Fixes a benchmark rate on a notional future period.",
      "text": "Không tựloan principal. Bài pay fixed/receive floating benefits rising L; opposite sideđổi sign.|Does not itself lend principal; our fixed-payer benefits from rising L and the opposite side reverses sign.",
      "example": "3 × 9 coversmonth 3 tomonth 9.|3 × 9 covers months 3 to 9.",
      "aliases": [
        "forward rate agreement",
        "FRA"
      ],
      "related": [
        "d05-fixing",
        "d05-advance",
        "d05-borrowhedge"
      ]
    },
    {
      "id": "d05-accrual",
      "title": "Tỷ phần năm của accrual period|Accrual year fraction",
      "preview": "α theo day count của rate period.|α follows the rate period’s day count.",
      "text": "Khác thời gian đếnfixing hoặc totaltenor;6 tháng không alwaysα 0,5.|Different from time to fixing or total tenor; six months does not universally mean 0.5.",
      "example": "Case 3 × 9 giảα 0,5 cho sixmonths.|The 3 × 9 case assumesα 0.5 for six months.",
      "aliases": [
        "accrual year fraction",
        "accrual fraction"
      ],
      "related": []
    },
    {
      "id": "d05-fixing",
      "title": "Lãi suất tham chiếu được xác định|Rate fixing",
      "preview": "Actualreference L cho periodtheocontract.|Actual reference L for the contractual period.",
      "text": "Khác fixed K và current impliedf trướcfixing.|Different from fixed K and a pre-fixing implied forwardf.",
      "example": "Atstart L 6% enters settlementdenominator 1+Lα.|Start-date L 6% enters settlement denominator 1+Lα.",
      "aliases": [
        "rate fixing",
        "fixing"
      ],
      "related": []
    },
    {
      "id": "d05-advance",
      "title": "Thanh toán FRA đầu kỳ|Advance FRA settlement",
      "preview": "Interestdifference đượcdiscount từend vềstart.|Interest difference discounted from end to start.",
      "text": "Conventionalcase uses 1+Lα, not 1+Kα. Không cộngreceipt và future equivalent như hai cash flows.|The conventional case uses 1+Lα, not 1+Kα; do not count receipt and its future equivalent twice.",
      "example": "10.000 end-equivalent/1,03=9.708,737864 start.|End-equivalent 10,000/1.03=9,708.737864 at start.",
      "aliases": [
        "advance settlement",
        "advance FRA settlement"
      ],
      "related": [
        "d05-accrual",
        "d05-fixing",
        "d05-borrowhedge"
      ]
    },
    {
      "id": "d05-borrowhedge",
      "title": "Hedge benchmark bằng FRA|FRA borrowing hedge",
      "preview": "Loan riêng cộng matched FRAcash.|A separate loan plus matching FRA cash.",
      "text": "Exactbenchmarkidentity cần funding/reinvestment cùng L. Spreads, basis vàfees remain.|The benchmark identity needs same-L funding/reinvestment; spreads, basis and fees remain.",
      "example": "Loaninterest 30 k−FRAend-equivalent 10 k=20 k.|Loan interest 30 k less FRA end-equivalent 10 k=20 k.",
      "aliases": [
        "FRA borrowing hedge"
      ],
      "related": []
    },
    {
      "id": "d05-curves",
      "title": "Projection và discounting|Projection and discount curves",
      "preview": "Forecast/referencecash và PV có thể dùng curveskhác.|Reference cash projection and PV can use different curves.",
      "text": "Bài dùng single curve để giải thích, không universalmarketimplementation.|These examples use one curve, not a universal market implementation.",
      "example": "Không mixdeposit DF với collateralcurve tùy tiện.|Do not mix deposit and collateral curves arbitrarily.",
      "aliases": [
        "projection curve",
        "discount curve"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "d05-value-quote",
      "name": "Old longforward từ newquote|Old long forward from a new quote",
      "eq": "v_t=Q×D(t;T)×(F_t(T)−K)",
      "vars": "Q: số unit underlying; K: giá giao nhận cũ cố định, currency/unit; F_t(T): giá forward mới cùng underlying/date; D(t; T): DF cho thời hạn còn lại. Giả hợp đồng thực hiện đầy đủ, không adjustments.|Q: underlying units; K: old fixed currency/unit; F_t(T): new fair delivery price for same asset/date; D(t; T): remaining discount factor; performing, no adjustments.",
      "example": "100 × 0,96 ×(110−105)=480.|100 × 0.96 ×(110−105)=480.",
      "trap": "Không reset K hoặc discountoriginal tenor; new F đã carry-adjusted.|Do not reset K or discount the original tenor; new F already includes carry."
    },
    {
      "id": "d05-value-spot",
      "name": "Old longforward không income/costs|No-income/cost old long forward",
      "eq": "v_t=Q×(S_t−K×D(t;T))",
      "vars": "S_t: giá spot hiện tại/unit; K: giá giao nhận cũ/unit; D(t; T): DF còn lại; Q: số unit. Không income/costs/default/funding adjustments.|S_t: current spot/unit; K: old fixed price/unit; D(t; T): remaining DF; Q: units; no income/costs/default/funding adjustments.",
      "example": "108−105/(1,04^0,5)=5,039029/unit.|108−105/(1.04^0.5)=5.039029/unit.",
      "trap": "Không dùng S_0 banđầu hoặc original T.|Do not use inception S_0 or the original tenor."
    },
    {
      "id": "d05-value-carry",
      "name": "Old longforward với remainingcarry|Old long forward with remaining carry",
      "eq": "v_t=Q×(S_t+U_t−I_t−K×D(t;T))",
      "vars": "U_t, I_t: PV chi phí/income còn lại mỗi unit tại t; S_t, K: cùng currency/unit; D: DF còn lại; Q: số unit. Áp giả định replication và chỉ remaining cash flows.|U_t, I_t: PVknown remaining costs/income per unit att; S_t, K: currency/unit; D: remaining DF; replication assumptions apply.",
      "example": "Không income/costs⇒formula S_t−KDF.|Without income/costs, this becomes S_t−KDF.",
      "trap": "Incomeđãpaid không trừlại; không chỉnhcarrylần hai nếu dùngnew F.|Do not subtract paid income or adjust carry twice after usingnew F."
    },
    {
      "id": "d05-expiry",
      "name": "Longforward ở expiry|Long forward at expiry",
      "eq": "v_T=Q×(S_T−K)",
      "vars": "S_T: reference tại expiry, currency/unit; K: giá cũ; Q: số unit. Kết quả là cash settlement hoặc economic payoff, không phí/default.|S_T: expiry reference currency/unit; K: old price; Q: units; cash-settled/economic payoff, no fees/default.",
      "example": "100 ×(103−105)=−200.|100 ×(103−105)=−200.",
      "trap": "ỞT, DF=1; không nhậninterimmark thêm như separatecoupon.|At T, DF=1; an interim mark is not an extra coupon."
    },
    {
      "id": "d05-bond-dirty",
      "name": "Bond forwarddirty từ full spot|Dirty bond forward from full spot",
      "eq": "F_{dirty}=frac(B_t−I_t;D(t;T))",
      "vars": "B_t: giá bond full/dirty trên 100 par; I_t: PV known coupons chủ tài sản giữ trước hoặc tại delivery theo terms; D: DF còn lại. Không chi phí/credit khác; clean=dirty−AI_T.|B_t: full/dirty bond price per 100 par; I_t: PVknown coupons retained before/at delivery under terms; D: remaining DF; no other costs/credit; clean=dirty−AI_T.",
      "example": "(102−1,95)/0,98=102,091837; AI_T 0,5⇒clean 101,591837.|(102−1.95)/0.98=102.091837; AI_T 0.5⇒clean 101.591837.",
      "trap": "Accruedinterest không same couponcash; match quotation/settlement.|Accrued interest is not coupon cash; match quotation/settlement."
    },
    {
      "id": "d05-fx-fair",
      "name": "FXforward domestic/foreignquote|FX forward, domestic/foreign quote",
      "eq": "F_t(T)=S_t×frac(D_f(t;T);D_d(t;T))",
      "vars": "S_t, F_t: số domestic currency cho 1 foreign unit; D_f, D_d: DF foreign/domestic tới cùng T. Giả covered model thực hiện đầy đủ, mỗi currency dùng curve nhất quán.|S_t, F_t: domestic currency per foreign unit; D_f, D_d: foreign/domestic DFto T; performing covered single-curve case per currency.",
      "example": "1,2 ×(1/1,02)/(1/1,05)=1,235294 USD/EUR.|1.2 ×(1/1.02)/(1/1.05)=1.235294 USD/EUR.",
      "trap": "Quoteđảo thìroles DF cũngđảo; basis/constraints ngoàicase.|Inverting the quote also inverts discount-factor roles; basis/constraints lie outside the case."
    },
    {
      "id": "d05-fx-value",
      "name": "Giá trị longforeign old forward|Old long-foreign forward value",
      "eq": "v_t=Q×(S_t×D_f(t;T)−K×D_d(t;T))",
      "vars": "Q: số foreign units giao tại T; S_t, K: domestic/foreign; D_f, D_d: DF còn lại tương ứng; v_t: giá trị domestic currency. Không adjustments.|Q: foreign units deliverable at T; S_t, K: domestic/foreign; D_f, D_d: matching remaining DF; v_t: domestic currency; no adjustments.",
      "example": "1 triệu×(1,2/1,02−1,21/1,05)=24.089,635854 USD.|1 million×(1.2/1.02−1.21/1.05)=24,089.635854 USD.",
      "trap": "Đừng bỏ foreign interest hoặc dùngquantitydomestic thay foreign.|Do not omit foreign interest or substitute domestic for foreign quantity."
    },
    {
      "id": "d05-simple-forward",
      "name": "Simple impliedforwardrate từ discount factors|Simple implied forward rate from discount factors",
      "eq": "f_{1,2}=frac(frac(D(0;T_1);D(0;T_2))−1;α)",
      "vars": "T_1, T_2: ngày bắt đầu/kết thúc future period; α: day-count year fraction của chính period đó; D: DF single-curve nhất quán; f: simple annualized decimal.|T_1, T_2: future period start/end; α: period day-count year fraction; D: coherent single-curve DF; f: simple annualized decimal.",
      "example": "(0,98/0,95−1)/0,5≈0,063157895.|(0.98/0.95−1)/0.5≈0.063157895.",
      "trap": "Không dùngzero rate 2−zero rate 1.|Do not subtract zero rates."
    },
    {
      "id": "d05-effective-forward",
      "name": "Annual effectiveforwardrate|Annual-effective forward rate",
      "eq": "f_e=(frac(D(0;T_1);D(0;T_2)))^{frac(1;T_2−T_1)}−1",
      "vars": "T_1, T_2: thời gian tính bằng năm, T_2>T_1; D: DF nhất quán; f_e: lãi suất forward hiệu dụng năm, khác convention simple.|T_1, T_2: years, T_2>T_1; D: coherent DF; f_e: annual-effective, not the same convention as simplef.",
      "example": "1 year 4%,2 year 5%annual zero⇒1,05²/1,04−1≈6,009615%.|1-year 4%,2-year 5%annual zero rates⇒1.05²/1.04−1≈6.009615%.",
      "trap": "Dùngyearsdifference, không arbitrarymonths vào exponent.|Use the difference in years, not arbitrary months in the exponent."
    },
    {
      "id": "d05-fra-advance",
      "name": "Conventional FRAadvance pay fixed/receive floating|Conventional FRA advance, pay fixed/receive floating",
      "eq": "CF_{T1}=frac(N×α×(L−K);1+L×α)",
      "vars": "N: notional currency; α: accrual fraction T_1→T_2; L: actual fixing đơn quy đổi năm; K: fixed rate cùng cơ sở; CF: cash trả/nhận tại T_1. Giả 1+Lα>0 và conventional advance settlement.|N: notional currency; α: accrual year fraction T_1→T_2; L: actual simple annualized fixing; K: fixed same-basis rate; CF: start-date T_1 cash;1+Lα>0.",
      "example": "1 triệu× 0,5 ×(0,06−0,04)/1,03=9.708,737864.|1 million× 0.5 ×(0.06−0.04)/1.03=9,708.737864.",
      "trap": "Denominator dùng L, không K; opposite side đổi sign.|The denominator uses L, not K; reverse sign for the opposite side."
    },
    {
      "id": "d05-fra-end",
      "name": "FRAend-period equivalent|FRA end-period equivalent",
      "eq": "E_{T2}=N×α×(L−K)",
      "vars": "N, α, L, K: như advance case; E: cash tương đương tại T_2 nếu cash T_1 được accumulate ởL. Không phải một receipt thứ hai; funding/reinvestment giả cùng L.|N, α, L, K: as in the advance case; E: T_2 equivalent if T_1 cash accumulates at L; not an additional cash receipt.",
      "example": "9.708,737864 × 1,03=10.000.|9,708.737864 × 1.03=10,000.",
      "trap": "Phải state funding/reinvestment để claimbenchmark hedge lock.|State funding/reinvestment assumptions before claiming a benchmark lock."
    }
  ],
  "examples": [
    {
      "id": "d05-case-life",
      "los": [
        1
      ],
      "title": "Oldforward đổi value nhưng không đổi K|An old forward changes value, not K",
      "facts": "Long Q 100, no income/costs, old K 105, new F 110 chỉ làquotechưaexecuteoffset, same T, remaining DF 0,96, no adjustments. Laterexpiry S_T 103, separatevaluationdate, contractheldunsettledtill T.|Long Q 100, no income/costs, old K 105, new F 110 observed only without executing an offset, same T, remaining DF 0.96, no adjustments. Later at expiry S_T 103, a different valuation date; contract held unsettled to T.",
      "answer": "Interimvalue 480, short−480. Nếu thực hiệnmatchednewshort 110, hai contracts lock 500 tại T vàPV 480. Trong actualcasekhôngoffset, old contract sauđó payoff−200; interimmarkkhông separatecoupon để cộngvàoprofit.|Interim value 480, short−480. A hypothetical executed matched short at 110 would lock 500 at T, with PV 480. Without that offset, the old contract later pays−200; the earlier mark is not an extra coupon to add to profit."
    },
    {
      "id": "d05-case-half",
      "los": [
        1
      ],
      "title": "Định giá đúng remaining period|Value over the correct remaining period",
      "facts": "Original T 1 year, t 0,5, current S 108, old K 105, remainingannual-effectiver 4%, no income/costs, per unit.|Original expiry 1 year, currenttime 0.5, current spot 108, old K 105, remaining annual-effective 4%, no income/costs, per unit.",
      "answer": "D=(1,04)^−0,5≈0,980580676, new F 110,138821494; v=108−105 D≈5,039029052. D(Fnew−K)khớp; dùngoriginal 1 year hoặc 108−105 làsai.|D=(1.04)^−0.5≈0.980580676, new F 110.138821494; v=108−105 D≈5.039029052. D(Fnew−K)agrees; using the original one year or 108−105 is wrong."
    },
    {
      "id": "d05-case-bond",
      "los": [
        1
      ],
      "title": "Fullprice, coupon và cleanquote|Full price, coupons and a clean quote",
      "facts": "Riskfreeknown cashbond, full spot 102/100 par, PVcouponsheldbeforeforwarddelivery 1,95, DF 0,98, known AI_T 0,5, no othercosts/fees.|Known-cash risk-free bond, full spot 102 per 100 par, PVcoupons retained before delivery 1.95, DF 0.98, known AI_T 0.5, no other costs/fees.",
      "answer": "Fairdirty(102−1,95)/0,98=102,091836735; clean 101,591836735. Deliveryfull=clean+AI_T. Không trừAI_Tnhưpaidcoupon lần nữa.|Fairdirty(102−1.95)/0.98=102.091836735; clean 101.591836735. Deliveryfull=clean+AI_T; do not deduct AI_Tagain as paid coupon cash."
    },
    {
      "id": "d05-case-fx",
      "los": [
        1
      ],
      "title": "Long EUR old forward với USDdiscounting|Old long EUR forward with USD discounting",
      "facts": "S 1,2 USD/EUR, old K 1,21 USD/EUR, Q 1 triệu EUR, one remainingyear, flat annual-effective USD 5%, EUR 2%, covered idealized model.|S 1.2 USD/EUR, old K 1.21 USD/EUR, Q 1 million EUR, one remainingyear, flat annual-effective USD 5%, EUR 2%, ideal covered model.",
      "answer": "DFUSD 1/1,05, DFEUR 1/1,02. New F 1,23529411765; v 24.089,635854 USD=QDFUSD(F−K). Spotminus PVK không đúng nếu bỏDFEUR.|DFUSD 1/1.05, DFEUR 1/1.02. New F 1.23529411765; value 24,089.635854 USD=QDFUSD(F−K). Spotminus PVK is wrong if it omits DFEUR."
    },
    {
      "id": "d05-case-rate",
      "los": [
        2
      ],
      "title": "Hai maturity, tính một future period|Two maturities, one future period",
      "facts": "Case A: D 01=0,98, D 02=0,95, α 0,5. Case B: simplezero rates 6 months 4%,1 year 5%, αforward 0,5. Separatecurves, khôngmixinputs.|Case A: D 01=0.98, D 02=0.95, α 0.5. Case B: simple zero rates 4%to 6 months,5%to 1 year, forwardα 0.5. Separate curves; do not mix inputs.",
      "answer": "A: f 6,315789474%. B: D 01=1/1,02, D 02=1/1,05, f 5,882352941%. Khácinputs tạo khácrate; không phảizero 5−4=1%.|A: f 6.315789474%. B: D 01=1/1.02, D 02=1/1.05, f 5.882352941%. Different inputs produce different rates; neither equals 5−4=1%."
    },
    {
      "id": "d05-case-fra",
      "los": [
        2
      ],
      "title": "Borrower 3 × 9 FRA và khoản loan riêng|A borrower 3 × 9 FRA and a separate loan",
      "facts": "N 1 triệu, K 4%, α 0,5, conventionaladvancepaymentatmonth 3; L 6%or 2%forperiodmonth 3 to 9. Loan Nseparateat L, sameperiod, receiptinvested/paymentfundedat L, no othercosts/default.|N 1 million, K 4%, α 0.5, conventional advance settlement atmonth 3; L 6%or 2%for months 3–9. Separate loan Nat L, same period; receipts invested/payments funded at L, no other costs/default.",
      "answer": "L 6%: FRA+9.708,737864 atstart, end-equivalent+10.000; loan interest 30.000=>net 20.000. L 2%: FRA−9.900,990099 atstart, end-equivalent−10.000; loan interest 10.000=>net 20.000. Không cộngadvancevàend-equivalent thànhhai FRAs, không cho rằngloanđãcóqua FRA.|L 6%: FRA+9,708.737864 atstart, end-equivalent+10,000; loan interest 30,000 leaves 20,000. L 2%: FRA−9,900.990099 atstart, end-equivalent−10,000; loan interest 10,000 becomes 20,000. Do not count advance/end-equivalent as two payments or assume the FRA itself supplies a loan."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d05-q01",
      "question": "Oldforward K có tự reset thànhnew F mỗi ngày?|Does an old forward K automatically reset to new F daily?",
      "options": [
        "Không; K giữ nguyên trừ amendment|No; K stays fixed unless amended",
        "Có, mọiforward|Yes, every forward",
        "Có khi MTMdương|Yes when MTM is positive"
      ],
      "correct": 0,
      "explanation": "Price của new contract khác olddelivery price.|A new-contract price differs from the old delivery price.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d05-q02",
      "question": "Long Q 100, K 105, new F 110, remaining DF 0,96, no adjustments: current value?|Long Q 100, K 105, new F 110, remaining DF 0.96, no adjustments: current value?",
      "options": [
        "480|480",
        "500|500",
        "−480|−480"
      ],
      "correct": 0,
      "explanation": "QD(F−K)=480; enrichment.|QD(F−K)=480; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q03",
      "question": "Oldlong Q 100, K 105, new F 110: locked terminal cash nếu offsetnewshort, cùngdates/performance?|Oldlong Q 100, K 105, new F 110: locked terminal cash if offset with a new short, matched dates/performance?",
      "options": [
        "500|500",
        "480|480",
        "0|0"
      ],
      "correct": 0,
      "explanation": "100 ×(110−105)=500 ởT, chưa PV; enrichment.|100 ×(110−105)=500 at T, before discounting; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q04",
      "question": "Oldshort Q 100, K 105, new F 110, DF 0,96: current value?|Oldshort Q 100, K 105, new F 110, DF 0.96: current value?",
      "options": [
        "−480|−480",
        "480|480",
        "−500|−500"
      ],
      "correct": 0,
      "explanation": "Oppositeold long; enrichment.|Opposite of the old long; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q05",
      "question": "Long Q 100, K 105, expiry S 103, no fees/default: terminal payoff?|Long Q 100, K 105, expiry S 103, no fees/default: terminal payoff?",
      "options": [
        "−200|−200",
        "+200|+200",
        "480|480"
      ],
      "correct": 0,
      "explanation": "100(103−105)=−200; prior MTM không extra coupon. Enrichment.|100(103−105)=−200; prior MTM is not an extra coupon. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q06",
      "question": "S_t 108, K 105, remaining 0,5 year, annual-effectiver 4%, Q 1, no income/costs: value?|S_t 108, K 105, remaining 0.5 year, annual-effective 4%, Q 1, no income/costs: value?",
      "options": [
        "5,039029|5.039029",
        "3|3",
        "7,038462|7.038462"
      ],
      "correct": 0,
      "explanation": "108−105/(1,04^0,5); enrichment.|108−105/(1.04^0.5); enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q07",
      "question": "Bondfull spot 102, PVpre-deliverycoupon 1,95, DF 0,98, no othercosts: fairdirty forward?|Bond full spot 102, PVpre-delivery coupon 1.95, DF 0.98, no other costs: fair dirty forward?",
      "options": [
        "102,091837|102.091837",
        "104,081633|104.081633",
        "100,05|100.05"
      ],
      "correct": 0,
      "explanation": "(102−1,95)/0,98; enrichment.|(102−1.95)/0.98; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q08",
      "question": "S 1,2 USD/EUR, one-yearannual-effective USD 5%, EUR 2%, covered model: fair forward USD/EUR?|S 1.2 USD/EUR, one-yearannual-effective USD 5%, EUR 2%, covered model: fair forward USD/EUR?",
      "options": [
        "1,235294|1.235294",
        "1,165714|1.165714",
        "1,26|1.26"
      ],
      "correct": 0,
      "explanation": "S× 1,05/1,02; enrichment.|S× 1.05/1.02; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q09",
      "question": "S 1,2 USD/EUR, old K 1,21, long 1 triệu EUR, remaining 1 year, annual-effective USD 5%/EUR 2%, covered model: current USD value?|S 1.2 USD/EUR, old K 1.21, long 1 million EUR, remaining 1 year, annual-effective USD 5%/EUR 2%, covered model: current USD value?",
      "options": [
        "24.089,635854|24,089.635854",
        "47.619,047619|47,619.047619",
        "25.294,117647|25,294.117647"
      ],
      "correct": 0,
      "explanation": "Q(SDFf−KDFd)=24.089,635854; enrichment.|Q(SDFf−KDFd)=24,089.635854; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d05-q10",
      "question": "Nếunew F đã includecarry, dùng DF(Fnew−K) rồi trừdividend PV nữa có đúng?|If new F includes carry, is DF(Fnew−K) minus dividend PV again correct?",
      "options": [
        "Không; double countincome|No; it double-counts income",
        "Có|Yes",
        "Có nếu old Kcao|Yes with highold K"
      ],
      "correct": 0,
      "explanation": "Chọn quote hoặc spot-carrymethod nhấtquán.|Use either the quote or spot-carry method consistently.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d05-q11",
      "question": "MTMpositive có bảo đảm cash sẵn và closeout cùngmodel price?|Does positive MTM guarantee available cash and close-out at the model price?",
      "options": [
        "Không; terms, bid–ask, credit/collateral và funding matters|No; terms, bid–ask, credit/collateral and funding matter",
        "Có|Yes",
        "Có nếu originalvalue 0|Yes if original value 0"
      ],
      "correct": 0,
      "explanation": "Valuation khác settlement/execution.|Valuation differs from settlement/execution.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d05-q12",
      "question": "Giữa kỳ có trừ lại cashdividendđãpaid trước valuationdate?|At an interim valuation, subtract cash dividends already paid before the date again?",
      "options": [
        "Không; chỉ remaining income phùhợp|No; include only appropriate remaining income",
        "Có mọidividend|Yes, every dividend",
        "Có nếu spotexdividend|Yes if spot is ex-dividend"
      ],
      "correct": 0,
      "explanation": "Không double countpastcash.|Do not double-count past cash.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d05-q13",
      "question": "D 01=0,98, D 02=0,95, α 0,5: implied simple annualizedf?|D 01=0.98, D 02=0.95, α 0.5: implied simple annualizedf?",
      "options": [
        "6,315789%|6.315789%",
        "3%|3%",
        "1%|1%"
      ],
      "correct": 0,
      "explanation": "(D 01/D 02−1)/α; enrichment.|(D 01/D 02−1)/α; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q14",
      "question": "Simplezero rates 6 months 4%,1 year 5%, αforward 0,5: impliedsimple forward?|Simple zero rates 4%to 6 months,5%to 1 year, forwardα 0.5: implied simple forward?",
      "options": [
        "5,882353%|5.882353%",
        "1%|1%",
        "6,009615%|6.009615%"
      ],
      "correct": 0,
      "explanation": "[(1,05/1,02)−1]/0,5; enrichment.|[(1.05/1.02)−1]/0.5; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q15",
      "question": "1-yearzero 4%,2-yearzero 5%, bothannual-effective: one-year forward from year 1 to 2?|1-yearzero 4%,2-yearzero 5%, both annual-effective: one-year forward from year 1 to 2?",
      "options": [
        "6,009615%|6.009615%",
        "1%|1%",
        "5,882353%|5.882353%"
      ],
      "correct": 0,
      "explanation": "1,05²/1,04−1; enrichment.|1.05²/1.04−1; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q16",
      "question": "3 × 9 FRA cover period nào?|Which period does a 3 × 9 FRA cover?",
      "options": [
        "Month 3 đếnmonth 9|Months 3 to 9",
        "Month 0 đếnmonth 9|Months 0 to 9",
        "3 yearsđến 9 years|Years 3 to 9"
      ],
      "correct": 0,
      "explanation": "α theo actual day count; casegiả 6 monthsα 0,5.|α follows actual day count; our case assumes 0.5 for six months.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d05-q17",
      "question": "Payfixed 4%/receive L 6%, N 1 triệu, α 0,5, conventionaladvance: start receipt?|Payfixed 4%/receive L 6%, N 1 million, α 0.5, conventional advance: start receipt?",
      "options": [
        "9.708,737864|9,708.737864",
        "10.000|10,000",
        "9.803,921569|9,803.921569"
      ],
      "correct": 0,
      "explanation": "10.000/(1+0,06 × 0,5); enrichment.|10,000/(1+0.06 × 0.5); enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q18",
      "question": "Payfixed 4%/receive L 2%, N 1 triệu, α 0,5, conventionaladvance: signed cash?|Payfixed 4%/receive L 2%, N 1 million, α 0.5, conventional advance: signed cash?",
      "options": [
        "−9.900,990099|−9,900.990099",
        "+9.900,990099|+9,900.990099",
        "−10.000|−10,000"
      ],
      "correct": 0,
      "explanation": "−10.000/1,01; enrichment.|−10,000/1.01; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q19",
      "question": "FRA receipt 9.708,737864 atstart, reinvest 6%simple, α 0,5: end-equivalent?|FRA receipt 9,708.737864 atstart, reinvest 6%simple, α 0.5: end-equivalent?",
      "options": [
        "10.000|10,000",
        "19.708,737864|19,708.737864",
        "9.708,737864|9,708.737864"
      ],
      "correct": 0,
      "explanation": "CF× 1,03≈10.000, không extracash receipt. Enrichment.|CF× 1.03≈10,000, not an extra receipt. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q20",
      "question": "Matchedloan N 1 triệu, L 6%, α 0,5, FRAK 4%, receiptgrowat L: no othercosts, netend interest?|Matchedloan N 1 million, L 6%, α 0.5, FRAK 4%, receiptgrowat L: no other costs, netend interest?",
      "options": [
        "20.000|20,000",
        "30.000|30,000",
        "20.291,262136|20,291.262136"
      ],
      "correct": 0,
      "explanation": "Loan 30.000−end-equivalent 10.000=20.000. Enrichment.|Loan 30,000 less end-equivalent 10,000=20,000. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d05-q21",
      "question": "Conventionaladvance FRA discount denominator dùngrate nào?|Which rate enters the conventional advance-FRA discount denominator?",
      "options": [
        "Actualperiodfixing L|Actual periodfixing L",
        "Luôn fixed K|Always fixed K",
        "Originalzero rate bấtkỳ|Any original zero rate"
      ],
      "correct": 0,
      "explanation": "1+Lα theo specificconvention.|1+Lα under the specified convention.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d05-q22",
      "question": "FRA notional N có phải principalcash đượcloan advance bởi FRA?|Is FRA notional N a principal loan advance from the FRA itself?",
      "options": [
        "Không; loan là separatecontract|No; the loan is separate",
        "Có|Yes",
        "Có khi L>K|Yes when L>K"
      ],
      "correct": 0,
      "explanation": "Notional tính interestdifference.|Notional calculates interest differences.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d05-q23",
      "question": "Impliedforwardrate có là guaranteedactual fixing?|Is the implied forward a guaranteed actual fixing?",
      "options": [
        "Không; break-evenmodelrate khác forecast/outcome|No; a model break-even differs from forecast/outcome",
        "Có|Yes",
        "Có nếu zeroquotes chínhxác|Yes if zero quotes are exact"
      ],
      "correct": 0,
      "explanation": "No-arbitrage không biến uncertainty thành certain forecast.|No-arbitrage does not turn uncertainty into a certain forecast.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d05-q24",
      "question": "Loanforecast bịhủy nhưng FRA vẫncòn: điều gì đổi?|The forecast loan cancels but the FRA remains. What changes?",
      "options": [
        "Có thể còn standalone rate exposure|It can leave a standalone rate exposure",
        "FRA tựhủy khôngcost|FRA cancels automatically at no cost",
        "Fixing L tựđổi thành K|Fixing L automatically becomes K"
      ],
      "correct": 0,
      "explanation": "Contract obligations cần manage riêng.|Manage contractual obligations separately.",
      "type": "application"
    }
  ],
  "recall": "Cho old K, current S/new F, DF và cash dates: giải thích value hômnay, rồi dựng FRAhedge và phân biệt startcash với end-equivalent.|Given old K, current S/new F, discount factors and dates, explain today’s value, then build an FRA hedge distinguishing startcash from its end-equivalent.",
  "recallAnswer": "Valueold long=QDF(Fnew−K); nếu dùngspotphải adjustonlyremainingcarry. FXcầnforeign income/domestic discount. FRAimpliedrate dùng DFratio, advancecash dùngactual fixing L vàα; benchmark lock có điều kiệnfunding/reinvestment.|Oldlongvalue=QDF(Fnew−K); spot methods adjust only remaining carry. FX requires foreign income/domestic discounting. FRA implied rates use discount-factor ratios, advancecash uses actual L andα, and benchmark hedges require funding/reinvestment assumptions."
});})();
