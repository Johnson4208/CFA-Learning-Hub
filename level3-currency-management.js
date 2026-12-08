/* Original Level III common-core teaching; stable course/state IDs preserved. */
(function(){'use strict';if(window.CFA_LEVEL3_CURRENCY)return;const D={
  "batch": 117,
  "checkedOn": "2026-12-08",
  "level": "III",
  "course": "derivatives",
  "source": "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf",
  "scope": "Original common-core teaching and internal source-ordinal reconciliation; not official LOS prose, complete Level III/LES coverage or independent academic review.",
  "units": [
    {
      "id": "l3-currency-management",
      "title": "Level III · Quản lý tỷ giá danh mục|Level III · Portfolio currency management",
      "level": "III",
      "course": "derivatives",
      "referenceYear": 2027,
      "sourceModuleOrdinal": 18,
      "sourcePhysicalPages": [
        12
      ],
      "scopeStatus": "internally-reconciled-review-open",
      "official2027VerifiedOutcomes": 0,
      "sections": [
        {
          "id": "l3fx-s1",
          "title": "Bắt đầu từ đồng tiền dùng để chi tiêu|Start with the spending currency",
          "text": "Một quỹ báo cáo bằng USD nhưng nắm tài sản EUR có hai nguồn thay đổi giá trị: giá tài sản tính bằng EUR và số USD đổi được từ mỗi EUR. Đồng tiền báo cáo chưa chắc là đồng tiền nghĩa vụ; nếu phải trả học phí EUR, phần tài sản EUR có thể khớp nghĩa vụ dù gây biến động báo cáo USD. Trước khi hedge, lập bảng tài sản, dòng tiền phải thu, phải trả và nghĩa vụ theo từng đồng tiền, thời điểm và đơn vị. Không suy ra exposure chỉ từ nơi niêm yết: cổ phiếu niêm yết USD có thể có hoạt động kinh doanh đa tiền tệ. Ví dụ trong bài chỉ xử lý exposure quy đổi trực tiếp đã cho, không mô hình hóa toàn bộ doanh thu doanh nghiệp. Đây là bài common core Level III; phần hedge-design trước đó là kiến thức nền.|A USD-reporting fund holding EUR assets has two sources of value change: the EUR asset price and the USD received for each EUR. Reporting currency need not equal liability currency; EUR assets can match EUR tuition obligations while adding USD reporting volatility. Before hedging, inventory assets, receivables, payables and obligations by currency, date and unit. Listing location alone does not identify economic exposure: a USD-listed company can operate in several currencies. The examples here address specified direct translation exposures, rather than model every corporate revenue stream. This is Level III common-core teaching; the existing hedge-design lesson provides background.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s2",
          "title": "Quy ước báo giá quyết định dấu lời lỗ|The quotation convention determines the sign",
          "text": "Trong toàn bộ bài, S là số đơn vị đồng tiền nội địa D cho một đơn vị ngoại tệ F. Ví dụ D=USD, F=EUR, S=1,10 USD cho một EUR. S tăng nghĩa là EUR mạnh lên so với USD; người giữ tài sản EUR được lợi từ quy đổi. Báo giá nghịch đảo giảm không có cùng phần trăm: từ 1,10 xuống 0,99 là EUR giảm 10%, nhưng giá USD tính bằng EUR tăng khoảng 11,11%. Viết đơn vị cạnh mọi notional và rate; không dựa vào tên cặp tiền của nhà cung cấp để đoán chiều. Khi bán EUR lấy USD, dùng giá dealer mua EUR; khi mua lại EUR, dùng giá dealer bán. Spread và quy tắc fixing là dữ kiện thực thi cần xác nhận, không được xóa bằng cách dùng mid cho mọi giao dịch.|Throughout this lesson, S means units of domestic currency D per unit of foreign currency F. With D=USD and F=EUR, S=1.10 means USD per EUR. A rise in S is EUR appreciation against USD and benefits translation of a EUR asset. Reciprocal quotations do not have the same percentage change: 1.10 to 0.99 is a 10% EUR depreciation, while the USD price in EUR rises about 11.11%. Put units beside each notional and rate instead of inferring direction from a vendor pair label. Selling EUR for USD uses the dealer bid for EUR; buying EUR uses the ask. Spreads and fixing conventions must be checked in execution, rather than removed by assuming every trade occurs at mid.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s3",
          "title": "Lợi nhuận và rủi ro phải ghép cả hai nguồn|Combine both return and risk sources",
          "text": "Lợi nhuận nội địa chính xác là tích hai hệ số tăng trưởng trừ một; phép cộng đơn giản bỏ mất tích chéo. Tài sản EUR tăng 8% và EUR giảm 5% cho lợi nhuận USD 2,6%, không phải 3%. Với nhiều tài sản, dùng trọng số giá trị nội địa đầu kỳ khi không có dòng tiền ngoài; có dòng tiền cần phương pháp đo phù hợp. Rủi ro xấp xỉ bậc nhất cộng phương sai tài sản và tỷ giá cùng hiệp phương sai. Tương quan âm có thể làm exposure ngoại tệ giảm rủi ro tổng; hedge 100% không tự động tối thiểu hóa biến động. Tương quan thay đổi khi khủng hoảng, nên kiểm tra cả giai đoạn stress. Xấp xỉ bỏ tích chéo không thay thế tính lợi nhuận chính xác hoặc phân phối tail.|Exact domestic return multiplies the two growth factors before subtracting one; simply adding returns loses the cross-product. An 8% EUR asset gain and a 5% EUR depreciation produce a 2.6% USD return, rather than 3%. For several assets, use beginning domestic-value weights when there are no external flows; flows require an appropriate measurement method. A first-order risk approximation combines asset and currency variances with covariance. Negative correlation can make currency exposure reduce total risk, so a 100% hedge need not minimize volatility. Correlations can change in crises; stress them. An approximation omitting the cross-product does not replace exact return calculations or tail analysis.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s4",
          "title": "Chọn chính sách trước khi chọn giao dịch|Choose policy before choosing trades",
          "text": "Passive hedging bám tỷ lệ và lịch tái cân bằng đã duyệt; discretionary hedging cho phép điều chỉnh trong biên; active currency management chủ động nhận rủi ro nhằm tạo lợi nhuận. Currency overlay tách việc quản lý tỷ giá khỏi chọn tài sản, có thể thực hiện phòng hộ thụ động hoặc nhiệm vụ chủ động theo hợp đồng; tên overlay không tự chứng minh có alpha. IPS cần ghi đồng tiền tham chiếu, benchmark tỷ lệ hedge, biên cho phép, công cụ, leverage, hạn mức đối tác và nguồn tiền collateral. Đánh giá manager theo phần quyết định họ được giao. Một nhà quản lý giảm hedge vì dự báo EUR lên đang thực hiện quyết định chủ động, dù tài sản cơ sở không đổi. Mục tiêu khớp nghĩa vụ có thể ưu tiên sự chắc chắn hơn cơ hội hưởng tỷ giá thuận lợi.|Passive hedging follows an approved ratio and rebalancing schedule; discretionary hedging permits changes within limits; active currency management deliberately takes currency risk to seek return. A currency overlay separates currency decisions from asset selection and can implement passive hedging or an active mandate; the overlay label does not establish alpha. The IPS should specify reference currency, hedge benchmark, permissible bands, instruments, leverage, counterparty limits and collateral funding. Evaluate managers on decisions delegated to them. Reducing a hedge because EUR is expected to rise is an active decision even if underlying assets do not change. Liability matching may prioritize certainty over favorable currency opportunities.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s5",
          "title": "Thiết kế chương trình có thể thực thi|Build an executable currency program",
          "text": "Thứ tự làm việc: xác định exposure ròng theo ngày; chọn mục tiêu gắn nghĩa vụ; đặt hedge chiến lược và biên; so sánh forward, option và công cụ thay thế; kiểm tra chi phí, collateral, thanh khoản; chỉ định người phê duyệt; đặt lịch đo lại và báo vượt ngưỡng. Quỹ có trái phiếu EUR để trả USD trong sáu tháng có thể cần hedge cao, nhưng phải tính số EUR nhận được và sai lệch đáo hạn. Không biến tỷ lệ minh họa 80% thành quy tắc cho mọi quỹ. Quy mô, tracking error so với benchmark, khả năng vận hành và hạn chế giao dịch có thể làm lời giải khác nhau. Báo cáo riêng biến động tài sản, tỷ giá, hedge và chi phí để hội đồng hiểu nguồn kết quả. Biện luận bằng dữ kiện được cho và nêu điều kiện khiến khuyến nghị thay đổi.|Work in order: inventory net exposures by date; connect the objective to liabilities; set a strategic hedge and bands; compare forwards, options and alternatives; check costs, collateral and liquidity; assign approval authority; schedule remeasurement and escalation. EUR bonds funding USD payments in six months may justify a high hedge, subject to the EUR proceeds and maturity mismatch. An illustrative 80% ratio is not a rule for every fund. Scale, benchmark tracking error, operations and trading restrictions can lead to different solutions. Report asset, currency, hedge and cost effects separately so the board can interpret results. Defend recommendations using the supplied facts and state what would change the decision.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s6",
          "title": "Forward: khóa tỷ giá cho một lượng ngoại tệ|A forward fixes the rate for a specified quantity",
          "text": "Người sở hữu EUR và muốn giảm rủi ro EUR giảm giá bán EUR forward lấy USD. Forward bán N EUR có payoff bằng N nhân chênh lệch tỷ giá hợp đồng và tỷ giá cuối kỳ theo quy ước bài này. Forward thường có giá trị ban đầu gần bằng không tại giá thị trường, nhưng không miễn phí về spread, collateral hoặc cơ hội. Covered interest parity là chuẩn lý tưởng liên kết forward với hai lãi suất cùng kỳ hạn; không phải dự báo spot tương lai và không giống uncovered parity. Chênh forward so với spot phản ánh carry/funding trong mô hình, không phải phí trả riêng cho dealer. Nếu hedge lượng EUR đầu kỳ nhưng tài sản tăng giá, phần EUR tăng thêm vẫn có exposure; tỷ lệ danh nghĩa 100% đầu kỳ không đảm bảo khóa toàn bộ giá trị cuối kỳ.|An investor holding EUR who wants protection against EUR depreciation sells EUR forward for USD. Selling N EUR has a payoff equal to N times the contract rate minus the terminal spot rate under this lesson’s convention. A market forward commonly starts near zero value but still entails spreads, collateral and opportunity costs. Covered interest parity is an idealized relation between a forward and two matched-tenor rates, not a spot forecast or uncovered parity. Forward versus spot reflects carry/funding in that model, not a separate dealer fee. Hedging the initial EUR amount leaves additional EUR gains exposed if the asset appreciates; a 100% initial notional hedge need not lock the entire terminal asset value.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s7",
          "title": "Đo lại tỷ lệ hedge và hiểu hai chân FX swap|Remeasure the hedge and understand FX swap legs",
          "text": "Sau khi giá tài sản hoặc dòng tiền đổi, tính lại hedge notional chia exposure cùng đơn vị. Nắm 10 triệu EUR, đã bán forward 8 triệu là hedge 80%. Exposure tăng lên 11 triệu, forward cũ còn khoảng 72,73%; để trở lại 80% cần bán thêm 0,8 triệu EUR với kỳ hạn phù hợp. Forward hết hạn không tự kéo dài. Khi cần roll, FX swap kết hợp một chân gần và một chân xa ngược chiều: mua EUR ở chân gần để bù giao EUR từ forward bán cũ, rồi bán EUR ở chân xa để tiếp tục hedge. Hai chân có notional, ngày thanh toán và tỷ giá riêng; không bỏ qua nghĩa vụ tiền mặt khi forward cũ có lỗ. FX swap ngắn hạn này khác currency swap trao đổi chuỗi dòng tiền/lãi trong nhiều kỳ.|After asset values or cash flows change, recalculate hedge notional divided by exposure in the same units. Holding EUR 10m with EUR 8m sold forward gives an 80% hedge. If exposure rises to EUR 11m, the old hedge is about 72.73%; restoring 80% requires selling another EUR 0.8m for an appropriate maturity. An expiring forward does not extend itself. Rolling with an FX swap combines opposite near and far legs: buy EUR on the near leg to offset delivery under the old short forward, then sell EUR on the far leg to continue hedging. Each leg has a notional, settlement date and rate; an old forward loss can require cash. This short-term FX swap differs from a currency swap exchanging multi-period principal/interest cash flows.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s8",
          "title": "Bốn cách nhận rủi ro chủ động|Four approaches to active currency risk",
          "text": "Fundamental trading xây view từ định giá và thông tin kinh tế; tỷ giá có thể lệch fair value lâu hơn thời gian chịu lỗ. Technical trading dùng xu hướng và tín hiệu giá theo quy tắc; cần kiểm tra whipsaw, chi phí và look-ahead. Carry trade vay đồng lãi thấp để giữ đồng lãi cao: chênh lãi có thể bị mất giá ngoại tệ xóa sạch, đặc biệt khi funding bị rút trong stress. Volatility trading dùng option để nhận rủi ro phân phối biến động thay vì chỉ đoán hướng; vị thế long straddle trả premium, còn short option có thể có tail loss lớn. So sánh thesis, horizon, catalyst, chi phí và điểm vô hiệu hóa của từng chiến lược. Không gọi carry là arbitrage hoặc coi implied volatility là mức biến động chắc chắn sẽ xảy ra.|Fundamental trading forms views from valuation and economic information; exchange rates can remain away from estimated fair value longer than the loss budget allows. Technical trading applies price/trend rules and must account for whipsaws, costs and look-ahead. Carry trades borrow low-rate currency to hold high-rate currency: depreciation can erase the interest advantage, especially when funding retreats in stress. Volatility trading uses options to take distributional risk rather than only a directional view; a long straddle pays premium, while short options can have substantial tail losses. Compare each thesis, horizon, catalyst, costs and invalidation condition. Carry is not arbitrage and implied volatility is not a guaranteed future realized volatility.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s9",
          "title": "Từ tin mới đến thay đổi vị thế|Translate new information into position changes",
          "text": "Phân biệt bất ngờ so với kỳ vọng đã có trong giá. Lãi suất tăng có thể hỗ trợ carry nhưng cũng phản ánh lạm phát, suy yếu tín dụng hoặc thông tin đã được dự báo. Nếu chi phí funding tăng, spread sau chi phí giảm và tương quan stress xấu đi, giảm carry có thể hợp lý trong hạn mức; không kết luận máy móc đồng tiền chắc chắn tăng. Nếu implied volatility đã tăng rất cao, mua straddle sau tin cần biến động đủ lớn so với premium mới, không chỉ so với premium cũ. Tín hiệu technical đảo chiều cần quy tắc exit đã xác định và dự toán turnover. Ghi thay đổi dữ kiện, tác động kỳ vọng, rủi ro đối nghịch, quy mô mới và người phê duyệt; không vượt IPS chỉ vì tin tưởng view.|Distinguish surprises from information already priced. A rate increase may support carry, but can also reflect inflation, deteriorating credit or an anticipated event. If funding costs rise, net carry narrows and stress correlations worsen, reducing carry within limits may be defensible; currency appreciation is not mechanically assured. If implied volatility has already surged, buying a straddle needs enough movement relative to the new premium, not the old one. A technical reversal needs an established exit rule and turnover estimate. Record the changed fact, expected effect, contrary risk, revised size and approval; confidence in a view does not authorize an IPS breach.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s10",
          "title": "Giảm premium luôn có đánh đổi|Reducing premium entails trade-offs",
          "text": "Protective put trên EUR tạo sàn USD cho một lượng EUR và vẫn hưởng tăng giá sau khi trừ premium. Collar mua put và bán call để dùng premium call tài trợ; đổi lại upside bị chặn và có nghĩa vụ từ call bán. Zero-premium nghĩa là hai premium bù nhau tại giao dịch, không có nghĩa hedge không có chi phí hay không có rủi ro. Put out-of-the-money rẻ hơn nhưng chịu lỗ đến strike; put spread giảm premium nhưng giới hạn bảo vệ khi tỷ giá giảm sâu. Hedge một phần hoặc dài hơn để bớt turnover có thể để lại exposure hoặc mismatch lớn hơn. So sánh tổng payoff tài sản cộng phái sinh và premium, cùng collateral, spread và hạn mức, không chọn chỉ vì phí trả ngay thấp nhất.|A protective put on EUR provides a USD floor on a specified EUR quantity while retaining appreciation after premium. A collar buys a put and sells a call to help fund it, capping upside and creating obligations on the short call. Zero premium means the two premiums offset at execution, not that the hedge has no economic cost or risk. An out-of-the-money put costs less but leaves losses down to the strike; a put spread lowers premium while limiting protection in a deep depreciation. Partial hedging or longer tenors to reduce turnover can leave more exposure or mismatch. Compare the asset-plus-derivative payoff and premium together with collateral, spreads and limits, rather than choose only the lowest upfront charge.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s11",
          "title": "Cross-hedge và macro-hedge không xóa basis risk|Cross-hedges and macro-hedges retain basis risk",
          "text": "Cross-hedge dùng đồng tiền/công cụ khác với exposure khi hedge trực tiếp khó hoặc đắt; hiệu quả phụ thuộc tương quan và độ biến động. Minimum-variance hedge ratio từ hồi quy biến động exposure lên biến động công cụ hedge, theo cùng đồng tiền giá trị và horizon. Trong công thức bài này, h là notional hedge tính bằng giá trị nội địa chia exposure nội địa; nếu dùng đơn vị hợp đồng khác phải đổi riêng. Macro-hedge quản lý exposure ròng cấp danh mục thay vì hedge từng khoản độc lập. Chỉ net các dòng tiền có cùng đồng tiền, ngày, quyền pháp lý và khả năng sử dụng; hai ngoại tệ khác nhau chưa thành offset chắc chắn. Mô hình nhiều tiền tệ cần cả covariance giữa residual exposures. Hệ số từ dữ liệu lịch sử không phải cam kết tương lai và cần giới hạn theo policy.|A cross-hedge uses a different currency/instrument when direct hedging is difficult or costly; effectiveness depends on correlation and relative volatility. The minimum-variance hedge ratio comes from regressing exposure changes on hedge-instrument changes, measured on a common domestic-value basis and horizon. Here h means domestic-value hedge notional divided by domestic-value exposure; other contract units require a separate conversion. A macro-hedge manages net portfolio exposure rather than hedge each position separately. Net only cash flows with matching currency, timing, legal access and usability; two different foreign currencies are not guaranteed offsets. A multi-currency model needs covariance among residual exposures. Historical estimates are not promises and must respect policy limits.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s12",
          "title": "Thị trường mới nổi: fixing không phải tiền mặt tự do|Emerging markets: a fixing is not freely usable cash",
          "text": "Khả năng chuyển đổi, chuyển tiền, thanh khoản và chênh onshore/offshore có thể làm hedge khó. NDF thanh toán chênh lệch bằng đồng tiền đã thỏa thuận thay vì giao hai đồng tiền cơ sở. NDF không cung cấp ngoại tệ cần để trả nghĩa vụ, cũng không tự cho phép chuyển vốn qua biên giới. Nếu hợp đồng dùng fixing còn tài sản bán theo tỷ giá khác, basis vẫn còn; ngày fixing, settlement và holiday cũng có thể lệch. Báo giá nghịch đảo dẫn tới công thức settlement khác: đọc contract thay vì bê payoff linear theo USD cho một ngoại tệ vào mọi NDF. Case giả lập trong bài quy định rõ settlement linear bằng USD. Tài liệu BIS là cơ chế nền lịch sử, không phải xác nhận quy định hiện hành của một quốc gia; trước giao dịch thật phải kiểm tra legal, custodian, counterparty và nguồn collateral.|Convertibility, transfer restrictions, liquidity and onshore/offshore differences can complicate hedging. An NDF settles a difference in an agreed settlement currency rather than exchanging both underlying currencies. It does not supply foreign currency needed to pay liabilities or itself authorize cross-border transfers. If the contract uses a fixing while assets sell at another rate, basis remains; fixing, settlement dates and holidays can also differ. An inverse quotation produces a different settlement formula: read the contract rather than apply a linear USD-per-foreign-unit payoff to every NDF. This lesson’s fictional case explicitly specifies linear USD settlement. BIS material provides historical mechanics, not confirmation of current national rules; actual execution requires legal, custodian, counterparty and collateral checks.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-s13",
          "title": "Bài tổng hợp: khuyến nghị và điều kiện đổi quyết định|Integrated memo: recommendation and change conditions",
          "text": "Hãy viết memo sáu dòng: nghĩa vụ và đồng tiền; exposure ròng có ngày; hedge benchmark và biên; giao dịch với chiều/notional/kỳ hạn; kết quả stress cùng tiền cần thanh toán; điều kiện review. Với quỹ phải trả USD sau sáu tháng, có EUR 10 triệu và EUR 2 triệu nghĩa vụ cùng ngày, exposure ròng là EUR 8 triệu nếu hợp đồng và tài sản cho phép dùng để bù. Hedge 75% exposure ròng cần bán EUR 6 triệu forward, không phải 75% tổng tài sản mà bỏ qua nghĩa vụ. Nếu nghĩa vụ bị dời ngày hoặc không thể dùng tài sản trả, tính lại exposure trước khi điều chỉnh hedge. Phản biện một lựa chọn thay thế: option cho upside nhưng có premium; collar giảm premium nhưng chặn upside. Bài giải không tự kết luận một tỷ lệ tối ưu cho mọi nhà đầu tư.|Write a six-line memo: obligation and currency; dated net exposure; hedge benchmark and bands; trade direction/notional/tenor; stress result and settlement funding; review trigger. A fund needing USD in six months with EUR 10m assets and EUR 2m same-date liabilities has EUR 8m net exposure if legal access and usability permit offset. Hedging 75% of that net amount requires selling EUR 6m forward, rather than ignoring liabilities and using gross assets. If liability timing changes or assets cannot be used to pay, remeasure before adjusting the hedge. Challenge the recommendation with an alternative: options preserve upside for premium; a collar reduces premium but caps upside. The solution does not establish a universal optimal ratio.",
          "studyCategory": "application"
        }
      ],
      "cases": [
        {
          "id": "l3fx-c1",
          "title": "EUR tăng giá tài sản nhưng giảm tỷ giá|Asset growth with EUR depreciation",
          "facts": "Case giả lập, không dòng tiền/chi phí. Quỹ USD mua tài sản EUR 10 triệu tại S₀=1,10 USD/EUR. Sau một năm tài sản EUR 10,8 triệu, S₁=1,045. Nếu đã bán forward EUR 8 triệu tại F=1,122, kết quả USD là gì?|Fictional case, no flows/costs. A USD fund buys EUR 10m assets at S₀=1.10 USD/EUR. After one year assets are EUR 10.8m and S₁=1.045. If EUR 8m was sold forward at F=1.122, what is the USD result?",
          "answer": "Đầu kỳ USD 11 triệu. Tài sản cuối kỳ USD 11,286 triệu, return 2,6%. Forward lãi USD 0,616 triệu; tổng USD 11,902 triệu, return 8,2%. EUR 8 triệu đã hedge, EUR 2,8 triệu cuối kỳ còn exposure. Nếu S₁ tăng thêm 0,01, tổng tăng USD 28.000; hedge 80% notional đầu kỳ không cố định toàn bộ giá trị.|Initial USD 11m; terminal asset USD 11.286m gives 2.6%. The forward earns USD 0.616m; total USD 11.902m gives 8.2%. EUR 8m is hedged and the terminal EUR 2.8m remains exposed. A further 0.01 rise in S₁ increases total value by USD 28,000; an 80% initial-notional hedge does not fix the full terminal value."
        },
        {
          "id": "l3fx-c2",
          "title": "Một chương trình hedge có ngân sách tiền mặt|A hedge program with a cash budget",
          "facts": "Case giả lập: EUR 10 triệu exposure, EUR 8 triệu forward bán. Giá tài sản làm exposure thành EUR 11 triệu; target vẫn 80%. Quỹ có USD 0,3 triệu cash để thanh toán hedge cũ. Tại đáo hạn forward cũ F=1,10, spot=1,15. Khuyến nghị thế nào?|Fictional case: EUR 10m exposure and EUR 8m sold forward. Asset growth raises exposure to EUR 11m; target remains 80%. The fund has USD 0.3m cash for the old hedge. At expiry the old forward F=1.10 and spot=1.15. What do you recommend?",
          "answer": "Notional target EUR 8,8 triệu; thêm EUR 0,8 triệu bán. Forward cũ lỗ USD 0,4 triệu; thiếu cash USD 0,1 triệu nếu cash settlement/offset như giả định và không có nguồn khác. Roll bằng FX swap không xóa lỗ này. Treasury phải xác nhận funding và ngày tiền về, rồi mới thực thi trong IPS; không khẳng định lãi tài sản tự thành collateral sẵn.|Target notional EUR 8.8m means an additional EUR 0.8m sale. The old forward loses USD 0.4m; cash is USD 0.1m short under the assumed cash settlement/offset and absent other funding. An FX swap roll does not erase that loss. Treasury must confirm funding and timing before implementation within the IPS; asset appreciation is not automatically usable collateral."
        },
        {
          "id": "l3fx-c3",
          "title": "Carry bị đảo chiều|Carry reverses",
          "facts": "Case giả lập một năm: vay USD 100 ở 2%, đổi sang F với S₀=1 USD/F, đầu tư F ở 7%. Cuối năm S₁=0,92 USD/F. Bỏ chi phí, thuế, default. Trong một chiến lược riêng, long straddle strike 1 có tổng premium 0,06 USD/F trả đầu kỳ, S cuối=1,04; bỏ funding premium. Đánh giá hai ý tưởng.|Fictional one-year case: borrow USD 100 at 2%, convert at S₀=1 USD/F and invest in F at 7%. Terminal S₁=0.92 USD/F. Ignore costs, taxes and default. Separately, a long straddle at strike 1 costs total premium 0.06 USD/F paid initially, with terminal S=1.04; ignore premium funding. Evaluate both ideas.",
          "answer": "Carry nhận F 107, đổi USD 98,44, trả USD 102: lỗ USD 3,56, không phải lời 5%. Straddle payoff 0,04 trừ premium 0,06: lỗ0,02 USD/F dù tỷ giá có dịch chuyển. Muốn lời khi đáo hạn trong mô hình straddle cần S vượt 1,06 hoặc xuống dưới 0,94. View cần so với giá đã trả và mức funding mới; không tự biến nhận định kinh tế thành giao dịch tốt.|Carry receives F 107 worth USD 98.44 against USD 102 repayment: a USD 3.56 loss, not a 5% profit. The straddle pays 0.04 less 0.06 premium, losing 0.02 USD/F despite a currency move. Terminal profit in this simplified straddle requires S above 1.06 or below 0.94. Compare a view with its purchase price and updated funding; an economic opinion alone does not establish a good trade."
        },
        {
          "id": "l3fx-c4",
          "title": "Put hay collar cho khoản thu EUR?|A put or a collar for EUR proceeds?",
          "facts": "Case giả lập, chắc chắn nhận EUR 1 triệu. Put strike 1,08 USD/EUR premium 0,02 USD/EUR. Collar cùng put và short call strike 1,14 có premium thu 0,02, net premium 0. Option kiểu European, cùng ngày; bỏ chi phí, funding và default. So sánh tại S=1,00 và1,20.|Fictional certain EUR 1m proceeds. A put at 1.08 USD/EUR costs 0.02 USD/EUR. A collar adds a short call at 1.14 earning 0.02 premium, for zero net premium. European options, same expiry; ignore costs, funding and default. Compare S=1.00 and 1.20.",
          "answer": "Tại 1,00: put cộng tài sản trừ premium còn USD 1,06 triệu; collar còn USD 1,08 triệu. Tại 1,20: put còn USD 1,18 triệu; collar bị cap USD 1,14 triệu. Collar tiết kiệm premium bằng cách bán upside; nếu khoản EUR thực nhận nhỏ hơn notional, short call có thể tạo exposure thừa. Sàn/cap giả định chỉ đúng cho lượng EUR và thời điểm đã khớp.|At 1.00 the put plus asset less premium yields USD 1.06m; the collar yields USD 1.08m. At 1.20 the put yields USD 1.18m; the collar is capped at USD 1.14m. The collar funds premium by selling upside; proceeds below option notional can leave an excess short call. The floor/cap assumes matched EUR quantity and timing."
        },
        {
          "id": "l3fx-c5",
          "title": "Proxy hedge có thể mất hiệu quả|A proxy hedge can fail",
          "facts": "Case giả lập: exposure F trị giá USD 5 triệu; độ biến động thay đổi giá trị tỷ lệ là12%, proxy H là8%, tương quan 0,60, cùng horizon. Dùng xấp xỉ short proxy. Sau đó tương quan stress giảm còn 0,10; giữ nguyên notional. Không có chi phí. Tính tỷ lệ và so sánh rủi ro.|Fictional exposure F worth USD 5m, proportional value-change volatility 12%, proxy H volatility 8% and correlation 0.60 at the same horizon. Use a short-proxy approximation. Stress correlation then falls to 0.10 with unchanged notional. Ignore costs. Calculate the ratio and compare risks.",
          "answer": "h=0,60×12% chia 8%=0,90; short proxy tương đương USD 4,5 triệu, phải đổi sang đơn vị hợp đồng riêng. Variance bình thường 0,009216, volatility 9,6%. Giữ h=0,9 trong stress cho variance 0,017856, volatility khoảng 13,36%, cao hơn 12% không hedge. Không tự coi h là số hợp đồng, và không gọi giảm variance trong mẫu là bảo hiểm chắc chắn.|h=0.60×12% divided by 8%=0.90; short a USD 4.5m proxy equivalent, then convert to contract units separately. Normal variance 0.009216 gives 9.6% volatility. Holding h=0.9 in stress gives variance 0.017856 and about 13.36% volatility, exceeding the 12% unhedged exposure. The ratio is not a contract count and in-sample variance reduction is not guaranteed protection."
        },
        {
          "id": "l3fx-c6",
          "title": "NDF và chênh lệch fixing|An NDF and a fixing mismatch",
          "facts": "Case giả lập có contract định nghĩa linear USD settlement: bán F 10 triệu tại K=0,010 USD/F, fixing cuối=0,009. Tài sản F 10 triệu chỉ đổi theo spot thực 0,0088; bỏ return và chi phí. Quỹ có thể chuyển USD payoff nhưng chưa được phép chuyển vốn gốc. Kết quả quy đổi và hạn chế là gì?|Fictional contract explicitly defines linear USD settlement: sell F 10m at K=0.010 USD/F with terminal fixing 0.009. The F 10m asset can actually be valued/exchanged only at 0.0088; ignore asset returns and costs. USD payoff is transferable but principal transfer is not authorized. What are the valuation and access limitations?",
          "answer": "NDF lãi USD 10.000. Giá trị tài sản theo spot thực USD 88.000; tổng giá trị quy đổi USD 98.000, thấp hơn USD 100.000 mục tiêu do fixing basis USD 2.000. Tổng giá trị không đồng nghĩa USD 98.000 chuyển ra được: vốn gốc còn bị hạn chế. Công thức linear là điều khoản riêng case này; hợp đồng báo giá nghịch đảo phải dùng công thức settlement của nó.|NDF profit is USD 10,000. The asset at actual spot is worth USD 88,000; combined translated value is USD 98,000 versus the USD 100,000 target, a USD 2,000 fixing-basis shortfall. Value does not mean USD 98,000 is transferable: principal remains restricted. Linear settlement is this case’s explicit term; inverse-quoted contracts require their own settlement formula."
        }
      ],
      "formulas": [
        {
          "id": "l3fx-f1",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Lợi nhuận nội địa từ tài sản ngoại tệ|Domestic return on a foreign asset",
          "eq": "Rᴅ=(1+Rꜰ)(1+Rₓ)−1; Rₓ=frac(S₁;S₀)−1",
          "vars": "Rᴅ: lợi nhuận nội địa; Rꜰ: lợi nhuận tài sản ngoại tệ; Rₓ: mức tăng giá ngoại tệ; S: nội tệ cho một ngoại tệ; 0/1: đầu/cuối kỳ. Returns dùng số thập phân, không có dòng tiền ngoài.|Rᴅ: domestic return; Rꜰ: foreign-asset return; Rₓ: foreign-currency appreciation; S: domestic units per foreign unit; 0/1: beginning/end. Returns are decimals with no external flows.",
          "example": "Rꜰ=0,08, Rₓ=−0,05 → Rᴅ=0,026=2,6%.|Rꜰ=0.08 and Rₓ=−0.05 give Rᴅ=0.026=2.6%.",
          "trap": "Không cộng 8% và −5%; đảo báo giá phải tính lại phần trăm.|Do not simply add 8% and−5%; invert the quotation and recalculate percentage changes.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-f2",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Forward theo covered parity lý tưởng|Idealized covered-parity forward",
          "eq": "F₀=S₀ frac(1+rᴅT;1+rꜰT)",
          "vars": "F₀,S₀: nội tệ cho một ngoại tệ; rᴅ,rꜰ: lãi suất simple annual nội/ngoại tệ; T: năm theo cùng day-count. Giả định vay/cho vay cùng rate, không basis, spread, hạn chế vốn hoặc rủi ro đối tác.|F₀,S₀: domestic units per foreign unit; rᴅ,rꜰ: domestic/foreign simple annual rates; T: years on matched day-count. Assumes common borrowing/lending rates, no basis, spreads, capital restrictions or counterparty risk.",
          "example": "S₀=1,10, rᴅ=4%, rꜰ=2%, T=0,5 → F₀≈1,110891 USD/EUR.|S₀=1.10, rᴅ=4%, rꜰ=2%, T=0.5 give F₀≈1.110891 USD/EUR.",
          "trap": "Không dùng làm dự báo spot hoặc thay market quote khi có basis.|Not a spot forecast or a substitute for executable quotes when basis exists.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-f3",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Giá trị cuối kỳ của tài sản và forward bán|Terminal asset plus short-forward value",
          "eq": "V₁=Aꜰ(1+Rꜰ)S₁+N(F₀−S₁); Rₕ=frac(V₁;AꜰS₀)−1",
          "vars": "Aꜰ: lượng ngoại tệ tài sản đầu kỳ; N: lượng ngoại tệ bán forward; V₁: nội tệ cuối kỳ; S₁,F₀: nội tệ cho một ngoại tệ; Rₕ: return tổng. Không dòng tiền ngoài/chi phí, forward ban đầu zero-value, cùng đáo hạn.|Aꜰ: initial foreign-asset amount; N: foreign units sold forward; V₁: terminal domestic value; S₁,F₀: domestic units per foreign unit; Rₕ: combined return. No flows/costs, initially zero-value forward and matched maturity.",
          "example": "Aꜰ=10 triệu, Rꜰ=8%, S₀=1,10, S₁=1,045, N=8 triệu, F₀=1,122 → V₁=11,902 triệu USD, Rₕ=8,2%.|Aꜰ=10m, Rꜰ=8%, S₀=1.10, S₁=1.045, N=8m and F₀=1.122 give V₁=USD 11.902m and Rₕ=8.2%.",
          "trap": "Lời forward có thể âm; không cộng notional như lợi nhuận hoặc cho rằng hedge đầu kỳ loại cả asset risk.|Forward P&L can be negative; do not count notional as profit or assume an initial hedge removes asset risk.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-f4",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Tỷ lệ hedge và lượng cần điều chỉnh|Hedge ratio and notional adjustment",
          "eq": "h=frac(N;Eꜰ); ΔN=hₜEꜰ−N",
          "vars": "Eꜰ: exposure ngoại tệ hiện tại; N: lượng ngoại tệ đã bán forward; hₜ: target; ΔN: ngoại tệ bán thêm nếu dương, mua lại nếu âm. N và Eꜰ cùng đơn vị, ngày và cơ sở exposure; target là số thập phân.|Eꜰ: current foreign exposure; N: foreign amount already sold forward; hₜ: target; ΔN: additional foreign sale if positive, buyback if negative. Match units, dates and exposure basis; target is a decimal.",
          "example": "Eꜰ=11 triệu EUR, N=8 triệu EUR, hₜ=0,8 → h≈72,73%, ΔN=0,8 triệu EUR.|Eꜰ=EUR 11m, N=EUR 8m and hₜ=0.8 give h≈72.73% and ΔN=EUR 0.8m.",
          "trap": "Không dùng biến động USD của asset làm notional EUR; negative ΔN giảm hedge, không bán thêm.|Do not treat a USD asset-value change as EUR notional; negative ΔN reduces the hedge.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-f5",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Tỷ lệ cross-hedge tối thiểu variance|Minimum-variance cross-hedge ratio",
          "eq": "h*=frac(ρσₓ;σᵧ); σᵣ²=σₓ²+h²σᵧ²−2hρσₓσᵧ",
          "vars": "x: thay đổi tỷ lệ giá trị exposure nội địa; y: thay đổi tỷ lệ giá trị proxy nội địa cùng kỳ; ρ: tương quan; σₓ,σᵧ: độ lệch chuẩn; h: short-proxy notional giá trị nội địa chia exposure nội địa; σᵣ: volatility residual tuyến tính. Proxy volatility khác 0.|x: proportional exposure change in domestic value; y: proportional domestic proxy change at the same horizon; ρ: correlation; σₓ,σᵧ: standard deviations; h: short-proxy domestic notional divided by domestic exposure; σᵣ: linear residual volatility. Proxy volatility must be nonzero.",
          "example": "ρ=0,6, σₓ=0,12, σᵧ=0,08 → h*=0,9; σᵣ=0,096. Exposure USD 5 triệu → proxy USD 4,5 triệu trước đổi đơn vị hợp đồng.|ρ=0.6, σₓ=0.12 and σᵧ=0.08 give h*=0.9 and σᵣ=0.096. USD 5m exposure implies a USD 4.5m proxy before contract conversion.",
          "trap": "Tối thiểu variance trong mô hình, không tối đa return hoặc bảo đảm ngoài mẫu; h* có thể âm/ngoài biên policy.|Minimizes model variance, not maximizes return or guarantees out-of-sample results; h* can be negative/outside policy bands.",
          "studyCategory": "core"
        },
        {
          "id": "l3fx-f6",
          "c": "derivatives",
          "u": "l3-currency-management",
          "name": "Rủi ro quy đổi bậc nhất|First-order translation risk",
          "eq": "σᴅ²≈σₐ²+σₓ²+2ρₐₓσₐσₓ",
          "vars": "σᴅ: volatility return nội địa xấp xỉ; σₐ: volatility return tài sản ngoại tệ; σₓ: volatility ngoại tệ theo nội tệ; ρₐₓ: tương quan hai return, cùng horizon và dạng số thập phân.|σᴅ: approximate domestic-return volatility; σₐ: foreign-asset return volatility; σₓ: foreign-currency volatility in domestic units; ρₐₓ: their correlation at a matched horizon, with decimal inputs.",
          "example": "σₐ=15%, σₓ=8%, ρ=−0,5 → variance 0,0169, volatility 13%; bỏ FX hoàn toàn còn 15% trong xấp xỉ này.|σₐ=15%, σₓ=8% and ρ=−0.5 give variance 0.0169 and volatility 13%; removing FX leaves 15% in this approximation.",
          "trap": "Bỏ tích chéo return và thay đổi correlation; không dùng xấp xỉ như phân phối tail chính xác.|Omits the return cross-product and changing correlation; not an exact tail distribution.",
          "studyCategory": "core"
        }
      ],
      "questions": [
        {
          "id": "l3fx-q01",
          "sourceOutcomeOrdinal": 1,
          "question": "Tài sản tăng 8% bằng EUR, EUR giảm 5% theo USD. Return USD, không dòng tiền/chi phí?|Assets gain 8% in EUR and EUR depreciates 5% in USD. USD return with no flows/costs?",
          "options": [
            "3%|3%",
            "2,6%|2.6%",
            "13%|13%"
          ],
          "correct": 1,
          "explanation": "Nhân 1,08 với 0,95 rồi trừ1 được 0,026.|Multiply 1.08 by 0.95 and subtract 1 to obtain 0.026.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q02",
          "sourceOutcomeOrdinal": 1,
          "question": "Volatility tài sản 15%, FX 8%, correlation−0,5. Volatility nội địa xấp xỉ bậc nhất?|Asset volatility 15%, FX 8%, correlation−0.5. First-order approximate domestic volatility?",
          "options": [
            "13%|13%",
            "23%|23%",
            "17%|17%"
          ],
          "correct": 0,
          "explanation": "Variance=0,0225+0,0064−0,012=0,0169; căn bậc hai=13%.|Variance=0.0225+0.0064−0.012=0.0169; its square root is 13%.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q03",
          "sourceOutcomeOrdinal": 2,
          "question": "Một overlay luôn có nghĩa gì?|What does a currency overlay necessarily mean?",
          "options": [
            "Phải dùng leverage để tìm alpha|It must use leverage to seek alpha",
            "Luôn hedge 100%|It always hedges 100%",
            "Tách nhiệm vụ tỷ giá khỏi lựa chọn tài sản theo hợp đồng|Currency decisions are separated from asset selection under the mandate"
          ],
          "correct": 2,
          "explanation": "Overlay có thể thụ động hoặc chủ động; hợp đồng quyết định nhiệm vụ, không phải nhãn.|An overlay can be passive or active; its contract determines its mandate, not the label.",
          "type": "application"
        },
        {
          "id": "l3fx-q04",
          "sourceOutcomeOrdinal": 2,
          "question": "Manager giảm hedge từ80% xuống 50% vì dự báo EUR tăng. Việc đầu tiên cần kiểm tra?|A manager cuts the hedge from 80% to 50% expecting EUR strength. What must be checked first?",
          "options": [
            "Biên IPS và quyền quyết định được giao|IPS bands and delegated discretion",
            "Chỉ return tài sản cơ sở|Only the underlying asset return",
            "Có thể gọi toàn bộ là passive|Whether everything can be called passive"
          ],
          "correct": 0,
          "explanation": "Đổi hedge theo view là quyết định chủ động và phải được cho phép; không tự sửa benchmark.|A view-driven hedge change is active and requires authorization; it does not rewrite the benchmark.",
          "type": "application"
        },
        {
          "id": "l3fx-q05",
          "sourceOutcomeOrdinal": 3,
          "question": "EUR 10 triệu tài sản và EUR 2 triệu nghĩa vụ cùng ngày được phép offset; hedge 75% exposure ròng. Bán forward bao nhiêu triệu EUR?|EUR 10m assets and EUR 2m same-date usable liabilities; hedge 75% of net exposure. EUR millions to sell forward?",
          "options": [
            "7,5|7.5",
            "6|6",
            "9|9"
          ],
          "correct": 1,
          "explanation": "Exposure ròng 8 triệu; nhân 0,75 thành 6 triệu. Điều kiện timing/legal usability phải thỏa.|Net exposure is 8m; times 0.75 gives 6m. Timing and legal usability conditions must hold.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q06",
          "sourceOutcomeOrdinal": 3,
          "question": "Quỹ USD muốn hedge EUR; lựa chọn chính sách có sức thuyết phục nhất?|A USD fund wants an EUR hedge. Which policy reasoning is defensible?",
          "options": [
            "Hedge 100% luôn giảm mọi rủi ro|A 100% hedge always reduces every risk",
            "Chọn tỷ lệ chỉ theo lãi suất cao nhất|Choose a ratio only from the highest rate",
            "Gắn nghĩa vụ, benchmark, correlation, chi phí và nguồn collateral|Link liabilities, benchmark, correlation, costs and collateral funding"
          ],
          "correct": 2,
          "explanation": "Chương trình cần mục tiêu và ràng buộc; chi phí và correlation có thể đổi khuyến nghị.|A program needs objectives and constraints; costs and correlation can change the recommendation.",
          "type": "application"
        },
        {
          "id": "l3fx-q07",
          "sourceOutcomeOrdinal": 4,
          "question": "Case vay USD 100 ở2%, đầu tư F ở7%, S giảm từ1 xuống 0,92. P&L USD?|Borrow USD 100 at 2%, invest in F at 7%, S falls from 1 to 0.92. USD P&L?",
          "options": [
            "−3,56|−3.56",
            "5|5",
            "−8|−8"
          ],
          "correct": 0,
          "explanation": "F 107 đổi 98,44 USD, nợ102, lỗ3,56. Đây là P&L trên 100 vay, không return equity cho vốn tự có bằng 0.|F 107 converts to USD 98.44 versus 102 owed, losing 3.56. This is P&L on 100 borrowed, not an equity return on zero initial equity.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q08",
          "sourceOutcomeOrdinal": 4,
          "question": "Khác biệt giữa fundamental và volatility trade?|How does a fundamental trade differ from a volatility trade?",
          "options": [
            "Cả hai đều là arbitrage không rủi ro|Both are riskless arbitrage",
            "Một cái dựa view kinh tế/định giá; cái kia đặt rủi ro phân phối qua option|One uses economic/valuation views; the other takes distributional risk through options",
            "Volatility trade chỉ lời khi tiền tệ tăng|A volatility trade profits only from appreciation"
          ],
          "correct": 1,
          "explanation": "Vị thế option có thể nhạy với volatility, time decay và giá premium, không chỉ hướng.|An option position can depend on volatility, time decay and premium rather than direction alone.",
          "type": "application"
        },
        {
          "id": "l3fx-q09",
          "sourceOutcomeOrdinal": 5,
          "question": "Funding carry tăng và liquidity xấu. Hành động phù hợp nhất?|Carry funding rises and liquidity deteriorates. Which action is defensible?",
          "options": [
            "Tăng leverage vì chênh lãi là bảo đảm|Increase leverage because the spread is guaranteed",
            "Bỏ IPS vì view trước vẫn tốt|Ignore the IPS because the old view was good",
            "Tính lại net carry và stress, giảm vị thế nếu risk budget yêu cầu|Recalculate net carry and stress; reduce exposure if the risk budget requires"
          ],
          "correct": 2,
          "explanation": "Tin mới thay đổi expected payoff và tail risk; hành động trong mandate.|New information changes expected payoff and tail risk; act within the mandate.",
          "type": "application"
        },
        {
          "id": "l3fx-q10",
          "sourceOutcomeOrdinal": 5,
          "question": "Long straddle strike 1, premium 0,06 USD/F; S cuối 1,04, bỏ funding premium. P&L mỗi F?|Long straddle strike 1, premium 0.06 USD/F, terminal S 1.04; ignore premium funding. P&L per F?",
          "options": [
            "0,04|0.04",
            "−0,02|−0.02",
            "0,10|0.10"
          ],
          "correct": 1,
          "explanation": "Call payoff 0,04, put 0, premium 0,06: lỗ0,02. Có biến động chưa đủ trả premium.|The call pays 0.04 and put 0 against 0.06 premium: loss 0.02. Movement alone need not cover premium.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q11",
          "sourceOutcomeOrdinal": 6,
          "question": "Exposure tăng EUR 10 lên 11 triệu, forward bán 8 triệu, target 80%. Bán thêm bao nhiêu triệu EUR?|Exposure rises from EUR 10m to 11m, existing short forward 8m, target 80%. Additional EUR millions to sell?",
          "options": [
            "0,8|0.8",
            "1,0|1.0",
            "2,2|2.2"
          ],
          "correct": 0,
          "explanation": "0,8×11−8=0,8 triệu. Tỷ lệ hiện tại 8 chia 11≈72,73%.|0.8×11−8=0.8m; the existing ratio is 8 divided by 11, about 72.73%.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q12",
          "sourceOutcomeOrdinal": 6,
          "question": "Roll forward bán EUR bằng FX swap thường cần chiều nào?|Which FX swap direction can roll a short-EUR forward?",
          "options": [
            "Bán EUR cả chân gần và xa|Sell EUR on both legs",
            "Mua EUR cả chân gần và xa|Buy EUR on both legs",
            "Mua EUR chân gần, bán EUR chân xa, xác nhận funding lỗ cũ|Buy EUR near, sell EUR far, and fund any old loss"
          ],
          "correct": 2,
          "explanation": "Chân gần bù giao EUR cũ; chân xa tiếp tục hedge. Roll không xóa MTM hay settlement funding.|The near leg offsets old EUR delivery and the far leg continues the hedge. Rolling does not erase MTM or settlement funding.",
          "type": "application"
        },
        {
          "id": "l3fx-q13",
          "sourceOutcomeOrdinal": 7,
          "question": "Collar zero-premium làm gì với upside so với protective put?|What does a zero-premium collar do to upside relative to a protective put?",
          "options": [
            "Giữ upside vô hạn và không nghĩa vụ mới|Keeps unlimited upside with no new obligation",
            "Bán call để tài trợ put và giới hạn upside|Sells a call to finance the put and caps upside",
            "Bảo đảm return không âm của toàn danh mục|Guarantees a nonnegative total portfolio return"
          ],
          "correct": 1,
          "explanation": "Premium call giúp trả put, nhưng short call tạo nghĩa vụ và cap; chi phí kinh tế vẫn còn.|Call premium helps fund the put, but a short call creates an obligation and cap; economic cost remains.",
          "type": "application"
        },
        {
          "id": "l3fx-q14",
          "sourceOutcomeOrdinal": 7,
          "question": "Case EUR 1 triệu, collar put 1,08 và call 1,14, net premium 0. S cuối 1,20. Thu USD triệu?|EUR 1m collar with put 1.08 and call 1.14, zero net premium. Terminal S 1.20. USD millions received?",
          "options": [
            "1,20|1.20",
            "1,18|1.18",
            "1,14|1.14"
          ],
          "correct": 2,
          "explanation": "Tài sản 1,20 triệu trừ call lỗ0,06 triệu thành 1,14; khớp lượng và ngày như case.|Asset 1.20m less short-call loss 0.06m gives 1.14m, with quantity/date matched as specified.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q15",
          "sourceOutcomeOrdinal": 8,
          "question": "ρ=0,60, exposure vol 12%, proxy vol 8%. Tỷ lệ short-proxy theo giá trị nội địa tối thiểu variance?|ρ0.60, exposure vol 12%, proxy vol 8%. Minimum-variance short-proxy domestic-value ratio?",
          "options": [
            "0,90|0.90",
            "0,40|0.40",
            "1,50|1.50"
          ],
          "correct": 0,
          "explanation": "0,60×0,12 chia 0,08=0,90; không phải số hợp đồng và correlation có thể đổi.|0.60×0.12 divided by 0.08=0.90; this is not a contract count and correlation can change.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q16",
          "sourceOutcomeOrdinal": 8,
          "question": "Macro-hedge hai exposure khác ngoại tệ nên kiểm tra gì?|What must a macro-hedge across different currencies check?",
          "options": [
            "Chỉ tổng notional gross|Only gross total notional",
            "Covariance residual, timing, legal usability và basis stress|Residual covariance, timing, legal usability and stressed basis",
            "Mặc định hai ngoại tệ luôn bù nhau|Assume two foreign currencies always offset"
          ],
          "correct": 1,
          "explanation": "Netting cùng tiền/ngày khác với proxy across currencies. Có correlation risk và constraints.|Same-currency/date netting differs from a cross-currency proxy; correlations and constraints remain.",
          "type": "application"
        },
        {
          "id": "l3fx-q17",
          "sourceOutcomeOrdinal": 9,
          "question": "Case NDF linear: F 10 triệu, K 0,010, fixing 0,009, spot thực 0,0088. Giá trị tài sản cộng NDF, USD nghìn?|Linear NDF case: F 10m, K 0.010, fixing 0.009, actual spot 0.0088. Combined value in USD thousands?",
          "options": [
            "100|100",
            "90|90",
            "98|98"
          ],
          "correct": 2,
          "explanation": "Asset 88 nghìn cộng payoff 10 nghìn=98. Fixing basis còn 2 nghìn và vốn gốc có thể chưa chuyển được.|Asset 88k plus 10k payoff gives 98k. Fixing basis leaves 2k and principal may remain nontransferable.",
          "type": "numerical"
        },
        {
          "id": "l3fx-q18",
          "sourceOutcomeOrdinal": 9,
          "question": "NDF tự bảo đảm điều gì?|What does an NDF itself assure?",
          "options": [
            "Settlement theo fixing và điều khoản hợp đồng, không tự cho phép chuyển vốn gốc|Settlement under the contract fixing/terms, not automatic principal transfer permission",
            "Luôn có đủ ngoại tệ vật chất trả mọi nghĩa vụ|Enough physical foreign currency to meet every obligation",
            "Xóa mọi capital control và counterparty risk|Removal of capital controls and counterparty risk"
          ],
          "correct": 0,
          "explanation": "NDF thanh toán chênh lệch bằng settlement currency; basis, credit, liquidity và transfer restrictions vẫn cần kiểm tra.|An NDF settles differences in its settlement currency; basis, credit, liquidity and transfer restrictions still require checks.",
          "type": "application"
        }
      ],
      "outcomes": [
        {
          "internalId": "internal-2027-iii-m18-o1",
          "sourceOutcomeOrdinal": 1,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Translation and covariance",
          "sections": [
            "l3fx-s1",
            "l3fx-s2",
            "l3fx-s3"
          ],
          "questions": [
            "l3fx-q01",
            "l3fx-q02"
          ],
          "cases": [
            "l3fx-c1"
          ],
          "formulas": [
            "l3fx-f1",
            "l3fx-f6"
          ],
          "concepts": [
            "l3fx-quote",
            "l3fx-translation"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o2",
          "sourceOutcomeOrdinal": 2,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Policy spectrum and authority",
          "sections": [
            "l3fx-s4"
          ],
          "questions": [
            "l3fx-q03",
            "l3fx-q04"
          ],
          "cases": [
            "l3fx-c2"
          ],
          "formulas": [
            "l3fx-f4"
          ],
          "concepts": [
            "l3fx-overlay",
            "l3fx-hedge-ratio"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o3",
          "sourceOutcomeOrdinal": 3,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Executable mandate",
          "sections": [
            "l3fx-s5",
            "l3fx-s13"
          ],
          "questions": [
            "l3fx-q05",
            "l3fx-q06"
          ],
          "cases": [
            "l3fx-c2"
          ],
          "formulas": [
            "l3fx-f4"
          ],
          "concepts": [
            "l3fx-overlay",
            "l3fx-macro-hedge"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o4",
          "sourceOutcomeOrdinal": 4,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Active-strategy comparison",
          "sections": [
            "l3fx-s8"
          ],
          "questions": [
            "l3fx-q07",
            "l3fx-q08"
          ],
          "cases": [
            "l3fx-c3"
          ],
          "formulas": [],
          "concepts": [
            "l3fx-carry",
            "l3fx-volatility"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o5",
          "sourceOutcomeOrdinal": 5,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Tactical response to changed inputs",
          "sections": [
            "l3fx-s9"
          ],
          "questions": [
            "l3fx-q09",
            "l3fx-q10"
          ],
          "cases": [
            "l3fx-c3"
          ],
          "formulas": [],
          "concepts": [
            "l3fx-carry",
            "l3fx-volatility"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o6",
          "sourceOutcomeOrdinal": 6,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Forward adjustment and swap roll",
          "sections": [
            "l3fx-s6",
            "l3fx-s7"
          ],
          "questions": [
            "l3fx-q11",
            "l3fx-q12"
          ],
          "cases": [
            "l3fx-c1",
            "l3fx-c2"
          ],
          "formulas": [
            "l3fx-f2",
            "l3fx-f3",
            "l3fx-f4"
          ],
          "concepts": [
            "l3fx-fx-swap",
            "l3fx-forward-points"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o7",
          "sourceOutcomeOrdinal": 7,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Protection-cost trade-offs",
          "sections": [
            "l3fx-s10"
          ],
          "questions": [
            "l3fx-q13",
            "l3fx-q14"
          ],
          "cases": [
            "l3fx-c4"
          ],
          "formulas": [],
          "concepts": [
            "l3fx-collar"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o8",
          "sourceOutcomeOrdinal": 8,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Proxy and portfolio hedges",
          "sections": [
            "l3fx-s11",
            "l3fx-s13"
          ],
          "questions": [
            "l3fx-q15",
            "l3fx-q16"
          ],
          "cases": [
            "l3fx-c5"
          ],
          "formulas": [
            "l3fx-f5"
          ],
          "concepts": [
            "l3fx-cross-hedge",
            "l3fx-macro-hedge"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        },
        {
          "internalId": "internal-2027-iii-m18-o9",
          "sourceOutcomeOrdinal": 9,
          "sourcePhysicalPages": [
            12
          ],
          "label": "Restricted-market implementation",
          "sections": [
            "l3fx-s12"
          ],
          "questions": [
            "l3fx-q17",
            "l3fx-q18"
          ],
          "cases": [
            "l3fx-c6"
          ],
          "formulas": [],
          "concepts": [
            "l3fx-ndf"
          ],
          "academic": "not-independently-reviewed",
          "reviewStatus": "author-reconciled-review-open"
        }
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "recall": "Viết memo hedge cho EUR 10 triệu tài sản, EUR 2 triệu nghĩa vụ cùng ngày và benchmark 75% ròng; nêu trade, nguồn collateral và một điều kiện phải sửa khuyến nghị.|Write a hedge memo for EUR 10m assets, EUR 2m same-date liabilities and a 75% net benchmark; specify the trade, collateral funding and one condition requiring revision.",
      "answer": "Nếu được phép net: exposure EUR 8 triệu, bán EUR 6 triệu forward cùng kỳ hạn. Xác nhận IPS, funding settlement/collateral, counterparty và ngày tiền về; nếu nghĩa vụ đổi ngày hoặc quyền sử dụng tài sản đổi, tính lại exposure. So sánh put/collar bằng payoff và chi phí. Đây là khuyến nghị có điều kiện, không phải tỷ lệ tối ưu phổ quát.|If netting is permitted, exposure is EUR 8m and sell EUR 6m forward at the matched tenor. Confirm IPS authority, settlement/collateral funding, counterparty and cash timing; if liability timing or access changes, recalculate exposure. Compare put/collar payoffs and costs. This is a conditional recommendation, not a universal optimal ratio.",
      "table": {
        "headers": [
          "Cách quản lý|Approach",
          "Mục tiêu|Objective",
          "Điều cần kiểm soát|Control requirement"
        ],
        "rows": [
          [
            "Passive hedge|Passive hedge",
            "Bám tỷ lệ benchmark|Track the benchmark ratio",
            "Drift, roll và nguồn collateral|Drift, rolls and collateral funding"
          ],
          [
            "Discretionary hedge|Discretionary hedge",
            "Điều chỉnh trong biên IPS|Adjust within IPS bands",
            "Thẩm quyền, view và tracking error|Authority, view and tracking error"
          ],
          [
            "Active currency|Active currency",
            "Nhận currency risk để tìm return|Take currency risk to seek return",
            "Leverage, tail loss, funding và attribution|Leverage, tail loss, funding and attribution"
          ],
          [
            "Overlay|Overlay",
            "Tách nhiệm vụ tỷ giá theo hợp đồng|Separate the currency mandate",
            "Chồng lặp lệnh, netting và trách nhiệm|Overlapping orders, netting and accountability"
          ]
        ]
      },
      "scope": {
        "l3fx-s1": "core",
        "l3fx-s2": "core",
        "l3fx-s3": "core",
        "l3fx-s4": "core",
        "l3fx-s5": "core",
        "l3fx-s6": "core",
        "l3fx-s7": "core",
        "l3fx-s8": "core",
        "l3fx-s9": "core",
        "l3fx-s10": "core",
        "l3fx-s11": "core",
        "l3fx-s12": "core",
        "l3fx-s13": "application"
      }
    }
  ],
  "concepts": [
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-quote",
      "title": "Báo giá D cho một F|D-per-F quotation",
      "preview": "S là nội tệ trên một ngoại tệ; S tăng là ngoại tệ mạnh lên. Báo giá nghịch đảo có phần trăm đổi khác, phải tính lại.|S is domestic units per foreign unit; rising S means foreign appreciation. Reciprocal percentage changes differ and must be recalculated.",
      "text": "S là nội tệ trên một ngoại tệ; S tăng là ngoại tệ mạnh lên. Báo giá nghịch đảo có phần trăm đổi khác, phải tính lại.|S is domestic units per foreign unit; rising S means foreign appreciation. Reciprocal percentage changes differ and must be recalculated.",
      "example": "1,10 xuống 0,99 USD/EUR là EUR giảm 10%, không phải USD tăng 10% theo EUR.|1.10 to 0.99 USD/EUR is 10% EUR depreciation, not 10% USD appreciation in EUR.",
      "aliases": [
        "domestic per foreign",
        "quy ước tỷ giá",
        "D-per-F"
      ],
      "related": [
        "l3fx-translation",
        "l3fx-forward-points"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-translation",
      "title": "Lợi nhuận quy đổi nội địa|Domestic translation return",
      "preview": "Kết hợp return tài sản ngoại tệ với mức tăng giá ngoại tệ bằng tích hệ số tăng trưởng. Có tích chéo; currency exposure không đồng nghĩa risk toàn doanh nghiệp.|Combine foreign-asset return with foreign-currency appreciation by multiplying growth factors. The cross-product matters; direct currency exposure is not the entire company risk.",
      "text": "Kết hợp return tài sản ngoại tệ với mức tăng giá ngoại tệ bằng tích hệ số tăng trưởng. Có tích chéo; currency exposure không đồng nghĩa risk toàn doanh nghiệp.|Combine foreign-asset return with foreign-currency appreciation by multiplying growth factors. The cross-product matters; direct currency exposure is not the entire company risk.",
      "example": "8% tài sản, −5% FX →2,6% nội địa.|8% asset and−5% FX produce 2.6% domestic return.",
      "aliases": [
        "domestic return",
        "translation return",
        "lợi nhuận quy đổi"
      ],
      "related": [
        "l3fx-quote",
        "l3fx-hedge-ratio"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-overlay",
      "title": "Nhiệm vụ currency overlay|Currency overlay mandate",
      "preview": "Tách quyết định tỷ giá khỏi chọn tài sản. Có thể triển khai hedge thụ động hoặc chương trình chủ động; hợp đồng xác định mục tiêu, benchmark và giới hạn.|Separates currency decisions from asset selection. It can implement passive hedging or active management; the contract sets objectives, benchmark and limits.",
      "text": "Tách quyết định tỷ giá khỏi chọn tài sản. Có thể triển khai hedge thụ động hoặc chương trình chủ động; hợp đồng xác định mục tiêu, benchmark và giới hạn.|Separates currency decisions from asset selection. It can implement passive hedging or active management; the contract sets objectives, benchmark and limits.",
      "example": "Một overlay theo benchmark 80% không được tự giảm xuống 50% nếu ngoài biên được giao.|An 80%-benchmark overlay cannot cut to 50% outside its delegated bands.",
      "aliases": [
        "currency overlay",
        "overlay mandate"
      ],
      "related": [
        "l3fx-hedge-ratio",
        "l3fx-fx-swap"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-hedge-ratio",
      "title": "Tỷ lệ hedge và notional drift|Hedge ratio and notional drift",
      "preview": "So sánh notional hedge với exposure cùng đơn vị và thời điểm. Giá tài sản thay đổi có thể làm tỷ lệ drift dù không giao dịch; tỷ lệ đầu kỳ không khóa mọi giá trị tương lai.|Compare hedge notional with exposure on matched units/dates. Asset changes cause ratio drift without trading; an initial ratio does not lock every future value.",
      "text": "So sánh notional hedge với exposure cùng đơn vị và thời điểm. Giá tài sản thay đổi có thể làm tỷ lệ drift dù không giao dịch; tỷ lệ đầu kỳ không khóa mọi giá trị tương lai.|Compare hedge notional with exposure on matched units/dates. Asset changes cause ratio drift without trading; an initial ratio does not lock every future value.",
      "example": "Bán EUR 8 triệu trên exposure 11 triệu cho khoảng 72,73%.|EUR 8m sold against 11m exposure gives about 72.73%.",
      "aliases": [
        "hedge ratio",
        "notional drift",
        "tỷ lệ phòng hộ"
      ],
      "related": [
        "l3fx-overlay",
        "l3fx-fx-swap",
        "l3fx-cross-hedge"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-forward-points",
      "title": "Forward points và covered parity|Forward points and covered parity",
      "preview": "Forward points là chênh forward với spot sau quy đổi đúng scale báo giá. Chuẩn covered parity gắn forward với funding cùng kỳ hạn, không phải forecast spot hoặc fee dealer riêng.|Forward points are forward minus spot after the correct quotation scaling. Covered parity links forwards to matched-tenor funding, not a spot forecast or a separate dealer fee.",
      "text": "Forward points là chênh forward với spot sau quy đổi đúng scale báo giá. Chuẩn covered parity gắn forward với funding cùng kỳ hạn, không phải forecast spot hoặc fee dealer riêng.|Forward points are forward minus spot after the correct quotation scaling. Covered parity links forwards to matched-tenor funding, not a spot forecast or a separate dealer fee.",
      "example": "Forward 1,122 trừ spot 1,10 là0,022 USD/EUR; scale điểm tùy hợp đồng/vendor.|Forward 1.122 less spot 1.10 is 0.022 USD/EUR; point scaling depends on contract/vendor.",
      "aliases": [
        "forward points",
        "covered interest parity",
        "điểm kỳ hạn"
      ],
      "related": [
        "l3fx-quote",
        "l3fx-fx-swap"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-fx-swap",
      "title": "FX swap và roll hedge|FX swap and hedge roll",
      "preview": "Giao dịch ngoại tệ có hai chân ngược chiều ở hai ngày; dùng để thay đổi/roll hedge. Không tự xóa khoản lỗ forward cũ hay nhu cầu collateral. Khác currency swap nhiều kỳ.|Two opposite-direction FX legs on two dates can adjust/roll hedges. They do not erase an old forward loss or collateral needs. Distinct from a multi-period currency swap.",
      "text": "Giao dịch ngoại tệ có hai chân ngược chiều ở hai ngày; dùng để thay đổi/roll hedge. Không tự xóa khoản lỗ forward cũ hay nhu cầu collateral. Khác currency swap nhiều kỳ.|Two opposite-direction FX legs on two dates can adjust/roll hedges. They do not erase an old forward loss or collateral needs. Distinct from a multi-period currency swap.",
      "example": "Roll bán EUR: mua EUR chân gần, bán EUR chân xa, bảo đảm funding settlement.|Roll a EUR short by buying EUR near and selling EUR far, while funding settlement.",
      "aliases": [
        "FX swap",
        "hedge roll",
        "roll forward"
      ],
      "related": [
        "l3fx-hedge-ratio",
        "l3fx-forward-points"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-carry",
      "title": "Carry trade và rủi ro funding|Carry trade and funding risk",
      "preview": "Vay đồng lãi thấp để giữ đồng lãi cao mà không khóa rủi ro tỷ giá. Depreciation và funding stress có thể vượt chênh lãi; không phải arbitrage covered.|Borrows low-rate currency to hold high-rate currency without locking FX risk. Depreciation and funding stress can exceed the spread; it is not covered arbitrage.",
      "text": "Vay đồng lãi thấp để giữ đồng lãi cao mà không khóa rủi ro tỷ giá. Depreciation và funding stress có thể vượt chênh lãi; không phải arbitrage covered.|Borrows low-rate currency to hold high-rate currency without locking FX risk. Depreciation and funding stress can exceed the spread; it is not covered arbitrage.",
      "example": "Nhận 107F tại 0,92 USD/F chỉ có98,44 USD để trả102 USD.|107F at 0.92 USD/F provides only USD 98.44 against USD 102 owed.",
      "aliases": [
        "carry trade",
        "currency carry",
        "funding currency"
      ],
      "related": [
        "l3fx-forward-points",
        "l3fx-volatility"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-volatility",
      "title": "Currency volatility trade|Currency volatility trade",
      "preview": "Dùng option để nhận rủi ro biến động/phân phối. Long straddle trả premium và chịu time decay; biến động giá không tự bảo đảm lợi nhuận sau premium.|Uses options to take volatility/distribution risk. A long straddle pays premium and suffers time decay; price movement does not assure profit after premium.",
      "text": "Dùng option để nhận rủi ro biến động/phân phối. Long straddle trả premium và chịu time decay; biến động giá không tự bảo đảm lợi nhuận sau premium.|Uses options to take volatility/distribution risk. A long straddle pays premium and suffers time decay; price movement does not assure profit after premium.",
      "example": "Strike 1, premium 0,06, spot cuối 1,04 cho lỗ0,02 mỗi đơn vị ngoại tệ.|Strike 1, premium 0.06 and terminal spot 1.04 give a 0.02 loss per foreign unit.",
      "aliases": [
        "currency volatility",
        "long straddle",
        "volatility trade"
      ],
      "related": [
        "l3fx-carry",
        "l3fx-collar"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-collar",
      "title": "Collar tỷ giá và upside bán đi|Currency collar and surrendered upside",
      "preview": "Long ngoại tệ cộng put mua và call bán có thể giảm premium trả ngay, đổi lại upside bị cap. Zero-premium không phải zero economic cost; notional mismatch có thể tạo short exposure.|Long currency plus a bought put and sold call can reduce upfront premium at the expense of capped upside. Zero premium is not zero economic cost; a notional mismatch can create short exposure.",
      "text": "Long ngoại tệ cộng put mua và call bán có thể giảm premium trả ngay, đổi lại upside bị cap. Zero-premium không phải zero economic cost; notional mismatch có thể tạo short exposure.|Long currency plus a bought put and sold call can reduce upfront premium at the expense of capped upside. Zero premium is not zero economic cost; a notional mismatch can create short exposure.",
      "example": "Put 1,08/call 1,14, net premium 0: EUR 1 triệu chỉ đem USD 1,14 triệu khi spot 1,20.|A 1.08 put/1.14 call with zero net premium yields only USD 1.14m on EUR 1m when spot is 1.20.",
      "aliases": [
        "currency collar",
        "zero-premium collar",
        "collar tỷ giá"
      ],
      "related": [
        "l3fx-volatility",
        "l3fx-hedge-ratio"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-cross-hedge",
      "title": "Cross-hedge và tỷ lệ minimum variance|Cross-hedge and minimum variance",
      "preview": "Dùng proxy khác exposure, nên còn basis risk. Tỷ lệ theo covariance/variance chỉ tối thiểu variance trong mô hình và cùng units; không phải số hợp đồng hoặc bảo đảm ngoài mẫu.|Uses a proxy different from exposure, retaining basis risk. The covariance/variance ratio minimizes variance within a model on common units; it is not a contract count or an out-of-sample guarantee.",
      "text": "Dùng proxy khác exposure, nên còn basis risk. Tỷ lệ theo covariance/variance chỉ tối thiểu variance trong mô hình và cùng units; không phải số hợp đồng hoặc bảo đảm ngoài mẫu.|Uses a proxy different from exposure, retaining basis risk. The covariance/variance ratio minimizes variance within a model on common units; it is not a contract count or an out-of-sample guarantee.",
      "example": "ρ0,6, vol 12%/8% cho ratio 0,9; correlation stress 0,1 có thể khiến residual vol lớn hơn không hedge.|ρ0.6 and vol 12%/8% give ratio 0.9; stress correlation 0.1 can make residual volatility exceed unhedged volatility.",
      "aliases": [
        "cross-hedge",
        "minimum-variance hedge ratio",
        "proxy hedge"
      ],
      "related": [
        "l3fx-macro-hedge",
        "l3fx-ndf"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-macro-hedge",
      "title": "Macro-hedge và net exposure|Macro-hedge and net exposure",
      "preview": "Quản lý exposure tổng danh mục với netting có điều kiện. Offset phải xét đồng tiền, ngày, quyền pháp lý và khả năng sử dụng; khác ngoại tệ cần covariance residual chứ không cộng trừ gross đơn giản.|Manages portfolio exposure with conditional netting. Offsets require currency, date, legal access and usability checks; different currencies require residual covariance rather than simple gross subtraction.",
      "text": "Quản lý exposure tổng danh mục với netting có điều kiện. Offset phải xét đồng tiền, ngày, quyền pháp lý và khả năng sử dụng; khác ngoại tệ cần covariance residual chứ không cộng trừ gross đơn giản.|Manages portfolio exposure with conditional netting. Offsets require currency, date, legal access and usability checks; different currencies require residual covariance rather than simple gross subtraction.",
      "example": "EUR 10 triệu asset trừ EUR 2 triệu nghĩa vụ chỉ thành 8 triệu exposure khi ngày và quyền sử dụng phù hợp.|EUR 10m assets less EUR 2m liabilities give 8m exposure only with matching dates and usability.",
      "aliases": [
        "macro-hedge",
        "net currency exposure",
        "hedge cấp danh mục"
      ],
      "related": [
        "l3fx-cross-hedge",
        "l3fx-hedge-ratio"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    },
    {
      "course": "derivatives",
      "lesson": "l3-currency-management",
      "id": "l3fx-ndf",
      "title": "NDF và fixing basis|NDF and fixing basis",
      "preview": "Thanh toán chênh lệch bằng settlement currency, không giao hai đồng cơ sở. Khác biệt fixing/spot thực để lại basis; NDF không tự tháo capital control hoặc cung cấp ngoại tệ vật chất.|Settles a difference in the settlement currency without delivering both underlying currencies. Fixing versus actual spot leaves basis; an NDF does not itself remove capital controls or provide physical currency.",
      "text": "Thanh toán chênh lệch bằng settlement currency, không giao hai đồng cơ sở. Khác biệt fixing/spot thực để lại basis; NDF không tự tháo capital control hoặc cung cấp ngoại tệ vật chất.|Settles a difference in the settlement currency without delivering both underlying currencies. Fixing versus actual spot leaves basis; an NDF does not itself remove capital controls or provide physical currency.",
      "example": "Case linear USD: payoff 10.000 cộng asset 88.000=98.000; vốn gốc có thể chưa chuyển đi được.|In the linear USD case, a 10,000 payoff plus an 88,000 asset equals 98,000; principal may still be nontransferable.",
      "aliases": [
        "non-deliverable forward",
        "NDF",
        "fixing basis"
      ],
      "related": [
        "l3fx-quote",
        "l3fx-cross-hedge"
      ],
      "refs": [
        [
          "CFA 2027 Level III common-core outline · physical page 12",
          "https://www.cfainstitute.org/sites/default/files/2027leveliii-portfolio-management-pathwaytopicoutline_online.pdf#page=12"
        ],
        [
          "CFA 2026 currency refresher · background, not 2027 authority",
          "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-management-introduction"
        ],
        [
          "BIS NDF mechanics · historical background, not current local law",
          "https://www.bis.org/publications/non-deliverable-forwards-2013-and-beyond"
        ]
      ],
      "studyCategory": "core"
    }
  ]
};
const b=window.CFA_TEXTBOOK;
for(const U of D.units){const refKeys=U.refs.map((r,i)=>{const k='l3fxref-'+i;b.sources[k]=r;return k;});const first=U.cases[0];
b.chapters.derivatives[U.id]={title:U.title,sections:U.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:U.cases.slice(1),question:U.recall,answer:U.answer,practice:U.questions,formulaRows:U.formulas,table:U.table,refs:refKeys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'derivatives',unit:{id:U.id,levels:['III'],title:U.title,lead:'Bài gốc Level III common core; đối chiếu nội bộ theo đề cương 2027. Học lý thuyết, giải case rồi ôn quiz của bài.|Original Level III common-core teaching; author-reconciled against the 2027 outline. Study the framework, solve the cases and review the lesson quiz.',points:U.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:U.recall,solution:first.answer,source:D.source}});
}
const target=window.CFA_CONCEPT_DEPTH??=[];for(const c of D.concepts)if(!target.some(x=>x.id===c.id))target.push(c);
const old=window.CFA_LEARNING_PRIORITY,scope=(course,id)=>course==='derivatives'?D.units.find(u=>u.id===id):null;
if(old)window.CFA_LEARNING_PRIORITY={...old,get:(course,id)=>{const u=scope(course,id);return u?{...u,sections:u.scope,formulas:Object.fromEntries(u.formulas.map(f=>[f.id,f.studyCategory]))}:old.get(course,id);},kind:(course,id,collection,key)=>{const u=scope(course,id);return u?(collection==='sections'?u.scope[key]:u.formulas.find(f=>f.id===key)?.studyCategory)||'':old.kind(course,id,collection,key);},note:(course,id,lang)=>scope(course,id)?'<p class="study-scope-note">'+(lang==='en'?'2027 common core: original teaching and internal source-outcome reconciliation. Cases are hypothetical; independent academic review and full Level III coverage remain open.':'Common core 2027: bài giảng gốc và đối chiếu nguồn nội bộ. Case giả lập; kiểm định học thuật độc lập và độ phủ toàn Level III vẫn còn mở.')+'</p>':old.note(course,id,lang)};
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const u of D.units)for(const f of u.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL3_CURRENCY={data:D,attachFormulas};})();
