/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-abs-features",
  "batch": 67,
  "pdfPage": 22,
  "moduleTitle": "Asset-Backed Security (ABS) Instrument and Market Features",
  "title": "ABS: tài sản, bảo vệ tín dụng và phân bổ rủi ro|Asset-Backed Security (ABS) Instrument and Market Features",
  "lead": "Bắt đầu từ người vay và hợp đồng, theo dòng tiền vào cấu trúc, rồi xác định ai chịu thiếu tiền hoặc mất gốc. Các phép tính minh họa là phần luyện thêm cho mục tiêu mô tả, không phải chuẩn định giá cho mọi giao dịch.|Start with borrowers and contracts, trace cash into a structure, then identify who bears cash shortfalls and principal losses. Numerical illustrations enrich descriptive outcomes rather than prescribe valuation for every deal.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/asset-backed-security-abs-instrument-and-market-features"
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
      "Federal Reserve · historical asset-class and CLO mechanisms,not current law",
      "https://www.federalreserve.gov/boarddocs/rptcongress/securitization/riskretention.html"
    ]
  ],
  "outcomes": [
    "Phân biệt covered bonds với ABS theo nghĩa vụ trả nợ, quyền đối với tài sản và rủi ro.|Distinguish covered bonds from ABS through payment obligations, asset claims and risks.",
    "Giải thích các cơ chế tăng cường tín dụng và giới hạn của từng cơ chế.|Explain credit enhancement mechanisms and their limits.",
    "Phân tích tài sản, dòng tiền và rủi ro của ABS phi thế chấp.|Analyze assets, cash flows and risks of non-mortgage ABS.",
    "Giải thích cấu trúc CDO/CLO, thứ tự dòng tiền và rủi ro.|Explain CDO/CLO structures, cash priorities and risks."
  ],
  "losLinks": [
    [
      [
        "fi18-covered",
        "fi18-dual",
        "fi18-oc"
      ],
      [
        "fi18-oc-amount"
      ]
    ],
    [
      [
        "fi18-oc",
        "fi18-subordination",
        "fi18-reserve",
        "fi18-excess",
        "fi18-external"
      ],
      [
        "fi18-oc-amount",
        "fi18-equity-loss",
        "fi18-mezz-loss",
        "fi18-senior-loss"
      ]
    ],
    [
      [
        "fi18-revolving",
        "fi18-early",
        "fi18-auto",
        "fi18-residual",
        "fi18-student"
      ],
      []
    ],
    [
      [
        "fi18-cdo",
        "fi18-clo",
        "fi18-octest",
        "fi18-ic",
        "fi18-diversion"
      ],
      [
        "fi18-oc-ratio",
        "fi18-excess-cash"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi18-covered",
      "title": "1. Covered bond: hai nguồn truy đòi|1. Covered bonds: two sources of recourse",
      "text": "Một covered bond điển hình là nghĩa vụ nợ của tổ chức tín dụng phát hành. Nhà đầu tư có quyền yêu cầu tổ chức đó thanh toán và quyền ưu tiên đối với cover pool được tách biệt theo cơ chế pháp lý áp dụng. Đây là dual recourse, không phải nhận hai lần cùng một khoản nợ. Các khoản vay trong cover pool thường vẫn nằm trên bảng cân đối của issuer; pool có thể được thay thế hoặc bổ sung để giữ tiêu chuẩn. Cần đọc điều kiện eligibility, định giá tài sản, overcollateralization và quy định khi issuer mất khả năng thanh toán. Ví dụ ngân hàng còn hoạt động phải trả coupon theo nghĩa vụ của mình; không chỉ chuyển đúng số tiền khách vay trả tháng đó. Nếu ngân hàng vỡ nợ, quyền đối với pool và phần đòi còn thiếu theo luật trở nên quan trọng. Không suy từ chữ covered rằng có bảo lãnh chính phủ hoặc không thể mất vốn.|A typical covered bond is a credit institution’s debt obligation. Investors have a claim on that issuer and preferential rights to an identified cover pool under the applicable legal framework. Dual recourse does not permit double recovery of one debt. Cover assets generally stay on the issuer’s balance sheet; replenishment can maintain eligibility and coverage. Read asset eligibility, valuation, overcollateralization and issuer-insolvency provisions. A functioning bank owes its coupon under its own obligation rather than merely passing through that month’s borrower receipts. On failure, pool rights and any remaining issuer claim matter. The word covered establishes neither a government guarantee nor immunity from loss."
    },
    {
      "los": [
        1
      ],
      "id": "fi18-compare",
      "title": "2. So sánh covered bond với true-sale ABS|2. Compare covered bonds with true-sale ABS",
      "text": "Trong ví dụ true-sale ABS, tài sản được chuyển sang SPE và investors chủ yếu dựa vào pool cùng các quyền hỗ trợ được ghi trong hợp đồng. Covered bond thường giữ nghĩa vụ trực tiếp với issuer và cover pool trên balance sheet; issuer thường chịu trách nhiệm duy trì pool. ABS có thể là pool cố định, revolving hoặc managed, nên đừng gọi mọi ABS là static. True sale về pháp lý cũng không tự quyết định accounting derecognition hay consolidation. Hãy lập bản đồ bốn câu hỏi: ai là obligor, tài sản thuộc ai, ai có quyền thay assets, và ai chịu thiếu hụt. Cùng mortgages không tạo cùng security: covered bond, residential pass-through và bank unsecured bond có quyền khác nhau. Rủi ro covered bond vẫn gồm credit của issuer và pool, liquidity, lãi suất, asset-liability mismatch và thay đổi giá collateral. Khả năng gia hạn ngày đáo hạn tùy hard-bullet, soft-bullet hoặc conditional-pass-through terms; không mặc định mọi bond đáo hạn đúng một ngày giống nhau.|In a traditional true-sale ABS illustration, assets move to an SPE and investors rely principally on the pool plus documented support. Covered bonds normally retain a direct issuer obligation and an on-balance-sheet cover pool maintained by the issuer. ABS pools may be static, revolving or managed. Legal true sale alone does not establish accounting derecognition or consolidation. Ask who owes payment, who owns assets, who can substitute them and who bears shortfalls. Identical mortgages can support securities with very different rights. Covered bonds still face issuer/pool credit, liquidity, rates, collateral-value and asset-liability mismatch risks. Hard-bullet, soft-bullet and conditional-pass-through terms can produce different maturity outcomes; never assume one universal extension rule."
    },
    {
      "los": [
        2
      ],
      "id": "fi18-enhancements",
      "title": "3. Credit enhancement: bộ đệm có dung lượng hữu hạn|3. Credit enhancement: finite loss buffers",
      "text": "Internal enhancement lấy nguồn từ chính cấu trúc. Subordination buộc junior chịu losses trước senior. Overcollateralization là giá trị collateral vượt tổng securities được bảo vệ; phải ghi mẫu số nếu dùng tỷ lệ. Reserve account giữ tiền theo quy tắc được phép sử dụng; excess spread là thu nhập tài sản còn sau chi phí và nghĩa vụ ưu tiên đã xác định. Excess spread tương lai có thể giảm khi defaults tăng hoặc lãi suất tài sản và nợ lệch nhau. Không cộng OC, junior và reserve nếu chúng mô tả cùng một phần collateral hoặc reserve đã nằm trong pool. External enhancement như guarantee, insurance hoặc letter of credit tạo quyền đòi một bên hỗ trợ, kèm giới hạn, điều kiện và counterparty risk. Một liquidity facility chỉ bridge timing có thể không bù principal loss. Vì vậy phải ghi trigger, thứ tự sử dụng, thời hạn, khả năng replenishment và tình huống support provider cũng suy yếu.|Internal protection comes from transaction resources. Subordination allocates losses to juniors first. Overcollateralization means collateral exceeds the securities being protected; any percentage needs a stated denominator. Reserves contain cash available under specified rules. Excess spread is asset income remaining after defined senior costs and obligations; future spread can shrink as defaults or rate mismatches grow. Do not add OC, junior capital and reserves when they describe the same resource or a reserve already included in collateral. External guarantees, insurance and letters of credit add conditional claims on support providers with limits and counterparty risk. A timing-only liquidity facility may not cover principal loss. Record triggers, priority, expiry, replenishment and correlated provider stress."
    },
    {
      "los": [
        2
      ],
      "id": "fi18-loss",
      "title": "4. Credit tranching không phải time tranching|4. Credit tranching versus time tranching",
      "text": "Credit tranching trả giá cho việc chịu lỗ theo thứ tự khác nhau; time tranching chia thời điểm nhận principal để thay đổi mức tiếp xúc với trả nợ trước hạn. Một tranche có thể chịu cả hai cấu trúc, nhưng nhận principal sớm không tự cho biết rank khi default. Ví dụ pool principal 100, senior 80, mezzanine 15 và equity 5: loss 12 được equity hấp thụ 5 rồi mezzanine 7; senior chưa mất gốc trong mô hình terminal này. Nếu losses vượt 20, senior bắt đầu chịu. Đây là terminal principal-only allocation, không suy ra coupon đã trả đủ hoặc market price không giảm. Junior loss rate có thể rất cao dù loss trên toàn pool thấp. Hãy tính từng tranche bằng giới hạn vốn của tranche và tổng tiền còn lại phải bằng net assets. Phân tích correlation của loans vì nhiều borrowers có thể cùng chịu một cú sốc, khiến buffer cạn nhanh.|Credit tranching reallocates loss priority; time tranching reallocates principal timing and prepayment exposure. A security can use both, but early principal payment does not by itself establish default rank. With pool principal 100, senior 80, mezzanine 15 and equity 5, a terminal loss 12 consumes equity 5 and mezzanine 7, leaving senior principal intact in that scenario. Senior loss begins above 20. This principal-only allocation says nothing about paid coupons or unchanged market prices. Junior percentage losses can be large despite modest pool losses. Cap loss at each tranche’s balance and reconcile remaining payments to net assets. Correlated borrower shocks can exhaust protection quickly."
    },
    {
      "los": [
        3
      ],
      "id": "fi18-auto",
      "title": "5. ABS khoản vay mua xe và khoản vay trả góp|5. Auto and installment-loan ABS",
      "text": "Một khoản vay mua xe trả góp thường tạo interest và scheduled principal định kỳ; khoản trả thêm hoặc tất toán làm principal về sớm. Borrower default tạo delinquency, repossession và recovery có độ trễ, chi phí và giá bán xe không chắc chắn. Giá xe cũ giảm có thể làm loss severity tăng; trong auto lease ABS còn có residual-value risk khi tài sản thuê được bán hoặc hoàn trả. Phân biệt loan với lease, lãi suất cố định với thả nổi, seasoning, borrower quality, tỷ lệ loan-to-value, địa lý và hãng xe. Pool amortizing thường giảm dư nợ theo lịch, khác revolving credit-card receivables. Khi prepayment nhanh, tiền gốc hoàn lại không phải lợi nhuận coupon; nó thay thời điểm và cơ hội reinvestment. Khi thu nợ chậm, reserve có thể tạm trả interest nhưng không tự khôi phục phần principal mất vĩnh viễn.|An amortizing auto loan typically produces periodic interest and scheduled principal; extra payments and payoff accelerate principal. Defaults introduce delinquency, repossession and uncertain delayed recoveries net of costs. Used-car prices affect severity. Auto leases additionally expose investors to residual values when vehicles return or are sold. Distinguish loans from leases, fixed from floating rates, seasoning, borrower quality, LTV, geography and manufacturer concentrations. An amortizing pool usually runs down rather than behaves like revolving card receivables. Returned principal is not coupon profit; it changes reinvestment timing. A reserve may bridge late receipts without repairing permanent principal loss."
    },
    {
      "los": [
        3
      ],
      "id": "fi18-card",
      "title": "6. Credit-card ABS: revolving và amortization|6. Credit-card ABS: revolving and amortization",
      "text": "Credit-card receivables không có cùng lịch giảm gốc cố định như installment loan. Trong revolving period của ví dụ, principal collections được tái đầu tư vào eligible receivables; finance charges sau chi phí được phân bổ theo documents. Investor vì vậy có thể chưa nhận principal dù cardholders đã trả 20. Khi controlled amortization bắt đầu, principal được dùng trả securities theo lịch/quy tắc thay vì liên tục thay mới. Early-amortization trigger có thể dừng revolving khi performance xấu: ví dụ excess spread thấp, delinquency hoặc seller/servicer event theo hợp đồng. Đây không phải bonus không rủi ro; cash collection chậm, losses và chất lượng receivables mới vẫn ảnh hưởng khả năng trả nợ. Underwriting, payment rate, yield, charge-offs, fraud, seller concentration và servicing continuity đều cần kiểm tra. Không kết luận mọi non-mortgage ABS đều non-amortizing: auto-loan ABS là phản ví dụ.|Card receivables lack the same fixed principal schedule as installment loans. In the illustrative revolving phase, principal collections buy eligible replacement receivables while finance charges follow the income waterfall. Investors may receive no principal even when cardholders repay 20. During controlled amortization, collections repay securities under specified rules instead of continually replenishing assets. Contractual early-amortization triggers can stop revolving after weak excess spread, delinquency or seller/servicer events. Faster legal amortization is not a risk-free bonus: collections, losses and replacement quality still matter. Review underwriting, payment rates, yield, charge-offs, fraud, seller concentration and servicing continuity. Non-mortgage ABS are not universally non-amortizing; auto-loan ABS provide a counterexample."
    },
    {
      "los": [
        3
      ],
      "id": "fi18-other",
      "title": "7. Student-loan và các receivables khác|7. Student-loan and other receivable pools",
      "text": "Student-loan cash flows phụ thuộc loại chương trình, thời gian còn học, grace/deferment, capitalization của interest, income-linked hoặc fixed payments và quyền prepay. Có bảo lãnh hay trợ cấp phải kiểm tra đúng program, eligibility, điều kiện claim và timing; không gán mọi student loan cho chính phủ. Với equipment loans/leases, cần đọc obsolescence, lessee credit, asset resale và residual values. Với trade receivables, xem dilution do returns/credits/disputes ngoài default, obligor concentration và quyền set-off. Bài học chung là xác định cash tạo từ đâu, cái gì làm chậm hoặc giảm nó, ai quản lý collection và cấu trúc phản ứng thế nào. Một rating giống nhau không chứng minh hai ABS cùng liquidity, cash timing, extension hay sensitivity với kinh tế. Khi so sánh yield, cần so asset class, priority, maturity model và market liquidity.|Student-loan receipts depend on program type, study status, grace/deferment, interest capitalization, repayment design and prepayment rights. Verify any guarantee or subsidy by program, eligibility, claim conditions and timing; do not assume universal government backing. Equipment loans/leases introduce obsolescence, lessee credit, resale and residual values. Trade receivables add dilution from credits, returns or disputes, obligor concentration and set-off rights. Identify the source of cash, what delays or reduces it, who collects it and how the structure responds. Equal ratings do not imply equal liquidity, timing, extension or macro sensitivity. Compare yields with asset type, priority, modeled maturity and market liquidity in view."
    },
    {
      "los": [
        4
      ],
      "id": "fi18-cdo",
      "title": "8. CDO, CLO và vai trò collateral manager|8. CDOs, CLOs and collateral managers",
      "text": "CDO là nhóm cấu trúc được bảo đảm bởi danh mục công cụ nợ; cash-flow CLO là một loại dùng chủ yếu leveraged loans. CLO manager mua, theo dõi và có thể tái đầu tư collateral trong điều kiện giao dịch. Securities thường gồm senior debt, mezzanine debt và equity/residual; equity không có coupon cố định được đảm bảo. Interest collections và principal collections thường có waterfalls riêng, chịu fees, eligibility, coverage tests và reinvestment rules. Khoản vay floating và liabilities floating không xóa basis, reset, floor, cap hoặc currency mismatch; cũng không xóa default hoặc liquidity risk. Loans có thể downgrade, recover chậm hoặc giao dịch dưới par. Không đồng nhất CLO với CDO của mortgage tranches hay synthetic CDO: collateral và cơ chế transfer quyết định rủi ro. Một pool nhiều tên vẫn có concentration theo ngành, sponsor, vintage hoặc macro factor.|CDO is a family backed by debt portfolios; a cash-flow CLO primarily holds leveraged loans. A collateral manager selects, monitors and may reinvest assets within transaction constraints. Senior and mezzanine debt sit above an equity/residual interest, whose return is not a guaranteed coupon. Interest and principal collections commonly have separate waterfalls, fees, eligibility, coverage tests and reinvestment rules. Floating assets and liabilities do not eliminate basis, reset, floor, cap, currency, default or liquidity risk. Downgrades, delayed recoveries and below-par sales matter. A loan CLO differs from mortgage-tranche and synthetic CDOs because collateral and transfer mechanisms differ. Many borrowers can still share industry, sponsor, vintage or macro concentration."
    },
    {
      "los": [
        4
      ],
      "id": "fi18-tests",
      "title": "9. Coverage tests và cash diversion|9. Coverage tests and cash diversion",
      "text": "Một illustrative OC test lấy adjusted collateral principal chia debt được test. Nó khác OC amount và không phải fair-value NAV. Documents quyết định haircut cho defaulted, excess CCC hoặc discounted assets và debt denominator. Nếu test fail, cash lẽ ra chảy tới junior có thể phải dùng amortize senior trước; đó là cash diversion, không nhất thiết mọi securities đã default. IC test so eligible interest với interest nghĩa vụ được test sau adjustments quy định; không dùng toàn bộ principal receipts như income. Trong case, collateral par 100 nhưng adjusted amount 94, tested senior debt 80, threshold 120%: OC chỉ 117,5%, không đạt. Nếu dùng 4,5 tiền được phép divert để giảm senior thì ratio thành 94/75,5 ≈124,50%, giả sử numerator không đổi và không có giới hạn khác. Đừng giả ratio tự chữa nếu việc trả nợ dùng cùng principal assets khiến numerator cũng giảm.|An illustrative OC test divides adjusted collateral principal by tested debt; it is neither OC amount nor fair-value NAV. Documents specify haircuts for defaults, excess low ratings or discounted assets and define the denominator. Failure can divert junior cash to senior amortization without necessarily constituting default of every security. IC tests compare eligible interest with tested interest after specified adjustments; principal collections are not interest income. With collateral par 100, adjusted amount 94, tested senior 80 and threshold 120%, OC is 117.5% and fails. Diverting 4.5 of permitted interest cash to reduce senior produces 94/75.5≈124.50%, assuming unchanged numerator and no other constraints. If payment also consumes counted principal assets, update both sides rather than assume an automatic cure."
    },
    {
      "los": [
        2,
        3,
        4
      ],
      "id": "fi18-diligence",
      "title": "10. Quy trình ra quyết định trước khi mua|10. A decision process before purchase",
      "text": "Đầu tiên đọc tài sản và borrower incentives, sau đó legal claim, waterfall, enhancement và triggers. Lập ba scenarios có đủ scheduled receipts, prepayments, defaults, recoveries, fees và rate mismatch. Tính senior cash, junior residual và principal losses riêng; thay correlation để thấy tail. Kiểm tra liquidity nếu cần bán trước maturity vì rating không đo bid-ask hoặc khả năng tìm buyer. Nhìn documents về dữ liệu và servicer thay vì chỉ brochure. Ví dụ một CLO equity có base residual dương nhưng chỉ cần loan income giảm và OC trigger fail thì residual bị diverted; không thể kết luận equity đang tạo income ổn định. Với covered bond, hỏi bank và cover pool cùng bị housing shock thế nào. Cuối cùng viết assumption nào quyết định kết luận, thông tin nào thiếu và điều gì khiến bạn dừng mua.|Analyze collateral and borrower incentives, then legal claims, waterfalls, enhancement and triggers. Build scenarios with scheduled receipts, prepayments, defaults, recoveries, fees and rate mismatches. Separate senior cash, junior residual and principal losses; vary correlation to expose tails. Test sale liquidity because ratings do not measure bid–ask spreads or buyer depth. Inspect reporting and servicer arrangements beyond marketing. Positive base CLO equity cash can disappear after weaker income and OC diversion, so it is not stable promised income. Covered-bond analysis should stress bank and pool together. End with decisive assumptions, missing information and conditions that would stop the purchase."
    }
  ],
  "concepts": [
    {
      "id": "fi18-covered",
      "title": "Trái phiếu có cover pool|Covered bond",
      "preview": "Nợ issuer cộng quyền ưu tiên đối với pool.|Issuer debt plus preferential pool rights.",
      "text": "Đọc issuer obligation, cover assets và luật khi insolvency. Không có cùng cơ chế với pass-through.|Inspect issuer obligations, cover assets and insolvency law. This is not the same mechanism as a pass-through.",
      "example": "Ngân hàng trả coupon kể cả khi tháng này thu nợ lệch lịch.|The bank owes its coupon despite mismatched monthly collections.",
      "aliases": [
        "covered bond",
        "covered bonds"
      ],
      "related": [
        "fi18-dual",
        "fi18-oc"
      ]
    },
    {
      "id": "fi18-dual",
      "title": "Hai nguồn truy đòi|Dual recourse",
      "preview": "Quyền với issuer và cover pool, theo luật.|Claims on issuer and cover pool under law.",
      "text": "Tổng thu hồi không vượt quyền đòi; không tự có nhà nước bảo lãnh.|Total recovery cannot exceed the claim; government backing is not automatic.",
      "example": "Đòi pool trước hoặc theo quy trình không có nghĩa nhận gấp đôi.|Pool enforcement does not mean twice the payment.",
      "aliases": [
        "dual recourse"
      ],
      "related": []
    },
    {
      "id": "fi18-oc",
      "title": "Tài sản vượt nghĩa vụ|Overcollateralization",
      "preview": "Collateral cao hơn debt được bảo vệ.|Collateral exceeds protected debt.",
      "text": "Amount là A−D. Ratio có thể A/D hoặc (A−D)/D, phải ghi rõ. Không cộng junior notes lần nữa nếu đã là buffer đó.|Amount is A−D. Ratios may be A/D or (A−D)/D; label them. Do not add junior notes again if they describe the same buffer.",
      "example": "A 110, debt 100: OC 10, coverage 110%, excess/debt 10%.|A 110, debt 100: OC 10, coverage 110%, excess/debt 10%.",
      "aliases": [
        "overcollateralization",
        "over-collateralization"
      ],
      "related": [
        "fi18-subordination",
        "fi18-octest"
      ]
    },
    {
      "id": "fi18-subordination",
      "title": "Phân cấp chịu lỗ|Subordination",
      "preview": "Junior chịu loss trước senior theo terms.|Junior takes losses before senior under terms.",
      "text": "Là credit enhancement cho lớp phía trên, không loại bỏ tổng loss của pool.|Protects upper classes without eliminating aggregate pool loss.",
      "example": "Equity 5/mezz 15 bảo vệ senior trước 20 loss đầu trong case.|Equity 5/mezz 15 shield senior against the first 20 loss in the case.",
      "aliases": [
        "subordination",
        "credit tranching"
      ],
      "related": []
    },
    {
      "id": "fi18-reserve",
      "title": "Tài khoản dự trữ|Reserve account",
      "preview": "Tiền sẵn có theo điều kiện sử dụng.|Cash available under usage conditions.",
      "text": "Phân biệt cash funded sẵn với lời hứa hỗ trợ. Xác định reserve có nằm trong collateral amount không.|Distinguish funded cash from a promise. Identify whether reserves already count in collateral.",
      "example": "Reserve 3 chỉ cover tối đa 3 nếu không bổ sung, trong phạm vi eligible.|Reserve 3 covers at most 3 without replenishment, subject to eligibility.",
      "aliases": [
        "reserve account"
      ],
      "related": []
    },
    {
      "id": "fi18-excess",
      "title": "Chênh lệch thu nhập còn lại|Excess spread",
      "preview": "Thu nhập tài sản sau chi phí/claims đã định.|Asset income after specified costs/claims.",
      "text": "Định nghĩa transaction-specific; future spread không chắc. Có thể trapped thành enhancement.|Definition is transaction-specific; future spread is uncertain and may be trapped as protection.",
      "example": "Income 9−fees 1−interest 4,5=3,5 trong case một năm.|Income 9−fees 1−interest 4.5=3.5 in the annual case.",
      "aliases": [
        "excess spread"
      ],
      "related": []
    },
    {
      "id": "fi18-external",
      "title": "Hỗ trợ từ bên ngoài|External enhancement",
      "preview": "Quyền đòi guarantor hoặc insurer.|Claim on a guarantor or insurer.",
      "text": "Kiểm tra scope, cap, expiry và khả năng provider thanh toán khi pool cũng xấu.|Check scope, cap, expiry and provider performance during pool stress.",
      "example": "Insurance limit 2 không cover loss 10 toàn bộ.|An insurance cap 2 does not cover all of a loss 10.",
      "aliases": [
        "external enhancement",
        "letter of credit"
      ],
      "related": []
    },
    {
      "id": "fi18-revolving",
      "title": "Giai đoạn tái đầu tư gốc|Revolving period",
      "preview": "Principal collections mua receivables thay thế.|Principal collections replenish receivables.",
      "text": "Theo eligibility và thời hạn. Không phải investor được trả lại principal mỗi lần borrower trả.|Subject to eligibility and time limits; borrower repayments need not immediately repay investors.",
      "example": "Pool 100 thu 20 rồi mua 20 receivables, pool vẫn 100 nếu không losses.|Pool 100 collects 20 and buys 20: principal remains 100 without losses.",
      "aliases": [
        "revolving period",
        "lockout period"
      ],
      "related": [
        "fi18-early",
        "fi18-auto"
      ]
    },
    {
      "id": "fi18-early",
      "title": "Khấu hao gốc sớm theo trigger|Early amortization",
      "preview": "Trigger có thể dừng reinvestment và trả debt.|A trigger can stop reinvestment and repay debt.",
      "text": "Thứ tự và cash thực tế vẫn chi phối; không bảo đảm full repayment hoặc là borrower prepayment.|Priority and available cash still govern; neither full repayment nor borrower prepayment is implied.",
      "example": "Excess-spread trigger dừng mua pool mới.|An excess-spread trigger ends replenishment.",
      "aliases": [
        "early amortization"
      ],
      "related": []
    },
    {
      "id": "fi18-auto",
      "title": "ABS khoản vay mua xe|Auto-loan ABS",
      "preview": "Pool installment loans với principal giảm dần.|Installment pool with declining principal.",
      "text": "Defaults, recovery costs, used-car prices và prepayment matter; lease adds residual exposure.|Defaults, recovery costs, used-car prices and prepayment matter; leases add residual exposure.",
      "example": "Auto borrower trả thêm làm investor nhận gốc sớm theo waterfall.|Extra auto payments accelerate principal under the waterfall.",
      "aliases": [
        "auto-loan ABS",
        "auto ABS"
      ],
      "related": []
    },
    {
      "id": "fi18-residual",
      "title": "Rủi ro giá trị cuối kỳ thuê|Residual-value risk",
      "preview": "Giá bán tài sản thuê khác assumption.|Lease-asset sale value differs from assumptions.",
      "text": "Khác khoản dư cash cho equity. Xem ai giữ residual ownership và guarantee.|Different from an equity cash residual; identify residual ownership and guarantees.",
      "example": "Xe dự kiến bán 15 nhưng chỉ 12 làm thiếu 3.|Expected car resale 15 versus 12 leaves a shortfall 3.",
      "aliases": [
        "residual-value risk"
      ],
      "related": []
    },
    {
      "id": "fi18-student",
      "title": "ABS khoản vay sinh viên|Student-loan ABS",
      "preview": "Dòng trả phụ thuộc program và repayment rules.|Repayment depends on programs and loan rules.",
      "text": "Deferment, interest capitalization, borrower credit và conditional guarantees thay cash timing.|Deferment, capitalization, borrower credit and conditional guarantees affect timing.",
      "example": "Grace period trì hoãn cash dù interest có thể tích lũy.|A grace period can delay cash while interest accrues.",
      "aliases": [
        "student-loan ABS"
      ],
      "related": []
    },
    {
      "id": "fi18-cdo",
      "title": "Nghĩa vụ nợ có tài sản bảo đảm|Collateralized debt obligation",
      "preview": "Cấu trúc tranche dùng portfolio debt.|Tranched structure backed by debt portfolios.",
      "text": "Cần nêu collateral là loans, bonds hay structured tranches; không gán mọi CDO cùng risk.|Specify loans, bonds or structured tranches; CDO labels do not imply identical risk.",
      "example": "CLO loan pool khác mortgage-CDO pool.|A loan CLO differs from a mortgage-tranche CDO.",
      "aliases": [
        "collateralized debt obligation",
        "CDO"
      ],
      "related": []
    },
    {
      "id": "fi18-clo",
      "title": "Nghĩa vụ bảo đảm bằng danh mục khoản vay|Collateralized loan obligation",
      "preview": "CDO chủ yếu nắm loans.|A CDO primarily holding loans.",
      "text": "Manager, reinvestment, tests, defaults và cash diversion quyết định tranche outcomes.|Manager decisions, reinvestment, tests, defaults and diversion shape tranche outcomes.",
      "example": "Floating loans không ngăn equity mất toàn bộ.|Floating loans do not prevent total equity loss.",
      "aliases": [
        "collateralized loan obligation",
        "CLO"
      ],
      "related": [
        "fi18-cdo",
        "fi18-octest",
        "fi18-ic",
        "fi18-diversion"
      ]
    },
    {
      "id": "fi18-octest",
      "title": "Kiểm tra coverage tài sản|Overcollateralization test",
      "preview": "Adjusted collateral chia tested debt.|Adjusted collateral divided by tested debt.",
      "text": "Numerator có haircuts; denominator và threshold theo documents. Ratio fail có thể divert cash.|Haircuts affect the numerator; documents define debt and threshold. Failure may divert cash.",
      "example": "94/80=117,5% dưới 120%.|94/80=117.5% below 120%.",
      "aliases": [
        "OC test",
        "overcollateralization test"
      ],
      "related": []
    },
    {
      "id": "fi18-ic",
      "title": "Kiểm tra coverage thu nhập|Interest coverage test",
      "preview": "Eligible interest chia tested interest.|Eligible interest divided by tested interest.",
      "text": "Trừ fees/adjustments được yêu cầu; không đồng nhất với EBIT interest coverage của corporation.|Apply required fees/adjustments; not the same as corporate EBIT coverage.",
      "example": "8 eligible income/4 tested interest=2 lần.|8 eligible income/4 tested interest=2 times.",
      "aliases": [
        "IC test",
        "interest coverage test"
      ],
      "related": []
    },
    {
      "id": "fi18-diversion",
      "title": "Chuyển hướng dòng tiền|Cash diversion",
      "preview": "Tiền junior có thể chuyển trả senior.|Junior cash may instead amortize seniors.",
      "text": "Test failure không tự chứng minh tất cả tranches default. Actual cure phải update numerator và denominator.|Failure need not imply default of every tranche; a cure must update both numerator and denominator.",
      "example": "Dùng interest cash 4,5 giảm senior 80 còn 75,5.|Use interest cash 4.5 to reduce senior 80 to 75.5.",
      "aliases": [
        "cash diversion"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi18-oc-amount",
      "name": "OC amount trong case|Case OC amount",
      "eq": "OC=A−D",
      "vars": "A: eligible collateral principal; D: debt được so sánh; OC: cùng đơn vị tiền, cùng ngày.|A: eligible collateral principal; D: compared debt; OC: same currency and date.",
      "example": "110−100=10.|110−100=10.",
      "trap": "Không cộng lại cùng junior buffer.|Do not count the same junior buffer twice."
    },
    {
      "id": "fi18-oc-ratio",
      "name": "Collateral coverage ratio|Collateral coverage ratio",
      "eq": "R=frac(A_a;D_t)",
      "vars": "A_a: adjusted collateral theo test; D_t: tested debt cùng thời điểm; R: multiple, nhân 100 để ra %.|A_a: adjusted test collateral; D_t: same-date tested debt; R: multiple, × 100 for percent.",
      "example": "94/80=1,175=117,5%.|94/80=1.175=117.5%.",
      "trap": "Không thay adjusted bằng par 100.|Do not replace adjusted collateral with par 100."
    },
    {
      "id": "fi18-excess-cash",
      "name": "Spread cash đơn giản|Simple spread cash",
      "eq": "X=I_a−F−I_d",
      "vars": "I_a: asset interest thu được một năm; F: fees cùng kỳ; I_d: debt interest phải trả; X: cash còn trước principal/reserve/khác.|I_a: annual asset interest received; F: same-period fees; I_d: debt interest due; X: cash before principal/reserves/other claims.",
      "example": "9−1−4,5=3,5.|9−1−4.5=3.5.",
      "trap": "Đây là dollar cash, không phải yield %.|This is cash, not a percentage yield."
    },
    {
      "id": "fi18-equity-loss",
      "name": "Loss equity trong mô hình ba lớp|Equity loss in a three-layer model",
      "eq": "L_e=min(L;E)",
      "vars": "L: terminal pool loss; E: initial equity; mọi số principal cùng currency; no other claims.|L: terminal pool loss; E: initial equity; principal amounts, same currency, no other claims.",
      "example": "L 12, E 5: loss equity 5.|L 12, E 5: equity loss 5.",
      "trap": "Không cộng coupon vào terminal principal.|Do not add coupons to terminal principal."
    },
    {
      "id": "fi18-mezz-loss",
      "name": "Loss mezzanine|Mezzanine loss",
      "eq": "L_m=min(M;max(L−E;0))",
      "vars": "M: mezzanine principal; E: equity buffer; L: terminal pool loss; L_m: mezz loss.|M: mezzanine principal; E: equity buffer; L: terminal pool loss; L_m: mezzanine loss.",
      "example": "min(15;12−5)=7.|min(15;12−5)=7.",
      "trap": "Chỉ áp waterfall đã cho.|Applies only to the stated waterfall."
    },
    {
      "id": "fi18-senior-loss",
      "name": "Loss senior|Senior loss",
      "eq": "L_s=min(S;max(L−E−M;0))",
      "vars": "S: senior principal; E, M: junior buffers; L: loss từ 0 tới total pool; L_s: senior loss.|S: senior principal; E, M: junior buffers; L: loss between 0 and total pool; L_s: senior loss.",
      "example": "L 25, E 5, M 15, S 80: senior mất 5.|L 25, E 5, M 15, S 80: senior loses 5.",
      "trap": "Senior chưa lỗ gốc không nghĩa price không giảm.|No senior principal loss does not imply unchanged price."
    }
  ],
  "examples": [
    {
      "id": "fi18-case-covered",
      "los": [
        1
      ],
      "title": "Cùng mortgages, khác quyền đòi|Same mortgages, different claims",
      "facts": "Bank A phát hành covered debt 100, cover pool 110. Ngân hàng B chào bán một SPE ABS với pool 110 và notes 100. Không có guarantee ngoài documents. Bạn so sánh quyền gì?|Bank A issues covered debt 100 with cover pool 110. Bank B offers SPE ABS backed by pool 110 and notes 100. No support beyond documents. Which claims differ?",
      "answer": "Covered: obligation của bank và pool rights theo luật; ABS: claims trên SPE/pool và support được cam kết. 110 không bảo đảm đủ recovery sau losses, costs, timing. Không tự derecognize ABS; không dual collect 200.|Covered: bank obligation plus legally defined pool rights. ABS: SPE/pool claims and documented support.110 need not cover stressed recoveries, costs or timing. No automatic ABS derecognition or double recovery 200."
    },
    {
      "id": "fi18-case-layers",
      "los": [
        2
      ],
      "title": "Pool 100 chịu loss 12 rồi 25|Pool 100 loses 12 and then 25",
      "facts": "Hai scenarios độc lập: pool 100, senior 80, mezz 15, equity 5. Terminal principal-only, không fees/coupons/other claims. Pool loss 12 hoặc 25.|Independent scenarios: pool 100, senior 80, mezz 15, equity 5. Terminal principal only, no fees/coupons/other claims. Pool loss 12 or 25.",
      "answer": "Loss 12: equity 5, mezz 7, senior 0; repay senior 80, mezz 8, equity 0, total 88. Loss 25: equity 5, mezz 15, senior 5; repay senior 75, total 75. Mezz loss rate scenario đầu 7/15=46,666667%.|Loss 12: equity 5, mezz 7, senior 0; payments 80,8,0, total 88. Loss 25: equity 5, mezz 15, senior 5; senior payment 75, total 75. Initial-scenario mezz loss rate 7/15=46.666667%."
    },
    {
      "id": "fi18-case-card",
      "los": [
        3
      ],
      "title": "Tiền cardholders trả đi đâu?|Where do card repayments go?",
      "facts": "Pool principal 100 thu principal 20, không loss/default. Trong revolving, toàn bộ 20 tái đầu tư receivables đủ chuẩn; trong scenario amortization độc lập,20 dùng trả notes 100. Finance charges tách riêng.|Pool principal 100 collects principal 20 without losses. In revolving, all 20 buy eligible receivables. In an independent amortization scenario,20 repay notes 100. Finance charges are separate.",
      "answer": "Revolving: pool 100, notes 100 chưa được principal. Amortization: pool 80, notes 80, investor nhận 20. Hai scenarios không cộng vào cùng period.|Revolving: pool 100, notes 100, no investor principal. Amortization: pool 80, notes 80, investors receive 20. Do not combine independent scenarios into one period."
    },
    {
      "id": "fi18-case-clo",
      "los": [
        4
      ],
      "title": "CLO cash base và stress|CLO base and stressed cash",
      "facts": "Annual loan interest 9, fees 1, senior interest 4,5, junior residual sau tất cả. Stress income 5, các số khác giữ nguyên; không reserve/support. Principal tách riêng, không guarantee residual.|Annual loan interest 9, fees 1, senior interest 4.5, residual junior cash. Stress income 5 with other figures unchanged, no reserves/support. Principal separate, no residual guarantee.",
      "answer": "Base residual 3,5. Stress còn 4 sau fees, thiếu senior interest 0,5 và junior 0; không ghi residual−0,5 như payment. Thiếu hụt tạo quyền/trigger theo terms, không suy mọi khoản vay default.|Base residual 3.5. Stress leaves 4 after fees, a senior interest shortfall 0.5 and junior cash 0. A negative residual is not a payment. Rights/triggers follow documents; not every loan has necessarily defaulted."
    },
    {
      "id": "fi18-case-test",
      "los": [
        4
      ],
      "title": "Par chưa giảm nhưng OC fail|Par intact but OC fails",
      "facts": "Par pool 100, adjusted test amount 94, tested senior 80, threshold 120%.4,5 interest cash sau ưu tiên được phép dùng trả senior; giả numerator 94 giữ nguyên, no other changes.|Par 100, adjusted amount 94, tested senior 80, threshold 120%.4.5 of eligible interest cash after senior priorities may amortize debt; assume numerator 94 unchanged and no other changes.",
      "answer": "Trước 117,5%: fail; dùng par cho 125% là sai. Sau debt 75,5, ratio 124,503311%: pass theo simplified test. Junior nhận 0 từ 4,5 đã diverted.|Initially 117.5%: fail; using par to obtain 125% is wrong. After debt 75.5, ratio 124.503311% passes the simplified test. Juniors receive none of the diverted 4.5."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi18-q01",
      "question": "Covered bond điển hình tạo quyền nào?|Which claims typically support a covered bond?",
      "options": [
        "Issuer obligation cộng quyền ưu tiên cover pool|Issuer obligation plus preferential cover-pool rights",
        "Chỉ SPE và không có issuer recourse|Only an SPE with no issuer recourse",
        "Mặc định bảo lãnh nhà nước|Automatic sovereign guarantee"
      ],
      "correct": 0,
      "explanation": "Dual recourse theo luật và terms, không double recovery.|Dual recourse depends on law and terms, not double recovery.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi18-q02",
      "question": "Cover pool thường nằm ở đâu?|Where do cover assets generally remain?",
      "options": [
        "Trên balance sheet issuer|On the issuer balance sheet",
        "Luôn derecognized|Always derecognized",
        "Luôn ở tài khoản cá nhân trustee|Always in a trustee personal account"
      ],
      "correct": 0,
      "explanation": "Không đồng nhất covered funding với true-sale illustration.|Covered funding differs from a true-sale illustration.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi18-q03",
      "question": "Pool 110, debt 100: OC amount theo A−D bằng? Đơn vị triệu.|Pool 110, debt 100: what is OC amount A−D? Millions.",
      "options": [
        "10|10",
        "110|110",
        "1,1|1.1"
      ],
      "correct": 0,
      "explanation": "110−100=10, không phải tỷ lệ. Luyện thêm cho LOS mô tả.|110−100=10, an amount rather than a ratio. Enrichment for descriptive LOS.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi18-q04",
      "question": "Dual recourse với claim 100 cho phép thu hồi bao nhiêu tối đa cho claim đó?|For a claim 100, what does dual recourse permit?",
      "options": [
        "Tối đa claim 100, không nhận gấp đôi|At most the claim 100, not double recovery",
        "Luôn 200|Always 200",
        "Không cần xem law|No need to read law"
      ],
      "correct": 0,
      "explanation": "Hai nguồn không nhân đôi nghĩa vụ.|Two sources do not double the obligation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi18-q05",
      "question": "Một true-sale transfer đủ chứng minh accounting derecognition?|Does legal true sale establish accounting derecognition?",
      "options": [
        "Không; cần accounting/consolidation tests|No; accounting/consolidation tests remain",
        "Có trong mọi trường hợp|Yes in every case",
        "Có nếu gọi là SPE|Yes if called an SPE"
      ],
      "correct": 0,
      "explanation": "Legal claim và reporting rules là câu hỏi khác.|Legal claims and reporting rules are separate questions.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi18-q06",
      "question": "Điều khoản soft-bullet quan trọng vì sao?|Why do soft-bullet provisions matter?",
      "options": [
        "Có thể cho gia hạn theo điều kiện đã định|May permit extension under stated conditions",
        "Loại bỏ credit loss|Eliminate credit loss",
        "Bảo đảm liquidity liên tục|Guarantee continuous liquidity"
      ],
      "correct": 0,
      "explanation": "Maturity mechanism cần đọc riêng.|Inspect the maturity mechanism separately.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi18-q07",
      "question": "Pool 100, S 80, M 15, E 5, terminal loss 12, no other claims: mezz loss?|Pool 100, S 80, M 15, E 5, terminal loss 12, no other claims: mezz loss?",
      "options": [
        "7|7",
        "12|12",
        "15|15"
      ],
      "correct": 0,
      "explanation": "Equity chịu 5 trước;12−5=7. Enrichment.|Equity absorbs 5 first;12−5=7. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi18-q08",
      "question": "Pool 100, S 80, M 15, E 5, terminal loss 25, no other claims: senior loss?|Pool 100, S 80, M 15, E 5, terminal loss 25, no other claims: senior loss?",
      "options": [
        "5|5",
        "25|25",
        "0|0"
      ],
      "correct": 0,
      "explanation": "25−5−15=5. Enrichment.|25−5−15=5. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi18-q09",
      "question": "Reserve 3 đã tính trong collateral 103. Có cộng lại 3 khi tính total resources?|Reserve 3 already sits in collateral 103. Add 3 again to total resources?",
      "options": [
        "Không, sẽ double count|No, it would double-count",
        "Có, luôn 106|Yes, always 106",
        "Có nếu rating cao|Yes for high ratings"
      ],
      "correct": 0,
      "explanation": "Phải map cùng resource trước cộng enhancement.|Map common resources before adding protection.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi18-q10",
      "question": "Liquidity facility chỉ ứng tiền khi collection chậm bảo vệ gì chắc theo facts?|A facility only advances delayed collections. What does it address?",
      "options": [
        "Timing gap theo điều kiện, không tự principal credit loss|Conditional timing gaps, not automatically principal credit losses",
        "Mọi defaults của pool|Every pool default",
        "Mọi biến động giá|Every price change"
      ],
      "correct": 0,
      "explanation": "Scope support quyết định, không suy guarantee rộng.|Support scope governs, not a broad assumed guarantee.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi18-q11",
      "question": "Excess spread tương lai có đặc điểm nào?|What characterizes future excess spread?",
      "options": [
        "Có thể co lại hoặc bị trapped theo terms|Can shrink or be trapped under terms",
        "Luôn bằng cash reserve hiện có|Always equals an existing cash reserve",
        "Không phụ thuộc asset performance|Independent of asset performance"
      ],
      "correct": 0,
      "explanation": "Thu nhập và costs có thể đổi.|Income and costs can change.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi18-q12",
      "question": "Credit tranching chủ yếu phân chia gì?|What does credit tranching primarily allocate?",
      "options": [
        "Loss priority|Loss priority",
        "Chỉ ngày nhận principal, không liên quan losses|Only principal dates, unrelated to losses",
        "Pháp nhân người vay thành cổ đông|Borrowers into shareholders"
      ],
      "correct": 0,
      "explanation": "Khác time tranching; một structure có thể có cả hai.|Different from time tranching; a structure may use both.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi18-q13",
      "question": "Card pool 100 thu principal 20 và reinvest 20, no loss: ending pool?|Card pool 100 collects principal 20 and reinvests 20, no loss: ending pool?",
      "options": [
        "100|100",
        "80|80",
        "120|120"
      ],
      "correct": 0,
      "explanation": "100−20+20=100. Investor không tự nhận 20. Enrichment.|100−20+20=100. Investors do not automatically receive 20. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi18-q14",
      "question": "ABS nào điển hình có scheduled amortizing loan principal?|Which ABS typically has scheduled amortizing loan principal?",
      "options": [
        "Auto-loan ABS|Auto-loan ABS",
        "Mọi credit card trong revolving|Every revolving card pool",
        "Mọi loại đều non-amortizing|Every type is non-amortizing"
      ],
      "correct": 0,
      "explanation": "Auto installment loan khác card receivables.|Auto installment loans differ from card receivables.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi18-q15",
      "question": "Auto lease asset trả về và bán thấp hơn assumption tạo risk nào trực tiếp?|Returned lease assets sell below assumption. Which direct risk?",
      "options": [
        "Residual-value risk|Residual-value risk",
        "Không có risk nếu lessee trả đủ rent|No risk if rent was paid",
        "Chỉ sovereign FX risk|Only sovereign FX risk"
      ],
      "correct": 0,
      "explanation": "Giá trị cuối lease khác loan principal schedule.|End-of-lease value differs from a loan principal schedule.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi18-q16",
      "question": "Early-amortization trigger có bảo đảm investor được trả đầy đủ?|Does early amortization guarantee full investor repayment?",
      "options": [
        "Không; actual collections, losses và waterfall vẫn cần|No; actual collections, losses and waterfall still matter",
        "Có vì chữ early|Yes because it is early",
        "Có, defaults bị xóa|Yes, defaults disappear"
      ],
      "correct": 0,
      "explanation": "Trigger đổi cash allocation, không tạo cash thiếu.|A trigger reallocates cash; it does not create missing cash.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi18-q17",
      "question": "Student-loan ABS có tự government guarantee?|Are student-loan ABS automatically government-guaranteed?",
      "options": [
        "Không; phải kiểm tra program và claim conditions|No; verify program and claim conditions",
        "Có mọi quốc gia|Yes in every country",
        "Có mọi private loan|Yes for every private loan"
      ],
      "correct": 0,
      "explanation": "Program eligibility và thời gian thanh toán matter.|Program eligibility and payment timing matter.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi18-q18",
      "question": "Trade receivable bị giảm bởi hàng trả lại, ngoài default: đó là gì?|Returns reduce a trade receivable independently of default. What is this?",
      "options": [
        "Dilution risk|Dilution risk",
        "Chắc chắn borrower bankruptcy|Certain borrower bankruptcy",
        "Guaranteed excess spread|Guaranteed excess spread"
      ],
      "correct": 0,
      "explanation": "Returns, credits và disputes có thể giảm receivables.|Returns, credits and disputes can reduce receivables.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi18-q19",
      "question": "CLO chủ yếu dùng collateral nào?|What primarily backs a CLO?",
      "options": [
        "Portfolio loans theo eligibility|A portfolio of eligible loans",
        "Chỉ cổ phiếu thường|Only common shares",
        "Luôn residential mortgages|Always residential mortgages"
      ],
      "correct": 0,
      "explanation": "CLO là một loại CDO; khác CMO mortgage.|A CLO is a CDO type; distinct from a mortgage CMO.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi18-q20",
      "question": "Adjusted 94, tested debt 80: OC test ratio phần trăm?|Adjusted 94, tested debt 80: OC test ratio as percent?",
      "options": [
        "117,5%|117.5%",
        "125%|125%",
        "85,106383%|85.106383%"
      ],
      "correct": 0,
      "explanation": "94/80 × 100=117,5%; không dùng par 100. Enrichment.|94/80 × 100=117.5%; do not use par 100. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi18-q21",
      "question": "Interest cash 4,5 diverted từ junior trả senior 80, adjusted collateral 94 giữ nguyên: new ratio?|Interest cash 4.5 diverts from junior to senior 80, adjusted collateral 94 unchanged: new ratio?",
      "options": [
        "124,503311%|124.503311%",
        "117,5%|117.5%",
        "112,578616%|112.578616%"
      ],
      "correct": 0,
      "explanation": "94/(80−4,5)× 100=124,503311%. Assumptions essential. Enrichment.|94/(80−4.5)× 100=124.503311%. Assumptions essential. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi18-q22",
      "question": "Income 9, fees 1, debt interest 4,5: no other claims, spread cash?|Income 9, fees 1, debt interest 4.5: no other claims, spread cash?",
      "options": [
        "3,5|3.5",
        "4,5|4.5",
        "8|8"
      ],
      "correct": 0,
      "explanation": "9−1−4,5=3,5 units of money. Enrichment.|9−1−4.5=3.5 units of money. Enrichment.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "fi18-q23",
      "question": "OC test fail tự chứng minh điều gì?|What does a failed OC test establish by itself?",
      "options": [
        "Điều kiện test không đạt; cash diversion tùy documents|Test threshold is missed; diversion depends on documents",
        "Mọi borrower đã default|Every borrower defaulted",
        "Senior principal chắc mất 100%|Senior principal certainly loses 100%"
      ],
      "correct": 0,
      "explanation": "Haircuts và tests có thể fail trước realized principal loss.|Haircuts/tests can fail before realized principal losses.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi18-q24",
      "question": "Floating assets và floating debt có xóa rủi ro CLO?|Do floating assets and debt eliminate CLO risk?",
      "options": [
        "Không; credit, basis, reset, liquidity và reinvestment còn|No; credit, basis, reset, liquidity and reinvestment remain",
        "Có vì rates cùng floating|Yes because both float",
        "Có nếu có manager|Yes with a manager"
      ],
      "correct": 0,
      "explanation": "Manager decisions và correlated defaults vẫn ảnh hưởng.|Manager decisions and correlated defaults still matter.",
      "type": "application"
    }
  ],
  "recall": "Trước một ABS yield cao, hãy giải thích cash đến từ đâu, ai chịu loss trước và trigger nào có thể chặn tiền của bạn.|For a high-yield ABS, explain the cash source, first-loss bearer and triggers that could block your receipts.",
  "recallAnswer": "Map assets, obligor, servicer và legal claims; separate interest/principal waterfalls; định lượng buffers không double count; stress losses, prepayment, mismatch và liquidity; đọc coverage tests và support conditions.|Map assets, obligors, servicer and legal claims; separate interest/principal waterfalls; quantify buffers without double-counting; stress losses, prepayment, mismatch and liquidity; inspect coverage tests and support conditions."
});})();
