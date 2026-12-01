/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-issuance-trading",
  "batch": 52,
  "pdfPage": 19,
  "moduleTitle": "Fixed-Income Issuance and Trading",
  "title": "Phát hành, giao dịch và bond index|Fixed-Income Issuance and Trading",
  "lead": "Thị trường trái phiếu gồm nhiều claim của cùng issuer và nhiều cách giao dịch. Phân đoạn thị trường giúp chọn benchmark, hiểu liquidity và phân biệt tiền huy động với tiền chuyển giữa investor.|Bond markets contain many claims from the same issuer and several trading mechanisms. Market segmentation helps choose benchmarks, understand liquidity and separate financing from transfers between investors.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-issuance-and-trading"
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
    "Phân đoạn thị trường nợ và giải thích nhu cầu của issuer/investor.|Segment debt markets and explain issuer/investor needs.",
    "Phân loại bond indexes và diễn giải cách cấu thành.|Classify bond indexes and interpret their construction.",
    "So sánh phát hành/giao dịch bond với equity và phân biệt primary/secondary.|Compare bond/equity issuance and trading and distinguish primary/secondary markets."
  ],
  "losLinks": [
    [
      [
        "fi3-segment",
        "fi3-investors"
      ],
      []
    ],
    [
      [
        "fi3-index",
        "fi3-rebalance"
      ],
      [
        "fi3-weight",
        "fi3-index-return"
      ]
    ],
    [
      [
        "fi3-primary",
        "fi3-secondary",
        "fi3-spread"
      ],
      [
        "fi3-proceeds",
        "fi3-spread-cash"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi3-segments",
      "title": "1. Một bond nằm trong nhiều phân đoạn|1. A bond belongs to several segments",
      "text": "Đọc issuer sector, currency, maturity, credit quality, collateral, coupon structure và jurisdiction trước khi gán nhãn thị trường. Một corporate USD bond có thể đồng thời investment grade, senior unsecured, fixed rate và intermediate maturity. Money market thường tập trung kỳ hạn ngắn, trong khi capital market hỗ trợ nợ dài; ranh giới và eligibility theo chuẩn đang dùng. Không dùng currency thay domicile: issuer tại một nước vẫn có thể vay nhiều currency. Segment tốt giúp so những bonds có driver gần nhau thay vì so coupon bất kỳ.|Read issuer sector, currency, maturity, credit quality, collateral, coupon structure and jurisdiction before labeling the market. A USD corporate bond can simultaneously be investment grade, senior unsecured, fixed-rate and intermediate maturity. Money markets commonly focus on short maturities while capital markets support longer debt; boundaries and eligibility depend on the standard. Currency is not domicile: one issuer may borrow in several currencies. Segmentation supports comparable drivers rather than arbitrary coupon comparisons."
    },
    {
      "los": [
        1
      ],
      "id": "fi3-participants",
      "title": "2. Từ liability của investor tới công cụ phù hợp|2. Match investor liabilities to instruments",
      "text": "Money-market funds thường cần liquidity, maturity ngắn và eligibility nên có thể mua commercial paper. Insurers hoặc pension funds có liabilities dài có thể dùng bonds dài, nhưng còn capital, credit và cash-flow constraints. Distressed strategies của hedge funds có thể chịu restructuring risk để kiếm return, không có nghĩa mọi hedge fund chuyên distressed. Banks, households, central banks và asset managers có mục đích khác nhau. Các cặp ví dụ không là quy định độc quyền: mandate, currency, regulation và risk budget quyết định tập sản phẩm cụ thể.|Money-market funds often need liquidity, short maturity and eligibility and may hold commercial paper. Insurers or pension funds with long liabilities may use longer bonds, subject to capital, credit and cash-flow constraints. Distressed hedge-fund strategies may bear restructuring risk for return; not every hedge fund specializes in distressed debt. Banks, households, central banks and managers have different objectives. Illustrative pairings are not exclusive rules: mandates, currency, regulation and risk budgets determine actual eligible instruments."
    },
    {
      "los": [
        2
      ],
      "id": "fi3-index-types",
      "title": "3. Đọc eligibility trước khi dùng index|3. Read eligibility before using an index",
      "text": "Aggregate index có thể kết hợp government, corporate và securitized debt theo rules; sovereign, investment-grade, high-yield, inflation-linked hoặc maturity indexes thu hẹp universe. Kiểm tra currency, market size tối thiểu, rating rule, remaining maturity và loại coupon/option có được đưa vào không. Một global index unhedged chứa FX return đối với base currency; hedged version có hedge mechanics và costs, không chỉ bỏ dòng FX bằng tay. Không suy cùng nhãn aggregate sẽ có cùng constituents giữa providers.|Aggregate indexes may combine government, corporate and securitized debt under rules; sovereign, investment-grade, high-yield, inflation-linked or maturity indexes narrow the universe. Inspect currency, minimum size, rating rule, remaining maturity and coupon/option eligibility. An unhedged global index includes FX effects in the base currency; a hedged version has hedge mechanics and costs rather than simply deleting an FX line. The aggregate label does not ensure identical constituents across providers."
    },
    {
      "los": [
        2
      ],
      "id": "fi3-index-weight",
      "title": "4. Nhiều debt outstanding có thể tạo weight lớn|4. More outstanding debt can mean greater weight",
      "text": "Market-value weighting dùng giá trị thị trường eligible debt, gồm nhiều issues của một issuer. Một issuer vay nhiều có thể chiếm weight cao; weight không là bình chọn chất lượng tín dụng hoặc expected return. Khác cổ phiếu, bonds liên tục gần maturity, bị call, đổi rating và phát hành mới, làm universe turnover cao. Sampling có thể giảm số issues phải mua nhưng tạo tracking risk. Không so raw principal weights với market-value index nếu prices khác par; ghi rõ price convention và cách xử lý AI theo methodology.|Market-value weighting uses eligible debt market value, potentially many issues from one issuer. Heavy borrowers may have high weights; weights do not endorse credit quality or expected return. Unlike shares, bonds continually approach maturity, get called, change ratings and are newly issued, increasing turnover. Sampling can reduce the number of issues held but introduces tracking risk. Do not substitute principal weights for market-value weights when prices differ from par; specify price and accrued-interest treatment under the methodology."
    },
    {
      "los": [
        2
      ],
      "id": "fi3-total-return",
      "title": "5. Coupon, rebalancing và giá dùng cho index|5. Coupons, rebalancing and index marks",
      "text": "Bond total return gồm price change, accrued income và coupon/reinvestment theo methodology. Index quote có thể dùng evaluated prices khi issue ít giao dịch; mark không bảo đảm có thể khớp một lệnh lớn tại đó. Rebalancing thay eligible holdings vào dates quy định; rating downgrade hoặc remaining maturity thấp có thể làm một bond rời index mà không maturity ngay. Với một kỳ không flows/rebalance và weights đầu kỳ, index return bằng weighted component total returns. Nếu có flows, hedge hoặc intra-period changes, phải theo full methodology thay vì áp máy móc một dòng weighted average.|Bond total return includes price changes, accrued income and coupon/reinvestment according to methodology. Thin issues may use evaluated marks that are not guaranteed executable for a large order. Rebalancing changes eligible holdings on specified dates; downgrades or low remaining maturity can remove a bond before redemption. For one period without flows/rebalancing and with opening weights, return is the weighted component total return. Flows, hedging or intra-period changes require full methodology rather than mechanical averaging."
    },
    {
      "los": [
        3
      ],
      "id": "fi3-primary-section",
      "title": "6. Primary market: issuer nhận vốn|6. Primary markets: financing the issuer",
      "text": "Ở new issue, issuer bán claim mới, nhận gross proceeds và chịu fees để có net proceeds. Syndicate có thể bookbuild và underwriting; firm commitment thường yêu cầu underwriter mua securities rồi bán lại, chịu rủi ro phần chưa bán theo contract. Best efforts thường là nỗ lực placement như agent, không bảo đảm bán hết hoặc toàn bộ proceeds, theo terms. Auction phân bổ theo bids và rules; private placement thường giới hạn access/transfer theo pháp luật áp dụng. Reopening thêm lượng cho một line hiện hữu khác việc investor bán lại. Shelf registration có thể hỗ trợ nhiều offerings trong thời hạn và điều kiện cụ thể, không bảo đảm chắc bán hoặc cùng giá.|In a new issue the issuer sells new claims, receives gross proceeds and pays fees to reach net proceeds. Syndicates may bookbuild and underwrite; under firm commitment the underwriter commonly purchases and resells securities, bearing unsold-placement risk under the contract. Best efforts commonly means an agent attempts placement without guaranteeing full sale or proceeds, subject to terms. Auctions allocate under bids and rules; private placements often restrict access/transfer under applicable law. A reopening adds supply to an existing line, unlike a holder resale. Shelf registration can facilitate offerings within specified conditions, but guarantees neither placement nor price."
    },
    {
      "los": [
        3
      ],
      "id": "fi3-secondary-section",
      "title": "7. Secondary market: claim đổi chủ|7. Secondary markets: claims change hands",
      "text": "Secondary sale chuyển claim đang tồn tại giữa holders; tiền bán thường về seller chứ không issuer. Bond OTC dealer markets, RFQ, electronic venues và exchange trading có thể cùng tồn tại. Dealer có thể giao dịch bằng balance sheet của mình; agent hỗ trợ execution với cơ chế phí khác. OTC không có nghĩa không regulation hoặc không dữ liệu. Một issuer có nhiều maturities, currencies và covenants, nên liquidity của một line không đại diện mọi bond cùng tên.|Secondary sales transfer existing claims between holders; proceeds ordinarily go to the seller rather than issuer. OTC dealers, RFQ, electronic venues and exchanges can coexist. Dealers may trade from their balance sheets; agents facilitate execution under another fee model. OTC does not mean no regulation or information. Multiple maturities, currencies and covenants mean one line’s liquidity need not represent all of an issuer’s bonds."
    },
    {
      "los": [
        3
      ],
      "id": "fi3-liquidity",
      "title": "8. Bid/ask và khả năng thực hiện|8. Bid/ask and execution",
      "text": "Investor bán vào dealer bid và mua ở ask, nếu quote executable cho đúng size và thời điểm. Chênh quote per 100 đổi sang currency bằng position face; spread không phải yield spread hoặc total cost đầy đủ. Market depth, time since trade, inventory, funding và stress ảnh hưởng liquidity. Last traded price có thể cũ; evaluated price dùng cho NAV không phải lời hứa thực hiện. Trước giao dịch ghi size, side, settlement, clean/full và fees; mid-price chỉ là reference, không là giá chắc nhận.|Investors sell at a dealer bid and buy at ask when quotes are executable for the size and time. Convert a per-100 quote spread to cash using position face; this is not a yield spread or total all-in cost. Depth, trade age, inventory, funding and stress affect liquidity. Last prices may be stale; an evaluated NAV mark is not an execution promise. Record size, side, settlement, clean/full convention and fees; mid-price is a reference rather than guaranteed execution."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi3-equity",
      "title": "9. Vì sao không sao chép nguyên cách nhìn equity?|9. Why not copy equity-market intuition?",
      "text": "Equity đại diện residual ownership thường không có maturity; debt có maturity hoặc repayment terms và thứ tự claim. Một công ty thường có nhiều bond lines nhưng số equity classes ít hơn; bond events tạo nhu cầu refinance và index turnover. Cả hai có primary financing và secondary transfer, public/private access và costs. Không khẳng định mọi equity đều trên exchange hay mọi bond đều OTC. Chọn benchmark và execution theo chính security, không chỉ tên issuer.|Equity represents residual ownership, usually without maturity; debt has repayment terms and priority. A company commonly has many bond lines and fewer equity classes; bond events create refinancing and index turnover. Both have primary financing, secondary transfers, public/private access and costs. Not all equity is exchange-traded and not all bonds are OTC. Choose benchmarks and execution for the specific security, not only issuer name."
    }
  ],
  "concepts": [
    {
      "id": "fi3-segment",
      "title": "Phân đoạn thị trường nợ|Debt-market segment",
      "preview": "Nhiều tiêu chí cùng mô tả instrument.|Several criteria describe an instrument.",
      "text": "Currency, issuer, maturity, credit và structure cần đọc cùng. Currency không bằng domicile.|Read currency, issuer, maturity, credit and structure together. Currency is not domicile.",
      "example": "Corporate USD IG là nhiều thuộc tính, không một thuộc tính.|Corporate USD IG combines several attributes.",
      "aliases": [
        "phân đoạn thị trường",
        "market segmentation"
      ],
      "related": []
    },
    {
      "id": "fi3-investors",
      "title": "Nhu cầu investor|Investor needs",
      "preview": "Tài sản cần phù hợp liabilities và mandate.|Assets must fit liabilities and mandate.",
      "text": "Horizon, liquidity, capital và eligibility ảnh hưởng chọn bond. Ví dụ investor không là luật độc quyền.|Horizon, liquidity, capital and eligibility affect selection. Investor examples are not exclusive rules.",
      "example": "MMF có thể mua CP nếu đủ điều kiện.|An MMF may buy eligible CP.",
      "aliases": [
        "money-market funds",
        "liability matching"
      ],
      "related": []
    },
    {
      "id": "fi3-index",
      "title": "Bond index|Bond index",
      "preview": "Universe và rules xác định benchmark.|Universe and rules define the benchmark.",
      "text": "Đọc eligibility, weighting, currency và return methodology. Weight cao không là khuyến nghị.|Read eligibility, weights, currency and return methodology. A large weight is not a recommendation.",
      "example": "Hedged và unhedged global indexes khác FX treatment.|Hedged and unhedged global indexes treat FX differently.",
      "aliases": [
        "bond index",
        "market-value weighting"
      ],
      "related": []
    },
    {
      "id": "fi3-rebalance",
      "title": "Tái cân bằng index|Index rebalancing",
      "preview": "Cập nhật constituents theo rules.|Update constituents under rules.",
      "text": "Rating/maturity changes và new issues có thể thay index. Evaluated price không là executable price.|Ratings, maturities and new issues can change an index. Evaluated is not necessarily executable.",
      "example": "Bond rời maturity bucket trước maturity thật.|A bond can leave a maturity bucket before actual redemption.",
      "aliases": [
        "rebalancing",
        "evaluated prices"
      ],
      "related": []
    },
    {
      "id": "fi3-primary",
      "title": "Thị trường sơ cấp|Primary market",
      "preview": "Phát hành claim mới huy động vốn.|New claims raise financing.",
      "text": "Gross proceeds trừ fees cho net; new issue khác resale. Face không luôn bằng cash nhận.|Gross less fees gives net; new issuance differs from resale. Face need not equal received cash.",
      "example": "Face 1.000 tại 98, fees 5 → net 975.|Face 1,000 at 98 less fees 5 → net 975.",
      "aliases": [
        "primary market",
        "thị trường sơ cấp"
      ],
      "related": []
    },
    {
      "id": "fi3-secondary",
      "title": "Thị trường thứ cấp|Secondary market",
      "preview": "Chuyển claim hiện hữu.|Transfer existing claims.",
      "text": "Seller nhận cash; obligation của issuer không tự đổi. Không là vốn mới cho issuer.|Seller receives cash; issuer obligations do not automatically change. Not new issuer financing.",
      "example": "Quỹ bán bond đang giữ cho quỹ khác.|One fund sells its existing bond to another.",
      "aliases": [
        "secondary market",
        "thị trường thứ cấp",
        "RFQ"
      ],
      "related": []
    },
    {
      "id": "fi3-spread",
      "title": "Bid/ask spread|Bid/ask spread",
      "preview": "Giá mua và bán của dealer khác nhau.|Dealer buying and selling prices differ.",
      "text": "Investor thường mua ask và bán bid trong quote cho phép. Không phải credit yield spread.|Investors normally buy at ask and sell at bid within quote conditions. Not a credit yield spread.",
      "example": "99,8/100,2 tạo spread 0,4 trên 100 face.|99.8/100.2 gives a 0.4 spread per 100 face.",
      "aliases": [
        "bid/ask",
        "bid-ask spread"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi3-proceeds",
      "name": "Tiền phát hành ròng|Net issuance proceeds",
      "eq": "N=frac(F×Q;100)−Fees",
      "vars": "F: face phát hành; Q: issue price per 100; Fees: phí tiền; N: net cash; giả AI 0 và không dòng khác.|F: issued face; Q: issue price per 100; Fees: currency fees; N: net cash; AI 0 and no other flows.",
      "example": "1.000×98/100−5=975.|1,000×98/100−5=975.",
      "trap": "Redemption principal vẫn theo contract.|Redemption principal still follows the contract."
    },
    {
      "id": "fi3-weight",
      "name": "Weight market-value|Market-value weight",
      "eq": "w_i=frac(MV_i;ΣMV_j)",
      "vars": "MV_i: eligible market value issue i cùng currency/base/convention; ΣMV_j: tổng universe; w_i: tỷ trọng decimal.|MV_i: eligible issue value in consistent base/convention; ΣMV_j: universe total; w_i: decimal weight.",
      "example": "80/(80+20)=80%.|80/(80+20)=80%.",
      "trap": "Không thay market value bằng principal khi price khác.|Do not replace market value with principal when prices differ."
    },
    {
      "id": "fi3-index-return",
      "name": "Return một kỳ với weights đầu kỳ|One-period opening-weight return",
      "eq": "R=Σw_i×R_i",
      "vars": "w_i: weights đầu kỳ tổng 1; R_i: component total return; R: index return; không flows/rebalance trong kỳ.|w_i: opening weights summing to 1; R_i: component total returns; R: index return; no intra-period flows/rebalance.",
      "example": "80%×5%+20%×0%=4%.|80%×5%+20%×0%=4%.",
      "trap": "Không dùng price-only return gọi total return.|Do not call price-only returns total returns."
    },
    {
      "id": "fi3-spread-cash",
      "name": "Chênh bid/ask bằng tiền|Bid/ask cash spread",
      "eq": "Cost=frac(F×(Ask−Bid);100)",
      "vars": "F: face position; Ask/Bid: executable quotes per 100 cùng settlement; Cost: round-trip spread nếu quote không đổi, chưa fees/AI changes.|F: position face; Ask/Bid: executable per-100 quotes with matching settlement; Cost: unchanged-quote round-trip spread before fees/AI changes.",
      "example": "2 triệu×(100,2−99,8)/100=8.000.|2 million×(100.2−99.8)/100=8,000.",
      "trap": "One-way so mid là một nửa chỉ khi mid ở chính giữa.|One-way versus mid is half only with an arithmetic midpoint."
    }
  ],
  "examples": [
    {
      "id": "fi3-case-proceeds",
      "los": [
        1,
        3
      ],
      "title": "Issuer nhận tiền lần nào?|When does the issuer receive cash?",
      "facts": "New face 1.000 USD, issue quote 98, fees 5, AI 0. Một tháng sau holder bán claim này cho investor khác ở 99; bỏ AI/fees riêng giao dịch sau.|New face $1,000, issue quote 98, fees 5, AI 0. A month later the holder sells it to another investor at 99; ignore AI/fees for that later trade.",
      "answer": "New issue gross 980, net issuer 975; debt face 1.000 không đổi vì bán discount. Secondary cash 990 về seller, không thêm 990 vào vốn issuer. Người mua mới tiếp nhận claim với terms hiện hữu.|New gross 980, issuer net 975; face remains 1,000 despite discount issuance. Secondary cash 990 goes to the seller, not additional issuer capital. The buyer receives the existing contractual claim."
    },
    {
      "id": "fi3-case-index",
      "los": [
        2
      ],
      "title": "Index lớn không nghĩa chất lượng tốt nhất|Large index weight is not a quality ranking",
      "facts": "Hai eligible sleeves có MV đầu 80 và 20 triệu, returns cả kỳ 5% và 0%, đã gồm coupon; không flows/rebalance, cùng currency. Sleeve đầu là một issuer vay nhiều.|Two eligible sleeves have opening market values 80 and 20 million, period total returns 5% and 0%, including coupons; no flows/rebalancing, same currency. The first is a heavy borrower.",
      "answer": "Weights 80%/20%, return 4%, terminal wealth 104 gồm coupon được giữ hoặc reinvest theo total-return assumption. Weight lớn phản ánh eligible debt value, không credit endorsement. Cần xem concentration limits của mandate và methodology trước replication.|Weights 80%/20%, return 4%, terminal wealth 104 including retained or reinvested coupons under the total-return assumption. High weight reflects eligible debt value, not a credit endorsement. Inspect mandate concentration limits and methodology before replication."
    },
    {
      "id": "fi3-case-execution",
      "los": [
        3
      ],
      "title": "Chi phí spread của lệnh lớn|A large order’s spread cost",
      "facts": "Dealer executable bid/ask 99,8/100,2 trên face 2 triệu USD, cùng settlement, AI 0, chưa fees; giả quotes không đổi cho mua rồi bán ngay.|Dealer executable bid/ask 99.8/100.2 for $2 million face, matching settlement, AI 0, no fees; quotes unchanged for an immediate purchase and resale.",
      "answer": "Mua ask tốn 2.004.000, bán bid nhận 1.996.000, chênh 8.000. So mid 100, cost một chiều 4.000. Không chuyển 0,4 quote points thành credit spread 40 bp vì yield cần cash schedule và price/yield relation.|Buying at ask costs 2,004,000; selling at bid receives 1,996,000; spread 8,000. Versus mid 100, one-way cost 4,000. Do not label 0.4 quote points a 40-bp credit spread; yield needs a cash schedule and price/yield conversion."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi3-q01",
      "question": "Issuer Việt Nam vay USD. Currency có tự xác định domicile không?|A Vietnamese issuer borrows USD. Does currency determine domicile?",
      "options": [
        "Không, là hai thuộc tính khác|No, they are distinct",
        "Có, issuer trở thành Mỹ|Yes, the issuer becomes US",
        "Có nếu coupon fixed|Yes if coupon is fixed"
      ],
      "correct": 0,
      "explanation": "Đọc legal entity và currency riêng.|Read entity and currency separately.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi3-q02",
      "question": "Investor cần liquidity ngắn và mandate MMF. Công cụ thường phù hợp để xét eligibility?|An investor needs short liquidity under an MMF mandate. Which is commonly considered subject to eligibility?",
      "options": [
        "Commercial paper kỳ hạn ngắn|Short-term commercial paper",
        "Chỉ distressed debt dài|Only long distressed debt",
        "Mọi bond bất kể tenor|Any bond regardless of tenor"
      ],
      "correct": 0,
      "explanation": "Đây là matching nhu cầu, không giấy phép mua mọi CP.|This matches needs, not permission to buy every CP.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi3-q03",
      "question": "Insurer có liabilities dài. Điều gì còn cần ngoài maturity matching?|An insurer has long liabilities. What else matters beyond maturity matching?",
      "options": [
        "Credit, liquidity, currency và capital constraints|Credit, liquidity, currency and capital constraints",
        "Chỉ coupon cao nhất|Only the highest coupon",
        "Không cần kiểm tra mandate|No mandate check"
      ],
      "correct": 0,
      "explanation": "Matching không bỏ risk và quy định.|Matching does not remove risk or regulation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi3-q04",
      "question": "Distressed debt thường gắn với ví dụ investor nào?|Distressed debt commonly fits which illustrative investor?",
      "options": [
        "Hedge fund có distressed strategy|A hedge fund with a distressed strategy",
        "Mọi MMF phải mua|Every MMF must buy it",
        "Chỉ central bank được mua|Only central banks may buy it"
      ],
      "correct": 0,
      "explanation": "Strategy cụ thể, không mọi hedge fund.|A specific strategy, not every hedge fund.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi3-q05",
      "question": "Hai bonds cùng issuer có currency và seniority khác. Có thể xem risk đồng nhất?|Two bonds of one issuer differ in currency and seniority. Treat their risk as identical?",
      "options": [
        "Không; security-level terms khác|No; security-level terms differ",
        "Có vì cùng tên|Yes because issuer name matches",
        "Có nếu cùng coupon|Yes if coupons match"
      ],
      "correct": 0,
      "explanation": "Entity name không thay claim terms.|Issuer name does not replace claim terms.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi3-q06",
      "question": "Nhóm market segmentation nào hợp lý?|Which segmentation set is useful?",
      "options": [
        "Issuer, credit, currency, maturity, structure|Issuer, credit, currency, maturity, structure",
        "Chỉ giá share issuer|Only issuer share price",
        "Chỉ brand name|Only brand name"
      ],
      "correct": 0,
      "explanation": "Nhiều trục giúp tìm comparable instruments.|Multiple axes support comparable instruments.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi3-q07",
      "question": "MV eligible 80 và 20, không issue khác. Weight đầu?|Eligible MV 80 and 20, no other issues. First weight?",
      "options": [
        "80%|80%",
        "50%|50%",
        "400%|400%"
      ],
      "correct": 0,
      "explanation": "80/100.|80/100.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi3-q08",
      "question": "Weights đầu 80%/20%, total returns 5%/0%, không flows/rebalance. Return index?|Opening weights 80%/20%, total returns 5%/0%, no flows/rebalance. Index return?",
      "options": [
        "4%|4%",
        "2,5%|2.5%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "Weighted average dùng weights đầu kỳ.|Use opening weights for the weighted average.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi3-q09",
      "question": "High market-value debt weight chứng minh điều gì?|What does a large debt market-value weight establish?",
      "options": [
        "Eligible outstanding value lớn tương đối|Large relative eligible outstanding value",
        "Credit quality tốt nhất|The best credit quality",
        "Default probability bằng 0|Zero default probability"
      ],
      "correct": 0,
      "explanation": "Nợ nhiều không là endorsement.|More debt is not an endorsement.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi3-q10",
      "question": "Bond bị loại khỏi maturity index trước ngày maturity thật. Có mâu thuẫn?|A bond leaves a maturity index before actual redemption. Contradiction?",
      "options": [
        "Không; remaining-tenor eligibility có thể thay|No; remaining-tenor eligibility can change",
        "Có; chỉ default mới rời index|Yes; only default removes a bond",
        "Có; indexes không rebalance|Yes; indexes never rebalance"
      ],
      "correct": 0,
      "explanation": "Eligibility rule có thể loại bond còn sống.|Rules can remove an outstanding bond.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi3-q11",
      "question": "Evaluated mark có bảo đảm khớp lệnh lớn không?|Does an evaluated mark guarantee a large-order fill?",
      "options": [
        "Không; cần executable quote và depth|No; executable quotes and depth matter",
        "Có vì dùng cho NAV|Yes because used for NAV",
        "Có nếu issue IG|Yes for IG issues"
      ],
      "correct": 0,
      "explanation": "Valuation mark và executable price khác.|Valuation marks differ from executable prices.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi3-q12",
      "question": "Global unhedged index so với hedged có thể khác do đâu?|Why can a global unhedged index differ from a hedged version?",
      "options": [
        "FX exposure và hedge mechanics/costs|FX exposure and hedge mechanics/costs",
        "Hedged luôn không rủi ro|Hedged is always riskless",
        "Unhedged bỏ coupon|Unhedged omits coupons"
      ],
      "correct": 0,
      "explanation": "Hedging thay FX treatment, không xóa mọi risk.|Hedging changes FX treatment, not every risk.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi3-q13",
      "question": "New face 1.000, issue 98 per 100, fees 5, AI 0. Net proceeds?|New face 1,000, issue 98 per 100, fees 5, AI 0. Net proceeds?",
      "options": [
        "975|975",
        "995|995",
        "1.000|1,000"
      ],
      "correct": 0,
      "explanation": "Gross 980 trừ fees 5.|Gross 980 less fees 5.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi3-q14",
      "question": "Quỹ bán existing bond cho quỹ khác. Cash bán thường về ai?|A fund sells an existing bond to another fund. Who normally receives proceeds?",
      "options": [
        "Seller|Seller",
        "Issuer|Issuer",
        "Trustee làm lợi nhuận|Trustee as profit"
      ],
      "correct": 0,
      "explanation": "Đây là secondary transfer.|This is a secondary transfer.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi3-q15",
      "question": "Bid/ask 99,8/100,2, face 2 triệu, AI 0, quotes không đổi, no fees. Round-trip spread cash?|Bid/ask 99.8/100.2, face 2 million, AI 0, unchanged quotes, no fees. Round-trip spread cash?",
      "options": [
        "8.000|8,000",
        "4.000|4,000",
        "800|800"
      ],
      "correct": 0,
      "explanation": "0,4/100×2 triệu.|0.4/100 times 2 million.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi3-q16",
      "question": "Investor muốn mua ở quote executable. Thông thường dùng bên nào?|An investor wants to buy at an executable quote. Which side normally applies?",
      "options": [
        "Ask|Ask",
        "Bid|Bid",
        "Mid chắc chắn|Guaranteed mid"
      ],
      "correct": 0,
      "explanation": "Dealer bán tại ask.|The dealer sells at ask.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi3-q17",
      "question": "OTC có nghĩa không luật và không dữ liệu không?|Does OTC mean unregulated and no data?",
      "options": [
        "Không|No",
        "Có, luôn|Yes, always",
        "Chỉ khi bond sovereign|Only for sovereign bonds"
      ],
      "correct": 0,
      "explanation": "Venue structure không tự xác định mọi rule/transparency.|Venue structure does not determine every rule or transparency condition.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi3-q18",
      "question": "Bond market khác broad equity market thường ở đâu?|What commonly distinguishes bonds from broad equity markets?",
      "options": [
        "Nhiều issues/issuer và finite maturity tạo turnover|Many issues per issuer and finite maturities create turnover",
        "Mọi bond có cùng rights|Every bond has identical rights",
        "Equity không có secondary market|Equity lacks a secondary market"
      ],
      "correct": 0,
      "explanation": "Cần security-level benchmark/execution.|Security-level benchmarking/execution matters.",
      "type": "application"
    }
  ],
  "recall": "Index dùng để benchmark phải được kiểm tra những gì?|What must be checked before using an index as a benchmark?",
  "recallAnswer": "Universe, eligibility, weights, currency/hedge, return treatment, rebalancing và khả năng thực hiện; weight không là credit opinion.|Universe, eligibility, weights, currency/hedging, returns, rebalancing and implementation; a weight is not a credit opinion."
});})();
