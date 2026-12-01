/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-returns",
  "batch": 41,
  "pdfPage": 16,
  "moduleTitle": "Sources of Equity Returns",
  "title": "Nguồn lợi suất và các sự kiện cổ phần|Sources of Equity Returns",
  "lead": "Tính lợi suất từ toàn bộ giá trị nhà đầu tư nhận được; tách phân phối tiền, thay đổi đơn vị cổ phần và thay đổi thật của giá trị doanh nghiệp.|Measure return from all investor value received; separate cash distributions, share-unit changes and genuine changes in business value.",
  "refs": [
    [
      "CFA · Equity Valuation: Concepts and Basic Tools (2026 background)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools"
    ],
    [
      "FINRA · Rule 11140, ex-dividend arrangements",
      "https://www.finra.org/rules-guidance/rulebooks/finra-rules/11140"
    ],
    [
      "SEC · Stocks",
      "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"
    ]
  ],
  "outcomes": [
    "Phân tích cổ tức, mua lại và chia tách cổ phần cùng mục đích sử dụng.|Analyze dividends, repurchases and share splits and their uses.",
    "Theo dõi các mốc xác định quyền và thanh toán cổ tức.|Trace dividend entitlement and payment chronology.",
    "Tính và diễn giải lợi suất giá và tổng lợi suất.|Calculate and interpret price and total returns."
  ],
  "losLinks": [
    [
      [
        "er-dividend",
        "er-repurchase",
        "er-split"
      ],
      [
        "er-split-count",
        "er-buyback"
      ]
    ],
    [
      [
        "er-exdate",
        "er-record"
      ],
      []
    ],
    [
      [
        "er-total",
        "er-reinvest"
      ],
      [
        "er-price",
        "er-total-return",
        "er-linked"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "er-cash",
      "title": "1. Cổ tức tiền mặt chuyển tiền chứ không tự tạo tiền|1. Cash dividends distribute value rather than create it",
      "text": "Cổ tức tiền mặt chuyển tài sản từ công ty sang người đủ điều kiện. Trong mô hình không thuế, không chi phí và không có thông tin mới, giá thường điều chỉnh theo khoản phân phối khi cổ phiếu chuyển sang không hưởng quyền. Tổng tiền và giá trị cổ phần của người nắm không tự tăng chỉ vì công ty trả tiền. Ngoài thực tế, giá còn chịu thông tin, cung cầu và thuế, nên mức giảm không nhất thiết đúng bằng cổ tức. Cổ tức thường xuyên có thể thể hiện chính sách ổn định; cổ tức đặc biệt phản ánh phân phối khác thường, không tự chứng minh lợi nhuận bền vững.|Cash dividends transfer assets from the issuer to eligible holders. Without taxes, costs or new information, price adjusts for the distribution when shares trade ex-entitlement. The holder’s combined cash and share value does not mechanically rise from payment alone. Actual prices also reflect information, order flow and taxes, so the adjustment need not exactly equal the dividend. Regular distributions can express a stable policy; special dividends do not themselves establish sustainable earnings."
    },
    {
      "los": [
        1
      ],
      "id": "er-buybacks",
      "title": "2. Mua lại: dòng tiền ra và mẫu số cùng thay đổi|2. Repurchases change cash and the share denominator",
      "text": "Mua lại dùng tiền công ty đổi lấy cổ phần từ người bán; các cổ đông không bán không trực tiếp nhận tiền ở giao dịch đó. Nếu mua cổ phần dưới giá trị nội tại trong mô hình, lợi ích mỗi cổ phần còn lại có thể tăng; mua quá cao có thể phá giá trị dù EPS tăng. EPS còn phụ thuộc nguồn tài trợ: tiền mặt mất lãi hoặc vay mới làm tăng chi phí lãi. Tính số cổ phần mua được, tiền ra và thu nhập sau ảnh hưởng tài trợ; không dùng EPS accretion như bằng chứng đủ về tạo giá trị.|A repurchase exchanges company cash for sellers’ shares; nonselling holders do not directly receive that payment. Buying below intrinsic value can benefit remaining shares in a model, while overpaying can destroy value despite higher EPS. Earnings also depend on funding: using cash loses interest and borrowing adds interest expense. Calculate shares retired, cash paid and funding-adjusted income; EPS accretion alone does not establish value creation."
    },
    {
      "los": [
        1
      ],
      "id": "er-splits",
      "title": "3. Chia tách, gộp và cổ tức cổ phiếu|3. Splits, reverse splits and stock dividends",
      "text": "Chia 2 lấy 1 biến 100 cổ phần thành 200, với giá lý thuyết mỗi cổ phần giảm một nửa nếu không có yếu tố khác. Gộp 1 lấy 5 biến 500 cổ phần thành 100 với giá lý thuyết gấp năm. Cổ tức cổ phiếu phát hành thêm cổ phần tỷ lệ cho người nắm, thường không tạo tiền mặt ngay. Giá trị doanh nghiệp, tỷ lệ sở hữu và dòng tiền tổng không tự tăng do đổi đơn vị. Dữ liệu giá lịch sử cần điều chỉnh nhất quán; không dùng giá trước split và giá sau split thô để tính một khoản lỗ tưởng tượng.|A two-for-one split turns 100 shares into 200 with half the theoretical price absent other changes. A one-for-five reverse split turns 500 into 100 with five times the price. Proportional stock dividends issue additional shares and ordinarily do not supply immediate cash. Business value, ownership percentage and total cash do not mechanically increase from a unit change. Historical prices need consistent adjustment; raw pre- and post-split prices can produce a fictitious loss."
    },
    {
      "los": [
        2
      ],
      "id": "er-dates",
      "title": "4. Bốn mốc phải đọc theo đúng vai trò|4. Four dates with different roles",
      "text": "Ngày công bố là lúc công ty thông báo quyết định và điều khoản. Ngày không hưởng quyền là mốc giao dịch mà người mua không nhận khoản phân phối đang xét theo quy tắc. Ngày đăng ký cuối cùng xác định danh sách có quyền theo hồ sơ; ngày thanh toán là lúc chi trả. Các mốc nối với chu kỳ thanh toán giao dịch và quy định thị trường, không cố định toàn cầu. Mua trước ex-date theo quy tắc thông thường khác mua đúng ex-date; việc tiền cổ tức đến sau không thay người đã được xác định có quyền.|Declaration announces the decision and terms. Ex-dividend date identifies when buyers no longer receive the distribution under the rules. Record date establishes the entitlement list; payment date is when cash is paid. These dates connect to settlement cycles and market rules rather than one global calendar. Buying before the ordinary ex-date differs from buying on it; later cash payment does not reassign previously established entitlement."
    },
    {
      "los": [
        2
      ],
      "id": "er-current-rule",
      "title": "5. Ví dụ Hoa Kỳ có phạm vi rõ|5. A scoped US example",
      "text": "Theo FINRA 11140 hiện hành, với phân phối thông thường nhỏ hơn 25%, thông tin xác định được cung cấp đúng hạn và ngày đăng ký là ngày làm việc, ex-date thường trùng record date trong cơ chế T+1. Phân phối lớn, ADR hoặc cổ phần nước ngoài, ngày không làm việc và thông báo trễ có cách xử lý riêng. Đây là ví dụ thị trường Hoa Kỳ, không phải quy tắc cho mọi cổ phiếu Việt Nam hay mọi thị trường. Khi làm bài, ưu tiên ngày ex-date đã được case hoặc sở giao dịch công bố thay vì suy máy móc từ record date.|Under current FINRA 11140, an ordinary distribution below 25% with timely definitive information and a business-day record date normally has ex-date equal to record date under T+1. Large distributions, ADRs or foreign shares, nonbusiness days and late information have separate treatment. This is a US example, not a rule for every Vietnamese or international share. Use the case’s or market’s announced ex-date instead of mechanically inferring it from record date."
    },
    {
      "los": [
        3
      ],
      "id": "er-returns-section",
      "title": "6. Price return và total return|6. Price return and total return",
      "text": "Lợi suất giá chỉ đo thay đổi giá so với vốn đầu kỳ. Tổng lợi suất cộng khoản phân phối mà nhà đầu tư thực sự được hưởng, cùng cơ sở thời gian, tiền tệ và thuế. Mua 100, cuối kỳ giá 98 và nhận cổ tức 5 thì lợi suất giá −2%, tổng đơn kỳ 3%, không phải lỗ 2%. Nếu có tái đầu tư trong kỳ, chia giai đoạn theo dòng tiền và liên kết tăng trưởng; không vừa cộng cổ tức vừa tính toàn bộ cổ phần mua từ cổ tức thêm lần nữa. Nêu rõ lợi suất gross hay net và có phí không.|Price return measures only price change relative to initial capital. Total return adds entitled distributions using matched timing, currency and tax treatment. Buying at 100, ending at 98 and receiving 5 gives −2% price return and 3% one-period total return. With intraperiod reinvestment, subdivide and link growth consistently; do not count both a dividend and the full value of reinvested shares twice. Specify gross versus net and whether fees are included."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "er-use",
      "title": "7. Tình huống phải dùng trong quản lý danh mục|7. Applying this in portfolio review",
      "text": "Khách hàng hỏi vì sao giá cổ phiếu giảm đúng ngày không hưởng quyền. Trước khi kết luận doanh nghiệp xấu đi, đối chiếu phân phối, sự kiện split, giá điều chỉnh và tin mới. Khi CEO khoe EPS tăng sau mua lại, kiểm tra tổng lợi nhuận, nguồn tiền và giá trả. Khi so hai khoản đầu tư, dùng cùng tổng lợi suất, cùng giai đoạn và cùng giả định tái đầu tư. Cách đọc này ngăn nhầm lẫn giữa tiền chuyển túi, đơn vị đo thay đổi và hiệu quả kinh tế thật.|If a client asks why a stock fell on ex-date, check distributions, splits, adjusted data and news before concluding the business deteriorated. When a CEO emphasizes post-buyback EPS growth, examine total income, funding and purchase price. Compare investments using matched total returns, periods and reinvestment assumptions. This separates transfers of value and unit changes from actual economic performance."
    }
  ],
  "concepts": [
    {
      "id": "er-dividend",
      "title": "Cổ tức tiền mặt|Cash dividend",
      "preview": "Tiền được phân phối cho người có quyền.|Cash distributed to entitled holders.",
      "text": "Quyền và thời điểm chi trả khác biến động giá trên sàn. Không xem cổ tức là lợi nhuận miễn phí.|Entitlement and payment differ from exchange price movements. A dividend is not free profit.",
      "example": "Giá 100 thành 95 cộng cổ tức 5 cho tổng 100 trong mô hình đơn giản.|Price 100 becomes 95 plus dividend 5, totaling 100 in a simple model.",
      "aliases": [
        "cổ tức tiền mặt",
        "cash dividend"
      ],
      "related": []
    },
    {
      "id": "er-repurchase",
      "title": "Mua lại cổ phần|Share repurchase",
      "preview": "Công ty dùng nguồn lực mua cổ phần từ người bán.|The issuer buys shares from sellers.",
      "text": "Tác động giá trị cần giá mua và chi phí cơ hội, không chỉ EPS. Nêu rõ mua lại có làm giảm số lưu hành trong case hay không.|Value effects require price and opportunity cost, not only EPS. Specify how the case treats outstanding shares.",
      "example": "Mua 10/100 cổ phần có thể giảm mẫu số còn 90.|Repurchasing ten of 100 shares can reduce the denominator to 90.",
      "aliases": [
        "mua lại",
        "share repurchase",
        "buyback"
      ],
      "related": []
    },
    {
      "id": "er-split",
      "title": "Chia tách cổ phiếu|Stock split",
      "preview": "Thay đổi số đơn vị cổ phần theo tỷ lệ.|A proportional change in share units.",
      "text": "Không tự tăng tỷ lệ sở hữu hay tổng giá trị. Điều chỉnh dữ liệu giá và cổ phần cùng cơ sở.|Does not mechanically increase ownership or aggregate value. Adjust price and share data consistently.",
      "example": "2:1 đổi 100×60 thành 200×30 theo lý thuyết.|A 2:1 split changes 100×60 to 200×30 theoretically.",
      "aliases": [
        "chia tách",
        "stock split"
      ],
      "related": []
    },
    {
      "id": "er-exdate",
      "title": "Ngày không hưởng quyền|Ex-dividend date",
      "preview": "Mốc người mua không nhận phân phối đang xét.|The date buyers no longer receive the distribution concerned.",
      "text": "Quan hệ với record date tùy thị trường và trường hợp. Không dùng quy tắc T+2 cũ cho mọi cơ chế.|Its relation to record date depends on market and circumstance. Do not apply an old T+2 rule universally.",
      "example": "Case công bố ex-date 10/6: mua đúng 10/6 không nhận theo giả định thông thường.|A case announces ex-date June 10: buying then does not receive it under ordinary assumptions.",
      "aliases": [
        "ngày không hưởng quyền",
        "ex-date",
        "ex-dividend date"
      ],
      "related": []
    },
    {
      "id": "er-record",
      "title": "Ngày đăng ký cuối cùng|Record date",
      "preview": "Mốc lập danh sách người có quyền.|The date establishing the entitlement register.",
      "text": "Cần kết nối với thanh toán và ex-date áp dụng. Không dùng payment date để xác định ai hưởng.|Connect it to applicable settlement and ex-date rules. Payment date does not determine who qualifies.",
      "example": "Danh sách chốt khác ngày tiền tới tài khoản.|Register entitlement differs from receipt of payment.",
      "aliases": [
        "ngày đăng ký cuối cùng",
        "record date"
      ],
      "related": []
    },
    {
      "id": "er-total",
      "title": "Tổng lợi suất|Total return",
      "preview": "Bao gồm biến động giá và phân phối theo cơ sở quy định.|Includes price changes and distributions on a specified basis.",
      "text": "Cần thống nhất tái đầu tư, thuế, phí và tiền tệ. Price return −2% không mô tả toàn bộ kết quả.|Match reinvestment, tax, fees and currency treatment. Price return −2% omits part of the result.",
      "example": "100 lên 98, cổ tức 5: tổng lợi suất 3%.|100 to 98 plus dividend 5 gives total return 3%.",
      "aliases": [
        "tổng lợi suất",
        "total return"
      ],
      "related": []
    },
    {
      "id": "er-reinvest",
      "title": "Tái đầu tư phân phối|Distribution reinvestment",
      "preview": "Dùng tiền nhận mua thêm tài sản theo thời điểm và giá.|Using received cash to buy assets at specified times and prices.",
      "text": "Lợi suất nhiều kỳ phụ thuộc tăng trưởng vốn sau mỗi lần phân phối. Không cộng số học cho lợi suất kép.|Multiperiod return depends on capital growth after distributions. Do not add period returns to obtain compounded return.",
      "example": "10% rồi −5% cho tăng trưởng tổng 4,5%.|10% then −5% compounds to 4.5%.",
      "aliases": [
        "tái đầu tư",
        "reinvestment"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "er-split-count",
      "name": "Số cổ phần sau split|Post-split shares",
      "eq": "N₁=N₀×s",
      "vars": "N₀ số cũ; N₁ số mới; s cổ phần mới trên mỗi cổ phần cũ; giá lý thuyết P₁=P₀/s.|N₀ old shares; N₁ new shares; s new per old share; theoretical price P₁=P₀/s.",
      "example": "s=2: 100 thành 200; giá 60 thành 30.|s=2: 100 becomes 200; price 60 becomes 30.",
      "trap": "Bỏ qua tin mới, thuế và phân phối khác.|Assumes no news, taxes or other distributions."
    },
    {
      "id": "er-buyback",
      "name": "Số cổ phần mua lại|Shares repurchased",
      "eq": "Nᵣ=frac(C;Pᵣ)",
      "vars": "Nᵣ cổ phần mua; C tiền chi; Pᵣ giá mua bình quân; bỏ phí.|Nᵣ shares bought; C cash paid; Pᵣ average purchase price; no fees.",
      "example": "C=200, Pᵣ=20: mua 10 cổ phần.|C=200, Pᵣ=20: ten shares bought.",
      "trap": "EPS tăng chưa chứng minh giá trị tăng.|EPS accretion does not prove value creation."
    },
    {
      "id": "er-price",
      "name": "Lợi suất giá một kỳ|One-period price return",
      "eq": "Rₚ=frac(P₁−P₀;P₀)",
      "vars": "P₀ giá đầu kỳ dương; P₁ giá cuối kỳ đã điều chỉnh cùng đơn vị cổ phần; Rₚ lợi suất giá.|P₀ positive initial price; P₁ ending price on a consistently adjusted share basis; Rₚ price return.",
      "example": "(98−100)/100=−2%.|(98−100)/100=−2%.",
      "trap": "Chưa tính cổ tức.|Excludes dividends."
    },
    {
      "id": "er-total-return",
      "name": "Tổng lợi suất một kỳ|One-period total return",
      "eq": "Rₜ=frac(P₁−P₀+D;P₀)",
      "vars": "Rₜ tổng lợi suất; P₀,P₁ giá cùng cơ sở; D phân phối nhận mỗi cổ phần, chưa tái đầu tư trong kỳ.|Rₜ total return; P₀,P₁ matched-basis prices; D distributions per share without intraperiod reinvestment.",
      "example": "(98−100+5)/100=3%.|(98−100+5)/100=3%.",
      "trap": "Với dòng tiền trung gian phải xử lý thời điểm; không tự coi mọi cổ tức nhận cuối kỳ.|Intermediate flows require timing treatment; not all dividends occur at period end."
    },
    {
      "id": "er-linked",
      "name": "Liên kết lợi suất|Linked returns",
      "eq": "R=(1+R₁)×(1+R₂)−1",
      "vars": "R tổng hai kỳ liên tiếp; R₁,R₂ lợi suất từng kỳ cùng cơ sở, không có dòng vốn ngoài chưa xử lý.|R combined consecutive-period return; R₁,R₂ matched-basis period returns, with external flows already handled.",
      "example": "1,10×0,95−1=4,5%.|1.10×.95−1=4.5%.",
      "trap": "5% là cộng số học, không phải kết quả kép ở ví dụ này.|5% is the arithmetic sum, not this compounded result."
    }
  ],
  "examples": [
    {
      "id": "er-dividend-case",
      "los": [
        1,
        2
      ],
      "title": "Mua vào ngày nào và tiền có miễn phí không?|Which purchase date, and is the cash free?",
      "facts": "Case công bố ngày không hưởng quyền 10/6, trả 2 mỗi cổ phần vào 25/6. Nhà đầu tư mua 100 cổ phần ngày 9/6 với giá 50; sau khi không hưởng quyền giá lý thuyết 48, không tin khác, bỏ thuế/phí.|The case announces ex-date June 10 and dividend 2 on June 25. An investor buys 100 shares on June 9 at 50; theoretical ex-price 48 with no other news, taxes or fees.",
      "answer": "Người mua trước ex-date hưởng 200. Giá trị cổ phần lý thuyết còn 4.800, cộng quyền nhận 200 bằng vốn 5.000. Nếu mua đúng 10/6 theo điều kiện case thì không hưởng khoản đó. Cần ngày ex đã công bố, không suy từ ngày thanh toán.|The pre-ex buyer receives 200. Theoretical shares worth 4,800 plus the 200 entitlement equal initial 5,000. Buying on June 10 under the case’s rules does not receive it. Use announced ex-date rather than payment date."
    },
    {
      "id": "er-split-case",
      "los": [
        1,
        3
      ],
      "title": "Màn hình báo giảm nửa giá|A screen shows half the price",
      "facts": "Bạn có 100 cổ phần giá 60, sau split 2:1 giá 30, sau đó tăng tới 33. Không cổ tức, phí hoặc thuế.|You hold 100 shares at 60; a 2:1 split gives a price of 30, then price rises to 33. No dividends, fees or taxes.",
      "answer": "Ngay split, 200×30=6.000 nên không có lỗ kinh tế. Cuối kỳ 200×33=6.600, lợi suất 10%. Dùng 33/60−1 sẽ bỏ quên gấp đôi số cổ phần và cho kết luận sai.|At split, 200×30=6,000 means no economic loss. Ending 200×33=6,600 gives 10%. Using 33/60−1 ignores doubled shares and yields a false result."
    },
    {
      "id": "er-buyback-case",
      "los": [
        1,
        3
      ],
      "title": "EPS tăng nhưng chưa thể khen quản trị|EPS accretion does not establish good capital allocation",
      "facts": "Công ty có 100 cổ phần, thu nhập 100. Dùng 200 tiền mặt mua 10 cổ phần giá 20. Giả định thu nhập sau ảnh hưởng tài trợ vẫn 100, bỏ phí.|A firm has 100 shares and income 100. It spends 200 to buy ten shares at 20. Assume income remains 100 after funding effects and ignore fees.",
      "answer": "EPS từ 1 lên 100/90≈1,1111. Đây là thay mẫu số, chưa chứng minh mua dưới giá trị hoặc dự án thay thế kém hơn. Cần so giá trả với giá trị nội tại và giá trị sử dụng tiền khác; nếu giả định thu nhập không giữ được, tính lại EPS.|EPS rises from 1 to 100/90≈1.1111. This denominator change does not establish undervaluation or superiority over alternatives. Compare purchase price with intrinsic value and other uses of cash; recompute if income cannot remain unchanged."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "er-q01",
      "question": "100 cổ phần giá 60, split 2:1, không tin mới. Cặp số và giá lý thuyết?|100 shares at 60, a 2:1 split, no news. Theoretical quantity and price?",
      "options": [
        "200 và 30|200 and 30",
        "200 và 60|200 and 60",
        "100 và 30|100 and 30"
      ],
      "correct": 0,
      "explanation": "Tổng vẫn 6.000.|Total remains 6,000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "er-q02",
      "question": "500 cổ phần giá 4, reverse split 1:5. Kết quả lý thuyết?|500 shares at 4, a 1:5 reverse split. Theoretical result?",
      "options": [
        "2.500 cổ phần giá 0,8|2,500 shares at 0.8",
        "100 cổ phần giá 20|100 shares at 20",
        "100 cổ phần giá 4|100 shares at 4"
      ],
      "correct": 1,
      "explanation": "500/5=100; 4×5=20.|500/5=100; 4×5=20.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "er-q03",
      "question": "Tiền mua lại 200, giá bình quân 20, không phí. Cổ phần mua?|Repurchase cash 200, average price 20, no fees. Shares bought?",
      "options": [
        "200|200",
        "20|20",
        "10|10"
      ],
      "correct": 2,
      "explanation": "200/20=10.|200/20=10.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "er-q04",
      "question": "EPS tăng sau mua lại đủ chứng minh gì?|What does higher post-buyback EPS establish?",
      "options": [
        "Chưa đủ chứng minh tạo giá trị; cần giá trả và ảnh hưởng tài trợ|It does not establish value creation; price and funding effects matter",
        "Chắc chắn cổ phiếu bị định giá thấp|The shares were certainly undervalued",
        "Chắc chắn mọi cổ đông nhận tiền mặt|Every holder certainly receives cash"
      ],
      "correct": 0,
      "explanation": "Mua quá giá vẫn có thể tăng EPS.|Overpriced repurchases can still increase EPS.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "er-q05",
      "question": "Không thuế, phí hoặc tin mới. Giá 50 trước phân phối 2. Giá ex lý thuyết?|No taxes, fees or news. Price 50 before dividend 2. Theoretical ex-price?",
      "options": [
        "52|52",
        "48|48",
        "50|50"
      ],
      "correct": 1,
      "explanation": "Tiền công ty giảm 2 mỗi cổ phần, giá lý thuyết còn 48.|Issuer cash falls by 2 per share, giving theoretical price 48.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "er-q06",
      "question": "Người không bán trong một mua lại nhận tiền thế nào ở giao dịch đó?|How does a nonseller receive cash in that repurchase transaction?",
      "options": [
        "Tự nhận cùng tiền mỗi cổ phần|Automatically gets equal cash per share",
        "Tự nhận tiền như người bán|Automatically receives the seller’s cash",
        "Không trực tiếp nhận tiền mua lại; quyền còn lại có thể thay đổi|Receives no direct repurchase cash; the remaining claim can change"
      ],
      "correct": 2,
      "explanation": "Tiền trả cho người bán cổ phần.|Payment goes to selling holders.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q07",
      "question": "Case công bố ex-date 10/6, payment 25/6. Mua đúng 10/6 theo quy tắc thông thường hưởng khoản này không?|Case ex-date June 10, payment June 25. Does an ordinary purchase on June 10 receive it?",
      "options": [
        "Không, theo ex-date đã nêu|No, under the stated ex-date",
        "Có vì trước payment date|Yes because it precedes payment",
        "Có nếu mua buổi sáng|Yes if bought in the morning"
      ],
      "correct": 0,
      "explanation": "Ngày thanh toán không thay điều kiện ex-date.|Payment date does not override ex-entitlement.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q08",
      "question": "Ngày công bố khác ngày thanh toán thế nào?|How do declaration and payment dates differ?",
      "options": [
        "Luôn trùng nhau|They always coincide",
        "Một ngày thông báo điều khoản, một ngày chi trả|One announces terms; the other pays cash",
        "Cả hai đều là ngày mua không hưởng quyền|Both are ex-dates"
      ],
      "correct": 1,
      "explanation": "Vai trò các mốc phải tách riêng.|Separate the roles of each date.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q09",
      "question": "Với FINRA 11140, phân phối thường dưới 25%, thông tin đúng hạn, record date ngày làm việc, ex-date thông thường T+1?|Under FINRA 11140: ordinary distribution below 25%, timely information, business-day record date, ordinary T+1 ex-date?",
      "options": [
        "Luôn hai ngày trước record|Always two days before record",
        "Luôn ngày thanh toán|Always payment day",
        "Thông thường trùng record date với điều kiện đã nêu|Normally the record date under those conditions"
      ],
      "correct": 2,
      "explanation": "Không áp dụng máy móc cho phân phối lớn hoặc ADR và trường hợp riêng.|Do not universalize this to large distributions, ADRs or special cases.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q10",
      "question": "Case chỉ cho payment date, chưa có ex-date và thị trường. Cách làm tốt nhất?|Only payment date is supplied, without ex-date or market. Best approach?",
      "options": [
        "Yêu cầu hoặc xác minh quy tắc và ngày có quyền|Obtain or verify applicable entitlement rules and dates",
        "Suy ai mua trước trả tiền đều hưởng|Assume every pre-payment buyer qualifies",
        "Dùng cố định một ngày trước record cho mọi nơi|Use one day before record universally"
      ],
      "correct": 0,
      "explanation": "Dữ liệu chưa đủ để áp dụng một lịch duy nhất.|The data do not establish one universal calendar.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q11",
      "question": "Record date chủ yếu dùng để làm gì?|What is record date primarily for?",
      "options": [
        "Đo giá trị nội tại|Measure intrinsic value",
        "Xác định danh sách có quyền theo cơ chế|Establish entitlement records under the arrangement",
        "Cam kết lợi suất dương|Promise positive returns"
      ],
      "correct": 1,
      "explanation": "Không đồng nghĩa ngày tiền vào tài khoản.|It is not necessarily the cash-receipt date.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "er-q12",
      "question": "Phân phối lớn hoặc ADR có thể khác quy tắc thường vì sao?|Why check large distributions and ADRs separately?",
      "options": [
        "Không bao giờ có cổ tức|They never pay dividends",
        "Không chịu quy định nào|They face no rules",
        "Cơ chế ex-date và truyền quyền có ngoại lệ|Ex-date and entitlement transmission can have exceptions"
      ],
      "correct": 2,
      "explanation": "Cần thông báo chính thức và phạm vi quy tắc.|Use official notices and the rule’s scope.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "er-q13",
      "question": "Mua 100, giá cuối 98, nhận cổ tức 5 cuối kỳ, không phí. Total return?|Buy at 100, end at 98, receive 5 at period end, no fees. Total return?",
      "options": [
        "3%|3%",
        "−2%|−2%",
        "5%|5%"
      ],
      "correct": 0,
      "explanation": "(98−100+5)/100=3%.|(98−100+5)/100=3%.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "er-q14",
      "question": "Cùng giá đầu 100 cuối 98. Price return?|Initial price 100, ending 98. Price return?",
      "options": [
        "3%|3%",
        "−2%|−2%",
        "−7%|−7%"
      ],
      "correct": 1,
      "explanation": "(98−100)/100=−2%, chưa tính phân phối.|(98−100)/100=−2%, excluding distributions.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "er-q15",
      "question": "Hai kỳ 10% rồi −5%, vốn được tái đầu tư, không vốn ngoài. Lợi suất kép?|Two periods 10% then −5%, reinvestment and no external flows. Compounded return?",
      "options": [
        "5%|5%",
        "15%|15%",
        "4,5%|4.5%"
      ],
      "correct": 2,
      "explanation": "1,1×0,95−1=4,5%.|1.1×.95−1=4.5%.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "er-q16",
      "question": "100 cổ phần giá 60, split 2:1, cuối kỳ 200 cổ phần giá 33, không cổ tức. Return?|100 shares at 60, 2:1 split, end with 200 at 33, no dividends. Return?",
      "options": [
        "10%|10%",
        "−45%|−45%",
        "110%|110%"
      ],
      "correct": 0,
      "explanation": "6.600/6.000−1=10%.|6,600/6,000−1=10%.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "er-q17",
      "question": "Giá thô trước split và sau split được dùng trực tiếp tính return. Vấn đề?|Raw pre- and post-split prices are used directly for return. Problem?",
      "options": [
        "Luôn đúng nếu cùng công ty|Always correct for the same company",
        "Đơn vị cổ phần không nhất quán có thể tạo lỗ giả|Inconsistent share units can create a false loss",
        "Chỉ sai khi có trái phiếu|Wrong only when bonds exist"
      ],
      "correct": 1,
      "explanation": "Phải điều chỉnh giá hoặc số cổ phần theo cùng cơ sở.|Adjust prices or share counts to a common basis.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "er-q18",
      "question": "So hai total-return series cần cùng giả định nào?|Which assumptions need matching for two total-return series?",
      "options": [
        "Chỉ tên ngành|Only industry names",
        "Chỉ mức giá cuối|Only ending price",
        "Kỳ, tiền tệ, thuế, phí và tái đầu tư|Period, currency, taxes, fees and reinvestment"
      ],
      "correct": 2,
      "explanation": "Các khác biệt này có thể tạo chênh hiệu quả không do kỹ năng.|These differences can create non-skill performance gaps.",
      "type": "application"
    }
  ],
  "recall": "Vì sao giá giảm ở ex-date chưa đủ chứng minh doanh nghiệp mất sức cạnh tranh?|Why does an ex-date price drop not by itself establish weaker competitiveness?",
  "recallAnswer": "Phân phối chuyển giá trị khỏi công ty sang quyền nhận tiền; cần xem tổng lợi suất và thông tin mới, không chỉ giá thô.|A distribution transfers value from the issuer to a cash entitlement; examine total return and new information, not raw price alone."
});})();
