/* Original bilingual teaching, fictional cases and numerical enrichment; 2027 Level I scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "alternatives",
  "id": "hedge-funds",
  "batch": 84,
  "pdfPage": 26,
  "moduleTitle": "Hedge Funds",
  "title": "Quỹ phòng hộ: chiến lược, cấu trúc và rủi ro ẩn|Hedge Funds",
  "lead": "Đọc vị thế thay vì tin vào tên hedge. Phân tích nguồn lời, bán khống, đòn bẩy, điều khoản rút vốn, phí và rủi ro đuôi trước khi đánh giá đóng góp cho danh mục.|Read positions rather than trust the hedge label. Analyze profit sources, shorts, leverage, withdrawal terms, fees and tail risk before assessing portfolio value.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/hedge-funds-l1"
    ],
    [
      "CFA · 2027 outline",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ],
    [
      "SEC Investor.gov · educational US context; no global eligibility rules",
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds"
    ]
  ],
  "outcomes": [
    "Giải thích các cơ chế đầu tư của hedge funds và sự khác biệt so với chỉ nắm tài sản cơ sở.|Explain hedge-fund investment mechanisms and how they differ from simply owning underlying assets.",
    "So sánh phương tiện đầu tư, quyền, thanh khoản, phí và quản trị theo hợp đồng.|Compare vehicles, rights, liquidity, fees and contractual governance.",
    "Phân tích nguồn lợi nhuận, đòn bẩy, sai lệch đo lường, rủi ro đuôi và đa dạng hóa có điều kiện.|Analyze return sources, leverage, measurement bias, tail risk and conditional diversification."
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "hf-map",
      "title": "1. Hedge fund không có nghĩa danh mục được bảo vệ|1. A hedge fund is not automatically hedged",
      "text": "Hedge fund là nhóm phương tiện và cách tổ chức chiến lược linh hoạt, không một tài sản với cùng nguồn lợi nhuận. Hai quỹ cùng tên có thể mua cổ phiếu theo thị trường, giao dịch chênh lệch, đặt cược vĩ mô hoặc bán rủi ro biến động. Tên hedge không bảo đảm ít lỗ hay có lãi mọi thị trường. Cần hỏi quỹ kiếm tiền bằng chuyển động nào, đối tác nào trả và trong tình huống nào phải chi tiền. So với danh mục chỉ mua, bán khống và phái sinh có thể đổi độ nhạy theo hướng, biến động và thanh khoản; đòn bẩy khuếch đại cả lãi lẫn lỗ. “Lợi nhuận tuyệt đối” là mục tiêu, không cam kết. Luật, nhà đầu tư đủ điều kiện và hình thức pháp lý thay theo nơi, nên không suy quy tắc toàn cầu từ một mô hình hợp danh.|Hedge funds combine flexible vehicles and strategies rather than one asset with a common return source. Two funds can hold directional equities, relative-value trades, macro positions or short-volatility risks. Hedge does not promise small losses or profits in every market. Ask what movement creates profit, who pays and when cash may be required. Shorts and derivatives can change direction, volatility and liquidity exposures relative to long-only holdings; leverage amplifies losses as well as gains. Absolute return is an objective, not a guarantee. Regulation, eligibility and legal forms vary by jurisdiction rather than follow one universal partnership model."
    },
    {
      "los": [
        1
      ],
      "id": "hf-longshort",
      "title": "2. Long/short equity và tính trung lập có giới hạn|2. Long/short equity and limited neutrality",
      "text": "Long/short mua cổ phiếu đánh giá tốt và bán khống cổ phiếu đánh giá kém. Lợi nhuận có thể đến từ chênh lệch chọn cổ phiếu nhưng vẫn chịu thị trường, ngành, quy mô và các yếu tố khác. Long 120, short theo trị tuyệt đối 80 trên NAV 100 cho gross exposure 200% và net 40%; net thấp hơn gross không bảo đảm rủi ro thấp. Hai phía bằng tiền chưa chắc bằng beta: long beta 1,5 với short beta 0,5 vẫn còn độ nhạy dương dù dollar-neutral. Tỷ lệ hedge thay theo giá, beta và vị thế; market-neutral là thiết kế và ước lượng cần kiểm tra, không thuộc tính cố định. Phí vay cổ phiếu, cổ tức phải bù và thay đổi khả năng mượn ảnh hưởng kết quả.|Long/short equity buys favored stocks and shorts less favored ones. Stock-selection spreads may generate profit while market, sector, size and other factors remain. Long 120 and absolute shorts 80 on NAV 100 give gross exposure 200% and net 40%; lower net does not ensure low risk. Equal dollar positions need not have equal beta: a beta-1.5 long against a beta-0.5 short retains positive sensitivity. Hedge ratios change with prices, betas and positions; market neutrality is a design requiring validation rather than a permanent property. Stock-borrow fees, dividend compensation and lending availability affect results."
    },
    {
      "los": [
        1
      ],
      "id": "hf-short",
      "title": "3. Bán khống: vay, mua lại và dòng tiền phụ|3. Short selling: borrow, repurchase and side cash flows",
      "text": "Bán khống thường phải mượn tài sản, bán, rồi mua lại hoàn trả theo điều kiện. Bán 100 cổ phiếu ở 50 và mua lại ở 65 tạo lỗ giá 1.500 trước phí vay, cổ tức và tài trợ. Giá có thể tăng rất lớn, nên lỗ của vị thế short cổ phiếu đơn thuần không có giới hạn cứng như mua cổ phiếu bằng tiền. Người cho mượn có thể gọi lại, phí mượn có thể tăng và việc mua lại cưỡng bức có thể xảy ra lúc giá xấu. Tiền thu bán không mặc nhiên rút được: có thể bị giữ làm bảo đảm. Short squeeze và giao dịch đông người tạo rủi ro thanh khoản khi nhiều bên cùng mua lại. Phải xem lịch ký quỹ và quyền đóng vị thế, không chỉ kỳ vọng cổ phiếu sẽ giảm về giá hợp lý.|A short generally borrows an asset, sells it and later buys it back under lending terms. Shorting 100 shares at 50 and covering at 65 creates a price loss 1,500 before borrow fees, dividends and financing. A stock price can rise greatly, so a plain short does not have the hard loss bound of a cash-funded stock purchase. Lenders may recall stock, fees can rise and forced buy-ins can occur at bad prices. Sale proceeds are not automatically withdrawable and may remain collateral. Crowding and short squeezes create liquidity pressure as traders cover together. Inspect margin dates and closure rights rather than rely only on eventual fair-value convergence."
    },
    {
      "los": [
        1
      ],
      "id": "hf-event",
      "title": "4. Event-driven: chênh lệch có lý do tồn tại|4. Event-driven: a spread can compensate for a real risk",
      "text": "Chiến lược sự kiện dựa vào mua bán doanh nghiệp, tái cấu trúc, phá sản hoặc thay đổi vốn. Với thương vụ trả tiền mặt 100, cổ phiếu mục tiêu giá 95 có chênh 5 nhưng không là tiền miễn phí. Nếu hoàn thành nhận 100; nếu hủy có thể về 70. Với xác suất giả định 80% và không dòng khác trong cùng kỳ, giá trị kỳ vọng cuối là 94, lợi nhuận tiền kỳ vọng −1 trên giá 95 trước phí; mức 5 khi thắng che một lỗ 25 khi hủy. Giá trị kỳ vọng không thay định giá theo rủi ro hoặc bảo đảm kết quả. Thương vụ đổi cổ phiếu còn có hedge ratio và rủi ro giá bên mua. Cần xem tài trợ, phê duyệt, điều kiện, thời gian và khả năng vay chứng khoán.|Event-driven strategies trade mergers, restructurings, distress or capital changes. A cash bid of 100 for a target trading at 95 leaves spread 5, not free money. Completion pays 100 while a break might leave 70. At an assumed 80% success probability over one period with no other flows, expected terminal value is 94 and expected profit −1 before costs: a 5 success gain hides a 25 failure loss. Expected value is neither risk-adjusted valuation nor an assured outcome. Stock deals add hedge ratios and acquirer-price risk. Analyze financing, approvals, conditions, timing and securities borrowing."
    },
    {
      "los": [
        1
      ],
      "id": "hf-relative",
      "title": "5. Relative value: hội tụ kinh tế có thể thua cuộc gọi ký quỹ|5. Relative value can converge after funding fails",
      "text": "Relative value mua quyền bị xem rẻ và bán quyền đắt tương đối, chẳng hạn trái phiếu gần giống hoặc vốn chủ so công cụ chuyển đổi. Chênh lệch nhỏ thường khiến nhà quản lý dùng đòn bẩy; sai khác basis, duration, tín dụng, quyền chọn và thanh khoản vẫn tồn tại. Hai tài sản có vẻ cùng dòng tiền có thể khác pháp lý hay khả năng giao. Giao dịch có thể hợp lý ở kỳ hạn cuối nhưng lỗ và bị gọi tiền trước khi hội tụ. Nếu phải bán sớm, nhà đầu tư không nhận kết quả cuối lý thuyết. “Arbitrage” trong tên chiến lược thường không là arbitrage phi rủi ro theo mô hình. Cần stress chênh lệch nới rộng, haircut tăng, đối tác rút tài trợ và nhiều quỹ cùng thoát.|Relative value buys an apparently cheap claim and sells a relatively expensive one, such as related bonds or equity versus convertibles. Small spreads often motivate leverage, while basis, duration, credit, option and liquidity differences remain. Similar-looking cash flows can have different legal or delivery rights. A trade can make economic sense at maturity yet suffer margin calls before convergence. Forced early liquidation prevents realizing the theoretical terminal result. Arbitrage in a strategy name often differs from riskless model arbitrage. Stress wider spreads, higher haircuts, withdrawn funding and crowded exits."
    },
    {
      "los": [
        1
      ],
      "id": "hf-macro",
      "title": "6. Global macro, managed futures và chiến lược biến động|6. Macro, managed futures and volatility strategies",
      "text": "Global macro giao dịch quan điểm kinh tế qua lãi suất, tỷ giá, chỉ số và hàng hóa; có thể định tính hoặc hệ thống. Managed futures thường dùng hợp đồng thanh khoản theo quy tắc, chẳng hạn theo xu hướng; không mọi chương trình đều giống nhau. Xu hướng kéo dài có thể có lợi nhưng đảo chiều liên tục có thể gây lỗ vì mua cao bán thấp và phí giao dịch. Bán biến động có thể tạo nhiều tháng thu phí nhỏ rồi lỗ lớn khi biến động tăng; mua bảo vệ đuôi thường trả phí nhiều lần trước một cú sốc. Không suy tất cả hedge funds đều short volatility hoặc đều bảo vệ khủng hoảng. Hỏi nguồn lời nào bị trùng với danh mục hiện có và chi phí duy trì trong giai đoạn bình thường.|Global macro expresses economic views through rates, currencies, indices and commodities using discretionary or systematic processes. Managed futures often uses liquid contracts under rules such as trend following, but programs differ. Persistent trends can help while repeated reversals cause whipsaw losses and trading costs. Selling volatility may collect small premiums before a large stress loss; buying tail protection can incur repeated premiums before a shock. Do not infer every hedge fund is short volatility or crisis-protective. Identify overlap with the existing portfolio and the normal-period cost of maintaining protection."
    },
    {
      "los": [
        2
      ],
      "id": "hf-vehicles",
      "title": "7. Quỹ, tài khoản riêng và quỹ của các quỹ|7. Funds, separate accounts and funds-of-funds",
      "text": "Quỹ chung phân bổ tài sản cùng mandate; tài khoản quản lý riêng có thể cho tùy chỉnh và nhìn vị thế tốt hơn nhưng không tự giảm mọi chi phí hoặc rủi ro. Quỹ của các quỹ chọn nhiều nhà quản lý nhưng thêm lớp phí và có thể trùng yếu tố rủi ro. Multi-strategy trong một tổ chức khác nhiều quỹ độc lập: có thể phân bổ vốn nội bộ nhanh, nhưng chịu kiểm soát và tài trợ chung. Một phương tiện thanh khoản theo quy định có thể triển khai chiến lược tương tự với giới hạn khác về vay, tài sản và rút vốn; không hứa kết quả giống quỹ riêng. Cần đọc chính phương tiện nào bạn có thể đầu tư, tài sản có tách biệt không và ai kiểm soát giao dịch.|A pooled fund shares a mandate; a separately managed account can offer customization and transparency without automatically lowering every cost or risk. Funds-of-funds select managers but add fees and can overlap factor exposures. A multi-strategy organization differs from multiple independent funds: internal allocation may be agile while control and financing are shared. A regulated liquid vehicle may implement related strategies under different borrowing, asset and withdrawal constraints; identical returns are not assured. Inspect the actual vehicle, investor access, asset segregation and trading authority."
    },
    {
      "los": [
        2
      ],
      "id": "hf-terms",
      "title": "8. Thanh khoản tài sản khác quyền rút vốn|8. Asset liquidity differs from redemption rights",
      "text": "Đọc thời gian khóa vốn, báo trước, ngày giao dịch, hạn mức rút, đình chỉ và side pocket. Quỹ giao dịch cổ phiếu thanh khoản vẫn có thể giới hạn nhà đầu tư rút theo hợp đồng. Ngược lại, hứa rút thường xuyên trong khi nắm tài sản khó bán tạo lệch thanh khoản. Side letter có thể thay quyền của một nhóm; cần xem ảnh hưởng khi người khác rút trước. Không đồng nhất NAV được tính hằng tháng với tiền nhận ngay. Hỏi quy trình định giá tài sản khó đo, phân bổ chi phí và xử lý xung đột; administrator, auditor và custodian có phạm vi khác và không bảo đảm không gian lận. Kiểm tra cả việc đối chiếu độc lập, dòng tiền và quyền giữ tài sản.|Read lockups, notice, dealing dates, gates, suspensions and side pockets. Liquid equity holdings can still sit inside a contractually restricted fund. Frequent redemption promises against illiquid holdings create liquidity mismatch. Side letters may alter some investors’ rights, affecting others when withdrawals accelerate. Monthly NAV does not mean immediate payment. Ask how hard-to-value assets, expenses and conflicts are handled. Administrators, auditors and custodians have distinct scopes and do not guarantee absence of fraud. Review independent reconciliations, cash and asset control."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "hf-fees",
      "title": "9. Phí và HWM cần nối với lợi nhuận ròng|9. Reconcile fees and HWM to net returns",
      "text": "Phí quản lý và phí khuyến khích có thể khác cơ sở, thứ tự, hurdle, HWM và kỳ chốt. Không lấy nhãn “2 và 20” để trừ 22% khỏi bất kỳ lợi nhuận nào. Trong ví dụ không dòng ngoài, đầu kỳ 100, gộp cuối 120, phí quản lý 2% cuối gộp là 2,4. Nếu khuyến khích 20% lợi nhuận sau phí quản lý, không hurdle/HWM khác thì phí 3,52, ròng 114,08. Với hai lớp quỹ cần tính từng cơ sở; trừ phí lần hai khỏi NAV đã ròng là sai. HWM có thể bảo vệ phần phục hồi lỗ nhưng không xóa phí quản lý hay bảo đảm lãi. Module Performance and Returns đã giải thích sâu waterfall, catch-up và clawback; ở đây dùng chúng để đọc báo cáo chiến lược.|Management and incentive fees can differ by base, order, hurdle, HWM and crystallization. Two-and-twenty does not mean subtract 22% from any return. With no external flows, opening 100, gross ending 120 and management fee 2% of gross ending value, MF is 2.4. Incentive 20% of post-management profit without another hurdle/HWM is 3.52, leaving 114.08. Multiple fund layers require each base; deducting fees again from net NAV is wrong. HWM can protect loss recovery without removing management fees or guaranteeing profit. Performance and Returns provides the deeper waterfall, catch-up and clawback treatment; here they support strategy-report interpretation."
    },
    {
      "los": [
        3
      ],
      "id": "hf-risk",
      "title": "10. Gross, net, beta và rủi ro đuôi|10. Gross, net, beta and tail risk",
      "text": "Net exposure chỉ tóm tắt hướng tiền theo cách quy định; không đo đầy đủ rủi ro giá, biến động, basis, thanh khoản hoặc đối tác. Phái sinh cần độ nhạy và notional thích hợp, không chỉ giá trị sổ. Short options có thể lời đều nhưng mất nhiều khi thị trường nhảy; phân phối lệch và đuôi dày làm độ lệch chuẩn chưa kể đủ. Giá cập nhật chậm hoặc vị thế khó định giá có thể làm Sharpe đẹp giả. Kiểm tra drawdown, stress, đòn bẩy, margin, khả năng mượn và quyền cắt tài trợ. Quỹ lời cuối năm vẫn có thể buộc đóng khi thiếu tiền giữa năm. Đa dạng nhà quản lý không xóa giao dịch đông người nếu họ cùng nắm vị thế giống nhau.|Net exposure summarizes direction under a convention, not all price, volatility, basis, liquidity or counterparty risk. Derivatives need suitable sensitivities and notionals rather than book values alone. Short options can earn steadily before jump losses; skew and fat tails make standard deviation incomplete. Stale or hard-to-mark positions can flatter Sharpe. Check drawdowns, stress, leverage, margin, borrowing and financing termination rights. A profitable year-end strategy may fail for lack of interim cash. Different managers do not eliminate crowding when positions overlap."
    },
    {
      "los": [
        3
      ],
      "id": "hf-metrics",
      "title": "11. CV, Sharpe và dữ liệu không được diễn giải ngược|11. Interpret CV, Sharpe and data in the right direction",
      "text": "CV là độ lệch chuẩn chia lợi nhuận trung bình. Khi cùng trung bình dương, CV thấp hơn nghĩa ít biến động hơn trên mỗi đơn vị lợi nhuận; đính chính chính thức không nói CV cao hơn là tốt hơn. Nếu trung bình gần 0, CV có thể rất lớn; nếu âm, không dùng nó như bảng xếp hạng thuận chiều thông thường. Sharpe dùng phần lợi nhuận vượt tỷ lệ phi rủi ro chia độ lệch chuẩn với cùng kỳ và quy ước, khác CV. Cả hai không tự điều chỉnh đuôi, thanh khoản và định giá. Sai lệch sống sót bỏ quỹ thất bại; backfill thêm lịch sử được chọn sau khi tham gia; báo cáo tự nguyện có thể làm mẫu không đại diện. Không coi thành tích quá khứ đã qua chọn lọc là kỳ vọng chắc chắn.|CV divides volatility by mean return. With the same positive mean, lower CV means less volatility per unit of return; the official correction does not say higher CV is better. A mean near zero makes CV unstable; a negative mean defeats ordinary ranking interpretation. Sharpe divides excess return over the risk-free rate by volatility using consistent periods and conventions, unlike CV. Neither automatically adjusts for tails, illiquidity or marks. Survivorship excludes failed funds; backfill adds selected prior histories after entry; voluntary reporting can make samples unrepresentative. Filtered past performance is not a certain future expectation."
    },
    {
      "los": [
        3
      ],
      "id": "hf-decision",
      "title": "12. Chọn vai trò danh mục trước khi chọn nhà quản lý|12. Choose the portfolio role before the manager",
      "text": "Bạn cần tăng lợi nhuận, giảm beta, bảo vệ cú sốc hay tạo nguồn tiền chi tiêu? Mỗi mục tiêu đòi tiêu chí khác. Quỹ long/short còn beta không tự làm hàng rào suy thoái; quỹ trend có thể đa dạng nhưng chịu đảo chiều; quỹ relative value có thể cùng thiếu thanh khoản với danh mục hiện tại. So chuẩn phù hợp chiến lược, kết quả ròng, vốn thực chịu rủi ro, thời gian và khả năng rút. Viết stress cả giá lẫn dòng tiền, thêm phí và điều kiện chấm dứt. Quyết định có thể là không phân bổ nếu không hiểu vị thế hoặc quyền. Các bài số trong module là minh họa tự soạn mở rộng mục tiêu mô tả, không bằng chứng hoàn thành Level II hedge-fund strategies.|Do you need return enhancement, lower beta, crisis protection or spending cash? Each role needs different evidence. A beta-exposed long/short fund is not automatically a recession hedge; trend funds may diversify but suffer reversals; relative value can share liquidity shortages with current holdings. Match benchmarks to strategy and compare net results, economic capital, horizon and withdrawal capacity. Stress both marks and cash, including fees and termination terms. Declining allocation can be appropriate when positions or rights remain unclear. Original numerical examples enrich descriptive outcomes rather than establish completion of Level II strategy analysis."
    }
  ],
  "concepts": [
    {
      "id": "hf-strategy-c",
      "title": "Nguồn lợi nhuận chiến lược|Strategy return source",
      "preview": "Cần xác định chuyển động nào tạo lời; tên hedge không bảo đảm bảo vệ hay lợi nhuận tuyệt đối.|Identify what market movement creates profit; hedge does not promise protection or absolute profits.",
      "text": "Cần xác định chuyển động nào tạo lời; tên hedge không bảo đảm bảo vệ hay lợi nhuận tuyệt đối.|Identify what market movement creates profit; hedge does not promise protection or absolute profits.",
      "example": "Quỹ vĩ mô và long/short có thể chịu rủi ro khác nhau.|Macro and long/short funds can have different risks.",
      "aliases": [
        "hedge fund strategy"
      ],
      "related": [
        "hf-factor-c"
      ]
    },
    {
      "id": "hf-exposure-c",
      "title": "Gross và net exposure|Gross and net exposure",
      "preview": "Gross cộng độ lớn long và short; net trừ short theo quy ước|Gross sums long and absolute short exposure; net subtracts shorts under the convention",
      "text": "Gross cộng độ lớn long và short; net trừ short theo quy ước. Cả hai chưa đo hết beta và rủi ro phi tuyến.|Gross sums long and absolute short exposure; net subtracts shorts under the convention. Neither captures all beta or nonlinear risk.",
      "example": "Long 120/short 80 trên NAV 100 cho gross 200%, net 40%.|Long 120/short 80 on NAV 100 give gross 200%, net 40%.",
      "aliases": [
        "gross exposure",
        "net exposure"
      ],
      "related": [
        "hf-factor-c",
        "hf-short-c"
      ]
    },
    {
      "id": "hf-factor-c",
      "title": "Dollar-neutral khác beta-neutral|Dollar neutrality versus beta neutrality",
      "preview": "Cân bằng tiền hai phía chưa cân bằng độ nhạy; beta còn phụ thuộc tài sản, mô hình và thời gian.|Matching dollars does not match sensitivities; beta depends on assets, model and time.",
      "text": "Cân bằng tiền hai phía chưa cân bằng độ nhạy; beta còn phụ thuộc tài sản, mô hình và thời gian.|Matching dollars does not match sensitivities; beta depends on assets, model and time.",
      "example": "Hai phía 100, beta 1,5 và 0,5 vẫn còn beta danh mục 1.|Two 100 sides with betas 1.5/.5 retain portfolio beta 1.",
      "aliases": [
        "dollar neutral",
        "beta neutral"
      ],
      "related": [
        "hf-exposure-c"
      ]
    },
    {
      "id": "hf-short-c",
      "title": "Vay chứng khoán và short squeeze|Stock borrow and short squeeze",
      "preview": "Short chịu phí, cổ tức bù, gọi lại, buy-in và giá tăng không có trần lý thuyết.|Shorts face fees, dividend compensation, recalls, buy-ins and theoretically unbounded price rises.",
      "text": "Short chịu phí, cổ tức bù, gọi lại, buy-in và giá tăng không có trần lý thuyết.|Shorts face fees, dividend compensation, recalls, buy-ins and theoretically unbounded price rises.",
      "example": "Short 100 cổ ở 50, mua lại 65 lỗ giá 1.500.|Short 100 shares at 50, cover 65: price loss 1,500.",
      "aliases": [
        "stock borrow",
        "short squeeze",
        "forced buy-in"
      ],
      "related": [
        "hf-tail-c"
      ]
    },
    {
      "id": "hf-event-c",
      "title": "Chênh lệch merger arbitrage|Merger-arbitrage spread",
      "preview": "Chênh giá mục tiêu có thể đền bù rủi ro hủy, chậm và tài trợ; không tự là arbitrage phi rủi ro.|A target spread can compensate for break, delay and financing risk rather than riskless arbitrage.",
      "text": "Chênh giá mục tiêu có thể đền bù rủi ro hủy, chậm và tài trợ; không tự là arbitrage phi rủi ro.|A target spread can compensate for break, delay and financing risk rather than riskless arbitrage.",
      "example": "Mua 95, thành công 100 nhưng hủy 70 tạo đuôi lỗ lớn.|Buying 95 with success 100/break 70 creates substantial downside.",
      "aliases": [
        "merger arbitrage",
        "event driven"
      ],
      "related": [
        "hf-tail-c"
      ]
    },
    {
      "id": "hf-rv-c",
      "title": "Relative value và tài trợ|Relative value and funding",
      "preview": "Hội tụ cuối kỳ không giúp khi phải đóng trước vì basis, haircut hoặc margin.|Terminal convergence does not help a position forced out early by basis, haircuts or margin.",
      "text": "Hội tụ cuối kỳ không giúp khi phải đóng trước vì basis, haircut hoặc margin.|Terminal convergence does not help a position forced out early by basis, haircuts or margin.",
      "example": "Spread nới rộng có thể hút tiền trước lúc thu lời.|Wider spreads can consume cash before profits arrive.",
      "aliases": [
        "relative value",
        "funding liquidity"
      ],
      "related": [
        "hf-exposure-c",
        "hf-terms-c"
      ]
    },
    {
      "id": "hf-trend-c",
      "title": "Xu hướng và whipsaw|Trend following and whipsaw",
      "preview": "Quy tắc theo xu hướng có thể hưởng xu hướng dài nhưng lỗ khi đảo chiều liên tục; không mọi managed futures giống nhau.|Trend rules may benefit from persistence but lose in repeated reversals; managed-futures programs differ.",
      "text": "Quy tắc theo xu hướng có thể hưởng xu hướng dài nhưng lỗ khi đảo chiều liên tục; không mọi managed futures giống nhau.|Trend rules may benefit from persistence but lose in repeated reversals; managed-futures programs differ.",
      "example": "Giá đổi hướng nhanh tạo nhiều giao dịch thua nhỏ.|Rapid reversals can produce repeated small losing trades.",
      "aliases": [
        "managed futures",
        "trend following",
        "whipsaw"
      ],
      "related": [
        "hf-strategy-c"
      ]
    },
    {
      "id": "hf-vehicle-c",
      "title": "Multi-strategy và quỹ của các quỹ|Multi-strategy and funds-of-funds",
      "preview": "Phân bổ nội bộ một tổ chức khác chọn nhiều quỹ; phải xét phí, kiểm soát, tài trợ và trùng vị thế.|Internal allocation within one organization differs from selecting funds; inspect fees, control, financing and overlap.",
      "text": "Phân bổ nội bộ một tổ chức khác chọn nhiều quỹ; phải xét phí, kiểm soát, tài trợ và trùng vị thế.|Internal allocation within one organization differs from selecting funds; inspect fees, control, financing and overlap.",
      "example": "Nhiều tên nhà quản lý vẫn có thể cùng short một cổ phiếu.|Several managers may short the same stock.",
      "aliases": [
        "multi-strategy fund",
        "hedge fund of funds"
      ],
      "related": [
        "hf-terms-c",
        "hf-factor-c"
      ]
    },
    {
      "id": "hf-terms-c",
      "title": "Quyền rút, gate và side pocket|Redemptions, gates and side pockets",
      "preview": "Quyền rút theo hợp đồng có thể hẹp hơn thanh khoản tài sản; lịch NAV không bảo đảm ngày nhận tiền.|Contractual redemption can be tighter than asset liquidity; NAV dates do not guarantee payment dates.",
      "text": "Quyền rút theo hợp đồng có thể hẹp hơn thanh khoản tài sản; lịch NAV không bảo đảm ngày nhận tiền.|Contractual redemption can be tighter than asset liquidity; NAV dates do not guarantee payment dates.",
      "example": "Cổ phiếu thanh khoản vẫn có thể nằm trong quỹ khóa vốn.|Liquid stocks can sit inside a locked fund.",
      "aliases": [
        "hedge fund gate",
        "hedge fund side pocket"
      ],
      "related": [
        "hf-rv-c"
      ]
    },
    {
      "id": "hf-tail-c",
      "title": "Rủi ro đuôi và định giá chậm|Tail risk and stale marks",
      "preview": "Lãi đều không loại lỗ lớn hiếm; độ lệch chuẩn và giá chậm có thể che đuôi, thanh khoản và đòn bẩy.|Smooth gains do not remove rare severe losses; volatility and stale marks can obscure tails, liquidity and leverage.",
      "text": "Lãi đều không loại lỗ lớn hiếm; độ lệch chuẩn và giá chậm có thể che đuôi, thanh khoản và đòn bẩy.|Smooth gains do not remove rare severe losses; volatility and stale marks can obscure tails, liquidity and leverage.",
      "example": "Bán quyền chọn có thể thu phí nhỏ trước một lỗ nhảy giá lớn.|Short options can collect premiums before a large jump loss.",
      "aliases": [
        "hedge fund tail risk"
      ],
      "related": [
        "hf-cv-c",
        "hf-sharpe-c"
      ]
    },
    {
      "id": "hf-cv-c",
      "title": "CV: rủi ro trên lợi nhuận trung bình|CV: risk per mean return",
      "preview": "CV bằng độ lệch chuẩn chia trung bình; cùng trung bình dương thì thấp hơn là ít biến động hơn|CV is volatility over mean; with the same positive mean lower means less volatility",
      "text": "CV bằng độ lệch chuẩn chia trung bình; cùng trung bình dương thì thấp hơn là ít biến động hơn. Gần 0 hoặc âm cần diễn giải khác.|CV is volatility over mean; with the same positive mean lower means less volatility. Near-zero or negative means require different interpretation.",
      "example": "Trung bình 8%, độ lệch chuẩn 16% cho CV 2.|Mean 8% and volatility 16% give CV 2.",
      "aliases": [
        "hedge fund coefficient of variation"
      ],
      "related": [
        "hf-sharpe-c"
      ]
    },
    {
      "id": "hf-sharpe-c",
      "title": "Sharpe và giới hạn dữ liệu|Sharpe and data limitations",
      "preview": "Sharpe dùng lợi nhuận vượt phi rủi ro trên độ lệch chuẩn cùng kỳ; không tự điều chỉnh mọi rủi ro hay sai lệch mẫu.|Sharpe uses excess return over volatility for matching periods; it does not adjust every risk or sample bias.",
      "text": "Sharpe dùng lợi nhuận vượt phi rủi ro trên độ lệch chuẩn cùng kỳ; không tự điều chỉnh mọi rủi ro hay sai lệch mẫu.|Sharpe uses excess return over volatility for matching periods; it does not adjust every risk or sample bias.",
      "example": "Mean 10%, rf 2%, vol 8% cho Sharpe 1.|Mean 10%, risk-free 2%, volatility 8% give Sharpe 1.",
      "aliases": [
        "hedge fund Sharpe",
        "backfill bias",
        "survivorship bias"
      ],
      "related": [
        "hf-tail-c",
        "hf-cv-c"
      ]
    }
  ],
  "formulas": [
    {
      "id": "hf-gross",
      "name": "Gross exposure trên NAV|Gross exposure over NAV",
      "eq": "G=frac(L+S;NAV)",
      "vars": "L là giá trị long, S là độ lớn short dương, NAV>0; cùng ngày/đồng tiền, ví dụ chỉ cổ phiếu tiền mặt, chưa điều chỉnh phái sinh.|L is long value, S positive short magnitude and NAV positive; same date/currency, cash equities only with no derivative adjustment.",
      "example": "L 120, S 80, NAV 100 cho 200%.|L 120, S 80 and NAV 100 give 200%.",
      "trap": "Phái sinh cần notional và độ nhạy thích hợp; không dùng giá trị sổ đơn giản.|Derivatives need appropriate notional and sensitivity, not simple book value."
    },
    {
      "id": "hf-net",
      "name": "Net exposure trên NAV|Net exposure over NAV",
      "eq": "N=frac(L−S;NAV)",
      "vars": "L long, S độ lớn short dương, NAV>0, cùng cơ sở như gross; kết quả dạng thập phân.|L is long value, S positive short magnitude and NAV positive, on the gross-exposure basis; output is decimal.",
      "example": "120−80 trên 100 cho 40%.|120−80 over 100 gives 40%.",
      "trap": "Net 0 chưa là beta 0 hoặc không rủi ro.|Net zero is not zero beta or no risk."
    },
    {
      "id": "hf-beta",
      "name": "Beta long/short trong mô hình đơn giản|Simple long/short portfolio beta",
      "eq": "β_p=frac(L×β_L−S×β_S;NAV)",
      "vars": "β_L và β_S là beta ước lượng cùng chuẩn/kỳ; NAV>0; không vị thế khác và giả định mô hình tuyến tính phù hợp.|β_L and β_S are estimated against the same benchmark/horizon; positive NAV, no other positions and an appropriate linear model.",
      "example": "L 100 beta 1,5; S 100 beta 0,5; NAV 100 cho beta 1.|L 100 beta 1.5, S 100 beta 0.5 and NAV 100 give beta 1.",
      "trap": "Beta thay đổi và không bao phủ basis, volatility, tail hay thanh khoản.|Beta changes and does not cover basis, volatility, tail or liquidity risk."
    },
    {
      "id": "hf-short-pnl",
      "name": "Lãi/lỗ short cổ phiếu sau chi được cho|Short-equity P&L after stipulated costs",
      "eq": "PL=q×(P_sell−P_cover)−Borrow−Div−Funding",
      "vars": "q là cổ phiếu short; P giá; Borrow, Div, Funding là chi tiền vay, bù cổ tức và tài trợ cả kỳ; không khoản khác, cùng tiền.|q is shorted shares, P prices and Borrow/Div/Funding are period cash borrow, dividend-compensation and financing costs; no other flows, one currency.",
      "example": "100 cổ bán 50 mua 65, các chi 0 cho−1.500.|100 shares sold 50/covered 65 with zero other costs give−1,500.",
      "trap": "Thực tế tiền bán có thể bị giữ; đây PL không phải tiền rút được.|Sale cash may be restricted; this is P&L rather than withdrawable proceeds."
    },
    {
      "id": "hf-cv",
      "name": "CV với trung bình dương|CV for a positive mean",
      "eq": "CV=frac(σ;μ)",
      "vars": "σ là độ lệch chuẩn, μ>0 trung bình cùng kỳ và dạng đơn vị; không dùng quy tắc xếp hạng này cho μ gần 0 hoặc âm.|σ is volatility and μ a positive mean for matching periods/units; do not apply the ordinary ranking to near-zero or negative means.",
      "example": "Vol 16%, mean 8% cho CV 2.|Volatility 16% and mean 8% give CV 2.",
      "trap": "Cùng mean dương, thấp hơn nghĩa ít risk/return; không diễn giải ngược đính chính.|At the same positive mean lower means less risk per return; do not reverse the correction."
    },
    {
      "id": "hf-sharpe",
      "name": "Sharpe cùng kỳ|Same-period Sharpe ratio",
      "eq": "Sharpe=frac(μ−r_f;σ)",
      "vars": "μ trung bình lợi nhuận, r_f phi rủi ro, σ>0 độ lệch chuẩn, cùng kỳ, đơn vị và cơ sở phí; không tự annualize.|μ is mean return, r_f risk-free rate and σ positive volatility on matching periods, units and fee bases; not automatically annualized.",
      "example": "Mean 10%, rf 2%, vol 8% cho 1.|Mean 10%, risk-free 2% and vol 8% give 1.",
      "trap": "Không phản ánh đầy đủ skew, tail, stale marks hoặc khóa vốn.|It does not fully reflect skew, tails, stale marks or lockups."
    },
    {
      "id": "hf-net-return",
      "name": "Lợi nhuận ròng khi phí đã xác định|Net return after specified fees",
      "eq": "R_net=frac(V_gross−MF−IF;V_0)−1",
      "vars": "V_0>0 đầu kỳ, V_gross cuối trước phí, MF/IF số tiền đã tính đúng hợp đồng; không phí khác, góp/rút hoặc phân phối.|V_0 is positive opening value, V_gross ending pre-fee value and MF/IF correctly calculated cash fees; no other fees or external flows/distributions.",
      "example": "100→120, MF 2,4, IF 3,52 cho 14,08%.|Opening 100, gross 120, MF 2.4 and IF 3.52 give 14.08%.",
      "trap": "Đây không tự xác định fee base hoặc hurdle; cần tính phí trước.|This does not determine fee bases or hurdles; calculate those first."
    }
  ],
  "examples": [
    {
      "id": "hf-case-exposure",
      "los": [
        1,
        3
      ],
      "title": "Tình huống · Dollar-neutral còn beta|Case · Dollar-neutral with remaining beta",
      "facts": "NAV 100; long 100 beta 1,5, short 100 theo độ lớn beta 0,5; cùng chuẩn/kỳ, không vị thế khác. Bỏ phí để minh họa mô hình tuyến tính.|NAV 100, long 100 beta 1.5 and absolute short 100 beta 0.5 against one benchmark/horizon, no other positions; ignore costs for a linear illustration.",
      "answer": "Gross 200%, net 0%, beta ước lượng 1. Thị trường tăng 10% tạo thành phần thị trường dự báo khoảng+10% NAV theo mô hình, chưa gồm alpha và thay beta. Không gọi net 0 là không rủi ro.|Gross 200%, net 0%, estimated beta 1. A 10% benchmark rise implies about+10% NAV market component under this model before alpha and changing betas. Zero net is not no risk."
    },
    {
      "id": "hf-case-event",
      "los": [
        1,
        3
      ],
      "title": "Tình huống · Chênh 5 nhưng kỳ vọng lỗ|Case · Spread 5 with a negative expected profit",
      "facts": "Mua mục tiêu 95; cuối kỳ cùng ngày thành công nhận 100 xác suất 80%, hủy còn 70 xác suất 20%; không phân phối, phí, tài trợ hay chiết khấu.|Buy target 95; on the same final date success pays 100 with 80% probability, failure 70 with 20%, no distributions, costs, financing or discounting.",
      "answer": "Giá trị kỳ vọng 94, lời tiền kỳ vọng−1, expected holding return khoảng−1,052632%. Đây xác suất giả định, không giá trị hợp lý chắc chắn; cần rủi ro hủy và thời gian.|Expected terminal value 94, expected cash profit−1 and expected holding return≈−1.052632%. Assumed probabilities do not establish an assured fair value; analyze break risk and timing."
    },
    {
      "id": "hf-case-fees",
      "los": [
        2,
        3
      ],
      "title": "Tình huống · Kết quả ròng sau phí|Case · Net performance after fees",
      "facts": "Đầu 100, cuối gộp 120; MF 2% cuối gộp; IF 20% lợi nhuận sau MF, không hurdle/HWM hoặc dòng khác. Hợp đồng đã ghi rõ.|Opening 100, gross ending 120, MF 2% of gross ending, IF 20% of post-MF profit, no other hurdle/HWM or flows. These terms are explicit.",
      "answer": "MF 2,4; IF 3,52; NAV ròng 114,08 và return 14,08%. Không trừ 22% khỏi 20% gộp hoặc thay cơ sở MF.|MF 2.4, IF 3.52, net NAV 114.08 and return 14.08%. Do not subtract 22% from the 20% gross return or change the management base."
    },
    {
      "id": "hf-case-liquidity",
      "los": [
        2
      ],
      "title": "Tình huống · Tài sản thanh khoản nhưng chưa được rút|Case · Liquid holdings with restricted redemption",
      "facts": "Quỹ giữ cổ phiếu niêm yết nhưng hợp đồng khóa vốn 12 tháng, báo trước 60 ngày và có gate. Bạn cần tiền sau 30 ngày; manager nói NAV tính hằng tháng nên có thể rút.|A listed-equity fund has a 12-month lockup,60-day notice and a gate. Cash is needed in 30 days; the manager points to monthly NAV.",
      "answer": "NAV không thay quyền rút. Cần đọc thời điểm bắt đầu khóa, ngày giao dịch và gate, không cam kết nhận trong 30 ngày. Nếu lịch chi bắt buộc không khớp thì phương tiện chưa phù hợp dù chiến lược tốt.|NAV does not override withdrawal rights. Read lockup dates, dealing and gates rather than promise 30-day cash. Required spending can make the vehicle unsuitable despite a good strategy."
    },
    {
      "id": "hf-case-cv",
      "los": [
        3
      ],
      "title": "Tình huống · Không đảo chiều CV|Case · Do not reverse CV ranking",
      "facts": "A và B có mean dương 8% cùng kỳ/cơ sở; vol A 8%, B 16%. C có mean−1%, vol 4%. Manager chọn B vì CV cao hơn và xếp C tốt nhất vì CV âm.|A/B share positive mean 8% on one period/basis; vol A 8%, B 16%. C has mean−1% and vol 4%. A manager favors higher CV and treats C’s negative CV as best.",
      "answer": "CV A 1, B 2; cùng mean dương, A ít biến động hơn. CV C−4 không dùng để xếp C vượt A/B theo quy tắc thông thường. Đây nội dung đã căn chỉnh đính chính; bổ sung tail, phí và chất lượng dữ liệu.|CV A 1/B 2; with equal positive mean A has less volatility. C’s CV−4 does not make it superior under ordinary ranking. This follows the correction; add tail, fee and data-quality assessment."
    },
    {
      "id": "hf-case-tail",
      "los": [
        1,
        2,
        3
      ],
      "title": "Tình huống · Nhiều tháng lời nhỏ che một cú lỗ|Case · Small gains can hide a large loss",
      "facts": "Giả lập vốn 100, không góp/rút: chín tháng mỗi tháng+1%, tháng 10−20%; không phí khác. Báo cáo chỉ nêu “chín tháng thắng trong mười tháng”.|Fictional capital 100, no flows: nine months+1% each, month 10−20%, no other costs. The report emphasizes nine winning months out of ten.",
      "answer": "Vốn cuối khoảng 87,494822, tổng return−12,505178%, không+9%−20% đơn giản. Tần suất thắng không thay mức lỗ, đường tiền và stress; hỏi rủi ro đuôi thực của chiến lược.|Ending capital≈87.494822, return≈−12.505178%, not simply+9%−20%. Win frequency does not replace loss magnitude, cash paths and stress; investigate strategy tail exposure."
    }
  ],
  "questions": [
    {
      "id": "hf-q01",
      "los": 1,
      "question": "Tên hedge fund có bảo đảm đã hedge hoặc lời mọi thị trường không?|Does the hedge-fund label guarantee hedging or profits in every market?",
      "options": [
        "Không; phải đọc chiến lược và vị thế|No; inspect strategy and positions",
        "Có luôn|Always",
        "Có nếu dùng phái sinh|Yes with derivatives"
      ],
      "correct": 0,
      "explanation": "Mục tiêu không là bảo đảm.|An objective is not a guarantee.",
      "type": "application"
    },
    {
      "id": "hf-q02",
      "los": 1,
      "question": "Long 120, short theo độ lớn 80, NAV 100, chỉ cổ phiếu tiền mặt. Gross phần trăm?|Long 120, absolute short 80, NAV 100, cash equities only. Gross exposure percent?",
      "options": [
        "200|200",
        "40|40",
        "80|80"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Cộng độ lớn hai phía rồi chia NAV.|Numerical enrichment for the module outcomes. Sum the magnitudes and divide by NAV.",
      "type": "numerical"
    },
    {
      "id": "hf-q03",
      "los": 1,
      "question": "Long 120, short theo độ lớn 80, NAV 100. Net exposure phần trăm?|Long 120, absolute short 80, NAV 100. Net exposure percent?",
      "options": [
        "40|40",
        "200|200",
        "−40|−40"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Long trừ short trên NAV.|Numerical enrichment for the module outcomes. Long less short over NAV.",
      "type": "numerical"
    },
    {
      "id": "hf-q04",
      "los": 1,
      "question": "Long 100 beta 1,5, short 100 beta 0,5, NAV 100, cùng chuẩn/kỳ, không vị thế khác. Beta danh mục?|Long 100 beta 1.5, short 100 beta 0.5, NAV 100, matching benchmark/horizon, no other positions. Portfolio beta?",
      "options": [
        "1|1",
        "0|0",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Độ nhạy 1,5 trừ 0,5 bằng 1.|Numerical enrichment for the module outcomes. Sensitivity 1.5 less 0.5 equals 1.",
      "type": "numerical"
    },
    {
      "id": "hf-q05",
      "los": 1,
      "question": "Dollar-neutral có tự là beta-neutral không?|Is dollar-neutral automatically beta-neutral?",
      "options": [
        "Không; beta hai phía có thể khác|No; the two sides can have different betas",
        "Luôn có|Always",
        "Có nếu gross thấp|Yes with low gross"
      ],
      "correct": 0,
      "explanation": "Cần ước lượng độ nhạy theo mô hình.|Estimate sensitivities under a model.",
      "type": "application"
    },
    {
      "id": "hf-q06",
      "los": 1,
      "question": "Short 100 cổ giá 50, mua lại 65, mọi chi phụ bằng 0. PL?|Short 100 shares at 50, cover 65, zero other costs. P&L?",
      "options": [
        "−1500|−1500",
        "1500|1500",
        "−15|−15"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Short lỗ khi giá tăng; lượng 100 nhân−15.|Numerical enrichment for the module outcomes. A short loses on a price rise:100 times−15.",
      "type": "numerical"
    },
    {
      "id": "hf-q07",
      "los": 1,
      "question": "Short cổ phiếu có những dòng tiền/ràng buộc nào?|Which cash flows or constraints can accompany a stock short?",
      "options": [
        "Phí mượn, bù cổ tức, recall, collateral và buy-in|Borrow fees, dividend compensation, recalls, collateral and buy-ins",
        "Chỉ giá mua lại|Only cover price",
        "Lỗ tối đa luôn bằng tiền bán|Loss is always capped at sale proceeds"
      ],
      "correct": 0,
      "explanation": "Giá cổ phiếu tăng không có trần lý thuyết.|A stock price has no theoretical upper bound.",
      "type": "application"
    },
    {
      "id": "hf-q08",
      "los": 1,
      "question": "Chiến lược relative value hội tụ cuối kỳ có chắc sống qua margin trước đó không?|Does eventual relative-value convergence guarantee survival of interim margin calls?",
      "options": [
        "Không; có thể phải đóng trước|No; forced early liquidation can occur",
        "Luôn sống|Always",
        "Có nếu gọi arbitrage|Yes if called arbitrage"
      ],
      "correct": 0,
      "explanation": "Tài trợ và thời điểm tiền là rủi ro riêng.|Funding and cash timing are separate risks.",
      "type": "application"
    },
    {
      "id": "hf-q09",
      "los": 2,
      "question": "NAV tính hằng tháng có bảo đảm rút tiền hằng tháng không?|Does monthly NAV guarantee monthly withdrawals?",
      "options": [
        "Không; hợp đồng rút quyết định|No; contractual withdrawal rights govern",
        "Có luôn|Always",
        "Có nếu giữ cổ phiếu|Yes with equity holdings"
      ],
      "correct": 0,
      "explanation": "Định giá khác quyền rút.|Valuation differs from redemption rights.",
      "type": "application"
    },
    {
      "id": "hf-q10",
      "los": 2,
      "question": "Multi-strategy và fund-of-funds có phải cùng cơ cấu không?|Are multi-strategy and funds-of-funds identical structures?",
      "options": [
        "Không; phân bổ trong tổ chức khác đầu tư nhiều quỹ|No; internal allocation differs from investing in funds",
        "Có luôn|Always",
        "Có nếu nhiều manager|Yes with several managers"
      ],
      "correct": 0,
      "explanation": "Cần xét kiểm soát, phí, tài trợ và overlap.|Inspect control, fees, funding and overlap.",
      "type": "application"
    },
    {
      "id": "hf-q11",
      "los": 2,
      "question": "Tài khoản quản lý riêng có tự xóa rủi ro và mọi phí không?|Does a separate account eliminate risk and all fees?",
      "options": [
        "Không; có thể tùy chỉnh nhưng còn rủi ro thực|No; customization does not remove economic risk",
        "Có luôn|Always",
        "Có vì thấy vị thế|Yes with position visibility"
      ],
      "correct": 0,
      "explanation": "Minh bạch giúp nhưng không là bảo hiểm.|Transparency helps without insuring outcomes.",
      "type": "application"
    },
    {
      "id": "hf-q12",
      "los": 2,
      "question": "Side letter nên kiểm tra vì sao?|Why review side letters?",
      "options": [
        "Có thể thay quyền một số nhà đầu tư và ảnh hưởng bên khác|They can alter some investors’ rights and affect others",
        "Chỉ đổi màu báo cáo|Only report colors change",
        "Luôn cho mọi người rút ngay|They always grant immediate withdrawals"
      ],
      "correct": 0,
      "explanation": "Quyền khác nhau có thể tác động thanh khoản/xung đột.|Different rights can affect liquidity and conflicts.",
      "type": "application"
    },
    {
      "id": "hf-q13",
      "los": 2,
      "question": "Đầu 100, cuối gộp 120, MF 2,4, IF 3,52 đã tính đúng, không dòng/phí khác. Net return phần trăm?|Opening 100, gross ending 120, correctly computed MF 2.4/IF 3.52, no other flows/fees. Net return percent?",
      "options": [
        "14,08|14.08",
        "20|20",
        "−2|−2"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Cuối ròng 114,08.|Numerical enrichment for the module outcomes. Net ending value is 114.08.",
      "type": "numerical"
    },
    {
      "id": "hf-q14",
      "los": 2,
      "question": "Hai lớp quỹ có thể có cùng phí cơ sở để cộng tỷ lệ tùy ý không?|Can two fund layers always be treated as the same fee base?",
      "options": [
        "Không; cần tính từng cơ sở và thứ tự|No; calculate each base and order",
        "Có luôn|Always",
        "Có nếu cùng tỷ lệ|Yes with equal rates"
      ],
      "correct": 0,
      "explanation": "Không cộng tỷ lệ khác cơ sở rồi áp tùy ý.|Do not combine rates with different bases indiscriminately.",
      "type": "application"
    },
    {
      "id": "hf-q15",
      "los": 2,
      "question": "Administrator, auditor và custodian có bảo đảm không gian lận hay lỗ không?|Do administrators, auditors and custodians guarantee no fraud or losses?",
      "options": [
        "Không; phạm vi khác nhau và cần kiểm soát|No; their scopes differ and controls remain necessary",
        "Có nếu đủ ba|Yes if all three exist",
        "Có nếu nổi tiếng|Yes if famous"
      ],
      "correct": 0,
      "explanation": "Tên nhà cung cấp không thay kiểm soát quyền và đối chiếu.|Provider names do not replace authority checks and reconciliation.",
      "type": "application"
    },
    {
      "id": "hf-q16",
      "los": 2,
      "question": "HWM có xóa phí quản lý trong mọi năm lỗ không?|Does an HWM eliminate management fees in every loss year?",
      "options": [
        "Không; đọc cơ sở và hợp đồng phí|No; read fee terms and bases",
        "Luôn có|Always",
        "Có nếu IF bằng 0|Yes whenever incentive fees are zero"
      ],
      "correct": 0,
      "explanation": "HWM và phí quản lý là cơ chế khác.|HWM and management fees are different mechanisms.",
      "type": "application"
    },
    {
      "id": "hf-q17",
      "los": 3,
      "question": "Managed futures có tự luôn bảo vệ khủng hoảng không?|Does managed futures automatically protect every crisis?",
      "options": [
        "Không; phụ thuộc quy tắc, thị trường và đường giá|No; rules, markets and price paths matter",
        "Có luôn|Always",
        "Có vì dùng futures|Yes because futures are used"
      ],
      "correct": 0,
      "explanation": "Xu hướng và whipsaw tạo kết quả khác nhau.|Trends and whipsaws have different outcomes.",
      "type": "application"
    },
    {
      "id": "hf-q18",
      "los": 3,
      "question": "Mua 95; cùng cuối kỳ nhận 100 với 80% hoặc 70 với 20%, không dòng khác. Giá trị kỳ vọng cuối?|Buy 95; at one final date receive 100 with 80% or 70 with 20%, no other flows. Expected terminal value?",
      "options": [
        "94|94",
        "100|100",
        "95|95"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 0,8 nhân 100 cộng 0,2 nhân 70.|Numerical enrichment for the module outcomes. 0.8 times 100 plus 0.2 times 70.",
      "type": "numerical"
    },
    {
      "id": "hf-q19",
      "los": 3,
      "question": "Cùng mean dương, CV cao hơn có là ít rủi ro hơn không?|At the same positive mean, does higher CV mean less risk?",
      "options": [
        "Không; CV thấp hơn mới ít volatility/return|No; lower CV means less volatility per return",
        "Có theo đính chính|Yes under the correction",
        "Luôn chọn CV cao|Always choose high CV"
      ],
      "correct": 0,
      "explanation": "Không đảo chiều nội dung đính chính.|Do not reverse the correction.",
      "type": "application"
    },
    {
      "id": "hf-q20",
      "los": 3,
      "question": "Mean 8%, vol 16% cùng kỳ. CV?|Mean 8% and volatility 16% on the same horizon. CV?",
      "options": [
        "2|2",
        "0,5|0.5",
        "8|8"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 16 chia 8 bằng 2.|Numerical enrichment for the module outcomes. 16 divided by 8 is 2.",
      "type": "numerical"
    },
    {
      "id": "hf-q21",
      "los": 3,
      "question": "Mean 10%, rf 2%, vol 8%, cùng kỳ và cơ sở. Sharpe?|Mean 10%, risk-free 2%, volatility 8%, matching period/basis. Sharpe?",
      "options": [
        "1|1",
        "1,25|1.25",
        "4|4"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Phần vượt 8% chia vol 8%.|Numerical enrichment for the module outcomes. Excess return 8% over volatility 8%.",
      "type": "numerical"
    },
    {
      "id": "hf-q22",
      "los": 3,
      "question": "Mean âm hoặc gần 0 có nên dùng CV như xếp hạng dương thông thường không?|Should CV with a negative or near-zero mean be ranked like ordinary positive means?",
      "options": [
        "Không; mất ý nghĩa hoặc bất ổn theo cách so đó|No; that comparison becomes misleading or unstable",
        "Có, âm nhất tốt nhất|Yes; most negative is best",
        "Có vì không cần mean|Yes; mean is irrelevant"
      ],
      "correct": 0,
      "explanation": "Dấu và mẫu số quyết định cách diễn giải.|Sign and denominator govern interpretation.",
      "type": "application"
    },
    {
      "id": "hf-q23",
      "los": 3,
      "question": "Bỏ quỹ đã thất bại khỏi dữ liệu gây sai lệch gì?|What bias can omitting failed funds create?",
      "options": [
        "Sai lệch sống sót|Survivorship bias",
        "Chỉ beta thị trường|Only market beta",
        "Không thể gây bias|No possible bias"
      ],
      "correct": 0,
      "explanation": "Khác với thêm lịch sử được chọn khi vào cơ sở dữ liệu.|This differs from selected history added upon database entry.",
      "type": "application"
    },
    {
      "id": "hf-q24",
      "los": 3,
      "question": "Nhiều manager có chắc đa dạng nếu cùng vị thế đông người không?|Do multiple managers guarantee diversification with crowded shared positions?",
      "options": [
        "Không; cần look-through và stress thanh khoản|No; look-through and liquidity stress are needed",
        "Có nếu khác tên|Yes with different names",
        "Có nếu mỗi quỹ 20 vị thế|Yes with 20 positions each"
      ],
      "correct": 0,
      "explanation": "Đếm quỹ không thay phân tích yếu tố và vị thế chung.|Counting funds cannot replace factor and position analysis.",
      "type": "application"
    }
  ],
  "losLinks": [
    [
      [
        "hf-strategy-c",
        "hf-exposure-c",
        "hf-factor-c",
        "hf-short-c",
        "hf-event-c",
        "hf-rv-c",
        "hf-trend-c"
      ],
      [
        "hf-gross",
        "hf-net",
        "hf-beta",
        "hf-short-pnl"
      ]
    ],
    [
      [
        "hf-vehicle-c",
        "hf-terms-c",
        "hf-rv-c"
      ],
      [
        "hf-net-return"
      ]
    ],
    [
      [
        "hf-tail-c",
        "hf-cv-c",
        "hf-sharpe-c",
        "hf-factor-c"
      ],
      [
        "hf-beta",
        "hf-cv",
        "hf-sharpe",
        "hf-net-return"
      ]
    ]
  ],
  "recall": "Vì sao net thấp, nhiều tháng thắng và Sharpe cao vẫn chưa đủ để chọn hedge fund?|Why are low net exposure, frequent wins and a high Sharpe insufficient to select a hedge fund?",
  "recallAnswer": "Chúng có thể bỏ sót beta, gross leverage, đuôi, stale marks, thanh khoản, phí và quyền rút. Chọn vai trò danh mục, xem vị thế cùng lịch tiền và điều khoản. CV cùng mean dương phải diễn giải thấp hơn là ít biến động hơn.|They can omit beta, gross leverage, tails, stale marks, liquidity, fees and withdrawal rights. Choose the portfolio role and inspect positions, cash and terms. At equal positive mean, interpret lower CV as less volatility."
});})();
