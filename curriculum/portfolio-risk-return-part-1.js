/* Original bilingual teaching and fictional cases; 2027 Level I scope, internal mapping only. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "portfolio",
  "id": "portfolio-risk-return-part-1",
  "batch": 86,
  "pdfPage": 27,
  "outcomePages": [
    27,
    27,
    27,
    27,
    27,
    27,
    27
  ],
  "moduleTitle": "Portfolio Risk and Return: Part I",
  "title": "Rủi ro và lợi nhuận danh mục I: dữ liệu, đa dạng hóa và lựa chọn|Portfolio Risk and Return: Part I",
  "lead": "Từ lợi nhuận từng tài sản đến covariance, rủi ro toàn danh mục, GMV và phân bổ phù hợp với mức ngại rủi ro. Mỗi phép tính cần cùng kỳ, đơn vị và giả định.|Move from asset returns to covariance, portfolio risk, GMV and allocation under risk preferences. Align periods, units and assumptions before calculating.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-1"
    ],
    [
      "CFA · 2027 scope",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "So sánh các nhóm tài sản bằng nguồn tiền, rủi ro, thanh khoản và vai trò danh mục.|Compare asset classes by cash sources, risks, liquidity and portfolio role.",
    "Giải thích mức ngại rủi ro và cách nó tác động lựa chọn theo utility.|Explain risk aversion and its effects on utility-based choices.",
    "Chọn kết hợp tài sản phi rủi ro với danh mục rủi ro theo CAL và sở thích đã nêu.|Select a risk-free/risky combination using the CAL and stated preferences.",
    "Tính và diễn giải thống kê lợi nhuận lịch sử, phương sai, covariance và correlation trên cơ sở nhất quán.|Calculate and interpret historical return moments, covariance and correlation consistently.",
    "Tính độ lệch chuẩn toàn danh mục bằng trọng số cùng covariance.|Calculate portfolio standard deviation from weights and covariance.",
    "Giải thích đa dạng hóa khi các tài sản không tương quan hoàn hảo.|Explain diversification when assets are not perfectly correlated.",
    "Phân biệt tập khả thi, biên phương sai tối thiểu, biên hiệu quả và GMV cùng giới hạn.|Distinguish feasible portfolios, minimum-variance and efficient frontiers and GMV with their limits."
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "p1-assets",
      "title": "1. Tài sản phục vụ nghĩa vụ nào?|1. Which obligation does an asset serve?",
      "text": "Cổ phiếu cho quyền lợi vốn chủ và lợi nhuận còn lại, chịu rủi ro doanh nghiệp và định giá. Trái phiếu có lịch tiền theo hợp đồng nhưng vẫn chịu tín dụng, lãi suất, lạm phát và tái đầu tư. Tiền mặt ngắn hạn có thể ít biến động danh nghĩa bằng đồng tiền phù hợp, không bảo đảm giữ sức mua hoặc phi rủi ro trong mọi đồng tiền. Bất động sản và đầu tư tư nhân thêm vận hành, định giá, gọi vốn và thanh khoản; hàng hóa khác tài sản tạo coupon. Không có thứ tự rủi ro cố định cho mọi cổ phiếu, trái phiếu và quỹ. Hãy xác định nguồn chi, kỳ hạn và đồng tiền nghĩa vụ, rồi mới chọn vai trò tăng trưởng, thu nhập, dự phòng hay đa dạng hóa. Một tài sản tốt riêng lẻ vẫn có thể làm danh mục tập trung thêm vào rủi ro đang có.|Equity provides residual ownership exposure with business and valuation risk. Bonds have contractual cash schedules but retain credit, rate, inflation and reinvestment risks. Short-term cash may have low nominal volatility in a matching currency without preserving purchasing power or being risk-free in every currency. Property and private assets add operations, valuation, calls and liquidity; commodities differ from coupon-producing claims. No fixed risk ranking covers every stock, bond and fund. Identify liability dates, currency and spending before assigning growth, income, reserve or diversification roles. An attractive standalone asset can still increase an existing concentration."
    },
    {
      "los": [
        2
      ],
      "id": "p1-utility",
      "title": "2. Ngại rủi ro khác từ chối mọi rủi ro|2. Risk aversion is not refusal of all risk",
      "text": "Người ngại rủi ro thích ít rủi ro hơn khi cùng lợi nhuận kỳ vọng và đòi phần bù để chịu thêm bất định. Họ vẫn có thể mua tài sản rủi ro khi phần bù phù hợp. Trong mô hình mean–variance minh họa, utility bằng lợi nhuận kỳ vọng trừ một nửa hệ số ngại rủi ro nhân phương sai, tất cả tỷ lệ dạng thập phân. Với A=4, danh mục lời kỳ vọng 10%, vol 20% cho utility 2%; lựa chọn 7%, vol 10% cho utility 5%, nên được ưu tiên trong mô hình. Điểm utility là đơn vị so sánh, không lợi nhuận chắc nhận hoặc thước đo hạnh phúc thực. A lớn hơn làm phạt cùng phương sai nặng hơn. Khả năng chịu lỗ tài chính và mong muốn chịu rủi ro cần đánh giá riêng trong IPS; một câu hỏi tâm lý không thay ngân sách dòng tiền.|A risk-averse investor prefers less risk at equal expected return and requires compensation for more uncertainty. Risk aversion does not preclude risky investment. In an illustrative mean–variance model, utility is expected return less one-half risk aversion times variance, using decimal rates. With A=4, expected 10% and volatility 20% give utility 2%; expected 7% and volatility 10% give 5%, preferred under the model. Utility scores compare choices, not guaranteed returns or measured happiness. Higher A imposes a larger penalty on the same variance. Financial loss capacity and willingness require separate IPS assessment; a psychological score cannot replace cash-flow capacity."
    },
    {
      "los": [
        2,
        3
      ],
      "id": "p1-indifference",
      "title": "3. Đường bàng quan và quyết định có điều kiện|3. Indifference curves and conditional choices",
      "text": "Trong mặt phẳng độ lệch chuẩn và lợi nhuận kỳ vọng, các điểm có cùng utility thuộc một đường bàng quan. Với mô hình đã cho và A dương, cần lợi nhuận cao hơn để chấp nhận vol lớn hơn; độ dốc phụ thuộc cả A và vol tại điểm xét. Không nói người ngại rủi ro nhất luôn chọn toàn tiền mặt: nếu phần bù đủ và giới hạn cho phép, họ có thể giữ tỷ trọng rủi ro dương nhỏ hơn. Đường và mức tối ưu thay khi giả định, dự báo hoặc hạn chế thay. Chỉ nhìn Sharpe tài sản cao nhất chưa đủ tìm kết hợp tốt nhất cho mọi người; còn covariance giữa tài sản, khả năng vay và mục tiêu. Đây là mô hình lựa chọn đơn giản, không mô tả đầy đủ rủi ro đuôi, nhu cầu chi hoặc hành vi thực.|In volatility/expected-return space, equal-utility points lie on an indifference curve. Under the stated positive-A model, higher volatility requires more expected return; slope depends on A and volatility at the point. The most risk-averse investor need not choose all cash: sufficient compensation and permitted constraints may support a smaller positive risky allocation. Curves and optima change with assumptions, forecasts and restrictions. The highest individual-asset Sharpe does not by itself identify everyone’s best combination; cross-asset covariance, borrowing and objectives matter. This is a simplified choice model rather than a complete account of tails, spending or behavior."
    },
    {
      "los": [
        4
      ],
      "id": "p1-data",
      "title": "4. Chuẩn bị dữ liệu trước khi bấm máy|4. Prepare data before calculating",
      "text": "Các chuỗi cần cùng kỳ, đồng tiền, cơ sở lợi nhuận và cách xử lý phân phối. Tổng lợi nhuận cổ phiếu có cổ tức khác biến động giá; trái phiếu có coupon và thay giá; đổi sang đồng tiền nhà đầu tư có thêm FX. Dữ liệu lịch sử đã quan sát không tự là dự báo. Trung bình số học giúp mô tả một kỳ điển hình theo mô hình; trung bình hình học mô tả tăng trưởng kép qua các kỳ và không thay nhau tùy ý. Không coi tỷ lệ phần trăm 10 là số 10 trong công thức dùng 0,10. Thiếu dữ liệu, giá cũ, thiên lệch sống sót và các kỳ không khớp có thể làm covariance sai. Chọn rõ mẫu thống kê dùng mẫu số n−1 hay tập xác suất đầy đủ dùng trọng số xác suất.|Align periods, currency, return definition and distributions. Equity total returns include dividends unlike price change alone; bonds combine coupons and price, while investor-currency returns include FX. Historical observations are not automatically forecasts. Arithmetic mean describes a one-period average under the model; geometric mean describes compounded growth and is not interchangeable. A 10% return enters decimal equations as 0.10, not 10. Missing data, stale marks, survivorship and mismatched dates can distort covariance. Specify sample statistics with n−1 or a complete probability distribution with probability weights."
    },
    {
      "los": [
        4
      ],
      "id": "p1-moments",
      "title": "5. Mean, phương sai và covariance nói điều gì?|5. Interpret mean, variance and covariance",
      "text": "Phương sai đo bình phương độ lệch quanh trung bình, nên đơn vị là lợi nhuận bình phương; độ lệch chuẩn lấy căn để trở lại đơn vị lợi nhuận. Covariance dương nghĩa hai chuỗi thường lệch cùng chiều quanh trung bình, âm là ngược chiều theo dữ liệu đó. Correlation chuẩn hóa covariance bằng tích hai độ lệch chuẩn; nếu một chuỗi không có biến động thì correlation không xác định, không tự bằng 0. Ví dụ ba kỳ A 10%,0%,20%; B 0%,10%,5%: mean A 10%, B 5%; phương sai mẫu A 0,01, B 0,0025, covariance−0,0025 và correlation−0,5. Không lấy tổng độ lệch riêng nhân nhau vì từng tổng bằng 0; phải ghép đúng cặp kỳ. Một mẫu ba kỳ chỉ để học phép tính, không đủ chứng minh quan hệ tương lai.|Variance measures squared deviations around a mean and has squared-return units; standard deviation restores return units. Positive covariance indicates same-direction deviations around means, negative covariance opposite-direction deviations in that data. Correlation divides covariance by both volatilities; zero volatility makes correlation undefined rather than automatically zero. With three periods A 10%,0%,20% and B 0%,10%,5%, means are 10%/5%, sample variances 0.01/0.0025, covariance−0.0025 and correlation−0.5. Pair observations by period; multiplying separate deviation sums fails because each sum is zero. Three observations teach arithmetic rather than establish a reliable future relationship."
    },
    {
      "los": [
        5
      ],
      "id": "p1-return",
      "title": "6. Lợi nhuận danh mục phải khớp trọng số đầu kỳ|6. Match portfolio return to beginning weights",
      "text": "Với một kỳ, không góp/rút ngoài và cơ sở tổng lợi nhuận nhất quán, lợi nhuận danh mục là bình quân trọng số đầu kỳ của lợi nhuận tài sản. Đầu 600 ở A và 400 ở B, A lời 10%, B lỗ 5% cho vốn cuối 1.040, lợi nhuận 4%. Trọng số cuối kỳ đã thay đổi và không dùng thay trọng số đầu để giải lại cùng kỳ. Nếu có tiền mới giữa kỳ, dùng phương pháp theo ngày hoặc chia kỳ thay vì áp công thức tùy ý. Với nhiều kỳ, tái cân bằng về trọng số cố định khác giữ nguyên số đơn vị: dòng tiền và rủi ro sẽ khác. Trọng số phải bao gồm tiền, nợ hoặc vị thế short theo quy ước; tổng có thể cần diễn giải khác khi tính gross exposure.|For one period without external flows and consistent total returns, portfolio return is the beginning-weighted average of asset returns. Starting 600 inA and 400 inB with returns+10%/−5% ends 1,040, a 4% return. End weights have changed and cannot replace initial weights for the same period. Mid-period flows require dated methods or subperiods. Across periods, constant-weight rebalancing differs from holding fixed units, changing cash and risk paths. Weights must include cash, borrowing or shorts under a clear convention; gross exposure uses a different total."
    },
    {
      "los": [
        5,
        6
      ],
      "id": "p1-variance",
      "title": "7. Rủi ro danh mục không là bình quân vol|7. Portfolio risk is not average volatility",
      "text": "Phương sai hai tài sản gồm hai phương sai theo trọng số bình phương và phần chéo covariance. Vì vậy bình quân vol chỉ trùng trong trường hợp đặc biệt, như hai vị thế long tương quan+1. Trọng số 50/50, vol 20% và 10%, correlation 0,5 cho phương sai 0,0175 và vol khoảng 13,228757%, không 15%. Có thể kiểm bằng chuỗi lợi nhuận danh mục từng kỳ rồi tính vol, miễn phương pháp mẫu và trọng số khớp. Covariance matrix phải hợp lệ; một bộ tương quan tùy chọn có thể tạo phương sai âm giả. Không chữa dữ liệu sai bằng cách ép căn số âm thành 0. Với nhiều tài sản, xét toàn bộ cặp, không chỉ đếm số mã.|Two-asset variance includes squared-weight variances and a covariance cross term. Average volatility matches only special cases such as positive long weights with correlation+1. Weights 50/50, volatilities 20%/10% and correlation 0.5 give variance 0.0175 and volatility≈13.228757%, not 15%. The result can be checked from period-by-period portfolio returns using matching sample conventions and weights. The covariance matrix must be valid; arbitrary correlations can imply impossible negative variance. Do not hide invalid inputs by clamping a negative square root to zero. For many assets, consider every pair rather than merely count tickers."
    },
    {
      "los": [
        6
      ],
      "id": "p1-diversification",
      "title": "8. Correlation thấp giúp thế nào và không giúp gì?|8. What lower correlation can and cannot do",
      "text": "Giữ trọng số và vol riêng không đổi, correlation thấp hơn làm giảm phần chéo và phương sai của danh mục hai tài sản long. Lợi ích không bảo đảm vol thấp hơn cả tài sản an toàn nhất trong mọi tỷ trọng; so đúng phương án nền. Với cùng 50/50 và vol 20%/10%, correlation+1 cho vol 15%,0 cho khoảng 11,180340%,−1 cho 5%. Correlation−1 chưa làm rủi ro 0 nếu lượng rủi ro hai phía không cân bằng. Nhiều tài sản cùng ngành, nguồn tài trợ hoặc thanh khoản có thể cùng lỗ khi stress. Quan hệ ước lượng có thể đổi; phương sai còn không mô tả đủ nhảy giá, rút vốn hoặc mất khả năng bán. Đa dạng hóa là đặc điểm của kết hợp có điều kiện, không khẩu hiệu “càng nhiều mã càng an toàn”.|At fixed weights and asset volatilities, lower correlation reduces the covariance term and variance for two long assets. It need not beat the lowest-risk asset at every weight; compare the correct baseline. With the same 50/50 and 20%/10% volatilities, correlation+1 gives 15%, zero≈11.180340%, and−1 gives 5%. Perfect negative correlation does not imply zero risk unless risk contributions balance. Shared sector, funding and liquidity exposures can produce joint losses under stress. Estimated dependence can change, and variance omits some jumps, withdrawals and sale constraints. Diversification is a conditional property of a combination rather than a ticker-count slogan."
    },
    {
      "los": [
        7
      ],
      "id": "p1-frontier",
      "title": "9. Tập khả thi, GMV và biên hiệu quả|9. Feasible portfolios, GMV and the efficient frontier",
      "text": "Tập khả thi chứa mọi danh mục đáp ứng trọng số và hạn chế. Với mỗi mức lợi nhuận mục tiêu, biên phương sai tối thiểu chọn phương sai nhỏ nhất; GMV là điểm có phương sai thấp nhất trong toàn tập được xét. Phần phía trên GMV thường là biên hiệu quả mean–variance: cùng rủi ro không có phương án lợi nhuận cao hơn, hoặc cùng lợi nhuận không có rủi ro thấp hơn. Phần dưới có thể bị một điểm khác lấn át. GMV không nhất thiết có lợi nhuận cao nhất, utility cao nhất hoặc Sharpe cao nhất. Giới hạn long-only, tập trung, thanh khoản và chi phí thay tập khả thi và nghiệm. Bộ dữ liệu không tạo một biên hiệu quả duy nhất đúng mãi; dự báo sai có thể làm nghiệm tối ưu rất mong manh.|The feasible set contains portfolios satisfying weights and restrictions. For each target return, the minimum-variance frontier selects the least variance; GMV is the lowest-variance point in the chosen set. The upper branch above GMV is generally mean–variance efficient: no higher return at the same risk or lower risk at the same return. Lower-branch points can be dominated. GMV need not maximize return, utility or Sharpe. Long-only, concentration, liquidity and cost constraints change the feasible set and solution. Estimated inputs do not establish a permanently correct frontier; forecast errors can make an optimizer fragile."
    },
    {
      "los": [
        7
      ],
      "id": "p1-gmv",
      "title": "10. GMV hai tài sản và giới hạn nghiệm|10. Two-asset GMV and constraint limits",
      "text": "Với hai tài sản có covariance hợp lệ và mẫu số dương, công thức GMV không ràng buộc cho trọng số A bằng phương sai B trừ covariance, chia phương sai A cộng B trừ hai covariance. Vol A 20%, B 10%, correlation 0,25 cho covariance 0,005 và wA 12,5%; vol GMV khoảng 9,682458%. Nếu correlation 0,75, nghiệm không ràng buộc wA−25%, nghĩa shortA; với điều kiện long-only, nghiệm biên là wA 0 trong ví dụ hai tài sản này. Không âm thầm chấp nhận short nếu IPS cấm. Khi mẫu số 0, công thức không xác định; cần xem trường hợp suy biến thay vì chia cho 0. Một nghiệm toán học dựa trên ước lượng không là khuyến nghị giao dịch thực.|For a valid two-asset covariance and positive denominator, unconstrained GMV weight in A is varianceB minus covariance over varianceA plus varianceB minus twice covariance. Volatilities 20%/10% and correlation 0.25 give covariance 0.005, A weight 12.5% and GMV volatility≈9.682458%. At correlation 0.75 the unconstrained A weight is−25%, a short; long-only constraints instead put A at zero in this two-asset example. Do not silently permit prohibited shorts. A zero denominator is degenerate and requires separate analysis rather than division. An estimated mathematical optimum is not an actual trading recommendation."
    },
    {
      "los": [
        3
      ],
      "id": "p1-cal",
      "title": "11. CAL và phân bổ theo mức ngại rủi ro|11. The CAL and risk-preference allocation",
      "text": "Cho một danh mục rủi ro P và tài sản phi rủi ro theo đồng tiền/kỳ được chỉ định, tỷ trọng y ở P tạo kỳ vọng bằng rf cộng y nhân phần bù P; vol bằng trị tuyệt đối y nhân vol P. Đường CAL dùng độ dốc Sharpe của P, không tự là CML trừ khi P là danh mục thị trường trong mô hình thích hợp. Với rf 2%, P kỳ vọng 10%, vol 20%, A 4 và được vay/cho vay cùng rf, nghiệm utility nội tại y 50% cho return 6%, vol 10%. Nếu không được vay hoặc short, phải xét giới hạn y. Chọn P tối ưu rủi ro trước rồi chọn y là kết quả của giả định two-fund separation, không bảo đảm khi mỗi nhà đầu tư có thuế, niềm tin, điều kiện vay và hạn chế khác nhau.|Given risky portfolioP and a risk-free asset for the stated currency/horizon, weight y in P gives rf plus y times P’s premium, and volatility equal to the magnitude of y times P’s volatility. The CAL slope is P’s Sharpe; it is not automatically the CML unless P is the market portfolio under the relevant model. With rf 2%, P mean 10%/vol 20%, A 4 and equal borrowing/lending at rf, the interior utility optimum y 50% gives mean 6% and vol 10%. Borrowing or shorting restrictions require checking bounds. Selecting riskyP then y reflects two-fund separation assumptions, which need not hold across heterogeneous tax, beliefs, credit and constraints."
    },
    {
      "los": [
        4,
        5,
        6,
        7
      ],
      "id": "p1-fx",
      "title": "12. Tiền tệ và giới hạn công thức covariance|12. Currency and covariance-formula limits",
      "text": "Lợi nhuận theo đồng tiền nhà đầu tư ghép lợi nhuận tài sản nội tệ với thay đổi tỷ giá theo đúng chiều báo giá. Công thức chính xác theo một kỳ nhân hai hệ số, không chỉ cộng. Công thức vol gồm hai phương sai và hai lần covariance thường là xấp xỉ bậc nhất khi dùng tổng lợi nhuận nội tệ và FX; phải nói rõ đã bỏ số hạng tích. Đính chính module 1 sửa phần chéo thành phép nhân hai vol, không phép cộng nhầm. Ví dụ vol nội tệ 5%, FX 10%, correlation 0,2 cho vol xấp xỉ 12,041595%. Đây không là vol chính xác của tích ngẫu nhiên nếu chưa biết các moment cao hơn. Tài sản phi rủi ro nội tệ có thể có rủi ro theo đồng tiền chi tiêu.|Investor-currency return combines local return and exchange-rate change under the correct quote direction. The exact one-period return multiplies gross factors rather than simply adding. The familiar volatility sum of two variances plus twice covariance is a first-order approximation when local and FX simple returns are added, omitting their product. The module 1 correction makes the cross term multiply both volatilities rather than mistakenly add them. Local volatility 5%, FX 10% and correlation 0.2 imply approximate volatility 12.041595%. This is not exact volatility of the random product without additional moments. A locally risk-free asset can carry spending-currency risk."
    }
  ],
  "concepts": [
    {
      "id": "p1-classes-c",
      "title": "Vai trò nhóm tài sản|Asset-class role",
      "preview": "Xem nguồn tiền, đồng tiền, kỳ hạn, rủi ro và thanh khoản theo nghĩa vụ; nhãn tài sản không tự quyết mức rủi ro.|Match cash sources, currency, horizon, risk and liquidity to obligations; labels alone do not set risk.",
      "text": "Xem nguồn tiền, đồng tiền, kỳ hạn, rủi ro và thanh khoản theo nghĩa vụ; nhãn tài sản không tự quyết mức rủi ro.|Match cash sources, currency, horizon, risk and liquidity to obligations; labels alone do not set risk.",
      "example": "Trái phiếu nội tệ có thể có rủi ro FX với người chi đồng khác.|A local bond can carry FX risk for another spending currency.",
      "aliases": [
        "portfolio asset classes"
      ],
      "related": [
        "p1-aversion-c"
      ]
    },
    {
      "id": "p1-aversion-c",
      "title": "Mức ngại rủi ro|Risk aversion",
      "preview": "Cùng lợi nhuận kỳ vọng, người ngại rủi ro thích ít bất định; vẫn chấp nhận rủi ro khi phần bù phù hợp.|At equal expected return, a risk-averse investor prefers less uncertainty but may accept compensated risk.",
      "text": "Cùng lợi nhuận kỳ vọng, người ngại rủi ro thích ít bất định; vẫn chấp nhận rủi ro khi phần bù phù hợp.|At equal expected return, a risk-averse investor prefers less uncertainty but may accept compensated risk.",
      "example": "A cao hơn phạt cùng variance nặng hơn trong mô hình.|Higher A penalizes the same variance more in the model.",
      "aliases": [
        "risk aversion"
      ],
      "related": [
        "p1-utility-c"
      ]
    },
    {
      "id": "p1-utility-c",
      "title": "Utility mean–variance|Mean–variance utility",
      "preview": "Điểm so sánh theo kỳ vọng và phương sai với A được cho; không lợi nhuận chắc chắn hay phép đo hạnh phúc.|A comparison score from mean and variance with supplied A, not guaranteed return or happiness measurement.",
      "text": "Điểm so sánh theo kỳ vọng và phương sai với A được cho; không lợi nhuận chắc chắn hay phép đo hạnh phúc.|A comparison score from mean and variance with supplied A, not guaranteed return or happiness measurement.",
      "example": "A 4, mean 7%, vol 10% cho utility 5%.|A 4, mean 7% and vol 10% give utility 5%.",
      "aliases": [
        "mean variance utility"
      ],
      "related": [
        "p1-indifference-c"
      ]
    },
    {
      "id": "p1-indifference-c",
      "title": "Đường bàng quan|Indifference curve",
      "preview": "Các kết hợp risk/return cho cùng utility; độ dốc phụ thuộc A, vol và mô hình tại điểm xét.|Risk/return combinations with equal utility; slope depends on A, volatility and the model at that point.",
      "text": "Các kết hợp risk/return cho cùng utility; độ dốc phụ thuộc A, vol và mô hình tại điểm xét.|Risk/return combinations with equal utility; slope depends on A, volatility and the model at that point.",
      "example": "Không đồng nhất đường cao hơn với return nhận chắc hơn.|A higher utility curve is not a more certain realized return.",
      "aliases": [
        "indifference curve"
      ],
      "related": [
        "p1-mean-c"
      ]
    },
    {
      "id": "p1-mean-c",
      "title": "Trung bình số học và kép|Arithmetic versus geometric mean",
      "preview": "Mean số học và tốc độ tăng trưởng kép trả lời câu khác; phải khớp kỳ và cách dùng dự báo.|Arithmetic averages and compounded growth answer different questions and require matching horizons.",
      "text": "Mean số học và tốc độ tăng trưởng kép trả lời câu khác; phải khớp kỳ và cách dùng dự báo.|Arithmetic averages and compounded growth answer different questions and require matching horizons.",
      "example": "+10% rồi−10% cho tăng trưởng tổng−1%.|+10% then−10% give total growth−1%.",
      "aliases": [
        "arithmetic portfolio mean",
        "geometric growth"
      ],
      "related": [
        "p1-sample-c"
      ]
    },
    {
      "id": "p1-sample-c",
      "title": "Phương sai mẫu|Sample variance",
      "preview": "Tổng bình phương độ lệch chia n−1 khi ước lượng mẫu; không thay quy tắc xác suất đầy đủ một cách tùy ý.|Squared deviations over n−1 estimate a sample variance, unlike an arbitrary replacement for full-distribution weights.",
      "text": "Tổng bình phương độ lệch chia n−1 khi ước lượng mẫu; không thay quy tắc xác suất đầy đủ một cách tùy ý.|Squared deviations over n−1 estimate a sample variance, unlike an arbitrary replacement for full-distribution weights.",
      "example": "A 10%,0%,20% cho mean 10%, sample variance 0,01.|A 10%,0%,20% have mean 10% and sample variance 0.01.",
      "aliases": [
        "sample return variance"
      ],
      "related": [
        "p1-cov-c"
      ]
    },
    {
      "id": "p1-cov-c",
      "title": "Covariance theo cặp kỳ|Paired-period covariance",
      "preview": "Ghép độ lệch hai tài sản ở cùng kỳ; có đơn vị bình phương lợi nhuận và không bị giới hạn như correlation.|Pair asset deviations in matching periods; covariance has squared-return units and is not bounded like correlation.",
      "text": "Ghép độ lệch hai tài sản ở cùng kỳ; có đơn vị bình phương lợi nhuận và không bị giới hạn như correlation.|Pair asset deviations in matching periods; covariance has squared-return units and is not bounded like correlation.",
      "example": "Ví dụ ba kỳ cho covariance−0,0025.|The three-period example gives covariance−0.0025.",
      "aliases": [
        "portfolio covariance"
      ],
      "related": [
        "p1-corr-c"
      ]
    },
    {
      "id": "p1-corr-c",
      "title": "Correlation và mẫu số 0|Correlation and zero volatility",
      "preview": "Chuẩn hóa covariance bằng hai vol; một vol 0 làm correlation không xác định chứ không tự 0.|Normalize covariance by both volatilities; zero volatility makes correlation undefined rather than zero.",
      "text": "Chuẩn hóa covariance bằng hai vol; một vol 0 làm correlation không xác định chứ không tự 0.|Normalize covariance by both volatilities; zero volatility makes correlation undefined rather than zero.",
      "example": "Cov−0,0025, vol 0,1 và 0,05 cho ρ−0,5.|Cov−0.0025 with vols 0.1 and 0.05 gives ρ−0.5.",
      "aliases": [
        "portfolio correlation"
      ],
      "related": [
        "p1-weights-c"
      ]
    },
    {
      "id": "p1-weights-c",
      "title": "Trọng số đầu kỳ và tái cân bằng|Beginning weights and rebalancing",
      "preview": "Return một kỳ dùng trọng số trước kỳ, không trọng số đã đổi sau lời/lỗ; góp/rút cần xử lý riêng.|One-period return uses pre-period weights, not changed end weights; external flows need separate handling.",
      "text": "Return một kỳ dùng trọng số trước kỳ, không trọng số đã đổi sau lời/lỗ; góp/rút cần xử lý riêng.|One-period return uses pre-period weights, not changed end weights; external flows need separate handling.",
      "example": "600 ởA+10%,400 ởB−5% cho return 4%.|600 inA+10% and 400 inB−5% give 4%.",
      "aliases": [
        "beginning portfolio weights"
      ],
      "related": [
        "p1-variance-c"
      ]
    },
    {
      "id": "p1-variance-c",
      "title": "Rủi ro toàn danh mục|Total portfolio risk",
      "preview": "Tổng vol không bằng bình quân vol; cần phương sai, trọng số và mọi phần chéo covariance phù hợp.|Portfolio volatility is not average volatility; weights, variances and covariance cross terms matter.",
      "text": "Tổng vol không bằng bình quân vol; cần phương sai, trọng số và mọi phần chéo covariance phù hợp.|Portfolio volatility is not average volatility; weights, variances and covariance cross terms matter.",
      "example": "50/50, vol 20%/10%, ρ 0,5 cho 13,228757%.|50/50, vol 20%/10%, ρ 0.5 give 13.228757%.",
      "aliases": [
        "portfolio standard deviation"
      ],
      "related": [
        "p1-div-c"
      ]
    },
    {
      "id": "p1-div-c",
      "title": "Lợi ích đa dạng hóa có điều kiện|Conditional diversification",
      "preview": "Correlation thấp hơn giảm phương sai trong điều kiện khác giữ nguyên, nhưng không đảm bảo thấp hơn mọi tài sản hoặc giữ mãi khi stress.|Lower correlation reduces variance other things equal, not necessarily below every asset or persistently under stress.",
      "text": "Correlation thấp hơn giảm phương sai trong điều kiện khác giữ nguyên, nhưng không đảm bảo thấp hơn mọi tài sản hoặc giữ mãi khi stress.|Lower correlation reduces variance other things equal, not necessarily below every asset or persistently under stress.",
      "example": "ρ−1 cần cân lượng rủi ro mới có variance 0.|At ρ−1 risk contributions must balance for zero variance.",
      "aliases": [
        "portfolio diversification benefit"
      ],
      "related": [
        "p1-frontier-c"
      ]
    },
    {
      "id": "p1-frontier-c",
      "title": "Biên phương sai tối thiểu và hiệu quả|Minimum-variance and efficient frontiers",
      "preview": "Biên tối thiểu tìm ít variance cho mỗi return; nhánh hiệu quả loại điểm bị lấn át trong tập được xét.|The minimum frontier minimizes variance for each return; the efficient branch excludes dominated points in the chosen set.",
      "text": "Biên tối thiểu tìm ít variance cho mỗi return; nhánh hiệu quả loại điểm bị lấn át trong tập được xét.|The minimum frontier minimizes variance for each return; the efficient branch excludes dominated points in the chosen set.",
      "example": "Điểm dưới GMV có thể không hiệu quả.|A point below GMV can be inefficient.",
      "aliases": [
        "minimum variance frontier",
        "efficient frontier"
      ],
      "related": [
        "p1-gmv-c"
      ]
    },
    {
      "id": "p1-gmv-c",
      "title": "Danh mục GMV|Global minimum-variance portfolio",
      "preview": "GMV ít variance nhất trong tập khả thi, không tự max utility, Sharpe hoặc return.|GMV minimizes variance within the feasible set, not automatically utility, Sharpe or return.",
      "text": "GMV ít variance nhất trong tập khả thi, không tự max utility, Sharpe hoặc return.|GMV minimizes variance within the feasible set, not automatically utility, Sharpe or return.",
      "example": "Long-only và cho short có thể cho nghiệm khác.|Long-only and short-permitted constraints can give different optima.",
      "aliases": [
        "global minimum variance",
        "GMV"
      ],
      "related": [
        "p1-cal-c"
      ]
    },
    {
      "id": "p1-cal-c",
      "title": "Đường phân bổ vốn|Capital allocation line",
      "preview": "CAL ghép rf với danh mục rủi ro P đã chọn; độ dốc Sharpe của P và giả định vay quyết định miền thực hiện.|A CAL mixes rf with chosen riskyP; its slope and implementation depend on P’s Sharpe and funding assumptions.",
      "text": "CAL ghép rf với danh mục rủi ro P đã chọn; độ dốc Sharpe của P và giả định vay quyết định miền thực hiện.|A CAL mixes rf with chosen riskyP; its slope and implementation depend on P’s Sharpe and funding assumptions.",
      "example": "rf 2%, P 10%/20% cho độ dốc 0,4.|rf 2%, P 10%/20% give slope 0.4.",
      "aliases": [
        "capital allocation line",
        "CAL"
      ],
      "related": [
        "p1-separation-c"
      ]
    },
    {
      "id": "p1-separation-c",
      "title": "Two-fund separation có giả định|Conditional two-fund separation",
      "preview": "Tách chọn danh mục rủi ro và mức phân bổ chỉ trong mô hình tương ứng; niềm tin và hạn chế khác có thể phá kết quả chung.|Separating risky-portfolio choice from allocation requires the corresponding model; different beliefs and constraints can break a common result.",
      "text": "Tách chọn danh mục rủi ro và mức phân bổ chỉ trong mô hình tương ứng; niềm tin và hạn chế khác có thể phá kết quả chung.|Separating risky-portfolio choice from allocation requires the corresponding model; different beliefs and constraints can break a common result.",
      "example": "Cùng P, A lớn hơn có thể cho y nhỏ hơn.|For the sameP, higherA can imply smallery.",
      "aliases": [
        "two fund separation"
      ],
      "related": [
        "p1-fx-c"
      ]
    },
    {
      "id": "p1-fx-c",
      "title": "Return FX chính xác và vol xấp xỉ|Exact FX return and approximate volatility",
      "preview": "Return đơn kỳ nhân hệ số local/FX; dạng vol cộng hai nguồn là xấp xỉ nếu bỏ tích ngẫu nhiên của simple returns.|One-period return multiplies local/FX factors; additive two-source volatility is approximate when the random simple-return product is omitted.",
      "text": "Return đơn kỳ nhân hệ số local/FX; dạng vol cộng hai nguồn là xấp xỉ nếu bỏ tích ngẫu nhiên của simple returns.|One-period return multiplies local/FX factors; additive two-source volatility is approximate when the random simple-return product is omitted.",
      "example": "Local 5%, FX 10%, ρ 0,2 cho vol xấp xỉ 12,041595%.|Local vol 5%, FX 10%, ρ 0.2 give approximate vol 12.041595%.",
      "aliases": [
        "portfolio FX covariance approximation"
      ],
      "related": [
        "p1-classes-c"
      ]
    }
  ],
  "formulas": [
    {
      "id": "p1-mean-f",
      "name": "Mean số học của dữ liệu cùng kỳ|Arithmetic mean of matching observations",
      "eq": "μ_A=frac(Σ_{t=1}^{n} R_At;n)",
      "vars": "μ_A là trung bình số học mẫu của A; R_At là tổng lợi nhuận dạng thập phân ở kỳ t; n>0 quan sát cùng kỳ, tiền và cơ sở.|μ_A is the sample arithmetic mean of A; R_At is decimal total return in period t; n>0 observations with matching length, currency and basis.",
      "example": "10%,0%,20% cho mean 10%.|10%,0%,20% give mean 10%.",
      "trap": "Không tự là tăng trưởng kép hoặc dự báo đáng tin.|Not automatically compounded growth or a reliable forecast."
    },
    {
      "id": "p1-sample-var-f",
      "name": "Phương sai mẫu|Sample variance",
      "eq": "s_A^2=frac(Σ_{t=1}^{n} (R_At−μ_A)^2;n−1)",
      "vars": "n>1 số quan sát, μ_A mean mẫu; s_A² đơn vị return bình phương. Không dùng n−1 cho phân phối xác suất đầy đủ.|n>1 observations, μ_A sample mean, s_A² squared-return units; do not impose n−1 on a complete probability distribution.",
      "example": "10%,0%,20% cho variance 0,01, vol 10%.|10%,0%,20% give variance 0.01 and volatility 10%.",
      "trap": "Giữ đơn vị decimal nhất quán.|Keep decimal units consistent."
    },
    {
      "id": "p1-sample-cov-f",
      "name": "Covariance mẫu theo cặp|Paired sample covariance",
      "eq": "Cov_AB=frac(Σ_{t=1}^{n} ((R_At−μ_A)×(R_Bt−μ_B));n−1)",
      "vars": "Chuỗi A/B ghép đúng n>1 kỳ; μ_A/μ_B là mean tính trên chính dữ liệu ghép, cùng tiền và return basis.|A/B pair over the same n>1 periods, with μ_A/μ_B the means from those paired data and matching currency/return basis.",
      "example": "A 10,0,20%; B 0,10,5% cho Cov−0,0025.|A 10,0,20%; B 0,10,5% give covariance−0.0025.",
      "trap": "Không nhân hai tổng độ lệch riêng.|Do not multiply the separate deviation sums."
    },
    {
      "id": "p1-corr-f",
      "name": "Correlation từ covariance|Correlation from covariance",
      "eq": "ρ_AB=frac(Cov_AB;s_A×s_B)",
      "vars": "s_A, s_B>0 và Cov cùng quy ước mẫu/kỳ; ρ thuộc−1 đến 1 với dữ liệu hợp lệ.|Positive s_A/s_B and covariance share conventions/horizon; valid correlation lies from−1 to 1.",
      "example": "Cov−0,0025, vols 0,1 và 0,05 cho ρ−0,5.|Cov−0.0025 and vols 0.1/0.05 give ρ−0.5.",
      "trap": "Vol 0 làm correlation không xác định.|Zero volatility makes correlation undefined."
    },
    {
      "id": "p1-return-f",
      "name": "Lợi nhuận kỳ vọng danh mục|Expected portfolio return",
      "eq": "E(R_p)=Σ_{i=1}^{N} w_i×E(R_i)",
      "vars": "w_i là trọng số đầu kỳ có tổng 1; kỳ vọng cùng kỳ/tiền, không dòng vốn ngoài; nếu thay E bằng realized returns phải cùng kỳ đúng trọng số.|Beginning weights sum to 1; returns match horizon/currency, no external flows; realized versions use matching period and initial weights.",
      "example": "w 60%/40%, return 10%/−5% cho 4%.|Weights 60%/40%, returns 10%/−5% give 4%.",
      "trap": "Không dùng trọng số cuối cho cùng kỳ đã qua.|Do not use end weights for the same past period."
    },
    {
      "id": "p1-vol-f",
      "name": "Vol danh mục hai tài sản|Two-asset portfolio volatility",
      "eq": "σ_p=(w_A^2×σ_A^2+w_B^2×σ_B^2+2×w_A×w_B×Cov_AB)^{frac(1;2)}",
      "vars": "wA+wB=1; vol cùng kỳ dạng decimal; Cov=ρ σ A σ B cùng cơ sở và covariance hợp lệ.|wA+wB=1; decimal same-horizon volatilities, Cov=ρ σ A σ B on a valid consistent covariance basis.",
      "example": "50/50, vol 20%/10%, ρ 0,5 cho 13,228757%.|50/50, vol 20%/10%, ρ 0.5 give 13.228757%.",
      "trap": "Không ép variance âm do dữ liệu sai thành 0.|Do not clamp invalid negative variance to zero."
    },
    {
      "id": "p1-utility-f",
      "name": "Utility mean–variance minh họa|Illustrative mean–variance utility",
      "eq": "U=E(R)−frac(A×σ^2;2)",
      "vars": "A là hệ số ngại rủi ro; E, σ dạng decimal cùng kỳ; U là điểm mô hình, không tiền chắc nhận.|A is risk aversion, E and σ same-period decimals; U is a model score, not assured cash.",
      "example": "A 4, mean 7%, vol 10% cho U 0,05.|A 4, mean 7%, vol 10% give U 0.05.",
      "trap": "Không nhập 7 và 10 thay 0,07 và 0,10.|Do not enter 7 and 10 instead of 0.07 and 0.10."
    },
    {
      "id": "p1-cal-return-f",
      "name": "Kỳ vọng kết hợp trên CAL|Expected return on a CAL",
      "eq": "E(R_C)=r_f+y×(E(R_P)−r_f)",
      "vars": "y tỷ trọng ở P; rf cùng kỳ/tiền, chắc theo mô hình; cùng lãi vay/cho vay nếu y>1.|y is weight in P; rf matches horizon/currency and is certain under the model; borrowing/lending rates coincide if y>1.",
      "example": "rf 2%, P 10%, y 0,5 cho 6%.|rf 2%, P 10%, y 0.5 give 6%.",
      "trap": "Lãi vay khác rf cần công thức riêng.|Different borrowing rates require separate treatment."
    },
    {
      "id": "p1-cal-vol-f",
      "name": "Vol kết hợp tài sản phi rủi ro|Volatility with a risk-free asset",
      "eq": "σ_C=(y^2×σ_P^2)^{frac(1;2)}",
      "vars": "rf có variance 0 trong cùng đơn vị; y có thể âm trong mô hình không ràng buộc; σ P≥0.|rf has zero variance on the same basis; y can be signed in an unconstrained model, σ P≥0.",
      "example": "y 0,5, σ P 20% cho 10%.|y 0.5 and σ P 20% give 10%.",
      "trap": "Không nhân y âm rồi báo vol âm.|Do not report negative volatility from a negative weight."
    },
    {
      "id": "p1-y-f",
      "name": "Tỷ trọng tối ưu nội tại trên CAL|Interior utility-optimal CAL weight",
      "eq": "y_star=frac(E(R_P)−r_f;A×σ_P^2)",
      "vars": "A>0, σ P>0, rf và kỳ vọng cùng kỳ; mô hình utility bậc hai, cùng funding rf, chưa áp giới hạn y.|A>0, σ P>0, matched horizon; quadratic utility and common rf funding, before bounds on y.",
      "example": "Premium 8%, A 4, σ P 20% cho y 0,5.|Premium 8%, A 4, σ P 20% give y 0.5.",
      "trap": "Nghiệm vượt hạn cần tối ưu có ràng buộc, không tự vay.|An out-of-bounds solution needs constrained optimization, not automatic borrowing."
    },
    {
      "id": "p1-gmv-f",
      "name": "GMV hai tài sản không ràng buộc|Unconstrained two-asset GMV",
      "eq": "w_A=frac(σ_B^2−Cov_AB;σ_A^2+σ_B^2−2×Cov_AB)",
      "vars": "Mẫu số>0, covariance hợp lệ; wB=1−wA. Công thức chưa áp long-only, chi phí hay giới hạn tập trung.|Positive denominator and valid covariance; wB=1−wA. No long-only, cost or concentration constraints yet.",
      "example": "σ A 20%, σ B 10%, ρ 0,25 cho wA 12,5%.|σ A 20%, σ B 10%, ρ 0.25 give wA 12.5%.",
      "trap": "Mẫu số 0 là suy biến; không chia 0 hoặc tự clamp nếu nhiều ràng buộc.|Zero denominator is degenerate; do not divide by zero or blindly clamp complex constraints."
    },
    {
      "id": "p1-fx-return-f",
      "name": "Return nội địa theo FX đúng chiều|Domestic return with matched FX direction",
      "eq": "R_D=(1+R_L)×(1+R_FX)−1",
      "vars": "R_L return tài sản ngoại tệ; R_FX tăng giá ngoại tệ tính bằng nội tệ/ngoại tệ; cùng kỳ và không hedge/chi khác.|R_L is foreign-currency asset return; R_FX is foreign appreciation quoted domestic per foreign, same period without hedge/other costs.",
      "example": "Local 10%, ngoại tệ tăng 5% cho domestic 15,5%.|Local 10% plus foreign appreciation 5% gives domestic 15.5%.",
      "trap": "Không dùng tỷ giá nghịch mà giữ nguyên dấu.|Do not invert the quote while keeping the same change sign."
    },
    {
      "id": "p1-fx-vol-f",
      "name": "Vol FX cộng nguồn: xấp xỉ bậc nhất|First-order additive FX volatility",
      "eq": "σ_D≈(σ_L^2+σ_FX^2+2×ρ×σ_L×σ_FX)^{frac(1;2)}",
      "vars": "Cùng kỳ, tiền và nguồn return; xấp xỉ RD≈RL+RFX bỏ tích simple returns. ρ correlation local/FX, không suy vol tích chính xác từ hai moment này.|Matched horizon and return sources; assumes RD≈RL+RFX and omits the simple-return product. ρ is local/FX correlation, not enough for exact product volatility.",
      "example": "σ L 5%, σ FX 10%, ρ 0,2 cho≈12,041595%.|σ L 5%, σ FX 10%, ρ 0.2 give≈12.041595%.",
      "trap": "Phần chéo nhân cả hai vol, không cộng nhầm.|The cross term multiplies both volatilities rather than adding them."
    }
  ],
  "examples": [
    {
      "id": "p1-case-assets",
      "los": [
        1,
        2
      ],
      "title": "Tình huống · Cần tiền bằng đồng nào và lúc nào?|Case · Which currency and payment dates matter?",
      "facts": "Bạn phải trả học phí sau 6 tháng bằng VND, nhưng đang so cổ phiếu, trái phiếu ngoại tệ và quỹ tài sản tư nhân khóa vốn. Chỉ có return mục tiêu, chưa có quyền rút, tỷ giá, maturity hoặc ngân sách dự phòng.|Tuition is due in 6 months in VND while you compare equities, foreign bonds and a locked private fund. Only target returns are supplied, without withdrawal rights, FX, maturity or liquidity reserves.",
      "answer": "Không chọn chỉ từ return. Xác định nghĩa vụ, khả năng chịu lỗ và tiền đúng kỳ/đồng; trái phiếu foreign có thể ít local risk nhưng thêm FX, quỹ khóa vốn không tự trả học phí. Đây bài phân tích vai trò, không gợi ý mua tài sản cụ thể.|Do not select by target alone. Match liability dates/currency, loss capacity and cash. A foreign bond can add FX, and a locked fund cannot automatically pay tuition. This is role analysis rather than an instruction to buy a specific asset."
    },
    {
      "id": "p1-case-utility",
      "los": [
        2,
        3
      ],
      "title": "Tình huống · Cùng cơ hội, sở thích khác nhau|Case · Same opportunity, different preferences",
      "facts": "Cho rf 2%, P kỳ vọng 10%, vol 20%; A 4; vay/cho vay cùng rf, không chi hay giới hạn. So y 0, y 0,5, y 1. Đồng thời so hai lựa chọn mean 10%/vol 20% và mean 7%/vol 10% với utility đã định nghĩa.|rf 2%, P mean 10%/vol 20%, A 4, equal borrowing/lending with no costs/bounds. Compare y 0,0.5,1; also compare mean 10%/vol 20% against mean 7%/vol 10% under the stated utility.",
      "answer": "CAL y 0,5 cho mean 6%, vol 10%, utility 4%, cao hơn rf utility 2% và y 1 utility 2%. Hai lựa chọn riêng có utility 2% và 5%, nên lựa chọn 7%/10% được ưu tiên. Không trộn hai tập cơ hội khác nhau để gọi y 0,5 tối ưu toàn cầu khi có tài sản thứ hai chưa xét.|CAL y 0.5 gives mean 6%, vol 10%, utility 4%, above rf utility 2% and y 1 utility 2%. The separate pair has utility 2% and 5%, favoring 7%/10%. Do not merge different opportunity sets and call y 0.5 globally optimal when another asset was not included."
    },
    {
      "id": "p1-case-sample",
      "los": [
        4,
        5
      ],
      "title": "Tình huống · Kiểm tra covariance bằng từng kỳ|Case · Check covariance with paired returns",
      "facts": "Ba kỳ A 10%,0%,20%; B 0%,10%,5%, cùng tiền/tổng return. Dùng sample n−1; danh mục được tái cân bằng 50/50 trước mỗi kỳ, không chi hoặc dòng ngoài.|Three paired periods A 10%,0%,20%; B 0%,10%,5%, matching currency/total return. Use sample n−1 and a 50/50 rebalance before each period without costs/flows.",
      "answer": "Means 10%/5%; sample vars 0,01/0,0025; covariance−0,0025, ρ−0,5. Portfolio từng kỳ 5%,5%,12,5%; mean 7,5%, variance 0,001875, vol 4,330127%. Hai cách từ chuỗi và từ covariance khớp. Ba kỳ không đủ làm dự báo tin cậy.|Means 10%/5%, sample variances 0.01/0.0025, covariance−0.0025, ρ−0.5. Portfolio returns 5%,5%,12.5% give mean 7.5%, variance 0.001875, vol 4.330127%. Direct series and covariance approaches agree; three observations are not a robust forecast."
    },
    {
      "id": "p1-case-correlation",
      "los": [
        5,
        6
      ],
      "title": "Tình huống · Correlation thay đổi khi stress|Case · Correlation changes under stress",
      "facts": "Trọng số 50/50, vol 20% và 10% cùng kỳ. Kiểm tra ρ 0,5 ở cơ sở, ρ 1 ở stress, ρ−1 chỉ để minh họa toán. Không thay vol hoặc trọng số.|Weights 50/50, same-period volatilities 20%/10%. Base ρ 0.5, stress ρ 1, and ρ−1 for a mathematical illustration only; unchanged weights/volatilities.",
      "answer": "Vol cơ sở 13,228757%, stress 15%, ρ−1 cho 5% chứ không 0. Giảm correlation giúp theo input cố định nhưng không là bảo đảm mất tối đa hay quan hệ tương lai.|Base vol 13.228757%, stress 15%, ρ−1 gives 5% rather than zero. Lower correlation helps at fixed inputs without guaranteeing loss bounds or future dependence."
    },
    {
      "id": "p1-case-gmv",
      "los": [
        7
      ],
      "title": "Tình huống · Máy tối ưu muốn short nhưng IPS cấm|Case · The optimizer wants a prohibited short",
      "facts": "Hai tài sản σ A 20%, σ B 10%; so ρ 0,25 và 0,75. Cov hợp lệ, mean A 12%/B 6%. Chỉ ví dụ hai tài sản, long-only tổng trọng số 1, không chi khác.|Two assets σ A 20%, σ B 10%, compare ρ 0.25 and 0.75; valid covariance, means A 12%/B 6%. This is a two-asset long-only example with weights summing 1 and no other costs.",
      "answer": "ρ 0,25 cho GMV wA 12,5%, mean 6,75%, vol 9,682458%. ρ 0,75 cho nghiệm không ràng buộc−25% A; long-only chọn biên 0% A/100% B, vol 10%. Không mở short trái IPS hay tự gọi GMV đã max utility.|At ρ 0.25, GMV A 12.5% gives mean 6.75%/vol 9.682458%. At ρ 0.75 the unconstrained A weight−25% is prohibited; long-only minimum is A 0/B 100%, vol 10%. Do not open an IPS-violating short or equate GMV with maximum utility."
    },
    {
      "id": "p1-case-fx",
      "los": [
        4,
        5,
        6
      ],
      "title": "Tình huống · Return FX chính xác khác vol bậc nhất|Case · Exact FX return versus first-order volatility",
      "facts": "Một kỳ local return 10%, ngoại tệ tăng 5% theo domestic/foreign, không hedge/chi. Riêng bài vol dùng σ L 5%, σ FX 10%, ρ 0,2 và giả định additive first-order; không đủ moment cho vol của tích chính xác.|One-period local return 10%, foreign appreciation 5% quoted domestic/foreign, without hedge/costs. A separate volatility illustration uses σ L 5%, σ FX 10%, ρ 0.2 and a first-order additive assumption, without higher moments for exact product volatility.",
      "answer": "Return domestic 15,5%, không 15%. Vol xấp xỉ 12,041595% do phần chéo nhân cả hai vol. Không trộn return điểm quan sát với vol ước lượng, hoặc gọi công thức additive là vol tích chính xác.|Domestic return 15.5%, not 15%. Approximate vol 12.041595% uses the product of both volatilities in the cross term. Do not confuse a realized return with estimated volatility or call additive volatility the exact product result."
    }
  ],
  "questions": [
    {
      "id": "p1-q01",
      "los": 1,
      "question": "Chọn tài sản cho nghĩa vụ bắt đầu từ đâu?|Where should asset selection for a liability begin?",
      "options": [
        "Kỳ hạn, tiền tệ, nhu cầu tiền và khả năng chịu lỗ|Horizon, currency, cash needs and loss capacity",
        "Chỉ target cao nhất|Only the highest target",
        "Chỉ tên tài sản|Only the asset label"
      ],
      "correct": 0,
      "explanation": "Vai trò danh mục phải khớp nghĩa vụ.|Portfolio roles should match obligations.",
      "type": "application"
    },
    {
      "id": "p1-q02",
      "los": 1,
      "question": "Tiền mặt ngoại tệ ít biến động local có chắc phi rủi ro theo đồng chi tiêu không?|Is locally stable foreign cash necessarily risk-free in the spending currency?",
      "options": [
        "Không; FX và cơ sở nghĩa vụ còn quan trọng|No; FX and the liability basis still matter",
        "Có luôn|Always",
        "Có nếu lãi dương|Yes with positive interest"
      ],
      "correct": 0,
      "explanation": "Phi rủi ro cần nêu kỳ và tiền.|Risk-free requires a horizon and currency.",
      "type": "application"
    },
    {
      "id": "p1-q03",
      "los": 1,
      "question": "Có thứ tự rủi ro cố định cho mọi cổ phiếu và trái phiếu không?|Is there a fixed risk ranking for every stock and bond?",
      "options": [
        "Không; phải đọc tín dụng, kỳ hạn, cấu trúc và giá|No; inspect credit, maturity, structure and price",
        "Luôn cổ phiếu rủi ro hơn mọi trái phiếu|Every stock always exceeds every bond",
        "Trái phiếu không thể lỗ|Bonds cannot lose"
      ],
      "correct": 0,
      "explanation": "Nhãn không thay đặc điểm thực.|Labels do not replace actual characteristics.",
      "type": "application"
    },
    {
      "id": "p1-q04",
      "los": 1,
      "question": "Tài sản tốt riêng lẻ có thể làm danh mục xấu hơn không?|Can an attractive standalone asset worsen the portfolio?",
      "options": [
        "Có nếu tăng tập trung hoặc lệch nghĩa vụ|Yes through concentration or liability mismatch",
        "Không bao giờ|Never",
        "Chỉ khi giá giảm hôm nay|Only if price falls today"
      ],
      "correct": 0,
      "explanation": "Xem quan hệ với tài sản và nghĩa vụ khác.|Examine relationships with other holdings and liabilities.",
      "type": "application"
    },
    {
      "id": "p1-q05",
      "los": 2,
      "question": "Utility mean–variance, A 4, mean 10%, vol 20%. U tính phần trăm điểm?|Mean–variance utility, A 4, mean 10%, vol 20%. U in percentage-score units?",
      "options": [
        "2|2",
        "10|10",
        "−70|−70"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 0,10 trừ một nửa× 4 × 0,04 bằng 0,02.|Numerical enrichment for a descriptive outcome. 0.10 less one-half× 4 × 0.04 equals 0.02.",
      "type": "numerical"
    },
    {
      "id": "p1-q06",
      "los": 2,
      "question": "A 4, mean 7%, vol 10%. Utility phần trăm điểm?|A 4, mean 7%, vol 10%. Utility percentage-score units?",
      "options": [
        "5|5",
        "7|7",
        "−13|−13"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 0,07−2 × 0,01=0,05.|Numerical enrichment for a descriptive outcome. 0.07−2 × 0.01=0.05.",
      "type": "numerical"
    },
    {
      "id": "p1-q07",
      "los": 2,
      "question": "Ngại rủi ro có nghĩa từ chối mọi danh mục rủi ro không?|Does risk aversion mean rejecting every risky portfolio?",
      "options": [
        "Không; có thể chấp nhận nếu phần bù phù hợp|No; adequate compensation can justify risk",
        "Có luôn|Always",
        "Chỉ nắm vàng|Only gold is permitted"
      ],
      "correct": 0,
      "explanation": "So utility và ràng buộc theo mô hình.|Compare utility and constraints under the model.",
      "type": "application"
    },
    {
      "id": "p1-q08",
      "los": 2,
      "question": "A tăng thì hình phạt cho cùng phương sai trong mô hình thay thế nào?|What happens to the same-variance penalty as A rises?",
      "options": [
        "Tăng|It increases",
        "Giảm|It falls",
        "Luôn bằng 0|Always zero"
      ],
      "correct": 0,
      "explanation": "A là hệ số ngại rủi ro dương.|A is positive risk aversion.",
      "type": "application"
    },
    {
      "id": "p1-q09",
      "los": 3,
      "question": "rf 2%, Pmean 10%/vol 20%, A 4, cùng funding, không giới hạn. y tối ưu phần trăm?|rf 2%, Pmean 10%/vol 20%, A 4, common funding, no bounds. Optimal y percent?",
      "options": [
        "50|50",
        "200|200",
        "10|10"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Premium 0,08 chia 4 × 0,04 bằng 0,5.|Numerical enrichment for a descriptive outcome. Premium 0.08 divided by 4 × 0.04 is 0.5.",
      "type": "numerical"
    },
    {
      "id": "p1-q10",
      "los": 3,
      "question": "rf 2%, Pmean 10%, y 0,5. Expected complete return phần trăm?|rf 2%, Pmean 10%, y 0.5. Expected complete return percent?",
      "options": [
        "6|6",
        "5|5",
        "12|12"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 2% cộng 0,5 × 8%.|Numerical enrichment for a descriptive outcome. 2% plus 0.5 × 8%.",
      "type": "numerical"
    },
    {
      "id": "p1-q11",
      "los": 3,
      "question": "Tài sản rfvariance 0, Pvol 20%, y 0,5. Complete vol phần trăm?|Risk-free variance zero, Pvol 20%, y 0.5. Complete volatility percent?",
      "options": [
        "10|10",
        "20|20",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 0,5 nhân 20%.|Numerical enrichment for a descriptive outcome. 0.5 times 20%.",
      "type": "numerical"
    },
    {
      "id": "p1-q12",
      "los": 3,
      "question": "Nghiệm y lớn hơn 1 nhưng không được vay thì xử lý sao?|If optimal y exceeds 1 but borrowing is prohibited, what is required?",
      "options": [
        "Tối ưu lại trên miền được phép|Optimize within the permitted bounds",
        "Cứ vay theo nghiệm|Borrow anyway",
        "Bỏ phần rfkhỏi báo cáo|Omit rf from the report"
      ],
      "correct": 0,
      "explanation": "Nghiệm không ràng buộc chưa là nghiệm thực hiện được.|An unconstrained solution may be infeasible.",
      "type": "application"
    },
    {
      "id": "p1-q13",
      "los": 4,
      "question": "A returns 10%,0%,20% cùng kỳ. Mean số học phần trăm?|A returns 10%,0%,20% over equal periods. Arithmetic mean percent?",
      "options": [
        "10|10",
        "9,696131|9.696131",
        "30|30"
      ],
      "correct": 0,
      "explanation": "Tổng 30% chia 3.|Sum 30% and divide by 3.",
      "type": "numerical"
    },
    {
      "id": "p1-q14",
      "los": 4,
      "question": "A 10%,0%,20%, sample n−1. Variance dạng decimal bình phương?|A 10%,0%,20%, sample n−1. Variance in squared-decimal units?",
      "options": [
        "0,01|0.01",
        "0,006667|0.006667",
        "0,1|0.1"
      ],
      "correct": 0,
      "explanation": "Hai độ lệch±0,1 bình phương tổng 0,02 chia 2.|Squared deviations total 0.02 divided by 2.",
      "type": "numerical"
    },
    {
      "id": "p1-q15",
      "los": 4,
      "question": "A 10%,0%,20%; B 0%,10%,5%, ghép kỳ, sample n−1. Covariance?|A 10%,0%,20%; B 0%,10%,5%, paired periods, sample n−1. Covariance?",
      "options": [
        "−0,0025|−0.0025",
        "0|0",
        "0,0025|0.0025"
      ],
      "correct": 0,
      "explanation": "Tổng tích độ lệch−0,005 chia 2.|Cross-deviation sum−0.005 divided by 2.",
      "type": "numerical"
    },
    {
      "id": "p1-q16",
      "los": 4,
      "question": "Cov−0,0025, vols 0,1 và 0,05 cùng cơ sở. Correlation?|Covariance−0.0025, volatilities 0.1 and 0.05 on the same basis. Correlation?",
      "options": [
        "−0,5|−0.5",
        "−2|−2",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Chia covariance cho tích 0,005.|Divide covariance by the product 0.005.",
      "type": "numerical"
    },
    {
      "id": "p1-q17",
      "los": 5,
      "question": "Đầu 600 ởA,400 ởB; one-period returns+10%/−5%, không dòng ngoài. Return phần trăm?|Beginning 600 inA/400 inB, one-period returns+10%/−5%, no external flows. Return percent?",
      "options": [
        "4|4",
        "2,5|2.5",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Vốn cuối 660+380=1.040.|Ending values 660+380=1,040.",
      "type": "numerical"
    },
    {
      "id": "p1-q18",
      "los": 5,
      "question": "50/50, vol 20%/10%, ρ 0,5. Portfolio vol phần trăm?|50/50 weights, volatilities 20%/10%, ρ 0.5. Portfolio volatility percent?",
      "options": [
        "13,228757|13.228757",
        "15|15",
        "17,5|17.5"
      ],
      "correct": 0,
      "explanation": "Variance 0,0175, lấy căn.|Variance 0.0175, take its square root.",
      "type": "numerical"
    },
    {
      "id": "p1-q19",
      "los": 5,
      "question": "Portfolio từng kỳ 5%,5%,12,5%; sample n−1. Vol phần trăm?|Portfolio returns 5%,5%,12.5%, sample n−1. Volatility percent?",
      "options": [
        "4,330127|4.330127",
        "7,5|7.5",
        "0,1875|0.1875"
      ],
      "correct": 0,
      "explanation": "Mean 7,5%, variance 0,001875.|Mean 7.5%, variance 0.001875.",
      "type": "numerical"
    },
    {
      "id": "p1-q20",
      "los": 5,
      "question": "Có dùng trọng số cuối kỳ thay đầu kỳ tính lại realized return cùng kỳ không?|Can ending weights replace beginning weights for the same realized period?",
      "options": [
        "Không; cần đúng trọng số và dòng tiền|No; use correct weights and cash flows",
        "Có luôn|Always",
        "Có nếu tổng 1|Yes if weights sum 1"
      ],
      "correct": 0,
      "explanation": "Trọng số thay sau lời/lỗ.|Weights change after gains/losses.",
      "type": "application"
    },
    {
      "id": "p1-q21",
      "los": 6,
      "question": "50/50, vol 20%/10%, ρ 0. Portfolio vol phần trăm?|50/50 weights, volatilities 20%/10%, zero correlation. Portfolio volatility percent?",
      "options": [
        "11,180340|11.180340",
        "15|15",
        "0|0"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Variance 0,0125.|Numerical enrichment for a descriptive outcome. Variance 0.0125.",
      "type": "numerical"
    },
    {
      "id": "p1-q22",
      "los": 6,
      "question": "50/50, vol 20%/10%, ρ−1. Portfolio vol phần trăm?|50/50 weights, volatilities 20%/10%, ρ−1. Portfolio volatility percent?",
      "options": [
        "5|5",
        "0|0",
        "15|15"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Hai lượng rủi ro 0,10 và 0,05 chưa cân.|Numerical enrichment for a descriptive outcome. Risk amounts 0.10 and 0.05 do not balance.",
      "type": "numerical"
    },
    {
      "id": "p1-q23",
      "los": 6,
      "question": "ρ−1 có tự làm variance 0 ở mọi trọng số không?|Does ρ−1 give zero variance at every weight?",
      "options": [
        "Không; cần cân các lượng rủi ro|No; risk contributions must balance",
        "Có luôn|Always",
        "Chỉ cần hai tên khác|Only different names are needed"
      ],
      "correct": 0,
      "explanation": "Trọng số và vol vẫn quyết định.|Weights and volatilities still matter.",
      "type": "application"
    },
    {
      "id": "p1-q24",
      "los": 6,
      "question": "Correlation lịch sử thấp có bảo đảm giữ khi stress không?|Does low historical correlation guarantee low stress correlation?",
      "options": [
        "Không; chế độ và yếu tố chung có thể đổi|No; regimes and common factors can change",
        "Có nếu sample dài|Yes with long samples",
        "Có nếu quỹ khác nhau|Yes with different funds"
      ],
      "correct": 0,
      "explanation": "Thêm stress kinh tế và thanh khoản.|Add economic and liquidity stresses.",
      "type": "application"
    },
    {
      "id": "p1-q25",
      "los": 7,
      "question": "σ A 20%, σ B 10%, ρ 0,25, GMVkhông ràng buộc hai tài sản. wA phần trăm?|σ A 20%, σ B 10%, ρ 0.25, unconstrained two-asset GMV. A weight percent?",
      "options": [
        "12,5|12.5",
        "50|50",
        "87,5|87.5"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Cov 0,005; mẫu số 0,04; tử 0,005.|Numerical enrichment for a descriptive outcome. Cov 0.005, denominator 0.04, numerator 0.005.",
      "type": "numerical"
    },
    {
      "id": "p1-q26",
      "los": 7,
      "question": "σA=20%, σB=10%, ρ=0,25; wA=0,125 và wB=0,875. Độ lệch chuẩn GMV, phần trăm?|σA=20%, σB=10%, correlation 0.25, wA=0.125 and wB=0.875. GMV standard deviation, percent?",
      "options": [
        "9,682458|9.682458",
        "10|10",
        "12,5|12.5"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Variance 0,009375.|Numerical enrichment for a descriptive outcome. Variance 0.009375.",
      "type": "numerical"
    },
    {
      "id": "p1-q27",
      "los": 7,
      "question": "Hai tài sản σ A 20%/σ B 10%, ρ 0,75 cho wAunconstrained−25%, long-only. Lựa chọn GMV đúng?|Two assets σ A 20%/σ B 10%, ρ 0.75 give unconstrained A−25%, but long-only. Correct GMV choice?",
      "options": [
        "A 0%, B 100% trong ví dụ này|A 0%, B 100% in this example",
        "Giữ short−25%|Keep the−25% short",
        "A 100% vì vol cao|A 100% because volatility is high"
      ],
      "correct": 0,
      "explanation": "Tối ưu trên miền[0,1]của đúng ví dụ hai tài sản.|Optimize over[0,1]for this two-asset example.",
      "type": "application"
    },
    {
      "id": "p1-q28",
      "los": 7,
      "question": "Mẫu số công thức GMV bằng 0 thì làm gì?|What if the GMV-formula denominator is zero?",
      "options": [
        "Phân tích suy biến và tập khả thi riêng|Analyze degeneracy and feasibility separately",
        "Chia 0 và chọn vô hạn|Divide by zero and choose infinity",
        "Tự kết luận mọi return chắc chắn|Declare every return certain"
      ],
      "correct": 0,
      "explanation": "Không có một nghiệm từ phép chia không xác định.|An undefined division does not produce a unique optimum.",
      "type": "application"
    }
  ],
  "losLinks": [
    [
      [
        "p1-classes-c"
      ],
      []
    ],
    [
      [
        "p1-aversion-c",
        "p1-utility-c",
        "p1-indifference-c"
      ],
      [
        "p1-utility-f"
      ]
    ],
    [
      [
        "p1-cal-c",
        "p1-separation-c",
        "p1-indifference-c"
      ],
      [
        "p1-cal-return-f",
        "p1-cal-vol-f",
        "p1-y-f"
      ]
    ],
    [
      [
        "p1-mean-c",
        "p1-sample-c",
        "p1-cov-c",
        "p1-corr-c",
        "p1-fx-c"
      ],
      [
        "p1-mean-f",
        "p1-sample-var-f",
        "p1-sample-cov-f",
        "p1-corr-f",
        "p1-fx-return-f"
      ]
    ],
    [
      [
        "p1-weights-c",
        "p1-variance-c"
      ],
      [
        "p1-return-f",
        "p1-vol-f"
      ]
    ],
    [
      [
        "p1-div-c",
        "p1-corr-c",
        "p1-fx-c"
      ],
      [
        "p1-vol-f",
        "p1-fx-vol-f"
      ]
    ],
    [
      [
        "p1-frontier-c",
        "p1-gmv-c"
      ],
      [
        "p1-gmv-f"
      ]
    ]
  ],
  "recall": "Vì sao thêm nhiều tài sản không tự bảo đảm danh mục tốt hơn, và GMV khác lựa chọn tốt nhất cho bạn thế nào?|Why do more assets not automatically improve a portfolio, and how does GMV differ from your best allocation?",
  "recallAnswer": "Xét covariance, tập khả thi, dự báo và ràng buộc; GMV tối thiểu phương sai trong tập đã nêu, không tối đa mọi utility hay lợi nhuận. Sau đó kết hợp với nghĩa vụ, mức ngại rủi ro và khả năng tài trợ.|Examine covariance, feasible choices, forecasts and constraints. GMV minimizes variance in the stated set, not every utility or return objective. Then consider liabilities, risk aversion and funding capacity."
});})();
