window.CFA_RESEARCH_DATA={
  "categories": [
    [
      "schools",
      "Economic Schools|Trường phái kinh tế"
    ],
    [
      "micro",
      "Microeconomics|Kinh tế vi mô"
    ],
    [
      "macro",
      "Macroeconomics|Kinh tế vĩ mô"
    ],
    [
      "finance",
      "Financial Economics|Kinh tế tài chính"
    ],
    [
      "behavior",
      "Behavioral Economics|Kinh tế hành vi"
    ],
    [
      "game",
      "Game Theory & Information|Trò chơi và thông tin"
    ],
    [
      "international",
      "International Economics|Kinh tế quốc tế"
    ],
    [
      "growth",
      "Growth & Development|Tăng trưởng và phát triển"
    ],
    [
      "institutions",
      "Institutional Economics|Kinh tế thể chế"
    ],
    [
      "methods",
      "Labor, Environment & Econometrics|Lao động, môi trường và kinh tế lượng"
    ]
  ],
  "topics": [
    {
      "id": "prospect",
      "cat": "behavior",
      "title": "Prospect Theory|Lý thuyết triển vọng",
      "author": "Daniel Kahneman & Amos Tversky",
      "year": 1979,
      "nobel": 2002,
      "summary": "People evaluate uncertain outcomes relative to a reference point, not simply final wealth.|Con người đánh giá kết quả bất định so với điểm tham chiếu, không chỉ dựa vào tài sản cuối kỳ.",
      "mechanism": "Value is usually concave for gains and convex for losses; losses can have greater psychological impact. Decision weights differ from objective probabilities.|Hàm giá trị thường lõm ở vùng lời và lồi ở vùng lỗ; tổn thất có thể tác động mạnh hơn. Trọng số quyết định khác xác suất khách quan.",
      "formula": "v(x) = x^α (x ≥ 0); −λ(−x)^β (x < 0)",
      "variables": "Here x is change from the reference point; α, β control curvature, λ controls loss sensitivity. This power form is a common later parameterization, not the entire 1979 model. For α=β=.65 and λ=2.25, gain/loss 100 yield values +19.95/−44.89 in arbitrary value units. The value curve alone does not specify decision weights. In cumulative prospect theory (Tversky and Kahneman, 1992, DOI 10.1007/BF00122574), weights are differences of transformed cumulative probabilities, not independent transforms of each outcome's probability. For gains, one possible weighting function is w(p)=p^γ/[p^γ+(1−p)^γ]^(1/γ). With illustrative γ=.61, w(.1)≈.1863 and w(.9)≈.7117. For gains 0, 50, 100 with probabilities .3, .6, .1, weights are 1−w(.7)≈.4662, w(.7)−w(.1)≈.3475, and w(.1)≈.1863, respectively. They sum to one for this nonnegative prospect. With linear gain value, the weighted value≈36.0061, versus expected money gain 40; neither the parameter nor this ranking is universal. Losses use a separately specified weighting function.|x là thay đổi so với điểm tham chiếu; α, β quyết định độ cong, λ đo độ nhạy với lỗ. Dạng lũy thừa là tham số hóa phổ biến về sau, không phải toàn bộ mô hình 1979. Với α=β=0,65 và λ=2,25, lời/lỗ 100 cho giá trị +19,95/−44,89 theo đơn vị quy ước. Riêng đường giá trị không xác định trọng số quyết định. Trong lý thuyết triển vọng tích lũy (Tversky và Kahneman, 1992, DOI 10.1007/BF00122574), trọng số là hiệu của các xác suất tích lũy đã biến đổi, không phải biến đổi riêng xác suất từng kết quả. Với miền lời, một dạng hàm trọng số là w(p)=p^γ/[p^γ+(1−p)^γ]^(1/γ). Với γ minh họa=0,61, w(0,1)≈0,1863 và w(0,9)≈0,7117. Với khoản lời 0, 50, 100 có xác suất 0,3; 0,6; 0,1, trọng số lần lượt là 1−w(0,7)≈0,4662; w(0,7)−w(0,1)≈0,3475; và w(0,1)≈0,1863. Tổng bằng một đối với triển vọng không âm này. Với giá trị miền lời tuyến tính, giá trị có trọng số≈36,0061, so với khoản lời kỳ vọng 40; tham số và thứ hạng này không phổ quát. Miền lỗ sử dụng hàm trọng số được đặc tả riêng.",
      "evidence": "Ruggeri et al. (2020) revisit the original risky-choice problems in a multinational replication involving 4,098 participants across 19 countries and 13 languages. They adapt currencies and require all participants to answer all items. This design evaluates reproducibility across settings rather than relying on one original student sample; patterns in aggregate choices should not be equated with a single individual's estimated loss-aversion coefficient. Hypothetical-choice tasks, translation, sample composition and stakes may limit generalization to high-stakes financial decisions. Research protocol: Use randomized task ordering and matched lotteries to separate reference dependence from utility curvature and probability weighting. Record incentives, translation, sample recruitment and comprehension. Estimate individual parameters only when enough choice variation identifies them, and assess out-of-sample choices against expected-utility and simpler heuristics. Aggregate replication is not evidence that every participant has identical parameters.|Ruggeri và cộng sự (2020) kiểm tra lại bài toán lựa chọn rủi ro gốc trong nghiên cứu lặp lại đa quốc gia gồm 4.098 người tại 19 quốc gia, 13 ngôn ngữ. Họ điều chỉnh đơn vị tiền tệ và yêu cầu mọi người trả lời mọi mục. Thiết kế đánh giá khả năng tái lập giữa bối cảnh thay vì chỉ dựa một mẫu sinh viên gốc; mẫu hình lựa chọn tổng hợp không đồng nghĩa hệ số ngại lỗ ước lượng của từng người. Câu hỏi giả định, bản dịch, thành phần mẫu và mức tiền cược có thể hạn chế ngoại suy sang quyết định tài chính có giá trị lớn. Quy trình nghiên cứu: Dùng thứ tự nhiệm vụ ngẫu nhiên và xổ số tương ứng để tách phụ thuộc tham chiếu khỏi độ cong lợi ích và trọng số xác suất. Ghi thưởng, bản dịch, tuyển mẫu và hiểu nhiệm vụ. Chỉ ước lượng tham số cá nhân khi đủ biến thiên lựa chọn để nhận dạng, đánh giá lựa chọn ngoài mẫu so lợi ích kỳ vọng và quy tắc đơn giản. Lặp lại tổng hợp không chứng minh mọi người có tham số giống nhau.",
      "application": "Avoid anchoring an acquisition price to a sunk cost; examine the same choices under consistent frames.|Tránh neo giá mua vào chi phí chìm; đánh giá các phương án theo cùng cách trình bày.",
      "criticism": "Reference points and parameters vary; the theory is descriptive, not a universal rule for optimal choices. Diagnostic: compare choices with identical final wealth but different reference points. The slider changes loss sensitivity only; it does not estimate probability weights or a person's preferences.|Điểm tham chiếu và tham số thay đổi; đây là lý thuyết mô tả, không phải quy tắc tối ưu phổ quát. Chẩn đoán: so sánh lựa chọn có tài sản cuối kỳ giống nhau nhưng điểm tham chiếu khác nhau. Thanh điều chỉnh chỉ đổi độ nhạy mất mát; không ước lượng trọng số xác suất hay sở thích cá nhân.",
      "publication": "Prospect Theory: An Analysis of Decision under Risk",
      "url": "https://doi.org/10.2307/1914185",
      "decision": "The VitaLeaf Acquisition",
      "related": [
        "allais-paradox",
        "loss-aversion",
        "framing",
        "experimental-economics"
      ],
      "references": [
        {
          "title": "Ruggeri et al. (2020), Replicating Patterns of Prospect Theory for Decision under Risk",
          "url": "https://www.nature.com/articles/s41562-020-0886-x",
          "type": "Empirical research / review"
        },
        {
          "title": "Tversky & Kahneman (1992), Advances in Prospect Theory: Cumulative Representation of Uncertainty",
          "url": "https://doi.org/10.1007/BF00122574",
          "type": "Primary theoretical paper"
        }
      ]
    },
    {
      "id": "keynes",
      "cat": "schools",
      "title": "Keynesian Economics|Kinh tế học Keynes",
      "author": "John Maynard Keynes",
      "year": 1936,
      "nobel": null,
      "summary": "Insufficient aggregate demand can sustain unemployment in the short run.|Tổng cầu thiếu hụt có thể khiến thất nghiệp kéo dài trong ngắn hạn.",
      "mechanism": "When prices and wages do not adjust immediately, spending changes affect production. Fiscal and monetary policy may stabilize demand, subject to economic conditions.|Khi giá và lương không điều chỉnh ngay, chi tiêu tác động đến sản lượng. Chính sách tài khóa và tiền tệ có thể ổn định cầu tùy điều kiện.",
      "formula": "Y = C + I + G + NX",
      "variables": "The expenditure identity is not causal. In a closed fixed-price economy with spare capacity, C=C₀+c(Y−T), exogenous I and G and lump-sum T, the spending multiplier is 1/(1−c) and the tax multiplier is −c/(1−c). With c=0.75, ΔG=20 gives ΔY=80 if T is fixed, but ΔY=20 if ΔT=20 finances it. These are conditional model results, not empirical estimates.|Đồng nhất thức chi tiêu không xác định nhân quả. Trong nền kinh tế đóng, giá cố định, công suất dư thừa, C=C₀+c(Y−T), I và G ngoại sinh và thuế khoán T, số nhân chi tiêu là 1/(1−c), số nhân thuế là −c/(1−c). Với c=0,75, ΔG=20 cho ΔY=80 nếu T không đổi, nhưng ΔY=20 nếu tăng thuế ΔT=20 để tài trợ. Đây là kết quả có điều kiện của mô hình, không phải ước lượng thực nghiệm.",
      "evidence": "Blanchard and Leigh (2013) regress growth forecast errors on planned fiscal consolidation across advanced economies during the crisis. Larger planned consolidation was associated with unexpectedly weak growth, especially early in the crisis; this is consistent with underestimated multipliers, not a randomized policy experiment. Auerbach and Gorodnichenko (2012) use OECD data, state-dependent projections and real-time forecasts to isolate unexpected spending, reporting larger purchase multipliers in recessions. Ramey and Zubairy (2018) use long-run US historical data and a different identification strategy to examine state dependence. Results depend on spending composition, horizon, monetary response and shock identification; do not treat the textbook multiplier as a calibrated policy effect.|Blanchard và Leigh (2013) hồi quy sai số dự báo tăng trưởng theo kế hoạch thắt chặt tài khóa ở các nền kinh tế phát triển trong khủng hoảng. Kế hoạch thắt chặt lớn hơn đi cùng tăng trưởng thấp hơn dự báo, nhất là đầu khủng hoảng; phù hợp với số nhân bị đánh giá thấp, không phải thử nghiệm chính sách ngẫu nhiên. Auerbach và Gorodnichenko (2012) dùng dữ liệu OECD, dự báo phụ thuộc trạng thái và dự báo thời gian thực để tách chi tiêu bất ngờ, ghi nhận số nhân mua sắm công cao hơn trong suy thoái. Ramey và Zubairy (2018) dùng dữ liệu lịch sử dài hạn Mỹ và chiến lược nhận dạng khác để xem phụ thuộc trạng thái. Kết quả tùy cơ cấu chi tiêu, kỳ hạn, phản ứng tiền tệ và nhận dạng cú sốc; không dùng số nhân sách giáo khoa như tác động chính sách đã hiệu chỉnh.",
      "application": "Stress-test sales and earnings under weaker aggregate demand.|Kiểm tra doanh thu và lợi nhuận khi tổng cầu suy yếu.",
      "criticism": "Supply constraints, inflation, debt and monetary offsets can reduce or reverse predicted effects.|Giới hạn cung, lạm phát, nợ và phản ứng tiền tệ có thể giảm hoặc đảo ngược tác động.",
      "publication": "The General Theory of Employment, Interest and Money",
      "url": "https://link.springer.com/book/10.1007/978-3-319-70344-2",
      "decision": "The Capacity Bet",
      "references": [
        {
          "title": "Blanchard & Leigh (2013), Growth Forecast Errors and Fiscal Multipliers",
          "url": "https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200",
          "type": "Empirical research / review"
        },
        {
          "title": "Auerbach & Gorodnichenko (2012), Fiscal Multipliers in Recession and Expansion",
          "url": "https://www.nber.org/papers/w17447",
          "type": "Empirical research / review"
        },
        {
          "title": "Ramey & Zubairy (2018), Government Spending Multipliers in Good Times and in Bad",
          "url": "https://www.nber.org/papers/w20719",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "multiplier",
        "var",
        "new-classical",
        "monetarism"
      ]
    },
    {
      "id": "monetarism",
      "cat": "macro",
      "title": "Monetarism|Chủ nghĩa tiền tệ",
      "author": "Milton Friedman",
      "year": 1956,
      "nobel": 1976,
      "summary": "Money and monetary policy are central to nominal expenditure and long-run inflation.|Tiền và chính sách tiền tệ có vai trò trung tâm với chi tiêu danh nghĩa và lạm phát dài hạn.",
      "mechanism": "Money demand and velocity affect the transmission of money supply changes. Long-run monetary expansion need not raise real output permanently.|Cầu tiền và tốc độ lưu thông quyết định truyền dẫn cung tiền. Mở rộng tiền tệ dài hạn không nhất thiết tăng sản lượng thực vĩnh viễn.",
      "formula": "MV = PY",
      "variables": "M is money, V velocity, P price level, Y real output. This identity requires additional behavioral assumptions for causal predictions. In a hypothetical annual comparison M increases 8%, V falls 2% and real Y rises 3%; implied GDP-deflator growth is 1.08×0.98/1.03−1≈2.76%, not 8%. The approximation is 3 percentage points. This identity is not a causal estimate.|M là lượng tiền, V tốc độ lưu thông, P mức giá, Y sản lượng thực. Cần giả định hành vi để suy luận nhân quả. Ví dụ theo năm: M tăng 8%, V giảm 2%, Y thực tăng 3%; chỉ số giảm phát GDP tăng 1,08×0,98/1,03−1≈2,76%, không phải 8%. Xấp xỉ là 3 điểm phần trăm. Đồng nhất thức không phải ước lượng nhân quả.",
      "evidence": "Romer and Romer (2004) construct a US monetary-policy shock measure using Federal Reserve policy intentions and internal forecasts, seeking to remove the systematic response to expected economic conditions. Their estimated shocks produce substantial output and price responses. This is evidence about monetary-policy transmission, not proof of constant money velocity or a universal money-growth rule. The measure depends on whether available forecasts adequately capture information used by policymakers; unobserved information and regime changes may affect identification.|Romer và Romer (2004) xây thước đo cú sốc chính sách tiền tệ Mỹ từ ý định chính sách và dự báo nội bộ Fed, nhằm loại phản ứng có hệ thống trước điều kiện kinh tế dự kiến. Cú sốc ước lượng tạo phản ứng đáng kể của sản lượng và giá. Đây là bằng chứng về truyền dẫn chính sách tiền tệ, không chứng minh tốc độ lưu thông tiền cố định hay quy tắc tăng cung tiền phổ quát. Thước đo phụ thuộc dự báo có bao quát đủ thông tin nhà hoạch định dùng hay không; thông tin chưa quan sát và đổi chế độ có thể ảnh hưởng nhận dạng.",
      "application": "Analyze inflation expectations, nominal yields and real purchasing power.|Phân tích kỳ vọng lạm phát, lợi suất danh nghĩa và sức mua thực.",
      "criticism": "Velocity is not constant; central banks often target interest rates rather than a monetary aggregate.|Tốc độ lưu thông không cố định; ngân hàng trung ương thường điều hành lãi suất thay vì tổng lượng tiền.",
      "publication": "Friedman — Nobel lecture: Inflation and Unemployment",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1976/friedman/lecture/",
      "decision": "The Duration Pressure",
      "references": [
        {
          "title": "Romer & Romer (2004), A New Measure of Monetary Shocks: Derivation and Implications",
          "url": "https://www.nber.org/papers/w9866",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "quantity-money",
        "var",
        "lucas-critique",
        "keynes"
      ]
    },
    {
      "id": "solow",
      "cat": "growth",
      "title": "Solow–Swan Growth Model|Mô hình tăng trưởng Solow–Swan",
      "author": "Robert Solow & Trevor Swan",
      "year": 1956,
      "nobel": 1987,
      "summary": "Capital accumulation faces diminishing returns; sustained per-worker growth depends on technological progress in the standard model.|Tích lũy vốn có lợi suất giảm dần; tăng trưởng dài hạn trên lao động phụ thuộc tiến bộ công nghệ trong mô hình chuẩn.",
      "mechanism": "Saving finances investment; population growth and depreciation dilute capital per worker. The economy converges to a conditional steady state. For positive initial capital, s>0 and n+δ>0, the Cobb–Douglas benchmark has a stable positive steady state. Below it, investment exceeds break-even investment; above it, dilution and depreciation dominate. The zero-capital boundary is not the positive steady state. A higher saving rate can temporarily raise growth during transition without raising steady-state per-worker growth.|Tiết kiệm tài trợ đầu tư; tăng dân số và khấu hao làm giảm vốn trên lao động. Nền kinh tế hội tụ về trạng thái dừng có điều kiện. Với vốn ban đầu dương, s>0 và n+δ>0, mô hình Cobb–Douglas có trạng thái dừng dương ổn định. Bên dưới, đầu tư vượt mức đầu tư hòa vốn; bên trên, pha loãng vốn và khấu hao chiếm ưu thế. Biên vốn bằng 0 không phải trạng thái dừng dương. Tăng tỷ lệ tiết kiệm có thể tạm thời nâng tăng trưởng trong quá trình chuyển tiếp mà không nâng tăng trưởng dài hạn trên mỗi lao động.",
      "formula": "dk/dt = s k^α − (n + δ)k; k* = [s/(n+δ)]^(1/(1−α))",
      "variables": "This is a continuous-time representation without technological growth; dk/dt denotes the instantaneous change. s is saving, n population growth, δ depreciation and 0<α<1. With s=.25, n=.02, δ=.05 and α=.33, k*≈6.69, y*≈1.87; s·y=(n+δ)k. Higher saving raises the steady-state level, not permanent per-worker growth without technological progress. At s=.25, n+δ=.07, α=.33 and k=1, dk/dt=.18; at k=10, dk/dt≈−.1655. The signs show adjustment toward k*, not an annual percentage change in output. Golden-rule comparison in this no-technology model: steady consumption c*=k*^α−(n+δ)k*. Maximizing it over positive capital gives α(k_GR)^(α−1)=n+δ; for Cobb–Douglas, s_GR=α=.33. At n+δ=.07, k_GR≈10.12 and c_GR≈1.44, versus k*≈6.69 and c*≈1.40 at s=.25. Golden-rule consumption is a steady-state comparison, not proof that raising saving improves every generation's welfare. With labor-augmenting technology growing at g, the continuous-time break-even term in capital per effective worker becomes n+g+δ; steady output per effective worker is constant but output per worker grows at g.|Đây là dạng liên tục không có tăng trưởng công nghệ; dk/dt là tốc độ thay đổi tức thời. s là tiết kiệm, n tăng dân số, δ khấu hao và 0<α<1. Với s=0,25, n=0,02, δ=0,05 và α=0,33, k*≈6,69, y*≈1,87; s·y=(n+δ)k. Tiết kiệm cao nâng mức cân bằng, không tạo tăng trưởng mỗi lao động vĩnh viễn nếu không tiến bộ công nghệ. Với s=0,25, n+δ=0,07, α=0,33 và k=1, dk/dt=0,18; tại k=10, dk/dt≈−0,1655. Dấu cho thấy điều chỉnh hướng tới k*, không phải tỷ lệ phần trăm tăng sản lượng hằng năm. So sánh quy tắc vàng trong mô hình không tiến bộ công nghệ: tiêu dùng trạng thái dừng c*=k*^α−(n+δ)k*. Tối đa theo vốn dương cho α(k_GR)^(α−1)=n+δ; với Cobb–Douglas, s_GR=α=0,33. Khi n+δ=0,07, k_GR≈10,12 và c_GR≈1,44, so với k*≈6,69 và c*≈1,40 tại s=0,25. Tiêu dùng quy tắc vàng là so sánh trạng thái dừng, không chứng minh tăng tiết kiệm cải thiện phúc lợi mọi thế hệ. Với công nghệ bổ trợ lao động tăng g, phần đầu tư hòa vốn theo thời gian liên tục trên mỗi lao động hiệu quả thành n+g+δ; sản lượng trên lao động hiệu quả không đổi nhưng sản lượng trên lao động tăng g.",
      "evidence": "Mankiw, Romer and Weil (1992) estimate cross-country relationships using a Solow model augmented with human capital. They report conditional convergence consistent with the augmented model once accumulation and population growth are accounted for. Conditional convergence concerns economies with comparable steady-state determinants; it does not imply that every poorer economy catches up to every richer one. Cross-country regression estimates are sensitive to human-capital measurement, omitted institutions and potential endogeneity of saving and investment. A productivity residual is an accounting residual, not a direct measurement of technological innovation. Research protocol: Construct comparable real output per worker, investment, labor growth and capital-stock measures; document PPP and depreciation assumptions. A negative coefficient on initial income in a convergence regression is conditional on included controls and their exogeneity. Compare periods, alternative human-capital measures and growth-accounting decompositions; distinguish prediction and accounting from a causal effect of saving policy.|Mankiw, Romer và Weil (1992) ước lượng quan hệ xuyên quốc gia bằng mô hình Solow mở rộng có vốn con người. Họ ghi nhận hội tụ có điều kiện phù hợp mô hình sau khi xét tích lũy và tăng dân số. Hội tụ có điều kiện nói về nền kinh tế có yếu tố trạng thái dừng tương đương, không ngụ ý mọi nước nghèo bắt kịp mọi nước giàu. Hồi quy xuyên quốc gia nhạy với đo vốn con người, thể chế bỏ sót và nội sinh tiềm tàng của tiết kiệm, đầu tư. Phần dư năng suất là phần dư hạch toán, không đo trực tiếp đổi mới công nghệ. Quy trình nghiên cứu: Xây thước đo sản lượng thực trên lao động, đầu tư, tăng lao động và tồn vốn tương đương; ghi giả định PPP và khấu hao. Hệ số âm của thu nhập ban đầu trong hồi quy hội tụ có điều kiện theo biến kiểm soát và tính ngoại sinh. So các kỳ, thước đo vốn người thay thế và phân rã hạch toán tăng trưởng; phân biệt dự báo và hạch toán với tác động nhân quả chính sách tiết kiệm.",
      "application": "Distinguish capacity expansion from durable productivity growth.|Phân biệt mở rộng công suất với tăng năng suất bền vững.",
      "criticism": "Saving is exogenous; institutions, innovation and human capital are simplified. Diagnostic: at s=25%, n=2% and δ=5%, the steady state concerns capital per worker, not aggregate GDP. A rise in saving raises its level, not permanent per-worker growth in this no-technology-growth illustration. Check whether the economy is near steady state before interpreting the result.|Tiết kiệm ngoại sinh; thể chế, đổi mới và vốn con người được giản lược. Chẩn đoán: tại s=25%, n=2% và δ=5%, trạng thái dừng nói về vốn trên mỗi lao động, không phải GDP tổng. Tăng tiết kiệm nâng mức vốn, không nâng tăng trưởng dài hạn trên mỗi lao động trong minh họa không tăng công nghệ. Kiểm tra nền kinh tế có gần trạng thái dừng trước khi diễn giải.",
      "publication": "A Contribution to the Theory of Economic Growth",
      "url": "https://doi.org/10.2307/1884513",
      "decision": "The Capacity Bet",
      "references": [
        {
          "title": "Mankiw, Romer & Weil (1992), A Contribution to the Empirics of Economic Growth",
          "url": "https://www.nber.org/papers/w3541",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "human-capital",
        "institutions-development",
        "endogenous-growth",
        "harrod-domar"
      ]
    },
    {
      "id": "portfolio",
      "cat": "finance",
      "title": "Modern Portfolio Theory|Lý thuyết danh mục hiện đại",
      "author": "Harry Markowitz",
      "year": 1952,
      "nobel": 1990,
      "summary": "Portfolio risk depends on covariance as well as individual asset risk.|Rủi ro danh mục phụ thuộc hiệp phương sai bên cạnh rủi ro từng tài sản.",
      "mechanism": "Investors compare feasible portfolios by expected return and variance. Diversification can reduce risk without proportionate loss of return.|Nhà đầu tư so sánh danh mục theo lợi suất kỳ vọng và phương sai. Đa dạng hóa có thể giảm rủi ro mà không giảm lợi suất tương ứng.",
      "formula": "E(Rp)=Σwiμi; Var(Rp)=wᵀΣw",
      "variables": "Weights sum to one; μ is expected return, Σ the covariance matrix and σp the square root of portfolio variance. With weights .6 and .4, means 6% and 10%, volatilities 10% and 20%, and correlation .25, expected return=7.6%; variance=.0124 and volatility≈11.14%. An efficient portfolio is undominated in mean–variance space. All inputs are illustrative, not forecasts.|Tổng trọng số bằng một; μ là lợi suất kỳ vọng, Σ là ma trận hiệp phương sai và σp là căn bậc hai phương sai danh mục. Với trọng số 0,6 và 0,4, lợi suất 6% và 10%, biến động 10% và 20%, tương quan 0,25, lợi suất kỳ vọng=7,6%; phương sai=0,0124 và biến động≈11,14%. Danh mục hiệu quả không bị chi phối trong không gian trung bình–phương sai. Các đầu vào là minh họa, không phải dự báo.",
      "evidence": "Longin and Solnik (2001) use extreme-value methods to investigate dependence between international equity returns in large market moves. Their analysis distinguishes negative and positive extremes and finds stronger dependence in bear markets rather than a symmetric relationship with volatility. Sample correlations conditional on large moves can themselves be misleading, so the method explicitly addresses tail dependence. This motivates stress scenarios with changing correlations instead of a single full-sample covariance matrix. Historical tail estimates remain uncertain, and the result does not imply that all assets become perfectly correlated in downturns.|Longin và Solnik (2001) dùng phương pháp giá trị cực trị nghiên cứu phụ thuộc lợi suất cổ phiếu quốc tế trong biến động lớn. Phân tích tách cực trị âm và dương, ghi nhận phụ thuộc mạnh hơn trong thị trường giảm thay vì quan hệ đối xứng với biến động. Tương quan mẫu có điều kiện theo biến động lớn có thể gây hiểu nhầm nên phương pháp xét rõ phụ thuộc đuôi. Điều này gợi ý kịch bản stress với tương quan thay đổi thay vì một ma trận hiệp phương sai toàn mẫu. Ước lượng đuôi lịch sử vẫn bất định; không ngụ ý mọi tài sản tương quan hoàn hảo khi suy giảm.",
      "application": "Compare concentration risk and diversification benefits in asset allocation.|So sánh rủi ro tập trung và lợi ích đa dạng hóa.",
      "criticism": "Estimation error, tail risk, transaction costs and constraints matter.|Sai số ước lượng, rủi ro đuôi, chi phí giao dịch và ràng buộc rất quan trọng.",
      "publication": "Portfolio Selection",
      "url": "https://doi.org/10.1111/j.1540-6261.1952.tb01525.x",
      "decision": "",
      "related": [
        "arch-garch",
        "efficient-frontier"
      ],
      "references": [
        {
          "title": "Longin & Solnik (2001), Extreme Correlation of International Equity Markets",
          "url": "https://doi.org/10.1111/0022-1082.00340",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "bankrun",
      "cat": "finance",
      "title": "Diamond–Dybvig Bank Run Model|Mô hình rút tiền hàng loạt Diamond–Dybvig",
      "author": "Douglas Diamond & Philip Dybvig",
      "year": 1983,
      "nobel": 2022,
      "summary": "Banks create liquidity by funding long-term assets with withdrawable deposits, making them vulnerable to runs.|Ngân hàng tạo thanh khoản bằng cách tài trợ tài sản dài hạn bằng tiền gửi có thể rút, khiến họ dễ bị rút tiền hàng loạt.",
      "mechanism": "If depositors expect others to withdraw, early withdrawal can become individually rational even for a solvent bank. Credible safeguards can alter incentives.|Nếu người gửi kỳ vọng người khác rút tiền, rút sớm có thể hợp lý dù ngân hàng còn khả năng thanh toán. Cơ chế bảo vệ đáng tin cậy thay đổi động cơ.",
      "formula": "Liquidity gap = immediate outflows − immediately available liquidity",
      "variables": "If immediate outflows are 35 million and immediately available liquidity is 20 million, the liquidity gap is 15 million. If assets have fair value 100 million and liabilities 85 million, net assets are 15 million even though the immediate gap is positive. This simplified metric is not the original equilibrium model or a regulatory liquidity ratio.|Nếu dòng tiền ra tức thời là 35 triệu và thanh khoản sẵn có tức thời là 20 triệu, thiếu hụt thanh khoản là 15 triệu. Nếu tài sản có giá trị hợp lý 100 triệu và nợ phải trả 85 triệu, tài sản ròng là 15 triệu dù đang thiếu thanh khoản tức thời. Chỉ số giản lược này không phải mô hình cân bằng gốc hay tỷ lệ thanh khoản theo quy định.",
      "evidence": "Iyer and Puri (2012) use minute-by-minute depositor withdrawal records from a bank run to examine deposit insurance, social networks and bank-customer relationships. They find evidence that stronger banking relationships mitigate withdrawal propensity. The granular data illustrate how run behavior may depend on network exposure and relationship history, not just aggregate balance-sheet liquidity. These relationships are not randomly assigned and the case does not establish a universal withdrawal probability. Distinguish panic-driven coordination, solvency news and funding structure when modeling a specific bank.|Iyer và Puri (2012) dùng dữ liệu rút tiền theo phút từ một đợt rút tiền hàng loạt để xem bảo hiểm tiền gửi, mạng xã hội và quan hệ ngân hàng-khách hàng. Họ tìm thấy bằng chứng quan hệ ngân hàng mạnh hơn làm giảm xu hướng rút. Dữ liệu chi tiết minh họa hành vi rút có thể tùy tiếp xúc mạng và lịch sử quan hệ, không chỉ thanh khoản bảng cân đối tổng hợp. Các quan hệ không được phân bổ ngẫu nhiên và trường hợp này không xác lập xác suất rút phổ quát. Phân biệt phối hợp do hoảng loạn, tin về khả năng thanh toán và cơ cấu tài trợ khi mô hình hóa ngân hàng cụ thể.",
      "application": "Analyze funding concentration and liquidity buffers in Meridian Commercial Bank.|Phân tích tập trung nguồn vốn và dự trữ thanh khoản của Meridian Commercial Bank.",
      "criticism": "The baseline model abstracts from asset-quality uncertainty, regulation and modern wholesale funding.|Mô hình cơ sở giản lược bất định chất lượng tài sản, quy định và nguồn vốn bán buôn.",
      "publication": "Bank Runs, Deposit Insurance, and Liquidity",
      "url": "https://doi.org/10.1086/261155",
      "decision": "The Confidence Run",
      "references": [
        {
          "title": "Iyer & Puri (2012), Understanding Bank Runs: The Importance of Depositor-Bank Relationships and Networks",
          "url": "https://www.aeaweb.org/articles?id=10.1257%2Faer.102.4.1414",
          "type": "Empirical research / review"
        },
        {
          "title": "NBER working paper version",
          "url": "https://www.nber.org/papers/w14280",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "financial-intermediation",
        "focal-points",
        "market-funding-liquidity",
        "minsky"
      ]
    },
    {
      "id": "coase",
      "cat": "institutions",
      "title": "Transaction Cost Economics|Kinh tế học chi phí giao dịch",
      "author": "Ronald Coase; Oliver Williamson",
      "year": 1937,
      "nobel": 1991,
      "summary": "Firms and markets are alternative ways of coordinating transactions.|Doanh nghiệp và thị trường là các phương thức thay thế để điều phối giao dịch.",
      "mechanism": "Search, negotiation, monitoring and enforcement are costly. Internal organization may be preferable when market contracting is expensive; hierarchy has costs too.|Tìm kiếm, đàm phán, giám sát và thực thi có chi phí. Tổ chức nội bộ có thể tốt hơn hợp đồng thị trường, nhưng hệ thống cấp bậc cũng tốn kém.",
      "formula": "Make or buy: compare total relevant governance costs",
      "variables": "Include production and coordination costs, asset specificity and contractual hazards; there is no universal scalar formula. For equal quantity and quality, outsourcing costs 80 plus 15 for contracting and monitoring; internal production costs 85 plus 6 for coordination. Relevant totals 95 vs 91 favor internal production by 4. Sunk costs do not vary with the decision. Make-or-buy with scale: let Q be annual units and relevant annual cost of internal production be 1200+6Q, versus 300+9Q for outsourcing, including modeled coordination and contracting costs. Equality occurs at Q=300; at Q=100 outsourcing costs 1200 versus 1800, while at Q=500 internal production costs 4200 versus 4800. The crossing is conditional on equal quality, delivery, capacity and risk; noncontractible quality and investment incentives may require a different governance comparison. Existing sunk expenditure is excluded, while avoidable future fixed costs are included.|Bao gồm chi phí sản xuất, điều phối, tính chuyên biệt tài sản và rủi ro hợp đồng; không có công thức số duy nhất. Cùng số lượng và chất lượng, thuê ngoài tốn 80 cộng 15 cho hợp đồng và giám sát; tự sản xuất tốn 85 cộng 6 điều phối. Tổng chi phí phù hợp 95 so với 91, tự sản xuất lợi 4. Chi phí đã chìm không đổi theo quyết định. Tự sản xuất hay mua ngoài theo quy mô: gọi Q là lượng hằng năm, chi phí liên quan sản xuất nội bộ là 1200+6Q, mua ngoài là 300+9Q, gồm chi phí phối hợp và hợp đồng giả định. Hai chi phí bằng nhau tại Q=300; với Q=100 mua ngoài tốn 1200 so với 1800, còn Q=500 nội bộ tốn 4200 so với 4800. Điểm giao phụ thuộc chất lượng, giao hàng, công suất và rủi ro bằng nhau; chất lượng không thể ghi đủ vào hợp đồng và động lực đầu tư có thể đòi so sánh quản trị khác. Loại chi phí chìm đã phát sinh, tính định phí tương lai tránh được.",
      "evidence": "Hortaçsu and Syverson (2007) use multi-decade plant data in cement and ready-mixed concrete to evaluate vertical integration, productivity and market foreclosure. Their research finds that large local operations without vertical ownership can exhibit similarly high productivity to integrated operations, making it important to separate scale and logistics from ownership itself. This sector-specific observational comparison does not prove integration always reduces transaction costs. Selection into integration, market geography, transport costs and changes in demand may confound a simple integrated-versus-independent comparison.|Hortaçsu và Syverson (2007) dùng dữ liệu nhà máy nhiều thập kỷ trong ngành xi măng và bê tông trộn sẵn để đánh giá tích hợp dọc, năng suất và hạn chế tiếp cận thị trường. Nghiên cứu cho thấy hoạt động địa phương quy mô lớn không sở hữu tích hợp dọc cũng có thể đạt năng suất tương tự đơn vị tích hợp, nên cần tách quy mô và logistics khỏi bản thân sở hữu. So sánh quan sát riêng ngành không chứng minh tích hợp luôn giảm chi phí giao dịch. Tự lựa chọn tích hợp, địa lý thị trường, vận tải và đổi cầu có thể gây nhiễu.",
      "application": "Evaluate whether integration, outsourcing or long-term contracts create value.|Đánh giá tích hợp, thuê ngoài hay hợp đồng dài hạn tạo giá trị.",
      "criticism": "Measuring transaction costs is difficult and institutions differ.|Khó đo chi phí giao dịch và thể chế khác nhau.",
      "publication": "The Nature of the Firm",
      "url": "https://doi.org/10.1111/j.1468-0335.1937.tb00002.x",
      "decision": "The VitaLeaf Acquisition",
      "related": [
        "property-rights",
        "coase-theorem",
        "north-institutions",
        "scale",
        "incomplete-contracts"
      ],
      "references": [
        {
          "title": "Hortaçsu & Syverson (2007), Cementing Relationships: Vertical Integration, Foreclosure, Productivity, and Prices",
          "url": "https://www.nber.org/papers/w12894",
          "type": "Empirical research / review"
        },
        {
          "title": "US Census Bureau research record",
          "url": "https://www.census.gov/library/working-papers/2006/adrm/ces-wp-06-21.html",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "commons",
      "cat": "institutions",
      "title": "Commons Governance|Quản trị tài nguyên chung",
      "author": "Elinor Ostrom",
      "year": 1990,
      "nobel": 2009,
      "summary": "Communities can govern common-pool resources through durable institutions under suitable conditions.|Cộng đồng có thể quản trị tài nguyên chung bằng thể chế bền vững trong điều kiện phù hợp.",
      "mechanism": "Rules adapted to local conditions, monitoring, graduated sanctions and dispute resolution can support cooperation.|Quy tắc thích ứng địa phương, giám sát, chế tài tăng dần và giải quyết tranh chấp hỗ trợ hợp tác.",
      "formula": "No universal closed-form equation|Không có phương trình dạng đóng phổ quát",
      "variables": "Analyze incentives, resource boundaries, rules and monitoring capacity instead of assuming automatic cooperation. Illustrative resource stock: opening 100, regeneration 15, aggregate extraction 25, closing 90. Extraction 15 preserves this period's stock if regeneration is unchanged; sustainability requires stock dynamics and enforceable rules. A stylized renewable stock obeys S_next=S+rS(1−S/K)−H, with r=.2 per period, carrying capacity K=100 and harvest H. At S=50 regeneration is 5, the maximum of this logistic growth function. A constant harvest H=3 gives fixed points S≈18.38 and 81.62; the higher is locally stable and the lower unstable under this discrete map. At S=10 regeneration=1.8, so H=3 reduces stock further. Physical harvest cannot exceed available stock; the map is only meaningful in its feasible region. These illustrative thresholds are not Ostrom's universal rules or empirical resource estimates.|Phân tích động lực, ranh giới tài nguyên, quy tắc và năng lực giám sát thay vì giả định hợp tác tự động. Tồn tài nguyên giả định: đầu kỳ 100, tái sinh 15, khai thác 25, cuối kỳ 90. Khai thác 15 bảo toàn tồn kỳ này nếu tái sinh không đổi; bền vững cần động học tồn lượng và quy tắc thực thi. Trữ lượng tái tạo minh họa tuân S_kỳ_sau=S+rS(1−S/K)−H, với r=0,2 mỗi kỳ, sức chứa K=100 và khai thác H. Tại S=50 tái sinh là 5, cực đại của hàm tăng trưởng logistic này. Khai thác cố định H=3 cho điểm bất động S≈18,38 và 81,62; điểm cao ổn định cục bộ, điểm thấp bất ổn trong ánh xạ rời rạc. Tại S=10 tái sinh=1,8, nên H=3 tiếp tục làm giảm trữ lượng. Khai thác vật lý không thể vượt lượng khả dụng; ánh xạ chỉ có nghĩa trong miền khả thi. Ngưỡng minh họa không phải quy tắc phổ quát của Ostrom hay ước lượng tài nguyên thực.",
      "evidence": "Ostrom, Walker and Gardner (1992) conduct laboratory common-pool resource experiments varying opportunities for communication and participant-imposed sanctions, separately and together. Their design tests whether cooperation can emerge under rules other than external enforcement; findings support the possibility of self-governance in some institutional settings, not a guarantee of success. Distinguish communication, monitoring, sanctions and their costs rather than attributing cooperation to a single rule. External validity depends on resource dynamics, participant heterogeneity, enforcement legitimacy and group history.|Ostrom, Walker và Gardner (1992) thực hiện thí nghiệm tài nguyên chung trong phòng thí nghiệm, thay đổi cơ hội giao tiếp và chế tài do người tham gia áp dụng, riêng lẻ và kết hợp. Thiết kế kiểm tra hợp tác có thể xuất hiện ngoài cưỡng chế bên ngoài hay không; kết quả hỗ trợ khả năng tự quản trong một số bối cảnh thể chế, không bảo đảm thành công. Tách giao tiếp, giám sát, chế tài và chi phí thay vì quy hợp tác cho một quy tắc. Ngoại suy phụ thuộc động lực tài nguyên, khác biệt thành viên, tính chính danh thực thi và lịch sử nhóm.",
      "application": "Design governance mechanisms for shared infrastructure or resources.|Thiết kế cơ chế quản trị hạ tầng hoặc tài nguyên chung.",
      "criticism": "Success depends on context, enforcement and power relations; not all communities self-govern effectively.|Thành công phụ thuộc bối cảnh, thực thi và quyền lực; không phải cộng đồng nào cũng tự quản hiệu quả.",
      "publication": "Beyond Markets and States — Nobel lecture",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/",
      "decision": "The Capital Allocation Divide",
      "related": [
        "collective-action",
        "property-rights",
        "experimental-economics",
        "repeated-games"
      ],
      "references": [
        {
          "title": "Ostrom, Walker & Gardner (1992), Covenants with and without a Sword",
          "url": "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/covenants-with-and-without-a-sword-selfgovernance-is-possible/2191864CCB589D4B3528090CB596C254",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "nash",
      "cat": "game",
      "title": "Nash Equilibrium|Cân bằng Nash",
      "author": "John Nash",
      "year": 1950,
      "nobel": 1994,
      "summary": "A strategy profile is a Nash equilibrium if no player benefits from a unilateral deviation.|Một tổ hợp chiến lược là cân bằng Nash nếu không người chơi nào có lợi khi đơn phương đổi chiến lược.",
      "mechanism": "Each player chooses a best response to the others' strategies. Equilibrium need not maximize collective welfare.|Mỗi người chọn phản ứng tối ưu với chiến lược của người khác. Cân bằng không nhất thiết tối đa hóa phúc lợi chung.",
      "formula": "uᵢ(sᵢ*,s₋ᵢ*) ≥ uᵢ(sᵢ,s₋ᵢ*) for every feasible sᵢ",
      "variables": "u is payoff; s is a strategy. The condition compares unilateral deviations holding others fixed. In a two-player game, mutual cooperation pays (3,3), unilateral defection pays (5,0) to defector and cooperator, mutual defection pays (1,1). Neither player gains by leaving mutual defection alone, so it is Nash; mutual cooperation is better for both but not Nash. Mixed-strategy example (matching pennies): matching actions pay player 1 +1 and player 2 −1; mismatching reverses both signs. If player 2 chooses heads with probability q, player 1's pure-action payoffs are 2q−1 and 1−2q. Indifference requires q=.5; the symmetric calculation gives player 1 heads probability .5. There is no pure equilibrium and the mixed equilibrium payoff is zero for each. Randomization is part of the strategy, not uncertainty about the payoff matrix.|u là lợi ích; s là chiến lược. Điều kiện so sánh thay đổi đơn phương khi giữ nguyên chiến lược người khác. Trò chơi hai người: cùng hợp tác nhận (3,3), phản bội đơn phương nhận (5,0) cho người phản bội và hợp tác, cùng phản bội nhận (1,1). Không ai được lợi khi đơn phương rời cùng phản bội nên đây là cân bằng Nash; cùng hợp tác tốt hơn cho cả hai nhưng không phải Nash. Ví dụ chiến lược hỗn hợp (matching pennies): hai hành động giống nhau cho người 1 lợi ích +1 và người 2 −1; khác nhau đảo dấu. Nếu người 2 chọn ngửa với xác suất q, lợi ích hai hành động thuần của người 1 là 2q−1 và 1−2q. Bàng quan đòi hỏi q=0,5; tính tương tự cho xác suất chọn ngửa của người 1 là 0,5. Không có cân bằng thuần và lợi ích cân bằng hỗn hợp bằng 0 cho mỗi người. Ngẫu nhiên hóa là một phần chiến lược, không phải bất định về ma trận lợi ích.",
      "evidence": "Camerer, Ho and Chong (2004) compare strategic choices in experimental games with a cognitive-hierarchy model in which players differ in depth of reasoning. The model helps explain departures from equilibrium predictions when beliefs about other players are imperfect. This is a descriptive alternative, not a refutation of the mathematical Nash existence theorem. Results depend on game structure, experience, incentives and elicitation of beliefs; a fitted reasoning-depth parameter should not be treated as a universal psychological constant.|Camerer, Ho và Chong (2004) so lựa chọn chiến lược trong các trò chơi thực nghiệm với mô hình phân cấp nhận thức, trong đó người chơi khác nhau về độ sâu suy luận. Mô hình giúp giải thích sai lệch khỏi dự đoán cân bằng khi niềm tin về người khác không hoàn hảo. Đây là phương án mô tả thay thế, không bác bỏ định lý tồn tại Nash. Kết quả phụ thuộc cấu trúc trò chơi, kinh nghiệm, động lực và cách đo niềm tin; tham số độ sâu suy luận đã khớp không phải hằng số tâm lý phổ quát.",
      "application": "Model bidding, competitive pricing and negotiation incentives.|Mô hình hóa đấu giá, cạnh tranh giá và động lực thương lượng.",
      "criticism": "Multiple equilibria, coordination failures and limited rationality complicate prediction.|Nhiều cân bằng, thất bại phối hợp và lý tính giới hạn làm dự đoán phức tạp.",
      "publication": "Equilibrium Points in N-Person Games",
      "url": "https://doi.org/10.1073/pnas.36.1.48",
      "decision": "The VitaLeaf Acquisition",
      "related": [
        "focal-points",
        "bounded-rationality",
        "experimental-economics"
      ],
      "references": [
        {
          "title": "Camerer, Ho & Chong (2004), A Cognitive Hierarchy Model of Games",
          "url": "https://doi.org/10.1162/0033553041502225",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "comparative",
      "cat": "international",
      "title": "Comparative Advantage|Lợi thế so sánh",
      "author": "David Ricardo",
      "year": 1817,
      "nobel": null,
      "summary": "Trade can generate gains when relative opportunity costs differ, even if one country is more productive in every good.|Thương mại có thể tạo lợi ích khi chi phí cơ hội tương đối khác nhau, dù một nước năng suất cao hơn ở mọi hàng hóa.",
      "mechanism": "Specialization follows lower relative opportunity cost; feasible terms of trade allow mutual gains in the simple model.|Chuyên môn hóa theo chi phí cơ hội tương đối thấp; tỷ lệ trao đổi phù hợp tạo lợi ích hai bên trong mô hình đơn giản.",
      "formula": "OC(X) = aX / aY",
      "variables": "aX and aY are labor requirements per unit; the ratio is units of Y forgone per X in a two-good Ricardian model. Example: A needs 2 hours per X and 4 per Y; B needs 6 and 8. A gives up 0.5 Y per X, B 0.75 Y. A exports X in the two-good benchmark when the terms of trade are strictly between 0.5 and 0.75 Y per X; at 0.6, both can gain relative to their own unit opportunity costs. This is not a forecast of trade volumes. A concrete feasible gains example uses 120 labor hours per country. Autarky bundles A=(30 X,15 Y), B=(10 X,7.5 Y) each exhaust 120 hours. Let A produce 42 X and 9 Y (84+36 hours), B produce 0 X and 15 Y (120 hours). At .6 Y per X, A exports 10.5 X for 6.3 Y: final bundles A=(31.5 X,15.3 Y), B=(10.5 X,8.7 Y). Both have strictly more of both goods than the chosen autarky bundles. This is a feasible illustration of potential gains, not a proof that these are utility-maximizing equilibrium bundles.|aX và aY là lao động cần cho mỗi đơn vị; tỷ lệ là số Y hy sinh trên một X trong mô hình hai hàng hóa. Ví dụ: A cần 2 giờ cho X và 4 giờ cho Y; B cần 6 và 8. A từ bỏ 0,5 Y cho mỗi X, B từ bỏ 0,75 Y. A xuất khẩu X trong mô hình hai hàng khi tỷ lệ trao đổi nằm giữa 0,5 và 0,75 Y/X; tại 0,6, cả hai có thể hưởng lợi so với chi phí cơ hội riêng. Đây không phải dự báo khối lượng thương mại. Ví dụ lợi ích khả thi dùng 120 giờ lao động mỗi nước. Giỏ tự cung A=(30 X,15 Y), B=(10 X,7,5 Y) đều dùng hết 120 giờ. Cho A sản xuất 42 X và 9 Y (84+36 giờ), B sản xuất 0 X và 15 Y (120 giờ). Với 0,6 Y mỗi X, A xuất 10,5 X lấy 6,3 Y: giỏ cuối A=(31,5 X,15,3 Y), B=(10,5 X,8,7 Y). Cả hai đều có nhiều hơn cả hai hàng so với giỏ tự cung đã chọn. Đây là minh họa lợi ích tiềm năng khả thi, không chứng minh các giỏ là cân bằng tối đa tiện ích.",
      "evidence": "Costinot and Donaldson (2012) use agricultural productivity information for 17 crops on approximately 1.6 million land parcels in 55 countries. Observing potential productivity across alternative uses, rather than only production already chosen, allows them to compare model-predicted output patterns with actual allocation. The study provides empirical evidence relevant to Ricardian comparative advantage in agriculture. The application is not a randomized trade-policy experiment; transport costs, trade barriers, local demand and model assumptions can also shape observed production. Its sector-specific design does not establish an identical fit in all manufacturing or service markets.|Costinot và Donaldson (2012) dùng thông tin năng suất nông nghiệp của 17 cây trồng trên khoảng 1,6 triệu thửa đất tại 55 quốc gia. Quan sát năng suất tiềm năng ở các cách sử dụng thay thế, thay vì chỉ sản xuất đã chọn, cho phép so sản lượng dự đoán mô hình với phân bổ thực tế. Nghiên cứu cung cấp bằng chứng liên quan lợi thế so sánh Ricardo trong nông nghiệp. Ứng dụng không phải thử nghiệm chính sách thương mại ngẫu nhiên; chi phí vận tải, rào cản thương mại, cầu địa phương và giả định mô hình cũng định hình sản xuất. Thiết kế riêng ngành không xác lập độ khớp tương đương trong mọi ngành chế tạo hay dịch vụ.",
      "application": "Analyze tariff exposure, input sourcing and industry competitiveness.|Phân tích tác động thuế quan, nguồn đầu vào và cạnh tranh ngành.",
      "criticism": "Aggregate gains do not guarantee everyone gains; adjustment and distribution matter.|Lợi ích tổng thể không đảm bảo mọi người được lợi; điều chỉnh và phân phối rất quan trọng.",
      "publication": "On the Principles of Political Economy and Taxation",
      "url": "https://www.econlib.org/library/Ricardo/ricP.html",
      "decision": "The Currency Squeeze",
      "related": [
        "absolute-advantage",
        "heckscher-ohlin",
        "new-trade",
        "gravity",
        "melitz"
      ],
      "references": [
        {
          "title": "Costinot & Donaldson (2012), Ricardo's Theory of Comparative Advantage: Old Idea, New Evidence",
          "url": "https://www.nber.org/papers/w17969",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "lemons",
      "cat": "game",
      "title": "Market for Lemons|Thị trường hàng kém chất lượng",
      "author": "George Akerlof",
      "year": 1970,
      "nobel": 2001,
      "summary": "Asymmetric information about quality can drive high-quality sellers out of a market.|Bất cân xứng thông tin về chất lượng có thể đẩy người bán chất lượng cao khỏi thị trường.",
      "mechanism": "Buyers price goods using expected quality. If that price falls below good sellers’ reservation values, the remaining pool deteriorates.|Người mua định giá theo chất lượng kỳ vọng. Nếu giá thấp hơn mức chấp nhận của người bán tốt, chất lượng trung bình của nhóm còn lại suy giảm.",
      "formula": "E[V] = pVgood + (1−p)Vbad",
      "variables": "Illustrative pooling valuation with p the probability of good quality; participation changes p endogenously. High-quality value 140, low-quality value 60 and high-quality share .5 imply pooling value 100. If high-quality sellers require 120, they may exit; with only low quality the value falls to 60. Full equilibrium requires jointly solving beliefs and participation.|Định giá gộp minh họa với p là xác suất chất lượng tốt; quyết định tham gia làm p thay đổi nội sinh. Giá trị tốt 140, kém 60 và tỷ trọng tốt 0,5 cho giá trị gộp 100. Nếu người bán hàng tốt yêu cầu 120, họ có thể rời thị trường; chỉ còn hàng kém thì giá trị là 60. Cân bằng đầy đủ cần giải đồng thời niềm tin và tham gia.",
      "evidence": "Einav, Finkelstein and Cullen (2010) analyze employer health-insurance choices at one company. Variation in premiums identifies demand and, with claims-cost data, the change in average cost as different workers select coverage; the shape of the cost curve helps distinguish selection patterns and quantify welfare under model assumptions. This is an application of selection economics, not a direct test of used-car quality. Their framework and the 2011 review emphasize that selection can be adverse or advantageous. Credibility depends on exogenous price variation, comparability of plans and separating selection from behavioral changes after coverage; the magnitude of inefficiency is market-specific.|Einav, Finkelstein và Cullen (2010) phân tích lựa chọn bảo hiểm sức khỏe do chủ lao động cung cấp tại một công ty. Biến thiên phí bảo hiểm nhận dạng cầu và, cùng dữ liệu chi phí bồi thường, sự thay đổi chi phí bình quân khi nhóm lao động chọn bảo hiểm khác nhau; dạng đường chi phí giúp phân biệt kiểu lựa chọn và định lượng phúc lợi theo giả định mô hình. Đây là ứng dụng kinh tế học lựa chọn, không kiểm định trực tiếp chất lượng xe cũ. Khung của họ và tổng quan 2011 nhấn mạnh lựa chọn có thể bất lợi hoặc thuận lợi. Độ tin cậy phụ thuộc biến thiên giá ngoại sinh, khả năng so sánh gói và tách lựa chọn khỏi đổi hành vi sau bảo hiểm; mức kém hiệu quả riêng từng thị trường.",
      "application": "Demand independent evidence, covenants and credible disclosure in due diligence.|Yêu cầu bằng chứng độc lập, cam kết và công bố đáng tin cậy trong thẩm định.",
      "criticism": "Warranties, reputation and screening may mitigate adverse selection.|Bảo hành, danh tiếng và sàng lọc có thể giảm lựa chọn bất lợi.",
      "publication": "The Market for Lemons: Quality Uncertainty and the Market Mechanism",
      "url": "https://doi.org/10.2307/1879431",
      "decision": "The Credibility Crisis",
      "references": [
        {
          "title": "Einav, Finkelstein & Cullen (2010), Estimating Welfare in Insurance Markets Using Variation in Prices",
          "url": "https://academic.oup.com/qje/article-abstract/125/3/877/1903679",
          "type": "Empirical research / review"
        },
        {
          "title": "Einav & Finkelstein (2011), Selection in Insurance Markets: Theory and Empirics in Pictures",
          "url": "https://www.nber.org/papers/w16723",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "adverse-selection",
        "moral-hazard",
        "instrumental-variables"
      ]
    },
    {
      "id": "demand",
      "cat": "micro",
      "title": "Supply and Demand|Cung và cầu",
      "author": "Alfred Marshall (among others)",
      "year": 1890,
      "nobel": null,
      "summary": "Prices and quantities coordinate buyers and sellers under specified market conditions.|Giá và lượng điều phối người mua và người bán trong những điều kiện thị trường xác định.",
      "mechanism": "A change in price moves along a curve; income, costs or expectations can shift a curve. Equilibrium equates planned supply and demand.|Thay đổi giá gây dịch chuyển dọc đường; thu nhập, chi phí hoặc kỳ vọng làm dịch chuyển đường. Cân bằng khi cung và cầu dự kiến bằng nhau.",
      "formula": "Qd(P*) = Qs(P*)",
      "variables": "P* is equilibrium price; Qd and Qs are demand and supply schedules. Existence and uniqueness depend on assumptions. For Qd=100−2P and Qs=20+2P, equilibrium P=20,Q=60. A binding price ceiling P=15 creates demand 70 and supply 50, a shortage of 20; actual trades depend on rationing, not the demand quantity alone.|P* là giá cân bằng; Qd và Qs là hàm cầu và cung. Tồn tại và duy nhất phụ thuộc giả định. Với Qd=100−2P và Qs=20+2P, cân bằng P=20,Q=60. Trần giá ràng buộc P=15 tạo cầu 70 và cung 50, thiếu 20; lượng giao dịch thực tùy phân bổ, không mặc định bằng cầu.",
      "evidence": "Berry, Levinsohn and Pakes (1995) develop a structural differentiated-products model for the US automobile market. They estimate demand substitution and supply-side parameters jointly under explicit assumptions about consumer preferences, costs and firm pricing. Observed market prices and quantities are equilibrium outcomes, so fitting quantity on price alone cannot isolate a demand curve. Their framework motivates instruments for endogenous prices and estimation of cross-price responses. Counterfactual predictions remain dependent on market definition, identifying assumptions and the model of competition.|Berry, Levinsohn và Pakes (1995) phát triển mô hình cấu trúc sản phẩm khác biệt cho thị trường ô tô Mỹ. Họ ước lượng thay thế cầu và tham số cung dưới giả định rõ về sở thích, chi phí và định giá. Giá và lượng quan sát là kết quả cân bằng nên hồi quy lượng theo giá đơn thuần không cô lập đường cầu. Khung thúc đẩy biến công cụ cho giá nội sinh và ước lượng phản ứng chéo theo giá. Dự đoán phản thực tế vẫn phụ thuộc định nghĩa thị trường, giả định nhận dạng và mô hình cạnh tranh.",
      "application": "Forecast commodity prices and margin sensitivity to shocks.|Dự báo giá hàng hóa và độ nhạy biên lợi nhuận với cú sốc.",
      "criticism": "Market power, rationing and externalities may invalidate simple competitive predictions.|Quyền lực thị trường, phân phối hạn ngạch và ngoại tác có thể làm dự đoán cạnh tranh đơn giản không phù hợp.",
      "publication": "Principles of Economics",
      "url": "https://www.econlib.org/library/Marshall/marP.html",
      "decision": "Expansion at the Top of the Cycle",
      "references": [
        {
          "title": "Berry, Levinsohn & Pakes, Automobile Prices in Market Equilibrium (working paper 1993; published 1995)",
          "url": "https://www.nber.org/papers/w4264",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "elasticity",
        "instrumental-variables",
        "discrete-choice"
      ]
    },
    {
      "id": "classical",
      "cat": "schools",
      "title": "Classical Economics|Kinh tế học cổ điển",
      "author": "Adam Smith, David Ricardo, J. S. Mill",
      "year": 1776,
      "nobel": null,
      "summary": "Production, specialization and capital accumulation underpin economic prosperity.|Sản xuất, chuyên môn hóa và tích lũy vốn là nền tảng của thịnh vượng.",
      "mechanism": "Division of labor increases productivity as markets expand. Competitive adjustment and distribution among wages, profits and rent are major themes; classical authors disagree about value and demand.|Phân công lao động tăng năng suất khi thị trường mở rộng. Điều chỉnh cạnh tranh và phân phối giữa lương, lợi nhuận và địa tô là chủ đề lớn; các tác giả không thống nhất về giá trị và cầu.",
      "formula": "Labor productivity = output / labor hours",
      "variables": "An illustrative productivity measure, not a unified classical model. If 10 workers each produce 8 units before specialization and 12 after, output rises from 80 to 120 for unchanged labor hours.|Chỉ số năng suất minh họa, không phải mô hình chung. Nếu 10 lao động mỗi người sản xuất 8 rồi 12 đơn vị sau chuyên môn hóa, sản lượng tăng từ 80 lên 120 khi giờ lao động không đổi.",
      "evidence": "Chaney and Ossa (2013) formalize Smith's argument that a larger market can support greater specialization through a production chain. This is a modern theoretical extension of division of labor, not a causal estimate of the effect of the pin factory. Productivity effects depend on coordination costs and market access.|Chaney và Ossa (2013) mô hình hóa lập luận của Smith rằng thị trường lớn hơn có thể hỗ trợ chuyên môn hóa qua chuỗi sản xuất. Đây là mở rộng lý thuyết hiện đại, không phải ước lượng nhân quả của xưởng ghim. Tác động năng suất phụ thuộc chi phí phối hợp và tiếp cận thị trường.",
      "application": "Evaluate whether a firm's expansion opens opportunities for specialization and productivity improvements.|Đánh giá mở rộng doanh nghiệp có tạo cơ hội chuyên môn hóa và tăng năng suất không.",
      "criticism": "Market power, externalities and labor adjustment can limit benefits. Do not treat every classical author as advocating identical policies.|Quyền lực thị trường, ngoại tác và điều chỉnh lao động có thể hạn chế lợi ích; không đồng nhất chính sách của mọi tác giả.",
      "publication": "The Wealth of Nations",
      "url": "https://www.econlib.org/library/Smith/smWN.html",
      "sourceType": "original",
      "decision": "",
      "references": [
        {
          "title": "Chaney & Ossa, Market Size, Division of Labor, and Firm Productivity",
          "url": "https://www.nber.org/papers/w18243",
          "type": "Theoretical research"
        }
      ],
      "related": [
        "scale"
      ]
    },
    {
      "id": "mercantilism",
      "cat": "schools",
      "title": "Mercantilism|Chủ nghĩa trọng thương",
      "author": "Thomas Mun and other early modern writers",
      "year": 1664,
      "nobel": null,
      "summary": "A diverse set of early modern doctrines emphasized trade, state power and accumulation of monetary wealth.|Nhóm tư tưởng cận đại nhấn mạnh thương mại, quyền lực nhà nước và tích lũy của cải tiền tệ.",
      "mechanism": "Export promotion, import restrictions and colonial trade privileges were intended to strengthen the state and improve external balances. Practices varied across countries and periods.|Khuyến khích xuất khẩu, hạn chế nhập khẩu và đặc quyền thương mại thuộc địa nhằm tăng sức mạnh nhà nước và cải thiện cán cân đối ngoại. Chính sách khác nhau theo nước và thời kỳ.",
      "formula": "Trade balance = exports − imports",
      "variables": "A country exporting 120 and importing 100 has a surplus of 20 in the same units; this does not measure welfare, wealth or the entire balance of payments.|Xuất khẩu 120 và nhập khẩu 100 tạo thặng dư 20 cùng đơn vị; đây không phải thước đo phúc lợi, của cải hoặc toàn bộ cán cân thanh toán.",
      "evidence": "Irwin (1991) interprets seventeenth-century Anglo-Dutch competition in East India trade through strategic trade theory. The possibility of shifting monopoly rents under imperfect competition helps explain some historical policies, but it is not a general argument that protection raises national welfare. Retaliation, consumer costs and institutional context matter.|Irwin (1991) diễn giải cạnh tranh Anh–Hà Lan trong thương mại Đông Ấn thế kỷ XVII bằng lý thuyết thương mại chiến lược. Khả năng chuyển địa tô độc quyền trong cạnh tranh không hoàn hảo giúp giải thích một số chính sách lịch sử, nhưng không chứng minh bảo hộ làm tăng phúc lợi quốc gia nói chung. Trả đũa, chi phí người tiêu dùng và thể chế đều quan trọng.",
      "application": "Assess protectionist policy effects on input costs and export demand without equating trade surplus with prosperity.|Đánh giá bảo hộ ảnh hưởng chi phí đầu vào và cầu xuất khẩu mà không đồng nhất thặng dư với thịnh vượng.",
      "criticism": "Retaliation, consumer costs and opportunity costs can offset gains; modern strategic trade policy is not identical to historical mercantilism.|Trả đũa, chi phí tiêu dùng và cơ hội có thể triệt tiêu lợi ích; chính sách thương mại chiến lược hiện đại không đồng nhất trọng thương.",
      "publication": "Pre-1800 Economic Thought, Including Mercantilism — reading guide",
      "url": "https://www.econlib.org/library/Topics/mercantilism.html",
      "sourceType": "secondary",
      "decision": "",
      "references": [
        {
          "title": "Irwin, Mercantilism as Strategic Trade Policy",
          "url": "https://www.journals.uchicago.edu/doi/abs/10.1086/261801",
          "type": "Historical economic analysis"
        },
        {
          "title": "Federal Reserve working paper record",
          "url": "https://www.federalreserve.gov/econres/ifdp/mercantilism-as-strategic-trade-policy-the-anglo-dutch-rivalry-for-the-east-india-trade.htm",
          "type": "Working paper"
        }
      ],
      "related": [
        "new-trade",
        "rent-seeking"
      ]
    },
    {
      "id": "physiocracy",
      "cat": "schools",
      "title": "Physiocracy|Chủ nghĩa trọng nông",
      "author": "François Quesnay",
      "year": 1758,
      "nobel": null,
      "summary": "Physiocrats regarded agriculture as the source of a net economic surplus and studied circular flows among social classes.|Các nhà trọng nông coi nông nghiệp là nguồn thặng dư ròng và nghiên cứu dòng lưu chuyển giữa các tầng lớp.",
      "mechanism": "The Tableau économique links advances, output, spending and land rent, anticipating later circular-flow analysis. It treats other activities as sterile in its historical terminology, not useless. The historical claim that only agriculture creates a net product must not be confused with modern value-added accounting: manufacturing and services can create value added. For example, a factory buying intermediate goods for 60 and selling finished output for 100 adds 40 before deducting fixed-capital consumption, regardless of the historical classification.|Tableau économique liên kết ứng vốn, sản lượng, chi tiêu và địa tô, báo trước phân tích tuần hoàn. Thuật ngữ lịch sử coi ngành khác không tạo thặng dư, không phải vô ích. Không đồng nhất luận điểm lịch sử chỉ nông nghiệp tạo sản phẩm ròng với hạch toán giá trị gia tăng hiện đại: công nghiệp và dịch vụ có thể tạo giá trị gia tăng. Ví dụ nhà máy mua đầu vào trung gian 60 và bán thành phẩm 100 tạo 40 giá trị gia tăng trước khi trừ hao mòn vốn cố định, bất kể phân loại lịch sử.",
      "formula": "Net product = gross agricultural output − advances used",
      "variables": "If output is 150 and advances consumed are 100, illustrative net product is 50; this is not a modern GDP definition.|Nếu sản lượng 150 và ứng vốn tiêu hao 100, sản phẩm ròng minh họa là 50; không phải định nghĩa GDP hiện đại.",
      "evidence": "The framework reflects an agrarian economy; later national accounting uses broader concepts of productive activity. Historical scholarship on the Tableau identifies its contribution to circular-flow and accounting concepts; its agricultural surplus doctrine is not a modern empirical measure of value added.|Khung phản ánh nền kinh tế nông nghiệp; kế toán quốc gia về sau dùng khái niệm hoạt động sản xuất rộng hơn. Nghiên cứu lịch sử về Tableau xác định đóng góp cho khái niệm tuần hoàn và kế toán; học thuyết thặng dư nông nghiệp không phải thước đo giá trị gia tăng thực nghiệm hiện đại.",
      "application": "Map cash and resource flows among suppliers, producers and asset owners.|Lập bản đồ dòng tiền và nguồn lực giữa nhà cung cấp, nhà sản xuất và chủ tài sản.",
      "criticism": "Its restriction of net productivity to agriculture is not supported as a general modern account of value creation.|Giới hạn năng suất ròng ở nông nghiệp không phù hợp như lý giải phổ quát hiện đại về tạo giá trị.",
      "publication": "François Quesnay — historical overview",
      "url": "https://www.econlib.org/library/Enc/bios/Quesnay.html?to_print=true",
      "sourceType": "secondary",
      "decision": "",
      "references": [
        {
          "title": "INED (1958), Le bicentenaire du Tableau économique",
          "url": "https://www.persee.fr/doc/pop_0032-4663_1958_num_13_2_5619",
          "type": "Historical scholarship"
        }
      ],
      "related": [
        "classical",
        "mercantilism",
        "input-output",
        "national-accounts"
      ]
    },
    {
      "id": "elasticity",
      "cat": "micro",
      "title": "Price Elasticity of Demand|Độ co giãn cầu theo giá",
      "author": "Alfred Marshall (among others)",
      "year": 1890,
      "nobel": null,
      "summary": "Elasticity measures the proportional responsiveness of quantity demanded to price, holding other determinants fixed.|Độ co giãn đo phản ứng tương đối của lượng cầu với giá, giữ các yếu tố khác cố định.",
      "mechanism": "Along a demand curve, elasticity may vary. When demand is inelastic, a small price increase can raise revenue, but profit also depends on costs.|Dọc đường cầu, độ co giãn có thể thay đổi. Khi cầu kém co giãn, tăng giá nhỏ có thể tăng doanh thu, nhưng lợi nhuận còn phụ thuộc chi phí.",
      "formula": "ε = (dQ/dP)(P/Q); midpoint ε = (ΔQ/Qavg)/(ΔP/Pavg)",
      "variables": "For P>0 and Q>0, ε is signed; compare abs(ε) with 1 to classify ordinary demand. Price rises from 10 to 12 while quantity falls from 100 to 90: midpoint ε=(−10/95)/(2/11)≈−0.579; revenue rises from 1,000 to 1,080. For differentiable demand, d(PQ)/dP=Q(1+ε), a local result, not a guarantee for a large price change. Profit depends on cost as well as revenue.|Với P>0 và Q>0, ε mang dấu; so sánh abs(ε) với 1 để phân loại cầu thông thường. Giá tăng từ 10 lên 12, lượng giảm từ 100 xuống 90: ε trung điểm=(−10/95)/(2/11)≈−0,579; doanh thu tăng từ 1.000 lên 1.080. Với cầu khả vi, d(PQ)/dP=Q(1+ε) là kết quả cục bộ, không bảo đảm cho thay đổi giá lớn. Lợi nhuận còn phụ thuộc chi phí.",
      "evidence": "Coglianese, Davis, Kilian and Stock (2017) revisit gasoline-demand estimation using US gasoline-tax changes. They show that anticipation of tax increases can shift purchases across dates, distorting simple tax-based instrumental-variable estimates. Their adjusted short-run aggregate US estimate is about −0.37, as summarized by the Dallas Fed. Separately, DellaVigna and Gentzkow (2019) find sizable variation in estimated demand elasticities across stores within retail chains. These estimates refer to different markets and horizons; neither justifies applying a single elasticity to every product. Revenue effects also depend on baseline prices, costs and competitive responses.|Coglianese, Davis, Kilian và Stock (2017) xem lại ước lượng cầu xăng bằng thay đổi thuế xăng Mỹ. Họ chỉ ra việc dự đoán tăng thuế có thể chuyển mua hàng giữa các thời điểm, làm sai lệch ước lượng biến công cụ dựa thuế đơn giản. Ước lượng tổng hợp ngắn hạn sau điều chỉnh tại Mỹ khoảng −0,37, theo tổng hợp Dallas Fed. Riêng DellaVigna và Gentzkow (2019) ghi nhận độ co giãn cầu ước lượng khác đáng kể giữa cửa hàng trong cùng chuỗi. Các ước lượng thuộc thị trường và kỳ hạn khác nhau; không biện minh áp một hệ số cho mọi sản phẩm. Tác động doanh thu còn tùy giá nền, chi phí và phản ứng cạnh tranh.",
      "application": "Build price sensitivity scenarios for revenue forecasts and margin estimates.|Xây dựng kịch bản độ nhạy giá cho dự báo doanh thu và biên lợi nhuận.",
      "criticism": "Elasticity differs by horizon, substitutes, product definition and customer segment.|Độ co giãn khác theo thời hạn, sản phẩm thay thế, định nghĩa sản phẩm và phân khúc.",
      "publication": "OpenStax — Elasticity and Pricing",
      "url": "https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing",
      "sourceType": "secondary",
      "decision": "",
      "references": [
        {
          "title": "Coglianese et al. (2017), Anticipation, Tax Avoidance, and the Price Elasticity of Gasoline Demand",
          "url": "https://www.nber.org/papers/w20980",
          "type": "Empirical research / review"
        },
        {
          "title": "Dallas Fed (2020), Gasoline demand and price responsiveness",
          "url": "https://www.dallasfed.org/research/economics/2020/0616",
          "type": "Empirical research / review"
        },
        {
          "title": "DellaVigna & Gentzkow (2019), Uniform Pricing in U.S. Retail Chains",
          "url": "https://doi.org/10.1093/qje/qjz019",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "demand",
        "instrumental-variables"
      ]
    },
    {
      "id": "production-cost",
      "cat": "micro",
      "title": "Production and Cost Theory|Lý thuyết sản xuất và chi phí",
      "author": "Alfred Marshall and later microeconomic theory",
      "year": 1890,
      "nobel": null,
      "summary": "Production technology and input prices determine the cost of feasible output.|Công nghệ sản xuất và giá đầu vào quyết định chi phí của sản lượng khả thi.",
      "mechanism": "In the short run some inputs are fixed; marginal product may decline as variable inputs expand. The long run allows input mix and capacity adjustment.|Ngắn hạn có đầu vào cố định; sản phẩm cận biên có thể giảm khi đầu vào biến đổi tăng. Dài hạn cho phép điều chỉnh phối hợp đầu vào và công suất.",
      "formula": "TC = FC + VC; AC = TC/Q; MC = dTC/dQ",
      "variables": "At Q=100, fixed cost 500 and variable cost 800 give AC=13. If one extra unit costs 9, incremental cost is 9, not 13. For a separate differentiable example TC=100+4Q+Q², at Q=10, AFC=10, AVC=14, AC=24 and MC=24. At Q=5, AC=29 and MC=14; at Q=20, AC=29 and MC=44. Since dAC/dQ=(MC−AC)/Q for Q>0, MC below AC reduces AC and MC above AC raises it. The minimum occurs at Q=10 here. A discrete one-unit cost difference is not necessarily identical to the derivative.|Tại Q=100, định phí 500 và biến phí 800 cho AC=13. Nếu thêm một đơn vị tốn 9, chi phí tăng thêm là 9, không phải 13. Xét ví dụ khả vi riêng TC=100+4Q+Q², tại Q=10, AFC=10, AVC=14, AC=24 và MC=24. Tại Q=5, AC=29 và MC=14; tại Q=20, AC=29 và MC=44. Vì dAC/dQ=(MC−AC)/Q khi Q>0, MC dưới AC làm AC giảm và MC trên AC làm AC tăng. Điểm cực tiểu ở Q=10 trong ví dụ này. Chi phí tăng thêm một đơn vị rời rạc không nhất thiết bằng đạo hàm.",
      "evidence": "Syverson (2011) reviews persistent differences in measured productivity across producers and distinguishes internal production practices from external operating conditions. A cost comparison must account for input prices, capacity utilization and output composition; revenue productivity may reflect prices as well as physical efficiency. The review does not supply a universal cost function for individual firms.|Syverson (2011) tổng quan khác biệt năng suất đo được giữa nhà sản xuất và phân biệt thực hành nội bộ với điều kiện bên ngoài. So chi phí cần xét giá đầu vào, sử dụng công suất và cơ cấu đầu ra; năng suất theo doanh thu có thể phản ánh giá lẫn hiệu quả vật chất. Tổng quan không cung cấp hàm chi phí phổ quát cho từng doanh nghiệp.",
      "application": "Use contribution margins and incremental costs when comparing utilization and investment scenarios.|Dùng số dư đảm phí và chi phí tăng thêm khi so sánh công suất sử dụng và kịch bản đầu tư.",
      "criticism": "Joint production, uncertainty, learning and adjustment costs complicate simple cost curves.|Sản xuất liên hợp, bất định, học hỏi và chi phí điều chỉnh làm phức tạp đường chi phí.",
      "publication": "OpenStax — Production, Costs and Industry Structure",
      "url": "https://openstax.org/books/principles-economics-3e/pages/7-key-concepts-and-summary",
      "sourceType": "secondary",
      "decision": "The Capital Allocation Divide",
      "references": [
        {
          "title": "Syverson (2011), What Determines Productivity?",
          "url": "https://www.nber.org/papers/w15712",
          "type": "Research review"
        }
      ],
      "related": [
        "scale"
      ]
    },
    {
      "id": "scale",
      "cat": "micro",
      "title": "Economies of Scale|Lợi thế kinh tế theo quy mô",
      "author": "Alfred Marshall and later industrial economics",
      "year": 1890,
      "nobel": null,
      "summary": "Long-run average cost falls over a range of output when economies of scale are present.|Chi phí bình quân dài hạn giảm trong khoảng sản lượng có lợi thế quy mô.",
      "mechanism": "Indivisible capital, specialization and shared infrastructure can lower unit costs. Coordination complexity can eventually raise costs.|Vốn không chia nhỏ, chuyên môn hóa và hạ tầng chung có thể giảm chi phí đơn vị. Phức tạp điều phối cuối cùng có thể tăng chi phí.",
      "formula": "C_LR(Q)=min_{L,K≥0: f(L,K)≥Q}(wL+rK); LRAC(Q)=C_LR(Q)/Q, Q>0",
      "variables": "Q is target output, f is technology, w and r are input prices. With fixed input prices, minimum long-run cost 1,000 at Q=100 and 1,700 at Q=200 implies LRAC falls from 10 to 8.5 (15%). Where differentiable, dLRAC/dQ=(LRMC−LRAC)/Q; scale economies require LRMC<LRAC locally. Returns to scale describe physical output; the connection to cost depends on technology and input prices.|Q là sản lượng mục tiêu, f là công nghệ, w và r là giá đầu vào. Với giá đầu vào cố định, chi phí dài hạn tối thiểu 1.000 tại Q=100 và 1.700 tại Q=200 cho LRAC giảm từ 10 xuống 8,5 (15%). Khi khả vi, dLRAC/dQ=(LRMC−LRAC)/Q; lợi thế quy mô cục bộ cần LRMC<LRAC. Hiệu suất theo quy mô mô tả sản lượng vật chất; liên hệ với chi phí phụ thuộc công nghệ và giá đầu vào.",
      "evidence": "Syverson (2011) reviews variation in productivity across firms, including internal and external determinants. Greater firm size and greater measured productivity do not by themselves identify economies of scale: a productive firm may expand, and output mix or input prices may differ. Chaney and Ossa model how market size supports task specialization; that mechanism is distinct from simply assuming a declining average cost curve.|Syverson (2011) tổng quan khác biệt năng suất doanh nghiệp, gồm yếu tố nội bộ và bên ngoài. Quy mô lớn và năng suất đo được cao không tự nhận dạng lợi thế quy mô: doanh nghiệp năng suất cao có thể mở rộng, và cơ cấu sản phẩm hay giá đầu vào có thể khác. Chaney và Ossa mô hình hóa thị trường lớn hỗ trợ chuyên môn hóa; cơ chế đó khác giả định đơn giản chi phí bình quân giảm.",
      "application": "Assess minimum efficient scale and risks of building capacity ahead of demand.|Đánh giá quy mô hiệu quả tối thiểu và rủi ro mở công suất trước nhu cầu.",
      "criticism": "Economies of scale differ from economies of scope, learning effects and network effects; lower costs need not ensure market power.|Lợi thế quy mô khác lợi thế phạm vi, học hỏi và hiệu ứng mạng; chi phí thấp không đảm bảo quyền lực thị trường.",
      "publication": "OpenStax — Production, Costs and Industry Structure",
      "url": "https://openstax.org/books/principles-economics-3e/pages/7-key-concepts-and-summary",
      "sourceType": "secondary",
      "decision": "The Capital Allocation Divide",
      "references": [
        {
          "title": "Syverson (2011), What Determines Productivity?",
          "url": "https://pubs.aeaweb.org/doi/10.1257/jel.49.2.326",
          "type": "Research review"
        },
        {
          "title": "Chaney & Ossa, Market Size, Division of Labor, and Firm Productivity",
          "url": "https://www.nber.org/papers/w18243",
          "type": "Theoretical research"
        }
      ],
      "related": [
        "production-cost",
        "classical"
      ]
    },
    {
      "id": "perfect-competition",
      "cat": "micro",
      "title": "Perfect Competition|Cạnh tranh hoàn hảo",
      "author": "Alfred Marshall and later price theory",
      "year": 1890,
      "nobel": null,
      "summary": "A price-taking firm treats the market price as given and chooses output to maximize profit.|Doanh nghiệp chấp nhận giá coi giá thị trường là cho trước và chọn sản lượng tối đa lợi nhuận.",
      "mechanism": "P=MC is an interior candidate, not sufficient by itself: compare profits at feasible candidates and boundaries. If all fixed costs are sunk in the short run and VC(0)=0, below min AVC the firm shuts down; at the minimum it can be indifferent. Long-run exit additionally considers avoidable fixed costs.|P=MC là ứng viên nghiệm nội điểm, chưa đủ để kết luận: so sánh lợi nhuận tại ứng viên và biên khả thi. Nếu mọi chi phí cố định là chi phí chìm ngắn hạn và VC(0)=0, dưới min AVC doanh nghiệp ngừng sản xuất; tại mức tối thiểu có thể bàng quan. Quyết định rút lui dài hạn còn xét chi phí cố định tránh được.",
      "formula": "π(Q) = PQ − C(Q); P = MC(Q)",
      "variables": "P=20, MC=5+Q imply Q=15, VC=5Q+Q²/2=187.5, revenue=300 and contribution=112.5. If sunk fixed cost is 150, producing yields profit −37.5 versus −150 when shut down. At P=4, every positive Q has AVC=5+Q/2>4, so Q=0 is optimal. Separate shutdown-versus-exit case: at Q=10, revenue 100, variable cost 80 and fixed cost 30 imply profit −10. If all fixed costs are sunk for this period, stopping loses 30, so operating is preferable to shutdown at this candidate. If all 30 are avoidable upon exit and no other output gives nonnegative economic profit, exit is preferable. This comparison alone does not establish Q=10 as optimal.|P=20, MC=5+Q cho Q=15, VC=5Q+Q²/2=187,5, doanh thu=300 và số dư đóng góp=112,5. Nếu chi phí cố định chìm là 150, sản xuất cho lợi nhuận −37,5 so với −150 khi ngừng. Tại P=4, mọi Q dương đều có AVC=5+Q/2>4, nên Q=0 tối ưu. Ví dụ riêng về ngừng sản xuất và rút lui: tại Q=10, doanh thu 100, biến phí 80 và định phí 30 cho lợi nhuận −10. Nếu toàn bộ định phí là chi phí chìm trong kỳ, ngừng sản xuất lỗ 30, nên hoạt động tại phương án này tốt hơn ngừng. Nếu cả 30 đều tránh được khi rút lui và không có sản lượng nào cho lợi nhuận kinh tế không âm, rút lui tốt hơn. So sánh này không tự chứng minh Q=10 tối ưu.",
      "evidence": "Vernon Smith (1962) conducts controlled market experiments with specified buyer values and seller costs, using multilateral auction trading to examine competitive predictions. Experimental prices and allocations can be compared with the implied supply-demand benchmark without assuming observed real-world prices reveal the curves directly. This is evidence about particular trading institutions and conditions, not proof that real firms are always price takers. Learning across rounds, information, market size and rules affect the comparison.|Vernon Smith (1962) thực hiện thí nghiệm thị trường có kiểm soát với giá trị người mua và chi phí người bán cho trước, dùng giao dịch đấu giá đa phương để xem dự đoán cạnh tranh. Có thể so giá và phân bổ thí nghiệm với chuẩn cung-cầu suy ra mà không giả định giá thực tế quan sát bộc lộ trực tiếp các đường. Đây là bằng chứng về thể chế và điều kiện giao dịch cụ thể, không chứng minh doanh nghiệp thực luôn chấp nhận giá. Học hỏi qua vòng, thông tin, quy mô và quy tắc ảnh hưởng so sánh.",
      "application": "Estimate operating output and shutdown thresholds under commodity price shocks.|Ước lượng sản lượng và ngưỡng dừng hoạt động khi giá hàng hóa biến động.",
      "criticism": "Long-run zero economic profit requires free entry and relevant assumptions; it does not mean zero accounting profit.|Lợi nhuận kinh tế dài hạn bằng không cần gia nhập tự do và giả định phù hợp; không có nghĩa lợi nhuận kế toán bằng không.",
      "publication": "OpenStax — How Perfectly Competitive Firms Make Output Decisions",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions",
      "sourceType": "secondary",
      "decision": "",
      "references": [
        {
          "title": "Smith (1962), An Experimental Study of Competitive Market Behavior",
          "url": "https://digitalcommons.chapman.edu/economics_articles/16/",
          "type": "Empirical research / review"
        }
      ],
      "related": [
        "experimental-economics",
        "demand",
        "monopoly"
      ]
    },
    {
      "id": "monopoly",
      "cat": "micro",
      "title": "Monopoly Pricing|Định giá độc quyền",
      "author": "Alfred Marshall and later industrial economics",
      "year": 1890,
      "nobel": null,
      "summary": "A single seller facing downward-sloping demand chooses price and output jointly through the demand curve.|Một người bán đối diện cầu dốc xuống chọn giá và lượng đồng thời qua đường cầu.",
      "mechanism": "Marginal revenue falls below price for downward-sloping differentiable demand. An interior profit maximum satisfies MR=MC with suitable second-order conditions.|Doanh thu cận biên thấp hơn giá khi cầu khả vi dốc xuống. Cực đại lợi nhuận nội thỏa MR=MC cùng điều kiện bậc hai phù hợp.",
      "formula": "P=a−bQ; MR=a−2bQ; (P−MC)/P=−1/ε",
      "variables": "For P=100−Q and constant MC=20, Q=40, P=60 and markup over price=2/3. Competitive benchmark Q=80 if P=MC; assumptions exclude fixed costs and externalities. At Q=40, point elasticity is −P/Q=−1.5; the Lerner index is 2/3. Consumer surplus=800, producer surplus=1600 and deadweight loss=800 relative to competition with no fixed costs or externalities. Markup over marginal cost is 200%, not the 66.67% markup over price. In the common comparison P=100−Q, MC=20, no fixed costs, homogeneous product and no externalities, monopoly has Q=40, P=60, industry profit=1600, CS=800, total surplus=2400 and DWL=800. Maximizing revenue instead gives MR=0 at Q=50 and profit=1500. The Lerner condition is for an interior single-price optimum with positive price and differentiable demand; if MC>0, absolute elasticity must exceed one there.|Với P=100−Q và MC=20, Q=40, P=60 và tỷ lệ chênh trên giá=2/3. Chuẩn cạnh tranh Q=80 nếu P=MC; giả định bỏ qua định phí và ngoại tác. Tại Q=40, co giãn điểm là −P/Q=−1,5; chỉ số Lerner là 2/3. Thặng dư tiêu dùng=800, thặng dư sản xuất=1600 và tổn thất vô ích=800 so với cạnh tranh, không chi phí cố định hay ngoại tác. Mức cộng giá trên chi phí cận biên là 200%, khác 66,67% tính trên giá. Trong phép so sánh chung P=100−Q, MC=20, không định phí, hàng đồng nhất và không ngoại tác, độc quyền có Q=40, P=60, lợi nhuận ngành=1600, CS=800, tổng thặng dư=2400 và DWL=800. Nếu tối đa doanh thu thì MR=0 tại Q=50 và lợi nhuận=1500. Điều kiện Lerner áp dụng cho tối ưu nội điểm một mức giá với giá dương và cầu khả vi; nếu MC>0 thì trị tuyệt đối độ co giãn phải lớn hơn một.",
      "evidence": "Berry, Levinsohn and Pakes (1995) estimate a differentiated-products demand and supply model for automobiles, illustrating how estimated substitution patterns and assumed pricing conduct can be used to infer price-cost margins. This method does not directly observe marginal cost and is not a pure single-product monopoly experiment. DellaVigna and Gentzkow (2019) also show that US retailers often maintain nearly uniform prices across locations despite estimated differences in local demand elasticity. Thus a static optimal markup formula can be a benchmark rather than a literal description of every firm's pricing. Identification, multiproduct ownership, cost assumptions and organizational constraints matter.|Berry, Levinsohn và Pakes (1995) ước lượng mô hình cung cầu sản phẩm khác biệt cho ô tô, minh họa cách dùng mẫu thay thế và hành vi định giá giả định để suy biên giá-chi phí. Phương pháp không quan sát trực tiếp chi phí cận biên và không là thí nghiệm độc quyền đơn sản phẩm thuần túy. DellaVigna và Gentzkow (2019) cũng cho thấy nhà bán lẻ Mỹ thường giữ giá gần đồng nhất giữa địa điểm dù độ co giãn cầu địa phương ước lượng khác nhau. Công thức markup tối ưu tĩnh vì vậy là chuẩn so sánh thay vì mô tả đúng mọi doanh nghiệp. Nhận dạng, sở hữu đa sản phẩm, giả định chi phí và ràng buộc tổ chức đều quan trọng.",
      "application": "Analyze pricing power, regulatory risk and sustainable margins when valuing a company.|Phân tích quyền định giá, rủi ro điều tiết và biên lợi nhuận bền vững khi định giá.",
      "criticism": "Potential entry, price discrimination, regulation and multiproduct pricing change the simple benchmark. Diagnostic: the interior linear-demand solution requires a>c, b>0 and no binding capacity constraint. If a≤c, zero output is preferable to a negative quantity in this no-fixed-cost benchmark. Deadweight loss is relative to the competitive benchmark, not a measure of total social damage from the firm.|Gia nhập tiềm năng, phân biệt giá, điều tiết và định giá nhiều sản phẩm thay đổi chuẩn đơn giản. Chẩn đoán: nghiệm nội với cầu tuyến tính cần a>c, b>0 và không có ràng buộc công suất. Nếu a≤c, sản lượng bằng 0 tốt hơn sản lượng âm trong chuẩn không chi phí cố định. Tổn thất vô ích so với chuẩn cạnh tranh, không phải tổng thiệt hại xã hội do doanh nghiệp.",
      "publication": "OpenStax — Monopoly: key concepts",
      "url": "https://openstax.org/books/principles-economics-3e/pages/9-key-concepts-and-summary",
      "sourceType": "secondary",
      "decision": "",
      "related": [
        "market-power-regulation",
        "elasticity",
        "discrete-choice",
        "perfect-competition"
      ],
      "references": [
        {
          "title": "Berry, Levinsohn & Pakes, Automobile Prices in Market Equilibrium",
          "url": "https://www.nber.org/papers/w4264",
          "type": "Empirical research / review"
        },
        {
          "title": "DellaVigna & Gentzkow (2019), Uniform Pricing in U.S. Retail Chains",
          "url": "https://doi.org/10.1093/qje/qjz019",
          "type": "Empirical research / review"
        }
      ]
    },
    {
      "id": "austrian",
      "cat": "schools",
      "title": "Austrian School — dispersed knowledge|Trường phái Áo — tri thức phân tán",
      "author": "Carl Menger; Friedrich Hayek",
      "year": 1945,
      "nobel": 1974,
      "summary": "Economic coordination relies on local knowledge distributed across participants.|Điều phối kinh tế dựa vào tri thức địa phương phân tán giữa các chủ thể.",
      "mechanism": "Prices can signal relative scarcity without conveying every underlying cause. Entrepreneurs adapt subject to institutions, competition and incentives. A price rise can induce users to economize on a scarce input even when they do not observe the supply shock. However, the same price movement can arise from market power, demand shifts or taxes, so prices alone do not identify the source of scarcity. Distinguish dispersed-knowledge coordination from the broader Austrian school, which also contains different theories of capital, entrepreneurship and business cycles.|Giá truyền tín hiệu khan hiếm tương đối mà không cần truyền mọi nguyên nhân. Doanh nhân thích ứng tùy thể chế, cạnh tranh và động lực. Giá tăng có thể khiến người dùng tiết kiệm đầu vào khan hiếm dù không quan sát cú sốc cung. Tuy nhiên, biến động giá tương tự có thể do quyền lực thị trường, dịch chuyển cầu hoặc thuế, nên chỉ giá không nhận dạng được nguyên nhân khan hiếm. Phân biệt điều phối tri thức phân tán với trường phái Áo rộng hơn, còn gồm các lý thuyết khác nhau về vốn, doanh nhân và chu kỳ.",
      "formula": "Input expenditure = price × quantity",
      "variables": "Illustration: 100 units at 20 cost 2,000; at 25 they cost 2,500, up 25%. This is not a formal Austrian equilibrium model.|Minh họa: 100 đơn vị giá 20 tốn 2.000; giá 25 tốn 2.500, tăng 25%. Đây không phải mô hình cân bằng Áo.",
      "evidence": "Hayek (1945) provides a theoretical argument, not a controlled empirical test. The 1974 prize lecture further examines limits of economic knowledge.|Hayek (1945) đưa ra lập luận lý thuyết, không phải kiểm định thực nghiệm. Bài giảng Nobel 1974 bàn thêm giới hạn tri thức kinh tế.",
      "application": "Monitor price signals alongside supply concentration and inventories in company analysis.|Theo dõi tín hiệu giá cùng tập trung nguồn cung và tồn kho khi phân tích doanh nghiệp.",
      "criticism": "Prices may omit external costs and reflect manipulation or market power. Austrian authors differ on cycles and institutions.|Giá có thể bỏ sót ngoại tác hoặc phản ánh thao túng, quyền lực thị trường. Các tác giả Áo khác nhau về chu kỳ và thể chế.",
      "publication": "The Use of Knowledge in Society (1945)",
      "url": "https://www.econlib.org/library/Essays/hykKnw.html",
      "sourceType": "original",
      "references": [
        {
          "title": "Hayek — Prize lecture (1974)",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/lecture/",
          "type": "Primary lecture"
        },
        {
          "title": "Hayek (1945), The Use of Knowledge in Society, American Economic Review 35(4)",
          "url": "https://www.jstor.org/stable/1809376",
          "type": "Primary theoretical paper"
        }
      ],
      "decision": "",
      "related": [
        "invisible-hand",
        "bounded-rationality",
        "economic-geography",
        "neoclassical"
      ]
    },
    {
      "id": "consumer-choice",
      "cat": "micro",
      "title": "Consumer Choice Theory|Lý thuyết lựa chọn tiêu dùng",
      "author": "Hicks; Allen; Samuelson and others",
      "year": 1934,
      "nobel": null,
      "summary": "Consumers select preferred feasible bundles given income and prices.|Người tiêu dùng chọn tổ hợp ưa thích trong khả năng chi trả.",
      "mechanism": "Assume stable complete and transitive preferences, positive prices and local nonsatiation. An interior differentiable optimum equates marginal rate of substitution with the price ratio; corners require inequalities.|Giả định sở thích ổn định, đầy đủ, bắc cầu, giá dương và không bão hòa cục bộ. Nghiệm nội khả vi cân bằng tỷ lệ thay thế cận biên với tỷ lệ giá; nghiệm góc cần bất đẳng thức.",
      "formula": "max U(x,y), subject to px·x + py·y ≤ I; interior MRS=px/py",
      "variables": "U=√(xy), I=120, px=4, py=2 implies x=15, y=30. Spending=120; MRS=y/x=2. The tangency condition is not a universal solution. For perfect substitutes U=3x+y, prices px=4, py=2 and income 120, marginal utility per currency unit is .75 for x and .5 for y; the optimum is x=30,y=0, not an interior tangency. If the ratios are equal, every bundle on the budget line is optimal in this linear example. For perfect complements U=min(x,y), the optimum instead has x=y=20 at these prices and income, at a nondifferentiable kink.|U=√(xy), I=120, px=4, py=2 cho x=15, y=30. Chi tiêu=120; MRS=y/x=2. Điều kiện tiếp tuyến không phải lời giải phổ quát. Với hàng thay thế hoàn hảo U=3x+y, giá px=4, py=2 và thu nhập 120, lợi ích cận biên trên một đơn vị tiền là 0,75 cho x và 0,5 cho y; tối ưu x=30,y=0 chứ không phải tiếp tuyến nội điểm. Nếu hai tỷ số bằng nhau, mọi tổ hợp trên đường ngân sách đều tối ưu trong ví dụ tuyến tính này. Với hàng bổ sung hoàn hảo U=min(x,y), tối ưu x=y=20 ở cùng giá và thu nhập, tại điểm gấp không khả vi.",
      "evidence": "A 1997 Economic Journal laboratory experiment with actual consumption found violations of revealed preference among most participants; this challenges universal descriptive validity, not every demand model.|Thí nghiệm Economic Journal năm 1997 dùng tiêu dùng thực ghi nhận phần lớn đối tượng vi phạm sở thích bộc lộ; điều này thách thức tính mô tả phổ quát, không bác bỏ mọi mô hình cầu.",
      "application": "Analyze substitution and real-income effects when forecasting company sales.|Phân tích thay thế và thu nhập thực khi dự báo doanh thu.",
      "criticism": "Preferences may change; indivisibilities, credit constraints and habits alter the benchmark.|Sở thích có thể đổi; tính không chia nhỏ, hạn chế tín dụng và thói quen làm thay đổi chuẩn.",
      "publication": "OpenStax — Consumer Choices",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/6-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "An Experiment on the Pure Theory of Consumer’s Behaviour (1997)",
          "url": "https://academic.oup.com/ej/article/107/444/1431/5064012",
          "type": "Empirical study"
        }
      ],
      "decision": "",
      "related": [
        "marginal-utility",
        "revealed-preference",
        "demand",
        "opportunity-cost"
      ]
    },
    {
      "id": "revealed-preference",
      "cat": "micro",
      "title": "Revealed Preference Theory|Lý thuyết sở thích bộc lộ",
      "author": "Paul Samuelson",
      "year": 1938,
      "nobel": null,
      "summary": "Observed choices restrict preferences when alternative bundles are affordable.|Lựa chọn quan sát được ràng buộc sở thích khi tổ hợp thay thế nằm trong ngân sách.",
      "mechanism": "Rᴰ denotes direct revealed weak preference; R is its transitive closure. Under stable utility maximization and local nonsatiation with exhausted budgets, if xᵗ is revealed preferred to xˢ, xᵗ cannot be strictly cheaper than xˢ at prices pˢ. Equality is allowed; a weak cycle alone does not violate GARP.|Rᴰ là quan hệ sở thích bộc lộ yếu trực tiếp; R là bao đóng bắc cầu của nó. Khi tối đa hóa lợi ích với sở thích ổn định, không bão hòa cục bộ và ngân sách dùng hết, nếu xᵗ được bộc lộ ưa thích hơn xˢ thì xᵗ không thể rẻ hơn nghiêm ngặt so với xˢ tại giá pˢ. Dấu bằng được phép; chu trình yếu tự nó không vi phạm GARP.",
      "formula": "xᵗ Rᴰ xˢ iff pᵗ·xᵗ ≥ pᵗ·xˢ; GARP: xᵗ R xˢ ⇒ pˢ·xˢ ≤ pˢ·xᵗ",
      "variables": "A=(2,1), B=(1,2). Choosing A at p=(1,2) and B at p=(2,1), each budget 4, is consistent because neither alternative is affordable. Reverse prices: A at (2,1) costs 5 and B costs 4; B at (1,2) costs 5 and A costs 4. Choosing A then B with budgets 5 violates GARP. This rejects the maintained model for these observations, not every behavioral explanation.|A=(2,1), B=(1,2). Chọn A tại p=(1,2), B tại p=(2,1), mỗi ngân sách 4, là nhất quán vì phương án kia không mua được. Đảo giá: A tại (2,1) tốn 5, B tốn 4; B tại (1,2) tốn 5, A tốn 4. Chọn A rồi B với ngân sách 5 vi phạm GARP. Điều này bác bỏ mô hình giả định đối với các quan sát ấy, không bác bỏ mọi giải thích hành vi.",
      "evidence": "The 1997 Economic Journal study reports violations in controlled consumption choices; measurement error, changing tastes and sparse budget intersections complicate field tests.|Nghiên cứu Economic Journal 1997 ghi nhận vi phạm trong lựa chọn có kiểm soát; sai số đo, sở thích thay đổi và ít giao ngân sách gây khó kiểm định thực địa.",
      "application": "Use observed switching decisions to challenge survey-based assumptions about customers.|Dùng quyết định chuyển đổi thực tế để kiểm tra giả định khách hàng từ khảo sát.",
      "criticism": "Passing the tests does not identify a unique utility function; statistical power depends on price and budget variation.|Vượt kiểm tra không xác định hàm lợi ích duy nhất; sức mạnh kiểm định phụ thuộc biến động giá và ngân sách.",
      "publication": "A Note on the Pure Theory of Consumer’s Behaviour (1938)",
      "url": "https://doi.org/10.2307/2548836",
      "sourceType": "original",
      "references": [
        {
          "title": "An Experiment on the Pure Theory of Consumer’s Behaviour (1997)",
          "url": "https://academic.oup.com/ej/article/107/444/1431/5064012",
          "type": "Empirical study"
        }
      ],
      "decision": "",
      "related": [
        "consumer-choice",
        "demand",
        "marginal-utility",
        "discrete-choice"
      ]
    },
    {
      "id": "monopolistic-competition",
      "cat": "micro",
      "title": "Monopolistic Competition|Cạnh tranh độc quyền",
      "author": "Edward Chamberlin; Joan Robinson",
      "year": 1933,
      "nobel": null,
      "summary": "Many sellers offer differentiated products with some pricing power and relatively open entry.|Nhiều bên bán sản phẩm khác biệt, có quyền định giá nhất định và tương đối dễ gia nhập.",
      "mechanism": "Firms face downward-sloping demand. In the symmetric long-run textbook benchmark, entry erodes economic profit until price equals average cost; price can remain above marginal cost.|Doanh nghiệp đối diện cầu dốc xuống. Trong chuẩn dài hạn đối xứng, gia nhập làm lợi nhuận kinh tế giảm đến khi giá bằng chi phí bình quân; giá vẫn có thể cao hơn chi phí cận biên.",
      "formula": "MR=MC; long-run benchmark P=AC",
      "variables": "P=40−Q, MC=10, fixed cost=225 imply Q=15, P=25. Revenue=375, cost=375, economic profit=0; markup=15. At the stated equilibrium, AC=10+225/15=25 and MR=40−2Q=10=MC. The elasticity magnitude at Q=15 and P=25 is 25/15≈1.667, so the Lerner index (25−10)/25=.6 equals inverse elasticity in this interior pricing benchmark. Minimum AC is not attained at a finite output with this cost specification, so use it only to illustrate zero economic profit with positive markup, not a quantitative excess-capacity estimate.|P=40−Q, MC=10, định phí=225 cho Q=15, P=25. Doanh thu=375, chi phí=375, lợi nhuận kinh tế=0; chênh giá=15. Tại cân bằng đã nêu, AC=10+225/15=25 và MR=40−2Q=10=MC. Độ lớn co giãn tại Q=15 và P=25 là 25/15≈1,667, nên chỉ số Lerner (25−10)/25=0,6 bằng nghịch đảo co giãn trong chuẩn định giá nội điểm. AC tối thiểu không đạt ở sản lượng hữu hạn với đặc tả chi phí này, nên chỉ dùng minh họa lợi nhuận kinh tế bằng 0 nhưng markup dương, không ước lượng công suất dư thừa.",
      "evidence": "Berry, Levinsohn and Pakes study substitution between differentiated automobiles using consumer-level data. This is relevant to differentiation, not evidence of free entry in autos.|Berry, Levinsohn và Pakes nghiên cứu thay thế giữa ô tô khác biệt bằng dữ liệu người tiêu dùng. Liên quan khác biệt sản phẩm, không phải bằng chứng gia nhập tự do ngành ô tô.",
      "application": "Assess branding, retention and margin erosion from new competition.|Đánh giá thương hiệu, giữ chân khách hàng và xói mòn biên lợi nhuận do cạnh tranh mới.",
      "criticism": "Entry barriers, multiproduct firms and strategic pricing may invalidate the symmetric textbook benchmark.|Rào cản gia nhập, doanh nghiệp đa sản phẩm và định giá chiến lược có thể làm chuẩn đối xứng không phù hợp.",
      "publication": "OpenStax — Monopolistic Competition",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/10-1-monopolistic-competition",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Berry, Levinsohn & Pakes — Differentiated Products Demand Systems (1998 working paper)",
          "url": "https://www.nber.org/papers/w6481",
          "type": "Empirical research"
        }
      ],
      "decision": "",
      "related": [
        "perfect-competition",
        "monopoly",
        "new-trade",
        "market-power-regulation"
      ]
    },
    {
      "id": "cournot",
      "cat": "micro",
      "title": "Cournot Competition|Cạnh tranh Cournot",
      "author": "Antoine Augustin Cournot",
      "year": 1838,
      "nobel": null,
      "summary": "Firms simultaneously choose quantities; aggregate output determines market price.|Doanh nghiệp đồng thời chọn sản lượng; tổng sản lượng quyết định giá.",
      "mechanism": "Assume homogeneous products, linear inverse demand P=a−b(q1+q2), equal constant marginal costs c and unconstrained capacity. Each firm's output is a best response to its rival.|Giả định sản phẩm đồng nhất, cầu ngược tuyến tính P=a−b(q1+q2), chi phí cận biên c giống nhau và không giới hạn công suất. Sản lượng mỗi bên phản ứng tối ưu với đối thủ.",
      "formula": "qi=max(0,(a−c−bqj)/(2b)); symmetric qi*=(a−c)/(3b), a>c",
      "variables": "a=100,b=1,c=20: each produces 80/3≈26.67; total=53.33, price≈46.67; each profit before fixed costs≈711.11. Monopoly output=40. Using the same linear demand and constant marginal cost with n≥1 identical quantity-setting firms, each interior equilibrium quantity is (a−c)/[b(n+1)], total Q=n(a−c)/[b(n+1)], and P=(a+nc)/(n+1). With two firms in the common comparison, CS=Q²/2≈1422.22, combined profit≈1422.22, total surplus≈2844.44 and DWL≈355.56. With four firms, Q=64, P=36 and each earns 256. The competitive limit as n grows ignores entry costs and capacity restrictions.|a=100,b=1,c=20: mỗi bên sản xuất 80/3≈26,67; tổng=53,33, giá≈46,67; lợi nhuận trước định phí≈711,11 mỗi bên. Độc quyền có sản lượng=40. Cùng đường cầu tuyến tính và chi phí cận biên không đổi với n≥1 doanh nghiệp đồng nhất chọn sản lượng, cân bằng nội điểm mỗi hãng là (a−c)/[b(n+1)], tổng Q=n(a−c)/[b(n+1)] và P=(a+nc)/(n+1). Với hai hãng trong phép so sánh chung, CS=Q²/2≈1422,22, tổng lợi nhuận≈1422,22, tổng thặng dư≈2844,44 và DWL≈355,56. Với bốn hãng, Q=64, P=36 và mỗi hãng lãi 256. Giới hạn cạnh tranh khi n tăng bỏ qua chi phí gia nhập và ràng buộc công suất.",
      "evidence": "Huck, Normann and Oechssler (2004) vary the number of participants in controlled symmetric linear Cournot markets. This permits comparison with predicted noncooperative quantities under common experimental conditions. Their study examines how the number of competitors relates to collusive behavior; it does not establish a universal real-world concentration threshold. Information, communication and cost asymmetries can change outcomes.|Huck, Normann và Oechssler (2004) thay đổi số người tham gia trong thị trường Cournot tuyến tính đối xứng có kiểm soát. Nhờ vậy so được sản lượng với dự đoán không hợp tác trong điều kiện thí nghiệm chung. Nghiên cứu xem số đối thủ liên hệ với hành vi thông đồng ra sao; không xác lập ngưỡng tập trung phổ quát ngoài thực tế. Thông tin, giao tiếp và bất đối xứng chi phí có thể đổi kết quả.",
      "application": "Stress-test capacity expansion when competitors also add production.|Kiểm tra kịch bản mở rộng công suất khi đối thủ cũng tăng sản lượng.",
      "criticism": "Price competition, differentiation, repeated interaction and capacity constraints can change equilibrium.|Cạnh tranh giá, khác biệt sản phẩm, tương tác lặp và hạn chế công suất có thể đổi cân bằng.",
      "publication": "OpenStax — Oligopoly (context)",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/10-2-oligopoly",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Huck, Normann & Oechssler (2004), Two are few and four are many",
          "url": "https://www.sciencedirect.com/science/article/pii/S0167268103001380",
          "type": "Experimental research"
        }
      ],
      "decision": "",
      "related": [
        "stackelberg",
        "experimental-economics",
        "bertrand"
      ]
    },
    {
      "id": "public-goods",
      "cat": "micro",
      "title": "Public Goods Theory|Lý thuyết hàng hóa công cộng",
      "author": "Paul Samuelson",
      "year": 1954,
      "nobel": null,
      "summary": "Pure public goods are nonrival and nonexcludable, creating free-riding incentives.|Hàng hóa công thuần túy không cạnh tranh tiêu dùng và không loại trừ, tạo động lực hưởng lợi miễn phí.",
      "mechanism": "Everyone consumes the same public-good quantity. At a differentiable interior efficient allocation, sum individual marginal willingness to pay and equate it to marginal resource cost.|Mọi người tiêu dùng cùng lượng hàng hóa công. Tại phân bổ hiệu quả nghiệm nội khả vi, tổng mức sẵn lòng trả cận biên bằng chi phí nguồn lực cận biên.",
      "formula": "Σᵢ MRSᵢ=MRT; equivalently Σᵢ MBᵢ=MC in money units",
      "variables": "Q is shared quantity; MBᵢ is individual marginal willingness to pay in money units. With MB1=12−Q, MB2=8−Q and MC=10, social optimum Q=5: MB1=7 and MB2=3 sum to 10. Under voluntary contributions at the same unit cost, with quasilinear utility and nonnegative contributions, person 1 provides Q=2 and person 2 zero. This Nash outcome underprovides the good relative to Q=5.|Q là lượng dùng chung; MBᵢ là mức sẵn lòng trả cận biên tính bằng tiền. Với MB1=12−Q, MB2=8−Q, MC=10, tối ưu xã hội Q=5: MB1=7 và MB2=3 cộng thành 10. Khi đóng góp tự nguyện cùng chi phí đơn vị, với lợi ích tựa tuyến tính và đóng góp không âm, người 1 cung cấp Q=2 và người 2 không đóng góp. Cân bằng Nash này cung cấp thiếu so với Q=5.",
      "evidence": "Samuelson (1954) provides theory, while OpenStax explains free riding. The example is not empirical evidence; actual provision depends on institutions and behavior.|Samuelson (1954) cung cấp lý thuyết, OpenStax giải thích hưởng lợi miễn phí. Ví dụ không phải bằng chứng thực nghiệm; cung ứng thực tế phụ thuộc thể chế và hành vi.",
      "application": "Evaluate shared infrastructure incentives and distinguish pure public goods from rival common-pool resources.|Đánh giá động lực đầu tư hạ tầng chung và phân biệt hàng hóa công thuần túy với tài nguyên chung có cạnh tranh sử dụng.",
      "criticism": "Congestion, partial exclusion, heterogeneous preferences and costly taxation complicate efficient provision.|Tắc nghẽn, loại trừ một phần, sở thích khác nhau và chi phí thuế làm phức tạp cung ứng hiệu quả.",
      "publication": "The Pure Theory of Public Expenditure (1954)",
      "url": "https://doi.org/10.2307/1925895",
      "sourceType": "original",
      "references": [
        {
          "title": "OpenStax — Public Goods",
          "url": "https://openstax.org/books/principles-microeconomics-3e/pages/13-3-public-goods",
          "type": "Textbook"
        }
      ],
      "decision": "",
      "related": [
        "collective-action",
        "commons",
        "pigou",
        "welfare"
      ]
    },
    {
      "id": "neoclassical",
      "cat": "schools",
      "title": "Neoclassical Economics|Kinh tế học tân cổ điển",
      "author": "W. S. Jevons; Léon Walras; Alfred Marshall",
      "year": 1871,
      "nobel": null,
      "summary": "Marginal choices, constrained optimization and equilibrium form a broad analytical tradition.|Lựa chọn cận biên, tối ưu hóa có ràng buộc và cân bằng tạo thành một truyền thống phân tích rộng.",
      "mechanism": "Consumers compare marginal benefits with prices and firms compare marginal revenue with marginal cost. The marginal revolution shifted attention toward incremental valuation; modern neoclassical models differ in assumptions about information, competition and time.|Người tiêu dùng so sánh lợi ích cận biên với giá; doanh nghiệp so sánh doanh thu cận biên với chi phí cận biên. Cách mạng cận biên chuyển trọng tâm sang giá trị tăng thêm; các mô hình hiện đại khác nhau về thông tin, cạnh tranh và thời gian.",
      "formula": "Interior optimum: MB = MC (in common units)",
      "variables": "Illustration: benefit B(q)=20q−q² and cost C(q)=4q; q≥0. Net benefit is 16q−q², maximized at q=8 with value 64. The negative second derivative confirms a maximum.|Minh họa: lợi ích B(q)=20q−q², chi phí C(q)=4q; q≥0. Lợi ích ròng 16q−q² đạt cực đại tại q=8, giá trị 64. Đạo hàm bậc hai âm xác nhận cực đại.",
      "evidence": "Jevons (1871) gives a historical theoretical foundation, not a modern causal test. Yale's equilibrium lecture illustrates how a specified model yields prices and allocations; predictive validity requires separate data.|Jevons (1871) đặt nền tảng lý thuyết lịch sử, không phải kiểm định nhân quả hiện đại. Bài giảng Yale minh họa cách mô hình xác định giá và phân bổ; dự báo cần dữ liệu riêng.",
      "application": "Use incremental cash flows and marginal opportunity costs for capital allocation, not average historical costs.|Dùng dòng tiền tăng thêm và chi phí cơ hội cận biên để phân bổ vốn, không dùng chi phí lịch sử bình quân.",
      "criticism": "Optimization need not describe actual behavior under bounded rationality. Market power, missing markets and institutions may materially alter conclusions.|Tối ưu hóa không nhất thiết mô tả hành vi thực dưới lý tính giới hạn. Quyền lực thị trường, thị trường thiếu và thể chế có thể đổi kết luận.",
      "publication": "The Theory of Political Economy (1871)",
      "url": "https://www.econlib.org/library/YPDBooks/Jevons/jvnPE.html",
      "sourceType": "original",
      "references": [
        {
          "title": "Yale — Computing Equilibrium",
          "url": "https://oyc.yale.edu/economics/econ-251/lecture-3",
          "type": "Teaching reference"
        }
      ],
      "decision": "",
      "related": [
        "marginal-utility",
        "consumer-choice",
        "general-equilibrium",
        "perfect-competition"
      ]
    },
    {
      "id": "marxian",
      "cat": "schools",
      "title": "Marxian Economics|Kinh tế học Marx",
      "author": "Karl Marx",
      "year": 1867,
      "nobel": null,
      "summary": "Marxian analysis examines capitalist production, social relations, accumulation and distribution of surplus.|Phân tích Marx nghiên cứu sản xuất tư bản chủ nghĩa, quan hệ xã hội, tích lũy và phân phối thặng dư.",
      "mechanism": "In Marx's value framework, constant capital transfers existing value; variable capital purchases labor-power; surplus value arises from labor beyond the value attributed to labor-power. Accumulation reinvests surplus and changes production relations. This is a particular theoretical account, not a definition of modern accounting earnings.|Trong khung giá trị của Marx, tư bản bất biến chuyển giá trị sẵn có; tư bản khả biến mua sức lao động; giá trị thặng dư phát sinh từ lao động vượt giá trị quy cho sức lao động. Tích lũy tái đầu tư thặng dư và thay đổi quan hệ sản xuất. Đây là lý giải riêng, không phải định nghĩa lợi nhuận kế toán hiện đại.",
      "formula": "Marxian value accounting: W = c + v + s; surplus-value rate = s/v",
      "variables": "If c=60, v=20, s=20 in consistent value units, W=100, s/v=100%. The surplus share s/W is 20%, not the same rate. Neither is automatically EBITDA margin or ROIC.|Nếu c=60, v=20, s=20 cùng đơn vị giá trị, W=100, s/v=100%. Tỷ trọng s/W=20%, khác tỷ suất thặng dư. Không tự động bằng biên EBITDA hay ROIC.",
      "evidence": "Capital volume I discusses historical factory conditions and accumulation. These historical observations do not independently establish every claim of the labor theory of value. The Stanford Encyclopedia distinguishes Marx's surplus-value account from later Marx-inspired accounts of exploitation that do not require the labor theory of value. Historical factory evidence and the validity of a price theory must be evaluated separately.|Tư bản quyển I bàn điều kiện nhà máy và tích lũy lịch sử. Quan sát lịch sử không tự chứng minh mọi mệnh đề của lý thuyết giá trị lao động. Stanford Encyclopedia phân biệt lý thuyết giá trị thặng dư của Marx với các cách giải thích bóc lột chịu ảnh hưởng Marx nhưng không cần lý thuyết giá trị lao động. Bằng chứng lịch sử nhà máy và tính hợp lệ của lý thuyết giá phải được đánh giá riêng.",
      "application": "Compare labor bargaining power, automation and distributional effects with alternative models when assessing long-term operating risks.|So sánh quyền thương lượng lao động, tự động hóa và phân phối với mô hình khác khi đánh giá rủi ro vận hành dài hạn.",
      "criticism": "The relationship between labor values and market prices is contested. Marginalist, institutional and other approaches provide competing explanations of value and income distribution.|Quan hệ giữa giá trị lao động và giá thị trường còn tranh luận. Trường phái cận biên, thể chế và các cách tiếp cận khác đưa ra lý giải cạnh tranh về giá trị và phân phối thu nhập.",
      "publication": "Capital, Volume I (1867)",
      "url": "https://www.marxists.org/archive/marx/works/1867-c1/",
      "sourceType": "original",
      "references": [
        {
          "title": "Stanford Encyclopedia of Philosophy — Karl Marx",
          "url": "https://plato.stanford.edu/entries/marx/",
          "type": "Critical conceptual review"
        }
      ],
      "decision": "",
      "related": [
        "classical",
        "lewis",
        "labor-supply",
        "schumpeterian"
      ]
    },
    {
      "id": "general-equilibrium",
      "cat": "micro",
      "title": "General Equilibrium Theory|Lý thuyết cân bằng tổng thể",
      "author": "Léon Walras; Kenneth Arrow; Gérard Debreu; John Hicks",
      "year": 1954,
      "nobel": 1972,
      "summary": "A general equilibrium reconciles optimizing choices and market clearing across interconnected markets.|Cân bằng tổng thể dung hòa lựa chọn tối ưu và cân bằng cung cầu trên các thị trường liên kết.",
      "mechanism": "At competitive equilibrium agents optimize at given prices and markets clear. In pure exchange with locally nonsatiated preferences and positive prices, budget exhaustion implies Walras's law, not market clearing at arbitrary prices. If all but one market clear and its price is positive, the remaining market clears too. Existence requires additional conditions and does not imply uniqueness, stability or fairness.|Tại cân bằng cạnh tranh, các tác nhân tối ưu hóa với giá cho trước và thị trường cân bằng. Trong trao đổi thuần túy với sở thích không bão hòa cục bộ và giá dương, sử dụng hết ngân sách suy ra định luật Walras, không hàm ý thị trường cân bằng tại giá bất kỳ. Nếu mọi thị trường trừ một đã cân bằng và giá thị trường còn lại dương thì thị trường đó cũng cân bằng. Sự tồn tại cần điều kiện bổ sung, không bảo đảm tính duy nhất, ổn định hay công bằng.",
      "formula": "z(p)=Σᵢ[xᵢ(p)−ωᵢ]=0 in pure exchange; p·z(p)=0 under exhausted budgets",
      "variables": "Two consumers have U=√(xy), endowments (8,2) and (2,8). Normalize py=1. At px=1 each income=10; each demands (5,5), so aggregate demand=(10,10)=aggregate endowment. Both budgets balance.|Hai người có U=√(xy), nguồn lực ban đầu (8,2) và (2,8). Chuẩn hóa py=1. Tại px=1, thu nhập mỗi người=10; cầu mỗi người=(5,5), tổng cầu=(10,10)=tổng nguồn lực. Cả hai ngân sách cân bằng.",
      "evidence": "The Yale lecture gives computational teaching examples, not field estimates. Empirical general equilibrium applications require calibration or estimation and sensitivity checks.|Bài giảng Yale cho ví dụ tính toán giảng dạy, không phải ước lượng thực địa. Ứng dụng thực nghiệm cần hiệu chỉnh hoặc ước lượng và kiểm tra độ nhạy.",
      "application": "Analyze how an energy shock changes costs, household purchasing power, wages and demand across multiple industries rather than one market alone.|Phân tích cú sốc năng lượng tác động chi phí, sức mua, lương và cầu nhiều ngành thay vì một thị trường riêng.",
      "criticism": "Complete markets and price-taking may be unrealistic; aggregate outcomes can be indeterminate or unstable. Distributional outcomes depend on endowments.|Thị trường đầy đủ và chấp nhận giá có thể phi thực tế; kết quả tổng hợp có thể bất định hoặc bất ổn. Phân phối phụ thuộc nguồn lực ban đầu.",
      "publication": "Yale — Computing Equilibrium",
      "url": "https://oyc.yale.edu/economics/econ-251/lecture-3",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Nobel historical survey — 1972 and 1983 awards",
          "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
          "type": "Official award background"
        }
      ],
      "decision": "",
      "related": [
        "pareto",
        "welfare",
        "consumer-choice",
        "perfect-competition"
      ]
    },
    {
      "id": "welfare",
      "cat": "micro",
      "title": "Welfare Economics|Kinh tế học phúc lợi",
      "author": "Arthur Pigou; Kenneth Arrow; John Hicks; others",
      "year": 1920,
      "nobel": 1972,
      "summary": "Welfare economics evaluates allocations and policy changes using explicit efficiency and distributional criteria.|Kinh tế học phúc lợi đánh giá phân bổ và thay đổi chính sách theo tiêu chí hiệu quả và phân phối minh bạch.",
      "mechanism": "The first welfare theorem relates competitive equilibria to Pareto efficiency under appropriate conditions, including local nonsatiation and absence of relevant market failures. The second uses stronger convexity and redistribution conditions. Total surplus is a narrower money-metric benchmark, often appropriate with quasilinear preferences.|Định lý phúc lợi thứ nhất liên hệ cân bằng cạnh tranh với hiệu quả Pareto dưới điều kiện phù hợp, gồm không bão hòa cục bộ và không có thất bại thị trường liên quan. Định lý thứ hai cần điều kiện lồi và tái phân phối mạnh hơn. Tổng thặng dư là chuẩn tiền tệ hẹp hơn, thường phù hợp với sở thích tựa tuyến tính.",
      "formula": "Total surplus = CS + PS (when applicable); DWL = surplus lost relative to efficient benchmark",
      "variables": "Demand P=100−Q, constant MC=20: competitive Q=80, surplus=3200. At monopoly Q=40, total surplus=2400; DWL=800. These calculations ignore externalities and fixed costs. Common model comparison under P=100−Q, MC=20, homogeneous goods, no fixed costs or externalities: monopoly Q=40, TS=2400; Cournot duopoly Q=53.333, TS≈2844.44; Stackelberg duopoly Q=60, TS=3000; Bertrand duopoly and perfect competition Q=80, TS=3200. For any Q between 0 and 80, TS=80Q−Q²/2 and DWL=(80−Q)²/2. This ranking is conditional, not a universal welfare theorem; vertical contracts, differentiation, capacity and innovation can change comparisons.|Cầu P=100−Q, MC=20: cạnh tranh Q=80, thặng dư=3200. Độc quyền Q=40, tổng thặng dư=2400; tổn thất vô ích=800. Bỏ qua ngoại tác và định phí. So sánh chung dưới P=100−Q, MC=20, hàng đồng nhất, không định phí hay ngoại tác: độc quyền Q=40, TS=2400; song quyền Cournot Q=53,333, TS≈2844,44; song quyền Stackelberg Q=60, TS=3000; song quyền Bertrand và cạnh tranh hoàn hảo Q=80, TS=3200. Với Q từ 0 đến 80, TS=80Q−Q²/2 và DWL=(80−Q)²/2. Thứ hạng có điều kiện, không phải định lý phúc lợi phổ quát; hợp đồng theo chiều dọc, khác biệt sản phẩm, công suất và đổi mới có thể thay đổi so sánh.",
      "evidence": "Borenstein, Bushnell and Wolak (2002) estimate that market power explained 59% of the increase in California wholesale electricity spending between summers 1999 and 2000; this is a decomposition of payments, not a direct estimate of deadweight loss.|Borenstein, Bushnell và Wolak (2002) ước tính quyền lực thị trường giải thích 59% mức tăng chi điện bán buôn California giữa hai mùa hè 1999 và 2000; đây là phân rã khoản thanh toán, không phải ước lượng trực tiếp tổn thất vô ích.",
      "application": "Assess regulatory exposure, subsidy trade-offs and who benefits from a policy; distinguish shareholder value from social welfare.|Đánh giá rủi ro điều tiết, đánh đổi trợ cấp và ai hưởng lợi; phân biệt giá trị cổ đông với phúc lợi xã hội.",
      "criticism": "Efficiency is not fairness. Welfare weights, distribution, externalities, public goods and uncertainty can change policy rankings.|Hiệu quả không phải công bằng. Trọng số phúc lợi, phân phối, ngoại tác, hàng hóa công và bất định có thể đổi thứ hạng chính sách.",
      "publication": "OpenStax — Demand, Supply, and Efficiency",
      "url": "https://openstax.org/books/principles-microeconomics-2e/pages/3-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Borenstein, Bushnell & Wolak (2002)",
          "url": "https://pubs.aeaweb.org/doi/10.1257/000282802762024557",
          "type": "Empirical study"
        },
        {
          "title": "Nobel historical survey",
          "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
          "type": "Official award background"
        }
      ],
      "decision": "",
      "related": [
        "pareto",
        "general-equilibrium",
        "public-goods",
        "pigou",
        "capability-approach"
      ]
    },
    {
      "id": "pareto",
      "cat": "micro",
      "title": "Pareto Efficiency|Hiệu quả Pareto",
      "author": "Vilfredo Pareto; later welfare economics",
      "year": 1906,
      "nobel": null,
      "summary": "An allocation is Pareto efficient if no feasible change makes someone better off without making anyone worse off.|Phân bổ hiệu quả Pareto nếu không có thay đổi khả thi khiến ít nhất một người tốt hơn mà không khiến ai xấu đi.",
      "mechanism": "Efficiency is relative to the feasible set and preferences. A Pareto improvement is a dominance comparison, not a claim about fairness or total money income. An efficient outcome may be highly unequal.|Hiệu quả phụ thuộc tập khả thi và sở thích. Cải thiện Pareto là so sánh chi phối, không phải khẳng định công bằng hoặc tổng thu nhập tiền. Kết quả hiệu quả có thể rất bất bình đẳng.",
      "formula": "No feasible y with Uᵢ(y)≥Uᵢ(x) for every i and strict > for at least one i",
      "variables": "If feasible utility pairs are (2,2), (3,2), (4,0), (0,4), then (3,2) dominates (2,2). The other three are efficient within this discrete set. Utility levels are illustrative and not interpersonal monetary comparisons. A transfer from utility pair (9,1) to (5,5) increases the second person's utility and reduces the first's, so it is not a Pareto improvement even though a particular equal-weight sum is unchanged and a concave social welfare function might prefer the latter. Such a ranking requires extra normative assumptions and interpersonal comparability; Pareto efficiency alone supplies neither.|Nếu các cặp lợi ích khả thi là (2,2), (3,2), (4,0), (0,4), thì (3,2) chi phối (2,2). Ba cặp còn lại hiệu quả trong tập rời rạc này. Mức lợi ích minh họa, không so sánh tiền giữa cá nhân. Chuyển từ cặp tiện ích (9,1) sang (5,5) tăng tiện ích người thứ hai và giảm người thứ nhất, nên không phải cải thiện Pareto dù tổng trọng số đều không đổi và hàm phúc lợi xã hội lõm có thể ưu tiên cặp sau. Xếp hạng như vậy đòi giả định chuẩn tắc bổ sung và khả năng so sánh tiện ích giữa người; hiệu quả Pareto tự nó không cung cấp hai điều này.",
      "evidence": "Pareto efficiency is a formal criterion rather than a falsifiable prediction by itself. Evaluating actual policies requires evidence about preferences and feasible alternatives.|Hiệu quả Pareto là tiêu chí hình thức, không tự nó là dự đoán có thể bác bỏ. Đánh giá chính sách thực cần bằng chứng về sở thích và phương án khả thi.",
      "application": "In negotiations, identify agreements that improve at least one party without harming the other before discussing distribution of gains.|Trong đàm phán, xác định thỏa thuận giúp ít nhất một bên tốt hơn mà không hại bên kia, trước khi bàn phân chia lợi ích.",
      "criticism": "Many efficient outcomes can coexist; most real reforms have winners and losers. Potential compensation is not the same as actual compensation.|Có nhiều kết quả hiệu quả; đa số cải cách thực có người được và mất. Bồi thường tiềm năng không phải bồi thường thực.",
      "publication": "Yale — Utilities, Endowments, and Equilibrium",
      "url": "https://oyc.yale.edu/economics/econ-251/lecture-2",
      "sourceType": "secondary",
      "references": [
        {
          "title": "OpenStax — efficiency and surplus",
          "url": "https://openstax.org/books/principles-microeconomics-2e/pages/3-key-concepts-and-summary",
          "type": "Teaching reference"
        }
      ],
      "decision": "",
      "related": [
        "welfare",
        "general-equilibrium",
        "public-goods",
        "capability-approach"
      ]
    },
    {
      "id": "bertrand",
      "cat": "micro",
      "title": "Bertrand Competition|Cạnh tranh Bertrand",
      "author": "Joseph Bertrand",
      "year": 1883,
      "nobel": null,
      "summary": "Firms compete by setting prices rather than quantities.|Doanh nghiệp cạnh tranh bằng giá thay vì sản lượng.",
      "mechanism": "With two identical constant-cost firms, homogeneous products, adequate capacity, simultaneous continuous prices and buyers choosing the cheaper seller, prices above marginal cost invite profitable undercutting. Under the standard positive-demand assumptions, both pricing at marginal cost is an equilibrium.|Với hai doanh nghiệp chi phí cận biên cố định giống nhau, sản phẩm đồng nhất, đủ công suất, đặt giá liên tục đồng thời và người mua chọn bên rẻ, giá trên chi phí cận biên tạo động lực hạ giá. Với giả định cầu dương chuẩn, cả hai đặt giá bằng chi phí cận biên là cân bằng.",
      "formula": "p₁*=p₂*=c; πᵢ=(pᵢ−c)qᵢ",
      "variables": "If demand Q=100−P and c=20, equilibrium price=20 and total output=80; each receives 40 under equal tie splitting, with zero operating profit before fixed costs. At common price 40, each earns 600, but undercutting to 39 captures 61 units and earns 1159. In the common benchmark, CS=3200, combined operating profit=0, total surplus=3200 and DWL=0. This coincides with the competitive outcome in price and total quantity, not in the number of firms or their conduct. If each firm could supply at most 30 units, total capacity 60 would fall short of demand 80 at P=20; the standard price-equals-cost result cannot be carried over without specifying rationing and capacity decisions.|Nếu cầu Q=100−P và c=20, giá cân bằng=20, tổng lượng=80; mỗi bên bán 40 nếu chia đều khi bằng giá, lợi nhuận hoạt động trước định phí bằng 0. Cùng giá 40 mỗi bên lời 600, nhưng hạ xuống 39 lấy 61 đơn vị và lời 1159. Trong chuẩn so sánh chung, CS=3200, tổng lợi nhuận hoạt động=0, tổng thặng dư=3200 và DWL=0. Kết quả trùng cạnh tranh hoàn hảo về giá và tổng sản lượng, không phải số doanh nghiệp hay hành vi. Nếu mỗi hãng chỉ cung ứng tối đa 30 đơn vị, tổng công suất 60 thiếu so với cầu 80 tại P=20; không thể bê nguyên kết quả giá bằng chi phí nếu chưa quy định phân bổ hàng và quyết định công suất.",
      "evidence": "Yale lecture 7 derives price competition. The California electricity study finds substantial departures from competitive pricing in high-demand periods, illustrating why capacity and institutional assumptions matter; it does not establish Bertrand behavior.|Bài giảng Yale 7 suy ra cạnh tranh giá. Nghiên cứu điện California ghi nhận giá lệch đáng kể khỏi chuẩn cạnh tranh khi cầu cao, cho thấy tầm quan trọng của công suất và thể chế; không xác lập hành vi Bertrand.",
      "application": "Model margin compression in commodity-like products and test how differentiation protects pricing power.|Mô hình hóa co hẹp biên lợi nhuận ở sản phẩm đồng nhất và kiểm tra khác biệt hóa bảo vệ quyền định giá thế nào.",
      "criticism": "Capacity limits, differentiated products, search costs, repeated interaction and asymmetric costs can support different prices.|Giới hạn công suất, khác biệt sản phẩm, chi phí tìm kiếm, tương tác lặp và chi phí bất đối xứng có thể dẫn đến giá khác.",
      "publication": "Yale Game Theory — Lecture 7",
      "url": "https://oyc.yale.edu/economics/econ-159/lecture-7",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Borenstein, Bushnell & Wolak (2002)",
          "url": "https://pubs.aeaweb.org/doi/10.1257/000282802762024557",
          "type": "Empirical context"
        }
      ],
      "decision": "",
      "related": [
        "cournot",
        "stackelberg",
        "nash",
        "market-power-regulation"
      ]
    },
    {
      "id": "stackelberg",
      "cat": "micro",
      "title": "Stackelberg Competition|Cạnh tranh Stackelberg",
      "author": "Heinrich von Stackelberg",
      "year": 1934,
      "nobel": null,
      "summary": "A quantity leader commits first and a follower chooses output after observing that commitment.|Bên dẫn đầu cam kết sản lượng trước, bên theo sau chọn lượng sau khi quan sát cam kết.",
      "mechanism": "Assume homogeneous goods, P=a−b(qL+qF), identical constant marginal cost c, credible observable commitment and a>c, b>0. Solve the follower's best response, then substitute it into the leader's objective using backward induction.|Giả định hàng đồng nhất, P=a−b(qL+qF), chi phí cận biên c giống nhau, cam kết đáng tin và quan sát được, a>c, b>0. Giải phản ứng tối ưu bên theo sau rồi thế vào mục tiêu bên dẫn đầu bằng quy nạp ngược.",
      "formula": "qF(qL)=max(0,(a−c−bqL)/(2b)); qL*=(a−c)/(2b); qF*=(a−c)/(4b)",
      "variables": "a=100,b=1,c=20: leader=40, follower=20, price=40, profits=800 and 400 before fixed costs. Compare Cournot: each produces 26.67 and earns about 711.11. Leader gains here because commitment changes the follower response. Substituting the follower response into leader profit on the positive-response branch gives π_L=q_L(a−c−bq_L)/2. Its interior maximum is q_L=(a−c)/(2b); check the zero-follower branch and boundary as well. In the common benchmark, CS=1800, combined profit=1200, total surplus=3000 and DWL=200. Leadership shifts profit from the follower to the leader relative to Cournot, while combined profit falls and consumer surplus rises.|a=100,b=1,c=20: dẫn đầu=40, theo sau=20, giá=40, lợi nhuận=800 và 400 trước định phí. So Cournot: mỗi bên sản xuất 26,67 và lời khoảng 711,11. Bên dẫn đầu hưởng lợi do cam kết đổi phản ứng đối thủ. Thế phản ứng của hãng theo sau vào lợi nhuận hãng dẫn đầu trên nhánh phản ứng dương cho π_L=q_L(a−c−bq_L)/2. Cực đại nội điểm là q_L=(a−c)/(2b); cần kiểm tra thêm nhánh hãng theo sau sản xuất bằng 0 và các biên. Trong chuẩn chung, CS=1800, tổng lợi nhuận=1200, tổng thặng dư=3000 và DWL=200. So với Cournot, vị thế dẫn đầu chuyển lợi nhuận từ hãng theo sau sang hãng dẫn đầu, trong khi tổng lợi nhuận giảm và thặng dư tiêu dùng tăng.",
      "evidence": "Huck, Müller and Normann (2001) experimentally compare sequential and simultaneous quantity choices in duopoly markets. Their separate endogenous-timing experiment finds Stackelberg equilibria uncommon when firms choose when to commit, with simultaneous-choice outcomes occurring frequently. An imposed sequence of moves and an endogenous commitment game are different designs; a first mover is not automatically advantaged in every industry.|Huck, Müller và Normann (2001) so sánh thực nghiệm chọn sản lượng tuần tự và đồng thời trong thị trường hai doanh nghiệp. Thí nghiệm thời điểm nội sinh riêng cho thấy cân bằng Stackelberg hiếm khi doanh nghiệp tự chọn lúc cam kết, còn kết quả chọn đồng thời xuất hiện thường xuyên. Trình tự áp đặt và trò chơi cam kết nội sinh là hai thiết kế khác nhau; đi trước không tự động có lợi ở mọi ngành.",
      "application": "Assess irreversible capacity investment and competitor reaction in strategic capital budgeting.|Đánh giá đầu tư công suất khó đảo ngược và phản ứng đối thủ trong lập ngân sách vốn chiến lược.",
      "criticism": "Moving first is not universally beneficial; observability, credibility, uncertainty, capacity constraints and price competition matter.|Đi trước không luôn có lợi; khả năng quan sát, độ tin cậy, bất định, giới hạn công suất và cạnh tranh giá đều quan trọng.",
      "publication": "Yale Game Theory — Lecture 14",
      "url": "https://oyc.yale.edu/economics/econ-159/lecture-14",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Huck, Müller & Normann (2001), Stackelberg Beats Cournot",
          "url": "https://doi.org/10.1111/1468-0297.00658",
          "type": "Experimental research"
        },
        {
          "title": "To Commit or Not to Commit: Endogenous Timing in Experimental Duopoly Markets",
          "url": "https://www.sciencedirect.com/science/article/pii/S0899825601908899",
          "type": "Experimental research"
        }
      ],
      "decision": "The Capacity Bet",
      "related": [
        "cournot",
        "subgame-perfect"
      ]
    },
    {
      "id": "marginal-utility",
      "cat": "micro",
      "title": "Marginal Utility|Lợi ích cận biên",
      "author": "Jevons; Menger; Walras",
      "year": 1871,
      "nobel": null,
      "summary": "Marginal utility measures the incremental change in a chosen representation of utility from additional consumption.|Lợi ích cận biên đo thay đổi tăng thêm trong một biểu diễn lợi ích khi tiêu dùng thêm.",
      "mechanism": "For a differentiable utility representation, partial derivatives describe local trade-offs. Diminishing marginal utility holds for some representations and preferences; unlike the marginal rate of substitution, its magnitude is not invariant under arbitrary increasing transformations. At a smooth interior optimum with positive prices, marginal utility per unit of spending is equal across goods.|Với biểu diễn lợi ích khả vi, đạo hàm riêng mô tả đánh đổi cục bộ. Lợi ích cận biên giảm dần đúng với một số biểu diễn và sở thích; khác tỷ lệ thay thế cận biên, độ lớn của nó không bất biến dưới mọi phép biến đổi tăng. Ở nghiệm nội trơn với giá dương, lợi ích cận biên trên một đơn vị chi tiêu bằng nhau giữa các hàng hóa.",
      "formula": "MUx = ∂U/∂x; interior optimum MUx/px = MUy/py",
      "variables": "With U=ln(x)+ln(y), x=4,y=2, px=2,py=4 and I=16, MUx/px=1/8 and MUy/py=1/8. Strict concavity ensures the interior solution is optimal.|Với U=ln(x)+ln(y), x=4,y=2, px=2,py=4 và I=16, MUx/px=1/8 và MUy/py=1/8. Tính lõm nghiêm ngặt đảm bảo nghiệm nội tối ưu.",
      "evidence": "OpenStax presents the marginal-utility-per-dollar rule as a teaching model. Utility is latent; observed choices and demand responses, not self-reported utility units alone, are needed for empirical testing. Varian (1982) discusses nonparametric demand methods that test consistency of observed choices with utility maximization without specifying a parametric utility function. Passing a consistency test does not identify cardinal utility or interpersonal utility comparisons.|OpenStax trình bày quy tắc lợi ích cận biên trên mỗi đơn vị tiền như mô hình giảng dạy. Lợi ích là biến ẩn; kiểm định cần lựa chọn quan sát được và phản ứng cầu, không chỉ đơn vị lợi ích tự khai báo. Varian (1982) thảo luận phương pháp cầu phi tham số kiểm tra tính nhất quán của lựa chọn quan sát với tối đa hóa hữu dụng mà không ấn định hàm hữu dụng tham số. Vượt kiểm tra nhất quán không nhận dạng hữu dụng bản số hay so sánh hữu dụng giữa cá nhân.",
      "application": "Analyze saturation in product demand, marginal value of additional features and spending allocation.|Phân tích bão hòa nhu cầu, giá trị tăng thêm của tính năng và phân bổ chi tiêu.",
      "criticism": "Indivisibilities, behavioral effects and budget uncertainty complicate marginal reasoning; ordinal utility levels cannot generally be compared across people.|Tính không chia nhỏ, hành vi và bất định ngân sách làm phân tích cận biên phức tạp; mức lợi ích thứ tự không thường so sánh được giữa người.",
      "publication": "OpenStax — Consumer Choices",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/6-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Varian (1982), Non-parametric methods in demand analysis",
          "url": "https://www.sciencedirect.com/science/article/pii/0165176582900921",
          "type": "Methods research"
        }
      ],
      "decision": "",
      "related": [
        "consumer-choice",
        "demand",
        "neoclassical",
        "revealed-preference"
      ]
    },
    {
      "id": "opportunity-cost",
      "cat": "micro",
      "title": "Opportunity Cost|Chi phí cơ hội",
      "author": "Friedrich von Wieser; later economic theory",
      "year": 1889,
      "nobel": null,
      "summary": "The opportunity cost of a choice is the value of the best feasible alternative forgone.|Chi phí cơ hội của lựa chọn là giá trị phương án khả thi tốt nhất bị từ bỏ.",
      "mechanism": "Resource scarcity makes alternatives mutually exclusive at the margin. Financial analysis must measure incremental benefits and costs on a consistent time and risk basis; a sunk cost is not a forgone future alternative.|Khan hiếm nguồn lực khiến các phương án loại trừ nhau ở cận biên. Phân tích tài chính cần đo lợi ích và chi phí tăng thêm trên cùng cơ sở thời gian và rủi ro; chi phí chìm không phải phương án tương lai bị từ bỏ.",
      "formula": "Economic profit = revenue − explicit costs − implicit opportunity costs",
      "variables": "Owner's revenue=150, explicit costs=100, foregone comparable wage=30; economic profit=20, accounting profit=50 before other adjustments. If an asset can be rented for 8 instead of used, forgone rent is relevant even without cash payment.|Doanh thu chủ doanh nghiệp=150, chi phí hiện=100, lương thay thế=30; lợi nhuận kinh tế=20, kế toán=50 trước điều chỉnh khác. Tài sản có thể cho thuê 8 thay vì sử dụng thì tiền thuê bỏ lỡ là chi phí liên quan dù không chi tiền.",
      "evidence": "OpenStax uses budget constraints to illustrate forgone alternatives. Opportunity costs in practice are estimated using counterfactual wages, market rental rates or comparable projects, not directly observed in every decision. The St. Louis Fed's applied examples emphasize the next-best feasible alternative, not the sum of all rejected alternatives. Comparing investments requires matching time, risk and constraints; the foregone alternative is a counterfactual, not necessarily a cash payment.|OpenStax dùng ràng buộc ngân sách minh họa phương án bị bỏ. Chi phí cơ hội thực tế ước lượng qua lương phản thực tế, giá thuê thị trường hoặc dự án tương đương, không trực tiếp quan sát trong mọi quyết định. Ví dụ ứng dụng của St. Louis Fed nhấn mạnh phương án khả thi tốt thứ nhì, không phải tổng mọi phương án bị loại. So đầu tư cần thống nhất thời gian, rủi ro và ràng buộc; phương án bỏ qua là phản thực tế, không nhất thiết là khoản chi tiền.",
      "application": "Include foregone rent, alternative project NPV and scarce capacity in capital budgeting; avoid double counting an opportunity cost already captured in cash flows or discount rates.|Tính tiền thuê bỏ lỡ, NPV dự án thay thế và công suất khan hiếm khi lập ngân sách vốn; tránh tính hai lần khoản đã phản ánh trong dòng tiền hoặc lãi suất chiết khấu.",
      "criticism": "Alternatives may have different risks, timing and irreversibility; use risk-adjusted valuations rather than raw returns when necessary.|Phương án có thể khác rủi ro, thời gian và khả năng đảo ngược; dùng định giá điều chỉnh rủi ro khi cần.",
      "publication": "OpenStax — Budget Constraints",
      "url": "https://openstax.org/books/principles-microeconomics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint",
      "sourceType": "secondary",
      "references": [
        {
          "title": "St. Louis Fed — Real-Life Examples of Opportunity Cost",
          "url": "https://www.stlouisfed.org/open-vault/2020/january/real-life-examples-opportunity-cost/",
          "type": "Teaching reference"
        }
      ],
      "decision": "The Capital Allocation Divide",
      "related": [
        "comparative",
        "consumer-choice",
        "production-cost",
        "absolute-advantage"
      ]
    },
    {
      "id": "pigou",
      "cat": "micro",
      "title": "Pigouvian Taxation|Thuế Pigou",
      "author": "Arthur Cecil Pigou",
      "year": 1920,
      "nobel": null,
      "summary": "A corrective tax can internalize a negative externality by aligning private marginal cost with social marginal cost.|Thuế điều chỉnh có thể nội hóa ngoại tác tiêu cực bằng cách đưa chi phí cận biên tư nhân gần chi phí xã hội.",
      "mechanism": "In a competitive benchmark without other distortions, choose output where marginal social benefit equals marginal social cost. Set a per-unit tax equal to marginal external damage evaluated at the efficient quantity. The tax rate need not equal average damage.|Trong chuẩn cạnh tranh không có méo mó khác, chọn sản lượng khi lợi ích xã hội cận biên bằng chi phí xã hội cận biên. Đặt thuế mỗi đơn vị bằng thiệt hại ngoại tác cận biên tại lượng hiệu quả. Thuế không nhất thiết bằng thiệt hại bình quân.",
      "formula": "MSC= MPC+MED; t*=MED(Q*); MSB(Q*)=MSC(Q*)",
      "variables": "Demand P=100−Q, MPC=20, MED=10 constant. Without tax Q=80. Efficient Q*=70 and t*=10. Deadweight loss removed=0.5×10×10=50, ignoring other distortions; tax revenue=700 is a transfer, not net welfare gain. If external damage is instead quantity dependent, MED(Q)=.5Q, then efficient Q solves 100−Q=20+.5Q, so Q*=53.333 and t*=26.667. Setting the tax to MED at the unregulated Q=80 would give 40, output 40, and overcorrect under these assumptions. With constant marginal private cost, consumer price at the efficient quantity is 46.667 and producer net price is 20; statutory liability is distinct from economic incidence.|Cầu P=100−Q, MPC=20, MED=10 cố định. Không thuế Q=80. Hiệu quả Q*=70, t*=10. Tổn thất vô ích loại bỏ=0,5×10×10=50, bỏ qua méo mó khác; thu thuế=700 là chuyển giao, không phải lợi ích phúc lợi ròng. Nếu thiệt hại ngoại tác phụ thuộc sản lượng, MED(Q)=0,5Q, thì Q hiệu quả giải 100−Q=20+0,5Q, cho Q*=53,333 và t*=26,667. Đặt thuế theo MED tại Q=80 chưa điều tiết sẽ cho 40, sản lượng 40, và điều chỉnh quá mức dưới các giả định này. Với chi phí cận biên tư nhân không đổi, giá người mua tại lượng hiệu quả là 46,667 và giá ròng người bán là 20; nghĩa vụ nộp thuế theo luật khác gánh nặng kinh tế.",
      "evidence": "Rivers and Schaufele (2015) estimate that British Columbia's carbon tax reduced short-run gasoline demand more than an equivalent ordinary price rise; their abstract attributes part of the response to tax salience. This does not establish the globally optimal tax rate.|Rivers và Schaufele (2015) ước tính thuế carbon British Columbia giảm cầu xăng ngắn hạn mạnh hơn tăng giá thông thường tương đương; tóm tắt quy một phần phản ứng cho độ nổi bật của thuế. Không xác lập mức thuế tối ưu toàn cầu.",
      "application": "Model carbon costs, pass-through, abatement investment and regulatory exposure in cash-flow scenarios.|Mô hình hóa chi phí carbon, chuyển thuế vào giá, đầu tư giảm phát thải và rủi ro điều tiết trong dòng tiền.",
      "criticism": "Marginal damages are uncertain, tax incidence varies, and pre-existing distortions, leakage and distributional effects can alter optimal design.|Thiệt hại cận biên bất định, gánh nặng thuế khác nhau; méo mó sẵn có, rò rỉ phát thải và phân phối có thể đổi thiết kế tối ưu.",
      "publication": "The Economics of Welfare — Pigou (1920)",
      "url": "https://www.econlib.org/library/NPDBooks/Pigou/pgEW.html",
      "sourceType": "original",
      "references": [
        {
          "title": "Rivers & Schaufele (2015), abstract and DOI",
          "url": "https://ideas.repec.org/a/eee/jeeman/v74y2015icp23-36.html",
          "type": "Empirical study — abstract"
        }
      ],
      "decision": "",
      "related": [
        "coase-theorem",
        "carbon-tax",
        "cap-and-trade"
      ]
    },
    {
      "id": "contestable",
      "cat": "micro",
      "title": "Contestable Markets|Thị trường có khả năng tranh nhập",
      "author": "William Baumol; John Panzar; Robert Willig",
      "year": 1982,
      "nobel": null,
      "summary": "Potential entry can constrain incumbent pricing even with few active firms.|Gia nhập tiềm năng có thể kiềm chế giá của doanh nghiệp hiện hữu dù ít đối thủ đang hoạt động.",
      "mechanism": "Perfect contestability assumes entrants can access comparable technology, enter and exit without unrecoverable costs, and exploit profitable opportunities before incumbents can respond. Concentration alone therefore need not imply durable market power in that benchmark.|Khả năng tranh nhập hoàn hảo giả định người mới tiếp cận công nghệ tương đương, gia nhập và rời đi không có chi phí không thu hồi, khai thác cơ hội sinh lời trước khi doanh nghiệp cũ phản ứng. Do đó tập trung không tự hàm ý quyền lực thị trường bền vững trong chuẩn này.",
      "formula": "Illustrative entry profit = (p−c)q − F − S",
      "variables": "If p=50,c=30,q=100, avoidable fixed entry cost F=500 and incremental unrecoverable exit cost S=0, potential entry profit=1,500. If S=2,000 it becomes −500, assuming price and sales remain unchanged. This is an illustrative entry test, not the full contestable-market equilibrium.|Nếu p=50,c=30,q=100, chi phí cố định gia nhập tránh được F=500 và chi phí rút lui không thu hồi tăng thêm S=0, lợi nhuận gia nhập tiềm năng=1.500. Nếu S=2.000 thì còn −500, giả định giá và lượng không đổi. Đây là kiểm tra minh họa, không phải cân bằng đầy đủ.",
      "evidence": "Goolsbee and Syverson (2008) examine airline fare responses to changes in the threat of entry. Their research and subsequent re-examinations are useful tests of potential competition, but do not imply all airline routes are perfectly contestable.|Goolsbee và Syverson (2008) nghiên cứu phản ứng giá vé trước thay đổi đe dọa gia nhập. Nghiên cứu và kiểm tra lại về sau giúp đánh giá cạnh tranh tiềm năng, không hàm ý mọi đường bay tranh nhập hoàn hảo.",
      "application": "Assess whether excess returns are protected by switching costs, sunk investments, licensing, distribution or network effects.|Đánh giá lợi nhuận vượt trội có được bảo vệ bởi chi phí chuyển đổi, đầu tư chìm, giấy phép, phân phối hay hiệu ứng mạng.",
      "criticism": "Incumbent retaliation, asymmetric information, irreversible assets and slow entry can undermine the idealized benchmark.|Trả đũa của doanh nghiệp cũ, bất cân xứng thông tin, tài sản khó đảo ngược và gia nhập chậm có thể làm chuẩn lý tưởng không phù hợp.",
      "publication": "Baumol (1982), Contestable Markets — bibliographic record",
      "url": "https://ideas.repec.org/a/aea/aecrev/v72y1982i1p1-15.html",
      "sourceType": "original",
      "references": [
        {
          "title": "Goolsbee & Syverson (2008)",
          "url": "https://ideas.repec.org/a/oup/qjecon/v123y2008i4p1611-1633..html",
          "type": "Empirical study — indexed record"
        },
        {
          "title": "Gayle & Wu — re-examination",
          "url": "https://www.sciencedirect.com/science/article/pii/S2212012214000033",
          "type": "Empirical follow-up"
        }
      ],
      "decision": "",
      "related": [
        "monopoly",
        "market-power-regulation",
        "scale",
        "perfect-competition"
      ]
    },
    {
      "id": "new-classical",
      "cat": "schools",
      "title": "New Classical Economics|Kinh tế học cổ điển mới",
      "author": "Robert Lucas; Thomas Sargent; Neil Wallace",
      "year": 1970,
      "nobel": 1995,
      "summary": "New Classical macroeconomics emphasizes forward-looking expectations and explicit optimizing behavior in equilibrium models.|Kinh tế vĩ mô cổ điển mới nhấn mạnh kỳ vọng hướng tương lai và hành vi tối ưu rõ ràng trong mô hình cân bằng.",
      "mechanism": "Rational expectations require model-consistent forecasts conditional on available information, not perfect foresight. In particular surprise-supply models, unexpected nominal shocks can move output temporarily; systematic policy may be anticipated. Policy invariance must be examined rather than assuming estimated historical relations persist.|Kỳ vọng hợp lý yêu cầu dự báo nhất quán mô hình có điều kiện theo thông tin sẵn có, không phải biết trước hoàn hảo. Trong mô hình cung bất ngờ cụ thể, cú sốc danh nghĩa ngoài dự kiến có thể đổi sản lượng tạm thời; chính sách có hệ thống có thể được dự đoán. Cần kiểm tra tính bất biến chính sách thay vì mặc định quan hệ lịch sử tồn tại.",
      "formula": "Illustrative surprise supply: y−ȳ=α(π−Eπ), α>0",
      "variables": "With α=0.5, actual inflation 4% and expected inflation 2%, the illustrated output gap is 1 percentage point. If expected inflation is also 4%, the gap is zero in this model only.|Với α=0,5, lạm phát thực 4% và kỳ vọng 2%, khoảng cách sản lượng minh họa là 1 điểm phần trăm. Nếu kỳ vọng cũng 4%, khoảng cách bằng 0 chỉ trong mô hình này.",
      "evidence": "The Nobel historical survey identifies Lucas's work on expectations and policy evaluation. Empirical tests must distinguish anticipated and unanticipated policy from other simultaneous shocks; the award is not evidence that every policy is ineffective.|Tổng quan Nobel xác định đóng góp của Lucas về kỳ vọng và đánh giá chính sách. Kiểm định cần phân biệt chính sách dự kiến và bất ngờ với cú sốc đồng thời khác; giải thưởng không chứng minh mọi chính sách vô hiệu.",
      "application": "Separate expected policy announcements from surprises when examining yield, FX and equity movements; test scenario assumptions after regime changes.|Tách công bố chính sách dự kiến khỏi bất ngờ khi phân tích lợi suất, tỷ giá, cổ phiếu; kiểm tra giả định sau thay đổi chế độ.",
      "criticism": "Flexible prices and rapid adjustment may be unrealistic. Rational expectations do not themselves imply monetary neutrality at every horizon.|Giá linh hoạt và điều chỉnh nhanh có thể phi thực tế. Kỳ vọng hợp lý không tự hàm ý tiền trung lập ở mọi thời hạn.",
      "publication": "Nobel historical survey — rational expectations",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Lucas critique — Cambridge discussion",
          "url": "https://www.cambridge.org/core/books/abs/philosophy-of-economics/econometrics-as-observation-the-lucas-critique-and-the-nature-of-econometric-inference/71CFB955137EFF1C4A616830DF3409EF",
          "type": "Scholarly reference"
        }
      ],
      "decision": "",
      "related": [
        "rational-expectations",
        "lucas-critique",
        "rbc",
        "new-keynesian",
        "keynes"
      ]
    },
    {
      "id": "new-keynesian",
      "cat": "schools",
      "title": "New Keynesian Economics|Kinh tế học Keynes mới",
      "author": "Stanley Fischer; John Taylor; Michael Woodford; Jordi Galí and others",
      "year": 1980,
      "nobel": null,
      "summary": "New Keynesian models combine forward-looking optimization with nominal rigidities and imperfect competition.|Mô hình Keynes mới kết hợp tối ưu hóa hướng tương lai với độ cứng danh nghĩa và cạnh tranh không hoàn hảo.",
      "mechanism": "Staggered price or wage adjustment allows monetary policy to affect real demand in the short run. Firms that cannot reset prices immediately respond to changes in sales and marginal costs; expectations of future inflation influence current inflation.|Điều chỉnh giá hoặc lương lệch thời điểm cho phép chính sách tiền tệ tác động cầu thực ngắn hạn. Doanh nghiệp không thể định lại giá ngay phản ứng theo doanh số và chi phí cận biên; kỳ vọng lạm phát tương lai ảnh hưởng lạm phát hiện tại.",
      "formula": "πt = βEt[πt+1] + κxt + ut (stylized NK Phillips curve)",
      "variables": "Use rates in percentage points, β=0.99, expected inflation deviation=1, output gap x=2, κ=0.1 and cost-push shock u=0.3. Current inflation deviation=0.99+0.2+0.3=1.49 pp. Coefficients illustrative; variables expressed as deviations from steady state.|Dùng điểm phần trăm, β=0,99, lệch lạm phát kỳ vọng=1, khoảng cách sản lượng x=2, κ=0,1, cú sốc chi phí u=0,3. Lệch lạm phát hiện tại=1,49 điểm %. Hệ số minh họa; biến tính theo độ lệch trạng thái dừng.",
      "evidence": "Nakamura and Steinsson (2008) report that monthly median consumer price-change frequency is materially lower after excluding temporary sales. The finding supports studying price adjustment frictions but does not identify a unique macro model.|Nakamura và Steinsson (2008) ghi nhận tần suất đổi giá tiêu dùng trung vị hàng tháng thấp hơn đáng kể khi loại khuyến mãi tạm thời. Kết quả hỗ trợ nghiên cứu ma sát điều chỉnh giá nhưng không xác định mô hình vĩ mô duy nhất.",
      "application": "Assess discount-rate transmission, delayed price pass-through and earnings sensitivity to demand shocks under alternative monetary regimes.|Đánh giá truyền dẫn tỷ lệ chiết khấu, chuyển chi phí vào giá chậm và độ nhạy lợi nhuận với cú sốc cầu dưới các chế độ tiền tệ.",
      "criticism": "Representative-agent models, linearization near steady state and simple pricing frictions may miss distributional effects, financial crises and large inflation shocks.|Mô hình tác nhân đại diện, tuyến tính hóa gần trạng thái dừng và ma sát giá đơn giản có thể bỏ sót phân phối, khủng hoảng tài chính và cú sốc lạm phát lớn.",
      "publication": "IMF — Questioning Assumptions",
      "url": "https://www.elibrary.imf.org/view/journals/022/0059/004/article-A011-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Nakamura & Steinsson (2008), Five Facts about Prices",
          "url": "https://doi.org/10.1162/qjec.2008.123.4.1415",
          "type": "Empirical study — indexed abstract"
        }
      ],
      "decision": "",
      "related": [
        "nk-dsge",
        "taylor-rule",
        "expectations-phillips",
        "new-classical"
      ]
    },
    {
      "id": "post-keynesian",
      "cat": "schools",
      "title": "Post-Keynesian Economics|Kinh tế học hậu Keynes",
      "author": "Joan Robinson; Nicholas Kaldor; Hyman Minsky; Marc Lavoie and others",
      "year": 1956,
      "nobel": null,
      "summary": "Post-Keynesian approaches emphasize effective demand, fundamental uncertainty, historical time and monetary institutions.|Các cách tiếp cận hậu Keynes nhấn mạnh cầu hiệu quả, bất định căn bản, thời gian lịch sử và thể chế tiền tệ.",
      "mechanism": "Investment decisions depend on uncertain expectations and financing arrangements. Many models allow demand to affect capacity and growth over time; endogenous bank money and distribution matter in several strands. The school contains distinct frameworks, not one unified equation.|Quyết định đầu tư phụ thuộc kỳ vọng bất định và cấu trúc tài trợ. Nhiều mô hình cho phép cầu tác động công suất và tăng trưởng theo thời gian; tiền ngân hàng nội sinh và phân phối quan trọng trong một số nhánh. Trường phái có nhiều khung riêng, không phải một phương trình chung.",
      "formula": "Illustrative Kaleckian pricing: p=(1+m)·unit direct cost",
      "variables": "Unit direct cost=40, markup m=0.25: p=50. If unit cost rises to 44 and markup stays constant, p=55. Markup is over cost, not a 25% gross margin; initial margin is 20% under this simplified cost definition.|Chi phí trực tiếp đơn vị=40, tỷ lệ cộng giá m=0,25: p=50. Chi phí lên 44 và tỷ lệ cộng giá giữ nguyên thì p=55. Cộng giá tính trên chi phí, không phải biên 25%; biên ban đầu 20% theo định nghĩa chi phí giản lược.",
      "evidence": "Lavoie's textbook and a comparative political economy survey discuss effective demand and uncertainty. They provide theoretical and contextual material, not a single decisive empirical test of the entire school.|Giáo trình Lavoie và tổng quan kinh tế chính trị so sánh bàn cầu hiệu quả và bất định. Đây là tài liệu lý thuyết và bối cảnh, không phải kiểm định thực nghiệm quyết định toàn bộ trường phái.",
      "application": "Stress-test cash-flow resilience when business confidence weakens, lending standards tighten and demand recovery is uncertain.|Kiểm tra sức chịu đựng dòng tiền khi niềm tin suy yếu, tiêu chuẩn tín dụng siết và phục hồi cầu bất định.",
      "criticism": "Different strands disagree on distribution, long-run adjustment and monetary policy. The predictive performance of individual models must be tested separately.|Các nhánh khác nhau về phân phối, điều chỉnh dài hạn và chính sách tiền tệ. Cần kiểm định riêng khả năng dự báo của từng mô hình.",
      "publication": "Lavoie — Introduction to Post-Keynesian Economics",
      "url": "https://link.springer.com/book/10.1057/9780230626300",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Post-Keynesian macroeconomic foundations",
          "url": "https://journals.sagepub.com/doi/full/10.1177/00323292211006562",
          "type": "Scholarly overview"
        }
      ],
      "decision": "",
      "related": [
        "keynes",
        "minsky",
        "liquidity-preference",
        "debt-deflation"
      ]
    },
    {
      "id": "schumpeterian",
      "cat": "schools",
      "title": "Schumpeterian Economics|Kinh tế học Schumpeter",
      "author": "Joseph Schumpeter; Philippe Aghion; Peter Howitt",
      "year": 1942,
      "nobel": 2025,
      "summary": "Innovation disrupts incumbent technologies and firms while creating new products and productivity gains.|Đổi mới phá vỡ công nghệ và doanh nghiệp cũ đồng thời tạo sản phẩm mới và tăng năng suất.",
      "mechanism": "Innovators seek temporary rents; successful innovations can displace existing producers. Market structure, financing and policy affect both incentives to innovate and the diffusion of innovations. Later growth models formalize this mechanism; the historical school is broader than a single growth equation.|Nhà đổi mới tìm lợi nhuận vượt trội tạm thời; đổi mới thành công có thể thay thế nhà sản xuất cũ. Cấu trúc thị trường, tài chính và chính sách tác động động lực và lan tỏa đổi mới. Mô hình tăng trưởng sau này hình thức hóa cơ chế; trường phái rộng hơn một phương trình.",
      "formula": "Illustrative log-productivity growth: E[Δln A]=λ ln γ (Poisson innovation, unit time)",
      "variables": "With Poisson arrival intensity λ=0.2/year and productivity multiplier γ=1.1, expected log growth=λ ln γ≈0.01906/year (1.91 log percentage points). Expected arithmetic growth instead equals exp(λ(γ−1))−1≈2.02%. Both assume independent Poisson arrivals, fixed step size and no other productivity changes; neither is the full Aghion–Howitt model.|Với cường độ Poisson λ=0,2/năm và hệ số nhân năng suất γ=1,1, tăng trưởng log kỳ vọng=λ ln γ≈0,01906/năm (1,91 điểm phần trăm log). Tăng trưởng số học kỳ vọng là exp(λ(γ−1))−1≈2,02%. Cả hai giả định các lần đổi mới Poisson độc lập, bước nhảy cố định và không có thay đổi năng suất khác; không phải toàn bộ mô hình Aghion–Howitt.",
      "evidence": "Aghion, Akcigit and Howitt (2015) review innovation-led growth research; their framework links firm turnover, competition and productivity. The working-paper model supplies theory rather than a universal estimate of innovation effects.|Aghion, Akcigit và Howitt (2015) tổng quan nghiên cứu tăng trưởng nhờ đổi mới; khung liên hệ thay thế doanh nghiệp, cạnh tranh và năng suất. Mô hình working paper là lý thuyết, không phải ước lượng phổ quát tác động đổi mới.",
      "application": "Analyze technology obsolescence, competitive advantage duration, R&D options and terminal-value scenarios without assuming historical market share persists.|Phân tích lỗi thời công nghệ, thời hạn lợi thế cạnh tranh, quyền chọn R&D và kịch bản giá trị cuối kỳ mà không mặc định thị phần lịch sử kéo dài.",
      "criticism": "Innovation can be incremental rather than disruptive; creative destruction imposes transition costs. Market concentration and innovation may have nonlinear relationships.|Đổi mới có thể tiệm tiến thay vì phá vỡ; phá hủy sáng tạo gây chi phí chuyển đổi. Tập trung thị trường và đổi mới có thể liên hệ phi tuyến.",
      "publication": "A Model of Growth Through Creative Destruction — working paper (1990)",
      "url": "https://www.nber.org/papers/w3223",
      "sourceType": "original",
      "references": [
        {
          "title": "Aghion, Akcigit & Howitt (2015)",
          "url": "https://www.annualreviews.org/content/journals/10.1146/annurev-economics-080614-115412",
          "type": "Research review"
        }
      ],
      "decision": "",
      "related": [
        "creative-destruction",
        "aghion-howitt",
        "endogenous-growth",
        "market-power-regulation"
      ]
    },
    {
      "id": "invisible-hand",
      "cat": "micro",
      "title": "Invisible Hand|Bàn tay vô hình",
      "author": "Adam Smith",
      "year": 1776,
      "nobel": null,
      "summary": "Decentralized choices motivated by private objectives can produce unintended coordination outcomes.|Lựa chọn phi tập trung vì mục tiêu riêng có thể tạo kết quả điều phối ngoài dự định.",
      "mechanism": "Smith's Wealth of Nations passage concerns capital allocation and domestic versus foreign investment. Later competitive-price theory formalizes a related but narrower coordination result under price-taking, enforceable property rights and absence of relevant market failures. The metaphor is not a universal efficiency theorem.|Đoạn trong Của cải của các quốc gia của Smith bàn phân bổ vốn và đầu tư nội địa so với nước ngoài. Lý thuyết giá cạnh tranh về sau hình thức hóa kết quả điều phối liên quan nhưng hẹp hơn dưới giả định chấp nhận giá, quyền sở hữu thực thi được và không có thất bại thị trường liên quan. Ẩn dụ không phải định lý hiệu quả phổ quát.",
      "formula": "Illustration: market clearing Qd(P*)=Qs(P*)",
      "variables": "Qd=100−2P, Qs=20+2P: P*=20, Q*=60. A shortage at P=15 is 20 units; flexible competitive pricing may encourage adjustment. This is a later illustrative market model, not Smith's original mathematical formula.|Qd=100−2P, Qs=20+2P: P*=20, Q*=60. Tại P=15, thiếu hụt 20 đơn vị; giá cạnh tranh linh hoạt có thể thúc đẩy điều chỉnh. Đây là mô hình minh họa về sau, không phải công thức gốc của Smith.",
      "evidence": "Smith's original passage establishes historical context, not empirical proof. Modern evaluations must test entry, information and externalities in a specified market; no single study can establish universal efficiency.|Đoạn gốc Smith xác lập bối cảnh lịch sử, không phải chứng minh thực nghiệm. Đánh giá hiện đại phải kiểm tra gia nhập, thông tin và ngoại tác trong thị trường cụ thể; không nghiên cứu đơn lẻ nào chứng minh hiệu quả phổ quát.",
      "application": "Analyze price signals and resource reallocation; test whether externalities or entry barriers undermine competitive adjustment.|Phân tích tín hiệu giá và tái phân bổ nguồn lực; kiểm tra ngoại tác hoặc rào cản gia nhập làm suy yếu điều chỉnh cạnh tranh không.",
      "criticism": "Private incentives can cause pollution, adverse selection, public-good underprovision and monopoly. Efficiency and fairness are distinct.|Động lực riêng có thể gây ô nhiễm, lựa chọn bất lợi, thiếu hàng hóa công và độc quyền. Hiệu quả khác công bằng.",
      "publication": "Wealth of Nations, Book IV, Chapter II",
      "url": "https://en.wikisource.org/wiki/The_Wealth_of_Nations/Book_IV/Chapter_2",
      "sourceType": "original",
      "references": [
        {
          "title": "Econlib — Invisible Hand",
          "url": "https://www.econlib.org/library/Topics/Details/invisiblehand.html?to_print=true",
          "type": "Historical reading"
        }
      ],
      "related": [
        "classical",
        "demand",
        "welfare",
        "pigou"
      ],
      "decision": ""
    },
    {
      "id": "firm-theory",
      "cat": "micro",
      "title": "Neoclassical Theory of the Firm|Lý thuyết tân cổ điển về doanh nghiệp",
      "author": "Alfred Marshall; later microeconomic theory",
      "year": 1890,
      "nobel": null,
      "summary": "A firm is modeled as choosing feasible inputs and outputs to optimize its objective, commonly economic profit.|Doanh nghiệp được mô hình hóa như chủ thể chọn đầu vào và đầu ra khả thi để tối ưu mục tiêu, thường là lợi nhuận kinh tế.",
      "mechanism": "The production set defines feasible output for input bundles. At an interior cost-minimizing input mix, marginal product per currency unit is equal across inputs. Profit maximization selects output where marginal revenue equals marginal cost if second-order and boundary conditions hold. Coase's separate transaction-cost theory explains firm boundaries rather than assuming them.|Tập sản xuất xác định đầu ra khả thi cho các tổ hợp đầu vào. Tại phối hợp đầu vào tối thiểu chi phí nghiệm nội, sản phẩm cận biên trên đơn vị tiền bằng nhau. Tối đa hóa lợi nhuận chọn sản lượng khi doanh thu cận biên bằng chi phí cận biên nếu thỏa điều kiện bậc hai và biên. Lý thuyết chi phí giao dịch riêng của Coase giải thích ranh giới doanh nghiệp thay vì giả định sẵn.",
      "formula": "max π=R(Q)−C(Q); interior MR=MC; interior MP_L/w=MP_K/r",
      "variables": "For Q=√(LK), target Q=10, wage w=2 and capital rental r=8, cost minimization requires L/K=4 and LK=100. Hence L=20,K=5, cost=80. This is a continuous-input, constant-price illustration.|Với Q=√(LK), mục tiêu Q=10, lương w=2 và giá thuê vốn r=8, tối thiểu chi phí cần L/K=4 và LK=100. Do đó L=20,K=5, chi phí=80. Đây là minh họa đầu vào liên tục và giá cố định.",
      "evidence": "Coase (1937) identifies an explanatory gap in treating allocation solely through prices; his Nobel lecture discusses the transaction-cost alternative. These are theoretical and historical foundations; production-function estimation requires independent firm data.|Coase (1937) xác định khoảng trống khi giải thích phân bổ chỉ qua giá; bài giảng Nobel bàn phương án chi phí giao dịch. Đây là nền tảng lý thuyết và lịch sử; ước lượng hàm sản xuất cần dữ liệu doanh nghiệp riêng.",
      "application": "Evaluate outsourcing versus internal capacity, labor-capital substitution and incremental investment, separating technical efficiency from organizational costs.|Đánh giá thuê ngoài so với công suất nội bộ, thay thế lao động-vốn và đầu tư tăng thêm; tách hiệu quả kỹ thuật khỏi chi phí tổ chức.",
      "criticism": "Firms may pursue multiple objectives; agency, finance constraints, adjustment costs and uncertain demand can invalidate simple profit-maximization predictions.|Doanh nghiệp có thể có nhiều mục tiêu; đại diện, hạn chế tài chính, chi phí điều chỉnh và cầu bất định làm dự đoán tối đa hóa đơn giản không phù hợp.",
      "publication": "OpenStax — Production, Costs and Industry Structure",
      "url": "https://openstax.org/books/principles-economics-3e/pages/7-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Coase (1937), The Nature of the Firm",
          "url": "https://doi.org/10.1111/j.1468-0335.1937.tb00002.x",
          "type": "Original alternative framework"
        },
        {
          "title": "Coase — Nobel lecture",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/",
          "type": "Official lecture"
        }
      ],
      "related": [
        "coase",
        "production-cost",
        "scale"
      ],
      "decision": "The Capital Allocation Divide"
    },
    {
      "id": "multiplier",
      "cat": "macro",
      "title": "Keynesian Expenditure Multiplier|Số nhân chi tiêu Keynes",
      "author": "Richard Kahn; John Maynard Keynes",
      "year": 1936,
      "nobel": null,
      "summary": "Autonomous spending changes may trigger successive rounds of income and expenditure.|Thay đổi chi tiêu tự định có thể tạo các vòng thu nhập và chi tiêu nối tiếp.",
      "mechanism": "In a fixed-price closed economy with idle capacity, constant marginal propensity to consume c, lump-sum taxes and exogenous investment, a rise in government purchases increases equilibrium income. With proportional taxes and imports, leakages reduce the simple multiplier. This is a static equilibrium result, not a guaranteed realized fiscal multiplier.|Trong nền kinh tế đóng giá cố định có công suất dư, xu hướng tiêu dùng cận biên c không đổi, thuế trọn gói và đầu tư ngoại sinh, tăng mua sắm chính phủ làm tăng thu nhập cân bằng. Với thuế tỷ lệ và nhập khẩu, rò rỉ giảm số nhân. Đây là kết quả cân bằng tĩnh, không đảm bảo số nhân tài khóa thực tế.",
      "formula": "kG=1/(1−c); with proportional tax τ and marginal imports m: kG=1/[1−c(1−τ)+m]",
      "variables": "c=0.8, τ=0.25, m=0.1 imply denominator=0.5, kG=2. A government spending increase of 10 raises modeled equilibrium output by 20 (same monetary units). Closed-economy lump-sum-tax benchmark kG=5. In the closed-economy lump-sum-tax benchmark, the tax multiplier is −c/(1−c)=−4; increasing purchases and lump-sum taxes together by 10 raises equilibrium output by 10. Do not transplant this result to the proportional-tax/import model. Use the proportional-tax/import benchmark consistently: c=.8, τ=.25, m=.1 gives kG=2. For an autonomous lump-sum tax component T0 in T=T0+τY, kT0=−c/[1−c(1−τ)+m]=−1.6. A simultaneous increase in government purchases and T0 of 10 gives ΔY=20−16=4. This differs from the closed-economy balanced-budget multiplier of one. It is an ex ante policy change, not necessarily an ex post balanced budget because proportional revenue also changes with Y. Distinguish a transfer (entering disposable income) from a government purchase.|c=0,8, τ=0,25, m=0,1 cho mẫu số=0,5, kG=2. Chi tiêu chính phủ tăng 10 làm sản lượng cân bằng mô hình tăng 20 (cùng đơn vị tiền). Chuẩn đóng, thuế trọn gói có kG=5. Trong mô hình đóng với thuế gộp, số nhân thuế là −c/(1−c)=−4; tăng đồng thời mua sắm công và thuế gộp 10 làm sản lượng tăng 10. Không chuyển kết quả này sang mô hình thuế tỷ lệ và nhập khẩu. Dùng nhất quán chuẩn thuế tỷ lệ và nhập khẩu: c=0,8, τ=0,25, m=0,1 cho kG=2. Với thành phần thuế khoán tự định T0 trong T=T0+τY, kT0=−c/[1−c(1−τ)+m]=−1,6. Tăng đồng thời mua hàng chính phủ và T0 thêm 10 cho ΔY=20−16=4. Kết quả khác số nhân ngân sách cân bằng bằng một của nền kinh tế đóng. Đây là thay đổi chính sách dự kiến, không nhất thiết cân bằng ngân sách sau thực hiện vì thuế tỷ lệ cũng đổi theo Y. Phân biệt chuyển giao (qua thu nhập khả dụng) với mua hàng chính phủ.",
      "evidence": "Blanchard and Leigh (2013) find that stronger planned fiscal consolidation was associated with larger growth forecast shortfalls in advanced economies early in the crisis. Their result suggests underestimated multipliers in that context, not a fixed universal value.|Blanchard và Leigh (2013) ghi nhận thắt chặt tài khóa dự kiến mạnh hơn đi kèm hụt dự báo tăng trưởng lớn hơn ở các nền kinh tế phát triển giai đoạn đầu khủng hoảng. Kết quả gợi ý số nhân bị đánh giá thấp trong bối cảnh đó, không phải giá trị phổ quát cố định.",
      "application": "Translate fiscal scenarios into demand and cyclical revenue assumptions; distinguish direct government contract exposure from induced demand.|Chuyển kịch bản tài khóa thành giả định cầu và doanh thu chu kỳ; phân biệt hợp đồng chính phủ trực tiếp với cầu phát sinh.",
      "criticism": "Monetary offsets, financing, capacity, imports, expectations and debt sustainability affect the realized multiplier; a fixed-price model does not predict inflation.|Bù trừ tiền tệ, tài trợ, công suất, nhập khẩu, kỳ vọng và bền vững nợ ảnh hưởng số nhân thực; mô hình giá cố định không dự báo lạm phát.",
      "publication": "OpenStax — Keynesian Perspective",
      "url": "https://openstax.org/books/principles-macroeconomics-3e/pages/12-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Blanchard & Leigh (2013), Growth Forecast Errors and Fiscal Multipliers",
          "url": "https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200",
          "type": "Empirical working paper"
        }
      ],
      "related": [
        "keynes",
        "is-lm",
        "ad-as",
        "ricardian-equivalence"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "is-lm",
      "cat": "macro",
      "title": "IS–LM Model|Mô hình IS–LM",
      "author": "John Hicks; Alvin Hansen",
      "year": 1937,
      "nobel": 1972,
      "summary": "The IS–LM framework jointly determines output and interest rates from goods-market and money-market equilibrium at a given price level.|Khung IS–LM đồng thời xác định sản lượng và lãi suất từ cân bằng hàng hóa và tiền tệ tại mức giá cho trước.",
      "mechanism": "In a closed fixed-price economy with C=C0+c(Y−T), I=I0−bi and G exogenous, the IS curve slopes downward for b>0 and 0<c<1. Real money demand L=kY−hi (k,h>0) yields an upward-sloping LM for fixed M/P. Fiscal expansion shifts IS; a rise in real balances shifts LM. Modern interest-rate-targeting central banks need modified representations.|Trong kinh tế đóng giá cố định với C=C0+c(Y−T), I=I0−bi và G ngoại sinh, IS dốc xuống khi b>0 và 0<c<1. Cầu tiền thực L=kY−hi (k,h>0) cho LM dốc lên với M/P cố định. Mở rộng tài khóa dịch IS; tăng tiền thực dịch LM. Ngân hàng trung ương nhắm lãi suất cần biểu diễn sửa đổi.",
      "formula": "Y=(A−bi)/(1−c), A=C0−cT+I0+G; M/P=kY−hi",
      "variables": "Example: IS Y=200−20i; LM i=0.05Y−4 (i in percentage points). Equilibrium Y=140,i=3. If autonomous spending rises enough to shift IS to Y=240−20i, new Y=160,i=4. Output rises 20, less than the horizontal IS shift of 40 because interest rises. From the initial IS, a separate monetary expansion shifting LM to i=0.05Y−6 yields Y=160, i=2. The equal output increases in the two toy scenarios hide opposite interest-rate movements; combining shocks requires updating both equations. General comparative static: write IS as Y=A−bi and LM as i=kY−m with b,k>0 and m proportional to real balances. Then Y=(A+bm)/(1+bk) and i=(kA−m)/(1+bk). With b=20,k=.05, increasing A by 40 and m by 2 together gives ΔY=(40+40)/2=40 and Δi=(2−2)/2=0. From Y=140,i=3 this yields Y=180,i=3. The result illustrates policy interaction under fixed slopes, not a claim that a central bank can always offset crowding out without other costs.|Ví dụ IS Y=200−20i; LM i=0,05Y−4 (i tính điểm phần trăm). Cân bằng Y=140,i=3. Nếu chi tiêu tự định tăng đủ dịch IS thành Y=240−20i, Y mới=160,i=4. Sản lượng tăng 20, nhỏ hơn dịch ngang IS 40 vì lãi suất tăng. Từ IS ban đầu, cú sốc tiền tệ riêng làm LM thành i=0,05Y−6 cho Y=160, i=2. Hai kịch bản tăng sản lượng như nhau nhưng lãi suất biến động trái dấu; nếu kết hợp cú sốc phải cập nhật cả hai phương trình. So sánh tĩnh tổng quát: viết IS là Y=A−bi và LM là i=kY−m với b,k>0 và m tỷ lệ với số dư tiền thực. Khi đó Y=(A+bm)/(1+bk) và i=(kA−m)/(1+bk). Với b=20,k=0,05, tăng A thêm 40 và m thêm 2 đồng thời cho ΔY=(40+40)/2=40 và Δi=(2−2)/2=0. Từ Y=140,i=3 thu được Y=180,i=3. Kết quả minh họa phối hợp chính sách dưới độ dốc cố định, không khẳng định ngân hàng trung ương luôn bù được lấn át mà không có chi phí khác.",
      "evidence": "Hicks (1937) is a theoretical interpretation, not an empirical estimate. IMF multiplier research illustrates why actual fiscal effects depend on monetary and cyclical conditions; the linear coefficients here are illustrative.|Hicks (1937) là diễn giải lý thuyết, không phải ước lượng thực nghiệm. Nghiên cứu số nhân IMF minh họa tác động tài khóa tùy điều kiện tiền tệ và chu kỳ; hệ số tuyến tính ở đây chỉ minh họa.",
      "application": "Analyze joint effects of fiscal and monetary shocks on revenue, interest-sensitive investment, bond yields and funding costs.|Phân tích tác động đồng thời của cú sốc tài khóa và tiền tệ đến doanh thu, đầu tư nhạy lãi suất, lợi suất trái phiếu và chi phí tài trợ.",
      "criticism": "Fixed prices, a single interest rate, no financial frictions and static expectations limit interpretation. It is not a full account of monetary policy at the effective lower bound or under modern policy-rate targeting. Diagnostic: the sliders shift reduced-form curves; they do not specify a dollar amount of government spending or a percentage increase in money supply. Translate policy instruments into structural shifts before making a quantitative policy claim.|Giá cố định, một lãi suất, không ma sát tài chính và kỳ vọng tĩnh hạn chế diễn giải. Không giải thích đầy đủ chính sách ở cận dưới hiệu lực hay khi nhắm lãi suất hiện đại. Chẩn đoán: thanh điều chỉnh dịch đường dạng rút gọn; không xác định số tiền chi tiêu chính phủ hay tỷ lệ tăng cung tiền. Chuyển công cụ chính sách thành dịch chuyển cấu trúc trước khi đưa ra kết luận định lượng.",
      "publication": "Hicks (1937), Mr. Keynes and the Classics",
      "url": "https://doi.org/10.2307/1907242",
      "sourceType": "original",
      "references": [
        {
          "title": "Blanchard & Leigh (2013)",
          "url": "https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200",
          "type": "Empirical fiscal context"
        }
      ],
      "related": [
        "keynes",
        "multiplier",
        "ad-as",
        "monetarism"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "ad-as",
      "cat": "macro",
      "title": "Aggregate Demand–Aggregate Supply|Tổng cầu – Tổng cung",
      "author": "Keynesian and neoclassical macroeconomics",
      "year": 1950,
      "nobel": null,
      "summary": "AD–AS analyzes the joint behavior of aggregate output and the price level under demand and supply shocks.|AD–AS phân tích đồng thời sản lượng tổng hợp và mức giá dưới cú sốc cầu và cung.",
      "mechanism": "A downward-sloping AD schedule relates the price level to demanded real output under a specified policy regime. Short-run aggregate supply may slope upward because nominal adjustment is incomplete; long-run productive capacity depends on technology, resources and institutions. Demand shifts differ from supply shifts, and price level is not inflation.|AD dốc xuống liên hệ mức giá với cầu sản lượng thực dưới chế độ chính sách xác định. Tổng cung ngắn hạn có thể dốc lên do điều chỉnh danh nghĩa chưa đầy đủ; công suất dài hạn phụ thuộc công nghệ, nguồn lực và thể chế. Dịch cầu khác dịch cung, và mức giá không phải lạm phát.",
      "formula": "Illustration: AD Y=A−bP; SRAS Y=C+dP, b,d>0; P*=(A−C)/(b+d)",
      "variables": "A=200,b=2,C=50,d=1: P*=50,Y*=100. Adverse supply shift C=20 gives P*=60,Y*=80. The price level rises 20%, while output falls 20%; this is a comparative-static example, not an inflation forecast. With the original A=200,b=2,C=50,d=1 and potential output assumed 100, a supply shock reducing C to 20 lowers output to 80 and raises the price level to 60. To restore Y=100 through demand alone in this fixed linear system, the new SRAS requires P=80 and AD requires A=260. This is a 60% price-level increase relative to the initial 50, not a sustained annual inflation rate. The alternative of holding P=50 requires A=170 and yields Y=70. The two targets cannot both be restored through this single demand instrument under the stipulated supply curve.|A=200,b=2,C=50,d=1: P*=50,Y*=100. Cú sốc cung bất lợi C=20 cho P*=60,Y*=80. Mức giá tăng 20%, sản lượng giảm 20%; đây là so sánh tĩnh, không phải dự báo lạm phát. Với A=200,b=2,C=50,d=1 ban đầu và sản lượng tiềm năng giả định 100, cú sốc cung giảm C xuống 20 làm sản lượng còn 80 và mức giá lên 60. Để đưa Y về 100 chỉ bằng cầu trong hệ tuyến tính cố định này, SRAS mới đòi P=80 và AD đòi A=260. Đây là mức giá tăng 60% so với 50 ban đầu, không phải tỷ lệ lạm phát hằng năm kéo dài. Phương án giữ P=50 đòi A=170 và cho Y=70. Không thể khôi phục cả hai mục tiêu bằng một công cụ cầu trong đường cung giả định.",
      "evidence": "OpenStax develops the graphical framework and uses macroeconomic episodes for illustration. Identifying real demand and supply shocks from simultaneous price and quantity changes needs structural assumptions and additional data.|OpenStax xây dựng khung đồ thị và dùng các giai đoạn vĩ mô minh họa. Nhận dạng cú sốc cầu và cung thực từ biến động giá và lượng đồng thời cần giả định cấu trúc và dữ liệu thêm.",
      "application": "Separate sales-volume pressure from input-cost inflation; stress-test margins, rate-sensitive valuation and sector exposures under demand versus supply shocks.|Tách áp lực lượng bán khỏi lạm phát chi phí; kiểm tra biên lợi nhuận, định giá nhạy lãi suất và rủi ro ngành theo cú sốc cầu hoặc cung.",
      "criticism": "Simple slopes are regime-dependent; expectations, nonlinear capacity constraints and financial conditions can shift both curves simultaneously.|Độ dốc đơn giản phụ thuộc chế độ; kỳ vọng, giới hạn công suất phi tuyến và điều kiện tài chính có thể đồng thời dịch cả hai đường.",
      "publication": "OpenStax — Aggregate Supply and Aggregate Demand",
      "url": "https://openstax.org/books/principles-macroeconomics-3e/pages/11-key-concepts-and-summary",
      "sourceType": "secondary",
      "references": [
        {
          "title": "OpenStax — Aggregate Demand in Keynesian Analysis",
          "url": "https://openstax.org/books/principles-economics-3e/pages/25-1-aggregate-demand-in-keynesian-analysis",
          "type": "Teaching reference"
        }
      ],
      "related": [
        "is-lm",
        "multiplier",
        "phillips",
        "new-keynesian"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "phillips",
      "cat": "macro",
      "title": "Phillips Curve|Đường Phillips",
      "author": "A. W. Phillips",
      "year": 1958,
      "nobel": null,
      "summary": "The original Phillips curve describes an empirical relationship between unemployment and nominal wage growth.|Đường Phillips gốc mô tả quan hệ thực nghiệm giữa thất nghiệp và tăng lương danh nghĩa.",
      "mechanism": "Phillips used UK historical wage and unemployment observations. Tighter labor markets can intensify wage pressure; later models study price inflation and expectations. Wage inflation and consumer-price inflation differ when productivity and markups change.|Phillips dùng quan sát lịch sử lương và thất nghiệp Anh. Thị trường lao động chặt có thể tăng áp lực lương; mô hình về sau nghiên cứu lạm phát giá và kỳ vọng. Lạm phát lương khác lạm phát giá tiêu dùng khi năng suất và biên cộng giá đổi.",
      "formula": "Illustrative local wage-growth relationship: g_w=a−bu, b>0",
      "variables": "With g_w=6−0.5u (percentage points), unemployment 4% gives wage growth 4%; unemployment 6% gives 3%. With labor productivity growing 2% and constant markups, approximate price inflation would be 2% or 1%, respectively. These coefficients are illustrative, not Phillips's original fitted curve.|Với g_w=6−0,5u (điểm phần trăm), thất nghiệp 4% cho tăng lương 4%; thất nghiệp 6% cho 3%. Nếu năng suất tăng 2% và cộng giá cố định, lạm phát giá xấp xỉ 2% hoặc 1%. Hệ số chỉ minh họa, không phải đường ước lượng gốc.",
      "evidence": "Phillips (1958) examines UK nominal wage changes and unemployment from 1861–1957, including variation across cycles. A Federal Reserve research review (2024) revisits identification and evidence on changing slope and nonlinearities.|Phillips (1958) nghiên cứu thay đổi lương danh nghĩa và thất nghiệp Anh 1861–1957, kể cả biến thiên theo chu kỳ. Tổng quan Fed (2024) xem lại nhận dạng, bằng chứng độ dốc thay đổi và phi tuyến.",
      "application": "Compare wage cost growth with productivity and pricing power in labor-intensive industries; evaluate rate risk through inflation scenarios rather than a fixed trade-off.|So sánh tăng chi phí lương với năng suất và quyền định giá ở ngành thâm dụng lao động; đánh giá rủi ro lãi suất qua kịch bản lạm phát thay vì đánh đổi cố định.",
      "criticism": "The relationship shifts with expectations, labor-market structure, supply shocks and policy. Historical correlation does not imply a permanent exploitable causal trade-off.|Quan hệ dịch theo kỳ vọng, cấu trúc lao động, cú sốc cung và chính sách. Tương quan lịch sử không hàm ý đánh đổi nhân quả vĩnh viễn có thể khai thác.",
      "publication": "Phillips (1958), The Relation Between Unemployment and the Rate of Change of Money Wage Rates",
      "url": "https://doi.org/10.1111/j.1468-0335.1958.tb00003.x",
      "sourceType": "original",
      "references": [
        {
          "title": "Federal Reserve (2024), The Slope of the Phillips Curve",
          "url": "https://www.federalreserve.gov/econres/feds/the-slope-of-the-phillips-curve.htm",
          "type": "Research review"
        }
      ],
      "related": [
        "expectations-phillips",
        "ad-as",
        "new-keynesian"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "expectations-phillips",
      "cat": "macro",
      "title": "Expectations-Augmented Phillips Curve|Đường Phillips có điều chỉnh kỳ vọng",
      "author": "Milton Friedman; Edmund Phelps",
      "year": 1968,
      "nobel": 1976,
      "summary": "Inflation depends on expected inflation, labor-market slack and supply shocks; the simple long-run trade-off disappears when expectations adjust.|Lạm phát phụ thuộc kỳ vọng lạm phát, độ dư thừa lao động và cú sốc cung; đánh đổi dài hạn đơn giản biến mất khi kỳ vọng điều chỉnh.",
      "mechanism": "In the stylized accelerationist framework, unemployment below a model-dependent natural rate raises inflation relative to expectations. If expectations adapt to past inflation, keeping unemployment persistently below that rate causes accelerating inflation absent offsetting shocks. Natural rates and slope are uncertain and can vary.|Trong khung gia tốc đơn giản, thất nghiệp dưới tỷ lệ tự nhiên phụ thuộc mô hình làm lạm phát cao hơn kỳ vọng. Nếu kỳ vọng thích nghi với lạm phát quá khứ, duy trì thất nghiệp dưới tỷ lệ đó gây lạm phát gia tốc nếu không có cú sốc bù trừ. Tỷ lệ tự nhiên và độ dốc bất định, có thể thay đổi.",
      "formula": "πt=πᵉt−α(ut−u*)+vt; α>0",
      "variables": "πᵉ=2%, u=3%, u*=5%, α=0.5, v=0.3 pp: π=3.3%. With expectations adapting to 3.3% next period and v=0, same gap yields 4.3%. This is an illustrative model, not a forecast. With adaptive expectations equal to last period inflation, u*=5%, u=4%, α=.5 and no supply shocks, π_t=π_(t−1)+.5 percentage points. Starting at 2%, successive inflation rates are 2.5%, 3%, and 3.5%. This is acceleration of the inflation rate, not a constant change in the price index. If the central bank instead maintains inflation at 2% with expectations anchored there, the same model without supply shocks requires u=u*. A temporary positive supply shock changes that short-run tradeoff; the natural rate and expectation rule are assumptions, not directly observed constants.|πᵉ=2%, u=3%, u*=5%, α=0,5, v=0,3 điểm %: π=3,3%. Nếu kỳ vọng thích nghi lên 3,3% kỳ sau và v=0, cùng khoảng cách cho 4,3%. Đây là minh họa mô hình, không phải dự báo. Với kỳ vọng thích nghi bằng lạm phát kỳ trước, u*=5%, u=4%, α=0,5 và không cú sốc cung, π_t=π_(t−1)+0,5 điểm phần trăm. Bắt đầu 2%, các tỷ lệ lạm phát kế tiếp là 2,5%, 3% và 3,5%. Đây là gia tốc của tỷ lệ lạm phát, không phải mức thay đổi cố định của chỉ số giá. Nếu ngân hàng trung ương giữ lạm phát 2% và kỳ vọng neo tại đó, cùng mô hình không cú sốc cung đòi u=u*. Cú sốc cung dương trong phương trình đổi đánh đổi ngắn hạn; tỷ lệ tự nhiên và quy tắc kỳ vọng là giả định, không phải hằng số quan sát trực tiếp.",
      "evidence": "The Kansas City Fed research on anchored expectations examines how better anchoring can weaken the reduced-form relationship between unemployment and inflation; other Fed research examines identification and changing slopes. These studies caution against treating a historical coefficient as structural and constant.|Nghiên cứu Fed Kansas City về kỳ vọng neo xem xét việc neo tốt hơn làm yếu quan hệ dạng rút gọn giữa thất nghiệp và lạm phát; nghiên cứu Fed khác bàn nhận dạng và độ dốc thay đổi. Không nên coi hệ số lịch sử là cấu trúc bất biến.",
      "application": "Build inflation and bond-duration scenarios that vary expectations, slack and supply shocks independently.|Xây dựng kịch bản lạm phát và duration trái phiếu thay đổi độc lập kỳ vọng, dư thừa và cú sốc cung.",
      "criticism": "Natural unemployment is unobservable, expectations are imperfectly measured, and alternative models can imply nonlinear or state-dependent responses.|Thất nghiệp tự nhiên không quan sát trực tiếp, kỳ vọng đo không hoàn hảo, mô hình khác có phản ứng phi tuyến hoặc phụ thuộc trạng thái.",
      "publication": "Friedman — Nobel lecture, Inflation and Unemployment",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1976/friedman/lecture/",
      "sourceType": "original",
      "references": [
        {
          "title": "Kansas City Fed — Did the Federal Reserve Break the Phillips Curve?",
          "url": "https://www.kansascityfed.org/research/research-working-papers/did-federal-reserve-break-phillips-curve/",
          "type": "Empirical/theoretical research"
        },
        {
          "title": "Federal Reserve — The Slope of the Phillips Curve",
          "url": "https://www.federalreserve.gov/econres/feds/the-slope-of-the-phillips-curve.htm",
          "type": "Research review"
        }
      ],
      "related": [
        "phillips",
        "new-classical",
        "new-keynesian",
        "monetarism"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "say-law",
      "cat": "macro",
      "title": "Say’s Law of Markets|Quy luật thị trường của Say",
      "author": "Jean-Baptiste Say",
      "year": 1803,
      "nobel": null,
      "summary": "Production generates income and purchasing capacity; classical interpretations of how this becomes expenditure differ.|Sản xuất tạo thu nhập và khả năng mua; các diễn giải cổ điển về cách thu nhập chuyển thành chi tiêu khác nhau.",
      "mechanism": "Say emphasized exchange of products through money. Production generates claims on goods, but a strong assertion that aggregate demand deficiency is impossible requires additional assumptions about spending, saving, prices and monetary adjustment. Keynes challenged that strong interpretation in depression conditions.|Say nhấn mạnh trao đổi sản phẩm qua tiền. Sản xuất tạo quyền mua hàng hóa, nhưng khẳng định mạnh rằng thiếu tổng cầu không thể xảy ra cần giả định thêm về chi tiêu, tiết kiệm, giá và điều chỉnh tiền tệ. Keynes phản bác cách hiểu mạnh trong điều kiện suy thoái.",
      "formula": "Accounting illustration: Y=C+I (closed economy without government, realized quantities); S=Y−C=I ex post",
      "variables": "If planned output and income equal 100, desired consumption=70 and planned investment=20, planned expenditure=90. Unsold inventories of 10 count as realized investment, so actual I=30 and S=30. The accounting identity holds even though plans differ; output may adjust downward.|Nếu sản lượng và thu nhập dự kiến=100, tiêu dùng mong muốn=70 và đầu tư dự kiến=20, chi tiêu dự kiến=90. Tồn kho ngoài dự kiến 10 được tính là đầu tư thực hiện, nên I=30 và S=30. Đồng nhất thức vẫn đúng dù kế hoạch lệch; sản lượng có thể giảm.",
      "evidence": "The 2020 Journal of the History of Economic Thought exchange illustrates disagreement over the law's meaning and historical scope; it is not a statistical test. Inventory and expenditure data are needed to assess demand shortfalls in specific episodes.|Tranh luận Journal of the History of Economic Thought năm 2020 minh họa bất đồng về ý nghĩa và phạm vi lịch sử; không phải kiểm định thống kê. Cần dữ liệu tồn kho và chi tiêu để đánh giá thiếu cầu trong từng giai đoạn.",
      "application": "Separate realized accounting balances from planned sales when forecasting inventories, capacity utilization and cyclical revenue.|Tách cân đối kế toán thực hiện khỏi doanh số dự kiến khi dự báo tồn kho, sử dụng công suất và doanh thu chu kỳ.",
      "criticism": "Money holding, credit frictions, precautionary saving and nominal rigidities can impede expenditure adjustment. Do not reduce all historical interpretations to a single slogan.|Nắm giữ tiền, ma sát tín dụng, tiết kiệm phòng ngừa và độ cứng danh nghĩa cản trở điều chỉnh chi tiêu. Không quy mọi diễn giải lịch sử về một khẩu hiệu.",
      "publication": "Say — A Treatise on Political Economy",
      "url": "https://www.econlib.org/library/Say/sayT.html",
      "sourceType": "original",
      "references": [
        {
          "title": "Say's Law: Its Origins and Meaning",
          "url": "https://www.cambridge.org/core/journals/journal-of-the-history-of-economic-thought/article/letter-to-the-editors-says-law-its-origins-and-meaning/1CAFD1E83C07C4C1769A189FF69D3B65",
          "type": "Historical debate"
        }
      ],
      "related": [
        "classical",
        "keynes",
        "multiplier"
      ],
      "decision": ""
    },
    {
      "id": "quantity-money",
      "cat": "macro",
      "title": "Quantity Theory of Money|Lý thuyết số lượng tiền tệ",
      "author": "Irving Fisher; Milton Friedman and others",
      "year": 1911,
      "nobel": 1976,
      "summary": "The equation of exchange relates a specified money stock and its velocity to nominal output; a quantity theory adds behavioral assumptions.|Phương trình trao đổi liên hệ lượng tiền xác định và tốc độ lưu thông với sản lượng danh nghĩa; lý thuyết số lượng bổ sung giả định hành vi.",
      "mechanism": "Define velocity consistently as nominal GDP divided by the selected money stock. If velocity is stable and real output follows a path independent of money in the long run, sustained money growth above real output growth implies inflation. The identity alone does not establish direction of causality or short-run policy effects.|Định nghĩa tốc độ lưu thông nhất quán bằng GDP danh nghĩa chia lượng tiền đã chọn. Nếu tốc độ ổn định và sản lượng thực có quỹ đạo độc lập với tiền dài hạn, tăng tiền kéo dài vượt tăng sản lượng thực hàm ý lạm phát. Đồng nhất thức không tự xác lập chiều nhân quả hay tác động chính sách ngắn hạn.",
      "formula": "MV=PY; exact 1+π=(1+gM)(1+gV)/(1+gY); log growth ΔlnP=ΔlnM+ΔlnV−ΔlnY",
      "variables": "Money grows 10%, velocity falls 5%, real output grows 3%: price growth=(1.10×0.95)/1.03−1≈1.456%. The simple percentage-point approximation is 2%; exact compounding matters. Use one consistent monetary aggregate and output deflator.|Tiền tăng 10%, tốc độ giảm 5%, sản lượng thực tăng 3%: tăng giá=(1,10×0,95)/1,03−1≈1,456%. Xấp xỉ cộng điểm phần trăm là 2%; cần tính ghép chính xác. Dùng một tổng lượng tiền và chỉ số giảm phát nhất quán.",
      "evidence": "Wen and Arias (St. Louis Fed, 2014) document a sharp decline in monetary-base velocity after the financial crisis, explaining why base expansion was not matched by proportionate nominal GDP growth. Their descriptive decomposition does not identify a structural policy multiplier.|Wen và Arias (St. Louis Fed, 2014) ghi nhận tốc độ lưu thông tiền cơ sở giảm mạnh sau khủng hoảng, giải thích vì sao GDP danh nghĩa không tăng tỷ lệ thuận với tiền cơ sở. Phân rã mô tả không nhận dạng số nhân chính sách cấu trúc.",
      "application": "Stress-test inflation and real returns using money, output and velocity scenarios; distinguish base money from broad money and CPI from the GDP deflator.|Kiểm tra độ nhạy lạm phát và lợi suất thực theo tiền, sản lượng và tốc độ lưu thông; phân biệt tiền cơ sở với tiền rộng, CPI với chỉ số giảm phát GDP.",
      "criticism": "Velocity varies with interest rates, payment technology, liquidity demand and institutions; endogenous money and policy feedback complicate causal identification. Diagnostic: the exact growth identity differs from the sum approximation when changes are large. It holds for consistently measured nominal output and velocity defined as PY/M, but does not establish that a money increase independently causes inflation.|Tốc độ biến đổi theo lãi suất, công nghệ thanh toán, nhu cầu thanh khoản và thể chế; tiền nội sinh và phản ứng chính sách làm nhận dạng nhân quả phức tạp. Chẩn đoán: đồng nhất thức tăng trưởng chính xác khác xấp xỉ cộng khi thay đổi lớn. Đúng với sản lượng danh nghĩa đo nhất quán và tốc độ tiền định nghĩa PY/M, nhưng không chứng minh tăng tiền độc lập gây lạm phát.",
      "publication": "St. Louis Fed — What Does Money Velocity Tell Us about Low Inflation in the U.S.? ",
      "url": "https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us",
      "sourceType": "secondary",
      "references": [
        {
          "title": "St. Louis Fed — Money and Inflation Explained",
          "url": "https://www.stlouisfed.org/education/feducation-video-series/money-and-inflation-explained",
          "type": "Teaching reference"
        }
      ],
      "related": [
        "monetarism",
        "liquidity-preference",
        "ad-as"
      ],
      "decision": "The Duration Pressure"
    },
    {
      "id": "liquidity-preference",
      "cat": "macro",
      "title": "Liquidity Preference Theory|Lý thuyết ưa thích thanh khoản",
      "author": "John Maynard Keynes",
      "year": 1936,
      "nobel": null,
      "summary": "People hold money for transactions, precaution and portfolio reasons; interest rates affect the opportunity cost of holding money.|Con người giữ tiền vì giao dịch, phòng ngừa và danh mục; lãi suất tác động chi phí cơ hội nắm giữ tiền.",
      "mechanism": "Keynes distinguishes transaction and precautionary balances from speculative money holdings. In a simplified fixed-price money market, higher income raises money demand and a higher opportunity cost of money lowers it. With given real money supply, the interest rate adjusts; modern central banks often target rates instead of fixing a money quantity.|Keynes phân biệt số dư giao dịch và phòng ngừa với giữ tiền đầu cơ. Trong thị trường tiền giản lược giá cố định, thu nhập cao tăng cầu tiền, chi phí cơ hội tiền cao giảm cầu. Với cung tiền thực cho trước, lãi suất điều chỉnh; ngân hàng trung ương hiện đại thường nhắm lãi suất thay vì cố định lượng tiền.",
      "formula": "M/P=L(Y,i)=kY−hi; i=(kY−M/P)/h, k,h>0",
      "variables": "Y=200, k=0.5, h=10, real balances=60: i=(100−60)/10=4 percentage points. Raise balances to 70 holding Y fixed: i=3. This is a linear illustration of money-market equilibrium, not a forecast or a complete liquidity-trap model.|Y=200, k=0,5, h=10, số dư thực=60: i=(100−60)/10=4 điểm %. Tăng số dư lên 70 giữ Y cố định: i=3. Đây là minh họa tuyến tính cân bằng tiền tệ, không phải dự báo hoặc mô hình bẫy thanh khoản đầy đủ.",
      "evidence": "The St. Louis Fed 2014 account of declining monetary-base velocity discusses greater demand for liquidity when short-term rates were near zero. This is consistent with mechanisms of liquidity preference, but does not uniquely establish the Keynesian model.|Bài St. Louis Fed 2014 về tốc độ tiền cơ sở giảm bàn cầu thanh khoản tăng khi lãi suất ngắn hạn gần 0. Điều này phù hợp với cơ chế ưa thích thanh khoản, nhưng không chứng minh riêng mô hình Keynes.",
      "application": "Distinguish cash buffers, opportunity cost of cash, funding liquidity and market liquidity in treasury and fixed-income analysis.|Phân biệt dự trữ tiền, chi phí cơ hội tiền, thanh khoản tài trợ và thanh khoản thị trường khi phân tích ngân quỹ và trái phiếu.",
      "criticism": "Interest-bearing money, bank intermediation, monetary operating frameworks and multiple asset yields complicate the single-rate model. A preference for cash is not the same as a term premium.|Tiền sinh lãi, trung gian ngân hàng, cơ chế điều hành tiền tệ và nhiều lợi suất làm mô hình một lãi suất phức tạp. Ưa giữ tiền không đồng nghĩa phần bù kỳ hạn.",
      "publication": "Keynes — The General Theory, Chapter 15",
      "url": "https://www.hetwebsite.net/het/texts/keynes/gt/chap15.htm",
      "sourceType": "original",
      "references": [
        {
          "title": "Wen & Arias (2014), St. Louis Fed",
          "url": "https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us",
          "type": "Historical data discussion"
        }
      ],
      "related": [
        "keynes",
        "is-lm",
        "quantity-money",
        "bankrun"
      ],
      "decision": "The Duration Pressure"
    },
    {
      "id": "permanent-income",
      "cat": "macro",
      "title": "Permanent Income Hypothesis|Giả thuyết thu nhập thường xuyên",
      "author": "Milton Friedman",
      "year": 1957,
      "nobel": 1976,
      "summary": "Consumption responds to expected durable resources more than purely temporary income changes in the baseline model.|Tiêu dùng phản ứng với nguồn lực kỳ vọng bền vững mạnh hơn biến động thu nhập nhất thời trong mô hình cơ sở.",
      "mechanism": "Distinguish permanent income from transitory income. A forward-looking household smooths consumption across time given wealth, expected labor income, borrowing access, preferences and interest rates. Later optimizing models express smoothing with an Euler equation; they are not identical to every assumption in Friedman's original work.|Phân biệt thu nhập thường xuyên và nhất thời. Hộ gia đình hướng tương lai san bằng tiêu dùng theo tài sản, thu nhập lao động kỳ vọng, khả năng vay, sở thích và lãi suất. Mô hình tối ưu về sau biểu diễn bằng phương trình Euler; không đồng nhất mọi giả định với công trình gốc Friedman.",
      "formula": "For constant real consumption over T periods: C=PV(resources)/Σ[t=1…T](1+r)^(-t)",
      "variables": "At r=0 and 20 remaining periods, an unexpected one-time income bonus of 2,000 raises equal consumption by 100 per period, while a permanent extra 2,000 each period raises it by 2,000 per period, with no borrowing constraint or bequest. For a two-period end-of-period consumption example, resources are income 80 at t=1 and 132 at t=2, no initial wealth and r=.10. PV resources=80/1.1+132/1.1²≈181.82; equal-consumption annuity factor=1/1.1+1/1.1²≈1.7355, so C≈104.76 each period. At t=1 borrowing 24.76 finances consumption, and repayment 27.24 leaves 104.76 at t=2. If borrowing is prohibited, the equal-consumption plan is infeasible; with preferences favoring smoothing as in this benchmark the constrained plan can instead consume 80 then 132. Equal consumption itself requires compatible preferences and discounting, not just the budget identity.|Tại r=0 và 20 kỳ còn lại, khoản thưởng bất ngờ một lần 2.000 tăng tiêu dùng đều 100 mỗi kỳ, còn tăng thu nhập thường xuyên 2.000 mỗi kỳ tăng tiêu dùng 2.000 mỗi kỳ, không hạn chế vay hoặc di sản. Ví dụ tiêu dùng cuối kỳ hai kỳ: nguồn lực là thu nhập 80 tại t=1 và 132 tại t=2, không tài sản ban đầu và r=0,10. Hiện giá nguồn lực=80/1,1+132/1,1²≈181,82; hệ số niên kim tiêu dùng đều=1/1,1+1/1,1²≈1,7355, nên C≈104,76 mỗi kỳ. Tại t=1 vay 24,76 tài trợ tiêu dùng và trả 27,24 để còn 104,76 ở t=2. Nếu cấm vay, kế hoạch tiêu dùng đều không khả thi; với sở thích làm phẳng tương thích chuẩn này, kế hoạch bị ràng buộc có thể tiêu 80 rồi 132. Tiêu dùng bằng nhau còn đòi sở thích và chiết khấu tương thích, không chỉ đồng nhất thức ngân sách.",
      "evidence": "Friedman (1957) compares predictions with budget and time-series evidence. Hall (1978) derives stochastic implications under additional assumptions and reports support for a modified model; later tests examine departures from the simple random-walk prediction.|Friedman (1957) so dự đoán với dữ liệu ngân sách và chuỗi thời gian. Hall (1978) suy ra hệ quả ngẫu nhiên dưới giả định bổ sung và ghi nhận hỗ trợ mô hình sửa đổi; kiểm định sau xem xét lệch dự đoán bước ngẫu nhiên đơn giản.",
      "application": "Distinguish one-off rebates from lasting wage changes in consumer-sector earnings forecasts; assess credit constraints before assuming low spending response to temporary shocks.|Phân biệt hoàn tiền một lần với tăng lương bền vững khi dự báo lợi nhuận ngành tiêu dùng; đánh giá hạn chế tín dụng trước khi giả định phản ứng chi thấp với cú sốc tạm thời.",
      "criticism": "Liquidity constraints, precautionary saving, uncertainty and heterogeneous marginal propensities to consume matter. Random-walk consumption is not implied without restrictive extra assumptions.|Hạn chế thanh khoản, tiết kiệm phòng ngừa, bất định và xu hướng tiêu dùng cận biên khác nhau rất quan trọng. Tiêu dùng bước ngẫu nhiên không suy ra nếu thiếu giả định bổ sung chặt.",
      "publication": "Friedman (1957), The Permanent Income Hypothesis",
      "url": "https://www.nber.org/books-and-chapters/theory-consumption-function/permanent-income-hypothesis",
      "sourceType": "original",
      "references": [
        {
          "title": "Hall (1978), Theory and Evidence",
          "url": "https://www.journals.uchicago.edu/doi/10.1086/260724?mobileUi=0",
          "type": "Empirical study — indexed abstract"
        },
        {
          "title": "Friedman (1957), budget studies",
          "url": "https://www.nber.org/books-and-chapters/theory-consumption-function/consistency-permanent-income-hypothesis-existing-evidence-relation-between-consumption-and-income",
          "type": "Original evidence chapter"
        }
      ],
      "related": [
        "life-cycle",
        "multiplier",
        "rational-expectations"
      ],
      "decision": ""
    },
    {
      "id": "life-cycle",
      "cat": "macro",
      "title": "Life-Cycle Hypothesis|Giả thuyết vòng đời",
      "author": "Franco Modigliani; Richard Brumberg",
      "year": 1954,
      "nobel": 1985,
      "summary": "Households plan saving and consumption across working life and retirement, rather than consuming only current income.|Hộ gia đình lập kế hoạch tiết kiệm và tiêu dùng suốt thời gian làm việc và nghỉ hưu thay vì chỉ tiêu thu nhập hiện tại.",
      "mechanism": "A simple finite-horizon household allocates wealth and expected earnings across remaining periods subject to a lifetime budget. Saving during high-income years can finance consumption after earnings decline. Aggregate saving depends on income growth, population age structure, wealth and institutional arrangements, not age alone.|Hộ gia đình hữu hạn kỳ phân bổ tài sản và thu nhập kỳ vọng qua các kỳ còn lại dưới ràng buộc ngân sách trọn đời. Tiết kiệm năm thu nhập cao tài trợ tiêu dùng khi thu nhập giảm. Tiết kiệm tổng thể phụ thuộc tăng thu nhập, cơ cấu tuổi, tài sản và thể chế, không chỉ tuổi.",
      "formula": "With r=0, no bequest and equal consumption: C=(W+ΣYt)/T; saving in period t=Yt−C",
      "variables": "Initial wealth=100, earnings=50 each year for 20 working years, retirement=10 years with no earnings. Total resources=1,100; C=1,100/30≈36.67. Working-year saving≈13.33; retirement starts with ≈366.67 and draws down that amount over ten years, assuming exact unrounded values.|Tài sản ban đầu=100, thu nhập=50/năm trong 20 năm làm việc, nghỉ hưu 10 năm không thu nhập. Tổng nguồn lực=1.100; C=1.100/30≈36,67. Tiết kiệm năm làm việc≈13,33; tài sản đầu nghỉ hưu≈366,67 và rút hết trong 10 năm, dùng giá trị chưa làm tròn.",
      "evidence": "Modigliani's 1985 prize lecture reviews individual and aggregate empirical implications. Hall (1978) tests a later stochastic life-cycle/permanent-income framework. These studies motivate further testing with household wealth and consumption data.|Bài giảng Nobel 1985 của Modigliani tổng quan hệ quả thực nghiệm cấp cá nhân và tổng thể. Hall (1978) kiểm định khung ngẫu nhiên vòng đời/thu nhập thường xuyên về sau. Các nghiên cứu thúc đẩy kiểm định thêm với dữ liệu tài sản và tiêu dùng hộ.",
      "application": "Connect financial planning horizons to asset allocation and retirement spending assumptions; evaluate demographic scenarios for long-term sector demand.|Liên hệ kỳ hạn lập kế hoạch tài chính với phân bổ tài sản và giả định chi tiêu nghỉ hưu; đánh giá nhân khẩu học cho cầu ngành dài hạn.",
      "criticism": "Longevity uncertainty, bequests, pensions, borrowing constraints and precautionary motives can prevent the simple full-decumulation prediction.|Bất định tuổi thọ, di sản, lương hưu, hạn chế vay và động cơ phòng ngừa có thể khiến dự đoán rút hết tài sản giản lược không đúng.",
      "publication": "Modigliani — Life Cycle, Individual Thrift and the Wealth of Nations (1985 lecture)",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1985/modigliani/lecture/",
      "sourceType": "original",
      "references": [
        {
          "title": "Modigliani (1986), American Economic Review record",
          "url": "https://ideas.repec.org/a/aea/aecrev/v76y1986i3p297-313.html",
          "type": "Research review — indexed record"
        },
        {
          "title": "Hall (1978)",
          "url": "https://www.journals.uchicago.edu/doi/10.1086/260724?mobileUi=0",
          "type": "Empirical study — indexed abstract"
        }
      ],
      "related": [
        "permanent-income",
        "consumer-choice"
      ],
      "decision": ""
    },
    {
      "id": "rational-expectations",
      "cat": "macro",
      "title": "Rational Expectations|Kỳ vọng hợp lý",
      "author": "John F. Muth; Robert Lucas",
      "year": 1961,
      "nobel": 1995,
      "summary": "Forecasts are consistent with the probability law of a specified economic model conditional on the relevant information set.|Dự báo nhất quán với quy luật xác suất của mô hình kinh tế xác định, có điều kiện theo tập thông tin liên quan.",
      "mechanism": "Expectations affect choices, which can affect equilibrium outcomes. Model-consistent expectations require forecast errors to have conditional mean zero under the maintained model; agents can still make large errors when shocks occur. This assumption differs from perfect foresight, adaptive expectations and a guarantee of efficient markets.|Kỳ vọng tác động lựa chọn, từ đó tác động cân bằng. Kỳ vọng nhất quán mô hình yêu cầu sai số dự báo có trung bình có điều kiện bằng 0 theo mô hình duy trì; vẫn có sai số lớn khi cú sốc xảy ra. Giả định khác biết trước hoàn hảo, kỳ vọng thích nghi và bảo đảm thị trường hiệu quả.",
      "formula": "xᵉ(t+1)=E[x(t+1)|I_t]; E[x(t+1)−xᵉ(t+1)|I_t]=0",
      "variables": "Conditional outcomes 90 and 120 have probabilities 0.4 and 0.6. Expected value=108. Errors are −18 and +12; expected error=−7.2+7.2=0, although neither realized outcome equals the forecast.|Kết quả có điều kiện 90 và 120 có xác suất 0,4 và 0,6. Kỳ vọng=108. Sai số −18 và +12; sai số kỳ vọng=−7,2+7,2=0, dù không kết quả thực nào bằng dự báo.",
      "evidence": "Muth (1961) develops the theoretical hypothesis in a market with production lags. The 2026 Economic Journal discussion examines difficulties of using rational expectations in heterogeneous-agent settings. Such criticism is distinct from a direct survey-based test of expectations.|Muth (1961) phát triển giả thuyết lý thuyết trong thị trường có độ trễ sản xuất. Thảo luận Economic Journal 2026 xem xét khó khăn của kỳ vọng hợp lý trong mô hình tác nhân không đồng nhất. Phê bình này khác kiểm định trực tiếp kỳ vọng bằng khảo sát.",
      "application": "Separate news surprises from expected announcements and compare forecast errors conditional on the information available at the decision date.|Tách tin bất ngờ khỏi công bố đã dự kiến và so sai số dự báo theo thông tin có tại ngày quyết định.",
      "criticism": "Information acquisition is costly, beliefs differ and the model can be misspecified. Conditional unbiasedness is joint with assumptions about the information set and model.|Thu thập thông tin tốn kém, niềm tin khác nhau và mô hình có thể sai. Không chệch có điều kiện gắn với giả định tập thông tin và mô hình.",
      "publication": "Muth (1961), Rational Expectations and the Theory of Price Movements",
      "url": "https://doi.org/10.2307/1909635",
      "sourceType": "original",
      "references": [
        {
          "title": "The Trouble with Rational Expectations in Heterogeneous Agent Models",
          "url": "https://academic.oup.com/ej/article/136/676/1173/8323145",
          "type": "Research discussion — indexed result"
        }
      ],
      "related": [
        "new-classical",
        "lucas-critique",
        "expectations-phillips"
      ],
      "decision": ""
    },
    {
      "id": "lucas-critique",
      "cat": "macro",
      "title": "Lucas Critique|Phê bình Lucas",
      "author": "Robert E. Lucas Jr.",
      "year": 1976,
      "nobel": 1995,
      "summary": "Historical reduced-form relationships may change when the policy rules that influence private behavior change.|Quan hệ dạng rút gọn lịch sử có thể thay đổi khi quy tắc chính sách chi phối hành vi tư nhân thay đổi.",
      "mechanism": "An estimated relationship summarizes behavior under a particular policy regime. If households or firms change expectations and decisions after a new rule, its coefficients may no longer describe outcomes. Structural models aim to represent deeper preferences, technologies and constraints, but their invariance also requires testing.|Quan hệ ước lượng tóm tắt hành vi dưới một chế độ chính sách. Nếu hộ hoặc doanh nghiệp đổi kỳ vọng và quyết định sau quy tắc mới, hệ số có thể không còn mô tả kết quả. Mô hình cấu trúc cố biểu diễn sở thích, công nghệ và ràng buộc sâu hơn, nhưng tính bất biến vẫn cần kiểm định.",
      "formula": "Illustration: y−ȳ=α(π−Eπ); reduced-form effects depend on expectation formation",
      "variables": "With α=0.5 and initial expected inflation 2%, a surprise 4% inflation yields output gap 1 pp. If a persistent policy shift makes expected inflation 4%, the same actual inflation yields zero gap in this model. Extrapolating the historical response would overstate output by 1 pp.|Với α=0,5 và kỳ vọng ban đầu 2%, lạm phát bất ngờ 4% cho khoảng cách sản lượng 1 điểm %. Nếu đổi chính sách lâu dài làm kỳ vọng lên 4%, lạm phát thực tương tự cho khoảng cách 0 trong mô hình. Ngoại suy phản ứng lịch sử sẽ đánh giá cao sản lượng 1 điểm %.",
      "evidence": "The IMF's discussion of macroeconomic policy modeling explains why reduced-form models fitted to historical data may fail to accommodate behavioral changes. Lucas (1976) is a methodological argument, not proof that any particular coefficient will change by a specified amount.|Thảo luận IMF về mô hình chính sách vĩ mô giải thích vì sao mô hình dạng rút gọn khớp dữ liệu lịch sử có thể không phản ánh thay đổi hành vi. Lucas (1976) là lập luận phương pháp, không chứng minh hệ số cụ thể đổi một lượng xác định.",
      "application": "Re-estimate or stress-test historical inflation, interest-rate and earnings relationships after policy regime changes; distinguish temporary interventions from credible rule changes.|Ước lượng lại hoặc kiểm tra độ nhạy quan hệ lịch sử lạm phát, lãi suất và lợi nhuận sau đổi chế độ; phân biệt can thiệp tạm thời với đổi quy tắc đáng tin.",
      "criticism": "Structural parameters can also vary, learning can be gradual, and credible empirical identification is difficult. The critique does not establish that all reduced-form forecasts are useless.|Tham số cấu trúc cũng có thể đổi, học hỏi có thể chậm và nhận dạng thực nghiệm khó. Phê bình không chứng minh mọi dự báo dạng rút gọn vô ích.",
      "publication": "Lucas (1976), Econometric Policy Evaluation: A Critique",
      "url": "https://doi.org/10.1016/S0167-2231(76)80003-6",
      "sourceType": "original",
      "references": [
        {
          "title": "IMF — Philosophy and Approach",
          "url": "https://www.elibrary.imf.org/view/book/9781589063754/ch02.xml",
          "type": "Methodological context"
        }
      ],
      "related": [
        "rational-expectations",
        "new-classical",
        "expectations-phillips",
        "var"
      ],
      "decision": ""
    },
    {
      "id": "taylor-rule",
      "cat": "macro",
      "title": "Taylor Rule|Quy tắc Taylor",
      "author": "John B. Taylor",
      "year": 1993,
      "nobel": null,
      "summary": "A benchmark for nominal policy rates responding to inflation and economic slack.|Chuẩn tham chiếu lãi suất chính sách danh nghĩa phản ứng với lạm phát và khoảng cách sản lượng.",
      "mechanism": "The total response coefficient on observed inflation is 1.5 when other inputs are fixed. This is the Taylor principle in this rule; the ex ante real rate is approximately nominal interest minus expected inflation over the corresponding horizon, so its change also depends on expectations. The current-inflation proxy i−π is not necessarily the expected real rate. The rule is a benchmark, not a complete policy model.|Tổng hệ số phản ứng với lạm phát quan sát là 1,5 khi giữ các đầu vào khác cố định. Đây là nguyên lý Taylor trong quy tắc này; lãi suất thực kỳ vọng xấp xỉ lãi suất danh nghĩa trừ lạm phát kỳ vọng cùng kỳ hạn, nên thay đổi còn phụ thuộc vào kỳ vọng. Đại lượng đại diện i−π dùng lạm phát hiện tại không nhất thiết bằng lãi suất thực kỳ vọng. Quy tắc là chuẩn tham chiếu, không phải mô hình chính sách đầy đủ.",
      "formula": "i = r* + π + 0.5(π−π*) + 0.5x",
      "variables": "All rates in percentage points; x=100(Y−Y*)/Y*. With r*=2, π=4, π*=2, x=−2, i=6%. If inflation falls to 2 with other inputs unchanged, i=3%. If observed inflation rises from 2% to 3%, with r*=2%, π*=2% and x=0, the rule raises i from 4% to 5.5%. If expected inflation over the policy-rate horizon rises from 2% to 3%, the approximate ex ante real rate rises from 2% to 2.5%; if expectations rise instead to 4%, it falls to 1.5%. A smoothing extension is i_t=ρi_(t−1)+(1−ρ)i_target, with 0≤ρ<1. For previous rate 4%, Taylor target 6% and ρ=.75, current rate=4.5%. If the target stays at 6%, next rate=4.875%; the gap to target shrinks geometrically. The long-run response to a permanent inflation change under this rule is still the target response, whereas the immediate response is scaled by 1−ρ. A binding effective lower bound or changing expectations can alter actual policy transmission.|Mọi tỷ lệ tính theo điểm phần trăm; x=100(Y−Y*)/Y*. Với r*=2, π=4, π*=2, x=−2, i=6%. Nếu lạm phát giảm còn 2 và các biến khác giữ nguyên, i=3%. Nếu lạm phát quan sát tăng từ 2% lên 3%, với r*=2%, π*=2% và x=0, quy tắc nâng i từ 4% lên 5,5%. Nếu lạm phát kỳ vọng cùng kỳ hạn tăng từ 2% lên 3%, lãi suất thực kỳ vọng xấp xỉ tăng từ 2% lên 2,5%; nếu kỳ vọng thay vào đó tăng tới 4%, lãi suất thực giảm còn 1,5%. Mở rộng làm trơn lãi suất là i_t=ρi_(t−1)+(1−ρ)i_target, với 0≤ρ<1. Nếu lãi suất trước 4%, mục tiêu Taylor 6% và ρ=0,75, lãi hiện tại=4,5%. Nếu mục tiêu giữ 6%, kỳ sau=4,875%; khoảng cách tới mục tiêu giảm theo cấp số nhân. Phản ứng dài hạn với thay đổi lạm phát vĩnh viễn vẫn là phản ứng của mục tiêu, còn phản ứng ngay được nhân 1−ρ. Giới hạn dưới hiệu lực ràng buộc hoặc kỳ vọng đổi có thể làm khác truyền dẫn thực tế.",
      "evidence": "Taylor (1993) compares the rule with US policy in 1987–1992 and discusses historical episodes. The Federal Reserve's policy-rule overview notes the historical fit and limitations; fit is not causal evidence of optimality.|Taylor (1993) so quy tắc với chính sách Mỹ 1987–1992 và bàn các giai đoạn lịch sử. Tổng quan Fed ghi nhận độ khớp lịch sử và giới hạn; độ khớp không chứng minh tối ưu nhân quả.",
      "application": "Use alternative policy-rate scenarios to examine duration, funding costs and valuation; do not equate a rule prescription with an announced rate.|Dùng kịch bản lãi suất để phân tích duration, chi phí vốn và định giá; không đồng nhất mức quy tắc với lãi suất công bố.",
      "criticism": "Neutral rates and potential output are estimated with error; financial crises and effective lower bounds require additional tools. Diagnostic: holding the output gap and neutral rate fixed, inflation rising one percentage point raises the illustrative nominal rate by 1.5 points. Real-time output-gap revisions and effective lower bounds may make the prescription unsuitable; it is not a prediction of a policy meeting.|Lãi suất trung tính và sản lượng tiềm năng có sai số ước lượng; khủng hoảng tài chính và cận dưới hiệu lực cần công cụ bổ sung. Chẩn đoán: giữ khoảng cách sản lượng và lãi trung tính cố định, lạm phát tăng một điểm phần trăm nâng lãi danh nghĩa minh họa 1,5 điểm. Sửa số liệu khoảng cách sản lượng theo thời gian thực và cận dưới hiệu lực có thể làm mức quy tắc không phù hợp; không phải dự báo cuộc họp chính sách.",
      "publication": "Taylor (1993), Discretion versus Policy Rules in Practice",
      "url": "https://web.stanford.edu/~johntayl/Papers/Discretion.PDF",
      "sourceType": "original",
      "references": [
        {
          "title": "Federal Reserve — Policy Rules",
          "url": "https://www.federalreserve.gov/monetarypolicy/policy-rules-and-how-policymakers-use-them.htm",
          "type": "Official policy reference"
        }
      ],
      "related": [
        "new-keynesian",
        "is-lm",
        "lucas-critique"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "financial-accelerator",
      "cat": "macro",
      "title": "Financial Accelerator|Cơ chế khuếch đại tài chính",
      "author": "Ben Bernanke; Mark Gertler; Simon Gilchrist",
      "year": 1998,
      "nobel": 2022,
      "summary": "Credit frictions can amplify an initial shock through borrower balance sheets and financing costs.|Ma sát tín dụng có thể khuếch đại cú sốc ban đầu qua bảng cân đối và chi phí tài trợ.",
      "mechanism": "When collateral or net worth falls, lenders may demand higher external finance premiums because of agency and information costs. Lower investment and output may further weaken net worth. The feedback depends on leverage, contracts and the macroeconomic environment.|Khi tài sản bảo đảm hoặc vốn ròng giảm, bên cho vay có thể yêu cầu phần bù tài trợ ngoài cao hơn vì chi phí đại diện và thông tin. Đầu tư và sản lượng giảm có thể tiếp tục làm yếu vốn ròng. Phản hồi phụ thuộc đòn bẩy, hợp đồng và môi trường vĩ mô.",
      "formula": "Illustrative balance sheet: N=A−D; leverage=A/N; interest expense=D×(r+spread)",
      "variables": "Assets A=100, debt D=60, net worth N=40, leverage=2.5. After assets fall to 80, N=20 and leverage=4. If a floating borrowing spread rises from 2% to 5% on all 60 debt, annual interest expense increases by 1.8. This is a simplified illustration, not the original calibrated model. Add a collateral constraint D≤mA with loan-to-value ceiling m=.7. Initial A=100,D=60 leaves borrowing headroom 10. After A falls to 80, the ceiling is 56 and the existing loan exceeds it by 4, if this covenant applies continuously. A forced repayment of 4 requires liquid funds or asset sales; with asset sales at carrying value, both debt and collateral shrink, so selling only 4 of pledged assets would not restore the ratio. Solving (60−s)≤.7(80−s) gives s≥13.33 in this toy liquidation case. Contract design and recovery prices determine whether this mechanism actually operates.|Tài sản A=100, nợ D=60, vốn ròng N=40, đòn bẩy=2,5. Khi tài sản giảm còn 80, N=20 và đòn bẩy=4. Nếu phần bù lãi vay thả nổi tăng từ 2% lên 5% trên toàn bộ nợ 60, chi phí lãi năm tăng 1,8. Đây là minh họa giản lược, không phải mô hình hiệu chỉnh gốc. Thêm ràng buộc tài sản bảo đảm D≤mA với trần tỷ lệ vay trên giá trị m=0,7. Ban đầu A=100,D=60 còn dư địa vay 10. Sau A giảm còn 80, trần là 56 và nợ hiện hữu vượt 4 nếu điều khoản áp dụng liên tục. Trả nợ bắt buộc 4 cần tiền thanh khoản hoặc bán tài sản; nếu bán đúng giá ghi nhận, cả nợ lẫn tài sản bảo đảm giảm, nên chỉ bán 4 tài sản cầm cố không khôi phục tỷ lệ. Giải (60−s)≤0,7(80−s) cho s≥13,33 trong trường hợp thanh lý minh họa. Thiết kế hợp đồng và giá thu hồi quyết định cơ chế có thực sự xảy ra.",
      "evidence": "Bernanke, Gertler and Gilchrist (1994) review flight-to-quality predictions and present panel evidence from large and small manufacturing firms. Their 1998 working paper develops a quantitative equilibrium model; calibration is not independent causal identification.|Bernanke, Gertler và Gilchrist (1994) tổng quan dự đoán dịch chuyển tín dụng về chất lượng cao và trình bày dữ liệu bảng doanh nghiệp sản xuất lớn và nhỏ. Working paper 1998 xây dựng mô hình cân bằng định lượng; hiệu chỉnh không phải nhận dạng nhân quả độc lập.",
      "application": "Stress-test collateral values, refinancing spreads, covenant headroom and interest coverage together rather than independently.|Kiểm tra sức chịu đựng giá trị bảo đảm, chênh lệch tái tài trợ, dư địa điều khoản nợ và khả năng trả lãi đồng thời.",
      "criticism": "Fixed-rate debt, hedging, equity issuance and policy support may weaken the loop. Correlated credit and output movements do not by themselves establish causality.|Nợ lãi cố định, phòng hộ, phát hành vốn và hỗ trợ chính sách có thể làm yếu vòng phản hồi. Tương quan tín dụng và sản lượng không tự xác lập nhân quả.",
      "publication": "Bernanke, Gertler & Gilchrist (1998), NBER WP 6455",
      "url": "https://www.nber.org/papers/w6455",
      "sourceType": "original",
      "references": [
        {
          "title": "Financial Accelerator and the Flight to Quality (1994)",
          "url": "https://www.nber.org/papers/w4789",
          "type": "Empirical paper — abstract reviewed"
        }
      ],
      "related": [
        "bankrun",
        "is-lm",
        "ad-as"
      ],
      "decision": "The Confidence Run"
    },
    {
      "id": "rbc",
      "cat": "macro",
      "title": "Real Business Cycle Theory|Lý thuyết chu kỳ kinh doanh thực",
      "author": "Finn Kydland; Edward Prescott",
      "year": 1982,
      "nobel": 2004,
      "summary": "Real shocks can propagate through optimizing labor, consumption and investment decisions.|Cú sốc thực có thể lan truyền qua quyết định tối ưu lao động, tiêu dùng và đầu tư.",
      "mechanism": "The baseline assumes competitive markets, flexible prices, intertemporal optimization, capital accumulation and stochastic productivity. Technology changes output and expected returns; labor and investment responses depend on preferences and shock persistence.|Mô hình cơ sở giả định cạnh tranh, giá linh hoạt, tối ưu liên thời gian, tích lũy vốn và năng suất ngẫu nhiên. Công nghệ đổi sản lượng và lợi tức kỳ vọng; phản ứng lao động và đầu tư tùy sở thích và độ dai dẳng cú sốc.",
      "formula": "Yₜ=AₜKₜ^αLₜ^(1−α); Kₜ₊₁=(1−δ)Kₜ+Iₜ",
      "variables": "A=1,K=L=100, α=.33 gives Y=100. A increases 2% with inputs fixed: Y=102. δ=.05, I=8 imply next capital=103. Impact accounting, not a solved equilibrium. Growth-accounting illustration from the Cobb–Douglas production function: ΔlnY=ΔlnA+αΔlnK+(1−α)ΔlnL for fixed α. If productivity rises 2%, capital 3%, and labor 1%, with α=.33, exact output growth is 1.02×1.03^.33×1.01^.67−1≈3.69%. The first-order percentage approximation is 3.66%. A measured Solow residual is an accounting residual under assumptions on factor shares and inputs; it may reflect utilization, measurement error or omitted inputs as well as technology. This calculation does not solve labor supply or the equilibrium response to a technology shock.|A=1,K=L=100, α=0,33 cho Y=100. A tăng 2% giữ đầu vào cố định: Y=102. δ=0,05, I=8 cho vốn kỳ sau=103. Đây là tính tác động, không phải nghiệm cân bằng. Minh họa hạch toán tăng trưởng từ hàm Cobb–Douglas: ΔlnY=ΔlnA+αΔlnK+(1−α)ΔlnL với α cố định. Nếu năng suất tăng 2%, vốn 3% và lao động 1%, với α=0,33, tăng sản lượng chính xác là 1,02×1,03^0,33×1,01^0,67−1≈3,69%. Xấp xỉ phần trăm bậc nhất là 3,66%. Phần dư Solow đo được là phần dư hạch toán dưới giả định tỷ trọng yếu tố và đầu vào; có thể phản ánh sử dụng công suất, sai số đo hoặc đầu vào bỏ sót ngoài công nghệ. Phép tính không giải cung lao động hay phản ứng cân bằng với cú sốc công nghệ.",
      "evidence": "Kydland and Prescott compare simulated cycle moments with observed series. Galí (1999) finds technology innovations associated with lower employment in many countries under his identification assumptions, challenging a simple positive hours response.|Kydland và Prescott so mô men chu kỳ mô phỏng với chuỗi quan sát. Galí (1999) ghi nhận cú sốc công nghệ đi kèm việc làm giảm ở nhiều nước dưới giả định nhận dạng, thách thức phản ứng giờ làm dương đơn giản.",
      "application": "Stress-test productivity and capital-intensive firms' cyclical cash flows; distinguish demand shocks.|Kiểm tra năng suất và dòng tiền chu kỳ doanh nghiệp thâm dụng vốn; phân biệt cú sốc cầu.",
      "criticism": "Labor-supply assumptions, shock identification, nominal rigidity and finance matter; not every recession is an efficient response to technology.|Giả định cung lao động, nhận dạng cú sốc, độ cứng danh nghĩa và tài chính quan trọng; không phải mọi suy thoái là phản ứng hiệu quả với công nghệ.",
      "publication": "Kydland & Prescott (1982), Time to Build and Aggregate Fluctuations",
      "url": "https://doi.org/10.2307/1913386",
      "sourceType": "original",
      "references": [
        {
          "title": "Galí — Technology, Employment, and the Business Cycle",
          "url": "https://www.nber.org/papers/w5721",
          "type": "Empirical counterpoint"
        }
      ],
      "related": [
        "solow",
        "new-classical",
        "nk-dsge"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "nk-dsge",
      "cat": "macro",
      "title": "New Keynesian DSGE|Mô hình DSGE Keynes mới",
      "author": "Michael Woodford; Jordi Galí; Frank Smets; Rafael Wouters and others",
      "year": 2007,
      "nobel": null,
      "summary": "Dynamic stochastic general equilibrium models link forward-looking choices, market clearing and explicit frictions.|Mô hình cân bằng tổng thể động ngẫu nhiên liên kết lựa chọn hướng tương lai, cân bằng thị trường và ma sát rõ ràng.",
      "mechanism": "A canonical three-equation model combines intertemporal demand, a forward-looking Phillips curve and a policy rule. Sticky prices allow real monetary effects. Larger estimated models include capital, wage rigidity, adjustment costs and several shocks. Determinacy depends on the full specification.|Mô hình ba phương trình chuẩn kết hợp cầu liên thời gian, Phillips hướng tương lai và quy tắc chính sách. Giá cứng tạo tác động tiền tệ thực. Mô hình lớn thêm vốn, lương cứng, chi phí điều chỉnh và nhiều cú sốc. Tính xác định phụ thuộc đặc tả đầy đủ.",
      "formula": "xₜ=Eₜxₜ₊₁−(iₜ−Eₜπₜ₊₁−rₜⁿ)/σ; πₜ=βEₜπₜ₊₁+κxₜ+uₜ (consistent deviations)",
      "variables": "For the demand equation using rate levels, expected next gap=0, i=4%, expected inflation=2%, natural real rate=1%, σ=2: x=−.5 pp. In the inflation-deviation equation with expected next deviation=0, κ=.1 and u=.2 pp, current deviation=.15 pp. Conditional calculation, not a full equilibrium. The numerical illustration assumes steady-state inflation of 2%: expected next inflation level 2% corresponds to zero deviation; current deviation +0.15 pp implies level 2.15%. Demand uses the rate-level gap relative to the natural real rate; the Phillips curve uses deviations. This is conditional on expectations, not a solved policy-rule equilibrium. Solve a one-period conditional policy system in deviations from steady state: future expected inflation and output gap are zero, σ=2, κ=.1, natural real-rate deviation=0, cost-push shock u=1 pp, and nominal policy-rate deviation i=1.5π+.5x. Demand gives x=−i/2 and supply π=.1x+1. Substitution gives 2.65x=−1.5, hence x≈−.5660 pp, π≈.9434 pp and i≈1.1321 pp. These are simultaneous conditional deviations, not rate levels or a full rational-expectations equilibrium; determinacy requires solving the dynamic system and specifying shock processes and policy.|Với phương trình cầu dùng mức lãi, khoảng cách kỳ vọng kỳ sau=0, i=4%, lạm phát kỳ vọng=2%, lãi thực tự nhiên=1%, σ=2: x=−0,5 điểm %. Trong phương trình lệch lạm phát với lệch kỳ vọng=0, κ=0,1 và u=0,2 điểm %, lệch hiện tại=0,15 điểm %. Tính có điều kiện, không phải cân bằng đầy đủ. Ví dụ giả định lạm phát trạng thái ổn định 2%: kỳ vọng lạm phát kỳ sau 2% tương ứng độ lệch 0; độ lệch hiện tại +0,15 điểm phần trăm tương ứng mức 2,15%. Phương trình cầu dùng chênh lệch lãi suất thực so với lãi suất tự nhiên; Phillips dùng độ lệch. Đây là phép tính có điều kiện, không phải nghiệm cân bằng của quy tắc chính sách. Giải hệ chính sách có điều kiện một kỳ theo độ lệch khỏi trạng thái dừng: kỳ vọng lạm phát và khoảng cách sản lượng kỳ sau bằng 0, σ=2, κ=0,1, độ lệch lãi thực tự nhiên=0, cú sốc chi phí u=1 điểm phần trăm, và độ lệch lãi danh nghĩa i=1,5π+0,5x. Cầu cho x=−i/2 và cung π=0,1x+1. Thế vào cho 2,65x=−1,5, nên x≈−0,5660 điểm phần trăm, π≈0,9434 và i≈1,1321. Đây là độ lệch đồng thời có điều kiện, không phải mức lãi hay cân bằng kỳ vọng hợp lý đầy đủ; tính xác định đòi giải hệ động và đặc tả quá trình cú sốc và chính sách.",
      "evidence": "Smets and Wouters (2007) estimate a US macro model using Bayesian methods to examine business-cycle shocks. Results depend on priors, shock specification and data.|Smets và Wouters (2007) ước lượng mô hình vĩ mô Mỹ bằng Bayes để nghiên cứu cú sốc chu kỳ. Kết quả phụ thuộc tiên nghiệm, đặc tả cú sốc và dữ liệu.",
      "application": "Build coherent demand, inflation, interest-rate and earnings scenarios with feedback.|Xây dựng kịch bản cầu, lạm phát, lãi suất và lợi nhuận nhất quán có phản hồi.",
      "criticism": "Linearization, representative agents, shock identification and missing crisis dynamics limit applications; solve expectations and test robustness.|Tuyến tính hóa, tác nhân đại diện, nhận dạng cú sốc và thiếu động lực khủng hoảng hạn chế ứng dụng; cần giải kỳ vọng và kiểm tra độ vững.",
      "publication": "Smets & Wouters (2007), Shocks and Frictions in US Business Cycles",
      "url": "https://pubs.aeaweb.org/doi/abs/10.1257/aer.97.3.586",
      "sourceType": "original",
      "references": [
        {
          "title": "Royal Swedish Academy of Sciences — 2026 prize announcement (12 October)",
          "url": "https://www.kva.se/en/news/the-prize-in-economic-sciences-2026/",
          "type": "Official award context"
        }
      ],
      "related": [
        "new-keynesian",
        "rbc",
        "taylor-rule",
        "expectations-phillips"
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "ricardian-equivalence",
      "cat": "macro",
      "title": "Ricardian Equivalence|Tương đương Ricardo",
      "author": "David Ricardo; Robert Barro",
      "year": 1974,
      "nobel": null,
      "summary": "Under restrictive assumptions, debt versus tax financing of the same spending path does not change household consumption.|Dưới giả định chặt, tài trợ cùng quỹ đạo chi tiêu bằng nợ thay thuế không đổi tiêu dùng hộ.",
      "mechanism": "Forward-looking households save debt-financed tax cuts to cover future lump-sum taxes. The benchmark requires aligned horizons or effective intergenerational links, adequate capital markets, unchanged spending and compatible discounting. It does not claim spending never affects demand.|Hộ hướng tương lai tiết kiệm giảm thuế tài trợ nợ để trả thuế trọn gói sau này. Chuẩn cần kỳ hạn phù hợp hoặc liên kết thế hệ hiệu quả, thị trường vốn đầy đủ, chi tiêu không đổi và chiết khấu tương thích. Không khẳng định chi tiêu không bao giờ tác động cầu.",
      "formula": "ΔT₀=−B; ΔT₁=(1+r)B; PV(Δtaxes)=−B+ΔT₁/(1+r)=0",
      "variables": "Tax cut=100, one-year debt rate=5%, future tax=105. PV=100. In the benchmark, saving the full 100 covers future tax. A contrasting liquidity-constraint illustration: a household has income 50 now and 155 next period, cannot borrow, receives a 20 tax cut today and owes 21 additional tax next period at 5%. Lifetime present-value resources are unchanged: 50+155/1.05=70+134/1.05. An unconstrained household can keep its old plan, but a previously constrained household may increase current consumption because the first-period feasible budget expands. The size of that increase depends on preferences and constraints; unchanged present-value wealth is not enough to conclude unchanged consumption.|Giảm thuế=100, lãi nợ một năm=5%, thuế sau=105. Hiện giá=100. Trong chuẩn, tiết kiệm đủ 100 bù thuế tương lai. Minh họa đối lập về ràng buộc thanh khoản: hộ có thu nhập 50 hôm nay và 155 kỳ sau, không được vay, nhận giảm thuế 20 hôm nay và nợ thêm thuế 21 kỳ sau tại 5%. Hiện giá nguồn lực cả đời không đổi: 50+155/1,05=70+134/1,05. Hộ không bị ràng buộc có thể giữ kế hoạch cũ, nhưng hộ trước đây bị ràng buộc có thể tăng tiêu dùng hiện tại vì ngân sách kỳ đầu mở rộng. Mức tăng phụ thuộc sở thích và ràng buộc; tài sản hiện giá không đổi chưa đủ kết luận tiêu dùng không đổi.",
      "evidence": "Johnson, Parker and Souleles investigate US 2001 tax rebates and find spending responses inconsistent with all households saving the entire rebate. The episode is not a clean test of every debt-neutrality assumption.|Johnson, Parker và Souleles nghiên cứu hoàn thuế Mỹ 2001 và ghi nhận phản ứng chi tiêu không phù hợp việc mọi hộ tiết kiệm toàn bộ. Đợt hoàn thuế không kiểm định sạch mọi giả định trung lập nợ.",
      "application": "Model heterogeneous spending propensities and credit access in fiscal scenarios.|Mô hình hóa xu hướng chi tiêu khác nhau và tiếp cận tín dụng trong kịch bản tài khóa.",
      "criticism": "Distortionary taxes, finite horizons, uncertainty, borrowing constraints and bond liquidity services may break equivalence.|Thuế méo mó, kỳ hạn hữu hạn, bất định, hạn chế vay và dịch vụ thanh khoản trái phiếu có thể phá vỡ tương đương.",
      "publication": "Barro (1974), Are Government Bonds Net Wealth?",
      "url": "https://dash.harvard.edu/entities/publication/73120378-8324-6bd4-e053-0100007fdf3b",
      "sourceType": "original",
      "references": [
        {
          "title": "Johnson, Parker & Souleles — Household Expenditure and the Income Tax Rebates of 2001",
          "url": "https://www.nber.org/papers/w10784",
          "type": "Empirical study"
        }
      ],
      "related": [
        "permanent-income",
        "life-cycle",
        "multiplier",
        "fiscal-price-level"
      ],
      "decision": ""
    },
    {
      "id": "fiscal-price-level",
      "cat": "macro",
      "title": "Fiscal Theory of the Price Level|Lý thuyết tài khóa về mức giá",
      "author": "Eric Leeper; Christopher Sims; Michael Woodford and others",
      "year": 1991,
      "nobel": null,
      "summary": "In certain monetary–fiscal regimes, the real value of nominal government liabilities adjusts to expected discounted fiscal backing.|Trong một số chế độ tiền tệ–tài khóa, giá trị thực nghĩa vụ danh nghĩa chính phủ điều chỉnh theo bảo chứng tài khóa chiết khấu kỳ vọng.",
      "mechanism": "A simplified valuation condition equates real market value of nominal debt to the expected present value of primary surpluses under suitable no-bubble and discounting assumptions. Under nonadjusting fiscal surpluses and a compatible monetary regime, prices may revalue debt. Other regimes adjust surpluses to validate prices.|Điều kiện định giá giản lược cân bằng giá trị thị trường thực nợ danh nghĩa với hiện giá thặng dư sơ cấp kỳ vọng dưới giả định không bong bóng và chiết khấu thích hợp. Khi thặng dư không điều chỉnh và chế độ tiền tệ tương thích, giá có thể định giá lại nợ. Chế độ khác điều chỉnh thặng dư để phù hợp giá.",
      "formula": "B/P=PV(expected real primary surpluses), simplified nominal-debt valuation",
      "variables": "Nominal debt value B=120, surplus PV=100 implies P=1.2. Holding B fixed, PV=80 implies P=1.5, up 25%. Ignore maturity, risk, seigniorage and default.|Nợ danh nghĩa B=120, hiện giá thặng dư=100 cho P=1,2. Giữ B cố định, hiện giá=80 cho P=1,5, tăng 25%. Bỏ qua kỳ hạn, rủi ro, thu nhập phát hành tiền và vỡ nợ.",
      "evidence": "Leeper and Yun develop the theory across several monetary–fiscal models. Empirical identification needs to separate surplus news from monetary news, discount rates and debt prices; the valuation equation alone is not empirical confirmation.|Leeper và Yun phát triển lý thuyết qua nhiều mô hình tiền tệ–tài khóa. Nhận dạng thực nghiệm cần tách tin thặng dư khỏi tin tiền tệ, lãi chiết khấu và giá nợ; phương trình định giá không tự xác nhận thực nghiệm.",
      "application": "Stress-test sovereign bonds for fiscal credibility and inflation risk; distinguish primary and total balances.|Kiểm tra độ nhạy trái phiếu chính phủ theo uy tín tài khóa và rủi ro lạm phát; phân biệt cân đối sơ cấp và tổng thể.",
      "criticism": "Regime-dependent, not a mechanical deficit-inflation law. Debt maturity, risk, default and fiscal adjustment affect transmission.|Phụ thuộc chế độ, không phải quy luật thâm hụt-lạm phát máy móc. Kỳ hạn, rủi ro, vỡ nợ và điều chỉnh tài khóa tác động truyền dẫn.",
      "publication": "Leeper (1991), Equilibria under Active and Passive Monetary and Fiscal Policies",
      "url": "https://doi.org/10.1016/0304-3932%2891%2990007-b",
      "sourceType": "original",
      "references": [
        {
          "title": "Leeper & Yun — Monetary-Fiscal Policy Interactions and the Price Level",
          "url": "https://www.nber.org/papers/w11646",
          "type": "Theoretical extension"
        }
      ],
      "related": [
        "quantity-money",
        "ricardian-equivalence",
        "taylor-rule"
      ],
      "decision": ""
    },
    {
      "id": "minsky",
      "cat": "macro",
      "title": "Minsky Financial Instability Hypothesis|Giả thuyết bất ổn tài chính Minsky",
      "author": "Hyman P. Minsky",
      "year": 1992,
      "nobel": null,
      "summary": "Extended stability may encourage increasingly fragile financing and amplify later downturns.|Ổn định kéo dài có thể khuyến khích tài trợ ngày càng mong manh và khuếch đại suy giảm sau đó.",
      "mechanism": "Hedge finance covers scheduled principal and interest from cash receipts; speculative finance covers interest but requires principal refinancing; Ponzi finance cannot cover even interest without new funding or asset sales. These are cash-flow categories, not accusations of fraud. Leverage and confidence can shift financing toward fragility.|Tài trợ phòng hộ đủ gốc và lãi theo lịch từ dòng tiền; tài trợ đầu cơ đủ lãi nhưng cần tái tài trợ gốc; tài trợ Ponzi không đủ cả lãi nếu không vay thêm hoặc bán tài sản. Đây là phân loại dòng tiền, không cáo buộc gian lận. Đòn bẩy và niềm tin có thể chuyển tài trợ sang mong manh.",
      "formula": "Illustrative DSCR=available cash flow/(interest+scheduled principal); interest coverage=available cash flow/interest",
      "variables": "Interest=5, principal due=15. Cash flow=25 covers both (DSCR=1.25); cash flow=10 covers interest but not principal (DSCR=.5); cash flow=3 cannot cover interest (coverage=.6). Ignore reserves and asset sales.|Lãi=5, gốc đến hạn=15. Dòng tiền=25 đủ cả hai (DSCR=1,25); dòng tiền=10 đủ lãi nhưng thiếu gốc (DSCR=0,5); dòng tiền=3 thiếu lãi (coverage=0,6). Bỏ qua dự trữ và bán tài sản.",
      "evidence": "Minsky (1992) provides a theoretical and historical framework; Levy Institute follow-up analyses apply it to crises. Retrospective interpretation is not a validated universal timing model.|Minsky (1992) cung cấp khung lý thuyết và lịch sử; nghiên cứu sau của Levy Institute áp dụng vào khủng hoảng. Diễn giải hồi cứu không phải mô hình định thời phổ quát đã xác nhận.",
      "application": "Review cash debt service, maturity walls, refinancing and collateral under adverse rates.|Rà soát trả nợ bằng tiền, cụm đáo hạn, tái tài trợ và tài sản bảo đảm khi lãi suất bất lợi.",
      "criticism": "Classification depends on timing, reserves and financing commitments; stability does not inevitably produce a crisis.|Phân loại phụ thuộc thời điểm, dự trữ và cam kết tài trợ; ổn định không tất yếu tạo khủng hoảng.",
      "publication": "Minsky (1992), The Financial Instability Hypothesis",
      "url": "https://www.levyinstitute.org/publications/the-financial-instability-hypothesis/",
      "sourceType": "original",
      "references": [
        {
          "title": "Levy Institute — Minsky Crisis",
          "url": "https://www.levyinstitute.org/publications/minsky-crisis/",
          "type": "Historical interpretation"
        }
      ],
      "related": [
        "financial-accelerator",
        "bankrun",
        "post-keynesian"
      ],
      "decision": "The Confidence Run"
    },
    {
      "id": "debt-deflation",
      "title": "Debt-Deflation Theory|Lý thuyết giảm phát nợ",
      "author": "Irving Fisher",
      "year": 1933,
      "nobel": null,
      "summary": "Falling prices may raise real nominal-debt burdens and amplify deleveraging.|Giá giảm có thể tăng gánh nợ danh nghĩa tính theo giá trị thực và khuếch đại giảm đòn bẩy.",
      "mechanism": "In an indebted economy, distress sales and credit contraction can reduce spending and prices. Falling general prices increase the purchasing-power burden of remaining nominal debts, weakening borrowers further. Asset-price losses and general deflation are distinct channels.|Trong nền kinh tế mắc nợ, bán tháo và co tín dụng có thể giảm chi tiêu và giá. Mức giá chung giảm làm tăng gánh nợ danh nghĩa còn lại theo sức mua, khiến người vay yếu thêm. Mất giá tài sản và giảm phát chung là hai kênh khác nhau.",
      "formula": "Real debt=D/P; real debt growth=(1+gD)/(1+π)−1",
      "variables": "Nominal debt falls from 100 to 95, price index from 1 to .9. Real debt rises to 105.56, or 5.56%, despite repayment. This is a partial calculation, not the entire feedback model. Distinguish price deflation from output contraction in debt ratios. With nominal debt 100, nominal GDP 200 and initial debt/GDP=.5, a 5% decline in the GDP deflator and a 4% decline in real GDP, at unchanged nominal debt, reduce nominal GDP to 200×.95×.96=182.4. The ratio rises to 54.82%, about 4.82 percentage points, whereas real debt measured in units of the deflator rises 5.26%. Debt/GDP and real debt measure different burdens; cash-flow maturity and interest costs matter for distress.|Nợ danh nghĩa giảm từ 100 xuống 95, chỉ số giá từ 1 xuống 0,9. Nợ thực tăng lên 105,56, tức 5,56%, dù đã trả nợ. Đây là phép tính riêng phần, không phải toàn bộ mô hình phản hồi. Phân biệt giảm phát giá với giảm sản lượng trong tỷ lệ nợ. Với nợ danh nghĩa 100, GDP danh nghĩa 200 và nợ/GDP ban đầu=0,5, chỉ số giảm phát GDP giảm 5% và GDP thực giảm 4%, giữ nợ danh nghĩa không đổi, GDP danh nghĩa còn 200×0,95×0,96=182,4. Tỷ lệ lên 54,82%, tăng khoảng 4,82 điểm phần trăm, còn nợ thực theo đơn vị chỉ số giá tăng 5,26%. Nợ/GDP và nợ thực đo gánh nặng khác nhau; kỳ hạn dòng tiền và chi phí lãi quan trọng đối với khó khăn tài chính.",
      "evidence": "Fisher (1933) develops the mechanism using Depression-era observations. Federal Reserve History describes deflation and debt distress; Bernanke (1995) compares Depression experiences internationally. Historical association does not isolate every causal channel.|Fisher (1933) xây cơ chế từ quan sát Đại suy thoái. Federal Reserve History mô tả giảm phát và khó khăn nợ; Bernanke (1995) so sánh suy thoái giữa các nước. Liên hệ lịch sử không tách mọi kênh nhân quả.",
      "application": "Stress-test nominal debt against falling nominal revenue, asset impairment, collateral haircuts and refinancing constraints.|Kiểm tra nợ danh nghĩa khi doanh thu danh nghĩa giảm, tài sản suy giảm, tài sản bảo đảm bị chiết khấu và tái tài trợ khó khăn.",
      "criticism": "Debt indexation, maturity structure, liquid reserves, policy and creditor behavior can alter feedback; deflation need not always cause debt crisis.|Chỉ số hóa nợ, kỳ hạn, dự trữ thanh khoản, chính sách và hành vi chủ nợ có thể đổi phản hồi; giảm phát không luôn gây khủng hoảng nợ.",
      "publication": "Fisher (1933), The Debt-Deflation Theory of Great Depressions",
      "url": "https://fraser.stlouisfed.org/title/debt-deflation-theory-great-depressions-3596/fulltext",
      "references": [
        {
          "title": "Federal Reserve History — The Great Depression",
          "url": "https://www.federalreservehistory.org/essays/great-depression",
          "type": "Historical evidence"
        },
        {
          "title": "Bernanke (1995), The Macroeconomics of the Great Depression: A Comparative Approach",
          "url": "https://fraser.stlouisfed.org/title/journal-money-credit-banking-1169/macroeconomics-great-depression-a-comparative-approach-2399/fulltext",
          "type": "Comparative research"
        }
      ],
      "related": [
        "minsky",
        "financial-accelerator",
        "bankrun"
      ],
      "cat": "macro",
      "sourceType": "original",
      "decision": "The Confidence Run"
    },
    {
      "id": "secular-stagnation",
      "title": "Secular Stagnation|Đình trệ kinh tế dài hạn",
      "author": "Alvin Hansen; Lawrence Summers; Gauti Eggertsson and others",
      "year": 1938,
      "nobel": null,
      "summary": "Persistently weak demand can coexist with low or negative equilibrium real interest rates in some models.|Cầu yếu kéo dài có thể đi cùng lãi suất thực cân bằng thấp hoặc âm trong một số mô hình.",
      "mechanism": "Demographics, desired saving and investment opportunities can shift the saving-investment balance. If the natural real rate falls below the real rate achievable at the effective nominal lower bound, demand can remain below potential. Distinguish demand stagnation from supply-side weak productivity growth.|Nhân khẩu học, tiết kiệm mong muốn và cơ hội đầu tư có thể dịch cân đối tiết kiệm-đầu tư. Nếu lãi thực tự nhiên thấp hơn mức đạt được tại cận dưới danh nghĩa hiệu lực, cầu có thể dưới tiềm năng. Phân biệt đình trệ cầu với tăng năng suất yếu phía cung.",
      "formula": "Approximate real rate r≈i−πᵉ; demand shortfall possible if attainable r>r*",
      "variables": "i=0%, expected inflation=1%, attainable real rate≈−1%. If r*=−3%, real-rate gap=+2 pp. This is conditional; the natural rate is unobservable. With deterministic assumed inflation of 1%, exact purchasing-power rate is 1/1.01−1≈−0.9901%, about 2.0099 percentage points above −3%. Under uncertainty, expected real payoff is not generally calculated by substituting mean inflation into this nonlinear expression.|i=0%, lạm phát kỳ vọng=1%, lãi thực đạt được≈−1%. Nếu r*=−3%, khoảng cách lãi thực=+2 điểm %. Đây là minh họa có điều kiện; lãi tự nhiên không quan sát trực tiếp. Với lạm phát giả định chắc chắn 1%, lãi suất sức mua chính xác là 1/1,01−1≈−0,9901%, cao hơn −3% khoảng 2,0099 điểm phần trăm. Khi lạm phát bất định, không thể nói chung rằng lợi suất thực kỳ vọng bằng cách thế lạm phát trung bình vào biểu thức phi tuyến này.",
      "evidence": "Eggertsson, Mehrotra and Robbins (2019) quantify an overlapping-generations model of persistently low natural rates and a binding lower bound. Model-based estimates are not direct observations or universal empirical confirmation.|Eggertsson, Mehrotra và Robbins (2019) định lượng mô hình thế hệ chồng lấn với lãi tự nhiên thấp kéo dài và cận dưới ràng buộc. Ước lượng dựa mô hình không phải quan sát trực tiếp hay xác nhận phổ quát.",
      "application": "Compare terminal growth, discount-rate sensitivity and pension obligations under persistent demand weakness; low rates alone do not ensure high equity value.|So tăng trưởng cuối kỳ, độ nhạy chiết khấu và nghĩa vụ hưu trí khi cầu yếu kéo dài; chỉ lãi thấp không bảo đảm giá trị cổ phiếu cao.",
      "criticism": "Natural-rate estimates depend on models. Demographic changes, policy, productivity and supply constraints can alter outcomes; low growth alone is insufficient evidence.|Ước lượng lãi tự nhiên phụ thuộc mô hình. Nhân khẩu, chính sách, năng suất và giới hạn cung có thể đổi kết quả; chỉ tăng trưởng thấp chưa đủ bằng chứng.",
      "publication": "Eggertsson, Mehrotra & Robbins (2019), A Model of Secular Stagnation",
      "url": "https://pubs.aeaweb.org/doi/10.1257/mac.20170367",
      "references": [
        {
          "title": "NBER working paper 23093",
          "url": "https://www.nber.org/papers/w23093",
          "type": "Working-paper version"
        },
        {
          "title": "Federal Reserve (2020), Measuring the Natural Rate of Interest: The Role of Inflation Expectations",
          "url": "https://www.federalreserve.gov/econres/notes/feds-notes/measuring-the-natural-rate-of-interest-the-role-of-inflation-expectations-20200619.html",
          "type": "Official measurement / conceptual background"
        }
      ],
      "related": [
        "life-cycle",
        "nk-dsge",
        "taylor-rule",
        "ad-as"
      ],
      "cat": "macro",
      "sourceType": "original",
      "decision": "The Capacity Bet"
    },
    {
      "id": "macro-stabilization",
      "title": "Macroeconomic Stabilization & Time Consistency|Ổn định vĩ mô và nhất quán theo thời gian",
      "author": "Keynes; Kydland; Prescott and later researchers",
      "year": 1977,
      "nobel": 2004,
      "summary": "Stabilization policy aims to limit fluctuations in output and inflation while accounting for expectations and credibility.|Chính sách ổn định nhằm hạn chế biến động sản lượng và lạm phát đồng thời xét kỳ vọng và uy tín.",
      "mechanism": "Automatic stabilizers and discretionary fiscal policy influence demand; monetary policy affects financing and expectations. A policymaker may have an incentive to abandon an announced plan after private choices are set. Anticipating this can undermine the planned outcome. Credible state-contingent rules can address some time-inconsistency problems.|Ổn định tự động và tài khóa tùy nghi tác động cầu; tiền tệ ảnh hưởng tài trợ và kỳ vọng. Nhà hoạch định có động lực bỏ kế hoạch đã công bố sau khi quyết định tư nhân cố định. Dự đoán điều này có thể làm kết quả kế hoạch không đạt. Quy tắc đáng tin phụ thuộc trạng thái có thể xử lý một số vấn đề không nhất quán.",
      "formula": "Illustrative policy loss L=(π−π*)²+λx², λ≥0",
      "variables": "Target=2%, λ=.5. Scenario A: inflation=3%, output gap=−1%, L=1.5. B: inflation=2.5%, gap=−2%, L=2.25. A has lower loss for these weights only; feasibility and dynamics require a full model. For scenarios A and B above, their quadratic losses are L_A=1+λ and L_B=.25+4λ. They are equal at λ=.25; below that value B has lower loss, above it A has lower loss. A policymaker placing more weight on inflation stabilization may prefer a different point on a feasible policy frontier than one emphasizing output stabilization. This comparison does not rank real policy options without a model linking instruments to outcomes, intertemporal welfare and constraints.|Mục tiêu=2%, λ=0,5. Kịch bản A: lạm phát=3%, khoảng cách sản lượng=−1%, L=1,5. B: lạm phát=2,5%, khoảng cách=−2%, L=2,25. A có tổn thất thấp hơn chỉ theo trọng số này; tính khả thi và động lực cần mô hình đầy đủ. Với kịch bản A và B ở trên, hàm tổn thất bậc hai là L_A=1+λ và L_B=0,25+4λ. Chúng bằng nhau tại λ=0,25; dưới mức đó B có tổn thất thấp hơn, trên mức đó A thấp hơn. Nhà hoạch định đặt trọng số cao hơn cho ổn định lạm phát có thể chọn điểm khác trên biên chính sách khả thi so với người nhấn mạnh ổn định sản lượng. So sánh không xếp hạng phương án chính sách thực nếu chưa có mô hình liên kết công cụ với kết quả, phúc lợi liên thời gian và ràng buộc.",
      "evidence": "Kydland and Prescott (1977) show theoretically why discretion may fail to implement an announced optimal plan. A Federal Reserve speech in 2025 discusses the history of policy credibility; it is context, not a controlled empirical test of every regime.|Kydland và Prescott (1977) chỉ ra lý thuyết vì sao tùy nghi có thể không thực thi kế hoạch tối ưu công bố. Bài phát biểu Fed 2025 bàn lịch sử uy tín chính sách; đây là bối cảnh, không phải kiểm định có đối chứng mọi chế độ.",
      "application": "Build coherent scenarios for rates, spreads and cyclical earnings; distinguish policy-rule benchmarks from binding promises.|Xây kịch bản nhất quán cho lãi suất, spread và lợi nhuận chu kỳ; tách chuẩn quy tắc khỏi cam kết bắt buộc.",
      "criticism": "Policy lags, data revisions, supply shocks, fiscal space and financial stability constrain stabilization; quadratic losses omit other welfare concerns.|Độ trễ, chỉnh sửa dữ liệu, cú sốc cung, dư địa tài khóa và ổn định tài chính hạn chế ổn định; tổn thất bậc hai bỏ qua các vấn đề phúc lợi khác.",
      "publication": "Kydland & Prescott (1977), Rules Rather than Discretion",
      "url": "https://doi.org/10.1086/260580",
      "references": [
        {
          "title": "Federal Reserve — Monetary policy research (2025)",
          "url": "https://www.federalreserve.gov/newsevents/speech/waller20250509a.htm",
          "type": "Policy context"
        }
      ],
      "related": [
        "rbc",
        "taylor-rule",
        "lucas-critique",
        "multiplier",
        "nk-dsge"
      ],
      "cat": "macro",
      "sourceType": "original",
      "decision": "The Capacity Bet"
    },
    {
      "id": "efficient-frontier",
      "title": "Efficient Frontier|Biên hiệu quả",
      "author": "Harry Markowitz",
      "year": 1952,
      "nobel": 1990,
      "summary": "The efficient frontier contains feasible portfolios for which no alternative offers higher expected return with no greater variance, or lower variance with no lower expected return.|Biên hiệu quả gồm các danh mục khả thi không có phương án khác cho lợi suất kỳ vọng cao hơn mà phương sai không tăng, hoặc phương sai thấp hơn mà lợi suất không giảm.",
      "mechanism": "Minimize variance for a target expected return subject to full investment and any trading constraints; retain the undominated portfolios. Correlation and covariance determine diversification, not just asset count. Distinguish the risky-asset frontier from a capital allocation line that includes a risk-free asset.|Tối thiểu phương sai cho lợi suất kỳ vọng mục tiêu với ràng buộc đầu tư đủ vốn và giao dịch; giữ các danh mục không bị chi phối. Tương quan và hiệp phương sai quyết định đa dạng hóa, không chỉ số tài sản. Phân biệt biên tài sản rủi ro với đường phân bổ vốn có tài sản phi rủi ro.",
      "formula": "min wᵀΣw subject to wᵀμ=μ*, 1ᵀw=1; additional constraints as needed",
      "variables": "Two risky assets have means 6% and 10%, volatilities 10% and 20%, correlation 0. At 50/50 weights, expected return=8%, volatility=√(.25×.01+.25×.04)=11.18%. Minimum-variance weights are 80% and 20%, giving return 6.8% and volatility 8.94%. These are hypothetical estimates, not forecasts. A target below the global minimum-variance return may be feasible without being efficient. In the same two-asset example, the 6% target requires 100% in asset 1 (10% volatility); the 80/20 minimum-variance portfolio dominates it with 6.8% return and 8.94% volatility. The efficient branch begins at the global minimum-variance portfolio in this example.|Hai tài sản có lợi suất 6% và 10%, biến động 10% và 20%, tương quan 0. Trọng số 50/50 cho lợi suất 8%, biến động 11,18%. Trọng số phương sai tối thiểu 80% và 20%, lợi suất 6,8%, biến động 8,94%. Đây là giả định minh họa, không phải dự báo. Mục tiêu lợi suất thấp hơn lợi suất danh mục phương sai tối thiểu toàn cục có thể khả thi nhưng không hiệu quả. Trong cùng ví dụ hai tài sản, mục tiêu 6% đòi hỏi 100% ở tài sản 1 (biến động 10%); danh mục 80/20 có lợi suất 6,8% và biến động 8,94% nên vượt trội. Nhánh hiệu quả bắt đầu tại danh mục phương sai tối thiểu toàn cục trong ví dụ này.",
      "evidence": "DeMiguel, Garlappi and Uppal (2009) compare 14 portfolio approaches across seven datasets with an equal-weight benchmark outside the estimation sample. No tested method consistently exceeds the benchmark across the studied risk-adjusted performance and turnover measures. This illustrates the cost of estimation error, not a refutation of Markowitz optimization with known inputs or a universal investment rule. Evaluation must account for trading costs, constraints and sample dependence.|DeMiguel, Garlappi và Uppal (2009) so 14 phương pháp danh mục trên bảy bộ dữ liệu với chuẩn tỷ trọng đều ngoài mẫu ước lượng. Không phương pháp thử nào liên tục vượt chuẩn theo các thước đo hiệu quả điều chỉnh rủi ro và vòng quay được nghiên cứu. Điều này minh họa chi phí sai số ước lượng, không bác bỏ tối ưu Markowitz với đầu vào đã biết hay xác lập quy tắc đầu tư phổ quát. Đánh giá cần xét phí giao dịch, ràng buộc và phụ thuộc mẫu.",
      "application": "Compare feasible portfolio allocations, concentration and risk budgets under identical constraints.|So sánh phân bổ danh mục khả thi, tập trung và ngân sách rủi ro dưới cùng ràng buộc.",
      "criticism": "Estimation error, unstable correlations, non-normal tails, costs and constraints can make optimized weights fragile.|Sai số ước lượng, tương quan bất ổn, rủi ro đuôi, chi phí và ràng buộc có thể làm trọng số tối ưu mong manh.",
      "publication": "Markowitz (1952), Portfolio Selection",
      "url": "https://doi.org/10.1111/j.1540-6261.1952.tb01525.x",
      "references": [
        {
          "title": "DeMiguel, Garlappi & Uppal (2009), Optimal Versus Naive Diversification",
          "url": "https://doi.org/10.1093/rfs/hhm075",
          "type": "Out-of-sample research"
        }
      ],
      "related": [
        "portfolio",
        "cml",
        "capm"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Duration Pressure"
    },
    {
      "id": "capm",
      "title": "Capital Asset Pricing Model (CAPM)|Mô hình định giá tài sản vốn",
      "author": "William Sharpe; John Lintner; Jan Mossin",
      "year": 1964,
      "nobel": 1990,
      "summary": "In the standard equilibrium model, expected excess return is proportional to systematic market risk measured by beta.|Trong mô hình cân bằng chuẩn, lợi suất vượt trội kỳ vọng tỷ lệ với rủi ro hệ thống thị trường đo bằng beta.",
      "mechanism": "With a common investment horizon, homogeneous expectations, frictionless markets, mean–variance decisions and borrowing/lending at a common risk-free rate, the market portfolio is mean–variance efficient. Diversifiable residual risk is not priced in this benchmark; covariance with the market determines beta.|Với kỳ hạn chung, kỳ vọng đồng nhất, thị trường không ma sát, quyết định trung bình–phương sai và vay/cho vay cùng lãi phi rủi ro, danh mục thị trường hiệu quả trung bình–phương sai. Rủi ro riêng có thể đa dạng hóa không được định giá trong chuẩn; hiệp phương sai với thị trường xác định beta.",
      "formula": "E(Rᵢ)=Rf+βᵢ[E(RM)−Rf]; βᵢ=Cov(Rᵢ,RM)/Var(RM)",
      "variables": "Rf=3%, expected market return=9%, beta=1.2: required expected return=10.2%. A 1% rise in the market premium raises the model return by 1.2 percentage points, holding other inputs fixed. Beta is not total volatility. For a single-index return decomposition with residual uncorrelated with the market, Var(R_i)=β_i²Var(R_M)+Var(ε_i). If β=1.2, market volatility=15% and residual volatility=12%, total volatility=√(.18²+.12²)≈21.63%. Another asset with the same beta and different residual volatility has the same CAPM expected return under the model, not necessarily the same total risk. With a positive market premium, a negative beta can imply a required return below Rf; this does not imply a riskless asset.|Rf=3%, lợi suất thị trường kỳ vọng=9%, beta=1,2: lợi suất yêu cầu=10,2%. Phần bù thị trường tăng 1 điểm % làm lợi suất mô hình tăng 1,2 điểm %, giữ yếu tố khác cố định. Beta không phải biến động tổng. Với phân rã lợi suất một chỉ số có phần dư không tương quan thị trường, Var(R_i)=β_i²Var(R_M)+Var(ε_i). Nếu β=1,2, biến động thị trường=15% và biến động phần dư=12%, biến động tổng=√(0,18²+0,12²)≈21,63%. Tài sản khác cùng beta nhưng khác biến động phần dư có cùng lợi suất kỳ vọng CAPM theo mô hình, không nhất thiết cùng rủi ro tổng. Khi phần bù thị trường dương, beta âm có thể cho lợi suất yêu cầu thấp hơn Rf; điều này không đồng nghĩa tài sản phi rủi ro.",
      "evidence": "Fama and French (2004) review empirical problems with the model, including the explanatory role of size and value-related characteristics beyond market beta. Tests also depend on the proxy for the unobservable comprehensive market portfolio. Research protocol: Construct excess returns with a matching risk-free rate, market proxy, currency and frequency. Estimate beta and alpha with uncertainty using a training period, then assess a pre-specified cross-sectional or time-series prediction on a holdout. A statistically significant alpha can reflect omitted risk factors or a poor market proxy; correct for multiple tests and implementation costs when assessing investment performance.|Fama và French (2004) tổng quan vấn đề thực nghiệm, gồm vai trò giải thích của quy mô và đặc tính giá trị ngoài beta thị trường. Kiểm định còn phụ thuộc biến đại diện cho danh mục thị trường đầy đủ không quan sát được. Quy trình nghiên cứu: Xây lợi suất vượt mức với lãi phi rủi ro, đại diện thị trường, tiền tệ và tần suất tương ứng. Ước lượng beta và alpha kèm bất định trên kỳ huấn luyện, rồi đánh giá dự báo cắt ngang hoặc chuỗi xác định trước trên mẫu giữ lại. Alpha có ý nghĩa có thể do bỏ sót nhân tố rủi ro hoặc đại diện thị trường kém; điều chỉnh nhiều kiểm định và chi phí thực hiện khi đánh giá hiệu suất đầu tư.",
      "application": "Estimate a cost-of-equity benchmark for valuation and evaluate systematic exposures, with sensitivity to beta and the equity risk premium.|Ước lượng chuẩn chi phí vốn cổ phần để định giá và đánh giá phơi nhiễm hệ thống, kiểm tra độ nhạy beta và phần bù cổ phiếu.",
      "criticism": "Beta instability, omitted factors, borrowing constraints and market-proxy limitations undermine exact predictions. Expected returns are not realized returns. Diagnostic: beta zero implies expected return equal to the risk-free benchmark in CAPM, not zero volatility or guaranteed safety. Match currency, time horizon and market proxy for beta and premium; test sensitivity rather than using a single estimate as certain.|Beta bất ổn, nhân tố bị bỏ, hạn chế vay và giới hạn biến đại diện thị trường làm suy yếu dự đoán chính xác. Lợi suất kỳ vọng không phải lợi suất thực hiện. Chẩn đoán: beta bằng 0 cho lợi suất kỳ vọng bằng chuẩn phi rủi ro trong CAPM, không phải biến động bằng 0 hay an toàn chắc chắn. Khớp tiền tệ, kỳ hạn và đại diện thị trường cho beta và phần bù; kiểm tra độ nhạy thay vì coi một ước lượng là chắc chắn.",
      "publication": "Sharpe (1964), Capital Asset Prices",
      "url": "https://doi.org/10.1111/j.1540-6261.1964.tb02865.x",
      "references": [
        {
          "title": "Fama & French (2004), The CAPM: Theory and Evidence",
          "url": "https://pubs.aeaweb.org/doi/10.1257/0895330042162430",
          "type": "Empirical research review"
        }
      ],
      "related": [
        "portfolio",
        "efficient-frontier",
        "cml",
        "sml",
        "apt",
        "fama-french"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Duration Pressure"
    },
    {
      "id": "cml",
      "title": "Capital Market Line (CML)|Đường thị trường vốn",
      "author": "William Sharpe; James Tobin",
      "year": 1964,
      "nobel": 1990,
      "summary": "The CML describes the expected return and total volatility of efficient combinations of the market portfolio and a risk-free asset under standard CAPM assumptions.|CML mô tả lợi suất kỳ vọng và biến động tổng của tổ hợp hiệu quả giữa danh mục thị trường và tài sản phi rủi ro dưới giả định CAPM chuẩn.",
      "mechanism": "The tangency portfolio maximizes the Sharpe ratio in the unconstrained common borrowing/lending benchmark. Combinations with nonnegative market weight trace the efficient ray. An arbitrary capital allocation line uses any risky portfolio; only the market tangency line is the CML in equilibrium.|Danh mục tiếp tuyến tối đa tỷ lệ Sharpe trong chuẩn vay/cho vay chung không ràng buộc. Tổ hợp có trọng số thị trường không âm tạo tia hiệu quả. Đường phân bổ vốn bất kỳ dùng danh mục rủi ro bất kỳ; chỉ đường tiếp tuyến thị trường là CML trong cân bằng.",
      "formula": "E(Rp)=Rf+[E(RM)−Rf]/σM × σp (efficient portfolios)",
      "variables": "Rf=3%, E(RM)=9%, σM=15%. Slope=.4. A portfolio with 60% in market and 40% risk-free has σp=9%, expected return=6.6%. At 120% market weight and borrowing 20% at Rf, σp=18%, expected return=10.2%. Compare an individual security with beta=.6 and total volatility=20%. With Rf=3% and market premium=6%, its SML benchmark is 6.6%. Substituting 20% into the CML would give 11%, but that is the expected return of an efficient market-plus-cash portfolio with that total volatility, not the CAPM return of the individual security.|Rf=3%, E(RM)=9%, σM=15%. Độ dốc=0,4. Danh mục 60% thị trường và 40% phi rủi ro có σp=9%, lợi suất 6,6%. Trọng số thị trường 120%, vay 20% tại Rf cho σp=18%, lợi suất 10,2%. So sánh một chứng khoán riêng có beta=0,6 và biến động tổng=20%. Với Rf=3% và phần bù thị trường=6%, chuẩn SML của nó là 6,6%. Thế 20% vào CML cho 11%, nhưng đó là lợi suất kỳ vọng của danh mục hiệu quả kết hợp thị trường và tiền phi rủi ro có cùng biến động tổng, không phải lợi suất CAPM của chứng khoán riêng.",
      "evidence": "Sharpe's equilibrium derivation is theoretical; Fama and French's review discusses difficulty testing market-portfolio efficiency with an incomplete proxy. Observed portfolio Sharpe ratios alone do not establish the CML.|Suy luận cân bằng của Sharpe là lý thuyết; tổng quan Fama–French bàn khó khăn kiểm định hiệu quả danh mục thị trường bằng đại diện không đầy đủ. Sharpe quan sát được không tự xác lập CML.",
      "application": "Evaluate efficient portfolio-level risk/return tradeoffs and compare capital allocation strategies at consistent horizons.|Đánh giá đánh đổi rủi ro/lợi suất cấp danh mục và so sánh chiến lược phân bổ vốn cùng kỳ hạn.",
      "criticism": "Different borrowing and lending rates, leverage restrictions, estimation error and transaction costs may produce a kinked or different frontier. CML does not price individual inefficient securities.|Lãi vay/cho vay khác nhau, hạn chế đòn bẩy, sai số và chi phí có thể tạo biên gấp khúc hoặc khác. CML không định giá chứng khoán riêng lẻ không hiệu quả.",
      "publication": "Sharpe (1964), Capital Asset Prices",
      "url": "https://doi.org/10.1111/j.1540-6261.1964.tb02865.x",
      "references": [
        {
          "title": "Fama & French (2004), The CAPM: Theory and Evidence",
          "url": "https://pubs.aeaweb.org/doi/10.1257/0895330042162430",
          "type": "Empirical research review"
        }
      ],
      "related": [
        "capm",
        "sml",
        "efficient-frontier"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "sml",
      "title": "Security Market Line (SML)|Đường thị trường chứng khoán",
      "author": "William Sharpe; John Lintner",
      "year": 1964,
      "nobel": 1990,
      "summary": "The SML plots the CAPM equilibrium expected return against market beta for any priced asset or portfolio.|SML biểu diễn lợi suất kỳ vọng cân bằng CAPM theo beta thị trường cho mọi tài sản hoặc danh mục được định giá.",
      "mechanism": "The intercept is the risk-free rate and slope the expected market excess return. Unlike CML, the horizontal axis is beta, not total standard deviation. A forecast return above the model benchmark implies positive ex ante alpha relative to CAPM, not guaranteed mispricing or realized profit.|Tung độ gốc là lãi phi rủi ro, độ dốc là lợi suất vượt trội thị trường kỳ vọng. Khác CML, trục ngang là beta, không phải độ lệch chuẩn tổng. Lợi suất dự báo trên chuẩn hàm ý alpha kỳ vọng dương so với CAPM, không đảm bảo định giá sai hoặc lợi nhuận thực.",
      "formula": "E(Rᵢ)=Rf+βᵢ×ERP; forecast alpha=forecast E(Rᵢ)−CAPM benchmark",
      "variables": "Rf=3%, ERP=6%, beta=.8: benchmark=7.8%. A separately estimated return of 9% implies forecast alpha=1.2 pp. It may reflect model misspecification or forecast error, not a sure arbitrage. Separate ex ante forecast alpha from realized regression alpha. With a realized asset return 12%, realized market return 8%, Rf=3% and beta=.8, the single-period market-adjusted residual is 12−[3+.8(8−3)]=5 percentage points. One realization is not an estimated Jensen alpha: a time-series intercept requires a return history, a specified benchmark and inference. A positive residual may simply be a shock.|Rf=3%, ERP=6%, beta=0,8: chuẩn=7,8%. Lợi suất ước lượng riêng 9% cho alpha dự báo=1,2 điểm %. Có thể do sai mô hình hoặc dự báo, không phải arbitrage chắc chắn. Tách alpha dự báo trước kỳ khỏi alpha hồi quy thực hiện. Với lợi suất tài sản thực hiện 12%, thị trường 8%, Rf=3% và beta=0,8, phần dư điều chỉnh thị trường một kỳ là 12−[3+0,8(8−3)]=5 điểm phần trăm. Một lần thực hiện không phải alpha Jensen ước lượng: hệ số chặn chuỗi thời gian cần lịch sử lợi suất, chuẩn quy định và suy luận. Phần dư dương có thể chỉ là cú sốc.",
      "evidence": "Cross-sectional tests reviewed by Fama and French (2004) challenge the simple beta–average-return relation. A positive realized regression intercept depends on sample, benchmark and statistical uncertainty.|Kiểm định chéo được Fama–French (2004) tổng quan thách thức quan hệ beta–lợi suất bình quân đơn giản. Hệ số chặn hồi quy thực hiện dương phụ thuộc mẫu, chuẩn và bất định thống kê.",
      "application": "Compare security-level forecast returns with a transparent systematic-risk benchmark; distinguish ex ante alpha from realized Jensen's alpha.|So lợi suất dự báo chứng khoán với chuẩn rủi ro hệ thống minh bạch; phân biệt alpha kỳ vọng với Jensen alpha thực hiện.",
      "criticism": "Model rejection, noisy beta and equity-premium forecasts limit inference; an asset above the line need not be undervalued.|Bác bỏ mô hình, beta nhiễu và dự báo phần bù giới hạn suy luận; tài sản trên đường không nhất thiết bị định giá thấp.",
      "publication": "Sharpe (1964), Capital Asset Prices",
      "url": "https://doi.org/10.1111/j.1540-6261.1964.tb02865.x",
      "references": [
        {
          "title": "Fama & French (2004), The CAPM: Theory and Evidence",
          "url": "https://pubs.aeaweb.org/doi/10.1257/0895330042162430",
          "type": "Empirical research review"
        }
      ],
      "related": [
        "capm",
        "cml",
        "fama-french"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "apt",
      "title": "Arbitrage Pricing Theory (APT)|Lý thuyết định giá chênh lệch",
      "author": "Stephen A. Ross",
      "year": 1976,
      "nobel": null,
      "summary": "Under a factor structure and suitable no-arbitrage conditions, expected returns are approximately linear in common factor exposures for diversified portfolios.|Dưới cấu trúc nhân tố và điều kiện không arbitrage thích hợp, lợi suất kỳ vọng gần tuyến tính theo phơi nhiễm nhân tố chung với danh mục đa dạng hóa.",
      "mechanism": "A factor return model separates common shocks from idiosyncratic residuals. In a sufficiently large market, diversification can shrink residual risk. Inconsistent expected returns for equivalent factor exposures may permit approximate arbitrage; the argument constrains expected returns but does not uniquely identify economic factors.|Mô hình lợi suất nhân tố tách cú sốc chung khỏi phần dư riêng. Trong thị trường đủ lớn, đa dạng hóa có thể giảm rủi ro phần dư. Lợi suất kỳ vọng không nhất quán với cùng phơi nhiễm có thể cho arbitrage gần đúng; lập luận ràng buộc lợi suất nhưng không xác định duy nhất nhân tố kinh tế.",
      "formula": "Rᵢ=E(Rᵢ)+ΣβᵢkFₖ+εᵢ; E(Rᵢ)≈Rf+Σβᵢkλₖ",
      "variables": "Rf=3%, exposures 1.2 and −.5, factor premiums 4% and 2%: expected return≈3+4.8−1=6.8%. Factor shocks F are zero-mean innovations; λ are expected premiums, not the same quantity. Illustrative factor-neutral trade: two equally priced diversified portfolios A and B have identical exposures to all modeled factors and negligible residual risk, but expected returns 8% and 6%. Long A and short B at equal initial notionals cancels those exposures and has expected payoff 2 per 100 of each leg before trading costs. This is a spread on the specified notional, not a return on zero initial net investment. Without exact payoff cancellation and feasible financing, it is not a literal riskless arbitrage.|Rf=3%, phơi nhiễm 1,2 và −0,5, phần bù 4% và 2%: lợi suất kỳ vọng≈6,8%. Cú sốc F là đổi mới trung bình 0; λ là phần bù kỳ vọng, không phải cùng đại lượng. Giao dịch trung hòa nhân tố minh họa: hai danh mục đa dạng A và B có cùng giá, cùng mức phơi nhiễm mọi nhân tố mô hình và rủi ro phần dư không đáng kể, nhưng lợi suất kỳ vọng 8% và 6%. Mua A và bán khống B với cùng giá trị danh nghĩa ban đầu triệt tiêu các phơi nhiễm đó và cho khoản thu kỳ vọng 2 trên 100 giá trị mỗi vế trước chi phí. Đây là chênh lệch trên giá trị danh nghĩa quy định, không phải tỷ suất sinh lời trên vốn ròng ban đầu bằng 0. Nếu dòng tiền không triệt tiêu chính xác hoặc tài trợ không khả thi thì không phải arbitrage phi rủi ro theo nghĩa chặt.",
      "evidence": "Ross (1976) derives the pricing restriction. Fama's 1991 review discusses empirical factor-analysis tests and the difficulty of assigning economic interpretations to extracted factors.|Ross (1976) suy ra ràng buộc định giá. Tổng quan Fama 1991 bàn kiểm định phân tích nhân tố và khó khăn gán ý nghĩa kinh tế cho nhân tố trích xuất.",
      "application": "Evaluate portfolio exposure to several priced risk sources and compare scenario-based return benchmarks.|Đánh giá phơi nhiễm danh mục với nhiều nguồn rủi ro được định giá và so chuẩn lợi suất theo kịch bản.",
      "criticism": "Factor choice, estimated premiums, residual correlations and trading constraints limit exact no-arbitrage conclusions. A model residual is not a riskless trading profit.|Lựa chọn nhân tố, phần bù ước lượng, tương quan phần dư và ràng buộc giao dịch hạn chế kết luận không arbitrage chính xác. Phần dư mô hình không phải lợi nhuận phi rủi ro.",
      "publication": "Ross (1976), The Arbitrage Theory of Capital Asset Pricing",
      "url": "https://doi.org/10.1016/0022-0531%2876%2990046-6",
      "references": [
        {
          "title": "Fama (1991), Efficient Capital Markets II",
          "url": "https://doi.org/10.1111/j.1540-6261.1991.tb04636.x",
          "type": "Research review"
        }
      ],
      "related": [
        "capm",
        "fama-french",
        "emh"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "emh",
      "title": "Efficient Market Hypothesis (EMH)|Giả thuyết thị trường hiệu quả",
      "author": "Eugene Fama and earlier researchers",
      "year": 1970,
      "nobel": 2013,
      "summary": "Market efficiency concerns how prices incorporate a specified information set relative to an expected-return model.|Hiệu quả thị trường liên quan cách giá phản ánh tập thông tin xác định so với mô hình lợi suất kỳ vọng.",
      "mechanism": "Weak form considers past market data, semi-strong form public information and strong form all relevant information including private information. Tests are joint tests of efficiency and the expected-return benchmark. Efficient prices can still change sharply as information and discount rates change.|Dạng yếu xét dữ liệu thị trường quá khứ, bán mạnh xét thông tin công khai và mạnh xét mọi thông tin liên quan kể cả riêng tư. Kiểm định đồng thời hiệu quả và chuẩn lợi suất kỳ vọng. Giá hiệu quả vẫn có thể biến động mạnh khi thông tin và lãi chiết khấu đổi.",
      "formula": "Abnormal return ARₜ=Rₜ−E(Rₜ|benchmark); CAR=ΣARₜ over event window",
      "variables": "An announcement-day return of 5% against an estimated normal return of 1% produces AR=4 pp. If next-day AR=−1 pp, two-day arithmetic CAR=3 pp. This illustrative event study is not proof of efficiency or inefficiency without inference and a credible benchmark.|Lợi suất ngày công bố 5% so chuẩn 1% cho AR=4 điểm %. Nếu AR hôm sau=−1 điểm %, CAR cộng số học hai ngày=3 điểm %. Nghiên cứu sự kiện minh họa không chứng minh hiệu quả hay phi hiệu quả nếu thiếu suy luận thống kê và chuẩn đáng tin.",
      "evidence": "Fama (1970, 1991) reviews market-efficiency evidence and return predictability. The 2013 prize recognized Fama, Hansen and Shiller for empirical asset-price research, not an award certifying every version of EMH. Research protocol: Pre-specify the event, information-release timestamp, expected-return benchmark, estimation window and event window. Compute abnormal returns relative to that benchmark, then examine whether information leaked or other news coincided. Test across events with appropriate dependence and multiplicity adjustments. A post-event price movement alone cannot separate slow information incorporation from changing risk premiums or benchmark misspecification.|Fama (1970, 1991) tổng quan bằng chứng hiệu quả và khả năng dự báo lợi suất. Giải 2013 vinh danh Fama, Hansen, Shiller về nghiên cứu thực nghiệm giá tài sản, không chứng nhận mọi dạng EMH. Quy trình nghiên cứu: Xác định trước sự kiện, thời điểm công bố, chuẩn lợi suất kỳ vọng, cửa sổ ước lượng và sự kiện. Tính lợi suất bất thường so chuẩn, rồi xem thông tin rò rỉ hay tin khác trùng thời điểm. Kiểm định qua sự kiện với điều chỉnh phụ thuộc và nhiều kiểm định thích hợp. Riêng biến động giá sau sự kiện không tách được hấp thụ thông tin chậm khỏi đổi phần bù rủi ro hay sai đặc tả chuẩn.",
      "application": "Design event studies with pre-defined windows, risk adjustment, transaction costs and tests against data mining.|Thiết kế nghiên cứu sự kiện với cửa sổ định trước, điều chỉnh rủi ro, chi phí giao dịch và kiểm tra khai thác dữ liệu quá mức.",
      "criticism": "Information costs, limits to arbitrage, behavioral biases and model uncertainty complicate testing. Predictability can reflect changing risk premiums rather than irrationality.|Chi phí thông tin, giới hạn arbitrage, thiên lệch và bất định mô hình làm kiểm định phức tạp. Khả năng dự báo có thể phản ánh phần bù rủi ro thay đổi thay vì phi lý.",
      "publication": "Fama (1970), Efficient Capital Markets",
      "url": "https://doi.org/10.1111/j.1540-6261.1970.tb00518.x",
      "references": [
        {
          "title": "Fama (1991), Efficient Capital Markets II",
          "url": "https://doi.org/10.1111/j.1540-6261.1991.tb04636.x",
          "type": "Research review"
        },
        {
          "title": "Royal Swedish Academy of Sciences — 2013 award",
          "url": "https://www.kva.se/en/news/ekonomipriset-2013-2/",
          "type": "Official award statement"
        }
      ],
      "related": [
        "capm",
        "apt",
        "fama-french",
        "prospect",
        "behavioral-pricing"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "fama-french",
      "title": "Fama–French Factor Models|Mô hình nhân tố Fama–French",
      "author": "Eugene Fama; Kenneth French",
      "year": 1993,
      "nobel": 2013,
      "summary": "Empirical factor models explain returns using market, size and value exposures; later versions add profitability and investment factors.|Mô hình nhân tố thực nghiệm giải thích lợi suất bằng thị trường, quy mô và giá trị; phiên bản sau thêm lợi nhuận hoạt động và đầu tư.",
      "mechanism": "The three-factor equity regression adds SMB (small minus big) and HML (high minus low book-to-market) to market excess return. The original 1993 study also examined bond factors; the equity specification is not the entire paper. The 2015 five-factor equity model adds RMW and CMA. Factor returns and loadings must share a period and construction convention.|Hồi quy cổ phiếu ba nhân tố thêm SMB (nhỏ trừ lớn) và HML (book-to-market cao trừ thấp) vào lợi suất thị trường vượt trội. Nghiên cứu 1993 còn xét nhân tố trái phiếu; đặc tả cổ phiếu không phải toàn bộ bài. Mô hình năm nhân tố 2015 thêm RMW và CMA. Lợi suất và hệ số nhân tố phải cùng kỳ và quy ước.",
      "formula": "Rᵢ−Rf=αᵢ+βM(RM−Rf)+s·SMB+h·HML+εᵢ; benchmark E(Rᵢ)=Rf+βMλM+sλSMB+hλHML",
      "variables": "Annual illustrative premiums: market=6%, SMB=2%, HML=3%. Rf=3%, loadings 1.1, .4, −.2. Zero-alpha benchmark=3+6.6+.8−.6=9.8%. Negative HML loading indicates growth-like exposure, not a negative realized return guarantee. To interpret five-factor benchmarks, add RMW (robust minus weak operating profitability) and CMA (conservative minus aggressive investment). In a hypothetical compatible five-factor specification, retain the stated three loadings and premiums, add RMW loading .3 with premium 2% and CMA loading −.4 with premium 1.5%; the two contributions offset and the benchmark remains 9.8%. In real estimation the original three loadings and factor construction may also change, so this is not a valid shortcut for fitting the five-factor model. Regression intercept measures model-relative alpha; annualizing monthly intercepts requires a stated convention.|Phần bù năm minh họa: thị trường=6%, SMB=2%, HML=3%. Rf=3%, hệ số 1,1; 0,4; −0,2. Chuẩn alpha 0=3+6,6+0,8−0,6=9,8%. Hệ số HML âm biểu thị phơi nhiễm thiên tăng trưởng, không bảo đảm lợi suất thực âm. Để diễn giải chuẩn năm nhân tố, bổ sung RMW (lợi nhuận hoạt động mạnh trừ yếu) và CMA (đầu tư thận trọng trừ mạnh). Trong đặc tả năm nhân tố giả định tương thích, giữ ba hệ số và phần bù đã nêu, thêm hệ số RMW=0,3 với phần bù 2% và CMA=−0,4 với phần bù 1,5%; hai đóng góp triệt tiêu nhau, chuẩn vẫn 9,8%. Khi ước lượng thực, ba hệ số ban đầu và cách xây dựng nhân tố cũng có thể thay đổi, nên đây không phải cách rút gọn hợp lệ để khớp mô hình năm nhân tố. Hệ số chặn hồi quy đo alpha tương đối với mô hình; quy đổi alpha tháng ra năm cần nêu quy ước.",
      "evidence": "Fama and French (1993) identify common variation related to size and book-to-market beyond the market factor. The French Data Library documents portfolio construction and publishes historical factor series; historical averages are not fixed future premiums. Research protocol: Use documented factor portfolios, total-return data and consistent dates; avoid survivorship and look-ahead bias when constructing portfolios. Separate factor exposure estimates from expected factor premiums. Test incremental explanatory and forecasting power relative to CAPM on held-out markets or periods, report alpha uncertainty and factor correlations. A higher in-sample R² is not proof of a superior expected-return forecast.|Fama và French (1993) xác định biến động chung liên quan quy mô và book-to-market ngoài nhân tố thị trường. French Data Library mô tả xây dựng danh mục và cung cấp chuỗi lịch sử; bình quân lịch sử không phải phần bù tương lai cố định. Quy trình nghiên cứu: Dùng danh mục nhân tố có tài liệu, dữ liệu tổng lợi suất và ngày nhất quán; tránh thiên lệch sống sót và nhìn trước khi xây danh mục. Tách ước lượng phơi nhiễm nhân tố khỏi phần bù kỳ vọng. Kiểm tra sức giải thích và dự báo tăng thêm so CAPM trên thị trường hay kỳ giữ lại, báo bất định alpha và tương quan nhân tố. R² trong mẫu cao hơn không chứng minh dự báo lợi suất kỳ vọng tốt hơn.",
      "application": "Decompose portfolio returns into factor exposures and residual alpha, test factor overlap and compare out-of-sample performance net of costs.|Phân rã lợi suất danh mục thành phơi nhiễm nhân tố và alpha phần dư, kiểm tra giao thoa và so hiệu quả ngoài mẫu sau chi phí.",
      "criticism": "Factor premiums vary by period and market; risk-based and behavioral explanations coexist. Factor mining, turnover, data revisions and implementation costs matter. Kenneth French did not share the 2013 Nobel award. Diagnostic: factor loadings are not portfolio weights and need not sum to one. A negative value loading combined with a positive HML premium reduces the illustrative expected return; historical realized premiums are uncertain estimates, not guaranteed compensation.|Phần bù thay đổi theo thời kỳ và thị trường; lý giải rủi ro và hành vi cùng tồn tại. Khai thác nhân tố, vòng quay, sửa dữ liệu và chi phí quan trọng. Kenneth French không đồng nhận Nobel 2013. Chẩn đoán: hệ số tải nhân tố không phải tỷ trọng danh mục và không cần cộng bằng một. Hệ số tải value âm kết hợp phần bù HML dương giảm lợi suất kỳ vọng minh họa; phần bù thực hiện lịch sử là ước lượng bất định, không phải đền bù chắc chắn.",
      "publication": "Fama & French (1993), Common Risk Factors in the Returns on Stocks and Bonds",
      "url": "https://doi.org/10.1016/0304-405X%2893%2990023-5",
      "references": [
        {
          "title": "Kenneth French Data Library — three factors",
          "url": "https://mba.tuck.dartmouth.edu/pages/faculty/Ken.french/Data_Library/f-f_factors.html",
          "type": "Data and methodology"
        },
        {
          "title": "Five-factor construction",
          "url": "https://mba.tuck.dartmouth.edu/pages/faculty/Ken.French/Data_Library/f-f_5_factors_2x3.html",
          "type": "Data and methodology"
        }
      ],
      "related": [
        "capm",
        "apt",
        "emh",
        "sml"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "consumption-capm",
      "title": "Consumption CAPM|CAPM dựa trên tiêu dùng",
      "author": "Douglas Breeden; Robert Lucas; Mark Rubinstein",
      "year": 1979,
      "nobel": null,
      "summary": "Assets that pay poorly when consumption is low can require a risk premium because they fail to hedge marginal utility.|Tài sản trả thấp khi tiêu dùng thấp có thể cần phần bù rủi ro vì không phòng hộ lợi ích cận biên.",
      "mechanism": "For an unconstrained investor with time-separable expected utility and an interior optimum, the stochastic discount factor is the discounted ratio of marginal utilities. Expected excess returns depend negatively on their covariance with that factor. With CRRA utility the factor rises when consumption growth falls; consumption risk rather than market beta alone determines pricing in the benchmark.|Với nhà đầu tư không bị ràng buộc, lợi ích kỳ vọng tách theo thời gian và nghiệm nội, nhân tố chiết khấu ngẫu nhiên là tỷ lệ lợi ích cận biên có chiết khấu. Lợi suất vượt trội kỳ vọng phụ thuộc âm vào hiệp phương sai với nhân tố đó. Với CRRA, nhân tố tăng khi tăng trưởng tiêu dùng giảm; rủi ro tiêu dùng thay vì chỉ beta thị trường quyết định định giá trong chuẩn.",
      "formula": "1=Eₜ[mₜ₊₁Rₜ₊₁]; m=δ(Cₜ₊₁/Cₜ)^(-γ); E(Rᵢ)−Rf=−Cov(m,Rᵢ)/E(m) (gross returns)",
      "variables": "Two equally probable states have m=.8 and 1.1, and a gross asset return of 1.5 and .7272727 respectively. E(mR)=1, E(m)=.95, Rf=1/.95≈1.05263, E(R)=1.11364; premium≈6.10 pp. The asset pays less when marginal utility is high. δ denotes subjective discounting and γ risk aversion. For a payoff X in the same two states, its time-zero price is E(mX), not E(X) divided by an arbitrary risk-adjusted rate. Claim A pays 100 only in the low-m state and costs .5×.8×100=40; claim B pays 100 only in the high-m state and costs .5×1.1×100=55. Both have expected payoff 50, but expected net returns are 25% and −9.09%, respectively. The combined claim pays 100 for sure and costs 95, implying a risk-free net return of 5.263%. State prices are .4 and .55; risk-neutral probabilities are those state prices divided by .95, not the physical probabilities .5 and .5.|Hai trạng thái cùng xác suất có m=0,8 và 1,1, lợi suất gộp tài sản lần lượt 1,5 và 0,7272727. E(mR)=1, E(m)=0,95, Rf≈1,05263, E(R)=1,11364; phần bù≈6,10 điểm %. Tài sản trả thấp khi lợi ích cận biên cao. δ là chiết khấu chủ quan và γ là ngại rủi ro. Với dòng tiền X trong cùng hai trạng thái, giá tại thời điểm 0 là E(mX), không phải E(X) chia cho một lãi suất điều chỉnh rủi ro tùy ý. Quyền A trả 100 chỉ ở trạng thái m thấp, giá 0,5×0,8×100=40; quyền B trả 100 chỉ ở trạng thái m cao, giá 0,5×1,1×100=55. Cả hai có dòng tiền kỳ vọng 50, nhưng lợi suất ròng kỳ vọng lần lượt 25% và −9,09%. Quyền gộp trả chắc chắn 100, giá 95, suy ra lợi suất phi rủi ro ròng 5,263%. Giá trạng thái là 0,4 và 0,55; xác suất trung hòa rủi ro bằng các giá này chia cho 0,95, không phải xác suất thực 0,5 và 0,5.",
      "evidence": "Mehra and Prescott (1985) find US equity and bill average returns difficult to reconcile with restrictions from a standard class of consumption-based equilibrium models. This equity-premium puzzle motivates richer preferences and market structures, rather than disproving every SDF model.|Mehra và Prescott (1985) ghi nhận lợi suất cổ phiếu và tín phiếu Mỹ khó phù hợp ràng buộc của một lớp mô hình cân bằng tiêu dùng chuẩn. Nghịch lý phần bù cổ phiếu thúc đẩy sở thích và cấu trúc thị trường phong phú hơn, không bác bỏ mọi mô hình SDF.",
      "application": "Consider whether an asset hedges recession-state consumption needs and assess macroeconomic risk alongside conventional beta.|Xét tài sản có phòng hộ nhu cầu tiêu dùng khi suy thoái không và đánh giá rủi ro vĩ mô bên cạnh beta.",
      "criticism": "Aggregate consumption is imperfectly measured; heterogeneous households, borrowing constraints and nonseparable preferences change the pricing kernel. State prices are model dependent.|Tiêu dùng tổng hợp đo không hoàn hảo; khác biệt hộ, hạn chế vay và sở thích không tách được làm thay đổi nhân tố định giá. Giá trạng thái phụ thuộc mô hình.",
      "publication": "Breeden (1979), An Intertemporal Asset Pricing Model with Stochastic Consumption and Investment Opportunities",
      "url": "https://doi.org/10.1016/0304-405X(79)90016-3",
      "references": [
        {
          "title": "Mehra & Prescott (1985), The Equity Premium: A Puzzle",
          "url": "https://www.sciencedirect.com/science/article/pii/0304393285900613",
          "type": "Empirical challenge"
        }
      ],
      "related": [
        "capm",
        "life-cycle",
        "permanent-income",
        "intertemporal-capm",
        "gmm"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "intertemporal-capm",
      "title": "Intertemporal CAPM (ICAPM)|CAPM liên thời gian",
      "author": "Robert C. Merton",
      "year": 1973,
      "nobel": null,
      "summary": "Investors care about future investment opportunities as well as current portfolio returns.|Nhà đầu tư quan tâm cơ hội đầu tư tương lai bên cạnh lợi suất danh mục hiện tại.",
      "mechanism": "A continuous-time dynamic portfolio problem allows interest rates or other state variables to alter future opportunities. Investors may hold hedging portfolios against adverse changes in these states. In equilibrium, risk premiums can reflect market covariance and covariance with state-variable innovations; the factor prices depend on the model.|Bài toán danh mục động thời gian liên tục cho phép lãi suất hoặc biến trạng thái khác đổi cơ hội tương lai. Nhà đầu tư có thể giữ danh mục phòng hộ thay đổi bất lợi. Trong cân bằng, phần bù phản ánh hiệp phương sai thị trường và đổi mới biến trạng thái; giá nhân tố phụ thuộc mô hình.",
      "formula": "Illustrative factor representation E(Rᵢ)−Rf=βᵢMλM+Σβᵢkλk",
      "variables": "Assume market premium=6%, hedging-factor premium=−2%, market loading=1 and hedge loading=.5. Excess return=6−1=5%; with Rf=3%, expected return=8%. These arbitrary factor premiums illustrate the representation, not a calibrated Merton equilibrium.|Giả định phần bù thị trường=6%, nhân tố phòng hộ=−2%, hệ số thị trường=1 và phòng hộ=0,5. Lợi suất vượt trội=5%; Rf=3% cho lợi suất kỳ vọng=8%. Phần bù giả định minh họa biểu diễn, không phải cân bằng Merton hiệu chỉnh.",
      "evidence": "Fama (1991) reviews intertemporal and consumption-based pricing tests and the joint problem of choosing state variables and expected-return benchmarks. Factor regressions alone do not identify intertemporal hedging demand.|Fama (1991) tổng quan kiểm định định giá liên thời gian và tiêu dùng, cùng vấn đề đồng thời chọn biến trạng thái và chuẩn lợi suất. Hồi quy nhân tố không tự nhận dạng cầu phòng hộ liên thời gian.",
      "application": "Assess long-horizon exposure to changing rates, labor income and reinvestment opportunities, distinguishing hedging motives from one-period mean–variance optimization.|Đánh giá phơi nhiễm dài hạn với lãi suất, thu nhập lao động và cơ hội tái đầu tư thay đổi; phân biệt động cơ phòng hộ với tối ưu trung bình–phương sai một kỳ.",
      "criticism": "State-variable selection, estimation noise and incomplete markets limit empirical implementation. Not every multifactor regression is a structural ICAPM.|Chọn biến trạng thái, nhiễu ước lượng và thị trường không đầy đủ giới hạn ứng dụng. Không phải mọi hồi quy đa nhân tố đều là ICAPM cấu trúc.",
      "publication": "Merton (1973), An Intertemporal Capital Asset Pricing Model",
      "url": "https://doi.org/10.2307/2978688",
      "references": [
        {
          "title": "Fama (1991), Efficient Capital Markets II",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1991.tb04636.x",
          "type": "Research review"
        }
      ],
      "related": [
        "capm",
        "consumption-capm",
        "apt"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "bsm",
      "title": "Black–Scholes–Merton Option Pricing|Định giá quyền chọn Black–Scholes–Merton",
      "author": "Fischer Black; Myron Scholes; Robert C. Merton",
      "year": 1973,
      "nobel": 1997,
      "summary": "Dynamic replication and no-arbitrage yield a benchmark for European options under specified diffusion and trading assumptions.|Sao chép động và không arbitrage cho chuẩn quyền chọn châu Âu dưới giả định khuếch tán và giao dịch xác định.",
      "mechanism": "Assume a lognormal underlying price process with constant volatility, constant continuously compounded risk-free rate, continuous frictionless trading and no arbitrage. A delta-hedged position eliminates local diffusion risk. Under the risk-neutral measure the option is the discounted expected payoff; the real-world expected stock return is not an input. The formulas below allow constant continuous dividend yield q.|Giả định giá cơ sở lognormal với biến động không đổi, lãi phi rủi ro ghép liên tục cố định, giao dịch liên tục không ma sát và không arbitrage. Vị thế phòng hộ delta loại rủi ro khuếch tán cục bộ. Dưới xác suất trung lập rủi ro, quyền chọn là hiện giá khoản chi trả kỳ vọng; lợi suất cổ phiếu thực không phải đầu vào. Công thức cho suất cổ tức liên tục q cố định.",
      "formula": "C=S e^(−qT)N(d₁)−K e^(−rT)N(d₂); P=C−S e^(−qT)+K e^(−rT); d₁=[ln(S/K)+(r−q+σ²/2)T]/(σ√T); d₂=d₁−σ√T",
      "variables": "S=100, K=100, T=1 year, r=5%, q=0, σ=20% annualized: d₁=.35, d₂=.15, call≈10.45, put≈5.57. N is the standard normal CDF. Put-call parity C−P≈4.88. European exercise only. At the stated inputs with q=0, call delta=N(.35)≈.63683; put delta≈−.36317. A long call hedged with a short .63683 shares per unit option has approximately zero local spot sensitivity, not zero total risk. Gamma is N′(d₁)/(Sσ√T)≈.01876 per price unit, and vega is S N′(d₁)√T≈37.52 per 1.00 change in volatility (about .3752 per percentage point). These are local derivatives at the current inputs; finite shocks and discrete rebalancing need separate repricing.|S=100, K=100, T=1 năm, r=5%, q=0, σ=20% theo năm: d₁=0,35, d₂=0,15, call≈10,45, put≈5,57. N là hàm phân phối tích lũy chuẩn. Ngang giá put-call C−P≈4,88. Chỉ thực hiện kiểu châu Âu. Tại đầu vào đã nêu với q=0, delta call=N(0,35)≈0,63683; delta put≈−0,36317. Mua một quyền call và bán khống 0,63683 cổ phiếu trên mỗi đơn vị quyền cho độ nhạy giá giao ngay cục bộ gần 0, không phải rủi ro tổng bằng 0. Gamma=N′(d₁)/(Sσ√T)≈0,01876 trên mỗi đơn vị giá; vega=S N′(d₁)√T≈37,52 trên mức biến động đổi 1,00 (khoảng 0,3752 trên một điểm phần trăm). Đây là đạo hàm cục bộ ở đầu vào hiện tại; cú sốc hữu hạn và tái cân bằng rời rạc cần định giá lại.",
      "evidence": "The San Francisco Fed (1998) explains the replication insight behind the 1997 award. Market practice uses implied volatility surfaces because a single constant volatility generally fails to fit all strikes and maturities. The benchmark is not an empirical guarantee of the quoted price.|Fed San Francisco (1998) giải thích ý tưởng sao chép của giải 1997. Thực tế dùng bề mặt biến động hàm ý vì một mức biến động cố định thường không khớp mọi giá thực hiện và kỳ hạn. Chuẩn không bảo đảm giá giao dịch.",
      "application": "Calculate an illustrative European option value and compare sensitivities to volatility, rates, dividend yield and time; separate model valuation from executable quotes.|Tính giá minh họa quyền chọn châu Âu và so độ nhạy biến động, lãi suất, cổ tức và thời gian; tách định giá mô hình khỏi báo giá thực thi.",
      "criticism": "Jumps, discrete hedging, liquidity, stochastic volatility and early exercise can invalidate the benchmark. Fischer Black contributed foundational work but died before the 1997 award to Merton and Scholes. Diagnostic: check European put-call parity using dividend-adjusted spot and discounted strike, then verify no-arbitrage price bounds. An implied volatility is conditional on this pricing model; American exercise, discrete dividends and transaction costs require different treatment.|Bước nhảy, phòng hộ rời rạc, thanh khoản, biến động ngẫu nhiên và thực hiện sớm có thể làm chuẩn không phù hợp. Fischer Black có đóng góp nền tảng nhưng qua đời trước giải 1997 trao cho Merton và Scholes. Chẩn đoán: kiểm tra ngang giá put-call châu Âu với spot điều chỉnh cổ tức và giá thực hiện chiết khấu, rồi kiểm tra biên giá không arbitrage. Biến động hàm ý phụ thuộc mô hình định giá; thực hiện kiểu Mỹ, cổ tức rời rạc và chi phí giao dịch cần xử lý khác.",
      "publication": "Black & Scholes (1973), The Pricing of Options and Corporate Liabilities",
      "url": "https://doi.org/10.1086/260062",
      "references": [
        {
          "title": "San Francisco Fed — The 1997 Nobel Prize in Economics",
          "url": "https://www.frbsf.org/research-and-insights/publications/economic-letter/1998/02/the-1997-nobel-prize-in-economics/",
          "type": "Official explanatory reference"
        }
      ],
      "related": [
        "capm",
        "apt",
        "intertemporal-capm"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "modigliani-miller",
      "title": "Modigliani–Miller Capital Structure|Lý thuyết cấu trúc vốn Modigliani–Miller",
      "author": "Franco Modigliani; Merton Miller",
      "year": 1958,
      "nobel": 1990,
      "summary": "Under restrictive frictionless conditions, financing mix alone does not alter firm value; corporate taxes change the benchmark.|Dưới điều kiện không ma sát chặt, chỉ thay cơ cấu tài trợ không đổi giá trị doanh nghiệp; thuế doanh nghiệp đổi chuẩn.",
      "mechanism": "With identical operating cash flows and risk, no taxes, distress costs or information frictions, investors can reproduce leverage independently. No-arbitrage gives equal firm values and equity becomes riskier with leverage. With corporate tax only and permanent fixed debt whose shield can be fully used and discounted at debt cost, the standard extension adds a tax shield.|Với dòng tiền vận hành và rủi ro giống nhau, không thuế, chi phí kiệt quệ hay ma sát thông tin, nhà đầu tư có thể tái tạo đòn bẩy. Không arbitrage cho giá trị bằng nhau và vốn cổ phần rủi ro hơn khi tăng nợ. Chỉ có thuế doanh nghiệp và nợ cố định vĩnh viễn, lá chắn sử dụng đầy đủ và chiết khấu theo chi phí nợ, mở rộng chuẩn cộng lá chắn thuế.",
      "formula": "No tax: VL=VU; rE=rU+(rU−rD)D/E. Corporate-tax benchmark: VL=VU+TcD; rE=rU+(rU−rD)(1−Tc)D/E",
      "variables": "VU=100, D=40, rU=10%, rD=5%. No tax: E=60, rE=13.33%, WACC=10%. With Tc=25% and permanent debt, VL=110, E=70, rE≈12.14%, after-tax WACC≈9.09%. Use market-value weights and consistent assumptions.|VU=100, D=40, rU=10%, rD=5%. Không thuế: E=60, rE=13,33%, WACC=10%. Với Tc=25% và nợ vĩnh viễn, VL=110, E=70, rE≈12,14%, WACC sau thuế≈9,09%. Dùng trọng số giá trị thị trường và giả định nhất quán.",
      "evidence": "Myers (1984) discusses why taxes alone cannot explain observed capital structure and reviews competing theories. MM is a theoretical benchmark; observed leverage-value correlations need not identify causal effects.|Myers (1984) bàn vì sao chỉ thuế không giải thích cơ cấu vốn quan sát và tổng quan lý thuyết cạnh tranh. MM là chuẩn lý thuyết; tương quan đòn bẩy–giá trị không tự nhận dạng nhân quả.",
      "application": "Separate operating enterprise value from financing effects and test leverage assumptions when calculating cost of capital or APV.|Tách giá trị hoạt động khỏi tác động tài trợ và kiểm tra giả định đòn bẩy khi tính chi phí vốn hay APV.",
      "criticism": "Personal taxes, distress, covenants, issuance costs, imperfect information and variable debt change the conclusion. The tax-only result is not an instruction to maximize debt. Diagnostic: V_L=V_U+T_cD uses a perpetual usable tax shield under the stated debt policy. If equity value approaches zero or taxable income cannot absorb deductions, the simple equity-cost and shield calculations cannot be extrapolated mechanically.|Thuế cá nhân, kiệt quệ, điều khoản nợ, chi phí phát hành, thông tin không hoàn hảo và nợ biến đổi làm thay đổi kết luận. Kết quả chỉ thuế không phải chỉ dẫn tối đa hóa nợ. Chẩn đoán: V_L=V_U+T_cD dùng lá chắn thuế vĩnh viễn có thể sử dụng dưới chính sách nợ đã nêu. Nếu vốn cổ phần tiến về 0 hoặc thu nhập chịu thuế không hấp thụ khoản khấu trừ, không ngoại suy máy móc chi phí vốn cổ phần và lá chắn.",
      "publication": "Modigliani & Miller (1958), The Cost of Capital, Corporation Finance and the Theory of Investment",
      "url": "https://www.jstor.org/stable/1809766",
      "references": [
        {
          "title": "Modigliani & Miller (1963), Corporate Income Taxes and the Cost of Capital: A Correction",
          "url": "https://www.jstor.org/stable/1809167",
          "type": "Original tax extension"
        },
        {
          "title": "Myers (1984), The Capital Structure Puzzle",
          "url": "https://www.nber.org/papers/w1393",
          "type": "Research review"
        }
      ],
      "related": [
        "tradeoff",
        "pecking-order",
        "dividend-irrelevance",
        "capm"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Capital Allocation Divide"
    },
    {
      "id": "tradeoff",
      "title": "Static Trade-off Theory|Lý thuyết đánh đổi cấu trúc vốn",
      "author": "Stewart Myers; earlier tax and distress research",
      "year": 1984,
      "nobel": null,
      "summary": "An interior target debt level may balance incremental tax benefits against incremental expected financial distress costs.|Mức nợ mục tiêu nội có thể cân bằng lợi ích thuế tăng thêm với chi phí kiệt quệ tài chính kỳ vọng tăng thêm.",
      "mechanism": "Debt can create tax shields but rising fixed obligations raise expected distress costs, including indirect losses of customers, investment and flexibility. At an interior optimum with differentiable concave net benefits, marginal shield equals marginal expected distress cost; agency and other effects can extend the model.|Nợ tạo lá chắn thuế nhưng nghĩa vụ cố định tăng làm chi phí kiệt quệ kỳ vọng tăng, gồm mất khách hàng, đầu tư và linh hoạt. Tại nghiệm nội với lợi ích ròng khả vi lõm, lá chắn cận biên bằng chi phí kiệt quệ cận biên; đại diện và tác động khác mở rộng mô hình.",
      "formula": "Illustrative VL(D)=VU+TcD−PV(expected distress costs); interior dVL/dD=0",
      "variables": "VU=100, Tc=.25, illustrative PV distress=.005D², feasible D∈[0,60]. D*=25; value=100+6.25−3.125=103.125. At D=50 value=100. Coefficient .005 is invented for teaching, not a calibrated distress estimate.|VU=100, Tc=0,25, hiện giá kiệt quệ minh họa=0,005D², D khả thi từ 0 đến 60. D*=25; giá trị=103,125. Tại D=50 giá trị=100. Hệ số 0,005 là giả định giảng dạy, không phải ước lượng thực.",
      "evidence": "Shyam-Sunder and Myers (1999) compare a target-adjustment model with financing-deficit behavior; their sample favors the latter. Chirinko and Singha (2000) question the power of the proposed tests to distinguish theories. Neither establishes a universal optimal debt ratio.|Shyam-Sunder và Myers (1999) so mô hình điều chỉnh mục tiêu với hành vi thâm hụt tài trợ; mẫu của họ nghiêng về mô hình sau. Chirinko và Singha (2000) nghi ngờ khả năng phân biệt của kiểm định. Không nghiên cứu nào xác lập tỷ lệ nợ tối ưu phổ quát.",
      "application": "Compare alternative financing structures under tax capacity, covenant, liquidity and distress scenarios rather than minimizing WACC mechanically.|So cấu trúc tài trợ theo khả năng dùng thuế, covenant, thanh khoản và kịch bản kiệt quệ thay vì tối thiểu WACC máy móc.",
      "criticism": "Distress probabilities and indirect costs are hard to estimate; adjustment costs and time-varying targets complicate static tests.|Xác suất kiệt quệ và chi phí gián tiếp khó ước lượng; chi phí điều chỉnh và mục tiêu biến đổi theo thời gian làm kiểm định tĩnh phức tạp.",
      "publication": "Myers (1984), The Capital Structure Puzzle",
      "url": "https://www.nber.org/papers/w1393",
      "references": [
        {
          "title": "Shyam-Sunder & Myers — Testing Static Trade-off Against Pecking Order",
          "url": "https://www.nber.org/papers/w4722",
          "type": "Empirical study"
        },
        {
          "title": "Chirinko & Singha (2000), critical comment",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S0304405X00000787",
          "type": "Empirical critique"
        }
      ],
      "related": [
        "modigliani-miller",
        "pecking-order",
        "financial-accelerator",
        "minsky"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "pecking-order",
      "title": "Pecking Order Theory|Lý thuyết trật tự ưu tiên tài trợ",
      "author": "Stewart Myers; Nicholas Majluf",
      "year": 1984,
      "nobel": null,
      "summary": "Information asymmetry may lead firms to prefer internal financing, then relatively safe debt, then outside equity.|Bất cân xứng thông tin có thể khiến doanh nghiệp ưu tiên vốn nội bộ, sau đó nợ tương đối an toàn, cuối cùng cổ phần bên ngoài.",
      "mechanism": "Managers may know more about existing asset value than outside investors. Equity issuance can transfer value away from incumbent shareholders when shares are undervalued; under the model, this can cause rejection of positive-NPV projects. Internal cash avoids issuance and debt may be less information-sensitive, subject to debt capacity.|Quản lý có thể biết giá trị tài sản hiện có hơn nhà đầu tư ngoài. Phát hành cổ phiếu khi bị định giá thấp có thể chuyển giá trị khỏi cổ đông cũ; trong mô hình, điều này có thể làm bỏ dự án NPV dương. Tiền nội bộ tránh phát hành và nợ có thể ít nhạy thông tin hơn, tùy khả năng vay.",
      "formula": "Illustrative financing deficit=investment+payouts+other net cash needs−internal funds",
      "variables": "Investment=90, payout=10, internal funds=60, no other net needs: deficit=40. If only 25 additional safe debt is feasible, remaining financing need=15. Equity or project adjustment may follow; the hierarchy is conditional, not mandatory.|Đầu tư=90, phân phối=10, vốn nội bộ=60, không nhu cầu khác: thâm hụt=40. Nếu chỉ vay thêm an toàn được 25, nhu cầu còn=15. Có thể phát hành cổ phần hoặc điều chỉnh dự án; thứ tự có điều kiện, không bắt buộc.",
      "evidence": "Shyam-Sunder and Myers (1999) report strong explanatory power of financing deficits in their sample. Later studies and Chirinko–Singha's critique show that similar observed financing can arise from other mechanisms and tests may not discriminate well.|Shyam-Sunder và Myers (1999) ghi nhận sức giải thích mạnh của thâm hụt tài trợ trong mẫu. Nghiên cứu sau và phản biện Chirinko–Singha cho thấy tài trợ quan sát tương tự có thể do cơ chế khác và kiểm định khó phân biệt.",
      "application": "Forecast financing deficits, debt headroom and dilution scenarios; distinguish signaling effects from underlying investment NPV.|Dự báo thâm hụt, dư địa nợ và pha loãng; tách tín hiệu khỏi NPV đầu tư cơ bản.",
      "criticism": "Debt capacity, market timing, taxes and agency can reverse the ranking; a financing hierarchy does not itself identify management's motivation.|Khả năng vay, thời điểm thị trường, thuế và đại diện có thể đảo thứ tự; thứ tự tài trợ không tự nhận dạng động cơ quản lý.",
      "publication": "Myers & Majluf (1984), Corporate Financing and Investment Decisions When Firms Have Information That Investors Do Not Have",
      "url": "https://www.nber.org/papers/w1396",
      "references": [
        {
          "title": "Shyam-Sunder & Myers — Testing Static Trade-off Against Pecking Order",
          "url": "https://www.nber.org/papers/w4722",
          "type": "Empirical study"
        },
        {
          "title": "Chirinko & Singha (2000), critical comment",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S0304405X00000787",
          "type": "Empirical critique"
        }
      ],
      "related": [
        "tradeoff",
        "modigliani-miller",
        "lemons"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Capital Allocation Divide"
    },
    {
      "id": "dividend-irrelevance",
      "title": "Dividend Irrelevance Theory|Lý thuyết cổ tức không ảnh hưởng giá trị",
      "author": "Merton Miller; Franco Modigliani",
      "year": 1961,
      "nobel": 1990,
      "summary": "With a fixed investment policy and frictionless markets, payout timing alone does not change shareholder wealth.|Với chính sách đầu tư cố định và thị trường không ma sát, chỉ thời điểm phân phối không đổi tài sản cổ đông.",
      "mechanism": "Absent taxes, trading and issuance costs, information effects and agency conflicts, investors can create homemade dividends by selling shares or reinvest distributions. Higher payouts reduce retained financing or require equivalent new capital when investment is fixed; value does not rise simply because more cash is paid out.|Không thuế, chi phí giao dịch và phát hành, hiệu ứng thông tin và xung đột đại diện, nhà đầu tư có thể tạo cổ tức tự chế bằng bán cổ phần hoặc tái đầu tư phân phối. Chi trả cao giảm tài trợ giữ lại hoặc cần vốn mới tương đương khi đầu tư cố định; giá trị không tăng chỉ vì trả thêm tiền.",
      "formula": "One-period value P₀=(D₁+P₁)/(1+rE); fixed investment and equivalent financing",
      "variables": "If share value immediately before a cash payout is 100 and dividend is 5, the frictionless ex-dividend value is 95, holding other news fixed. Wealth after payout=95+5=100. This is an instantaneous benchmark, not a prediction of actual ex-date returns.|Nếu giá cổ phiếu ngay trước trả tiền là 100 và cổ tức 5, giá sau tách quyền không ma sát là 95, giữ tin khác cố định. Tài sản sau chi trả=95+5=100. Đây là chuẩn tức thời, không dự báo lợi suất ngày giao dịch thực.",
      "evidence": "Miller and Modigliani (1961) derive irrelevance as a benchmark. Myers (1984) notes dividend announcements can carry information; an observed price response to unexpected payout changes does not isolate a pure distribution effect.|Miller và Modigliani (1961) suy ra tính không ảnh hưởng như chuẩn. Myers (1984) ghi nhận công bố cổ tức có thể chứa thông tin; phản ứng giá trước chi trả bất ngờ không tách riêng tác động phân phối thuần.",
      "application": "Analyze dividend sustainability, cash flows and reinvestment opportunity; do not count the same distribution in both terminal value and cash flow.|Phân tích bền vững cổ tức, dòng tiền và cơ hội tái đầu tư; không tính hai lần cùng khoản phân phối trong giá trị cuối kỳ và dòng tiền.",
      "criticism": "Taxes, clientele, signaling, agency costs, financing constraints and repurchase alternatives can make real payout choices consequential.|Thuế, nhóm nhà đầu tư, tín hiệu, chi phí đại diện, hạn chế tài trợ và mua lại cổ phiếu có thể khiến quyết định chi trả thực sự quan trọng.",
      "publication": "Miller & Modigliani (1961), Dividend Policy, Growth, and the Valuation of Shares",
      "url": "https://doi.org/10.1086/294442",
      "references": [
        {
          "title": "Myers (1984), The Capital Structure Puzzle",
          "url": "https://www.nber.org/papers/w1393",
          "type": "Contextual research"
        }
      ],
      "related": [
        "modigliani-miller",
        "pecking-order",
        "emh"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Capital Allocation Divide"
    },
    {
      "id": "agency",
      "title": "Agency Theory in Corporate Finance|Lý thuyết đại diện trong tài chính doanh nghiệp",
      "author": "Michael Jensen; William Meckling",
      "year": 1976,
      "nobel": null,
      "summary": "Delegating decisions can create conflicts between managers, shareholders and creditors when their objectives differ.|Ủy quyền quyết định có thể gây xung đột giữa quản lý, cổ đông và chủ nợ khi mục tiêu khác nhau.",
      "mechanism": "With costly monitoring and imperfect contracts, managers may consume private benefits or avoid valuable risky projects; shareholders may also shift risk to creditors. Monitoring, bonding and incentive design reduce some conflicts but consume resources. Agency cost includes remaining value losses, not only explicit expenses.|Khi giám sát tốn kém và hợp đồng không hoàn hảo, quản lý có thể hưởng lợi riêng hoặc tránh dự án rủi ro có giá trị; cổ đông cũng có thể chuyển rủi ro sang chủ nợ. Giám sát, cam kết và thiết kế động lực giảm xung đột nhưng tốn nguồn lực. Chi phí đại diện gồm tổn thất giá trị còn lại, không chỉ chi phí trực tiếp.",
      "formula": "Agency cost = monitoring expenditure + bonding expenditure + residual loss (consistent present values)",
      "variables": "A governance arrangement costs 3 in monitoring, 2 in bonding and leaves a residual value loss of 4. Total agency cost=9. An alternative raises monitoring to 5 but reduces residual loss to 1, holding bonding fixed: total=8, an improvement of 1.|Một cơ chế quản trị tốn 3 giám sát, 2 cam kết và tổn thất giá trị còn lại 4. Tổng chi phí=9. Phương án khác tăng giám sát lên 5, giảm tổn thất còn 1, giữ cam kết: tổng=8, cải thiện 1.",
      "evidence": "Ang, Cole and Lin (2000) compare agency-cost proxies across ownership and management structures using a sole owner-manager benchmark. Proxy choice and ownership endogeneity limit causal interpretation.|Ang, Cole và Lin (2000) so sánh đại diện chi phí đại diện giữa cấu trúc sở hữu và quản lý với chuẩn chủ sở hữu duy nhất kiêm quản lý. Lựa chọn biến đại diện và tính nội sinh sở hữu giới hạn diễn giải nhân quả.",
      "application": "Analyze incentive pay, related-party transactions, debt covenants and governance quality when valuing firms; distinguish cash expenses from opportunity losses.|Phân tích lương thưởng, giao dịch bên liên quan, điều khoản nợ và chất lượng quản trị khi định giá; phân biệt chi tiền với tổn thất cơ hội.",
      "criticism": "Agency costs are not directly observable in full; stewardship, reputation and heterogeneous objectives may alter predictions. Contract theory is broader than the Jensen–Meckling formulation.|Không quan sát đầy đủ chi phí đại diện; tinh thần quản lý có trách nhiệm, danh tiếng và mục tiêu khác nhau có thể đổi dự đoán. Lý thuyết hợp đồng rộng hơn khung Jensen–Meckling.",
      "publication": "Jensen & Meckling (1976), Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure",
      "url": "https://doi.org/10.1016/0304-405X%2876%2990026-X",
      "references": [
        {
          "title": "Ang, Cole & Lin (2000), Agency Costs and Ownership Structure",
          "url": "https://onlinelibrary.wiley.com/doi/10.1111/0022-1082.00201",
          "type": "Empirical study"
        }
      ],
      "related": [
        "firm-theory",
        "coase",
        "tradeoff",
        "pecking-order"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "tobin-q",
      "title": "Tobin’s q Theory of Investment|Lý thuyết đầu tư q của Tobin",
      "author": "James Tobin; Fumio Hayashi",
      "year": 1969,
      "nobel": 1981,
      "summary": "The ratio of an additional unit of installed capital's shadow value to its acquisition cost can guide investment under adjustment-cost assumptions.|Tỷ số giá trị bóng của một đơn vị vốn lắp đặt tăng thêm so với chi phí mua có thể định hướng đầu tư dưới giả định chi phí điều chỉnh.",
      "mechanism": "Marginal q governs investment incentives in canonical models: a unit of installed capital worth more than its purchase cost creates an incentive to invest, with adjustment costs moderating the response. Average Q uses market valuation relative to replacement cost. Their equality requires restrictive conditions, such as those in Hayashi's competitive constant-returns benchmark.|q cận biên chi phối động lực đầu tư trong mô hình chuẩn: đơn vị vốn lắp đặt có giá trị cao hơn chi phí mua tạo động lực đầu tư, chi phí điều chỉnh làm dịu phản ứng. Q bình quân dùng định giá thị trường so với chi phí thay thế. Hai đại lượng bằng nhau cần điều kiện chặt như chuẩn cạnh tranh lợi suất không đổi theo quy mô của Hayashi.",
      "formula": "Average Q≈market value of operating assets/replacement cost; marginal q=shadow value of incremental capital/unit acquisition cost",
      "variables": "Operating assets valued at 150 against replacement cost 120 give average Q=1.25. If an additional capital unit is worth 110 and costs 100 before adjustment costs, marginal q=1.10. A market Q above one does not itself prove every proposed project has positive NPV.|Tài sản hoạt động định giá 150, chi phí thay thế 120 cho Q bình quân=1,25. Đơn vị vốn tăng thêm đáng giá 110, chi phí 100 trước chi phí điều chỉnh cho q cận biên=1,10. Q thị trường trên một không tự chứng minh mọi dự án có NPV dương.",
      "evidence": "A Federal Reserve staff study, Valuation, Investment and the Pure Profit Share (2004), finds its estimated monopoly-rent component explains only a small share of Q fluctuations and minimally changes the investment relationship. Average Q can be a noisy proxy.|Nghiên cứu Fed Valuation, Investment and the Pure Profit Share (2004) cho thấy thành phần địa tô độc quyền ước lượng chỉ giải thích phần nhỏ dao động Q và thay đổi ít quan hệ đầu tư. Q bình quân có thể là biến đại diện nhiễu.",
      "application": "Compare valuation to replacement-cost estimates and analyze capex incentives while controlling for intangible assets, monopoly rents and adjustment costs.|So định giá với chi phí thay thế ước lượng và phân tích động lực capex, xét tài sản vô hình, địa tô độc quyền và chi phí điều chỉnh.",
      "criticism": "Replacement cost and marginal shadow values are hard to observe. Market power, taxes, financing constraints and gestation lags weaken the average-Q interpretation.|Chi phí thay thế và giá trị bóng cận biên khó quan sát. Quyền lực thị trường, thuế, hạn chế tài trợ và độ trễ xây dựng làm yếu diễn giải Q bình quân.",
      "publication": "Hayashi (1982), Tobin's Marginal q and Average q: A Neoclassical Interpretation",
      "url": "https://doi.org/10.2307/1912538",
      "references": [
        {
          "title": "Federal Reserve — Valuation, Investment and the Pure Profit Share",
          "url": "https://www.federalreserve.gov/econres/feds/valuation-investment-and-the-pure-profit-share.htm",
          "type": "Empirical study"
        }
      ],
      "related": [
        "firm-theory",
        "efficient-frontier",
        "modigliani-miller"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Capital Allocation Divide"
    },
    {
      "id": "microstructure",
      "title": "Market Microstructure|Cấu trúc vi mô thị trường tài chính",
      "author": "Lawrence Glosten; Paul Milgrom; Albert Kyle and others",
      "year": 1985,
      "nobel": null,
      "summary": "Trading rules, information and dealer or order-book mechanisms determine how transactions become prices.|Quy tắc giao dịch, thông tin và cơ chế nhà tạo lập hoặc sổ lệnh xác định giao dịch chuyển thành giá thế nào.",
      "mechanism": "In the Glosten–Milgrom benchmark, a competitive risk-neutral dealer conditions quotes on order direction because informed traders may know fundamental value better. Buy orders raise conditional expected value and sell orders lower it. Real spreads can also compensate inventory risk, operating costs and limited competition.|Trong chuẩn Glosten–Milgrom, nhà tạo lập cạnh tranh trung lập rủi ro đặt giá theo hướng lệnh vì người giao dịch có thông tin có thể biết giá trị cơ bản tốt hơn. Lệnh mua tăng giá trị kỳ vọng có điều kiện, lệnh bán giảm nó. Spread thực còn bù rủi ro tồn kho, chi phí hoạt động và cạnh tranh hạn chế.",
      "formula": "Midquote M=(ask+bid)/2; relative quoted spread=(ask−bid)/M; signed effective spread=2s(P−M), s=+1 for buys and −1 for sells; absolute-distance version=2×|P−M|",
      "variables": "Bid=99, ask=101, M=100, quoted spread=2 or 2%. A buy executed at P=100.5 has signed effective spread=1 or 1% of M. A buy below M can have a negative signed spread, unlike the absolute-distance measure. For regulatory reporting, use the applicable benchmark time and quote definition; execution at the quote is not guaranteed for large quantities.|Bid=99, ask=101, M=100, spread niêm yết=2 hay 2%. Lệnh mua tại P=100,5 có spread hiệu lực có dấu=1 hay 1% của M. Lệnh mua dưới M có thể cho spread có dấu âm, khác thước đo khoảng cách tuyệt đối. Khi báo cáo theo quy định, dùng thời điểm chuẩn và định nghĩa báo giá áp dụng; không bảo đảm thực hiện tại báo giá cho khối lượng lớn.",
      "evidence": "Glosten and Milgrom (1985) derive implications of adverse selection for quotes and transaction-price behavior. Their model predicts a spread even without inventory costs; identifying its components requires trade and quote data, not just a daily close.|Glosten và Milgrom (1985) suy ra tác động lựa chọn bất lợi đến báo giá và giá giao dịch. Mô hình dự đoán spread dù không có chi phí tồn kho; nhận dạng thành phần cần dữ liệu lệnh và báo giá, không chỉ giá đóng cửa.",
      "application": "Assess execution costs, order size, market depth and implementation shortfall when evaluating realized portfolio performance.|Đánh giá chi phí thực hiện, cỡ lệnh, độ sâu và chênh lệch thực hiện khi đánh giá hiệu quả danh mục thực.",
      "criticism": "Venue fragmentation, latency, auctions, hidden orders and inventory risk complicate stylized dealer models. Spread alone does not measure all liquidity costs.|Phân mảnh sàn, độ trễ, đấu giá, lệnh ẩn và rủi ro tồn kho làm phức tạp mô hình nhà tạo lập. Spread không đo hết chi phí thanh khoản.",
      "publication": "Glosten & Milgrom (1985), Bid, Ask and Transaction Prices in a Specialist Market with Heterogeneously Informed Traders",
      "url": "https://www.sciencedirect.com/science/article/pii/0304405X85900443",
      "references": [
        {
          "title": "Columbia Business School — publication record",
          "url": "https://business.columbia.edu/faculty/research/bid-ask-and-transaction-prices-specialist-market-heterogeneously-informed-traders",
          "type": "Bibliographic reference"
        },
        {
          "title": "SEC (2024), Disclosure of Order Execution Information — Rule 600 definitions",
          "url": "https://www.sec.gov/files/rules/final/2024/34-99679.pdf",
          "type": "Regulatory definition"
        }
      ],
      "related": [
        "lemons",
        "emh",
        "market-funding-liquidity"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "merton-credit",
      "title": "Merton Structural Credit Risk Model|Mô hình rủi ro tín dụng cấu trúc Merton",
      "author": "Robert C. Merton",
      "year": 1974,
      "nobel": null,
      "summary": "Equity resembles a call option on firm assets when a single zero-coupon debt obligation matures and shareholders have limited liability.|Vốn cổ phần giống quyền chọn mua trên tài sản doanh nghiệp khi một khoản nợ zero-coupon đáo hạn và cổ đông có trách nhiệm hữu hạn.",
      "mechanism": "In the stylized model, asset value follows a lognormal diffusion. At maturity, creditors receive min(VT,F) and shareholders max(VT−F,0). Default occurs at maturity if assets are below promised debt face value. Under the pricing measure, default probability uses the risk-free drift; physical probability requires an estimated physical drift. Market equity and volatility may be used to infer unobservable asset value and volatility.|Trong mô hình giản lược, giá trị tài sản tuân khuếch tán lognormal. Khi đáo hạn, chủ nợ nhận min(VT,F), cổ đông nhận max(VT−F,0). Vỡ nợ tại đáo hạn nếu tài sản thấp hơn mệnh giá nợ. Xác suất theo thước đo định giá dùng độ trôi phi rủi ro; xác suất thực cần ước lượng độ trôi thực. Vốn cổ phần và biến động thị trường có thể dùng suy ra tài sản và biến động tài sản không quan sát được.",
      "formula": "E=VN(d₁)−Fe^(−rT)N(d₂); risky debt=V−E; Q(default)=N(−d₂); d₂=[ln(V/F)+(r−σV²/2)T]/(σV√T); d₁=d₂+σV√T",
      "variables": "V=100, F=80, T=1 year, r=5%, σV=20%, no payouts: d₂≈1.2657, d₁≈1.4657, risk-neutral default probability≈10.28%. V is current asset value, F promised face value, N the standard normal CDF. If assets at maturity are 60, debt receives 60 and equity zero; if 120, debt receives 80 and equity 40. These are not estimated real default probabilities. Using the stated inputs, equity is approximately 24.59 and risky debt 75.41. The default-free present value of the same face value is 80e^(−.05)≈76.10. The debt yield is ln(80/75.41)≈5.91% continuously compounded, or about 91 basis points above the risk-free rate. If the physical asset drift is instead μ=8%, physical default probability is N(−[ln(100/80)+(.08−.02)]/.2)≈7.84%. Do not infer a physical default frequency directly from the credit spread or from the risk-neutral probability; recovery and pricing of risk matter.|V=100, F=80, T=1 năm, r=5%, σV=20%, không phân phối: d₂≈1,2657, d₁≈1,4657, xác suất vỡ nợ trung lập rủi ro≈10,28%. V là giá trị tài sản hiện tại, F mệnh giá nợ phải trả, N là hàm phân phối tích lũy chuẩn. Nếu tài sản đáo hạn 60, nợ nhận 60 và cổ phần 0; nếu 120, nợ nhận 80 và cổ phần 40. Đây không phải xác suất thực ước lượng. Với đầu vào đã nêu, vốn cổ phần xấp xỉ 24,59 và nợ rủi ro 75,41. Hiện giá phi rủi ro của cùng mệnh giá là 80e^(−0,05)≈76,10. Lợi suất nợ ln(80/75,41)≈5,91% theo ghép lãi liên tục, cao hơn lãi phi rủi ro khoảng 91 điểm cơ bản. Nếu độ trôi tài sản theo xác suất thực là μ=8%, xác suất vỡ nợ thực là N(−[ln(100/80)+(0,08−0,02)]/0,2)≈7,84%. Không suy trực tiếp tần suất vỡ nợ thực từ chênh lệch tín dụng hay xác suất trung hòa rủi ro; thu hồi và định giá rủi ro có vai trò quan trọng.",
      "evidence": "Bharath and Shumway (2008) evaluate default forecasts and compare Merton distance-to-default with simpler specifications. The study motivates checking incremental predictive performance rather than assuming structural complexity improves forecasts.|Bharath và Shumway (2008) đánh giá dự báo vỡ nợ và so khoảng cách vỡ nợ Merton với đặc tả đơn giản hơn. Nghiên cứu thúc đẩy kiểm tra giá trị dự báo tăng thêm thay vì mặc định độ phức tạp cải thiện dự báo.",
      "application": "Use asset coverage, debt maturity and volatility scenarios to analyze credit sensitivity; distinguish physical default estimates from pricing probabilities.|Dùng kịch bản bảo đảm tài sản, kỳ hạn nợ và biến động để phân tích độ nhạy tín dụng; phân biệt xác suất vỡ nợ thực và định giá.",
      "criticism": "Real firms have multiple debt classes, early default, payouts, covenant triggers, jumps and uncertain asset volatility. Recovery and default dynamics may differ sharply from the benchmark. Diagnostic: N(−d₂) is a risk-neutral probability at maturity under a one-debt, no-payout benchmark; it is not an observed annual default frequency. Match the horizon and estimate a physical drift before making a physical probability comparison.|Doanh nghiệp có nhiều lớp nợ, vỡ nợ sớm, phân phối, điều khoản kích hoạt, bước nhảy và biến động tài sản bất định. Thu hồi và động lực vỡ nợ có thể khác chuẩn. Chẩn đoán: N(−d₂) là xác suất trung lập rủi ro tại đáo hạn dưới chuẩn một khoản nợ, không phân phối; không phải tần suất vỡ nợ năm quan sát. Khớp kỳ hạn và ước lượng độ trôi thực trước khi so xác suất thực.",
      "publication": "Merton (1974), On the Pricing of Corporate Debt: The Risk Structure of Interest Rates",
      "url": "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1974.tb03058.x",
      "references": [
        {
          "title": "Bharath & Shumway (2008), Forecasting Default with the Merton Distance to Default Model",
          "url": "https://doi.org/10.1093/rfs/hhn044",
          "type": "Empirical study"
        }
      ],
      "related": [
        "bsm",
        "financial-accelerator",
        "minsky",
        "tradeoff"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "financial-intermediation",
      "title": "Financial Intermediation & Delegated Monitoring|Trung gian tài chính và giám sát ủy quyền",
      "author": "Douglas Diamond",
      "year": 1984,
      "nobel": 2022,
      "summary": "Intermediaries may lower information and contracting costs by monitoring borrowers on behalf of dispersed savers.|Trung gian có thể giảm chi phí thông tin và hợp đồng bằng giám sát người vay thay cho người tiết kiệm phân tán.",
      "mechanism": "Direct lenders can duplicate costly monitoring. A delegated monitor pools loans and can exploit diversification to reduce the incentive cost of making its own promises credible. Intermediation may also provide maturity and liquidity transformation, which are separate mechanisms from delegated monitoring.|Người cho vay trực tiếp có thể lặp giám sát tốn kém. Bên giám sát ủy quyền gộp khoản vay và tận dụng đa dạng hóa để giảm chi phí động lực nhằm bảo đảm cam kết của mình đáng tin. Trung gian còn có thể chuyển đổi kỳ hạn và thanh khoản, là cơ chế riêng với giám sát ủy quyền.",
      "formula": "Illustration: net cost saving = duplicated direct monitoring cost − delegated monitoring and delegation costs",
      "variables": "Ten lenders would each spend 2 monitoring the same borrower, total 20. A bank monitors for 2 and incurs delegation costs of 5, total 7. Savings=13 under these hypothetical costs; the example is not Diamond's full diversification model.|Mười người cho vay mỗi người tốn 2 giám sát cùng người vay, tổng 20. Ngân hàng giám sát tốn 2 và chi phí ủy quyền 5, tổng 7. Tiết kiệm=13 theo giả định; không phải mô hình đa dạng hóa đầy đủ của Diamond.",
      "evidence": "Diamond (1984) formally explains why delegation can reduce monitoring costs. The RBA's 1992 research discussion situates this mechanism in resource allocation. Quantifying savings requires evidence on loan monitoring and incentive costs; the theory is not a measured universal cost reduction.|Diamond (1984) giải thích hình thức vì sao ủy quyền giảm chi phí giám sát. Thảo luận nghiên cứu RBA 1992 đặt cơ chế trong phân bổ nguồn lực. Định lượng tiết kiệm cần dữ liệu giám sát và chi phí động lực; lý thuyết không phải mức giảm phổ quát đo được.",
      "application": "Examine bank underwriting, portfolio diversification, monitoring capacity and funding structure separately from headline interest margins.|Xem thẩm định tín dụng, đa dạng hóa danh mục, năng lực giám sát và cấu trúc vốn ngân hàng riêng với biên lãi công bố.",
      "criticism": "Correlated defaults, conflicts within the intermediary, market power and costly supervision can erode benefits. Delegation does not eliminate runs or credit risk.|Vỡ nợ tương quan, xung đột nội bộ, quyền lực thị trường và giám sát tốn kém có thể xói mòn lợi ích. Ủy quyền không loại bỏ rút tiền hàng loạt hay rủi ro tín dụng.",
      "publication": "Diamond (1984), Financial Intermediation and Delegated Monitoring",
      "url": "https://academic.oup.com/restud/article-abstract/51/3/393/1545858",
      "references": [
        {
          "title": "Reserve Bank of Australia — Financial system, knowledge and growth",
          "url": "https://www.rba.gov.au/publications/rdp/1992/9213/role-of-the-financial-system-in-knowledge-accumulation-and-growth.html",
          "type": "Research context"
        }
      ],
      "related": [
        "bankrun",
        "agency",
        "credit-rationing",
        "coase"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Confidence Run"
    },
    {
      "id": "credit-rationing",
      "title": "Credit Rationing|Hạn chế cấp tín dụng",
      "author": "Joseph Stiglitz; Andrew Weiss",
      "year": 1981,
      "nobel": 2001,
      "summary": "In imperfect-information credit markets, raising loan rates need not clear excess demand because borrower composition or behavior may change.|Trong thị trường tín dụng thông tin không hoàn hảo, tăng lãi vay không nhất thiết xóa dư cầu vì thành phần hoặc hành vi người vay có thể đổi.",
      "mechanism": "Higher contractual rates can deter safer borrowers or encourage riskier projects, reducing expected lender return despite higher promised interest. A bank may prefer a rate below the market-clearing rate and deny some observationally similar applicants. Distinguish equilibrium rationing from regulation or temporary funding shortages.|Lãi hợp đồng cao có thể làm người vay an toàn rời đi hoặc khuyến khích dự án rủi ro hơn, giảm lợi tức kỳ vọng chủ nợ dù lãi cam kết cao. Ngân hàng có thể chọn lãi dưới mức cân bằng cung cầu và từ chối một số người vay quan sát tương tự. Phân biệt hạn chế cân bằng với quy định hay thiếu vốn tạm thời.",
      "formula": "Illustrative expected gross repayment=p×(1+i)L+(1−p)×recovery",
      "variables": "For L=100 and zero recovery, at i=10% with repayment probability .95, expected repayment=104.5. At i=20% and probability .80, expected repayment=96. Higher quoted interest reduces expected repayment in this example; probabilities are assumed, not estimated.|Với L=100, thu hồi 0, i=10% và xác suất trả .95 cho kỳ vọng trả=104,5. i=20% và xác suất .80 cho kỳ vọng=96. Lãi niêm yết cao giảm kỳ vọng trả trong ví dụ; xác suất giả định, không ước lượng.",
      "evidence": "Stiglitz and Weiss (1981) provide an equilibrium mechanism; their later macroeconomic work explores policy transmission under rationing. Identifying empirical rationing requires data on applications, denials, borrower risk and credit terms; observed low loan growth alone is insufficient.|Stiglitz và Weiss (1981) cung cấp cơ chế cân bằng; nghiên cứu vĩ mô về sau xét truyền dẫn chính sách khi hạn chế tín dụng. Nhận dạng thực nghiệm cần dữ liệu hồ sơ, từ chối, rủi ro và điều kiện vay; tăng trưởng tín dụng thấp không đủ.",
      "application": "Model financing availability separately from quoted borrowing costs in corporate liquidity and macro stress scenarios.|Mô hình hóa khả năng tiếp cận vốn riêng với chi phí vay niêm yết trong kịch bản thanh khoản doanh nghiệp và vĩ mô.",
      "criticism": "Collateral, screening, relationship lending, risk-based pricing and competition can mitigate rationing. The mechanism is conditional on information and contract assumptions.|Tài sản bảo đảm, sàng lọc, quan hệ tín dụng, định giá theo rủi ro và cạnh tranh có thể giảm hạn chế. Cơ chế phụ thuộc giả định thông tin và hợp đồng.",
      "publication": "Stiglitz & Weiss (1981), Credit Rationing in Markets with Imperfect Information",
      "url": "https://www.jstor.org/stable/1802787",
      "references": [
        {
          "title": "Stiglitz & Weiss — Macro-Economic Equilibrium and Credit Rationing",
          "url": "https://www.nber.org/papers/w2164",
          "type": "Theoretical extension"
        }
      ],
      "related": [
        "lemons",
        "financial-intermediation",
        "financial-accelerator",
        "agency"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": "The Confidence Run"
    },
    {
      "id": "behavioral-pricing",
      "title": "Behavioral Asset Pricing|Định giá tài sản theo hành vi",
      "author": "Robert Shiller; Nicholas Barberis; Andrei Shleifer; Robert Vishny and others",
      "year": 1998,
      "nobel": null,
      "summary": "Belief distortions, preferences and limits on corrective trading can affect prices and expected returns.|Sai lệch niềm tin, sở thích và giới hạn giao dịch điều chỉnh có thể tác động giá và lợi suất kỳ vọng.",
      "mechanism": "Some models use extrapolation or conservatism in belief updating to generate overreaction and underreaction; others introduce reference-dependent preferences. Arbitrageurs face financing, timing and fundamental risk, so mispricing need not disappear immediately. Different mechanisms generate distinct predictions and are not one universal pricing equation.|Một số mô hình dùng ngoại suy hoặc bảo thủ khi cập nhật niềm tin để tạo phản ứng quá mức hay thiếu; mô hình khác đưa sở thích phụ thuộc tham chiếu. Người arbitrage đối mặt rủi ro tài trợ, thời điểm và cơ bản nên sai lệch giá không nhất thiết biến mất ngay. Các cơ chế tạo dự đoán riêng, không phải một phương trình phổ quát.",
      "formula": "Illustrative valuation gap=(market price−model fundamental value)/model fundamental value",
      "variables": "Price=120 and independently estimated fundamental value=100 imply a 20% premium relative to estimated value. If price falls to 100, realized price return is −16.67%, not −20%. Fundamental value is uncertain and the gap does not imply a riskless trade.|Giá=120 và giá trị cơ bản ước lượng riêng=100 cho phần vượt 20% so giá trị ước lượng. Nếu giá giảm về 100, lợi suất giá thực=−16,67%, không phải −20%. Giá trị cơ bản bất định và chênh lệch không hàm ý giao dịch phi rủi ro.",
      "evidence": "Barberis, Shleifer and Vishny (1998) construct a belief model consistent with selected return patterns. Shiller (2003) reviews the evolution of behavioral finance; interpretation of anomalies remains joint with risk models and testing design.|Barberis, Shleifer và Vishny (1998) xây mô hình niềm tin phù hợp một số mẫu lợi suất. Shiller (2003) tổng quan phát triển tài chính hành vi; diễn giải bất thường vẫn gắn với mô hình rủi ro và thiết kế kiểm định.",
      "application": "Compare valuation ranges and sentiment scenarios, account for financing and short-sale constraints, and test return patterns out of sample.|So khoảng định giá và kịch bản tâm lý, xét hạn chế tài trợ và bán khống, kiểm định mẫu lợi suất ngoài mẫu.",
      "criticism": "Flexible behavioral explanations can overfit. Changing risk premiums, data mining and transaction costs may explain or eliminate apparent anomalies.|Giải thích hành vi linh hoạt có thể quá khớp. Phần bù rủi ro thay đổi, khai thác dữ liệu và chi phí giao dịch có thể giải thích hoặc xóa bất thường biểu kiến.",
      "publication": "Barberis, Shleifer & Vishny (1998), A Model of Investor Sentiment",
      "url": "https://www.nber.org/papers/w5926",
      "references": [
        {
          "title": "Shiller (2003), From Efficient Markets Theory to Behavioral Finance",
          "url": "https://www.aeaweb.org/articles?id=10.1257%2F089533003321164967",
          "type": "Research review"
        },
        {
          "title": "Shleifer & Vishny (1997), The Limits of Arbitrage",
          "url": "https://www.nber.org/papers/w5167",
          "type": "Theoretical mechanism"
        }
      ],
      "related": [
        "prospect",
        "emh",
        "fama-french",
        "market-funding-liquidity"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "term-structure",
      "title": "Term Structure of Interest Rates|Cấu trúc kỳ hạn lãi suất",
      "author": "John Hicks; later term-structure researchers",
      "year": 1939,
      "nobel": null,
      "summary": "Yields across maturities reflect expected future rates and compensation for bearing term risk, along with other market effects.|Lợi suất theo kỳ hạn phản ánh kỳ vọng lãi suất tương lai và bù đắp rủi ro kỳ hạn, cùng các tác động thị trường khác.",
      "mechanism": "Under no arbitrage, zero-coupon spot rates imply forward rates through consistent compounding. The pure expectations hypothesis imposes further restrictions linking forwards to expected future short rates; term premiums and convexity can create differences. Preferred-habitat and segmented-market models introduce maturity-specific demand and supply.|Dưới không arbitrage, lãi giao ngay zero-coupon suy ra lãi kỳ hạn qua ghép lãi nhất quán. Giả thuyết kỳ vọng thuần áp thêm ràng buộc liên hệ kỳ hạn với lãi ngắn tương lai kỳ vọng; phần bù kỳ hạn và độ lồi có thể tạo khác biệt. Mô hình kỳ hạn ưa thích và phân đoạn thêm cung cầu theo kỳ hạn.",
      "formula": "Annual compounding: (1+z₂)²=(1+z₁)(1+f₁,₂); approximate yield decomposition yₙ≈average expected short rate+term premium",
      "variables": "One-year spot=3%, two-year spot=4%: one-year forward starting in one year=(1.04²/1.03)−1≈5.0097%. It is a no-arbitrage implied rate under the curve assumptions, not a certain forecast. A 10-year yield of 4% with estimated expected-rate component 3.2% has estimated premium .8 pp.|Spot một năm=3%, hai năm=4%: forward một năm bắt đầu sau một năm=(1,04²/1,03)−1≈5,0097%. Đây là lãi suy ra theo không arbitrage và giả định đường cong, không phải dự báo chắc chắn. Lợi suất 10 năm 4% với thành phần kỳ vọng 3,2% cho phần bù ước lượng 0,8 điểm %.",
      "evidence": "The New York Fed publishes ACM model-based Treasury term premium estimates. They are latent estimates derived from a statistical model, not directly observed premiums; different models can disagree.|Fed New York công bố ước lượng phần bù kỳ hạn Kho bạc theo mô hình ACM. Đây là ước lượng biến ẩn từ mô hình thống kê, không phải phần bù quan sát trực tiếp; các mô hình có thể bất đồng.",
      "application": "Build discount curves using consistent zero rates, compare forward-rate and expected-rate scenarios, and attribute bond risks to duration and curve shifts.|Xây đường chiết khấu dùng zero rate nhất quán, so kịch bản lãi kỳ hạn và kỳ vọng, phân rã rủi ro trái phiếu theo duration và dịch đường cong.",
      "criticism": "Forward rates include risk compensation and curve-estimation uncertainty. Coupon yields are not zero rates; credit and liquidity differences complicate comparisons. Diagnostic: one-year zero yield 3% and two-year zero yield 4% imply a one-year forward around 5.01% under annual compounding. This is a no-arbitrage implied rate, not a forecast of the next central bank rate; term premiums and conventions matter.|Lãi kỳ hạn gồm bù rủi ro và bất định ước lượng đường cong. Lợi suất coupon không phải zero rate; khác biệt tín dụng và thanh khoản làm so sánh khó. Chẩn đoán: zero rate một năm 3% và hai năm 4% cho lãi kỳ hạn một năm khoảng 5,01% với ghép lãi năm. Đây là mức suy ra không arbitrage, không phải dự báo lãi suất ngân hàng trung ương; phần bù kỳ hạn và quy ước quan trọng.",
      "publication": "Adrian, Crump & Moench — Treasury term premium model (NY Fed data and methodology)",
      "url": "https://www.newyorkfed.org/research/data-indicators/term-premia-tabs",
      "sourceType": "secondary",
      "references": [
        {
          "title": "New York Fed — Treasury Term Premia: 1961–Present",
          "url": "https://libertystreeteconomics.newyorkfed.org/2014/05/treasury-term-premia-1961-present/",
          "type": "Model-based empirical estimates"
        }
      ],
      "related": [
        "taylor-rule",
        "liquidity-preference",
        "intertemporal-capm"
      ],
      "cat": "finance",
      "decision": "The Duration Pressure"
    },
    {
      "id": "market-funding-liquidity",
      "title": "Market Liquidity & Funding Liquidity|Thanh khoản thị trường và thanh khoản tài trợ",
      "author": "Markus Brunnermeier; Lasse Heje Pedersen",
      "year": 2009,
      "nobel": null,
      "summary": "The ability to trade assets without large price impact and the ability to finance positions may reinforce or weaken each other.|Khả năng giao dịch tài sản không gây tác động giá lớn và khả năng tài trợ vị thế có thể củng cố hoặc làm yếu nhau.",
      "mechanism": "A funding shock may force leveraged traders to reduce positions. Lower market liquidity can increase price impact and collateral haircuts, tightening funding further and causing a spiral. The model allows margins and volatility to be endogenous; market liquidity differs from solvency and available cash.|Cú sốc tài trợ có thể buộc nhà giao dịch đòn bẩy giảm vị thế. Thanh khoản thị trường giảm có thể tăng tác động giá và chiết khấu tài sản bảo đảm, siết tài trợ thêm và tạo vòng xoáy. Mô hình cho phép ký quỹ và biến động nội sinh; thanh khoản thị trường khác khả năng thanh toán và tiền sẵn có.",
      "formula": "Illustrative secured funding=(1−haircut)×collateral market value; equity required=haircut×value",
      "variables": "Collateral value=100 and haircut=10% permit funding of 90. If haircut increases to 25% at unchanged collateral price, funding falls to 75, requiring 15 additional cash to retain the position if the old funding must be replaced. At price 80 and haircut 25%, funding falls to 60.|Tài sản bảo đảm=100, haircut=10% cho tài trợ 90. Haircut tăng 25% khi giá không đổi làm tài trợ còn 75, cần thêm 15 tiền để giữ vị thế nếu phải thay khoản vốn cũ. Khi giá còn 80 và haircut 25%, tài trợ còn 60.",
      "evidence": "Brunnermeier and Pedersen (2009) develop theoretical feedback between market and funding liquidity. Subsequent studies such as Overcoming Limits of Arbitrage investigate constrained trading and market responses; a specific empirical spiral requires observed margin and execution data.|Brunnermeier và Pedersen (2009) xây phản hồi lý thuyết giữa thanh khoản thị trường và tài trợ. Nghiên cứu sau như Overcoming Limits of Arbitrage khảo sát giao dịch bị ràng buộc và phản ứng thị trường; xác định vòng xoáy thực cần dữ liệu ký quỹ và thực hiện.",
      "application": "Stress-test collateral values, haircut changes, margin calls, liquidation horizons and available committed funding together.|Kiểm tra đồng thời giá trị bảo đảm, đổi haircut, gọi ký quỹ, thời gian thanh lý và vốn cam kết sẵn có.",
      "criticism": "Policy backstops, unleveraged investors, contract design and asset heterogeneity can interrupt feedback; the numerical example is not a calibrated crisis model.|Hỗ trợ chính sách, nhà đầu tư không đòn bẩy, thiết kế hợp đồng và khác biệt tài sản có thể cắt phản hồi; ví dụ số không phải mô hình khủng hoảng hiệu chỉnh.",
      "publication": "Brunnermeier & Pedersen (2009), Market Liquidity and Funding Liquidity",
      "url": "https://www.nber.org/papers/w12939",
      "references": [
        {
          "title": "Overcoming Limits of Arbitrage: Theory and Evidence",
          "url": "https://www.sciencedirect.com/science/article/pii/S0304405X13002493",
          "type": "Follow-up research"
        }
      ],
      "related": [
        "microstructure",
        "bankrun",
        "financial-accelerator",
        "minsky",
        "debt-deflation",
        "behavioral-pricing"
      ],
      "cat": "finance",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "bounded-rationality",
      "title": "Bounded Rationality|Lý tính giới hạn",
      "author": "Herbert A. Simon",
      "year": 1955,
      "nobel": 1978,
      "summary": "Decision makers face limited information, time and cognitive resources; satisfactory choices may replace exhaustive optimization.|Người ra quyết định có giới hạn thông tin, thời gian và năng lực nhận thức; lựa chọn đủ tốt có thể thay thế tối ưu hóa toàn diện.",
      "mechanism": "A satisficing agent searches sequentially until an option reaches an aspiration threshold. Search order, information cost and threshold matter. Bounded rationality is a family of procedural models, not a claim that every heuristic is inferior to optimization.|Chủ thể tìm tuần tự đến khi phương án đạt ngưỡng kỳ vọng. Thứ tự tìm kiếm, chi phí thông tin và ngưỡng có ý nghĩa. Lý tính giới hạn là họ mô hình quá trình, không khẳng định mọi quy tắc kinh nghiệm kém tối ưu.",
      "formula": "Illustrative stopping rule: choose first feasible j with score Uⱼ≥A; A=aspiration level",
      "variables": "Candidate scores in search order are 65, 82, 90, threshold=80. Stop at 82 after two evaluations; exhaustive search finds 90 after three. If each evaluation costs 10 comparable score units, net values are 62 and 60. This hypothetical comparison does not establish a universal threshold.|Điểm theo thứ tự 65, 82, 90, ngưỡng=80. Dừng tại 82 sau hai lượt; tìm toàn bộ đạt 90 sau ba lượt. Nếu mỗi lượt tốn 10 đơn vị điểm tương đương, giá trị ròng là 62 và 60. Ví dụ không xác lập ngưỡng phổ quát.",
      "evidence": "Simon (1955) formalizes a behavioral decision procedure. The Stanford Encyclopedia review discusses alternative accounts of cognitive constraints and heuristics; procedural predictions require evidence on actual search behavior, not merely final choices.|Simon (1955) hình thức hóa quá trình quyết định hành vi. Tổng quan Stanford bàn các cách giải thích giới hạn nhận thức và quy tắc kinh nghiệm; dự đoán quá trình cần bằng chứng hành vi tìm kiếm, không chỉ lựa chọn cuối.",
      "application": "Design screening checklists with explicit minimum criteria and a review of missed alternatives; compare information acquisition costs with decision stakes.|Thiết kế danh sách sàng lọc có tiêu chí tối thiểu và rà phương án bỏ sót; so chi phí thu thập thông tin với tầm quan trọng quyết định.",
      "criticism": "Aspiration thresholds can be endogenous; flexible heuristics may overfit. Some shortcuts perform well in stable environments, and costly search can also be modeled as rational optimization.|Ngưỡng kỳ vọng có thể nội sinh; quy tắc linh hoạt có thể quá khớp. Một số lối tắt hiệu quả trong môi trường ổn định, và tìm kiếm tốn kém cũng có thể mô hình hóa bằng tối ưu hợp lý.",
      "publication": "Simon (1955), A Behavioral Model of Rational Choice",
      "url": "https://doi.org/10.2307/1884852",
      "references": [
        {
          "title": "Stanford Encyclopedia of Philosophy — Bounded Rationality",
          "url": "https://plato.stanford.edu/entries/bounded-rationality/",
          "type": "Scholarly review"
        }
      ],
      "related": [
        "rational-expectations",
        "consumer-choice"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "loss-aversion",
      "title": "Loss Aversion|Ác cảm mất mát",
      "author": "Daniel Kahneman; Amos Tversky",
      "year": 1979,
      "nobel": 2002,
      "summary": "A reference-dependent value function may assign greater subjective weight to losses than equally sized gains near a reference point.|Hàm giá trị phụ thuộc tham chiếu có thể gán trọng số chủ quan cho mất mát lớn hơn khoản được bằng nhau gần điểm tham chiếu.",
      "mechanism": "Separate loss aversion (asymmetry across the reference point) from risk aversion (curvature over outcomes) and probability weighting. A simplified piecewise linear function uses a larger slope on the loss side. Reference points and the estimated loss coefficient vary with tasks and context.|Tách ác cảm mất mát (bất đối xứng qua tham chiếu) khỏi ngại rủi ro (độ cong) và trọng số xác suất. Hàm tuyến tính từng đoạn giản lược có độ dốc lớn hơn phía mất. Tham chiếu và hệ số ước lượng thay đổi theo nhiệm vụ và bối cảnh.",
      "formula": "Illustration: v(x)=x if x≥0; v(x)=λx if x<0; λ>1",
      "variables": "Equal-probability gain 120 or loss 100 has expected money gain 10. With λ=2 and linear value and unweighted probabilities, expected subjective value=.5×120−.5×200=−40. Break-even gain is 200 under these assumptions, not a universal required gain. For a mixed gamble with gain G and loss L>0, piecewise linear value and objective gain probability p, indifference requires pG=(1−p)λL. If p=.75, λ=2 and L=100, G≈66.67 suffices in this toy model; changing p changes the required gain. With nonlinear value or decision weighting, solve the corresponding subjective-value equation instead. A risk-averse expected-utility agent can also reject positive-expected-value gambles without loss aversion.|Được 120 hoặc mất 100 cùng xác suất có tiền kỳ vọng tăng 10. Với λ=2, giá trị tuyến tính và xác suất không điều chỉnh, giá trị chủ quan kỳ vọng=−40. Khoản được hòa giá trị là 200 theo giả định, không phải mức phổ quát. Với canh bạc hỗn hợp có lời G và lỗ L>0, giá trị tuyến tính từng đoạn và xác suất lời khách quan p, điều kiện bàng quan là pG=(1−p)λL. Nếu p=0,75, λ=2 và L=100, G≈66,67 đủ trong mô hình minh họa; thay p làm thay khoản lời yêu cầu. Với giá trị phi tuyến hoặc trọng số quyết định, phải giải phương trình giá trị chủ quan tương ứng. Tác nhân ngại rủi ro theo tiện ích kỳ vọng cũng có thể từ chối canh bạc kỳ vọng tiền dương dù không ngại lỗ.",
      "evidence": "Prospect theory describes systematic risky-choice patterns. Gal and Rucker (2018) challenge generalizing loss aversion across settings; evidence depends on elicitation, reference point and stakes. Treat λ as a parameter to test rather than a psychological constant.|Lý thuyết triển vọng mô tả mẫu lựa chọn rủi ro. Gal và Rucker (2018) phản biện việc khái quát ác cảm mất mát qua bối cảnh; bằng chứng phụ thuộc cách đo, tham chiếu và giá trị đặt cược. Coi λ là tham số cần kiểm định, không phải hằng số tâm lý.",
      "application": "Separate purchase-price references from prospective asset value and document downside/upside scenarios symmetrically in investment reviews.|Tách tham chiếu giá mua khỏi giá trị tương lai và ghi kịch bản giảm/tăng đối xứng trong đánh giá đầu tư.",
      "criticism": "Observed rejection of a gamble may also reflect risk preferences, liquidity constraints or ambiguity. Loss aversion is not synonymous with never accepting risk. Diagnostic: the linear illustration with equal probabilities and λ=2 requires a gain twice the loss for subjective break-even. It omits curvature and probability weighting; do not generalize the ratio to every risky decision.|Từ chối cược có thể do sở thích rủi ro, hạn chế thanh khoản hoặc mơ hồ. Ác cảm mất mát không đồng nghĩa không bao giờ chấp nhận rủi ro. Chẩn đoán: minh họa tuyến tính với xác suất bằng nhau và λ=2 cần khoản lời gấp đôi khoản lỗ để hòa giá trị chủ quan. Bỏ qua độ cong và trọng số xác suất; không khái quát tỷ số cho mọi quyết định rủi ro.",
      "publication": "Kahneman & Tversky (1979), Prospect Theory",
      "url": "https://doi.org/10.2307/1914185",
      "references": [
        {
          "title": "Gal & Rucker (2018), The Loss of Loss Aversion",
          "url": "https://myscp.onlinelibrary.wiley.com/doi/10.1002/jcpy.1047",
          "type": "Critical review"
        }
      ],
      "related": [
        "prospect",
        "behavioral-pricing"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "mental-accounting",
      "title": "Mental Accounting|Kế toán tinh thần",
      "author": "Richard H. Thaler",
      "year": 1999,
      "nobel": 2017,
      "summary": "People may categorize economically fungible resources into separate mental budgets and evaluate them differently.|Con người có thể phân loại nguồn lực có thể thay thế về kinh tế thành các ngân sách tinh thần riêng và đánh giá khác nhau.",
      "mechanism": "Labeling, transaction utility and narrow evaluation windows affect spending and perceived outcomes. A household may treat a windfall as spendable while protecting savings, or hold costly debt alongside restricted savings. Some earmarking can provide useful self-control rather than simply being an error.|Gắn nhãn, lợi ích giao dịch và cửa sổ đánh giá hẹp ảnh hưởng chi tiêu và kết quả cảm nhận. Hộ có thể tiêu khoản bất ngờ nhưng bảo vệ tiết kiệm, hoặc giữ nợ đắt cùng tiền tiết kiệm có mục đích. Một số dành riêng ngân sách giúp tự kiểm soát thay vì chỉ là sai lệch.",
      "formula": "Illustrative net annual interest = interest earned − interest paid",
      "variables": "A person keeps 1,000 in an unrestricted account earning 2% while owing 1,000 at 12%. Net annual interest is 20−120=−100 before taxes and fees. Paying debt with that cash would avoid the 100 net cost if liquidity needs and contract terms permit. Separate narrow from broad evaluation: two simultaneous positions change by +100 and −80. With the illustrative piecewise linear reference value v(x)=x for gains and 2x for losses, separate evaluation gives 100−160=−60, whereas evaluation of the combined change gives v(20)=20. Money changes by +20 in either case. This arithmetic illustrates how bracketing can change subjective evaluation; it is not evidence that people always segregate gains and losses in this manner.|Một người giữ 1.000 trong tài khoản không hạn chế hưởng 2% trong khi nợ 1.000 lãi 12%. Lãi ròng năm=20−120=−100 trước thuế và phí. Dùng tiền trả nợ tránh chi phí ròng 100 nếu nhu cầu thanh khoản và hợp đồng cho phép. Phân biệt đánh giá hẹp và rộng: hai vị thế đồng thời thay đổi +100 và −80. Với giá trị tham chiếu tuyến tính từng đoạn v(x)=x khi lời và 2x khi lỗ, đánh giá riêng cho 100−160=−60, còn đánh giá thay đổi gộp cho v(20)=20. Tiền đều tăng 20 trong cả hai cách. Phép tính minh họa cách đóng khung có thể thay đổi đánh giá chủ quan, không chứng minh mọi người luôn tách lời lỗ như vậy.",
      "evidence": "Thaler (1999) organizes evidence about categorization and evaluation. A registered replication report revisits classic tasks, including ticket-loss and sunk-cost scenarios. Replication across individual tasks is more informative than assuming one uniform effect.|Thaler (1999) hệ thống bằng chứng phân loại và đánh giá. Báo cáo tái lập đăng ký trước xem lại các nhiệm vụ kinh điển như mất vé và chi phí chìm. Tái lập từng nhiệm vụ có ý nghĩa hơn giả định hiệu ứng đồng nhất.",
      "application": "Reconcile portfolio subaccounts into total exposure and check whether earmarking serves a genuine liquidity or commitment need.|Đối chiếu tiểu danh mục thành phơi nhiễm tổng và kiểm tra việc dành riêng có phục vụ nhu cầu thanh khoản hoặc cam kết thực không.",
      "criticism": "Account separation may be optimal with transaction costs, restricted funds, legal obligations or self-control goals. A labeled account is not automatically irrational.|Tách tài khoản có thể tối ưu khi có chi phí giao dịch, vốn hạn chế, nghĩa vụ pháp lý hay mục tiêu tự kiểm soát. Tài khoản gắn nhãn không tự động phi lý.",
      "publication": "Thaler (1999), Mental Accounting Matters",
      "url": "https://doi.org/10.1002/%28SICI%291099-0771%28199909%2912%3A3%3C183%3A%3AAID-BDM318%3E3.0.CO%3B2-F",
      "references": [
        {
          "title": "Revisiting mental accounting classic paradigms — registered replication",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12445221/",
          "type": "Replication research"
        }
      ],
      "related": [
        "prospect",
        "loss-aversion",
        "opportunity-cost"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "endowment-effect",
      "title": "Endowment Effect|Hiệu ứng sở hữu",
      "author": "Daniel Kahneman; Jack Knetsch; Richard Thaler",
      "year": 1990,
      "nobel": 2017,
      "summary": "Ownership or a reference entitlement may increase the value a person assigns to keeping an item relative to acquiring it.|Sở hữu hoặc quyền tham chiếu có thể tăng giá trị cá nhân gán cho việc giữ vật so với mua vật đó.",
      "mechanism": "A reference-dependent interpretation treats giving up an owned item as a loss and acquiring it as a gain. Experiments compare willingness to accept (WTA) and willingness to pay (WTP), sometimes randomizing ownership. Income effects, substitutes, strategic answers and elicitation procedures can also produce gaps.|Diễn giải phụ thuộc tham chiếu coi từ bỏ vật sở hữu là mất và mua vật là được. Thí nghiệm so mức sẵn lòng nhận (WTA) với mức sẵn lòng trả (WTP), đôi khi phân sở hữu ngẫu nhiên. Hiệu ứng thu nhập, hàng thay thế, trả lời chiến lược và quy trình đo cũng có thể tạo chênh lệch.",
      "formula": "WTA/WTP (when WTP>0); gap=WTA−WTP",
      "variables": "Hypothetical seller WTA=15 and buyer WTP=10: ratio=1.5, gap=5. The gap alone cannot identify an ownership effect without comparable goods, conditions and a suitable experimental design. In an illustrative randomized ownership study, owners report mean WTA=15 and nonowners mean WTP=10 for the same item; random assignment reduces preexisting preference differences. A matched exchange or neutral valuation treatment helps separate ownership from buying-versus-selling roles. A five-unit gap is a difference in elicited means, not a structural estimate of λ; sampling error, incentive compatibility and budget constraints remain relevant.|Người bán giả định WTA=15, người mua WTP=10: tỷ số=1,5, chênh=5. Chỉ chênh lệch không nhận dạng hiệu ứng sở hữu nếu thiếu hàng, điều kiện so sánh và thiết kế thí nghiệm phù hợp. Trong nghiên cứu sở hữu ngẫu nhiên minh họa, nhóm sở hữu báo WTA trung bình=15 và nhóm không sở hữu WTP trung bình=10 cho cùng món hàng; phân nhóm ngẫu nhiên giảm khác biệt sở thích có sẵn. Nghiệm thức trao đổi tương ứng hoặc định giá trung lập giúp tách sở hữu khỏi vai trò mua và bán. Chênh 5 đơn vị là chênh trung bình đo được, không phải ước lượng cấu trúc λ; sai số mẫu, tương thích khuyến khích và ngân sách vẫn quan trọng.",
      "evidence": "Kahneman, Knetsch and Thaler (1990) report valuation gaps in experimental markets. Later work by Plott and Zeiler (2005) emphasizes subject misconceptions and elicitation procedures as alternative explanations.|Kahneman, Knetsch và Thaler (1990) ghi nhận chênh định giá ở thị trường thí nghiệm. Plott và Zeiler (2005) nhấn mạnh hiểu nhầm của người tham gia và quy trình đo là giải thích thay thế.",
      "application": "Reassess an existing holding using the same prospective valuation criteria as a new purchase; separate actual selling costs and tax consequences.|Đánh giá lại khoản nắm giữ theo cùng tiêu chí giá trị tương lai như mua mới; tách chi phí bán và hệ quả thuế thực.",
      "criticism": "WTA/WTP differences are not a unique measure of loss aversion and can arise in standard utility models. Effects may change with market experience and experimental procedures.|Chênh WTA/WTP không đo riêng ác cảm mất mát và có thể phát sinh trong mô hình lợi ích chuẩn. Hiệu ứng có thể đổi theo kinh nghiệm thị trường và quy trình thí nghiệm.",
      "publication": "Kahneman, Knetsch & Thaler (1990), Experimental Tests of the Endowment Effect and the Coase Theorem",
      "url": "https://doi.org/10.1086/261737",
      "references": [
        {
          "title": "Plott & Zeiler (2005), The Willingness to Pay–Willingness to Accept Gap",
          "url": "https://doi.org/10.1257/0002828054201387",
          "type": "Methodological critique"
        }
      ],
      "related": [
        "loss-aversion",
        "prospect",
        "coase"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "nudge",
      "title": "Nudge & Choice Architecture|Thúc đẩy hành vi và kiến trúc lựa chọn",
      "author": "Richard Thaler; Cass Sunstein",
      "year": 2008,
      "nobel": 2017,
      "summary": "Choice architecture may influence decisions while preserving meaningful freedom to choose and without substantially changing economic incentives.|Kiến trúc lựa chọn có thể ảnh hưởng quyết định trong khi giữ quyền lựa chọn thực chất và không thay đổi đáng kể động lực kinh tế.",
      "mechanism": "Defaults, salience, simplification and timely reminders can reduce friction or change attention. Default effects may arise from inertia, switching effort, perceived recommendations or preferences. Ethical designs are transparent, easy to opt out of and aligned with the chooser's interests.|Mặc định, làm nổi bật, đơn giản hóa và nhắc đúng lúc có thể giảm ma sát hoặc đổi chú ý. Hiệu ứng mặc định có thể do quán tính, nỗ lực chuyển đổi, khuyến nghị cảm nhận hay sở thích. Thiết kế có đạo đức minh bạch, dễ từ chối và phù hợp lợi ích người chọn.",
      "formula": "Illustrative participation effect Δp=p(treatment)−p(control)",
      "variables": "Suppose randomized groups of 100 people show 70 participants under automatic enrollment and 45 under opt-in. Difference=25 percentage points; relative increase=55.56%. This is hypothetical, not a measured Madrian–Shea result.|Giả sử hai nhóm ngẫu nhiên 100 người có 70 tham gia khi tự ghi danh và 45 khi chủ động đăng ký. Chênh=25 điểm %, tăng tương đối=55,56%. Đây là giả định, không phải kết quả đo của Madrian–Shea.",
      "evidence": "Madrian and Shea's employer-plan study finds automatic enrollment and defaults strongly influence participation and allocations. Meta-analysis by Mertens et al. (2022) and a critical reanalysis by Maier et al. dispute the overall magnitude after accounting for publication bias.|Nghiên cứu chương trình hưu trí doanh nghiệp của Madrian và Shea thấy tự ghi danh và mặc định ảnh hưởng mạnh tham gia, phân bổ. Phân tích tổng hợp Mertens và cộng sự (2022) cùng tái phân tích Maier và cộng sự tranh luận độ lớn tổng thể sau xét thiên lệch công bố.",
      "application": "Evaluate transparent opt-out savings defaults, risk reminders and simpler disclosures using participation, welfare and subgroup outcomes rather than clicks alone.|Đánh giá mặc định tiết kiệm minh bạch có quyền từ chối, nhắc rủi ro và công bố đơn giản bằng tham gia, phúc lợi và kết quả nhóm thay vì chỉ lượt bấm.",
      "criticism": "Effects differ across settings, may fade and can benefit the designer rather than the chooser. Publication bias and ethical trade-offs require explicit evaluation.|Hiệu ứng khác bối cảnh, có thể phai và có lợi người thiết kế thay vì người chọn. Thiên lệch công bố và đánh đổi đạo đức cần đánh giá rõ.",
      "publication": "Madrian & Shea (2001), The Power of Suggestion",
      "url": "https://www.nber.org/papers/w7682",
      "sourceType": "original",
      "references": [
        {
          "title": "Mertens et al. (2022), The effectiveness of nudging",
          "url": "https://pubmed.ncbi.nlm.nih.gov/34983836/",
          "type": "Meta-analysis"
        },
        {
          "title": "Maier et al. (2022), No evidence for nudging after adjusting for publication bias",
          "url": "https://doi.org/10.1073/pnas.2200300119",
          "type": "Critical reanalysis"
        }
      ],
      "related": [
        "bounded-rationality",
        "mental-accounting"
      ],
      "cat": "behavior",
      "decision": ""
    },
    {
      "id": "anchoring",
      "title": "Anchoring Bias|Thiên lệch neo",
      "author": "Amos Tversky; Daniel Kahneman",
      "year": 1974,
      "nobel": 2002,
      "summary": "A starting value may influence subsequent numerical judgments even when the starting value has limited relevance.|Giá trị khởi đầu có thể ảnh hưởng phán đoán số sau đó dù ít liên quan.",
      "mechanism": "Anchoring can operate through insufficient adjustment, selective accessibility or conversational inference. A relevant anchor can also be legitimate information; identifying bias requires comparison against an appropriate information benchmark. Randomly varying anchors helps isolate their effects.|Neo có thể hoạt động qua điều chỉnh thiếu, khả năng tiếp cận thông tin có chọn lọc hoặc suy luận hội thoại. Neo liên quan cũng có thể là thông tin hợp lệ; nhận dạng thiên lệch cần chuẩn thông tin phù hợp. Thay đổi neo ngẫu nhiên giúp tách tác động.",
      "formula": "Illustrative adjustment J=A+w(B−A), 0≤w≤1",
      "variables": "Initial anchor A=150, independent benchmark B=100, adjustment w=.6. Judgment J=120, still 20 above benchmark. With A=50 and same w, J=80. The linear rule is a teaching device, not a universal psychological law.|Neo A=150, chuẩn độc lập B=100, điều chỉnh w=0,6. Phán đoán J=120, vẫn cao hơn chuẩn 20. Với A=50 cùng w, J=80. Quy tắc tuyến tính là công cụ giảng dạy, không phải quy luật tâm lý phổ quát.",
      "evidence": "A 2021 meta-analysis of willingness-to-pay and willingness-to-accept experiments reviews anchoring in valuation tasks, including weaker results in later studies than early demonstrations. Anchor relevance and experimental design affect the interpretation. An arbitrary initial price may influence a valuation, but the magnitude should not be assumed constant across tasks, stakes or informed participants.|Tổng phân tích năm 2021 về thí nghiệm mức sẵn lòng trả và chấp nhận xem xét neo trong định giá, gồm kết quả yếu hơn ở nghiên cứu sau so với minh họa ban đầu. Mức liên quan của neo và thiết kế thí nghiệm ảnh hưởng diễn giải. Giá ban đầu tùy ý có thể ảnh hưởng định giá nhưng không giả định độ lớn cố định giữa nhiệm vụ, tiền cược hay người có thông tin.",
      "application": "Build independent valuation scenarios before reviewing prior target prices or management guidance; document justified changes in assumptions.|Xây kịch bản định giá độc lập trước khi xem giá mục tiêu cũ hay hướng dẫn quản lý; ghi thay đổi giả định có căn cứ.",
      "criticism": "An anchor may convey useful information. Expertise and incentives can change effects; not all persistence in forecasts is anchoring. Diagnostic: w=0 retains the anchor and w=1 reaches the benchmark; intermediate values mechanically interpolate. This is not an estimated behavioral coefficient. Establish an independent benchmark and compare forecasts with actual outcomes.|Neo có thể chứa thông tin hữu ích. Chuyên môn và động lực có thể đổi hiệu ứng; không phải mọi dự báo bền bỉ đều do neo. Chẩn đoán: w=0 giữ neo và w=1 đạt chuẩn; giá trị trung gian nội suy cơ học. Đây không phải hệ số hành vi đã ước lượng. Lập chuẩn độc lập và so dự báo với kết quả thực.",
      "publication": "Tversky & Kahneman (1974), Judgment under Uncertainty: Heuristics and Biases",
      "url": "https://doi.org/10.1126/science.185.4157.1124",
      "references": [
        {
          "title": "Anchoring in Economics: A Meta-Analysis of Studies on Willingness-To-Pay and Willingness-To-Accept (2021)",
          "url": "https://www.sciencedirect.com/science/article/pii/S2214804320306728",
          "type": "Meta-analysis"
        }
      ],
      "related": [
        "bounded-rationality",
        "behavioral-pricing",
        "loss-aversion",
        "framing",
        "experimental-economics"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "overconfidence",
      "title": "Overconfidence|Tự tin quá mức",
      "author": "Brad Barber; Terrance Odean; behavioral decision research",
      "year": 2001,
      "nobel": null,
      "summary": "People may overestimate performance, rank themselves too highly or express excessive precision in forecasts.|Con người có thể đánh giá quá cao năng lực, xếp bản thân quá cao hoặc thể hiện độ chính xác dự báo quá mức.",
      "mechanism": "Overestimation, overplacement and overprecision are distinct. In asset markets, overly precise private signals can encourage excessive trading and concentration. Observed turnover is not itself proof of overconfidence because liquidity needs, rebalancing and information can justify trading.|Đánh giá quá cao, xếp hạng quá cao và quá chính xác là khác nhau. Trong thị trường tài sản, tín hiệu riêng được coi quá chính xác có thể thúc đẩy giao dịch và tập trung quá mức. Chỉ vòng quay không chứng minh tự tin quá mức vì thanh khoản, tái cân bằng và thông tin có thể biện minh giao dịch.",
      "formula": "Illustrative calibration gap=stated confidence−observed success frequency; net return≈gross return−trading cost",
      "variables": "For 100 comparable predictions stated at 80% confidence, 60 successes imply a calibration gap of 20 pp. If annual turnover is 200% and all-in cost is .5% per unit of the defined turnover, cost drag≈1% of portfolio value before compounding. Both examples use hypothetical data.|Với 100 dự báo tương đương tự tin 80%, 60 đúng cho chênh hiệu chuẩn 20 điểm %. Nếu vòng quay năm 200% và chi phí toàn bộ 0,5% trên mỗi đơn vị vòng quay định nghĩa, lực cản≈1% danh mục trước ghép lãi. Cả hai dùng dữ liệu giả định.",
      "evidence": "Barber and Odean (2001) find trading costs reduce returns in their brokerage-account sample and use a group comparison to examine an overconfidence hypothesis. The observational design and proxy do not establish every trader's individual psychological mechanism.|Barber và Odean (2001) thấy chi phí giao dịch giảm lợi suất trong mẫu tài khoản môi giới và dùng so sánh nhóm để nghiên cứu giả thuyết tự tin quá mức. Thiết kế quan sát và biến đại diện không xác lập cơ chế tâm lý từng người.",
      "application": "Track forecast calibration, turnover, costs and decision journals; distinguish skill evidence from favorable outcomes due to chance.|Theo dõi hiệu chuẩn dự báo, vòng quay, chi phí và nhật ký quyết định; tách bằng chứng kỹ năng khỏi kết quả thuận lợi do ngẫu nhiên.",
      "criticism": "Confidence measures depend on question difficulty and feedback. Trading activity may reflect legitimate objectives, and group-level associations do not justify individual stereotypes.|Đo tự tin phụ thuộc độ khó và phản hồi. Giao dịch có thể do mục tiêu hợp lệ; liên hệ cấp nhóm không biện minh định kiến cá nhân.",
      "publication": "Barber & Odean (2001), Boys Will Be Boys: Gender, Overconfidence, and Common Stock Investment",
      "url": "https://www.jstor.org/stable/2696449",
      "references": [
        {
          "title": "Barber & Odean (1999), The Courage of Misguided Convictions",
          "url": "https://www.tandfonline.com/doi/abs/10.2469/faj.v55.n6.2313",
          "type": "Empirical research"
        }
      ],
      "related": [
        "anchoring",
        "behavioral-pricing",
        "emh"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "herd-behavior",
      "title": "Herd Behavior|Hành vi bầy đàn",
      "author": "Abhijit Banerjee; later social-learning researchers",
      "year": 1992,
      "nobel": null,
      "summary": "Individuals may imitate others instead of acting solely on private evidence, producing correlated choices.|Cá nhân có thể bắt chước người khác thay vì chỉ dựa bằng chứng riêng, tạo lựa chọn tương quan.",
      "mechanism": "Sequential choice makes predecessors' actions informative about their private signals. In Banerjee's model, following others may be individually sensible yet suppress information that would improve collective decisions. Reputation, coordination incentives and social pressure can generate distinct forms of herding without identical informational assumptions.|Lựa chọn tuần tự khiến hành động trước chứa thông tin tín hiệu riêng. Trong mô hình Banerjee, làm theo có thể hợp lý với cá nhân nhưng làm mất thông tin hữu ích cho tập thể. Danh tiếng, động lực phối hợp và áp lực xã hội có thể tạo các dạng bầy đàn khác với giả định thông tin khác nhau.",
      "formula": "Illustrative imitation payoff: U(a)=v(a)+b·s(a), where s is observed share choosing a",
      "variables": "Private payoff A=8, B=10; observed shares A=.8, B=.2, imitation weight b=5. Scores A=12, B=11, so A wins in this illustrative social-payoff model. This is not Banerjee's original Bayesian model. A simple empirical distinction: if 80 of 100 firms reduce investment after the same interest-rate shock, the 80% agreement rate is not by itself evidence of imitation. To test informational herding, compare decisions after exogenous changes in exposure to predecessors' choices while accounting for common news, selection and private information. Herding may be rational at the individual level but inefficient for collective information aggregation.|Lợi ích riêng A=8, B=10; tỷ lệ quan sát A=0,8, B=0,2, trọng số bắt chước b=5. Điểm A=12, B=11 nên chọn A trong mô hình lợi ích xã hội minh họa. Đây không phải mô hình Bayes gốc Banerjee. Phân biệt thực nghiệm đơn giản: nếu 80 trong 100 hãng giảm đầu tư sau cùng cú sốc lãi suất, tỷ lệ đồng thuận 80% tự nó không chứng minh bắt chước. Để kiểm tra bầy đàn thông tin, so sánh quyết định sau thay đổi ngoại sinh mức tiếp xúc với lựa chọn của người trước, đồng thời xét tin chung, chọn mẫu và thông tin riêng. Bầy đàn có thể hợp lý ở cấp cá nhân nhưng kém hiệu quả cho tổng hợp thông tin tập thể.",
      "evidence": "Banerjee (1992) establishes a theoretical informational mechanism. Anderson and Holt (1997) examine sequential public predictions experimentally; results support investigating social learning under controlled signals rather than treating any correlated trade as imitation.|Banerjee (1992) xây cơ chế thông tin lý thuyết. Anderson và Holt (1997) khảo sát dự báo công khai tuần tự trong thí nghiệm; kết quả hỗ trợ nghiên cứu học hỏi xã hội với tín hiệu kiểm soát thay vì coi mọi giao dịch tương quan là bắt chước.",
      "application": "Separate independent evidence from repeated reports of the same underlying news; examine crowding and correlated exposure in a portfolio.|Tách bằng chứng độc lập khỏi tin lặp cùng nguồn; xem xét tập trung giao dịch và phơi nhiễm tương quan trong danh mục.",
      "criticism": "Common fundamentals, benchmark mandates and common information can produce correlated behavior without imitation. Social learning can improve decisions when signals are informative.|Yếu tố cơ bản chung, yêu cầu chuẩn và thông tin chung có thể tạo hành vi tương quan không cần bắt chước. Học hỏi xã hội có thể cải thiện quyết định khi tín hiệu hữu ích.",
      "publication": "Banerjee (1992), A Simple Model of Herd Behavior",
      "url": "https://doi.org/10.2307/2118364",
      "references": [
        {
          "title": "Anderson & Holt (1997), Information Cascades in the Laboratory",
          "url": "https://ideas.repec.org/a/aea/aecrev/v87y1997i5p847-62.html",
          "type": "Experimental study"
        }
      ],
      "related": [
        "information-cascades",
        "bounded-rationality",
        "behavioral-pricing"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "information-cascades",
      "title": "Information Cascades|Thác thông tin",
      "author": "Sushil Bikhchandani; David Hirshleifer; Ivo Welch",
      "year": 1992,
      "nobel": null,
      "summary": "A cascade occurs when observed earlier actions make an agent's optimal choice independent of their private signal.|Thác thông tin xảy ra khi hành động trước khiến lựa chọn tối ưu của chủ thể không phụ thuộc tín hiệu riêng.",
      "mechanism": "In a sequential Bayesian binary-state model, agents see actions rather than raw signals. With symmetric independent signals of accuracy p>0.5, equal priors and symmetric payoffs, two revealed positive signals outweigh one negative signal. Later actions during a cascade reveal no additional private information; counting them as independent signals would double count evidence.|Trong mô hình Bayes hai trạng thái tuần tự, chủ thể thấy hành động chứ không thấy tín hiệu gốc. Với tín hiệu độc lập đối xứng chính xác p>0,5, tiên nghiệm và lợi ích đối xứng, hai tín hiệu dương đã lộ lấn át một tín hiệu âm. Hành động trong thác không tiết lộ thêm tín hiệu riêng; đếm chúng như tín hiệu độc lập là đếm trùng.",
      "formula": "Posterior odds=prior odds × [p/(1−p)]^(n₊−n₋) for independently observed signals only",
      "variables": "With prior odds=1 and p=.6, two revealed positive signals imply odds=2.25 and probability=.6923. One private negative signal reduces odds to 1.5, probability=.60, still favoring the positive state. This illustrates the decision of a third agent, not inference from every subsequent action. In the symmetric example, once the first two positive signals are revealed, later agents may choose positive regardless of their own signal; observing ten more such actions does not multiply the public odds by 1.5 ten times. If a new independent public negative signal has accuracy .8, its likelihood ratio is .2/.8=.25; public odds fall from 2.25 to .5625, or probability .36. This can overturn the public belief and may break the cascade, depending on subsequent private signals and decision rules.|Tiên nghiệm odds=1 và p=0,6, hai tín hiệu dương lộ ra cho odds=2,25 và xác suất=0,6923. Một tín hiệu riêng âm giảm odds còn 1,5, xác suất=0,60, vẫn nghiêng trạng thái dương. Đây minh họa quyết định người thứ ba, không suy luận từ mọi hành động sau. Trong ví dụ đối xứng, sau khi hai tín hiệu dương đầu được bộc lộ, tác nhân tiếp theo có thể chọn dương bất kể tín hiệu riêng; quan sát thêm mười hành động như vậy không nhân odds công khai với 1,5 mười lần. Nếu có tín hiệu âm công khai độc lập mới với độ chính xác 0,8, tỷ số khả năng là 0,2/0,8=0,25; odds công khai từ 2,25 giảm còn 0,5625, tức xác suất 0,36. Điều này có thể đảo niềm tin công khai và phá vỡ chuỗi, tùy tín hiệu riêng tiếp theo và quy tắc quyết định.",
      "evidence": "Anderson and Holt (1997) use private draws and sequential public predictions in laboratory experiments and document cascades under the design. Field identification is harder because agents may have shared information or different incentives.|Anderson và Holt (1997) dùng tín hiệu riêng và dự báo công khai tuần tự trong phòng thí nghiệm và ghi nhận thác trong thiết kế. Nhận dạng thực địa khó hơn vì chủ thể có thể chung thông tin hoặc động lực khác.",
      "application": "Trace market commentary to original evidence and distinguish consensus size from the number of independent signals.|Truy ngược bình luận thị trường đến bằng chứng gốc và phân biệt quy mô đồng thuận với số tín hiệu độc lập.",
      "criticism": "Public announcements, heterogeneous signal precision, strategic communication and different payoff structures can interrupt or prevent cascades. Diagnostic: the equal-prior illustration counts independently revealed signals. Ten observed people copying one original signal are not ten independent signals; multiplying their likelihood ratios can exaggerate certainty.|Công bố công khai, độ chính xác tín hiệu khác nhau, truyền thông chiến lược và cấu trúc lợi ích khác có thể ngắt hoặc ngăn thác. Chẩn đoán: minh họa tiên nghiệm bằng nhau đếm tín hiệu độc lập đã lộ. Mười người sao chép một tín hiệu gốc không phải mười tín hiệu độc lập; nhân tỷ số khả năng có thể phóng đại độ chắc chắn.",
      "publication": "Bikhchandani, Hirshleifer & Welch (1992), A Theory of Fads, Fashion, Custom, and Cultural Change as Informational Cascades",
      "url": "https://doi.org/10.1086/261849",
      "references": [
        {
          "title": "Anderson & Holt (1997)",
          "url": "https://ideas.repec.org/a/aea/aecrev/v87y1997i5p847-62.html",
          "type": "Experimental study"
        }
      ],
      "related": [
        "herd-behavior",
        "rational-expectations",
        "lemons"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "framing",
      "title": "Framing Effect|Hiệu ứng đóng khung",
      "author": "Amos Tversky; Daniel Kahneman",
      "year": 1981,
      "nobel": 2002,
      "summary": "Equivalent outcomes can elicit different preferences when described in different ways.|Kết quả tương đương có thể tạo sở thích khác khi mô tả theo cách khác.",
      "mechanism": "Description can change which reference point, outcomes and attributes receive attention. A gain frame and loss frame can describe the same distribution of final wealth. Prospect theory can represent certain preference reversals; framing is broader than loss aversion alone.|Mô tả có thể đổi tham chiếu, kết quả và thuộc tính được chú ý. Khung được và mất có thể mô tả cùng phân phối tài sản cuối. Lý thuyết triển vọng biểu diễn một số đảo sở thích; đóng khung rộng hơn ác cảm mất mát.",
      "formula": "Frame-invariance benchmark: same distribution of final outcomes ⇒ same expected utility under fixed preferences",
      "variables": "From an initial 100, a certain final wealth of 80 can be described as keeping 80 or losing 20. A gamble ending at 100 with .8 probability and zero with .2 has expected wealth 80. The certain and risky choices are unchanged across the two descriptions, though their subjective appeal may differ.|Từ 100 ban đầu, tài sản cuối chắc chắn 80 có thể mô tả giữ 80 hoặc mất 20. Cược kết thúc 100 với xác suất 0,8 và 0 với 0,2 có tài sản kỳ vọng 80. Hai lựa chọn chắc chắn và rủi ro không đổi qua hai cách mô tả, dù hấp dẫn chủ quan có thể khác.",
      "evidence": "Tversky and Kahneman (1981) present decision problems where equivalent descriptions shift choice patterns. Their findings motivate testing wording effects rather than assuming that all differently worded choices are economically identical.|Tversky và Kahneman (1981) trình bày bài toán có mô tả tương đương làm đổi mẫu lựa chọn. Kết quả thúc đẩy kiểm định cách diễn đạt thay vì mặc định mọi lựa chọn diễn đạt khác là tương đương kinh tế.",
      "application": "Present downside and upside outcomes using consistent denominators and absolute frequencies; inspect whether a decision changes under equivalent wording.|Trình bày kết quả xấu và tốt cùng mẫu số và tần suất tuyệt đối; kiểm tra quyết định có đổi khi diễn đạt tương đương không.",
      "criticism": "Different descriptions may communicate pragmatic information or genuinely different constraints. Effects depend on elicitation, numeracy and context.|Mô tả khác có thể truyền thông tin ngữ dụng hoặc ràng buộc thực sự khác. Hiệu ứng phụ thuộc cách đo, năng lực số và bối cảnh.",
      "publication": "Tversky & Kahneman (1981), The Framing of Decisions and the Psychology of Choice",
      "url": "https://doi.org/10.1126/science.7455683",
      "references": [
        {
          "title": "PubMed publication record",
          "url": "https://pubmed.ncbi.nlm.nih.gov/7455683/",
          "type": "Bibliographic reference"
        }
      ],
      "related": [
        "prospect",
        "loss-aversion",
        "anchoring"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "hyperbolic-discounting",
      "title": "Hyperbolic & Quasi-Hyperbolic Discounting|Chiết khấu hyperbol và gần hyperbol",
      "author": "David Laibson; earlier intertemporal choice research",
      "year": 1997,
      "nobel": null,
      "summary": "Present bias can make preferences over timing change as a future reward approaches the present.|Thiên lệch hiện tại có thể làm sở thích thời điểm đổi khi phần thưởng tương lai tiến gần hiện tại.",
      "mechanism": "Exponential discounting uses a constant factor δ per period. Hyperbolic discounting uses a declining proportional discount rate; the distinct quasi-hyperbolic β–δ model adds a one-time discount to all future payoffs. With β<1, a plan preferred for tomorrow can be reversed when tomorrow becomes today. Commitment devices may help when their benefits outweigh lost flexibility.|Chiết khấu mũ dùng hệ số δ cố định mỗi kỳ. Chiết khấu hyperbol dùng tỷ lệ chiết khấu tương đối giảm dần; mô hình gần hyperbol β–δ riêng biệt thêm chiết khấu một lần cho mọi khoản tương lai. β<1 có thể khiến kế hoạch ưu tiên ngày mai bị đảo khi thành hôm nay. Cam kết có thể hữu ích nếu lợi ích vượt mất linh hoạt.",
      "formula": "Quasi-hyperbolic D(0)=1; D(t)=βδᵗ for t≥1; exponential benchmark D(t)=δᵗ",
      "variables": "β=.7, δ=.95. Today: 100 now versus 120 next period has values 100 and 79.8. One period earlier, both are future: 100 next period=66.5, 120 two periods later=75.81, so the later reward is preferred. This illustrates a preference reversal under fixed parameters. The one-period discount from today is βδ=.665; between future dates it is δ=.95. In the stated 100-versus-120 example, a sophisticated agent who anticipates reversal would value a costless enforceable commitment differently from a naive agent who expects future selves to follow today's plan. Do not infer willingness to pay for commitment without specifying available alternatives, timing and the utility cost of commitment.|β=0,7, δ=0,95. Hôm nay: 100 ngay so 120 kỳ sau có giá trị 100 và 79,8. Một kỳ trước, cả hai là tương lai: 100 kỳ sau=66,5, 120 sau hai kỳ=75,81, nên thích khoản muộn. Minh họa đảo sở thích với tham số cố định. Hệ số chiết khấu một kỳ từ hôm nay là βδ=0,665; giữa các ngày tương lai là δ=0,95. Trong ví dụ 100 so với 120, tác nhân tinh tường dự đoán đảo ưu tiên sẽ đánh giá cam kết thực thi không tốn phí khác tác nhân ngây thơ kỳ vọng bản thân tương lai theo kế hoạch hôm nay. Không suy mức sẵn lòng trả cho cam kết nếu chưa đặc tả phương án, thời điểm và chi phí tiện ích của cam kết.",
      "evidence": "Laibson (1997) models commitment and illiquid assets. Ashraf, Karlan and Yin (2006) study a randomized offer of a commitment savings product in the Philippines. Demand for commitment is consistent with some self-control motives but need not uniquely identify β or δ.|Laibson (1997) mô hình hóa cam kết và tài sản kém thanh khoản. Ashraf, Karlan và Yin (2006) nghiên cứu đề nghị sản phẩm tiết kiệm cam kết ngẫu nhiên tại Philippines. Cầu cam kết phù hợp một số động cơ tự kiểm soát nhưng không nhận dạng duy nhất β hay δ.",
      "application": "Compare planned savings and actual spending; design transparent commitments with emergency flexibility. Distinguish subjective preference discounting from market discount rates.|So tiết kiệm kế hoạch và chi thực; thiết kế cam kết minh bạch có linh hoạt khẩn cấp. Phân biệt chiết khấu sở thích với lãi chiết khấu thị trường.",
      "criticism": "Liquidity constraints, uncertainty, trust and transaction costs may explain time choices. β–δ is a stylized preference model, not a direct valuation formula for corporate cash flows. Diagnostic: β=1 removes present bias and restores exponential discounting. A reversal in choices over time can be consistent with β<1, but changing information or liquidity also matters; hold reward timing and conditions fixed.|Hạn chế thanh khoản, bất định, niềm tin và chi phí giao dịch có thể giải thích lựa chọn thời gian. β–δ là mô hình sở thích giản lược, không phải công thức định giá dòng tiền doanh nghiệp. Chẩn đoán: β=1 loại thiên lệch hiện tại và khôi phục chiết khấu mũ. Đảo lựa chọn theo thời gian có thể phù hợp β<1, nhưng thông tin hoặc thanh khoản thay đổi cũng quan trọng; giữ thời điểm và điều kiện phần thưởng cố định.",
      "publication": "Laibson (1997), Golden Eggs and Hyperbolic Discounting",
      "url": "https://doi.org/10.1162/003355397555253",
      "references": [
        {
          "title": "Ashraf, Karlan & Yin (2006), Tying Odysseus to the Mast",
          "url": "https://doi.org/10.1162/qjec.2006.121.2.635",
          "type": "Randomized field study"
        }
      ],
      "related": [
        "life-cycle",
        "mental-accounting",
        "nudge"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "disposition-effect",
      "title": "Disposition Effect|Hiệu ứng bán lãi giữ lỗ",
      "author": "Hersh Shefrin; Meir Statman; Terrance Odean",
      "year": 1985,
      "nobel": null,
      "summary": "Investors may realize gains more readily than losses relative to an acquisition-price reference.|Nhà đầu tư có thể hiện thực hóa lãi dễ hơn lỗ so với tham chiếu giá mua.",
      "mechanism": "A reference-dependent investor may prefer to realize a gain and delay acknowledging a loss. Taxes, rebalancing, belief revisions and realization utility can also affect sales. Compare realized gains and losses with their respective available opportunities rather than raw sale counts.|Nhà đầu tư phụ thuộc tham chiếu có thể thích hiện thực hóa lãi và trì hoãn thừa nhận lỗ. Thuế, tái cân bằng, cập nhật niềm tin và lợi ích hiện thực hóa cũng tác động bán. So lãi và lỗ hiện thực với cơ hội tương ứng thay vì số lượt bán thô.",
      "formula": "PGR=realized gains/(realized gains+paper gains); PLR=realized losses/(realized losses+paper losses)",
      "variables": "In illustrative counts, realized gains=30, paper gains=70, realized losses=10, paper losses=90. PGR=.30, PLR=.10, difference=.20 or 20 pp. Use a consistent definition of opportunities, and exclude zero denominators.|Trong số đếm minh họa, lãi hiện thực=30, lãi chưa hiện thực=70, lỗ hiện thực=10, lỗ chưa hiện thực=90. PGR=0,30, PLR=0,10, chênh=0,20 hay 20 điểm %. Dùng định nghĩa cơ hội nhất quán và loại mẫu số 0.",
      "evidence": "Odean (1998) analyzes 10,000 brokerage accounts to compare realized gains and losses relative to opportunities to realize them. The result documents a selling asymmetry in that sample. Grinblatt and Keloharju (2001) study trading using Finnish investor records, considering gains and losses alongside other trading determinants. Neither observational design uniquely identifies loss aversion as the cause; taxes, portfolio rebalancing and expectations may also influence sales.|Odean (1998) phân tích 10.000 tài khoản môi giới để so lãi và lỗ đã hiện thực hóa tương đối với cơ hội hiện thực hóa. Kết quả ghi nhận bất đối xứng bán trong mẫu. Grinblatt và Keloharju (2001) nghiên cứu giao dịch bằng hồ sơ nhà đầu tư Phần Lan, xét lãi lỗ cùng yếu tố giao dịch khác. Không thiết kế quan sát nào nhận dạng duy nhất ngại lỗ là nguyên nhân; thuế, tái cân bằng và kỳ vọng cũng ảnh hưởng bán.",
      "application": "Review sell decisions against prospective fundamentals, opportunity cost and tax effects rather than purchase price alone.|Rà quyết định bán theo yếu tố cơ bản tương lai, chi phí cơ hội và thuế thay vì chỉ giá mua.",
      "criticism": "Tax-loss harvesting, rebalancing, beliefs about mean reversion and trading costs can alter the observed pattern. Prospect theory alone does not mechanically imply the disposition effect under every specification.|Thu hoạch lỗ thuế, tái cân bằng, niềm tin hồi quy trung bình và chi phí giao dịch có thể đổi mẫu. Lý thuyết triển vọng không tự suy ra hiệu ứng trong mọi đặc tả.",
      "publication": "Odean (1998), Are Investors Reluctant to Realize Their Losses?",
      "url": "https://doi.org/10.1111/0022-1082.00072",
      "references": [
        {
          "title": "Grinblatt & Keloharju (2001), What Makes Investors Trade?",
          "url": "https://doi.org/10.1111/0022-1082.00338",
          "type": "Empirical research"
        }
      ],
      "related": [
        "loss-aversion",
        "mental-accounting",
        "prospect"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "limits-arbitrage",
      "title": "Limits to Arbitrage|Giới hạn kinh doanh chênh lệch giá",
      "author": "Andrei Shleifer; Robert Vishny",
      "year": 1997,
      "nobel": null,
      "summary": "Trading against perceived mispricing can be constrained by risk, financing and the time needed for convergence.|Giao dịch chống sai lệch giá cảm nhận có thể bị hạn chế bởi rủi ro, tài trợ và thời gian hội tụ.",
      "mechanism": "Professional traders may manage outside capital. If mispricing worsens, mark-to-market losses can cause withdrawals or margin calls precisely when expected convergence gains increase. Fundamental risk, short-sale constraints and imperfect substitutes distinguish risky convergence trades from textbook riskless arbitrage.|Nhà giao dịch chuyên nghiệp có thể quản lý vốn bên ngoài. Nếu sai lệch giá tăng, lỗ theo giá thị trường có thể gây rút vốn hoặc gọi ký quỹ đúng lúc lợi ích hội tụ kỳ vọng tăng. Rủi ro cơ bản, hạn chế bán khống và hàng thay thế không hoàn hảo phân biệt giao dịch hội tụ rủi ro với arbitrage phi rủi ro giáo khoa.",
      "formula": "Illustrative loss on long position=q(P₀−P₁); remaining equity=qP₁−fixed debt",
      "variables": "Buy one asset at 90 funded by debt 60 and equity 30. Price falls to 70 while estimated fundamental value stays 100: remaining equity=10 and equity loss=66.67%. With a hypothetical minimum equity/asset ratio of 20%, current ratio 10/70=14.29% breaches it; convergence is not guaranteed. In the stated leverage example, equity ratio at price P is (P−60)/P. The 20% threshold is reached at P=75; below it the position breaches the assumed rule. A later recovery to 100 would not rescue a trader already forced to liquidate at 70. The 66.67% equity loss is a marked-to-market loss before interest and fees; it is not the underlying asset's return, which is −22.22%.|Mua một tài sản giá 90 bằng nợ 60 và vốn 30. Giá giảm 70 trong khi giá trị cơ bản ước lượng 100: vốn còn=10 và lỗ vốn=66,67%. Với tỷ lệ vốn/tài sản tối thiểu giả định 20%, tỷ lệ 10/70=14,29% vi phạm; không bảo đảm hội tụ. Trong ví dụ đòn bẩy đã nêu, tỷ lệ vốn chủ tại giá P là (P−60)/P. Ngưỡng 20% đạt tại P=75; dưới đó vị thế vi phạm quy tắc giả định. Giá hồi phục lên 100 về sau không cứu được người đã buộc thanh lý tại 70. Lỗ vốn chủ 66,67% là lỗ theo giá thị trường trước lãi vay và phí, không phải lợi suất tài sản cơ sở −22,22%.",
      "evidence": "Shleifer and Vishny (1997) develop a delegated-arbitrage model showing how capital withdrawals can constrain corrective trading. This is a theoretical explanation, not an estimate of the probability of any specific convergence trade succeeding.|Shleifer và Vishny (1997) xây mô hình arbitrage ủy quyền cho thấy rút vốn có thể hạn chế giao dịch điều chỉnh. Đây là giải thích lý thuyết, không ước lượng xác suất thành công của giao dịch hội tụ cụ thể.",
      "application": "Stress-test time to convergence, funding availability, margin thresholds and uncertainty about fundamental value before interpreting apparent mispricing.|Kiểm tra thời gian hội tụ, vốn sẵn có, ngưỡng ký quỹ và bất định giá trị cơ bản trước khi diễn giải sai lệch giá.",
      "criticism": "Better-capitalized traders, contract terms and substitutable securities can reduce constraints. Observed price gaps may reflect risk or inaccurate fundamental estimates rather than exploitable mispricing.|Nhà giao dịch vốn mạnh, điều khoản hợp đồng và chứng khoán thay thế có thể giảm giới hạn. Chênh giá quan sát có thể do rủi ro hoặc ước lượng cơ bản sai thay vì sai lệch khai thác được.",
      "publication": "Shleifer & Vishny (1997), The Limits of Arbitrage",
      "url": "https://doi.org/10.1111/j.1540-6261.1997.tb03807.x",
      "references": [
        {
          "title": "NBER working paper 5167",
          "url": "https://www.nber.org/papers/w5167",
          "type": "Working-paper version"
        }
      ],
      "related": [
        "behavioral-pricing",
        "market-funding-liquidity",
        "emh"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "adaptive-markets",
      "title": "Adaptive Markets Hypothesis|Giả thuyết thị trường thích nghi",
      "author": "Andrew W. Lo",
      "year": 2004,
      "nobel": null,
      "summary": "Market efficiency may vary with competition, learning, technology and changing ecological conditions.|Hiệu quả thị trường có thể thay đổi theo cạnh tranh, học hỏi, công nghệ và điều kiện môi trường.",
      "mechanism": "Strategies compete for limited opportunities; success attracts capital and imitation, which may reduce returns. Shocks and institutional or technological changes can create new opportunities and alter which heuristics work. This evolutionary framework reconciles some efficiency and behavioral observations without requiring a universal equilibrium equation.|Chiến lược cạnh tranh cơ hội hữu hạn; thành công thu hút vốn và bắt chước, có thể giảm lợi suất. Cú sốc và thay đổi thể chế hoặc công nghệ có thể tạo cơ hội mới và đổi quy tắc hiệu quả. Khung tiến hóa dung hòa một số quan sát hiệu quả và hành vi mà không cần phương trình cân bằng phổ quát.",
      "formula": "Illustrative net alpha=estimated gross alpha−implementation cost; capacity can affect both",
      "variables": "A strategy has estimated gross alpha 3%, cost .8%, net 2.2%. After crowding, gross alpha drops to 1% and cost rises to 1.2%, net −.2%. These hypothetical regimes illustrate a mechanism, not a calibrated AMH prediction. To turn the framework into a testable hypothesis, predefine a regime indicator, an out-of-sample window and a net-return benchmark. For example, compare a fixed strategy before and after a predetermined liquidity-regime threshold, using only information available at each decision and including costs. A decline in out-of-sample alpha is consistent with adaptation but not sufficient to identify crowding; changing risk exposures and estimation uncertainty are alternative explanations.|Chiến lược có alpha gộp ước lượng 3%, chi phí 0,8%, ròng 2,2%. Sau khi đông người tham gia, alpha gộp giảm còn 1%, chi phí lên 1,2%, ròng −0,2%. Các chế độ giả định minh họa cơ chế, không dự báo AMH hiệu chỉnh. Để chuyển khung thành giả thuyết kiểm định được, xác định trước biến chỉ báo chế độ, cửa sổ ngoài mẫu và chuẩn lợi suất ròng. Ví dụ, so sánh chiến lược cố định trước và sau ngưỡng chế độ thanh khoản xác định trước, chỉ dùng thông tin có tại mỗi quyết định và tính chi phí. Alpha ngoài mẫu giảm phù hợp với thích nghi nhưng không đủ nhận dạng sự chen chúc; thay đổi phơi nhiễm rủi ro và bất định ước lượng là giải thích thay thế.",
      "evidence": "Lo (2004) proposes an evolutionary framework; Lo and Zhang's 2024 collection includes computational and historical applications. These applications do not establish that every change in return predictability is evolutionary adaptation.|Lo (2004) đề xuất khung tiến hóa; tuyển tập Lo và Zhang 2024 gồm ứng dụng tính toán và lịch sử. Không xác lập rằng mọi thay đổi khả năng dự báo lợi suất là thích nghi tiến hóa.",
      "application": "Validate models across market regimes, assess capacity and transaction costs, and monitor out-of-sample performance with pre-defined criteria.|Kiểm định mô hình qua chế độ thị trường, đánh giá sức chứa và chi phí, theo dõi ngoài mẫu bằng tiêu chí định trước.",
      "criticism": "The broad framework can be difficult to falsify unless a specific mechanism and test are stated. Apparent regime shifts can also be sampling noise or overfitting.|Khung rộng khó bác bỏ nếu không nêu cơ chế và kiểm định cụ thể. Đổi chế độ biểu kiến cũng có thể là nhiễu mẫu hoặc quá khớp.",
      "publication": "Lo (2004), The Adaptive Markets Hypothesis: Market Efficiency from an Evolutionary Perspective",
      "url": "https://doi.org/10.3905/jpm.2004.442611",
      "references": [
        {
          "title": "Lo & Zhang (2024), The Adaptive Markets Hypothesis",
          "url": "https://academic.oup.com/book/56096",
          "type": "Research collection"
        }
      ],
      "related": [
        "emh",
        "limits-arbitrage",
        "behavioral-pricing"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "narrative-economics",
      "title": "Narrative Economics|Kinh tế học câu chuyện",
      "author": "Robert J. Shiller",
      "year": 2017,
      "nobel": 2013,
      "summary": "Widely circulating stories may shape economic beliefs and choices, with effects that change as narratives spread or fade.|Câu chuyện lan truyền rộng có thể định hình niềm tin và lựa chọn kinh tế, tác động đổi khi câu chuyện lan hay phai.",
      "mechanism": "Narratives provide memorable causal explanations and can coordinate attention or expectations. Diffusion can interact with prices, media incentives and observed economic outcomes. Epidemic-style models offer analogies for spread, not proof that narratives behave exactly like biological infections or cause every economic event.|Câu chuyện cung cấp giải thích nhân quả dễ nhớ và có thể phối hợp chú ý hay kỳ vọng. Lan truyền tương tác với giá, động lực truyền thông và kết quả kinh tế. Mô hình kiểu dịch tễ là phép tương tự cho lan truyền, không chứng minh câu chuyện giống lây nhiễm sinh học hay gây mọi sự kiện kinh tế.",
      "formula": "Illustrative narrative share = relevant mentions / total sampled documents; compare normalized shares over time",
      "variables": "A fixed sampling method yields 50 relevant mentions in 1,000 documents and later 120 in 2,000. Shares rise from 5% to 6%, a 1 pp or 20% relative increase, not 140%. Counts alone do not identify causal effects on spending or asset prices.|Phương pháp lấy mẫu cố định cho 50 đề cập liên quan trong 1.000 văn bản và sau đó 120 trong 2.000. Tỷ lệ tăng từ 5% lên 6%, tăng 1 điểm % hay 20% tương đối, không phải 140%. Số đếm không tự nhận dạng tác động nhân quả lên chi tiêu hay giá tài sản.",
      "evidence": "Andre, Haaland, Roth, Wiederholt and Wohlfart (2026) survey over 10,000 US households and 100 academic experts about macroeconomic narratives during elevated inflation, using open-ended responses represented as directed acyclic graphs. This provides a systematic method for comparing stories and beliefs. A narrative graph is a representation of reported explanations, not proof that every stated causal link is true; model-based aggregate implications require additional assumptions.|Andre, Haaland, Roth, Wiederholt và Wohlfart (2026) khảo sát hơn 10.000 hộ Mỹ và 100 chuyên gia về câu chuyện vĩ mô trong giai đoạn lạm phát cao, biểu diễn câu trả lời mở bằng đồ thị có hướng không chu trình. Đây là phương pháp so sánh câu chuyện và niềm tin có hệ thống. Đồ thị câu chuyện biểu diễn giải thích được báo cáo, không chứng minh mỗi liên hệ nhân quả là đúng; hệ quả tổng hợp theo mô hình cần giả định thêm.",
      "application": "Track primary evidence separately from narrative prevalence; use normalized text indicators as scenario inputs, not standalone forecasts.|Theo dõi bằng chứng gốc riêng với độ phổ biến câu chuyện; dùng chỉ số văn bản chuẩn hóa làm đầu vào kịch bản, không dự báo độc lập.",
      "criticism": "Selection bias, changing language, reverse causality and ambiguous classification limit measurement. Popularity is not truth, and correlation with prices does not prove causal influence.|Thiên lệch chọn mẫu, ngôn ngữ thay đổi, nhân quả ngược và phân loại mơ hồ giới hạn đo lường. Phổ biến không phải sự thật, tương quan giá không chứng minh tác động nhân quả.",
      "publication": "Shiller (2017), Narrative Economics",
      "url": "https://www.nber.org/papers/w23075",
      "references": [
        {
          "title": "Andre et al. (2026), Narratives about the Macroeconomy",
          "url": "https://academic.oup.com/restud/advance-article/doi/10.1093/restud/rdag014/8489219",
          "type": "Survey and model research"
        }
      ],
      "related": [
        "herd-behavior",
        "information-cascades",
        "adaptive-markets",
        "behavioral-pricing",
        "rational-expectations",
        "framing"
      ],
      "cat": "behavior",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "prisoners-dilemma",
      "title": "Prisoner's Dilemma|Thế tiến thoái lưỡng nan của tù nhân",
      "author": "Merrill Flood; Melvin Dresher; Albert Tucker",
      "year": 1950,
      "nobel": null,
      "summary": "Individual incentives can lead to a Nash equilibrium that is Pareto dominated by mutual cooperation.|Động lực cá nhân có thể dẫn tới cân bằng Nash bị hợp tác chung chi phối Pareto.",
      "mechanism": "Two players each choose cooperate or defect. If temptation T exceeds mutual cooperation R, which exceeds mutual defection P, which exceeds the sucker payoff S, defection strictly dominates cooperation for each player in the one-shot symmetric game. The equilibrium (D,D) is not jointly efficient compared with (C,C). This does not mean cooperation is impossible with repetition or different preferences.|Hai người chọn hợp tác hoặc phản bội. Nếu lợi ích cám dỗ T lớn hơn hợp tác chung R, lớn hơn phản bội chung P, lớn hơn lợi ích người bị lợi dụng S, phản bội chi phối nghiêm ngặt hợp tác trong trò chơi đối xứng một lượt. Cân bằng (D,D) kém hiệu quả chung so với (C,C). Không hàm ý hợp tác bất khả thi khi lặp lại hoặc sở thích khác.",
      "formula": "Payoffs (C,C)=(R,R), (D,C)=(T,S), (C,D)=(S,T), (D,D)=(P,P); T>R>P>S",
      "variables": "Take T=5,R=3,P=1,S=0. If the other cooperates, defecting yields 5 versus 3; if the other defects, defecting yields 1 versus 0. Mutual defection yields 2 total versus 6 from mutual cooperation. The numbers are hypothetical utility units.|Chọn T=5,R=3,P=1,S=0. Nếu bên kia hợp tác, phản bội cho 5 so với 3; nếu bên kia phản bội, phản bội cho 1 so với 0. Tổng khi cùng phản bội=2 so với 6 khi cùng hợp tác. Số là đơn vị lợi ích giả định.",
      "evidence": "Yale ECON 159 demonstrates dominance and the prisoner's dilemma in teaching games. Laboratory research on repetition by Dal Bó and Fréchette (2011) finds cooperation can emerge, but theoretical equilibrium feasibility alone does not guarantee high cooperation.|Yale ECON 159 minh họa chiến lược trội và thế lưỡng nan trong trò chơi giảng dạy. Nghiên cứu thí nghiệm lặp lại của Dal Bó và Fréchette (2011) cho thấy hợp tác có thể xuất hiện nhưng khả thi cân bằng lý thuyết không bảo đảm hợp tác cao.",
      "application": "Analyze incentives in supplier relationships, joint investment and shared resources; consider lawful contractual commitment and monitoring rather than assuming joint gains imply individual willingness.|Phân tích động lực trong quan hệ nhà cung cấp, đầu tư chung và tài nguyên chung; xét cam kết hợp đồng hợp pháp và giám sát thay vì mặc định lợi ích chung bảo đảm thiện chí cá nhân.",
      "criticism": "Actual games may have asymmetric payoffs, social preferences, incomplete information or future interactions. A numerical payoff matrix must be supported by evidence before using it predictively.|Trò chơi thực có thể bất đối xứng, có sở thích xã hội, thông tin không đầy đủ hoặc tương tác tương lai. Ma trận số cần bằng chứng trước khi dự báo.",
      "publication": "Open Yale Courses — Game Theory, Lecture 2",
      "url": "https://oyc.yale.edu/economics/econ-159/lecture-2",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Dal Bó & Fréchette (2011), Evolution of Cooperation",
          "url": "https://doi.org/10.1257/aer.101.1.411",
          "type": "Experimental study"
        }
      ],
      "related": [
        "nash",
        "repeated-games",
        "commons"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "nash-bargaining",
      "title": "Nash Bargaining Solution|Nghiệm thương lượng Nash",
      "author": "John F. Nash Jr.",
      "year": 1950,
      "nobel": 1994,
      "summary": "An axiomatic bargaining solution selects a feasible utility allocation relative to disagreement payoffs.|Nghiệm thương lượng tiên đề chọn phân bổ lợi ích khả thi so với lợi ích khi bất đồng.",
      "mechanism": "For a compact convex feasible utility set with a jointly beneficial agreement, Nash's symmetric solution maximizes the product of utility gains over disagreement, subject to individual rationality. The axioms include Pareto efficiency, symmetry, invariance to positive affine utility transformations and independence of irrelevant alternatives. Weighted variants model asymmetric bargaining power; they are not the original symmetric axiom set.|Với tập lợi ích khả thi lồi compact và có thỏa thuận cùng có lợi, nghiệm đối xứng Nash tối đa tích lợi ích tăng thêm so với bất đồng, dưới ràng buộc hợp lý cá nhân. Tiên đề gồm hiệu quả Pareto, đối xứng, bất biến biến đổi affine dương và độc lập phương án không liên quan. Biến thể trọng số mô hình hóa quyền thương lượng bất đối xứng, không phải bộ tiên đề đối xứng gốc.",
      "formula": "max (u₁−d₁)(u₂−d₂), uᵢ≥dᵢ; weighted variant exponents α and 1−α",
      "variables": "A transferable surplus of 100 is divided; disagreement payoffs are 20 and 10. Incremental surplus=70. Symmetric Nash gives 35 each above disagreement: u₁=55,u₂=45. With player 1 weight .6, weighted gains are 42 and 28, giving 62 and 38.|Thặng dư chuyển nhượng 100 được chia; lợi ích bất đồng 20 và 10. Thặng dư tăng thêm=70. Nash đối xứng cho mỗi bên thêm 35: u₁=55,u₂=45. Với trọng số bên 1 là 0,6, phần tăng 42 và 28, cho 62 và 38.",
      "evidence": "Experimental comparisons of bargaining solutions test how actual allocations respond to the feasible set and disagreement point. Ultimatum experiments such as Güth et al. (1982) examine a different strategic protocol and illustrate why fairness and rejection behavior matter; they are not direct tests of every Nash axiom.|So sánh nghiệm thương lượng thực nghiệm kiểm tra phân bổ phản ứng với tập khả thi và điểm bất đồng. Thí nghiệm tối hậu thư của Güth và cộng sự (1982) xét giao thức chiến lược khác và minh họa vai trò công bằng, từ chối; không kiểm định trực tiếp mọi tiên đề Nash.",
      "application": "Structure negotiations by estimating credible outside options, total incremental surplus and feasible allocations; perform sensitivity analysis on bargaining weights.|Cấu trúc đàm phán bằng ước lượng phương án ngoài đáng tin, thặng dư tăng thêm và phân bổ khả thi; kiểm tra độ nhạy trọng số.",
      "criticism": "Utilities, outside options and feasible sets are hard to estimate. Nonconvexity, asymmetric information, deadlines and fairness can alter observed bargaining outcomes. Diagnostic: the transferable-surplus allocation requires total payoff at least equal to the sum of disagreement payoffs. Otherwise no agreement meets both participation constraints. Bargaining weights are assumptions, not measured negotiating skill.|Lợi ích, phương án ngoài và tập khả thi khó ước lượng. Không lồi, bất cân xứng thông tin, hạn chót và công bằng có thể đổi kết quả. Chẩn đoán: phân bổ thặng dư chuyển nhượng cần tổng lợi ích ít nhất bằng tổng lợi ích bất đồng. Nếu không, không thỏa cả hai ràng buộc tham gia. Trọng số thương lượng là giả định, không phải kỹ năng đàm phán đo được.",
      "publication": "Nash (1950), The Bargaining Problem",
      "url": "https://doi.org/10.2307/1907266",
      "sourceType": "original",
      "references": [
        {
          "title": "Experimental comparison of bargaining solutions",
          "url": "https://onlinelibrary.wiley.com/doi/abs/10.1002/bs.3830330202",
          "type": "Experimental study"
        },
        {
          "title": "Güth et al. (1982), An experimental analysis of ultimatum bargaining",
          "url": "https://doi.org/10.1016/0167-2681(82)90011-7",
          "type": "Related experimental protocol"
        }
      ],
      "related": [
        "nash",
        "pareto",
        "subgame-perfect"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "repeated-games",
      "title": "Repeated Games|Trò chơi lặp lại",
      "author": "Robert Aumann; later repeated-game researchers",
      "year": 1959,
      "nobel": 2005,
      "summary": "Future interactions can change current incentives by making rewards and punishments contingent on past behavior.|Tương tác tương lai có thể đổi động lực hiện tại bằng thưởng phạt phụ thuộc hành vi trước.",
      "mechanism": "In an infinitely repeated perfectly monitored prisoner's dilemma, grim trigger cooperates until any deviation, then defects forever. The continuation punishment is credible if mutual defection is a stage-game Nash equilibrium. Compare the discounted cooperative stream with a one-time deviation followed by punishment. A known finite horizon with unique stage-game equilibrium instead unravels by backward induction under standard assumptions.|Trong thế lưỡng nan lặp vô hạn giám sát hoàn hảo, chiến lược grim trigger hợp tác đến khi có sai lệch rồi phản bội mãi. Hình phạt tiếp diễn đáng tin nếu cùng phản bội là cân bằng Nash trò chơi giai đoạn. So dòng hợp tác chiết khấu với sai lệch một lần rồi chịu phạt. Kỳ hạn hữu hạn biết trước với cân bằng giai đoạn duy nhất thì suy ngược dưới giả định chuẩn.",
      "formula": "R/(1−δ)≥T+δP/(1−δ) ⇔ δ≥(T−R)/(T−P), 0≤δ<1",
      "variables": "With T=5,R=3,P=1, threshold δ=.5. At δ=.75, cooperation PV=12 and deviation PV=8. At δ=.25, cooperation PV=4 and deviation PV≈5.33. These conditions concern this strategy profile, not equilibrium selection or guaranteed cooperation. For the same stage payoffs and independent continuation probability q with time discount factor β, the effective continuation factor is δ=qβ when termination yields zero additional payoff. With β=.95 and q=.60, δ=.57 exceeds .5; with q=.40, δ=.38 does not. This condition supports the stated grim-trigger profile only; perpetual defection also remains an equilibrium. The model is descriptive and is not a prescription for coordination among competitors.|Với T=5,R=3,P=1, ngưỡng δ=0,5. Khi δ=0,75, PV hợp tác=12 và PV sai lệch=8. Khi δ=0,25, PV hợp tác=4 và PV sai lệch≈5,33. Điều kiện xét cấu hình chiến lược này, không phải lựa chọn cân bằng hay bảo đảm hợp tác. Với cùng lợi ích mỗi kỳ, xác suất tiếp tục độc lập q và hệ số chiết khấu thời gian β, hệ số tiếp tục hiệu lực là δ=qβ nếu chấm dứt không đem thêm lợi ích. Với β=0,95 và q=0,60, δ=0,57 vượt 0,5; với q=0,40, δ=0,38 không đạt. Điều kiện chỉ hỗ trợ chiến lược grim trigger đã nêu; luôn không hợp tác cũng là cân bằng. Mô hình mang tính mô tả, không phải chỉ dẫn phối hợp giữa đối thủ cạnh tranh.",
      "evidence": "Dal Bó (2005) studies the impact of future interactions experimentally. Dal Bó and Fréchette (2011) find that conditions for widespread cooperation are more demanding than mere subgame-perfect sustainability. Their survey (2018) discusses strategic uncertainty.|Dal Bó (2005) nghiên cứu tác động tương tác tương lai bằng thí nghiệm. Dal Bó và Fréchette (2011) thấy điều kiện hợp tác rộng rãi chặt hơn chỉ khả thi hoàn hảo trò chơi con. Tổng quan 2018 bàn bất định chiến lược.",
      "application": "Assess the value of reputation, repeat contracting and credible safeguards when evaluating long-term partnerships.|Đánh giá giá trị danh tiếng, hợp đồng lặp và bảo đảm đáng tin khi phân tích đối tác dài hạn.",
      "criticism": "Imperfect monitoring, renegotiation, changing partners, unknown preferences and multiple equilibria complicate predictions. Punishment may be costly or unlawful in a real market. Diagnostic: at δ=0.5 the fixed-payoff grim-trigger example gives indifference, not unique cooperation. The threshold depends on punishment credibility and indefinite repetition; a known finite ending can change the equilibrium.|Giám sát không hoàn hảo, đàm phán lại, đổi đối tác, sở thích chưa biết và đa cân bằng làm dự báo khó. Hình phạt có thể tốn kém hoặc trái luật trong thị trường thực. Chẩn đoán: tại δ=0,5 ví dụ grim-trigger với lợi ích cố định cho bàng quan, không phải hợp tác duy nhất. Ngưỡng phụ thuộc độ tin cậy trừng phạt và lặp vô hạn; thời điểm kết thúc hữu hạn biết trước có thể đổi cân bằng.",
      "publication": "Open Yale Courses — Repeated Games, Lecture 22",
      "url": "https://oyc.yale.edu/economics/econ-159/lecture-22",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Dal Bó (2005), Cooperation under the Shadow of the Future",
          "url": "https://doi.org/10.1257/000282805775014434",
          "type": "Experimental study"
        },
        {
          "title": "Dal Bó & Fréchette (2011), Evolution of Cooperation",
          "url": "https://doi.org/10.1257/aer.101.1.411",
          "type": "Experimental study"
        },
        {
          "title": "Dal Bó & Fréchette (2018), Survey",
          "url": "https://doi.org/10.1257/jel.20160980",
          "type": "Research review"
        }
      ],
      "related": [
        "prisoners-dilemma",
        "nash",
        "subgame-perfect"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "bayesian-games",
      "title": "Bayesian Games & Bayesian Nash Equilibrium|Trò chơi Bayes và cân bằng Nash Bayes",
      "author": "John C. Harsanyi",
      "year": 1967,
      "nobel": 1994,
      "summary": "Strategic choices depend on private types and beliefs about other players' unknown information.|Lựa chọn chiến lược phụ thuộc kiểu riêng và niềm tin về thông tin chưa biết của đối thủ.",
      "mechanism": "Nature draws a profile of payoff-relevant types from a prior. Each player knows their own type and chooses a strategy mapping types to actions. In a Bayesian Nash equilibrium each type's action maximizes expected payoff given its conditional beliefs and the other strategies. This differs from observing realized opponent types.|Tự nhiên rút cấu hình kiểu liên quan lợi ích từ tiên nghiệm. Mỗi người biết kiểu mình và chọn chiến lược ánh xạ kiểu sang hành động. Trong cân bằng Nash Bayes, hành động mỗi kiểu tối đa lợi ích kỳ vọng theo niềm tin có điều kiện và chiến lược bên khác. Khác quan sát kiểu thực của đối thủ.",
      "formula": "sᵢ*(θᵢ) ∈ argmaxₐ E[uᵢ(a,s₋ᵢ*(θ₋ᵢ),θ) | θᵢ]",
      "variables": "A firm chooses enter or stay out. Given a specified rival strategy, entry pays 8 if rival type is weak and −4 if strong; outside payoff=0. With weak-type probability .6, expected entry payoff=3.2; break-even probability=1/3. This is one conditional best response, not a solved two-player equilibrium. A complete illustrative Bayesian game: each of two firms independently observes its own entry cost, either 1 or 4 with equal probability. Staying out pays zero; entry earns gross 5 if alone and 2 if both enter, less own cost. Suppose each low-cost type enters and each high-cost type stays out. The rival enters with probability .5, expected gross entry payoff is 3.5, hence low type earns 2.5 and high type would earn −.5. Both type-contingent best responses hold, so this profile is a Bayesian Nash equilibrium. Realized profits differ from conditional expected profits.|Doanh nghiệp chọn gia nhập hay đứng ngoài. Với chiến lược đối thủ cho trước, gia nhập cho 8 nếu kiểu yếu và −4 nếu mạnh; ngoài=0. Xác suất yếu 0,6 cho lợi ích kỳ vọng=3,2; ngưỡng hòa=1/3. Đây là phản ứng tối ưu có điều kiện, không phải nghiệm cân bằng hai người đầy đủ. Ví dụ trò chơi Bayesian đầy đủ: mỗi trong hai hãng độc lập quan sát chi phí gia nhập riêng, bằng 1 hoặc 4 với xác suất bằng nhau. Không vào nhận 0; vào thu gộp 5 nếu một mình và 2 nếu cả hai vào, trừ chi phí riêng. Giả sử mỗi loại chi phí thấp vào và loại cao không vào. Đối thủ vào với xác suất 0,5, thu gộp kỳ vọng khi vào là 3,5; loại thấp lãi 2,5 và loại cao nếu vào lỗ 0,5. Cả hai phản ứng tối ưu theo loại đều thỏa, nên đây là cân bằng Nash Bayesian. Lợi nhuận thực hiện khác lợi nhuận kỳ vọng có điều kiện.",
      "evidence": "Harsanyi's 1967–68 papers develop a formal transformation of incomplete-information games under consistency assumptions. The result is theoretical; empirical validation requires observing or estimating types, beliefs and strategic responses, for example in auction data.|Bài Harsanyi 1967–68 phát triển chuyển đổi hình thức trò chơi thông tin không đầy đủ dưới giả định nhất quán. Đây là lý thuyết; kiểm định cần quan sát hoặc ước lượng kiểu, niềm tin và phản ứng chiến lược, chẳng hạn dữ liệu đấu giá.",
      "application": "Model competitors' costs or counterparties' willingness to trade as uncertain types and test alternative probability distributions.|Mô hình hóa chi phí đối thủ hoặc mức sẵn lòng giao dịch của đối tác thành kiểu bất định và kiểm tra phân phối thay thế.",
      "criticism": "Common-prior assumptions, incorrect beliefs, type dimensionality and equilibrium multiplicity limit precision. Dynamic signaling games may require stronger equilibrium refinements.|Giả định tiên nghiệm chung, niềm tin sai, chiều kiểu và đa cân bằng giới hạn độ chính xác. Trò chơi tín hiệu động có thể cần tinh chỉnh cân bằng mạnh hơn.",
      "publication": "Harsanyi (1967), Games with Incomplete Information Played by Bayesian Players, Part I",
      "url": "https://doi.org/10.1287/mnsc.14.3.159",
      "sourceType": "original",
      "references": [
        {
          "title": "Harsanyi (1968), Part II: Bayesian Equilibrium Points",
          "url": "https://doi.org/10.1287/mnsc.14.5.320",
          "type": "Original continuation"
        }
      ],
      "related": [
        "nash",
        "information-cascades",
        "lemons",
        "auction-theory"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "subgame-perfect",
      "title": "Subgame Perfect Equilibrium|Cân bằng hoàn hảo trong trò chơi con",
      "author": "Reinhard Selten",
      "year": 1965,
      "nobel": 1994,
      "summary": "A strategy profile must constitute a Nash equilibrium in every subgame, including those not reached on its equilibrium path.|Cấu hình chiến lược phải là cân bằng Nash trong mọi trò chơi con, kể cả trò chơi con không diễn ra trên đường cân bằng.",
      "mechanism": "A strategy specifies actions at all relevant decision points. Subgame perfection eliminates noncredible threats that would not be optimal if the threatened history occurred. In finite perfect-information games, backward induction solves from terminal choices toward the root. With imperfect information, a proper subgame cannot cut across information sets; stronger refinements may be needed.|Chiến lược chỉ rõ hành động tại mọi điểm quyết định liên quan. Hoàn hảo trò chơi con loại đe dọa không đáng tin sẽ không tối ưu nếu lịch sử bị đe dọa xảy ra. Trò chơi hữu hạn thông tin hoàn hảo giải bằng suy ngược từ lựa chọn cuối về gốc. Với thông tin không hoàn hảo, trò chơi con đúng không được cắt tập thông tin; có thể cần tinh chỉnh mạnh hơn.",
      "formula": "s* restricted to every subgame G′ is a Nash equilibrium of G′",
      "variables": "Entrant chooses Out giving (0,5), or In. Incumbent then chooses Fight giving (−2,−1) or Accommodate giving (2,3), entrant payoff first. Incumbent prefers 3 to −1 after In, so entrant chooses In because 2>0. Out/Fight is a Nash profile with a noncredible off-path threat; In/Accommodate is subgame perfect. Sensitivity of the entry example: if the incumbent's payoff from fighting increases from −1 to 4 while accommodation still gives 3, fighting is credible after entry. The entrant then compares −2 with zero and chooses Out. The equilibrium strategy is (Out,Fight), even though fighting is off path. A strategy must specify contingent actions, not merely the realized history.|Bên gia nhập chọn Out cho (0,5) hoặc In. Đương nhiệm sau đó chọn Fight cho (−2,−1) hoặc Accommodate cho (2,3), lợi ích bên gia nhập trước. Đương nhiệm thích 3 hơn −1 sau In, nên bên gia nhập chọn In vì 2>0. Out/Fight là cấu hình Nash với đe dọa ngoài đường không đáng tin; In/Accommodate hoàn hảo trò chơi con. Phân tích độ nhạy ví dụ gia nhập: nếu lợi ích doanh nghiệp hiện hữu khi chống trả tăng từ −1 lên 4, còn chấp nhận vẫn là 3, chống trả đáng tin sau gia nhập. Doanh nghiệp gia nhập so −2 với 0 và chọn không vào. Chiến lược cân bằng là (Out,Fight), dù chống trả nằm ngoài đường cân bằng. Chiến lược phải quy định hành động theo tình huống, không chỉ lịch sử đã xảy ra.",
      "evidence": "Yale ECON 159 lectures 15 and 18 demonstrate how backward induction and information sets refine strategic analysis. These are teaching demonstrations rather than empirical confirmation; ultimatum-game experiments also highlight behavioral departures from particular backward-induction predictions.|Yale ECON 159 bài 15 và 18 minh họa suy ngược và tập thông tin tinh chỉnh phân tích chiến lược. Đây là minh họa giảng dạy chứ không xác nhận thực nghiệm; thí nghiệm tối hậu thư còn nêu sai lệch hành vi khỏi dự đoán suy ngược cụ thể.",
      "application": "Evaluate whether threatened competitive responses or contract actions remain attractive after the relevant event, and distinguish credible commitments from announcements.|Đánh giá phản ứng cạnh tranh hoặc hành động hợp đồng bị đe dọa có còn hấp dẫn sau sự kiện không; tách cam kết đáng tin khỏi công bố.",
      "criticism": "Multiple equilibria, information sets without proper subgames, bounded reasoning and uncertain payoffs may weaken predictions. Backward induction assumes rational choices at subsequent nodes.|Đa cân bằng, tập thông tin không có trò chơi con đúng, suy luận giới hạn và lợi ích bất định làm yếu dự đoán. Suy ngược giả định lựa chọn hợp lý tại nút sau.",
      "publication": "Open Yale Courses — Backward Induction, Lecture 15",
      "url": "https://oyc.yale.edu/economics/econ-159/lecture-15",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Yale ECON 159 — Lecture 18",
          "url": "https://oyc.yale.edu/economics/econ-159/lecture-18",
          "type": "Teaching reference"
        }
      ],
      "related": [
        "nash",
        "repeated-games",
        "stackelberg",
        "nash-bargaining"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "mechanism-design",
      "title": "Mechanism Design|Thiết kế cơ chế",
      "author": "Leonid Hurwicz; Eric Maskin; Roger Myerson",
      "year": 1972,
      "nobel": 2007,
      "summary": "Mechanism design works backward from a social or institutional objective to rules that align decentralized strategic behavior with that objective.|Thiết kế cơ chế đi ngược từ mục tiêu xã hội hay thể chế đến quy tắc làm hành vi chiến lược phi tập trung phù hợp mục tiêu.",
      "mechanism": "A designer specifies messages, outcomes and transfers when agents hold private information. A direct mechanism asks for types; incentive compatibility requires truth-telling to be optimal under the specified equilibrium concept, and participation constraints require acceptable expected or realized utility. The revelation principle reduces certain design searches to direct truthful mechanisms, conditional on the environment and solution concept.|Nhà thiết kế xác định thông điệp, kết quả và chuyển giao khi chủ thể giữ thông tin riêng. Cơ chế trực tiếp hỏi kiểu; tương thích động lực yêu cầu khai thật tối ưu theo khái niệm cân bằng xác định, và ràng buộc tham gia yêu cầu lợi ích kỳ vọng hoặc thực đủ chấp nhận. Nguyên lý tiết lộ thu hẹp một số tìm kiếm thiết kế về cơ chế trực tiếp khai thật, tùy môi trường và khái niệm nghiệm.",
      "formula": "Direct mechanism DSIC: uᵢ(g(θᵢ,θ₋ᵢ),θᵢ)≥uᵢ(g(tᵢ,θ₋ᵢ),θᵢ) for all reports tᵢ and θ₋ᵢ",
      "variables": "One item, independent private valuations, second-price auction with no reserve: true value 80 and highest rival bid 60. Winning at payment 60 yields utility 20. Any bid above 60 wins at same price; below 60 loses and yields 0. If rival bid is 90, truthful bidding loses and avoids a negative surplus. Truthful bidding is weakly dominant under these assumptions.|Một vật, định giá riêng độc lập, đấu giá giá thứ hai không giá sàn: giá trị thật 80, giá đối thủ cao nhất 60. Thắng trả 60 cho lợi ích 20. Mọi giá trên 60 thắng cùng mức trả; dưới 60 thua cho 0. Nếu đối thủ đặt 90, khai thật thua và tránh thặng dư âm. Khai thật trội yếu theo giả định.",
      "evidence": "The Nobel historical survey documents the theoretical contributions of Hurwicz, Maskin and Myerson. Myerson's auction-design work examines incentive-constrained revenue optimization. Real-world implementations require testing strategic participation and constraints; no general theorem guarantees all objectives can be achieved together.|Tổng quan lịch sử Nobel ghi đóng góp lý thuyết Hurwicz, Maskin và Myerson. Công trình thiết kế đấu giá Myerson xét tối ưu doanh thu với ràng buộc động lực. Triển khai thực cần kiểm tra tham gia chiến lược và ràng buộc; không định lý chung bảo đảm mọi mục tiêu cùng đạt.",
      "application": "Design transparent procurement, internal resource allocation and compensation rules that account for private information and strategic reporting.|Thiết kế mua sắm, phân bổ nguồn lực nội bộ và lương thưởng minh bạch có xét thông tin riêng và báo cáo chiến lược.",
      "criticism": "Budget balance, efficiency, incentive compatibility and participation may conflict. Collusion, multidimensional types and limited commitment constrain implementation.|Cân đối ngân sách, hiệu quả, tương thích động lực và tham gia có thể xung đột. Thông đồng, kiểu đa chiều và cam kết giới hạn làm hạn chế triển khai.",
      "publication": "Nobel Prize — Historical survey of mechanism design foundations",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Myerson — official Nobel biography and auction design background",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2007/myerson/biographical/",
          "type": "Historical research context"
        }
      ],
      "related": [
        "bayesian-games",
        "auction-theory",
        "agency"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "auction-theory",
      "title": "Auction Theory|Lý thuyết đấu giá",
      "author": "William Vickrey; Paul Milgrom; Robert Wilson",
      "year": 1961,
      "nobel": 2020,
      "summary": "Auction rules determine allocation, payments and bidding incentives under private or common-value information structures.|Quy tắc đấu giá xác định phân bổ, thanh toán và động lực đặt giá dưới cấu trúc thông tin giá trị riêng hoặc chung.",
      "mechanism": "In a single-item sealed-bid second-price auction, the highest bidder wins and pays the second-highest bid; truthful bidding is weakly dominant for private quasilinear values without externalities or binding budget constraints. First-price bidding instead trades off surplus against winning probability. Common-value uncertainty requires conditioning on winning to address the winner's curse; the private-value result does not carry over automatically.|Đấu giá kín một vật giá thứ hai cho người giá cao nhất thắng và trả giá thứ hai; khai thật trội yếu với giá trị riêng lợi ích tựa tuyến tính không ngoại tác hay ngân sách ràng buộc. Giá thứ nhất đánh đổi thặng dư với xác suất thắng. Bất định giá trị chung cần xét điều kiện thắng để xử lý lời nguyền người thắng; kết quả giá trị riêng không tự chuyển sang.",
      "formula": "Second-price private-value winner utility=v−b₂; first-price winner utility=v−b₁; losers receive 0",
      "variables": "Values 100,80,60 and truthful bids in a second-price auction imply winner value 100, payment 80, surplus 20. In a first-price auction, if bids happen to be 90,80,60, payment is 90 and winner surplus 10. These specified bids do not claim first-price equilibrium or contradict revenue equivalence under its restrictive assumptions. In a symmetric first-price sealed-bid auction with n≥2 risk-neutral bidders, independent private values uniform on [0,100], no reserve and continuous bids, the increasing equilibrium bid is b(v)=(n−1)v/n. For n=3 and v=90, bid=60; win probability=(.9)^2=.81 and expected surplus conditional on one's value before bidding is .81×30=24.3. Expected seller revenue is 50 in both the first-price and truthful second-price benchmark: the expected maximum value is 75 and expected second-highest value is 50. These equalities concern expectations under the stated environment, not every auction.|Giá trị 100,80,60 và đặt thật trong đấu giá giá thứ hai cho người thắng giá trị 100, trả 80, thặng dư 20. Trong giá thứ nhất, nếu giá đặt là 90,80,60, trả 90 và thặng dư 10. Giá đặt giả định không khẳng định cân bằng giá thứ nhất hay bác bỏ tương đương doanh thu dưới giả định chặt. Trong đấu giá kín giá thứ nhất đối xứng với n≥2 người trung lập rủi ro, giá trị riêng độc lập phân bố đều trên [0,100], không giá sàn và giá đặt liên tục, chiến lược cân bằng tăng là b(v)=(n−1)v/n. Với n=3 và v=90, giá đặt=60; xác suất thắng=(0,9)^2=0,81 và thặng dư kỳ vọng có điều kiện theo giá trị riêng trước khi đặt là 0,81×30=24,3. Doanh thu kỳ vọng người bán bằng 50 trong cả chuẩn giá thứ nhất và giá thứ hai trung thực: giá trị cao nhất kỳ vọng là 75 và cao thứ hai là 50. Các đẳng thức xét kỳ vọng trong môi trường đã nêu, không đúng cho từng cuộc đấu.",
      "evidence": "Vickrey (1961) derives benchmark bidding properties. The 2020 Nobel recognition of Milgrom and Wilson includes new auction formats for interrelated items such as spectrum licenses. Practical use supports relevance, not universal optimality for every objective or information structure.|Vickrey (1961) suy ra tính chất đặt giá chuẩn. Giải Nobel 2020 của Milgrom và Wilson gồm hình thức đấu giá mới cho vật liên quan như giấy phép phổ tần. Ứng dụng thực cho thấy tính liên quan, không phải tối ưu phổ quát mọi mục tiêu hay thông tin.",
      "application": "Compare procurement or asset-sale formats by allocation efficiency, incentives, participation, competition and revenue; examine correlated valuations and bid preparation costs.|So hình thức mua sắm hay bán tài sản theo hiệu quả phân bổ, động lực, tham gia, cạnh tranh và doanh thu; xét định giá tương quan và chi phí chuẩn bị hồ sơ.",
      "criticism": "Common values, multi-item complementarities, budgets, risk aversion and collusion change bidding incentives. Revenue equivalence requires strong conditions and is not an equality for every realized auction. Diagnostic: truthful bidding is weakly dominant in the standard private-value second-price auction, not in the first-price auction. Comparing utilities at identical bids does not compare equilibrium strategies or expected seller revenue.|Giá trị chung, bổ sung nhiều vật, ngân sách, ngại rủi ro và thông đồng đổi động lực đặt giá. Tương đương doanh thu cần điều kiện chặt và không bằng nhau mỗi phiên thực. Chẩn đoán: đặt đúng giá trị là chiến lược trội yếu trong đấu giá giá thứ hai giá trị riêng chuẩn, không phải đấu giá giá thứ nhất. So lợi ích tại cùng mức đặt không so chiến lược cân bằng hay doanh thu kỳ vọng người bán.",
      "publication": "Vickrey (1961), Counterspeculation, Auctions, and Competitive Sealed Tenders",
      "url": "https://doi.org/10.1111/j.1540-6261.1961.tb02789.x",
      "sourceType": "original",
      "references": [
        {
          "title": "Nobel Prize — Milgrom's biography",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2020/milgrom/biographical/",
          "type": "Official historical context"
        },
        {
          "title": "Yale Game Theory — Lecture 24",
          "url": "https://oyc.yale.edu/economics/econ-159/lecture-24",
          "type": "Teaching reference"
        }
      ],
      "related": [
        "mechanism-design",
        "bayesian-games",
        "nash-bargaining",
        "experimental-economics"
      ],
      "cat": "game",
      "decision": ""
    },
    {
      "id": "winners-curse",
      "title": "Winner’s Curse|Lời nguyền người thắng",
      "author": "John Kagel; Dan Levin; common-value auction research",
      "year": 1986,
      "nobel": null,
      "summary": "Winning a common-value auction can reveal that one's estimate was unusually optimistic.|Thắng đấu giá giá trị chung có thể tiết lộ ước lượng của mình quá lạc quan.",
      "mechanism": "With a common but uncertain value, bidders receive noisy signals. Conditioning on winning changes the distribution of the value given one's signal; a rational bid accounts for this selection. Actual systematic overpayment is a behavioral outcome, not an inevitable consequence of winning.|Với giá trị chung chưa biết, người đặt nhận tín hiệu nhiễu. Điều kiện thắng làm đổi phân phối giá trị theo tín hiệu riêng; giá hợp lý xét hiệu ứng chọn mẫu này. Trả quá mức có hệ thống là kết quả hành vi, không tất yếu khi thắng.",
      "formula": "Expected profit given win=E[V | signal,win]−bid−cost",
      "variables": "Suppose unconditional estimate=120, estimated conditional value given win=95 and bid=110; with zero other cost, conditional expected profit=−15. A bid of 90 would give 5 if the same conditional expectation applied, but changing the bid can also change the winning event and that expectation. Bayesian selection example: common value V is 100 or 200 with equal priors. Two bidders receive conditionally independent high/low signals with P(high∣V=200)=.8 and P(high∣V=100)=.2. Given one's high signal, posterior P(V=200)=.8 and expected value=180. If winning additionally reveals the rival received a low signal (a specified event, not a general auction equilibrium), the likelihoods .8×.2 and .2×.8 are equal, so posterior=.5 and expected value=150. The 30 difference is an informational adjustment, not an observed monetary loss.|Giả sử ước lượng không điều kiện=120, kỳ vọng có điều kiện thắng=95, đặt giá=110, không chi phí khác: lợi nhuận kỳ vọng=−15. Đặt 90 cho 5 nếu kỳ vọng có điều kiện vẫn thế, nhưng đổi giá có thể đổi sự kiện thắng và kỳ vọng đó. Ví dụ chọn lọc Bayesian: giá trị chung V bằng 100 hoặc 200 với tiên nghiệm bằng nhau. Hai người nhận tín hiệu cao/thấp độc lập có điều kiện, P(cao∣V=200)=0,8 và P(cao∣V=100)=0,2. Biết tín hiệu riêng cao, hậu nghiệm P(V=200)=0,8 và giá trị kỳ vọng=180. Nếu thắng còn tiết lộ đối thủ nhận tín hiệu thấp (sự kiện quy định, không phải cân bằng đấu giá tổng quát), khả năng 0,8×0,2 và 0,2×0,8 bằng nhau, nên hậu nghiệm=0,5 và kỳ vọng=150. Chênh 30 là điều chỉnh thông tin, không phải lỗ tiền quan sát.",
      "evidence": "Kagel and Levin (1986) document judgment errors and deviations in experimental common-value auctions. The estimates depend on auction rules, experience and information.|Kagel và Levin (1986) ghi nhận sai số phán đoán và sai lệch trong thí nghiệm đấu giá giá trị chung. Kết quả tùy quy tắc, kinh nghiệm và thông tin.",
      "application": "Separate acquisition valuation from competitive bidding pressure; assess the information implied by winning.|Tách định giá mua lại khỏi áp lực cạnh tranh đặt giá; đánh giá thông tin hàm chứa khi thắng.",
      "criticism": "Private values, different synergies, disclosure and asymmetric signals can change conclusions. Winning alone is not proof of overpayment.|Giá trị riêng, hiệp lực khác nhau, công bố và tín hiệu bất đối xứng có thể đổi kết luận. Chỉ thắng không chứng minh trả quá mức.",
      "publication": "Kagel & Levin (1986), The Winner's Curse and Public Information in Common Value Auctions",
      "url": "https://ideas.repec.org/a/aea/aecrev/v76y1986i5p894-920.html",
      "references": [
        {
          "title": "Charness, Levin & Schmeidler (2019), experimental common-value auctions",
          "url": "https://doi.org/10.1016/j.jet.2018.10.009",
          "type": "Experimental study"
        }
      ],
      "related": [
        "auction-theory",
        "bayesian-games",
        "overconfidence"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "matching",
      "title": "Matching Theory & Deferred Acceptance|Lý thuyết ghép cặp và chấp nhận trì hoãn",
      "author": "David Gale; Lloyd Shapley; Alvin Roth",
      "year": 1962,
      "nobel": 2012,
      "summary": "Stable matching pairs participants with preferences when prices alone cannot organize allocation.|Ghép cặp ổn định kết nối người tham gia có sở thích khi chỉ giá không tổ chức được phân bổ.",
      "mechanism": "In one-to-one matching, unmatched proposers apply to their most preferred remaining acceptable partner. Receivers tentatively keep their preferred proposal and reject others. Repeat until no proposals remain. Stability means individual rationality and no blocking pair who both prefer each other to current assignments. Under standard strict preferences the result is proposer-optimal among stable matchings.|Trong ghép một-một, bên đề xuất chưa ghép nộp cho đối tác chấp nhận được ưa thích nhất còn lại. Bên nhận tạm giữ đề xuất ưa thích và từ chối phần còn. Lặp đến hết. Ổn định nghĩa là hợp lý cá nhân và không cặp chặn cùng thích nhau hơn ghép hiện tại. Với sở thích nghiêm ngặt chuẩn, kết quả tối ưu cho bên đề xuất trong các ghép ổn định.",
      "formula": "Blocking pair (i,j): j ≻ᵢ μ(i) and i ≻ⱼ μ(j)",
      "variables": "A and B both prefer X then Y; X prefers B then A; Y prefers A then B. Both propose to X; X holds B and rejects A; A proposes to Y. Result A–Y, B–X. A prefers X but X prefers B, so no blocking pair exists.|A và B cùng thích X rồi Y; X thích B rồi A; Y thích A rồi B. Cả hai đề xuất X; X giữ B, từ chối A; A đề xuất Y. Kết quả A–Y, B–X. A thích X nhưng X thích B nên không có cặp chặn.",
      "evidence": "Roth's historical research identifies deferred-acceptance-like features in medical residency matching. Applications illustrate stable-market design, not a guarantee of fairness under all criteria.|Nghiên cứu lịch sử Roth nhận diện đặc điểm giống chấp nhận trì hoãn trong ghép bác sĩ nội trú. Ứng dụng minh họa thiết kế thị trường ổn định, không bảo đảm công bằng theo mọi tiêu chí.",
      "application": "Evaluate candidate-role matching, capacity constraints and preferences before implementing allocation rules.|Đánh giá ghép ứng viên–vai trò, sức chứa và sở thích trước khi triển khai quy tắc phân bổ.",
      "criticism": "Couples, ties, complementarities and quotas complicate existence and strategy-proofness. Stability is distinct from maximizing total numerical welfare.|Cặp đôi, đồng hạng, bổ sung và hạn ngạch làm phức tạp tồn tại và chống thao túng. Ổn định khác tối đa tổng phúc lợi số.",
      "publication": "Gale & Shapley (1962), College Admissions and the Stability of Marriage",
      "url": "https://doi.org/10.1080/00029890.1962.11989827",
      "references": [
        {
          "title": "Roth — Nobel biography, medical match",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2012/roth/biographical/",
          "type": "Historical application"
        },
        {
          "title": "Royal Swedish Academy — 2012 prize",
          "url": "https://www.kva.se/en/news/ekonomipriset-2012-2/",
          "type": "Official award"
        }
      ],
      "related": [
        "mechanism-design",
        "incentive-compatibility",
        "nash",
        "labor-search"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "asymmetric-information",
      "title": "Asymmetric Information|Thông tin bất cân xứng",
      "author": "George Akerlof; Michael Spence; Joseph Stiglitz",
      "year": 1970,
      "nobel": 2001,
      "summary": "Different parties possess different payoff-relevant information, changing trade and contractual incentives.|Các bên có thông tin liên quan lợi ích khác nhau, làm đổi giao dịch và động lực hợp đồng.",
      "mechanism": "Hidden characteristics before contracting may create adverse selection; hidden actions after contracting may create moral hazard. Informed agents can signal and uninformed agents can screen. The umbrella concept includes both mechanisms and does not imply every informational gap destroys trade.|Đặc tính ẩn trước hợp đồng có thể tạo lựa chọn bất lợi; hành động ẩn sau hợp đồng có thể tạo rủi ro đạo đức. Bên có thông tin phát tín hiệu, bên thiếu thông tin sàng lọc. Khái niệm bao gồm cả hai cơ chế và không hàm ý mọi chênh thông tin phá hủy giao dịch.",
      "formula": "Bayesian expected payoff E[V|I]=Σ p(θ|I)V(θ)",
      "variables": "Two equally likely asset types are worth 140 and 60, giving pooling value 100 before additional information. A verifiable test identifying the type allows type-specific valuations of 140 and 60. The example ignores test costs, incentives and equilibrium supply changes.|Hai kiểu tài sản đồng xác suất đáng giá 140 và 60, cho giá trị gộp 100 trước thông tin bổ sung. Kiểm định xác minh được kiểu cho định giá riêng 140 và 60. Ví dụ bỏ qua chi phí kiểm định, động lực và đổi cung cân bằng.",
      "evidence": "Insurance studies reviewed in Beyond Testing report mixed evidence across markets; Chiappori and Salanié study coverage and accident data in French auto insurance. Correlation alone does not separate hidden types from hidden actions.|Các nghiên cứu bảo hiểm trong Beyond Testing ghi nhận bằng chứng hỗn hợp giữa thị trường; Chiappori và Salanié nghiên cứu độ bảo hiểm và tai nạn tại Pháp. Chỉ tương quan không tách kiểu ẩn khỏi hành động ẩn.",
      "application": "Map who knows what and when in due diligence, underwriting and executive compensation; estimate the value of verifiable disclosure.|Lập bản đồ ai biết gì và khi nào trong thẩm định, cấp bảo hiểm và thưởng quản lý; ước lượng giá trị công bố xác minh được.",
      "criticism": "Information can be costly, multidimensional and selectively revealed. Private information need not be harmful if contracts or reputation mitigate conflicts.|Thông tin có thể tốn kém, đa chiều và tiết lộ chọn lọc. Thông tin riêng không nhất thiết gây hại nếu hợp đồng hoặc danh tiếng giảm xung đột.",
      "publication": "Nobel historical survey — asymmetric information",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "references": [
        {
          "title": "Chiappori & Salanié (2000), Testing for Asymmetric Information in Insurance Markets",
          "url": "https://doi.org/10.1086/262111",
          "type": "Empirical study"
        },
        {
          "title": "Beyond Testing: Empirical Models of Insurance Markets",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3092551/",
          "type": "Empirical review"
        }
      ],
      "related": [
        "lemons",
        "signaling",
        "screening",
        "moral-hazard",
        "adverse-selection"
      ],
      "cat": "game",
      "sourceType": "secondary",
      "decision": "The Credibility Crisis"
    },
    {
      "id": "signaling",
      "title": "Signaling Theory|Lý thuyết phát tín hiệu",
      "author": "Michael Spence",
      "year": 1973,
      "nobel": 2001,
      "summary": "Informed parties may choose observable actions that communicate hidden characteristics when incentives support credibility.|Bên có thông tin có thể chọn hành động quan sát được để truyền đặc tính ẩn khi động lực hỗ trợ độ tin cậy.",
      "mechanism": "In the basic education signaling model, workers know productivity and firms do not. A separating equilibrium can arise if achieving a credential costs high-productivity workers less and wages support self-selection. Education can simultaneously build human capital; signaling does not imply schooling has no productive value.|Trong mô hình tín hiệu giáo dục cơ sở, lao động biết năng suất còn doanh nghiệp không. Cân bằng tách có thể hình thành nếu chứng chỉ ít tốn kém với người năng suất cao và lương hỗ trợ tự chọn. Giáo dục đồng thời có thể tạo vốn nhân lực; tín hiệu không hàm ý học không có giá trị sản xuất.",
      "formula": "Separating IC: Δw≥c_H and Δw≤c_L, given c_H≤c_L",
      "variables": "Credential wage premium=20; credential cost high type=10 and low type=30. Net signal gain high=10, low=−10. Both choose intended actions; employer beliefs and wage consistency still need verification to establish equilibrium. Complete separating wage benchmark: high productivity=100, low=60, competitive employers pay expected productivity given the credential. If high types obtain the credential at cost 15 and low types at cost 50, separating wages 100 and 60 yield high-type net 85 versus 60 without credential; low types receive 60 without it versus 50 with it. Both IC inequalities hold. With two available credential choices and the stated on-path beliefs this supports separation; it does not exclude pooling under alternative beliefs or imply education is purely a signal.|Phần bù lương chứng chỉ=20; chi phí kiểu cao=10, thấp=30. Lợi ích ròng tín hiệu cao=10, thấp=−10. Hai kiểu chọn đúng dự kiến; vẫn cần kiểm tra niềm tin và lương nhất quán để xác lập cân bằng. Chuẩn lương phân tách đầy đủ: năng suất loại cao=100, loại thấp=60, doanh nghiệp cạnh tranh trả năng suất kỳ vọng theo chứng chỉ. Nếu chi phí chứng chỉ loại cao=15, loại thấp=50, lương phân tách 100 và 60 cho loại cao thu ròng 85 so với 60 không chứng chỉ; loại thấp nhận 60 không chứng chỉ so với 50 khi có. Cả hai bất đẳng thức IC thỏa. Với hai lựa chọn chứng chỉ và niềm tin trên đường cân bằng đã nêu, kết quả hỗ trợ phân tách; không loại gộp nhóm với niềm tin khác hay hàm ý giáo dục chỉ là tín hiệu.",
      "evidence": "Altonji and Pierret examine employer learning using NLSY data and auxiliary assumptions to assess educational signaling. Identification of signaling versus skill formation remains challenging.|Altonji và Pierret xét doanh nghiệp học hỏi bằng NLSY và giả định phụ để đánh giá tín hiệu giáo dục. Nhận dạng tín hiệu so với hình thành kỹ năng vẫn khó.",
      "application": "Evaluate whether disclosures, certifications or financing decisions are credible given the cost to different issuer types.|Đánh giá công bố, chứng chỉ hay quyết định tài trợ có đáng tin theo chi phí đối với các kiểu tổ chức phát hành khác nhau.",
      "criticism": "Signals can be mimicked, employers may learn over time, and multiple pooling or separating equilibria can coexist. Costly does not automatically mean credible.|Tín hiệu có thể bị bắt chước, doanh nghiệp học theo thời gian và nhiều cân bằng gộp hoặc tách có thể cùng tồn tại. Tốn kém không tự động đáng tin.",
      "publication": "Spence (1973), Job Market Signaling",
      "url": "https://doi.org/10.2307/1882010",
      "references": [
        {
          "title": "Altonji & Pierret — Employer Learning and the Signaling Value of Education",
          "url": "https://www.nber.org/papers/w5438",
          "type": "Empirical study"
        }
      ],
      "related": [
        "asymmetric-information",
        "screening",
        "pecking-order",
        "incentive-compatibility"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": "The Credibility Crisis"
    },
    {
      "id": "screening",
      "title": "Screening & Self-Selection|Sàng lọc và tự lựa chọn",
      "author": "Michael Rothschild; Joseph Stiglitz",
      "year": 1976,
      "nobel": 2001,
      "summary": "An uninformed party can offer differentiated contracts so informed agents reveal information through their choices.|Bên thiếu thông tin có thể đưa hợp đồng khác nhau để bên có thông tin tiết lộ qua lựa chọn.",
      "mechanism": "Insurance menus combine premiums and coverage; types with different risks or preferences may sort into different contracts. Incentive constraints require each type to prefer its intended contract; participation requires it to beat the outside option. A feasible menu is not necessarily a competitive equilibrium or profit optimum.|Danh mục bảo hiểm kết hợp phí và mức bảo hiểm; kiểu rủi ro hay sở thích khác có thể tự phân loại. Ràng buộc động lực yêu cầu mỗi kiểu thích hợp đồng dành cho mình; tham gia yêu cầu tốt hơn phương án ngoài. Danh mục khả thi không nhất thiết cân bằng cạnh tranh hay tối ưu lợi nhuận.",
      "formula": "IC_H: U_H(C_H)≥U_H(C_L); IC_L: U_L(C_L)≥U_L(C_H); IRᵢ: Uᵢ(Cᵢ)≥Uᵢ(out)",
      "variables": "Illustrative net utilities: high-risk type values comprehensive/basic at 12/8, low-risk at 3/7; outside=0. High selects comprehensive, low selects basic; both participate. Insurer profits and competing offers are not specified. For two worker types, output requirement q has cost c_L(q)=2q for the less productive type and c_H(q)=q for the more productive type; utility is payment minus cost, outside zero. Menu C_L=(q=2,payment=4), C_H=(q=4,payment=6) gives low-type utilities 0 and −2, high-type utilities 2 and 2. Low IR and high IC bind; high type must be assigned its intended contract when indifferent, or a small bonus can make choice strict. This illustrates information rent of 2 under the specified menu, not optimality.|Lợi ích ròng minh họa: kiểu rủi ro cao định giá toàn diện/cơ bản 12/8, kiểu thấp 3/7; ngoài=0. Cao chọn toàn diện, thấp chọn cơ bản; cả hai tham gia. Chưa xác định lợi nhuận bảo hiểm và đề nghị cạnh tranh. Với hai loại lao động, yêu cầu sản lượng q có chi phí c_L(q)=2q cho loại năng suất thấp và c_H(q)=q cho loại cao; tiện ích bằng tiền trả trừ chi phí, phương án ngoài bằng 0. Thực đơn C_L=(q=2, tiền trả=4), C_H=(q=4, tiền trả=6) cho loại thấp tiện ích 0 và −2, loại cao 2 và 2. IR loại thấp và IC loại cao chặt; cần quy tắc chọn hợp đồng dự định khi loại cao bàng quan, hoặc thưởng nhỏ để ưu tiên nghiêm ngặt. Ví dụ minh họa địa tô thông tin 2 dưới thực đơn đã cho, không khẳng định tối ưu.",
      "evidence": "Rothschild–Stiglitz derive competitive insurance outcomes under private risk information. Later research studies equilibrium existence and empirically tests coverage-risk association, with mixed results.|Rothschild–Stiglitz suy ra kết quả bảo hiểm cạnh tranh dưới thông tin rủi ro riêng. Nghiên cứu sau xét tồn tại cân bằng và kiểm định liên hệ độ bảo hiểm–rủi ro với kết quả hỗn hợp.",
      "application": "Design differentiated financing terms and evaluate self-selection, profitability and legal constraints.|Thiết kế điều kiện tài trợ khác nhau và đánh giá tự chọn, lợi nhuận, ràng buộc pháp lý.",
      "criticism": "Multidimensional risk, preferences, exclusivity and competitive entry complicate menus. Screening may distort allocations and need not reveal types perfectly.|Rủi ro đa chiều, sở thích, độc quyền hợp đồng và gia nhập cạnh tranh làm phức tạp danh mục. Sàng lọc có thể làm méo phân bổ và không tiết lộ kiểu hoàn hảo.",
      "publication": "Rothschild & Stiglitz (1976), Equilibrium in Competitive Insurance Markets",
      "url": "https://doi.org/10.2307/1885326",
      "references": [
        {
          "title": "Chiappori & Salanié (2000), Testing for Asymmetric Information in Insurance Markets",
          "url": "https://doi.org/10.1086/262111",
          "type": "Empirical study"
        },
        {
          "title": "Beyond Testing: Empirical Models of Insurance Markets",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3092551/",
          "type": "Empirical review"
        }
      ],
      "related": [
        "asymmetric-information",
        "signaling",
        "adverse-selection",
        "incentive-compatibility"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": "The Credibility Crisis"
    },
    {
      "id": "moral-hazard",
      "title": "Moral Hazard|Rủi ro đạo đức",
      "author": "Bengt Holmström; insurance and agency researchers",
      "year": 1979,
      "nobel": 2016,
      "summary": "Hidden or imperfectly contractible actions may change after a contract shifts risks or rewards.|Hành động ẩn hoặc khó ghi hợp đồng có thể đổi sau khi hợp đồng chuyển rủi ro hay phần thưởng.",
      "mechanism": "Insurance can lower the marginal cost of an insured action; delegated managers may choose effort that is costly personally but valuable to owners. Contracts use observable outcomes or signals to balance incentives and risk sharing. Moral hazard is an economic mechanism, not an allegation of dishonesty.|Bảo hiểm có thể giảm chi phí cận biên hành động được bảo hiểm; quản lý ủy quyền có thể chọn nỗ lực tốn kém cá nhân nhưng có giá trị cho chủ. Hợp đồng dùng kết quả hay tín hiệu quan sát được để cân bằng động lực và chia sẻ rủi ro. Rủi ro đạo đức là cơ chế kinh tế, không cáo buộc gian dối.",
      "formula": "Risk-neutral effort IC: (p_H−p_L)b≥c_H−c_L",
      "variables": "If high effort raises success probability from .4 to .7 and costs 9 extra, success bonus must be at least 9/.3=30 for weak incentive compatibility. A bonus of 40 yields incremental expected utility 12−9=3. Ignore base pay and risk aversion. In a separate risk-neutral insurance illustration, prevention costing 10 reduces loss probability from .20 to .05 on a loss of 100. Without insurance expected loss saving is 15, so prevention is privately worthwhile. With full coverage, fixed premium and no effect on future contracts, private insured-loss saving is zero, so costly prevention is not privately worthwhile. This assumes the action cannot be contracted on; deductibles, monitoring and future premiums may alter incentives. Increased utilization may also reflect valuable care rather than pure waste.|Nếu nỗ lực cao tăng xác suất thành công từ 0,4 lên 0,7 và tốn thêm 9, thưởng thành công tối thiểu 9/0,3=30 để tương thích yếu. Thưởng 40 cho lợi ích tăng kỳ vọng 12−9=3. Bỏ qua lương cơ bản và ngại rủi ro. Ví dụ bảo hiểm trung lập rủi ro riêng: phòng ngừa tốn 10 giảm xác suất tổn thất từ 0,20 xuống 0,05 trên tổn thất 100. Không bảo hiểm, tiết kiệm tổn thất kỳ vọng là 15 nên phòng ngừa có lợi riêng. Bảo hiểm toàn phần, phí cố định và không ảnh hưởng hợp đồng tương lai khiến tiết kiệm tổn thất được bảo hiểm của cá nhân bằng 0, nên phòng ngừa tốn phí không có lợi riêng. Giả định không thể ghi hành động vào hợp đồng; khấu trừ, giám sát và phí tương lai có thể đổi động cơ. Tăng sử dụng cũng có thể phản ánh chăm sóc có giá trị thay vì lãng phí.",
      "evidence": "Einav and Finkelstein review randomized and quasi-experimental evidence on insurance coverage and health spending. Spending responses do not necessarily imply fraudulent or socially wasteful care.|Einav và Finkelstein tổng quan bằng chứng ngẫu nhiên và bán thực nghiệm về bảo hiểm và chi y tế. Phản ứng chi không nhất thiết là gian lận hay chăm sóc lãng phí xã hội.",
      "application": "Assess retention, deductibles, performance pay and monitoring; distinguish changes in behavior from selection before contracting.|Đánh giá phần rủi ro giữ lại, khấu trừ, thưởng hiệu suất và giám sát; phân biệt đổi hành vi với chọn lọc trước hợp đồng.",
      "criticism": "Risk aversion, measurement noise, multitasking and limited liability constrain incentives. Welfare effects require more than observing higher use. Diagnostic: equality in the incentive constraint makes high and low effort equally attractive; it does not guarantee high effort. Check participation, enforceability and whether the performance measure rewards the intended behavior.|Ngại rủi ro, nhiễu đo, đa nhiệm và trách nhiệm hữu hạn hạn chế động lực. Tác động phúc lợi cần hơn quan sát sử dụng tăng. Chẩn đoán: dấu bằng trong ràng buộc động lực làm nỗ lực cao và thấp hấp dẫn như nhau; không bảo đảm nỗ lực cao. Kiểm tra tham gia, khả năng thực thi và thước đo hiệu suất có thưởng đúng hành vi mong muốn không.",
      "publication": "Holmström (1979), Moral Hazard and Observability",
      "url": "https://ideas.repec.org/a/rje/bellje/v10y1979ispringp74-91.html",
      "references": [
        {
          "title": "Einav & Finkelstein — Moral Hazard in Health Insurance",
          "url": "https://www.nber.org/papers/w24055",
          "type": "Empirical review"
        }
      ],
      "related": [
        "agency",
        "principal-agent",
        "adverse-selection",
        "contract-theory"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "adverse-selection",
      "title": "Adverse Selection|Lựa chọn bất lợi",
      "author": "George Akerlof; Michael Rothschild; Joseph Stiglitz",
      "year": 1976,
      "nobel": 2001,
      "summary": "Hidden characteristics can lead contract terms to attract a systematically different pool of participants.|Đặc tính ẩn có thể khiến điều kiện hợp đồng thu hút nhóm người tham gia khác có hệ thống.",
      "mechanism": "A common premium reflects the expected loss of those who enroll, not necessarily the whole population. Lower-risk participants may exit when the premium is high, increasing the remaining pool's expected loss. This differs from moral hazard, where coverage changes actions or utilization after contracting.|Phí chung phản ánh tổn thất kỳ vọng của người tham gia, không nhất thiết toàn dân. Người rủi ro thấp có thể rời khi phí cao, tăng tổn thất kỳ vọng của nhóm còn lại. Khác rủi ro đạo đức, nơi bảo hiểm đổi hành động hay sử dụng sau hợp đồng.",
      "formula": "Fair pooled premium=Σ wᵢ pᵢ Lᵢ, ignoring loading",
      "variables": "Equal groups have expected claim costs 20 and 80, so pooled actuarial premium=50. If the low-cost group exits entirely, remaining expected claim cost=80. Exit is assumed; actual willingness to pay also depends on risk aversion and alternatives. For an illustrative insurance pool of 50 low-risk and 50 high-risk people with expected losses 20 and 80, if only 10 low-risk and all 50 high-risk people enroll, the actuarially fair premium rises from 50 to (10×20+50×80)/60=70. This enrollment composition is assumed, not derived from preferences. A stable pooling equilibrium must satisfy both break-even pricing and participation decisions; the direction of selection can change when risk and willingness to insure are correlated differently.|Hai nhóm bằng nhau có chi phí bồi thường kỳ vọng 20 và 80 nên phí gộp=50. Nếu nhóm thấp rời hoàn toàn, chi phí kỳ vọng còn=80. Rời là giả định; mức sẵn trả thực còn phụ thuộc ngại rủi ro và phương án khác. Với nhóm bảo hiểm minh họa gồm 50 người rủi ro thấp và 50 cao có tổn thất kỳ vọng 20 và 80, nếu chỉ 10 người thấp và toàn bộ 50 người cao tham gia, phí hòa vốn theo xác suất tăng từ 50 lên (10×20+50×80)/60=70. Thành phần tham gia là giả định, chưa suy từ sở thích. Cân bằng gộp ổn định phải thỏa cả định giá hòa vốn và quyết định tham gia; chiều chọn lọc có thể đổi nếu rủi ro và mức sẵn lòng bảo hiểm tương quan khác.",
      "evidence": "Chiappori–Salanié and later insurance research report heterogeneous evidence; positive coverage-risk association may arise from selection, moral hazard or both, while offsetting preference heterogeneity can mask selection.|Chiappori–Salanié và nghiên cứu sau ghi nhận bằng chứng khác nhau; liên hệ dương bảo hiểm–rủi ro có thể do chọn lọc, rủi ro đạo đức hoặc cả hai, trong khi khác biệt sở thích có thể che chọn lọc.",
      "application": "Stress-test participation, pricing and loss ratios as the borrower or insured pool changes.|Kiểm tra tham gia, định giá và tỷ lệ tổn thất khi nhóm vay hay bảo hiểm đổi.",
      "criticism": "Risk adjustment, subsidies, mandates, screening and market competition change sorting. A high premium alone does not establish adverse selection. Diagnostic: the slider treats low-risk enrollment as an input and high-risk enrollment as fixed; rising fair premiums are a composition effect, not a solved market equilibrium. Administrative costs and individual willingness to pay are omitted.|Điều chỉnh rủi ro, trợ cấp, bắt buộc tham gia, sàng lọc và cạnh tranh đổi phân loại. Chỉ phí cao không xác lập lựa chọn bất lợi. Chẩn đoán: thanh điều chỉnh coi tỷ lệ nhóm rủi ro thấp tham gia là đầu vào và nhóm cao cố định; phí thuần tăng là hiệu ứng thành phần, không phải cân bằng thị trường đã giải. Bỏ qua chi phí quản lý và mức sẵn lòng trả cá nhân.",
      "publication": "Rothschild & Stiglitz (1976), Equilibrium in Competitive Insurance Markets",
      "url": "https://doi.org/10.2307/1885326",
      "references": [
        {
          "title": "Chiappori & Salanié (2000), Testing for Asymmetric Information in Insurance Markets",
          "url": "https://doi.org/10.1086/262111",
          "type": "Empirical study"
        },
        {
          "title": "Beyond Testing: Empirical Models of Insurance Markets",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3092551/",
          "type": "Empirical review"
        }
      ],
      "related": [
        "lemons",
        "screening",
        "moral-hazard",
        "credit-rationing"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": "The Confidence Run"
    },
    {
      "id": "principal-agent",
      "title": "Principal–Agent Model|Mô hình người ủy quyền–người đại diện",
      "author": "Bengt Holmström; principal–agent researchers",
      "year": 1979,
      "nobel": 2016,
      "summary": "An optimal contract balances the principal's objective against the agent's incentives, participation and risk exposure.|Hợp đồng tối ưu cân bằng mục tiêu bên ủy quyền với động lực, tham gia và phơi nhiễm rủi ro của đại diện.",
      "mechanism": "Unlike the corporate agency-cost accounting in the finance article, this model specifies preferences, hidden effort and a contract contingent on observable output. A risk-neutral principal chooses compensation subject to incentive and participation constraints; a risk-averse agent may demand compensation for noisy performance pay.|Khác bài tài chính về tổng chi phí đại diện, mô hình này xác định sở thích, nỗ lực ẩn và hợp đồng theo sản lượng quan sát. Bên ủy quyền trung lập rủi ro chọn lương theo ràng buộc động lực và tham gia; đại diện ngại rủi ro có thể yêu cầu bù đắp thưởng nhiễu.",
      "formula": "max E[Y−w(Y)]; IC: e∈argmax E[u(w(Y))|e]−c(e); IR≥outside utility",
      "variables": "Risk-neutral worker, high success .8, low .5, high effort extra cost 6, bonus 25, no base pay. Net expected high bonus less cost=14, low=12.5; high effort preferred. If outside utility=15, participation fails even though IC holds. Extend the existing example with nonnegative base salary a and success bonus b. High-effort IC is .3b≥6, while high-effort IR is a+.8b−6≥15. At b=20 and a=5, both bind; high effort and low effort each give utility 15. A strict effort incentive can use b=21 and a=4.2, yielding high utility 15 and low utility 14.7. Expected high-effort pay is 21 in both contracts; whether inducing effort is profitable depends on the principal's incremental output benefit.|Lao động trung lập rủi ro, xác suất thành công cao 0,8, thấp 0,5, nỗ lực cao thêm chi phí 6, thưởng 25, không lương cơ bản. Lợi ích cao ròng=14, thấp=12,5; thích nỗ lực cao. Nếu phương án ngoài=15, không tham gia dù IC đạt. Mở rộng ví dụ với lương cơ bản không âm a và thưởng thành công b. IC nỗ lực cao là 0,3b≥6, còn IR nỗ lực cao là a+0,8b−6≥15. Tại b=20 và a=5, cả hai chặt; nỗ lực cao và thấp đều cho tiện ích 15. Muốn khuyến khích nghiêm ngặt có thể dùng b=21 và a=4,2, cho tiện ích cao 15 và thấp 14,7. Chi trả kỳ vọng khi nỗ lực cao bằng 21 ở cả hai; tạo động lực có sinh lợi hay không phụ thuộc lợi ích sản lượng tăng thêm của bên ủy quyền.",
      "evidence": "Holmström's observability analysis explains the value of informative performance measures under model assumptions. Insurance evidence helps illustrate incentive responses, but wage and effort parameters must be estimated separately for employment contracts.|Phân tích khả năng quan sát Holmström giải thích giá trị thước đo hiệu suất có thông tin dưới giả định mô hình. Bằng chứng bảo hiểm minh họa phản ứng động lực, nhưng tham số lương và nỗ lực cần ước lượng riêng cho hợp đồng lao động.",
      "application": "Compare compensation structures using both incentive and participation constraints and the quality of performance metrics.|So cơ cấu thưởng theo cả ràng buộc động lực, tham gia và chất lượng chỉ tiêu hiệu suất.",
      "criticism": "Limited liability, multiple tasks, bargaining power, intrinsic motivation and imperfect enforcement can change optimal contracts.|Trách nhiệm hữu hạn, đa nhiệm, quyền thương lượng, động lực nội tại và thực thi không hoàn hảo có thể đổi hợp đồng tối ưu.",
      "publication": "Holmström (1979), Moral Hazard and Observability",
      "url": "https://ideas.repec.org/a/rje/bellje/v10y1979ispringp74-91.html",
      "references": [
        {
          "title": "Nobel 2016 — contract theory press release",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2016/press-release/",
          "type": "Official context"
        }
      ],
      "related": [
        "agency",
        "moral-hazard",
        "contract-theory",
        "incentive-compatibility"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": "The VitaLeaf Acquisition"
    },
    {
      "id": "contract-theory",
      "title": "Contract Theory|Lý thuyết hợp đồng",
      "author": "Bengt Holmström; Oliver Hart",
      "year": 1979,
      "nobel": 2016,
      "summary": "Contract theory studies how agreements allocate risk, incentives, information and decision rights.|Lý thuyết hợp đồng nghiên cứu cách thỏa thuận phân bổ rủi ro, động lực, thông tin và quyền quyết định.",
      "mechanism": "Complete-contract benchmarks specify enforceable outcomes for relevant contingencies; hidden action and hidden information introduce incentive constraints. Incomplete contracts leave some contingencies or choices unspecified or unverifiable, making residual control and renegotiation important. The field integrates these mechanisms rather than offering one universal compensation rule.|Chuẩn hợp đồng đầy đủ xác định kết quả thực thi theo tình huống liên quan; hành động và thông tin ẩn đưa ràng buộc động lực. Hợp đồng không đầy đủ để một số tình huống hay lựa chọn chưa xác định hoặc không xác minh được, khiến quyền kiểm soát còn lại và đàm phán lại quan trọng. Lĩnh vực kết hợp cơ chế thay vì một quy tắc lương phổ quát.",
      "formula": "Illustrative risk sharing with CARA-normal pay: certainty equivalent=a+bE[Y]−γb²Var(Y)/2−effort cost",
      "variables": "Fixed pay a=10, output mean=100, variance=400, incentive share b=.2, risk aversion γ=.1 and effort cost=3: certainty equivalent=10+20−.8−3=26.2. This assumes normal output and CARA utility, conditional on effort; it is not the optimal b without solving the effort and principal problems. In a separate linear-quadratic illustration, output Y=e+noise with normal mean-zero noise variance σ², effort cost e²/2, CARA agent risk aversion γ, linear compensation a+bY and risk-neutral principal. Agent chooses e=b for b≥0; with unrestricted fixed transfer and binding participation, principal maximizes b−b²/2−γb²σ²/2 minus outside utility. The interior share is b*=1/(1+γσ²). With γ=.1 and σ²=4, b*≈.7143. Greater noise lowers the optimal incentive slope here; limited liability and other effort technologies can change the conclusion.|Lương cố định a=10, sản lượng trung bình=100, phương sai=400, tỷ lệ thưởng b=0,2, ngại rủi ro γ=0,1 và chi phí nỗ lực=3: tương đương chắc chắn=10+20−0,8−3=26,2. Giả định sản lượng chuẩn và lợi ích CARA, có điều kiện theo nỗ lực; chưa tối ưu b nếu chưa giải bài toán nỗ lực và chủ. Trong ví dụ tuyến tính–bậc hai riêng, sản lượng Y=e+nhiễu với nhiễu chuẩn trung bình 0 phương sai σ², chi phí nỗ lực e²/2, tác nhân CARA có mức ngại rủi ro γ, lương a+bY và bên ủy quyền trung lập rủi ro. Tác nhân chọn e=b khi b≥0; với chuyển khoản cố định không hạn chế và tham gia chặt, bên ủy quyền tối đa b−b²/2−γb²σ²/2 trừ tiện ích ngoài. Tỷ lệ nội điểm là b*=1/(1+γσ²). Với γ=0,1 và σ²=4, b*≈0,7143. Nhiễu lớn làm giảm độ dốc khuyến khích tối ưu ở đây; trách nhiệm hữu hạn và công nghệ nỗ lực khác có thể đổi kết luận.",
      "evidence": "The 2016 Nobel materials distinguish Holmström's incentive-contract research and Hart's incomplete-contract research. Both are theoretical foundations with applications requiring institutional and empirical evaluation.|Tài liệu Nobel 2016 phân biệt nghiên cứu hợp đồng động lực Holmström và hợp đồng không đầy đủ Hart. Cả hai là nền tảng lý thuyết có ứng dụng cần đánh giá thể chế và thực nghiệm.",
      "application": "Assess risk allocation, measurable targets, renegotiation clauses and control rights in supplier or employment contracts.|Đánh giá phân bổ rủi ro, mục tiêu đo được, điều khoản đàm phán lại và quyền kiểm soát trong hợp đồng cung ứng hay lao động.",
      "criticism": "Legal enforceability, fairness, repeated relationships and unforeseen contingencies constrain model implementation. A high-powered incentive is not universally best.|Khả năng thực thi pháp lý, công bằng, quan hệ lặp và tình huống không dự kiến hạn chế triển khai. Động lực mạnh không luôn tốt nhất.",
      "publication": "Nobel Prize 2016 — Contract Theory",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2016/press-release/",
      "references": [
        {
          "title": "Holmström (1979), Moral Hazard and Observability",
          "url": "https://ideas.repec.org/a/rje/bellje/v10y1979ispringp74-91.html",
          "type": "Original research"
        },
        {
          "title": "Hart & Moore (1990), Property Rights and the Nature of the Firm",
          "url": "https://doi.org/10.1086/261729",
          "type": "Original research"
        }
      ],
      "related": [
        "principal-agent",
        "incomplete-contracts",
        "agency",
        "mechanism-design"
      ],
      "cat": "game",
      "sourceType": "secondary",
      "decision": ""
    },
    {
      "id": "incomplete-contracts",
      "title": "Incomplete Contracts & Residual Control|Hợp đồng không đầy đủ và quyền kiểm soát còn lại",
      "author": "Oliver Hart; Sanford Grossman; John Moore",
      "year": 1990,
      "nobel": 2016,
      "summary": "Ownership allocates control rights over decisions not settled by enforceable contracts, influencing investment incentives.|Sở hữu phân bổ quyền kiểm soát quyết định chưa được hợp đồng thực thi xác định, ảnh hưởng động lực đầu tư.",
      "mechanism": "When future contingencies or investments cannot be fully contracted on, parties may renegotiate once investments are sunk. Ownership changes outside options and the division of ex post surplus. Anticipating that division affects noncontractible ex ante investment; integration may strengthen one party's incentives while weakening the other's.|Khi tình huống hoặc đầu tư tương lai không ghi hợp đồng đầy đủ, các bên có thể đàm phán lại khi đầu tư đã chìm. Sở hữu đổi phương án ngoài và chia thặng dư sau đó. Dự kiến cách chia ảnh hưởng đầu tư trước không ghi được hợp đồng; tích hợp có thể tăng động lực bên này nhưng giảm bên kia.",
      "formula": "Illustration: private investment benefit=share of incremental surplus−investment cost",
      "variables": "A noncontractible investment creates additional joint surplus 30 at private cost 20. With investor receiving half incremental surplus, private net=−5; at 80% share, net=4. Joint net surplus=10 in both. Shares are hypothetical and could change other parties' incentives.|Đầu tư không ghi hợp đồng tạo thặng dư chung thêm 30 với chi phí riêng 20. Nhà đầu tư nhận nửa cho ròng −5; nhận 80% cho ròng 4. Thặng dư chung ròng=10 cả hai. Tỷ lệ giả định và có thể đổi động lực bên khác.",
      "evidence": "Hart–Moore formalize property-rights theory; the 2016 award materials discuss its contribution to ownership and firm boundaries. Empirical assessment requires controlling for endogenous organizational choices.|Hart–Moore hình thức hóa lý thuyết quyền tài sản; tài liệu giải 2016 bàn đóng góp về sở hữu và ranh giới doanh nghiệp. Đánh giá thực nghiệm cần kiểm soát lựa chọn tổ chức nội sinh.",
      "application": "Evaluate make-or-buy, acquisitions and joint ventures in terms of asset control and investment incentives, not only transaction prices.|Đánh giá tự làm hay mua, mua lại và liên doanh theo kiểm soát tài sản và động lực đầu tư, không chỉ giá giao dịch.",
      "criticism": "Renegotiation institutions, reputations, human capital and legal rights change outside options. Integration can introduce new agency costs.|Thể chế đàm phán lại, danh tiếng, vốn nhân lực và quyền pháp lý đổi phương án ngoài. Tích hợp có thể tạo chi phí đại diện mới.",
      "publication": "Hart & Moore (1990), Property Rights and the Nature of the Firm",
      "url": "https://doi.org/10.1086/261729",
      "references": [
        {
          "title": "Nobel 2016 contract theory press release",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2016/press-release/",
          "type": "Official context"
        }
      ],
      "related": [
        "coase",
        "contract-theory",
        "nash-bargaining",
        "agency"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "incentive-compatibility",
      "title": "Incentive Compatibility & Revelation Principle|Tương thích động lực và nguyên lý tiết lộ",
      "author": "Leonid Hurwicz; Roger Myerson",
      "year": 1981,
      "nobel": 2007,
      "summary": "An incentive-compatible rule makes intended reporting or behavior optimal under a specified equilibrium and information structure.|Quy tắc tương thích động lực làm báo cáo hoặc hành vi dự kiến tối ưu dưới cấu trúc thông tin và cân bằng xác định.",
      "mechanism": "Dominant-strategy IC requires truthful reporting for every other report; Bayesian IC requires truthfulness in conditional expected utility given others' equilibrium behavior. Participation is a separate constraint. The revelation principle links outcomes implementable in an equilibrium to a direct truthful mechanism under corresponding assumptions, not to every practical communication system.|IC chiến lược trội yêu cầu khai thật với mọi báo cáo khác; IC Bayes yêu cầu khai thật theo lợi ích kỳ vọng có điều kiện khi bên khác chơi cân bằng. Tham gia là ràng buộc riêng. Nguyên lý tiết lộ nối kết quả triển khai được trong cân bằng với cơ chế trực tiếp khai thật dưới giả định tương ứng, không phải mọi hệ truyền thông thực tế.",
      "formula": "DSIC: Uᵢ(θᵢ,θᵢ,θ₋ᵢ)≥Uᵢ(θᵢ,tᵢ,θ₋ᵢ); BIC takes conditional expectation over θ₋ᵢ",
      "variables": "An agent gets net utility 8 from truthful reporting, 6 from misreport A and 9 from misreport B. IC fails because deviation B improves utility by 1. Raising truthful utility to 9 makes these three options weakly compatible, but does not establish IC over untested reports or types. A two-state illustration distinguishes DSIC from BIC: an agent's truthful utility is 5 in either rival-type state; a false report gives 8 in state A and 0 in state B. If conditional probabilities are .5 and .5, expected misreport utility=4<5, so truth beats this deviation in expectation, but fails the dominant-strategy test in A. Full BIC requires checking all own types and all possible reports, not just this one deviation.|Chủ thể có lợi ích ròng 8 khi khai thật, 6 khi khai sai A và 9 khi khai sai B. IC thất bại vì B tăng 1. Tăng lợi ích khai thật lên 9 làm ba phương án tương thích yếu, nhưng không xác lập IC với báo cáo hoặc kiểu chưa kiểm tra. Ví dụ hai trạng thái phân biệt DSIC và BIC: tiện ích báo thật bằng 5 ở cả hai trạng thái loại đối thủ; báo sai cho 8 ở A và 0 ở B. Nếu xác suất có điều kiện bằng 0,5 và 0,5, tiện ích báo sai kỳ vọng=4 nhỏ hơn 5, nên báo thật thắng sai lệch này theo kỳ vọng nhưng không đạt kiểm tra chiến lược trội tại A. BIC đầy đủ đòi kiểm mọi loại riêng và mọi báo cáo khả thi, không chỉ sai lệch này.",
      "evidence": "Myerson's 1981 auction-design paper uses incentive constraints; his Nobel biography explains extensions to incomplete information and moral hazard. These formal results are not evidence that agents always report truthfully in the field.|Bài thiết kế đấu giá Myerson 1981 dùng ràng buộc động lực; tiểu sử Nobel giải thích mở rộng sang thông tin không đầy đủ và rủi ro đạo đức. Kết quả hình thức không phải bằng chứng chủ thể luôn khai thật thực địa.",
      "application": "Audit procurement, compensation and reporting rules for profitable deviations and separate participation checks.|Rà quy tắc mua sắm, thưởng và báo cáo tìm sai lệch có lợi và kiểm tra tham gia riêng.",
      "criticism": "Collusion, bounded rationality, unmodeled types and costly communication can defeat a mechanism's intended incentives. The revelation principle depends on equilibrium and commitment assumptions.|Thông đồng, lý tính giới hạn, kiểu chưa mô hình hóa và truyền thông tốn kém có thể phá động lực. Nguyên lý tiết lộ phụ thuộc giả định cân bằng và cam kết.",
      "publication": "Myerson (1981), Optimal Auction Design",
      "url": "https://doi.org/10.1287/moor.6.1.58",
      "references": [
        {
          "title": "Myerson — Nobel biography",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2007/myerson/biographical/",
          "type": "Research history"
        }
      ],
      "related": [
        "mechanism-design",
        "bayesian-games",
        "screening",
        "principal-agent"
      ],
      "cat": "game",
      "sourceType": "original",
      "decision": ""
    },
    {
      "id": "absolute-advantage",
      "title": "Absolute Advantage|Lợi thế tuyệt đối",
      "author": "Adam Smith",
      "year": 1776,
      "nobel": null,
      "summary": "An economy has a productivity advantage in a good if it uses fewer comparable resources per unit than another economy.|Nền kinh tế có lợi thế năng suất ở một hàng nếu dùng ít nguồn lực tương đương hơn cho mỗi đơn vị.",
      "mechanism": "Compare physical output per input or unit input requirements, holding quality and measurement conventions consistent. In a one-factor Ricardian model, absolute advantage depends on labor hours per unit while comparative advantage depends on relative hours across goods. Wages and exchange rates can reverse monetary cost rankings.|So sản lượng vật chất trên đầu vào hoặc yêu cầu đầu vào đơn vị, giữ chất lượng và quy ước đo nhất quán. Trong mô hình Ricardo một nhân tố, lợi thế tuyệt đối phụ thuộc giờ lao động mỗi đơn vị còn lợi thế so sánh phụ thuộc giờ tương đối giữa hàng. Lương và tỷ giá có thể đảo thứ hạng chi phí tiền.",
      "formula": "Productivity=1/a; absolute advantage in X if a_AX<a_BX",
      "variables": "A needs 2 hours per X and 4 per Y; B needs 6 per X and 8 per Y. A has absolute advantage in both. Opportunity cost of X is .5 Y in A and .75 Y in B, so A has comparative advantage in X and B in Y. At equal hourly wages, A has lower labor unit costs in both; this wage assumption is not needed for the physical comparison.|A cần 2 giờ mỗi X và 4 mỗi Y; B cần 6 mỗi X và 8 mỗi Y. A có lợi thế tuyệt đối cả hai. Chi phí cơ hội X là 0,5 Y ở A và 0,75 Y ở B, nên A có lợi thế so sánh X và B ở Y. Với lương giờ bằng nhau A có chi phí lao động đơn vị thấp hơn cả hai; giả định lương không cần cho so sánh vật chất.",
      "evidence": "OpenStax illustrates the distinction using a two-good labor model; observed productivity differences motivate testing relative costs, but productivity alone does not identify bilateral trade flows.|OpenStax minh họa khác biệt bằng mô hình lao động hai hàng; chênh năng suất quan sát thúc đẩy kiểm định chi phí tương đối, nhưng chỉ năng suất không nhận dạng dòng thương mại song phương.",
      "application": "Compare plant productivity and landed unit cost separately when evaluating sourcing or foreign production.|So năng suất nhà máy và chi phí đơn vị đến nơi riêng khi đánh giá nguồn cung hay sản xuất nước ngoài.",
      "criticism": "Labor quality, capital inputs, transport, exchange rates and scale affect comparisons. Absolute advantage does not determine all trade specialization. Diagnostic: a country can use fewer hours for both goods but still import one. Compare opportunity costs in the same units before inferring comparative advantage; equal opportunity costs eliminate the strict Ricardian specialization gain in this two-good benchmark.|Chất lượng lao động, vốn, vận tải, tỷ giá và quy mô tác động so sánh. Lợi thế tuyệt đối không quyết định mọi chuyên môn hóa. Chẩn đoán: một nước có thể dùng ít giờ hơn cho cả hai hàng nhưng vẫn nhập một hàng. So chi phí cơ hội cùng đơn vị trước khi suy lợi thế so sánh; chi phí cơ hội bằng nhau loại lợi ích chuyên môn hóa Ricardian nghiêm ngặt trong chuẩn hai hàng.",
      "publication": "Smith, Wealth of Nations — Book IV, chapter II (context); OpenStax teaching reference",
      "url": "https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage",
      "sourceType": "secondary",
      "references": [
        {
          "title": "WTO — Comparative Advantage",
          "url": "https://www.wto.org/english/res_e/reser_e/cadv_e.htm",
          "type": "Teaching and historical context"
        }
      ],
      "related": [
        "comparative",
        "classical",
        "opportunity-cost"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "heckscher-ohlin",
      "title": "Heckscher–Ohlin Theory|Lý thuyết Heckscher–Ohlin",
      "author": "Eli Heckscher; Bertil Ohlin",
      "year": 1933,
      "nobel": 1977,
      "summary": "Under standard two-country assumptions, relative factor abundance shapes comparative advantage in goods using that factor intensively.|Dưới giả định hai nước chuẩn, mức dồi dào nhân tố tương đối định hình lợi thế so sánh ở hàng dùng nhân tố đó nhiều.",
      "mechanism": "Assume two goods, two factors, identical constant-returns technologies, competitive markets, no factor-intensity reversal and comparable homothetic preferences. A relatively capital-abundant country tends to export the capital-intensive good when trade opens. Physical abundance compares K/L, not absolute capital stocks.|Giả định hai hàng, hai nhân tố, công nghệ giống lợi suất không đổi, cạnh tranh, không đảo cường độ nhân tố và sở thích đồng dạng tương đương. Nước tương đối dồi dào vốn có xu hướng xuất hàng thâm dụng vốn khi mở thương mại. Dồi dào vật chất so K/L chứ không chỉ lượng vốn.",
      "formula": "Capital abundance: K_A/L_A>K_B/L_B; capital-intensive X: a_KX/a_LX>a_KY/a_LY",
      "variables": "A has K=120,L=60 (K/L=2); B has K=90,L=90 (K/L=1). X uses K/L=3 and Y uses K/L=.5 at the relevant common factor prices. The benchmark predicts A exports X and B exports Y, subject to the full assumptions.|A có K=120,L=60 (K/L=2); B có K=90,L=90 (K/L=1). X dùng K/L=3 và Y dùng K/L=0,5 tại giá nhân tố chung liên quan. Chuẩn dự đoán A xuất X và B xuất Y dưới đầy đủ giả định.",
      "evidence": "Estevadeordal and Taylor's historical trade test discusses why measured factor content often fell short of simple factor-abundance predictions (missing trade). Tests using historical Japanese opening provide another identification approach. These studies do not imply one universal fit.|Kiểm định thương mại lịch sử Estevadeordal và Taylor bàn vì sao hàm lượng nhân tố đo được thường thấp hơn dự đoán dồi dào nhân tố đơn giản. Kiểm định mở cửa lịch sử Nhật dùng cách nhận dạng khác. Không hàm ý một độ khớp phổ quát.",
      "application": "Evaluate labor-intensive versus capital-intensive sector exposure when resource supply or trade barriers change.|Đánh giá phơi nhiễm ngành thâm dụng lao động so với vốn khi cung nguồn lực hay rào cản thương mại đổi.",
      "criticism": "Different technology, nontraded goods, trade costs, global supply chains and demand heterogeneity can overturn simple predictions.|Công nghệ khác, hàng không giao dịch, chi phí thương mại, chuỗi cung ứng toàn cầu và cầu khác nhau có thể đảo dự đoán.",
      "publication": "Ohlin (1933), Interregional and International Trade — review of factor-proportions models",
      "url": "https://academic.oup.com/mit-press-scholarship-online/book/20081",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Testing Trade Theory in Ohlin's Time",
          "url": "https://www.nber.org/papers/w8842",
          "type": "Historical empirical study"
        },
        {
          "title": "Testing the General Validity of the Heckscher–Ohlin Theorem",
          "url": "https://www.aeaweb.org/articles?id=10.1257%2Fmic.20130126",
          "type": "Historical empirical test"
        }
      ],
      "related": [
        "comparative",
        "stolper-samuelson",
        "rybczynski"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "stolper-samuelson",
      "title": "Stolper–Samuelson Theorem|Định lý Stolper–Samuelson",
      "author": "Wolfgang Stolper; Paul Samuelson",
      "year": 1941,
      "nobel": 1970,
      "summary": "In a diversified competitive two-good two-factor model, a rise in a good's relative price increases the real reward of its intensive factor and reduces the other's.|Trong mô hình cạnh tranh hai hàng hai nhân tố còn đa dạng sản xuất, giá tương đối một hàng tăng làm tăng thu nhập thực của nhân tố thâm dụng và giảm nhân tố kia.",
      "mechanism": "Zero-profit conditions equate product prices to unit factor costs. With both goods produced, fixed technology and no factor-intensity reversal, price changes affect wage and rental rates; the reward of the factor used intensively in the higher-priced good rises more than that good's price in the standard theorem. Hold endowments fixed for this price comparative static.|Điều kiện lợi nhuận 0 cân giá hàng với chi phí nhân tố đơn vị. Khi sản xuất cả hai, công nghệ cố định và không đảo cường độ nhân tố, giá đổi tác động lương và giá thuê; thu nhập nhân tố thâm dụng trong hàng tăng giá tăng hơn giá hàng đó theo định lý chuẩn. Giữ nguồn lực cố định khi so tĩnh giá.",
      "formula": "Illustrative fixed unit inputs: p_X=2w+r; p_Y=w+2r (X labor-intensive)",
      "variables": "Initially p_X=p_Y=3 implies w=r=1. Raise p_X to 3.3 keeping p_Y=3: w=1.2, r=.9. Wage rises 20% nominal, also rises in units of X (1.2/3.3 versus 1/3) and Y; rental falls in both. This simple fixed-input system assumes both sectors remain active.|Ban đầu p_X=p_Y=3 cho w=r=1. Tăng p_X lên 3,3 giữ p_Y=3: w=1,2, r=0,9. Lương danh nghĩa tăng 20%, cũng tăng theo đơn vị X (1,2/3,3 so 1/3) và Y; giá thuê giảm theo cả hai. Hệ đầu vào cố định giả định hai ngành vẫn hoạt động.",
      "evidence": "The original theorem is theoretical. The ILO review of trade and labor outcomes discusses how firm and worker heterogeneity and adjustment mechanisms complicate distributional predictions. Empirical wage changes require separating trade-price shocks from technology and institutions.|Định lý gốc là lý thuyết. Tổng quan ILO về thương mại và lao động bàn khác biệt doanh nghiệp, người lao động và cơ chế điều chỉnh làm phức tạp dự đoán phân phối. Biến động lương thực nghiệm cần tách cú sốc giá thương mại khỏi công nghệ và thể chế.",
      "application": "Evaluate factor-income and sector-margin sensitivities when import prices or tariffs change; distinguish nominal and real compensation.|Đánh giá độ nhạy thu nhập nhân tố và biên ngành khi giá nhập hay thuế đổi; phân biệt thù lao danh nghĩa và thực.",
      "criticism": "Specialization, many factors, adjustment frictions and specific factors weaken the two-factor prediction. A tariff's welfare effects are not given by the theorem alone.|Chuyên môn hóa, nhiều nhân tố, ma sát điều chỉnh và nhân tố đặc thù làm yếu dự đoán hai nhân tố. Phúc lợi thuế quan không chỉ do định lý quyết định.",
      "publication": "Stolper & Samuelson (1941), Protection and Real Wages",
      "url": "https://doi.org/10.2307/2967638",
      "sourceType": "original",
      "references": [
        {
          "title": "The Development and Testing of Heckscher–Ohlin Trade Models",
          "url": "https://academic.oup.com/mit-press-scholarship-online/book/20081",
          "type": "Scholarly review"
        },
        {
          "title": "ILO — Trade and labour market outcomes",
          "url": "https://webapps.ilo.org/static/english/intserv/working-papers/wp012/index.html",
          "type": "Research review"
        }
      ],
      "related": [
        "heckscher-ohlin",
        "rybczynski",
        "welfare"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "rybczynski",
      "title": "Rybczynski Theorem|Định lý Rybczynski",
      "author": "Tadeusz Rybczynski",
      "year": 1955,
      "nobel": null,
      "summary": "At fixed goods prices and technology, increasing one factor endowment expands output of its intensive good and contracts the other in the standard diversified two-good model.|Tại giá hàng và công nghệ cố định, tăng nguồn lực một nhân tố mở rộng hàng thâm dụng nó và thu hẹp hàng kia trong mô hình hai hàng còn đa dạng chuẩn.",
      "mechanism": "With both goods produced, competitive zero-profit conditions keep factor prices and unit input coefficients fixed when goods prices are fixed. Full-employment equations then require reallocation across industries. This is an endowment comparative static, distinct from Stolper–Samuelson's goods-price comparative static.|Khi sản xuất cả hai, lợi nhuận 0 cạnh tranh giữ giá nhân tố và hệ số đầu vào cố định nếu giá hàng cố định. Phương trình toàn dụng yêu cầu tái phân bổ ngành. Đây là so tĩnh nguồn lực, khác so tĩnh giá hàng Stolper–Samuelson.",
      "formula": "Fixed coefficients: 2X+Y=L; X+2Y=K (X labor-intensive)",
      "variables": "At L=K=90, X=Y=30. Increase L to 105 holding K=90 and prices fixed: X=40,Y=25. Labor-intensive output rises 33.33% while labor rises 16.67%; capital-intensive output contracts. Both outputs remain positive. Feasibility boundary of the example: solving X=(2L−K)/3 and Y=(2K−L)/3 requires K/2≤L≤2K. At K=90, increasing L to 180 yields X=90,Y=0; further L growth would produce negative Y in the algebra, which is infeasible. The diversified two-sector comparative static stops applying at specialization; a new equilibrium must allow factor prices or techniques to change.|Tại L=K=90, X=Y=30. Tăng L lên 105 giữ K=90 và giá cố định: X=40,Y=25. Sản lượng thâm dụng lao động tăng 33,33% khi lao động tăng 16,67%; hàng thâm dụng vốn thu hẹp. Cả hai sản lượng còn dương. Biên khả thi của ví dụ: giải X=(2L−K)/3 và Y=(2K−L)/3 đòi K/2≤L≤2K. Khi K=90, tăng L đến 180 cho X=90,Y=0; tăng L thêm sẽ cho Y âm trong đại số, không khả thi. So sánh tĩnh hai ngành đa dạng hóa ngừng áp dụng tại chuyên môn hóa; cân bằng mới phải cho phép giá yếu tố hoặc kỹ thuật thay đổi.",
      "evidence": "The 1955 Economica paper supplies the theoretical mechanism. Later research on the theorem in broader Heckscher–Ohlin settings demonstrates how relaxing assumptions can change signs; this is a robustness result, not a direct estimate of the example's output shifts.|Bài Economica 1955 cung cấp cơ chế lý thuyết. Nghiên cứu sau về định lý trong khung Heckscher–Ohlin rộng hơn cho thấy nới giả định có thể đổi dấu; đây là kết quả độ vững, không ước lượng trực tiếp dịch chuyển sản lượng ví dụ.",
      "application": "Analyze sectoral changes after labor migration, capital accumulation or resource discoveries under alternative price and mobility assumptions.|Phân tích đổi ngành sau di cư lao động, tích lũy vốn hay phát hiện tài nguyên với giả định giá và di chuyển khác.",
      "criticism": "If goods prices adjust, specialization occurs, or technology and factor intensities change, the sign results need not hold. Diagnostic: both sectors remain active only when 2L≥K and 2K≥L in the fixed-coefficient example, with strict inequalities for positive outputs. Outside that cone a negative solution signals invalid diversification assumptions, not physically negative production.|Nếu giá hàng điều chỉnh, xảy ra chuyên môn hóa hoặc công nghệ và cường độ nhân tố đổi, kết quả dấu có thể không giữ. Chẩn đoán: cả hai ngành còn hoạt động khi 2L≥K và 2K≥L trong ví dụ hệ số cố định, với bất đẳng thức nghiêm ngặt cho sản lượng dương. Ngoài miền đó nghiệm âm báo giả định đa dạng hóa không hợp lệ, không phải sản xuất âm vật lý.",
      "publication": "Rybczynski (1955), Factor Endowment and Relative Commodity Prices",
      "url": "https://doi.org/10.2307/2551188",
      "sourceType": "original",
      "references": [
        {
          "title": "The Development and Testing of Heckscher–Ohlin Trade Models",
          "url": "https://academic.oup.com/mit-press-scholarship-online/book/20081",
          "type": "Scholarly review"
        },
        {
          "title": "Rybczynski's Theorem in the Heckscher–Ohlin World — Anything Goes",
          "url": "https://www.sciencedirect.com/science/article/pii/S0022199609000701",
          "type": "Theoretical robustness"
        }
      ],
      "related": [
        "heckscher-ohlin",
        "stolper-samuelson",
        "demand"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "new-trade",
      "title": "New Trade Theory|Lý thuyết thương mại mới",
      "author": "Paul Krugman",
      "year": 1979,
      "nobel": 2008,
      "summary": "Increasing returns, differentiated products and imperfect competition can generate trade between similar economies.|Lợi suất tăng, hàng khác biệt và cạnh tranh không hoàn hảo có thể tạo thương mại giữa nền kinh tế tương tự.",
      "mechanism": "Fixed production costs generate internal scale economies; differentiated varieties and love of variety permit monopolistic competition. Integration can expand available varieties and change firm scale, depending on market structure and preferences. The original symmetric model explains intra-industry trade without requiring different factor endowments.|Chi phí cố định tạo lợi thế quy mô nội bộ; hàng khác biệt và ưa đa dạng cho cạnh tranh độc quyền. Hội nhập có thể tăng số loại hàng và đổi quy mô doanh nghiệp tùy cấu trúc, sở thích. Mô hình đối xứng gốc giải thích thương mại nội ngành không cần nguồn lực khác nhau.",
      "formula": "Illustrative cost C(q)=F+cq; AC=F/q+c; CES markup p=εc/(ε−1), ε>1",
      "variables": "F=100,c=5. At q=20, AC=10; q=50 gives AC=7. With elasticity ε=5, CES markup price=6.25; free-entry zero profit at this price requires q=100/(6.25−5)=80. The cost example alone does not solve world equilibrium.|F=100,c=5. Tại q=20, AC=10; q=50 cho AC=7. Với co giãn ε=5, giá markup CES=6,25; gia nhập tự do lợi nhuận 0 tại giá này cần q=100/(6,25−5)=80. Ví dụ chi phí không tự giải cân bằng thế giới.",
      "evidence": "ILO's literature review discusses intra-industry trade and home-market effects. Davis and Weinstein's NBER paper tests market-access effects and notes limitations of a simple Krugman specification for OECD data.|Tổng quan ILO bàn thương mại nội ngành và hiệu ứng thị trường nội địa. Bài NBER Davis–Weinstein kiểm định tiếp cận thị trường và nêu hạn chế đặc tả Krugman đơn giản trên dữ liệu OECD.",
      "application": "Evaluate scale-sensitive exporters, fixed cost recovery, market expansion and product differentiation without assuming all firms gain.|Đánh giá nhà xuất khẩu nhạy quy mô, thu hồi chi phí cố định, mở rộng thị trường và khác biệt sản phẩm mà không mặc định mọi hãng được lợi.",
      "criticism": "Entry, demand curvature, trade costs, firm heterogeneity and distribution effects alter gains. Scale economies alone do not justify a particular industrial subsidy.|Gia nhập, độ cong cầu, chi phí thương mại, khác biệt hãng và phân phối đổi lợi ích. Chỉ quy mô không biện minh trợ cấp ngành cụ thể.",
      "publication": "Krugman (1979), Increasing Returns, Monopolistic Competition, and International Trade",
      "url": "https://www.sciencedirect.com/science/article/pii/0022199679900175",
      "sourceType": "original",
      "references": [
        {
          "title": "ILO — Trade and labour market outcomes",
          "url": "https://webapps.ilo.org/static/english/intserv/working-papers/wp012/index.html",
          "type": "Research review"
        },
        {
          "title": "Davis & Weinstein — Market Access, Economic Geography, and Comparative Advantage",
          "url": "https://www.nber.org/papers/w6787",
          "type": "Empirical assessment"
        }
      ],
      "related": [
        "scale",
        "monopolistic-competition",
        "economic-geography",
        "melitz",
        "comparative"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "economic-geography",
      "title": "New Economic Geography|Địa lý kinh tế mới",
      "author": "Paul Krugman",
      "year": 1991,
      "nobel": 2008,
      "summary": "Interactions among increasing returns, transport costs and mobile economic activity can produce spatial agglomeration.|Tương tác giữa lợi suất tăng, chi phí vận tải và hoạt động kinh tế di động có thể tạo tập trung không gian.",
      "mechanism": "In core–periphery models, firms value access to consumers and workers value access to jobs and varieties. These forward and backward linkages can reinforce concentration as market access improves, while immobile demand or congestion may disperse activity. Equilibrium can exhibit path dependence and multiple outcomes.|Trong mô hình trung tâm–ngoại vi, hãng coi trọng tiếp cận người tiêu dùng và lao động coi trọng việc làm, hàng đa dạng. Liên kết xuôi ngược có thể củng cố tập trung khi tiếp cận thị trường cải thiện, trong khi cầu bất động hoặc tắc nghẽn có thể phân tán hoạt động. Cân bằng có thể phụ thuộc lịch sử và đa kết quả.",
      "formula": "Illustrative market-access index MAᵢ=Σⱼ Eⱼ/τᵢⱼ^(σ−1), τ≥1; not a full NEG equilibrium",
      "variables": "Two markets have expenditure 100 each; σ=3. Local trade cost τ=1 and remote τ=2 give local access index 100+100/4=125. If remote τ falls to 1.25, index rises to 164. This holds expenditure fixed; actual location equilibrium also changes wages, prices and population.|Hai thị trường chi tiêu 100 mỗi nơi; σ=3. Chi phí nội địa τ=1 và xa τ=2 cho chỉ số 100+100/4=125. Nếu τ xa giảm 1,25, chỉ số tăng 164. Giữ chi tiêu cố định; cân bằng vị trí thực còn đổi lương, giá và dân số.",
      "evidence": "Davis and Weinstein (2002) compare alternative explanations of Japanese spatial economic activity and find support for a hybrid of geographic fundamentals and increasing returns. Their evidence cautions against attributing every cluster to self-reinforcing scale economies.|Davis và Weinstein (2002) so giải thích thay thế về phân bố hoạt động Nhật và tìm hỗ trợ kết hợp nền tảng địa lý với lợi suất tăng. Bằng chứng cảnh báo không quy mọi cụm ngành cho quy mô tự củng cố.",
      "application": "Compare location and logistics scenarios, supplier clusters, market access and labor availability when analyzing regional investment.|So kịch bản vị trí và logistics, cụm nhà cung cấp, tiếp cận thị trường và lao động khi phân tích đầu tư vùng.",
      "criticism": "Housing, congestion, amenities, geography and institutions can dominate simple agglomeration forces; transport-cost effects are not universally monotonic.|Nhà ở, tắc nghẽn, tiện nghi, địa lý và thể chế có thể lấn át lực tập trung đơn giản; tác động chi phí vận tải không luôn đơn điệu.",
      "publication": "Krugman (1991), Increasing Returns and Economic Geography",
      "url": "https://doi.org/10.1086/261763",
      "sourceType": "original",
      "references": [
        {
          "title": "Davis & Weinstein (2002), Geography of Economic Activity",
          "url": "https://pubs.aeaweb.org/doi/10.1257/000282802762024502",
          "type": "Empirical study"
        }
      ],
      "related": [
        "new-trade",
        "gravity",
        "scale"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "melitz",
      "title": "Melitz Heterogeneous-Firm Trade Model|Mô hình thương mại doanh nghiệp dị biệt Melitz",
      "author": "Marc Melitz",
      "year": 2003,
      "nobel": null,
      "summary": "Trade can reallocate market share toward productive firms and change aggregate industry productivity through entry, exit and export selection.|Thương mại có thể tái phân bổ thị phần về hãng năng suất cao và đổi năng suất ngành qua gia nhập, rời ngành và lựa chọn xuất khẩu.",
      "mechanism": "Firms draw heterogeneous productivity after entry. Monopolistic competition and fixed operating/export costs imply productivity cutoffs for survival and exporting; variable iceberg costs affect foreign sales. Under the baseline, lower trade barriers can increase export participation and force less productive firms to exit, changing industry productivity even without within-firm improvements.|Hãng rút năng suất khác nhau sau gia nhập. Cạnh tranh độc quyền và chi phí cố định hoạt động/xuất khẩu tạo ngưỡng năng suất sống sót và xuất khẩu; chi phí iceberg biến đổi tác động bán nước ngoài. Trong chuẩn, giảm rào cản có thể tăng tham gia xuất khẩu và buộc hãng kém năng suất rời ngành, đổi năng suất ngành dù trong hãng không cải thiện.",
      "formula": "Illustrative export operating profit π_x=(p−c)q_x−F_x; export if π_x≥0",
      "variables": "At p=12, q_x=20, export fixed cost F_x=60, firm A has c=7, profit=40; firm B has c=10, profit=−20. Break-even unit cost=9. This holds export quantity and price fixed, unlike the endogenous CES demand and cutoff of Melitz's full model.|Tại p=12,q_x=20, chi phí cố định xuất F_x=60, hãng A có c=7, lợi nhuận=40; B c=10, lợi nhuận=−20. Chi phí đơn vị hòa vốn=9. Giữ giá và lượng xuất cố định, khác cầu CES và ngưỡng nội sinh trong mô hình đầy đủ.",
      "evidence": "Bernard and Jensen (1999) find that successful US plants tend to become exporters, supporting selection into exporting. Whether exporting itself improves productivity is a separate causal question. Melitz (2003) formalizes heterogeneous-firm reallocation.|Bernard và Jensen (1999) thấy nhà máy Mỹ thành công có xu hướng thành nhà xuất khẩu, hỗ trợ lựa chọn vào xuất khẩu. Xuất khẩu tự cải thiện năng suất hay không là câu hỏi nhân quả riêng. Melitz (2003) hình thức hóa tái phân bổ hãng khác nhau.",
      "application": "Model export entry costs, firm productivity, operating margins and exposure to foreign competition separately across firms.|Mô hình chi phí gia nhập xuất khẩu, năng suất, biên vận hành và phơi nhiễm cạnh tranh nước ngoài riêng theo hãng.",
      "criticism": "Finance constraints, multiproduct firms, global value chains and learning can change cutoff predictions; aggregate gains do not eliminate worker adjustment losses.|Hạn chế tài chính, hãng đa sản phẩm, chuỗi giá trị và học hỏi có thể đổi dự đoán ngưỡng; lợi ích tổng không loại tổn thất điều chỉnh lao động.",
      "publication": "Melitz (2003), The Impact of Trade on Intra-Industry Reallocations and Aggregate Industry Productivity",
      "url": "https://doi.org/10.1111/1468-0262.00467",
      "sourceType": "original",
      "references": [
        {
          "title": "Bernard & Jensen (1999), Exceptional Exporter Performance",
          "url": "https://www.nber.org/papers/w6272",
          "type": "Firm-level empirical study"
        },
        {
          "title": "ILO — Trade and labour market outcomes",
          "url": "https://webapps.ilo.org/static/english/intserv/working-papers/wp012/index.html",
          "type": "Research review"
        }
      ],
      "related": [
        "new-trade",
        "scale",
        "firm-theory",
        "gravity"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "gravity",
      "title": "Gravity Model of Trade|Mô hình trọng lực thương mại",
      "author": "Jan Tinbergen; James Anderson; Eric van Wincoop",
      "year": 2003,
      "nobel": null,
      "summary": "Bilateral trade depends on economic size and bilateral trade costs relative to alternative trading opportunities.|Thương mại song phương phụ thuộc quy mô kinh tế và chi phí song phương so với cơ hội giao dịch thay thế.",
      "mechanism": "Simple gravity relates exports to origin output, destination expenditure and distance or other cost proxies. Structural gravity adds outward and inward multilateral resistance, which summarize each partner's trade costs relative to all partners. A bilateral cost change can affect the entire system, so holding resistance fixed gives only partial equilibrium sensitivity.|Trọng lực đơn giản liên hệ xuất khẩu với sản lượng gốc, chi tiêu đích và khoảng cách hay đại diện chi phí. Trọng lực cấu trúc thêm kháng lực đa phương ra/vào tổng hợp chi phí từng bên so mọi đối tác. Đổi chi phí song phương có thể tác động cả hệ, giữ kháng lực cố định chỉ cho độ nhạy cân bằng riêng phần.",
      "formula": "Xᵢⱼ=(YᵢEⱼ/Y_world)×[tᵢⱼ/(ΠᵢPⱼ)]^(1−σ)",
      "variables": "Suppose σ=4, all other factors fixed, iceberg cost rises from 1.2 to 1.5. Relative trade flow=(1.5/1.2)^(-3)=.512, a 48.8% decline in the partial illustration. This is not a general-equilibrium forecast or a measured elasticity for all sectors. For a multiplicative gravity specification with trade-cost elasticity −3, a 10% cost reduction from 1.5 to 1.35 gives partial trade multiplier .9^(−3)≈1.3717, a 37.17% increase, rather than exactly 30%. A 10% rise from the same baseline gives 1.1^(−3)≈.7513, a 24.87% decline. The elasticity is a local log derivative; finite percentage changes are asymmetric. Multilateral resistance and output must be recomputed for a structural counterfactual.|Giả sử σ=4, mọi yếu tố khác cố định, chi phí iceberg tăng 1,2 lên 1,5. Dòng tương đối=(1,5/1,2)^(-3)=0,512, giảm 48,8% trong minh họa riêng phần. Không phải dự báo cân bằng tổng thể hay co giãn đo được mọi ngành. Với đặc tả trọng lực nhân có độ co giãn chi phí −3, giảm chi phí 10% từ 1,5 xuống 1,35 cho hệ số thương mại cục bộ 0,9^(−3)≈1,3717, tăng 37,17% thay vì đúng 30%. Tăng 10% từ cùng cơ sở cho 1,1^(−3)≈0,7513, giảm 24,87%. Co giãn là đạo hàm log cục bộ; biến động phần trăm hữu hạn bất đối xứng. Cần tính lại sức cản đa phương và sản lượng cho phản thực cấu trúc.",
      "evidence": "Anderson and van Wincoop (2003) address the border puzzle with a theory-consistent gravity specification and demonstrate the importance of multilateral resistance. Estimation and counterfactuals depend on model assumptions and data. Research protocol: Build origin-destination-year trade flows including genuine zeros, output/expenditure measures and bilateral costs; distinguish missing flows from zero flows. A multiplicative conditional-mean specification estimated by PPML can accommodate zeros and need not assume Poisson-distributed trade values. Choose fixed effects consistent with the estimand and identify policy variation rather than attributing endogenous agreement formation to causality. General-equilibrium counterfactuals require re-solving multilateral resistance.|Anderson và van Wincoop (2003) xử lý câu đố biên giới bằng đặc tả trọng lực nhất quán lý thuyết và cho thấy tầm quan trọng kháng lực đa phương. Ước lượng và phản thực phụ thuộc giả định và dữ liệu. Quy trình nghiên cứu: Xây dòng thương mại gốc–đích–năm gồm số 0 thực, sản lượng/chi tiêu và chi phí song phương; phân biệt thiếu dữ liệu và dòng bằng 0. Đặc tả trung bình có điều kiện dạng nhân ước lượng PPML có thể xử lý số 0 và không cần giả định giá trị thương mại phân phối Poisson. Chọn hiệu ứng cố định nhất quán đại lượng mục tiêu, nhận dạng biến thiên chính sách thay vì gán hình thành hiệp định nội sinh cho nhân quả. Phản thực cân bằng chung cần giải lại kháng lực đa phương.",
      "application": "Estimate trade exposure, border friction and logistics sensitivity using sector-specific costs and alternative market access.|Ước lượng phơi nhiễm thương mại, ma sát biên giới và độ nhạy logistics bằng chi phí theo ngành và tiếp cận thị trường thay thế.",
      "criticism": "Zero flows, endogenous policies, firm heterogeneity and input-output linkages complicate estimation; distance is a proxy rather than a transport cost by itself. Diagnostic: a predicted bilateral flow ratio of 0.512 means a 48.8% partial decline, holding output, expenditure and multilateral resistance fixed. It is not the change in global trade or national welfare; those require equilibrium adjustments.|Dòng bằng 0, chính sách nội sinh, khác biệt hãng và liên kết đầu vào–đầu ra làm phức tạp ước lượng; khoảng cách là đại diện chứ không tự là chi phí vận tải. Chẩn đoán: tỷ số dòng song phương 0,512 nghĩa là giảm riêng phần 48,8%, giữ sản lượng, chi tiêu và kháng lực đa phương cố định. Không phải thay đổi thương mại toàn cầu hay phúc lợi quốc gia; cần điều chỉnh cân bằng.",
      "publication": "Anderson & van Wincoop (2003), Gravity with Gravitas: A Solution to the Border Puzzle",
      "url": "https://doi.org/10.1257/000282803321455214",
      "sourceType": "original",
      "references": [
        {
          "title": "Gravity Equations: Workhorse, Toolkit, and Cookbook",
          "url": "https://www.sciencedirect.com/science/chapter/handbook/abs/pii/B9780444543141000033",
          "type": "Methods review"
        }
      ],
      "related": [
        "economic-geography",
        "melitz",
        "comparative"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "ppp",
      "title": "Purchasing Power Parity (PPP)|Ngang giá sức mua",
      "author": "Gustav Cassel",
      "year": 1918,
      "nobel": null,
      "summary": "Comparable baskets should have the same common-currency price in the absolute PPP benchmark.|Rổ hàng tương đương có cùng giá theo một đồng tiền trong chuẩn PPP tuyệt đối.",
      "mechanism": "Define S as domestic currency per foreign currency; an increase is domestic depreciation. Absolute PPP assumes comparable baskets and negligible goods-market frictions. Relative PPP instead predicts constant real exchange rate, linking nominal depreciation to relative inflation. Nontraded goods, productivity and price rigidity can create persistent deviations.|Định nghĩa S là nội tệ trên một đơn vị ngoại tệ; S tăng là nội tệ mất giá. PPP tuyệt đối giả định rổ tương đương và ma sát hàng hóa không đáng kể. PPP tương đối dự đoán tỷ giá thực không đổi, nối mất giá danh nghĩa với lạm phát tương đối. Hàng không giao dịch, năng suất và giá cứng có thể tạo lệch kéo dài.",
      "formula": "S_PPP=P_d/P_f; q=S P_f/P_d; S₁/S₀=(1+π_d)/(1+π_f) under relative PPP",
      "variables": "Domestic basket costs 150 and foreign basket 100: S_PPP=1.5. At market S=1.8, q=1.2. With domestic inflation 6% and foreign 2%, relative PPP implies S rises 1.06/1.02−1≈3.92%, not precisely 4%. Quote discipline: at S=1.8 domestic currency per foreign unit, the reciprocal is 1/1.8≈.5556 foreign units per domestic unit. If S rises 20% to 2.16, the reciprocal falls 16.67%, not 20%. Starting q=1.2, if S stays fixed while domestic prices rise 6% and foreign prices 2%, q becomes 1.2×1.02/1.06≈1.1547, a real domestic appreciation despite unchanged nominal S. Relative PPP instead requires S to rise by 3.92% to keep q constant.|Rổ nội địa giá 150, ngoại địa 100: S_PPP=1,5. Tại S thị trường=1,8, q=1,2. Lạm phát nội địa 6%, ngoại địa 2%: PPP tương đối cho S tăng 1,06/1,02−1≈3,92%, không đúng tuyệt đối 4%. Quy ước yết giá: tại S=1,8 nội tệ trên một ngoại tệ, tỷ giá nghịch đảo là 1/1,8≈0,5556 ngoại tệ trên một nội tệ. Nếu S tăng 20% lên 2,16, nghịch đảo giảm 16,67%, không phải 20%. Từ q=1,2, nếu S giữ nguyên còn giá nội địa tăng 6% và giá nước ngoài tăng 2%, q thành 1,2×1,02/1,06≈1,1547, tức nội tệ lên giá thực dù S danh nghĩa không đổi. PPP tương đối lại yêu cầu S tăng 3,92% để q không đổi.",
      "evidence": "IMF's 2002 PPP review discusses Rogoff's puzzle of volatile real rates and slow reversion; Cashin and McDermott's later cross-country work finds finite deviations for many countries. Mean reversion is model- and sample-dependent, not a short-horizon forecast.|Tổng quan PPP của IMF 2002 bàn câu đố Rogoff về tỷ giá thực biến động và hồi quy chậm; nghiên cứu nhiều nước sau của Cashin và McDermott thấy sai lệch hữu hạn ở nhiều nước. Hồi quy phụ thuộc mô hình và mẫu, không dự báo ngắn hạn.",
      "application": "Compare real purchasing power and long-run FX valuation scenarios; use matched baskets and consistent currencies.|So sức mua thực và kịch bản định giá ngoại tệ dài hạn; dùng rổ và tiền tệ nhất quán.",
      "criticism": "Nontraded goods, taxes, tariffs, differing CPI baskets and Balassa–Samuelson effects limit absolute and relative PPP. Diagnostic: a real exchange rate q=1.2 under the stated convention means the foreign basket costs 20% more in domestic currency than the domestic basket. It does not imply a certain 20% FX trade return or a convergence date.|Hàng không giao dịch, thuế, thuế quan, rổ CPI khác và hiệu ứng Balassa–Samuelson hạn chế PPP tuyệt đối và tương đối. Chẩn đoán: tỷ giá thực q=1,2 theo quy ước đã nêu nghĩa là rổ ngoại quy nội tệ đắt hơn rổ nội 20%. Không suy ra lợi suất giao dịch ngoại hối chắc chắn 20% hay ngày hội tụ.",
      "publication": "IMF (2002), Purchasing Power Parity and the Real Exchange Rate",
      "url": "https://www.elibrary.imf.org/abstract/journals/024/2002/002/article-A005-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Cashin & McDermott — Parity Reversion in Real Exchange Rates",
          "url": "https://www.imf.org/en/publications/wp/issues/2016/12/30/parity-reversion-in-real-exchange-rates-fast-slow-or-not-at-all-17519",
          "type": "Cross-country study"
        }
      ],
      "related": [
        "cip",
        "uip",
        "quantity-money",
        "cointegration"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "cip",
      "title": "Covered Interest Parity (CIP)|Ngang giá lãi suất có phòng hộ",
      "author": "John Maynard Keynes; international finance researchers",
      "year": 1923,
      "nobel": null,
      "summary": "Comparable domestic and currency-hedged foreign investments have equal returns in a frictionless no-arbitrage benchmark.|Đầu tư nội địa và đầu tư ngoại tệ đã phòng hộ tương đương có lợi suất bằng nhau trong chuẩn không arbitrage không ma sát.",
      "mechanism": "Use S and F in domestic currency per foreign currency. Convert one domestic unit into 1/S foreign units, invest at the foreign rate and lock the conversion back with a forward. Compare the covered domestic payoff with domestic investing for equal maturity, credit quality and accessible funding. Observed cross-currency bases reflect financing and balance-sheet frictions.|Dùng S và F theo nội tệ trên ngoại tệ. Đổi một nội tệ thành 1/S ngoại tệ, đầu tư theo lãi ngoại rồi khóa tỷ giá đổi về bằng kỳ hạn. So khoản thu nội tệ đã phòng hộ với đầu tư nội địa cùng kỳ hạn, chất lượng tín dụng và khả năng tài trợ. Basis quan sát phản ánh ma sát tài trợ và bảng cân đối.",
      "formula": "(1+i_d)=(F/S)(1+i_f); F*=S(1+i_d)/(1+i_f)",
      "variables": "S=150, annual domestic rate 5%, foreign 2%: F*=154.4118. At quoted F=155, covered foreign gross return=(155/150)×1.02=1.054, or 5.4%; difference from domestic is +.4 pp before costs and constraints. Not an executable risk-free profit guarantee. For a domestic principal of 150, buy 1 foreign unit at spot, earn 1.02 foreign units, then deliver them at forward 155 to receive 158.1 domestic units versus 157.5 at the domestic rate. Gross difference is 0.6 domestic units; bid/ask spreads, funding, counterparty and collateral costs may eliminate it. For a same-maturity covered investment, use actual period returns rather than mixing annual rates and short-dated forwards. At six months with simple annualized rates 5% and 2%, parity is F*=150×(1+.05×.5)/(1+.02×.5)≈152.2277. If spot ask=150.2, forward bid=152.3, foreign deposit rate=2% annualized and domestic borrowing rate=5.4% annualized, a 150.2 domestic loan purchases one foreign unit, which returns 1.01 foreign units at maturity; forward proceeds=153.823 versus loan repayment=154.2554. The apparent mid-quote opportunity is not profitable on this executable side.|S=150, lãi nội địa năm 5%, ngoại 2%: F*=154,4118. Nếu F niêm yết=155, lợi suất gộp ngoại đã phòng hộ=(155/150)×1,02=1,054, hay 5,4%; chênh nội địa +0,4 điểm % trước chi phí và ràng buộc. Không bảo đảm lợi nhuận phi rủi ro thực thi. Với vốn nội tệ 150, mua 1 đơn vị ngoại tệ giao ngay, nhận 1,02 ngoại tệ sau lãi rồi bán kỳ hạn 155 để nhận 158,1 nội tệ, so với 157,5 khi gửi nội tệ. Chênh gộp 0,6 nội tệ; chênh mua bán, tài trợ, đối tác và tài sản bảo đảm có thể triệt tiêu. Với đầu tư phòng hộ cùng kỳ hạn, dùng lợi suất thực của kỳ thay vì trộn lãi suất năm với kỳ hạn ngắn. Kỳ sáu tháng, lãi suất đơn quy năm 5% và 2%, ngang giá F*=150×(1+0,05×0,5)/(1+0,02×0,5)≈152,2277. Nếu giá bán spot=150,2, giá mua forward=152,3, lãi gửi ngoại tệ 2%/năm và lãi vay nội tệ 5,4%/năm, vay 150,2 nội tệ mua một ngoại tệ, đáo hạn nhận 1,01 ngoại tệ; thu forward=153,823 so với trả nợ=154,2554. Cơ hội thấy ở giá giữa không sinh lời theo phía giao dịch thực hiện này.",
      "evidence": "Borio et al. (BIS 2016) discuss persistent dollar cross-currency basis after the global financial crisis and link deviations to hedging demand and costly balance sheets.|Borio và cộng sự (BIS 2016) bàn basis chéo đồng USD kéo dài sau khủng hoảng tài chính toàn cầu và liên hệ sai lệch với cầu phòng hộ, chi phí bảng cân đối.",
      "application": "Compare hedged foreign-bond returns and funding costs with maturity-matched domestic instruments; check quote direction, compounding and collateral.|So lợi suất trái phiếu ngoại phòng hộ và chi phí vốn với công cụ nội địa cùng kỳ hạn; kiểm tra chiều báo giá, ghép lãi và tài sản bảo đảm.",
      "criticism": "Bid–ask spreads, funding access, margin, credit and balance-sheet costs can prevent apparent deviations from being exploitable. Diagnostic: a positive covered-return difference is a gross spread, not a guaranteed executable arbitrage. Match borrowing versus lending quotes, forward bid/ask, collateral currency and maturity; the quote convention must remain domestic per foreign.|Spread mua bán, tiếp cận vốn, ký quỹ, tín dụng và chi phí bảng cân đối có thể ngăn khai thác lệch biểu kiến. Chẩn đoán: chênh lợi suất phòng hộ dương là spread gộp, không phải arbitrage chắc chắn thực hiện được. Khớp giá vay và cho vay, bid/ask kỳ hạn, tiền ký quỹ và kỳ hạn; giữ quy ước nội tệ trên ngoại tệ.",
      "publication": "Borio et al. (2016), Covered interest parity lost: understanding the cross-currency basis",
      "url": "https://www.bis.org/publications/qr-201609/covered-interest-parity-lost-understanding-cross-currency-basis",
      "sourceType": "secondary",
      "references": [
        {
          "title": "BIS Working Paper 590 — FX hedging demand and costly balance sheets",
          "url": "https://www.bis.org/publications/working-paper-590-failure-covered-interest-parity-fx-hedging-demand-and-costly-balance-sheets",
          "type": "Research study"
        }
      ],
      "related": [
        "uip",
        "term-structure",
        "market-funding-liquidity"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "uip",
      "title": "Uncovered Interest Parity (UIP)|Ngang giá lãi suất không phòng hộ",
      "author": "Eugene Fama; international asset-pricing researchers",
      "year": 1984,
      "nobel": null,
      "summary": "Under risk neutrality and model-consistent expectations, expected unhedged foreign returns equal comparable domestic returns.|Dưới trung lập rủi ro và kỳ vọng nhất quán mô hình, lợi suất ngoại không phòng hộ kỳ vọng bằng lợi suất nội tương đương.",
      "mechanism": "Unlike CIP, the future spot rate is uncertain, not locked by a contract. With S domestic per foreign, risk-neutral expected foreign-currency conversion implies expected domestic depreciation when domestic interest exceeds foreign. Risk premiums and forecast errors can break the benchmark. A forward rate is not automatically an unbiased forecast.|Khác CIP, tỷ giá giao ngay tương lai bất định, không khóa bằng hợp đồng. Với S nội tệ trên ngoại tệ, đổi ngoại tệ kỳ vọng trung lập rủi ro hàm ý nội tệ mất giá kỳ vọng khi lãi nội cao hơn ngoại. Phần bù rủi ro và sai số dự báo có thể phá chuẩn. Tỷ giá kỳ hạn không tự là dự báo không chệch.",
      "formula": "Eₜ[S₁]/S₀=(1+i_d)/(1+i_f); realized foreign return=(S₁/S₀)(1+i_f)−1",
      "variables": "S₀=150, i_d=5%, i_f=2% imply E[S₁]=154.4118 under UIP. If realized S₁=145, foreign investment returns −1.4% in domestic currency, not the benchmark 5%. Using the original annual rates, let next spot be 140 or 168.823529 with equal probabilities. Expected spot=154.411765 and expected unhedged domestic return=5%, but realized returns are −4.8% and 14.8%. The covered benchmark would instead lock a single maturity payoff with a forward at parity. Equality of expected returns does not imply equality of risk or certainty equivalents; a risk premium changes the required expectation.|S₀=150, i_d=5%, i_f=2% cho E[S₁]=154,4118 theo UIP. Nếu S₁ thực=145, đầu tư ngoại cho −1,4% theo nội tệ, không phải chuẩn 5%. Với lãi suất năm ban đầu, giả sử spot kỳ tới bằng 140 hoặc 168,823529 với xác suất bằng nhau. Spot kỳ vọng=154,411765 và lợi suất nội tệ không phòng hộ kỳ vọng=5%, nhưng lợi suất thực hiện là −4,8% và 14,8%. Chuẩn phòng hộ khóa một dòng tiền đáo hạn bằng forward ngang giá. Lợi suất kỳ vọng bằng nhau không hàm ý rủi ro hay mức chắc chắn tương đương bằng nhau; phần bù rủi ro làm thay đổi kỳ vọng yêu cầu.",
      "evidence": "The forward-discount puzzle reviewed in Forward Bias, Uncovered Interest Parity and Related Puzzles traces empirical departures to Fama (1984). Risk-premium variation and expectations are competing explanations; empirical coefficients vary with period and specification.|Câu đố forward discount được tổng quan Forward Bias, Uncovered Interest Parity and Related Puzzles truy về sai lệch thực nghiệm Fama (1984). Phần bù biến đổi và kỳ vọng là giải thích cạnh tranh; hệ số thực nghiệm đổi theo giai đoạn và đặc tả.",
      "application": "Evaluate carry exposure and unhedged foreign-asset returns under exchange-rate scenarios, separately from covered returns.|Đánh giá phơi nhiễm carry và lợi suất tài sản ngoại không phòng hộ theo kịch bản tỷ giá, riêng với lợi suất phòng hộ.",
      "criticism": "Exchange-rate risk, rare events, risk premiums and estimation errors matter. The equality is not riskless arbitrage or a guaranteed forecast.|Rủi ro tỷ giá, sự kiện hiếm, phần bù và sai số ước lượng quan trọng. Đẳng thức không phải arbitrage phi rủi ro hay dự báo bảo đảm.",
      "publication": "Forward Bias, Uncovered Interest Parity and Related Puzzles",
      "url": "https://escholarship.org/uc/item/1778z416",
      "sourceType": "secondary",
      "references": [
        {
          "title": "FRASER — Incomplete Information Processing: A Solution to the Forward Discount Puzzle",
          "url": "https://fraser.stlouisfed.org/title/working-papers-federal-reserve-bank-san-francisco-7038/incomplete-information-processing-639752/fulltext",
          "type": "Research study"
        }
      ],
      "related": [
        "cip",
        "ppp",
        "rational-expectations",
        "consumption-capm"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "mundell-fleming",
      "title": "Mundell–Fleming Model|Mô hình Mundell–Fleming",
      "author": "Robert Mundell; Marcus Fleming",
      "year": 1962,
      "nobel": 1999,
      "summary": "Exchange-rate regimes and capital mobility shape the short-run effectiveness of fiscal and monetary policy in an open economy.|Chế độ tỷ giá và di chuyển vốn định hình hiệu lực ngắn hạn tài khóa và tiền tệ trong nền kinh tế mở.",
      "mechanism": "In a small open economy with fixed prices, perfect capital mobility and static expectations, the interest rate equals the world rate. Under floating rates a monetary expansion can depreciate the currency and raise net exports; fiscal expansion is offset through appreciation in the textbook limiting case. Under a credible fixed rate, reserve intervention adjusts money supply, so independent monetary policy is ineffective while fiscal expansion can raise output.|Trong nền kinh tế mở nhỏ giá cố định, vốn di chuyển hoàn hảo và kỳ vọng tĩnh, lãi bằng lãi thế giới. Tỷ giá thả nổi: mở rộng tiền có thể làm nội tệ mất giá và tăng xuất khẩu ròng; mở rộng tài khóa bị triệt qua lên giá trong trường hợp giới hạn giáo khoa. Tỷ giá cố định đáng tin: can thiệp dự trữ điều chỉnh cung tiền nên tiền tệ độc lập không hiệu lực, tài khóa có thể tăng sản lượng.",
      "formula": "Illustrative IS*: Y=100+G+10q; LM*: M/P=.5Y−10i*; q higher means real depreciation",
      "variables": "Set i*=2 in percentage points, G=20 and M/P=60. LM implies Y=160; IS implies q=4. Floating rate, M/P rises to 70: Y=180,q=6. Instead G rises to 30 at original money: Y=160,q=3. q is a stylized index; this is a fixed-price static illustration. Fixed-rate counterpart of the same toy system: hold q=4 and i*=2. With G rising from 20 to 30, IS implies Y rises from 160 to 170; LM requires M/P=.5×170−20=65 rather than 60. Maintaining the peg in this stylized system accommodates money demand. An attempted independent increase of M/P to 70 at unchanged G and peg would be inconsistent with the simultaneous IS and LM conditions unless other assumptions change. This is a limiting static model, not a reserve-flow forecast.|Đặt i*=2 theo điểm %, G=20 và M/P=60. LM cho Y=160; IS cho q=4. Thả nổi, M/P tăng 70: Y=180,q=6. Nếu thay bằng tăng G lên 30 tại tiền gốc: Y=160,q=3. q là chỉ số giản lược; đây là minh họa tĩnh giá cố định. Đối chiếu tỷ giá cố định trong cùng hệ minh họa: giữ q=4 và i*=2. Khi G tăng từ 20 lên 30, IS cho Y tăng từ 160 lên 170; LM đòi M/P=0,5×170−20=65 thay vì 60. Duy trì neo tỷ giá trong hệ này đáp ứng cầu tiền. Nỗ lực tăng độc lập M/P lên 70 khi G và neo không đổi sẽ không phù hợp đồng thời IS và LM trừ khi giả định khác đổi. Đây là mô hình tĩnh giới hạn, không dự báo dòng dự trữ.",
      "evidence": "IMF's unified exposition (1987) and 2024 integrated policy framework discuss extensions to the textbook model, including capital-market frictions. Different regimes and shocks require empirical estimates rather than treating the polar multipliers as universal.|Trình bày thống nhất IMF 1987 và khung chính sách tích hợp 2024 bàn mở rộng mô hình, gồm ma sát thị trường vốn. Chế độ và cú sốc khác cần ước lượng thực nghiệm thay vì coi số nhân cực hạn phổ quát.",
      "application": "Build macro scenarios linking domestic rates, FX, demand and trade; identify the exchange-rate regime first.|Xây kịch bản nối lãi nội, ngoại tệ, cầu và thương mại; xác định chế độ tỷ giá trước.",
      "criticism": "Sticky versus flexible prices, imperfect mobility, risk premiums, expectations, FX debt and financial frictions can change the textbook conclusions.|Giá cứng hay linh hoạt, vốn không hoàn hảo, phần bù, kỳ vọng, nợ ngoại tệ và ma sát tài chính có thể đổi kết luận giáo khoa.",
      "publication": "IMF (1987), The Mundell–Fleming Model: A Quarter Century Later",
      "url": "https://www.elibrary.imf.org/view/journals/024/1987/003/article-A001-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "IMF (2024), An Integrated Policy Framework Diagram",
          "url": "https://www.elibrary.imf.org/abstract/journals/001/2024/038/article-A001-en.xml",
          "type": "Modern extension"
        }
      ],
      "related": [
        "is-lm",
        "uip",
        "trilemma",
        "currency-crisis"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "trilemma",
      "title": "Impossible Trinity (Trilemma)|Bộ ba bất khả thi",
      "author": "Mundell–Fleming; Obstfeld, Shambaugh and Taylor",
      "year": 1963,
      "nobel": 1999,
      "summary": "A country cannot fully sustain a fixed exchange rate, free capital movement and independent monetary policy simultaneously in the textbook benchmark.|Một nước không thể duy trì trọn vẹn tỷ giá cố định, vốn tự do và tiền tệ độc lập cùng lúc trong chuẩn giáo khoa.",
      "mechanism": "With a credible peg and freely mobile comparable capital, domestic rates are tied to foreign rates under parity assumptions. An independent rate target requires either exchange-rate adjustment or constraints on capital arbitrage. Real-world regimes allow degrees of flexibility and policy autonomy, not only three discrete choices.|Với neo đáng tin và vốn tương đương di chuyển tự do, lãi nội gắn lãi ngoại theo giả định ngang giá. Mục tiêu lãi độc lập cần tỷ giá điều chỉnh hoặc hạn chế arbitrage vốn. Chế độ thực có mức linh hoạt và tự chủ khác nhau, không chỉ ba lựa chọn rời rạc.",
      "formula": "Ideal peg + zero expected depreciation + zero risk premium ⇒ i_d≈i_f",
      "variables": "Foreign rate=4%, domestic desired rate=2%. Under a perfectly credible peg and frictionless mobility, the 2 pp differential cannot persist for identical risk instruments without adjustment. Reserves, capital controls or exchange-rate flexibility may absorb pressure, but costs differ.|Lãi ngoại=4%, lãi nội mong muốn=2%. Với neo hoàn toàn đáng tin và vốn không ma sát, chênh 2 điểm % không thể tồn tại cho công cụ cùng rủi ro nếu không điều chỉnh. Dự trữ, kiểm soát vốn hay linh hoạt tỷ giá có thể hấp thụ áp lực, nhưng chi phí khác.",
      "evidence": "Obstfeld, Shambaugh and Taylor's interwar study tests the historical relationship between exchange-rate regimes, capital controls and monetary autonomy. The IMF's historical regime survey discusses intermediate arrangements.|Nghiên cứu giữa hai thế chiến của Obstfeld, Shambaugh và Taylor kiểm định liên hệ lịch sử chế độ tỷ giá, kiểm soát vốn và tự chủ tiền tệ. Tổng quan chế độ IMF bàn cơ chế trung gian.",
      "application": "Assess monetary-policy exposure of pegged currencies, reserve needs and financing sensitivity to foreign rates.|Đánh giá phơi nhiễm tiền tệ của đồng neo, nhu cầu dự trữ và độ nhạy tài trợ theo lãi ngoại.",
      "criticism": "Risk premiums, sterilized intervention, macroprudential policies and partial mobility permit some short-run autonomy; the benchmark does not eliminate all policy discretion.|Phần bù, can thiệp trung hòa, chính sách an toàn vĩ mô và vốn di chuyển một phần cho tự chủ ngắn hạn; chuẩn không loại mọi tùy nghi.",
      "publication": "IMF (2003), Exchange Rate Regime Choice in Historical Perspective",
      "url": "https://www.elibrary.imf.org/view/journals/001/2003/160/article-A001-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Obstfeld, Shambaugh & Taylor (2004), Monetary Sovereignty, Exchange Rates and Capital Controls",
          "url": "https://www.imf.org/External/Pubs/FT/staffp/2003/00-00/ost.pdf",
          "type": "Historical empirical study"
        }
      ],
      "related": [
        "mundell-fleming",
        "cip",
        "uip",
        "optimal-currency-area"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "optimal-currency-area",
      "title": "Optimal Currency Area (OCA)|Khu vực tiền tệ tối ưu",
      "author": "Robert Mundell; Ronald McKinnon; Peter Kenen",
      "year": 1961,
      "nobel": 1999,
      "summary": "A shared currency trades lower currency-related frictions against the loss of independent exchange-rate and monetary adjustment.|Tiền chung đánh đổi giảm ma sát tiền tệ với mất điều chỉnh tỷ giá và tiền tệ độc lập.",
      "mechanism": "Benefits include lower conversion costs and exchange-rate uncertainty. Costs are larger when member economies face asymmetric shocks and have limited labor mobility, wage flexibility or fiscal risk sharing. Openness, diversification and integration may influence both benefits and costs. No universal numeric threshold determines membership.|Lợi ích gồm giảm chi phí đổi tiền và bất định tỷ giá. Chi phí lớn hơn khi thành viên gặp cú sốc bất đối xứng và di chuyển lao động, linh hoạt lương hay chia sẻ rủi ro tài khóa hạn chế. Mở cửa, đa dạng hóa và hội nhập ảnh hưởng cả lợi ích, chi phí. Không có ngưỡng số phổ quát quyết định thành viên.",
      "formula": "Illustrative net benefit=PV(transaction and uncertainty savings)−PV(adjustment and transition costs)",
      "variables": "Assume comparable present-value savings=12 and adjustment plus transition costs=9: net benefit=3. With asymmetric-shock costs rising to 15, net=−3. These are hypothetical inputs, not a measured assessment of any currency union.|Giả định hiện giá tiết kiệm=12 và chi phí điều chỉnh cộng chuyển tiếp=9: ròng=3. Nếu chi phí cú sốc bất đối xứng tăng lên 15, ròng=−3. Đầu vào giả định, không đánh giá đo được liên minh nào.",
      "evidence": "The IMF's survey of optimum currency areas examines factor mobility, openness and fiscal transfers and notes limitations of simple criteria. Real union evaluations need empirical estimates of shocks, mobility, integration and adjustment costs.|Tổng quan IMF về khu vực tối ưu xét di chuyển nhân tố, mở cửa và chuyển giao tài khóa, nêu hạn chế tiêu chí đơn giản. Đánh giá liên minh thực cần ước lượng cú sốc, di chuyển, hội nhập và chi phí điều chỉnh.",
      "application": "Analyze regional revenue, sovereign risk and currency-mismatch exposure under a common monetary policy.|Phân tích doanh thu vùng, rủi ro chính phủ và lệch tiền tệ dưới chính sách tiền chung.",
      "criticism": "Integration can change shock correlation and trade endogenously; political and institutional arrangements matter. Stability, efficiency and distribution are distinct evaluation criteria.|Hội nhập có thể đổi tương quan cú sốc và thương mại nội sinh; thể chế và chính trị quan trọng. Ổn định, hiệu quả và phân phối là tiêu chí riêng.",
      "publication": "IMF (1975), The Theory of Optimum Currency Areas: A Survey",
      "url": "https://www.elibrary.imf.org/view/journals/024/1975/002/article-A004-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "IMF (1997), A Model of an Optimum Currency Area",
          "url": "https://www.elibrary.imf.org/view/journals/001/1997/076/article-A001-en.xml",
          "type": "Theoretical extension"
        },
        {
          "title": "IMF — Exchange Rate Regime Choice",
          "url": "https://www.elibrary.imf.org/view/journals/001/2003/160/article-A001-en.xml",
          "type": "Historical context"
        }
      ],
      "related": [
        "trilemma",
        "mundell-fleming",
        "comparative"
      ],
      "cat": "international",
      "decision": ""
    },
    {
      "id": "j-curve",
      "title": "J-Curve Effect|Hiệu ứng đường cong J",
      "author": "Stephen Magee; exchange-rate adjustment research",
      "year": 1973,
      "nobel": null,
      "summary": "A depreciation may initially worsen the trade balance before improving it as quantities and contracts adjust.|Mất giá có thể ban đầu làm xấu cán cân thương mại rồi cải thiện khi lượng và hợp đồng điều chỉnh.",
      "mechanism": "With domestic currency per foreign currency S, assume exports priced in domestic currency and imports in foreign currency. A depreciation raises domestic import costs immediately when quantities are fixed. Over time, quantities may respond to relative prices, improving the balance if demand responses are sufficient. Invoice currency and pass-through affect the initial sign.|Với S nội tệ trên ngoại tệ, giả định xuất khẩu định giá nội tệ, nhập khẩu định giá ngoại tệ. Mất giá tăng chi phí nhập nội tệ ngay khi lượng cố định. Theo thời gian, lượng có thể phản ứng giá tương đối, cải thiện cán cân nếu cầu đủ nhạy. Tiền lập hóa đơn và truyền dẫn ảnh hưởng dấu ban đầu.",
      "formula": "TB=p_x X−S p_m* M (domestic currency)",
      "variables": "Initially S=1, p_x=p_m*=1, X=M=100: TB=0. S rises to 1.1 with quantities fixed: TB=−10. Later X=112,M=90 at unchanged prices and S=1.1: TB=13. This sequence is hypothetical, not a predicted adjustment timeline. Separate the valuation effect from quantity adjustment: at S=1.1 and original volumes, imports cost 110. The later quantities X=112 and M=90 imply export revenue 112 and import expenditure 99, so TB=13; relative to the immediate balance −10, the improvement 23 comprises 12 more export revenue and 11 less import spending. This accounting assumes unchanged invoice prices; if import contracts are fixed in domestic currency, the immediate valuation effect may be absent.|Ban đầu S=1, p_x=p_m*=1, X=M=100: TB=0. S tăng 1,1 giữ lượng: TB=−10. Sau X=112,M=90 giữ giá và S=1,1: TB=13. Chuỗi giả định, không dự báo thời gian điều chỉnh. Tách tác động định giá khỏi điều chỉnh lượng: tại S=1,1 và lượng cũ, nhập khẩu tốn 110. Lượng sau X=112 và M=90 cho thu xuất khẩu 112 và chi nhập khẩu 99, nên TB=13; so với cán cân tức thời −10, cải thiện 23 gồm thu xuất tăng 12 và chi nhập giảm 11. Hạch toán này giả định giá hóa đơn không đổi; nếu hợp đồng nhập cố định bằng nội tệ, tác động định giá tức thời có thể không có.",
      "evidence": "IMF (2016) reviews mixed evidence: Bayoumi and Faruqee find results consistent with delayed adjustment, whereas Rose and Yellen do not find support for a J-curve in their study. The pattern is not universal. The IMF's October 2015 WEO chapter estimates trade-price and volume responses using historical data. Its average net-export improvement following depreciation is not itself evidence of an initial deterioration followed by recovery; identifying a J-curve requires a time profile of responses.|IMF 2016 tổng quan bằng chứng hỗn hợp: Bayoumi và Faruqee thấy phù hợp điều chỉnh trễ, còn Rose và Yellen không tìm hỗ trợ đường J trong nghiên cứu. Mẫu không phổ quát. Chương WEO tháng 10/2015 của IMF ước lượng phản ứng giá và lượng thương mại từ dữ liệu lịch sử. Mức cải thiện xuất khẩu ròng bình quân sau mất giá không tự chứng minh suy giảm ban đầu rồi phục hồi; nhận dạng đường J cần quỹ đạo phản ứng theo thời gian.",
      "application": "Model contract repricing, imported input costs and volume elasticity separately when forecasting exporter and importer cash flows.|Mô hình định giá lại hợp đồng, chi phí đầu vào nhập và co giãn lượng riêng khi dự báo dòng tiền xuất nhập.",
      "criticism": "Pass-through, pricing currency, initial balance, supply capacity and global value chains can change the path or prevent improvement.|Truyền dẫn, tiền định giá, cán cân ban đầu, năng lực cung và chuỗi giá trị có thể đổi quỹ đạo hoặc ngăn cải thiện.",
      "publication": "IMF (2016), External Adjustment in Oil Exporters",
      "url": "https://www.elibrary.imf.org/view/journals/001/2016/107/article-A001-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "IMF (2015), Exchange Rates and Trade Flows: Disconnected?",
          "url": "https://www.elibrary.imf.org/display/book/9781513520735/ch003.xml",
          "type": "Empirical policy research"
        }
      ],
      "related": [
        "marshall-lerner",
        "ppp",
        "mundell-fleming"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "marshall-lerner",
      "title": "Marshall–Lerner Condition|Điều kiện Marshall–Lerner",
      "author": "Alfred Marshall; Abba Lerner",
      "year": 1944,
      "nobel": null,
      "summary": "With initial trade balance and standard price assumptions, depreciation improves the trade balance locally if the sum of absolute export and import demand elasticities exceeds one.|Với cán cân ban đầu cân bằng và giả định giá chuẩn, mất giá cải thiện cán cân cục bộ nếu tổng trị tuyệt đối co giãn cầu xuất và nhập lớn hơn một.",
      "mechanism": "Assume export prices fixed in domestic currency, import prices fixed in foreign currency, full pass-through to buyers, initial balanced trade and sufficient supply. A small depreciation raises export volume and reduces import volume but increases domestic unit import price. The volume effects must exceed the price effect.|Giả định giá xuất cố định nội tệ, giá nhập cố định ngoại tệ, truyền dẫn đầy đủ đến người mua, thương mại ban đầu cân bằng và cung đủ. Mất giá nhỏ tăng lượng xuất và giảm lượng nhập nhưng tăng giá nhập đơn vị nội tệ. Tác động lượng phải vượt tác động giá.",
      "formula": "At balanced trade: dTB≈V(η_x+η_m−1)dS/S; η_x,η_m≥0",
      "variables": "Initial export/import value V=100 each, small depreciation 2%, elasticities .7 and .6: first-order dTB≈100×(.7+.6−1)×.02=.6. If elasticities .2 and .3, dTB≈−1. These are local approximations, not exact large-shock predictions. For initially unequal export and import values Xv and Mv under the same price and elasticity assumptions, the local derivative becomes dTB≈[η_x Xv+(η_m−1)Mv]dS/S. With Xv=60, Mv=100, η_x=.7, η_m=.6, a 2% depreciation improves the balance by about .04 even though the elasticity sum is 1.3; with Xv=40 and Mv=100 it worsens by .24 despite the same sum. The familiar sum-above-one condition is specific to initially balanced trade.|Giá trị xuất/nhập ban đầu V=100 mỗi bên, mất giá nhỏ 2%, co giãn 0,7 và 0,6: dTB bậc nhất≈0,6. Nếu co giãn 0,2 và 0,3, dTB≈−1. Đây là xấp xỉ cục bộ, không dự báo chính xác cú sốc lớn. Với giá trị xuất và nhập ban đầu Xv và Mv khác nhau dưới cùng giả định giá và độ co giãn, đạo hàm cục bộ thành dTB≈[η_x Xv+(η_m−1)Mv]dS/S. Với Xv=60, Mv=100, η_x=0,7, η_m=0,6, mất giá 2% cải thiện cán cân khoảng 0,04 dù tổng co giãn 1,3; với Xv=40 và Mv=100, cán cân xấu đi 0,24 dù tổng không đổi. Điều kiện tổng lớn hơn một quen thuộc dành riêng cho thương mại cân bằng ban đầu.",
      "evidence": "IMF (2016) reports Leigh et al. (2015) find conditions consistent with improvement for much but not all of a broad country sample. Elasticities differ by product and adjustment horizon. The IMF's 2015 WEO estimates that a 10% real effective depreciation is associated on average with higher real net exports equal to 1.5% of GDP, with considerable country variation. This is an estimated aggregate response, not the elasticity sum itself; price pass-through, trade balance and global value chains complicate the textbook condition.|IMF 2016 nêu Leigh và cộng sự 2015 thấy điều kiện phù hợp cải thiện ở phần lớn nhưng không toàn bộ mẫu nhiều nước. Co giãn khác theo sản phẩm và kỳ điều chỉnh. WEO 2015 của IMF ước lượng mất giá hiệu lực thực 10% đi cùng xuất khẩu ròng thực tăng bình quân tương đương 1,5% GDP, khác biệt đáng kể giữa nước. Đây là phản ứng tổng hợp ước lượng, không phải tổng độ co giãn; truyền dẫn giá, cán cân thương mại và chuỗi giá trị làm phức tạp điều kiện sách giáo khoa.",
      "application": "Stress-test trade balance and sector revenues using short- and long-run volume sensitivities, not depreciation alone.|Kiểm tra cán cân và doanh thu ngành bằng độ nhạy lượng ngắn, dài hạn, không chỉ mất giá.",
      "criticism": "Initial imbalance, partial pass-through, endogenous prices, supply constraints and income responses change the formula. Do not apply the balanced-trade threshold mechanically. Diagnostic: the sum of elasticities above one predicts a positive first-order balance response to small depreciation only under the benchmark assumptions. Short-run contracted volumes can respond differently from long-run elasticities; test trade imbalance and pass-through separately.|Mất cân đối ban đầu, truyền dẫn một phần, giá nội sinh, giới hạn cung và phản ứng thu nhập đổi công thức. Không áp ngưỡng cân bằng máy móc. Chẩn đoán: tổng co giãn lớn hơn một dự báo phản ứng cán cân bậc nhất dương trước mất giá nhỏ chỉ dưới giả định chuẩn. Khối lượng hợp đồng ngắn hạn có thể phản ứng khác co giãn dài hạn; kiểm tra mất cân đối và truyền dẫn riêng.",
      "publication": "IMF (2016), External Adjustment in Oil Exporters",
      "url": "https://www.elibrary.imf.org/view/journals/001/2016/107/article-A001-en.xml",
      "sourceType": "secondary",
      "references": [
        {
          "title": "IMF (2015), Exchange Rates Still Matter For Trade",
          "url": "https://www.imf.org/en/news/articles/2015/09/28/04/53/sores092815b",
          "type": "Empirical policy research"
        }
      ],
      "related": [
        "j-curve",
        "elasticity",
        "mundell-fleming"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "currency-crisis",
      "title": "Currency Crisis Theory|Lý thuyết khủng hoảng tiền tệ",
      "author": "Paul Krugman; Maurice Obstfeld; later balance-sheet models",
      "year": 1979,
      "nobel": null,
      "summary": "Currency crises can reflect inconsistent policies, self-fulfilling expectations or amplification through foreign-currency liabilities.|Khủng hoảng tiền tệ có thể phản ánh chính sách không nhất quán, kỳ vọng tự thực hiện hoặc khuếch đại qua nợ ngoại tệ.",
      "mechanism": "First-generation models emphasize reserve loss under incompatible domestic credit and fixed exchange-rate policies. Second-generation models emphasize government's trade-off between peg defense and other objectives, allowing multiple equilibria. Third-generation models emphasize balance-sheet mismatches, capital flows and financial distress. These mechanisms may coexist.|Mô hình thế hệ một nhấn mạnh mất dự trữ dưới tín dụng nội và neo tỷ giá không tương thích. Thế hệ hai nhấn mạnh đánh đổi chính phủ giữa bảo vệ neo và mục tiêu khác, cho đa cân bằng. Thế hệ ba nhấn mạnh lệch bảng cân đối, dòng vốn và kiệt quệ. Các cơ chế có thể đồng tồn tại.",
      "formula": "Domestic value of FX debt=D_f×S; illustrative reserve change=net FX inflows−net FX outflows",
      "variables": "A firm owes 100 foreign units; S rises from 1 to 1.3, raising domestic debt value 100→130 (+30%) absent hedges or repayment. If reserves=50 and net outflow=5 per month, mechanical exhaustion time=10 months at constant flows; actual crises can occur earlier or not at all. Net currency exposure matters: suppose foreign-currency debt is 100 and foreign-currency assets are 60, both measured in the same foreign unit and with no valuation changes except FX. Domestic depreciation from S=1 to 1.3 increases gross debt by 30 but gross foreign assets by 18, worsening net FX liabilities by only 12. Maturity and liquidity mismatches can still cause distress even if net currency exposure is small; an illiquid foreign asset cannot necessarily repay short-term debt.|Doanh nghiệp nợ 100 ngoại tệ; S tăng 1 lên 1,3, nợ nội tệ 100→130 (+30%) nếu không phòng hộ hay trả nợ. Dự trữ=50, dòng ra ròng=5/tháng, thời gian cạn cơ học=10 tháng nếu dòng cố định; khủng hoảng thực có thể sớm hơn hoặc không xảy ra. Phơi nhiễm ngoại tệ ròng quan trọng: giả sử nợ ngoại tệ 100 và tài sản ngoại tệ 60, cùng đơn vị ngoại tệ và không đổi định giá ngoài tỷ giá. Nội tệ mất giá từ S=1 lên 1,3 tăng nợ gộp 30 nhưng tăng tài sản ngoại tệ gộp 18, khiến nợ ngoại tệ ròng xấu đi chỉ 12. Chênh lệch kỳ hạn và thanh khoản vẫn có thể gây khó khăn dù phơi nhiễm ròng nhỏ; tài sản ngoại tệ kém thanh khoản không nhất thiết trả được nợ ngắn hạn.",
      "evidence": "IMF Leading Indicators of Currency Crises (1998) examines warning indicators; later IMF comparative and crisis surveys discuss differing mechanisms and limited predictive performance. Indicators are probabilistic, not a crisis countdown.|IMF Leading Indicators of Currency Crises 1998 xét chỉ báo cảnh báo; tổng quan và nghiên cứu so sánh sau bàn cơ chế khác nhau và giới hạn dự báo. Chỉ báo mang tính xác suất, không đếm ngược khủng hoảng.",
      "application": "Assess currency mismatches, reserve adequacy, rollover risk, hedging and liquidity under adverse scenarios.|Đánh giá lệch tiền tệ, đủ dự trữ, rủi ro đảo nợ, phòng hộ và thanh khoản dưới kịch bản xấu.",
      "criticism": "Policy responses, contingent credit lines, capital controls, expectations and measurement uncertainty change outcomes. Reserve or debt ratios alone cannot establish a crisis probability.|Phản ứng chính sách, hạn mức tín dụng dự phòng, kiểm soát vốn, kỳ vọng và bất định đo đổi kết quả. Chỉ tỷ lệ dự trữ hay nợ không xác lập xác suất khủng hoảng.",
      "publication": "Krugman (1979), A Model of Balance-of-Payments Crises",
      "url": "https://stonecenter.gc.cuny.edu/publications/a-model-of-balance-of-payment-crises/",
      "sourceType": "original",
      "references": [
        {
          "title": "IMF (1998), Leading Indicators of Currency Crises",
          "url": "https://www.elibrary.imf.org/view/journals/024/1998/004/article-A001-en.xml",
          "type": "Empirical study"
        },
        {
          "title": "IMF (2013), Financial Crises: Explanations, Types, and Implications",
          "url": "https://www.elibrary.imf.org/abstract/journals/001/2013/028/article-A001-en.xml",
          "type": "Research review"
        }
      ],
      "related": [
        "trilemma",
        "mundell-fleming",
        "financial-accelerator",
        "debt-deflation",
        "market-funding-liquidity"
      ],
      "cat": "international",
      "decision": "The Currency Squeeze"
    },
    {
      "id": "malthus",
      "title": "Malthusian Population Theory|Lý thuyết dân số Malthus",
      "author": "Thomas Robert Malthus",
      "year": 1798,
      "nobel": null,
      "summary": "In a land-constrained agrarian economy, higher income can induce population growth that erodes gains in output per person.|Trong nền kinh tế nông nghiệp giới hạn đất, thu nhập cao hơn có thể thúc đẩy dân số tăng, làm xói mòn tăng sản lượng đầu người.",
      "mechanism": "With fixed land and diminishing labor productivity, population growth can push income per person toward a subsistence benchmark. If fertility or survival rises with income, a productivity shock may temporarily raise income, then support a larger population. Modern demographic transitions can reverse this mechanism.|Với đất cố định và năng suất lao động cận biên giảm, tăng dân số có thể đẩy thu nhập đầu người về chuẩn sinh tồn. Nếu sinh sản hoặc sống sót tăng theo thu nhập, cú sốc năng suất có thể tạm tăng thu nhập rồi nuôi dân số lớn hơn. Chuyển đổi nhân khẩu hiện đại có thể đảo cơ chế.",
      "formula": "Illustration Y=A L^α T^(1−α); y=Y/L=A(T/L)^(1−α), 0<α<1",
      "variables": "With T=100, L=100, A=1, α=.5, y=1. A rises to 1.2 and L stays fixed: y=1.2. If population later rises to 144, y returns to 1. This is a conditional stationary-income illustration, not a population forecast.|Với T=100,L=100,A=1,α=0,5, y=1. A tăng 1,2, L cố định: y=1,2. Nếu dân số sau tăng 144, y trở về 1. Đây là minh họa thu nhập dừng có điều kiện, không dự báo dân số.",
      "evidence": "Ashraf and Galor (2011) compare preindustrial societies and find land productivity and technological advancement associated with higher population density rather than statistically significant higher per-capita income in their historical sample. Historical data and identification assumptions limit inference.|Ashraf và Galor (2011) so các xã hội tiền công nghiệp, thấy năng suất đất và tiến bộ công nghệ liên hệ mật độ dân số cao hơn thay vì thu nhập đầu người cao hơn có ý nghĩa thống kê trong mẫu lịch sử. Dữ liệu và giả định nhận dạng giới hạn suy luận.",
      "application": "Distinguish total market size from per-capita purchasing power and examine resource constraints in long-horizon scenarios.|Tách quy mô thị trường tổng khỏi sức mua đầu người, xét ràng buộc tài nguyên trong kịch bản dài hạn.",
      "criticism": "Technological progress, contraception, education, demographic transition and trade can break the feedback. Subsistence is not a universal fixed income level.|Công nghệ, tránh thai, giáo dục, chuyển đổi nhân khẩu và thương mại có thể phá phản hồi. Sinh tồn không phải mức thu nhập cố định phổ quát.",
      "publication": "Malthus (1798), An Essay on the Principle of Population",
      "url": "https://www.econlib.org/library/Malthus/malPop.html?to_print=true",
      "sourceType": "original",
      "references": [
        {
          "title": "Ashraf & Galor (2011), Dynamics and Stagnation in the Malthusian Epoch",
          "url": "https://www.nber.org/papers/w17037",
          "type": "Historical empirical study"
        }
      ],
      "related": [
        "classical",
        "solow",
        "human-capital"
      ],
      "cat": "growth",
      "decision": ""
    },
    {
      "id": "harrod-domar",
      "title": "Harrod–Domar Growth Model|Mô hình tăng trưởng Harrod–Domar",
      "author": "Roy Harrod; Evsey Domar",
      "year": 1939,
      "nobel": null,
      "summary": "A fixed capital-output relationship links investment requirements to output growth in a stylized planning model.|Quan hệ vốn–sản lượng cố định nối nhu cầu đầu tư với tăng trưởng trong mô hình kế hoạch giản lược.",
      "mechanism": "Harrod distinguishes warranted growth from natural growth and studies instability; Domar examines investment's demand and capacity effects. The common planning simplification assumes fixed capital-output ratio v, savings share s and full utilization. With gross saving and proportional depreciation, net capital accumulation determines potential growth. It is not a universal causal law of aid or investment.|Harrod phân biệt tăng trưởng bảo đảm với tự nhiên và xét bất ổn; Domar xét tác động cầu và công suất của đầu tư. Giản lược kế hoạch chung giả định tỷ lệ vốn–sản lượng v cố định, tiết kiệm s và sử dụng hết công suất. Với tiết kiệm gộp và khấu hao tỷ lệ, tích lũy ròng quyết định tăng trưởng tiềm năng. Không phải quy luật nhân quả phổ quát của viện trợ hay đầu tư.",
      "formula": "With K=vY and dK/dt=sY−δK: g=s/v−δ; target s=v(g+δ)",
      "variables": "s=.24,v=3,δ=.04 gives g=.04 (4%). Target growth 6% requires s=3×(.06+.04)=.30, under the same assumptions. This ignores endogenous technology, utilization and factor substitution.|s=0,24,v=3,δ=0,04 cho g=0,04 (4%). Mục tiêu 6% cần s=3×(0,06+0,04)=0,30 theo cùng giả định. Bỏ qua công nghệ nội sinh, công suất và thay thế nhân tố.",
      "evidence": "Easterly (1999) critically examines the financing-gap approach used by international financial institutions. The assumed relationship between aid, investment and growth is not a reliable mechanical planning rule. Solow's Nobel lecture explains his response to fixed-coefficient growth models.|Easterly (1999) phản biện cách tiếp cận khoảng thiếu vốn của các định chế tài chính quốc tế. Quan hệ giả định viện trợ, đầu tư và tăng trưởng không phải quy tắc kế hoạch cơ học đáng tin. Bài Nobel Solow giải thích phản ứng với mô hình hệ số cố định.",
      "application": "Use capital-intensity and replacement-investment scenarios to estimate capacity needs, with sensitivity to efficiency and utilization.|Dùng kịch bản thâm dụng vốn và đầu tư thay thế để ước lượng công suất cần, kiểm tra độ nhạy hiệu quả và sử dụng.",
      "criticism": "Fixed v is restrictive; savings do not automatically become productive investment. Demand, institutions, capital quality and technology matter. Diagnostic: s=24%, v=3 and δ=4% give 4% illustrative growth. A target of 6% requires 30% gross saving under the same assumptions. If the implied saving exceeds 100%, the target is infeasible in this simple resource model; do not treat it as a funding recommendation.|v cố định là giả định chặt; tiết kiệm không tự thành đầu tư năng suất. Cầu, thể chế, chất lượng vốn và công nghệ quan trọng. Chẩn đoán: s=24%, v=3 và δ=4% cho tăng trưởng minh họa 4%. Mục tiêu 6% cần tiết kiệm gộp 30% cùng giả định. Nếu tỷ lệ suy ra vượt 100%, mục tiêu không khả thi trong mô hình nguồn lực đơn giản; không coi đó là khuyến nghị tài trợ.",
      "publication": "Harrod 1939 — historical research review",
      "url": "https://doi.org/10.1111/ecoj.12224",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Easterly (1999), The Ghost of Financing Gap",
          "url": "https://www.sciencedirect.com/science/article/pii/S0304387899000474",
          "type": "Empirical critique"
        },
        {
          "title": "Solow — Nobel lecture",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1987/solow/lecture/",
          "type": "Theoretical context"
        }
      ],
      "related": [
        "solow",
        "multiplier",
        "ramsey"
      ],
      "cat": "growth",
      "decision": "Expansion at the Top of the Cycle"
    },
    {
      "id": "ramsey",
      "title": "Ramsey–Cass–Koopmans Growth Model|Mô hình tăng trưởng Ramsey–Cass–Koopmans",
      "author": "Frank Ramsey; David Cass; Tjalling Koopmans",
      "year": 1965,
      "nobel": null,
      "summary": "Optimal growth makes saving an endogenous choice balancing current consumption against future consumption.|Tăng trưởng tối ưu coi tiết kiệm là lựa chọn nội sinh cân bằng tiêu dùng hiện tại và tương lai.",
      "mechanism": "In a continuous-time representative-household benchmark with CRRA utility, perfect foresight and no population or technology growth, maximize discounted lifetime utility subject to capital accumulation. The consumption Euler equation links growth to net return relative to impatience. A transversality condition and feasibility select the optimal path; the Euler equation alone does not solve it.|Trong chuẩn hộ đại diện thời gian liên tục, lợi ích CRRA, dự báo hoàn hảo và không tăng dân số/công nghệ, tối đa lợi ích đời chiết khấu dưới tích lũy vốn. Phương trình Euler nối tăng tiêu dùng với lợi tức ròng so với mức thiếu kiên nhẫn. Điều kiện ngang và khả thi chọn quỹ đạo tối ưu; chỉ Euler không giải toàn bộ.",
      "formula": "dk/dt=f(k)−c−δk; (dc/dt)/c=[f′(k)−δ−ρ]/θ",
      "variables": "If marginal product=.12, depreciation=.04, time preference ρ=.03 and curvature θ=2, instantaneous consumption growth=(.12−.04−.03)/2=.025, or 2.5% per year. At a stationary interior point f′(k)=δ+ρ=.07. This is a local condition, not the full transition. For a separate stationary example f(k)=√k, δ=.04, ρ=.03, θ=2 and no population or technology growth, f′(k)=.5/√k. The modified golden-rule condition gives k*=(.5/.07)²≈51.02 and c*=√k*−.04k*≈5.10. The consumption-maximizing golden-rule capital instead solves f′(k)=δ, yielding k_GR=156.25 and c_GR=6.25. A positive rate of time preference explains why the Ramsey stationary allocation need not maximize steady consumption; the optimal transition also satisfies the transversality condition.|Nếu sản phẩm cận biên=0,12, khấu hao=0,04, ρ=0,03 và độ cong θ=2, tăng tiêu dùng tức thời=(0,12−0,04−0,03)/2=0,025, hay 2,5%/năm. Tại điểm dừng nội f′(k)=δ+ρ=0,07. Đây là điều kiện cục bộ, không toàn bộ chuyển tiếp. Với ví dụ trạng thái dừng riêng f(k)=√k, δ=0,04, ρ=0,03, θ=2 và không tăng dân số hay công nghệ, f′(k)=0,5/√k. Điều kiện quy tắc vàng sửa đổi cho k*=(0,5/0,07)²≈51,02 và c*=√k*−0,04k*≈5,10. Vốn quy tắc vàng tối đa tiêu dùng lại giải f′(k)=δ, cho k_GR=156,25 và c_GR=6,25. Mức ưu tiên thời gian dương giải thích vì sao phân bổ dừng Ramsey không nhất thiết tối đa tiêu dùng dừng; đường chuyển tiếp tối ưu còn thỏa điều kiện ngang cuối.",
      "evidence": "Carroll's Johns Hopkins notes derive the optimal-growth Euler condition. This is a theoretical teaching benchmark; measuring preferences and identifying the aggregate consumption response require empirical evidence separate from the derivation. A 2015 Economic Journal review situates Ramsey's original 1928 saving problem in later optimal-growth and household-consumption theory. Its historical and mathematical analysis does not estimate a universal rate of time preference or intertemporal elasticity.|Ghi chú Johns Hopkins của Carroll suy ra Euler tăng trưởng tối ưu. Đây là chuẩn giảng dạy lý thuyết; đo sở thích và nhận dạng phản ứng tiêu dùng tổng hợp cần bằng chứng riêng với suy luận. Tổng quan Economic Journal 2015 đặt bài toán tiết kiệm 1928 của Ramsey trong lý thuyết tăng trưởng tối ưu và tiêu dùng hộ về sau. Phân tích lịch sử và toán học không ước lượng tỷ lệ ưu tiên thời gian hay độ co giãn liên thời gian phổ quát.",
      "application": "Compare reinvestment and consumption paths, distinguishing social or household optimization from corporate capital-budgeting rules.|So quỹ đạo tái đầu tư và tiêu dùng, tách tối ưu xã hội/hộ khỏi quy tắc ngân sách vốn doanh nghiệp.",
      "criticism": "Representative agents, perfect foresight and complete markets omit heterogeneity, borrowing constraints and shocks. Parameter calibration affects results.|Tác nhân đại diện, dự báo hoàn hảo và thị trường đầy đủ bỏ khác biệt, hạn chế vay và cú sốc. Hiệu chỉnh tham số ảnh hưởng kết quả.",
      "publication": "Carroll — Ramsey/Cass–Koopmans Model lecture notes",
      "url": "https://www.econ2.jhu.edu/people/ccarroll/Public/LectureNotes/Growth/RamseyCassKoopmans/",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Frank Ramsey's A Mathematical Theory of Saving (2015 review)",
          "url": "https://academic.oup.com/ej/article/125/583/269/5077211",
          "type": "Theoretical review"
        }
      ],
      "related": [
        "solow",
        "harrod-domar",
        "consumption-capm",
        "life-cycle",
        "climate-iam"
      ],
      "cat": "growth",
      "decision": ""
    },
    {
      "id": "endogenous-growth",
      "title": "Endogenous Growth & Knowledge Accumulation|Tăng trưởng nội sinh và tích lũy tri thức",
      "author": "Paul Romer; Robert Lucas",
      "year": 1990,
      "nobel": 2018,
      "summary": "Knowledge creation, human capital and innovation incentives can make long-run growth depend on economic decisions.|Tạo tri thức, vốn nhân lực và động lực đổi mới có thể khiến tăng trưởng dài hạn phụ thuộc quyết định kinh tế.",
      "mechanism": "Romer's model treats ideas as nonrival and partly excludable; R&D decisions respond to expected profits, while knowledge can benefit multiple producers. A simple AK benchmark separately assumes constant aggregate returns to reproducible capital. AK is not Romer's full variety-expansion model.|Mô hình Romer coi ý tưởng không cạnh tranh sử dụng và loại trừ một phần; R&D phản ứng lợi nhuận kỳ vọng, tri thức có thể có lợi nhiều nhà sản xuất. Chuẩn AK đơn giản giả định lợi suất tổng không đổi với vốn tái tạo. AK không phải mô hình mở rộng chủng loại đầy đủ Romer.",
      "formula": "Illustrative AK model Y=AK; dK/dt=sAK−δK; g=sA−δ",
      "variables": "A=.4 per year, s=.25, δ=.05 gives g=.05 (5%) per year. Raising s to .30 increases benchmark g to 7%. This is the aggregate AK special case; a richer R&D model requires distinct knowledge production and market structure. Contrast growth effects: with A=.4 and δ=.05, moving s from .25 to .30 increases the AK continuous growth rate from .05 to .07. With equal initial K and unchanged parameters, the ratio of capital paths after 10 years is exp[(.07−.05)×10]≈1.2214. Unlike a Solow level effect, the log gap grows linearly over time in this special case. Constant aggregate returns to reproducible capital and fixed A are essential here; this is not a forecast of the return on any individual investment.|A=0,4/năm,s=0,25,δ=0,05 cho g=0,05 (5%)/năm. Tăng s=0,30 làm g chuẩn lên 7%. Đây là trường hợp AK tổng hợp; mô hình R&D phong phú cần sản xuất tri thức và cấu trúc thị trường riêng. So sánh tác động tăng trưởng: với A=0,4 và δ=0,05, tăng s từ 0,25 lên 0,30 nâng tốc độ tăng liên tục AK từ 0,05 lên 0,07. Cùng K ban đầu và tham số không đổi, tỷ số hai đường vốn sau 10 năm là exp[(0,07−0,05)×10]≈1,2214. Khác tác động mức Solow, chênh lệch log tăng tuyến tính theo thời gian trong trường hợp riêng này. Hiệu suất không đổi đối với vốn có thể tái tạo và A cố định là thiết yếu; đây không phải dự báo lợi suất đầu tư cá nhân.",
      "evidence": "Romer (1990) develops a theoretical account of intentional technology creation. Aghion et al. (2005) study competition and innovation, showing that incentives can depend on market structure. Neither result implies every R&D expense creates a predictable growth increment.|Romer (1990) xây giải thích lý thuyết tạo công nghệ có chủ đích. Aghion và cộng sự (2005) nghiên cứu cạnh tranh và đổi mới, cho thấy động lực có thể tùy cấu trúc thị trường. Không hàm ý mọi chi R&D tạo mức tăng trưởng dự đoán được.",
      "application": "Assess innovation budgets, spillovers, intellectual-property economics and sustainable productivity scenarios; avoid treating all R&D as successful investment.|Đánh giá ngân sách đổi mới, lan tỏa, kinh tế sở hữu trí tuệ và kịch bản năng suất bền vững; tránh coi mọi R&D thành công.",
      "criticism": "Scale effects, research productivity, knowledge measurement, institutions and diffusion are contested; constant-return AK assumptions are restrictive.|Hiệu ứng quy mô, năng suất nghiên cứu, đo tri thức, thể chế và khuếch tán còn tranh luận; giả định AK lợi suất không đổi chặt.",
      "publication": "Romer (1990), Endogenous Technological Change",
      "url": "https://www.nber.org/papers/w3210",
      "sourceType": "original",
      "references": [
        {
          "title": "Aghion et al. (2005), Competition and Innovation",
          "url": "https://www.nber.org/papers/w9269",
          "type": "Empirical research"
        }
      ],
      "related": [
        "solow",
        "human-capital",
        "creative-destruction",
        "aghion-howitt"
      ],
      "cat": "growth",
      "decision": "Expansion at the Top of the Cycle"
    },
    {
      "id": "human-capital",
      "title": "Human Capital Theory|Lý thuyết vốn nhân lực",
      "author": "Theodore Schultz; Gary Becker",
      "year": 1961,
      "nobel": 1979,
      "summary": "Education, training and health can build productive capabilities, generating future private and social returns.|Giáo dục, đào tạo và sức khỏe có thể xây năng lực sản xuất, tạo lợi tức tư nhân và xã hội tương lai.",
      "mechanism": "Human-capital investment involves direct expenses and forgone earnings. It can raise future productivity, wages or health-related work capacity. Separate general skills usable across employers from firm-specific skills. The return depends on skill demand, quality, opportunity cost and who captures the benefits.|Đầu tư vốn nhân lực gồm chi phí trực tiếp và thu nhập bỏ lỡ. Có thể nâng năng suất, lương hoặc khả năng lao động nhờ sức khỏe. Tách kỹ năng chung dùng qua hãng và kỹ năng đặc thù hãng. Lợi tức phụ thuộc cầu kỹ năng, chất lượng, chi phí cơ hội và ai nhận lợi ích.",
      "formula": "NPV=−C₀+Σ ΔCFₜ/(1+r)^t",
      "variables": "Training costs 100 today, including forgone income. Incremental net income=50 in each of three years, discount rate 5%: NPV≈36.16. Benefits and costs are hypothetical, with no terminal benefit assumed. Distinguish private return from causal productivity gain. In a simple log-wage regression ln(w)=a+bS+controls+error, a schooling coefficient b=.08 corresponds to an exact conditional wage difference exp(.08)−1≈8.33% for one additional year, not automatically an 8% causal return or an investment IRR. Selection on ability, signaling, tuition and foregone earnings can change the interpretation. A credible causal design and a cash-flow calculation answer different questions.|Đào tạo tốn 100 hôm nay gồm thu nhập bỏ lỡ. Thu nhập ròng tăng thêm=50 mỗi năm trong ba năm, lãi chiết khấu 5%: NPV≈36,16. Lợi ích và chi phí giả định, không tính lợi ích sau kỳ cuối. Phân biệt lợi suất tư nhân với tăng năng suất nhân quả. Trong hồi quy log lương đơn giản ln(w)=a+bS+biến kiểm soát+sai số, hệ số học vấn b=0,08 tương ứng chênh lệch lương có điều kiện chính xác exp(0,08)−1≈8,33% cho thêm một năm học, không tự động là lợi suất nhân quả 8% hay IRR đầu tư. Chọn mẫu theo năng lực, tín hiệu, học phí và thu nhập bỏ lỡ có thể đổi cách diễn giải. Thiết kế nhân quả đáng tin và tính dòng tiền trả lời hai câu hỏi khác nhau.",
      "evidence": "Psacharopoulos and Patrinos (2018) synthesize 1,120 estimates across 139 countries and report average private schooling returns around 9%. Estimates differ by context and method; selection and signaling complicate causal interpretation.|Psacharopoulos và Patrinos (2018) tổng hợp 1.120 ước lượng ở 139 nước và báo lợi tức tư nhân bình quân đi học khoảng 9%. Ước lượng khác theo bối cảnh và phương pháp; chọn lọc và tín hiệu làm phức tạp nhân quả.",
      "application": "Evaluate training expenditure, retention, employee productivity and skill shortages. Human capital is an economic concept, not an automatic balance-sheet asset.|Đánh giá chi đào tạo, giữ nhân viên, năng suất và thiếu kỹ năng. Vốn nhân lực là khái niệm kinh tế, không tự là tài sản bảng cân đối.",
      "criticism": "Ability, family background, credential signaling, labor-market discrimination and externalities complicate wage-based returns. Not all education has the same payoff.|Năng lực, gia đình, tín hiệu chứng chỉ, phân biệt thị trường lao động và ngoại tác làm phức tạp lợi tức theo lương. Không mọi giáo dục có cùng lợi ích.",
      "publication": "Schultz (1979), Nobel lecture on development and human capital",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1979/schultz/lecture/",
      "sourceType": "original",
      "references": [
        {
          "title": "Psacharopoulos & Patrinos (2018), Returns to Investment in Education",
          "url": "https://www.tandfonline.com/doi/full/10.1080/09645292.2018.1484426",
          "type": "Research review"
        }
      ],
      "related": [
        "signaling",
        "endogenous-growth",
        "opportunity-cost",
        "labor-supply",
        "gender-earnings-gap"
      ],
      "cat": "growth",
      "decision": ""
    },
    {
      "id": "creative-destruction",
      "title": "Creative Destruction|Phá hủy sáng tạo",
      "author": "Joseph Schumpeter",
      "year": 1942,
      "nobel": null,
      "summary": "Innovation creates new products, methods and businesses while displacing existing technologies and economic rents.|Đổi mới tạo sản phẩm, phương pháp và doanh nghiệp mới đồng thời thay thế công nghệ và địa tô kinh tế hiện có.",
      "mechanism": "Distinguish the historical Schumpeterian perspective from the formal Aghion–Howitt model. New techniques can lower cost or improve quality and shift demand away from incumbents. Entry and exit reallocate resources, potentially raising aggregate productivity even while specific firms and workers lose. Temporary innovation rents can motivate research but may also discourage entry.|Tách quan điểm lịch sử Schumpeter khỏi mô hình hình thức Aghion–Howitt. Kỹ thuật mới có thể giảm chi phí hoặc tăng chất lượng và chuyển cầu khỏi hãng cũ. Gia nhập và rời ngành tái phân bổ nguồn lực, có thể tăng năng suất tổng dù hãng và lao động cụ thể chịu thiệt. Địa tô đổi mới tạm thời tạo động lực nghiên cứu nhưng cũng có thể cản gia nhập.",
      "formula": "Aggregate labor productivity = Σ employment shareᵢ × output per workerᵢ",
      "variables": "Incumbent productivity=10 and entrant=20; entrant employment share rises from .2 to .5, holding each productivity fixed. Aggregate productivity rises from 12 to 15 (+25%) solely by reallocation. Transition costs and distribution are omitted. Separate within-sector improvement from reallocation: initially employment shares are .8 incumbent and .2 entrant with productivities 10 and 20, aggregate 12. Later shares are .5/.5 and productivities 12/22, aggregate 17. An exact sequential decomposition at initial shares gives within effect .8×2+.2×2=2; reallocation at final productivities gives (−.3)×12+.3×22=3; total change 5. Alternative orderings can allocate interaction terms differently when productivity changes differ. Productivity growth is not a complete welfare measure.|Năng suất hãng cũ=10, hãng mới=20; tỷ trọng lao động hãng mới tăng 0,2 lên 0,5, giữ năng suất từng hãng. Năng suất tổng tăng 12 lên 15 (+25%) chỉ do tái phân bổ. Bỏ chi phí chuyển tiếp và phân phối. Tách cải thiện nội ngành khỏi tái phân bổ: ban đầu tỷ trọng lao động 0,8 doanh nghiệp cũ và 0,2 doanh nghiệp mới, năng suất 10 và 20, tổng hợp 12. Sau đó tỷ trọng 0,5/0,5 và năng suất 12/22, tổng hợp 17. Phân rã tuần tự chính xác theo tỷ trọng đầu kỳ cho tác động nội bộ 0,8×2+0,2×2=2; tái phân bổ theo năng suất cuối kỳ cho (−0,3)×12+0,3×22=3; tổng tăng 5. Thứ tự khác có thể phân bổ tương tác khác khi thay đổi năng suất không đồng đều. Tăng năng suất không đo đầy đủ phúc lợi.",
      "evidence": "Aghion, Akcigit and Howitt (2015) review firm dynamics and competition implications of Schumpeterian growth research. Aghion et al. (2005) examine an inverted-U relationship between competition and innovation; it is not a universal policy threshold.|Aghion, Akcigit và Howitt (2015) tổng quan động lực hãng và hàm ý cạnh tranh của tăng trưởng Schumpeter. Aghion và cộng sự (2005) xét quan hệ chữ U ngược giữa cạnh tranh và đổi mới; không phải ngưỡng chính sách phổ quát.",
      "application": "Analyze disruption risk, changing industry margins, intangible investment and incumbent reinvention in long-run business scenarios.|Phân tích rủi ro thay thế, biên ngành đổi, đầu tư vô hình và tái tạo hãng cũ trong kịch bản dài hạn.",
      "criticism": "Replacement need not raise welfare when externalities, unemployment costs or market power dominate. Innovation and productivity measures are imperfect.|Thay thế không nhất thiết tăng phúc lợi khi ngoại tác, chi phí thất nghiệp hay quyền lực thị trường lấn át. Đo đổi mới và năng suất không hoàn hảo.",
      "publication": "Aghion, Akcigit & Howitt (2015), The Schumpeterian Growth Paradigm",
      "url": "https://www.annualreviews.org/content/journals/10.1146/annurev-economics-080614-115412",
      "sourceType": "secondary",
      "references": [
        {
          "title": "Aghion et al. (2005), Competition and Innovation",
          "url": "https://www.nber.org/papers/w9269",
          "type": "Empirical research"
        }
      ],
      "related": [
        "schumpeterian",
        "aghion-howitt",
        "endogenous-growth",
        "melitz"
      ],
      "cat": "growth",
      "decision": "Expansion at the Top of the Cycle"
    },
    {
      "id": "aghion-howitt",
      "title": "Aghion–Howitt Innovation Model|Mô hình đổi mới Aghion–Howitt",
      "author": "Philippe Aghion; Peter Howitt",
      "year": 1992,
      "nobel": 2025,
      "summary": "Quality-improving innovations arrive stochastically and replace previous leading technologies; research incentives determine growth in equilibrium.|Đổi mới tăng chất lượng đến ngẫu nhiên và thay công nghệ dẫn đầu trước; động lực nghiên cứu quyết định tăng trưởng cân bằng.",
      "mechanism": "In a simplified quality ladder, innovations arrive as a Poisson process with rate λ, increasing productivity by factor γ>1. The full model determines research effort and innovation arrival endogenously from expected rents and displacement risk. Unlike a constant AK technology, growth arises through discrete innovation steps.|Trong thang chất lượng giản lược, đổi mới đến theo Poisson tốc độ λ, tăng năng suất theo hệ số γ>1. Mô hình đầy đủ xác định nỗ lực nghiên cứu và tốc độ đổi mới nội sinh theo địa tô kỳ vọng và rủi ro thay thế. Khác công nghệ AK không đổi, tăng trưởng qua bước đổi mới rời rạc.",
      "formula": "E[Δ ln A]/Δt=λ ln γ; expected level growth rate (instantaneous)=λ(γ−1)",
      "variables": "λ=.3 per year, γ=1.2 gives expected log growth .3 ln(1.2)=.05470 (5.47%/year); expected level grows at continuous rate .06 (6%). The probability of at least one innovation in one year is 1−e^(−.3)≈25.92%. λ is fixed only in this illustration. Over one year in the stated Poisson ladder, the probability of zero jumps is exp(−.3)≈.7408 and of exactly one jump is .3exp(−.3)≈.2222; two or more occur with probability≈.0369. Expected A_1/A_0=exp[.3(1.2−1)]≈1.06184, while exp(E[ln(A_1/A_0)])=exp(.3ln(1.2))≈1.05622. The expected level and exponentiated expected log differ because the exponential is nonlinear. Neither number is a realized annual growth guarantee.|λ=0,3/năm, γ=1,2 cho tăng log kỳ vọng 0,3 ln(1,2)=0,05470 (5,47%/năm); mức kỳ vọng tăng theo tốc độ liên tục 0,06 (6%). Xác suất ít nhất một đổi mới trong năm=1−e^(−0,3)≈25,92%. λ chỉ cố định trong minh họa. Trong một năm của thang Poisson đã nêu, xác suất không có bước nhảy là exp(−0,3)≈0,7408 và đúng một bước là 0,3exp(−0,3)≈0,2222; hai bước trở lên có xác suất≈0,0369. Kỳ vọng A_1/A_0=exp[0,3(1,2−1)]≈1,06184, còn exp(E[ln(A_1/A_0)])=exp(0,3ln(1,2))≈1,05622. Mức kỳ vọng và hàm mũ của log kỳ vọng khác vì hàm mũ phi tuyến. Cả hai không bảo đảm tăng trưởng thực hiện hằng năm.",
      "evidence": "Aghion and Howitt (1992) establish the theoretical quality-ladder mechanism. Their model allows laissez-faire growth above or below the social optimum, depending on opposing externalities. Competition and innovation research tests related predictions but does not identify this illustrative λ.|Aghion và Howitt (1992) xây cơ chế thang chất lượng lý thuyết. Mô hình cho tăng trưởng thị trường tự do cao hoặc thấp hơn tối ưu xã hội tùy ngoại tác đối nghịch. Nghiên cứu cạnh tranh và đổi mới kiểm định dự đoán liên quan nhưng không nhận dạng λ minh họa.",
      "application": "Build scenarios for R&D arrival risk, technology obsolescence and competitive rent duration; distinguish expected log growth from expected productivity levels.|Xây kịch bản rủi ro đổi mới R&D, lỗi thời công nghệ và thời gian địa tô cạnh tranh; phân biệt tăng log kỳ vọng với mức năng suất kỳ vọng.",
      "criticism": "Constant jump sizes and Poisson arrivals simplify reality; research uncertainty, diffusion, patent rules and business-stealing effects complicate estimation and welfare. Diagnostic: with annual arrival intensity 0.3, the chance of at least one innovation is about 25.9%, not 30%. Expected log growth and growth of expected productivity levels differ because compounding is nonlinear; neither guarantees realized growth.|Bước nhảy cố định và đến Poisson giản lược thực tế; bất định nghiên cứu, khuếch tán, luật sáng chế và chiếm thị phần làm phức tạp ước lượng, phúc lợi. Chẩn đoán: cường độ đổi mới năm 0,3 cho xác suất ít nhất một đổi mới khoảng 25,9%, không phải 30%. Tăng log kỳ vọng và tăng mức năng suất kỳ vọng khác nhau do lũy kế phi tuyến; không đại lượng nào bảo đảm tăng trưởng thực hiện.",
      "publication": "Aghion & Howitt (1992), A Model of Growth Through Creative Destruction",
      "url": "https://www.nber.org/papers/w3223",
      "sourceType": "original",
      "references": [
        {
          "title": "Harvard repository — published paper record",
          "url": "https://dash.harvard.edu/entities/publication/73120378-cb4d-6bd4-e053-0100007fdf3b",
          "type": "Bibliographic record"
        }
      ],
      "related": [
        "creative-destruction",
        "schumpeterian",
        "endogenous-growth"
      ],
      "cat": "growth",
      "decision": ""
    },
    {
      "id": "lewis",
      "title": "Lewis Dual-Sector Model|Mô hình hai khu vực Lewis",
      "author": "W. Arthur Lewis",
      "year": 1954,
      "nobel": 1979,
      "summary": "Development can transfer labor from a low-productivity traditional sector to a capital-accumulating modern sector.|Phát triển có thể chuyển lao động từ khu vực truyền thống năng suất thấp sang khu vực hiện đại tích lũy vốn.",
      "mechanism": "The traditional sector supplies labor at a relatively stable wage while surplus labor is available. Modern-sector profits may be reinvested, expanding employment and production. At the Lewis turning point, surplus labor is exhausted and further labor demand raises wages. Marginal productivity, wages and average productivity are distinct.|Khu vực truyền thống cung lao động với lương tương đối ổn định khi còn lao động dư. Lợi nhuận hiện đại có thể tái đầu tư, mở rộng việc làm và sản xuất. Tại điểm ngoặt Lewis, lao động dư cạn và cầu thêm làm lương tăng. Năng suất cận biên, lương và năng suất bình quân là khác nhau.",
      "formula": "Illustrative aggregate output change ΔY=ΔL(MP_modern−MP_traditional), holding marginal products fixed",
      "variables": "Ten workers move; each adds 8 output in modern sector and reduces traditional output by 2. Net output gain=10×(8−2)=60, ignoring transition costs and capital requirements. This is a local reallocation calculation, not a solved Lewis equilibrium. Allow the traditional marginal product to rise as surplus labor disappears: in a hypothetical transfer, the first ten workers each add 8 modern output and cost 2 traditional output (net 60); the next ten still add 8 each but cost 7 traditional output (net 10). If the next worker costs more than 8 traditional units, further movement lowers output absent other changes. This is a piecewise marginal-product example, not an estimate of the Lewis turning point, which concerns the exhaustion of surplus labor and wage dynamics.|Mười lao động chuyển; mỗi người thêm 8 sản lượng hiện đại và giảm 2 truyền thống. Sản lượng ròng tăng=10×(8−2)=60, bỏ chi phí chuyển và nhu cầu vốn. Đây là tính tái phân bổ cục bộ, không nghiệm cân bằng Lewis. Cho sản phẩm cận biên truyền thống tăng khi lao động dư thừa cạn: trong chuyển dịch giả định, mười người đầu mỗi người thêm 8 sản lượng hiện đại và mất 2 truyền thống (ròng 60); mười người sau vẫn thêm 8 nhưng mất 7 truyền thống (ròng 10). Nếu người tiếp theo làm mất hơn 8 đơn vị truyền thống, chuyển thêm làm giảm sản lượng nếu các yếu tố khác không đổi. Đây là ví dụ sản phẩm cận biên từng đoạn, không ước lượng điểm ngoặt Lewis vốn liên quan cạn lao động dư thừa và diễn biến lương.",
      "evidence": "The UN retrospective describes the traditional-to-modern transfer as Lewis's key contribution. The model's historical relevance motivates testing sector productivity, migration and wage trends; the article is historical context rather than an identified estimate of a turning point.|Bài hồi cứu Liên Hợp Quốc mô tả chuyển truyền thống sang hiện đại là đóng góp chính của Lewis. Tính liên quan lịch sử thúc đẩy kiểm định năng suất ngành, di cư và lương; bài là bối cảnh lịch sử chứ không ước lượng nhận dạng điểm ngoặt.",
      "application": "Assess labor-intensive manufacturing, urbanization, wage pressure and capital needs across development stages.|Đánh giá sản xuất thâm dụng lao động, đô thị hóa, áp lực lương và nhu cầu vốn qua giai đoạn phát triển.",
      "criticism": "Informal urban jobs, skill mismatch, migration costs, agricultural productivity and capital-intensive automation complicate the two-sector mechanism.|Việc đô thị phi chính thức, lệch kỹ năng, chi phí di cư, năng suất nông nghiệp và tự động hóa thâm dụng vốn làm phức tạp cơ chế hai khu vực.",
      "publication": "Lewis (1954), Economic Development with Unlimited Supplies of Labour",
      "url": "https://doi.org/10.1111/j.1467-9957.1954.tb00021.x",
      "sourceType": "original",
      "references": [
        {
          "title": "United Nations — W. Arthur Lewis: Pioneer of Development Economics",
          "url": "https://www.un.org/en/chronicle/article/w-arthur-lewis-pioneer-development-economics",
          "type": "Historical context"
        }
      ],
      "related": [
        "human-capital",
        "malthus",
        "solow"
      ],
      "cat": "growth",
      "decision": ""
    },
    {
      "id": "big-push",
      "cat": "growth",
      "title": "Big Push Theory|Lý thuyết cú hích lớn",
      "author": "Paul Rosenstein-Rodan; Kevin Murphy, Andrei Shleifer & Robert Vishny",
      "year": 1989,
      "nobel": null,
      "summary": "Coordinated investments may overcome demand spillovers and fixed costs that make isolated industrial investments unprofitable.|Đầu tư phối hợp có thể vượt qua ngoại tác cầu và chi phí cố định khiến đầu tư công nghiệp riêng lẻ không có lãi.",
      "mechanism": "One factory pays wages that create demand for other factories. With increasing returns and complementary demand, both low-investment and high-investment equilibria can exist. Coordination is valuable only if the complementary projects actually generate net surplus.|Một nhà máy trả lương tạo cầu cho các nhà máy khác. Với lợi suất tăng và cầu bổ trợ, có thể tồn tại cân bằng đầu tư thấp và cao. Phối hợp chỉ có giá trị nếu dự án bổ trợ tạo thặng dư ròng.",
      "formula": "Illustrative profit π_i = m(q₀ + s I_j) − F, I_j ∈ {0,1}",
      "variables": "With margin m=2, base demand q₀=30, extra demand s=30 and fixed cost F=100, isolated profit is −40, coordinated profit is +20 per factory. This is a two-project illustration, not the original general equilibrium model.|Biên m=2, cầu cơ sở q₀=30, cầu bổ sung s=30 và chi phí cố định F=100: lợi nhuận riêng lẻ −40, phối hợp +20 mỗi nhà máy. Đây là minh họa hai dự án, không phải mô hình cân bằng tổng thể gốc.",
      "evidence": "Murphy, Shleifer and Vishny formalize coordination failure in industrialization. The model establishes a possibility, not evidence that every industrial subsidy raises welfare.|Murphy, Shleifer và Vishny mô hình hóa thất bại phối hợp trong công nghiệp hóa. Mô hình chứng minh khả năng, không chứng minh mọi trợ cấp công nghiệp tăng phúc lợi.",
      "application": "Evaluate infrastructure, supplier clusters and synchronized capacity decisions; compare the social benefits with fiscal costs and displacement of existing firms.|Đánh giá hạ tầng, cụm nhà cung cấp và quyết định công suất đồng bộ; so lợi ích xã hội với chi phí ngân sách và thay thế doanh nghiệp hiện hữu.",
      "criticism": "Governments may choose poor projects; imported inputs, weak local demand and capacity constraints can destroy complementarities. Private coordination or phased experiments may be cheaper.|Chính phủ có thể chọn sai dự án; nhập khẩu đầu vào, cầu nội địa yếu và hạn chế công suất có thể phá tính bổ trợ. Phối hợp tư nhân hoặc thử nghiệm từng bước có thể rẻ hơn.",
      "publication": "Murphy, Shleifer & Vishny (1989), Industrialization and the Big Push",
      "url": "https://www.nber.org/papers/w2708",
      "sourceType": "original",
      "related": [
        "lewis",
        "creative-destruction",
        "input-output"
      ],
      "references": [
        {
          "title": "Journal of Political Economy — published article",
          "url": "https://www.journals.uchicago.edu/doi/10.1086/261641",
          "type": "Bibliographic record"
        }
      ],
      "decision": ""
    },
    {
      "id": "poverty-trap",
      "cat": "growth",
      "title": "Poverty Traps|Bẫy nghèo",
      "author": "Development economics literature; Aart Kraay & David McKenzie",
      "year": 2014,
      "nobel": null,
      "summary": "Low resources may perpetuate low future resources through thresholds or self-reinforcing constraints, rather than merely slow growth.|Nguồn lực thấp có thể duy trì nguồn lực tương lai thấp qua ngưỡng hoặc ràng buộc tự củng cố, không chỉ tăng trưởng chậm.",
      "mechanism": "Credit restrictions, malnutrition or fixed start-up costs may prevent a household from reaching a higher-productivity opportunity. A dynamic trap requires persistent dependence on initial conditions, not simply observing poverty twice.|Hạn chế tín dụng, suy dinh dưỡng hoặc chi phí khởi nghiệp cố định có thể ngăn hộ tiếp cận cơ hội năng suất cao. Bẫy động cần sự phụ thuộc lâu dài vào điều kiện ban đầu, không chỉ quan sát nghèo hai lần.",
      "formula": "Illustrative wealth map wₜ₊₁ = 0.8wₜ+10 if wₜ<100; 0.8wₜ+40 otherwise",
      "variables": "Low fixed point is 50 and high fixed point is 200; starting at 90 yields 82, at 110 yields 128. A one-time transfer crossing the threshold may change trajectory in this toy map. No empirical threshold is asserted. In the toy map, the low branch has w_t=50+.8^t(w_0−50) and the high branch w_t=200+.8^t(w_0−200) while the branch remains valid. Starting at 90, a transfer of 9 leaves wealth 99 and next wealth 89.2; a transfer of 10 reaches threshold 100 and next wealth 120. The sharp difference depends on the imposed discontinuous threshold; real interventions require evidence of persistent heterogeneous responses and net benefits, not merely a fitted threshold.|Điểm cố định thấp 50, cao 200; bắt đầu 90 cho 82, bắt đầu 110 cho 128. Chuyển giao một lần vượt ngưỡng có thể đổi quỹ đạo trong mô hình minh họa. Không khẳng định ngưỡng thực nghiệm. Trong ánh xạ minh họa, nhánh thấp có w_t=50+0,8^t(w_0−50) và nhánh cao w_t=200+0,8^t(w_0−200) khi còn thuộc nhánh. Từ 90, chuyển giao 9 cho tài sản 99 và kỳ sau 89,2; chuyển giao 10 đạt ngưỡng 100 và kỳ sau 120. Chênh lệch mạnh phụ thuộc ngưỡng gián đoạn đặt sẵn; can thiệp thực cần bằng chứng phản ứng khác biệt bền vững và lợi ích ròng, không chỉ ngưỡng khớp dữ liệu.",
      "evidence": "Kraay and McKenzie review heterogeneous evidence for poverty-trap mechanisms. Balboni et al. (2022) study a randomized asset transfer in rural Bangladesh and follow 6,000 initially very poor households over 11 years. They report evidence consistent with an initial asset threshold separating accumulation and occupational trajectories. The result supports a trap mechanism in this setting, not a universal threshold across countries or households; the threshold interpretation also depends on model and measurement choices.|Kraay và McKenzie tổng quan bằng chứng khác nhau về cơ chế bẫy nghèo. Balboni và cộng sự (2022) nghiên cứu chuyển giao tài sản ngẫu nhiên ở nông thôn Bangladesh và theo dõi 6.000 hộ ban đầu rất nghèo trong 11 năm. Họ ghi nhận bằng chứng phù hợp ngưỡng tài sản ban đầu phân tách quỹ đạo tích lũy và nghề nghiệp. Kết quả hỗ trợ cơ chế bẫy trong bối cảnh này, không phải ngưỡng phổ quát giữa quốc gia hay hộ; diễn giải ngưỡng còn tùy mô hình và đo lường.",
      "application": "Test targeted capital, nutrition or credit interventions against a credible counterfactual; measure persistence after support ends.|Kiểm định hỗ trợ vốn, dinh dưỡng hoặc tín dụng có mục tiêu với đối chứng đáng tin cậy; đo tính bền vững sau khi hỗ trợ kết thúc.",
      "criticism": "Thresholds can be heterogeneous, temporary or absent; selection and regression to the mean can mimic a trap. Transfers need not be cost-effective everywhere.|Ngưỡng có thể khác nhau, tạm thời hoặc không tồn tại; lựa chọn mẫu và hồi quy về trung bình có thể giả dạng bẫy. Chuyển giao không nhất thiết hiệu quả chi phí ở mọi nơi.",
      "publication": "Kraay & McKenzie (2014), Do Poverty Traps Exist? Assessing the Evidence",
      "url": "https://doi.org/10.1257/jep.28.3.127",
      "sourceType": "review",
      "related": [
        "big-push",
        "human-capital",
        "lewis",
        "rct",
        "consumption-poverty",
        "cumulative-causation"
      ],
      "references": [
        {
          "title": "Balboni et al. (2022), Why Do People Stay Poor?",
          "url": "https://www.nber.org/papers/w29340",
          "type": "Randomized transfer and longitudinal research"
        }
      ],
      "decision": ""
    },
    {
      "id": "kuznets",
      "cat": "growth",
      "title": "Kuznets Curve|Đường cong Kuznets",
      "author": "Simon Kuznets",
      "year": 1955,
      "nobel": 1971,
      "summary": "The original hypothesis describes an inverted-U relationship between development and income inequality, not an inevitable path.|Giả thuyết gốc mô tả quan hệ chữ U ngược giữa phát triển và bất bình đẳng thu nhập, không phải con đường tất yếu.",
      "mechanism": "Early structural transformation can widen wage gaps as workers shift from agriculture to industry. Later education, policy, labor-market changes and broader access to assets may reduce inequality. The mechanisms are distinct from the environmental Kuznets hypothesis.|Chuyển dịch cơ cấu ban đầu có thể tăng chênh lệch lương khi lao động rời nông nghiệp sang công nghiệp. Giáo dục, chính sách, thị trường lao động và tiếp cận tài sản rộng hơn về sau có thể giảm bất bình đẳng. Cơ chế khác giả thuyết Kuznets môi trường.",
      "formula": "Illustrative G(x)=a+bx+cx², c<0; turning point x*=−b/(2c)",
      "variables": "Let x=ln(income/income₀), a=.30, b=.12, c=−.03. The turning point is x=2 and G=.42; at x=1 or 3, G=.39. This illustrative Gini curve is meaningful only within a plausible income range.|Cho x=ln(thu nhập/thu nhập₀), a=0,30, b=0,12, c=−0,03. Điểm ngoặt x=2 và G=0,42; tại x=1 hoặc 3, G=0,39. Đường Gini minh họa chỉ có nghĩa trong miền thu nhập hợp lý.",
      "evidence": "Kuznets's historical paper proposed the pattern from limited data. The Nobel award recognized his broader empirical growth research, not a universal curve. Cross-country and within-country paths need not agree.|Bài lịch sử của Kuznets đề xuất mẫu hình từ dữ liệu hạn chế. Nobel ghi nhận nghiên cứu tăng trưởng thực nghiệm rộng hơn, không phải đường cong phổ quát. Quỹ đạo giữa và trong quốc gia không nhất thiết giống nhau.",
      "application": "Assess distributional outcomes alongside GDP growth; examine sector wages, top-income shares and tax-transfer changes.|Đánh giá phân phối cùng tăng trưởng GDP; xem lương theo ngành, tỷ trọng thu nhập nhóm đầu và thay đổi thuế-chuyển giao.",
      "criticism": "An inverted U can reflect sample composition or omitted policy factors. Gini measures may hide top-income changes and cannot by themselves identify causality.|Chữ U ngược có thể phản ánh thành phần mẫu hoặc chính sách bỏ sót. Gini có thể che khuất biến động thu nhập nhóm đầu và không tự nhận dạng nhân quả.",
      "publication": "Kuznets (1955), Economic Growth and Income Inequality",
      "url": "https://www.jstor.org/stable/1811581",
      "sourceType": "original",
      "related": [
        "lewis",
        "human-capital"
      ],
      "references": [
        {
          "title": "Kuznets — Nobel lecture on modern economic growth",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1971/kuznets/lecture/",
          "type": "Primary source"
        }
      ],
      "decision": ""
    },
    {
      "id": "capability-approach",
      "cat": "growth",
      "title": "Capability Approach|Cách tiếp cận năng lực thực chất",
      "author": "Amartya Sen; Martha Nussbaum",
      "year": 1999,
      "nobel": 1998,
      "summary": "Development concerns people's real opportunities to pursue valued ways of living, not income or achieved outcomes alone.|Phát triển quan tâm cơ hội thực chất để con người theo đuổi cách sống có giá trị, không chỉ thu nhập hay kết quả đã đạt.",
      "mechanism": "Resources are converted into feasible functionings through personal, social and environmental conditions. Capabilities are available choices; functionings are achieved states. Two people with equal income may have very different access to mobility, education or health.|Nguồn lực chuyển thành các trạng thái hoạt động khả thi qua điều kiện cá nhân, xã hội và môi trường. Năng lực là lựa chọn sẵn có; functioning là trạng thái đạt được. Hai người cùng thu nhập có thể khác xa về tiếp cận đi lại, giáo dục hoặc sức khỏe.",
      "formula": "No universal scalar formula; illustrative accessible options ratio = feasible valued options / assessed options",
      "variables": "If two households each have 4 assessed transport options and can genuinely use 3 versus 1, illustrative access is 75% versus 25%. This is a local indicator, not Sen's capability index or a complete welfare ranking.|Nếu hai hộ cùng có 4 phương án đi lại được đánh giá và thực sự dùng được 3 so với 1, tiếp cận minh họa 75% so với 25%. Đây là chỉ báo cục bộ, không phải chỉ số năng lực của Sen hay xếp hạng phúc lợi đầy đủ.",
      "evidence": "The Stanford Encyclopedia explains the distinction between capabilities and functionings and the framework's normative role. Sen's 1998 award covers wider welfare economics contributions. UNDP's HDI combines indicators of health, education and income as a development measure beyond output alone. HDI is an operational composite, not a complete measure of individual capabilities, freedom or inequality.|Stanford Encyclopedia giải thích khác biệt năng lực và functioning cùng vai trò chuẩn tắc. Nobel 1998 của Sen ghi nhận đóng góp rộng hơn cho kinh tế học phúc lợi. HDI của UNDP kết hợp chỉ báo sức khỏe, giáo dục và thu nhập để đo phát triển ngoài sản lượng. HDI là chỉ số tổng hợp vận hành được, không phải thước đo đầy đủ năng lực thực chất, tự do hoặc bất bình đẳng cá nhân.",
      "application": "Evaluate affordability, accessibility and agency alongside income; do not infer equal opportunity from equal spending.|Đánh giá khả năng chi trả, tiếp cận và quyền tự quyết cùng thu nhập; không suy ra cơ hội ngang nhau từ chi tiêu ngang nhau.",
      "criticism": "Choosing dimensions, weights and measurement thresholds is ethically and empirically difficult; a single composite index may conceal trade-offs.|Chọn chiều đo, trọng số và ngưỡng khó về đạo đức lẫn thực nghiệm; một chỉ số tổng hợp có thể che khuất đánh đổi.",
      "publication": "Sen (1999), Development as Freedom — scholarly overview",
      "url": "https://plato.stanford.edu/entries/capability-approach/",
      "sourceType": "review",
      "related": [
        "human-capital",
        "poverty-trap",
        "kuznets",
        "pareto"
      ],
      "references": [
        {
          "title": "UNDP — Human Development Index",
          "url": "https://hdr.undp.org/data-center/human-development-index",
          "type": "Official statistical framework"
        }
      ],
      "decision": ""
    },
    {
      "id": "institutions-development",
      "cat": "growth",
      "title": "Institutions and Long-Run Development|Thể chế và phát triển dài hạn",
      "author": "Daron Acemoglu; Simon Johnson; James A. Robinson",
      "year": 2001,
      "nobel": 2024,
      "summary": "Rules and enforcement shape incentives to invest, innovate and share economic opportunities; institutions may be endogenous to political power.|Quy tắc và thực thi định hình động lực đầu tư, đổi mới và chia sẻ cơ hội kinh tế; thể chế có thể nội sinh với quyền lực chính trị.",
      "mechanism": "Credible property rights and constraints on expropriation can raise expected investment returns. Political institutions influence who sets economic rules; incumbents may resist reforms that threaten their rents. Cross-country correlation alone cannot isolate the institutional effect.|Quyền tài sản đáng tin và giới hạn tịch thu có thể tăng lợi tức đầu tư kỳ vọng. Thể chế chính trị ảnh hưởng ai đặt quy tắc kinh tế; nhóm đương quyền có thể chống cải cách đe dọa địa tô. Tương quan xuyên quốc gia không tự tách tác động thể chế.",
      "formula": "Illustrative project NPV=−I+(1−p)CF/(1+r), assuming zero recovery on expropriation",
      "variables": "With I=100, CF=130 and r=.10, p=.05 gives NPV=12.27; p=.25 gives −11.36. This one-period example isolates a hypothetical risk, not a causal estimate of institutional reform.|I=100, CF=130 và r=0,10, p=0,05 cho NPV=12,27; p=0,25 cho −11,36. Ví dụ một kỳ cô lập rủi ro giả định, không phải ước lượng nhân quả cải cách thể chế.",
      "evidence": "Acemoglu, Johnson and Robinson (2001) use historical colonial variation in an instrumental-variable design. Its interpretation depends on instrument validity, historical measurement and exclusion assumptions; the 2024 award recognizes broader institutions research.|Acemoglu, Johnson và Robinson (2001) dùng biến thiên thuộc địa lịch sử trong thiết kế biến công cụ. Diễn giải phụ thuộc tính hợp lệ, đo lường lịch sử và giả định loại trừ; Nobel 2024 ghi nhận nghiên cứu thể chế rộng hơn.",
      "application": "Assess contract enforcement, expropriation risk, regulatory predictability and distribution of political influence in long-horizon projects.|Đánh giá thực thi hợp đồng, rủi ro tịch thu, dự đoán quy định và phân bố ảnh hưởng chính trị trong dự án dài hạn.",
      "criticism": "Institutions are multidimensional; geography, state capacity and human capital may interact with them. Reforming a formal law need not change actual enforcement.|Thể chế đa chiều; địa lý, năng lực nhà nước và vốn nhân lực có thể tương tác. Sửa luật chính thức không nhất thiết thay đổi thực thi.",
      "publication": "Acemoglu, Johnson & Robinson (2001), The Colonial Origins of Comparative Development",
      "url": "https://doi.org/10.1257/aer.91.5.1369",
      "sourceType": "original",
      "related": [
        "coase",
        "commons",
        "big-push",
        "north-institutions",
        "property-rights",
        "path-dependence",
        "instrumental-variables"
      ],
      "references": [
        {
          "title": "NBER working paper version",
          "url": "https://www.nber.org/papers/w7771",
          "type": "Working paper"
        }
      ],
      "decision": ""
    },
    {
      "id": "middle-income-trap",
      "cat": "growth",
      "title": "Middle-Income Trap|Bẫy thu nhập trung bình",
      "author": "World Bank development research",
      "year": 2024,
      "nobel": null,
      "summary": "Growth may decelerate when an investment-led strategy no longer closes the productivity gap with advanced economies.|Tăng trưởng có thể giảm tốc khi chiến lược dựa vào đầu tư không còn thu hẹp khoảng cách năng suất với nền kinh tế tiên tiến.",
      "mechanism": "Capital accumulation faces diminishing returns; adopting foreign technologies and building local innovation capacity may become more important. The World Bank's 2024 report discusses investment, infusion and innovation as evolving strategies, not a mechanical threshold rule.|Tích lũy vốn có lợi suất giảm dần; tiếp nhận công nghệ nước ngoài và năng lực đổi mới nội địa có thể quan trọng hơn. Báo cáo World Bank 2024 bàn đầu tư, tiếp nhận và đổi mới như chiến lược tiến hóa, không phải quy tắc ngưỡng cơ học.",
      "formula": "Relative income R=y_home/y_frontier; Rₜ=R₀[(1+g_home)/(1+g_frontier)]ᵗ",
      "variables": "Starting R=.30, growth per capita 4% at home and 2% at frontier gives R after 10 years ≈.364. If both grow 2%, R stays .30. Use comparable real per-capita income measures. Under unchanged annual per-capita growth rates, the time to reach a target relative income R* is ln(R*/R_0)/ln[(1+g_home)/(1+g_frontier)] when the growth differential is positive and R*>R_0. From .30 to .60 at 4% versus 2%, this is about 35.7 years (36 whole years). At equal growth rates there is no convergence in this calculation. Constant rates are an illustrative scenario, not an estimate of when any country will escape a trap.|Bắt đầu R=0,30, tăng trưởng đầu người 4% nội địa và 2% biên công nghệ cho R sau 10 năm ≈0,364. Nếu cả hai tăng 2%, R vẫn 0,30. Dùng thu nhập thực đầu người có thể so sánh. Với tốc độ tăng thu nhập đầu người hằng năm không đổi, thời gian đạt thu nhập tương đối mục tiêu R* là ln(R*/R_0)/ln[(1+g_home)/(1+g_frontier)] khi chênh tăng trưởng dương và R*>R_0. Từ 0,30 lên 0,60 với 4% so với 2%, khoảng 35,7 năm (36 năm nguyên). Tăng trưởng bằng nhau thì không hội tụ trong phép tính này. Tốc độ không đổi chỉ là kịch bản minh họa, không ước lượng thời điểm quốc gia nào thoát bẫy.",
      "evidence": "The World Development Report 2024 examines growth slowdowns and policy transitions using international development experience. Classification and causal identification are distinct from the illustrative catch-up calculation. Gill and Kharas (2015) review the literature a decade after introducing the term. A descriptive income category or growth slowdown does not by itself demonstrate a distinct trap mechanism; define comparison groups, time horizons and thresholds before testing one.|World Development Report 2024 xem giảm tốc và chuyển đổi chính sách dựa trên kinh nghiệm quốc tế. Phân loại và nhận dạng nhân quả khác phép tính bắt kịp minh họa. Gill và Kharas (2015) tổng quan văn liệu một thập kỷ sau khi đưa ra thuật ngữ. Nhóm thu nhập mô tả hay giảm tốc tăng trưởng không tự chứng minh cơ chế bẫy riêng; xác định nhóm so sánh, kỳ hạn và ngưỡng trước khi kiểm định.",
      "application": "Analyze whether a country's firms move from assembly toward higher-value tasks, with skills, competition, technology diffusion and innovation metrics.|Phân tích doanh nghiệp có chuyển từ lắp ráp sang nhiệm vụ giá trị cao hơn không, qua kỹ năng, cạnh tranh, khuếch tán công nghệ và đổi mới.",
      "criticism": "No universally agreed income cutoff defines a trap; demographic shifts, commodity shocks and global demand can slow growth without structural stagnation.|Không có ngưỡng thu nhập phổ quát xác định bẫy; nhân khẩu, cú sốc hàng hóa và cầu toàn cầu có thể giảm tốc mà không đình trệ cơ cấu.",
      "publication": "World Bank, World Development Report 2024: The Middle-Income Trap",
      "url": "https://www.worldbank.org/en/publication/wdr2024",
      "sourceType": "reference",
      "related": [
        "solow",
        "endogenous-growth",
        "institutions-development",
        "human-capital"
      ],
      "references": [
        {
          "title": "Gill & Kharas (2015), The middle-income trap turns ten",
          "url": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/291521468179640202",
          "type": "Literature review"
        }
      ],
      "decision": ""
    },
    {
      "id": "resource-curse",
      "cat": "growth",
      "title": "Natural Resource Curse|Lời nguyền tài nguyên",
      "author": "Richard Auty; Jeffrey Sachs & Andrew Warner",
      "year": 1995,
      "nobel": null,
      "summary": "Resource dependence can expose an economy to volatility, rent-seeking and weakened diversification; resource wealth need not reduce prosperity.|Phụ thuộc tài nguyên có thể khiến kinh tế chịu biến động, tìm kiếm địa tô và đa dạng hóa yếu; giàu tài nguyên không nhất thiết làm giảm thịnh vượng.",
      "mechanism": "Commodity revenues fluctuate and may encourage procyclical spending or competition for rents. Weak accountability can reduce productive investment. Resource dependence differs from physical abundance, and Dutch disease is only one possible channel.|Thu tài nguyên biến động, có thể khuyến khích chi tiêu thuận chu kỳ hoặc tranh địa tô. Trách nhiệm giải trình yếu có thể giảm đầu tư hiệu quả. Phụ thuộc tài nguyên khác trữ lượng vật chất, và bệnh Hà Lan chỉ là một kênh.",
      "formula": "Illustrative fiscal revenue shock ΔT/T₀ = s_R × ΔR/R₀, holding other revenues fixed",
      "variables": "If resource receipts are 40% of baseline revenue and fall 30%, total receipts fall 12%. A stabilization fund may smooth spending but does not eliminate underlying exposure.|Nếu thu tài nguyên chiếm 40% thu cơ sở và giảm 30%, tổng thu giảm 12%. Quỹ bình ổn có thể làm mượt chi tiêu nhưng không loại bỏ phơi nhiễm cơ bản.",
      "evidence": "Sachs and Warner document a negative cross-country relationship between resource-export intensity and subsequent growth in their sample. Later work debates resource measures, institutions and endogeneity; association is not proof of an unavoidable curse. Van der Ploeg (2011) surveys competing mechanisms, including volatility, institutions and Dutch disease, and the difficulty of converting exhaustible resources into other productive assets. Different resource measures and institutional contexts can yield different results; resource abundance need not cause low growth.|Sachs và Warner ghi nhận quan hệ âm giữa cường độ xuất khẩu tài nguyên và tăng trưởng sau đó trong mẫu. Nghiên cứu sau tranh luận cách đo, thể chế và nội sinh; liên hệ không chứng minh lời nguyền tất yếu. Van der Ploeg (2011) tổng quan các cơ chế cạnh tranh, gồm biến động, thể chế và bệnh Hà Lan, cùng khó khăn chuyển tài nguyên cạn kiệt thành tài sản sản xuất khác. Thước đo tài nguyên và bối cảnh thể chế khác có thể cho kết quả khác; tài nguyên dồi dào không tất yếu gây tăng trưởng thấp.",
      "application": "Stress-test sovereign revenue and debt under commodity scenarios; examine fiscal rules, savings funds and non-resource tax bases.|Kiểm tra sức chịu đựng thu ngân sách và nợ theo kịch bản hàng hóa; xem quy tắc tài khóa, quỹ tiết kiệm và cơ sở thuế phi tài nguyên.",
      "criticism": "Resource exports can reflect poor diversification rather than cause it; strong governance, investment and hedging may change outcomes substantially.|Xuất khẩu tài nguyên có thể phản ánh đa dạng hóa kém thay vì gây ra nó; quản trị tốt, đầu tư và phòng ngừa có thể thay đổi mạnh kết quả.",
      "publication": "Sachs & Warner (1995), Natural Resource Abundance and Economic Growth",
      "url": "https://www.nber.org/papers/w5398",
      "sourceType": "original",
      "related": [
        "institutions-development",
        "middle-income-trap",
        "rent-seeking"
      ],
      "references": [
        {
          "title": "Van der Ploeg (2011), Natural Resources: Curse or Blessing?",
          "url": "https://ideas.repec.org/a/aea/jeclit/v49y2011i2p366-420.html",
          "type": "Research review"
        }
      ],
      "decision": "Expansion at the Top of the Cycle"
    },
    {
      "id": "dutch-disease",
      "cat": "growth",
      "title": "Dutch Disease|Bệnh Hà Lan",
      "author": "W. Max Corden; J. Peter Neary; Michael Bruno & Jeffrey Sachs",
      "year": 1982,
      "nobel": null,
      "summary": "A booming export sector may raise domestic relative prices and shift resources away from other tradable industries.|Ngành xuất khẩu bùng nổ có thể tăng giá tương đối nội địa và kéo nguồn lực khỏi các ngành hàng hóa giao dịch khác.",
      "mechanism": "A spending effect raises demand for nontradables; a resource-movement effect draws labor or capital toward the booming sector. Real appreciation can occur through nominal appreciation or higher domestic prices. A shrinking manufacturing sector is not automatically a welfare loss.|Hiệu ứng chi tiêu tăng cầu hàng phi thương mại; hiệu ứng dịch chuyển nguồn lực hút lao động hoặc vốn vào ngành bùng nổ. Lên giá thực có thể qua lên giá danh nghĩa hoặc giá nội địa cao hơn. Công nghiệp chế biến thu hẹp không tự động là tổn thất phúc lợi.",
      "formula": "q=P_N/P_T; illustrative export margin = foreign-currency revenue × E − domestic costs, E=domestic currency per foreign currency",
      "variables": "An exporter earns 100 foreign units at E=10 and has domestic costs 800: margin 200. At E=9, unchanged costs and foreign prices yield margin 100, a 50% decline. This is a nominal exchange-rate channel, not the full general equilibrium model.|Nhà xuất khẩu thu 100 ngoại tệ tại E=10, chi phí nội tệ 800: biên 200. E=9, giá ngoại tệ và chi phí không đổi cho biên 100, giảm 50%. Đây là kênh tỷ giá danh nghĩa, không phải mô hình cân bằng tổng thể.",
      "evidence": "Bruno and Sachs develop a dynamic resource-boom allocation model. The literature distinguishes price and sector reallocation effects from the broader resource curse; measuring productivity and counterfactual growth is essential. Corden and Neary (1982) formalize sectoral adjustment in a small open economy, distinguishing resource movement and spending effects. The model predicts changes under specified assumptions; a contraction in manufacturing alone is not enough to identify a resource-boom causal effect.|Bruno và Sachs xây mô hình phân bổ động khi tài nguyên bùng nổ. Văn liệu phân biệt hiệu ứng giá và tái phân bổ ngành với lời nguyền tài nguyên rộng hơn; đo năng suất và tăng trưởng phản thực tế là thiết yếu. Corden và Neary (1982) mô hình hóa điều chỉnh ngành trong kinh tế mở nhỏ, phân biệt dịch chuyển nguồn lực và hiệu ứng chi tiêu. Mô hình dự đoán thay đổi theo giả định; riêng suy giảm chế tạo không đủ nhận dạng tác động nhân quả bùng nổ tài nguyên.",
      "application": "Stress-test non-resource exporters under appreciation and wage inflation; compare imported-input savings with domestic cost exposure.|Kiểm tra nhà xuất khẩu phi tài nguyên khi nội tệ lên giá và lương tăng; so tiết kiệm đầu vào nhập khẩu với phơi nhiễm chi phí nội địa.",
      "criticism": "Imported inputs, capital mobility, productivity spillovers and sovereign saving can offset effects. Real exchange-rate appreciation alone does not establish a harmful disease.|Đầu vào nhập khẩu, di chuyển vốn, lan tỏa năng suất và tiết kiệm quốc gia có thể bù tác động. Lên giá thực riêng lẻ không chứng minh căn bệnh có hại.",
      "publication": "Bruno & Sachs (1982), Energy and Resource Allocation: A Dynamic Model of the Dutch Disease",
      "url": "https://www.nber.org/papers/w0852",
      "sourceType": "original",
      "related": [
        "resource-curse",
        "lewis",
        "middle-income-trap"
      ],
      "references": [
        {
          "title": "Corden & Neary (1982), Booming Sector and De-Industrialisation in a Small Open Economy",
          "url": "https://academic.oup.com/ej/article/92/368/825/5220457",
          "type": "Theoretical research"
        }
      ],
      "decision": "The Currency Squeeze"
    },
    {
      "id": "property-rights",
      "cat": "institutions",
      "title": "Property Rights Theory|Lý thuyết quyền tài sản",
      "author": "Harold Demsetz; Armen Alchian",
      "year": 1967,
      "nobel": null,
      "summary": "Rights over use, exclusion, income and transfer shape incentives and resource allocation.|Quyền sử dụng, loại trừ, hưởng thu nhập và chuyển nhượng định hình động lực và phân bổ nguồn lực.",
      "mechanism": "A right is an enforceable claim, not necessarily physical possession. Demsetz emphasizes gains from internalizing external effects relative to the cost of defining and enforcing rights; private, communal and public regimes may each work under different conditions.|Quyền là yêu sách có thể thực thi, không nhất thiết là chiếm hữu vật chất. Demsetz nhấn mạnh lợi ích nội hóa ngoại tác so với chi phí xác lập và thực thi quyền; chế độ tư nhân, cộng đồng và công cộng phù hợp những điều kiện khác nhau.",
      "formula": "Illustrative net gain = avoided external damage − governance cost",
      "variables": "Avoided damage 120 and enforcement cost 45 yield net gain 75; if enforcement costs 150, net gain is −30. Include distributional effects and opportunity costs in a full assessment. Compare governance regimes on the same baseline: unmanaged annual harm is 120. Exclusive rights reduce harm to 20 but cost 45 to administer, giving total real cost 65 and net benefit 55 relative to baseline. A communal rule reduces harm to 40 and costs 15, giving total cost 55 and net benefit 65. Under these stipulated figures the communal regime is more efficient; it does not follow that communal ownership always dominates. Payments for transferable rights may redistribute income without themselves consuming resources, unlike administration or real exclusion costs.|Thiệt hại tránh được 120 và chi phí thực thi 45 cho lợi ích ròng 75; nếu chi phí 150, lợi ích ròng −30. Đánh giá đầy đủ cần xét phân phối và chi phí cơ hội. So sánh chế độ quản trị trên cùng cơ sở: thiệt hại hằng năm không quản lý là 120. Quyền độc quyền giảm thiệt hại còn 20 nhưng tốn 45 quản lý, tổng chi phí thực 65 và lợi ích ròng 55 so với cơ sở. Quy tắc cộng đồng giảm thiệt hại còn 40 và tốn 15, tổng 55 và lợi ích ròng 65. Với số giả định này, chế độ cộng đồng hiệu quả hơn; không suy rằng sở hữu cộng đồng luôn vượt trội. Khoản trả cho quyền chuyển nhượng có thể phân phối lại thu nhập mà tự nó không tiêu hao nguồn lực, khác chi phí quản lý hoặc loại trừ thực.",
      "evidence": "Demsetz (1967) offers a theory of changing rights; the historical examples motivate the mechanism but do not constitute a general causal test. His 2002 follow-up contrasts collective and private ownership.|Demsetz (1967) đề xuất lý thuyết biến đổi quyền; ví dụ lịch sử minh họa cơ chế chứ không kiểm định nhân quả tổng quát. Bài năm 2002 so sánh sở hữu tập thể và tư nhân.",
      "application": "Distinguish legal title, control, licensing, residual cash-flow rights and enforceability when evaluating an asset or joint venture.|Phân biệt giấy tờ sở hữu, quyền kiểm soát, cấp phép, quyền dòng tiền còn lại và khả năng thực thi khi đánh giá tài sản hoặc liên doanh.",
      "criticism": "Creating exclusive rights can impose exclusion and monitoring costs; unequal bargaining power and customary claims complicate reform.|Tạo quyền độc quyền có thể gây chi phí loại trừ và giám sát; quyền lực thương lượng không đều và quyền tập quán làm cải cách phức tạp.",
      "publication": "Demsetz (1967), Toward a Theory of Property Rights",
      "url": "https://www.jstor.org/stable/1821637",
      "sourceType": "original",
      "related": [
        "coase",
        "commons",
        "institutions-development",
        "incomplete-contracts"
      ],
      "references": [
        {
          "title": "Demsetz (2002), Property Rights II",
          "url": "https://doi.org/10.1086/342028",
          "type": "Follow-up research"
        }
      ],
      "decision": ""
    },
    {
      "id": "coase-theorem",
      "cat": "institutions",
      "title": "Coase Theorem & Bargaining|Định lý Coase và thương lượng",
      "author": "Ronald Coase",
      "year": 1960,
      "nobel": 1991,
      "summary": "Under restrictive conditions, parties can bargain toward efficient allocation despite external effects; initial entitlements still affect distribution.|Trong điều kiện chặt chẽ, các bên có thể thương lượng đạt phân bổ hiệu quả dù có ngoại tác; quyền ban đầu vẫn ảnh hưởng phân phối.",
      "mechanism": "If rights are clear and transferable, information is adequate, bargaining and enforcement are costless, mutually beneficial trades can internalize externalities. Allocation invariance requires additional assumptions, including absence of relevant wealth effects. Coase's central practical concern is comparing institutions with positive transaction costs.|Nếu quyền rõ và chuyển nhượng được, thông tin đủ, thương lượng và thực thi không tốn phí, giao dịch cùng có lợi có thể nội hóa ngoại tác. Tính bất biến phân bổ cần thêm giả định, gồm không có hiệu ứng tài sản đáng kể. Mối quan tâm thực tiễn của Coase là so sánh thể chế khi chi phí giao dịch dương.",
      "formula": "Potential surplus from abatement = damage avoided − abatement cost",
      "variables": "Damage 100, abatement cost 60: efficient abatement creates surplus 40. If polluter holds the right to emit, a payment between 60 and 100 can induce abatement. Bargaining cost 50 can eliminate the gains. Continuous abatement example: uncontrolled emissions are 10 units; abatement a ranges from 0 to 10. Damage is D=10(10−a) and abatement cost C=a², in common money units. Minimizing D+C gives −10+2a=0, so a*=5 and total real cost=75, versus 100 without abatement or 100 with complete abatement. With the right to emit and zero transaction costs, the victim can pay between 25 (abatement cost) and 50 (avoided damage) for five units of abatement. If the victim has the right to zero emissions, the polluter can pay between 50 (additional damage) and 75 (cost saving) to allow five units of emissions. Both arrangements yield the same real allocation in this quasilinear example but different transfers. A transaction cost above 25 can block the modeled surplus from the relevant initial allocation.|Thiệt hại 100, chi phí giảm thải 60: giảm thải hiệu quả tạo thặng dư 40. Nếu bên gây ô nhiễm có quyền phát thải, khoản trả từ 60 đến 100 có thể thúc đẩy giảm thải. Chi phí thương lượng 50 có thể triệt tiêu lợi ích. Ví dụ giảm phát thải liên tục: phát thải chưa kiểm soát 10 đơn vị; mức giảm a từ 0 đến 10. Thiệt hại D=10(10−a) và chi phí giảm C=a² cùng đơn vị tiền. Tối thiểu D+C cho −10+2a=0, nên a*=5 và tổng chi phí thực=75, so với 100 khi không giảm hoặc giảm hết. Khi bên gây ô nhiễm có quyền phát thải và chi phí giao dịch bằng 0, bên chịu hại có thể trả từ 25 (chi phí giảm) đến 50 (thiệt hại tránh được) để giảm năm đơn vị. Nếu bên chịu hại có quyền không phát thải, bên gây ô nhiễm có thể trả từ 50 (thiệt hại tăng) đến 75 (chi phí tiết kiệm) để cho phép năm đơn vị phát thải. Hai chế độ cho cùng phân bổ thực trong ví dụ tiện ích tựa tuyến tính nhưng chuyển khoản khác. Chi phí giao dịch trên 25 có thể chặn thặng dư mô hình từ phân bổ ban đầu tương ứng.",
      "evidence": "Coase (1960) analyzes reciprocal external harms and institutional alternatives. This hypothetical bargaining interval is a benchmark, not a measured field result.|Coase (1960) phân tích tác hại ngoại tác có tính qua lại và lựa chọn thể chế. Khoảng thương lượng giả định là chuẩn so sánh, không phải kết quả thực địa.",
      "application": "Compare liability, contracts, Pigouvian taxes and regulation for a dispute; include administrative and bargaining costs.|So sánh trách nhiệm pháp lý, hợp đồng, thuế Pigou và quy định trong tranh chấp; tính chi phí hành chính và thương lượng.",
      "criticism": "Many affected parties, strategic holdouts, asymmetric information and wealth effects can invalidate the benchmark. Efficiency is not equivalent to fairness.|Nhiều bên bị ảnh hưởng, giữ quyền chiến lược, thông tin bất cân xứng và hiệu ứng tài sản có thể làm chuẩn không còn đúng. Hiệu quả không đồng nghĩa công bằng.",
      "publication": "Coase (1960), The Problem of Social Cost",
      "url": "https://doi.org/10.1086/466560",
      "sourceType": "original",
      "related": [
        "coase",
        "property-rights",
        "pigou",
        "nash-bargaining"
      ],
      "references": [
        {
          "title": "University of Chicago repository",
          "url": "https://chicagounbound.uchicago.edu/journal_articles/3178/",
          "type": "Primary source"
        }
      ],
      "decision": ""
    },
    {
      "id": "north-institutions",
      "cat": "institutions",
      "title": "North's Institutional Change|Biến đổi thể chế theo North",
      "author": "Douglass C. North",
      "year": 1990,
      "nobel": 1993,
      "summary": "Formal rules, informal norms and enforcement jointly influence incentives and evolve through historical processes.|Quy tắc chính thức, chuẩn mực phi chính thức và thực thi cùng ảnh hưởng động lực và tiến hóa qua lịch sử.",
      "mechanism": "Institutions are rules of the game; organizations are actors operating within and attempting to change them. Learning, beliefs, bargaining power and complementary institutions may produce gradual or discontinuous change. This framework concerns the evolution of rules, distinct from identifying their causal effect on GDP.|Thể chế là luật chơi; tổ chức là chủ thể hoạt động và tìm cách thay đổi chúng. Học hỏi, niềm tin, quyền thương lượng và thể chế bổ trợ có thể tạo thay đổi dần hoặc đột biến. Khung này nói về tiến hóa quy tắc, khác nhận dạng tác động nhân quả lên GDP.",
      "formula": "Illustrative expected contract loss = p(non-enforcement) × loss given failure",
      "variables": "For exposure 200, failure probability .15 and loss given failure 80, expected loss is 12; at .05 it is 4. Exposure alone is not loss; the example isolates one enforcement channel. Expected enforcement value: a one-period investment costs 100 and pays 130 if the contract is enforced or 40 if not. At discount rate .10 and enforcement probability .85, NPV=(.85×130+.15×40)/1.10−100≈5.91. At probability .95, NPV≈14.09. The break-even enforcement probability is (110−40)/(130−40)=7/9≈77.78%. This holds cash flows, recovery and discount rate fixed and isolates one institutional channel; a legal reform may change other parameters too. Observed enforcement quality is not randomly assigned across countries.|Với phơi nhiễm 200, xác suất không thực thi 0,15 và tổn thất khi thất bại 80, tổn thất kỳ vọng 12; tại 0,05 là 4. Phơi nhiễm không đồng nghĩa tổn thất; ví dụ cô lập một kênh thực thi. Giá trị kỳ vọng của thực thi: đầu tư một kỳ tốn 100, trả 130 nếu hợp đồng được thực thi và 40 nếu không. Với chiết khấu 0,10 và xác suất thực thi 0,85, NPV=(0,85×130+0,15×40)/1,10−100≈5,91. Với xác suất 0,95, NPV≈14,09. Xác suất hòa vốn là (110−40)/(130−40)=7/9≈77,78%. Phép tính giữ dòng tiền, thu hồi và lãi chiết khấu cố định để tách một kênh thể chế; cải cách pháp lý có thể đổi tham số khác. Chất lượng thực thi quan sát không được phân ngẫu nhiên giữa quốc gia.",
      "evidence": "North's 1990 book and 1993 Nobel lecture develop a historical institutional framework. Historical comparison requires explicit counterfactuals and careful interpretation rather than assuming all formal reforms improve performance.|Sách 1990 và bài giảng Nobel 1993 của North xây dựng khung thể chế lịch sử. So sánh lịch sử cần phản thực tế rõ và diễn giải thận trọng thay vì giả định mọi cải cách luật đều cải thiện kết quả.",
      "application": "Analyze actual enforcement, informal business norms and organizational responses to reforms before forecasting investment effects.|Phân tích thực thi thực tế, chuẩn mực kinh doanh phi chính thức và phản ứng tổ chức trước khi dự báo tác động đầu tư.",
      "criticism": "Broad concepts can be difficult to operationalize; institutional persistence is not proof of inefficiency, and causality can run both ways.|Khái niệm rộng khó đo; thể chế tồn tại lâu không chứng minh kém hiệu quả và nhân quả có thể hai chiều.",
      "publication": "North (1990), Institutions, Institutional Change and Economic Performance",
      "url": "https://www.cambridge.org/core/books/institutions-institutional-change-and-economic-performance/AAE1E27DF8996E24C5DD07EB79BBA7EE/listing",
      "sourceType": "original",
      "related": [
        "institutions-development",
        "property-rights",
        "coase",
        "path-dependence",
        "cliometrics"
      ],
      "references": [
        {
          "title": "North — Nobel lecture (1993)",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1993/north/lecture/",
          "type": "Primary source"
        }
      ],
      "decision": "The Credibility Crisis"
    },
    {
      "id": "collective-action",
      "cat": "institutions",
      "title": "Collective Action Theory|Lý thuyết hành động tập thể",
      "author": "Mancur Olson",
      "year": 1965,
      "nobel": null,
      "summary": "Shared interests do not guarantee that individuals contribute to collective goals.|Lợi ích chung không bảo đảm cá nhân đóng góp cho mục tiêu tập thể.",
      "mechanism": "When benefits are non-excludable, an individual may free-ride on others. Selective incentives, repeated interactions, monitoring and group structure can make contributions individually rational. Group size alone does not determine success.|Khi lợi ích không thể loại trừ, cá nhân có thể hưởng lợi từ đóng góp người khác. Khuyến khích chọn lọc, tương tác lặp lại, giám sát và cấu trúc nhóm có thể làm đóng góp hợp lý với cá nhân. Quy mô nhóm riêng lẻ không quyết định thành công.",
      "formula": "Illustrative private gain from contribution = b/n + s − c",
      "variables": "A contribution creates total benefit 60 shared equally by 10 members and costs the contributor 10. Private gain is −4, social net gain 50. A selective reward s=5 raises private gain to +1; financing that reward must also be assessed. Linear public-good game: four members each receive an endowment of 10 and can contribute g_i from 0 to 10. Payoff u_i=10−g_i+.4Σg_j. Each contribution costs its donor 1 and returns .4 privately, so zero is the strictly dominant contribution in the one-shot monetary-payoff benchmark. Yet every contribution returns 1.6 to the group, giving social marginal net benefit .6. With zero contributions each earns 10; with all contributing 10 each earns 16. A reward above .6 per contributed unit would change private incentives if funded externally; its funding and distortion must be accounted for separately.|Một đóng góp tạo tổng lợi ích 60 chia đều 10 thành viên, chi phí người đóng góp 10. Lợi ích riêng −4, lợi ích xã hội ròng 50. Thưởng chọn lọc s=5 nâng lợi ích riêng lên +1; cần đánh giá cả nguồn tài trợ thưởng. Trò chơi hàng công tuyến tính: bốn thành viên mỗi người có 10 và đóng g_i từ 0 đến 10. Lợi ích u_i=10−g_i+0,4Σg_j. Mỗi đơn vị đóng góp tốn người đóng 1 và trả riêng 0,4, nên không đóng là chiến lược trội nghiêm ngặt trong chuẩn lợi ích tiền một lượt. Nhưng mỗi đơn vị trả nhóm 1,6, cho lợi ích xã hội ròng cận biên 0,6. Không ai đóng thì mỗi người nhận 10; tất cả đóng 10 thì mỗi người nhận 16. Thưởng trên 0,6 mỗi đơn vị đóng sẽ đổi động cơ riêng nếu tài trợ bên ngoài; cần hạch toán nguồn tài trợ và méo mó riêng.",
      "evidence": "Olson's book studies organizational incentives. A 2015 retrospective examines how group size, composition and institutional design affect the predictions, rather than treating them as universal laws.|Sách Olson nghiên cứu động lực tổ chức. Bài hồi cứu 2015 xem quy mô, thành phần nhóm và thiết kế thể chế ảnh hưởng dự đoán thế nào, không coi chúng là quy luật phổ quát.",
      "application": "Design trade associations, joint research funds or shared infrastructure with contribution rules and monitoring.|Thiết kế hiệp hội ngành, quỹ nghiên cứu chung hoặc hạ tầng dùng chung với quy tắc đóng góp và giám sát.",
      "criticism": "Social norms, altruism, heterogeneity and repeated cooperation can change behavior; coercive or selective incentives may create other costs.|Chuẩn mực, vị tha, khác biệt thành viên và hợp tác lặp lại có thể đổi hành vi; cưỡng chế hoặc thưởng chọn lọc có thể tạo chi phí khác.",
      "publication": "Olson (1965), The Logic of Collective Action",
      "url": "https://www.jstor.org/stable/j.ctvjsf3ts",
      "sourceType": "original",
      "related": [
        "public-goods",
        "commons",
        "repeated-games",
        "public-choice"
      ],
      "references": [
        {
          "title": "Collective action: fifty years later (2015)",
          "url": "https://doi.org/10.1007/s11127-015-0252-0",
          "type": "Review"
        }
      ],
      "decision": ""
    },
    {
      "id": "public-choice",
      "cat": "institutions",
      "title": "Public Choice & Constitutional Economics|Lựa chọn công và kinh tế học hiến định",
      "author": "James M. Buchanan; Gordon Tullock",
      "year": 1962,
      "nobel": 1986,
      "summary": "Economic reasoning can analyze the incentives and decision rules of political institutions rather than assuming a perfectly benevolent planner.|Lập luận kinh tế có thể phân tích động lực và quy tắc quyết định của thể chế chính trị thay vì giả định nhà hoạch định hoàn toàn nhân từ.",
      "mechanism": "Voters, officials and organized interests face information, time and incentive constraints. Constitutional choice compares decision rules before particular policies are selected. Broader consent may reduce external costs imposed on minorities while increasing decision costs.|Cử tri, quan chức và nhóm lợi ích đối mặt ràng buộc thông tin, thời gian và động lực. Lựa chọn hiến định so sánh quy tắc trước khi chọn chính sách cụ thể. Đồng thuận rộng có thể giảm chi phí áp lên thiểu số nhưng tăng chi phí ra quyết định.",
      "formula": "Illustrative total cost C(k)=external decision cost E(k)+agreement cost D(k)",
      "variables": "At majority rule E=30 and D=10, total 40; at supermajority E=15 and D=18, total 33; at unanimity E=0 and D=50, total 50. The middle rule minimizes this toy objective, not necessarily real constitutional welfare. Voting cycles illustrate why majority decisions do not always aggregate into a transitive social ranking. Three voters rank alternatives A>B>C, B>C>A and C>A>B. A defeats B 2–1, B defeats C 2–1 and C defeats A 2–1. The final winner can depend on the order of pairwise votes. This does not prove majority voting always cycles; preferences restricted to a common one-dimensional single-peaked ordering can avoid such cycles under the usual odd-voter benchmark. Agenda rules, rights and participation matter alongside cost minimization.|Đa số E=30, D=10, tổng 40; siêu đa số E=15, D=18, tổng 33; nhất trí E=0, D=50, tổng 50. Quy tắc giữa tối thiểu hóa mục tiêu minh họa, không nhất thiết phúc lợi hiến định thực tế. Chu kỳ biểu quyết minh họa vì sao quyết định đa số không luôn tổng hợp thành thứ hạng xã hội bắc cầu. Ba cử tri xếp A>B>C, B>C>A và C>A>B. A thắng B 2–1, B thắng C 2–1 và C thắng A 2–1. Người thắng cuối có thể phụ thuộc thứ tự bỏ phiếu cặp. Điều này không chứng minh đa số luôn tạo chu kỳ; sở thích giới hạn đơn đỉnh trên một trục chung có thể tránh chu kỳ theo chuẩn số cử tri lẻ thông thường. Quy tắc chương trình nghị sự, quyền và tham gia quan trọng cùng với tối thiểu chi phí.",
      "evidence": "Buchanan and Tullock (1962) develop the constitutional trade-off theoretically. The 1986 award recognizes Buchanan's broader research on economic and political decision-making.|Buchanan và Tullock (1962) phát triển đánh đổi hiến định về lý thuyết. Nobel 1986 ghi nhận nghiên cứu rộng hơn của Buchanan về quyết định kinh tế và chính trị.",
      "application": "Evaluate shareholder voting, public procurement and committee approval rules with attention to minority rights, information and delay.|Đánh giá biểu quyết cổ đông, mua sắm công và quy tắc phê duyệt ủy ban, lưu ý quyền thiểu số, thông tin và trì hoãn.",
      "criticism": "Political actors can pursue public service as well as private interests. Rights, legitimacy and distribution cannot always be reduced to one cost measure.|Chủ thể chính trị có thể theo đuổi phục vụ công lẫn lợi ích riêng. Quyền, tính chính danh và phân phối không luôn quy về một thước đo chi phí.",
      "publication": "Buchanan & Tullock (1962), The Calculus of Consent",
      "url": "https://www.econlib.org/library/Buchanan/buchCv3.html?chapter_num=16",
      "sourceType": "original",
      "related": [
        "collective-action",
        "mechanism-design",
        "rent-seeking",
        "regulatory-capture"
      ],
      "references": [
        {
          "title": "Liberty Fund edition",
          "url": "https://about.libertyfund.org/books/the-calculus-of-consent/",
          "type": "Publisher record"
        }
      ],
      "decision": ""
    },
    {
      "id": "rent-seeking",
      "cat": "institutions",
      "title": "Rent-Seeking|Tìm kiếm địa tô kinh tế",
      "author": "Gordon Tullock; Anne O. Krueger",
      "year": 1967,
      "nobel": null,
      "summary": "Resources may be spent competing for transfers or protected privileges rather than creating additional output.|Nguồn lực có thể bị dùng để tranh giành chuyển giao hoặc đặc quyền bảo hộ thay vì tạo sản lượng bổ sung.",
      "mechanism": "Political or administrative privilege can create rents. Contestants spend time and resources seeking them; social costs include real resources wasted and distortion from the resulting privilege. A transfer itself is not automatically a social resource loss, and economic rent is not identical to rent-seeking.|Đặc quyền chính trị hoặc hành chính có thể tạo địa tô. Người tranh giành tốn thời gian và nguồn lực; chi phí xã hội gồm nguồn lực thực lãng phí và méo mó do đặc quyền. Chuyển giao tự nó không tự động là tổn thất nguồn lực xã hội, và địa tô kinh tế khác hành vi tìm kiếm địa tô.",
      "formula": "Illustrative welfare loss = allocative deadweight loss + real unproductive contest expenditures",
      "variables": "A privilege transfers 100, causes deadweight loss 20 and induces 35 in real unproductive expenditures. Under these assumptions loss is 55, not 155. Do not double-count expenses already included in deadweight loss. In a two-agent illustrative Tullock contest for a fixed prize R=100, each chooses real expenditure x_i≥0 and has win probability x_i/(x_1+x_2) when total effort is positive; at zero total effort split the winning chance equally. Risk-neutral payoff is R×probability−x_i. The symmetric interior best-response condition gives x_i=R/4=25. Total expenditure=50, each expected net payoff=25, and half the rent is dissipated. If these resources have no offsetting social value and the prize is a transfer, the direct resource loss is 50, not 150. Other contest rules or informative expenditures change the welfare result.|Đặc quyền chuyển 100, gây tổn thất vô ích 20 và chi tiêu nguồn lực thực không sản xuất 35. Theo giả định, tổn thất 55, không phải 155. Không đếm hai lần chi phí đã nằm trong tổn thất vô ích. Trong cuộc tranh đoạt Tullock minh họa hai tác nhân vì phần thưởng cố định R=100, mỗi người chọn chi phí thực x_i≥0 và có xác suất thắng x_i/(x_1+x_2) khi tổng dương; khi tổng bằng 0 chia đều xác suất thắng. Lợi ích trung lập rủi ro là R×xác suất−x_i. Điều kiện phản ứng tối ưu nội điểm đối xứng cho x_i=R/4=25. Tổng chi=50, lợi ích ròng kỳ vọng mỗi người=25, một nửa địa tô bị tiêu tán. Nếu nguồn lực này không có giá trị xã hội bù đắp và phần thưởng là chuyển khoản, mất mát trực tiếp nguồn lực là 50, không phải 150. Quy tắc tranh đoạt khác hoặc chi phí cung cấp thông tin làm đổi kết quả phúc lợi.",
      "evidence": "Tullock (1967) analyzes costs beyond conventional monopoly triangles; Krueger (1974) names and develops rent-seeking in a trade-policy context. Empirical magnitudes depend on the contest and measurement method.|Tullock (1967) phân tích chi phí ngoài tam giác độc quyền truyền thống; Krueger (1974) đặt tên và phát triển tìm kiếm địa tô trong chính sách thương mại. Độ lớn thực nghiệm phụ thuộc cuộc tranh giành và cách đo.",
      "application": "Separate competitive innovation, legitimate advocacy and privilege-dependent profits when evaluating political or regulatory risk.|Phân biệt đổi mới cạnh tranh, vận động chính sách hợp pháp và lợi nhuận phụ thuộc đặc quyền khi đánh giá rủi ro chính trị hoặc quy định.",
      "criticism": "Some lobbying conveys useful information; expenditures need not all be waste. Transfers may matter for distribution even when not aggregate resource costs.|Một số vận động cung cấp thông tin hữu ích; không phải mọi chi tiêu đều lãng phí. Chuyển giao có thể quan trọng về phân phối dù không là chi phí nguồn lực tổng.",
      "publication": "Tullock (1967), The Welfare Costs of Tariffs, Monopolies, and Theft",
      "url": "https://doi.org/10.1111/j.1465-7295.1967.tb01923.x",
      "sourceType": "original",
      "related": [
        "public-choice",
        "monopoly",
        "regulatory-capture",
        "resource-curse"
      ],
      "references": [
        {
          "title": "Cambridge — rent-seeking literature overview",
          "url": "https://www.cambridge.org/core/books/abs/perspectives-on-public-choice/rent-seeking/1A89F9D608D0AB0605BC57130C0085DB",
          "type": "Review"
        }
      ],
      "decision": ""
    },
    {
      "id": "regulatory-capture",
      "cat": "institutions",
      "title": "Regulatory Capture|Chi phối cơ quan quản lý",
      "author": "George J. Stigler; Ernesto Dal Bó",
      "year": 1971,
      "nobel": 1982,
      "summary": "Regulatory decisions may systematically favor regulated or organized interests over the stated public objective.|Quyết định quản lý có thể thiên lệch có hệ thống về lợi ích bên bị quản lý hoặc nhóm có tổ chức hơn mục tiêu công đã công bố.",
      "mechanism": "Information asymmetry, dependence on industry expertise, career incentives and political pressure can shape decisions. Capture is a possible failure of regulation, not proof that any industry-favorable outcome is captured; legitimate public-interest explanations must be tested.|Thông tin bất cân xứng, phụ thuộc chuyên môn ngành, động lực nghề nghiệp và áp lực chính trị có thể định hình quyết định. Chi phối là thất bại có thể xảy ra, không chứng minh mọi kết quả có lợi cho ngành đều bị chi phối; cần kiểm định giải thích lợi ích công hợp lý.",
      "formula": "Illustrative expected enforcement penalty = detection probability × penalty conditional on detection",
      "variables": "A penalty of 100 with detection probability .4 yields expected penalty 40; with .1 it yields 10. This hypothetical change could weaken deterrence but does not establish capture or include risk aversion. Separate deterrence from causal evidence: a risk-neutral regulated firm gains 30 from a prohibited action and faces a fixed collectible fine 100 with probability p. Expected monetary net gain is 30−100p, so p=.3 makes it indifferent and p>.3 deters in this simple benchmark. If p falls from .4 to .1, the net gain moves from −10 to +20. A reduction in inspections could also reflect budget, risk-based targeting or improved compliance; identifying capture requires evidence about influence and a credible comparison, not just the arithmetic.|Mức phạt 100 với xác suất phát hiện 0,4 cho phạt kỳ vọng 40; tại 0,1 là 10. Thay đổi giả định này có thể giảm răn đe nhưng không chứng minh chi phối và không xét ngại rủi ro. Tách răn đe khỏi bằng chứng nhân quả: doanh nghiệp chịu quản lý trung lập rủi ro thu 30 từ hành động bị cấm và đối mặt phạt cố định có thể thu 100 với xác suất p. Lợi ích tiền ròng kỳ vọng là 30−100p, nên p=0,3 gây bàng quan và p>0,3 răn đe trong chuẩn đơn giản. Nếu p giảm từ 0,4 xuống 0,1, lợi ích ròng từ −10 thành +20. Giảm thanh tra cũng có thể do ngân sách, nhắm mục tiêu theo rủi ro hoặc tuân thủ tốt hơn; nhận dạng chi phối cơ quan quản lý cần bằng chứng ảnh hưởng và đối chiếu đáng tin, không chỉ phép tính.",
      "evidence": "Stigler (1971) models demand and supply of regulation; Dal Bó (2006) reviews information, revolving doors and selection of regulators. Identification remains challenging; revolving-door correlations alone do not establish capture.|Stigler (1971) mô hình hóa cầu và cung quy định; Dal Bó (2006) tổng quan thông tin, luân chuyển nhân sự và chọn cơ quan quản lý. Nhận dạng còn khó; tương quan luân chuyển riêng lẻ không chứng minh chi phối.",
      "application": "Assess independence, consultation transparency, conflict-of-interest safeguards and enforcement outcomes in regulated industries.|Đánh giá độc lập, minh bạch tham vấn, bảo vệ khỏi xung đột lợi ích và kết quả thực thi trong ngành điều tiết.",
      "criticism": "Industry information may improve legitimate regulation; political pressure can come from multiple groups. Counterfactual public-interest outcomes are difficult to measure.|Thông tin ngành có thể cải thiện quy định hợp lý; áp lực chính trị có thể đến từ nhiều nhóm. Kết quả lợi ích công phản thực tế khó đo.",
      "publication": "Stigler (1971), The Theory of Economic Regulation",
      "url": "https://ideas.repec.org/a/rje/bellje/v2y1971ispringp3-21.html",
      "sourceType": "original",
      "related": [
        "public-choice",
        "rent-seeking",
        "asymmetric-information",
        "principal-agent"
      ],
      "references": [
        {
          "title": "Dal Bó (2006), Regulatory Capture: A Review",
          "url": "https://doi.org/10.1093/oxrep/grj013",
          "type": "Review"
        }
      ],
      "decision": "The Credibility Crisis"
    },
    {
      "id": "path-dependence",
      "cat": "institutions",
      "title": "Path Dependence & Lock-In|Phụ thuộc đường dẫn và khóa chặt",
      "author": "Paul A. David; W. Brian Arthur",
      "year": 1989,
      "nobel": null,
      "summary": "Historical choices may shape later feasible options and payoffs through increasing returns, complementarities and switching costs.|Lựa chọn lịch sử có thể định hình phương án và lợi ích về sau qua lợi suất tăng, bổ trợ và chi phí chuyển đổi.",
      "mechanism": "Early adoption can generate skills, infrastructure and network benefits that reinforce an incumbent standard. Path dependence involves history affecting outcomes, not merely persistence; lock-in need not imply that the original choice was inferior or that reversal is impossible.|Chấp nhận sớm có thể tạo kỹ năng, hạ tầng và lợi ích mạng lưới củng cố chuẩn hiện hữu. Phụ thuộc đường dẫn là lịch sử ảnh hưởng kết quả, không chỉ tồn tại lâu; khóa chặt không nhất thiết nghĩa lựa chọn gốc kém hoặc không thể đảo ngược.",
      "formula": "Illustrative migration NPV = Σ Bₜ/(1+r)ᵗ − switching cost",
      "variables": "Annual net savings 30 for three years, r=.10, switching cost 80 give NPV ≈−5.39; cost 60 gives +14.61. A superior operating technology need not justify migration at today's cost. Network adoption toy game: two firms independently choose incompatible standards A or B. Standalone values are 8 for A and 10 for B; matching the other adds 5 to one's payoff. At (A,A) both earn 13 and switching alone yields 10; at (B,B) both earn 15 and switching alone yields 8. Both are pure Nash equilibria even though B coordination Pareto-dominates A. Historical adoption can select A; compatibility or credible coordination can alter the game. This is a mechanism for lock-in, not proof that any observed old technology is inefficient.|Tiết kiệm ròng 30/năm trong ba năm, r=0,10, chi phí chuyển 80 cho NPV ≈−5,39; chi phí 60 cho +14,61. Công nghệ vận hành tốt hơn không nhất thiết đáng chuyển với chi phí hiện tại. Trò chơi chọn mạng minh họa: hai hãng độc lập chọn chuẩn không tương thích A hoặc B. Giá trị dùng riêng là 8 với A và 10 với B; cùng chuẩn với hãng kia cộng 5 lợi ích. Tại (A,A) cả hai nhận 13 và chuyển riêng nhận 10; tại (B,B) cả hai nhận 15 và chuyển riêng nhận 8. Cả hai là cân bằng Nash thuần dù phối hợp B trội Pareto so với A. Lịch sử áp dụng có thể chọn A; khả năng tương thích hoặc phối hợp đáng tin có thể đổi trò chơi. Đây là cơ chế khóa chặt, không chứng minh mọi công nghệ cũ quan sát đều kém hiệu quả.",
      "evidence": "Arthur (1989) models competing technologies whose returns rise with adoption. David's historical QWERTY example motivates debate about historical contingencies; it should not be treated as conclusive proof of inefficient lock-in.|Arthur (1989) mô hình hóa công nghệ cạnh tranh có lợi tức tăng theo mức chấp nhận. Ví dụ lịch sử QWERTY của David gợi tranh luận về ngẫu nhiên lịch sử; không nên coi là bằng chứng kết luận khóa chặt kém hiệu quả.",
      "application": "Evaluate platform migrations, interoperability and coordination costs; separate sunk expenditures from future incremental costs.|Đánh giá chuyển nền tảng, tương tác tương thích và chi phí phối hợp; tách chi phí chìm khỏi chi phí tăng thêm tương lai.",
      "criticism": "Network effects can support useful standardization; new technologies, compatibility and coordinated adoption may break lock-in. Identifying historical alternatives is difficult.|Hiệu ứng mạng có thể hỗ trợ tiêu chuẩn hóa hữu ích; công nghệ mới, tương thích và chấp nhận đồng bộ có thể phá khóa chặt. Nhận dạng lựa chọn lịch sử thay thế khó.",
      "publication": "Arthur (1989), Competing Technologies, Increasing Returns, and Lock-In by Historical Events",
      "url": "https://doi.org/10.2307/2234208",
      "sourceType": "original",
      "related": [
        "north-institutions",
        "big-push",
        "creative-destruction",
        "coase"
      ],
      "references": [
        {
          "title": "Path dependence in an evolving system (2023)",
          "url": "https://doi.org/10.1007/s11698-023-00266-z",
          "type": "Review"
        }
      ],
      "decision": ""
    },
    {
      "id": "ols",
      "cat": "methods",
      "title": "Ordinary Least Squares & Identification|Bình phương tối thiểu và nhận dạng",
      "author": "Econometrics literature",
      "year": 2007,
      "nobel": null,
      "summary": "OLS fits a linear conditional relationship by minimizing squared residuals. A predictive association is not automatically causal.|OLS khớp quan hệ có điều kiện tuyến tính bằng tối thiểu hóa bình phương phần dư. Liên hệ dự báo không tự động là nhân quả.",
      "mechanism": "For a simple regression with an intercept, the slope is sample covariance divided by sample variance of X. Causal interpretation requires a credible identification strategy; zero conditional mean of the structural error is one sufficient assumption in a correctly specified linear model. Robust standard errors address certain inference issues, not confounding.|Hồi quy đơn có hệ số chặn: hệ số góc là hiệp phương sai mẫu chia phương sai mẫu của X. Diễn giải nhân quả cần chiến lược nhận dạng đáng tin; kỳ vọng có điều kiện bằng không của sai số cấu trúc là một giả định đủ trong mô hình tuyến tính đúng. Sai số chuẩn robust xử lý một số vấn đề suy luận, không loại nhiễu.",
      "formula": "β̂=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)²; α̂=ȳ−β̂x̄",
      "variables": "For x=(1,2,3), y=(2,3,7), slope 2.5 and intercept −1; fitted values 1.5,4,6.5. Residual sum of squares=1.5. Three observations do not support a reliable causal conclusion. Omitted-variable bias in the population linear model: if Y=βX+γZ+u with Cov(X,u)=0 and Var(X)>0, regressing Y only on X gives slope β+γCov(X,Z)/Var(X). If β=2, γ=3 and Cov(X,Z)/Var(X)=.5, the short-regression slope is 3.5. More observations alone do not remove the 1.5 bias. Adding Z helps under appropriate exogeneity and specification assumptions, but controlling for a mediator or collider can change or bias the causal estimand. A high R² is not an identification test.|Với x=(1,2,3), y=(2,3,7), hệ số góc 2,5 và chặn −1; giá trị khớp 1,5;4;6,5. Tổng bình phương phần dư=1,5. Ba quan sát không đủ kết luận nhân quả đáng tin. Sai lệch do biến bỏ sót trong mô hình tuyến tính tổng thể: nếu Y=βX+γZ+u với Cov(X,u)=0 và Var(X)>0, hồi quy Y chỉ theo X cho hệ số β+γCov(X,Z)/Var(X). Nếu β=2, γ=3 và Cov(X,Z)/Var(X)=0,5, hệ số hồi quy thiếu biến là 3,5. Tăng số quan sát không tự loại sai lệch 1,5. Thêm Z có ích với giả định ngoại sinh và đặc tả phù hợp, nhưng kiểm soát biến trung gian hoặc biến va chạm có thể đổi hoặc làm sai lệch đại lượng nhân quả cần ước lượng. R² cao không phải kiểm định nhận dạng.",
      "evidence": "MIT's introductory econometrics course covers regression, inference and policy evaluation. Regression is a statistical tool whose credibility depends on assumptions and design. Angrist and Pischke's applied econometrics text emphasizes research design and inference. A regression coefficient can be a useful descriptive projection even if the causal model is unidentified; heteroskedasticity-robust uncertainty does not remove omitted-variable bias. Research protocol: Estimate a conditional wage–schooling association using log wages, completed years of education and pre-determined covariates; an extra year with coefficient 0.08 implies about 8.33% higher conditional wages in the log-linear specification, not necessarily a causal return. Check functional form, residuals, influential observations and omitted ability; report confidence intervals and the appropriate dependence structure rather than only R². A sample of 10,000 workers does not fix selection or omitted confounding.|Khóa kinh tế lượng MIT gồm hồi quy, suy luận và đánh giá chính sách. Hồi quy là công cụ thống kê có độ tin cậy phụ thuộc giả định và thiết kế. Giáo trình kinh tế lượng ứng dụng của Angrist và Pischke nhấn mạnh thiết kế và suy luận. Hệ số hồi quy có thể là phép chiếu mô tả hữu ích dù mô hình nhân quả chưa nhận dạng; bất định robust với phương sai thay đổi không loại chệch biến bỏ sót. Quy trình nghiên cứu: Ước lượng liên hệ lương–học vấn có điều kiện bằng log lương, số năm học và biến xác định trước; thêm một năm với hệ số 0,08 hàm ý lương có điều kiện cao hơn khoảng 8,33% trong đặc tả log-tuyến tính, không nhất thiết là lợi tức nhân quả. Kiểm tra dạng hàm, phần dư, quan sát ảnh hưởng lớn và năng lực bỏ sót; báo khoảng tin cậy và cấu trúc phụ thuộc phù hợp thay vì chỉ R². Mẫu 10.000 lao động không khắc phục chọn mẫu hoặc nhiễu bị bỏ sót.",
      "application": "Estimate conditional revenue relationships and test out-of-sample forecasting performance; avoid interpreting coefficients as policy effects without identification.|Ước lượng quan hệ doanh thu có điều kiện và kiểm tra dự báo ngoài mẫu; tránh diễn giải hệ số thành tác động chính sách khi chưa nhận dạng.",
      "criticism": "Omitted variables, simultaneity, measurement error and functional-form misspecification can bias estimates; serial or clustered dependence affects uncertainty.|Biến bỏ sót, đồng thời, sai số đo và sai dạng hàm có thể gây chệch; phụ thuộc chuỗi hoặc cụm ảnh hưởng bất định.",
      "publication": "MIT OpenCourseWare — Econometrics (2007)",
      "url": "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/syllabus/",
      "sourceType": "reference",
      "related": [
        "institutions-development",
        "human-capital",
        "heckman-selection",
        "panel-fixed-effects",
        "gmm",
        "discrete-choice",
        "probability-econometrics",
        "instrumental-variables"
      ],
      "references": [
        {
          "title": "Angrist & Pischke, Mostly Harmless Econometrics",
          "url": "https://press.princeton.edu/books/paperback/9780691120355/mostly-harmless-econometrics",
          "type": "Methods textbook"
        },
        {
          "title": "Cameron & Miller (2015), A Practitioner's Guide to Cluster-Robust Inference",
          "url": "https://escholarship.org/uc/item/1jq5d0pq",
          "type": "Methods article"
        }
      ],
      "decision": ""
    },
    {
      "id": "rct",
      "cat": "methods",
      "title": "Randomized Controlled Trials (RCT)|Thử nghiệm đối chứng ngẫu nhiên",
      "author": "Abhijit Banerjee; Esther Duflo; Michael Kremer",
      "year": 2019,
      "nobel": 2019,
      "summary": "Random assignment creates comparable groups in expectation, allowing causal evaluation of an intervention under suitable conditions.|Phân bổ ngẫu nhiên tạo các nhóm có thể so sánh theo kỳ vọng, cho phép đánh giá nhân quả can thiệp trong điều kiện phù hợp.",
      "mechanism": "Randomize assignment before measuring outcomes; compare groups by assigned status to estimate intention-to-treat (ITT). Randomization does not guarantee exact baseline balance in every sample. Noncompliance separates assignment effects from treatment effects; interference, attrition and measurement can compromise validity.|Ngẫu nhiên hóa phân bổ trước đo kết quả; so nhóm theo trạng thái được phân bổ để ước lượng ITT. Ngẫu nhiên hóa không bảo đảm cân bằng ban đầu tuyệt đối trong mọi mẫu. Không tuân thủ tách tác động phân bổ khỏi tác động điều trị; lan tỏa, mất mẫu và đo lường có thể làm giảm giá trị.",
      "formula": "ITT=Ȳ(Z=1)−Ȳ(Z=0); Z is randomized assignment",
      "variables": "Assigned treatment mean 78 and control mean 70 yield ITT=8 points. With random assignment, complete follow-up and no interference this estimates an assignment effect; significance requires sampling uncertainty, not only the mean difference. Separate fictional noncompliance case: assignment changes actual take-up from 20% to 80%, with ITT 8. Under random assignment, relevance, exclusion, monotonicity and no interference, the Wald complier effect is 8/.6≈13.33 points. ITT remains 8; this is not the treatment effect for every participant. Sampling uncertainty illustration: independent treatment and control samples each have n=100, means 78 and 70, and sample SD 20. The unpooled standard error of the difference is sqrt(20²/100+20²/100)=2.828. A large-sample normal 95% interval is 8±1.96×2.828, approximately [2.46,13.54]. This interval assumes independent observations and appropriate sampling or assignment inference; cluster assignment generally requires cluster-level inference. Statistical significance does not establish economic importance or transportability.|Trung bình nhóm được phân bổ can thiệp 78 và đối chứng 70 cho ITT=8 điểm. Với phân bổ ngẫu nhiên, theo dõi đầy đủ và không lan tỏa, đây ước lượng tác động phân bổ; ý nghĩa thống kê cần bất định mẫu, không chỉ hiệu trung bình. Ví dụ giả định riêng về không tuân thủ: phân nhóm làm tỷ lệ thực nhận tăng từ 20% lên 80%, ITT=8. Với phân nhóm ngẫu nhiên, tính liên quan, loại trừ, đơn điệu và không can thiệp lẫn nhau, tác động Wald lên nhóm tuân thủ là 8/0,6≈13,33 điểm. ITT vẫn là 8; không phải tác động cho mọi người. Minh họa bất định lấy mẫu: hai mẫu điều trị và đối chứng độc lập, mỗi mẫu n=100, trung bình 78 và 70, độ lệch chuẩn mẫu 20. Sai số chuẩn không gộp phương sai của chênh lệch là sqrt(20²/100+20²/100)=2,828. Khoảng chuẩn xấp xỉ 95% mẫu lớn là 8±1,96×2,828, khoảng [2,46;13,54]. Khoảng này giả định quan sát độc lập và suy luận lấy mẫu hoặc phân nhóm phù hợp; phân nhóm theo cụm thường đòi suy luận cấp cụm. Ý nghĩa thống kê không xác lập ý nghĩa kinh tế hay khả năng áp dụng ở nơi khác.",
      "evidence": "The 2019 prize recognized experimental approaches to poverty reduction. World Bank's impact-evaluation guide treats random assignment alongside other designs; experiments answer specific questions, not every policy question. Research protocol: Define the primary outcome, eligibility, assignment unit and follow-up horizon before recruitment. Estimate intention-to-treat by assignment, not by actual take-up. For illustration, outcomes of 55 versus 50 imply an ITT of 5 units; 80% uptake in treatment versus 20% in control implies a Wald ratio of 8.33 only under additional IV assumptions. Check attrition, spillovers, baseline balance, clustering and multiple testing. External validity depends on implementation, context and scaling.|Nobel 2019 ghi nhận cách tiếp cận thực nghiệm giảm nghèo. Hướng dẫn World Bank trình bày phân bổ ngẫu nhiên cùng thiết kế khác; thử nghiệm trả lời câu hỏi cụ thể, không phải mọi câu hỏi chính sách. Quy trình nghiên cứu: Xác định kết quả chính, điều kiện tham gia, đơn vị phân bổ và thời hạn theo dõi trước tuyển mẫu. Ước lượng ITT theo phân bổ, không theo thực nhận. Minh họa kết quả 55 so với 50 cho ITT 5 đơn vị; thực nhận 80% nhóm điều trị và 20% đối chứng cho tỷ số Wald 8,33 chỉ dưới giả định IV bổ sung. Kiểm tra bỏ mẫu, lan tỏa, cân bằng ban đầu, cụm và kiểm định nhiều lần. Tính ngoại suy phụ thuộc triển khai, bối cảnh và mở rộng quy mô.",
      "application": "Evaluate a training program or product A/B test, predefine outcomes, randomization unit, ethics and analysis plan.|Đánh giá chương trình đào tạo hoặc A/B test sản phẩm; xác định trước kết quả, đơn vị ngẫu nhiên, đạo đức và kế hoạch phân tích.",
      "criticism": "External validity, spillovers, differential attrition, noncompliance, multiple comparisons and ethical constraints matter; scaling may change equilibrium effects.|Giá trị ngoại suy, lan tỏa, mất mẫu khác biệt, không tuân thủ, nhiều kiểm định và đạo đức đều quan trọng; mở rộng có thể đổi tác động cân bằng.",
      "publication": "World Bank — Impact Evaluation in Practice, chapter 4",
      "url": "https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice",
      "sourceType": "reference",
      "related": [
        "poverty-trap",
        "instrumental-variables",
        "ols"
      ],
      "references": [
        {
          "title": "Nobel 2019 — Banerjee biography",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2019/banerjee/biographical/",
          "type": "Historical context"
        }
      ],
      "decision": ""
    },
    {
      "id": "difference-in-differences",
      "cat": "methods",
      "title": "Difference-in-Differences (DiD)|Sai biệt kép",
      "author": "Applied econometrics; David Card & Alan Krueger",
      "year": 1994,
      "nobel": 2021,
      "summary": "DiD compares changes in treated and comparison groups to remove time-invariant group differences and common time shocks.|DiD so thay đổi nhóm can thiệp và đối chứng để loại khác biệt nhóm bất biến theo thời gian và cú sốc thời gian chung.",
      "mechanism": "In the canonical two-group two-period design, parallel untreated outcome trends, no anticipation and suitable comparison composition identify an average treatment effect on the treated under standard conditions. Parallel trends concerns counterfactual changes, not equal initial levels. With staggered adoption and heterogeneous effects, naive two-way fixed effects can be misleading.|Trong thiết kế hai nhóm hai kỳ, xu hướng kết quả không can thiệp song song, không dự đoán trước và thành phần đối chứng phù hợp nhận dạng tác động trung bình trên nhóm được can thiệp dưới điều kiện chuẩn. Xu hướng song song nói về thay đổi phản thực tế, không phải mức ban đầu bằng nhau. Áp dụng lệch thời điểm và tác động không đồng nhất có thể làm TWFE ngây thơ sai lệch.",
      "formula": "DiD=(Ȳ_T,post−Ȳ_T,pre)−(Ȳ_C,post−Ȳ_C,pre)",
      "variables": "Treatment 100→120, control 80→90: DiD=(120−100)−(90−80)=10 outcome units. Counterfactual treated post is 110 if parallel trends holds; a 10-unit effect is not automatically a 10% effect. Sensitivity to untreated trends: suppose treatment and control changes are 20 and 10 as above, but independent substantive evidence suggests the treated group would have grown 3 units faster than control absent treatment. Under that alternative counterfactual, effect=20−(10+3)=7 rather than 10. The 3 is a hypothetical sensitivity parameter, not an identified estimate. For staggered adoption, define group-time treatment effects against never-treated or appropriate not-yet-treated comparisons; aggregate with explicit weights, and avoid treating already-treated units as untreated controls without suitable assumptions.|Can thiệp 100→120, đối chứng 80→90: DiD=(120−100)−(90−80)=10 đơn vị. Phản thực tế nhóm can thiệp sau là 110 nếu xu hướng song song đúng; 10 đơn vị không tự động là 10%. Độ nhạy với xu hướng không điều trị: giả sử thay đổi nhóm điều trị và đối chứng là 20 và 10 như trên, nhưng bằng chứng độc lập gợi ý nhóm điều trị sẽ tăng nhanh hơn đối chứng 3 đơn vị nếu không can thiệp. Với phản thực thay thế đó, tác động=20−(10+3)=7 thay vì 10. Số 3 là tham số độ nhạy giả định, không phải ước lượng đã nhận dạng. Khi áp dụng lệch thời điểm, xác định tác động theo nhóm và thời gian đối chiếu nhóm chưa từng hoặc chưa được điều trị phù hợp; tổng hợp với trọng số rõ ràng, tránh coi nhóm đã điều trị là đối chứng chưa điều trị nếu thiếu giả định thích hợp.",
      "evidence": "Card and Krueger compare fast-food employment changes around a New Jersey wage policy with neighboring Pennsylvania. Their study illustrates quasi-experimental comparisons, not a universal employment response. Research protocol: Construct a panel or comparable repeated cross-sections; define adoption dates, treatment cohorts, comparison group and the target group-time ATT. Illustratively, treated outcomes move 100 to 120 and controls 80 to 90: DiD equals 10. Examine pre-policy patterns, composition, simultaneous interventions and anticipation. With staggered adoption, estimate suitable cohort-time effects rather than indiscriminately pooling already-treated controls. Cluster uncertainty at the policy-assignment level when appropriate; few clusters need special inference.|Card và Krueger so thay đổi việc làm thức ăn nhanh quanh chính sách lương New Jersey với Pennsylvania lân cận. Nghiên cứu minh họa so sánh bán thực nghiệm, không phải phản ứng việc làm phổ quát. Quy trình nghiên cứu: Xây dữ liệu bảng hoặc mẫu cắt ngang lặp lại tương đương; xác định ngày áp dụng, nhóm thời điểm điều trị, đối chứng và ATT theo nhóm–thời gian. Minh họa nhóm điều trị 100 lên 120 và đối chứng 80 lên 90: DiD bằng 10. Xem mẫu hình trước chính sách, thành phần mẫu, can thiệp đồng thời và kỳ vọng trước. Khi áp dụng lệch thời điểm, ước lượng tác động nhóm–thời gian phù hợp thay vì gộp tùy tiện nhóm đã điều trị làm đối chứng. Cụm hóa bất định theo cấp phân bổ chính sách khi phù hợp; ít cụm cần suy luận riêng.",
      "application": "Evaluate regulatory changes across jurisdictions, inspect pre-trends and confounding shocks; use design-appropriate inference and modern cohort-specific estimators where necessary.|Đánh giá thay đổi quy định giữa vùng, xem xu hướng trước và cú sốc nhiễu; dùng suy luận phù hợp thiết kế và ước lượng riêng theo nhóm thời điểm nếu cần.",
      "criticism": "Pre-trend similarity cannot prove future counterfactual trends; concurrent policies, spillovers, composition changes and few clusters can undermine inference. Diagnostic: if untreated outcomes would rise by 15 in the treated group but only 10 in the comparison group, the naive DiD overstates the true effect by 5. Investigate differential shocks, anticipation and treatment timing; a non-significant pre-trend test is not proof of identification.|Xu hướng trước giống nhau không chứng minh xu hướng phản thực tế sau; chính sách đồng thời, lan tỏa, đổi thành phần và ít cụm có thể làm suy luận yếu. Chẩn đoán: nếu kết quả không can thiệp của nhóm điều trị vốn tăng 15 nhưng nhóm đối chứng chỉ tăng 10, DiD đơn giản đánh giá quá tác động thật 5 đơn vị. Xem xét cú sốc khác biệt, kỳ vọng trước và thời điểm can thiệp; kiểm định xu hướng trước không có ý nghĩa thống kê không chứng minh nhận dạng.",
      "publication": "Card & Krueger — Minimum Wages and Employment, working paper (1993) / published study (1994)",
      "url": "https://www.nber.org/papers/w4509",
      "sourceType": "original",
      "related": [
        "ols",
        "rct",
        "instrumental-variables",
        "minimum-wage",
        "regression-discontinuity"
      ],
      "references": [
        {
          "title": "World Bank — Impact Evaluation, chapter 7",
          "url": "https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice",
          "type": "Reference"
        },
        {
          "title": "Callaway & Sant'Anna (2021), Difference-in-Differences with Multiple Time Periods",
          "url": "https://ideas.repec.org/a/eee/econom/v225y2021i2p200-230.html",
          "type": "Research article"
        }
      ],
      "decision": ""
    },
    {
      "id": "instrumental-variables",
      "cat": "methods",
      "title": "Instrumental Variables & LATE|Biến công cụ và tác động điều trị cục bộ",
      "author": "Joshua Angrist; Guido Imbens; Donald Rubin",
      "year": 1996,
      "nobel": 2021,
      "summary": "An instrument shifts treatment independently of relevant unobservables and can identify a causal effect under explicit assumptions.|Biến công cụ làm thay đổi điều trị độc lập với yếu tố không quan sát liên quan và có thể nhận dạng tác động nhân quả theo giả định rõ.",
      "mechanism": "A relevant instrument changes treatment uptake; independence and exclusion require as-if random assignment and no direct outcome channel outside treatment. For binary instrument and treatment, monotonicity plus standard consistency/no-interference conditions yield LATE for compliers. This need not equal the population ATE. Weak first stages make estimates unstable.|Công cụ liên quan làm đổi tỷ lệ nhận điều trị; độc lập và loại trừ yêu cầu phân bổ như ngẫu nhiên và không tác động trực tiếp lên kết quả ngoài điều trị. Với công cụ và điều trị nhị phân, đơn điệu cùng điều kiện nhất quán/không lan tỏa chuẩn cho LATE của người tuân thủ. Không nhất thiết bằng ATE dân số. Bước đầu yếu làm ước lượng bất ổn.",
      "formula": "Wald IV=[E(Y|Z=1)−E(Y|Z=0)]/[E(D|Z=1)−E(D|Z=0)]",
      "variables": "Outcome means 72 vs 68; uptake .70 vs .30. Wald=4/.40=10 units for compliers if assumptions hold. A zero denominator makes the ratio undefined. Weak-first-stage sensitivity: holding the illustrative reduced-form outcome difference at 4, a first-stage difference of .4 gives a Wald ratio 10, while .04 gives 100. The latter is not evidence of a larger treatment effect; sampling noise in a small denominator can dominate. Report first-stage strength and uncertainty, use identification-robust inference where appropriate (such as Anderson–Rubin tests under their conditions), and assess exclusion separately. A strong first stage cannot repair a direct effect of the instrument on the outcome.|Trung bình kết quả 72 so 68; tỷ lệ nhận 0,70 so 0,30. Wald=4/0,40=10 đơn vị cho người tuân thủ nếu giả định đúng. Mẫu số bằng không làm tỷ số không xác định. Độ nhạy giai đoạn một yếu: giữ chênh kết quả dạng rút gọn minh họa ở 4, chênh giai đoạn một 0,4 cho tỷ số Wald 10, còn 0,04 cho 100. Số sau không chứng minh tác động điều trị lớn hơn; nhiễu lấy mẫu trong mẫu số nhỏ có thể chi phối. Báo cáo độ mạnh giai đoạn một và bất định, dùng suy luận bền vững với nhận dạng yếu khi phù hợp (như kiểm định Anderson–Rubin dưới điều kiện của nó), đánh giá loại trừ riêng. Giai đoạn một mạnh không sửa được tác động trực tiếp của công cụ lên kết quả.",
      "evidence": "Angrist, Imbens and Rubin formalize how IV can identify the complier effect; the 2021 Nobel recognizes natural-experiment labor research and methodological contributions to causal inference. Research protocol: Write the treatment equation and outcome equation; explain the institutional mechanism generating the instrument and identify the population whose treatment changes. Report first-stage magnitude and uncertainty, reduced form and IV estimate together. Examine whether assignment predicts pre-treatment covariates; this cannot prove exclusion. Consider weak-instrument-robust confidence sets and avoid interpreting the complier effect as an ATE without additional assumptions.|Angrist, Imbens và Rubin chính thức hóa cách IV nhận dạng tác động người tuân thủ; Nobel 2021 ghi nhận nghiên cứu lao động qua thực nghiệm tự nhiên và đóng góp phương pháp suy luận nhân quả. Quy trình nghiên cứu: Viết phương trình điều trị và kết quả; giải thích cơ chế thể chế tạo biến công cụ và xác định dân số có điều trị thay đổi. Báo cùng độ lớn và bất định giai đoạn một, dạng rút gọn và IV. Xem phân bổ có dự báo biến trước điều trị không; điều đó không chứng minh loại trừ. Xem xét tập khoảng tin cậy robust với công cụ yếu và tránh coi tác động người tuân thủ là ATE khi thiếu giả định bổ sung.",
      "application": "Use a credible randomized encouragement or institutional eligibility variation; document the first stage and defend exclusion rather than choosing an instrument solely for correlation.|Dùng khuyến khích ngẫu nhiên đáng tin hoặc biến thiên điều kiện thể chế; trình bày bước đầu và bảo vệ loại trừ thay vì chọn công cụ chỉ vì tương quan.",
      "criticism": "Exclusion is often not directly testable; weak instruments, defiers and heterogeneous effects complicate estimation and extrapolation. Diagnostic: an ITT of 4 and a first stage of 40 percentage points imply a Wald ratio of 10. At 5 percentage points the same ITT gives 80, illustrating sensitivity to a weak first stage. Report uncertainty and defend exclusion; the ratio alone is not causal evidence.|Loại trừ thường không kiểm định trực tiếp được; công cụ yếu, người làm ngược và tác động không đồng nhất làm ước lượng và ngoại suy phức tạp. Chẩn đoán: ITT bằng 4 và giai đoạn một 40 điểm phần trăm cho tỷ số Wald bằng 10. Với 5 điểm phần trăm, cùng ITT cho 80, minh họa độ nhạy khi giai đoạn một yếu. Báo cáo bất định và bảo vệ giả định loại trừ; riêng tỷ số không chứng minh nhân quả.",
      "publication": "Angrist, Imbens & Rubin (1996), Identification of Causal Effects Using Instrumental Variables; working paper (1993)",
      "url": "https://www.nber.org/papers/t0136",
      "sourceType": "original",
      "related": [
        "ols",
        "rct",
        "difference-in-differences",
        "regression-discontinuity",
        "institutions-development",
        "gmm"
      ],
      "references": [
        {
          "title": "Angrist & Krueger (2001), Instrumental Variables and the Search for Identification",
          "url": "https://www.nber.org/papers/w8456",
          "type": "Review"
        },
        {
          "title": "Imbens & Angrist (1994), Identification and Estimation of Local Average Treatment Effects",
          "url": "https://www.nber.org/papers/t0118",
          "type": "Research paper"
        }
      ],
      "decision": ""
    },
    {
      "id": "regression-discontinuity",
      "cat": "methods",
      "title": "Regression Discontinuity Design (RDD)|Thiết kế hồi quy gián đoạn",
      "author": "Donald Thistlethwaite; Donald Campbell; applied econometrics literature",
      "year": 1960,
      "nobel": null,
      "summary": "An eligibility threshold can create locally comparable units just above and below a cutoff.|Ngưỡng đủ điều kiện có thể tạo đơn vị so sánh cục bộ ngay trên và dưới điểm cắt.",
      "mechanism": "In sharp RDD, treatment assignment jumps deterministically at a running-variable cutoff. If potential outcome conditional means are continuous there and no other discontinuity changes outcomes, the observed jump identifies a local causal effect. Fuzzy RDD uses the outcome jump divided by the treatment-probability jump under additional IV assumptions.|RDD sắc: phân bổ điều trị nhảy tất định tại ngưỡng biến chạy. Nếu kỳ vọng kết quả tiềm năng có điều kiện liên tục tại đó và không có gián đoạn khác đổi kết quả, bước nhảy quan sát nhận dạng tác động nhân quả cục bộ. RDD mờ chia bước nhảy kết quả cho bước nhảy xác suất điều trị dưới giả định IV bổ sung.",
      "formula": "Sharp RDD τ=limₓ↓c E(Y|X=x)−limₓ↑c E(Y|X=x)",
      "variables": "Fitted limits just above cutoff=82 and below=76: jump=6 units. If treatment uptake instead jumps from .2 to .8, fuzzy Wald ratio=6/.6=10 under its assumptions. These are fitted limits, not arbitrary group averages. The sign above assumes treatment eligibility begins at X≥c; if treatment instead begins below c, reverse the contrast or use the signed fuzzy first stage. A jump of 6 outcome units and a treatment probability jump of −.6 yields −10 under the corresponding fuzzy identification assumptions. The estimand is local to the cutoff. Local-linear example with centered running variable r=X−c: suppose fitted untreated mean immediately below is 76+2r and fitted treated mean above is 82+5r. Evaluating both at r=0 gives the local jump 6, not the difference between observations at r=−2 and r=2 (92−72=20). Different slopes are permitted. Bandwidth controls the bias-variance tradeoff; report cutoff, bandwidth, kernel and uncertainty, and inspect density or covariate discontinuities as diagnostics rather than treating them as proof of validity.|Giới hạn khớp ngay trên ngưỡng=82 và dưới=76: nhảy=6 đơn vị. Nếu tỷ lệ nhận thay vào đó nhảy từ 0,2 lên 0,8, tỷ số Wald mờ=6/0,6=10 dưới giả định tương ứng. Đây là giới hạn khớp, không phải trung bình nhóm tùy ý. Dấu trên giả định đủ điều kiện điều trị khi X≥c; nếu điều trị bắt đầu dưới c, đảo chiều so sánh hoặc dùng bước nhảy xác suất điều trị có dấu trong RDD mờ. Bước nhảy kết quả 6 đơn vị và bước nhảy xác suất điều trị −0,6 cho −10 dưới các giả định nhận dạng tương ứng. Đại lượng ước lượng mang tính cục bộ tại ngưỡng. Ví dụ tuyến tính cục bộ với biến chạy định tâm r=X−c: giả sử trung bình khớp chưa điều trị ngay dưới là 76+2r và đã điều trị phía trên là 82+5r. Thế cả hai tại r=0 cho bước nhảy cục bộ 6, không phải chênh quan sát tại r=−2 và r=2 (92−72=20). Cho phép độ dốc khác nhau. Băng thông chi phối đánh đổi sai lệch–phương sai; báo cáo ngưỡng, băng thông, kernel và bất định, kiểm tra gián đoạn mật độ hoặc biến nền như chẩn đoán thay vì bằng chứng chắc chắn hợp lệ.",
      "evidence": "Lee and Lemieux (2010) review the theoretical basis, validity conditions and estimation choices of regression discontinuity. Their guide explains how behavior around eligibility cutoffs may undermine comparisons, and why bandwidth and functional-form choices matter. It is a methods review, not a numerical treatment effect; a credible application must defend continuity and examine potential sorting and simultaneous policy changes. Research protocol: Record the running variable, cutoff, eligibility rule and actual take-up; estimate local effects using observations near the threshold. In a fuzzy design, an outcome discontinuity of 3 and treatment discontinuity of 0.5 yield a ratio of 6 under IV-type assumptions. Compare bandwidths, inspect density and predetermined covariates, use local rather than global high-order polynomials, and report bias-aware intervals. Passing sorting checks does not prove continuity.|Lee và Lemieux (2010) tổng quan cơ sở lý thuyết, điều kiện hợp lệ và lựa chọn ước lượng hồi quy gián đoạn. Hướng dẫn giải thích hành vi quanh ngưỡng có thể làm suy yếu so sánh và vì sao băng thông, dạng hàm quan trọng. Đây là tổng quan phương pháp, không phải tác động điều trị định lượng; ứng dụng đáng tin cần bảo vệ tính liên tục, xem khả năng sắp xếp và thay đổi chính sách đồng thời. Quy trình nghiên cứu: Ghi biến chạy, ngưỡng, quy tắc đủ điều kiện và thực nhận; ước lượng tác động cục bộ từ quan sát gần ngưỡng. Trong thiết kế fuzzy, gián đoạn kết quả 3 và điều trị 0,5 cho tỷ số 6 dưới giả định dạng IV. So băng thông, xem mật độ và biến xác định trước, dùng đa thức cục bộ thay vì bậc cao toàn miền, báo khoảng xét chệch. Vượt kiểm tra sắp xếp không chứng minh tính liên tục.",
      "application": "Assess scholarship, tax or subsidy thresholds using local fits, bandwidth sensitivity and predetermined covariate checks.|Đánh giá ngưỡng học bổng, thuế hoặc trợ cấp bằng khớp cục bộ, độ nhạy băng thông và kiểm tra biến định trước.",
      "criticism": "Manipulation, other policies at the same cutoff, sparse observations and inappropriate bandwidth or polynomial choices threaten inference; estimates are local.|Thao túng, chính sách khác cùng ngưỡng, ít quan sát và chọn băng thông hoặc đa thức không phù hợp đe dọa suy luận; ước lượng mang tính cục bộ.",
      "publication": "World Bank — Impact Evaluation in Practice, chapter 6",
      "url": "https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice",
      "sourceType": "reference",
      "related": [
        "instrumental-variables",
        "rct",
        "ols",
        "difference-in-differences"
      ],
      "references": [
        {
          "title": "Lee & Lemieux (2010), Regression Discontinuity Designs in Economics",
          "url": "https://www.nber.org/papers/w14723",
          "type": "Methods review"
        }
      ],
      "decision": ""
    },
    {
      "id": "var",
      "cat": "methods",
      "title": "Vector Autoregression (VAR)|Tự hồi quy vector",
      "author": "Christopher A. Sims",
      "year": 1980,
      "nobel": 2011,
      "summary": "VAR models joint dynamics of several time series using their own and each other's lagged values.|VAR mô hình hóa động lực chung nhiều chuỗi thời gian bằng giá trị trễ của chính chúng và của nhau.",
      "mechanism": "A reduced-form VAR relates each variable to the lagged vector and correlated innovations. Forecasting uses estimated dynamics; causal impulse responses need identification of structural shocks, such as defensible timing or sign restrictions. Stability, lag order and stationarity/cointegration treatment matter.|VAR dạng rút gọn liên hệ mỗi biến với vector trễ và đổi mới tương quan. Dự báo dùng động lực ước lượng; phản ứng xung nhân quả cần nhận dạng cú sốc cấu trúc, như hạn chế thời điểm hoặc dấu có cơ sở. Ổn định, bậc trễ và xử lý tính dừng/đồng liên kết quan trọng.",
      "formula": "yₜ=c+A₁yₜ₋₁+…+Aₚyₜ₋ₚ+uₜ",
      "variables": "Toy VAR(1), c=0, A=[[.5,.2],[.1,.4]], previous y=(2,1) gives next conditional mean (1.2,.6). Iterating once more gives (.72,.36). These are forecasts with zero expected innovations, not identified structural impulse responses. For the stated VAR(1) matrix, eigenvalues are .6 and .3, both inside the unit circle, so the recursion is stable. A reduced-form innovation (1,0) propagates as (1,0) at horizon 0, (.5,.1) at horizon 1 and (.27,.09) at horizon 2. The sum across all horizons is (I−A)⁻¹(1,0)=(15/7,5/14)≈(2.1429,.3571). These are responses to a specified reduced-form disturbance; interpreting it as a monetary or supply shock needs additional structural restrictions.|VAR(1) minh họa c=0, A=[[0,5;0,2],[0,1;0,4]], y trước=(2;1) cho kỳ vọng kỳ sau (1,2;0,6). Lặp tiếp cho (0,72;0,36). Đây là dự báo với kỳ vọng đổi mới bằng không, không phải phản ứng xung cấu trúc đã nhận dạng. Với ma trận VAR(1) đã nêu, trị riêng là 0,6 và 0,3, đều trong đường tròn đơn vị, nên truy hồi ổn định. Nhiễu dạng rút gọn (1,0) lan truyền thành (1,0) tại chân trời 0, (0,5;0,1) tại chân trời 1 và (0,27;0,09) tại chân trời 2. Tổng mọi chân trời là (I−A)⁻¹(1,0)=(15/7;5/14)≈(2,1429;0,3571). Đây là phản ứng với nhiễu dạng rút gọn quy định; diễn giải là cú sốc tiền tệ hay cung đòi hạn chế cấu trúc bổ sung.",
      "evidence": "Sims's VAR work is part of the 2011 Nobel award for empirical macroeconomic cause-and-effect research. The prize also recognized Sargent's distinct contributions; a VAR alone does not solve policy-regime identification. Research protocol: Align frequency, transformations and release dates; select lag order and inspect residual autocorrelation and system stability before estimating impulse responses. A reduced-form innovation can combine several economic shocks. Specify timing, sign or external-instrument restrictions to recover a structural interpretation and report sensitivity to alternative identification and variable ordering. Evaluate forecasts using only information available at each forecast origin.|VAR của Sims thuộc Nobel 2011 về nghiên cứu thực nghiệm nhân quả vĩ mô. Giải cũng ghi nhận đóng góp riêng của Sargent; VAR riêng lẻ không giải quyết nhận dạng chế độ chính sách. Quy trình nghiên cứu: Đồng bộ tần suất, biến đổi và ngày công bố; chọn độ trễ, xem tự tương quan phần dư và ổn định hệ trước ước lượng phản ứng xung. Đổi mới dạng rút gọn có thể gộp nhiều cú sốc kinh tế. Xác định hạn chế thời điểm, dấu hoặc biến công cụ ngoài để diễn giải cấu trúc và báo độ nhạy với nhận dạng và thứ tự biến thay thế. Đánh giá dự báo chỉ dùng thông tin có tại mỗi mốc dự báo.",
      "application": "Forecast joint movements of output, inflation and rates; report uncertainty, lag sensitivity, and identification assumptions for shock scenarios.|Dự báo chuyển động chung sản lượng, lạm phát, lãi suất; báo bất định, độ nhạy bậc trễ và giả định nhận dạng kịch bản cú sốc.",
      "criticism": "Parameter instability, overfitting, nonstationarity and ordering-dependent structural identification can produce misleading inference. Lucas critique matters when policy rules change.|Tham số bất ổn, quá khớp, không dừng và nhận dạng cấu trúc phụ thuộc thứ tự có thể gây suy luận sai. Phê phán Lucas quan trọng khi quy tắc chính sách đổi.",
      "publication": "Sims (1980), Macroeconomics and Reality",
      "url": "https://doi.org/10.2307/1912017",
      "sourceType": "original",
      "related": [
        "ols",
        "lucas-critique",
        "macro-stabilization",
        "cointegration",
        "structural-macro",
        "frisch-tinbergen"
      ],
      "references": [
        {
          "title": "MIT — Economics course catalog, time-series methods",
          "url": "https://catalog.mit.edu/subjects/14/",
          "type": "Reference"
        },
        {
          "title": "Hyndman & Athanasopoulos, Forecasting: Principles and Practice — Forecaster's Toolbox",
          "url": "https://otexts.robjhyndman.com/fpp2/toolbox.html",
          "type": "Methods textbook"
        }
      ],
      "decision": ""
    },
    {
      "id": "cointegration",
      "cat": "methods",
      "title": "Cointegration & Error Correction|Đồng liên kết và hiệu chỉnh sai số",
      "author": "Robert Engle; Clive Granger",
      "year": 1987,
      "nobel": 2003,
      "summary": "Nonstationary series may share a stationary linear combination, indicating a stable long-run statistical relationship.|Chuỗi không dừng có thể có tổ hợp tuyến tính dừng, chỉ quan hệ thống kê dài hạn ổn định.",
      "mechanism": "For I(1) variables, cointegration means a nonzero vector makes the combination I(0). An error-correction model links short-run changes to deviations from long-run equilibrium. Cointegration is not proof of a structural causal relationship; estimate and test with methods appropriate to integration order.|Với biến I(1), đồng liên kết nghĩa vector khác không làm tổ hợp I(0). Mô hình hiệu chỉnh sai số liên hệ thay đổi ngắn hạn với lệch cân bằng dài hạn. Đồng liên kết không chứng minh quan hệ nhân quả cấu trúc; ước lượng và kiểm định phù hợp bậc tích hợp.",
      "formula": "Δyₜ=α(yₜ₋₁−βxₜ₋₁)+γΔxₜ+εₜ",
      "variables": "Let y previous=110, x previous=100, β=1, α=−.2, γ=.5, Δx=4 and innovation zero. Δy=−2+2=0. With x unchanged, deviation 10 induces adjustment −2. This is a specified illustration, not a cointegration test. In the stated error-correction example, hold x fixed at 100 and future innovations at zero. With β=1 and α=−.2, deviation d_t=y_t−100 follows d_t=.8d_(t−1). From deviation 10, successive values are 8,6.4,5.12; the deterministic half-life is ln(.5)/ln(.8)≈3.11 periods. This conditional adjustment calculation does not establish that the observed series are I(1) or cointegrated, nor does it imply that x is structurally exogenous.|Cho y trước=110, x trước=100, β=1, α=−0,2, γ=0,5, Δx=4 và đổi mới bằng không. Δy=−2+2=0. Khi x không đổi, lệch 10 tạo điều chỉnh −2. Đây là minh họa cho trước, không phải kiểm định đồng liên kết. Trong ví dụ hiệu chỉnh sai số đã nêu, giữ x=100 và nhiễu tương lai bằng 0. Với β=1 và α=−0,2, độ lệch d_t=y_t−100 tuân d_t=0,8d_(t−1). Từ lệch 10, giá trị kế tiếp là 8;6,4;5,12; thời gian bán rã tất định là ln(0,5)/ln(0,8)≈3,11 kỳ. Tính điều chỉnh có điều kiện này không xác lập chuỗi quan sát là I(1) hay đồng liên kết, cũng không hàm ý x ngoại sinh cấu trúc.",
      "evidence": "Engle and Granger (1987) formalize cointegration and error correction; the 2003 prize recognized Granger's analysis of common trends and Engle's distinct research on time-varying volatility. Research protocol: Test integration orders and account for possible trend terms or structural breaks before estimating long-run relationships. In a two-variable I(1) example, cointegration requires a stationary linear combination, not merely a high R² in levels. Use suitable cointegration-test critical values and inspect error-correction dynamics. Long-run comovement alone does not identify which variable causes the other.|Engle và Granger (1987) chính thức hóa đồng liên kết và hiệu chỉnh sai số; Nobel 2003 ghi nhận Granger phân tích xu hướng chung và nghiên cứu riêng của Engle về biến động thay đổi theo thời gian. Quy trình nghiên cứu: Kiểm tra bậc tích hợp và xét thành phần xu hướng hoặc đứt gãy trước ước lượng quan hệ dài hạn. Trong ví dụ hai biến I(1), đồng liên kết cần tổ hợp tuyến tính dừng, không chỉ R² cao ở mức. Dùng giá trị tới hạn phù hợp kiểm định đồng liên kết và xem động lực hiệu chỉnh sai số. Đồng biến dài hạn không tự nhận dạng biến nào gây ra biến kia.",
      "application": "Investigate long-run relationships between economic fundamentals and prices; distinguish short-run movements from estimated equilibrium deviations.|Nghiên cứu quan hệ dài hạn giữa yếu tố cơ bản và giá; phân biệt chuyển động ngắn hạn với lệch cân bằng ước lượng.",
      "criticism": "Spurious regression, structural breaks, wrong integration order and unstable adjustment parameters can invalidate interpretation; cointegration does not ensure profitable trading.|Hồi quy giả, đứt gãy cấu trúc, sai bậc tích hợp và tham số điều chỉnh bất ổn có thể làm diễn giải sai; đồng liên kết không bảo đảm giao dịch có lãi.",
      "publication": "Engle & Granger (1987), Co-Integration and Error Correction: Representation, Estimation, and Testing",
      "url": "https://doi.org/10.2307/1913236",
      "sourceType": "original",
      "related": [
        "var",
        "ols",
        "ppp",
        "arch-garch"
      ],
      "references": [
        {
          "title": "Nobel — historical survey 1969–2007",
          "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
          "type": "Reference"
        }
      ],
      "decision": ""
    },
    {
      "id": "arch-garch",
      "cat": "methods",
      "title": "ARCH & GARCH Volatility|Biến động ARCH và GARCH",
      "author": "Robert Engle; Tim Bollerslev",
      "year": 1986,
      "nobel": 2003,
      "summary": "Conditional return variance may change over time and respond to recent shocks, producing volatility clustering.|Phương sai lợi suất có điều kiện có thể đổi theo thời gian và phản ứng cú sốc gần đây, tạo cụm biến động.",
      "mechanism": "ARCH links conditional variance to lagged squared residuals; GARCH also includes lagged conditional variance. For standard GARCH(1,1), ω>0, α,β≥0 and α+β<1 ensure a finite unconditional variance under standard innovation assumptions. Conditional variance is not the same as realized volatility or expected return.|ARCH liên hệ phương sai có điều kiện với bình phương phần dư trễ; GARCH thêm phương sai có điều kiện trễ. Với GARCH(1,1) chuẩn, ω>0, α,β≥0 và α+β<1 bảo đảm phương sai vô điều kiện hữu hạn dưới giả định đổi mới chuẩn. Phương sai có điều kiện khác biến động thực hiện hoặc lợi suất kỳ vọng.",
      "formula": "hₜ=ω+αεₜ₋₁²+βhₜ₋₁; long-run variance=ω/(1−α−β)",
      "variables": "Daily decimal units: ω=.000002, α=.10, β=.85, ε previous=.03, h previous=.0001. h next=.000177; daily conditional SD≈1.33%. Long-run variance=.00004, SD≈.632%. No annualization is implied. The stationarity condition for the usual positive-variance GARCH(1,1) with standardized innovations is α+β<1 for a finite unconditional variance. Here .95<1; expected next variance after the computed h is ω+(α+β)h=.00017015, conditional on zero-mean unit-variance standardized future innovations. The current variance is above the long-run level, so this forecast moves toward it. At forecast origin t, define h_(t+1) as the known one-step conditional variance and h̄=ω/(1−α−β). For k≥1, E_t[h_(t+k)]=h̄+(α+β)^(k−1)(h_(t+1)−h̄). The deviation halves after about ln(.5)/ln(.95)=13.51 additional daily steps. Square root of forecast variance is not generally the expected square root of future conditional variance.|Đơn vị thập phân ngày: ω=0,000002, α=0,10, β=0,85, ε trước=0,03, h trước=0,0001. h sau=0,000177; độ lệch chuẩn có điều kiện ngày≈1,33%. Phương sai dài hạn=0,00004, độ lệch chuẩn≈0,632%. Không ngụ ý quy đổi năm. Điều kiện để phương sai vô điều kiện hữu hạn trong GARCH(1,1) thông thường với hệ số không âm và nhiễu chuẩn hóa là α+β<1. Ở đây 0,95<1; kỳ vọng phương sai kỳ kế tiếp sau h đã tính là ω+(α+β)h=0,00017015, với nhiễu tương lai chuẩn hóa có kỳ vọng 0 và phương sai 1. Phương sai hiện tại cao hơn dài hạn nên dự báo tiến dần về mức đó. Tại thời điểm dự báo t, đặt h_(t+1) là phương sai có điều kiện một bước đã biết và h̄=ω/(1−α−β). Với k≥1, E_t[h_(t+k)]=h̄+(α+β)^(k−1)(h_(t+1)−h̄). Độ lệch giảm một nửa sau khoảng ln(0,5)/ln(0,95)=13,51 bước ngày bổ sung. Căn bậc hai phương sai dự báo nói chung không bằng kỳ vọng căn bậc hai phương sai có điều kiện tương lai.",
      "evidence": "Engle's ARCH contribution was recognized in the 2003 award. Bollerslev generalized the recursion; empirical forecasting performance depends on data frequency, specification and loss criterion. Research protocol: Choose return frequency, scale and innovation distribution; avoid fitting the variance recursion directly to nonstationary price levels. Inspect standardized residuals and squared standardized residuals, test parameter constraints, and compare one-step or multi-step variance forecasts with a simple benchmark on chronological holdouts. If realized variance is the proxy, report its measurement noise; evaluate tail-risk calibration separately from variance accuracy.|Đóng góp ARCH của Engle được Nobel 2003 ghi nhận. Bollerslev tổng quát hóa truy hồi; hiệu quả dự báo thực nghiệm phụ thuộc tần suất dữ liệu, đặc tả và tiêu chí tổn thất. Quy trình nghiên cứu: Chọn tần suất lợi suất, thang đo và phân phối đổi mới; tránh khớp truy hồi phương sai trực tiếp với mức giá không dừng. Xem phần dư chuẩn hóa và bình phương của chúng, kiểm tra ràng buộc tham số, so dự báo phương sai một hoặc nhiều bước với chuẩn đơn giản trên mẫu giữ lại theo thời gian. Nếu phương sai thực hiện là đại diện, báo nhiễu đo; đánh giá hiệu chỉnh rủi ro đuôi riêng với độ chính xác phương sai.",
      "application": "Forecast changing risk for scenario analysis; compare against simple realized-volatility or historical benchmarks using out-of-sample evaluation.|Dự báo rủi ro thay đổi cho phân tích kịch bản; so với chuẩn biến động thực hiện hoặc lịch sử đơn giản bằng đánh giá ngoài mẫu.",
      "criticism": "Symmetric GARCH ignores asymmetric shock effects; heavy tails, structural breaks and extreme events can make variance-based risk estimates inadequate. Diagnostic: α+β=0.95 means persistent variance shocks, not a 95% probability of a crisis. At α+β≥1 the usual finite unconditional variance formula is invalid. Use out-of-sample variance forecasts and residual diagnostics before interpreting calibrated parameters.|GARCH đối xứng bỏ qua tác động cú sốc bất đối xứng; đuôi dày, đứt gãy và sự kiện cực đoan có thể làm ước lượng rủi ro dựa phương sai không đủ. Chẩn đoán: α+β=0,95 nghĩa là cú sốc phương sai dai dẳng, không phải xác suất khủng hoảng 95%. Khi α+β≥1 công thức phương sai vô điều kiện hữu hạn thông thường mất hiệu lực. Kiểm tra dự báo phương sai ngoài mẫu và phần dư trước khi diễn giải tham số.",
      "publication": "Bollerslev (1986), Generalized Autoregressive Conditional Heteroskedasticity",
      "url": "https://doi.org/10.1016/0304-4076(86)90063-1",
      "sourceType": "original",
      "related": [
        "var",
        "cointegration",
        "portfolio",
        "market-funding-liquidity"
      ],
      "references": [
        {
          "title": "Engle (1982), Autoregressive Conditional Heteroscedasticity",
          "url": "https://doi.org/10.2307/1912773",
          "type": "Original paper"
        },
        {
          "title": "Hyndman & Athanasopoulos, Forecasting: Principles and Practice — Forecaster's Toolbox",
          "url": "https://otexts.robjhyndman.com/fpp2/toolbox.html",
          "type": "Methods textbook"
        }
      ],
      "decision": ""
    },
    {
      "id": "labor-search",
      "cat": "methods",
      "title": "Labor Search & Matching (DMP)|Tìm kiếm và ghép nối lao động",
      "author": "Peter Diamond; Dale Mortensen; Christopher Pissarides",
      "year": 1994,
      "nobel": 2010,
      "summary": "Costly search means unemployment and vacancies can coexist even when workers and firms want to trade.|Tìm kiếm tốn chi phí khiến thất nghiệp và vị trí trống có thể cùng tồn tại dù người lao động và doanh nghiệp muốn giao dịch.",
      "mechanism": "A matching function combines unemployed workers and vacancies into new matches. Firms create vacancies when expected match surplus justifies recruitment costs; bargaining determines wages in many DMP variants. Job finding and separation govern unemployment flows. Unlike stable assignment matching, this model focuses on search frictions and dynamic job creation.|Hàm ghép nối kết hợp người thất nghiệp và vị trí trống thành việc làm mới. Doanh nghiệp mở vị trí khi thặng dư ghép nối kỳ vọng bù chi phí tuyển; thương lượng quyết định lương trong nhiều biến thể DMP. Tìm việc và mất việc chi phối dòng thất nghiệp. Khác ghép nối phân bổ ổn định, mô hình chú trọng ma sát tìm kiếm và tạo việc làm động.",
      "formula": "M=μU^αV^(1−α); f=M/U; u*=s/(s+f) in a two-state steady-state flow model",
      "variables": "U=100,V=25,μ=.4,α=.5 gives M=20 per period and f=.2. With separation s=.05, steady unemployment share u*=.05/.25=.20. Both transition rates use the same time unit; fixed rates and a constant labor force are illustrative assumptions.|U=100,V=25,μ=0,4,α=0,5 cho M=20 mỗi kỳ và f=0,2. Với mất việc s=0,05, tỷ lệ thất nghiệp dừng u*=0,05/0,25=0,20. Cả hai tỷ lệ chuyển trạng thái cùng đơn vị thời gian; tỷ lệ cố định và lực lượng lao động không đổi là giả định minh họa.",
      "evidence": "The 2010 Nobel award recognized research on markets with search frictions. Mortensen's biography explains the job-creation condition in DMP; the numerical example is not an empirical estimate.|Nobel 2010 ghi nhận nghiên cứu thị trường có ma sát tìm kiếm. Tiểu sử Mortensen giải thích điều kiện tạo việc làm DMP; ví dụ số không phải ước lượng thực nghiệm.",
      "application": "Track vacancies, hiring rates, separations and recruiting costs to distinguish weak labor demand from matching inefficiency.|Theo dõi vị trí trống, tỷ lệ tuyển, mất việc và chi phí tuyển để phân biệt cầu lao động yếu với ghép nối kém hiệu quả.",
      "criticism": "Heterogeneous skills, on-the-job search, wage rigidity and endogenous participation complicate a two-state model; the matching function can shift.|Kỹ năng khác nhau, tìm việc khi đang làm, lương cứng nhắc và tham gia nội sinh làm phức tạp mô hình hai trạng thái; hàm ghép nối có thể dịch chuyển.",
      "publication": "Nobel Prize — Mortensen biographical account of DMP",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2010/mortensen/biographical/",
      "sourceType": "reference",
      "related": [
        "matching",
        "nash-bargaining",
        "phillips",
        "human-capital"
      ],
      "references": [
        {
          "title": "Pissarides — Nobel biographical account",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2010/pissarides/biographical/",
          "type": "Reference"
        }
      ],
      "decision": ""
    },
    {
      "id": "labor-monopsony",
      "cat": "methods",
      "title": "Labor Market Monopsony|Quyền lực độc quyền mua lao động",
      "author": "Joan Robinson; modern labor economics",
      "year": 1933,
      "nobel": null,
      "summary": "Employers may face upward-sloping firm-specific labor supply and possess wage-setting power even when many firms exist.|Doanh nghiệp có thể đối mặt cung lao động riêng dốc lên và có quyền định lương dù tồn tại nhiều doanh nghiệp.",
      "mechanism": "With uniform wages and differentiable upward-sloping labor supply, hiring an additional worker raises the wage bill by more than the worker's wage. A profit-maximizing firm equates marginal expenditure on labor with marginal revenue product. Search costs and differentiated job amenities can create this power without a literal single buyer.|Với lương đồng nhất và cung lao động dốc lên khả vi, tuyển thêm một người làm quỹ lương tăng nhiều hơn lương người đó. Doanh nghiệp tối đa hóa lợi nhuận cân bằng chi tiêu cận biên lao động với sản phẩm doanh thu cận biên. Chi phí tìm việc và tiện ích công việc khác biệt tạo quyền lực này dù không chỉ một bên mua.",
      "formula": "ME_L=w(1+1/ε); at interior optimum w=MRPL·ε/(1+ε)",
      "variables": "At firm-specific wage elasticity ε=4 and MRPL=25, illustrative wage=20 and marginal labor expenditure=25. The markdown relative to MRPL is 20%, not the same denominator as MRPL/w−1=25%.|Với độ co giãn cung lao động riêng ε=4 và MRPL=25, lương minh họa=20 và chi tiêu cận biên=25. Mức giảm so MRPL là 20%, khác mẫu số của MRPL/w−1=25%.",
      "evidence": "NBER's review of monopsony discusses firm-level supply elasticity, amenities and wage markdowns; markdowns alone do not establish the magnitude of welfare loss. Azar, Marinescu and Steinbaum study employer concentration using online vacancy data by geography and occupation. Their empirical market definitions matter; vacancy concentration is not identical to firm-level labor-supply elasticity or a causal measure of wage markdown.|Tổng quan NBER về monopsony bàn độ co giãn cung cấp doanh nghiệp, tiện ích và mức giảm lương; mức giảm riêng lẻ không xác định quy mô tổn thất phúc lợi. Azar, Marinescu và Steinbaum nghiên cứu tập trung nhà tuyển dụng bằng dữ liệu tuyển trực tuyến theo địa lý và nghề. Định nghĩa thị trường thực nghiệm có ý nghĩa; tập trung vị trí trống không đồng nhất độ co giãn cung lao động riêng doanh nghiệp hay thước đo nhân quả giảm lương.",
      "application": "Analyze worker mobility, employer competition, recruitment costs and wage sensitivity rather than assuming concentration alone proves market power.|Phân tích di chuyển lao động, cạnh tranh tuyển dụng, chi phí tuyển và độ nhạy lương thay vì giả định tập trung tự chứng minh quyền lực thị trường.",
      "criticism": "Uniform-wage and static assumptions may fail; bargaining, amenities, productivity differences and labor-market dynamics alter the simple formula.|Giả định lương đồng nhất và tĩnh có thể sai; thương lượng, tiện ích, khác biệt năng suất và động lực thị trường làm đổi công thức giản lược.",
      "publication": "NBER — Labor Market Monopsony: Fundamentals and Frontiers",
      "url": "https://www.nber.org/papers/w33467",
      "sourceType": "reference",
      "related": [
        "labor-search",
        "minimum-wage",
        "monopoly",
        "elasticity"
      ],
      "references": [
        {
          "title": "Azar, Marinescu & Steinbaum, Labor Market Concentration",
          "url": "https://www.nber.org/papers/w24147",
          "type": "Empirical research"
        }
      ],
      "decision": ""
    },
    {
      "id": "minimum-wage",
      "cat": "methods",
      "title": "Minimum Wage Economics|Kinh tế học lương tối thiểu",
      "author": "David Card; Alan Krueger; labor economics literature",
      "year": 1994,
      "nobel": 2021,
      "summary": "A wage floor can reduce employment in a competitive benchmark but may increase employment over a range in a simple monopsony model.|Sàn lương có thể giảm việc làm trong chuẩn cạnh tranh nhưng có thể tăng việc làm trong một khoảng ở mô hình monopsony đơn giản.",
      "mechanism": "Competitive employment is constrained by labor demand at a binding wage floor. In a uniform-wage monopsony, a moderately binding floor can flatten marginal expenditure over a segment and induce more hiring. Actual responses also depend on prices, hours, productivity, compliance and firm entry or exit.|Việc làm cạnh tranh bị giới hạn bởi cầu lao động khi sàn lương có hiệu lực. Trong monopsony lương đồng nhất, sàn vừa phải có thể làm phẳng chi tiêu cận biên trên một đoạn và tăng tuyển. Phản ứng thực tế còn tùy giá, giờ làm, năng suất, tuân thủ và doanh nghiệp gia nhập hay rời thị trường.",
      "formula": "Toy supply w=10+L; MRPL=40−L; monopsony ME=10+2L",
      "variables": "Monopsony gives L=10,w=20. Competitive equilibrium L=15,w=25. Floor w=24 yields L=14 under the toy model; floor w=30 yields demand L=10 while supply L=20. These are model outputs, not empirical policy predictions.|Monopsony cho L=10,w=20. Cân bằng cạnh tranh L=15,w=25. Sàn w=24 cho L=14 trong minh họa; sàn w=30 cho cầu L=10 trong khi cung L=20. Đây là kết quả mô hình, không phải dự báo chính sách thực nghiệm.",
      "evidence": "Card and Krueger studied employment around a New Jersey wage increase using a comparison region. Subsequent NBER work examines search responses and heterogeneity in employment effects; no single result establishes a universal policy elasticity. Research protocol: Collect employment, hours, wages and business outcomes before and after policy changes, including exposure to the binding wage floor. Choose a credible comparison with similar counterfactual trends or another justified design. Distinguish total employment, job flows, hours and earnings; check spillovers across borders, sector composition, anticipation and policy overlap. Report confidence intervals and heterogeneity rather than interpreting an insignificant coefficient as proof of no effect.|Card và Krueger nghiên cứu việc làm quanh tăng lương New Jersey với vùng so sánh. Nghiên cứu NBER sau xem phản ứng tìm việc và khác biệt tác động việc làm; không kết quả riêng nào xác lập độ co giãn chính sách phổ quát. Quy trình nghiên cứu: Thu thập việc làm, giờ, lương và kết quả doanh nghiệp trước/sau đổi chính sách, gồm phơi nhiễm với sàn lương ràng buộc. Chọn đối chứng đáng tin có xu hướng phản thực tương tự hoặc thiết kế khác có biện minh. Phân biệt việc làm tổng, luồng việc, giờ và thu nhập; xem lan tỏa qua biên giới, thành phần ngành, kỳ vọng trước và chính sách chồng lấn. Báo khoảng tin cậy và khác biệt tác động thay vì coi hệ số không ý nghĩa là bằng chứng không tác động.",
      "application": "Stress-test staffing, hours, prices and operating margins under different wage floors; evaluate observed outcomes using credible comparison groups.|Kiểm tra nhân sự, giờ, giá và biên hoạt động theo các sàn lương; đánh giá kết quả quan sát bằng nhóm so sánh đáng tin.",
      "criticism": "Results vary by baseline wages, sector, local competition and policy size; employment counts alone miss hours, earnings and distributional changes.|Kết quả thay đổi theo lương ban đầu, ngành, cạnh tranh địa phương và độ lớn chính sách; số việc làm không phản ánh hết giờ, thu nhập và phân phối.",
      "publication": "Card & Krueger — Minimum Wages and Employment (working paper 1993; publication 1994)",
      "url": "https://www.nber.org/papers/w4509",
      "sourceType": "original",
      "related": [
        "labor-monopsony",
        "difference-in-differences",
        "labor-search"
      ],
      "references": [
        {
          "title": "NBER — The Minimum Wage and Search Effort",
          "url": "https://www.nber.org/papers/w25128",
          "type": "Empirical research"
        }
      ],
      "decision": ""
    },
    {
      "id": "labor-supply",
      "cat": "methods",
      "title": "Labor Supply & Leisure Choice|Cung lao động và lựa chọn nghỉ ngơi",
      "author": "Labor economics literature",
      "year": 2017,
      "nobel": null,
      "summary": "Individuals allocate time between paid work and nonmarket activities subject to a budget and time constraint.|Cá nhân phân bổ thời gian giữa làm việc có lương và hoạt động phi thị trường dưới ràng buộc ngân sách và thời gian.",
      "mechanism": "A higher net wage raises the opportunity cost of leisure, encouraging work through substitution; if leisure is normal, higher purchasing power can encourage leisure through the income effect. Participation is an extensive margin; hours conditional on working are an intensive margin.|Lương ròng cao hơn tăng chi phí cơ hội nghỉ ngơi, khuyến khích làm việc qua thay thế; nếu nghỉ ngơi là hàng hóa thông thường, sức mua cao hơn có thể khuyến khích nghỉ qua hiệu ứng thu nhập. Tham gia là biên mở rộng; số giờ khi làm là biên chuyên sâu.",
      "formula": "C=w(T−ℓ)+Y₀; interior optimum MRS(ℓ,C)=w",
      "variables": "With T=16 discretionary hours, Y₀=40 and w=15, working 8 hours gives consumption budget 160; working 6 gives 130. At w=20, working 6 gives 160. These are feasible budgets, not optimal choices without preferences.|Với T=16 giờ tùy ý, Y₀=40 và w=15, làm 8 giờ cho ngân sách 160; làm 6 giờ cho 130. Tại w=20, làm 6 giờ cho 160. Đây là ngân sách khả thi, không phải lựa chọn tối ưu nếu chưa biết sở thích.",
      "evidence": "Chetty (2012) synthesizes labor-supply evidence allowing for optimization frictions and reports pooled compensated (Hicksian) elasticities of 0.33 for hours conditional on employment and 0.25 for participation after accounting for frictions. These are study-specific synthesis estimates, not uncompensated or Frisch elasticities, and cannot be applied mechanically to a particular workforce. Responses vary with institutions, adjustment costs and the population studied.|Chetty (2012) tổng hợp bằng chứng cung lao động có xét ma sát tối ưu và báo độ co giãn bù đắp (Hicksian) gộp 0,33 cho số giờ khi có việc và 0,25 cho tham gia sau khi xét ma sát. Đây là ước lượng tổng hợp riêng nghiên cứu, không phải độ co giãn không bù đắp hay Frisch, và không áp máy móc cho lực lượng lao động cụ thể. Phản ứng thay đổi theo thể chế, chi phí điều chỉnh và dân số.",
      "application": "Assess net wages, childcare costs, benefits withdrawal, scheduling flexibility and labor participation when forecasting staffing.|Đánh giá lương ròng, chi phí chăm trẻ, giảm trợ cấp, linh hoạt lịch và tham gia lao động khi dự báo nhân sự.",
      "criticism": "Unpaid caregiving is not simply leisure; fixed work schedules, household bargaining, taxes and constraints can make the smooth interior solution unrealistic.|Chăm sóc không lương không chỉ là nghỉ ngơi; lịch cố định, thương lượng hộ, thuế và ràng buộc có thể làm nghiệm nội trơn không thực tế.",
      "publication": "OpenStax — Indifference Curves, labor-leisure choice",
      "url": "https://openstax.org/books/principles-microeconomics-2e/pages/b-indifference-curves",
      "sourceType": "reference",
      "related": [
        "consumer-choice",
        "elasticity",
        "human-capital",
        "gender-earnings-gap",
        "heckman-selection",
        "labor-monopsony"
      ],
      "references": [
        {
          "title": "Chetty (2012), Bounds on Elasticities With Optimization Frictions",
          "url": "https://doi.org/10.3982/ECTA9043",
          "type": "Research synthesis"
        }
      ],
      "decision": ""
    },
    {
      "id": "labor-discrimination",
      "cat": "methods",
      "title": "Economics of Labor Discrimination|Kinh tế học phân biệt đối xử lao động",
      "author": "Gary Becker; Kenneth Arrow; Edmund Phelps",
      "year": 1957,
      "nobel": 1992,
      "summary": "Unequal treatment may arise from preferences, group-based inference, institutional barriers or other mechanisms unrelated to individual productivity.|Đối xử bất bình đẳng có thể phát sinh từ định kiến, suy luận theo nhóm, rào cản thể chế hoặc cơ chế khác không liên quan năng suất cá nhân.",
      "mechanism": "Taste-based models represent an employer's discriminatory preference as a perceived additional cost. Statistical-discrimination models analyze reliance on group information when individual signals are noisy; explanation does not justify discriminatory treatment. Randomized correspondence studies can isolate differential callbacks caused by a manipulated signal.|Mô hình định kiến biểu diễn sở thích phân biệt của nhà tuyển dụng như chi phí cảm nhận bổ sung. Mô hình phân biệt thống kê phân tích dựa trên thông tin nhóm khi tín hiệu cá nhân nhiễu; giải thích không biện minh đối xử phân biệt. Thử nghiệm hồ sơ ngẫu nhiên có thể cô lập chênh lệch gọi lại do tín hiệu được thay đổi.",
      "formula": "Toy perceived cost=w+d; callback gap=p_A−p_B",
      "variables": "At equal wage 20 and hypothetical bias cost d=3, perceived cost becomes 23. In a separate illustrative audit with 1000 applications per group and 120 versus 80 callbacks, rates are 12% and 8%; gap 4 percentage points, relative ratio 1.5. These are not measured study counts.|Cùng lương 20 và chi phí định kiến giả định d=3, chi phí cảm nhận thành 23. Trong kiểm tra minh họa riêng với 1000 hồ sơ mỗi nhóm và 120 so 80 lượt gọi, tỷ lệ 12% và 8%; chênh 4 điểm phần trăm, tỷ số 1,5. Đây không phải số liệu nghiên cứu đo được.",
      "evidence": "Bertrand and Mullainathan randomized perceived racial-name signals on fictitious applications and reported differential callbacks in their study setting. The result concerns hiring callbacks, not all stages of employment; Becker's 1992 award covered wider economic analysis of human behavior. Kline, Rose and Walters (2022) report that randomly assigned distinctively Black rather than white names reduced employer contact probability by 2.1 percentage points in their large-US-employer correspondence experiment. This identifies a contact-stage response to the assigned name signal in that sample, not all hiring, wage or promotion discrimination.|Bertrand và Mullainathan ngẫu nhiên hóa tín hiệu tên gợi chủng tộc trên hồ sơ giả và ghi nhận khác biệt gọi lại trong bối cảnh nghiên cứu. Kết quả nói về gọi tuyển, không phải mọi giai đoạn việc làm; Nobel 1992 của Becker ghi nhận phân tích kinh tế rộng hơn về hành vi con người. Kline, Rose và Walters (2022) báo rằng tên gợi người da đen thay vì da trắng được phân bổ ngẫu nhiên làm giảm xác suất liên hệ của nhà tuyển dụng 2,1 điểm phần trăm trong thí nghiệm hồ sơ ở doanh nghiệp lớn Mỹ. Đây là phản ứng ở giai đoạn liên hệ với tín hiệu tên trong mẫu, không phải toàn bộ phân biệt tuyển dụng, lương hay thăng tiến.",
      "application": "Use structured job criteria, consistent assessments and appropriately designed audits to identify barriers in recruitment and promotion.|Dùng tiêu chí công việc có cấu trúc, đánh giá nhất quán và kiểm tra thiết kế phù hợp để xác định rào cản tuyển dụng và thăng tiến.",
      "criticism": "Unexplained regression residuals are not pure measures of discrimination; audit signals can carry multiple meanings, and a callback experiment does not identify every underlying mechanism.|Phần dư hồi quy chưa giải thích không phải thước đo thuần phân biệt; tín hiệu kiểm tra có thể mang nhiều nghĩa và thử nghiệm gọi lại không nhận dạng mọi cơ chế.",
      "publication": "Bertrand & Mullainathan — Are Emily and Greg More Employable than Lakisha and Jamal? (working paper 2003)",
      "url": "https://www.nber.org/papers/w9873",
      "sourceType": "original",
      "related": [
        "rct",
        "ols",
        "signaling",
        "gender-earnings-gap"
      ],
      "references": [
        {
          "title": "Kline, Rose & Walters (2022), Systemic Discrimination Among Large U.S. Employers",
          "url": "https://www.nber.org/papers/w29053",
          "type": "Correspondence experiment"
        }
      ],
      "decision": ""
    },
    {
      "id": "gender-earnings-gap",
      "cat": "methods",
      "title": "Gender Earnings Gap & Career Dynamics|Chênh lệch thu nhập theo giới và động lực nghề nghiệp",
      "author": "Claudia Goldin",
      "year": 2023,
      "nobel": 2023,
      "summary": "Earnings gaps reflect multiple mechanisms involving participation, occupation, hours, career interruptions, job flexibility and unequal treatment.|Chênh lệch thu nhập phản ánh nhiều cơ chế về tham gia, nghề, giờ, gián đoạn sự nghiệp, linh hoạt công việc và đối xử bất bình đẳng.",
      "mechanism": "Historical changes in education, family roles and employment alter participation and careers. Some jobs reward continuous availability or long hours disproportionately, making flexibility costly. Compare hourly versus annual earnings and distinguish raw gaps from conditional regression gaps.|Biến đổi lịch sử giáo dục, vai trò gia đình và việc làm ảnh hưởng tham gia và nghề nghiệp. Một số việc thưởng khả dụng liên tục hoặc giờ dài không tỷ lệ thuận, làm linh hoạt tốn kém. So thu nhập giờ với năm và phân biệt chênh thô với chênh hồi quy có điều kiện.",
      "formula": "Raw relative gap=1−median earnings_B/median earnings_A",
      "variables": "Comparable annual medians 48,000 and 60,000 yield a 20% gap relative to group A. Group A earns 25% more than group B. Neither calculation identifies discrimination or controls for hours and selection into work.|Trung vị năm có thể so sánh 48.000 và 60.000 cho chênh 20% so nhóm A. Nhóm A thu cao hơn nhóm B 25%. Cả hai phép tính không nhận dạng phân biệt hoặc kiểm soát giờ và lựa chọn tham gia.",
      "evidence": "Goldin's 2023 prize recognized advances in understanding women's labor-market outcomes. Her historical research documents changes in participation and careers; raw cross-sectional gaps do not establish a single causal explanation. Goldin (2014) analyzes the remaining earnings gap after substantial historical convergence and emphasizes how jobs reward long or inflexible hours. Occupational pay patterns motivate mechanisms but do not establish that a single intervention eliminates the entire gap.|Nobel 2023 Goldin ghi nhận tiến bộ hiểu kết quả thị trường lao động của phụ nữ. Nghiên cứu lịch sử ghi nhận thay đổi tham gia và nghề nghiệp; chênh cắt ngang thô không xác định một giải thích nhân quả duy nhất. Goldin (2014) phân tích chênh thu nhập còn lại sau hội tụ lịch sử đáng kể và nhấn mạnh cách công việc thưởng giờ dài hoặc thiếu linh hoạt. Mẫu trả lương theo nghề gợi cơ chế nhưng không xác lập một can thiệp duy nhất xóa toàn bộ chênh lệch.",
      "application": "Compare pay within clearly defined job categories, promotion patterns, retention and scheduling; examine how workplace design affects career continuity.|So lương trong nhóm công việc xác định rõ, thăng tiến, giữ chân và lịch làm; xem thiết kế nơi làm ảnh hưởng tính liên tục nghề nghiệp.",
      "criticism": "Selection into employment, omitted variables and differences in hours complicate comparisons. Controlling for variables that are themselves affected by discrimination may conceal relevant channels.|Lựa chọn tham gia, biến bỏ sót và khác biệt giờ làm gây khó so sánh. Kiểm soát biến tự chịu ảnh hưởng phân biệt có thể che kênh liên quan.",
      "publication": "Goldin — Nobel Prize biographical account",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2023/goldin/biographical/",
      "sourceType": "reference",
      "related": [
        "labor-supply",
        "labor-discrimination",
        "human-capital",
        "ols",
        "heckman-selection"
      ],
      "references": [
        {
          "title": "Goldin (2014), A Grand Gender Convergence: Its Last Chapter",
          "url": "https://www.aeaweb.org/articles?id=10.1257%2Faer.104.4.1091&os=f",
          "type": "Historical and empirical research"
        }
      ],
      "decision": ""
    },
    {
      "id": "carbon-tax",
      "cat": "methods",
      "title": "Carbon Tax & Social Cost of Carbon|Thuế carbon và chi phí xã hội carbon",
      "author": "Arthur Pigou; climate economics literature",
      "year": 2018,
      "nobel": 2018,
      "summary": "A carbon tax attaches a monetary cost to covered emissions, creating an incentive to reduce emissions when abatement is cheaper than the tax.|Thuế carbon gắn chi phí tiền tệ với phát thải thuộc phạm vi, khuyến khích giảm khi chi phí giảm thải thấp hơn thuế.",
      "mechanism": "In an idealized first-best setting, an emissions tax equals marginal external damage at the efficient emissions level. The social cost of carbon is a modeled discounted marginal damage from an extra tonne of CO₂, not necessarily a market allowance price or the actual tax. Tax incidence depends on supply and demand.|Trong bối cảnh tối ưu bậc nhất lý tưởng, thuế phát thải bằng thiệt hại ngoại tác cận biên tại mức phát thải hiệu quả. Chi phí xã hội carbon là thiệt hại cận biên chiết khấu mô hình hóa từ một tấn CO₂ thêm, không nhất thiết giá hạn ngạch hoặc thuế thực. Gánh thuế tùy cung cầu.",
      "formula": "Tax liability=τ·E; choose abatement where MAC≤τ (interior optimum MAC=τ)",
      "variables": "At tax 50 per tonne and emissions 1000 tonnes, gross tax=50,000. Cutting 100 tonnes saves 5,000 tax; if total abatement cost=3,000, net private savings=2,000, ignoring exemptions and other costs.|Thuế 50 mỗi tấn và phát thải 1000 tấn cho thuế gộp=50.000. Giảm 100 tấn tiết kiệm 5.000 thuế; chi phí giảm thải tổng 3.000 cho tiết kiệm riêng ròng=2.000, bỏ miễn trừ và chi phí khác.",
      "evidence": "World Bank tracks real carbon-tax and emissions-trading instruments and their different coverage and designs. Nordhaus's 2018 prize includes climate change in long-run macroeconomic analysis, not a particular universal tax value. Andersson (2019) studies Sweden's carbon and value-added taxes on transport fuel using a quasi-experimental comparison. The estimated emissions reductions support a policy effect in that setting, not a universal tax elasticity; policy overlap and counterfactual construction matter. Research protocol: Measure emissions by covered activity, fuel use, price and economic output; distinguish absolute emissions from emissions intensity. Construct a plausible no-tax counterfactual using a comparison or synthetic control and account for contemporaneous energy taxes, fuel prices and regulations. Check leakage, compliance, pre-policy fit and outcome substitution. A territorial emissions reduction need not equal a global reduction or net welfare gain.|World Bank theo dõi công cụ thuế carbon và giao dịch phát thải thực tế với phạm vi và thiết kế khác nhau. Nobel 2018 của Nordhaus gồm biến đổi khí hậu trong phân tích vĩ mô dài hạn, không phải mức thuế phổ quát cụ thể. Andersson (2019) nghiên cứu thuế carbon và VAT nhiên liệu vận tải Thụy Điển bằng so sánh bán thực nghiệm. Giảm phát thải ước lượng hỗ trợ tác động chính sách trong bối cảnh đó, không phải độ co giãn thuế phổ quát; chính sách chồng lấn và xây phản thực tế đều quan trọng. Quy trình nghiên cứu: Đo phát thải theo hoạt động thuộc phạm vi, nhiên liệu, giá và sản lượng; phân biệt lượng tuyệt đối và cường độ phát thải. Xây phản thực không thuế hợp lý bằng đối chứng hoặc đối chứng tổng hợp, xét thuế năng lượng, giá nhiên liệu và quy định đồng thời. Kiểm tra rò rỉ, tuân thủ, độ khớp trước chính sách và thay thế kết quả. Giảm phát thải lãnh thổ không nhất thiết bằng giảm toàn cầu hay tăng phúc lợi ròng.",
      "application": "Model covered emissions, pass-through, abatement investments and policy scenarios when estimating operating costs and asset values.|Mô hình hóa phát thải thuộc phạm vi, chuyển chi phí, đầu tư giảm thải và kịch bản chính sách khi ước lượng chi phí hoạt động và giá trị tài sản.",
      "criticism": "Damage uncertainty, discounting, leakage, distributional impacts and measurement constraints affect optimal policy. Actual tax rates may differ from modeled marginal damages. Diagnostic: at a tax of 50 and constant marginal abatement cost of 30, each tonne avoided saves 20 privately before other costs. The chosen slider quantity is a scenario, not an optimized response or proof of a socially optimal tax; compare marginal damages and actual abatement constraints.|Bất định thiệt hại, chiết khấu, rò rỉ, phân phối và ràng buộc đo lường ảnh hưởng chính sách tối ưu. Thuế thực có thể khác thiệt hại cận biên mô hình. Chẩn đoán: thuế 50 và chi phí giảm thải cận biên cố định 30 cho tiết kiệm tư nhân 20 mỗi tấn trước chi phí khác. Lượng giảm chọn trên thanh là kịch bản, không phải phản ứng tối ưu hay bằng chứng thuế tối ưu xã hội; so sánh thiệt hại cận biên và ràng buộc giảm thải.",
      "publication": "World Bank — Carbon Pricing Dashboard",
      "url": "https://carbonpricingdashboard.worldbank.org/",
      "sourceType": "reference",
      "related": [
        "pigou",
        "coase-theorem",
        "cap-and-trade",
        "climate-iam"
      ],
      "references": [
        {
          "title": "Andersson (2019), Carbon Taxes and CO2 Emissions: Sweden as a Case Study",
          "url": "https://www.aeaweb.org/articles?=&id=10.1257%2Fpol.20170144",
          "type": "Quasi-experimental research"
        }
      ],
      "decision": ""
    },
    {
      "id": "cap-and-trade",
      "cat": "methods",
      "title": "Cap-and-Trade & Emissions Trading|Hạn ngạch và giao dịch phát thải",
      "author": "Environmental economics literature",
      "year": 2022,
      "nobel": null,
      "summary": "An ideal cap-and-trade system limits covered emissions and permits trading of allowances to reduce the cost of meeting the cap.|Hệ hạn ngạch và giao dịch lý tưởng giới hạn phát thải thuộc phạm vi và cho giao dịch quyền phát thải để giảm chi phí đạt trần.",
      "mechanism": "With competitive trading, monitoring and enforceable surrender obligations, firms with lower marginal abatement costs reduce more and sell or buy fewer allowances. An interior efficient allocation equalizes marginal abatement costs across firms. Banking, offsets, reserves and intensity-based designs complicate the textbook fixed cap.|Với giao dịch cạnh tranh, giám sát và nghĩa vụ nộp quyền thực thi được, doanh nghiệp có chi phí giảm thải cận biên thấp giảm nhiều hơn và bán hoặc mua ít quyền. Phân bổ hiệu quả nội cân bằng chi phí giảm thải cận biên giữa doanh nghiệp. Tích trữ, bù trừ, dự trữ và thiết kế theo cường độ làm phức tạp trần cố định sách giáo khoa.",
      "formula": "Toy MAC_A=2a_A, MAC_B=4a_B; a_A+a_B=60; set MAC_A=MAC_B",
      "variables": "Optimal illustrative abatement A=40,B=20, price=80 per tonne. Total cost integrates MAC: 40²+2·20²=2400. Equal cuts 30 each cost 30²+2·30²=2700; trading saves 300 under these curves.|Giảm thải tối ưu minh họa A=40,B=20, giá=80 mỗi tấn. Chi phí tổng tích phân MAC: 40²+2·20²=2400. Giảm đều 30 mỗi bên tốn 30²+2·30²=2700; giao dịch tiết kiệm 300 theo các đường này.",
      "evidence": "World Bank distinguishes direct carbon taxes and emissions trading and tracks institutional features. The toy cost savings require the specified curves and do not represent observed market performance. Bayer and Aklin (2020) estimate emissions effects of the EU ETS relative to a counterfactual and find reductions despite low allowance prices during their study period. The finding does not imply a zero price is sufficient or that all future schemes share the same effect; counterfactual validity and overlapping policies matter.|World Bank phân biệt thuế carbon trực tiếp và giao dịch phát thải, theo dõi đặc điểm thể chế. Tiết kiệm chi phí minh họa cần các đường đã cho và không đại diện hiệu quả thị trường quan sát. Bayer và Aklin (2020) ước lượng tác động phát thải của EU ETS so phản thực tế và tìm thấy giảm dù giá hạn ngạch thấp trong kỳ nghiên cứu. Kết quả không ngụ ý giá bằng không là đủ hay mọi hệ tương lai có cùng tác động; tính hợp lệ phản thực tế và chính sách chồng lấn quan trọng.",
      "application": "Compare allowance needs, marginal abatement investments and exposure to price volatility; distinguish compliance allowances from project-based carbon credits.|So nhu cầu quyền phát thải, đầu tư giảm thải cận biên và phơi nhiễm biến động giá; phân biệt hạn ngạch tuân thủ với tín chỉ carbon theo dự án.",
      "criticism": "Market power, weak monitoring, leakage, over-allocation, volatile prices and offset quality may weaken outcomes. An intensity-based scheme need not cap absolute emissions.|Quyền lực thị trường, giám sát yếu, rò rỉ, phân bổ dư, giá biến động và chất lượng bù trừ có thể giảm hiệu quả. Hệ dựa cường độ không nhất thiết giới hạn phát thải tuyệt đối.",
      "publication": "World Bank — Carbon Pricing Dashboard, instrument factsheets",
      "url": "https://carbonpricingdashboard.worldbank.org/explore-factsheets",
      "sourceType": "reference",
      "related": [
        "carbon-tax",
        "pigou",
        "regulatory-capture",
        "climate-iam"
      ],
      "references": [
        {
          "title": "Bayer & Aklin (2020), The European Union Emissions Trading System reduced CO2 emissions despite low prices",
          "url": "https://pubmed.ncbi.nlm.nih.gov/32253304/",
          "type": "Empirical policy research"
        }
      ],
      "decision": ""
    },
    {
      "id": "climate-iam",
      "cat": "methods",
      "title": "Climate Integrated Assessment Models (IAM)|Mô hình đánh giá tích hợp khí hậu",
      "author": "William Nordhaus; integrated assessment literature",
      "year": 2018,
      "nobel": 2018,
      "summary": "IAMs connect economic activity, emissions, climate dynamics, damages and mitigation costs to compare long-run policy scenarios.|IAM kết nối hoạt động kinh tế, phát thải, động lực khí hậu, thiệt hại và chi phí giảm thiểu để so kịch bản chính sách dài hạn.",
      "mechanism": "In models such as DICE, output and investment affect emissions, emissions affect climate states, and warming affects economic damages. A welfare objective balances consumption over time with mitigation and climate outcomes. Model structure, damage assumptions and ethical discounting choices materially influence results.|Trong mô hình như DICE, sản lượng và đầu tư ảnh hưởng phát thải, phát thải ảnh hưởng trạng thái khí hậu, và ấm lên ảnh hưởng thiệt hại kinh tế. Mục tiêu phúc lợi cân bằng tiêu dùng theo thời gian với giảm thiểu và kết quả khí hậu. Cấu trúc, giả định thiệt hại và lựa chọn chiết khấu đạo đức ảnh hưởng mạnh kết quả.",
      "formula": "Toy discounted marginal damages PV=Σ ΔDₜ/(1+r)ᵗ",
      "variables": "If one incremental tonne causes hypothetical marginal damages of 30 in year 1 and 50 in year 2, PV at 3%=30/1.03+50/1.03²≈76.26; at 5%≈73.92. This is a two-period illustration, not an estimated social cost of carbon or DICE calibration.|Nếu một tấn thêm gây thiệt hại cận biên giả định 30 năm 1 và 50 năm 2, PV tại 3%=30/1,03+50/1,03²≈76,26; tại 5%≈73,92. Đây là minh họa hai kỳ, không phải ước lượng chi phí xã hội carbon hay hiệu chỉnh DICE.",
      "evidence": "Nordhaus's Nobel biography describes the development of early climate-economy integrated assessment models. Model comparisons and scenario analysis reveal sensitivity to assumptions; no single illustrative discount calculation validates a full IAM. Nordhaus (2017) revisits social-cost-of-carbon estimates using an integrated model. Such estimates are conditional on modeled climate response, damages, economic trajectories and discounting. They are not observed market prices or directly measured future damages.|Tiểu sử Nobel Nordhaus mô tả phát triển mô hình đánh giá tích hợp khí hậu-kinh tế ban đầu. So mô hình và phân tích kịch bản cho thấy độ nhạy giả định; phép tính chiết khấu minh họa không xác nhận IAM đầy đủ. Nordhaus (2017) xem lại ước lượng chi phí xã hội carbon bằng mô hình tích hợp. Ước lượng phụ thuộc phản ứng khí hậu, thiệt hại, quỹ đạo kinh tế và chiết khấu trong mô hình. Chúng không phải giá thị trường quan sát hay thiệt hại tương lai đo trực tiếp.",
      "application": "Use multiple climate, damage and transition scenarios for long-term infrastructure and risk assessment; report sensitivity to discount rates and model scope.|Dùng nhiều kịch bản khí hậu, thiệt hại và chuyển đổi cho hạ tầng dài hạn và đánh giá rủi ro; báo độ nhạy lãi chiết khấu và phạm vi mô hình.",
      "criticism": "Nonmarket losses, tipping risks, regional distribution, uncertainty and irreversible damages are difficult to represent; monetization and welfare weights involve value judgments.|Tổn thất phi thị trường, rủi ro điểm tới hạn, phân phối vùng, bất định và thiệt hại không đảo ngược khó biểu diễn; tiền tệ hóa và trọng số phúc lợi chứa phán đoán giá trị.",
      "publication": "Nordhaus — Nobel Prize biographical account of integrated assessment",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2018/nordhaus/biographical/",
      "sourceType": "reference",
      "related": [
        "carbon-tax",
        "cap-and-trade",
        "ramsey",
        "solow"
      ],
      "references": [
        {
          "title": "Nordhaus (2017), Revisiting the social cost of carbon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5321009/",
          "type": "Integrated model research"
        }
      ],
      "decision": ""
    },
    {
      "id": "heckman-selection",
      "cat": "methods",
      "title": "Sample Selection & Heckman Correction|Sai lệch chọn mẫu và hiệu chỉnh Heckman",
      "author": "James J. Heckman",
      "year": 1979,
      "nobel": 2000,
      "summary": "Outcome data observed only for selected units can yield biased regression estimates when unobserved selection determinants correlate with outcome errors.|Dữ liệu kết quả chỉ quan sát ở đơn vị được chọn có thể gây chệch hồi quy khi yếu tố chọn mẫu không quan sát tương quan với sai số kết quả.",
      "mechanism": "In the classical model, selection occurs if z′γ+u>0 and the outcome is x′β+ε. Under joint normality of u and ε with Var(u)=1, the conditional outcome error among selected units is ρσ_ε times the inverse Mills ratio. A first-stage probit estimates selection, then the outcome regression adds the estimated ratio. An exclusion restriction that affects selection but not the outcome directly strengthens identification; distributional assumptions matter.|Trong mô hình cổ điển, mẫu được chọn khi z′γ+u>0 và kết quả là x′β+ε. Với u và ε phân phối chuẩn đồng thời, Var(u)=1, sai số kỳ vọng có điều kiện trong mẫu được chọn bằng ρσ_ε nhân tỷ số Mills nghịch đảo. Bước một probit ước lượng chọn mẫu, bước hai thêm tỷ số ước lượng vào hồi quy kết quả. Biến loại trừ tác động chọn mẫu nhưng không trực tiếp lên kết quả củng cố nhận dạng; giả định phân phối quan trọng.",
      "formula": "λ(a)=φ(a)/Φ(a); E[Y|x,z,S=1]=x′β+ρσ_ε λ(z′γ)",
      "variables": "At z′γ=0, φ(0)=.39894 and Φ(0)=.5, so λ≈.79788. If structural mean x′β=50 and ρσ_ε=5, selected mean≈53.99. This is a conditional-mean illustration, not a fitted two-step estimate. The selected-sample correction varies with selection propensity: at a=z′γ=1, λ(a)=φ(1)/Φ(1)≈.2876; at a=−1 it is ≈1.5251. Holding the structural mean at 50 and ρσ_ε=5, selected conditional means are approximately 51.44 and 57.63. Selection into a rarer observed group can amplify the correction under these assumptions. If ρ=0, this model's conditional selection bias is zero even when selection probabilities differ. Estimated inverse Mills ratios require inference accounting for first-stage estimation.|Tại z′γ=0, φ(0)=0,39894 và Φ(0)=0,5 nên λ≈0,79788. Nếu trung bình cấu trúc x′β=50 và ρσ_ε=5, trung bình mẫu được chọn≈53,99. Đây là minh họa kỳ vọng có điều kiện, không phải ước lượng hai bước đã khớp. Hiệu chỉnh mẫu được chọn thay đổi theo xu hướng chọn: tại a=z′γ=1, λ(a)=φ(1)/Φ(1)≈0,2876; tại a=−1 khoảng 1,5251. Giữ trung bình cấu trúc 50 và ρσ_ε=5, trung bình có điều kiện được chọn xấp xỉ 51,44 và 57,63. Chọn vào nhóm quan sát hiếm hơn có thể khuếch đại hiệu chỉnh dưới giả định này. Nếu ρ=0, sai lệch chọn có điều kiện trong mô hình bằng 0 dù xác suất chọn khác nhau. Tỷ số Mills nghịch đảo ước lượng đòi suy luận tính đến ước lượng giai đoạn đầu.",
      "evidence": "Heckman's 1979 paper treats nonrandom selection as a specification problem. The 2000 Nobel recognized his selective-sample methodology separately from McFadden's discrete-choice work. Research protocol: Record who is eligible, observed and missing, together with variables affecting observation. In the classical normal selection model, estimate participation first and include the inverse Mills ratio in the outcome equation. Credible exclusion variables improve identification beyond functional-form nonlinearity; test whether the selection correction is sensitive to those choices. Distinguish sample selection from treatment endogeneity and do not automatically impute unobserved outcomes.|Bài năm 1979 của Heckman coi chọn mẫu không ngẫu nhiên là vấn đề đặc tả. Nobel 2000 ghi nhận phương pháp mẫu chọn lọc riêng của ông và nghiên cứu lựa chọn rời rạc của McFadden. Quy trình nghiên cứu: Ghi ai đủ điều kiện, được quan sát và thiếu, cùng biến ảnh hưởng quan sát. Trong mô hình chọn mẫu chuẩn tắc cổ điển, ước lượng tham gia trước rồi đưa tỷ số Mills nghịch đảo vào phương trình kết quả. Biến loại trừ đáng tin cải thiện nhận dạng ngoài phi tuyến dạng hàm; kiểm tra độ nhạy hiệu chỉnh với lựa chọn đó. Phân biệt chọn mẫu và nội sinh điều trị, không tự động điền kết quả không quan sát.",
      "application": "When studying wages observed only for employed workers, distinguish participation and wage equations; justify the exclusion variable, report sensitivity and use inference that accounts for the generated regressor.|Khi nghiên cứu lương chỉ quan sát ở người có việc, tách phương trình tham gia và lương; giải thích biến loại trừ, báo độ nhạy và dùng suy luận có xét biến hồi quy được ước lượng.",
      "criticism": "Normality, functional form and exclusion may fail; sample selection differs from ordinary treatment confounding and censoring. Correction is not universally valid for missing data.|Giả định chuẩn, dạng hàm và loại trừ có thể sai; chọn mẫu khác nhiễu điều trị thông thường và kiểm duyệt dữ liệu. Hiệu chỉnh không đúng phổ quát cho dữ liệu thiếu.",
      "publication": "Heckman (1979), Sample Selection Bias as a Specification Error",
      "url": "https://doi.org/10.2307/1912352",
      "sourceType": "original",
      "related": [
        "ols",
        "labor-supply",
        "gender-earnings-gap",
        "discrete-choice"
      ],
      "references": [
        {
          "title": "NBER working paper version",
          "url": "https://www.nber.org/papers/w0172",
          "type": "Working paper"
        }
      ],
      "decision": ""
    },
    {
      "id": "discrete-choice",
      "cat": "methods",
      "title": "Discrete Choice: Logit & Probit|Lựa chọn rời rạc: Logit và Probit",
      "author": "Daniel McFadden; discrete-choice literature",
      "year": 1974,
      "nobel": 2000,
      "summary": "Discrete-choice models estimate probabilities for categorical decisions rather than treating category labels as continuous outcomes.|Mô hình lựa chọn rời rạc ước lượng xác suất quyết định phân loại thay vì coi nhãn nhóm là kết quả liên tục.",
      "mechanism": "Random utility combines systematic utility and an unobserved component. Independent type-I extreme-value disturbances yield multinomial logit probabilities; standard binary probit instead uses the normal CDF. Logit coefficients affect log odds, not probabilities linearly. In multinomial logit, odds between two choices are invariant to other available alternatives under IIA.|Tiện ích ngẫu nhiên kết hợp tiện ích hệ thống và thành phần không quan sát. Nhiễu cực trị loại I độc lập cho xác suất logit đa thức; probit nhị phân chuẩn dùng hàm phân phối tích lũy chuẩn. Hệ số logit tác động log odds, không tuyến tính lên xác suất. Trong logit đa thức, odds giữa hai lựa chọn bất biến với lựa chọn khác theo IIA.",
      "formula": "P_j=exp(V_j)/Σ_k exp(V_k); binary logit p=1/(1+exp(−z)); probit p=Φ(z)",
      "variables": "For systematic utilities V=(0,ln2,ln3), multinomial probabilities=(1/6,2/6,3/6), approximately 16.67%,33.33%,50%. Binary logit at z=ln3 yields p=.75 and odds=3. These are specified utilities, not estimated demand. Binary logit marginal effect: for z=a+βx, dp/dx=βp(1−p). At β=.8 and p=.5, the local effect is .20 per unit of x; at p=.9 it is .072. A finite one-unit rise from p=.5 changes probability to logistic(.8)≈.6900, not exactly .70. Odds multiply by exp(.8)≈2.2255; the odds ratio is not a probability ratio. For causal interpretation of a price or policy coefficient, address endogeneity in addition to choosing a link function.|Với tiện ích V=(0,ln2,ln3), xác suất=(1/6,2/6,3/6), xấp xỉ 16,67%;33,33%;50%. Logit nhị phân tại z=ln3 cho p=0,75 và odds=3. Đây là tiện ích cho trước, không phải cầu ước lượng. Tác động cận biên logit nhị phân: với z=a+βx, dp/dx=βp(1−p). Tại β=0,8 và p=0,5, tác động cục bộ là 0,20 mỗi đơn vị x; tại p=0,9 là 0,072. Tăng hữu hạn một đơn vị từ p=0,5 đổi xác suất thành logistic(0,8)≈0,6900, không đúng 0,70. Odds nhân exp(0,8)≈2,2255; tỷ số odds không phải tỷ số xác suất. Để diễn giải nhân quả hệ số giá hay chính sách, xử lý nội sinh ngoài việc chọn hàm liên kết.",
      "evidence": "McFadden's conditional-logit research develops choice modeling under random utility. The model has applications to transport and consumer behavior; predictive performance must be tested on relevant samples. Research protocol: Specify each individual's feasible choice set, attributes and observed choices; unavailable options must not be treated as rejected alternatives. Estimate choice probabilities and report marginal effects or willingness-to-pay ratios with units and uncertainty. Validate probability calibration and held-out log loss, and test substitution patterns against the independence-of-irrelevant-alternatives restriction when using multinomial logit. Predicting choice well does not establish causal price effects when prices are endogenous.|Nghiên cứu logit có điều kiện của McFadden phát triển mô hình lựa chọn theo tiện ích ngẫu nhiên. Mô hình có ứng dụng vận tải và tiêu dùng; hiệu quả dự báo phải kiểm tra trên mẫu phù hợp. Quy trình nghiên cứu: Xác định tập lựa chọn khả thi, thuộc tính và lựa chọn quan sát từng người; phương án không khả dụng không được coi là bị từ chối. Ước lượng xác suất và báo tác động cận biên hay tỷ số sẵn lòng trả kèm đơn vị và bất định. Xác thực hiệu chỉnh xác suất, log loss trên mẫu giữ lại và kiểm tra mẫu thay thế với giả định độc lập phương án không liên quan khi dùng logit đa thức. Dự báo tốt không xác lập tác động giá nhân quả khi giá nội sinh.",
      "application": "Estimate product or transport choice shares conditional on attributes and prices; validate calibration and test substitution patterns before forecasting counterfactual market shares.|Ước lượng thị phần lựa chọn sản phẩm hoặc vận tải theo thuộc tính và giá; kiểm tra hiệu chỉnh xác suất và mẫu thay thế trước khi dự báo thị phần phản thực tế.",
      "criticism": "IIA may be implausible for close substitutes; mixed or nested logit can relax restrictions. Endogenous prices, omitted attributes and sample selection complicate causal interpretation.|IIA có thể không hợp lý với hàng thay thế gần; mixed hoặc nested logit có thể nới hạn chế. Giá nội sinh, thuộc tính bỏ sót và chọn mẫu làm diễn giải nhân quả phức tạp.",
      "publication": "McFadden, Conditional Logit Analysis of Qualitative Choice Behavior",
      "url": "https://eml.berkeley.edu/~mcfadden/dlmcv10.html",
      "sourceType": "bibliographic",
      "related": [
        "heckman-selection",
        "consumer-choice",
        "ols"
      ],
      "references": [
        {
          "title": "Train — Qualitative Choice Analysis",
          "url": "https://eml.berkeley.edu/books/choice.html",
          "type": "Textbook"
        }
      ],
      "decision": ""
    },
    {
      "id": "panel-fixed-effects",
      "cat": "methods",
      "title": "Panel Data & Fixed Effects|Dữ liệu bảng và hiệu ứng cố định",
      "author": "Panel econometrics literature",
      "year": 2021,
      "nobel": null,
      "summary": "Repeated observations permit comparisons within units, controlling for additive time-invariant unobserved heterogeneity.|Quan sát lặp cho phép so sánh trong cùng đơn vị, kiểm soát khác biệt không quan sát bất biến theo thời gian dạng cộng.",
      "mechanism": "In a linear model with entity intercept α_i, subtract entity means to remove α_i. Time fixed effects can absorb common additive time shocks. Within variation identifies β under appropriate exogeneity assumptions; time-varying confounding remains. Random effects require a stronger orthogonality restriction for the conventional estimator.|Trong mô hình tuyến tính với chặn đơn vị α_i, trừ trung bình đơn vị để loại α_i. Hiệu ứng thời gian có thể hấp thụ cú sốc chung dạng cộng. Biến thiên nội đơn vị nhận dạng β dưới giả định ngoại sinh phù hợp; nhiễu thay đổi theo thời gian vẫn còn. Hiệu ứng ngẫu nhiên thông thường cần hạn chế trực giao mạnh hơn.",
      "formula": "y_it=α_i+βx_it+u_it; y_it−ȳ_i=β(x_it−x̄_i)+(u_it−ū_i)",
      "variables": "Firm A: x=(1,3), y=(10,14); firm B: x=(2,4), y=(30,34). Both within changes satisfy Δy=2Δx; within slope=2 despite different baseline levels. Two firms are not enough for credible inference. Strict exogeneity in the usual static linear panel benchmark requires E(u_it given the entire regressor history of entity i and its entity effect)=0 for every t. In a two-period illustration, a firm-specific baseline 20 cancels in first differences, but a new time-varying demand shock +6 remains. If Δx=2, true β=2 and the shock adds 6 to Δy, then Δy=10 and the single-firm ratio is 5, not 2. Entity effects remove time-invariant additive confounders, not all omitted variables; common time effects do not remove entity-specific shocks.|Công ty A: x=(1;3), y=(10;14); B: x=(2;4), y=(30;34). Cả hai thay đổi nội đơn vị thỏa Δy=2Δx; hệ số within=2 dù mức nền khác. Hai công ty không đủ suy luận đáng tin. Ngoại sinh nghiêm ngặt trong chuẩn bảng tuyến tính tĩnh thường đòi E(u_it với điều kiện toàn bộ lịch sử biến giải thích của đơn vị i và hiệu ứng đơn vị)=0 cho mỗi t. Ví dụ hai kỳ, mức nền riêng doanh nghiệp 20 triệt tiêu trong sai phân bậc nhất, nhưng cú sốc cầu mới thay đổi theo thời gian +6 còn lại. Nếu Δx=2, β thật=2 và cú sốc thêm 6 vào Δy, thì Δy=10 và tỷ số một doanh nghiệp bằng 5, không phải 2. Hiệu ứng đơn vị loại yếu tố nhiễu cộng bất biến theo thời gian, không phải mọi biến bỏ sót; hiệu ứng thời gian chung không loại cú sốc riêng đơn vị.",
      "evidence": "Panel econometrics textbooks and the plm documentation distinguish within, between and random-effects estimators. Fixed effects are a modeling strategy, not automatic proof of causal identification. Research protocol: Define the within-unit contrast and exposure timing before adding fixed effects. Unit effects remove time-invariant additive heterogeneity, while time effects remove common additive shocks; neither removes unit-specific time-varying confounding. For a two-period unit, differencing removes its intercept but not a contemporaneous shock correlated with treatment. Check within-unit variation, serial dependence, sample changes and dynamic feedback. Do not interpret a generic two-way fixed-effects coefficient as a universal ATT.|Giáo trình kinh tế lượng bảng và tài liệu plm phân biệt ước lượng within, between và random effects. Hiệu ứng cố định là chiến lược mô hình hóa, không tự chứng minh nhận dạng nhân quả. Quy trình nghiên cứu: Xác định tương phản trong đơn vị và thời điểm phơi nhiễm trước khi thêm hiệu ứng cố định. Hiệu ứng đơn vị loại khác biệt cộng bất biến theo thời gian, hiệu ứng thời gian loại cú sốc cộng chung; không loại nhiễu thay đổi theo thời gian riêng từng đơn vị. Với hai kỳ, lấy sai biệt loại hệ số chặn nhưng không loại cú sốc đồng thời tương quan điều trị. Kiểm tra biến thiên nội bộ, phụ thuộc chuỗi, đổi mẫu và phản hồi động. Không coi hệ số TWFE chung là ATT phổ quát.",
      "application": "Analyze repeated company or regional outcomes with entity and time effects, check within variation and use appropriate clustered inference.|Phân tích kết quả công ty hoặc vùng lặp lại với hiệu ứng đơn vị và thời gian, kiểm tra biến thiên within và suy luận theo cụm phù hợp.",
      "criticism": "Time-invariant regressors cannot be separately identified with entity effects; dynamic panels with short T may suffer Nickell bias. Staggered treatments need care with heterogeneous effects.|Biến bất biến theo thời gian không thể nhận dạng riêng cùng hiệu ứng đơn vị; bảng động T ngắn có thể chịu chệch Nickell. Điều trị lệch thời điểm cần thận trọng với tác động không đồng nhất.",
      "publication": "Baltagi (2021), Econometric Analysis of Panel Data",
      "url": "https://doi.org/10.1007/978-3-030-53953-5",
      "sourceType": "reference",
      "related": [
        "ols",
        "difference-in-differences",
        "gmm"
      ],
      "references": [
        {
          "title": "CRAN — plm: Linear Models for Panel Data",
          "url": "https://cran.csail.mit.edu/web/packages/plm/index.html",
          "type": "Implementation reference"
        }
      ],
      "decision": ""
    },
    {
      "id": "gmm",
      "cat": "methods",
      "title": "Generalized Method of Moments (GMM)|Phương pháp moment tổng quát",
      "author": "Lars Peter Hansen",
      "year": 1982,
      "nobel": 2013,
      "summary": "GMM estimates parameters by choosing values that make sample analogues of theoretically valid population moments as close to zero as possible.|GMM ước lượng tham số bằng cách chọn giá trị làm moment mẫu tương ứng với moment tổng thể hợp lệ gần không nhất.",
      "mechanism": "For moment restrictions E[g_i(θ₀)]=0, minimize a quadratic form in average sample moments with a positive-definite weighting matrix. Identification requires sufficient independent restrictions and rank conditions. In overidentified models the choice of weighting matters; under regularity conditions an optimal inverse covariance weighting improves asymptotic efficiency. The J test assesses joint moment restrictions, not the validity of each instrument separately.|Với hạn chế moment E[g_i(θ₀)]=0, tối thiểu dạng toàn phương của moment mẫu trung bình bằng ma trận trọng số xác định dương. Nhận dạng cần đủ hạn chế độc lập và điều kiện hạng. Khi thừa nhận dạng, trọng số quan trọng; dưới điều kiện chính quy, trọng số nghịch đảo hiệp phương sai tối ưu cải thiện hiệu quả tiệm cận. Kiểm định J đánh giá chung các hạn chế, không xác nhận riêng từng công cụ.",
      "formula": "ḡ(θ)=n⁻¹Σg_i(θ); θ̂=argmin ḡ(θ)′Wḡ(θ)",
      "variables": "Toy moments ḡ₁=θ−2 and ḡ₂=θ−4 with W=diag(1,3). Minimize (θ−2)²+3(θ−4)²: θ̂=3.5 and objective=3. This is a specified quadratic example, not an empirical GMM test statistic. With q moment restrictions and p parameters, q>p and full local identification, the conventional efficient GMM overidentification statistic is J=n·ḡ(θ̂)′Ŝ⁻¹ḡ(θ̂), asymptotically chi-square with q−p degrees of freedom under the joint null and regularity conditions. Do not attach a p-value to the toy objective 3: its W was not estimated as an optimal inverse covariance and no sample size was specified. Weight sensitivity in the existing toy moments: for diagonal weights w1,w2>0, minimization yields θ̂=(2w1+4w2)/(w1+w2). Equal weights give 3, weights (1,3) give 3.5, and (3,1) give 2.5. If moments are exactly identified and can be solved to zero, positive-definite weighting does not change that zero solution. In overidentified estimation, use an appropriate estimate of the moment covariance (including dependence corrections where required); efficiency claims depend on valid moments, identification and regularity.|Moment minh họa ḡ₁=θ−2 và ḡ₂=θ−4 với W=diag(1;3). Tối thiểu (θ−2)²+3(θ−4)²: θ̂=3,5 và mục tiêu=3. Đây là ví dụ bậc hai cho trước, không phải thống kê kiểm định GMM thực nghiệm. Với q điều kiện moment và p tham số, q>p và nhận dạng cục bộ đầy đủ, thống kê thừa nhận dạng GMM hiệu quả thông thường là J=n·ḡ(θ̂)′Ŝ⁻¹ḡ(θ̂), tiệm cận chi bình phương với q−p bậc tự do dưới giả thuyết không chung và các điều kiện chính quy. Không gán p-value cho giá trị mục tiêu minh họa 3: W không được ước lượng như nghịch đảo hiệp phương sai tối ưu và chưa có cỡ mẫu. Độ nhạy trọng số trong các moment minh họa: với trọng số chéo w1,w2>0, tối thiểu hóa cho θ̂=(2w1+4w2)/(w1+w2). Trọng số bằng nhau cho 3, (1,3) cho 3,5 và (3,1) cho 2,5. Nếu nhận dạng vừa đủ và giải được moment bằng 0, trọng số xác định dương không đổi nghiệm 0 đó. Với ước lượng thừa nhận dạng, dùng ước lượng hiệp phương sai moment phù hợp (kể cả hiệu chỉnh phụ thuộc khi cần); kết luận hiệu quả phụ thuộc moment hợp lệ, nhận dạng và điều kiện chính quy.",
      "evidence": "Hansen's 1982 paper establishes large-sample theory for a broad class of moment-based estimators; the 2013 Nobel honored wider empirical asset-pricing contributions of Hansen, Fama and Shiller. Hansen and Singleton (1982) apply generalized instrumental-variable estimation to nonlinear rational-expectations models. Their work demonstrates a way to estimate and test model-implied moment restrictions; those restrictions must be justified separately from the numerical minimization algorithm. Research protocol: List moment conditions, parameters, instruments and the population restriction before estimating. Check whether the moment Jacobian has sufficient rank and whether instrument strength is credible. Compare weighting matrices and dependence-robust covariance estimators; in overidentified regular models a J test examines joint moment restrictions, not individual instrument validity. A non-rejection can reflect low power, and proliferating moments can worsen finite-sample performance.|Bài năm 1982 của Hansen xây lý thuyết mẫu lớn cho lớp ước lượng dựa moment rộng; Nobel 2013 ghi nhận đóng góp thực nghiệm định giá tài sản rộng hơn của Hansen, Fama và Shiller. Hansen và Singleton (1982) áp dụng ước lượng biến công cụ tổng quát cho mô hình kỳ vọng hợp lý phi tuyến. Công trình minh họa cách ước lượng và kiểm định hạn chế moment suy từ mô hình; hạn chế phải được biện minh riêng với thuật toán tối thiểu số. Quy trình nghiên cứu: Liệt kê điều kiện moment, tham số, biến công cụ và hạn chế dân số trước ước lượng. Kiểm tra Jacobian moment có đủ hạng và độ mạnh công cụ đáng tin không. So ma trận trọng số và ước lượng hiệp phương sai robust với phụ thuộc; trong mô hình chính quy thừa nhận dạng, kiểm định J xem hạn chế moment đồng thời, không xác minh riêng từng công cụ. Không bác bỏ có thể do lực kiểm định thấp, và quá nhiều moment có thể làm mẫu hữu hạn kém hơn.",
      "application": "Estimate Euler-equation or asset-pricing restrictions; document moment conditions, instrument strength, weighting and robust covariance assumptions.|Ước lượng hạn chế phương trình Euler hoặc định giá tài sản; trình bày điều kiện moment, độ mạnh công cụ, trọng số và giả định hiệp phương sai robust.",
      "criticism": "Invalid moments, weak identification, too many instruments and small samples can undermine estimates and tests. Overidentification tests may lack power.|Moment không hợp lệ, nhận dạng yếu, quá nhiều công cụ và mẫu nhỏ có thể làm suy yếu ước lượng và kiểm định. Kiểm định thừa nhận dạng có thể có lực kiểm định thấp.",
      "publication": "Hansen (1982), Large Sample Properties of Generalized Method of Moments Estimators",
      "url": "https://larspeterhansen.org/lph_research/large-sample-properties-of-generalized-method-of-moments-estimators/",
      "sourceType": "original",
      "related": [
        "instrumental-variables",
        "panel-fixed-effects",
        "consumption-capm",
        "ols"
      ],
      "references": [
        {
          "title": "Hansen & Singleton (1982), Generalized Instrumental Variables Estimation of Nonlinear Rational Expectations Models",
          "url": "https://larspeterhansen.org/lph_research/generalized-instrumental-variables-estimation-of-nonlinear-rational-expectations-models/",
          "type": "Methods and application"
        }
      ],
      "decision": ""
    },
    {
      "id": "input-output",
      "cat": "methods",
      "title": "Leontief Input–Output Analysis|Phân tích đầu vào–đầu ra Leontief",
      "author": "Wassily Leontief",
      "year": 1936,
      "nobel": 1973,
      "summary": "Input–output analysis traces how final demand generates direct and indirect gross production requirements across interdependent industries.|Phân tích đầu vào–đầu ra theo dõi cầu cuối cùng tạo nhu cầu sản lượng gộp trực tiếp và gián tiếp giữa các ngành phụ thuộc nhau.",
      "mechanism": "Let A_ij be input from industry i per unit output of industry j. Gross output x supplies intermediate use Ax and final demand d. With nonnegative technical coefficients and spectral radius below one, (I−A)⁻¹ exists and is nonnegative. Fixed input coefficients ignore substitution and capacity constraints.|A_ij là đầu vào ngành i trên mỗi đơn vị sản lượng ngành j. Sản lượng gộp x đáp ứng sử dụng trung gian Ax và cầu cuối d. Với hệ số không âm và bán kính phổ dưới một, (I−A)⁻¹ tồn tại và không âm. Hệ số đầu vào cố định bỏ qua thay thế và giới hạn công suất.",
      "formula": "x=Ax+d; x=(I−A)⁻¹d",
      "variables": "For A=[[.2,.1],[.3,.2]], d=(70,50), determinant of I−A=.61. Output x=(100,100); Ax=(30,50) and x−Ax=(70,50). Gross output 200 is not GDP because intermediate production is included. If final demand increases by 6.1 units of good 1 only, Δx=(I−A)⁻¹(6.1,0)=(8,3). The extra gross production is 11, not extra GDP of 11. The calculation assumes fixed input coefficients, unconstrained capacity and no price responses. The spectral radius is the largest absolute eigenvalue. In this example eigenvalues are .2±√.03, so the spectral radius≈.3732<1. This permits the nonnegative expansion (I−A)⁻¹=I+A+A²+… . Mere invertibility is insufficient for economic feasibility: in a one-sector example A=1.2 and d=10, the inverse gives x=−50, an infeasible output.|Với A=[[0,2;0,1],[0,3;0,2]], d=(70;50), định thức I−A=0,61. Sản lượng x=(100;100); Ax=(30;50) và x−Ax=(70;50). Tổng sản lượng gộp 200 không phải GDP vì gồm sản xuất trung gian. Nếu cầu cuối tăng riêng 6,1 đơn vị hàng 1, Δx=(I−A)⁻¹(6,1;0)=(8;3). Sản lượng gộp tăng 11, không phải GDP tăng 11. Giả định hệ số đầu vào cố định, không giới hạn công suất và không có phản ứng giá. Bán kính phổ là giá trị tuyệt đối lớn nhất của trị riêng. Trong ví dụ này các trị riêng là 0,2±√0,03, nên bán kính phổ≈0,3732<1. Do đó có khai triển không âm (I−A)⁻¹=I+A+A²+… . Chỉ khả nghịch chưa đủ cho tính khả thi kinh tế: ví dụ một ngành A=1,2 và d=10 cho x=−50, sản lượng không khả thi.",
      "evidence": "Leontief's 1973 award recognized development and application of the input–output method. The framework uses empirical interindustry tables, but the two-sector coefficients here are hypothetical. OECD inter-country input-output tables organize production and trade flows by country and industry for empirical supply-chain analysis. Results depend on aggregation, valuation, import treatment and coefficient stability; gross output requirements must not be interpreted as net value added.|Nobel 1973 ghi nhận phát triển và ứng dụng phương pháp đầu vào–đầu ra của Leontief. Khung dùng bảng liên ngành thực nghiệm nhưng hệ số hai ngành ở đây giả định. Bảng đầu vào–đầu ra liên quốc gia OECD tổ chức dòng sản xuất và thương mại theo quốc gia và ngành để phân tích chuỗi cung ứng thực nghiệm. Kết quả tùy gộp ngành, định giá, xử lý nhập khẩu và ổn định hệ số; yêu cầu sản lượng gộp không được diễn giải là giá trị gia tăng ròng.",
      "application": "Trace supplier requirements after a demand shock; distinguish direct from indirect output, value added and emissions using compatible coefficients.|Theo dõi nhu cầu nhà cung cấp sau cú sốc cầu; phân biệt sản lượng trực tiếp, gián tiếp, giá trị gia tăng và phát thải bằng hệ số tương thích.",
      "criticism": "Fixed proportions, aggregation, imports and capacity limits restrict interpretation. A demand-driven Leontief model is not a general-equilibrium price or welfare model.|Tỷ lệ cố định, gộp ngành, nhập khẩu và giới hạn công suất hạn chế diễn giải. Mô hình Leontief theo cầu không phải mô hình cân bằng tổng thể về giá hoặc phúc lợi.",
      "publication": "Leontief — Nobel lecture (1973), Structure of the World Economy",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1973/leontief/lecture/",
      "sourceType": "primary",
      "related": [
        "production-cost",
        "big-push",
        "general-equilibrium",
        "resource-curse",
        "linear-programming",
        "national-accounts"
      ],
      "references": [
        {
          "title": "OECD — Inter-Country Input-Output tables",
          "url": "https://www.oecd.org/en/data/datasets/inter-country-input-output-tables.html",
          "type": "Official statistical dataset"
        }
      ],
      "decision": ""
    },
    {
      "id": "linear-programming",
      "cat": "methods",
      "title": "Linear Programming & Shadow Prices|Quy hoạch tuyến tính và giá bóng",
      "author": "Leonid Kantorovich; Tjalling Koopmans",
      "year": 1939,
      "nobel": 1975,
      "summary": "Allocate scarce resources across activities to maximize an objective under explicit constraints.|Phân bổ nguồn lực khan hiếm giữa các hoạt động để tối đa hóa mục tiêu dưới ràng buộc rõ.",
      "mechanism": "The primal chooses activity levels; the dual values scarce constraints. Under strong duality for a feasible bounded linear program, optimal primal and dual values coincide. A shadow price measures the local marginal value of relaxing a constraint within its sensitivity range, not necessarily a market price.|Bài toán gốc chọn mức hoạt động; đối ngẫu định giá ràng buộc khan hiếm. Với bài toán khả thi có tối ưu hữu hạn, đối ngẫu mạnh cho giá trị tối ưu bằng nhau. Giá bóng đo giá trị cận biên nới ràng buộc trong miền độ nhạy, không nhất thiết là giá thị trường.",
      "formula": "max 3x+2y; x+y≤4, x≤2, x,y≥0",
      "variables": "Optimal x=2,y=2, objective=10. Increasing total capacity from 4 to 5 raises objective to 12, holding the other bound fixed; local shadow price=2. Raising x bound to 3 at original capacity raises objective to 11; local shadow price=1.|Tối ưu x=2,y=2, mục tiêu=10. Tăng tổng công suất từ 4 lên 5 cho mục tiêu 12, giữ giới hạn kia; giá bóng cục bộ=2. Tăng giới hạn x lên 3 tại công suất gốc cho mục tiêu 11; giá bóng cục bộ=1.",
      "evidence": "The official historical survey describes the 1975 award for optimal resource allocation. The toy program illustrates dual valuation, not a historical empirical estimate. Kantorovich's Nobel lecture discusses mathematical economics and resource allocation. The theory provides a conditional optimum given objectives and constraints, not evidence that every organization's objective or technical coefficients are accurately measured.|Tổng quan chính thức mô tả Nobel 1975 về phân bổ nguồn lực tối ưu. Bài toán minh họa định giá đối ngẫu, không phải ước lượng lịch sử. Bài giảng Nobel của Kantorovich bàn toán kinh tế và phân bổ nguồn lực. Lý thuyết cho tối ưu có điều kiện theo mục tiêu và ràng buộc, không chứng minh mục tiêu hay hệ số kỹ thuật của mọi tổ chức được đo chính xác.",
      "application": "Optimize product mix, capital budgeting under divisible activities, or capacity allocation; test sensitivity to resource costs.|Tối ưu cơ cấu sản phẩm, ngân sách vốn với hoạt động chia được hoặc phân bổ công suất; kiểm tra độ nhạy chi phí nguồn lực.",
      "criticism": "Indivisibilities, nonlinear payoffs, uncertainty and changing constraints may require integer, nonlinear or stochastic optimization.|Tính không chia được, lợi ích phi tuyến, bất định và ràng buộc thay đổi có thể cần tối ưu nguyên, phi tuyến hoặc ngẫu nhiên.",
      "publication": "Nobel Prize — historical survey, optimum allocation",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "reference",
      "related": [
        "input-output",
        "opportunity-cost",
        "general-equilibrium"
      ],
      "references": [
        {
          "title": "Kantorovich (1975), Mathematics in Economics: Achievements, Difficulties, Perspectives",
          "url": "https://ideas.repec.org/p/ris/nobelp/1975_001.html",
          "type": "Prize lecture record"
        }
      ],
      "decision": ""
    },
    {
      "id": "structural-macro",
      "cat": "macro",
      "title": "Structural Macroeconometric Models|Mô hình kinh tế lượng vĩ mô cấu trúc",
      "author": "Lawrence R. Klein; macroeconometric literature",
      "year": 1980,
      "nobel": 1980,
      "summary": "Systems of behavioral equations and accounting identities link spending, production, income and policy for conditional forecasts.|Hệ phương trình hành vi và đồng nhất thức kế toán kết nối chi tiêu, sản xuất, thu nhập và chính sách để dự báo có điều kiện.",
      "mechanism": "A structural model specifies economic relationships, endogenous variables and exogenous inputs. Simultaneous equations may require identification restrictions and appropriate estimators. Large-scale models distinguish estimated behavior from accounting constraints; unlike a reduced-form VAR, their economic restrictions are explicit. Sargent's structural macroeconometrics emphasizes forward-looking decisions and structural estimation for systematic changes in policy regimes. The Lucas critique motivates checking which parameters remain invariant. Reduced-form VAR forecasts do not automatically answer regime-change counterfactuals.|Mô hình cấu trúc xác định quan hệ kinh tế, biến nội sinh và đầu vào ngoại sinh. Phương trình đồng thời có thể cần hạn chế nhận dạng và ước lượng phù hợp. Mô hình quy mô lớn tách hành vi ước lượng khỏi ràng buộc kế toán; khác VAR rút gọn, hạn chế kinh tế được nêu rõ. Kinh tế lượng vĩ mô cấu trúc của Sargent nhấn mạnh quyết định hướng tương lai và ước lượng cấu trúc cho thay đổi có hệ thống của chế độ chính sách. Phê phán Lucas thúc đẩy kiểm tra tham số bất biến. Dự báo VAR rút gọn không tự trả lời phản thực tế đổi chế độ.",
      "formula": "Toy system C=20+.6Y; Y=C+I+G; I=30",
      "variables": "With G=10, Y=60/.4=150 and C=110. Increasing G to 20 yields Y=175 and C=125. These fixed-price, closed-economy equations are a toy scenario, not Klein's estimated model.|Với G=10, Y=60/0,4=150 và C=110. Tăng G lên 20 cho Y=175 và C=125. Đây là hệ minh họa giá cố định, kinh tế đóng, không phải mô hình ước lượng của Klein.",
      "evidence": "The Nobel historical survey identifies Klein's contribution to empirical macroeconomic modeling. Forecast performance depends on model, data and regime; the example has no estimated parameters. The 2011 Academy announcement distinguishes Sargent's analysis of permanent policy changes from Sims's analysis of shocks; neither approach guarantees causal identification without assumptions. Research protocol: Keep an archive of real-time data vintages, policy assumptions and forecast dates. Distinguish an estimated behavioral equation from an accounting identity; identify parameters before simulating interventions. Compare forecasts against a simple baseline using the same information set and horizon, and assess sensitivity to parameter and policy-regime changes. Fit to revised historical GDP does not demonstrate real-time forecasting ability.|Tổng quan Nobel xác định đóng góp Klein về mô hình vĩ mô thực nghiệm. Hiệu quả dự báo phụ thuộc mô hình, dữ liệu và chế độ; ví dụ không có tham số ước lượng. Công bố năm 2011 của Viện Hàn lâm phân biệt phân tích thay đổi chính sách lâu dài của Sargent với phân tích cú sốc của Sims; không cách nào bảo đảm nhận dạng nhân quả nếu thiếu giả định. Quy trình nghiên cứu: Lưu phiên bản dữ liệu thời gian thực, giả định chính sách và ngày dự báo. Phân biệt phương trình hành vi ước lượng với đồng nhất thức kế toán; nhận dạng tham số trước mô phỏng can thiệp. So dự báo với chuẩn đơn giản dùng cùng tập thông tin và kỳ hạn, đánh giá độ nhạy với đổi tham số và chế độ chính sách. Khớp GDP lịch sử đã sửa không chứng minh khả năng dự báo thời gian thực.",
      "application": "Build coherent demand, investment and fiscal scenarios and validate forecasts against actual outcomes; distinguish assumed shocks from estimated causal effects.|Xây kịch bản cầu, đầu tư và tài khóa nhất quán và kiểm chứng dự báo với kết quả; phân biệt cú sốc giả định với tác động nhân quả ước lượng.",
      "criticism": "Simultaneity, omitted channels, forecast errors and policy-regime change can invalidate coefficients; the Lucas critique is particularly relevant.|Đồng thời, kênh bỏ sót, sai số dự báo và đổi chế độ có thể làm hệ số mất giá trị; phê phán Lucas đặc biệt liên quan.",
      "publication": "Nobel Prize — historical survey, empirical macroeconomic models",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "reference",
      "related": [
        "var",
        "multiplier",
        "lucas-critique",
        "ols",
        "frisch-tinbergen"
      ],
      "references": [
        {
          "title": "Royal Swedish Academy of Sciences — 2011 prize announcement",
          "url": "https://www.kva.se/en/news/ekonomipriset-2011-2/",
          "type": "Official award context"
        },
        {
          "title": "NBER — Sargent and Sims",
          "url": "https://www.nber.org/news/thomas-j-sargent-and-christopher-sims-were-awarded-2011-nobel-prize-their-empirical-research",
          "type": "Research context"
        },
        {
          "title": "Hyndman & Athanasopoulos, Forecasting: Principles and Practice — Forecaster's Toolbox",
          "url": "https://otexts.robjhyndman.com/fpp2/toolbox.html",
          "type": "Methods textbook"
        }
      ],
      "decision": "The Capacity Bet"
    },
    {
      "id": "national-accounts",
      "cat": "macro",
      "title": "National Accounts & GDP Measurement|Tài khoản quốc gia và đo lường GDP",
      "author": "Richard Stone; national accounting literature",
      "year": 1984,
      "nobel": 1984,
      "summary": "National accounts organize production, income and expenditure consistently across sectors and periods.|Tài khoản quốc gia tổ chức sản xuất, thu nhập và chi tiêu nhất quán giữa ngành và kỳ.",
      "mechanism": "GDP measures domestic production of final goods and services, or sum of gross value added plus taxes less subsidies on products. Expenditure counts consumption, investment, government final expenditure and net exports; transfers alone are not final purchases. Gross differs from net after consumption of fixed capital.|GDP đo sản xuất nội địa hàng hóa dịch vụ cuối cùng, hoặc tổng giá trị gia tăng gộp cộng thuế trừ trợ cấp sản phẩm. Chi tiêu gồm tiêu dùng, đầu tư, chi cuối cùng chính phủ và xuất khẩu ròng; chuyển giao đơn thuần không là mua cuối cùng. Gộp khác ròng sau tiêu hao vốn cố định.",
      "formula": "GDP=C+I+G+X−M; GVA=output−intermediate consumption",
      "variables": "A producer sells intermediate goods worth 40; another uses them to produce final goods worth 100. With no other inputs or product taxes, GVA=40+(100−40)=100, not gross sales 140. If fixed capital consumption=10, net domestic product=90. Separate two-period example: nominal GDP index rises from 100 to 110 and comparable real GDP index from 100 to 104; implied deflator rises from 100 to 105.7692, or 5.7692%, not the 6 pp nominal-minus-real approximation. GDP deflator and CPI have different coverage; chain-volume components may not add outside the reference period.|Nhà sản xuất bán hàng trung gian 40; nhà khác dùng để tạo hàng cuối 100. Không đầu vào khác hoặc thuế sản phẩm, GVA=40+(100−40)=100, không phải doanh số gộp 140. Nếu tiêu hao vốn cố định=10, sản phẩm nội địa ròng=90. Ví dụ hai kỳ riêng: chỉ số GDP danh nghĩa tăng từ 100 lên 110, GDP thực tương thích từ 100 lên 104; chỉ số giảm phát ngầm định tăng từ 100 lên 105,7692, tức 5,7692%, không phải xấp xỉ 6 điểm phần trăm. Chỉ số giảm phát GDP và CPI khác phạm vi; các thành phần thể tích liên hoàn có thể không cộng được ngoài kỳ tham chiếu.",
      "evidence": "The Nobel historical survey credits Stone's work integrating macroeconomic accounting and models. Reconciliation of accounts is a measurement framework, not causal proof. The UN's 2008 SNA documentation specifies a coherent statistical framework for production and income accounts. It is a measurement standard rather than a behavioral model; users should check the accounting vintage and revisions of any dataset rather than presume identical definitions across releases. The UN Statistical Commission adopted the 2025 SNA as the international standard in 2025. Implementation is not simultaneous across countries; identify the actual vintage of each statistical series and check breaks before comparing revised and unrevised data. The 2008 SNA remains useful historical documentation.|Tổng quan Nobel ghi nhận Stone kết hợp kế toán vĩ mô và mô hình. Đối chiếu tài khoản là khung đo lường, không chứng minh nhân quả. Tài liệu SNA 2008 của Liên Hợp Quốc xác định khung thống kê nhất quán cho tài khoản sản xuất và thu nhập. Đây là chuẩn đo lường thay vì mô hình hành vi; người dùng cần kiểm tra phiên bản chuẩn và điều chỉnh dữ liệu thay vì giả định định nghĩa giống nhau giữa kỳ công bố. Ủy ban Thống kê Liên Hợp Quốc thông qua SNA 2025 làm chuẩn quốc tế năm 2025. Các quốc gia không triển khai đồng thời; xác định phiên bản thực tế của từng chuỗi thống kê và kiểm tra điểm gãy trước khi so dữ liệu đã và chưa sửa đổi. SNA 2008 vẫn hữu ích làm tài liệu lịch sử.",
      "application": "Interpret GDP releases, sector value added, real versus nominal growth and income flows; avoid double-counting intermediate sales.|Diễn giải GDP, giá trị gia tăng ngành, tăng trưởng thực và danh nghĩa, dòng thu nhập; tránh đếm hai lần bán trung gian.",
      "criticism": "GDP is not comprehensive welfare: unpaid work, distribution, environmental depletion and measurement error matter. Statistical discrepancies and revisions occur.|GDP không là phúc lợi toàn diện: lao động không lương, phân phối, suy giảm môi trường và sai số đo quan trọng. Có chênh lệch thống kê và điều chỉnh.",
      "publication": "Nobel Prize — historical survey, Stone and national accounts",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "reference",
      "related": [
        "input-output",
        "keynes",
        "kuznets",
        "capability-approach"
      ],
      "references": [
        {
          "title": "United Nations — System of National Accounts 2008",
          "url": "https://unstats.un.org/unsd/econstats/national-accounts/sna2008/",
          "type": "Official statistical standard (2008 edition)"
        },
        {
          "title": "IMF, Gross Domestic Product: An Economy's All",
          "url": "https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/gross-domestic-product-gdp",
          "type": "Official measurement / conceptual background"
        },
        {
          "title": "United Nations — System of National Accounts 2025",
          "url": "https://unstats.un.org/unsd/econstats/national-accounts/sna2025",
          "type": "Official statistical standard (2025 edition)"
        }
      ],
      "decision": ""
    },
    {
      "id": "allais-paradox",
      "cat": "behavior",
      "title": "Allais Paradox & Expected Utility|Nghịch lý Allais và tiện ích kỳ vọng",
      "author": "Maurice Allais",
      "year": 1953,
      "nobel": 1988,
      "summary": "Some observed risky choices violate the independence axiom of expected utility, motivating alternatives.|Một số lựa chọn rủi ro quan sát vi phạm tiên đề độc lập của tiện ích kỳ vọng, thúc đẩy mô hình thay thế.",
      "mechanism": "Expected utility is linear in probabilities of fixed outcomes. If a common outcome component is removed from two lotteries, independence preserves their preference ranking. The Allais pattern reverses that ranking when a certainty component is present in one comparison. His 1988 award covered wider market and resource-use theory, not solely this paradox.|Tiện ích kỳ vọng tuyến tính theo xác suất kết quả cố định. Khi bỏ thành phần kết quả chung từ hai xổ số, độc lập giữ thứ tự ưa thích. Mẫu Allais đảo thứ tự khi có thành phần chắc chắn trong một so sánh. Nobel 1988 ghi nhận lý thuyết thị trường và sử dụng nguồn lực rộng hơn, không chỉ nghịch lý.",
      "formula": "EU(A)−EU(B)=EU(C)−EU(D) for the paired lotteries below",
      "variables": "A: sure 1; B: .89 of 1,.10 of 5,.01 of 0. C: .11 of 1,.89 of 0; D: .10 of 5,.90 of 0. In both comparisons the utility difference equals .11u(1)−.10u(5)−.01u(0). Choosing A over B and D over C contradicts independence for strict preferences. Expected utility benchmark: EU=Σp_i u(W_i), where W is final wealth, not necessarily gains relative to a reference point. With u(W)=√W and equal chances of wealth 50 or 150, expected wealth=100 but certainty equivalent CE=[.5√50+.5√150]²≈93.30; risk premium=100−CE≈6.70. This risk aversion requires neither asymmetric loss sensitivity nor probability weighting. The Allais comparison specifically challenges the independence axiom rather than concavity alone.|A: chắc chắn 1; B: 0,89 nhận 1;0,10 nhận 5;0,01 nhận 0. C: 0,11 nhận 1;0,89 nhận 0; D: 0,10 nhận 5;0,90 nhận 0. Cả hai hiệu tiện ích bằng 0,11u(1)−0,10u(5)−0,01u(0). Chọn A hơn B và D hơn C mâu thuẫn độc lập với ưu tiên nghiêm ngặt. Chuẩn tiện ích kỳ vọng: EU=Σp_i u(W_i), với W là tài sản cuối kỳ, không nhất thiết là khoản lời so với điểm tham chiếu. Với u(W)=√W và xác suất bằng nhau nhận tài sản 50 hoặc 150, tài sản kỳ vọng=100 nhưng mức chắc chắn tương đương CE=[0,5√50+0,5√150]²≈93,30; phần bù rủi ro=100−CE≈6,70. Sự ngại rủi ro này không cần bất đối xứng nhạy cảm với lỗ hay trọng số xác suất. So sánh Allais thách thức cụ thể tiên đề độc lập chứ không chỉ độ lõm.",
      "evidence": "Kahneman's Nobel biography discusses Allais among the challenges to utility theory that motivated judgment and decision research. The example is a theoretical consistency test, not a reported experimental frequency. A 2021 Experimental Economics study examines whether aversion to receiving zero, rather than certainty alone, can account for violations of expected-utility independence. Competing explanations illustrate why a choice reversal does not identify a unique psychological mechanism. The 1953 Econometrica article is the primary historical source; later biographical and experimental sources are supplementary.|Tiểu sử Nobel Kahneman bàn Allais trong các thách thức lý thuyết tiện ích thúc đẩy nghiên cứu phán đoán và quyết định. Ví dụ là kiểm tra nhất quán lý thuyết, không phải tần suất thực nghiệm. Nghiên cứu Experimental Economics 2021 xem liệu ngại nhận kết quả bằng không, thay vì chỉ ưa chắc chắn, có thể giải thích vi phạm độc lập của hữu dụng kỳ vọng. Các giải thích cạnh tranh cho thấy đảo lựa chọn không nhận dạng duy nhất cơ chế tâm lý. Bài Econometrica năm 1953 là nguồn lịch sử gốc; tiểu sử và nghiên cứu thực nghiệm sau này là nguồn bổ sung.",
      "application": "Test whether risk preference elicitation changes with certainty and framing; compare expected-utility predictions with descriptive alternatives.|Kiểm tra cách đo sở thích rủi ro có thay đổi theo chắc chắn và khung hay không; so dự đoán tiện ích kỳ vọng với mô hình mô tả khác.",
      "criticism": "A single choice pattern does not identify probability weighting, reference dependence or individual parameters. Noise and misunderstanding can affect experimental results.|Một mẫu lựa chọn không nhận dạng trọng số xác suất, phụ thuộc tham chiếu hoặc tham số cá nhân. Nhiễu và hiểu sai có thể ảnh hưởng thực nghiệm.",
      "publication": "Allais (1953), Le Comportement de l’Homme Rationnel devant le Risque, Econometrica 21(4)",
      "url": "https://doi.org/10.2307/1907921",
      "sourceType": "reference",
      "related": [
        "prospect",
        "framing",
        "consumer-choice"
      ],
      "references": [
        {
          "title": "Is the Allais paradox due to appeal of certainty or aversion to zero? (2021)",
          "url": "https://www.cambridge.org/core/journals/experimental-economics/article/abs/is-the-allais-paradox-due-to-appeal-of-certainty-or-aversion-to-zero/E5DCC3E1D53C05A8193955AED919A3BC",
          "type": "Experimental research"
        },
        {
          "title": "Kahneman — Nobel biographical discussion of Allais and decision research",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/biographical/",
          "type": "Historical context"
        }
      ],
      "decision": ""
    },
    {
      "id": "probability-econometrics",
      "cat": "methods",
      "title": "Probability Foundations of Econometrics|Nền tảng xác suất của kinh tế lượng",
      "author": "Trygve Haavelmo",
      "year": 1944,
      "nobel": 1989,
      "summary": "Economic observations can be treated as outcomes of stochastic processes, enabling formal statistical inference about economic models.|Quan sát kinh tế có thể được coi là kết quả quá trình ngẫu nhiên, cho phép suy luận thống kê chính thức về mô hình.",
      "mechanism": "A probabilistic model specifies a joint distribution or conditional distributions for observables. Simultaneous structural equations require restrictions to distinguish causal parameters from observational associations. A likelihood describes data conditional on parameters; it is not automatically a probability distribution over parameters.|Mô hình xác suất xác định phân phối chung hoặc có điều kiện cho biến quan sát. Phương trình cấu trúc đồng thời cần hạn chế để phân biệt tham số nhân quả với liên hệ quan sát. Hàm hợp lý mô tả dữ liệu theo tham số, không tự là phân phối xác suất của tham số.",
      "formula": "Toy likelihood L(p)=p^k(1−p)^(n−k) for a fixed independent Bernoulli sequence",
      "variables": "With k=3 successes in n=4, L(.75)=.10546875 and L(.5)=.0625; maximum likelihood p̂=.75. These assume independent identical trials; four outcomes do not establish an economic causal model. For an independent sample, likelihood compares parameter values for the observed data; the same Bernoulli count treated as unordered has binomial likelihood multiplied by the constant choose(n,k), which leaves the MLE unchanged. At n=4,k=3 that factor is 4. A Bayesian posterior additionally requires a prior: with uniform Beta(1,1) prior and the stated sample, the posterior is Beta(4,2) and posterior mean 4/6≈.6667, distinct from MLE .75. This is a probability-model illustration, not a prior recommendation for economic data.|Với k=3 thành công trong n=4, L(0,75)=0,10546875 và L(0,5)=0,0625; cực đại hợp lý p̂=0,75. Giả định thử độc lập cùng phân phối; bốn kết quả không xác lập mô hình nhân quả kinh tế. Với mẫu độc lập, hàm hợp lý so sánh tham số cho dữ liệu quan sát; cùng số lần thành công Bernoulli nếu coi không thứ tự có hàm hợp lý nhị thức nhân hằng số tổ hợp C(n,k), không đổi MLE. Tại n=4,k=3 hệ số đó là 4. Hậu nghiệm Bayesian còn cần tiên nghiệm: với tiên nghiệm đều Beta(1,1) và mẫu đã nêu, hậu nghiệm Beta(4,2) có trung bình 4/6≈0,6667, khác MLE 0,75. Đây là minh họa mô hình xác suất, không khuyến nghị tiên nghiệm cho dữ liệu kinh tế.",
      "evidence": "The 1989 prize recognized Haavelmo's probability-based foundations of econometrics and simultaneous-equation analysis. The likelihood example is a pedagogical illustration, not Haavelmo's original empirical application. Haavelmo's 1944 Econometrica supplement develops the probability approach to econometric theory. A specified stochastic model permits statistical inference, but neither probability assumptions alone nor a good fit establishes structural causal identification. Research protocol: Specify the data-generating process, sampling unit and conditional distribution, then ask whether distinct structural parameter values imply distinguishable observable distributions. Separate identification, estimation, uncertainty and specification testing. A likelihood maximum can be numerically precise even when multiple parameter values are observationally equivalent; check rank or other relevant identification conditions before inference.|Nobel 1989 ghi nhận nền tảng xác suất kinh tế lượng và phân tích phương trình đồng thời của Haavelmo. Ví dụ hợp lý là minh họa giáo dục, không phải ứng dụng thực nghiệm gốc. Chuyên san Econometrica 1944 của Haavelmo phát triển tiếp cận xác suất cho lý thuyết kinh tế lượng. Mô hình ngẫu nhiên xác định cho phép suy luận thống kê, nhưng riêng giả định xác suất hay độ khớp tốt không xác lập nhận dạng nhân quả cấu trúc. Quy trình nghiên cứu: Xác định quá trình tạo dữ liệu, đơn vị lấy mẫu và phân phối có điều kiện, rồi hỏi các giá trị tham số cấu trúc khác nhau có tạo phân phối quan sát phân biệt được không. Tách nhận dạng, ước lượng, bất định và kiểm định đặc tả. Cực đại hợp lý có thể chính xác về số dù nhiều tham số tương đương quan sát; kiểm tra hạng hay điều kiện nhận dạng liên quan trước suy luận.",
      "application": "Separate a data-generating process, parameter identification and uncertainty estimation when evaluating economic regressions.|Tách quá trình sinh dữ liệu, nhận dạng tham số và ước lượng bất định khi đánh giá hồi quy kinh tế.",
      "criticism": "Misspecified distributions, dependence and unidentified structural parameters can make inference unreliable even with large samples.|Sai đặc tả phân phối, phụ thuộc và tham số cấu trúc không nhận dạng có thể làm suy luận không đáng tin ngay cả với mẫu lớn.",
      "publication": "Nobel Prize — historical survey, probability approach to econometrics",
      "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
      "sourceType": "reference",
      "related": [
        "ols",
        "instrumental-variables",
        "gmm",
        "structural-macro",
        "frisch-tinbergen"
      ],
      "references": [
        {
          "title": "Haavelmo (1944), The Probability Approach in Econometrics",
          "url": "https://www.jstor.org/stable/i332581",
          "type": "Original supplement record"
        }
      ],
      "decision": ""
    },
    {
      "id": "market-power-regulation",
      "cat": "micro",
      "title": "Market Power & Incentive Regulation|Quyền lực thị trường và điều tiết khuyến khích",
      "author": "Jean Tirole; Jean-Jacques Laffont",
      "year": 2014,
      "nobel": 2014,
      "summary": "Regulation of powerful firms must account for market structure, information asymmetry and incentive responses.|Điều tiết doanh nghiệp có quyền lực phải xét cấu trúc thị trường, thông tin bất cân xứng và phản ứng động lực.",
      "mechanism": "Cost reimbursement weakens cost-reduction incentives when the firm retains little of the savings. Fixed-price or price-cap arrangements can strengthen incentives but may create rents, quality problems or financial risk. Optimal design depends on private costs, monitoring and sector-specific competition; this differs from regulatory capture.|Hoàn trả chi phí làm yếu động lực giảm chi phí khi doanh nghiệp giữ ít khoản tiết kiệm. Giá cố định hoặc trần giá có thể tăng động lực nhưng tạo địa tô, vấn đề chất lượng hoặc rủi ro tài chính. Thiết kế tối ưu phụ thuộc chi phí riêng, giám sát và cạnh tranh ngành; khác chi phối cơ quan quản lý.",
      "formula": "Toy profit π=R−C−e, where e is a real cost of cost-reduction effort",
      "variables": "Under fixed revenue R=120, initial cost C=100, profit=20. Effort costing 5 reduces C to 85, profit=30; gain=10. Under full reimbursement of C plus a fixed fee of 20, if effort cost is not reimbursed, profit falls to 15. Contracts are illustrative, not general regulatory solutions.|Với doanh thu cố định R=120, chi phí đầu C=100, lợi nhuận=20. Nỗ lực tốn 5 giảm C xuống 85, lợi nhuận=30; tăng 10. Nếu hoàn trả toàn bộ C cộng phí cố định 20, không hoàn trả nỗ lực, lợi nhuận giảm còn 15. Hợp đồng minh họa, không phải giải pháp điều tiết phổ quát.",
      "evidence": "The 2014 Nobel recognized Tirole's work on market power and regulation, emphasizing how policy must be tailored to particular industries. Tirole's prize lecture reviews market failures and the policy challenge of accounting for industry-specific incentives and information. The regulatory framework is theoretical guidance; actual welfare effects require evidence on costs, quality, investment and behavior under the implemented contract.|Nobel 2014 ghi nhận Tirole về quyền lực thị trường và điều tiết, nhấn mạnh chính sách phải phù hợp từng ngành. Bài giảng Nobel của Tirole tổng quan thất bại thị trường và thách thức chính sách xét động lực, thông tin riêng ngành. Khung điều tiết là hướng dẫn lý thuyết; tác động phúc lợi thực cần bằng chứng về chi phí, chất lượng, đầu tư và hành vi theo hợp đồng thực thi.",
      "application": "Compare regulated utility price caps, cost-plus reimbursement and quality commitments; assess investment incentives and customer welfare together.|So trần giá tiện ích, hoàn trả chi phí cộng phí và cam kết chất lượng; đánh giá động lực đầu tư cùng phúc lợi khách hàng.",
      "criticism": "Unknown costs, incomplete contracts, dynamic investment and measurement of service quality complicate incentive regulation; stronger incentives can shift risk.|Chi phí không biết, hợp đồng không hoàn chỉnh, đầu tư động và đo chất lượng làm điều tiết phức tạp; động lực mạnh hơn có thể chuyển rủi ro.",
      "publication": "Nobel Prize — 2014 prize announcement",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2014/press-release/",
      "sourceType": "reference",
      "related": [
        "monopoly",
        "regulatory-capture",
        "principal-agent",
        "incentive-compatibility"
      ],
      "references": [
        {
          "title": "Tirole (2014), Market Failures and Public Policy",
          "url": "https://ideas.repec.org/p/ris/nobelp/2014_003.html",
          "type": "Prize lecture record"
        }
      ],
      "decision": ""
    },
    {
      "id": "consumption-poverty",
      "cat": "growth",
      "title": "Consumption, Poverty & Welfare Measurement|Đo lường tiêu dùng, nghèo đói và phúc lợi",
      "author": "Angus Deaton",
      "year": 2015,
      "nobel": 2015,
      "summary": "Household consumption data can reveal living standards and poverty patterns that aggregate income statistics conceal.|Dữ liệu tiêu dùng hộ có thể phản ánh mức sống và nghèo đói bị thống kê thu nhập tổng hợp che khuất.",
      "mechanism": "Consumption surveys require comparable prices, household composition and measurement periods. A poverty headcount measures incidence; a normalized poverty gap captures depth relative to the poverty line. Neither is a complete measure of welfare, and consumption and income poverty can differ.|Khảo sát tiêu dùng cần giá, thành phần hộ và kỳ đo có thể so sánh. Tỷ lệ nghèo đo mức phổ biến; khoảng cách nghèo chuẩn hóa đo độ sâu so chuẩn nghèo. Cả hai không là thước đo phúc lợi đầy đủ, và nghèo tiêu dùng có thể khác nghèo thu nhập.",
      "formula": "H=q/n; PG=(1/n)Σ max(0,(z−c_i)/z), for poverty line z>0",
      "variables": "For comparable individual consumption (60,90,110,140) and line z=100, H=2/4=.5; PG=(.4+.1+0+0)/4=.125. The mean shortfall among poor individuals is .25 of the line, distinct from population PG. The squared poverty-gap measure FGT(2)=Σ[max(0,(z−c_i)/z)]²/n emphasizes deeper shortfalls. Compare consumption (60,90,110,140) with (75,75,110,140), z=100. Both have headcount .5 and poverty gap .125; squared gaps are (.16+.01)/4=.0425 and (.0625+.0625)/4=.03125. The second distribution is less unequal among poor people in this example. No measure alone captures all welfare dimensions.|Với tiêu dùng cá nhân so sánh được (60;90;110;140) và chuẩn z=100, H=2/4=0,5; PG=(0,4+0,1+0+0)/4=0,125. Thiếu hụt trung bình trong nhóm nghèo là 0,25 chuẩn, khác PG toàn dân. Chỉ số bình phương khoảng nghèo FGT(2)=Σ[max(0,(z−c_i)/z)]²/n nhấn mạnh thiếu hụt sâu. So sánh tiêu dùng (60,90,110,140) với (75,75,110,140), z=100. Cả hai tỷ lệ nghèo 0,5 và khoảng nghèo 0,125; bình phương khoảng nghèo lần lượt (.16+.01)/4=0,0425 và (0,0625+0,0625)/4=0,03125. Phân bố thứ hai ít bất bình đẳng hơn trong nhóm nghèo ở ví dụ này. Không chỉ số nào tự đo mọi chiều phúc lợi.",
      "evidence": "The 2015 award recognized Deaton's research on consumption, poverty and welfare. His biographical account describes the importance of careful measurement and economic modeling. Deaton's 1997 household-survey text explains the use of microdata for development policy. Survey design, price adjustment and household composition matter for estimating consumption distributions; aggregated poverty measures cannot substitute for understanding sampling and measurement errors.|Nobel 2015 ghi nhận nghiên cứu Deaton về tiêu dùng, nghèo và phúc lợi. Tiểu sử mô tả tầm quan trọng đo lường thận trọng và mô hình hóa kinh tế. Giáo trình khảo sát hộ 1997 của Deaton giải thích dùng vi dữ liệu cho chính sách phát triển. Thiết kế khảo sát, điều chỉnh giá và thành phần hộ quan trọng khi ước lượng phân phối tiêu dùng; chỉ số nghèo tổng hợp không thay thế hiểu sai số mẫu và đo lường.",
      "application": "Evaluate household affordability and poverty policy with distributional measures rather than national averages alone.|Đánh giá khả năng chi trả hộ và chính sách giảm nghèo với thước đo phân phối thay vì chỉ trung bình quốc gia.",
      "criticism": "Survey nonresponse, recall errors, price differences, household equivalence scales and missing nonmarket services affect comparisons. A poverty line entails normative choices.|Không phản hồi, sai số nhớ lại, khác giá, thang tương đương hộ và dịch vụ phi thị trường thiếu ảnh hưởng so sánh. Chuẩn nghèo chứa lựa chọn chuẩn tắc.",
      "publication": "Deaton — Nobel Prize biographical account",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2015/deaton/biographical/",
      "sourceType": "reference",
      "related": [
        "poverty-trap",
        "capability-approach",
        "consumer-choice",
        "rct"
      ],
      "references": [
        {
          "title": "Deaton (1997), The Analysis of Household Surveys",
          "url": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/593871468777303124",
          "type": "Methods textbook"
        }
      ],
      "decision": ""
    },
    {
      "id": "frisch-tinbergen",
      "cat": "methods",
      "title": "Dynamic Econometric Model Building|Xây dựng mô hình kinh tế lượng động",
      "author": "Ragnar Frisch; Jan Tinbergen",
      "year": 1969,
      "nobel": 1969,
      "summary": "Dynamic economic models distinguish external impulses from internal propagation and use observations to investigate economic relationships.|Mô hình kinh tế động phân biệt xung lực bên ngoài với lan truyền nội tại và dùng quan sát để nghiên cứu quan hệ kinh tế.",
      "mechanism": "Frisch developed general dynamic and econometric methods; Tinbergen pioneered empirical applications. Lagged relationships allow an initial disturbance to persist after the impulse ends. Statistical estimation, identification and economic restrictions are separate tasks. A modern one-equation illustration below is not their original system.|Frisch phát triển phương pháp động và kinh tế lượng tổng quát; Tinbergen tiên phong ứng dụng thực nghiệm. Quan hệ trễ cho phép nhiễu ban đầu kéo dài sau khi xung lực kết thúc. Ước lượng thống kê, nhận dạng và hạn chế kinh tế là các nhiệm vụ riêng. Ví dụ một phương trình hiện đại bên dưới không phải hệ gốc của họ.",
      "formula": "Illustrative AR(1): y_t=ρy_(t−1)+ε_t; with |ρ|<1, a unit impulse decays as ρ^h",
      "variables": "Let ρ=.6, initial state zero, shock ε_0=10 and later shocks zero. Responses at h=0,1,2,3 are 10,6,3.6,2.16; cumulative response is 10/(1−.6)=25 in outcome-period units. If shocks are not structurally identified, a fitted residual need not represent a causal policy shock.|Cho ρ=0,6, trạng thái đầu bằng không, cú sốc ε_0=10 và các cú sốc sau bằng không. Phản ứng h=0,1,2,3 là 10;6;3,6;2,16; phản ứng tích lũy=10/(1−0,6)=25 đơn vị kết quả-kỳ. Nếu cú sốc chưa nhận dạng cấu trúc, phần dư ước lượng không nhất thiết đại diện cú sốc chính sách nhân quả.",
      "evidence": "The Nobel historical survey attributes methodological advances to Frisch and empirical application to Tinbergen. Tinbergen's 1969 lecture discusses the role and limitations of model building. The numerical illustration has no estimated parameters.|Tổng quan Nobel ghi nhận tiến bộ phương pháp của Frisch và ứng dụng thực nghiệm của Tinbergen. Bài giảng 1969 của Tinbergen bàn vai trò và giới hạn xây dựng mô hình. Minh họa số không có tham số ước lượng.",
      "application": "Build transparent economic scenarios, distinguish the immediate shock from persistence, and validate forecast errors with historical or held-out observations.|Xây kịch bản kinh tế minh bạch, phân biệt cú sốc tức thời và độ dai dẳng, kiểm chứng sai số dự báo bằng quan sát lịch sử hoặc ngoài mẫu.",
      "criticism": "Stationarity, structural breaks, simultaneous causality and data limitations can undermine models. A stable fitted recursion alone does not justify a policy intervention. Diagnostic: a negative ρ produces alternating impulse signs, whereas a positive ρ produces same-sign decay. The infinite cumulative response requires the absolute value of ρ below one. A fitted AR coefficient is not itself a structural policy multiplier.|Tính dừng, đứt gãy cấu trúc, nhân quả đồng thời và giới hạn dữ liệu có thể làm suy yếu mô hình. Truy hồi khớp ổn định riêng lẻ không biện minh can thiệp chính sách. Chẩn đoán: ρ âm tạo dấu xung lực luân phiên, còn ρ dương tạo suy giảm cùng dấu. Phản ứng tích lũy vô hạn cần trị tuyệt đối của ρ nhỏ hơn 1. Hệ số AR ước lượng không tự là số nhân chính sách cấu trúc.",
      "publication": "Nobel Prize — Jan Tinbergen, 1969 Prize Lecture",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1969/tinbergen/lecture/",
      "sourceType": "primary",
      "references": [
        {
          "title": "Nobel Prize — historical survey of economics awards 1969–2007",
          "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
          "type": "Official historical context"
        }
      ],
      "related": [
        "var",
        "structural-macro",
        "probability-econometrics",
        "ols"
      ],
      "decision": ""
    },
    {
      "id": "cumulative-causation",
      "cat": "growth",
      "title": "Circular Cumulative Causation|Nhân quả vòng tròn tích lũy",
      "author": "Gunnar Myrdal",
      "year": 1967,
      "nobel": 1974,
      "summary": "Social and economic conditions can reinforce one another, amplifying regional advantage or disadvantage.|Điều kiện xã hội và kinh tế có thể củng cố lẫn nhau, khuếch đại lợi thế hoặc bất lợi vùng.",
      "mechanism": "Investment can improve employment and tax capacity, funding services that attract further investment. Outmigration may reverse the process. Spread effects benefit neighboring regions; backwash effects drain their resources. Unlike a single poverty threshold, this framework stresses interacting institutions and feedback channels.|Đầu tư có thể cải thiện việc làm và thu thuế, tài trợ dịch vụ thu hút đầu tư tiếp. Di cư ra ngoài có thể đảo quá trình. Hiệu ứng lan tỏa giúp vùng lân cận; hiệu ứng hút ngược rút nguồn lực. Khác ngưỡng nghèo đơn lẻ, khung nhấn mạnh thể chế tương tác và vòng phản hồi.",
      "formula": "Toy feedback: ΔI_(t+1)=aΔS_t; ΔS_(t+1)=bΔI_t; two-period gain=ab",
      "variables": "With a=.8, b=.5, an investment impulse of 10 yields a service deviation of 5 next period and investment deviation of 4 after two periods. With a=1.5 and b=.8 the two-period gain is 1.2. These are assumed coefficients, not estimates.|Với a=0,8, b=0,5, xung đầu tư 10 tạo lệch dịch vụ 5 kỳ sau và lệch đầu tư 4 sau hai kỳ. Với a=1,5 và b=0,8, hệ số hai kỳ 1,2. Đây là hệ số giả định, không phải ước lượng.",
      "evidence": "Myrdal's 1967 article examines cumulative causation and biases in growth-stage theories; his Nobel lecture treats development as a social, political and economic system. Neither validates the illustrative coefficients.|Bài 1967 của Myrdal xem nhân quả tích lũy và thiên lệch trong lý thuyết giai đoạn tăng trưởng; bài giảng Nobel xem phát triển như hệ xã hội, chính trị và kinh tế. Không tài liệu nào xác nhận hệ số minh họa.",
      "application": "Map feedback loops in regional investment, services and migration; use credible variation to evaluate particular channels.|Lập bản đồ vòng phản hồi đầu tư vùng, dịch vụ và di cư; dùng biến thiên đáng tin để đánh giá từng kênh.",
      "criticism": "Reciprocal causality complicates identification. Reinforcement need not imply explosive growth or inevitable divergence; constraints and spillovers matter.|Nhân quả qua lại làm khó nhận dạng. Củng cố không nhất thiết dẫn tăng trưởng bùng nổ hay phân kỳ tất yếu; ràng buộc và lan tỏa quan trọng.",
      "publication": "Myrdal (1967), The theories of ‘stages of growth’",
      "url": "https://www.tandfonline.com/doi/abs/10.1080/03585522.1967.10414350",
      "sourceType": "reference",
      "related": [
        "poverty-trap",
        "big-push",
        "economic-geography",
        "institutions-development"
      ],
      "references": [
        {
          "title": "Myrdal — Nobel lecture",
          "url": "https://www.nobelprize.org/prizes/economic-sciences/1974/myrdal/lecture/",
          "type": "Primary source"
        },
        {
          "title": "Myrdal on Underdevelopment: cumulative causation",
          "url": "https://www.jstage.jst.go.jp/article/jshet2005/49/1/49_1_121/_article/-char/en",
          "type": "Historical review"
        }
      ],
      "decision": ""
    },
    {
      "id": "cliometrics",
      "cat": "methods",
      "title": "Cliometrics & Social Savings|Kinh tế sử định lượng và tiết kiệm xã hội",
      "author": "Robert W. Fogel",
      "year": 1964,
      "nobel": 1993,
      "summary": "Economic history combines theory, historical evidence and explicit counterfactuals to study technologies and institutions.|Lịch sử kinh tế kết hợp lý thuyết, bằng chứng lịch sử và phản thực tế rõ để nghiên cứu công nghệ và thể chế.",
      "mechanism": "Fogel's railroad studies ask what transport would cost using plausible alternatives without railroads. A simple social-saving calculation compares resource costs at fixed quantities; full welfare analysis permits quantities, routes and locations to adjust. The counterfactual requires independent justification.|Nghiên cứu đường sắt của Fogel hỏi vận tải tốn bao nhiêu khi dùng phương án khả dĩ không có đường sắt. Tính tiết kiệm xã hội đơn giản so chi phí nguồn lực tại lượng cố định; phân tích phúc lợi đầy đủ cho lượng, tuyến và vị trí điều chỉnh. Phản thực tế cần lập luận độc lập.",
      "formula": "Fixed-quantity illustration SS=(c_alternative−c_actual)Q",
      "variables": "Alternative unit cost 8, actual cost 5, quantity 1000: SS=3000. Relative to national income 100000 in comparable units, this is 3%. Not a measured historical railroad saving or causal GDP growth estimate.|Chi phí đơn vị thay thế 8, thực tế 5, lượng 1000: SS=3000. So thu nhập quốc gia 100000 cùng đơn vị là 3%. Không phải tiết kiệm đường sắt lịch sử đo được hay ước lượng tăng GDP nhân quả.",
      "evidence": "Fogel's 1962 preliminary study and 1979 discussion of social savings show how counterfactual assumptions become the subject of empirical debate. The 2010 review examines subsequent applications and criticisms. Research protocol: Define the historical counterfactual explicitly and reconstruct comparable quantities and prices from archival records. Compare alternative transport or production technologies using feasible capacities and costs rather than assuming the modern economy existed unchanged. Report missing-record selection, price deflators, uncertainty and sensitivity to alternative counterfactuals; an accounting social-saving estimate is not automatically a causal GDP effect.|Nghiên cứu sơ bộ 1962 và thảo luận 1979 của Fogel cho thấy giả định phản thực tế trở thành đối tượng tranh luận thực nghiệm. Tổng quan 2010 xem ứng dụng và phê bình sau đó. Quy trình nghiên cứu: Xác định rõ phản thực tế lịch sử và dựng lượng, giá tương đương từ hồ sơ lưu trữ. So công nghệ vận tải hay sản xuất thay thế với công suất và chi phí khả thi thay vì giả định kinh tế hiện đại tồn tại nguyên trạng. Báo chọn lọc hồ sơ thiếu, chỉ số giảm phát, bất định và độ nhạy với phản thực thay thế; ước lượng tiết kiệm xã hội kế toán không tự là tác động GDP nhân quả.",
      "application": "Compare infrastructure projects against realistic alternatives using resource costs rather than revenues; stress-test substitution and demand.|So dự án hạ tầng với phương án thay thế thực tế dùng chi phí nguồn lực thay doanh thu; kiểm tra độ nhạy thay thế và cầu.",
      "criticism": "Incomplete historical records and uncertain alternatives constrain inference. Fixed quantities can miss consumer surplus, network effects and distribution.|Hồ sơ lịch sử thiếu và phương án thay thế bất định hạn chế suy luận. Lượng cố định có thể bỏ sót thặng dư tiêu dùng, hiệu ứng mạng và phân phối.",
      "publication": "Fogel (1962), A Quantitative Approach to the Study of Railroads in American Economic Growth",
      "url": "https://www.cambridge.org/core/journals/journal-of-economic-history/article/abs/quantitative-approach-to-the-study-of-railroads-in-american-economic-growth-a-report-of-some-preliminary-findings/72344209B9B3F06D69C9AA2BD3B0E1F7",
      "sourceType": "reference",
      "related": [
        "north-institutions",
        "opportunity-cost",
        "national-accounts",
        "input-output"
      ],
      "references": [
        {
          "title": "Fogel (1979), Notes on the Social Saving Controversy",
          "url": "https://ideas.repec.org/a/cup/jechis/v39y1979i01p1-54_09.html",
          "type": "Follow-up research"
        },
        {
          "title": "Social Savings (2010), review",
          "url": "https://ideas.repec.org/a/bla/jecsur/v24y2010i5p775-800.html",
          "type": "Review"
        }
      ],
      "decision": ""
    },
    {
      "id": "experimental-economics",
      "cat": "methods",
      "title": "Experimental Economics & Market Institutions|Kinh tế học thực nghiệm và thể chế thị trường",
      "author": "Vernon L. Smith",
      "year": 1962,
      "nobel": 2002,
      "summary": "Controlled experiments investigate how incentives, information and trading institutions affect economic outcomes.|Thử nghiệm có kiểm soát nghiên cứu động lực, thông tin và thể chế giao dịch ảnh hưởng kết quả kinh tế.",
      "mechanism": "Researchers assign buyer values and seller costs, specify trading rules and reward outcomes. Repeated double-auction rounds can be compared with a competitive benchmark. Unlike a generic RCT, the unit of interest may be an interactive market session; individual observations within a session need not be independent.|Nhà nghiên cứu gán giá trị người mua và chi phí người bán, đặt quy tắc giao dịch và thưởng kết quả. Các vòng đấu giá kép lặp có thể so với chuẩn cạnh tranh. Khác RCT chung, đơn vị quan tâm có thể là phiên thị trường tương tác; quan sát cá nhân trong phiên không nhất thiết độc lập.",
      "formula": "Trade surplus=(v−p)+(p−c)=v−c",
      "variables": "Buyer values 100,80; seller costs 40,60. Two trades at price 70 create total surplus 80; first pair gains 30 each, second pair 10 each. Trading only the first pair yields 60, or 75% of feasible surplus.|Giá trị người mua 100;80, chi phí người bán 40;60. Hai giao dịch tại giá 70 tạo tổng thặng dư 80; cặp đầu mỗi bên 30, cặp hai mỗi bên 10. Chỉ giao dịch cặp đầu cho 60, tức 75% thặng dư khả thi.",
      "evidence": "Smith's Nobel biography discusses comparing trading institutions and testing public-good mechanisms. This supports the experimental research approach, not a claim that all market designs achieve efficiency. Research protocol: Predefine institutional rules, information sets, stakes, matching, outcome measures and randomization. If participants interact repeatedly in groups, account for dependence within those groups rather than treating each decision as independent. Compare mechanisms under controlled variation, report effect sizes and uncertainty, and distinguish a laboratory finding from market-wide effects involving entry and regulation.|Tiểu sử Nobel của Smith bàn so sánh thể chế giao dịch và kiểm định cơ chế hàng công. Điều này hỗ trợ cách nghiên cứu thực nghiệm, không khẳng định mọi thiết kế thị trường đạt hiệu quả. Quy trình nghiên cứu: Xác định trước quy tắc thể chế, tập thông tin, mức thưởng, ghép cặp, thước đo và ngẫu nhiên hóa. Nếu người tham gia tương tác lặp trong nhóm, xét phụ thuộc trong nhóm thay vì coi từng quyết định độc lập. So cơ chế dưới biến thiên kiểm soát, báo độ lớn tác động và bất định, phân biệt phát hiện phòng thí nghiệm với tác động toàn thị trường có gia nhập và điều tiết.",
      "application": "Pilot procurement, auctions and pricing mechanisms; measure efficiency and distribution against predeclared benchmarks.|Thử nghiệm mua sắm, đấu giá và cơ chế giá; đo hiệu quả và phân phối so chuẩn xác định trước.",
      "criticism": "Lab populations, stakes, learning and session dependence can limit inference and external validity. Field evidence can complement experiments.|Mẫu phòng thí nghiệm, mức thưởng, học hỏi và phụ thuộc phiên có thể hạn chế suy luận và ngoại suy. Bằng chứng thực địa có thể bổ trợ.",
      "publication": "Vernon L. Smith — Nobel Prize biography",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2002/smith/biographical/",
      "sourceType": "reference",
      "related": [
        "rct",
        "auction-theory",
        "perfect-competition",
        "mechanism-design",
        "public-goods"
      ],
      "references": [
        {
          "title": "Nobel historical survey — experimental economics",
          "url": "https://www.nobelprize.org/prizes/themes/the-sveriges-riksbank-prize-in-economic-sciences-in-memory-of-alfred-nobel-1969-2007/",
          "type": "Official context"
        }
      ],
      "decision": ""
    },
    {
      "id": "focal-points",
      "cat": "game",
      "title": "Coordination Games & Focal Points|Trò chơi phối hợp và điểm hội tụ",
      "author": "Thomas C. Schelling",
      "year": 1960,
      "nobel": 2005,
      "summary": "Shared expectations and salient conventions may coordinate choices when several equilibria exist and communication is limited.|Kỳ vọng chung và quy ước nổi bật có thể phối hợp lựa chọn khi có nhiều cân bằng và giao tiếp hạn chế.",
      "mechanism": "A focal point is a salient candidate for coordination, not an additional payoff. Culture and shared experience can shift beliefs about others. Credible commitments can change feasible actions but are distinct from focal-point reasoning.|Điểm hội tụ là phương án phối hợp nổi bật, không phải lợi ích bổ sung. Văn hóa và kinh nghiệm chung có thể đổi niềm tin về người khác. Cam kết đáng tin có thể đổi hành động khả thi nhưng khác suy luận điểm hội tụ.",
      "formula": "Toy payoffs: (A,A)=(4,4); (B,B)=(3,3); mismatch=(0,0)",
      "variables": "If the other player chooses A with probability p, expected A payoff=4p and B payoff=3(1−p). A is optimal for p≥3/7≈42.86%. At p=.6, payoffs are 2.4 and 1.2. Both coordinated outcomes are pure Nash equilibria; salience does not guarantee selection.|Nếu đối phương chọn A với xác suất p, lợi ích kỳ vọng A=4p và B=3(1−p). A tối ưu khi p≥3/7≈42,86%. Tại p=0,6, lợi ích 2,4 và 1,2. Hai kết quả phối hợp đều là cân bằng Nash thuần; nổi bật không bảo đảm lựa chọn.",
      "evidence": "Schelling's Richmond Fed interview describes his coordination exercises without communication. Subsequent research discusses the theoretical foundations of focal points. The matrix is illustrative, not experimental data.|Phỏng vấn Richmond Fed của Schelling mô tả bài tập phối hợp không giao tiếp. Nghiên cứu sau bàn nền tảng lý thuyết điểm hội tụ. Ma trận là minh họa, không phải dữ liệu thực nghiệm.",
      "application": "Evaluate compatibility standards, conventions and platform adoption; establish explicit coordination mechanisms when feasible.|Đánh giá chuẩn tương thích, quy ước và chấp nhận nền tảng; thiết lập cơ chế phối hợp rõ nếu khả thi.",
      "criticism": "Salience varies by context; heterogeneous beliefs and conflicting interests can defeat coordination. Multiple equilibria need additional selection assumptions.|Tính nổi bật thay đổi theo bối cảnh; niềm tin khác biệt và lợi ích xung đột có thể phá phối hợp. Nhiều cân bằng cần giả định chọn thêm.",
      "publication": "Richmond Fed — Interview with Thomas Schelling (2005)",
      "url": "https://www.richmondfed.org/publications/research/econ_focus/2005/spring/full_interview",
      "sourceType": "reference",
      "related": [
        "nash",
        "repeated-games",
        "big-push",
        "path-dependence"
      ],
      "references": [
        {
          "title": "Finding the key: The riddle of focal points",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S016748700600047X",
          "type": "Follow-up research"
        }
      ],
      "decision": ""
    }
  ],
  "prizes": [
    {
      "year": 1969,
      "authors": "Ragnar Frisch; Jan Tinbergen",
      "title": "Dynamic models for economic analysis|Mô hình động phân tích kinh tế",
      "topic": "frisch-tinbergen",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1969/summary/",
      "relatedTopics": [
        "frisch-tinbergen",
        "structural-macro",
        "var",
        "probability-econometrics"
      ]
    },
    {
      "year": 1970,
      "authors": "Paul A. Samuelson",
      "title": "Development of static and dynamic economic theory|Phát triển lý thuyết kinh tế tĩnh và động",
      "topic": "revealed-preference",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1970/summary/",
      "relatedTopics": [
        "revealed-preference",
        "consumer-choice",
        "general-equilibrium",
        "welfare"
      ]
    },
    {
      "year": 1971,
      "authors": "Simon Kuznets",
      "title": "Empirically grounded interpretation of economic growth|Diễn giải tăng trưởng kinh tế dựa trên thực nghiệm",
      "topic": "kuznets",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1971/summary/",
      "relatedTopics": [
        "kuznets"
      ]
    },
    {
      "year": 1972,
      "authors": "Kenneth J. Arrow; John R. Hicks",
      "title": "General equilibrium and welfare theory|Cân bằng tổng thể và lý thuyết phúc lợi",
      "topic": "general-equilibrium",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1972/summary/",
      "relatedTopics": [
        "general-equilibrium",
        "is-lm",
        "welfare",
        "pareto"
      ]
    },
    {
      "year": 1973,
      "authors": "Wassily Leontief",
      "title": "Development and application of input-output analysis|Phát triển và ứng dụng phân tích đầu vào–đầu ra",
      "topic": "input-output",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1973/summary/",
      "relatedTopics": [
        "input-output"
      ]
    },
    {
      "year": 1974,
      "authors": "Gunnar Myrdal; Friedrich August von Hayek",
      "title": "Money, economic fluctuations and economic, social and institutional interdependence|Tiền tệ, biến động kinh tế và phụ thuộc kinh tế–xã hội–thể chế",
      "topic": "austrian",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1974/summary/",
      "relatedTopics": [
        "austrian",
        "institutions-development",
        "north-institutions",
        "cumulative-causation"
      ]
    },
    {
      "year": 1975,
      "authors": "Leonid V. Kantorovich; Tjalling C. Koopmans",
      "title": "Optimal allocation of resources|Phân bổ nguồn lực tối ưu",
      "topic": "linear-programming",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1975/summary/",
      "relatedTopics": [
        "linear-programming",
        "ramsey",
        "input-output"
      ]
    },
    {
      "year": 1976,
      "authors": "Milton Friedman",
      "title": "Consumption, monetary history and stabilization|Tiêu dùng, lịch sử tiền tệ và ổn định",
      "topic": "monetarism",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1976/summary/",
      "relatedTopics": [
        "monetarism",
        "permanent-income",
        "quantity-money"
      ]
    },
    {
      "year": 1977,
      "authors": "Bertil Ohlin; James E. Meade",
      "title": "Theory of international trade and international capital movements|Lý thuyết thương mại quốc tế và lưu chuyển vốn quốc tế",
      "topic": "heckscher-ohlin",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1977/summary/",
      "relatedTopics": [
        "heckscher-ohlin",
        "comparative",
        "stolper-samuelson",
        "cip"
      ]
    },
    {
      "year": 1978,
      "authors": "Herbert A. Simon",
      "title": "Decision-making within economic organizations|Ra quyết định trong tổ chức kinh tế",
      "topic": "bounded-rationality",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1978/summary/",
      "relatedTopics": [
        "bounded-rationality",
        "firm-theory"
      ]
    },
    {
      "year": 1979,
      "authors": "Theodore W. Schultz; Sir Arthur Lewis",
      "title": "Economic development with particular attention to developing countries|Phát triển kinh tế, đặc biệt các nước đang phát triển",
      "topic": "lewis",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1979/summary/",
      "relatedTopics": [
        "lewis",
        "human-capital"
      ]
    },
    {
      "year": 1980,
      "authors": "Lawrence R. Klein",
      "title": "Econometric models of economic fluctuations and policies|Mô hình kinh tế lượng về biến động và chính sách kinh tế",
      "topic": "structural-macro",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1980/summary/",
      "relatedTopics": [
        "structural-macro",
        "frisch-tinbergen"
      ]
    },
    {
      "year": 1981,
      "authors": "James Tobin",
      "title": "Financial markets and economic activity|Thị trường tài chính và hoạt động kinh tế",
      "topic": "tobin-q",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1981/summary/",
      "relatedTopics": [
        "tobin-q",
        "portfolio",
        "liquidity-preference"
      ]
    },
    {
      "year": 1982,
      "authors": "George J. Stigler",
      "title": "Industrial structure, market functioning, and public regulation|Cấu trúc ngành, vận hành thị trường và điều tiết công",
      "topic": "regulatory-capture",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1982/summary/",
      "relatedTopics": [
        "regulatory-capture",
        "market-power-regulation",
        "monopoly"
      ]
    },
    {
      "year": 1983,
      "authors": "Gérard Debreu",
      "title": "Rigorous formulation of general equilibrium|Xây dựng chặt chẽ lý thuyết cân bằng tổng thể",
      "topic": "general-equilibrium",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1983/summary/",
      "relatedTopics": [
        "general-equilibrium",
        "welfare"
      ]
    },
    {
      "year": 1984,
      "authors": "Richard Stone",
      "title": "Development of national accounting systems|Phát triển hệ thống tài khoản quốc gia",
      "topic": "national-accounts",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1984/summary/",
      "relatedTopics": [
        "national-accounts",
        "input-output"
      ]
    },
    {
      "year": 1985,
      "authors": "Franco Modigliani",
      "title": "Saving and financial markets|Tiết kiệm và thị trường tài chính",
      "topic": "life-cycle",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1985/summary/",
      "relatedTopics": [
        "life-cycle",
        "modigliani-miller"
      ]
    },
    {
      "year": 1986,
      "authors": "James M. Buchanan Jr.",
      "title": "Contractual and constitutional foundations of economic and political decision-making|Nền tảng hợp đồng và hiến định của quyết định kinh tế và chính trị",
      "topic": "public-choice",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1986/summary/",
      "relatedTopics": [
        "public-choice",
        "collective-action",
        "rent-seeking"
      ]
    },
    {
      "year": 1987,
      "authors": "Robert Solow",
      "title": "Economic growth theory|Lý thuyết tăng trưởng",
      "topic": "solow",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1987/summary/",
      "relatedTopics": [
        "solow",
        "endogenous-growth"
      ]
    },
    {
      "year": 1988,
      "authors": "Maurice Allais",
      "title": "Theory of markets and efficient resource use|Lý thuyết thị trường và sử dụng nguồn lực hiệu quả",
      "topic": "allais-paradox",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1988/summary/",
      "relatedTopics": [
        "allais-paradox",
        "general-equilibrium",
        "welfare",
        "prospect"
      ]
    },
    {
      "year": 1989,
      "authors": "Trygve Haavelmo",
      "title": "Probability foundations of econometrics and simultaneous economic structures|Nền tảng xác suất kinh tế lượng và cấu trúc kinh tế đồng thời",
      "topic": "probability-econometrics",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1989/summary/",
      "relatedTopics": [
        "probability-econometrics",
        "instrumental-variables",
        "structural-macro"
      ]
    },
    {
      "year": 1990,
      "authors": "Harry Markowitz; Merton Miller; William Sharpe",
      "title": "Financial economics|Kinh tế tài chính",
      "topic": "portfolio",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1990/summary/",
      "relatedTopics": [
        "portfolio",
        "efficient-frontier",
        "capm",
        "modigliani-miller"
      ]
    },
    {
      "year": 1991,
      "authors": "Ronald Coase",
      "title": "Transaction costs and property rights|Chi phí giao dịch và quyền sở hữu",
      "topic": "coase",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1991/summary/",
      "relatedTopics": [
        "coase",
        "coase-theorem",
        "property-rights"
      ]
    },
    {
      "year": 1992,
      "authors": "Gary S. Becker",
      "title": "Economic analysis of human behavior and interaction beyond markets|Phân tích kinh tế hành vi và tương tác con người ngoài thị trường",
      "topic": "labor-discrimination",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1992/summary/",
      "relatedTopics": [
        "labor-discrimination",
        "human-capital",
        "labor-supply"
      ]
    },
    {
      "year": 1993,
      "authors": "Robert W. Fogel; Douglass C. North",
      "title": "Economic history using economic theory and quantitative methods|Lịch sử kinh tế sử dụng lý thuyết và phương pháp định lượng",
      "topic": "north-institutions",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1993/summary/",
      "relatedTopics": [
        "north-institutions",
        "institutions-development",
        "path-dependence",
        "cliometrics"
      ]
    },
    {
      "year": 1994,
      "authors": "John Nash; John Harsanyi; Reinhard Selten",
      "title": "Non-cooperative game theory|Lý thuyết trò chơi không hợp tác",
      "topic": "nash",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1994/summary/",
      "relatedTopics": [
        "nash",
        "bayesian-games",
        "subgame-perfect"
      ]
    },
    {
      "year": 1995,
      "authors": "Robert E. Lucas Jr.",
      "title": "Rational expectations and macroeconomic policy analysis|Kỳ vọng hợp lý và phân tích chính sách vĩ mô",
      "topic": "new-classical",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1995/summary/",
      "relatedTopics": [
        "new-classical",
        "rational-expectations",
        "lucas-critique"
      ]
    },
    {
      "year": 1996,
      "authors": "James A. Mirrlees; William Vickrey",
      "title": "Economic theory of incentives under asymmetric information|Lý thuyết động lực kinh tế dưới thông tin bất cân xứng",
      "topic": "incentive-compatibility",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1996/summary/",
      "relatedTopics": [
        "incentive-compatibility",
        "auction-theory",
        "mechanism-design"
      ]
    },
    {
      "year": 1997,
      "authors": "Robert C. Merton; Myron S. Scholes",
      "title": "A new method to determine the value of derivatives|Phương pháp mới xác định giá trị công cụ phái sinh",
      "topic": "bsm",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1997/summary/",
      "relatedTopics": [
        "bsm",
        "merton-credit"
      ]
    },
    {
      "year": 1998,
      "authors": "Amartya Sen",
      "title": "Contributions to welfare economics|Đóng góp cho kinh tế học phúc lợi",
      "topic": "capability-approach",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1998/summary/",
      "relatedTopics": [
        "capability-approach",
        "welfare",
        "consumption-poverty"
      ]
    },
    {
      "year": 1999,
      "authors": "Robert A. Mundell",
      "title": "Monetary and fiscal policy under different exchange rate regimes and optimum currency areas|Chính sách tiền tệ và tài khóa dưới các chế độ tỷ giá và khu vực tiền tệ tối ưu",
      "topic": "mundell-fleming",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/1999/summary/",
      "relatedTopics": [
        "mundell-fleming",
        "optimal-currency-area",
        "trilemma"
      ]
    },
    {
      "year": 2000,
      "authors": "James J. Heckman; Daniel L. McFadden",
      "title": "Methods for selective samples and discrete choice|Phương pháp phân tích mẫu chọn lọc và lựa chọn rời rạc",
      "topic": "heckman-selection",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2000/summary/",
      "relatedTopics": [
        "heckman-selection",
        "discrete-choice"
      ]
    },
    {
      "year": 2001,
      "authors": "George Akerlof; Michael Spence; Joseph Stiglitz",
      "title": "Markets with asymmetric information|Thị trường bất cân xứng thông tin",
      "topic": "lemons",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2001/summary/",
      "relatedTopics": [
        "lemons",
        "signaling",
        "credit-rationing",
        "screening",
        "asymmetric-information"
      ]
    },
    {
      "year": 2002,
      "authors": "Daniel Kahneman; Vernon Smith",
      "title": "Psychological insights and experimental economics|Tâm lý học và kinh tế thực nghiệm",
      "topic": "prospect",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2002/summary/",
      "relatedTopics": [
        "prospect",
        "framing",
        "loss-aversion",
        "experimental-economics"
      ]
    },
    {
      "year": 2003,
      "authors": "Robert F. Engle III; Clive W. J. Granger",
      "title": "Time-varying volatility and common trends in economic time series|Biến động thay đổi theo thời gian và xu hướng chung trong chuỗi kinh tế",
      "topic": "cointegration",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2003/summary/",
      "relatedTopics": [
        "cointegration",
        "arch-garch"
      ]
    },
    {
      "year": 2004,
      "authors": "Finn E. Kydland; Edward C. Prescott",
      "title": "Dynamic macroeconomics: time consistency and business-cycle forces|Kinh tế vĩ mô động: nhất quán theo thời gian và động lực chu kỳ",
      "topic": "rbc",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2004/summary/",
      "relatedTopics": [
        "rbc",
        "macro-stabilization"
      ]
    },
    {
      "year": 2005,
      "authors": "Robert J. Aumann; Thomas C. Schelling",
      "title": "Understanding conflict and cooperation through game theory|Hiểu xung đột và hợp tác qua lý thuyết trò chơi",
      "topic": "repeated-games",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2005/summary/",
      "relatedTopics": [
        "repeated-games",
        "nash-bargaining",
        "prisoners-dilemma",
        "focal-points"
      ]
    },
    {
      "year": 2006,
      "authors": "Edmund S. Phelps",
      "title": "Intertemporal tradeoffs in macroeconomic policy|Đánh đổi liên thời gian trong chính sách vĩ mô",
      "topic": "expectations-phillips",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2006/summary/",
      "relatedTopics": [
        "expectations-phillips",
        "phillips"
      ]
    },
    {
      "year": 2007,
      "authors": "Leonid Hurwicz; Eric S. Maskin; Roger B. Myerson",
      "title": "Foundations of mechanism design theory|Nền tảng lý thuyết thiết kế cơ chế",
      "topic": "mechanism-design",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2007/summary/",
      "relatedTopics": [
        "mechanism-design",
        "incentive-compatibility",
        "auction-theory"
      ]
    },
    {
      "year": 2008,
      "authors": "Paul Krugman",
      "title": "Analysis of trade patterns and location of economic activity|Phân tích mô hình thương mại và vị trí hoạt động kinh tế",
      "topic": "new-trade",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2008/summary/",
      "relatedTopics": [
        "new-trade",
        "economic-geography"
      ]
    },
    {
      "year": 2009,
      "authors": "Elinor Ostrom; Oliver Williamson",
      "title": "Economic governance|Quản trị kinh tế",
      "topic": "commons",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2009/summary/",
      "relatedTopics": [
        "commons",
        "coase",
        "collective-action"
      ]
    },
    {
      "year": 2010,
      "authors": "Peter A. Diamond; Dale T. Mortensen; Christopher A. Pissarides",
      "title": "Analysis of markets with search frictions|Phân tích thị trường có ma sát tìm kiếm",
      "topic": "labor-search",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2010/summary/",
      "relatedTopics": [
        "labor-search",
        "labor-monopsony"
      ]
    },
    {
      "year": 2011,
      "authors": "Thomas J. Sargent; Christopher A. Sims",
      "title": "Empirical cause and effect in macroeconomics|Nghiên cứu thực nghiệm nhân quả kinh tế vĩ mô",
      "topic": "var",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2011/summary/",
      "relatedTopics": [
        "var",
        "structural-macro",
        "rational-expectations"
      ]
    },
    {
      "year": 2012,
      "authors": "Alvin E. Roth; Lloyd S. Shapley",
      "title": "Stable allocations and the practice of market design|Phân bổ ổn định và thực hành thiết kế thị trường",
      "topic": "matching",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2012/summary/",
      "relatedTopics": [
        "matching",
        "mechanism-design"
      ]
    },
    {
      "year": 2013,
      "authors": "Eugene F. Fama; Lars Peter Hansen; Robert J. Shiller",
      "title": "Empirical analysis of asset prices|Phân tích thực nghiệm giá tài sản",
      "topic": "emh",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2013/summary/",
      "relatedTopics": [
        "emh",
        "gmm",
        "behavioral-pricing",
        "fama-french"
      ]
    },
    {
      "year": 2014,
      "authors": "Jean Tirole",
      "title": "Market power and regulation|Quyền lực thị trường và điều tiết",
      "topic": "market-power-regulation",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2014/summary/",
      "relatedTopics": [
        "market-power-regulation",
        "principal-agent",
        "regulatory-capture"
      ]
    },
    {
      "year": 2015,
      "authors": "Angus Deaton",
      "title": "Consumption, poverty and welfare|Tiêu dùng, nghèo đói và phúc lợi",
      "topic": "consumption-poverty",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2015/summary/",
      "relatedTopics": [
        "consumption-poverty",
        "consumer-choice",
        "poverty-trap"
      ]
    },
    {
      "year": 2016,
      "authors": "Oliver Hart; Bengt Holmström",
      "title": "Contributions to contract theory|Đóng góp vào lý thuyết hợp đồng",
      "topic": "contract-theory",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2016/summary/",
      "relatedTopics": [
        "contract-theory",
        "incomplete-contracts",
        "moral-hazard",
        "principal-agent"
      ]
    },
    {
      "year": 2017,
      "authors": "Richard H. Thaler",
      "title": "Contributions to behavioural economics|Đóng góp vào kinh tế học hành vi",
      "topic": "mental-accounting",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2017/summary/",
      "relatedTopics": [
        "mental-accounting",
        "nudge",
        "endowment-effect"
      ]
    },
    {
      "year": 2018,
      "authors": "William D. Nordhaus; Paul M. Romer",
      "title": "Climate change and technological innovation in long-run macroeconomic analysis|Biến đổi khí hậu và đổi mới công nghệ trong phân tích vĩ mô dài hạn",
      "topic": "endogenous-growth",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2018/summary/",
      "relatedTopics": [
        "endogenous-growth",
        "climate-iam",
        "carbon-tax"
      ]
    },
    {
      "year": 2019,
      "authors": "Abhijit Banerjee; Esther Duflo; Michael Kremer",
      "title": "Experimental approach to alleviating global poverty|Cách tiếp cận thực nghiệm nhằm giảm nghèo toàn cầu",
      "topic": "rct",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2019/summary/",
      "relatedTopics": [
        "rct",
        "poverty-trap",
        "consumption-poverty"
      ]
    },
    {
      "year": 2020,
      "authors": "Paul R. Milgrom; Robert B. Wilson",
      "title": "Improvements to auction theory and invention of auction formats|Cải tiến lý thuyết đấu giá và phát minh hình thức đấu giá",
      "topic": "auction-theory",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2020/summary/",
      "relatedTopics": [
        "auction-theory",
        "winners-curse",
        "mechanism-design"
      ]
    },
    {
      "year": 2021,
      "authors": "David Card; Joshua D. Angrist; Guido W. Imbens",
      "title": "Empirical labor economics and causal inference methodology|Kinh tế lao động thực nghiệm và phương pháp suy luận nhân quả",
      "topic": "instrumental-variables",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2021/summary/",
      "relatedTopics": [
        "instrumental-variables",
        "minimum-wage",
        "difference-in-differences"
      ]
    },
    {
      "year": 2022,
      "authors": "Ben Bernanke; Douglas Diamond; Philip Dybvig",
      "title": "Banks and financial crises|Ngân hàng và khủng hoảng tài chính",
      "topic": "bankrun",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2022/summary/",
      "relatedTopics": [
        "bankrun",
        "financial-intermediation",
        "financial-accelerator",
        "debt-deflation"
      ]
    },
    {
      "year": 2023,
      "authors": "Claudia Goldin",
      "title": "Understanding women's labor market outcomes|Hiểu kết quả thị trường lao động của phụ nữ",
      "topic": "gender-earnings-gap",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2023/summary/",
      "relatedTopics": [
        "gender-earnings-gap",
        "labor-supply",
        "heckman-selection"
      ]
    },
    {
      "year": 2024,
      "authors": "Daron Acemoglu; Simon Johnson; James A. Robinson",
      "title": "Institutions and prosperity|Thể chế và thịnh vượng",
      "topic": "institutions-development",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2024/summary/",
      "relatedTopics": [
        "institutions-development",
        "property-rights",
        "north-institutions"
      ]
    },
    {
      "year": 2025,
      "authors": "Joel Mokyr; Philippe Aghion; Peter Howitt",
      "title": "Innovation-driven growth|Tăng trưởng dựa trên đổi mới",
      "topic": "schumpeterian",
      "url": "https://www.nobelprize.org/prizes/economic-sciences/2025/summary/",
      "relatedTopics": [
        "schumpeterian",
        "creative-destruction",
        "aghion-howitt",
        "endogenous-growth"
      ]
    },
    {
      "year": 2026,
      "authors": "Robert E. Hall; Michael Woodford",
      "title": "Microeconomic foundations of macroeconomic stabilisation|Nền tảng vi mô của ổn định kinh tế vĩ mô",
      "topic": "nk-dsge",
      "url": "https://www.kva.se/en/news/the-prize-in-economic-sciences-2026/",
      "relatedTopics": [
        "nk-dsge",
        "macro-stabilization",
        "new-keynesian",
        "taylor-rule"
      ]
    }
  ],
  "portraits": [
    {
      "id": "adam-smith",
      "name": "Adam Smith",
      "file": "AdamSmith.jpg",
      "credit": "After James Tassie (1787); later engraving, artist uncertain",
      "license": "Public domain / PDM",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "aliases": [
        "Adam Smith"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:AdamSmith.jpg",
      "local": "research/portraits/adam-smith.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "833a893e53eb4ea6223c62fe276b5ff2aada455caa156c0c092629b26bfd219a"
    },
    {
      "id": "keynes",
      "name": "John Maynard Keynes",
      "file": "John Maynard Keynes.jpg",
      "credit": "IMF; existing Commons crop",
      "license": "Public domain (IMF release)",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "aliases": [
        "John Maynard Keynes"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:John_Maynard_Keynes.jpg",
      "local": "research/portraits/keynes.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "877bbcd9bce0b5610d6378fae7f43db2025c39e9910c2744157cb0b411f0878a"
    },
    {
      "id": "friedman",
      "name": "Milton Friedman",
      "file": "Portrait of Milton Friedman.jpg",
      "credit": "The Friedman Foundation for Educational Choice",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "aliases": [
        "Milton Friedman"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Portrait_of_Milton_Friedman.jpg",
      "local": "research/portraits/friedman.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "272961acd142522f1eba0787dc2155f97ef1b6e4f61ecf513fad7c40b8793dc8"
    },
    {
      "id": "kahneman",
      "name": "Daniel Kahneman",
      "file": "Daniel Kahneman close-up (cropped).jpg",
      "credit": "nrkbeta.no; existing Commons crop by JB Hoang Tam 2",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "aliases": [
        "Daniel Kahneman"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Daniel_Kahneman_close-up_(cropped).jpg",
      "local": "research/portraits/kahneman.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "15f74bbabc0f1a49e32a44ea81ab1aacdbce618306058614e069e57c44a1c837"
    },
    {
      "id": "samuelson",
      "name": "Paul A. Samuelson",
      "file": "Paul Samuelson.jpg",
      "credit": "Innovation & Business Architectures, Inc.; JPG derivative by Bender235",
      "license": "CC BY 1.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/1.0/",
      "aliases": [
        "Paul Samuelson",
        "Paul A. Samuelson"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Paul_Samuelson.jpg",
      "local": "research/portraits/samuelson.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "c9b8c524ff2bc162473351a8f7f89c2d8b7fa5a7a61de44a59c499eba7926760"
    },
    {
      "id": "sen",
      "name": "Amartya Sen",
      "file": "Amartya Sen NIH.jpg",
      "credit": "NIH (per source caption)",
      "license": "Public domain (US government work)",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "aliases": [
        "Amartya Sen"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Amartya_Sen_NIH.jpg",
      "local": "research/portraits/sen.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "eb9fa4babc7da02faa33849909ea3f26a7a343d20491931a66dedebcbb36dd97"
    },
    {
      "id": "ostrom",
      "name": "Elinor Ostrom",
      "file": "Elinor Ostrom close-up (cropped).jpg",
      "credit": "© Holger Motzkau 2010, Wikipedia/Wikimedia Commons; existing Commons crop",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "aliases": [
        "Elinor Ostrom"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Elinor_Ostrom_close-up_(cropped).jpg",
      "local": "research/portraits/ostrom.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "686ed7150b5015cb1039472df6446a297f81047c77f05d4e92e856519edb9b38"
    },
    {
      "id": "stiglitz",
      "name": "Joseph E. Stiglitz",
      "file": "Joseph E. Stiglitz - cropped.jpg",
      "credit": "Government of Thailand; crop/filter by Lawrencekhoo",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "aliases": [
        "Joseph Stiglitz",
        "Joseph E. Stiglitz"
      ],
      "source": "https://commons.wikimedia.org/wiki/File:Joseph_E._Stiglitz_-_cropped.jpg",
      "local": "research/portraits/stiglitz.jpg",
      "changes": "Resized and re-encoded for web; no new crop",
      "checked": "2026-12-04",
      "status": "local",
      "sha256": "bb3731409b9c4cf98bcbcf0a36aa870dbf193641b84e9e3dbda54e45afc944e7"
    }
  ],
  "sourceAudit": {
    "date": "2026-12-04",
    "total": 432,
    "reachable": 310,
    "restricted": 121,
    "network": 1,
    "notFound": 0,
    "report": "https://github.com/Johnson4208/CFA-Learning-Hub/actions/runs/47150220880/artifacts/15749030214"
  },
  "crossTheory": [
    {
      "a": "keynes",
      "b": "new-classical",
      "title": "Demand stabilization versus expectations|Ổn định tổng cầu và kỳ vọng",
      "mechanism": "With idle resources and sticky prices, higher spending can raise real output. In a flexible-price rational-expectations benchmark, anticipated nominal expansion need not have the same real effect. The conflict concerns adjustment and information, not whether accounting identities hold.|Khi nguồn lực nhàn rỗi và giá cứng, tăng chi tiêu có thể nâng sản lượng thực. Trong chuẩn giá linh hoạt và kỳ vọng hợp lý, mở rộng danh nghĩa được dự đoán trước không nhất thiết có cùng tác động thực. Khác biệt nằm ở điều chỉnh và thông tin, không phải đồng nhất thức kế toán.",
      "diagnostic": "Compare responses to anticipated versus unexpected policy, wage rigidity and spare capacity; avoid treating either result as universal.|So phản ứng với chính sách dự kiến và bất ngờ, độ cứng tiền lương và công suất dư; không coi kết quả nào là phổ quát."
    },
    {
      "a": "monetarism",
      "b": "keynes",
      "title": "Money, demand and the horizon|Tiền, tổng cầu và kỳ hạn",
      "mechanism": "Monetarism emphasizes nominal spending and monetary stability; Keynesian mechanisms emphasize demand shortfalls and liquidity conditions. Both can allow short-run real effects of money, while sustained inflation requires a nominal explanation.|Trọng tiền nhấn mạnh chi tiêu danh nghĩa và ổn định tiền tệ; Keynes nhấn mạnh thiếu hụt cầu và thanh khoản. Cả hai có thể thừa nhận tác động thực ngắn hạn của tiền, còn lạm phát kéo dài cần giải thích danh nghĩa.",
      "diagnostic": "Inspect money demand, velocity, interest-rate constraints and the time horizon before inferring a policy multiplier.|Xem cầu tiền, tốc độ lưu thông, ràng buộc lãi suất và kỳ hạn trước khi suy ra số nhân chính sách."
    },
    {
      "a": "rbc",
      "b": "nk-dsge",
      "title": "Productivity shocks versus nominal rigidities|Cú sốc năng suất và độ cứng danh nghĩa",
      "mechanism": "RBC explains fluctuations using real shocks and optimizing decisions in a flexible-price benchmark. New Keynesian DSGE adds nominal rigidities and imperfect competition, allowing demand and monetary shocks to affect real activity. The models share dynamic optimization but differ in transmission.|RBC giải thích dao động bằng cú sốc thực và quyết định tối ưu trong chuẩn giá linh hoạt. DSGE Keynes mới thêm độ cứng danh nghĩa và cạnh tranh không hoàn hảo, cho cú sốc cầu và tiền tệ tác động hoạt động thực. Hai mô hình cùng tối ưu động nhưng khác truyền dẫn.",
      "diagnostic": "Use identified technology and monetary shocks, inflation dynamics and labor-market responses to assess which mechanism matters; neither model identifies shocks by itself.|Dùng cú sốc công nghệ và tiền tệ được nhận dạng, động lực lạm phát và phản ứng lao động để đánh giá cơ chế; riêng mô hình không tự nhận dạng cú sốc."
    },
    {
      "a": "multiplier",
      "b": "ricardian-equivalence",
      "title": "Fiscal stimulus and financing|Kích thích tài khóa và tài trợ",
      "mechanism": "A fixed-price expenditure multiplier predicts output responses to autonomous spending. Ricardian equivalence concerns debt versus tax financing for a given spending path under restrictive assumptions; it does not imply all government purchases have zero effect.|Số nhân chi tiêu giá cố định dự báo sản lượng phản ứng với chi tiêu tự định. Tương đương Ricardo nói về tài trợ nợ so với thuế cho cùng đường chi tiêu dưới giả định chặt; không hàm ý mọi mua sắm chính phủ vô tác dụng.",
      "diagnostic": "Distinguish transfers from purchases, debt financing from spending changes, and liquidity-constrained households from unconstrained households.|Phân biệt chuyển giao với mua sắm, tài trợ nợ với đổi chi tiêu, và hộ bị hạn chế thanh khoản với hộ không bị hạn chế."
    },
    {
      "a": "phillips",
      "b": "expectations-phillips",
      "title": "Inflation and unemployment trade-off|Đánh đổi lạm phát và thất nghiệp",
      "mechanism": "A reduced-form Phillips curve can show an empirical short-run trade-off. The expectations-augmented model shifts that relationship as expected inflation changes; under its natural-rate assumptions, there is no permanent exploitable trade-off.|Đường Phillips dạng rút gọn có thể cho đánh đổi thực nghiệm ngắn hạn. Mô hình bổ sung kỳ vọng dịch quan hệ khi lạm phát kỳ vọng đổi; dưới giả định tỷ lệ tự nhiên, không có đánh đổi vĩnh viễn khai thác được.",
      "diagnostic": "Compare wage versus price inflation, supply shocks, expectation measures and the sample regime; do not extrapolate a fitted slope indefinitely.|So lạm phát lương và giá, cú sốc cung, thước đo kỳ vọng và chế độ mẫu; không ngoại suy độ dốc ước lượng vô hạn."
    },
    {
      "a": "solow",
      "b": "endogenous-growth",
      "title": "Level versus sustained growth|Mức sản lượng và tăng trưởng bền vững",
      "mechanism": "Solow with diminishing capital returns and exogenous technical progress distinguishes transitional level effects from long-run productivity growth. Endogenous growth models can make knowledge creation or human capital accumulation respond to incentives and policy.|Solow với lợi suất vốn giảm dần và tiến bộ kỹ thuật ngoại sinh phân biệt tác động mức trong chuyển tiếp với tăng năng suất dài hạn. Mô hình tăng trưởng nội sinh có thể cho tạo tri thức hay tích lũy vốn người phản ứng với động lực và chính sách.",
      "diagnostic": "Separate capital deepening, labor-force growth and total factor productivity; evidence of temporary faster growth does not establish a permanent growth-rate effect.|Tách tăng vốn trên lao động, tăng lực lượng lao động và năng suất nhân tố tổng hợp; tăng trưởng nhanh tạm thời không chứng minh tác động dài hạn lên tốc độ."
    },
    {
      "a": "solow",
      "b": "harrod-domar",
      "title": "Substitution and capital requirements|Thay thế và nhu cầu vốn",
      "mechanism": "Harrod–Domar planning arithmetic uses a fixed capital-output ratio, whereas Solow permits capital-labor substitution and diminishing returns. The former can approximate capacity needs, but the latter explains why indefinitely raising investment need not sustain proportional growth.|Số học kế hoạch Harrod–Domar dùng tỷ lệ vốn–sản lượng cố định, còn Solow cho thay thế vốn–lao động và lợi suất giảm dần. Mô hình trước có thể xấp xỉ nhu cầu công suất; mô hình sau giải thích vì sao tăng đầu tư mãi không duy trì tăng trưởng tỷ lệ thuận.",
      "diagnostic": "Check capacity utilization, capital productivity and horizon before applying an incremental capital-output ratio.|Kiểm tra sử dụng công suất, năng suất vốn và kỳ hạn trước khi áp tỷ lệ vốn–sản lượng tăng thêm."
    },
    {
      "a": "perfect-competition",
      "b": "monopoly",
      "title": "Market structure and welfare|Cấu trúc thị trường và phúc lợi",
      "mechanism": "Price-taking firms equate price and marginal cost at an interior optimum; a single-price monopolist equates marginal revenue and marginal cost instead. A markup can create allocative loss relative to the competitive benchmark, but fixed costs and innovation can complicate total welfare comparisons.|Hãng chấp nhận giá đặt giá bằng chi phí cận biên tại nghiệm nội; hãng độc quyền một giá đặt doanh thu cận biên bằng chi phí cận biên. Markup có thể tạo tổn thất phân bổ so chuẩn cạnh tranh, nhưng chi phí cố định và đổi mới làm so phúc lợi tổng phức tạp.",
      "diagnostic": "Assess entry, demand elasticity, marginal versus average cost and product quality before interpreting observed markups.|Đánh giá gia nhập, co giãn cầu, chi phí cận biên so bình quân và chất lượng sản phẩm trước khi diễn giải markup."
    },
    {
      "a": "cournot",
      "b": "bertrand",
      "title": "Quantity versus price competition|Cạnh tranh sản lượng và giá",
      "mechanism": "Cournot firms choose quantities; Bertrand firms choose prices. With homogeneous goods, identical constant marginal cost and sufficient capacity, the Bertrand benchmark gives price at marginal cost even with two firms; Cournot generally permits positive markups.|Hãng Cournot chọn sản lượng; hãng Bertrand chọn giá. Với hàng đồng nhất, chi phí cận biên cố định giống nhau và đủ công suất, chuẩn Bertrand cho giá bằng chi phí cận biên ngay cả hai hãng; Cournot thường cho markup dương.",
      "diagnostic": "Observe the strategic decision variable, capacity commitments, product differentiation and timing rather than inferring conduct from firm count.|Quan sát biến quyết định chiến lược, cam kết công suất, khác biệt sản phẩm và thời điểm thay vì suy hành vi từ số hãng."
    },
    {
      "a": "pigou",
      "b": "coase-theorem",
      "title": "Externality taxation versus bargaining|Thuế ngoại tác và thương lượng",
      "mechanism": "Pigouvian taxation can align private incentives with marginal external harm. Coasean bargaining can achieve efficient allocation under well-defined rights and sufficiently frictionless bargaining, but distribution depends on rights; costly negotiation and many affected parties limit the benchmark.|Thuế Pigou có thể đồng bộ động lực riêng với thiệt hại ngoại tác cận biên. Thương lượng Coase có thể đạt phân bổ hiệu quả khi quyền rõ và thương lượng đủ ít ma sát, nhưng phân phối phụ thuộc quyền; đàm phán tốn kém và nhiều bên hạn chế chuẩn.",
      "diagnostic": "Compare measurability of damages, transaction costs, enforcement and distributional consequences before choosing an instrument.|So khả năng đo thiệt hại, chi phí giao dịch, thực thi và hệ quả phân phối trước khi chọn công cụ."
    },
    {
      "a": "carbon-tax",
      "b": "cap-and-trade",
      "title": "Price certainty versus emissions certainty|Chắc chắn giá và lượng phát thải",
      "mechanism": "A fixed tax specifies the marginal emissions price while emissions respond; a binding cap fixes covered aggregate quantity while permit prices respond. With certainty and equivalent coverage both can yield the same allocation, but uncertain abatement costs and price controls change outcomes.|Thuế cố định xác định giá phát thải cận biên còn lượng phản ứng; hạn ngạch ràng buộc cố định tổng lượng thuộc phạm vi còn giá giấy phép phản ứng. Với chắc chắn và phạm vi tương đương, cả hai có thể cho cùng phân bổ, nhưng bất định chi phí giảm thải và kiểm soát giá đổi kết quả.",
      "diagnostic": "Examine monitoring, enforcement, banking rules, allowance allocation and slopes of marginal damages and abatement costs.|Xem giám sát, thực thi, quy tắc tích trữ, phân bổ giấy phép và độ dốc thiệt hại cận biên cùng chi phí giảm thải."
    },
    {
      "a": "comparative",
      "b": "new-trade",
      "title": "Relative costs versus increasing returns|Chi phí tương đối và lợi suất tăng",
      "mechanism": "Ricardian comparative advantage emphasizes relative productivity differences. New trade theory can generate intra-industry trade even between similar economies through scale economies and differentiated varieties; the channels can coexist.|Lợi thế so sánh Ricardo nhấn mạnh khác biệt năng suất tương đối. Lý thuyết thương mại mới có thể tạo thương mại nội ngành ngay giữa nền kinh tế giống nhau nhờ kinh tế quy mô và chủng loại khác biệt; các kênh có thể cùng tồn tại.",
      "diagnostic": "Inspect sectoral productivity, trade within industries, market size and firm scale rather than interpreting all trade as cost differences.|Xem năng suất theo ngành, thương mại nội ngành, quy mô thị trường và hãng thay vì diễn giải mọi thương mại là chênh chi phí."
    },
    {
      "a": "cip",
      "b": "uip",
      "title": "Hedged parity versus expected returns|Ngang giá phòng hộ và lợi suất kỳ vọng",
      "mechanism": "CIP uses a contracted forward rate to compare matched hedged payoffs. UIP uses expected future spot rates and restrictive risk-premium assumptions; an uncovered currency position remains exposed to exchange-rate risk.|CIP dùng tỷ giá kỳ hạn đã ký để so khoản thu phòng hộ tương ứng. UIP dùng tỷ giá giao ngay tương lai kỳ vọng và giả định chặt về phần bù rủi ro; vị thế không phòng hộ vẫn chịu rủi ro tỷ giá.",
      "diagnostic": "Match currency quotation, maturity and funding terms; use forward quotes for CIP and expectations or risk-premium estimates for UIP.|Khớp quy ước tỷ giá, kỳ hạn và điều kiện vốn; dùng báo giá kỳ hạn cho CIP và kỳ vọng hay ước lượng phần bù cho UIP."
    },
    {
      "a": "capm",
      "b": "fama-french",
      "title": "Single factor versus multiple exposures|Một nhân tố và nhiều phơi nhiễm",
      "mechanism": "CAPM prices market covariance in its equilibrium benchmark. Fama–French adds size and value factors to explain return patterns; better fit alone does not determine whether premiums reflect risk or mispricing.|CAPM định giá hiệp phương sai thị trường trong chuẩn cân bằng. Fama–French thêm nhân tố quy mô và giá trị để giải thích mẫu lợi suất; riêng độ khớp tốt hơn không xác định phần bù do rủi ro hay định giá sai.",
      "diagnostic": "Compare out-of-sample errors with aligned factor definitions, test alpha jointly, and account for estimation and trading costs.|So sai số ngoài mẫu với định nghĩa nhân tố đồng nhất, kiểm định alpha đồng thời và tính chi phí ước lượng, giao dịch."
    },
    {
      "a": "emh",
      "b": "behavioral-pricing",
      "title": "Information efficiency versus behavioral mechanisms|Hiệu quả thông tin và cơ chế hành vi",
      "mechanism": "EMH links prices to an information set and a return benchmark; behavioral pricing allows biased beliefs or preferences and limits to arbitrage. Abnormal returns alone are a joint test of efficiency and the benchmark, not definitive rejection of one theory.|EMH liên hệ giá với tập thông tin và chuẩn lợi suất; định giá hành vi cho phép niềm tin hay sở thích thiên lệch và giới hạn arbitrage. Riêng lợi suất bất thường là kiểm định đồng thời hiệu quả và chuẩn, không bác bỏ dứt khoát một lý thuyết.",
      "diagnostic": "Require a pre-specified benchmark, out-of-sample replication, trading-cost adjustment and evidence of the proposed behavioral channel.|Cần chuẩn xác định trước, lặp lại ngoài mẫu, điều chỉnh chi phí giao dịch và bằng chứng kênh hành vi đề xuất."
    },
    {
      "a": "modigliani-miller",
      "b": "tradeoff",
      "title": "Irrelevance benchmark versus optimal leverage|Chuẩn bất liên quan và đòn bẩy tối ưu",
      "mechanism": "MM isolates financing irrelevance without frictions, then allows a corporate tax shield under a special debt policy. Trade-off theory adds expected distress costs, so marginal benefits and costs can generate an interior leverage target.|MM cô lập tính bất liên quan của tài trợ khi không ma sát, rồi cho lá chắn thuế doanh nghiệp dưới chính sách nợ đặc biệt. Lý thuyết đánh đổi thêm chi phí kiệt quệ kỳ vọng, nên lợi ích và chi phí cận biên có thể tạo mục tiêu đòn bẩy nội.",
      "diagnostic": "Measure debt policy, usable tax shields, cash-flow risk and distress exposure; do not infer optimal debt from the tax-only MM expression.|Đo chính sách nợ, lá chắn thuế sử dụng được, rủi ro dòng tiền và kiệt quệ; không suy nợ tối ưu từ biểu thức MM chỉ thuế."
    },
    {
      "a": "tradeoff",
      "b": "pecking-order",
      "title": "Target leverage versus financing hierarchy|Đòn bẩy mục tiêu và thứ tự tài trợ",
      "mechanism": "Trade-off theory emphasizes balancing financing benefits and costs. Pecking order emphasizes information asymmetry and a preference for internal funds, then debt, then equity in its stylized form. A firm can exhibit both mechanisms.|Lý thuyết đánh đổi nhấn mạnh cân bằng lợi ích và chi phí tài trợ. Trật tự phân hạng nhấn mạnh bất cân xứng thông tin và ưu tiên vốn nội bộ, rồi nợ, rồi cổ phần trong dạng giản lược. Một hãng có thể có cả hai cơ chế.",
      "diagnostic": "Examine adjustment after leverage shocks versus responses to financing deficits, while controlling for profitability, collateral and investment opportunities.|Xem điều chỉnh sau cú sốc đòn bẩy so phản ứng với thiếu hụt tài trợ, đồng thời kiểm soát lợi nhuận, tài sản bảo đảm và cơ hội đầu tư."
    },
    {
      "a": "allais-paradox",
      "b": "prospect",
      "title": "Expected utility versus reference dependence|Lợi ích kỳ vọng và phụ thuộc tham chiếu",
      "mechanism": "The Allais paradox challenges the independence axiom of expected utility in observed choices. Prospect theory offers a descriptive alternative with reference-dependent value and nonlinear decision weights; one violation does not identify all of its parameters.|Nghịch lý Allais thách thức tiên đề độc lập của lợi ích kỳ vọng trong lựa chọn quan sát. Lý thuyết triển vọng đưa ra thay thế mô tả với giá trị phụ thuộc tham chiếu và trọng số quyết định phi tuyến; một vi phạm không nhận dạng mọi tham số.",
      "diagnostic": "Use multiple controlled lotteries and vary reference frames; distinguish curvature, weighting and loss aversion.|Dùng nhiều xổ số kiểm soát và thay khung tham chiếu; phân biệt độ cong, trọng số và ác cảm mất mát."
    },
    {
      "a": "adverse-selection",
      "b": "moral-hazard",
      "title": "Hidden type versus hidden action|Loại ẩn và hành động ẩn",
      "mechanism": "Adverse selection arises when private characteristics affect participation or contract choice. Moral hazard concerns unobserved or imperfectly monitored actions influenced by contract terms. Both can produce high observed claims, but imply different interventions.|Lựa chọn bất lợi phát sinh khi đặc điểm riêng ảnh hưởng tham gia hay chọn hợp đồng. Rủi ro đạo đức nói về hành động không quan sát hoặc giám sát không hoàn hảo bị điều khoản hợp đồng tác động. Cả hai có thể tạo bồi thường cao nhưng hàm ý can thiệp khác.",
      "diagnostic": "Separate pre-contract selection from post-contract behavioral changes using credible variation in enrollment or incentives.|Tách lựa chọn trước hợp đồng khỏi đổi hành vi sau hợp đồng bằng biến thiên đáng tin về tham gia hay động lực."
    },
    {
      "a": "ols",
      "b": "instrumental-variables",
      "title": "Conditional association versus instrument-based identification|Liên hệ có điều kiện và nhận dạng bằng công cụ",
      "mechanism": "OLS can identify a causal coefficient under appropriate conditional exogeneity. IV replaces that requirement with instrument relevance and valid exclusion/independence assumptions; with heterogeneous effects, binary IV may identify a local effect rather than a population average.|OLS có thể nhận dạng hệ số nhân quả dưới ngoại sinh có điều kiện phù hợp. IV thay yêu cầu đó bằng tính liên quan và giả định loại trừ/độc lập hợp lệ; khi tác động khác nhau, IV nhị phân có thể nhận dạng tác động cục bộ thay vì trung bình dân số.",
      "diagnostic": "Check the causal estimand, first stage, covariate balance and exclusion argument; do not choose IV solely because coefficients differ.|Kiểm tra đại lượng nhân quả, giai đoạn một, cân bằng biến kiểm soát và lập luận loại trừ; không chọn IV chỉ vì hệ số khác."
    },
    {
      "a": "difference-in-differences",
      "b": "regression-discontinuity",
      "title": "Time-based versus cutoff-based identification|Nhận dạng theo thời gian và ngưỡng",
      "mechanism": "DiD uses changes in treated and comparison outcomes under parallel counterfactual trends. RDD uses local discontinuity around an assignment threshold under continuity and no precise manipulation assumptions; they may estimate different populations and horizons.|DiD dùng thay đổi kết quả nhóm điều trị và đối chứng dưới xu hướng phản thực tế song song. RDD dùng gián đoạn cục bộ quanh ngưỡng phân bổ dưới giả định liên tục và không thao túng chính xác; chúng có thể ước lượng dân số và kỳ hạn khác nhau.",
      "diagnostic": "Choose based on the actual assignment process, inspect pre-trends or cutoff diagnostics, and report the target population.|Chọn theo quá trình phân bổ thực, xem xu hướng trước hoặc chẩn đoán ngưỡng và báo cáo dân số mục tiêu."
    },
    {
      "a": "labor-monopsony",
      "b": "minimum-wage",
      "title": "Why employment responses can differ|Vì sao phản ứng việc làm có thể khác",
      "mechanism": "In a competitive benchmark a binding wage floor above equilibrium reduces labor demanded. A monopsonist facing upward-sloping labor supply may increase employment when a moderate floor constrains its wage-setting power; a sufficiently high floor can still reduce employment.|Trong chuẩn cạnh tranh, sàn lương ràng buộc trên cân bằng giảm cầu lao động. Hãng độc quyền mua lao động đối diện cung dốc lên có thể tăng việc làm khi sàn vừa phải hạn chế quyền đặt lương; sàn đủ cao vẫn có thể giảm việc làm.",
      "diagnostic": "Measure employer concentration, worker mobility, hours and employment, and use credible policy variation rather than assuming one sign everywhere.|Đo tập trung chủ sử dụng, di động lao động, giờ và việc làm, dùng biến thiên chính sách đáng tin thay vì giả định một dấu ở mọi nơi."
    },
    {
      "a": "pareto",
      "b": "capability-approach",
      "title": "Efficiency versus substantive freedoms|Hiệu quả và tự do thực chất",
      "mechanism": "Pareto efficiency rules out feasible improvements that hurt nobody; it does not select a fair distribution. The capability approach evaluates substantive opportunities to achieve valued functionings, so equal resources or an efficient allocation can coexist with unequal freedoms.|Hiệu quả Pareto loại cải thiện khả thi không làm ai thiệt; không chọn phân phối công bằng. Tiếp cận năng lực đánh giá cơ hội thực chất đạt chức năng có giá trị, nên tài nguyên bằng nhau hay phân bổ hiệu quả có thể cùng tồn tại với tự do bất bình đẳng.",
      "diagnostic": "Report efficiency and distributional indicators separately, including barriers that affect conversion of resources into capabilities.|Báo cáo riêng chỉ tiêu hiệu quả và phân phối, gồm rào cản tác động chuyển tài nguyên thành năng lực."
    },
    {
      "a": "bankrun",
      "b": "minsky",
      "title": "Coordination failure versus accumulated fragility|Thất bại phối hợp và tích lũy mong manh",
      "mechanism": "Diamond–Dybvig emphasizes liquidity transformation and self-fulfilling withdrawals in a stylized bank. Minsky emphasizes evolving balance-sheet fragility through financing patterns during expansions. Fragility can amplify coordination failures but the mechanisms are not identical.|Diamond–Dybvig nhấn mạnh chuyển đổi thanh khoản và rút tiền tự hoàn thành trong ngân hàng giản lược. Minsky nhấn mạnh mong manh bảng cân đối tiến hóa qua tài trợ trong mở rộng. Mong manh có thể khuếch đại thất bại phối hợp nhưng hai cơ chế không đồng nhất.",
      "diagnostic": "Distinguish insolvency from liquidity pressure, inspect maturity mismatch and refinancing dependence, and assess deposit guarantees and lender-of-last-resort arrangements.|Phân biệt mất khả năng thanh toán với áp lực thanh khoản, xem lệch kỳ hạn và phụ thuộc tái tài trợ, đánh giá bảo hiểm tiền gửi và cho vay cuối cùng."
    }
  ],
  "realCases": [
    {
      "id": "depression",
      "title": "The Great Depression — debt, money and bank failures|Đại suy thoái — nợ, tiền và ngân hàng sụp đổ",
      "period": "1929–1933",
      "topics": [
        "debt-deflation",
        "bankrun",
        "monetarism",
        "keynes",
        "financial-accelerator"
      ],
      "facts": "Banking crises followed the 1929 crash and intensified through 1933; historical Federal Reserve accounts emphasize banking collapse, deflation and inadequate monetary response.|Khủng hoảng ngân hàng theo sau cú sụp đổ 1929 và nghiêm trọng hơn đến 1933; tổng quan lịch sử Fed nhấn mạnh hệ thống ngân hàng suy sụp, giảm phát và phản ứng tiền tệ chưa đủ.",
      "analysis": "Debt-deflation raises the real burden of fixed nominal debt as prices fall; bank runs and reduced lending amplify the contraction; Keynesian demand weakness explains further pressure on output. These mechanisms reinforce each other rather than identify a single cause.|Giảm phát nợ nâng gánh nợ thực khi giá giảm; rút tiền hàng loạt và giảm cho vay khuếch đại suy thoái; thiếu tổng cầu theo Keynes tạo áp lực thêm lên sản lượng. Các cơ chế củng cố nhau chứ không nhận dạng một nguyên nhân duy nhất.",
      "example": "Hypothetical: nominal debt 100 and price index 1.00 falling to 0.80 imply real debt 125, a 25% increase.|Giả định: nợ danh nghĩa 100 và chỉ số giá 1,00 giảm xuống 0,80 cho nợ thực 125, tăng 25%.",
      "question": "Why can debt repayment by many borrowers simultaneously deepen recession?|Vì sao nhiều người vay cùng trả nợ có thể làm suy thoái sâu hơn?",
      "answer": "Asset sales and spending cuts can depress prices and incomes, raising real leverage despite nominal repayment. Examine bank-level liquidity, prices and credit before attributing the entire episode to one mechanism.|Bán tài sản và cắt chi có thể làm giảm giá và thu nhập, nâng đòn bẩy thực dù trả nợ danh nghĩa. Xem thanh khoản từng ngân hàng, giá và tín dụng trước khi quy toàn bộ sự kiện cho một cơ chế.",
      "sourceTitle": "Federal Reserve History — The Great Depression",
      "url": "https://www.federalreservehistory.org/essays/great-depression"
    },
    {
      "id": "svb",
      "title": "Silicon Valley Bank — duration and funding fragility|Silicon Valley Bank — duration và mong manh nguồn vốn",
      "period": "2023",
      "topics": [
        "bankrun",
        "market-funding-liquidity",
        "term-structure",
        "financial-intermediation",
        "financial-accelerator"
      ],
      "facts": "The Federal Reserve's April 2023 review highlighted concentrated customers, reliance on uninsured deposits, interest-rate exposure and risk-management and supervisory shortcomings.|Báo cáo Fed tháng 4/2023 nhấn mạnh khách hàng tập trung, phụ thuộc tiền gửi không bảo hiểm, phơi nhiễm lãi suất và thiếu sót quản trị rủi ro, giám sát.",
      "analysis": "Rising yields reduce fixed-rate bond values; rapid withdrawals can turn valuation losses into realized losses through forced sales. The Diamond–Dybvig mechanism helps explain coordination pressure, while balance-sheet exposure explains underlying vulnerability.|Lợi suất tăng làm giảm giá trái phiếu lãi cố định; rút tiền nhanh có thể biến lỗ định giá thành lỗ thực qua bán bắt buộc. Diamond–Dybvig giúp giải thích áp lực phối hợp, còn phơi nhiễm bảng cân đối giải thích điểm yếu nền.",
      "example": "Hypothetical: modified duration 5 and yield rise of 2 percentage points imply approximately −10% bond price change before convexity. A portfolio of 100 would lose about 10 in market value.|Giả định: duration điều chỉnh 5 và lợi suất tăng 2 điểm phần trăm cho giá trái phiếu giảm xấp xỉ 10% trước convexity. Danh mục 100 mất khoảng 10 giá trị thị trường.",
      "question": "Why is a long-duration asset portfolio not automatically evidence of insolvency?|Vì sao danh mục tài sản duration dài không tự chứng minh mất khả năng thanh toán?",
      "answer": "Solvency depends on total asset and liability values; liquidity depends on timing, available cash and funding. Test withdrawals, hedges and capital jointly; the example is not SVB's actual balance sheet.|Khả năng thanh toán phụ thuộc tổng giá trị tài sản và nghĩa vụ; thanh khoản phụ thuộc thời điểm, tiền sẵn và nguồn vốn. Kiểm tra rút tiền, phòng hộ và vốn đồng thời; ví dụ không phải bảng cân đối thực của SVB.",
      "sourceTitle": "Federal Reserve — Review of SVB supervision and regulation",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20230428a.htm"
    },
    {
      "id": "asia1997",
      "title": "Asian financial crisis — the Thai baht|Khủng hoảng tài chính châu Á — đồng baht Thái",
      "period": "1997–1998",
      "topics": [
        "currency-crisis",
        "trilemma",
        "mundell-fleming",
        "cip",
        "debt-deflation"
      ],
      "facts": "Thailand abandoned its exchange-rate peg on 2 July 1997 after reserve pressure; the IMF's subsequent consultation describes a severe recession and adjustment program.|Thái Lan bỏ neo tỷ giá ngày 2/7/1997 sau áp lực dự trữ; tham vấn IMF sau đó mô tả suy thoái nghiêm trọng và chương trình điều chỉnh.",
      "analysis": "The trilemma explains constraints on independent policy under a peg and mobile capital. Depreciation can improve competitiveness over time, but unhedged foreign-currency debt raises domestic liabilities immediately; balance-sheet effects may dominate in the short run.|Bộ ba bất khả thi giải thích ràng buộc chính sách độc lập khi neo tỷ giá và vốn di động. Mất giá có thể cải thiện cạnh tranh theo thời gian, nhưng nợ ngoại tệ không phòng hộ nâng nghĩa vụ nội tệ ngay; hiệu ứng bảng cân đối có thể chi phối ngắn hạn.",
      "example": "Hypothetical: USD debt of 10 million at 25 baht per dollar equals 250 million baht; at 40 it equals 400 million, up 60%, before repayment or hedging.|Giả định: nợ 10 triệu USD tại 25 baht/USD bằng 250 triệu baht; tại 40 bằng 400 triệu, tăng 60%, trước trả nợ hay phòng hộ.",
      "question": "Why can a weaker currency coincide with a recession instead of an export boom?|Vì sao đồng tiền yếu có thể đi cùng suy thoái thay vì bùng nổ xuất khẩu?",
      "answer": "Debt mismatches, financing disruptions, imported input prices and slow export-volume adjustment can offset competitiveness gains. Compare gross and net currency exposure, not merely exports.|Lệch tiền tệ, gián đoạn tài trợ, giá đầu vào nhập và điều chỉnh lượng xuất chậm có thể bù mất lợi thế cạnh tranh. So phơi nhiễm tiền tệ gộp và ròng, không chỉ xuất khẩu.",
      "sourceTitle": "IMF — Article IV consultation with Thailand, crisis chronology",
      "url": "https://www.imf.org/en/news/articles/2015/09/28/04/53/pn0005"
    },
    {
      "id": "nj-wage",
      "title": "New Jersey minimum wage — competing labor models|Lương tối thiểu New Jersey — các mô hình lao động cạnh tranh",
      "period": "1992",
      "topics": [
        "minimum-wage",
        "labor-monopsony",
        "difference-in-differences",
        "labor-search"
      ],
      "facts": "New Jersey raised its hourly minimum from USD 4.25 to 5.05 on 1 April 1992. Card and Krueger compared fast-food employment with Pennsylvania; the result is specific to the study setting.|New Jersey nâng lương giờ tối thiểu từ 4,25 lên 5,05 USD ngày 1/4/1992. Card và Krueger so việc làm thức ăn nhanh với Pennsylvania; kết quả gắn với bối cảnh nghiên cứu.",
      "analysis": "Competitive labor demand predicts lower employment under a sufficiently binding floor; monopsony can permit an employment increase at moderate floors. DiD provides an empirical contrast, but only under credible counterfactual assumptions.|Cầu lao động cạnh tranh dự báo giảm việc làm khi sàn đủ ràng buộc; độc quyền mua có thể cho tăng việc làm ở sàn vừa phải. DiD tạo tương phản thực nghiệm, nhưng cần giả định phản thực đáng tin.",
      "example": "Historical wage change: (5.05/4.25−1)×100 ≈18.82%. Separate synthetic employment example: treatment 100→102, control 100→99, DiD=3 units.|Thay đổi lương lịch sử: (5,05/4,25−1)×100 ≈18,82%. Ví dụ việc làm giả lập riêng: điều trị 100→102, đối chứng 100→99, DiD=3 đơn vị.",
      "question": "Does a positive DiD estimate prove monopsony?|Ước lượng DiD dương có chứng minh độc quyền mua lao động không?",
      "answer": "No. It estimates a policy effect under assumptions, not uniquely the mechanism. Examine mobility, recruitment, hours, prices, confidence intervals and comparison-group validity.|Không. Nó ước lượng tác động chính sách dưới giả định, không xác định duy nhất cơ chế. Xem di động, tuyển dụng, giờ, giá, khoảng tin cậy và tính hợp lệ đối chứng.",
      "sourceTitle": "Card & Krueger — NBER Working Paper 4509",
      "url": "https://www.nber.org/papers/w4509"
    },
    {
      "id": "sweden-carbon",
      "title": "Sweden — carbon taxation and transport emissions|Thụy Điển — thuế carbon và phát thải vận tải",
      "period": "2019 study",
      "topics": [
        "carbon-tax",
        "pigou",
        "cap-and-trade",
        "elasticity"
      ],
      "facts": "Andersson's 2019 quasi-experimental study investigates Swedish carbon and value-added taxation of transport fuel and reports emissions reductions attributed to the policy in that setting.|Nghiên cứu bán thực nghiệm năm 2019 của Andersson xem thuế carbon và VAT nhiên liệu vận tải Thụy Điển, ghi nhận giảm phát thải quy cho chính sách trong bối cảnh đó.",
      "analysis": "A carbon tax raises the private marginal cost of emissions. Demand elasticity, technology substitution and pass-through govern the response. A cap-and-trade alternative targets covered quantity instead of setting a fixed tax price.|Thuế carbon nâng chi phí cận biên tư nhân của phát thải. Co giãn cầu, thay thế công nghệ và truyền dẫn giá quyết định phản ứng. Hạn ngạch giao dịch nhắm lượng thuộc phạm vi thay vì đặt giá thuế cố định.",
      "example": "Hypothetical: tax 50 per tonne, avoided emissions 100 tonnes and abatement cost 30 per tonne imply 5,000 avoided tax and 2,000 net private savings.|Giả định: thuế 50 mỗi tấn, tránh 100 tấn và chi phí giảm thải 30 mỗi tấn cho tránh thuế 5.000 và tiết kiệm tư nhân ròng 2.000.",
      "question": "Why is a lower territorial emissions estimate not enough to establish global welfare gains?|Vì sao ước lượng giảm phát thải lãnh thổ chưa đủ xác lập tăng phúc lợi toàn cầu?",
      "answer": "Assess leakage, marginal damages, compliance costs and distribution; identify the counterfactual and overlapping fuel policies. Private savings do not equal net social benefits.|Đánh giá rò rỉ, thiệt hại cận biên, chi phí tuân thủ và phân phối; nhận dạng phản thực và chính sách nhiên liệu chồng lấn. Tiết kiệm tư nhân không bằng lợi ích xã hội ròng.",
      "sourceTitle": "Andersson (2019) — Carbon Taxes and CO2 Emissions: Sweden as a Case Study",
      "url": "https://www.aeaweb.org/articles?id=10.1257%2Fpol.20170144"
    },
    {
      "id": "velocity2008",
      "title": "Post-crisis monetary expansion and velocity|Mở rộng tiền tệ và tốc độ lưu thông sau khủng hoảng",
      "period": "2008–2014",
      "topics": [
        "quantity-money",
        "monetarism",
        "liquidity-preference",
        "is-lm"
      ],
      "facts": "A 2014 St. Louis Fed analysis documented a marked fall in monetary-base velocity after the financial crisis. This is a descriptive accounting observation, not a controlled causal experiment.|Phân tích Fed St. Louis năm 2014 ghi nhận tốc độ lưu thông tiền cơ sở giảm rõ sau khủng hoảng. Đây là quan sát hạch toán mô tả, không phải thực nghiệm nhân quả có kiểm soát.",
      "analysis": "The quantity identity MV=PY holds for consistently defined variables. Liquidity preference and reserve demand help explain why velocity may change; interest-rate constraints and bank balance sheets affect monetary transmission.|Đồng nhất thức MV=PY đúng với biến định nghĩa nhất quán. Ưa thanh khoản và cầu dự trữ giúp giải thích vì sao tốc độ đổi; ràng buộc lãi suất và bảng cân đối ngân hàng ảnh hưởng truyền dẫn tiền tệ.",
      "example": "Hypothetical: M rises 50%, V falls 30%, Y rises 5%. Then P changes by 1.5×0.7/1.05−1=0%. This is not historical US inflation.|Giả định: M tăng 50%, V giảm 30%, Y tăng 5%. P đổi 1,5×0,7/1,05−1=0%. Đây không phải lạm phát lịch sử Mỹ.",
      "question": "Does rapid money-base expansion necessarily produce proportional CPI inflation?|Tiền cơ sở tăng nhanh có nhất thiết tạo lạm phát CPI tỷ lệ thuận không?",
      "answer": "No. Velocity and real output can change, the base differs from broad money, and CPI differs from the GDP deflator. Causal claims require an identified policy shock and transmission model.|Không. Tốc độ và sản lượng thực có thể đổi, tiền cơ sở khác tiền rộng, CPI khác giảm phát GDP. Khẳng định nhân quả cần cú sốc chính sách được nhận dạng và mô hình truyền dẫn.",
      "sourceTitle": "St. Louis Fed — What Does Money Velocity Tell Us about Low Inflation?",
      "url": "https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us"
    },
    {
      "id": "eu-ets",
      "title": "EU emissions trading — price signals and expectations|Giao dịch phát thải EU — tín hiệu giá và kỳ vọng",
      "period": "2020 study",
      "topics": [
        "cap-and-trade",
        "carbon-tax",
        "pigou",
        "climate-iam"
      ],
      "facts": "Bayer and Aklin (2020) report that the EU ETS reduced emissions even during a period of comparatively low allowance prices. Their estimate is conditional on their empirical design.|Bayer và Aklin (2020) ghi nhận EU ETS giảm phát thải ngay trong giai đoạn giá hạn ngạch tương đối thấp. Ước lượng có điều kiện theo thiết kế thực nghiệm.",
      "analysis": "Investment decisions reflect expected future allowance scarcity, not just today's permit price; banking and credible future tightening can influence long-lived capital. The cap sets covered aggregate quantity subject to its rules.|Quyết định đầu tư phản ánh khan hiếm hạn ngạch tương lai kỳ vọng, không chỉ giá hiện tại; tích trữ và thắt chặt tương lai đáng tin có thể tác động vốn dài hạn. Hạn ngạch đặt lượng gộp thuộc phạm vi theo quy tắc.",
      "example": "Hypothetical: two firms can abate 10 tonnes each at 20 and 60 per tonne. A permit price of 40 induces the first to abate and the second to buy permits if all other conditions are equal.|Giả định: hai hãng có thể giảm 10 tấn mỗi hãng với chi phí 20 và 60 mỗi tấn. Giá giấy phép 40 khiến hãng đầu giảm và hãng sau mua nếu các điều kiện khác bằng nhau.",
      "question": "Why can a low current permit price coexist with meaningful abatement?|Vì sao giá giấy phép hiện thấp có thể đi cùng giảm phát thải đáng kể?",
      "answer": "Expectations, cap rules and low-cost opportunities can matter; distinguish policy effects from recession or overlapping regulation. Do not infer optimal cap stringency from a single price observation.|Kỳ vọng, quy tắc hạn ngạch và cơ hội chi phí thấp có thể quan trọng; tách tác động chính sách khỏi suy thoái hay điều tiết chồng lấn. Không suy độ chặt tối ưu từ một quan sát giá.",
      "sourceTitle": "Bayer & Aklin (2020) — European Union Emissions Trading System",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7183178/"
    },
    {
      "id": "microcredit",
      "title": "Hyderabad microcredit — testing development claims|Tín dụng vi mô Hyderabad — kiểm chứng giả thuyết phát triển",
      "period": "2005 experiment; 2015 paper",
      "topics": [
        "rct",
        "poverty-trap",
        "credit-rationing",
        "instrumental-variables",
        "consumption-poverty"
      ],
      "facts": "Banerjee and colleagues randomized access to a group-lending program in Hyderabad. They reported increases in some business outcomes but no statistically significant overall consumption increase in the published study.|Banerjee và cộng sự ngẫu nhiên hóa tiếp cận chương trình cho vay nhóm tại Hyderabad. Nghiên cứu công bố ghi nhận tăng một số kết quả kinh doanh nhưng không thấy tăng tiêu dùng tổng thể có ý nghĩa thống kê.",
      "analysis": "Credit rationing can constrain productive investments, yet households differ in entrepreneurial opportunities and demand for credit. An RCT estimates effects of assigned access; actual borrowers are a selected subset.|Hạn chế tín dụng có thể bó đầu tư năng suất, nhưng hộ khác nhau về cơ hội kinh doanh và cầu tín dụng. RCT ước lượng tác động của tiếp cận được phân bổ; người thực vay là tập con được chọn.",
      "example": "Hypothetical: consumption averages 105 and 100 in assigned treatment/control, giving ITT 5. Uptake difference of 25 percentage points implies Wald ratio 20 only if IV assumptions hold.|Giả định: tiêu dùng bình quân 105 và 100 ở nhóm phân bổ điều trị/đối chứng, cho ITT 5. Chênh thực nhận 25 điểm phần trăm cho Wald 20 chỉ nếu giả định IV đúng.",
      "question": "Should a statistically insignificant average consumption effect imply that no household benefited?|Tác động tiêu dùng trung bình không có ý nghĩa thống kê có hàm ý không hộ nào hưởng lợi?",
      "answer": "No. Average effects can conceal heterogeneity and uncertainty. Consider confidence intervals, business outcomes, debt costs and external validity before extrapolating.|Không. Tác động trung bình có thể che khác biệt và bất định. Xem khoảng tin cậy, kết quả kinh doanh, chi phí nợ và tính ngoại suy trước khái quát.",
      "sourceTitle": "Banerjee et al. (2015) — The Miracle of Microfinance?",
      "url": "https://www.aeaweb.org/articles?id=10.1257%2Fapp.20130533"
    }
  ]
};
