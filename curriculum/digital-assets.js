/* Original bilingual teaching, fictional cases and numerical enrichment; 2027 Level I scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "alternatives",
  "id": "digital-assets",
  "batch": 85,
  "pdfPage": 26,
  "moduleTitle": "Introduction to Digital Assets",
  "title": "Tài sản số: công nghệ, quyền và rủi ro đầu tư|Introduction to Digital Assets",
  "lead": "Tách công nghệ sổ cái khỏi quyền tài sản và giá token. Hiểu DLT, hợp đồng thông minh, lưu ký, sản phẩm giao ngay/futures và nguồn yield bằng dòng tiền, điều kiện cùng rủi ro cụ thể.|Separate ledger technology from asset rights and token prices. Understand DLT, smart contracts, custody, spot/futures products and yield through actual cash, terms and risks.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-to-digital-assets"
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
      "NIST IR8202 · 2018 technical background, not current investment or legal rules",
      "https://csrc.nist.gov/pubs/ir/8202/final"
    ],
    [
      "SEC · September2024 ETP bulletin; historical US product-structure illustration",
      "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/ETPBulletinSeptember2024"
    ]
  ],
  "outcomes": [
    "Giải thích ứng dụng tài chính của DLT cùng giới hạn về đồng thuận, dữ liệu và thực thi quyền.|Explain financial DLT applications and limits involving consensus, data and enforceable rights.",
    "Phân biệt các loại tài sản số bằng quyền kinh tế, nguồn lợi nhuận và đặc điểm khác tài sản truyền thống.|Distinguish digital assets by economic rights, return drivers and differences from traditional assets.",
    "So sánh sở hữu trực tiếp, lưu ký, sản phẩm nắm giao ngay và sản phẩm dùng futures.|Compare direct ownership, custody, spot-holding products and futures-based vehicles.",
    "Phân tích rủi ro thị trường, công nghệ, lưu ký, thanh khoản, đòn bẩy và đa dạng hóa có điều kiện.|Analyze market, technology, custody, liquidity, leverage and conditional diversification risks."
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "da-ledger",
      "title": "1. Sổ cái phân tán khác cơ sở dữ liệu và khác token|1. A distributed ledger differs from a database and a token",
      "text": "DLT cho nhiều bên duy trì và đối chiếu trạng thái giao dịch theo quy tắc chung. Blockchain là một cách tổ chức sổ cái bằng các khối liên kết; không mọi DLT đều cùng kiến trúc hay cần một token có giá thị trường. Chữ ký số giúp xác nhận quyền dùng khóa theo giao thức; hash hỗ trợ phát hiện thay đổi, không tự chứng minh nội dung ngoài đời là đúng. Một giao dịch ghi trên sổ vẫn có thể bắt nguồn từ lừa đảo, khóa bị đánh cắp hoặc dữ liệu đầu vào sai. DLT không xóa nhu cầu quản trị, kiểm soát quyền truy cập và đối chiếu tài sản ngoài chuỗi. Hãy tách ba câu hỏi: sổ ghi gì, ai được thay trạng thái và người nắm token có quyền kinh tế hoặc pháp lý nào.|DLT lets multiple parties maintain and reconcile transaction state under shared rules. Blockchain links records in blocks, but not every DLT has the same architecture or requires a market-priced token. Digital signatures establish key-authorized actions under a protocol; hashes help detect change without proving external facts. Recorded transactions can still originate from fraud, stolen keys or bad inputs. DLT does not remove governance, access control or reconciliation of off-chain assets. Separate what the ledger records, who may change state and what economic or legal rights a token holder has."
    },
    {
      "los": [
        1
      ],
      "id": "da-consensus",
      "title": "2. Đồng thuận, quyền truy cập và tính hoàn tất|2. Consensus, permission and finality",
      "text": "Mạng permissioned giới hạn người tham gia xác nhận theo quy tắc; permissionless mở hơn nhưng vẫn có điều kiện kinh tế và kỹ thuật. Proof of work dùng nguồn lực tính toán; proof of stake dùng cơ chế đặt tài sản cùng thưởng/phạt theo thiết kế. Không phải mọi PoS có cùng phạt hoặc lịch rút; cũng không phải PoW bảo đảm không thể tấn công. Đồng thuận quyết định lịch sử được chấp nhận dưới giả định giao thức, không phán quyết quyền sở hữu ngoài đời. Finality có thể mang tính xác suất hoặc theo cơ chế khác; số lần xác nhận không là bảo đảm tuyệt đối chống mọi đảo ngược, lỗi hay fork. Cần xem tập trung validator, quyền nâng cấp, khả năng gián đoạn và cách giải quyết bất đồng.|Permissioned networks restrict validation participation; permissionless systems are more open while retaining economic and technical conditions. Proof of work uses computational resources; proof of stake uses committed assets and design-specific rewards or penalties. PoS systems differ in penalties and withdrawals, while PoW does not make attack impossible. Consensus determines accepted history under protocol assumptions rather than adjudicate off-chain ownership. Finality may be probabilistic or use other mechanisms; confirmations do not guarantee against every reversal, bug or fork. Review validator concentration, upgrade power, interruption and dispute resolution."
    },
    {
      "los": [
        1
      ],
      "id": "da-applications",
      "title": "3. Thanh toán, token hóa và giao tài sản đổi tiền|3. Payments, tokenization and delivery-versus-payment",
      "text": "DLT có thể hỗ trợ thanh toán, ghi nhận chứng khoán, tài sản token hóa, quản lý tài sản bảo đảm và giao tài sản đổi tiền. Lợi ích tiềm năng gồm chia sẻ trạng thái và giảm khâu đối chiếu; phải so với chi phí, khả năng mở rộng, riêng tư và hệ thống hiện có. Token hóa trái phiếu không tự xóa rủi ro tín dụng bên phát hành; cần ai chịu nghĩa vụ gốc/lãi, nơi giữ tài sản và quyền khi nền tảng ngừng. Giao tài sản và tiền theo quy tắc liên kết có thể giảm một dạng rủi ro thanh toán nhưng không xóa rủi ro công nghệ, thanh khoản hoặc tiền dùng thanh toán. Một hệ thống công nghệ thành công cũng không tự làm token của nó có quyền thu phí hoặc giá tăng. Bản thiết kế phải nối trạng thái số với nghĩa vụ được công nhận.|DLT can support payments, securities records, tokenized assets, collateral and delivery-versus-payment. Shared state may reduce reconciliation, but weigh costs, scalability, privacy and existing alternatives. Tokenizing a bond does not eliminate issuer credit risk: identify the coupon/principal obligor, asset custody and rights if the platform stops. Linked asset-and-cash delivery can reduce one settlement exposure without removing technology, liquidity or settlement-money risk. A successful technical platform does not automatically give its token fee rights or price appreciation. The design must connect digital state with recognized obligations."
    },
    {
      "los": [
        1,
        4
      ],
      "id": "da-contracts",
      "title": "4. Smart contract, oracle và DeFi|4. Smart contracts, oracles and DeFi",
      "text": "Hợp đồng thông minh là mã thực hiện quy tắc khi điều kiện được đáp ứng; không tự tương đương hợp đồng pháp lý đầy đủ hoặc bảo đảm mã đúng. Oracle đưa dữ liệu ngoài chuỗi vào; giá bị thao túng hoặc chậm có thể làm vay và thanh lý sai. DeFi có thể tổ chức trao đổi, cho vay, tài sản bảo đảm và tự động hóa qua nhiều giao thức. Tính kết hợp tăng khả năng dùng nhưng cũng lan truyền lỗi: token làm bảo đảm, giá từ oracle, cầu nối và đối tác có thể tạo chuỗi phụ thuộc. Audit mã giảm một số rủi ro trong phạm vi kiểm tra, không chứng minh an toàn tuyệt đối. Hãy hỏi ai có khóa quản trị, quyền dừng hay nâng cấp, tài sản bị khóa ở đâu và điều gì xảy ra khi giá hoặc mạng gián đoạn.|A smart contract executes coded rules when conditions are met; it is not automatically a complete legal contract or proof of correct code. Oracles import external data, so stale or manipulated prices can distort lending and liquidation. DeFi can organize trading, lending, collateral and automation across protocols. Composability adds functionality and failure links: collateral tokens, oracle prices, bridges and counterparties can form a dependency chain. A code audit reduces selected risks within scope rather than guarantee safety. Identify administrative keys, pause/upgrade authority, locked assets and behavior under price or network disruption."
    },
    {
      "los": [
        2
      ],
      "id": "da-types",
      "title": "5. Coin, token, NFT và quyền được mua|5. Coins, tokens, NFTs and the rights purchased",
      "text": "Coin thường là tài sản gốc của một mạng; token có thể được tạo trên mạng hiện có. Utility token có thể cho quyền dùng dịch vụ; governance token có quyền biểu quyết theo thiết kế; không loại nào tự là cổ phần hoặc nhận dòng tiền. Token đại diện chứng khoán hoặc tài sản thực cần đọc quyền và pháp luật cụ thể. NFT nhận dạng một đơn vị riêng theo chuẩn; sở hữu NFT không tự mua bản quyền, bản gốc vật lý hoặc quyền thương mại. Đặc tính có thể thay qua mã, quản trị và hợp đồng, nên nhãn marketing chưa đủ. So với cổ phiếu, nhiều token không có yêu cầu phần lợi nhuận doanh nghiệp; so với trái phiếu, không có lịch trả gốc/lãi mặc định. Phân tích quyền trước khi dùng mô hình định giá.|A coin is commonly a network’s native asset; a token can be built on an existing network. Utility tokens may grant service access and governance tokens design-specific votes; neither automatically grants corporate equity or cash flows. Securities or real-asset tokens require actual legal and contractual rights. NFTs distinguish units under a standard; NFT ownership does not automatically convey copyright, a physical original or commercial rights. Code, governance and contracts can change attributes, so marketing labels are insufficient. Unlike equity, many tokens lack a claim on company earnings; unlike bonds they have no default principal/coupon schedule. Identify the claim before selecting a valuation model."
    },
    {
      "los": [
        2,
        4
      ],
      "id": "da-stable",
      "title": "6. Stablecoin không tự là tiền mặt phi rủi ro|6. A stablecoin is not automatically risk-free cash",
      "text": "Giữ mục tiêu giá 1 là mục tiêu cơ chế, không bảo đảm ai cũng đổi được 1 đúng lúc. Cần phân biệt dự trữ tiền hoặc tài sản, tài sản số thế chấp và cơ chế thuật toán; rủi ro khác nhau theo thiết kế. Hỏi ai có quyền đổi, điều kiện, phí, tài sản dự trữ, kỳ hạn, bên lưu giữ và quyền khi mất khả năng thanh toán. Giá trên thị trường thứ cấp có thể lệch mục tiêu vì thiếu thanh khoản hoặc nghi ngờ dự trữ. Stablecoin làm collateral có thể giảm giá đúng lúc bị gọi ký quỹ. CBDC là nghĩa vụ số của ngân hàng trung ương theo thiết kế và nơi phát hành; không tự giống token tư nhân gắn giá. Không suy điều kiện bảo hiểm tiền gửi hoặc pháp lý chung cho mọi sản phẩm.|A target price of 1 is a mechanism objective, not assurance that every holder can redeem 1 immediately. Reserve-backed, crypto-collateralized and algorithmic designs have different risks. Ask who can redeem, on what terms and fees, with what reserve assets, maturities, custodians and insolvency rights. Secondary prices can depeg on illiquidity or reserve concerns. A stablecoin used as collateral can fall when margin is required. A CBDC is a central-bank digital liability under its specific design and jurisdiction, not automatically equivalent to a private pegged token. Do not infer universal deposit insurance or legal treatment."
    },
    {
      "los": [
        2
      ],
      "id": "da-value",
      "title": "7. Nguồn cầu, cung lưu hành và giá trị pha loãng|7. Demand, circulating supply and dilution",
      "text": "Giá token có thể phụ thuộc mức sử dụng, kỳ vọng, cung, khả năng chuyển nhượng và tâm lý; công nghệ hữu ích không bảo đảm token giữ được giá trị kinh tế. Market cap dùng giá nhân cung lưu hành theo nguồn định nghĩa; FDV dùng cung pha loãng được chỉ định, không phải số tiền toàn bộ người nắm có thể rút. Ví dụ giá 2, cung lưu hành 10 triệu cho market cap 20 triệu; nếu cung giả định pha loãng 100 triệu thì FDV 200 triệu. Bán lượng lớn có thể làm giá giảm, nên không coi vốn hóa là tiền sẵn mua lại. Lịch mở khóa, phát hành mới, burn và quyền quản trị thay đổi nguồn cung hoặc tỷ lệ quyền lợi. Dữ liệu cung có thể khác giữa nguồn; cần xác định rõ cơ sở trước so sánh.|Token prices can depend on usage, expectations, supply, transferability and sentiment; useful technology need not create token value capture. Market capitalization is price times source-defined circulating supply; FDV uses a stated diluted supply, not the cash all holders can withdraw. Price 2 and circulating supply 10 million imply market cap 20 million; assumed diluted supply 100 million implies FDV 200 million. Large sales may depress price, so capitalization is not a buyback reserve. Unlocks, issuance, burns and governance change supply or economic shares. Supply definitions can differ across data sources; specify the basis before comparing."
    },
    {
      "los": [
        3,
        4
      ],
      "id": "da-custody",
      "title": "8. Sở hữu trực tiếp, khóa và lưu ký|8. Direct ownership, keys and custody",
      "text": "Ví quản lý thông tin cần để kiểm soát giao dịch; tài sản và trạng thái không đơn giản là một tệp coin nằm trong ví. Khóa riêng hoặc cơ chế ký tương đương cho phép giao dịch theo giao thức; mất quyền ký có thể làm không truy cập được tài sản nếu không có cơ chế khôi phục. Tự lưu ký giảm một số phụ thuộc trung gian nhưng thêm trách nhiệm bảo mật; lưu ký tập trung thêm rủi ro vận hành, lẫn tài sản, đóng băng và quyền khi phá sản. Cần hiểu tách tài sản pháp lý và kỹ thuật, người có quyền ký, kiểm soát nhiều bên, sao lưu và kế hoạch kế thừa. Không cung cấp khóa thật hay seed phrase cho bất kỳ bài học hoặc biểu mẫu hỗ trợ. Giá thị trường đúng không giúp lấy lại tài sản nếu quyền truy cập hoặc đối tác có vấn đề.|A wallet manages information used to authorize transactions; assets and ledger state are not simply coin files inside it. Private keys or equivalent signing mechanisms control protocol actions; lost signing access can prevent recovery absent another mechanism. Self-custody reduces some intermediary dependence while adding security responsibility. Intermediary custody adds operational, commingling, freeze and insolvency-rights risks. Understand legal and technical segregation, signers, multiparty controls, backups and succession. Never place real keys or seed phrases in lesson exercises or support forms. An accurate market price does not restore lost access or solve intermediary failure."
    },
    {
      "los": [
        3
      ],
      "id": "da-vehicles",
      "title": "9. Nắm giao ngay, sản phẩm quỹ và cổ phiếu liên quan|9. Spot holdings, investment products and related equity",
      "text": "Mua tài sản trực tiếp cho mức tiếp xúc giá và quyền theo giao thức, cùng trách nhiệm giao dịch/lưu ký. Sản phẩm nắm tài sản giao ngay có thể giúp nhà đầu tư không tự quản lý khóa nhưng rủi ro lưu ký vẫn tồn tại ở cấp sản phẩm. Giá cổ phần sản phẩm có thể lệch NAV; phí và giao dịch làm lợi nhuận khác tài sản. Cổ phiếu công ty khai thác hoặc nền tảng thêm doanh thu, chi phí, nợ và quản trị; không phải token thay thế hoàn hảo. ETP là tên bao quát; cấu trúc pháp lý, quyền mua lại và quy định thay theo sản phẩm và nơi. Ví dụ bản tin SEC năm 2024 minh họa cơ chế Mỹ ở thời điểm đó, không áp mọi ETF toàn cầu hoặc khẳng định quy tắc đó không thay đổi.|Direct ownership provides protocol and price exposure with trading and custody duties. A spot-holding product can avoid personal key handling while custody risk remains inside the product. Product share prices can differ from NAV, and fees/trading alter returns. Mining or platform shares add business revenue, costs, debt and governance rather than perfectly substitute for tokens. ETP is a broad label; legal structure, redemption and regulation depend on the product and jurisdiction. The SEC’s 2024 bulletin illustrates historical US structures, not a universal or permanently unchanged ETF rule."
    },
    {
      "los": [
        3,
        4
      ],
      "id": "da-futures",
      "title": "10. Futures-based ETF khác sản phẩm nắm spot|10. Futures-based ETFs differ from spot-holding products",
      "text": "Quỹ dựa trên futures tạo tiếp xúc qua hợp đồng tương lai và tiền hoặc tài sản bảo đảm, không nhất thiết giữ token bên dưới. Vì vậy hợp đồng, basis, kỳ hạn, roll, ký quỹ, lãi bảo đảm và phí ảnh hưởng kết quả. Đính chính chính thức yêu cầu dùng rõ “futures-based cryptocurrency ETF”, không nói mọi crypto ETF đều theo cách này. Trong ví dụ vốn 1.000, lỗ futures 50, lãi tiền bảo đảm 10, phí 5 cho cuối 955 và lợi nhuận −4,5%, dù giá spot giả định không đổi. Đây là dòng tiền giả lập đã cho, không dự báo contango luôn gây lỗ cùng mức. Phải đọc tài sản thực giữ và quy tắc tái cân bằng; không suy cơ chế từ chữ crypto trên tên quỹ.|A futures-based fund gains exposure through futures plus cash or collateral rather than necessarily holding the token. Contracts, basis, maturity, rolling, margin, collateral income and fees affect returns. The official correction explicitly specifies a futures-based cryptocurrency ETF rather than every crypto ETF. In a fictional example, capital 1,000, futures loss 50, collateral income 10 and fee 5 leave 955, a −4.5% return, with assumed unchanged spot. These are stipulated cash flows, not a forecast of a fixed contango loss. Inspect actual holdings and rebalancing rather than infer structure from crypto in a name."
    },
    {
      "los": [
        2,
        4
      ],
      "id": "da-yield",
      "title": "11. Staking và yield phải nhìn cả giá và quyền|11. Staking and yield require price and rights analysis",
      "text": "Phần thưởng staking có thể trả bằng token, phụ thuộc quy tắc, hoạt động, phí, thời gian rút và cơ chế phạt; không tự là coupon trái phiếu. Yield từ cho vay, phí giao dịch hoặc phát hành token có nguồn và rủi ro khác; không dùng một tỷ lệ để gộp chúng. Ban đầu 100 token giá 10, cuối kỳ nhận thưởng 5 token và giá còn 8, không chi phí khác cho giá trị 840 so với 1.000, lợi nhuận −16%, dù số token tăng 5%. Nếu nguồn cung toàn mạng cũng tăng, tăng số đơn vị không đồng nghĩa tăng tỷ lệ kinh tế. Khóa tài sản hoặc dùng token đại diện thanh khoản có thêm rủi ro truy cập và hợp đồng. Bài học không yêu cầu thực hiện staking hay kết nối ví; mọi số là giả lập.|Staking rewards can be token-denominated and depend on rules, activity, fees, withdrawal timing and penalties; they are not automatically bond coupons. Lending yield, trading fees and token incentives have different sources and risks. Starting with 100 tokens at 10, receiving 5 reward tokens and ending at price 8 without other costs leaves value 840 versus 1,000, a −16% return despite 5% more units. If network supply also grows, unit growth need not increase economic share. Locking assets or using liquid-staking claims adds access and contract dependencies. No actual staking or wallet connection is required; all examples are fictional."
    },
    {
      "los": [
        4
      ],
      "id": "da-risk",
      "title": "12. Bản đồ rủi ro và quyết định phân bổ|12. Map risks before allocation",
      "text": "Phân tích riêng giá thị trường, thanh khoản, đòn bẩy, đối tác, lưu ký, mã, oracle, cầu nối, quản trị và pháp lý. Giao dịch 24/7 không bảo đảm có người mua đủ sâu hoặc rút tiền đúng lúc. Tài sản giảm 50% cần tăng 100% để về mức ban đầu, nên không đánh giá phục hồi bằng cộng tỷ lệ. Correlation với cổ phiếu có thể tăng khi stress; dữ liệu lịch sử ngắn và thay đổi chế độ làm lợi ích đa dạng hóa bất định. Hỏi phần lỗ có thể chịu, nguồn tiền cần chi và ai kiểm soát tài sản trong tình huống dừng mạng hoặc trung gian đóng rút. Không có lý do công nghệ nào tự chứng minh lợi nhuận kỳ vọng cao hơn mọi tài sản truyền thống. Quyết định cần quyền, giá mua, kịch bản và giới hạn cụ thể, không chỉ câu chuyện tăng trưởng.|Separate market, liquidity, leverage, counterparty, custody, code, oracle, bridge, governance and legal risks. Continuous trading does not ensure deep buyers or timely withdrawals. A 50% loss requires a 100% gain to recover, so do not assess recovery by adding percentages. Correlations with equities can rise under stress; short histories and regime changes make diversification uncertain. Identify loss capacity, spending needs and asset control during network disruption or frozen withdrawals. Technology alone does not establish a higher expected return than all traditional assets. Decisions require actual rights, entry price, scenarios and limits rather than growth narratives."
    }
  ],
  "concepts": [
    {
      "id": "da-dlt-c",
      "title": "DLT và blockchain|DLT and blockchain",
      "preview": "Sổ cái chia sẻ trạng thái theo quy tắc; blockchain là một cấu trúc, không tự bảo đảm dữ liệu ngoài đời đúng.|A ledger shares state under rules; blockchain is one structure and does not prove external facts.",
      "text": "Sổ cái chia sẻ trạng thái theo quy tắc; blockchain là một cấu trúc, không tự bảo đảm dữ liệu ngoài đời đúng.|A ledger shares state under rules; blockchain is one structure and does not prove external facts.",
      "example": "Hash phát hiện thay đổi, không xác nhận kho thật có vàng.|A hash can expose changes without proving a vault holds gold.",
      "aliases": [
        "distributed ledger technology",
        "DLT"
      ],
      "related": [
        "da-consensus-c"
      ]
    },
    {
      "id": "da-consensus-c",
      "title": "Đồng thuận và tính hoàn tất|Consensus and finality",
      "preview": "Quy tắc chọn lịch sử dựa trên giả định giao thức; permission, PoW, PoS và finality khác theo thiết kế.|History selection follows protocol assumptions; permissions, PoW, PoS and finality vary by design.",
      "text": "Quy tắc chọn lịch sử dựa trên giả định giao thức; permission, PoW, PoS và finality khác theo thiết kế.|History selection follows protocol assumptions; permissions, PoW, PoS and finality vary by design.",
      "example": "Nhiều xác nhận không là bảo đảm chống mọi fork hoặc lỗi.|More confirmations do not insure against every fork or bug.",
      "aliases": [
        "proof of work",
        "proof of stake",
        "blockchain finality"
      ],
      "related": [
        "da-dlt-c"
      ]
    },
    {
      "id": "da-tokenize-c",
      "title": "Token hóa và quyền pháp lý|Tokenization and legal rights",
      "preview": "Trạng thái số phải nối với chủ thể có nghĩa vụ, tài sản và quyền thực thi; token hóa không tự xóa tín dụng.|Digital state must connect to obligors, assets and enforceable rights; tokenization does not eliminate credit.",
      "text": "Trạng thái số phải nối với chủ thể có nghĩa vụ, tài sản và quyền thực thi; token hóa không tự xóa tín dụng.|Digital state must connect to obligors, assets and enforceable rights; tokenization does not eliminate credit.",
      "example": "Token trái phiếu vẫn cần người trả gốc và lãi.|A bond token still needs a coupon and principal obligor.",
      "aliases": [
        "asset tokenization",
        "delivery versus payment"
      ],
      "related": [
        "da-smart-c",
        "da-types-c"
      ]
    },
    {
      "id": "da-smart-c",
      "title": "Smart contract và oracle|Smart contracts and oracles",
      "preview": "Mã tự thi hành có thể lỗi; oracle đưa dữ liệu ngoài chuỗi và tạo thêm phụ thuộc.|Automated code can fail; oracles import external data and add dependencies.",
      "text": "Mã tự thi hành có thể lỗi; oracle đưa dữ liệu ngoài chuỗi và tạo thêm phụ thuộc.|Automated code can fail; oracles import external data and add dependencies.",
      "example": "Giá oracle sai có thể kích hoạt thanh lý sai.|A bad oracle price can trigger incorrect liquidation.",
      "aliases": [
        "smart contract",
        "oracle risk",
        "DeFi composability"
      ],
      "related": [
        "da-dlt-c",
        "da-custody-c"
      ]
    },
    {
      "id": "da-types-c",
      "title": "Quyền của coin, token và NFT|Coin, token and NFT rights",
      "preview": "Quyền sử dụng, quản trị, dòng tiền và bản quyền không tự có chỉ vì nắm đơn vị số.|Use, governance, cash-flow and copyright rights do not arise automatically from holding digital units.",
      "text": "Quyền sử dụng, quản trị, dòng tiền và bản quyền không tự có chỉ vì nắm đơn vị số.|Use, governance, cash-flow and copyright rights do not arise automatically from holding digital units.",
      "example": "NFT không tự chuyển bản quyền tác phẩm.|An NFT does not automatically convey copyright.",
      "aliases": [
        "utility token",
        "governance token",
        "NFT"
      ],
      "related": [
        "da-tokenize-c"
      ]
    },
    {
      "id": "da-stable-c",
      "title": "Neo giá và quyền đổi stablecoin|Stablecoin peg and redemption",
      "preview": "Mục tiêu giá không bảo đảm thu đủ hoặc đổi đúng lúc; phải xem dự trữ, quyền và khả năng thực hiện.|A price target does not guarantee full or timely redemption; examine reserves, rights and enforceability.",
      "text": "Mục tiêu giá không bảo đảm thu đủ hoặc đổi đúng lúc; phải xem dự trữ, quyền và khả năng thực hiện.|A price target does not guarantee full or timely redemption; examine reserves, rights and enforceability.",
      "example": "Giá 0,95 khác quyền được đổi 1 có điều kiện.|Trading 0.95 differs from a conditional redemption right at 1.",
      "aliases": [
        "stablecoin peg",
        "stablecoin redemption"
      ],
      "related": [
        "da-custody-c"
      ]
    },
    {
      "id": "da-supply-c",
      "title": "Cung lưu hành, market cap và FDV|Circulating supply, market cap and FDV",
      "preview": "Giá nhân cung theo định nghĩa tạo thước đo quy mô, không lượng tiền tất cả người giữ có thể thu.|Price times a defined supply measures scale rather than cash all holders can realize.",
      "text": "Giá nhân cung theo định nghĩa tạo thước đo quy mô, không lượng tiền tất cả người giữ có thể thu.|Price times a defined supply measures scale rather than cash all holders can realize.",
      "example": "Giá 2 × 10 triệu lưu hành cho 20 triệu, không quỹ tiền mua lại.|Price 2 × 10 million circulating units gives 20 million, not a redemption reserve.",
      "aliases": [
        "circulating supply",
        "fully diluted valuation",
        "FDV"
      ],
      "related": [
        "da-types-c"
      ]
    },
    {
      "id": "da-custody-c",
      "title": "Khóa, ví và lưu ký|Keys, wallets and custody",
      "preview": "Quyền ký và quyền pháp lý cần được bảo vệ; tự giữ và trung gian chuyển đổi loại rủi ro thay vì xóa chúng.|Signing authority and legal rights need protection; self-custody and intermediaries shift rather than remove risks.",
      "text": "Quyền ký và quyền pháp lý cần được bảo vệ; tự giữ và trung gian chuyển đổi loại rủi ro thay vì xóa chúng.|Signing authority and legal rights need protection; self-custody and intermediaries shift rather than remove risks.",
      "example": "Không đưa seed phrase thật vào bài tập.|Never enter a real seed phrase in an exercise.",
      "aliases": [
        "private key",
        "seed phrase",
        "crypto custody"
      ],
      "related": [
        "da-smart-c",
        "da-stable-c"
      ]
    },
    {
      "id": "da-spot-c",
      "title": "Sản phẩm nắm giao ngay|Spot-holding products",
      "preview": "Sản phẩm có thể giữ tài sản thay nhà đầu tư nhưng còn lưu ký, phí, quyền và chênh giá cổ phần/NAV.|A product can hold assets for investors while retaining custody, fee, rights and share/NAV risks.",
      "text": "Sản phẩm có thể giữ tài sản thay nhà đầu tư nhưng còn lưu ký, phí, quyền và chênh giá cổ phần/NAV.|A product can hold assets for investors while retaining custody, fee, rights and share/NAV risks.",
      "example": "Không tự quản khóa không có nghĩa không rủi ro lưu ký ở cấp quỹ.|Avoiding personal key handling does not remove product-level custody risk.",
      "aliases": [
        "spot crypto ETP",
        "spot-holding product"
      ],
      "related": [
        "da-futures-c"
      ]
    },
    {
      "id": "da-futures-c",
      "title": "Quỹ crypto dựa trên futures|Futures-based crypto funds",
      "preview": "Tiếp xúc qua hợp đồng cùng tiền bảo đảm chịu basis, roll, margin và phí; không mô tả mọi crypto ETP.|Exposure through contracts and collateral faces basis, roll, margin and fees; this does not describe every crypto ETP.",
      "text": "Tiếp xúc qua hợp đồng cùng tiền bảo đảm chịu basis, roll, margin và phí; không mô tả mọi crypto ETP.|Exposure through contracts and collateral faces basis, roll, margin and fees; this does not describe every crypto ETP.",
      "example": "Giá spot không đổi mà lỗ hợp đồng và phí vẫn có thể làm NAV giảm.|Flat spot can coexist with lower NAV from contract losses and fees.",
      "aliases": [
        "futures-based cryptocurrency ETF"
      ],
      "related": [
        "da-spot-c"
      ]
    },
    {
      "id": "da-stake-c",
      "title": "Thưởng staking và lợi nhuận tiền|Staking rewards and money returns",
      "preview": "Token nhận thêm không tự là coupon hay lợi nhuận dương; phải xét giá, phí, khóa và cơ chế phạt.|More units are not automatically coupons or positive returns; include price, fees, lockups and penalties.",
      "text": "Token nhận thêm không tự là coupon hay lợi nhuận dương; phải xét giá, phí, khóa và cơ chế phạt.|More units are not automatically coupons or positive returns; include price, fees, lockups and penalties.",
      "example": "Token tăng 5% nhưng giá giảm 20% cho giá trị giảm 16% trước phí.|Units up 5% with price down 20% reduce value 16% before costs.",
      "aliases": [
        "staking rewards",
        "staking yield"
      ],
      "related": [
        "da-supply-c",
        "da-smart-c"
      ]
    },
    {
      "id": "da-liquidity-c",
      "title": "Thanh khoản, rủi ro giá và phục hồi|Liquidity, price risk and recovery",
      "preview": "Giao dịch 24/7 không bảo đảm độ sâu, rút vốn hoặc đa dạng hóa; lỗ và phục hồi dùng mẫu số khác.|24/7 trading does not ensure depth, withdrawals or diversification; loss and recovery use different denominators.",
      "text": "Giao dịch 24/7 không bảo đảm độ sâu, rút vốn hoặc đa dạng hóa; lỗ và phục hồi dùng mẫu số khác.|24/7 trading does not ensure depth, withdrawals or diversification; loss and recovery use different denominators.",
      "example": "Lỗ 50% cần tăng 100% để về mức đầu.|A 50% loss needs a 100% gain to recover.",
      "aliases": [
        "crypto market liquidity",
        "drawdown recovery"
      ],
      "related": [
        "da-custody-c",
        "da-futures-c"
      ]
    }
  ],
  "formulas": [
    {
      "id": "da-marketcap",
      "name": "Vốn hóa theo cung lưu hành|Circulating market capitalization",
      "eq": "MC=P×Q_circ",
      "vars": "P giá tiền/token cùng thời điểm với Q_circ là cung lưu hành theo định nghĩa dữ liệu; MC cùng đồng tiền.|P is currency/token at the same time as source-defined circulating supply Q_circ; MC is currency.",
      "example": "Giá 2 × 10 triệu token cho 20 triệu.|Price 2 × 10 million tokens gives 20 million.",
      "trap": "Không phải tiền toàn bộ người giữ có thể thu khi bán.|Not cash all holders can realize on liquidation."
    },
    {
      "id": "da-fdv",
      "name": "FDV theo cung pha loãng được chỉ định|FDV on a stated diluted supply",
      "eq": "FDV=P×Q_diluted",
      "vars": "P giá hiện tại, Q_diluted cung pha loãng theo giả định công bố; không bảo đảm giá không đổi khi mở khóa.|P is current price and Q_diluted the stated diluted supply; unchanged price through unlocks is not assured.",
      "example": "Giá 2 × 100 triệu cung pha loãng cho 200 triệu.|Price 2 × 100 million diluted units gives 200 million.",
      "trap": "Không mọi token có trần cung cố định hoặc lịch phát hành chắc chắn.|Not every token has a fixed maximum supply or immutable issuance schedule."
    },
    {
      "id": "da-token-return",
      "name": "Lợi nhuận token gồm thưởng và chi phí|Token return with rewards and costs",
      "eq": "R=frac(Q_1×P_1+Cash−Costs;Q_0×P_0)−1",
      "vars": "Q_0 P_0>0 là giá trị đầu; Q_1 gồm token thưởng cuối kỳ; Cash thu tiền khác; Costs chi chưa trừ; cùng tiền, không góp/rút khác.|Q_0 P_0 is positive initial value, Q_1 includes ending reward tokens, Cash other receipts and Costs undeducted expenses; one currency, no external contributions/withdrawals.",
      "example": "100 token giá 10, cuối 105 token giá 8, không chi khác cho−16%.|100 tokens at 10 ending as 105 tokens at 8 without other flows give−16%.",
      "trap": "Không tính thưởng hai lần nếu đã trong Q_1 hoặc bỏ giá token.|Do not double-count rewards already in Q_1 or omit token-price changes."
    },
    {
      "id": "da-purchase-cost",
      "name": "Tổng tiền mua với phí được chỉ định|Purchase cash with stipulated fees",
      "eq": "Cost=q×P×(1+f)+Gas",
      "vars": "q lượng mua, P giá khớp, f phí giao dịch theo tiền mua dạng thập phân, Gas chi cố định cùng tiền; không slippage hoặc thuế khác.|q is quantity, P execution price, f decimal ad-valorem trading fee and Gas fixed cost in the same currency; no other slippage or tax.",
      "example": "Mua 5 đơn vị giá 100, phí 1%, gas 2 cho 507.|Buy 5 units at 100, fee 1% and gas 2: total 507.",
      "trap": "Phí mạng có thể khác đồng tiền; phải quy đổi và không giả định mọi giao dịch có cùng phí.|Network fees may use another asset; convert and do not assume universal costs."
    },
    {
      "id": "da-premium",
      "name": "Chênh giá sản phẩm với NAV|Product premium to NAV",
      "eq": "Premium=frac(Price_share;NAV_share)−1",
      "vars": "Price_share là giá thị trường mỗi cổ phần, NAV_share>0 là NAV cùng cổ phần/ngày/tiền.|Price_share is market price per share and NAV_share positive matching per-share NAV, date and currency.",
      "example": "Giá 21, NAV 20 cho premium 5%.|Share price 21 and NAV 20 give premium 5%.",
      "trap": "Chênh giá có thể đổi; không là lợi nhuận tài sản bên dưới.|Premium can change and is not underlying-asset return."
    },
    {
      "id": "da-futures-return",
      "name": "Lợi nhuận quỹ futures trong ví dụ|Illustrative futures-fund return",
      "eq": "R=frac(PL+Interest−Fees;C_0)",
      "vars": "C_0>0 toàn vốn đầu, PL futures, Interest lãi bảo đảm, Fees phí, cùng kỳ/tiền, không dòng ngoài.|C_0 is positive total opening capital, PL futures P&L, Interest collateral income and Fees charges, matching period/currency with no external flows.",
      "example": "1.000 vốn, PL−50, lãi 10, phí 5 cho−4,5%.|Capital 1,000, PL−50, income 10 and fees 5 give−4.5%.",
      "trap": "Không gọi đây là spot return hoặc áp mọi crypto ETF.|Do not call this spot return or apply it to every crypto ETF."
    },
    {
      "id": "da-recovery",
      "name": "Mức tăng cần để hồi phục sau lỗ|Gain needed after a drawdown",
      "eq": "Gain_needed=frac(d;1−d)",
      "vars": "d là tỷ lệ lỗ từ giá trị đầu với 0≤d<1; không chi phí, góp/rút hay thu nhập khác.|d is drawdown from initial value with 0≤d<1; no costs, contributions, withdrawals or other income.",
      "example": "Lỗ 50% cần tăng 100% để hồi phục.|A 50% loss requires 100% gain to recover.",
      "trap": "Lỗ 100% không có mức tăng hữu hạn từ số 0 theo công thức.|A 100% loss cannot recover from zero through a finite percentage gain."
    }
  ],
  "examples": [
    {
      "id": "da-case-bond",
      "los": [
        1,
        2
      ],
      "title": "Tình huống · Token trái phiếu còn ai trả tiền?|Case · Who owes the tokenized bond payments?",
      "facts": "Một nền tảng nói token trái phiếu lưu trên blockchain nên không thể vỡ nợ. Chưa nêu bên có nghĩa vụ, tài sản bảo đảm, agent, tiền thanh toán hoặc quyền khi nền tảng dừng.|A platform says an on-chain bond cannot default but omits the obligor, collateral, agent, settlement asset and platform-failure rights.",
      "answer": "Sổ cái không trả lãi thay bên phát hành. Cần quyền đòi gốc/lãi, liên kết pháp lý, lưu ký và thực thi; tính toàn vẹn dữ liệu không bằng khả năng trả nợ. Chưa đủ để đầu tư.|The ledger does not pay the issuer’s coupons. Require enforceable principal/interest claims, legal linkage, custody and remedies; data integrity is not creditworthiness. Evidence is insufficient."
    },
    {
      "id": "da-case-supply",
      "los": [
        2
      ],
      "title": "Tình huống · Vốn hóa không là quỹ tiền mua lại|Case · Market cap is not a redemption reserve",
      "facts": "Giá 2, cung lưu hành 10 triệu, cung pha loãng giả định 100 triệu. Manager nói mọi người có thể bán ở giá 2 và thu hết FDV 200 triệu.|Price 2, circulating supply 10 million and assumed diluted supply 100 million. A manager claims every holder can sell at 2 and collectively realize FDV 200 million.",
      "answer": "Market cap 20 triệu, FDV 200 triệu theo giả định. Bán lớn có thể làm giá đổi; chưa chắc cung còn lại đã lưu hành hoặc cùng quyền. Không coi FDV là tiền sẵn hoặc giá trị đảm bảo.|Market cap 20 million and assumed FDV 200 million. Large sales can change price; remaining supply may not circulate or share rights. FDV is neither cash reserves nor guaranteed value."
    },
    {
      "id": "da-case-custody",
      "los": [
        3,
        4
      ],
      "title": "Tình huống · Lưu ký trung gian và quảng cáo an toàn|Case · Intermediary custody and safety claims",
      "facts": "Nền tảng có bảng giá 24/7 nhưng có quyền đóng rút; chưa cung cấp quyền tài sản khi mất khả năng thanh toán. Nhân viên hỗ trợ yêu cầu seed phrase để “kiểm tra”.|A platform quotes 24/7 but may freeze withdrawals and has not supplied insolvency asset rights. Support asks for a seed phrase to verify holdings.",
      "answer": "Không cung cấp khóa/seed thật. Bảng giá không chứng minh khả năng rút hay tách tài sản. Cần quyền pháp lý, lưu ký, kiểm soát và kế hoạch khôi phục; bài học không cần kết nối ví.|Do not share real keys/seeds. Quotes do not establish withdrawals or segregation. Inspect legal rights, custody controls and recovery arrangements; the lesson requires no wallet connection."
    },
    {
      "id": "da-case-etp",
      "los": [
        3,
        4
      ],
      "title": "Tình huống · Hai sản phẩm cùng chữ crypto|Case · Two crypto-labeled products",
      "facts": "A nắm tài sản spot theo tài liệu; B dùng futures và tiền bảo đảm. Với B: vốn 1.000, PL futures−50, lãi 10, phí 5, không dòng khác; spot giả định không đổi. Môi giới nói cả hai luôn bằng spot.|A documents spot holdings; B uses futures/collateral. For B: capital 1,000, futures PL−50, income 10, fee 5, no other flows, assumed flat spot. A broker says both always equal spot.",
      "answer": "B cuối 955, return−4,5%; A vẫn có phí/lưu ký và chênh NAV cần đọc. Đính chính chỉ nói futures-based ETF tạo tiếp xúc qua futures, không mọi crypto ETF. Không đủ thông tin tính A.|B ends 955, return−4.5%; A still has fees/custody and NAV-price issues. The correction identifies futures-based ETFs rather than every crypto ETF. A’s exact return cannot be computed from these facts."
    },
    {
      "id": "da-case-staking",
      "los": [
        2,
        4
      ],
      "title": "Tình huống · Thêm token nhưng lỗ tiền|Case · More tokens with a money loss",
      "facts": "Ban đầu 100 token giá 10; cuối kỳ thêm 5 token thưởng, tổng 105 giá 8; không phí, slashing, khóa hoặc dòng khác. Báo cáo chỉ ghi yield 5%.|Start 100 tokens at 10; earn 5 tokens and end 105 at 8, without fees, slashing, locks or other flows. The report quotes only 5% yield.",
      "answer": "Đầu 1.000 cuối 840, total return−16%. Thưởng đơn vị 5% khác lợi nhuận quy tiền; nếu có phí hoặc phạt cần đưa vào, không tính thưởng hai lần.|Initial 1,000 ends 840, total return−16%. Unit rewards differ from money return; include fees/penalties when applicable without counting rewards twice."
    },
    {
      "id": "da-case-risk",
      "los": [
        1,
        2,
        3,
        4
      ],
      "title": "Tình huống · Oracle sai và khả năng chịu lỗ|Case · Oracle failure and loss capacity",
      "facts": "Token collateral giảm 50%; giao thức dùng oracle trễ, thị trường kém sâu và cầu nối có quản trị nâng cấp. Không dữ liệu đủ để tính giá trị thu hồi. Bạn được yêu cầu đầu tư chỉ vì blockchain “không thể thay đổi”.|Collateral token price falls 50%, with a stale oracle, shallow market and an upgradeable bridge. Recovery data are insufficient. You are urged to invest because blockchain is immutable.",
      "answer": "Giảm 50% cần tăng 100% để hồi giá trước chi; chưa tính thanh lý và lỗi. Tách rủi ro giá, oracle, bridge, quyền admin, đối tác và rút tiền. Chưa có đủ căn cứ kết luận thu hồi hoặc an toàn; không để câu chuyện công nghệ thay thẩm định.|A 50% drop requires 100% gain to recover before costs, apart from liquidation or bugs. Separate price, oracle, bridge, admin, counterparty and withdrawal risks. Recovery and safety cannot be established; technology narratives do not replace diligence."
    }
  ],
  "questions": [
    {
      "id": "da-q01",
      "los": 1,
      "question": "DLT có đồng nghĩa mọi mạng cần token có giá thị trường không?|Does DLT mean every network requires a market-priced token?",
      "options": [
        "Không; kiến trúc và quyền có thể khác|No; architectures and rights differ",
        "Luôn cần|Always",
        "Có nếu nhiều máy|Yes with multiple computers"
      ],
      "correct": 0,
      "explanation": "DLT và đầu tư token là hai vấn đề khác.|DLT design differs from token investment.",
      "type": "application"
    },
    {
      "id": "da-q02",
      "los": 1,
      "question": "Hash và chữ ký số có tự chứng minh tài sản ngoài đời tồn tại đủ không?|Do hashes and signatures prove sufficient real-world assets exist?",
      "options": [
        "Không; cần kiểm chứng tài sản và quyền ngoài chuỗi|No; verify off-chain assets and rights",
        "Có luôn|Always",
        "Có nếu công khai|Yes if public"
      ],
      "correct": 0,
      "explanation": "Tính toàn vẹn dữ liệu không chứng minh nội dung ngoại vi đúng.|Data integrity does not prove external facts.",
      "type": "application"
    },
    {
      "id": "da-q03",
      "los": 1,
      "question": "Token hóa trái phiếu có xóa rủi ro bên phát hành không?|Does tokenizing a bond remove issuer credit risk?",
      "options": [
        "Không; vẫn cần người trả gốc/lãi và quyền thực thi|No; coupon/principal obligors and enforceability remain",
        "Có luôn|Always",
        "Có nếu mã mở|Yes with open-source code"
      ],
      "correct": 0,
      "explanation": "Sổ cái không trả tiền thay doanh nghiệp.|The ledger does not pay for the company.",
      "type": "application"
    },
    {
      "id": "da-q04",
      "los": 1,
      "question": "Smart contract đã audit có chắc không lỗi hay thao túng oracle không?|Does an audited smart contract guarantee no bugs or oracle manipulation?",
      "options": [
        "Không; còn phạm vi audit, dữ liệu và quyền quản trị|No; audit scope, data and administrative rights remain",
        "Luôn chắc|Always",
        "Có nếu DeFi|Yes in DeFi"
      ],
      "correct": 0,
      "explanation": "Audit không là bảo hiểm tuyệt đối.|An audit is not absolute insurance.",
      "type": "application"
    },
    {
      "id": "da-q05",
      "los": 1,
      "question": "Delivery-versus-payment có xóa mọi rủi ro thanh khoản và công nghệ không?|Does delivery-versus-payment eliminate all liquidity and technology risk?",
      "options": [
        "Không; giảm một rủi ro thanh toán không xóa mọi rủi ro|No; reducing one settlement risk does not remove all risks",
        "Có luôn|Always",
        "Có nếu token|Yes with tokens"
      ],
      "correct": 0,
      "explanation": "Phải xét tài sản thanh toán và điều kiện thực hiện.|Examine settlement assets and implementation conditions.",
      "type": "application"
    },
    {
      "id": "da-q06",
      "los": 2,
      "question": "Nắm governance token có tự có cổ phần và cổ tức công ty không?|Does holding a governance token automatically grant company equity and dividends?",
      "options": [
        "Không; đọc quyền thực tế|No; inspect actual rights",
        "Có luôn|Always",
        "Có nếu được bỏ phiếu|Yes with voting"
      ],
      "correct": 0,
      "explanation": "Biểu quyết giao thức khác quyền cổ đông doanh nghiệp.|Protocol voting differs from corporate shareholder rights.",
      "type": "application"
    },
    {
      "id": "da-q07",
      "los": 2,
      "question": "Giá 2, cung lưu hành 10 triệu theo định nghĩa dữ liệu. Market cap tính triệu?|Price 2, source-defined circulating supply 10 million. Market cap in millions?",
      "options": [
        "20|20",
        "200|200",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Nhân giá với đúng cung.|Numerical enrichment for the module outcomes. Multiply price by the specified supply.",
      "type": "numerical"
    },
    {
      "id": "da-q08",
      "los": 2,
      "question": "Giá 2, cung pha loãng giả định 100 triệu. FDV tính triệu?|Price 2, assumed diluted supply 100 million. FDV in millions?",
      "options": [
        "200|200",
        "20|20",
        "100|100"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. FDV theo giả định không là quỹ tiền mua lại.|Numerical enrichment for the module outcomes. Assumed FDV is not a redemption cash reserve.",
      "type": "numerical"
    },
    {
      "id": "da-q09",
      "los": 2,
      "question": "NFT có tự chuyển bản quyền tác phẩm không?|Does an NFT automatically transfer copyright?",
      "options": [
        "Không; cần quyền được cấp cụ thể|No; specific granted rights are needed",
        "Luôn có|Always",
        "Có nếu token độc nhất|Yes if unique"
      ],
      "correct": 0,
      "explanation": "Quyền trên sổ và quyền tác phẩm không tự trùng.|Ledger and copyright rights do not automatically coincide.",
      "type": "application"
    },
    {
      "id": "da-q10",
      "los": 2,
      "question": "100 token giá 10, cuối 105 token giá 8, không dòng khác. Total return phần trăm?|100 tokens at 10 end as 105 tokens at 8, no other flows. Total return percent?",
      "options": [
        "−16|−16",
        "5|5",
        "−20|−20"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 840 chia 1.000 trừ 1.|Numerical enrichment for the module outcomes. 840 divided by 1,000 minus 1.",
      "type": "numerical"
    },
    {
      "id": "da-q11",
      "los": 2,
      "question": "100 token ban đầu, được 5 token thưởng, không mất hay dùng token. Số đơn vị cuối?|Initial 100 tokens plus 5 reward tokens, no losses or spending. Ending units?",
      "options": [
        "105|105",
        "100|100",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 105 đơn vị không tự là lợi nhuận tiền 5%.|Numerical enrichment for the module outcomes. 105 units do not automatically mean a 5% money return.",
      "type": "numerical"
    },
    {
      "id": "da-q12",
      "los": 2,
      "question": "Stablecoin mục tiêu 1 có bảo đảm mọi holder đổi 1 ngay không?|Does a stablecoin target of 1 guarantee immediate redemption at 1 for everyone?",
      "options": [
        "Không; xem quyền, dự trữ, điều kiện và người thực hiện|No; examine rights, reserves, conditions and counterparties",
        "Luôn có|Always",
        "Có nếu trên blockchain|Yes if on-chain"
      ],
      "correct": 0,
      "explanation": "Neo giá mục tiêu khác quyền nhận tiền chắc chắn.|A target peg differs from assured cash redemption.",
      "type": "application"
    },
    {
      "id": "da-q13",
      "los": 3,
      "question": "Mua sản phẩm spot có làm rủi ro lưu ký biến mất hoàn toàn không?|Does a spot product eliminate custody risk entirely?",
      "options": [
        "Không; có thể chuyển rủi ro sang cấp sản phẩm|No; risk can move to the product level",
        "Có luôn|Always",
        "Có nếu không tự giữ khóa|Yes without personal keys"
      ],
      "correct": 0,
      "explanation": "Không tự quản lý khóa khác không có lưu ký.|Avoiding personal key handling is not absence of custody.",
      "type": "application"
    },
    {
      "id": "da-q14",
      "los": 3,
      "question": "Mua 5 đơn vị giá 100, phí 1% tiền khớp, gas cố định 2 cùng tiền, không slippage/thuế khác. Tổng chi?|Buy 5 units at 100, fee 1% of executed value, fixed gas 2 in the same currency, no other slippage/tax. Total cost?",
      "options": [
        "507|507",
        "502|502",
        "505|505"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 500 cộng 5 phí cộng 2.|Numerical enrichment for the module outcomes. 500 plus 5 fee plus 2.",
      "type": "numerical"
    },
    {
      "id": "da-q15",
      "los": 3,
      "question": "Futures-based crypto ETF có nhất thiết giữ token trực tiếp không?|Must a futures-based crypto ETF directly hold the underlying token?",
      "options": [
        "Không; có thể tạo tiếp xúc qua futures và collateral|No; exposure can use futures and collateral",
        "Luôn giữ toàn bộ|Always fully holds tokens",
        "Mọi crypto ETF đều chỉ giữ futures|Every crypto ETF holds only futures"
      ],
      "correct": 0,
      "explanation": "Đính chính phân biệt đúng loại sản phẩm, không gộp tất cả.|The correction identifies a specific product type, not all products.",
      "type": "application"
    },
    {
      "id": "da-q16",
      "los": 3,
      "question": "Giá cổ phần sản phẩm 21, NAV mỗi cổ phần 20 cùng ngày/tiền. Premium phần trăm?|Product share price 21, per-share NAV 20 on matching date/currency. Premium percent?",
      "options": [
        "5|5",
        "1|1",
        "20|20"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. 21 chia 20 trừ 1.|Numerical enrichment for the module outcomes. 21 divided by 20 minus 1.",
      "type": "numerical"
    },
    {
      "id": "da-q17",
      "los": 3,
      "question": "Cổ phiếu công ty mining có luôn tái tạo token return chính xác không?|Do mining-company shares always replicate token returns?",
      "options": [
        "Không; còn doanh nghiệp, chi, nợ và quản trị|No; business, costs, debt and governance remain",
        "Luôn có|Always",
        "Có nếu dùng cùng token|Yes with the same token"
      ],
      "correct": 0,
      "explanation": "Quyền vốn chủ doanh nghiệp khác coin.|Corporate equity differs from a coin.",
      "type": "application"
    },
    {
      "id": "da-q18",
      "los": 3,
      "question": "Ví dụ cấu trúc Mỹ trong bản tin 2024 có áp mọi ETP toàn cầu mãi mãi không?|Does a 2024 US structure illustration permanently apply to every global ETP?",
      "options": [
        "Không; phải đọc sản phẩm, nơi và tài liệu hiện hành|No; inspect the product, jurisdiction and current documentation",
        "Có luôn|Always",
        "Có nếu tên ETF|Yes with ETF in the name"
      ],
      "correct": 0,
      "explanation": "Không biến nguồn lịch sử thành quy tắc toàn cầu.|Do not turn historical material into a global rule.",
      "type": "application"
    },
    {
      "id": "da-q19",
      "los": 4,
      "question": "Thị trường 24/7 có bảo đảm đủ độ sâu và rút tiền bất cứ lúc nào không?|Does 24/7 trading ensure depth and withdrawals at any time?",
      "options": [
        "Không; giá giao dịch khác khả năng bán/rút|No; quotes differ from executable sales/withdrawals",
        "Có luôn|Always",
        "Có nếu có ứng dụng|Yes with an app"
      ],
      "correct": 0,
      "explanation": "Cần stress thanh khoản và quyền kiểm soát.|Stress liquidity and control rights.",
      "type": "application"
    },
    {
      "id": "da-q20",
      "los": 4,
      "question": "Vốn 1.000, futures PL−50, lãi bảo đảm 10, phí 5, không dòng khác. Return phần trăm?|Capital 1,000, futures PL−50, collateral income 10, fees 5, no other flows. Return percent?",
      "options": [
        "−4,5|−4.5",
        "−5|−5",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Cuối 955 trên 1.000.|Numerical enrichment for the module outcomes. Ending 955 on initial 1,000.",
      "type": "numerical"
    },
    {
      "id": "da-q21",
      "los": 4,
      "question": "Tăng token thưởng có tự bảo đảm tăng tỷ lệ kinh tế hoặc lợi nhuận tiền không?|Do reward tokens guarantee a larger economic share or positive money return?",
      "options": [
        "Không; xem giá, cung mới, phí, khóa và phạt|No; consider price, issuance, fees, lockups and penalties",
        "Luôn có|Always",
        "Có nếu yield dương|Yes with a positive yield"
      ],
      "correct": 0,
      "explanation": "Tách số lượng khỏi giá trị và quyền.|Separate quantity from value and rights.",
      "type": "application"
    },
    {
      "id": "da-q22",
      "los": 4,
      "question": "Lỗ 50% giá trị đầu, không dòng khác. Cần tăng bao nhiêu phần trăm từ đáy để hồi?|Lose 50% of initial value, no other flows. Percent gain from the trough needed to recover?",
      "options": [
        "100|100",
        "50|50",
        "25|25"
      ],
      "correct": 0,
      "explanation": "Bài số mở rộng theo mục tiêu module. Từ 50 về 100 cần tăng 50 trên 50.|Numerical enrichment for the module outcomes. Recovering from 50 to 100 requires 50 over 50.",
      "type": "numerical"
    },
    {
      "id": "da-q23",
      "los": 4,
      "question": "Oracle, bridge và quyền admin có phải rủi ro ngoài biến động giá không?|Are oracle, bridge and admin-key risks additional to price volatility?",
      "options": [
        "Có; có thể gây tổn thất dù mô hình giá không dự báo|Yes; losses can occur outside a price-volatility model",
        "Không vì ledger có hash|No because ledgers use hashes",
        "Không nếu có audit|No with an audit"
      ],
      "correct": 0,
      "explanation": "Phải nhìn chuỗi phụ thuộc công nghệ và quản trị.|Inspect technology and governance dependencies.",
      "type": "application"
    },
    {
      "id": "da-q24",
      "los": 4,
      "question": "Seed phrase thật có cần cho bài học và thẩm định nội dung này không?|Is a real seed phrase needed for these lessons or content checks?",
      "options": [
        "Không; toàn bộ ví dụ giả lập, không kết nối ví|No; examples are fictional and require no wallet connection",
        "Có để tính lợi nhuận|Yes to calculate returns",
        "Có để kiểm tra NFT|Yes to inspect an NFT"
      ],
      "correct": 0,
      "explanation": "Không cung cấp thông tin điều khiển tài sản thật.|Do not provide actual asset-control credentials.",
      "type": "application"
    }
  ],
  "losLinks": [
    [
      [
        "da-dlt-c",
        "da-consensus-c",
        "da-tokenize-c",
        "da-smart-c"
      ],
      []
    ],
    [
      [
        "da-types-c",
        "da-stable-c",
        "da-supply-c",
        "da-stake-c"
      ],
      [
        "da-marketcap",
        "da-fdv",
        "da-token-return"
      ]
    ],
    [
      [
        "da-custody-c",
        "da-spot-c",
        "da-futures-c"
      ],
      [
        "da-purchase-cost",
        "da-premium"
      ]
    ],
    [
      [
        "da-liquidity-c",
        "da-smart-c",
        "da-custody-c",
        "da-stake-c",
        "da-stable-c"
      ],
      [
        "da-token-return",
        "da-futures-return",
        "da-recovery"
      ]
    ]
  ],
  "recall": "Một công nghệ sổ cái tốt có tự là khoản đầu tư token tốt không? Hãy nối quyền, cung, giá, lưu ký và phương tiện.|Does good ledger technology automatically make a good token investment? Connect rights, supply, price, custody and vehicle structure.",
  "recallAnswer": "Không. Cần quyền kinh tế, cách giữ giá trị, giá mua, cung, dòng tiền hoặc nguồn cầu, phí và rủi ro. Phân biệt spot với futures-based, token với cổ phần, thưởng đơn vị với lợi nhuận tiền và giá mục tiêu stablecoin với quyền đổi.|No. Examine economic rights, value capture, entry price, supply, cash or demand, fees and risk. Distinguish spot from futures-based exposure, tokens from equity, unit rewards from money returns and stablecoin targets from redemption rights."
});})();
