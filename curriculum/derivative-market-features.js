/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "derivative-market-features",
  "batch": 69,
  "pdfPage": 23,
  "moduleTitle": "Derivative Instrument and Derivative Market Features",
  "title": "Phái sinh: cấu trúc hợp đồng và cơ chế thị trường|Derivative Instrument and Derivative Market Features",
  "lead": "Đọc một hợp đồng như bản đồ quyền, nghĩa vụ và thời điểm cash. Phân biệt underlying, notional, market value, collateral và settlement trước khi tính lợi nhuận.|Read a contract as a map of rights, obligations and cash dates. Separate underlying, notional, market value, collateral and settlement before calculating profit.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/derivative-instrument-market-features"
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
      "CME · historical futures mechanics and margin illustration",
      "https://www.cmegroup.com/content/dam/cmegroup/education/files/a-traders-guide-to-futures.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích derivative, underlying và các điều khoản cơ bản của hợp đồng.|Explain derivatives, underlyings and basic contractual terms.",
    "So sánh OTC với exchange-traded markets và phân biệt trading với clearing/settlement.|Compare OTC and exchange-traded markets and distinguish trading from clearing/settlement."
  ],
  "losLinks": [
    [
      [
        "d01-underlying",
        "d01-notional",
        "d01-multiplier",
        "d01-value",
        "d01-settlement"
      ],
      [
        "d01-notional",
        "d01-cash-forward"
      ]
    ],
    [
      [
        "d01-otc",
        "d01-etd",
        "d01-ccp",
        "d01-im",
        "d01-vm",
        "d01-netting",
        "d01-funding"
      ],
      [
        "d01-variation",
        "d01-topup"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d01-contract",
      "title": "1. Derivative là hợp đồng, không phải tài sản cơ sở|1. A derivative is a contract, not its underlying",
      "text": "Một derivative có giá trị phụ thuộc vào biến cơ sở như giá cổ phiếu, tỷ giá, interest rate, commodity price hoặc credit event. Mua hợp đồng trên cổ phiếu không tự cho quyền biểu quyết hay dividend của cổ đông; các quyền đó cần đúng instrument. Hợp đồng cho biết ai trả ai, trả gì, số lượng nào, khi nào và theo chỉ số/reference nào. Ví dụ một importer cần USD sau ba tháng có thể khóa VND/USD bằng FX forward mà chưa nhận USD hôm nay. Underlying là exchange rate; USD amount là quantity; delivery rate là giá thỏa thuận; market value của hợp đồng thay khi rate thị trường đổi. Một option thêm quyền lựa chọn theo terms; forward tạo nghĩa vụ hai phía. Đừng chỉ học tên: hãy kể lại cash timeline bằng lời trước viết công thức.|A derivative’s value depends on a reference variable such as a share price, exchange rate, interest rate, commodity price or credit event. A share-price derivative does not automatically confer shareholder votes or dividends. Its terms identify who pays whom, what amount, when and by which reference. An importer can lock a future VND/USD rate without receiving dollars today. The exchange rate is the underlying, USD amount is quantity, and the delivery rate is the agreed price; contract market value changes as market rates move. An option adds a contractual choice while a forward commits both sides. Describe the cash timeline before writing an equation."
    },
    {
      "los": [
        1
      ],
      "id": "d01-terms",
      "title": "2. Term sheet: checklist để đọc có hệ thống|2. Read the term sheet systematically",
      "text": "Xác định underlying và source giá; quantity/notional, multiplier, currency; long/short hoặc payer/receiver; trade date, effective date, expiry và settlement date; fixed price/strike hoặc index+spread; physical/cash settlement; premium, fees, collateral và termination rights. Expiry không luôn là ngày cash chuyển xong. Với lãi suất, cần reset date, accrual period, day-count và payment lag; với CDS cần reference entity, covered obligations, credit-event và settlement definitions. Cùng tên dầu nhưng khác grade, location, delivery month có thể tạo basis risk. Một quoted futures price 80 không phải 80 USD cho toàn bộ contract nếu multiplier 1.000 barrels. Nếu thiếu một điều khoản quyết định unit hoặc obligation, dừng ở kết luận có điều kiện thay tự điền assumption ẩn.|Identify the underlying and price source; quantity/notional, multiplier, currency; long/short or payer/receiver; trade, effective, expiry and settlement dates; price/strike or index plus spread; physical/cash settlement; premium, fees, collateral and termination rights. Expiry need not be the cash-transfer date. Rates require reset, accrual, day-count and payment-lag terms; CDS requires reference-entity, obligation, credit-event and settlement definitions. Oil contracts with different grades, locations or months can introduce basis risk. A quote 80 is not 80 dollars for the whole contract when its multiplier is 1,000 barrels. State missing decisive terms rather than silently invent them."
    },
    {
      "los": [
        1
      ],
      "id": "d01-four",
      "title": "3. Bốn con số khác nhau: notional, price, value và collateral|3. Notional, price, value and collateral differ",
      "text": "Notional/contract scale mô tả quy mô tính toán, không tự là cash trả lúc mở hoặc khoản lỗ tối đa. Forward price là delivery price được thỏa thuận; fair contract value có thể bằng 0 lúc inception dù delivery price khác 0. Option premium là giá mua quyền và thường trả ban đầu; collateral bảo đảm performance, không là premium hay installment mua underlying. Một futures với price 80, multiplier 1.000, hai contracts có reference notional 160.000; deposit margin 12.000 không mua 12.000 hàng hóa và không giới hạn loss ở 12.000. Với rates/currency swaps, principal conventions khác contract và không được lấy cùng shortcut notional cho mọi asset. Bài này dùng commodity units rõ ràng; effective exposure của option còn phụ thuộc delta và thay theo market.|Notional describes calculation scale, not automatically opening cash or maximum loss. A forward delivery price can be nonzero while fair inception contract value is zero. Option premium purchases a right; collateral supports performance rather than pays premium or buys the underlying in installments. Two futures at 80 with multiplier 1,000 have reference notional 160,000; posting 12,000 does not buy 12,000 of goods or cap losses there. Rate/currency principal conventions vary. Our commodity scale is explicit; an option’s effective exposure also depends on changing delta, so raw notional alone does not measure its risk."
    },
    {
      "los": [
        1
      ],
      "id": "d01-cash",
      "title": "4. Physical delivery và cash settlement|4. Physical delivery versus cash settlement",
      "text": "Physical delivery yêu cầu trao underlying và payment theo contract; cash settlement dùng chênh lệch so với specified final reference. Long forward mua 100 units tại 50: nếu final reference 54, cash settlement 400. Trong physical settlement người mua trả 5.000 và nhận goods worth 5.400, economic payoff cũng 400 nếu cùng chất lượng/ngày và có thể định giá như giả định. Không cộng thêm 400 vào goods 5.400 lần nữa. Cash settled commodity hedge không tự giao hàng cho nhà máy: vẫn phải mua goods trên physical market. Định nghĩa reference, quality, location và ngày thanh toán quyết định hedge có match không. Trường hợp underlying không thể giao trực tiếp như index cũng thường cần cash settlement hoặc quy tắc riêng.|Physical delivery exchanges the underlying for payment; cash settlement pays a difference against a specified final reference. A long forward for 100 units at 50 has cash settlement 400 if the final reference is 54. Physical settlement pays 5,000 for goods worth 5,400, the same economic payoff under matched quality/date assumptions. Do not add another 400 to the goods value. A cash-settled commodity hedge does not supply a factory with goods; it must still buy physically. Reference, quality, location and payment dates determine the match. Non-deliverable references such as an index require cash or other specified settlement rules."
    },
    {
      "los": [
        2
      ],
      "id": "d01-venues",
      "title": "5. OTC và exchange: customization khác tiêu chuẩn hóa|5. OTC and exchanges: customization versus standardization",
      "text": "OTC thường cho customized notional, dates, reference hoặc payoff giữa end user và dealer; cost, credit terms và khả năng close-out phải thương lượng. Exchange-traded contracts thường standardized và giao dịch theo market rules, tạo khả năng offset dễ hơn khi market đủ liquidity; không bảo đảm mọi maturity/size đều liquid. Trading venue trả lời nơi thỏa thuận giao dịch; clearing trả lời ai đứng giữa và quản lý obligations. Một OTC swap có thể centrally cleared nếu eligible và theo arrangement; OTC không đồng nghĩa luôn uncollateralized bilateral. Một exchange không nhất thiết là chính pháp nhân CCP. Khi so hai products, hãy hỏi có contract match exposure không rồi mới so spread, fees, margin và operational burden.|OTC often customizes notionals, dates, references or payoffs between users and dealers, with negotiated costs, credit and close-out terms. Exchange contracts are generally standardized and easier to offset where liquidity exists; not every maturity or size is liquid. Venue identifies where a trade is agreed; clearing identifies how obligations and counterparties are managed. Eligible OTC swaps can clear centrally, so OTC does not mean invariably uncollateralized bilateral trading. The exchange and CCP need not be the same legal entity. Compare exposure fit before spreads, fees, margin and operational burden."
    },
    {
      "los": [
        2
      ],
      "id": "d01-clearing",
      "title": "6. CCP làm gì và không loại bỏ được gì?|6. What does a CCP do, and what remains?",
      "text": "Central clearing thường interpose CCP giữa clearing members, qua novation hoặc cơ chế pháp lý tương ứng. End user có thể đi qua broker/clearing member thay vì là direct CCP member. CCP thu margin, mark positions và có default-management arrangements để giảm bilateral counterparty exposure; không xóa credit, liquidity, operational hay systemic risk. Clearing tập trung risk management nên quality của CCP, member và collateral matters. Bilateral contracts dùng collateral/netting theo enforceable agreement có thể giảm exposure nhưng residual gap, dispute và close-out risks còn. Không tự net mọi trade với mọi counterparty hoặc across legal entities; quyền netting phải hợp lệ đúng agreement, jurisdiction và obligation. Positive mark-to-market không đảm bảo hôm nay lấy được cash nếu chưa có settlement/collateral right.|Central clearing generally interposes a CCP between clearing members through novation or another legal mechanism. An end user may access it through a broker/member rather than become a direct member. Margin, marking and default management mitigate bilateral counterparty exposure without eliminating credit, liquidity, operational or systemic risk. CCP, member and collateral quality still matter. Bilateral collateral/netting can reduce exposure under enforceable agreements while gap, dispute and close-out risks remain. Never net every trade across counterparties or legal entities without valid rights. A positive mark-to-market is not automatically immediately withdrawable cash."
    },
    {
      "los": [
        2
      ],
      "id": "d01-margin",
      "title": "7. Initial margin, variation margin và dòng tiền hàng ngày|7. Initial margin, variation margin and daily cash",
      "text": "Initial margin/performance bond hỗ trợ rủi ro thay đổi giá trong close-out horizon; variation margin chuyển giá trị/gains/losses theo arrangement. Với futures đơn giản, daily settlement ghi credit/debit biến động theo settlement prices. Initial margin là collateral, không expense mất ngay; nhưng funding/opportunity costs có thật. Maintenance threshold và top-up rules theo exchange/broker, không một mức cố định cho mọi product. Ví dụ long 2 contracts, multiplier 1.000, settlements 80→77→82 tạo day 1−6.000, day 2+10.000, total+4.000 trước fees/interest. Nếu deposit 12.000, maintenance 8.000, rule restore initial khi below maintenance: day 1 balance 6.000 cần add 6.000. Một vị thế cuối cùng lời vẫn có thể thiếu cash giữa đường. Con số notional/margin chỉ là scale ratio, không là probability hoặc safe leverage.|Initial margin/performance bonds support price risk over a close-out horizon; variation margin transfers value or gains/losses under the arrangement. Simple futures daily settlement credits/debits price changes. Initial margin is collateral rather than an immediate expense, but funding/opportunity costs exist. Maintenance and top-up rules vary. Long 2 contracts, multiplier 1,000 and settlements 80→77→82 yield day 1−6,000, day 2+10,000, total+4,000 before fees/interest. With initial 12,000, maintenance 8,000 and a restore-to-initial rule below maintenance, the day 1 balance 6,000 requires 6,000 extra. A final profitable position can face an interim cash shortage. Notional/margin is scale, not a probability or safe leverage rule."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d01-longshort",
      "title": "8. Long/short, offset và kết thúc hợp đồng|8. Long/short, offset and termination",
      "text": "Long forward/futures thường hưởng khi reference price tăng so với agreed price, short hưởng khi giảm. Long put khác: người mua quyền bán thường được payoff khi underlying giảm; không dùng chữ long để kết luận bullish cho mọi instrument. Closing một long futures bằng matched short trade theo clearing rules khác mở một short ở maturity/reference khác vì trade sau tạo spread/basis exposure. Bilateral forward cần agreed termination, novation hoặc offset có thể vẫn để hai counterparty exposures khác nhau. Exercise option cũng khác bán lại option; trước expiry, time value có thể mất nếu exercise. Mọi example phải chỉ rõ đứng phía nào và instrument nào, không nói chung chung mua phái sinh là lời khi thị trường tăng.|A long forward/future generally benefits from a higher reference relative to the agreed price; a short benefits from lower prices. A long put instead owns the right to sell and usually pays when the underlying falls. Closing a future through a matched opposite trade under clearing rules differs from opening an opposite maturity/reference, which creates spread/basis exposure. A bilateral forward may require agreed termination/novation; an offset with another counterparty can leave two credit exposures. Exercising differs from selling an option and can forfeit remaining time value. State the instrument and side rather than assume every long derivative is bullish."
    },
    {
      "los": [
        2
      ],
      "id": "d01-risks",
      "title": "9. Theo dấu rủi ro qua toàn bộ trade lifecycle|9. Trace risk through the lifecycle",
      "text": "Trade execution tạo price/spread risk; confirmation cần đúng quantity/sign/date; valuation cần inputs và model; collateral cần eligible cash/custody; settlement cần payment/delivery capacity; close-out cần legal rights và liquidity. Giả sử một hedge VND/USD ghi nhầm notional lớn 10 lần: market direction đúng vẫn có thể làm hedge thành speculation. CCP không sửa sai business exposure; collateral không ngăn sai model; netting không trả hàng vật chất. Khi đánh giá một product, viết hai bảng: cash bắt buộc theo ngày và economic exposure của underlying+derivative. Bài sau sẽ tính payoff; đợt này những numerical cases là enrichment để hiểu mô tả cơ chế, không đại diện toàn bộ valuation.|Execution creates spread/price risk; confirmation needs correct amount, sign and dates; valuation needs data/models; collateral needs eligible assets and custody; settlement needs cash/delivery capacity; close-out needs legal rights/liquidity. A tenfold FX-notional error can turn a directionally sensible hedge into speculation. CCPs do not correct business exposure, collateral does not fix models, and netting does not deliver physical goods. Track mandatory dated cash alongside combined economic exposure. Numerical illustrations here enrich mechanism descriptions rather than constitute a complete valuation model."
    }
  ],
  "concepts": [
    {
      "id": "d01-underlying",
      "title": "Biến hoặc tài sản cơ sở|Underlying",
      "preview": "Reference quyết định contract cash/value.|Reference driving contract cash/value.",
      "text": "Có thể là price, rate, index, FX hoặc credit event; không nhất thiết trực tiếp sở hữu được.|May be a price, rate, index, FX or credit event; not necessarily directly ownable.",
      "example": "FX forward dùng VND/USD làm reference.|An FX forward references VND/USD.",
      "aliases": [
        "underlying",
        "underlying asset"
      ],
      "related": []
    },
    {
      "id": "d01-notional",
      "title": "Quy mô danh nghĩa|Notional",
      "preview": "Scale tính cash, khác contract value.|Calculation scale, not contract value.",
      "text": "Đơn vị và multiplier theo contract. Không tự max loss, cash investment hoặc option delta exposure.|Units/multipliers are contractual; not automatically maximum loss, invested cash or option delta exposure.",
      "example": "2 × 1.000 barrels× 80=160.000 USD reference.|2 × 1,000 barrels× 80=160,000 USD reference.",
      "aliases": [
        "notional",
        "reference notional"
      ],
      "related": [
        "d01-multiplier",
        "d01-value",
        "d01-im"
      ]
    },
    {
      "id": "d01-multiplier",
      "title": "Hệ số mỗi hợp đồng|Contract multiplier",
      "preview": "Biến quoted change thành cash.|Converts quoted changes into cash.",
      "text": "Match quote units, quantity và currency. Equity, index, rate và commodity conventions khác.|Match quotation units, quantity and currency; asset conventions differ.",
      "example": "1 USD/barrel move× 1.000 barrels=1.000 USD/contract.|1 USD/barrel move× 1,000 barrels=1,000 USD/contract.",
      "aliases": [
        "contract multiplier",
        "multiplier"
      ],
      "related": []
    },
    {
      "id": "d01-value",
      "title": "Giá trị hợp đồng hiện tại|Derivative market value",
      "preview": "Giá trị quyền/nghĩa vụ tại thời điểm đo.|Value of rights/obligations at the measurement time.",
      "text": "Value 0 của fair forward lúc mới ký không làm delivery price bằng 0. Option premium có thể nonzero.|Zero fair-forward inception value does not imply zero delivery price; options may have nonzero premiums.",
      "example": "Forward delivery 50 có thể ký với value 0.|A delivery-price 50 forward can start at value 0.",
      "aliases": [
        "derivative market value",
        "contract value"
      ],
      "related": []
    },
    {
      "id": "d01-otc",
      "title": "Thị trường OTC|Over-the-counter market",
      "preview": "Giao dịch negotiated theo arrangement.|Negotiated trading arrangements.",
      "text": "Customization có costs/close-out implications; OTC vẫn có thể cleared/collateralized.|Customization affects cost/close-out; OTC may still clear centrally or carry collateral.",
      "example": "Swap dates match exact debt schedule.|Swap dates can match an exact debt schedule.",
      "aliases": [
        "over-the-counter",
        "OTC"
      ],
      "related": [
        "d01-etd",
        "d01-ccp",
        "d01-netting"
      ]
    },
    {
      "id": "d01-etd",
      "title": "Phái sinh giao dịch trên sở|Exchange-traded derivative",
      "preview": "Standard contract trên organized venue.|Standardized contracts on organized venues.",
      "text": "Standards có thể giảm customization fit; liquidity và rules vẫn cần đọc.|Standardization can reduce exposure fit; review liquidity and rules.",
      "example": "Futures delivery month có thể lệch purchase date.|A futures delivery month may differ from a purchase date.",
      "aliases": [
        "exchange-traded derivative",
        "ETD"
      ],
      "related": []
    },
    {
      "id": "d01-ccp",
      "title": "Đối tác thanh toán bù trừ trung tâm|Central counterparty",
      "preview": "Interposes trong clearing arrangement.|Interposes in a clearing arrangement.",
      "text": "End user thường qua clearing member; giảm bilateral risk, không bảo đảm mọi outcome.|End users often use members; reduces bilateral risk without guaranteeing every outcome.",
      "example": "Margins giúp quản lý member default exposure.|Margins help manage member-default exposure.",
      "aliases": [
        "central counterparty",
        "CCP"
      ],
      "related": []
    },
    {
      "id": "d01-im",
      "title": "Ký quỹ ban đầu|Initial margin",
      "preview": "Collateral/performance bond.|Collateral/performance bond.",
      "text": "Không premium hoặc giới hạn loss; cash funding/opportunity cost matters.|Not a premium or loss cap; funding/opportunity costs matter.",
      "example": "Deposit 12.000 có thể phải thêm 6.000 sau losses.|Deposit 12,000 can require another 6,000 after losses.",
      "aliases": [
        "initial margin",
        "performance bond"
      ],
      "related": [
        "d01-vm",
        "d01-funding"
      ]
    },
    {
      "id": "d01-vm",
      "title": "Ký quỹ biến đổi và daily settlement|Variation margin",
      "preview": "Cash/value adjustments theo mark.|Cash/value adjustments following marks.",
      "text": "Settlement-to-market và collateralization mechanics theo product; case futures dùng daily realized cash.|Settlement-to-market versus collateralization mechanics depend on product; our future uses daily cash settlement.",
      "example": "Price 80→77 cho long 2 × 1.000 tạo−6.000.|80→77 for long 2 × 1,000 produces−6,000.",
      "aliases": [
        "variation margin",
        "daily settlement"
      ],
      "related": []
    },
    {
      "id": "d01-netting",
      "title": "Bù trừ nghĩa vụ theo quyền pháp lý|Enforceable netting",
      "preview": "Offset obligations trong phạm vi agreement.|Offsets obligations within an agreement.",
      "text": "Không net tùy ý across entities/counterparties; legal scope và close-out conditions matter.|Not arbitrary across entities/counterparties; legal scope and close-out conditions matter.",
      "example": "Hai dealers khác không tự net thành một payable.|Two different dealers do not automatically net into one payable.",
      "aliases": [
        "netting",
        "close-out netting"
      ],
      "related": []
    },
    {
      "id": "d01-settlement",
      "title": "Thanh toán/giao nhận|Settlement",
      "preview": "Thực hiện cash hoặc delivery obligation.|Performs cash or delivery obligations.",
      "text": "Physical nhận goods và trả agreed cash; cash settlement chỉ chênh lệch theo reference.|Physical delivery exchanges goods/agreed cash; cash settlement pays a defined difference.",
      "example": "Mua goods 5.400 và forward cash+400 khác nhận thêm goods.|Buying goods 5,400 plus forward cash 400 does not mean receiving extra goods.",
      "aliases": [
        "cash settlement",
        "physical settlement"
      ],
      "related": []
    },
    {
      "id": "d01-funding",
      "title": "Rủi ro đáp ứng cash theo ngày|Margin funding risk",
      "preview": "Economic hedge vẫn cần interim cash.|An economic hedge can require interim cash.",
      "text": "Asset offset có thể chưa thành cash khi derivative margin đến hạn.|Offsetting asset value may not be cash when derivative margin is due.",
      "example": "Hedge cuối kỳ lời 4.000 nhưng day 1 phải top-up 6.000.|A final 4,000 gain can coexist with a day 1 top-up 6,000.",
      "aliases": [
        "margin funding risk"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "d01-notional",
      "name": "Commodity reference notional|Commodity reference notional",
      "eq": "N=n×q×F_0",
      "vars": "n: số contracts positive; q: units/contract; F_0: quoted currency/unit; N: reference currency amount, không option delta-adjusted.|n: positive contract count; q: units/contract; F_0: currency/unit quote; N: reference currency amount, not option delta-adjusted.",
      "example": "2 × 1.000 × 80=160.000.|2 × 1,000 × 80=160,000.",
      "trap": "Không coi N là initial cash hoặc maximum loss.|N is not opening cash or maximum loss."
    },
    {
      "id": "d01-variation",
      "name": "Daily cash long futures đơn giản|Simple long-futures daily cash",
      "eq": "VM_t=n×q×(F_t−F_{t−1})",
      "vars": "VM_t: cash của long ngày t; n: contracts; q: units/contract; F_t, F_{t−1}: settlement currency/unit; no fees/funding; short đổi dấu.|VM_t: long-side day-t cash; n: contracts; q: units/contract; F_t, F_{t−1}: currency/unit settlements; no fees/funding; short reverses sign.",
      "example": "2 × 1.000 ×(77−80)=−6.000.|2 × 1,000 ×(77−80)=−6,000.",
      "trap": "Không tính 80−77 cho long.|Do not reverse the sign for a long."
    },
    {
      "id": "d01-topup",
      "name": "Top-up theo rule của case|Case-rule margin top-up",
      "eq": "A=max(M_0−B;0)",
      "vars": "M_0: initial required margin; B: balance sau variation; A: cash thêm khi B dưới maintenance; chỉ áp rule restore-to-initial đã cho.|M_0: initial required margin; B: balance after variation; A: additional cash when B is below maintenance; only the stated restore-to-initial rule.",
      "example": "12.000−6.000=6.000 nếu maintenance 8.000.|12,000−6,000=6,000 if maintenance is 8,000.",
      "trap": "Nếu B chưa breach threshold, không tự áp top-up formula.|Do not trigger this formula without the stated threshold breach."
    },
    {
      "id": "d01-cash-forward",
      "name": "Terminal cash long forward|Terminal long-forward cash",
      "eq": "V_T=Q×(S_T−K)",
      "vars": "Q: underlying units; S_T: final currency/unit; K: delivery currency/unit; V_T: cash-settled payoff, no premium/default/fees.|Q: underlying units; S_T: final currency/unit; K: delivery currency/unit; V_T: cash-settled payoff, no premium/default/fees.",
      "example": "100 ×(54−50)=400.|100 ×(54−50)=400.",
      "trap": "Đây là terminal payoff, không interim value formula.|Terminal payoff, not an interim valuation formula."
    }
  ],
  "examples": [
    {
      "id": "d01-case-contract",
      "los": [
        1
      ],
      "title": "Importer đọc FX term sheet|An importer reads an FX term sheet",
      "facts": "Cần 100.000 USD sau 3 tháng; forward 26.000 VND/USD, physical delivery, no premium. Giả fair inception value 0; không cần derive fair rate trong bài.|Needs 100,000 USD in 3 months; physical forward 26,000 VND/USD, no premium. Assume fair inception value 0; this lesson does not derive its fair rate.",
      "answer": "Underlying exchange rate, quantity 100.000 USD; agreed delivery cost 2,6 tỷ VND. Value 0 không nghĩa không nghĩa vụ hoặc không trả 2,6 tỷ khi settlement.|Underlying is the exchange rate, quantity 100,000 USD; agreed delivery cost 2.6 billion VND. Zero value does not mean no obligation or no 2.6-billion payment at settlement."
    },
    {
      "id": "d01-case-cash",
      "los": [
        1
      ],
      "title": "Nhận hàng hay chỉ nhận chênh lệch?|Goods delivery or only a cash difference?",
      "facts": "Long forward 100 units tại 50, final reference 54, cùng quality/date, no costs/default. So physical với cash settlement.|Long 100 units at 50, final reference 54, matched quality/date, no costs/default. Compare physical and cash settlement.",
      "answer": "Physical trả 5.000 nhận goods worth 5.400: payoff 400. Cash settled nhận 400 nhưng muốn goods phải mua 5.400; effective cost 5.000. Không nhận 400 hai lần.|Physical: pay 5,000, receive goods worth 5,400, payoff 400. Cash settled: receive 400, but goods cost 5,400; effective cost 5,000. Do not receive 400 twice."
    },
    {
      "id": "d01-case-margin",
      "los": [
        2
      ],
      "title": "Lời cuối kỳ nhưng thiếu cash ngày đầu|Profitable at the end, cash-short on day one",
      "facts": "Long 2 futures, q 1.000, settlements 80→77→82. Initial deposit 12.000, maintenance 8.000, restore initial if below, no withdrawals/fees/interest.|Long 2 futures, q 1,000, settlements 80→77→82. Initial 12,000, maintenance 8,000, restore initial after breach, no withdrawals/fees/interest.",
      "answer": "Day 1−6.000, balance 6.000, top-up 6.000, balance 12.000. Day 2+10.000, closing 22.000. Total deposits 18.000; closing minus deposits 4.000=cumulative VM. Margin không expense cuối kỳ 12.000.|Day 1−6,000, balance 6,000, top-up 6,000, restored 12,000. Day 2+10,000, closing 22,000. Total deposits 18,000; closing less deposits 4,000 equals cumulative VM. Initial margin is not a final 12,000 expense."
    },
    {
      "id": "d01-case-venue",
      "los": [
        2
      ],
      "title": "Một OTC swap được central clearing|A centrally cleared OTC swap",
      "facts": "Dealer chào customized swap eligible clearing; client đi qua clearing member, phải post collateral. Một standardized future cũng có CCP.|A dealer offers an eligible OTC swap; the client clears through a member and posts collateral. A standardized future also uses a CCP.",
      "answer": "Venue/customization khác clearing choice. So exposure fit, costs, member/CCP risk, collateral schedule và close-out; không gọi OTC luôn uncollateralized hoặc CCP eliminates risk.|Venue/customization and clearing are distinct. Compare exposure fit, costs, member/CCP risk, collateral timing and close-out; OTC need not be uncollateralized and CCP does not eliminate all risk."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d01-q01",
      "question": "Mua share-price derivative có tự là shareholder?|Does buying a share-price derivative automatically make you a shareholder?",
      "options": [
        "Không; quyền theo instrument|No; rights depend on the instrument",
        "Có, luôn có voting rights|Yes, always voting rights",
        "Có, nếu notional lớn|Yes with large notional"
      ],
      "correct": 0,
      "explanation": "Exposure khác ownership.|Exposure differs from ownership.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q02",
      "question": "Fair forward value 0 lúc ký có đồng nghĩa delivery price 0?|Does zero inception value imply a zero delivery price?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu OTC|Yes if OTC"
      ],
      "correct": 0,
      "explanation": "Agreed delivery price và contract value khác.|Delivery price and contract value differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q03",
      "question": "2 contracts, q 1.000, quote 80 USD/unit: reference notional?|2 contracts, q 1,000, quote 80 USD/unit: reference notional?",
      "options": [
        "160.000 USD|160,000 USD",
        "80 USD|80 USD",
        "2.000 USD|2,000 USD"
      ],
      "correct": 0,
      "explanation": "2 × 1.000 × 80; enrichment.|2 × 1,000 × 80; enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d01-q04",
      "question": "Long forward thanh toán tiền, Q 100, K 50, giá cuối 54, bỏ costs: cash nhận cuối kỳ?|Cash-settled long forward 100 units, K 50, final 54: no costs, terminal cash?",
      "options": [
        "+400|+400",
        "−400|−400",
        "+5.400|+5,400"
      ],
      "correct": 0,
      "explanation": "100 ×(54−50); enrichment.|100 ×(54−50); enrichment.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d01-q05",
      "question": "Cash-settled hedge có tự giao hàng cho nhà máy?|Does a cash-settled hedge deliver goods to a factory?",
      "options": [
        "Không; vẫn cần physical purchase|No; a physical purchase remains necessary",
        "Có mọi lúc|Always",
        "Có nếu payoff dương|Yes with positive payoff"
      ],
      "correct": 0,
      "explanation": "Cash difference không underlying delivery.|A cash difference is not delivery.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q06",
      "question": "Trong option, long có luôn bullish?|Is every long option position bullish?",
      "options": [
        "Không; long put có payoff khi underlying giảm|No; a long put pays when the underlying falls",
        "Có, mọi long đều bullish|Yes, all longs are bullish",
        "Có nếu premium thấp|Yes with a low premium"
      ],
      "correct": 0,
      "explanation": "Long mô tả ownership contract, không một direction cho mọi payoff.|Long identifies contract ownership, not one direction for every payoff.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q07",
      "question": "Notional có tự là maximum loss?|Is notional automatically maximum loss?",
      "options": [
        "Không; phụ thuộc payoff và terms|No; depends on payoff and terms",
        "Có trong mọi derivative|Yes for every derivative",
        "Luôn bằng margin|Always equals margin"
      ],
      "correct": 0,
      "explanation": "Scale khác risk measure.|Scale differs from risk.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q08",
      "question": "Expiry và settlement date có bắt buộc giống nhau?|Must expiry and settlement dates coincide?",
      "options": [
        "Không; đọc dates và lag|No; read dates and lags",
        "Có, mọi contract|Yes, every contract",
        "Có nếu cash settled|Yes if cash-settled"
      ],
      "correct": 0,
      "explanation": "Expiry quyết định right/reference, settlement thực hiện cash/delivery.|Expiry determines rights/reference; settlement performs cash/delivery.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d01-q09",
      "question": "Quoted price 80 cho futures q 1.000 có phải total contract value 80?|Is an 80 quote for q 1,000 futures a total contract value 80?",
      "options": [
        "Không; unit/multiplier và value conventions cần đọc|No; units, multiplier and value conventions matter",
        "Có|Yes",
        "Có nếu exchange traded|Yes if exchange-traded"
      ],
      "correct": 0,
      "explanation": "Không nhầm quote, notional và mark-to-market.|Do not confuse quotes, notional and mark-to-market.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q10",
      "question": "OTC có thể centrally cleared?|Can OTC derivatives be centrally cleared?",
      "options": [
        "Có nếu eligible và arrangement phù hợp|Yes if eligible under the arrangement",
        "Không bao giờ|Never",
        "Chỉ khi đổi thành common stock|Only after becoming common stock"
      ],
      "correct": 0,
      "explanation": "Venue và clearing là hai axes.|Venue and clearing are separate axes.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q11",
      "question": "CCP làm gì với counterparty risk?|What does a CCP do to counterparty risk?",
      "options": [
        "Quản lý/giảm bilateral exposure, không xóa mọi risk|Manages/mitigates bilateral exposure, not every risk",
        "Loại mọi loss|Eliminates all loss",
        "Guarantee hedge profit|Guarantees hedge profit"
      ],
      "correct": 0,
      "explanation": "Member/CCP, liquidity và operational risk còn.|Member/CCP, liquidity and operational risks remain.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q12",
      "question": "Initial margin là gì trong futures case?|What is initial margin in the futures case?",
      "options": [
        "Collateral/performance bond|Collateral/performance bond",
        "Premium mua option|Option premium",
        "Khoản loss tối đa|Maximum loss"
      ],
      "correct": 0,
      "explanation": "Không down-payment mua goods.|Not a goods down-payment.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q13",
      "question": "Long 2, q 1.000, settlement 80→77: daily cash?|Long 2, q 1,000, settlement 80→77: daily cash?",
      "options": [
        "−6.000|−6,000",
        "+6.000|+6,000",
        "−3|−3"
      ],
      "correct": 0,
      "explanation": "2 × 1.000 ×−3; enrichment.|2 × 1,000 ×−3; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d01-q14",
      "question": "Initial 12.000, balance 6.000, maintenance 8.000, rule restore initial: top-up?|Initial 12,000, balance 6,000, maintenance 8,000, restore-initial rule: top-up?",
      "options": [
        "6.000|6,000",
        "2.000|2,000",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Breach threshold, restore 12.000; enrichment.|Threshold breached; restore 12,000; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d01-q15",
      "question": "Long 2, q 1.000, settlements 80→77→82: no funding/fees, cumulative VM?|Long 2, q 1,000, settlements 80→77→82: no funding/fees, cumulative VM?",
      "options": [
        "+4.000|+4,000",
        "+10.000|+10,000",
        "−6.000|−6,000"
      ],
      "correct": 0,
      "explanation": "−6.000+10.000=4.000; enrichment.|−6,000+10,000=4,000; enrichment.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d01-q16",
      "question": "Offset forward với dealer khác có tự net legal exposure?|Does an opposite forward with another dealer automatically net legal exposure?",
      "options": [
        "Không; hai counterparties và agreements khác|No; counterparties/agreements differ",
        "Có, cùng notional là đủ|Yes, equal notionals suffice",
        "Có nếu maturity giống|Yes with equal maturity"
      ],
      "correct": 0,
      "explanation": "Economic offset không cùng legal close-out.|Economic offset differs from legal close-out.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q17",
      "question": "Economic hedge có thể bị margin funding stress?|Can an economic hedge face margin funding stress?",
      "options": [
        "Có; offsetting asset chưa thành cash|Yes; the offsetting asset may not be cash yet",
        "Không, hedge không có cash calls|No, hedges never face calls",
        "Không nếu cuối kỳ lời|No if ultimately profitable"
      ],
      "correct": 0,
      "explanation": "Timing cash khác terminal economics.|Cash timing differs from terminal economics.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d01-q18",
      "question": "Exchange standardization có guarantee liquidity mọi maturity?|Does standardization guarantee liquidity at every maturity?",
      "options": [
        "Không; depth và contract fit vẫn cần|No; depth and contract fit still matter",
        "Có|Yes",
        "Có nếu CCP lớn|Yes with a large CCP"
      ],
      "correct": 0,
      "explanation": "Standard không equal deep market.|Standardization does not imply a deep market.",
      "type": "application"
    }
  ],
  "recall": "Đọc một derivative term sheet: hãy chỉ ra underlying, quantity, quote, value, collateral và cash dates trước khi kết luận risk.|Read a derivative term sheet and identify underlying, quantity, quote, value, collateral and cash dates before concluding risk.",
  "recallAnswer": "Phân biệt economic exposure với legal cash obligation; venue với clearing; premium với margin; kiểm tra multiplier, settlement reference và counterparties.|Separate economic exposure from legal cash obligations, venue from clearing and premium from margin; check multipliers, settlement references and counterparties."
});})();
