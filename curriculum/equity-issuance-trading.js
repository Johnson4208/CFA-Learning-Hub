/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-issuance-trading",
  "batch": 40,
  "pdfPage": 15,
  "moduleTitle": "Equity Issuance and Trading",
  "title": "Phát hành, giao dịch, thanh khoản và chỉ số|Equity Issuance and Trading",
  "lead": "Phân biệt tiền đi vào công ty với tiền chuyển giữa nhà đầu tư; sau đó đọc cơ chế khớp lệnh và mức rủi ro của việc thực hiện một lệnh lớn.|Distinguish company funding from investor transfers, then analyze execution mechanisms and the risk of implementing a large order.",
  "refs": [
    [
      "SEC · Stocks",
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"
    ],
    [
      "SEC · Executing an order",
      "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order"
    ],
    [
      "CFA · Security Market Indexes (2026 reference)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/security-market-indexes"
    ]
  ],
  "outcomes": [
    "Giải thích chức năng của phát hành sơ cấp và giao dịch thứ cấp.|Explain primary issuance and secondary market functions.",
    "So sánh giao dịch trên sở, ngoài sở và qua mạng lưới OTC.|Compare exchange, off-exchange and OTC trading.",
    "Đo lường thanh khoản bằng float, ADV và các chỉ báo thực hiện lệnh.|Measure liquidity through float, ADV and execution indicators.",
    "Phân biệt cách xây dựng và diễn giải chỉ số cổ phiếu.|Distinguish equity index construction and interpretation."
  ],
  "losLinks": [
    [
      [
        "et-primary",
        "et-secondary"
      ],
      [
        "et-proceeds"
      ]
    ],
    [
      [
        "et-venue",
        "et-limit",
        "et-market"
      ],
      [
        "et-spread"
      ]
    ],
    [
      [
        "et-float",
        "et-adv",
        "et-impact"
      ],
      [
        "et-free-float",
        "et-adv-formula",
        "et-days"
      ]
    ],
    [
      [
        "et-index"
      ],
      [
        "et-index-return"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "et-funding",
      "title": "1. Gọi vốn và chuyển nhượng là hai dòng tiền|1. Funding and ownership transfers",
      "text": "Thị trường sơ cấp phân phối chứng khoán mới; tiền ròng thường đến tổ chức phát hành sau chi phí. Thị trường thứ cấp cho phép người nắm bán quyền đã có; công ty không tự nhận giá trị lệnh bán. Một IPO có thể gồm phần phát hành mới và phần cổ đông cũ bán. Underwriting chuyển một số rủi ro phân phối theo hợp đồng nhưng không bảo đảm giá tăng sau niêm yết. Thị trường thứ cấp hỗ trợ thanh khoản và khám phá giá, nhờ đó có thể hỗ trợ khả năng gọi vốn tương lai mà không phải mọi giao dịch đều tài trợ trực tiếp.|Primary markets distribute new securities, with net proceeds ordinarily reaching the issuer after costs. Secondary markets transfer existing claims; the company does not automatically receive the trade value. An IPO may include both newly issued and selling-holder shares. Underwriting reallocates distribution risk under contract without guaranteeing aftermarket appreciation. Secondary liquidity and price discovery can support future financing even though individual trades do not directly fund the firm."
    },
    {
      "los": [
        2
      ],
      "id": "et-venue-section",
      "title": "2. Nơi giao dịch khác loại chứng khoán|2. Trading venue differs from security type",
      "text": "Sở giao dịch có quy tắc tiếp nhận và khớp lệnh riêng; ngoài sở có thể là hệ thống giao dịch thay thế, nội bộ hóa lệnh hoặc giao dịch thỏa thuận với dealer, tùy thị trường. OTC mô tả cơ chế giao dịch qua mạng đối tác thay vì một sở tập trung trong cách dùng đang xét. Cổ phiếu niêm yết có thể được thực hiện ngoài sở, nên off-exchange không đồng nghĩa unlisted. So minh bạch trước và sau giao dịch, đối tác, cách tìm giá và khả năng thực hiện lệnh, không xếp mọi venue vào một thang chất lượng duy nhất.|Exchanges have admission and matching rules. Off-exchange trading may include alternative systems, internalized orders or dealer negotiation depending on the market. OTC here describes counterparty-network trading rather than a centralized exchange. Listed shares can execute away from an exchange, so off-exchange does not mean unlisted. Compare pre- and post-trade transparency, counterparties, price formation and execution rather than assign every venue one universal quality ranking."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "et-orders",
      "title": "3. Market order, limit order và chi phí thực hiện|3. Market orders, limit orders and execution cost",
      "text": "Lệnh thị trường ưu tiên khớp sớm nhưng giá không được bảo đảm, nhất là sổ lệnh mỏng hoặc biến động mạnh. Lệnh giới hạn đặt giá tệ nhất chấp nhận, nhưng có rủi ro không khớp hoặc chỉ khớp một phần. Bid là giá mua tốt nhất hiện có, ask là giá bán tốt nhất; mua ngay thường chạm ask, bán ngay chạm bid trong mô hình đơn giản. Spread hẹp cho lượng nhỏ không nói hết chi phí lệnh lớn; cần xem độ sâu và tác động giá khi đi qua nhiều mức.|A market order prioritizes prompt execution without guaranteeing price, particularly in thin or volatile books. A limit order bounds acceptable price but risks nonexecution or partial execution. Bid is the best displayed buying price and ask the best selling price; immediate buys commonly hit the ask and sells the bid in a simple setting. A narrow small-size spread does not establish low cost for a large order; depth and price impact matter."
    },
    {
      "los": [
        3
      ],
      "id": "et-float-section",
      "title": "4. Free float: lượng có thể lưu thông không phải lượng đang bán|4. Free float is eligible supply, not current selling interest",
      "text": "Cổ phần lưu hành gồm những cổ phần do các nhóm sở hữu nắm giữ theo định nghĩa kế toán và thị trường. Free float loại các khoản nắm bị hạn chế hoặc mang tính chiến lược theo phương pháp chỉ số; định nghĩa nhà cung cấp có thể khác. Float 60 triệu không có nghĩa 60 triệu đang chào bán trong sổ lệnh. Đọc nguồn số cổ phần, ngày cập nhật, hạn chế và quy tắc loại trừ. Float thấp có thể làm giao dịch khó và tập trung quyền kiểm soát, nhưng không đủ một mình để dự báo giá.|Outstanding shares include holdings under the relevant accounting and market definition. Free float excludes restricted or strategic positions under an index methodology, which can vary by provider. A 60-million float does not mean 60 million shares are offered now. Check source, date, restrictions and exclusions. Low float can constrain trading and concentrate control, but alone does not predict future prices."
    },
    {
      "los": [
        3
      ],
      "id": "et-adv-section",
      "title": "5. ADV, tỷ lệ tham gia và ngày thanh lý|5. ADV, participation and liquidation days",
      "text": "ADV là khối lượng giao dịch bình quân một ngày trong một cửa sổ nêu rõ, thường tính theo cổ phần hoặc giá trị tiền. Đừng trộn 20 ngày với 60 ngày hay khối lượng cổ phần với USD. Một vị thế 600 nghìn cổ phần, ADV 200 nghìn, mức tham gia 10% cho khả năng bán giả định 20 nghìn mỗi ngày và 30 ngày. Đây là công cụ lập kế hoạch, không lời hứa: khối lượng có thể giảm, lệnh của bạn làm đổi giá và dữ liệu lịch sử có thể chứa giao dịch bất thường.|ADV is average daily volume over a specified window, in shares or currency. Do not mix 20- and 60-day windows or shares and dollars. A 600,000-share holding against 200,000 ADV and 10% participation implies assumed capacity of 20,000 per day and 30 days. This is a planning model, not a promise: volume can fall, your own orders can move prices and history can include unusual trades."
    },
    {
      "los": [
        4
      ],
      "id": "et-index-section",
      "title": "6. Chỉ số theo giá, vốn hóa và tỷ trọng bằng nhau|6. Price, capitalization and equal weighting",
      "text": "Chỉ số theo giá trao ảnh hưởng lớn hơn cho cổ phiếu có giá mỗi cổ phần cao, không nhất thiết doanh nghiệp lớn hơn. Chỉ số vốn hóa dùng giá nhân số cổ phần; biến thể float-adjusted dùng số cổ phần đủ điều kiện lưu hành. Chỉ số bằng nhau cho mỗi cấu phần trọng số đầu kỳ giống nhau và cần tái cân bằng để duy trì. Cách chọn tập hợp, thêm bớt cấu phần và tái cân bằng tạo khác biệt rủi ro, vòng quay giao dịch và mức tập trung. Không đánh giá chỉ số chỉ bằng tên quốc gia hoặc số công ty.|Price weighting gives more influence to high per-share prices, not necessarily larger businesses. Capitalization weighting uses price times shares, while float-adjusted methods use eligible shares. Equal weighting assigns equal initial constituent weights and requires rebalancing to maintain them. Universe selection, membership changes and rebalancing affect risk, turnover and concentration. A country name or constituent count does not fully describe an index."
    },
    {
      "los": [
        4
      ],
      "id": "et-universe",
      "title": "7. Chỉ số thị trường rộng, ngành và phong cách|7. Broad-market, sector and style indexes",
      "text": "Phạm vi chỉ số trả lời bạn đang đại diện thị trường nào, khác cách tính quyền số. Broad-market nhắm bao phủ rộng; chỉ số quốc gia, khu vực hoặc toàn cầu thay đổi địa lý và rủi ro tiền tệ. Chỉ số ngành gom hoạt động kinh tế; chỉ số quy mô phân nhóm vốn hóa; style như value và growth dùng tiêu chí đặc tính có thể giao nhau và thay đổi qua thời gian. Một chỉ số ngành công nghệ vốn hóa lớn toàn cầu vừa có nhãn địa lý, ngành, quy mô, vừa có phương pháp quyền số. So danh mục với đúng phạm vi để không gọi việc lệch ngành thành thành tích chọn cổ phiếu.|Index scope identifies the represented market, separately from weighting. Broad-market indexes seek wide coverage; national, regional and global universes change geography and currency exposure. Sector indexes group activities, size indexes segment capitalization, and styles such as value and growth use characteristics that can overlap and change over time. A global large-cap technology index combines geography, sector, size and a weighting method. Match benchmark scope so sector allocation is not mistaken for stock-selection skill."
    },
    {
      "los": [
        4
      ],
      "id": "et-divisor",
      "title": "8. Divisor, split và chỉ số tổng lợi suất|8. Divisors, splits and total-return indexes",
      "text": "Chia tách làm giảm giá mỗi cổ phần và tăng số cổ phần mà không tự đổi tổng giá trị. Chỉ số theo giá phải điều chỉnh divisor theo phương pháp để không ghi nhận cú rơi giả tạo do split. Giá trị chỉ số price return phản ánh biến động giá; total return tính cả tái đầu tư phân phối theo phương pháp, gross hay net theo xử lý thuế. So hiệu quả quỹ có tái đầu tư cổ tức với chỉ số giá đơn thuần sẽ tạo chênh lệch dễ hiểu sai thành kỹ năng quản lý.|A split reduces price and increases share count without mechanically changing total value. Price indexes adjust their divisor under the methodology to avoid a false drop. Price-return indexes track prices; total-return indexes include reinvested distributions under stated gross or net tax treatment. Comparing a dividend-reinvesting fund with a price-only benchmark can mislabel distribution effects as manager skill."
    },
    {
      "los": [
        1,
        2,
        3,
        4
      ],
      "id": "et-use",
      "title": "9. Một lệnh mua cần bản kế hoạch thực hiện|9. An order needs an implementation plan",
      "text": "Khi nhận yêu cầu mua 2% công ty, tính lượng cổ phần và phần ADV trước khi gửi lệnh. Kiểm tra venue, spread, độ sâu, sự kiện doanh nghiệp và giới hạn của ủy thác. Đặt mục tiêu thời gian, giá chấp nhận và tỷ lệ tham gia; theo dõi giá thực hiện so với mức tham chiếu đã chọn. Đồng thời đọc chỉ số benchmark để biết vị thế tạo rủi ro chủ động nào. Một luận điểm định giá đúng vẫn có thể cho kết quả thực hiện kém nếu giả định mua bán ngay toàn bộ ở giá cuối.|Before buying 2% of a company, calculate share quantity and its ADV participation. Check venues, spread, depth, corporate actions and mandate constraints. Specify time, acceptable price and participation, then monitor execution against a chosen reference. Read the benchmark to understand active exposure. A sound valuation thesis can still produce poor execution if it assumes the entire order trades immediately at the last price."
    }
  ],
  "concepts": [
    {
      "id": "et-primary",
      "title": "Thị trường sơ cấp|Primary market",
      "preview": "Phân phối chứng khoán mới để huy động vốn.|Distribution of newly issued securities.",
      "text": "Tiền ròng vào công ty khác tổng giá trị chào bán gồm phần cổ đông bán. Tách phần sơ cấp và thứ cấp.|Net issuer proceeds differ from a mixed offering’s total size. Separate primary and secondary portions.",
      "example": "40 cổ phần mới giá 10 tạo 400 trước phí.|40 new shares at 10 generate 400 before fees.",
      "aliases": [
        "thị trường sơ cấp",
        "primary market"
      ],
      "related": []
    },
    {
      "id": "et-secondary",
      "title": "Thị trường thứ cấp|Secondary market",
      "preview": "Giao dịch quyền đã phát hành giữa người nắm giữ.|Trading existing claims between holders.",
      "text": "Hỗ trợ thanh khoản và định giá nhưng thường không cấp tiền trực tiếp cho công ty. Không tăng số cổ phần chỉ vì đổi chủ.|Supports liquidity and price discovery without ordinarily directly funding the issuer. A transfer does not itself increase shares.",
      "example": "Người sáng lập bán 60 cổ phần và nhận tiền.|A founder sells 60 shares and receives proceeds.",
      "aliases": [
        "thị trường thứ cấp",
        "secondary market"
      ],
      "related": []
    },
    {
      "id": "et-venue",
      "title": "Nơi thực hiện lệnh|Execution venue",
      "preview": "Cơ chế hay địa điểm tổ chức việc giao dịch.|The arrangement or location executing trades.",
      "text": "Tính niêm yết và nơi lệnh thực hiện là hai thuộc tính riêng. So chi phí tổng, thông tin và khả năng khớp.|Listing and execution location are separate properties. Compare total cost, transparency and execution.",
      "example": "Cổ phiếu niêm yết có thể khớp ngoài sở theo quy tắc.|Listed shares may execute off-exchange under rules.",
      "aliases": [
        "ngoài sở",
        "off-exchange",
        "execution venue"
      ],
      "related": []
    },
    {
      "id": "et-limit",
      "title": "Lệnh giới hạn|Limit order",
      "preview": "Có ngưỡng giá chấp nhận.|An order with a specified price boundary.",
      "text": "Lệnh mua không trả quá giới hạn nhưng có thể không khớp. Bảo vệ giá không bảo đảm thời gian.|A buy does not pay above its limit but may not execute. Price protection is not time certainty.",
      "example": "Bid 49,90; ask 50,10; mua giới hạn 50 chưa chắc khớp.|With 49.90 bid and 50.10 ask, a buy limit of 50 may not fill.",
      "aliases": [
        "lệnh giới hạn",
        "limit order"
      ],
      "related": []
    },
    {
      "id": "et-market",
      "title": "Lệnh thị trường|Market order",
      "preview": "Ưu tiên giao dịch theo giá đang có.|An order seeking execution at available prices.",
      "text": "Giá thực hiện có thể khác giá cuối và đi qua nhiều mức. Không có bảo đảm giá cuối màn hình.|Execution can differ from the last price and span levels. The screen’s last price is not guaranteed.",
      "example": "Mua lớn có thể ăn hết lượng ask tốt nhất.|A large buy can exhaust the best ask.",
      "aliases": [
        "lệnh thị trường",
        "market order"
      ],
      "related": []
    },
    {
      "id": "et-float",
      "title": "Cổ phần tự do lưu hành|Free float",
      "preview": "Cổ phần đủ điều kiện theo quy tắc loại trừ cụ thể.|Eligible shares under specified exclusions.",
      "text": "Thường loại nắm giữ chiến lược hoặc hạn chế; định nghĩa khác nhau. Không phải số chào bán ngay.|Often excludes strategic or restricted positions; definitions vary. Not immediately offered quantity.",
      "example": "100 triệu lưu hành trừ 40 triệu bị loại cho float 60 triệu.|100 million outstanding less 40 million excluded gives 60 million float.",
      "aliases": [
        "free float",
        "cổ phần tự do lưu hành"
      ],
      "related": []
    },
    {
      "id": "et-adv",
      "title": "Khối lượng bình quân ngày|Average daily volume",
      "preview": "Khối lượng giao dịch trung bình một ngày trong cửa sổ.|Mean daily traded volume over a window.",
      "text": "Cần ghi đơn vị và số ngày quan sát. ADV lịch sử không bảo đảm công suất tương lai.|Specify units and observation days. Historical ADV is not guaranteed future capacity.",
      "example": "Một triệu cổ phần qua năm ngày cho ADV 200 nghìn.|One million shares over five days gives 200,000 ADV.",
      "aliases": [
        "ADV",
        "khối lượng giao dịch bình quân"
      ],
      "related": []
    },
    {
      "id": "et-impact",
      "title": "Tác động giá|Market impact",
      "preview": "Giá dịch chuyển liên quan việc thực hiện lệnh.|Price movement associated with execution.",
      "text": "Lệnh lớn có thể tiêu thụ thanh khoản và làm giá bất lợi. Không chỉ nhìn spread của lượng rất nhỏ.|Large orders can consume liquidity and move prices adversely. Do not focus only on the small-size spread.",
      "example": "Lệnh mua vượt lượng ask đầu tiên phải trả mức cao hơn.|A buy exceeding best-ask size may pay higher levels.",
      "aliases": [
        "tác động giá",
        "market impact"
      ],
      "related": []
    },
    {
      "id": "et-index",
      "title": "Phương pháp chỉ số|Index methodology",
      "preview": "Quy tắc chọn và tính quyền số cấu phần.|Rules for constituent selection and weighting.",
      "text": "Quyền số, divisor, tái cân bằng và phân phối cần nhất quán. Price return khác total return.|Weights, divisor, rebalancing and distributions need consistency. Price return differs from total return.",
      "example": "Vốn hóa 80/20 tạo quyền số 80%/20%.|Capitalizations 80/20 create 80%/20% weights.",
      "aliases": [
        "chỉ số",
        "index methodology"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "et-proceeds",
      "name": "Tiền ròng vào tổ chức phát hành|Net issuer proceeds",
      "eq": "C=N_n×P−F",
      "vars": "C tiền ròng; N_n cổ phần mới; P giá phát hành; F phí do công ty chịu.|C net proceeds; N_n new shares; P issue price; F issuer-borne fees.",
      "example": "40×10−20=380; phần cổ đông cũ bán không cộng vào.|40×10−20=380; selling-holder proceeds are excluded.",
      "trap": "Không trừ phí hai lần hoặc cộng giao dịch thứ cấp.|Avoid double-counting fees or secondary proceeds."
    },
    {
      "id": "et-spread",
      "name": "Spread tương đối theo midpoint|Midpoint relative spread",
      "eq": "s=frac(A−B;frac(A+B;2))",
      "vars": "s tỷ lệ; A ask tốt nhất; B bid tốt nhất, cùng thời điểm.|s spread ratio; A best ask; B best bid at one time.",
      "example": "A=50,10; B=49,90: s=0,4%.|A=50.10; B=49.90: s=0.4%.",
      "trap": "Chưa gồm phí và tác động lệnh lớn.|Excludes fees and large-order impact."
    },
    {
      "id": "et-free-float",
      "name": "Free float theo giả định loại trừ|Free float under stated exclusions",
      "eq": "N_f=N_o−N_x",
      "vars": "N_f float; N_o cổ phần lưu hành; N_x cổ phần bị loại, không đếm trùng.|N_f float; N_o outstanding shares; N_x excluded shares without overlap.",
      "example": "100−30−10=60 triệu khi hai nhóm loại trừ không giao nhau.|100−30−10=60 million if exclusions do not overlap.",
      "trap": "Dùng đúng phương pháp nguồn dữ liệu.|Use the source methodology."
    },
    {
      "id": "et-adv-formula",
      "name": "Khối lượng bình quân ngày|Average daily volume",
      "eq": "ADV=frac(V₁+V₂+…+V_n;n)",
      "vars": "Vᵢ khối lượng ngày i; n số ngày giao dịch; ADV cùng đơn vị mỗi ngày.|Vᵢ volume on day i; n trading-day observations; ADV in matching daily units.",
      "example": "100+200+300+150+250=1.000 nghìn qua 5 ngày; ADV=200 nghìn.|100+200+300+150+250=1,000 thousand over five days; ADV=200 thousand.",
      "trap": "Không trộn ngày nghỉ vào mẫu khi định nghĩa là ngày giao dịch.|Do not add nontrading days to a trading-day denominator."
    },
    {
      "id": "et-days",
      "name": "Số ngày thực hiện giả định|Assumed execution days",
      "eq": "d=frac(H;p×ADV)",
      "vars": "d ngày; H số cổ phần cần bán; p tỷ lệ tham gia; ADV cổ phần mỗi ngày.|d days; H shares to sell; p participation fraction; ADV shares per day.",
      "example": "600.000/(10%×200.000)=30 ngày.|600,000/(10%×200,000)=30 days.",
      "trap": "Lập kế hoạch với công suất cố định; chưa đo biến động hay ảnh hưởng lệnh.|A fixed-capacity plan, not a model of volatility or order impact."
    },
    {
      "id": "et-index-return",
      "name": "Lợi suất chỉ số theo quyền số đầu kỳ|Index return using beginning weights",
      "eq": "R=∑wᵢ×Rᵢ",
      "vars": "R lợi suất chỉ số; wᵢ quyền số đầu kỳ tổng bằng 1; Rᵢ lợi suất cấu phần cùng loại, kỳ và tiền tệ.|R index return; wᵢ beginning weights summing to 1; Rᵢ matched-type, period and currency constituent returns.",
      "example": "80%×5%+20%×0%=4%.|80%×5%+20%×0%=4%.",
      "trap": "Phân phối và tái cân bằng trong kỳ cần xử lý theo phương pháp.|Handle distributions and intraperiod rebalancing under the methodology."
    }
  ],
  "examples": [
    {
      "id": "et-offer-case",
      "los": [
        1,
        2
      ],
      "title": "IPO hỗn hợp và nơi giao dịch tiếp theo|A mixed IPO and subsequent trading",
      "facts": "100 cổ phần bán giá 10: 40 mới, 60 do nhà sáng lập bán; công ty chịu phí 20. Ngày sau cổ phiếu niêm yết được giao dịch giữa hai nhà đầu tư ngoài sở theo quy định.|100 shares sell at 10: 40 newly issued and 60 founder shares; issuer fees are 20. The next day listed shares trade between investors off-exchange under the rules.",
      "answer": "Công ty nhận ròng 380; nhà sáng lập nhận 600 trước phí riêng. Giao dịch ngày sau là thứ cấp và ngoài sở nhưng công cụ vẫn niêm yết. Không cộng giá trị giao dịch đó vào tiền công ty hoặc số cổ phần phát hành.|Issuer net proceeds are 380; the founder receives 600 before separate fees. The later trade is secondary and off-exchange while the security remains listed. It adds neither issuer proceeds nor issued shares."
    },
    {
      "id": "et-liquidate-case",
      "los": [
        3
      ],
      "title": "Vị thế nhỏ so vốn hóa nhưng lớn so giao dịch|Small in capitalization, large in trading",
      "facts": "100 triệu cổ phần lưu hành; 30 triệu chiến lược và 10 triệu hạn chế không giao nhau. Năm ngày có 100, 200, 300, 150 và 250 nghìn cổ phần giao dịch. Bán 600 nghìn, tham gia 10% ADV.|100 million shares outstanding; 30 million strategic and ten million restricted with no overlap. Five-day volumes are 100, 200, 300, 150 and 250 thousand. Sell 600 thousand at 10% ADV.",
      "answer": "Float 60 triệu; ADV 200 nghìn; công suất giả định 20 nghìn/ngày; cần 30 ngày. Vị thế chỉ 1% float nhưng không thể coi thanh lý tức thì. Kiểm tra giai đoạn stress và giảm ADV trước khi cam kết hạn rút vốn.|Float is 60 million; ADV 200 thousand; assumed capacity 20 thousand/day; time 30 days. The position is only 1% of float yet is not instantly liquid. Stress volume before promising redemption timing."
    },
    {
      "id": "et-index-case",
      "los": [
        4
      ],
      "title": "Một tập hợp cổ phiếu, ba cách quyền số|One stock set, three weighting approaches",
      "facts": "A giá 80 có 1 triệu cổ phần; B giá 20 có 4 triệu. A tăng 10%, B giảm 5%; không cổ tức hay thay đổi cổ phần. Chưa điều chỉnh float.|A costs 80 with one million shares; B costs 20 with four million. A returns 10%, B −5%, with no dividends or share changes; no float adjustment.",
      "answer": "Theo giá, quyền số 80/20 cho 7%; vốn hóa bằng nhau 80/80 cho 2,5%; bằng nhau cũng 2,5% đầu kỳ. Hai phương pháp cùng bắt đầu 50/50 và cùng trôi tới khoảng 53,6585%/46,3415% sau biến động. Chúng khác khi chỉ số bằng nhau tái cân bằng về 50/50, còn chỉ số vốn hóa tiếp tục theo vốn hóa.|Price weighting gives 80/20 weights and 7%; equal capitalizations of 80/80 give 2.5%; equal weighting also gives 2.5% initially. Both start at 50/50 and drift to about 53.6585%/46.3415% after these returns. They diverge when the equal-weight index rebalances to 50/50 while cap weighting continues to follow capitalization."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "et-q01",
      "question": "IPO có 40 cổ phần mới giá 10, phí công ty 20 và 60 cổ phần cũ bán giá 10. Công ty nhận ròng?|IPO: 40 new shares at 10, issuer fees 20 and 60 existing shares at 10. Net issuer proceeds?",
      "options": [
        "380|380",
        "980|980",
        "600|600"
      ],
      "correct": 0,
      "explanation": "40×10−20=380; 600 thuộc người bán cổ phần cũ.|40×10−20=380; 600 goes to selling holders.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "et-q02",
      "question": "Giao dịch thứ cấp thường trực tiếp làm gì?|What does a secondary trade ordinarily directly do?",
      "options": [
        "Tạo cổ phần mới|Create new shares",
        "Chuyển quyền hiện hữu giữa các nhà đầu tư|Transfer existing claims between investors",
        "Tăng tiền công ty bằng giá trị lệnh|Increase issuer cash by the trade value"
      ],
      "correct": 1,
      "explanation": "Thanh khoản có thể hỗ trợ gọi vốn tương lai nhưng tiền lệnh đến người bán.|Liquidity may support future funding, but trade proceeds go to the seller.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "et-q03",
      "question": "Vai trò kinh tế quan trọng của thị trường thứ cấp?|An important secondary-market function?",
      "options": [
        "Bảo đảm giá không giảm|Guarantee prices never fall",
        "Bảo đảm mọi IPO thành công|Guarantee all IPOs succeed",
        "Thanh khoản và khám phá giá|Liquidity and price discovery"
      ],
      "correct": 2,
      "explanation": "Đây là chức năng, không bảo đảm chất lượng định giá hoặc lợi suất.|These are functions, not guarantees of valuation quality or returns.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "et-q04",
      "question": "Bảo lãnh phát hành loại bỏ rủi ro nào một cách chắc chắn cho người mua?|What risk does underwriting certainly eliminate for investors?",
      "options": [
        "Không tự loại bỏ mọi rủi ro giảm giá sau phát hành|It does not automatically eliminate aftermarket loss risk",
        "Mọi rủi ro kinh doanh|All business risk",
        "Mọi rủi ro thanh khoản|All liquidity risk"
      ],
      "correct": 0,
      "explanation": "Phạm vi cam kết phân phối không phải bảo đảm giá.|Distribution commitments are not a price guarantee.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "et-q05",
      "question": "Công ty phát hành 200 cổ phần mới giá 5, không phí. Tiền vào công ty?|A company issues 200 new shares at 5 without fees. Issuer proceeds?",
      "options": [
        "200|200",
        "1.000|1,000",
        "5|5"
      ],
      "correct": 1,
      "explanation": "200×5=1.000.|200×5=1,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "et-q06",
      "question": "Nhà sáng lập bán 200 cổ phần đang có giá 5. Số cổ phần lưu hành đổi thế nào?|A founder sells 200 existing shares at 5. Effect on outstanding shares?",
      "options": [
        "Tăng 200|Increase by 200",
        "Giảm 200|Decrease by 200",
        "Không đổi do chỉ chuyển nhượng|Unchanged by this transfer"
      ],
      "correct": 2,
      "explanation": "Quyền đổi chủ, không phải phát hành mới hoặc hủy cổ phần.|Ownership transfers without issuance or cancellation.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "et-q07",
      "question": "Cổ phiếu niêm yết khớp tại một hệ thống ngoài sở. Điều nào đúng?|A listed stock executes on an off-exchange system. Which is correct?",
      "options": [
        "Niêm yết và venue thực hiện là thuộc tính khác nhau|Listing and execution venue are different attributes",
        "Cổ phiếu tự hủy niêm yết|The stock automatically delists",
        "Giao dịch biến thành sơ cấp|The trade becomes primary"
      ],
      "correct": 0,
      "explanation": "Off-exchange không đồng nghĩa unlisted.|Off-exchange does not mean unlisted.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "et-q08",
      "question": "Lệnh mua limit 50 khi ask 50,10 bảo vệ điều gì?|A buy limit of 50 with ask 50.10 protects what?",
      "options": [
        "Chắc khớp ngay|Immediate execution certainty",
        "Giá mua không vượt giới hạn, nhưng có thể không khớp|A maximum purchase price, with nonexecution risk",
        "Lợi nhuận sau mua|Post-trade profit"
      ],
      "correct": 1,
      "explanation": "Giới hạn giá không bảo đảm có đối tác tại mức đó.|A price boundary does not guarantee a counterparty.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "et-q09",
      "question": "Rủi ro chính của market order trong sổ mỏng?|Main market-order risk in a thin book?",
      "options": [
        "Chắc mua đúng giá cuối|Certain execution at the last price",
        "Không bao giờ khớp một phần|Partial execution is impossible",
        "Giá thực hiện có thể bất lợi qua nhiều mức|Execution can be adverse across price levels"
      ],
      "correct": 2,
      "explanation": "Ưu tiên tốc độ không bảo đảm mức giá.|Execution urgency is not price certainty.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "et-q10",
      "question": "Bid 49,90, ask 50,10. Spread tương đối midpoint?|Bid 49.90, ask 50.10. Midpoint relative spread?",
      "options": [
        "0,4%|0.4%",
        "4%|4%",
        "0,2%|0.2%"
      ],
      "correct": 0,
      "explanation": "(50,10−49,90)/50=0,004.|(50.10−49.90)/50=.004.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "et-q11",
      "question": "Muốn so venue cho một lệnh lớn cần gì ngoài phí giao dịch được báo?|What matters when comparing venues for a large order beyond quoted fees?",
      "options": [
        "Chỉ tên venue|Only its name",
        "Thanh khoản, giá thực hiện, minh bạch và rủi ro không khớp|Liquidity, execution prices, transparency and nonexecution risk",
        "Chỉ màu giao diện|Only interface colors"
      ],
      "correct": 1,
      "explanation": "Chi phí toàn bộ và chất lượng thực hiện quan trọng hơn một khoản phí.|Total cost and execution quality extend beyond one fee.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "et-q12",
      "question": "Lệnh mua lớn vượt lượng bán ở ask tốt nhất. Khả năng nào hợp lý?|A large buy exceeds best-ask quantity. What can happen?",
      "options": [
        "Tất cả lượng bắt buộc khớp ở ask đó|The entire order must fill there",
        "Mẫu số cổ phần lưu hành tự tăng|Outstanding shares automatically increase",
        "Phải trả mức cao hơn hoặc chỉ khớp một phần tùy lệnh|It may pay higher levels or fill only partly depending on order type"
      ],
      "correct": 2,
      "explanation": "Độ sâu hữu hạn, không phải mọi lượng đều có giá giống nhau.|Finite depth means quantities need not share one price.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "et-q13",
      "question": "100 triệu cổ phần, loại 30 triệu chiến lược và 10 triệu hạn chế không trùng. Float?|100 million shares; exclude 30 million strategic and ten million restricted without overlap. Float?",
      "options": [
        "60 triệu|60 million",
        "70 triệu|70 million",
        "100 triệu|100 million"
      ],
      "correct": 0,
      "explanation": "100−30−10=60.|100−30−10=60.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "et-q14",
      "question": "Khối lượng năm ngày 100, 200, 300, 150, 250 nghìn. ADV?|Five-day volumes 100, 200, 300, 150, 250 thousand. ADV?",
      "options": [
        "250 nghìn|250 thousand",
        "200 nghìn|200 thousand",
        "1.000 nghìn|1,000 thousand"
      ],
      "correct": 1,
      "explanation": "Tổng 1.000/5=200 nghìn mỗi ngày.|Total 1,000/5=200 thousand per day.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "et-q15",
      "question": "Bán 600 nghìn cổ phần, ADV 200 nghìn, tham gia 10%. Số ngày giả định?|Sell 600 thousand, ADV 200 thousand, participation 10%. Assumed days?",
      "options": [
        "3|3",
        "6|6",
        "30|30"
      ],
      "correct": 2,
      "explanation": "600/(0,1×200)=30.|600/(.1×200)=30.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "et-q16",
      "question": "ADV tăng mạnh do một ngày bất thường. Cách dùng đúng?|ADV jumps because of one unusual day. Appropriate use?",
      "options": [
        "Kiểm tra cửa sổ và stress khối lượng trước lập kế hoạch|Check the window and stress volume before planning",
        "Coi công suất cao mới là chắc chắn|Treat the higher capacity as guaranteed",
        "Bỏ quy mô vị thế khỏi phân tích|Ignore position size"
      ],
      "correct": 0,
      "explanation": "Trung bình lịch sử có thể không đại diện điều kiện tương lai.|Historical averages may not represent future conditions.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "et-q17",
      "question": "Float 60 triệu nghĩa là gì?|What does a 60-million float mean?",
      "options": [
        "60 triệu đang chào bán ngay|60 million are immediately offered",
        "60 triệu đủ điều kiện theo phương pháp, không phải toàn bộ đang bán|60 million eligible under the methodology, not all for sale now",
        "Công ty có 60 triệu tiền mặt|The issuer has 60 million cash"
      ],
      "correct": 1,
      "explanation": "Float là thước đo nguồn cung đủ điều kiện.|Float measures eligible supply.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "et-q18",
      "question": "ADV 200 nghìn cổ phần, giá 10. ADV giá trị giả định giá cố định?|ADV 200 thousand shares at a constant price of 10. Dollar ADV?",
      "options": [
        "200 nghìn|200 thousand",
        "20 nghìn|20 thousand",
        "2 triệu|2 million"
      ],
      "correct": 2,
      "explanation": "200.000×10=2.000.000; ghi đúng đơn vị.|200,000×10=2,000,000; label units.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "et-q19",
      "question": "Vốn hóa A 80, B 20; A tăng 5%, B 0%. Lợi suất vốn hóa?|Caps A 80, B 20; A returns 5%, B 0%. Cap-weighted return?",
      "options": [
        "4%|4%",
        "2,5%|2.5%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "80%×5%=4%.|80%×5%=4%.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "et-q20",
      "question": "A giá 80, B giá 20; A tăng 10%, B −5%. Chỉ số theo giá?|Prices A 80, B 20; A returns 10%, B −5%. Price-weighted return?",
      "options": [
        "2,5%|2.5%",
        "7%|7%",
        "5%|5%"
      ],
      "correct": 1,
      "explanation": "0,8×10%+0,2×(−5%)=7%.|.8×10%+.2×(−5%)=7%.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "et-q21",
      "question": "Cùng lợi suất 10% và −5%, quyền số bằng nhau đầu kỳ. Return?|Returns 10% and −5%, equal beginning weights. Return?",
      "options": [
        "7%|7%",
        "5%|5%",
        "2,5%|2.5%"
      ],
      "correct": 2,
      "explanation": "(10%−5%)/2=2,5%.|(10%−5%)/2=2.5%.",
      "type": "numerical"
    },
    {
      "los": 4,
      "id": "et-q22",
      "question": "Vì sao chỉnh divisor khi split trong chỉ số theo giá?|Why adjust a price-index divisor after a split?",
      "options": [
        "Tránh biến thay đổi đơn vị cổ phần thành giảm giá trị kinh tế giả|Avoid a false economic decline caused by changing share units",
        "Đảm bảo lợi suất tương lai dương|Guarantee positive future returns",
        "Loại mọi rủi ro cổ phiếu|Remove all equity risk"
      ],
      "correct": 0,
      "explanation": "Split tự nó không thay tổng giá trị.|A split itself does not change aggregate value.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "et-q23",
      "question": "Quỹ tái đầu tư cổ tức so với price-only index có vấn đề gì?|A dividend-reinvesting fund compared with a price-only index has what issue?",
      "options": [
        "Không có vấn đề vì tên đều là index|No issue because both use indexes",
        "Chênh phân phối có thể bị nhầm thành kỹ năng|Distribution differences can be mistaken for skill",
        "Chắc quỹ gian lận|The fund certainly commits fraud"
      ],
      "correct": 1,
      "explanation": "Chọn total-return benchmark thích hợp và xử lý thuế nhất quán.|Use an appropriate total-return benchmark and consistent tax treatment.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "et-q24",
      "question": "Float-adjusted cap index khác total cap index chủ yếu ở đâu?|Where does float-adjusted cap weighting principally differ?",
      "options": [
        "Chỉ tổng số công ty|Only number of firms",
        "Mọi cấu phần được bằng nhau|All constituents are equal",
        "Số cổ phần đủ điều kiện dùng để tính quyền số|Eligible shares used in weights"
      ],
      "correct": 2,
      "explanation": "Cùng giá nhưng số cổ phần tính trọng số có thể khác.|The same price can be paired with different eligible share counts.",
      "type": "application"
    }
  ],
  "recall": "Vì sao vị thế 1% float vẫn có thể mất nhiều tuần để bán?|Why can 1% of float take weeks to sell?",
  "recallAnswer": "Float là lượng đủ điều kiện, ADV là tốc độ giao dịch; tham gia nhỏ để kiểm soát tác động giá làm công suất ngày thấp hơn nhiều.|Float is eligible supply; ADV is trading speed. Limited participation to control impact makes daily capacity much smaller."
});})();
