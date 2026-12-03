/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "futures-pricing-valuation",
  "batch": 74,
  "pdfPage": 24,
  "moduleTitle": "Pricing and Valuation of Futures Contracts",
  "title": "Định giá và giá trị hợp đồng futures|Pricing and Valuation of Futures Contracts",
  "lead": "Theo dõi giá niêm yết, tiền thanh toán hằng ngày và nhu cầu vốn của một vị thế futures. Sau đó giải thích vì sao futures và forward có thể khác giá dù cùng underlying và đáo hạn.|Track the quoted price, daily cash settlements and funding needs of a futures position. Then explain why futures and forwards can have different prices despite matching underlying assets and expiries.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-valuation-futures-contracts"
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
      "Columbia · M. Haugh, forward/futures timing and correlation",
      "https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    ],
    [
      "CME · Three-Month SOFR futures quote multiplier and notional nuance",
      "https://www.cmegroup.com/articles/whitepapers/a-practitioners-guide-to-three-month-sofr-futures-contract-notional.html"
    ]
  ],
  "outcomes": [
    "So sánh giá niêm yết và giá trị của forward với futures qua vòng đời hợp đồng.|Compare forward and futures quoted prices and contract values through their life cycles.",
    "Giải thích ảnh hưởng của thời điểm thanh toán, lãi suất và quy ước báo giá tới chênh lệch forward–futures.|Explain how settlement timing, interest rates and quotation conventions affect forward–futures differences."
  ],
  "losLinks": [
    [
      [
        "d06-quote",
        "d06-reset",
        "d06-variation",
        "d06-multiplier",
        "d06-maintenance",
        "d06-liquidity"
      ],
      [
        "d06-vm",
        "d06-sum",
        "d06-tick",
        "d06-cash-profit"
      ]
    ],
    [
      [
        "d06-nominal",
        "d06-correlation",
        "d06-stir",
        "d06-convexity",
        "d06-basis",
        "d06-spec"
      ],
      [
        "d06-wealth",
        "d06-stir-quote",
        "d06-rate-pnl",
        "d06-loan-bp"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d06-three",
      "title": "1. Ba con số: quote, giá trị hợp đồng, tài khoản ký quỹ|1. Three numbers: quote, contract value and margin balance",
      "text": "Futures là cam kết được chuẩn hóa với underlying, đơn vị hợp đồng, tháng giao hàng và quy tắc settlement xác định. Giá quote không phải tiền mua hợp đồng trả ngay như giá cổ phiếu. Một futures mới ký ở fair quote thường có giá trị ban đầu bằng 0 trong mô hình bỏ fees và credit costs. Initial margin là tài sản bảo đảm, không phải premium hoặc toàn bộ notional. Sau mỗi lần variation settlement hoàn tất, phần giá trị tích lũy từ quote cũ đã được trả thành tiền; giá trị của vị thế vừa reset xấp xỉ 0 dưới giả định settlement hoàn chỉnh. Tài khoản margin vẫn có thể chứa tiền và trader có lãi/lỗ lũy kế dù contract mark vừa reset 0. Trước settlement kế tiếp, price movement lại tạo amount phải nhận hoặc trả. Tách bốn cột khi học: quote thị trường; mark chưa thanh toán; cash đã thanh toán; collateral còn bị giữ.|A futures commitment specifies its underlying, contract size, delivery month and settlement rules. The quote is not an upfront purchase price like a share price. At a fair inception quote, initial contract value is normally zero in the model excluding fees and credit costs. Initial margin is collateral, not an option premium or full notional. Completed variation settlement converts the accrued mark into cash and approximately resets the remaining contract value to zero under complete-settlement assumptions. The margin account can still hold cash and the trader can have cumulative gains or losses despite that zero reset mark. Between settlements, new quote movements create receivables or payables. Keep four columns: market quote, unsettled mark, settled cash and restricted collateral."
    },
    {
      "los": [
        1
      ],
      "id": "d06-multiplier",
      "title": "2. Đọc specification trước khi nhân chênh lệch giá|2. Read the specification before multiplying price changes",
      "text": "Với n hợp đồng long và multiplier M tiền trên một quote point, variation cash của một kỳ là nM(f_mới−f_cũ). Short đổi dấu. Nếu quote theo USD mỗi thùng và 1.000 thùng mỗi hợp đồng, M=1.000 USD trên một quote point. Nếu quote theo index points, M là tiền/point, không phải số cổ phiếu. Một point khác một tick: tick là bước quote nhỏ nhất. M=50 USD/point và tick 0,25 point nghĩa 12,50 USD/tick. Luôn kiểm tra dấu vị thế, currency và quote scale. Không nhân thêm notional nếu multiplier đã chuyển points thành cash. Ví dụ long 2 hợp đồng M50, quote 100→103 tạo +300 USD, không 6 USD và không 30.000 USD.|For n long contracts and multiplier M currency units per quote point, one settlement pays nM(new quote−previous quote). A short reverses the sign. A USD-per-barrel quote on 1,000 barrels has M=USD1,000 per quote point. An index-point quote uses money per point, not a share count. A point differs from a tick, the smallest quote increment. M=USD50/point with a 0.25-point tick gives USD12.50/tick. Check position direction, currency and scale. Do not multiply by notional again when the multiplier already converts points to cash. Two long contracts at M50 moving100→103 earn USD300, not USD6 or USD30,000."
    },
    {
      "los": [
        1
      ],
      "id": "d06-ledger",
      "title": "3. Dựng sổ settlement qua nhiều ngày|3. Build a multi-day settlement ledger",
      "text": "Giữ nguyên 2 hợp đồng long, M50 USD/point, các settlement quote 100→103→99→106. Cash theo ngày là +300, −400, +700; tổng chưa tính lãi và fees bằng +600. Các chênh lệch liên tiếp triệt tiêu nên tổng bằng 2×50×(106−100). Đây là identity của cash nominal khi size không đổi, không phải bằng chứng tiền nhận ở ngày khác nhau có cùng present value. Nếu bạn đóng ở 99, chỉ nhận tổng −100 tới ngày đó, không được dùng quote 106 sau khi đã thoát. Nếu đổi số hợp đồng, phải tính từng khoảng với size thực tế, không dùng một n cuối kỳ cho toàn lịch sử. P&L được settle không đồng nghĩa tất cả cash có thể rút ngay, vì broker có thể yêu cầu duy trì margin.|Hold two long contracts at USD50/point through settlement quotes100→103→99→106. Daily cash is+300,−400,+700; the undiscounted sum before fees and interest is+600. Consecutive quote differences telescope to2×50×(106−100). This nominal-cash identity for a constant position does not make differently dated cash equal in present value. Closing at99 realizes only−100 in aggregate by that date; a later106 quote is no longer yours. If position size changes, use the size held during each interval rather than a single ending n. Settled P&L may remain subject to broker margin requirements instead of being immediately withdrawable."
    },
    {
      "los": [
        1
      ],
      "id": "d06-margin",
      "title": "4. Margin call là vấn đề thanh khoản thực tế|4. A margin call is a real liquidity demand",
      "text": "Case giả định: 2 long, M50, initial account 2.000 USD, maintenance 1.800, broker yêu cầu nạp về initial khi balance xuống dưới maintenance. Quote 100→96 làm mất 400, balance còn 1.600: cần nạp 400 về 2.000. Hôm sau quote lên 103 tạo +700, balance cuối 2.700. Đóng vị thế và giải phóng toàn collateral, cash profit trước costs =2.700−2.000−400=300. Khoản nạp 400 không phải lỗ thứ hai; nếu đã tính variation −400 rồi lại trừ top-up như expense, bạn đếm hai lần. Nhưng phải có 400 đúng lúc; nếu không, vị thế có thể bị liquidate trước khi hedge phục hồi. Actual margin levels và intraday calls thay đổi theo venue/broker; đây là quy tắc giả định của case, không phải specification thị trường hiện hành.|Fictional rules: two longs, M50, initial balance USD2,000, maintenance1,800, and a call restores the initial balance whenever maintenance is breached. A100→96 move loses400, leaving1,600; deposit400 to restore2,000. A subsequent96→103 move gains700, leaving2,700. Closing and releasing all collateral gives pre-cost profit2,700−2,000−400=300. The400 top-up is not a second loss after the400 variation loss; treating both as expenses double-counts. Yet400 must be available on time or the position can be liquidated before recovery. Real margin levels and intraday calls vary by venue and broker; these are explicit fictional case rules."
    },
    {
      "los": [
        1
      ],
      "id": "d06-forward",
      "title": "5. Forward cùng spread nhưng khác dòng tiền|5. A matching forward spread has different cash timing",
      "text": "Một forward long cũ với delivery price K105, current forward quote cho cùng maturity là 110 và discount factor 0,96 có mark 4,8 mỗi unit. Nếu 100 units, value hôm nay 480 và locked maturity spread 500 sau khi thực sự ký offset matching short; không coi quote chưa giao dịch là cash đã khóa. Với futures 100 units-equivalent, quote tăng 105→110 giữa hai settlements tạo +500 cash khi settle, rồi mark reset theo quote mới. Không discount +500 như một maturity payment nếu nó trả ngay hôm nay; cũng không cộng mark 480 của forward vào futures cash 500. Forward chỉ không có interim cash trong case uncollateralized, không daily-settled; collateralized hoặc settled-to-market OTC có thể gần futures hơn. Phải so contract terms thật, không chỉ tên sản phẩm.|An old long forward atK105, a current same-maturity forward quote110 and discount factor0.96 have value4.8 per unit. For100 units, today’s mark is480 and an actually executed matching short locks500 at maturity; an unexecuted quote alone locks no cash. A100-unit-equivalent futures quote move105→110 between settlements pays500 at settlement and then resets its mark at the new quote. Do not discount that500 as though it were paid at maturity when it settles today, or add the forward’s480 mark to the futures cash. A forward has no interim cash only under the stated uncollateralized, non-daily-settled terms. Collateralized or settled-to-market OTC commitments can behave more like futures. Compare actual terms rather than product labels."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d06-carry",
      "title": "6. Carry và convergence cần đúng assumptions|6. Carry and convergence require matched assumptions",
      "text": "Với lãi suất deterministic, cùng underlying, maturity, delivery và financing conventions trong mô hình không frictions, futures quote và forward quote có thể bằng nhau. No-income asset S100, annual-effective r5%, T1 năm cho quote105; nếu continuous r5% thì105,127110, khác convention. Có income/storage thì phải dùng carry phù hợp đã học, không tự bỏ dividend. Tại expiry, final settlement liên kết quote với underlying/reference price theo contract, nên pricing basis phù hợp hội tụ. Commodity khác location/grade hoặc hợp đồng có delivery options có thể còn basis đối với tài sản doanh nghiệp thực sự nắm; không tự tuyên bố quote bằng mọi spot trên thế giới. Equality của initial quotes không làm cash timing giống nhau.|With deterministic interest rates and matching underlying, maturity, delivery and financing conventions in a frictionless model, futures and forward quotes can coincide. A no-income asset at100 with annual-effective5% for one year gives105; continuous5% instead gives105.127110. Include appropriate income/storage carry rather than drop dividends. At expiry, final settlement ties the quote to the specified underlying or reference price, causing the matched pricing basis to converge. Different commodity locations, grades or delivery options can leave basis against the business’s actual asset; the quote need not equal every spot price. Equal initial quotes do not imply identical cash timing."
    },
    {
      "los": [
        2
      ],
      "id": "d06-correlation",
      "title": "7. Tương quan: tiền lãi đến khi lãi suất cao hay thấp?|7. Correlation: do gains arrive when rates are high or low?",
      "text": "Khi futures price và interest rate có tương quan dương trong mô hình so sánh chuẩn, long thường nhận variation gains lúc có thể tái đầu tư ở rate cao và tài trợ losses khi rate thấp. Điều kiện timing thuận lợi làm futures quote có xu hướng cao hơn matched forward quote. Tương quan âm đảo lợi thế và futures thường thấp hơn. Khi rate deterministic, không có stochastic reinvestment advantage; mô hình matched cho quotes bằng nhau. Đây là hướng tác động dưới assumptions, không phải công thức định lượng chỉ từ một correlation coefficient. Phân biệt price correlation với underlying-yield correlation: quote 100−rate giảm khi rate tăng. Không gắn dấu bằng cách nhìn tên interest-rate futures. Maturity, volatility, margin interest và collateral conventions cũng ảnh hưởng; correlation 0 đơn thuần không đủ cho mọi thị trường nhiều yếu tố.|In the standard comparison, positive correlation between futures prices and interest rates tends to give a long variation gains when reinvestment rates are high and losses when financing rates are low. That timing advantage tends to put the futures quote above the matched forward quote. Negative correlation reverses the advantage and tends to put futures below forwards. Deterministic rates remove stochastic reinvestment advantage in the matched model. This is a directional result under assumptions, not a numerical adjustment computable from correlation alone. Distinguish price correlation from underlying-yield correlation: a100−rate quote falls when the rate rises. Do not infer a sign merely from the name interest-rate futures. Tenor, volatility, margin interest and collateral conventions matter; zero pairwise correlation alone is not a universal equality theorem."
    },
    {
      "los": [
        2
      ],
      "id": "d06-reinvest",
      "title": "8. Cùng tổng cash vẫn khác terminal wealth|8. Equal nominal cash can produce different terminal wealth",
      "text": "Case minh họa timing, không phải mô hình xác định fair quotes: 1 long M100, quotes100→104→103. Settlement đầu +400 được tái đầu tư tới settlement cuối với realized return 2%; settlement cuối −100. Terminal cash wealth =400×1,02−100=308. Forward với K100 và final reference103, 100 units, chỉ trả300 cuối kỳ. Nếu path100→99→103 thì cash −100 đầu cần tài trợ cùng realized2%, rồi +400 cuối; terminal wealth298. Hai paths có cùng entry/end quotes và cùng nominal sum300, nhưng timing tạo wealth khác. Không kết luận arbitrage từ việc áp cùng entry quotes tùy ý cho cả hai paths; fair pricing phải dùng đầy đủ distribution/rates và replication. Đây là phân tích một realized path, không chứng minh deterministic-rate quotes phải khác.|Timing illustration, not a model that determines fair initial quotes: one long at M100 follows100→104→103. Reinvest the first400 receipt at a realized2% until the last settlement, then pay100; terminal cash wealth is308. A100-unit forward atK100 ending at reference103 pays300 only at the end. For path100→99→103, finance the initial100 payment at the same realized2%, then receive400; terminal wealth is298. Both paths share entry/end quotes and a nominal sum300, yet cash timing changes wealth. Imposing the same arbitrary entry quotes on each path does not prove arbitrage; fair pricing requires the full rate/price distribution and replication. A realized-path illustration does not prove deterministic-rate quotes must differ."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d06-stir",
      "title": "9. STIR: quote 100−rate và dấu hedge của borrower|9. STIR: the100−rate quote and a borrower’s hedge direction",
      "text": "Với quote P=100−100R, R là annualized decimal rate theo đúng contract. R4,25% cho P95,75. Rate tăng 25bp làm P giảm0,25 point; long quote futures mất tiền, short hưởng lợi. Vì borrower chịu chi phí tăng khi rate tăng, một short rate-quote futures có thể hedge hướng này; pay-fixed/receive-floating FRA được gọi long FRA theo convention bài trước. Tên long giữa hai sản phẩm không cùng nghĩa economic direction. Case generic M2.500 USD/point tạo25 USD/bp mỗi contract. Đây là cash sensitivity của specification giả định, không có nghĩa actual futures cho vay1triệu principal. Với CME SR3, multiplier2.500 USD/index point là specification; notional1triệu chỉ là heuristic và final rate dựa trên compounded overnight SOFR trong reference quarter. Không dùng SR3 như IBOR fixing đơn tại đầu kỳ.|For P=100−100R, R is the annualized decimal rate under the contract convention. R4.25% givesP95.75. A25bp rate increase reduces the quote0.25 point: a long quote futures loses and a short gains. A borrower exposed to rising rates can therefore use a short rate-quote futures; the prior lesson called a pay-fixed/receive-floating FRA a long FRA. Long labels do not imply matching economic directions across products. A generic MUSD2,500/point contract has USD25/bp sensitivity. That specification does not mean an actual principal loan of USD1million. CME SR3 specifies USD2,500/index point; USD1million notional is a heuristic and its final rate reflects compounded overnight SOFR across the reference quarter. Do not model SR3 as one start-date IBOR fixing."
    },
    {
      "los": [
        2
      ],
      "id": "d06-convexity",
      "title": "10. Futures rate, FRA rate và convexity adjustment|10. Futures rate, FRA rate and convexity adjustment",
      "text": "Một futures-implied rate và forward/FRA rate không tự thay thế nhau chỉ vì cùng tên 3 tháng. Futures settle daily; FRA truyền thống có advance settlement với denominator chứa actual fixing, còn discounting/collateral conventions có thể khác. Trong comparison STIR chuẩn, futures-implied rate thường cao hơn matched forward rate; trên quote100−rate, điều này là futures price thấp hơn corresponding forward-style quote. Ví dụ cho sẵn futures rate5,00% và adjustment +0,08 percentage point được định nghĩa là futures rate trừ FRA rate: FRA rate4,92%; corresponding quotes95,00 và95,08. Adjustment 0,08 percentage point=8bp=0,0008 decimal, không phải8%. Không áp dấu adjustment này cho mọi underlying, reference index hoặc market regime; phải biết định nghĩa quote, model và sign. Mô-đun này giải thích cơ chế, không dựng một universal closed-form convexity model.|Do not substitute a futures-implied rate for a forward/FRA rate merely because both say three months. Futures settle daily; traditional FRAs use advance settlement with the actual fixing in the denominator, while discounting and collateral conventions can differ. In a standard STIR comparison, futures-implied rates often exceed matched forward rates; on a100−rate quotation, that means a lower futures price. If a futures rate5.00% and adjustment0.08 percentage point are given, explicitly defined as futures rate minus FRA rate, the FRA rate is4.92%; corresponding quotes are95.00 and95.08.0.08 percentage point is8bp or0.0008 decimal, not8%. Do not impose this adjustment sign on every underlying, index or market regime. Specify quote, model and sign. This module explains the mechanism rather than claiming a universal closed-form convexity model."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d06-treasury",
      "title": "11. Quyết định của treasury: hedge đủ hướng chưa đủ|11. Treasury decisions: direction alone is insufficient",
      "text": "Một khoản vay giả định2triệu USD cho0,25 năm có cash sensitivity50 USD/bp theo simple interest. Generic futures sensitivity25 USD/bp cần 2 shorts để match first-order benchmark exposure khi dates/index trùng và không convexity/basis. Rate tăng50bp tạo loan interest tăng2.500 và futures gain2.500 trước fees/funding; nhưng VM cash có thể đến sớm, muộn hoặc cần nạp trong adverse interim moves. Nếu khoản vay bị hủy, 2 shorts còn lại trở thành standalone exposure. Nếu loan spread tăng riêng, hedge benchmark không khóa spread. Quy trình: định nghĩa exposure và horizon; đọc tick/multiplier/final rate; chọn sign; size theo sensitivity; stress cash path; kiểm tra basis và close-out. Quy tắc thực tế luôn cần specification hiện hành, không lấy số của case làm lệnh giao dịch.|A fictional USD2million loan over0.25year has USD50/bp simple-interest sensitivity. A generic USD25/bp futures requires two shorts for a first-order benchmark match with matching dates/index and no convexity or basis. A50bp rate rise adds2,500 loan interest and earns2,500 futures P&L before fees/funding. Variation cash can arrive at different times or require funding during adverse interim moves. Cancellation of the loan leaves two standalone shorts. A separately rising credit spread is not hedged by the benchmark position. Define exposure/horizon, read tick/multiplier/final-rate rules, choose direction, size by sensitivity, stress cash paths and check basis/close-out. Real execution requires current specifications, not the fictional numbers as trading instructions."
    }
  ],
  "concepts": [
    {
      "id": "d06-quote",
      "title": "Giá niêm yết futures|Futures quote",
      "preview": "Quote không phải upfront payment.|A quote is not an upfront payment.",
      "text": "Đọc scale, maturity, underlying và multiplier trước khi chuyển chênh lệch quote thành cash.|Read scale, maturity, underlying and multiplier before converting quote changes to cash.",
      "example": "Quote103, M50 và 2 longs không cần trả10.300 để mua contract.|Quote103 at M50 for two longs does not mean paying10,300 to buy the contract.",
      "aliases": [
        "futures quote",
        "futures price"
      ],
      "related": [
        "d06-reset",
        "d06-multiplier"
      ]
    },
    {
      "id": "d06-reset",
      "title": "Giá trị sau settlement|Post-settlement value",
      "preview": "Mark reset khác cumulative P&L.|A reset mark differs from cumulative P&L.",
      "text": "Settlement hoàn tất trả phần accrued mark; position tiếp tục từ quote mới. Margin collateral vẫn tồn tại.|Completed settlement pays the accrued mark; the position continues from the new quote while collateral can remain.",
      "example": "Nhận500 variation cash rồi mark0 không làm mất500 đã nhận.|A zero reset mark does not erase500 already received.",
      "aliases": [
        "reset value",
        "post-settlement value"
      ],
      "related": [
        "d06-variation",
        "d06-nominal"
      ]
    },
    {
      "id": "d06-variation",
      "title": "Tiền điều chỉnh hằng ngày|Variation settlement cash",
      "preview": "Biến động quote tạo cash có ngày trả cụ thể.|Quote changes create dated cash settlements.",
      "text": "Long nhận cash khi quote tăng, short ngược lại, với multiplier đúng.|A long receives cash when the quote rises; a short reverses the sign, using the correct multiplier.",
      "example": "2×50×(103−100)=300 USD.|2×50×(103−100)=USD300.",
      "aliases": [
        "variation settlement",
        "variation cash"
      ],
      "related": [
        "d06-multiplier",
        "d06-maintenance"
      ]
    },
    {
      "id": "d06-multiplier",
      "title": "Hệ số quy đổi quote thành tiền|Contract multiplier",
      "preview": "Tiền trên một quote point.|Currency per quote point.",
      "text": "Không nhân notional thêm nếu multiplier đã phản ánh sensitivity. Tick value bằng multiplier nhân tick size.|Do not multiply by notional again when the multiplier already supplies sensitivity. Tick value is multiplier times tick size.",
      "example": "50 USD/point ×0,25 point=12,50 USD/tick.|USD50/point ×0.25point=USD12.50/tick.",
      "aliases": [
        "contract multiplier",
        "tick value"
      ],
      "related": [
        "d06-spec",
        "d06-stir"
      ]
    },
    {
      "id": "d06-maintenance",
      "title": "Ngưỡng ký quỹ duy trì|Maintenance margin",
      "preview": "Breaching threshold có thể cần nạp tiền.|A threshold breach can require funding.",
      "text": "Case có quy tắc nạp về initial; actual broker/exchange có thể có intraday calls và quy tắc khác.|The case restores initial margin; real brokers and venues can apply intraday calls and other rules.",
      "example": "Balance1.600 dưới1.800, initial2.000 thì top-up400.|Balance1,600 below1,800 with initial2,000 requires a400 top-up.",
      "aliases": [
        "maintenance margin",
        "margin call"
      ],
      "related": [
        "d06-liquidity",
        "d06-variation"
      ]
    },
    {
      "id": "d06-liquidity",
      "title": "Rủi ro funding của hedge|Hedge liquidity risk",
      "preview": "Hedge cuối kỳ tốt vẫn có thể thiếu cash giữa kỳ.|An effective terminal hedge can still lack interim cash.",
      "text": "Stress đường đi giá và thời điểm margin thay vì chỉ terminal payoff.|Stress price paths and margin dates rather than only terminal payoff.",
      "example": "Doanh nghiệp có receivable tương lai nhưng margin call hôm nay vẫn cần tiền.|A future receivable does not fund today’s margin call automatically.",
      "aliases": [
        "hedge liquidity risk",
        "margin funding"
      ],
      "related": [
        "d06-basis",
        "d06-maintenance"
      ]
    },
    {
      "id": "d06-nominal",
      "title": "Tổng cash danh nghĩa|Nominal settlement sum",
      "preview": "Tổng chưa tính thời giá tiền.|A sum before time-value adjustments.",
      "text": "Fixed-size quote changes telescope; funded/reinvested wealth cần dated accumulation factors.|Fixed-size quote changes telescope; funded/reinvested wealth requires dated accumulation factors.",
      "example": "+400−100=300, nhưng400×1,02−100=308.|+400−100=300, but400×1.02−100=308.",
      "aliases": [
        "nominal settlement sum",
        "telescoping cash"
      ],
      "related": [
        "d06-correlation",
        "d06-variation"
      ]
    },
    {
      "id": "d06-correlation",
      "title": "Tương quan price–rate|Price–rate correlation",
      "preview": "Dấu của quote price, không tự là yield.|Use quote-price direction, not automatically yield.",
      "text": "Trong standard model, positive correlation làm reinvestment timing thuận cho long futures; negative đảo hướng.|In the standard model, positive correlation favors a long futures through reinvestment timing; negative correlation reverses it.",
      "example": "Quote100−rate tương quan âm với chính rate.|A100−rate quote is negatively related to its rate.",
      "aliases": [
        "price–rate correlation",
        "price-rate correlation"
      ],
      "related": [
        "d06-convexity",
        "d06-stir"
      ]
    },
    {
      "id": "d06-stir",
      "title": "Quote lãi suất ngắn hạn|Short-term rate quotation",
      "preview": "100 trừ rate ở percentage points.|100 minus the rate in percentage points.",
      "text": "Rate decimal0,0425 phải nhân100 trước khi trừ100. Borrower rise-rate exposure thường dùng short quote futures.|Multiply decimal rate0.0425 by100 before subtraction. A rising-rate borrower exposure generally uses short quote futures.",
      "example": "R4,25%→P95,75.|R4.25%→P95.75.",
      "aliases": [
        "STIR quote",
        "100 minus rate"
      ],
      "related": [
        "d06-spec",
        "d06-convexity"
      ]
    },
    {
      "id": "d06-convexity",
      "title": "Điều chỉnh convexity|Convexity adjustment",
      "preview": "Khác settlement và nonlinear rate response.|Settlement and nonlinear rate responses differ.",
      "text": "Phải định nghĩa adjustment sign, reference rate và model; không suy magnitude từ correlation đơn lẻ.|Specify adjustment sign, reference rate and model; correlation alone does not determine magnitude.",
      "example": "Cho futures rate5%, futures−FRA=8bp thì FRA4,92%.|With futures5% and futures−FRA=8bp, FRA is4.92%.",
      "aliases": [
        "convexity adjustment",
        "convexity bias"
      ],
      "related": [
        "d06-correlation",
        "d06-stir"
      ]
    },
    {
      "id": "d06-basis",
      "title": "Sai lệch underlying và thời điểm|Hedge basis mismatch",
      "preview": "Contract reference có thể khác actual exposure.|The contract reference can differ from the exposure.",
      "text": "Index, day count, maturity, commodity grade/location và loan spread có thể còn risk.|Index, day count, maturity, grade/location and loan spreads can leave residual risk.",
      "example": "Hedge benchmark không khóa credit spread của borrower.|A benchmark hedge does not fix the borrower’s credit spread.",
      "aliases": [
        "hedge basis mismatch",
        "reference-period mismatch"
      ],
      "related": [
        "d06-spec",
        "d06-liquidity"
      ]
    },
    {
      "id": "d06-spec",
      "title": "Specification trước notional heuristic|Specification before notional heuristic",
      "preview": "Multiplier là căn cứ cash sensitivity.|The multiplier establishes cash sensitivity.",
      "text": "SR3 final rate là compounded overnight trên reference quarter; notional tương đương không phải principal được trao đổi.|SR3 uses compounded overnight rates across a reference quarter; equivalent notional is not exchanged principal.",
      "example": "2.500 USD/point tương đương25 USD/bp, không phải cash loan1triệu.|USD2,500/point givesUSD25/bp, not aUSD1million cash loan.",
      "aliases": [
        "contract specification",
        "equivalent notional"
      ],
      "related": [
        "d06-multiplier",
        "d06-stir"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d06-vm",
      "name": "Variation cash của long|Long variation cash",
      "eq": "VM_i=n×M×(f_i−f_{i−1})",
      "vars": "n là số hợp đồng long; M là USD/quote point; f_i và f_{i−1} là settlement quotes liên tiếp; VM_i là USD của kỳ i. Short lấy dấu đối.|n is the number of long contracts; M is USD/quote point; successive f values are settlement quotes; VM_i is period-i USD cash. Reverse the sign for a short.",
      "example": "2 longs, M50, 100→103 cho+300 USD.|Two longs, M50,100→103 give+USD300.",
      "trap": "Không nhân thêm notional hoặc discount cash trả ngay như cash tại expiry.|Do not multiply by notional again or discount cash paid now as an expiry payment."
    },
    {
      "id": "d06-sum",
      "name": "Tổng nominal cash với size không đổi|Nominal cash with constant size",
      "eq": "ΣVM_i=n×M×(f_T−f_0)",
      "vars": "ΣVM_i là tổng cash chưa tính lãi/fees; n trong số hợp đồng giữ cố định, f_T là quote tại settlement cuối T; M là USD/point.|ΣVM_i is cash before interest/fees; the contract count n is constant; f_T is the quote at final settlement T; M is USD/point.",
      "example": "100→103→99→106, 2×50:300−400+700=600 USD.|100→103→99→106 at2×50 gives300−400+700=USD600.",
      "trap": "Terminal wealth phải cộng lãi tái đầu tư hoặc funding theo ngày; nếu size đổi tính từng interval.|Terminal wealth includes dated reinvestment/funding; changing size requires interval-by-interval calculation."
    },
    {
      "id": "d06-tick",
      "name": "Giá trị một tick|Tick value",
      "eq": "TV=M×δ",
      "vars": "M là USD/point, δ là quote points/tick, TV là USD/tick cho một hợp đồng.|M is USD/point, δ is quote points/tick, and TV is USD/tick for one contract.",
      "example": "M50, δ0,25 cho12,50 USD/tick.|M50 andδ0.25 giveUSD12.50/tick.",
      "trap": "Một basis point của rate không nhất thiết là một tick của quote.|A rate basis point is not necessarily one quote tick."
    },
    {
      "id": "d06-cash-profit",
      "name": "Reconcile profit từ tài khoản collateral|Reconcile profit from the collateral account",
      "eq": "Π=W−I−U",
      "vars": "W là toàn bộ cash rút cuối khi close/release margin; I là initial cash nộp; U là tổng additional deposits; Π là cash profit. Case không có withdrawals giữa kỳ, interest hoặc fees.|W is the final withdrawal on close/release, I initial deposits, U additional deposits and Π cash profit. The case has no interim withdrawals, interest or fees.",
      "example": "W2.700−I2.000−U400=profit300 USD.|W2,700−I2,000−U400=USD300 profit.",
      "trap": "Không trừ variation loss lần nữa sau khi đã reconcile deposits/withdrawals.|Do not subtract variation losses again after reconciling account deposits and withdrawals."
    },
    {
      "id": "d06-wealth",
      "name": "Terminal wealth của hai settlements|Terminal wealth from two settlements",
      "eq": "W_T=VM_1×(1+g)+VM_2",
      "vars": "g là realized effective return từ settlement1 tới2, cùng funding/reinvestment rate cho case; VM là signed USD cash. W_T bỏ fees/collateral remuneration.|g is the realized effective return from settlement1 to2, using the same case funding/reinvestment rate; VM is signed USD cash. W_T excludes fees/collateral remuneration.",
      "example": "+400 đầu, −100 cuối, g2% cho308 USD; −100 đầu,+400 cuối cho298.|+400 then−100 atg2% givesUSD308; −100 then+400 gives298.",
      "trap": "Không dùng path illustration để suy fair initial futures quote.|Do not infer a fair initial futures quote from a realized path illustration."
    },
    {
      "id": "d06-stir-quote",
      "name": "Quote STIR theo decimal rate|STIR quote from a decimal rate",
      "eq": "P=100−100×R",
      "vars": "P là index points; R là annualized decimal reference rate đúng contract, ví dụ0,0425; R_%=100R là percentage-point rate.|P is index points; R is the contractual annualized decimal reference rate, e.g.0.0425;100R is the rate in percentage points.",
      "example": "R0,0425 cho P95,75; ΔR0,0025 làm ΔP−0,25.|R0.0425 givesP95.75; ΔR0.0025 givesΔP−0.25.",
      "trap": "Long quote hưởng lợi khi rate giảm; đừng nhầm với long pay-fixed FRA convention.|A long quote gains when rates fall; distinguish the pay-fixed long-FRA convention."
    },
    {
      "id": "d06-rate-pnl",
      "name": "Cash STIR theo thay đổi rate|STIR cash from a rate change",
      "eq": "Π_long=−n×M×100×ΔR",
      "vars": "n là số long; M là USD/index point; ΔR là decimal rate change giữa matched quotes. Formula cho cash total chưa funding/fees, không phải notional principal.|n is long contract count, M USD/index point and ΔR the decimal rate change between matched quotes. This is nominal cash before funding/fees, not principal.",
      "example": "4 longs,M2.500, rate tăng0,0025 =>−2.500 USD.|Four longs atM2,500 with a0.0025 rate increase loseUSD2,500.",
      "trap": "25bp=0,0025 decimal;25 không được đưa trực tiếp vào ΔR.|25bp is0.0025 decimal, not25 in ΔR."
    },
    {
      "id": "d06-loan-bp",
      "name": "Sensitivity loan đơn giản mỗi bp|Simple loan sensitivity per bp",
      "eq": "B=N×α×0.0001",
      "vars": "N là principal USD; α là year fraction của loan; B là USD/bp khi interest=NαR, không có floors/fees.|N is USD principal, α loan year fraction and B USD/bp when interest=NαR without floors/fees.",
      "example": "N2triệu,α0,25 cho50 USD/bp; generic future25 USD/bp cần2 shorts để hedge rising rates.|N2million,α0.25 givesUSD50/bp; a genericUSD25/bp contract requires two shorts for rising-rate exposure.",
      "trap": "Sensitivity match chưa đảm bảo date/index/convexity/funding match.|Matching sensitivity does not guarantee matching dates, indices, convexity or funding."
    }
  ],
  "examples": [
    {
      "id": "d06-case-ledger",
      "los": [
        1
      ],
      "title": "Case 1 · CFO đọc nhầm quote thành khoản thanh toán|Case1 · A CFO mistakes a quote for a payment",
      "facts": "Bạn long2 generic index futures M50 USD/point. Settlement quotes100,103,99,106; giữ size cố định đến cuối, không fees hoặc interest. CFO hỏi có phải trả toàn bộ10.600 để mua vị thế không và tổng lời/lỗ là bao nhiêu.|You hold two generic index futures at USD50/point through100,103,99,106, with constant size and no fees/interest. The CFO asks whether buying requires paying10,600 and what total P&L is.",
      "answer": "Không: quote khác upfront purchase payment. VM lần lượt+300,−400,+700, tổng+600. Initial margin theo broker là collateral riêng. Sau mỗi completed settlement mark reset, nhưng settled cash không biến mất; chưa có account margin level nên không tự tính top-up.|No: the quote is not an upfront purchase payment. VM is+300,−400,+700, totaling+600. Broker initial margin is separate collateral. Each completed settlement resets the mark without erasing cash; no margin thresholds were given, so do not invent a top-up."
    },
    {
      "id": "d06-case-call",
      "los": [
        1
      ],
      "title": "Case 2 · Hedge đúng nhưng thiếu tiền vào thứ Hai|Case2 · A sound hedge runs short of Monday cash",
      "facts": "2 longs M50, entry100; initial margin2.000, maintenance1.800, top-up về2.000 khi breach. Ngày1 quote96, ngày2 quote103 rồi close và rút hết. Không interest/fees. Công ty chỉ có300 USD cash dự phòng.|Two longs atM50 enter100. Initial margin2,000, maintenance1,800; a breach restores2,000. Day1 settles96; day2 settles103, then close/release everything. No interest/fees. The firm has onlyUSD300 spare cash.",
      "answer": "Day1−400 làm balance1.600, cần400 top-up nên thiếu100, có thể bị liquidate trước day2. Nếu đáp ứng call, final balance2.700;cash profit2.700−2.000−400=300. Không dùng eventual profit để nói không có liquidity risk.|Day1−400 leaves1,600 and requires400, a100 cash shortfall that may force liquidation before day2. If the call is met, final balance2,700 yields profit300 after2,000 initial and400 top-up. An eventual profit does not eliminate liquidity risk."
    },
    {
      "id": "d06-case-compare",
      "los": [
        1,
        2
      ],
      "title": "Case 3 · Treasury so hai hợp đồng khác settlement|Case3 · Treasury compares different settlement terms",
      "facts": "Old long forward K105, current same-date forward110, DF0,96, Q100, không interim collateral. Riêng một futures100 units-equivalent vừa tăng quote105→110 và settle ngay hôm nay. Bỏ credit/fees.|An old long forward hasK105, same-date current forward110, DF0.96,Q100 and no interim collateral. A separate100-unit-equivalent futures has moved105→110 and settles today. Ignore credit/fees.",
      "answer": "Forward mark480 hôm nay; ký matched short mới mới khóa500 ở expiry. Futures trả500 hôm nay rồi mark reset0. Chúng có cùng numerical spread5 nhưng khác date và cash treatment. Không cộng480+500 vì là hai cách so hai sản phẩm.|The forward mark is480 today; only an executed matched short locks500 at expiry. Futures pays500 today and resets its mark to0. The numerical spread5 is shared but dates and cash treatment differ. Do not add480 and500 as though they describe one position."
    },
    {
      "id": "d06-case-timing",
      "los": [
        2
      ],
      "title": "Case 4 · Hai đường đi, cùng giá cuối|Case4 · Two paths share an ending quote",
      "facts": "Generic future M100, một long, no fees; pathsA100→104→103 vàB100→99→103. First-to-last settlement realized funding/reinvestment return2%. Matched100-unit forward entry100 trả tại cuối với reference103. Các entry quotes được cho để minh họa cash, không phải fair-price calibration.|One generic long atM100, no fees, follows pathA100→104→103 orB100→99→103. The realized funding/reinvestment return between settlements is2%. A100-unit forward at100 settles at the end with reference103. Quotes are given to illustrate cash, not calibrate fair prices.",
      "answer": "A:400×1,02−100=308; B:−100×1,02+400=298; forward terminal300. Nominal futures sum cả hai300. Funding của cash âm cũng phải cộng, không chỉ lãi trên receipt. Kết quả không tự chứng minh arbitrage hoặc deterministically unequal initial quotes.|A gives308 andB298; the forward pays300. Both nominal futures sums are300. Include funding on negative cash, not only interest on receipts. These realized paths alone establish neither arbitrage nor unequal fair entry quotes under deterministic rates."
    },
    {
      "id": "d06-case-stir",
      "los": [
        1,
        2
      ],
      "title": "Case 5 · Khoản vay và short quote futures|Case5 · A loan and short quote futures",
      "facts": "Loan giả định2triệu USD,α0,25, reference rate tăng4,65%→4,90%. Generic futures M2.500/point, cùng sensitivity/reference-period giả định, không basis/convexity. Bạn chọn số contract và sign; hỏi nếu nhầm long thì sao.|A fictionalUSD2million loan forα0.25 sees its rate rise4.65%→4.90%. Generic futures usesM2,500/point with matched sensitivity/reference period and no basis/convexity. Choose size/direction, then consider mistakenly going long.",
      "answer": "Loan interest tăng1.250; exposure50 USD/bp, một future25 USD/bp nên2 shorts. Quote95,35→95,10; short gain2×2.500×0,25=1.250. Nhầm2 longs mất1.250, làm combined adverse effect2.500. Funding/margin và loan spread vẫn cần quản lý riêng.|Loan interest rises1,250. Exposure isUSD50/bp versus25 per contract, so use two shorts. Quote95.35→95.10 gives short gain1,250. Two mistaken longs lose1,250, doubling the adverse combined effect to2,500. Margin funding and loan spreads remain separate."
    },
    {
      "id": "d06-case-adjust",
      "los": [
        2
      ],
      "title": "Case 6 · Dùng futures rate để lập budget FRA|Case6 · Budgeting an FRA from a futures rate",
      "facts": "Futures-implied rate5,00%; analyst cho model adjustment0,08 percentage point, định nghĩa futures rate−FRA rate. Budgeter lấy5,08% làm FRA rate và nói futures price cao hơn forward-style quote. Kiểm tra.|Futures-implied rate is5.00%. An analyst gives a0.08-percentage-point model adjustment defined as futures rate minus FRA rate. A budgeter uses5.08% for the FRA and claims the futures price is higher than the forward-style quote. Check.",
      "answer": "Đúng FRA4,92%, futures quote95,00 và forward-style quote95,08. Rate cao hơn tạo price thấp hơn trên100−rate. Adjustment được cho, không tự ước lượng chỉ từ correlation; nếu reference periods/conventions khác thì phải remap trước.|Correct FRA rate is4.92%, with futures quote95.00 and forward-style quote95.08. A higher rate means a lower100−rate quote. The adjustment is provided, not estimated from correlation alone; remap differing reference periods/conventions before comparison."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d06-q01",
      "question": "Ngay sau variation settlement hoàn tất, contract mark reset0 có nghĩa gì?|What does a zero contract mark just after complete variation settlement mean?",
      "options": [
        "Accrued mark đã trả; quote và cumulative P&L vẫn tồn tại|The accrued mark was paid; the quote and cumulative P&L remain",
        "Quote thị trường bằng0|The market quote is0",
        "Mọi margin collateral đã mất|All collateral was lost"
      ],
      "correct": 0,
      "explanation": "Reset mark không phải xóa lịch sử cash.|A reset mark does not erase cash history.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d06-q02",
      "question": "2 longs, M50 USD/point; settlement quote100→103. VM bao nhiêu USD?|Two longs atUSD50/point settle100→103. What is USD VM?",
      "options": [
        "+300|+300",
        "+6|+6",
        "−300|−300"
      ],
      "correct": 0,
      "explanation": "2×50×3=300.|2×50×3=300.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q03",
      "question": "2 shorts, M50 USD/point; settlement quote103→99. VM bao nhiêu USD?|Two shorts atUSD50/point settle103→99. What is USD VM?",
      "options": [
        "+400|+400",
        "−400|−400",
        "+200|+200"
      ],
      "correct": 0,
      "explanation": "Short đổi dấu:−2×50×(99−103)=400.|Reverse the long sign:−2×50×(99−103)=400.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q04",
      "question": "Giữ2 longs M50 qua quotes100→103→99→106, bỏ interest/fees. Tổng nominal P&L USD?|Hold two longs atM50 through100→103→99→106 without interest/fees. Total nominal USD P&L?",
      "options": [
        "+600|+600",
        "+700|+700",
        "−100|−100"
      ],
      "correct": 0,
      "explanation": "300−400+700=600.|300−400+700=600.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q05",
      "question": "Một future có M50 USD/point, tick0,25 point. Tick value USD?|A future hasMUSD50/point and a0.25-point tick. USD tick value?",
      "options": [
        "12,50|12.50",
        "50|50",
        "200|200"
      ],
      "correct": 0,
      "explanation": "50×0,25=12,50.|50×0.25=12.50.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q06",
      "question": "Account initial2.000, maintenance1.800; sau VM còn1.600; quy tắc restore initial. Top-up USD?|Initial account2,000, maintenance1,800; VM leaves1,600; rule restores initial. USD top-up?",
      "options": [
        "400|400",
        "200|200",
        "1.600|1,600"
      ],
      "correct": 0,
      "explanation": "2.000−1.600=400, không chỉ restore maintenance.|2,000−1,600=400, not merely restoring maintenance.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q07",
      "question": "Không interim withdrawal/interest/fees: initial deposit2.000, top-up400, close rút2.700. Cash profit USD?|No interim withdrawals/interest/fees: deposit2,000, top-up400, close/release2,700. USD cash profit?",
      "options": [
        "+300|+300",
        "+700|+700",
        "−100|−100"
      ],
      "correct": 0,
      "explanation": "2.700−2.000−400=300; top-up không là thêm expense ngoài reconciliation.|2,700−2,000−400=300; do not double-count top-up after reconciliation.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q08",
      "question": "Old long forward100 units, K105, new same-maturity quote110, DF0,96. Current value USD?|An old long forward has100 units,K105,new same-maturity quote110,DF0.96. Current USD value?",
      "options": [
        "+480|+480",
        "+500|+500",
        "0|0"
      ],
      "correct": 0,
      "explanation": "100×0,96×5=480;500 trả ở maturity khi đã offset.|100×0.96×5=480; an executed offset locks500 at maturity.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q09",
      "question": "Futures100 units-equivalent vừa quote105→110 và settle ngay. VM receipt USD, trước fees?|A100-unit-equivalent futures moves105→110 and settles now. USD VM receipt before fees?",
      "options": [
        "+500|+500",
        "+480|+480",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Cash trả ngay100×5=500; sau đó mark reset.|Cash paid now is100×5=500; the mark then resets.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d06-q10",
      "question": "Long close ở quote99 sau entry100, M100. Sau khi close thị trường lên106: bạn còn nhận gì từ move99→106?|A long atM100 closes99 after entry100. The market later rises106. What do you receive from99→106?",
      "options": [
        "Không còn P&L từ vị thế đã đóng|No further P&L from the closed position",
        "+700|+700",
        "+600|+600"
      ],
      "correct": 0,
      "explanation": "Không còn position trong interval sau close.|There is no position during the later interval.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d06-q11",
      "question": "Initial margin của futures nên coi là gì?|How should futures initial margin be treated?",
      "options": [
        "Collateral có thể bị giữ và cần funding|Collateral that may be restricted and require funding",
        "Option premium trả mất ngay|An immediately lost option premium",
        "Toàn bộ principal loan|The entire loan principal"
      ],
      "correct": 0,
      "explanation": "Funding cost có thể phát sinh, nhưng deposit không tự là permanent loss.|Funding can cost money, but the deposit is not automatically a permanent loss.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d06-q12",
      "question": "Giá cuối cho hedge lãi, nhưng thiếu tiền margin call trước đó. Kết luận tốt nhất?|A hedge profits at the end but lacks cash for an earlier call. Best conclusion?",
      "options": [
        "Có liquidity risk và có thể bị liquidate|Liquidity risk can force liquidation",
        "Không có risk vì terminal profit|No risk because terminal profit is positive",
        "Margin call không cần trả|The call need not be paid"
      ],
      "correct": 0,
      "explanation": "Thời điểm funding là một phần của thiết kế hedge.|Funding timing is part of hedge design.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q13",
      "question": "Matched no-income asset S100, annual-effective deterministic rate5%,1năm,no frictions. Model futures quote?|Matched no-income asset S100,deterministic annual-effective5%,one year,no frictions. Model futures quote?",
      "options": [
        "105|105",
        "105,127110|105.127110",
        "95|95"
      ],
      "correct": 0,
      "explanation": "100×1,05=105; continuous5% là convention khác.|100×1.05=105; continuous5% is another convention.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q14",
      "question": "Standard comparison: futures price movements tương quan dương với rates. Futures quote có xu hướng thế nào so forward?|In the standard comparison, futures price moves correlate positively with rates. How does its quote tend to compare with the forward?",
      "options": [
        "Cao hơn|Higher",
        "Thấp hơn|Lower",
        "Luôn bằng bất kể assumptions|Always equal regardless of assumptions"
      ],
      "correct": 0,
      "explanation": "Long nhận gains lúc reinvestment rates cao hơn.|The long tends to receive gains at higher reinvestment rates.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q15",
      "question": "Rates deterministic và matched model cho quotes forward=futures. Điều gì vẫn có thể khác?|Deterministic rates give equal quotes in a matched model. What can still differ?",
      "options": [
        "Settlement cash dates|Settlement cash dates",
        "Futures không có variation cash|Futures has no variation cash",
        "Forward K tự reset hằng ngày|The forward K automatically resets daily"
      ],
      "correct": 0,
      "explanation": "Quote equality không đồng nghĩa cash timing equality.|Equal quotes do not imply equal cash timing.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q16",
      "question": "Futures VM+400 sớm,−100 cuối; realized return giữa hai ngày2%,no fees. Terminal USD wealth?|Futures VM is+400 early,−100 at the end; realized return between dates2%,no fees. Terminal USD wealth?",
      "options": [
        "308|308",
        "300|300",
        "298|298"
      ],
      "correct": 0,
      "explanation": "400×1,02−100=308.|400×1.02−100=308.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q17",
      "question": "Futures VM−100 sớm,+400 cuối; funding return giữa hai ngày2%,no fees. Terminal USD wealth?|Futures VM is−100 early,+400 at the end; funding return between dates2%,no fees. Terminal USD wealth?",
      "options": [
        "298|298",
        "300|300",
        "308|308"
      ],
      "correct": 0,
      "explanation": "−100×1,02+400=298.|−100×1.02+400=298.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q18",
      "question": "STIR P=100−100R, decimal R0,0425. Quote points?|STIR P=100−100R with decimalR0.0425. Quote points?",
      "options": [
        "95,75|95.75",
        "99,9575|99.9575",
        "104,25|104.25"
      ],
      "correct": 0,
      "explanation": "4,25 percentage points được trừ100.|Subtract4.25 percentage points from100.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q19",
      "question": "4 generic STIR longs,M2.500 USD/point, rate4,65%→4,90%. Nominal P&L USD?|Four generic STIR longs,MUSD2,500/point,rate4.65%→4.90%. Nominal USD P&L?",
      "options": [
        "−2.500|−2,500",
        "+2.500|+2,500",
        "−250.000|−250,000"
      ],
      "correct": 0,
      "explanation": "Quote giảm0,25;4×2.500×(−0,25)=−2.500.|The quote falls0.25;4×2,500×(−0.25)=−2,500.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q20",
      "question": "Borrower muốn hedge benchmark rate tăng bằng quote100−rate. Hướng nào?|A borrower hedges a rising benchmark rate with a100−rate quote. Which direction?",
      "options": [
        "Short quote futures|Short quote futures",
        "Long quote futures|Long quote futures",
        "Luôn mua call equity|Always buy an equity call"
      ],
      "correct": 0,
      "explanation": "Rate tăng làm quote giảm, short có gain.|Rising rates reduce the quote and favor the short.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q21",
      "question": "Futures rate5%, adjustment định nghĩa futures−FRA=0,08 percentage point. FRA rate %?|Futures rate5%; adjustment defined as futures−FRA=0.08percentage point. FRA rate in%?",
      "options": [
        "4,92|4.92",
        "5,08|5.08",
        "−3|−3"
      ],
      "correct": 0,
      "explanation": "5−0,08=4,92%; adjustment là8bp.|5−0.08=4.92%; the adjustment is8bp.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d06-q22",
      "question": "Simple loan2triệu USD,α0,25; generic future25 USD/bp. Số contract để first-order hedge rate exposure?|A simpleUSD2million loan,α0.25; generic futureUSD25/bp. Contract count for a first-order rate hedge?",
      "options": [
        "2 shorts|2 shorts",
        "1 short|1 short",
        "2 longs|2 longs"
      ],
      "correct": 0,
      "explanation": "Loan sensitivity50 USD/bp chia25=2, direction short.|Loan sensitivity50USD/bp divided by25 gives2; use shorts.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q23",
      "question": "CME SR3 multiplier2.500 USD/index point có nghĩa actual principal loan1triệu được trao đổi không?|Does CME SR3’sUSD2,500/index-point multiplier mean an actualUSD1million principal loan is exchanged?",
      "options": [
        "Không; notional1triệu chỉ là heuristic|No; the1million notional is a heuristic",
        "Có, luôn trả principal lúc ký|Yes; principal always changes hands at inception",
        "Có, SR3 là IBOR loan|Yes; SR3 is an IBOR loan"
      ],
      "correct": 0,
      "explanation": "Specification là cash per quote point và final rate compounded overnight.|The specification is cash per quote point with a compounded-overnight final rate.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d06-q24",
      "question": "Treasury thấy price/rate historical correlation gần0. Có đủ kết luận mọi futures=forward chính xác?|Treasury observes near-zero historical price/rate correlation. Does this prove every futures equals its forward exactly?",
      "options": [
        "Không; còn model, timing, curves và conventions|No; model, timing, curves and conventions still matter",
        "Có trong mọi market|Yes in every market",
        "Có nếu sample hơn1tháng|Yes if the sample exceeds one month"
      ],
      "correct": 0,
      "explanation": "Một historical statistic không là universal pricing theorem.|One historical statistic is not a universal pricing theorem.",
      "type": "application"
    }
  ],
  "recall": "Hãy đọc specification, lập ledger VM và collateral, rồi giải thích vì sao cùng terminal spread chưa cho cùng funded wealth. Rate tăng thì long quote100−rate nhận hay trả?|Read a specification, build VM and collateral ledgers, then explain why the same terminal spread need not give the same funded wealth. When rates rise, does a long100−rate quote receive or pay?",
  "recallAnswer": "Cash=nMΔquote, long rate-quote trả khi rate tăng. Post-settlement mark0 khác quote/cumulative P&L. Nominal cash có thể telescope nhưng cần funding từng ngày. Forward/futures price difference phụ thuộc settlement và rate–price behavior, không chỉ tên sản phẩm.|Cash=nMΔquote; a long rate quote pays when rates rise. A zero post-settlement mark differs from quote/cumulative P&L. Nominal cash telescopes but dated funding matters. Forward/futures differences depend on settlement and rate–price behavior, not product labels."
});})();
