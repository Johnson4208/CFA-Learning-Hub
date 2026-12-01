/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-floating-rate-yields",
  "batch": 57,
  "pdfPage": 20,
  "moduleTitle": "Yield and Yield Spread Measures for Floating-Rate Instruments",
  "title": "Lợi suất thả nổi và công cụ thị trường tiền tệ|Yield and Yield Spread Measures for Floating-Rate Instruments",
  "lead": "Lãi thả nổi không đồng nghĩa giá luôn ở par. Phân biệt quoted margin với discount margin, rồi đổi các money-market quotes về cùng tiền gốc, thời gian và day basis trước khi so sánh.|Floating interest does not imply a constant par price. Separate quoted margin from discount margin, then align principal, time and day basis before comparing money-market quotes.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-and-yield-spread-measures-for-floating-rate-instruments"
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
    "Tính và diễn giải spread của công cụ thả nổi.|Calculate and interpret floating-rate spread measures.",
    "Tính và diễn giải các quy ước yield trên money-market instruments.|Calculate and interpret money-market yield conventions."
  ],
  "losLinks": [
    [
      [
        "fi8-qm",
        "fi8-dm",
        "fi8-reset"
      ],
      [
        "fi8-coupon",
        "fi8-price"
      ]
    ],
    [
      [
        "fi8-discount",
        "fi8-addon",
        "fi8-hpr"
      ],
      [
        "fi8-discount-price",
        "fi8-addon-price",
        "fi8-addon-rate",
        "fi8-ear"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi8-contract",
      "title": "1. Hai margin phục vụ hai vai trò|1. Two margins with different roles",
      "text": "Quoted margin là spread hợp đồng cộng vào market reference rate để xác định coupon, thường không đổi khi credit market thay đổi. Discount margin là compensation market yêu cầu trên reference theo model định giá. Khi issuer yếu đi, required margin có thể tăng trong khi quoted margin giữ nguyên; price giảm để investor được bù đắp. Không thay coupon bằng required margin: một số thuộc hợp đồng, số kia là input định giá. Cần ghi reference, ngày quan sát/reset, accrual, payment lag, caps/floors và currency.|Quoted margin is the contractual spread added to the reference for coupons and commonly remains unchanged as credit markets move. Discount margin is market-required compensation above the reference under a pricing model. If the issuer weakens, required margin may rise while quoted margin stays fixed; price falls to compensate. Do not substitute required margin into the coupon: one is contractual, the other a valuation input. Record reference, observation/reset, accrual, payment lag, caps/floors and currency."
    },
    {
      "los": [
        1
      ],
      "id": "fi8-price-section",
      "title": "2. Một mô hình floater đơn giản có kiểm soát|2. A controlled simple floater model",
      "text": "Để thấy cơ chế, bài giả valuation ngay sau reset, kỳ đều, reference giữ constant cho forecast và discount, trả đủ, không option/fees. Coupon kỳ bằng face nhân tổng (reference cộng quoted margin), rồi chia số kỳ năm. Discount mỗi CF bằng reference cộng discount margin chia cùng frequency. Nếu quoted bằng required margin thì coupon rate bằng discount rate và bond ở par trong model. Quoted thấp hơn required cho discount, cao hơn cho premium. Với reference term structure hoặc coupons đã reset nhưng chưa trả, phải project từng coupon và discount bằng model phù hợp; constant-reference model không là forward forecast đầy đủ.|To isolate mechanics assume valuation just after reset, regular periods, constant reference for forecasting/discounting, full payment and no options/fees. Coupon is face multiplied by the sum of reference and quoted margin, then divided by annual frequency. Discount each CF using reference plus discount margin at that same frequency. Matching margins give par in this model; quoted below required gives a discount and above gives a premium. Term structures or already-fixed unpaid coupons require dated projection and discounting; this constant-reference model is not a full forward forecast."
    },
    {
      "los": [
        1
      ],
      "id": "fi8-solving",
      "title": "3. Tìm discount margin từ price|3. Infer discount margin from price",
      "text": "Khi full price đã biết, giữ contractual cash flows trong model và giải required margin làm PV bằng price. Với một kỳ duy nhất ngay sau reset, có thể suy trực tiếp từ redemption cộng coupon chia price rồi annualize và trừ reference. Nhiều kỳ thường dùng root solve; price giảm theo margin với các CF dương. Spread này còn chịu liquidity, credit và model assumptions, không là xác suất default. Giá khác par cũng có thể do reset lag, accrued interest, options hoặc reference mismatch, nên không quy mọi chênh giá thành credit đổi.|Given full price hold modeled contractual CFs and solve the required margin that matches PV. With one period just after reset, infer the period return from redemption plus coupon over price, annualize and subtract reference. Several periods generally need a root solve; positive-CF price falls as margin increases. Margin also reflects liquidity, credit and model assumptions rather than default probability. Off-par prices can arise from reset lag, accrual, options or reference mismatch, not only credit changes."
    },
    {
      "los": [
        1
      ],
      "id": "fi8-risk",
      "title": "4. Ít rate risk hơn không bằng không risk|4. Less rate risk is not no risk",
      "text": "Reference reset có thể làm coupon theo market rate và giảm price sensitivity so fixed rate comparable. Investor vẫn có spread risk nếu required margin đổi; coupon floor/cap có optionality; reset hoặc observation lag tạo basis/timing exposure. Issuer vay floating chịu cash interest tăng khi reference lên, dù bond price gần par. Một treasury team cần stress cash coupon và rollover chứ không chỉ nhìn price volatility. So hai floaters phải match index, tenor, seniority, reset timing và quotation convention.|Reference resets may align coupons with rates and reduce sensitivity versus comparable fixed debt. Spread risk remains when required margin changes; caps/floors add optionality; reset/observation lags add basis/timing exposure. A floating borrower faces higher cash interest when references rise even if price stays near par. Treasury teams should stress coupon cash and rollover rather than price volatility alone. Match index, tenor, rank, reset timing and quotation basis across floaters."
    },
    {
      "los": [
        2
      ],
      "id": "fi8-discount-section",
      "title": "5. Discount quote dùng face làm mẫu số|5. Discount quotations use face as denominator",
      "text": "Một discount money-market instrument trả maturity value và bán thấp hơn face trong case rate dương. Bank-discount-style quote annualize gain chia maturity value theo day basis đã nêu. Đây không phải return trên tiền thực bỏ ra; denominator face khác purchase price. Để tính cash mua, trừ face nhân discount rate nhân accrual. Phải dùng decimal rate: 2,5% là 0,025, không 0,0025. Kiểm tra original tenor, settlement days và basis; không dùng quote trên face thay coupon bond YTM.|A discount instrument pays maturity value and, at a positive discount rate here, sells below face. A bank-discount-style quote annualizes gain over maturity value on the specified day basis. It is not return on invested cash because face differs from price. Purchase cash subtracts face times discount rate times accrual. Use decimal rates: 2.5% is 0.025, not 0.0025. Check original tenor, settlement days and basis; do not treat a face-based quote as coupon-bond YTM."
    },
    {
      "los": [
        2
      ],
      "id": "fi8-addon-section",
      "title": "6. Add-on quote dùng tiền đầu tư|6. Add-on quotations use invested principal",
      "text": "Add-on interest được tính trên principal cash ban đầu và cộng vào redemption; nếu đã biết price và face thì add-on annual rate bằng gain trên price nhân basis/days. Cùng một gain, annualized discount và add-on rates khác nhau vì denominator. Với cùng basis B, discount d và accrual t, add-on bằng d chia một trừ d nhân t; có thể tự derive bằng cách thay price, không cần học thuộc nhiều version. Quote có thể 360 hoặc 365; phải match basis trước so numerical labels.|Add-on interest accrues on initially invested cash and is added at redemption; given price and face its annual rate is gain over price times basis/days. The same gain has different discount and add-on rates because denominators differ. On a common basis B, discount d and accrual t imply add-on d divided by one minus d times t; derive by substituting price rather than memorize versions. Quotes may use 360 or 365 and need alignment before label comparison."
    },
    {
      "los": [
        2
      ],
      "id": "fi8-annual",
      "title": "7. HPR, simple annual và effective annual|7. HPR, simple annual and effective annual",
      "text": "Holding-period return là maturity cash trừ invested cash chia invested cash, chưa annualize. Simple annual yield scale HPR theo B/days, không compound. EAR theo actual/365 trong ví dụ giả các kỳ cùng length được tái đầu tư cùng return; đây là annualization convention, không hứa có cùng rate ở lần roll sau. Nếu benchmark yêu cầu nominal semiannual, có thể đổi annual accumulation về hai kỳ tương đương thay vì gọi mọi annualized number là bond-equivalent giống nhau. Với kỳ dài, các thị trường có formula conventions riêng; đọc definition cụ thể. Trong ngữ cảnh money-market của bài, bond-equivalent yield (BEY) là simple add-on annualized trên365 ngày; bill trong case cho BEY4,096521%. Đây không cùng nhãn nominal semiannual bond yield ở bài trước.|HPR is maturity cash less invested cash divided by invested cash, before annualizing. A simple annual yield scales HPR by B/days without compounding. Example actual/365 EAR assumes identical-length periods reinvest at the same return; this annualization is not a promise of rollover rates. If a benchmark needs nominal semiannual, convert annual accumulation to two equivalent periods rather than treat all annualized numbers as the same bond-equivalent label. Longer money-market tenors can have market-specific formulas; read the definition. In this money-market context, bond-equivalent yield (BEY) means a365-day simple add-on quote; the case bill has BEY4.096521%. This is distinct from the nominal semiannual bond-yield label in the previous lesson."
    },
    {
      "los": [
        2
      ],
      "id": "fi8-workflow",
      "title": "8. Phiếu so sánh tiền gửi với bill|8. Compare a deposit with a bill",
      "text": "Viết cùng số tiền đầu tư, ngày đầu/cuối, maturity proceeds, HPR, annualization basis, fees/tax, credit và liquidity. Deposit 4,1% add-on không tự tốt hơn bill 4% discount: đổi về same denominator và basis trước, rồi xét claim/guarantee/access. Một chênh rate nhỏ có thể biến mất sau fees hoặc rollover constraints. Khi hoàn thành, bạn phải giải thích vì sao một trade tạo đúng cash amount thay vì chọn nhãn yield lớn nhất.|Write matching invested cash, dates, maturity proceeds, HPR, annualization basis, fees/tax, credit and liquidity. A 4.1% add-on deposit is not automatically superior to a 4% discount bill: align denominator and basis before examining claims/guarantees/access. Small differences can disappear after fees or rollover constraints. Explain the cash amount generated rather than select the largest yield label."
    }
  ],
  "concepts": [
    {
      "id": "fi8-qm",
      "title": "Quoted margin|Quoted margin",
      "preview": "Spread dùng tính coupon.|Spread used for coupons.",
      "text": "Theo hợp đồng, khác required margin thị trường. Không thay bằng DM khi credit đổi.|Contractual, unlike market-required margin. Do not replace it with DM after credit changes.",
      "example": "Reference 4% cộng quoted 1% cho annual coupon 5%.|Reference 4% plus quoted 1% gives annual coupon 5%.",
      "aliases": [
        "quoted margin",
        "lãi thả nổi"
      ],
      "related": []
    },
    {
      "id": "fi8-dm",
      "title": "Discount margin|Discount margin",
      "preview": "Spread được yêu cầu trong model.|Required spread under the model.",
      "text": "Suy từ price và cash-flow assumptions. Không là default probability.|Inferred from price and CF assumptions. Not default probability.",
      "example": "QM 1%, DM 2% cho discount ở reset trong model đơn giản.|QM 1%, DM 2% gives a reset-date discount in the simple model.",
      "aliases": [
        "discount margin",
        "required margin"
      ],
      "related": []
    },
    {
      "id": "fi8-reset",
      "title": "Reset risk và basis|Reset risk and basis",
      "preview": "Coupon và discount có thể lệch timing/index.|Coupon and discount may differ in timing/index.",
      "text": "Cap/floor và observation lag ảnh hưởng price. Không luôn par.|Caps/floors and observation lag affect price. Not always par.",
      "example": "Reference tăng làm borrower trả cash interest cao hơn.|Higher reference raises borrower interest cash.",
      "aliases": [
        "reset lag"
      ],
      "related": []
    },
    {
      "id": "fi8-discount",
      "title": "Discount yield|Discount yield",
      "preview": "Gain chia maturity value rồi annualize.|Gain over maturity value, annualized.",
      "text": "Mẫu số face không phải invested cash. Không gọi đó là HPR 4%.|Face is not invested cash. Do not call that 4% HPR.",
      "example": "Face 100, price 99, 90/360 cho discount 4%.|Face 100, price 99, 90/360 gives 4% discount.",
      "aliases": [
        "discount yield",
        "discount rate"
      ],
      "related": []
    },
    {
      "id": "fi8-addon",
      "title": "Add-on yield|Add-on yield",
      "preview": "Interest trên invested principal.|Interest on invested principal.",
      "text": "Annualization cần day basis. Không dùng face làm mẫu số.|Annualization needs day basis. Do not use face as denominator.",
      "example": "Gain 1 trên price 99 trong 90/360 cho 4,040404%.|Gain 1 on price 99 over 90/360 gives 4.040404%.",
      "aliases": [
        "add-on",
        "add-on yield"
      ],
      "related": []
    },
    {
      "id": "fi8-hpr",
      "title": "HPR money market|Money-market HPR",
      "preview": "Return trong đúng kỳ nắm giữ.|Return for the actual holding period.",
      "text": "Chưa annualize hoặc hứa tái đầu tư. Day-basis restatement khác compounding.|Neither annualized nor a reinvestment promise. Day-basis restatement differs from compounding.",
      "example": "100/99−1=1,010101%.|100/99−1=1.010101%.",
      "aliases": [
        "holding-period return"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi8-coupon",
      "name": "Coupon floater đều|Regular floater coupon",
      "eq": "C=frac(F×(R+QM);m)",
      "vars": "F: face tiền; R: reference annual decimal; QM: quoted margin annual decimal; m: kỳ đều/năm; C: cash kỳ.|F: currency face; R: annual decimal reference; QM: annual decimal quoted margin; m: regular periods/year; C: period cash.",
      "example": "100×(4%+1%)/4=1,25.|100×(4%+1%)/4=1.25.",
      "trap": "Thực tế dùng accrual/day count hợp đồng.|Actual contracts use their accrual/day count."
    },
    {
      "id": "fi8-price",
      "name": "Floater constant-reference tại reset|Constant-reference reset-date floater",
      "eq": "P=Σ frac(CF_i;(1+frac(R+DM;m))^i)",
      "vars": "i: 1..N periods; CF_i: coupons theo QM và cuối thêm F; R: reference constant; DM: required annual decimal margin; m: kỳ/năm; P: full cash PV. Không options/default/fees.|i: 1..N periods; CF_i: QM coupons plus final F; R: constant reference; DM: annual required decimal margin; m: periods/year; P: full PV. No options/default/fees.",
      "example": "CF 1,25 và 101,25, R 4%, DM 2%, m 4 → P 99,511029.|CF 1.25 and 101.25, R 4%, DM 2%, m 4 → P 99.511029.",
      "trap": "Không thay QM bằng DM trong coupons.|Do not substitute DM for QM in coupons."
    },
    {
      "id": "fi8-discount-price",
      "name": "Giá từ discount quote|Price from a discount quote",
      "eq": "P=F×(1−d×frac(n;B))",
      "vars": "F: maturity cash; d: discount quote annual decimal; n: days; B: basis days/year; P: purchase cash.|F: maturity cash; d: annual decimal discount quote; n: days; B: annual basis; P: purchase cash.",
      "example": "100×(1−4%×90/360)=99.|100×(1−4%×90/360)=99.",
      "trap": "d trên face, không price.|d uses face, not price."
    },
    {
      "id": "fi8-addon-price",
      "name": "Redemption từ add-on|Redemption from add-on",
      "eq": "F=P×(1+a×frac(n;B))",
      "vars": "P: invested cash; a: annual decimal add-on; n: days; B: basis; F: final cash. Simple interest, no other flows.|P: invested cash; a: annual decimal add-on; n: days; B: basis; F: final cash. Simple interest, no other flows.",
      "example": "100×(1+4%×90/360)=101.|100×(1+4%×90/360)=101.",
      "trap": "Không tự là compound yield.|Not automatically a compound yield."
    },
    {
      "id": "fi8-addon-rate",
      "name": "Add-on từ price và final cash|Add-on from price and final cash",
      "eq": "a=frac(F−P;P)×frac(B;n)",
      "vars": "F: final cash; P: price; B: annual basis; n: days; a: annual decimal add-on quote.|F: final cash; P: price; B: annual basis; n: days; a: annual decimal add-on quote.",
      "example": "F 100, P 99, n 90, B 360 → 4,040404%.|F 100, P 99, n 90, B 360 → 4.040404%.",
      "trap": "Cùng cash nhưng basis 365 cho label khác.|Same cash on basis 365 has another label."
    },
    {
      "id": "fi8-ear",
      "name": "EAR của một money-market receipt|EAR of a money-market receipt",
      "eq": "EAR=(frac(F;P))^{365/n}−1",
      "vars": "F: final cash; P: invested cash; n: actual days; EAR: annual effective actual/365. Không other flows; chỉ giả định annualization.|F: final cash; P: invested cash; n: actual days; EAR: actual/365 effective annual. No other flows; annualization assumption only.",
      "example": "100/99 trong 90 ngày → khoảng 4,160177%.|100/99 over 90 days → about 4.160177%.",
      "trap": "Không hứa future reinvestment rate.|Does not promise future reinvestment rates."
    }
  ],
  "examples": [
    {
      "id": "fi8-case-margin",
      "los": [
        1
      ],
      "title": "Reference không đổi, credit spread tăng|Reference unchanged, required spread rises",
      "facts": "Face 100, reference 4%, QM 1%, quarterly đều, còn 2 payments, valuation ngay sau reset. DM tăng từ 1% lên 2%; reference forecast constant, no options/default/fees.|Face 100, reference 4%, QM 1%, equal quarters, two payments, just after reset. DM rises from 1% to 2%; constant forecast reference, no options/default/fees.",
      "answer": "Coupon vẫn 1,25; giá từ par 100 xuống khoảng 99,511029. Required return cao hơn được phản ánh qua price, không tự sửa contract coupon. Hai payment dates cách một và hai quý.|Coupon stays 1.25; price falls from par 100 to about 99.511029. Higher required return enters price, not the contractual coupon. Payments are one and two quarters away."
    },
    {
      "id": "fi8-case-solve",
      "los": [
        1
      ],
      "title": "Một kỳ đủ nhìn thấy implied margin|One period reveals the implied margin",
      "facts": "Face 100, reference 4%, QM 1%, quarterly; còn đúng một payment 101,25 sau quý; full price 99,5 ngay sau reset, no other flows.|Face 100, reference 4%, QM 1%, quarterly; one payment 101.25 in one quarter; full price 99.5 just after reset, no other flows.",
      "answer": "Period return 101,25/99,5−1≈1,758794%; nominal annual required yield≈7,035176%; trừ reference 4% cho DM≈3,035176% hoặc 303,517588 bp. Đây là model-implied margin, không PD.|Period return≈1.758794%; nominal annual required yield≈7.035176%; less reference 4% gives DM≈3.035176%, or 303.517588 bp. This is a model-implied margin, not PD."
    },
    {
      "id": "fi8-case-bill",
      "los": [
        2
      ],
      "title": "So một bill với một deposit|Compare a bill and deposit",
      "facts": "Bill face 100, discount quote 4% basis 360, 90 actual days. Deposit add-on 4,1% basis 360 cùng tenor; compare cùng invested cash, bỏ credit/liquidity/tax/fees chỉ trong tính toán này.|Bill face 100, 4% discount quote on 360, 90 actual days. Deposit add-on 4.1% on 360, same tenor; compare equal invested cash, omitting credit/liquidity/tax/fees for arithmetic only.",
      "answer": "Bill price 99, HPR 1,010101%, add-on 360 equivalent 4,040404%, add-on 365≈4,096521%, EAR≈4,160177%. Deposit 4,1% basis 360 có HPR 1,025%, cao hơn bill trong assumptions. Kết luận này không thay đánh giá guarantee và access.|Bill price 99, HPR 1.010101%, equivalent add-on 3604.040404%, add-on 365≈4.096521%, EAR≈4.160177%. The 4.1% deposit on 360 has HPR 1.025%, higher under these assumptions; this does not replace guarantee/access analysis."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi8-q01",
      "question": "Reference 4%, QM 1%, face 100, quarterly đều. Coupon kỳ?|Reference 4%, QM 1%, face 100, equal quarters. Period coupon?",
      "options": [
        "1,25|1.25",
        "5|5",
        "1,5|1.5"
      ],
      "correct": 0,
      "explanation": "Coupon dùng QM, chia 4.|Coupon uses QM, divided by 4.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi8-q02",
      "question": "Trong constant-reference reset model, QM bằng DM thì price?|In the constant-reference reset model, matching QM/DM implies?",
      "options": [
        "Par|Par",
        "Luôn discount|Always discount",
        "Không có coupon|No coupon"
      ],
      "correct": 0,
      "explanation": "Coupon và discount rate cùng basis.|Coupon and discount rates match.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi8-q03",
      "question": "QM 1%, DM 2%, assumptions plain reset giữ nguyên. Price so par?|QM 1%, DM 2%, other plain reset assumptions fixed. Price versus par?",
      "options": [
        "Discount|Discount",
        "Premium|Premium",
        "Luôn par|Always par"
      ],
      "correct": 0,
      "explanation": "Compensation contract thấp hơn required.|Contractual compensation is below required.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi8-q04",
      "question": "Một quý còn lại: full 99,5, receipt 101,25; reference 4%, nominal quarterly. DM %?|One quarter remains: full 99.5, receipt 101.25; reference 4%, quarterly nominal basis. DM %?",
      "options": [
        "3,035176%|3.035176%",
        "1%|1%",
        "7,035176%|7.035176%"
      ],
      "correct": 0,
      "explanation": "Period IRR nhân 4 rồi trừ reference.|Period IRR times 4 less reference.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi8-q05",
      "question": "Credit spread tăng có tự đổi QM cố định trong contract?|Does wider credit spread automatically change a contractually fixed QM?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Chỉ khi giá trên par|Only above par"
      ],
      "correct": 0,
      "explanation": "DM market và QM contract khác nhau.|Market DM and contractual QM differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi8-q06",
      "question": "Floater có loại bỏ liquidity và cap/floor risk không?|Does floating interest eliminate liquidity and cap/floor risk?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có ở mọi reset|Yes at every reset"
      ],
      "correct": 0,
      "explanation": "Reset không xóa mọi risk.|Resetting does not eliminate every risk.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi8-q07",
      "question": "Face 100, discount 4%,90/360. Price?|Face 100, discount 4%,90/360. Price?",
      "options": [
        "99|99",
        "101|101",
        "96|96"
      ],
      "correct": 0,
      "explanation": "Face trừ discount accrual.|Face less discount accrual.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi8-q08",
      "question": "Price 99, final 100,90/360. Add-on annual %?|Price 99, final 100,90/360. Annual add-on %?",
      "options": [
        "4,040404%|4.040404%",
        "4%|4%",
        "1%|1%"
      ],
      "correct": 0,
      "explanation": "Gain/price nhân 360/90.|Gain/price times 360/90.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi8-q09",
      "question": "Invest 100, add-on 4%,90/360. Final cash?|Invest 100, add-on 4%,90/360. Final cash?",
      "options": [
        "101|101",
        "99|99",
        "104|104"
      ],
      "correct": 0,
      "explanation": "Interest 1 cộng principal 100.|Interest 1 plus principal 100.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi8-q10",
      "question": "Price 99, final 100. HPR % trước annualize?|Price 99, final 100. HPR % before annualization?",
      "options": [
        "1,010101%|1.010101%",
        "4%|4%",
        "1%|1%"
      ],
      "correct": 0,
      "explanation": "Gain 1 trên invested 99.|Gain 1 over invested 99.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi8-q11",
      "question": "Discount quote dùng denominator nào?|What denominator does a discount quotation use?",
      "options": [
        "Maturity value|Maturity value",
        "Purchase price|Purchase price",
        "Coupon|Coupon"
      ],
      "correct": 0,
      "explanation": "Đây là lý do khác add-on.|This distinguishes it from add-on.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi8-q12",
      "question": "Cùng simple cash interest dương và actual days, đổi basis 360 sang 365 làm annualized add-on label?|Same positive simple cash interest and actual days, change basis 360 to 365. Annual add-on label?",
      "options": [
        "Tăng, cash không đổi|Increases, cash unchanged",
        "Cash tăng theo|Cash increases too",
        "Luôn bằng EAR|Always equals EAR"
      ],
      "correct": 0,
      "explanation": "Chỉ đổi annualization denominator convention.|Only the annualization convention changes.",
      "type": "application"
    }
  ],
  "recall": "Vì sao floater off-par không tự chứng minh reference đã đổi?|Why does an off-par floater not prove a changed reference?",
  "recallAnswer": "DM/QM mismatch, reset lag, options và liquidity có thể tác động; cần cash-flow model và price convention trước suy luận.|DM/QM mismatch, reset lags, options and liquidity can matter; establish model and price convention first."
});})();
