/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-mbs-features",
  "batch": 68,
  "pdfPage": 22,
  "moduleTitle": "Mortgage-Backed Security (MBS) Instrument and Market Features",
  "title": "MBS: khoản vay thế chấp, trả trước và cash-flow tranches|Mortgage-Backed Security (MBS) Instrument and Market Features",
  "lead": "Đi từ một khoản vay mua nhà đến pass-through, CMO và CMBS. Tự tính scheduled principal, prepayment, weighted average life và coverage của property; phân biệt bảo vệ tín dụng với bảo vệ timing.|Move from an individual mortgage to pass-throughs, CMOs and CMBS. Compute scheduled principal, prepayment, weighted average life and property coverage; distinguish credit protection from timing protection.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/mortgage-backed-security-mbs-instrument-and-market-features"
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
      "SIFMA · mathematical conventions, historical standard formulas",
      "https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf"
    ],
    [
      "Fannie Mae · issuer guarantee scope",
      "https://capitalmarkets.fanniemae.com/mortgage-backed-securities"
    ],
    [
      "Ginnie Mae · guaranty scope",
      "https://www.ginniemae.gov/s3/sites/default/files/assets/redirects/overview_ginnie_mae_guaranty_agreement_key_components.pdf"
    ],
    [
      "Federal Reserve · historical PAC/support explanation,not current legal guidance",
      "https://www.federalreserve.gov/boarddocs/supmanual/trading/trad_p4.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích prepayment risk và cách time tranching phân bổ rủi ro thời điểm principal.|Explain prepayment risk and how time tranching reallocates principal-timing risk.",
    "Mô tả các điều khoản và đặc điểm của residential mortgages được chứng khoán hóa.|Describe terms and features of residential mortgages used in securitization.",
    "Phân tích pass-through và CMO theo cấu trúc, dòng tiền và rủi ro.|Analyze pass-throughs and CMOs through structures, cash flows and risks.",
    "Phân tích đặc điểm và rủi ro của commercial mortgage-backed securities.|Analyze features and risks of commercial mortgage-backed securities."
  ],
  "losLinks": [
    [
      [
        "fi19-prepay",
        "fi19-contraction",
        "fi19-extension",
        "fi19-smm",
        "fi19-cpr",
        "fi19-psa",
        "fi19-wal",
        "fi19-sequential",
        "fi19-pac",
        "fi19-support"
      ],
      [
        "fi19-smm-convert",
        "fi19-cpr-convert",
        "fi19-psa-speed",
        "fi19-wal-formula"
      ]
    ],
    [
      [
        "fi19-mortgage",
        "fi19-amortization",
        "fi19-seasoning"
      ],
      [
        "fi19-payment",
        "fi19-scheduled"
      ]
    ],
    [
      [
        "fi19-pass",
        "fi19-netcoupon",
        "fi19-cmo",
        "fi19-wal",
        "fi19-sequential",
        "fi19-pac",
        "fi19-support",
        "fi19-guarantee"
      ],
      [
        "fi19-payment",
        "fi19-scheduled",
        "fi19-prepay-cash",
        "fi19-investor-interest",
        "fi19-wal-formula"
      ]
    ],
    [
      [
        "fi19-cmbs",
        "fi19-noi",
        "fi19-dscr",
        "fi19-ltv",
        "fi19-balloon",
        "fi19-defeasance",
        "fi19-yieldmaintenance"
      ],
      [
        "fi19-dscr-formula",
        "fi19-ltv-formula",
        "fi19-refinance-gap"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi19-prepayment",
      "title": "1. Người vay có quyền trả trước: ai giữ option?|1. Borrower prepayment rights: who owns the option?",
      "text": "Prepayment là hoàn principal sớm ngoài scheduled amortization, nếu contract cho phép. Nó không đồng nghĩa delinquency hoặc default. Với fixed-rate mortgage có thể refinance, lãi suất giảm tạo động cơ vay mới rẻ hơn để tất toán khoản cũ; nhà đầu tư nhận gốc sớm và phải tái đầu tư ở yield thấp hơn. Đó là contraction risk. Khi rates tăng, refinance chậm, expected cash life dài hơn và investor giữ tài sản coupon thấp lâu hơn: extension risk. Cả hai so với expectation ban đầu, không chỉ so final legal maturity. Moving house, bán property, cash surplus, credit access, phí refinance và các rào cản cũng ảnh hưởng; rate giảm không khiến mọi borrower trả ngay. Security mua giá premium có thể mất premium kinh tế khi gốc về sớm theo par, dù credit guarantee thực hiện đúng. Khi phân tích, hỏi ai được hưởng option và ai chịu thay đổi timing.|Prepayment returns principal ahead of scheduled amortization where contracts permit; it is not delinquency or default. Falling rates can make refinancing a fixed-rate mortgage attractive, returning investors’ principal sooner and forcing reinvestment at lower yields: contraction risk. Rising rates can slow refinancing and extend expected life, leaving investors holding low-coupon assets longer: extension risk. Both are relative to prior expectations, not merely final legal maturity. Moving, property sales, cash surpluses, credit access and refinancing costs also matter. A rate decline does not make every borrower refinance immediately. A premium-price investor may lose economic premium when principal returns at par even if a credit guarantee performs. Identify the option holder and the party bearing timing changes."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi19-loans",
      "title": "2. Đọc một residential mortgage từ hợp đồng|2. Read a residential mortgage contract",
      "text": "Mortgage tạo nghĩa vụ trả nợ và quyền bảo đảm bằng property theo jurisdiction. Đọc original principal, current balance, note rate, reset index/margin, payment frequency, remaining term, amortization, balloon, prepayment terms và recourse. Fixed-rate không đồng nghĩa mọi khoản đều level-payment hoặc fully amortizing: có interest-only period hoặc balloon. Adjustable-rate loans có reset dates, floors/caps và có thể payment shock; principal có thể không giảm nếu contract cho negative amortization. Credit analysis cần LTV tại ngày định giá, borrower income/debt burden, documentation, lien position, property condition và địa lý. Foreclosure rights không bảo đảm recovery ngay hoặc đủ: legal costs và sale timing có thể làm giảm thu hồi. Một mortgage dài 30 năm không cho biết MBS sẽ sống 30 năm vì amortization, prepayments và defaults thay cash path.|A mortgage combines a debt obligation with property security under local law. Inspect original/current principal, note rate, reset index/margin, payment frequency, remaining term, amortization, balloon, prepayment and recourse. Fixed-rate does not necessarily mean level-payment or fully amortizing; interest-only periods and balloons exist. Adjustable loans can have reset caps/floors, payment shocks and contractual negative amortization. Credit review considers dated LTV, borrower income/debt burden, documentation, lien priority, property condition and geography. Foreclosure rights do not ensure immediate full recovery because costs and sale timing matter. A 30-year mortgage does not establish a 30-year MBS life; amortization, prepayment and defaults alter cash paths."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "fi19-amort",
      "title": "3. Tách payment thành interest và scheduled principal|3. Split payment into interest and scheduled principal",
      "text": "Trong illustrative fixed-rate level-payment loan, monthly note rate bằng quoted nominal annual rate chia 12. Payment đủ trả interest trên opening balance và principal theo remaining schedule. Lúc đầu interest lớn vì balance cao; về sau scheduled principal tăng nếu không có thay đổi. Với loan 100.000, note 6% nominal monthly,360 payments cuối tháng, payment≈599,550525; first interest 500 và scheduled principal 99,550525. Chỉ 99,55 làm dư nợ giảm theo lịch, không phải toàn 599,55 là thu nhập hay principal. Đây là no-default contractual amortization trước extra prepayment và fees. Pool có loans khác tuổi/rate cần loan-level hoặc representative assumptions rõ; weighted average coupon/remaining maturity không tự tái tạo mọi cash flow chính xác. Nếu annual quote là effective thì không được chia 12 trực tiếp.|For the illustrative fixed-rate level-payment loan, the monthly rate is nominal annual note rate divided by 12. Each end-month payment covers opening-balance interest plus scheduled principal. Early interest is larger because the balance is larger; scheduled principal generally rises over time. A 100,000 loan at nominal 6% with 360 monthly payments has payment≈599.550525, first interest 500 and scheduled principal 99.550525. Only 99.55 is scheduled balance reduction; the full 599.55 is neither income nor principal. This is no-default contractual amortization before extra prepayment and fees. Mixed-age/rate pools require loan-level or explicit representative assumptions; weighted averages need not recreate all cash exactly. Effective annual rates cannot simply be divided by 12."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi19-speed",
      "title": "4. CPR, SMM và PSA: ba cách nói khác nhau|4. CPR, SMM and PSA: different measures",
      "text": "SMM là tỷ lệ unscheduled principal trả trong một tháng trên balance còn sau scheduled principal. CPR là annualized equivalent của monthly prepayment speed giả định duy trì 12 tháng; không dự báo chính xác số tiền của một pool đang amortize. CPR 6% cho SMM≈0,5143012832%, không đúng bằng 0,5%. PSA là benchmark speed theo tuổi khoản vay:100 PSA tăng CPR 0,2 percentage point mỗi tháng tới 6% ở tháng 30 rồi giữ 6%;200 PSA nhân đôi curve, nên tháng 10 CPR 4% và từ tháng 30 CPR 12%. Month là mortgage age/seasoning, không tự thời gian từ ngày phát hành security. Đây là conventions cho scenario, không lời hứa borrower trả. CPR/SMM đổi rate; muốn đổi ra dollars phải có scheduled balance. Hãy kiểm tra đơn vị decimal 0,06 với percent 6% trước bấm máy.|SMM is monthly unscheduled principal as a fraction of balance after scheduled principal. CPR annualizes a monthly speed held constant for 12 months; it is not an exact dollar forecast for an amortizing pool. CPR 6% implies SMM≈0.5143012832%, not exactly 0.5%. The 100-PSA benchmark raises CPR by 0.2 percentage point per loan-age month to 6% at month 30, then stays there.200 PSA doubles the curve: CPR 4% at month 10 and 12% from month 30. Age means mortgage seasoning, not automatically months since security issuance. These conventions define scenarios rather than borrower promises. Convert rates to dollars using the post-scheduled balance, and distinguish decimal 0.06 from percent 6%."
    },
    {
      "los": [
        3
      ],
      "id": "fi19-cash",
      "title": "5. Pass-through: từ gross note tới investor cash|5. Pass-through cash: gross note versus investor coupon",
      "text": "Mortgage pass-through chuyển phần sở hữu cash pool theo terms. Borrowers trả gross note interest; servicing/guarantee fees có thể làm net pass-through coupon thấp hơn. Trong case không delays, no defaults, opening 100.000, note 6%, net coupon 5,5% nominal monthly: borrower scheduled payment 599,550525; investor interest 458,333333 thay vì 500; fees 41,666667. Với CPR 6%, prepayment 513,789294 được tính trên 99.900,449475 sau scheduled principal. Investor nhận principal 613,339819 và total cash 1.071,673152; ending pool 99.386,660181. Đừng trừ fee khỏi principal lần nữa hoặc dùng net coupon tính borrower amortization. Actual securities có payment delay, cash factor, allocations và guarantee mechanics riêng; case này cô lập một tháng để hiểu mechanism, không mô phỏng mọi remittance rule.|A mortgage pass-through conveys interests in pool cash under its terms. Borrowers pay gross note interest while servicing/guarantee fees can reduce the investor coupon. In a no-delay, no-default case with opening 100,000, note 6% and net nominal coupon 5.5%, borrower scheduled payment is 599.550525, investor interest 458.333333 and fees 41.666667. At CPR 6%, prepayment 513.789294 applies to 99,900.449475 after scheduled principal. Investors receive principal 613.339819 and total cash 1,071.673152; ending pool balance is 99,386.660181. Do not deduct the fee from principal again or amortize the borrower at the net investor coupon. Real remittance delays, factors, allocations and guarantees vary; this isolates one month rather than modeling every deal."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi19-wal",
      "title": "6. WAL và maturity: thời điểm thu hồi vốn|6. WAL and maturity: timing of principal recovery",
      "text": "Weighted average life dùng principal payment làm trọng số, đo thời gian bình quân hoàn lại gốc theo cash path giả định. Nếu pool 100 trả principal 20 ở năm 1,30 ở năm 2,50 ở năm 3 thì WAL 2,3 năm. Không đưa coupons vào weights, không discount principal và không gọi WAL là Macaulay duration. Nếu principal về 40,40,20 ở cùng ba ngày thì WAL 1,8: contraction dù final maturity vẫn năm 3. Cash path có defaults/losses phải nêu denominator là principal dự kiến thu hồi hay original principal theo convention; trong ví dụ tất cả 100 được hoàn đủ nên không có ambiguity. WAL thay theo prepayment scenario; nó không guarantee kỳ hạn. Với investor cần tiền đúng năm 2, một WAL 2 không đảm bảo toàn bộ principal tới năm 2.|Weighted average life uses principal-payment weights to measure average principal-return time under an assumed path. Principal 20 at year 1,30 at year 2 and 50 at year 3 gives WAL 2.3 years. Do not include coupons, discount principal or call WAL Macaulay duration. Payments 40,40,20 instead give WAL 1.8 despite the same final year 3. Paths with losses require an explicit convention for expected recovered versus original principal; our example repays all 100, avoiding that ambiguity. WAL varies by prepayment scenario and is not a guaranteed term. WAL 2 does not ensure all principal arrives by year 2."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi19-sequential",
      "title": "7. Sequential-pay CMO: chia thứ tự principal|7. Sequential-pay CMOs: principal ordering",
      "text": "CMO phân bổ cash mortgage collateral sang các classes. Trong simple sequential-pay structure, principal trả hết A rồi tới B; các lớp còn dư nợ vẫn nhận interest theo coupon và waterfall đã cho. Với A 60, B 40, pool principal 25: A nhận 25, B 0, dư A 35/B 40. Kỳ sau principal 50: A nhận 35, B 15, dư B 25. Đây là time tranching: nó thay principal timing và exposure với prepayment, không tự xác định default-loss seniority. A trả trước không có nghĩa A không extension risk; B có thể nhận sớm khi prepayments nhanh. Để so credit, đọc loss allocation và collateral guarantee riêng. Trong case bỏ defaults, fees và interest khỏi bảng principal, không suy rằng các khoản đó bằng 0 trong giao dịch thật.|A CMO reallocates mortgage collateral cash among classes. In a simple sequential structure, principal pays A fully before B, while outstanding classes receive their defined interest under the stated waterfall. With A 60, B 40 and pool principal 25, A receives 25, B 0, leaving 35/40. The next principal 50 pays A 35 and B 15, leaving B 25. This changes timing and prepayment exposure, not automatically default-loss rank. Early-pay A still faces possible extension; B can receive earlier under fast prepayments. Inspect separate loss allocation and guarantees for credit priority. This principal illustration excludes defaults, fees and interest without implying they are absent in actual transactions."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi19-pac",
      "title": "8. PAC và support: ổn định có điều kiện|8. PAC and support: conditional stabilization",
      "text": "Planned amortization class nhắm một principal schedule trong phạm vi prepayment assumptions; support/companion tranches nhận phần biến động còn lại để PAC ổn định hơn. Giả kỳ này PAC target 10 và available pool principal 18 thì PAC 10, support 8 nếu balances/terms cho phép. Nếu available 7, support không thể tạo thêm 3; target có thể miss trừ nguồn đã được quy định riêng. Khi prepayment rất nhanh, support có thể trả hết, không còn buffer cho các tháng sau. Một đường prepayment biến động còn có thể làm phạm vi bảo vệ thực tế thu hẹp dù từng tháng nằm trong initial band. Vì vậy PAC collar không phải bảo lãnh maturity; support thường có timing volatility cao hơn. Hãy đọc priority giữa các PAC, số dư support, seasoning và scenario path, không chỉ initial range trên brochure.|A planned amortization class targets a principal schedule within prepayment assumptions; support/companion classes absorb the variable remainder. If this period’s PAC target is 10 and pool principal 18, PAC receives 10 and support 8, subject to balances/terms. If only 7 arrives, support cannot create 3; the target can be missed absent a separately specified source. Very fast prepayments can retire support and remove later protection. Variable prepayment paths can narrow effective protection even when monthly speeds sit inside the initial band. A PAC collar is not a maturity guarantee; support generally bears greater timing volatility. Inspect PAC priorities, remaining support, seasoning and the path rather than only an initial range."
    },
    {
      "los": [
        3
      ],
      "id": "fi19-guarantee",
      "title": "9. Agency, non-agency và phạm vi bảo lãnh|9. Agency, non-agency and guarantee scope",
      "text": "Không dùng chữ agency như một bảo lãnh chính phủ duy nhất. Trong US examples được dẫn, Fannie Mae công bố obligation của mình cho timely principal/interest và nói certificates không phải US-government obligations. Ginnie Mae mô tả guarantee được full faith and credit của Hoa Kỳ bảo đảm trong phạm vi chương trình. Đọc đúng provider, instrument và promise; không suy ra mọi issuer mang nhãn agency có cùng status. Non-agency/private-label RMBS cần phân tích borrower, pool, enhancements và tranche loss allocation theo terms. Ngay cả khi promised principal/interest được bảo vệ, investor vẫn có market-price, prepayment, reinvestment và premium exposure. Guarantee không hứa giữ resale price 103 hoặc giữ principal outstanding đủ 10 năm. So sánh một pool par 100 và giá mua 103 để thấy credit repayment 100 vẫn có thể tạo economic loss tùy coupons/timing.|Agency is not a single universal government guarantee. In the cited US examples, Fannie Mae discloses its own timely principal/interest guarantee and says its certificates are not US-government obligations. Ginnie Mae describes full-faith-and-credit backing for its program guarantee. Read the actual provider, instrument and promise rather than equate every agency label. Private-label RMBS require borrower, pool, enhancement and tranche-loss analysis. Even protected promised principal/interest leaves market-price, prepayment, reinvestment and premium exposure. A guarantee does not promise a resale price 103 or keep principal outstanding for 10 years. Repayment of par 100 after purchase at 103 can still produce an economic loss depending on coupons and timing."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi19-risk",
      "title": "10. Negative convexity và kiểm tra scenario|10. Negative convexity and scenario analysis",
      "text": "Với borrower prepayment option có giá trị, lãi suất giảm có thể tăng refinance, giới hạn price upside; lãi suất tăng có thể kéo dài cash life và tăng downside. Đây là cơ chế negative convexity thường gặp, không khẳng định mọi MBS có negative convexity tại mọi rate level. Dùng effective duration/convexity với cash-flow model đổi khi curve đổi; fixed-cash YTM duration không nắm hết option. Volatility, loan age, burnout, credit constraints, geography và turnover làm prepayment model khác nhau. IO/PO strips là phần mở rộng: IO chỉ nhận interest, có thể mất cash khi principal trả nhanh; PO nhận principal, thường được lợi về timing khi prepayment nhanh nhưng giá còn phụ thuộc discount và credit. Không viết IO/PO có payoff giống fixed bond hoặc mọi rate move chỉ có một hướng effect. Luôn kiểm tra base, fast và slow prepayment kèm credit/liquidity stress.|When borrower options are valuable, falling rates can accelerate refinancing and limit price upside; higher rates can extend cash life and increase downside. This explains common negative convexity, not a claim that every MBS is negatively convex at every rate. Effective duration/convexity use rate-dependent cash-flow models; fixed-cash YTM duration misses option changes. Volatility, seasoning, burnout, credit access, geography and turnover affect prepayment models. As enrichment, IO strips receive interest and can lose receipts after rapid principal return; PO strips receive principal and often benefit from faster timing, but value also depends on discounting and credit. Neither has ordinary fixed-bond cash flows or a universal one-factor price rule. Test base, fast and slow paths alongside credit/liquidity stress."
    },
    {
      "los": [
        4
      ],
      "id": "fi19-cmbs",
      "title": "11. CMBS: property cash trả khoản vay|11. CMBS: property cash services the loan",
      "text": "Commercial mortgages được bảo đảm bằng income-producing property như office, retail, hotel, industrial hoặc multifamily trong structures liên quan. Nguồn debt service thường dựa vào rental/operating cash, khác household salary. Tenant concentration, lease expiries, vacancy, market rents, operating costs, capex, reserves, location và property type cần phân tích. NOI trong case là gross property income trừ operating expenses, trước debt service; để ra eligible CFADS có thể cần trừ thêm capex/reserves theo documents. DSCR phải dùng numerator đã định nghĩa và scheduled interest+principal cùng kỳ. LTV phải dùng loan balance và property value cùng ngày, cùng perimeter. CMBS pool có thể rất tập trung hoặc single-asset/single-borrower; không tự đa dạng vì có chữ securitization. Special servicer xử lý workouts theo vai trò, không guarantee cash.|Commercial mortgages are secured by income-producing properties such as offices, retail, hotels, industrial or relevant multifamily properties. Debt service usually depends on property operations rather than household salary. Review tenant concentration, lease expiry, vacancy, rents, costs, capex, reserves, location and property type. Our NOI is property income after operating expenses, before debt service; eligible CFADS may require further capex/reserve adjustments. DSCR uses a defined numerator and same-period scheduled interest plus principal. LTV matches balance and property value by date and perimeter. CMBS can be concentrated or single-asset/single-borrower; securitization alone does not establish diversification. Special servicers manage workouts rather than guarantee cash."
    },
    {
      "los": [
        4
      ],
      "id": "fi19-balloon",
      "title": "12. Balloon và refinance: DSCR tốt vẫn có thể thiếu tiền|12. Balloon refinancing: good DSCR can hide a cash gap",
      "text": "Một commercial loan có thể amortize theo 30-year schedule nhưng mature sau 10 năm, để lại balloon lớn. DSCR trước maturity có thể trên 1, trong khi borrower không đủ cash trả balloon hoặc không vay lại được khi property value giảm và underwriting thắt chặt. Case có NOI 12, annual scheduled debt service 8, loan balloon 80, value 100: DSCR 1,5 và LTV 80%. Khi NOI giảm 8, value 80: DSCR 1 nếu debt service vẫn 8 và LTV 100%. New lender chỉ cho 65% stressed value thì proceeds 52, thiếu 28 so với balloon 80 trước fees, cash contribution và repayment khác. Không dùng 1,0 DSCR này làm maturity coverage cho balloon; đây là operating-year comparator. Phải chạy maturity-date sources/uses riêng. Một refinancing shortfall không tự là legal default trước due date nhưng là risk cần xử lý.|A commercial loan can amortize over 30 years yet mature in 10, leaving a large balloon. Pre-maturity DSCR above 1 can coexist with insufficient balloon cash or refinancing capacity after falling values and tighter underwriting. With NOI 12, annual scheduled service 8, balloon 80 and value 100, DSCR is 1.5 and LTV 80%. Stress NOI 8/value 80 produces operating-year DSCR 1 at unchanged service 8 and LTV 100%. A new lender at 65% of stressed value provides 52, leaving 28 versus the balloon 80 before fees, borrower cash or other repayment. The operating DSCR is not balloon coverage; run a separate maturity-date sources-and-uses analysis. A refinance shortfall signals risk without automatically establishing legal default before payment is due."
    },
    {
      "los": [
        4
      ],
      "id": "fi19-protection",
      "title": "13. Call protection: lockout, penalty và defeasance|13. Call protection: lockout, penalties and defeasance",
      "text": "Commercial loans thường có restrictions làm prepayment ít tùy ý hơn. Lockout cấm voluntary prepayment trong giai đoạn quy định; penalty tính khoản phí; yield maintenance nhằm bù investor theo công thức discount đã định khi khoản vay trả sớm. Defeasance thường thay property collateral bằng eligible securities tạo cash flows đáp ứng nghĩa vụ theo documents, chứ không chỉ là trả một khoản phí hoặc xóa debt. Các cơ chế này có thể giảm contraction risk nhưng không xóa default, collateral loss, servicing, liquidity hoặc balloon refinance risk. Đọc exceptions, costs, eligibility, release provisions và enforcement theo jurisdiction. Structural call protection từ priority/waterfall khác restriction ở từng loan. Không thấy voluntary prepay không có nghĩa default recoveries luôn tới đúng maturity; loan extensions/workouts có thể làm cash về chậm.|Commercial loans often restrict voluntary prepayment. Lockouts prohibit it for a specified period; penalties impose charges; yield maintenance seeks contractual compensation using a defined discount formula. Defeasance typically substitutes eligible securities cash flows for property collateral under documents, rather than merely paying a fee or canceling debt. These can reduce contraction risk without eliminating default, collateral loss, servicing, liquidity or balloon refinancing risk. Inspect exceptions, costs, eligibility, releases and local enforcement. Structural call protection differs from individual-loan restrictions. Lack of voluntary prepayment does not ensure timely default recovery; extensions and workouts can delay cash."
    },
    {
      "los": [
        1,
        2,
        3,
        4
      ],
      "id": "fi19-decision",
      "title": "14. Quy trình phân tích một MBS|14. An MBS analysis process",
      "text": "Bắt đầu bằng loan terms, borrower/property quality và guarantee scope. Tiếp theo xây contractual schedule, tách note interest, scheduled principal, fees và net investor coupon. Áp prepayment trên balance sau scheduled principal; thêm defaults, recoveries và delay nếu scenario có. Sau đó phân bổ từng cash type theo tranche rules, tính WAL và xem maturity/priority constraints. Với PAC kiểm tra support balance theo cả path; với CMBS thêm debt-service stress và balloon sources/uses. Cuối cùng định giá/so yield dưới assumptions nhất quán, hỏi price có phản ánh option, credit, liquidity và model risk chưa. Nếu thiếu data, ghi rõ điều chưa kết luận. Gợi ý tự luyện: giải thích vì sao cùng guarantee và coupon nhưng hai pools khác seasoning/prepay incentives vẫn có price khác nhau.|Begin with loan terms, borrower/property quality and guarantee scope. Build the contractual schedule separating note interest, scheduled principal, fees and net investor coupon. Apply prepayment after scheduled principal and incorporate defaults, recoveries and delays if modeled. Allocate each cash type by tranche rules, compute WAL and inspect maturity/priority constraints. Track PAC support over the full path; add debt-service stress and balloon sources/uses for CMBS. Compare values/yields under consistent assumptions and consider option, credit, liquidity and model risk. State what missing data prevents you from concluding. Practice explaining why equal-guarantee/equal-coupon pools can have different prices because of seasoning and refinancing incentives."
    }
  ],
  "concepts": [
    {
      "id": "fi19-prepay",
      "title": "Trả gốc trước lịch|Prepayment",
      "preview": "Unscheduled principal, khác default.|Unscheduled principal, distinct from default.",
      "text": "Borrower có thể tất toán hoặc trả thêm theo quyền và costs trong contract; scheduled amortization không phải prepayment.|Borrowers may repay early under contractual rights and costs; scheduled amortization is not prepayment.",
      "example": "Principal scheduled 100, extra 500: chỉ 500 là prepay.|Scheduled principal 100 plus extra 500: only 500 is prepayment.",
      "aliases": [
        "prepayment",
        "unscheduled principal"
      ],
      "related": [
        "fi19-contraction",
        "fi19-extension",
        "fi19-smm"
      ]
    },
    {
      "id": "fi19-contraction",
      "title": "Rủi ro gốc về sớm|Contraction risk",
      "preview": "Principal về nhanh hơn expectation.|Principal returns faster than expected.",
      "text": "Có thể cần reinvest ở yield thấp và mất premium kinh tế; không phải principal default.|May force lower-yield reinvestment or economic premium loss; not principal default.",
      "example": "Rates giảm, refinance nhanh, expected WAL co lại.|Falling rates accelerate refinance and shorten expected WAL.",
      "aliases": [
        "contraction risk"
      ],
      "related": []
    },
    {
      "id": "fi19-extension",
      "title": "Rủi ro gốc về chậm|Extension risk",
      "preview": "Principal về chậm hơn expectation.|Principal returns later than expected.",
      "text": "Cash life kéo dài; so expectation ban đầu. CMBS balloon/workout có cơ chế riêng.|Cash life lengthens relative to expectations; CMBS balloons/workouts have separate mechanisms.",
      "example": "Rates tăng làm borrower ít refinance hơn.|Higher rates reduce borrower refinancing.",
      "aliases": [
        "extension risk"
      ],
      "related": []
    },
    {
      "id": "fi19-mortgage",
      "title": "Khoản vay có bảo đảm bằng bất động sản|Mortgage loan",
      "preview": "Debt obligation và property claim theo luật.|Debt obligation plus property security under law.",
      "text": "Đọc payment, rate, lien, recourse, amortization và prepayment; foreclosure có costs/delay.|Read payments, rate, lien, recourse, amortization and prepayment; foreclosure has costs/delays.",
      "example": "Loan 100.000 với property collateral không guarantee recovery 100.000.|A 100,000 property-secured loan does not guarantee 100,000 recovery.",
      "aliases": [
        "mortgage loan",
        "residential mortgage"
      ],
      "related": []
    },
    {
      "id": "fi19-amortization",
      "title": "Trả giảm dần gốc theo lịch|Scheduled amortization",
      "preview": "Payment trừ note interest.|Payment less note interest.",
      "text": "Dùng gross note rate để tính borrower schedule; net investor coupon dùng cho investor interest.|Use the gross note rate for the borrower schedule; the net coupon determines investor interest.",
      "example": "599,550525−500=99,550525 scheduled principal.|599.550525−500=99.550525 scheduled principal.",
      "aliases": [
        "scheduled amortization",
        "scheduled principal"
      ],
      "related": []
    },
    {
      "id": "fi19-seasoning",
      "title": "Tuổi khoản vay|Seasoning",
      "preview": "Số tháng từ origination, không tự issue date.|Months from origination, not automatically issue date.",
      "text": "Tuổi và remaining maturity có thể ảnh hưởng prepayment; PSA dùng mortgage age.|Age and remaining maturity can affect prepayment; PSA uses mortgage age.",
      "example": "Khoản vay đã 20 tháng dù pool phát hành hôm nay.|A loan may be 20 months old when its pool is issued today.",
      "aliases": [
        "seasoning",
        "mortgage age"
      ],
      "related": []
    },
    {
      "id": "fi19-smm",
      "title": "Tỷ lệ trả trước một tháng|Single monthly mortality",
      "preview": "Monthly unscheduled principal rate.|Monthly unscheduled principal rate.",
      "text": "SMM áp vào balance sau scheduled principal trong no-default case; không chia CPR 12 như exact identity.|SMM applies after scheduled principal in the no-default case; CPR/12 is not the exact identity.",
      "example": "CPR 6%⇒SMM 0,5143012832%.|CPR 6%⇒SMM 0.5143012832%.",
      "aliases": [
        "single monthly mortality",
        "SMM"
      ],
      "related": [
        "fi19-cpr",
        "fi19-psa",
        "fi19-amortization"
      ]
    },
    {
      "id": "fi19-cpr",
      "title": "Tỷ lệ trả trước quy đổi năm|Conditional prepayment rate",
      "preview": "Annualized monthly prepayment speed.|Annualized monthly prepayment speed.",
      "text": "Giả monthly speed giữ nguyên 12 tháng; không là guaranteed yearly dollar cash trên opening amortizing pool.|Assumes a constant monthly speed for 12 months; not guaranteed dollar cash on an amortizing opening pool.",
      "example": "SMM 0,5%⇒CPR 5,837719%.|SMM 0.5%⇒CPR 5.837719%.",
      "aliases": [
        "conditional prepayment rate",
        "CPR"
      ],
      "related": []
    },
    {
      "id": "fi19-psa",
      "title": "Benchmark PSA|PSA benchmark",
      "preview": "Curve CPR theo loan age.|A loan-age CPR curve.",
      "text": "100 PSA:0,2 pp/tháng tới 6% ở tháng 30; PSA scale nhân curve chứ không cộng percentage points.|100 PSA:0.2 pp per month to 6% at month 30; PSA speed scales the curve rather than adds percentage points.",
      "example": "200 PSA, month 10: CPR 4%; month 30:12%.|200 PSA, month 10: CPR 4%; month 30:12%.",
      "aliases": [
        "PSA",
        "Public Securities Association benchmark"
      ],
      "related": []
    },
    {
      "id": "fi19-pass",
      "title": "Chứng khoán chuyển dòng tiền pool|Mortgage pass-through",
      "preview": "Nhận cash theo interest/principal pool và terms.|Receives pool interest/principal under terms.",
      "text": "Net coupon có thể thấp hơn gross note sau fees; timing và guarantee mechanics theo security.|The net coupon may fall below gross note rates after fees; timing/guarantees are security-specific.",
      "example": "Gross 6%, net 5,5% không thay borrower amortization rate.|Gross 6%, net 5.5% does not change borrower amortization rate.",
      "aliases": [
        "mortgage pass-through",
        "pass-through security"
      ],
      "related": [
        "fi19-netcoupon",
        "fi19-guarantee",
        "fi19-wal"
      ]
    },
    {
      "id": "fi19-netcoupon",
      "title": "Coupon ròng cho investor|Net pass-through coupon",
      "preview": "Rate dùng cho investor interest.|Rate for investor interest.",
      "text": "Đừng dùng để amortize borrower loan. Fee deduction không được lặp ở principal.|Do not amortize borrowers with it or deduct fees again from principal.",
      "example": "100.000 × 5,5%/12=458,333333.|100,000 × 5.5%/12=458.333333.",
      "aliases": [
        "net pass-through coupon",
        "net coupon"
      ],
      "related": []
    },
    {
      "id": "fi19-wal",
      "title": "Thời gian hoàn gốc bình quân|Weighted average life",
      "preview": "Principal-weighted time.|Principal-weighted time.",
      "text": "Không dùng interest, PV hoặc duration weights. Ghi scenario và đơn vị thời gian.|Exclude interest, PV and duration weights. State scenario and time unit.",
      "example": "20,30,50 ở năm 1,2,3 cho 2,3 năm.|20,30,50 at years 1,2,3 gives 2.3 years.",
      "aliases": [
        "weighted average life",
        "WAL"
      ],
      "related": []
    },
    {
      "id": "fi19-cmo",
      "title": "Nghĩa vụ thế chấp có nhiều lớp|Collateralized mortgage obligation",
      "preview": "Phân bổ mortgage cash sang tranches.|Allocates mortgage cash among tranches.",
      "text": "Time allocation không tự loss rank; đọc interest/principal và credit rules riêng.|Time allocation does not establish loss rank; read separate interest, principal and credit rules.",
      "example": "Sequential A nhận principal trướcB.|Sequential A receives principal beforeB.",
      "aliases": [
        "collateralized mortgage obligation",
        "CMO"
      ],
      "related": [
        "fi19-sequential",
        "fi19-pac",
        "fi19-support"
      ]
    },
    {
      "id": "fi19-sequential",
      "title": "Trả gốc tuần tự|Sequential-pay tranche",
      "preview": "Principal trả một lớp rồi lớp sau.|Principal pays one class before the next.",
      "text": "Lớp chưa nhận principal vẫn có stated interest theo terms; timing không guarantee.|Classes waiting for principal can still receive contractual interest; timing is not guaranteed.",
      "example": "A 60, B 40, principal 25⇒A 25, B 0.|A 60, B 40, principal 25⇒A 25, B 0.",
      "aliases": [
        "sequential-pay",
        "sequential principal"
      ],
      "related": []
    },
    {
      "id": "fi19-pac",
      "title": "Lớp trả gốc theo kế hoạch|Planned amortization class",
      "preview": "Target principal schedule với conditional support.|Target principal schedule with conditional support.",
      "text": "Collar không maturity guarantee; support depletion và path dependence có thể làm schedule miss.|A collar is not a maturity guarantee; support depletion and path dependence can break schedules.",
      "example": "Target 10, available 18⇒PAC 10 nếu terms/balances cho phép.|Target 10, available 18⇒PAC 10 if terms/balances allow.",
      "aliases": [
        "planned amortization class",
        "PAC"
      ],
      "related": [
        "fi19-support",
        "fi19-wal"
      ]
    },
    {
      "id": "fi19-support",
      "title": "Lớp hấp thụ biến động timing|Support tranche",
      "preview": "Nhận residual principal sau PAC priority.|Receives residual principal after PAC priority.",
      "text": "Support không tạo missing cash; không tự cùng nghĩa với credit loss equity.|Support cannot create missing cash; not automatically the credit first-loss equity.",
      "example": "Available 18−PAC 10=8; available 7 không tạo thêm 3.|Available 18−PAC 10=8; available 7 cannot create 3 more.",
      "aliases": [
        "support tranche",
        "companion tranche"
      ],
      "related": []
    },
    {
      "id": "fi19-guarantee",
      "title": "Phạm vi bảo lãnh MBS|MBS guarantee scope",
      "preview": "Provider và promised payments phải xác định.|Identify provider and promised payments.",
      "text": "Không tự guarantee market price, prepayment timing hoặc premium. Agency providers có legal status khác nhau.|Does not automatically protect market price, prepayment timing or premium; agency providers differ legally.",
      "example": "Principal par 100 được bảo vệ không bảo vệ giá mua 103.|Protected par 100 does not protect a purchase price 103.",
      "aliases": [
        "MBS guarantee",
        "agency guarantee"
      ],
      "related": []
    },
    {
      "id": "fi19-cmbs",
      "title": "Chứng khoán khoản vay BĐS thương mại|Commercial mortgage-backed security",
      "preview": "Claims dựa trên commercial mortgage pools.|Claims backed by commercial mortgages.",
      "text": "Review property cash, tenants, concentration, servicer, priority, balloon và protections.|Review property cash, tenants, concentration, servicing, priority, balloons and protections.",
      "example": "Single-asset office CMBS có tenant concentration cao.|Single-office CMBS can have high tenant concentration.",
      "aliases": [
        "commercial mortgage-backed securities",
        "CMBS"
      ],
      "related": [
        "fi19-noi",
        "fi19-dscr",
        "fi19-ltv",
        "fi19-balloon"
      ]
    },
    {
      "id": "fi19-noi",
      "title": "Thu nhập hoạt động property|Net operating income",
      "preview": "Property income sau operating expenses.|Property income after operating expenses.",
      "text": "Case dùng trước debt service; capex/reserves có thể phải trừ khi chuyển sang eligible CFADS.|Before debt service in this case; capex/reserves may require deductions for eligible CFADS.",
      "example": "Income 20, costs 8⇒NOI 12 trước loan payments.|Income 20, costs 8⇒NOI 12 before loan payments.",
      "aliases": [
        "net operating income",
        "NOI"
      ],
      "related": []
    },
    {
      "id": "fi19-dscr",
      "title": "Tỷ số khả năng trả nợ property|Property debt-service coverage ratio",
      "preview": "Defined eligible cash chia scheduled debt service.|Defined eligible cash divided by scheduled debt service.",
      "text": "Cùng kỳ, principal+interest; operating-year ratio không tự balloon coverage và dưới 1 không tự legal default.|Same-period principal+interest; operating coverage is not balloon coverage and below 1 is not automatically legal default.",
      "example": "NOI 12, eligible không adjustments, service 8⇒1,5.|NOI 12, no eligibility adjustments, service 8⇒1.5.",
      "aliases": [
        "debt-service coverage ratio",
        "DSCR"
      ],
      "related": []
    },
    {
      "id": "fi19-ltv",
      "title": "Tỷ số khoản vay trên giá trị property|Loan-to-value ratio",
      "preview": "Loan balance chia property value.|Loan balance divided by property value.",
      "text": "Cùng ngày và perimeter; không probability of default hoặc tỷ lệ borrower equity.|Use a common date/perimeter; neither default probability nor borrower equity share.",
      "example": "80/100=80%; value 80 thì LTV 100%.|80/100=80%; value 80 gives LTV 100%.",
      "aliases": [
        "loan-to-value",
        "LTV"
      ],
      "related": []
    },
    {
      "id": "fi19-balloon",
      "title": "Rủi ro hoàn gốc lớn khi đáo hạn|Balloon refinancing risk",
      "preview": "Dư gốc lớn cần cash hoặc loan mới.|Large remaining principal needs cash or new funding.",
      "text": "DSCR trước đáo hạn tốt không đủ; stress value, loan sizing, rate và borrower cash.|Strong pre-maturity DSCR is insufficient; stress value, loan sizing, rates and borrower cash.",
      "example": "Balloon 80, new loan 52⇒gap 28 trước fees/cash.|Balloon 80, new loan 52⇒gap 28 before fees/cash.",
      "aliases": [
        "balloon risk",
        "refinancing risk"
      ],
      "related": [
        "fi19-dscr",
        "fi19-ltv",
        "fi19-defeasance"
      ]
    },
    {
      "id": "fi19-defeasance",
      "title": "Thay tài sản bảo đảm theo điều kiện|Defeasance",
      "preview": "Thay property bằng eligible cash-flow collateral.|Substitutes eligible cash-flow collateral for property.",
      "text": "Không chỉ fee hay debt cancellation; match cash obligations theo documents.|Not merely a fee or debt cancellation; cash obligations must match under documents.",
      "example": "Securities đủ điều kiện thay collateral để đáp ứng scheduled debt cash.|Qualifying securities replace collateral to meet scheduled debt cash.",
      "aliases": [
        "defeasance"
      ],
      "related": [
        "fi19-yieldmaintenance",
        "fi19-balloon"
      ]
    },
    {
      "id": "fi19-yieldmaintenance",
      "title": "Bù đắp yield theo hợp đồng|Yield maintenance",
      "preview": "Prepayment compensation theo formula.|Contractual prepayment compensation.",
      "text": "Không tự xóa default hoặc maturity/refinancing risk; discount assumption và exceptions matter.|Does not eliminate default or refinancing risk; discount assumptions and exceptions matter.",
      "example": "Prepay sớm có thể phải trả compensation ngoài par.|Early payoff may require compensation beyond par.",
      "aliases": [
        "yield maintenance"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi19-payment",
      "name": "Monthly level payment|Monthly level payment",
      "eq": "PMT=frac(B_0×r;1−(1+r)^{−n})",
      "vars": "B_0: loan opening principal; r: nominal annual note rate/12 trong case; n: số tháng còn; PMT: cuối mỗi tháng, no default/prepay. r=0 thì PMT=B_0/n.|B_0: opening loan principal; r: nominal annual note rate/12 in this case; n: remaining months; PMT: end-month, no default/prepay. At r=0, PMT=B_0/n.",
      "example": "100.000, r 0,005, n 360⇒599,550525.|100,000, r 0.005, n 360⇒599.550525.",
      "trap": "Không dùng net pass-through coupon.|Do not use the net pass-through coupon."
    },
    {
      "id": "fi19-scheduled",
      "name": "Scheduled principal tháng|Monthly scheduled principal",
      "eq": "SP_t=PMT−B_{t−1}r",
      "vars": "SP_t: gốc theo lịch tháng t; B_{t−1}: opening loan balance; r: monthly note rate; PMT: scheduled gross payment.|SP_t: month-t scheduled principal; B_{t−1}: opening balance; r: monthly note rate; PMT: scheduled gross payment.",
      "example": "599,550525−100.000 × 0,005=99,550525.|599.550525−100,000 × 0.005=99.550525.",
      "trap": "Borrower interest không giống net investor interest.|Borrower interest differs from net investor interest."
    },
    {
      "id": "fi19-smm-convert",
      "name": "CPR sang SMM|CPR to SMM",
      "eq": "SMM=1−(1−CPR)^{frac(1;12)}",
      "vars": "CPR: annualized prepayment fraction; SMM: monthly fraction; constant speed 12 tháng; decimals từ 0 tới 1.|CPR: annualized prepayment fraction; SMM: monthly fraction; constant speed 12 months; decimals from 0 to 1.",
      "example": "CPR 0,06⇒SMM 0,005143012832.|CPR 0.06⇒SMM 0.005143012832.",
      "trap": "SMM 0,005143 là 0,5143%, không 0,005143%.|SMM 0.005143 means 0.5143%, not 0.005143%."
    },
    {
      "id": "fi19-cpr-convert",
      "name": "SMM sang CPR|SMM to CPR",
      "eq": "CPR=1−(1−SMM)^{12}",
      "vars": "SMM: monthly prepayment fraction; CPR: annualized fraction nếu speed giữ nguyên 12 tháng.|SMM: monthly prepayment fraction; CPR: annualized fraction at unchanged 12-month speed.",
      "example": "SMM 0,005⇒CPR 0,05837719309≈5,837719%.|SMM 0.005⇒CPR 0.05837719309≈5.837719%.",
      "trap": "Không annualize bằng nhân 12 như exact result.|Multiplying by 12 is not the exact result."
    },
    {
      "id": "fi19-prepay-cash",
      "name": "Dollar prepayment và closing balance|Dollar prepayment and closing balance",
      "eq": "PP_t=SMM_t(B_{t−1}−SP_t)",
      "vars": "PP_t: extra principal tháng t; SMM_t: decimal; B_{t−1}: opening principal; SP_t: scheduled principal; no defaults/recoveries/delays. Closing=B_{t−1}−SP_t−PP_t.|PP_t: month-t extra principal; SMM_t: decimal; B_{t−1}: opening principal; SP_t: scheduled principal; no defaults/recoveries/delays. Closing=B_{t−1}−SP_t−PP_t.",
      "example": "0,005143012832 × 99.900,449475=513,789294.|0.005143012832 × 99,900.449475=513.789294.",
      "trap": "Áp sau scheduled principal, không trên gross payment.|Apply after scheduled principal, not to gross payment."
    },
    {
      "id": "fi19-psa-speed",
      "name": "PSA curve theo loan age|Loan-age PSA curve",
      "eq": "CPR_t=frac(p;100)min(0.002t;0.06)",
      "vars": "p: PSA quote dạng 100/200; t: loan-age month integer≥1; CPR_t: annualized decimal;100 PSA cap 6%, không cap mọi scale 6%.|p: PSA quote such as 100/200; t: loan-age month integer≥1; CPR_t: annualized decimal;100 PSA caps at 6%, not every scaled curve.",
      "example": "p 200, t 10⇒2 × 0,02=0,04; t 30⇒0,12.|p 200, t 10⇒2 × 0.02=0.04; t 30⇒0.12.",
      "trap": "Tuổi loan khác tuổi security.|Loan age differs from security age."
    },
    {
      "id": "fi19-investor-interest",
      "name": "Net investor interest tháng|Monthly net investor interest",
      "eq": "I_t=frac(B_{t−1}c;12)",
      "vars": "B_{t−1}: opening pool principal; c: net nominal annual coupon decimal; I_t: monthly cash giả không delay; no default.|B_{t−1}: opening pool principal; c: net nominal annual decimal coupon; I_t: monthly cash assuming no delay/default.",
      "example": "100.000 × 0,055/12=458,333333.|100,000 × 0.055/12=458.333333.",
      "trap": "Extra principal không phải interest income.|Extra principal is not interest income."
    },
    {
      "id": "fi19-wal-formula",
      "name": "Weighted average life|Weighted average life",
      "eq": "WAL=frac(Σ_t(t×P_t);Σ_t(P_t))",
      "vars": "t: thời gian từ settlement tới principal payment, năm trong case; P_t: principal hoàn tại t; full original principal repaid; không discount.|t: time from settlement to principal payment, years here; P_t: principal returned at t; full original principal repaid; no discounting.",
      "example": "(1 × 20+2 × 30+3 × 50)/100=2,3 năm.|(1 × 20+2 × 30+3 × 50)/100=2.3 years.",
      "trap": "Không thêm coupons vào weights.|Do not include coupons in weights."
    },
    {
      "id": "fi19-dscr-formula",
      "name": "DSCR dùng NOI đủ điều kiện|DSCR with eligible NOI",
      "eq": "DSCR=frac(NOI;I+P_s)",
      "vars": "NOI: annual property income sau operating costs, trước debt service; case không capex/reserve adjustment; I, P_s: annual scheduled interest/principal; no maturity balloon trong comparator.|NOI: annual property income after operating costs, before debt service; no capex/reserve adjustment here; I, P_s: annual scheduled interest/principal; no maturity balloon in this operating comparator.",
      "example": "12/(6+2)=1,5 lần.|12/(6+2)=1.5 times.",
      "trap": "Nếu CFADS có adjustments, thay numerator theo documents.|If CFADS requires adjustments, change numerator under documents."
    },
    {
      "id": "fi19-ltv-formula",
      "name": "Loan-to-value|Loan-to-value",
      "eq": "LTV=frac(B;V)",
      "vars": "B: loan principal; V: property market value, cùng ngày/currency/perimeter; LTV: decimal× 100 ra%.|B: loan principal; V: property market value, same date/currency/perimeter; LTV: decimal, × 100 for percent.",
      "example": "80/100=80%;80/80=100%.|80/100=80%;80/80=100%.",
      "trap": "Không phải default probability.|Not a default probability."
    },
    {
      "id": "fi19-refinance-gap",
      "name": "Khoảng thiếu refinance đơn giản|Simple refinancing gap",
      "eq": "G=max(B_m−lV_s−C;0)",
      "vars": "B_m: balloon đến hạn; l: maximum new-loan LTV decimal; V_s: stressed property value; C: borrower cash eligible; G: gap, no fees/other limits in case.|B_m: due balloon; l: maximum new-loan LTV decimal; V_s: stressed value; C: eligible borrower cash; G: gap, no fees/other constraints in this case.",
      "example": "80−0,65 × 80−0=28.|80−0.65 × 80−0=28.",
      "trap": "New lender có thể giới hạn thêm bằng DSCR; LTV-only sizing không guarantee approval.|New lenders may also impose DSCR limits; LTV-only sizing does not guarantee approval."
    }
  ],
  "examples": [
    {
      "id": "fi19-case-rate",
      "los": [
        1
      ],
      "title": "Cần tiền năm 5 nhưng borrowers refinance|Need cash at year 5, but borrowers refinance",
      "facts": "Investor mua par 100, expected WAL 5; rate giảm và borrowers trả principal nhanh làm modeled WAL 2. Credit payments không thiếu. Một investor khác mua 103. Không đủ coupon/discount data để tính return.|An investor buys par 100 expecting WAL 5. Falling rates accelerate repayment and modeled WAL becomes 2 without credit shortfalls. Another buys 103. Coupon/discount data are insufficient to compute return.",
      "answer": "Đây là contraction so với expectation; reinvestment và premium exposure vẫn còn dù credit performance tốt. Không kết luận return chắc âm hoặc dùng WAL làm guarantee. Scenario rates tăng có thể làm WAL kéo dài: extension.|This is contraction relative to expectations; reinvestment and premium exposures remain despite performing credit. Neither a necessarily negative return nor guaranteed WAL follows. Rising-rate scenarios may instead extend WAL."
    },
    {
      "id": "fi19-case-loan",
      "los": [
        2,
        3
      ],
      "title": "Một tháng của khoản vay mua nhà|One month of a home loan",
      "facts": "Loan 100.000, note 6% nominal monthly, remaining 360, end-month payments, no defaults/delays. Net investor coupon 5,5%, CPR 6%. Round only final displays.|Loan 100,000, note 6% nominal monthly, remaining 360, end-month payments, no defaults/delays. Net investor coupon 5.5%, CPR 6%. Round only final displays.",
      "answer": "PMT 599,550525; gross interest 500; SP 99,550525; SMM 0,5143012832%; PP 513,789294; ending 99.386,660181. Net interest 458,333333, fees 41,666667, investor principal 613,339819, total cash 1.071,673152. Borrower total scheduled+prepay 1.113,339819=investor cash+fees.|PMT 599.550525; gross interest 500; SP 99.550525; SMM 0.5143012832%; PP 513.789294; ending 99,386.660181. Net interest 458.333333, fees 41.666667, investor principal 613.339819, total cash 1,071.673152. Borrower scheduled+prepay 1,113.339819 equals investor cash plus fees."
    },
    {
      "id": "fi19-case-psa",
      "los": [
        1,
        3
      ],
      "title": "Pool mới phát hành nhưng loans đã 10 tháng|New pool, ten-month-old loans",
      "facts": "Loan age 10 months, security vừa phát hành. Scenario 200 PSA. Sau đó so loan age 30, không thay PSA scale. Đây là benchmark, không forecast chắc chắn.|Loan age 10 months, security just issued. Scenario 200 PSA. Compare loan age 30 at unchanged PSA scale. This is a benchmark, not a certain forecast.",
      "answer": "Month 10:100 PSA CPR 2%,200 PSA 4%, SMM≈0,3396053199%. Month 30:200 PSA CPR 12%. Không dùng security age 0 hoặc cap 200 PSA 6%.|Month 10:100 PSA CPR 2%,200 PSA 4%, SMM≈0.3396053199%. Month 30:200 PSA CPR 12%. Do not use security age 0 or cap 200 PSA at 6%."
    },
    {
      "id": "fi19-case-wal",
      "los": [
        1,
        3
      ],
      "title": "Hai đường hoàn gốc cùng final maturity|Two principal paths with one final maturity",
      "facts": "Pool principal 100 hoàn đầy đủ, no defaults. Base P 20,30,50 ở year 1,2,3. Fast scenario độc lập P 40,40,20 cùng dates. Coupons không đưa vào WAL.|Principal 100 fully repaid, no defaults. Base 20,30,50 at years 1,2,3. Independent fast scenario 40,40,20 at the same dates. Exclude coupons from WAL.",
      "answer": "Base WAL 2,3; fast 1,8 năm. Cùng final maturity 3 nhưng average life khác. Đây không là discounted duration hoặc promised redemption date.|Base WAL 2.3; fast 1.8 years. Same final maturity 3, different average life. Neither discounted duration nor a promised redemption date."
    },
    {
      "id": "fi19-case-sequential",
      "los": [
        1,
        3
      ],
      "title": "Principal đi qua A rồi B|Principal passes through A before B",
      "facts": "No-default principal-only CMO: A 60, B 40. Period 1 pool principal 25, period 2 principal 50. Interest/fees được phân tích riêng và không thay principal case.|No-default principal-only CMO: A 60, B 40. Pool principal 25 in period 1 and 50 in period 2. Interest/fees are analyzed separately and do not alter this principal case.",
      "answer": "Kỳ 1 A 25, B 0, balances 35/40. Kỳ 2 A 35, B 15, balances 0/25. Total principal allocated 75=25+50; remaining 25. Timing priority không tự quy định credit-loss priority.|Period 1: A 25, B 0, balances 35/40. Period 2: A 35, B 15, balances 0/25. Total allocated 75 equals 25+50; remaining 25. Timing priority does not automatically define credit-loss priority."
    },
    {
      "id": "fi19-case-pac",
      "los": [
        1,
        3
      ],
      "title": "Support bảo vệ gì và không tạo được gì?|What can support protect, and what can it not create?",
      "facts": "Independent one-period principal scenarios, target PAC 10, adequate tranche balances, no reserve/borrowing. Available principal 18 hoặc 7. Terms trả PAC target trong giới hạn cash rồi support.|Independent one-period principal scenarios, PAC target 10, adequate balances, no reserve/borrowing. Available principal 18 or 7. Terms pay the target subject to cash, then support.",
      "answer": "Available 18: PAC 10, support 8; available 7: PAC 7, support 0, target miss 3. Support không đi âm hoặc tự vay tạo cash. Across time, exhausted support có thể làm initial protection mất hiệu lực.|Available 18: PAC 10, support 8; available 7: PAC 7, support 0, target shortfall 3. Support does not go negative or create borrowed cash. Across time, support exhaustion can invalidate initial protection."
    },
    {
      "id": "fi19-case-property",
      "los": [
        4
      ],
      "title": "Office vẫn trả coupon nhưng khó refinance|An office services debt but cannot refinance fully",
      "facts": "Annual income 20, operating costs 8, no additional CFADS adjustments. Scheduled annual interest 6+principal 2 trước maturity. Balloon 80, value 100. Stress NOI 8, value 80, operating-year debt service 8. New lender maximum 65%LTV, no borrower cash/fees.|Annual income 20, operating costs 8, no additional CFADS adjustments. Scheduled annual interest 6+principal 2 before maturity. Balloon 80, value 100. Stress NOI 8, value 80, operating-year service 8. New lender maximum 65%LTV, no borrower cash/fees.",
      "answer": "Base NOI 12, DSCR 1,5, LTV 80%. Stress operating DSCR 1, LTV 100%. Balloon refinance 52 tạo gap 28. DSCR 1 không bao gồm maturity balloon 80; phải test sources/uses lúc maturity riêng. Lockout không sửa gap này.|Base NOI 12, DSCR 1.5, LTV 80%. Stressed operating DSCR 1, LTV 100%. Balloon refinancing 52 leaves gap 28. DSCR 1 excludes the maturity balloon 80; run separate maturity sources/uses. A lockout does not repair the gap."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi19-q01",
      "question": "Rates giảm, refinance nhanh, WAL co lại: đây là risk nào?|Rates fall, refinancing accelerates, WAL shortens. Which risk?",
      "options": [
        "Contraction risk|Contraction risk",
        "Extension risk|Extension risk",
        "Default chắc chắn|Certain default"
      ],
      "correct": 0,
      "explanation": "So với expected timing, không là default.|Relative to expected timing, not default.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi19-q02",
      "question": "Rates tăng, borrowers refinance chậm: exposure chính về timing?|Rates rise, borrowers refinance less. Which timing exposure?",
      "options": [
        "Extension risk|Extension risk",
        "Guaranteed capital gain|Guaranteed capital gain",
        "Loan principal biến mất|Loan principal disappears"
      ],
      "correct": 0,
      "explanation": "Principal có thể outstanding lâu hơn.|Principal may remain outstanding longer.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi19-q03",
      "question": "CPR 6%: SMM chính xác gần nhất?|At CPR 6%, which SMM is closest?",
      "options": [
        "0,514301%|0.514301%",
        "0,5%|0.5%",
        "6%|6%"
      ],
      "correct": 0,
      "explanation": "1−0,94^(1/12)=0,005143012832. Enrichment.|1−0.94^(1/12)=0.005143012832. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi19-q04",
      "question": "SMM 0,5% giữ 12 tháng: CPR?|SMM 0.5% held for 12 months: CPR?",
      "options": [
        "5,837719%|5.837719%",
        "6%|6%",
        "0,5%|0.5%"
      ],
      "correct": 0,
      "explanation": "1−0,995^12≈0,05837719309. Enrichment.|1−0.995^12≈0.05837719309. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi19-q05",
      "question": "PSA 200, loan age 10 months: CPR?|PSA 200, loan age 10 months: CPR?",
      "options": [
        "4%|4%",
        "40%|40%",
        "2%|2%"
      ],
      "correct": 0,
      "explanation": "2 ×min(0,002 × 10;0,06)=0,04. Enrichment.|2 ×min(0.002 × 10;0.06)=0.04. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi19-q06",
      "question": "PAC target 10, available principal 7, no extra source: được trả tối đa theo simple waterfall?|PAC target 10, available principal 7, no other source: maximum under the simple waterfall?",
      "options": [
        "7|7",
        "10|10",
        "17|17"
      ],
      "correct": 0,
      "explanation": "Không tạo 3 thiếu. Enrichment.|Cannot create missing 3. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi19-q07",
      "question": "Sequential time priority có tự chứng minh default-loss rank?|Does sequential time priority establish default-loss rank?",
      "options": [
        "Không; đọc loss allocation riêng|No; read loss allocation separately",
        "Có, luôn giống nhau|Yes, always identical",
        "Có nếu payment monthly|Yes for monthly payments"
      ],
      "correct": 0,
      "explanation": "Time và credit tranching khác nhau.|Time and credit tranching differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi19-q08",
      "question": "PAC collar bảo đảm schedule cho mọi prepayment path?|Does a PAC collar guarantee every prepayment path?",
      "options": [
        "Không; support capacity và path matters|No; support capacity and path matter",
        "Có miễn từng tháng trong initial band|Yes whenever each month is in the initial band",
        "Có vì PAC không có option risk|Yes because PAC has no option risk"
      ],
      "correct": 0,
      "explanation": "Support exhaustion có thể làm protection suy yếu.|Support exhaustion can weaken protection.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi19-q09",
      "question": "Loan 100.000, note 6% nominal monthly,360 end-month payments, no prepay/default: PMT gần nhất?|Loan 100,000, note 6% nominal monthly,360 end-month payments, no prepay/default: nearest PMT?",
      "options": [
        "599,550525|599.550525",
        "500|500",
        "277,777778|277.777778"
      ],
      "correct": 0,
      "explanation": "Monthly r 0,005 dùng annuity formula. Enrichment.|Monthly r 0.005 enters the annuity formula. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi19-q10",
      "question": "Cùng loan 100.000, note 6% nominal monthly, PMT 599,550525: first scheduled principal?|Same loan 100,000, note 6% nominal monthly, PMT 599.550525: first scheduled principal?",
      "options": [
        "99,550525|99.550525",
        "599,550525|599.550525",
        "500|500"
      ],
      "correct": 0,
      "explanation": "Interest 500; principal=payment−interest. Enrichment.|Interest 500; principal=payment−interest. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi19-q11",
      "question": "Net coupon 5,5%, gross note 6%: rate nào dùng amortize borrower trong loan case?|Net coupon 5.5%, gross note 6%: which rate amortizes the borrower loan?",
      "options": [
        "Gross note 6%|Gross note 6%",
        "Net 5,5%|Net 5.5%",
        "Trung bình 5,75%|Average 5.75%"
      ],
      "correct": 0,
      "explanation": "Fee reduction không sửa borrower contract.|Fee deductions do not alter borrower terms.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi19-q12",
      "question": "Pool phát hành hôm nay, loans đã 10 tháng: PSA dùng age nào?|Pool issued today with ten-month-old loans: which age enters PSA?",
      "options": [
        "Loan age 10 tháng|Loan age 10 months",
        "Security age 0|Security age 0",
        "Luôn 30|Always 30"
      ],
      "correct": 0,
      "explanation": "Seasoning tính từ loan origination.|Seasoning begins at loan origination.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi19-q13",
      "question": "Fixed-rate mortgage có luôn fully amortizing?|Is a fixed-rate mortgage always fully amortizing?",
      "options": [
        "Không; có thể interest-only hoặc balloon theo terms|No; terms may include interest-only or balloons",
        "Có, rate fixed là đủ|Yes, a fixed rate is sufficient",
        "Có nếu collateral là nhà|Yes with housing collateral"
      ],
      "correct": 0,
      "explanation": "Rate mechanism khác amortization design.|Rate mechanisms differ from amortization design.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi19-q14",
      "question": "Foreclosure right có guarantee full immediate recovery?|Does foreclosure guarantee immediate full recovery?",
      "options": [
        "Không; costs, liens, sale price và delay matter|No; costs, liens, sale price and delay matter",
        "Có, cứ thu nhà là đủ|Yes, taking the house is sufficient",
        "Có nếu LTV ban đầu thấp|Yes with low initial LTV"
      ],
      "correct": 0,
      "explanation": "Collateral security không loại mọi loss.|Collateral security does not eliminate all loss.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi19-q15",
      "question": "Opening 100.000, SP 99,550525, SMM 0,005143012832: prepayment gần nhất?|Opening 100,000, SP 99.550525, SMM 0.005143012832: nearest prepayment?",
      "options": [
        "513,789294|513.789294",
        "514,301283|514.301283",
        "99,550525|99.550525"
      ],
      "correct": 0,
      "explanation": "Áp SMM vào 100.000−SP. Enrichment.|Apply SMM to 100,000−SP. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi19-q16",
      "question": "Opening 100.000, net nominal annual coupon 5,5%, monthly, no delay/default: investor interest?|Opening 100,000, net nominal annual coupon 5.5%, monthly, no delay/default: investor interest?",
      "options": [
        "458,333333|458.333333",
        "500|500",
        "5500|5500"
      ],
      "correct": 0,
      "explanation": "100.000 × 0,055/12. Enrichment.|100,000 × 0.055/12. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi19-q17",
      "question": "Principal 20,30,50 tại year 1,2,3, full 100 repaid: WAL?|Principal 20,30,50 at years 1,2,3, full 100 repaid: WAL?",
      "options": [
        "2,3 năm|2.3 years",
        "3 năm|3 years",
        "2 năm|2 years"
      ],
      "correct": 0,
      "explanation": "Weighted sum 230/100=2,3. Enrichment.|Weighted sum 230/100=2.3. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi19-q18",
      "question": "Sequential A 60, B 40, first principal 25: principal payment tới B?|Sequential A 60, B 40, first principal 25: principal payment to B?",
      "options": [
        "0|0",
        "10|10",
        "25|25"
      ],
      "correct": 0,
      "explanation": "A chưa trả hết. B interest theo riêng terms. Enrichment.|A remains outstanding. B interest follows separate terms. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi19-q19",
      "question": "PAC target 10, pool principal 18, adequate balances, no other principal claims: support nhận?|PAC target 10, pool principal 18, adequate balances, no other principal claims: support receives?",
      "options": [
        "8|8",
        "18|18",
        "10|10"
      ],
      "correct": 0,
      "explanation": "18−10=8. Enrichment.|18−10=8. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi19-q20",
      "question": "Agency credit guarantee có tự bảo vệ price 103 và prepayment timing?|Does an agency credit guarantee protect price 103 and prepayment timing?",
      "options": [
        "Không; đọc provider/scope, price/timing risk vẫn còn|No; read provider/scope, price/timing risk remains",
        "Có mọi agency giống nhau|Yes, all agencies are identical",
        "Có, maturity được cố định|Yes, maturity is fixed"
      ],
      "correct": 0,
      "explanation": "Credit payment promise khác market-price/timing promise.|Credit payment promises differ from price/timing promises.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi19-q21",
      "question": "Rates giảm làm refinance nhanh và hạn chế upside: lý do chọn effective duration?|Falling rates accelerate refinancing and limit upside. Why use effective duration?",
      "options": [
        "Cash flows thay theo rate scenario|Cash flows change by rate scenario",
        "MBS không còn interest|MBS have no interest",
        "YTM duration luôn đo đủ mọi option|YTM duration always captures all options"
      ],
      "correct": 0,
      "explanation": "Model phải cập nhật option-dependent cash flows.|Models must update option-dependent cash flows.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi19-q22",
      "question": "WAL có dùng coupons hoặc PV weights không?|Does WAL use coupon or present-value weights?",
      "options": [
        "Không; principal timing weights theo convention|No; principal timing weights under a stated convention",
        "Có, giống Macaulay duration|Yes, identical to Macaulay duration",
        "Chỉ dùng coupon|Coupons only"
      ],
      "correct": 0,
      "explanation": "Không nhầm average life với duration.|Do not confuse average life with duration.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi19-q23",
      "question": "NOI 12 đủ điều kiện, annual interest 6+scheduled principal 2, no other adjustments: DSCR?|Eligible NOI 12, annual interest 6+scheduled principal 2, no other adjustments: DSCR?",
      "options": [
        "1,5|1.5",
        "2|2",
        "6|6"
      ],
      "correct": 0,
      "explanation": "12/(6+2)=1,5. Enrichment.|12/(6+2)=1.5. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi19-q24",
      "question": "Loan balance 80, stressed property value 80, cùng ngày: LTV?|Loan balance 80, stressed property value 80, same date: LTV?",
      "options": [
        "100%|100%",
        "80%|80%",
        "65%|65%"
      ],
      "correct": 0,
      "explanation": "80/80=1. Enrichment.|80/80=1. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi19-q25",
      "question": "Balloon 80, value 80, new maximum 65%LTV, no cash/fees, other limits ignored: gap?|Balloon 80, value 80, new maximum 65%LTV, no cash/fees, other limits ignored: gap?",
      "options": [
        "28|28",
        "52|52",
        "15|15"
      ],
      "correct": 0,
      "explanation": "80−0,65 × 80=28. Enrichment.|80−0.65 × 80=28. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi19-q26",
      "question": "DSCR 1,5 trước maturity đủ chứng minh trả được balloon?|Does pre-maturity DSCR 1.5 prove balloon repayment capacity?",
      "options": [
        "Không; phải test maturity sources/uses và refinance|No; test maturity sources/uses and refinancing",
        "Có, trên 1 luôn đủ|Yes, above 1 is always enough",
        "Có nếu có lockout|Yes with a lockout"
      ],
      "correct": 0,
      "explanation": "Operating debt service khác balloon due.|Operating service differs from a balloon due.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi19-q27",
      "question": "Defeasance thường là gì?|What is defeasance generally?",
      "options": [
        "Thay collateral bằng eligible securities/cash flows theo terms|Substitute eligible securities/cash-flow collateral under terms",
        "Chỉ trả một fee để xóa debt|Only a fee that cancels debt",
        "Chính phủ xóa default|Government cancellation of default"
      ],
      "correct": 0,
      "explanation": "Thực hiện theo documents, không tự cancellation.|Documents govern, not automatic cancellation.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi19-q28",
      "question": "Loan lockout có xóa default và balloon risk?|Does a loan lockout eliminate default and balloon risk?",
      "options": [
        "Không; restriction voluntary prepay khác repayment ability|No; voluntary-prepayment restrictions differ from repayment ability",
        "Có, cash flows được guarantee|Yes, cash flows are guaranteed",
        "Có vì property được giữ mãi|Yes because property is held forever"
      ],
      "correct": 0,
      "explanation": "Call protection không tạo maturity cash.|Call protection does not create maturity cash.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi19-q29",
      "question": "CMBS với một office và tenant lớn cần ưu tiên kiểm tra gì?|A single-office CMBS has a major tenant. Which review is crucial?",
      "options": [
        "Tenant/lease expiry, property cash và concentration|Tenant/lease expiry, property cash and concentration",
        "Chỉ số lượng tranches|Only tranche count",
        "Chỉ ticker issuer|Only issuer ticker"
      ],
      "correct": 0,
      "explanation": "Tranching không đa dạng underlying tenant risk.|Tranching does not diversify underlying tenant risk.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi19-q30",
      "question": "NOI case chưa trừ capex/reserves, documents CFADS yêu cầu trừ: phải làm gì?|Case NOI excludes capex/reserve deductions but CFADS documents require them. What next?",
      "options": [
        "Điều chỉnh numerator trước tính coverage|Adjust the numerator before computing coverage",
        "Giữ NOI và gọi mọi DSCR giống nhau|Keep NOI and call all DSCRs identical",
        "Chuyển principal sang income|Move principal into income"
      ],
      "correct": 0,
      "explanation": "Defined eligible cash quan trọng hơn acronym.|Defined eligible cash matters more than the acronym.",
      "type": "application"
    }
  ],
  "recall": "Bạn nhận một MBS coupon hấp dẫn: hãy giải thích loan schedule, prepayment, net investor cash, loss protection và maturity risk trước so yield.|For an attractive-coupon MBS, explain the loan schedule, prepayment, net investor cash, loss protection and maturity risk before comparing yield.",
  "recallAnswer": "Tách gross note khỏi net coupon, scheduled principal khỏi prepay; áp SMM sau scheduled amortization; đọc agency guarantee và tranche waterfalls; test fast/slow prepay, PAC support và CMBS balloon sources/uses; không dùng rating hoặc WAL như promise.|Separate gross note from net coupon and scheduled from unscheduled principal; apply SMM after scheduled amortization; inspect guarantee scope and waterfalls; test fast/slow prepay, PAC support and CMBS balloon funding; ratings and WAL are not promises."
});})();
