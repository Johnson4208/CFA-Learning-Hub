/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-instrument-features",
  "batch": 50,
  "pdfPage": 19,
  "moduleTitle": "Fixed-Income Instrument Features",
  "title": "Đọc cấu trúc và hợp đồng trái phiếu|Fixed-Income Instrument Features",
  "lead": "Một trái phiếu là quyền đòi nợ theo hợp đồng. Học cách đọc ai nợ ai, số tiền và thời điểm trả, rồi mới suy luận rủi ro từ coupon hoặc nhãn secured.|A bond is a contractual debt claim. Read who owes whom, the amounts and timing, before inferring risk from a coupon or a secured label.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-instrument-features"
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
    "Giải thích các đặc điểm cấu thành một công cụ nợ.|Explain the defining features of a debt instrument.",
    "Đọc indenture và phân biệt covenant yêu cầu hành động với covenant hạn chế hành động.|Read an indenture and distinguish required conduct from restrictions."
  ],
  "losLinks": [
    [
      [
        "fi1-bond",
        "fi1-par",
        "fi1-coupon",
        "fi1-maturity",
        "fi1-priority"
      ],
      [
        "fi1-coupon-cash",
        "fi1-quote-cash"
      ]
    ],
    [
      [
        "fi1-indenture",
        "fi1-trustee",
        "fi1-affirmative",
        "fi1-negative",
        "fi1-test"
      ],
      [
        "fi1-leverage",
        "fi1-headroom"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi1-claim",
      "title": "1. Bắt đầu từ quyền đòi nợ|1. Begin with the debt claim",
      "text": "Trái phiếu cho người nắm giữ quyền nhận các khoản tiền theo hợp đồng; cổ đông nhận phần còn lại sau nghĩa vụ ưu tiên. Người mua không sở hữu trực tiếp một phần nhà máy chỉ vì mua trái phiếu. Doanh nghiệp, ngân hàng hoặc chính phủ có thể phát hành nợ. Fixed income là tên nhóm tài sản: giá thị trường vẫn biến động và coupon có thể thả nổi. Một ngân hàng cho vay và một nhà đầu tư mua trái phiếu đều có thể là chủ nợ, nhưng khả năng chuyển nhượng, công bố thông tin và điều khoản thương lượng khác nhau.|A bond gives its holder contractual payment rights; shareholders have residual claims after prior obligations. Buying a bond does not directly confer ownership of part of a factory. Companies, banks and governments can issue debt. Fixed income is an asset-class label: market prices fluctuate and coupons may float. A bank lender and a bond investor can both be creditors, while transferability, disclosures and negotiated terms differ."
    },
    {
      "los": [
        1
      ],
      "id": "fi1-entity",
      "title": "2. Ai thực sự là con nợ?|2. Who is actually the debtor?",
      "text": "Ghi tên pháp nhân phát hành, đơn vị bảo lãnh nếu có và luật điều chỉnh. Công ty mẹ và công ty con không tự là cùng một con nợ: báo cáo hợp nhất không biến mọi tài sản trong tập đoàn thành tài sản bảo đảm cho mọi trái phiếu. Holding-company debt có thể chịu structural subordination vì chủ nợ công ty hoạt động được thỏa mãn ở cấp pháp nhân đó trước khi phần giá trị còn lại chuyển lên mẹ. Bảo lãnh phải được đọc về phạm vi, điều kiện và khả năng thực thi; logo tập đoàn không thay hợp đồng.|Identify the legal issuer, any guarantor and governing law. Parent and subsidiary are not automatically the same debtor: consolidated accounts do not pledge all group assets to every bond. Holding-company debt may be structurally subordinated because operating-company creditors are satisfied at that entity before residual value reaches the parent. Read the scope, conditions and enforceability of guarantees; a group logo is not a contract."
    },
    {
      "los": [
        1
      ],
      "id": "fi1-cash",
      "title": "3. Mệnh giá, coupon và giá mua là ba việc khác nhau|3. Par, coupon and purchase price are different",
      "text": "Mệnh giá là cơ sở tính coupon và khoản hoàn trả được quy định, thường ở maturity đối với bullet bond. Coupon rate được niêm yết theo năm; với các kỳ đều nhau, chia cho số lần trả trong năm trước khi nhân mệnh giá. Mệnh giá 100, coupon năm 6%, trả quý cho 1,5 mỗi quý và 6 cả năm. Mua với giá 98 không làm coupon đổi thành 5,88. Giá 98 thường nghĩa 98% mệnh giá; kiểm tra quote convention, accrued interest và phí trước khi gọi đó là số tiền thanh toán. Coupon rate không phải YTM hoặc tổng lợi suất thực nhận.|Par is the reference for coupon calculations and contractual redemption, commonly at maturity for a bullet bond. Coupon rates are annual quotations; for equal regular periods divide by payments per year before multiplying by par. Face 100 at 6% paid quarterly gives 1.5 each quarter and 6 yearly. Paying 98 does not change the coupon to 5.88. A quote of 98 commonly means 98% of par; check quote convention, accrued interest and fees before calling it the settlement amount. Coupon rate is neither YTM nor realized total return."
    },
    {
      "los": [
        1
      ],
      "id": "fi1-dates",
      "title": "4. Tiền tệ và trục thời gian|4. Currency and the timeline",
      "text": "Phân biệt ngày phát hành, ngày settlement, ngày coupon kế tiếp và maturity. Một số perpetual debt không có ngày hoàn gốc bắt buộc; phải đọc call và coupon-deferral terms riêng. Original maturity là kỳ hạn lúc phát hành; residual maturity là thời gian còn lại tại ngày đang phân tích. Người mua giữa kỳ không nhận lại coupon đã tách trước settlement. Nghĩa vụ USD có thể tạo rủi ro tỷ giá cho doanh nghiệp thu VND và cho nhà đầu tư dùng tiền cơ sở khác. Kiểm tra calendar, day count, business-day adjustment và coupon entitlement; đây là các đầu vào của phép tính chứ không là trang trí ở cuối hợp đồng.|Distinguish issue, settlement, next coupon and maturity dates. Some perpetual debt has no mandatory principal redemption date; inspect calls and coupon-deferral terms separately. Original maturity is tenor at issuance; residual maturity is time remaining at analysis. A mid-period buyer does not receive coupons detached before settlement. USD obligations may create FX risk for a VND-earning issuer and investors with another base currency. Check calendar, day count, business-day adjustments and coupon entitlement; these are calculation inputs rather than decorative contract details."
    },
    {
      "los": [
        1
      ],
      "id": "fi1-ranking",
      "title": "5. Secured, senior và guaranteed không đồng nghĩa|5. Secured, senior and guaranteed differ",
      "text": "Secured chỉ quyền đối với tài sản bảo đảm được xác định; senior chỉ thứ tự ưu tiên tương đối; guarantee là cam kết của một bên khác trong phạm vi văn bản. Một khoản senior unsecured có thể ưu tiên hơn subordinated debt nhưng không có riêng một tài sản thế chấp. Thu hồi từ collateral còn phụ thuộc giá bán, chi phí xử lý, quyền ưu tiên trước đó và luật. Không suy từ có bảo đảm sang không thể lỗ. Bản đồ claim cần nêu cả pháp nhân, tài sản và thứ tự; phân tích xác suất vỡ nợ và recovery chi tiết sẽ nằm trong học phần tín dụng sau.|Secured identifies rights over specified collateral; senior describes relative priority; a guarantee is another party’s commitment within its documented scope. Senior unsecured debt may rank above subordinated debt without a dedicated asset pledge. Collateral recovery depends on sale value, enforcement costs, prior claims and law. Security does not imply loss is impossible. Map entity, assets and priority together; detailed default probability and recovery analysis follows in the credit modules."
    },
    {
      "los": [
        2
      ],
      "id": "fi1-document",
      "title": "6. Indenture và người đại diện trái chủ|6. The indenture and bondholder representative",
      "text": "Indenture là hợp đồng quy định các điều khoản của đợt nợ: thanh toán, quyền, restrictions, sự kiện vi phạm và remedies. Trustee có thể đại diện tập thể người nắm giữ theo luật và hợp đồng, nhưng không tự bảo đảm khả năng trả nợ. Đọc định nghĩa debt, EBITDA, restricted subsidiaries và permitted liens trước tỷ lệ headline. Một điều khoản cho phép thêm nợ ở một basket riêng có thể làm kết luận từ một tỷ lệ đơn lẻ sai. Prospectus và term sheet giúp định vị thông tin, nhưng phải đối chiếu tài liệu pháp lý có hiệu lực.|The indenture sets payment terms, rights, restrictions, default events and remedies. A trustee may represent holders collectively under law and contract, but does not guarantee repayment. Read definitions of debt, EBITDA, restricted subsidiaries and permitted liens before the headline ratio. A separate permitted-debt basket can invalidate conclusions from one ratio alone. Prospectuses and term sheets help locate information, but reconcile them to controlling legal documents."
    },
    {
      "los": [
        2
      ],
      "id": "fi1-covenants",
      "title": "7. Hai trục phân loại covenant|7. Two covenant classification axes",
      "text": "Affirmative covenant yêu cầu làm việc gì, như cung cấp báo cáo hoặc duy trì bảo hiểm. Negative covenant giới hạn việc gì, như thêm nợ, tạo lien hoặc chia cổ tức ngoài mức cho phép. Một trục khác là thời điểm kiểm tra: incurrence test được kích hoạt khi làm giao dịch xác định; maintenance test phải thỏa vào các ngày kiểm tra định kỳ. Không gọi mọi negative covenant là maintenance. Một incurrence limit có thể chặn nợ mới mà không tự bị vi phạm chỉ vì EBITDA giảm khi không có hành động mới. Quyền exceptions và định nghĩa trong hợp đồng vẫn quyết định.|Affirmative covenants require conduct, such as reporting or maintaining insurance. Negative covenants restrict conduct, such as additional debt, liens or distributions beyond permitted limits. A separate axis concerns testing: incurrence tests trigger on specified actions; maintenance tests must hold at scheduled dates. Not every negative covenant is a maintenance test. An incurrence limit can block new debt without itself being breached solely because EBITDA falls when no new action occurs. Contract definitions and exceptions remain decisive."
    },
    {
      "los": [
        2
      ],
      "id": "fi1-breach",
      "title": "8. Từ vi phạm đến hậu quả phải đi qua điều khoản|8. Follow the contract from breach to consequence",
      "text": "Phát hiện tỷ lệ vượt ngưỡng chưa đủ để kết luận doanh nghiệp phá sản ngay. Xác minh ngày đo, notice, grace period, cure rights, waiver, cross-default và quyền acceleration. Vi phạm trả lãi khác vi phạm báo cáo; điều kiện và thời hạn khắc phục có thể khác. Acceleration làm khoản nợ đến hạn sớm nếu điều kiện và thủ tục thỏa; nó không tự tạo tiền để trả. Người phân tích cần ghi sự kiện, điều khoản liên quan, bước tiếp theo và dữ liệu thiếu, tránh vừa bỏ qua tín hiệu vừa khẳng định một hậu quả pháp lý chưa được chứng minh.|A ratio above its limit does not by itself establish immediate bankruptcy. Check measurement date, notice, grace period, cure rights, waiver, cross-default and acceleration provisions. Payment and reporting breaches may have different remedies and cure periods. Acceleration makes debt due early if relevant conditions and procedures hold; it does not create repayment cash. Record the event, relevant clause, next step and missing evidence rather than ignore the signal or assert an unproven legal consequence."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "fi1-checklist",
      "title": "9. Phiếu đọc hợp đồng dùng trước quyết định|9. A pre-decision contract sheet",
      "text": "Trước khi mua, lập một trang gồm issuer/guarantor, currency, face, quote convention, coupon/reset, dates, amortization, option rights, collateral, ranking, covenant tests và default remedies. Với từng ô ghi nguồn và điều gì chưa biết. Sau đó thử ba cú sốc: lãi suất tăng, dòng tiền hoạt động giảm và công ty chuyển tài sản hoặc thêm nợ. Mỗi cú sốc tác động vào giá, khả năng trả hoặc quyền chủ nợ khác nhau. Đây là bước nối đặc điểm công cụ với định giá và tín dụng; chưa cần gộp mọi rủi ro thành một điểm số giả chính xác.|Before buying, build a one-page sheet covering issuer/guarantor, currency, face, quote convention, coupon/reset, dates, amortization, options, collateral, ranking, covenant tests and remedies. Record sources and unknowns for each field. Then consider higher rates, weaker operating cash and asset transfers or new borrowing. These affect price, repayment capacity and creditor rights through different channels. This links instrument features to valuation and credit without compressing all risk into a falsely precise score."
    }
  ],
  "concepts": [
    {
      "id": "fi1-bond",
      "title": "Trái phiếu|Bond",
      "preview": "Quyền đòi nợ theo hợp đồng.|A contractual debt claim.",
      "text": "Người phát hành cam kết lịch tiền; holder là chủ nợ chứ không là residual owner. Fixed income không nghĩa giá không đổi.|The issuer commits to a cash schedule; the holder is a creditor rather than residual owner. Fixed income does not mean a fixed price.",
      "example": "Mua nợ của công ty không tự có quyền biểu quyết như cổ đông.|Buying company debt does not automatically grant shareholder votes.",
      "aliases": [
        "trái phiếu",
        "bond"
      ],
      "related": []
    },
    {
      "id": "fi1-par",
      "title": "Mệnh giá|Par value",
      "preview": "Cơ sở coupon và hoàn trả.|Coupon and redemption reference.",
      "text": "Phân biệt đơn vị mệnh giá, tổng face position và quote theo 100. Giá cơ sở chưa gồm AI nếu quote clean.|Distinguish unit par, position face and a per-100 quote. A clean base quote excludes AI.",
      "example": "Face 1 triệu tại quote 98 có giá cơ sở 980.000.|Face 1 million at 98 has a base price of 980,000.",
      "aliases": [
        "mệnh giá",
        "par value"
      ],
      "related": []
    },
    {
      "id": "fi1-coupon",
      "title": "Coupon rate|Coupon rate",
      "preview": "Tỷ lệ lãi hợp đồng theo năm.|Annual contractual interest rate.",
      "text": "Chia annual rate cho số kỳ đều nhau để có periodic cash; irregular periods cần quy ước riêng. Không nhầm coupon với yield.|Divide annual rate by equal regular periods for cash; irregular periods need conventions. Do not confuse coupon and yield.",
      "example": "100×6%/4 cho 1,5.|100×6%/4 gives 1.5.",
      "aliases": [
        "coupon rate"
      ],
      "related": []
    },
    {
      "id": "fi1-maturity",
      "title": "Ngày đáo hạn|Maturity",
      "preview": "Thời điểm hoàn trả theo hợp đồng.|Contractual redemption date.",
      "text": "Original tenor và remaining tenor có cùng ngày cuối nhưng ngày bắt đầu đo khác. Calls và amortization có thể trả trước maturity.|Original and remaining tenor share an end date but different measurement starts. Calls and amortization can repay before maturity.",
      "example": "Nợ 10 năm phát hành 3 năm trước còn 7 năm.|A ten-year bond issued three years ago has seven years left.",
      "aliases": [
        "residual maturity",
        "ngày đáo hạn"
      ],
      "related": []
    },
    {
      "id": "fi1-priority",
      "title": "Ưu tiên và bảo đảm|Priority and security",
      "preview": "Đọc thứ tự và tài sản riêng.|Read rank and assets separately.",
      "text": "Seniority, collateral và guarantor là ba thuộc tính riêng. Không hứa recovery 100%.|Seniority, collateral and guarantor are distinct attributes. Do not promise full recovery.",
      "example": "Collateral bán 70 chưa chắc holder nhận 70 sau phí và liens trước.|Collateral sold for 70 need not deliver 70 after costs and prior liens.",
      "aliases": [
        "secured",
        "seniority"
      ],
      "related": []
    },
    {
      "id": "fi1-indenture",
      "title": "Khế ước trái phiếu|Indenture",
      "preview": "Văn bản định nghĩa quyền và nghĩa vụ.|Document defining rights and duties.",
      "text": "Định nghĩa, exceptions và remedies có thể thay kết luận headline. Term sheet không thay toàn bộ văn bản pháp lý.|Definitions, exceptions and remedies can change headline conclusions. A term sheet does not replace legal documentation.",
      "example": "Một ratio cho phép 4,5 lần phải đọc cách định nghĩa EBITDA.|A 4.5-times limit requires reading the EBITDA definition.",
      "aliases": [
        "indenture"
      ],
      "related": []
    },
    {
      "id": "fi1-trustee",
      "title": "Đại diện trái chủ|Trustee",
      "preview": "Vai trò theo hợp đồng và luật.|A role defined by law and contract.",
      "text": "Có thể thực hiện chức năng hành chính và đại diện tập thể theo điều kiện. Không là người bảo lãnh mặc định.|May perform administrative and collective-representation functions under stated terms. Not automatically a guarantor.",
      "example": "Thông báo vi phạm theo cơ chế trong indenture.|Default notices follow the indenture mechanism.",
      "aliases": [
        "trustee"
      ],
      "related": []
    },
    {
      "id": "fi1-affirmative",
      "title": "Covenant yêu cầu hành động|Affirmative covenant",
      "preview": "Nghĩa vụ phải thực hiện.|Required conduct.",
      "text": "Ví dụ báo cáo, bảo hiểm và nghĩa vụ được quy định cụ thể. Xem hậu quả và thời hạn khắc phục.|Examples include reporting, insurance and specifically defined duties. Check consequences and cure periods.",
      "example": "Nộp báo cáo quý trong hạn đã ghi.|Deliver quarterly statements within the stated deadline.",
      "aliases": [
        "affirmative covenant"
      ],
      "related": []
    },
    {
      "id": "fi1-negative",
      "title": "Covenant hạn chế|Negative covenant",
      "preview": "Giới hạn hành động của bên vay.|Restrictions on borrower conduct.",
      "text": "Giới hạn nợ, liens hoặc distributions với exceptions được phép. Không đồng nghĩa cấm tuyệt đối mọi khoản nợ mới.|Limits debt, liens or distributions subject to permitted exceptions. Does not imply every new borrowing is prohibited.",
      "example": "Không thêm nợ vượt ngưỡng incurrence.|Do not incur debt beyond an incurrence limit.",
      "aliases": [
        "negative covenant"
      ],
      "related": []
    },
    {
      "id": "fi1-test",
      "title": "Incurrence và maintenance|Incurrence and maintenance",
      "preview": "Khác nhau ở thời điểm test.|Differ in testing triggers.",
      "text": "Incurrence khi làm hành động; maintenance ở kỳ đo định kỳ theo hợp đồng. Đây là trục khác affirmative/negative.|Incurrence on an action; maintenance at scheduled contract dates. This is separate from affirmative/negative.",
      "example": "EBITDA giảm mà không vay mới có thể chưa kích hoạt incurrence.|Lower EBITDA without new debt may not trigger incurrence.",
      "aliases": [
        "incurrence test",
        "maintenance test"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi1-coupon-cash",
      "name": "Coupon mỗi kỳ đều|Regular coupon cash",
      "eq": "C=frac(F×c;m)",
      "vars": "F: tổng mệnh giá tiền; c: annual coupon dạng thập phân; m: số kỳ đều/năm; C: tiền mỗi kỳ.|F: position face in currency; c: decimal annual coupon; m: equal payments/year; C: cash per period.",
      "example": "F 100, c 6%, m 4 → C 1,5.|F 100, c 6%, m 4 → C 1.5.",
      "trap": "Không nhân rate năm cho mỗi quý.|Do not apply the annual rate each quarter."
    },
    {
      "id": "fi1-quote-cash",
      "name": "Chuyển quote sang tiền cơ sở|Convert a quote to base cash",
      "eq": "V=frac(F×Q;100)",
      "vars": "F: mệnh giá tiền; Q: quote trên 100; V: tiền cơ sở theo loại quote đó.|F: face in currency; Q: quote per 100; V: base cash under that quote convention.",
      "example": "Face 1.000.000 tại Q 98 → 980.000.|Face 1,000,000 at Q 98 → 980,000.",
      "trap": "Nếu Q là clean, cộng AI và phí để ra invoice.|If Q is clean add AI and fees for the invoice."
    },
    {
      "id": "fi1-leverage",
      "name": "Test debt/EBITDA trong case|Case debt/EBITDA test",
      "eq": "L=frac(D;E)",
      "vars": "D: debt theo hợp đồng; E: EBITDA cùng cơ sở, dương; L: số lần. Đây là test giả định, không định nghĩa mọi covenant.|D: contract-defined debt; E: comparable positive EBITDA; L: times. This fictional test is not every covenant definition.",
      "example": "400/100=4 lần.|400/100=4 times.",
      "trap": "Net debt và EBITDA adjustments phải theo văn bản.|Net debt and EBITDA adjustments follow the document."
    },
    {
      "id": "fi1-headroom",
      "name": "Dư địa nợ theo một test|Debt capacity under one test",
      "eq": "H=L_max×E−D",
      "vars": "L_max: ngưỡng lần; E: EBITDA dương; D: debt hiện tại; H: dư địa tiền trước test này, giả không exceptions hoặc test khác.|L_max: ratio ceiling; E: positive EBITDA; D: current debt; H: currency headroom under this test alone, with no exceptions or other tests.",
      "example": "4,5×100−400=50.|4.5×100−400=50.",
      "trap": "H âm báo thiếu room, không tự là lệnh thanh lý.|Negative H indicates no capacity, not automatic liquidation."
    }
  ],
  "examples": [
    {
      "id": "fi1-case-coupon",
      "los": [
        1
      ],
      "title": "Nhà phân tích nhầm quote với coupon|An analyst confuses quote and coupon",
      "facts": "Face 1.000.000 USD, coupon năm 6% trả quý đều, bullet. Quote clean 98 ngay sau coupon, AI 0, không phí.|Face $1,000,000, annual coupon 6% in equal quarters, bullet. Clean quote 98 just after coupon, AI 0, no fees.",
      "answer": "Tiền mua 980.000; coupon mỗi quý 15.000, năm 60.000; kỳ cuối thêm hoàn face 1.000.000. Tỷ lệ coupon không đổi theo giá mua. Chưa đủ tính return thực nhận vì cần ngày, horizon, reinvestment và khả năng trả.|Purchase cash 980,000; quarterly coupon 15,000, annual 60,000; final payment also redeems 1,000,000 face. Coupon rate does not change with purchase price. Realized return still needs dates, horizon, reinvestment and payment outcomes."
    },
    {
      "id": "fi1-case-test",
      "los": [
        2
      ],
      "title": "Vay thêm trước khi EBITDA giảm|Borrowing before an EBITDA decline",
      "facts": "Debt 400, EBITDA 100; incurrence debt/EBITDA tối đa 4,5 khi vay mới; không basket ngoại lệ, không maintenance. Muốn thêm 60. Sau đó EBITDA giảm 80 mà không có giao dịch mới.|Debt 400, EBITDA 100; incurrence limit 4.5 on new borrowing; no exceptions or maintenance test. Proposed new debt 60. Later EBITDA falls to 80 with no new action.",
      "answer": "Room 50; thêm 60 tạo 4,6 và không đạt test. Nếu không thêm debt, EBITDA 80 cho ratio 5; incurrence clause này một mình chưa tự bị vi phạm do không có trigger. Nếu hợp đồng riêng có maintenance 4,5 thì ngày test ratio 5 có vấn đề; tiếp tục đọc cure và remedies.|Capacity 50; adding 60 produces 4.6 and fails. Without borrowing, EBITDA 80 makes ratio 5; this incurrence clause alone is not automatically breached without its trigger. A separate maintenance ceiling of 4.5 would raise a problem at its test date; then inspect cures and remedies."
    },
    {
      "id": "fi1-case-security",
      "los": [
        1,
        2
      ],
      "title": "Collateral không trả đủ mệnh giá|Collateral does not cover face",
      "facts": "Mô hình thanh lý giả định: tài sản bảo đảm bán 70 USD, chi phí ưu tiên 5, lien trước 20; phần còn lại chỉ thuộc bond face 60. Không tài sản khác hoặc tranh chấp.|Fictional liquidation: collateral sells for $70, prior costs 5, prior lien 20; remainder belongs solely to a bond of face 60. No other assets or disputes.",
      "answer": "Còn 45 cho bond; recovery 75%, mất 15. Chỉ đúng trong waterfall giả định đã cho; vụ thực tế phải kiểm tra luật, priority và enforceability. Nhãn secured không chứng minh đủ trả.|Bond receives 45; recovery 75%, loss 15. This holds only for the stated fictional waterfall; actual cases require law, priority and enforceability checks. Secured does not prove full repayment."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi1-q01",
      "question": "Face 100, coupon năm 6%, trả quý đều. Tiền mỗi quý?|Face 100, annual coupon 6%, equal quarterly payments. Cash per quarter?",
      "options": [
        "1,5|1.5",
        "6|6",
        "15|15"
      ],
      "correct": 0,
      "explanation": "Chia annual coupon cho 4 kỳ: 100×6%/4.|Divide annual coupon by four: 100×6%/4.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi1-q02",
      "question": "Face 200.000, clean quote 97, AI 0, không phí. Tiền mua?|Face 200,000, clean quote 97, AI 0, no fees. Purchase cash?",
      "options": [
        "194.000|194,000",
        "200.097|200,097",
        "206.186|206,186"
      ],
      "correct": 0,
      "explanation": "Quote trên 100 cho 200.000×97/100.|A per-100 quote gives 200,000×97/100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi1-q03",
      "question": "Nợ kỳ hạn gốc 10 năm phát hành 3 năm trước. Remaining tenor?|Ten-year debt issued three years ago. Remaining tenor?",
      "options": [
        "7 năm|7 years",
        "10 năm|10 years",
        "3 năm|3 years"
      ],
      "correct": 0,
      "explanation": "Maturity không đổi; thời gian còn lại đã giảm 3 năm.|Maturity is unchanged; remaining time is three years shorter.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi1-q04",
      "question": "Mua bond công ty con. Điều gì cần xác minh trước khi dựa vào tài sản mẹ?|Buying a subsidiary bond. What must be checked before relying on parent assets?",
      "options": [
        "Bảo lãnh hoặc quyền pháp lý cụ thể|An actual guarantee or legal claim",
        "Chỉ cần báo cáo hợp nhất|Consolidated statements alone",
        "Logo giống nhau|The same logo"
      ],
      "correct": 0,
      "explanation": "Pháp nhân và phạm vi claim quan trọng; hợp nhất kế toán không tạo guarantee.|Entity and claim scope matter; accounting consolidation does not create a guarantee.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi1-q05",
      "question": "Một bond senior unsecured có nghĩa gì?|What does senior unsecured mean?",
      "options": [
        "Ưu tiên theo hợp đồng nhưng không có collateral riêng|Contractual seniority without dedicated collateral",
        "Được chính phủ bảo lãnh|Government guaranteed",
        "Không thể vỡ nợ|Cannot default"
      ],
      "correct": 0,
      "explanation": "Senior và secured là thuộc tính khác.|Seniority and security are distinct.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi1-q06",
      "question": "Waterfall giả định: tài sản 70, phí trước 5, lien trước 20, bond face 60, không quyền khác. Recovery %?|Fictional waterfall: assets 70, prior costs 5, prior lien 20, bond face 60, no other claims. Recovery %?",
      "options": [
        "75%|75%",
        "100%|100%",
        "116,67%|116.67%"
      ],
      "correct": 0,
      "explanation": "(70−5−20)/60=75%. Không suy rộng thành luật mọi nước.|(70−5−20)/60=75%. This is not every jurisdiction’s law.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi1-q07",
      "question": "Nộp báo cáo quý đúng hạn là loại nào?|Submitting quarterly reports on time is which type?",
      "options": [
        "Affirmative covenant|Affirmative covenant",
        "Quyền call|A call option",
        "Không phải nghĩa vụ hợp đồng|Not a contractual duty"
      ],
      "correct": 0,
      "explanation": "Yêu cầu làm một hành động.|It requires an action.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi1-q08",
      "question": "Hạn chế liens với exceptions được phép là loại nào?|A lien restriction subject to permitted exceptions is which type?",
      "options": [
        "Negative covenant|Negative covenant",
        "Bảo đảm không có rủi ro|A no-risk guarantee",
        "Coupon thả nổi|Floating coupon"
      ],
      "correct": 0,
      "explanation": "Giới hạn hành động, phải đọc cả exceptions.|It restricts conduct and requires reading exceptions.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi1-q09",
      "question": "D 400, EBITDA 100, incurrence tối đa 4,5, không ngoại lệ/test khác. Room nợ?|D 400, EBITDA 100, maximum incurrence ratio 4.5, no exceptions/other tests. Debt capacity?",
      "options": [
        "50|50",
        "450|450",
        "100|100"
      ],
      "correct": 0,
      "explanation": "4,5×100−400=50.|4.5×100−400=50.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi1-q10",
      "question": "Chỉ có incurrence khi vay mới; D 400, EBITDA giảm 100 xuống 80, không vay mới. Kết luận?|Only an incurrence test on new borrowing; D 400, EBITDA falls from 100 to 80, no new borrowing. Conclusion?",
      "options": [
        "Chưa tự vi phạm riêng clause này khi không có trigger|This clause alone is not automatically breached without a trigger",
        "Tự động phá sản|Automatic bankruptcy",
        "Tỷ lệ vẫn là 4|The ratio remains 4"
      ],
      "correct": 0,
      "explanation": "Ratio lên 5 nhưng maintenance và incurrence có trigger khác.|The ratio rises to 5 but maintenance and incurrence triggers differ.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi1-q11",
      "question": "Maintenance ratio vượt ngưỡng. Bước kế tiếp tốt nhất?|A maintenance ratio exceeds its ceiling. Best next step?",
      "options": [
        "Đọc định nghĩa, ngày test, cure, waiver và remedies|Read definitions, test date, cure, waiver and remedies",
        "Khẳng định thanh lý ngay|Assert immediate liquidation",
        "Bỏ qua vì chưa chậm coupon|Ignore it because coupons are current"
      ],
      "correct": 0,
      "explanation": "Vi phạm covenant cần xử lý nhưng hậu quả theo điều khoản.|A covenant issue matters but consequences follow the contract.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi1-q12",
      "question": "Trustee có tự bảo đảm issuer trả đủ không?|Does a trustee automatically guarantee full issuer payment?",
      "options": [
        "Không; xem chức năng theo luật và indenture|No; inspect its role under law and indenture",
        "Có, luôn trả thay|Yes, always pays instead",
        "Có nếu bond được niêm yết|Yes if the bond is listed"
      ],
      "correct": 0,
      "explanation": "Đại diện trái chủ không đồng nghĩa guarantor.|Holder representation is not a guarantee.",
      "type": "application"
    }
  ],
  "recall": "Bạn phải ghi những gì trước khi so sánh hai coupon?|What must you record before comparing two coupons?",
  "recallAnswer": "Pháp nhân, tiền tệ, face/price, lịch cash, maturity, option, collateral/ranking, covenants và luật; coupon cao hơn chưa chứng minh return tốt hơn.|Entity, currency, face/price, cash schedule, maturity, options, collateral/rank, covenants and law; a higher coupon does not prove a better return."
});})();
