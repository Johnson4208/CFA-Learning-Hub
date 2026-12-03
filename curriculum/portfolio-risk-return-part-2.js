/* Original bilingual teaching and fictional cases; 2027 Level I scope, internal mapping only. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "portfolio",
  "id": "portfolio-risk-return-part-2",
  "batch": 87,
  "pdfPage": 27,
  "outcomePages": [
    27,
    27,
    27,
    27,
    27,
    28,
    28,
    28,
    28
  ],
  "moduleTitle": "Portfolio Risk and Return: Part II",
  "title": "Rủi ro và lợi nhuận danh mục II: CAPM và đánh giá hiệu quả|Portfolio Risk and Return: Part II",
  "lead": "Phân biệt CAL, CML và SML; tính beta, phần bù rủi ro và các thước đo hiệu quả mà không nhầm rủi ro toàn phần với rủi ro hệ thống.|Distinguish CAL, CML and SML; calculate beta, risk compensation and performance measures without confusing total and systematic risk.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-2"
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
    "Phân tích kết hợp tài sản phi rủi ro với danh mục rủi ro, kể cả vay và giới hạn.|Analyze risk-free/risky combinations including borrowing and constraints.",
    "Phân biệt CAL chung với CML dùng danh mục thị trường trong mô hình.|Distinguish a general CAL from the market-portfolio CML.",
    "Phân biệt rủi ro hệ thống với rủi ro riêng và ý nghĩa đa dạng hóa trong mô hình định giá.|Distinguish systematic and specific risk and the pricing-model role of diversification.",
    "Diễn giải mô hình tạo lợi nhuận, market model và phần dư theo cơ sở được nêu.|Interpret return-generating and market models with residuals on a stated basis.",
    "Tính beta bằng covariance hoặc correlation cùng vol và diễn giải giới hạn.|Calculate beta from covariance or correlation/volatility and interpret its limits.",
    "Giải thích giả định CAPM và đường SML cùng phạm vi áp dụng.|Explain CAPM assumptions and the SML and their scope.",
    "Tính tỷ suất yêu cầu theo CAPM từ rf, beta và phần bù thị trường.|Calculate a CAPM required return from rf, beta and market risk premium.",
    "Ứng dụng SML để so dự báo với tỷ suất yêu cầu theo mô hình mà không coi dự báo là chắc chắn.|Use the SML to compare forecasts with model-required returns without treating forecasts as certain.",
    "Tính và so Sharpe, Treynor, M² và Jensen alpha với chuẩn, kỳ và đơn vị nhất quán.|Calculate and compare Sharpe, Treynor, M² and Jensen alpha using consistent benchmarks, horizons and units."
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "p2-combine",
      "title": "1. Tiền mặt, danh mục rủi ro và vay|1. Cash, risky portfolios and borrowing",
      "text": "Kết hợp rf với danh mục P cho phép điều chỉnh tổng mức rủi ro mà không nhất thiết đổi tỷ lệ tài sản bên trong P. y nhỏ hơn 1 và không âm nghĩa một phần giữ phi rủi ro; y lớn hơn 1 nghĩa vay để mua thêm P trong mô hình. Với P kỳ vọng 10%, vol 20%, rf 2%, y 1,5 và cùng lãi vay/cho vay 2% cho kỳ vọng 14%, vol 30%. Đây là tăng exposure, không tạo alpha miễn phí. Nếu vay 4%, kỳ vọng còn 13%; đường cơ hội không còn một đường thẳng chung với đoạn cho vay 2%. Giá trị cuối còn có margin, haircut, thanh khoản và điều kiện vay. “Phi rủi ro” phải khớp kỳ và đồng tiền; quỹ tiền hoặc tài sản có giá ổn định không tự là tài sản giả định này.|Combining rf with riskyP changes total risk without necessarily altering P’s internal weights. Nonnegative y below 1 means some risk-free holding; y above 1 means borrowing to buy moreP. With P mean 10%/vol 20%, rf 2% and y 1.5 at identical borrowing/lending 2%, expected return is 14% and volatility 30%. That increases exposure rather than creates free alpha. At borrowing 4%, expected return is 13%; the opportunity set is not one common line through the lending segment. Margin, haircuts, liquidity and loan terms still matter. Risk-free must match horizon and currency; a money fund or smooth price is not automatically this model asset."
    },
    {
      "los": [
        2
      ],
      "id": "p2-lines",
      "title": "2. CAL khác CML và SML|2. CAL, CML and SML are different lines",
      "text": "CAL mô tả các kết hợp rf với một danh mục rủi ro đã chọn trong trục vol–return. CML là CAL dùng danh mục thị trường hiệu quả theo giả định CAPM; không mọi tài sản riêng lẻ nằm trên CML. SML dùng beta làm trục rủi ro và mô tả tỷ suất yêu cầu theo CAPM cho tài sản hoặc danh mục, kể cả chưa đa dạng hóa. Một cổ phiếu có nhiều rủi ro riêng có thể nằm trên SML nhưng thấp hơn CML khi dùng tổng vol. Độ dốc CML là phần bù thị trường trên vol thị trường, còn độ dốc SML là phần bù thị trường trên một đơn vị beta. Không đổi mẫu số chỉ vì cả hai biểu đồ đều có chữ risk. Phạm vi giả định quan trọng hơn việc nhớ hình đường thẳng.|A CAL combines rf with a chosen risky portfolio in volatility/return space. The CML uses the efficient market portfolio under CAPM assumptions; individual assets need not lie on it. The SML uses beta and gives CAPM-required returns for assets or portfolios, including undiversified holdings. A stock with specific risk can lie on the SML while falling below the CML when measured by total volatility. CML slope is market premium over market volatility; SML slope is market premium per unit beta. Do not exchange denominators merely because both charts say risk. Their assumptions and scope matter more than the straight-line shape."
    },
    {
      "los": [
        3
      ],
      "id": "p2-risk",
      "title": "3. Rủi ro hệ thống và rủi ro riêng|3. Systematic and specific risk",
      "text": "Rủi ro hệ thống cùng biến động với nguồn thị trường trong mô hình và không được loại chỉ bằng nắm thêm nhiều tài sản cùng thị trường. Rủi ro riêng liên quan phần bất định không được giải thích bởi nguồn đó và có thể giảm khi kết hợp phù hợp. CAPM không trả thêm phần bù cho rủi ro riêng có thể đa dạng hóa; điều này không làm rủi ro đó vô hại với người thực đang tập trung một tài sản. Một người có cả việc làm, thưởng và cổ phần cùng công ty có tập trung kinh tế lớn dù beta thị trường thấp. Rủi ro có thể hệ thống đối với một tập cơ hội nhưng trông riêng trong mô hình khác; cần nói rõ chuẩn và yếu tố. Không dự báo mọi cú sốc bằng một beta duy nhất.|Systematic risk co-moves with the modeled market source and is not removed simply by adding more assets exposed to it. Specific risk is uncertainty unexplained by that source and may be reduced through suitable combinations. CAPM offers no extra premium for diversifiable specific risk, but concentrated investors can still be hurt by it. Employment, bonus and shares in one company create substantial economic concentration even with a low market beta. A risk may be systematic in one opportunity set yet residual in another model; specify factors and benchmark. A single beta does not forecast every shock."
    },
    {
      "los": [
        4
      ],
      "id": "p2-model",
      "title": "4. Market model và phần dư|4. The market model and its residual",
      "text": "Market model minh họa hồi quy lợi nhuận tài sản lên lợi nhuận chỉ số, gồm intercept, beta và phần dư. Nếu dùng raw returns thì intercept không mặc nhiên là Jensen alpha; nếu dùng excess returns thì phải trừ rf hai phía phù hợp và diễn giải lại. Phần dư phản ánh chênh lệch không được mô hình giải thích; trong mô hình thống kê chuẩn có kỳ vọng 0 và không tương quan với biến thị trường, nhưng dữ liệu kiểm tra có thể vi phạm. α 1%, beta 1,2, thị trường−5%, phần dư+2% cho lợi nhuận tài sản−3% ở kỳ giả lập. Intercept là tham số ước lượng, không tiền chắc kiếm khi thị trường 0. Mô hình nhiều yếu tố bổ sung nguồn rủi ro; không chứng minh quan hệ nhân quả chỉ bằng regression fit. Cụ thể, mô hình một yếu tố giải thích return bằng một nguồn chung như thị trường; mô hình nhiều yếu tố có nhiều độ nhạy, chẳng hạn với thị trường, lãi suất và chênh lệch tín dụng. Mô hình thống kê mô tả dữ liệu đã xảy ra, còn dùng để dự báo cần kỳ vọng của từng yếu tố và kiểm tra độ ổn định hệ số. CAPM đưa ra tỷ suất cân bằng yêu cầu; một hồi quy nhiều yếu tố không tự trở thành CAPM hay bằng chứng định giá đúng.|A market model regresses an asset return on an index with intercept, beta and residual. With raw returns, the intercept is not automatically Jensen alpha; excess-return models must subtract compatible rf on both sides and interpret coefficients accordingly. Residuals represent unexplained outcomes; standard assumptions give zero expected residual and zero market covariance, but observed data may violate them. Intercept 1%, beta 1.2, market−5% and residual+2% give asset return−3% in a fictional period. An estimated intercept is not guaranteed income when the market is flat. Multifactor models add risk sources; regression fit alone does not establish causation. A single-factor model uses one common source such as the market; a multifactor model uses several sensitivities, for example to market returns, rates and credit spreads. Statistical models describe observed variation; forecasting also requires factor expectations and stable coefficients. CAPM supplies an equilibrium required return; fitting a multifactor regression does not make it CAPM or establish correct pricing."
    },
    {
      "los": [
        5
      ],
      "id": "p2-beta",
      "title": "5. Beta, correlation và độ lệch chuẩn|5. Beta, correlation and volatility",
      "text": "Beta bằng covariance tài sản với thị trường chia phương sai thị trường; cũng bằng correlation nhân vol tài sản chia vol thị trường nếu vol thị trường dương và dữ liệu khớp. Vol tài sản 30%, thị trường 20%, correlation 0,8 cho beta 1,2. Beta không phải correlation, xác suất thắng hoặc tỷ lệ mất tối đa; nó là độ nhạy tuyến tính theo mô hình và chuẩn được chọn. Beta âm có thể cùng với tổng vol lớn. Thay chỉ số, đồng tiền, cửa sổ, tần suất và đòn bẩy có thể đổi beta. Beta danh mục theo trọng số của các beta khi cơ sở khớp, nhưng phái sinh phi tuyến còn cần độ nhạy cập nhật. Không lấy một con số lịch sử làm hợp đồng hứa tương lai.|Beta is asset-market covariance over market variance, or correlation times asset volatility over market volatility with positive market volatility and matching data. Asset vol 30%, market 20% and correlation 0.8 give beta 1.2. Beta is not correlation, success probability or maximum loss; it is model- and benchmark-specific linear sensitivity. A negative-beta asset can have substantial total volatility. Benchmark, currency, window, frequency and leverage can change estimates. Portfolio beta is weighted asset beta on a consistent basis, while nonlinear derivatives need updated sensitivities. A historical estimate is not a future promise."
    },
    {
      "los": [
        3,
        4,
        5
      ],
      "id": "p2-decompose",
      "title": "6. Tách phương sai trong mô hình một yếu tố|6. Decompose variance under one-factor assumptions",
      "text": "Khi phần dư không tương quan với thị trường, tổng phương sai bằng beta bình phương nhân phương sai thị trường cộng phương sai riêng. Với beta 1,2, vol thị trường 20% và vol riêng 18%, tổng phương sai 0,09, vol 30%. Không cộng trực tiếp 24% biến động hệ thống với 18% vol riêng thành 42%. Nếu phần dư còn covariance với thị trường thì cần phần chéo, không tự áp dạng giản lược. R² là tỷ lệ phương sai được giải thích trong mô hình thích hợp, không tỷ lệ giao dịch đúng hoặc bảo đảm định giá. Đa dạng hóa có thể giảm phần riêng của danh mục nếu các phần dư không cùng tương quan mạnh, nhưng phần thị trường vẫn còn.|When residuals are uncorrelated with the market, total variance equals beta squared times market variance plus residual variance. Beta 1.2, market vol 20% and residual vol 18% give total variance 0.09 and vol 30%. Do not add 24% systematic volatility and 18% residual volatility to obtain 42%. If residual-market covariance remains, include the cross term rather than use the simplified identity. Model R² is explained variance share, not trade success or pricing validity. Suitable diversification can reduce portfolio residual risk when residuals do not strongly co-move, while market exposure remains."
    },
    {
      "los": [
        6
      ],
      "id": "p2-capm",
      "title": "7. CAPM là mô hình cân bằng có giả định|7. CAPM is an equilibrium model with assumptions",
      "text": "CAPM nền tảng thường dùng nhà đầu tư mean–variance cùng kỳ, kỳ vọng đồng nhất, tài sản có thể giao dịch/chia nhỏ, thị trường cạnh tranh, không ma sát thuế/phí và khả năng vay/cho vay theo rf chung. Trong cân bằng và tập cơ hội đó, danh mục thị trường nắm các tài sản rủi ro theo giá trị và beta quyết định phần bù. Thực tế thông tin, thuế, vay, thanh khoản, giới hạn và mục tiêu khác nhau; vì vậy CAPM là chuẩn tham chiếu, không luật tự nhiên. Danh mục chỉ số cổ phiếu dùng làm proxy chưa là toàn bộ danh mục thị trường lý thuyết. Những giới hạn này không khiến công thức vô dụng nhưng phải hiện trong kết luận và độ tin cậy.|The baseline CAPM uses same-horizon mean–variance investors with homogeneous expectations, tradable divisible assets, competitive markets, no tax/transaction frictions and common risk-free borrowing/lending. In that equilibrium and opportunity set, the value-weighted market holds risky assets and beta determines compensation. Actual information, taxes, borrowing, liquidity, constraints and objectives differ; CAPM is a reference model rather than a natural law. An equity index proxy is not the entire theoretical market portfolio. These limits do not make the formula useless, but belong in conclusions and confidence assessments."
    },
    {
      "los": [
        7
      ],
      "id": "p2-required",
      "title": "8. Tính tỷ suất yêu cầu mà không nhầm phần bù|8. Calculate required return without mixing premiums",
      "text": "CAPM cộng rf với beta nhân lợi nhuận kỳ vọng thị trường vượt rf. rf 2%, thị trường kỳ vọng 10%, beta 1,2 cho phần bù 9,6% và required return 11,6%. Không lấy beta nhân 10% rồi cộng 2% vì đã quên trừ rf khỏi thị trường. Nếu đề cho market risk premium 8% thì dùng thẳng 8%, không trừ rf lần nữa. Kỳ hạn, đồng tiền và mức nominal/real phải khớp; rf bằng một loại lãi khác kỳ có thể làm sai. Tỷ suất yêu cầu không bảo đảm tài sản sẽ trả đúng 11,6% trong năm; realized returns phân tán quanh các kỳ vọng và mô hình cũng có thể sai. Dùng cho chi phí vốn chủ cần cùng beta và cấu trúc vốn thích hợp, không tự áp mọi dự án.|CAPM adds rf to beta times expected market return above rf. Risk-free 2%, market mean 10% and beta 1.2 give premium 9.6% and required return 11.6%. Multiplying beta by the full 10% before adding 2% fails to remove rf. If market risk premium 8% is supplied directly, do not subtract rf again. Horizon, currency and nominal/real basis must match. Required 11.6% is not a promise of that realized annual outcome; returns are uncertain and the model can be wrong. Cost-of-equity applications need suitable beta and capital structure rather than automatic use for every project."
    },
    {
      "los": [
        8
      ],
      "id": "p2-sml",
      "title": "9. Trên SML nghĩa gì khi kỳ vọng do bạn dự báo?|9. What above the SML means under your forecasts",
      "text": "Nếu mô hình yêu cầu 11,6% nhưng dự báo có căn cứ của bạn là 13%, chênh 1,4 điểm phần trăm là expected alpha theo giả định. Tài sản ở trên SML có thể được gọi định giá thấp tương đối với mô hình và dự báo đó; chưa là bằng chứng chắc chắn mua sẽ lời. Giá, beta hoặc dự báo có thể sai, phí và hạn chế có thể xóa chênh. Khi giá thay đổi, lợi nhuận kỳ vọng và điểm trên biểu đồ cũng thay. Với phân tích giá trị hiện tại, cùng dòng tiền kỳ vọng và tỷ suất cao hơn cho giá hợp lý thấp hơn, các yếu tố khác không đổi. Nên viết điều kiện nào bác bỏ dự báo thay vì kết luận tự động từ hình. Expected alpha khác Jensen alpha tính từ kết quả đã quan sát.|If model-required return is 11.6% while your supported forecast is 13%, the 1.4 percentage-point difference is expected alpha under those inputs. Above-SML may be called undervalued relative to that model and forecast, not proof a purchase must profit. Price, beta or forecasts can be wrong, and costs or constraints can consume the spread. Price changes alter expected returns and plotted positions. In present-value analysis, a higher required rate lowers fair value for the same expected cash, other things equal. State forecast falsifiers rather than turn a diagram into an automatic trade. Expected alpha differs from ex-post Jensen alpha."
    },
    {
      "los": [
        9
      ],
      "id": "p2-appraisal",
      "title": "10. Sharpe, Treynor và Jensen dùng mẫu số khác|10. Sharpe, Treynor and Jensen use different risk notions",
      "text": "Sharpe chia phần lợi nhuận vượt rf cho tổng vol; Treynor chia cho beta; Jensen alpha trừ mức CAPM theo beta khỏi lợi nhuận thực hoặc trung bình được cho. Với Rp 12%, rf 2%, vol 20%, beta 1,2 và Rm 10%, Sharpe 0,5, Treynor khoảng 8,333333% trên một đơn vị beta, Jensen+0,4 điểm phần trăm. Sharpe hữu ích cho so danh mục như tổng tài sản rủi ro; Treynor/Jensen gắn với beta và bối cảnh đa dạng hóa. Beta 0 làm Treynor không xác định; beta gần 0 hoặc âm không nên xếp hạng máy móc. Tất cả cần cùng kỳ, chuẩn, gross/net và tiền tệ; số cao hơn có thể chỉ phản ánh đo rủi ro chưa đúng. Alpha dương một mẫu không tự chứng minh kỹ năng lặp lại.|Sharpe divides excess return by total volatility, Treynor by beta, and Jensen subtracts beta-based CAPM compensation from the supplied observed or mean return. With Rp 12%, rf 2%, vol 20%, beta 1.2 and Rm 10%, Sharpe is 0.5, Treynor≈8.333333% per beta unit and Jensen+0.4 percentage points. Sharpe suits evaluation as a total risky holding; Treynor/Jensen use beta and diversification context. Beta zero makes Treynor undefined; near-zero or negative beta defeats mechanical ranking. Align periods, benchmarks, fee bases and currency. Higher reported ratios can reflect mismeasured risk; one positive sample alpha does not establish repeatable skill."
    },
    {
      "los": [
        9
      ],
      "id": "p2-m2",
      "title": "11. M² phải nói rõ là mức lợi nhuận hay chênh chuẩn|11. Specify M² as a return level or benchmark difference",
      "text": "M² thường chuẩn hóa danh mục về vol của benchmark bằng ghép rf theo giả định. Với Sharpe P 0,5, vol thị trường 15% và rf 2%, return chuẩn hóa là 9,5%; so Rm 10% thì chênh−0,5 điểm phần trăm. Một số tài liệu dùng tên M² cho 9,5%, số khác cho chênh−0,5%; bài này luôn ghi rõ hai biến. Với vol P 20%, tỷ trọng chuẩn hóa 0,75 và rf 0,25 cho cùng 9,5%. Jensen có thể dương trong khi M²-relative âm vì beta và tổng vol trả lời câu hỏi khác, không nhất thiết phép tính mâu thuẫn. Khi cần vay để chuẩn hóa hoặc lãi vay khác rf, kết quả phải điều chỉnh; không hứa mọi nhà đầu tư thực hiện được danh mục giả lập.|M² commonly matches benchmark volatility using a risk-free combination under stated assumptions. Portfolio Sharpe 0.5, market vol 15% and rf 2% give risk-matched return 9.5%; against market 10%, the difference is−0.5 percentage points. Some conventions call the 9.5% level M², others the difference; this lesson labels both explicitly. With portfolio vol 20%, weight 0.75 in P and 0.25 inrf produces 9.5%. Positive Jensen can coexist with negative relative M² because beta and total volatility answer different questions. Borrowing or a different funding rate changes implementation; the hypothetical allocation is not universally executable."
    },
    {
      "los": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "id": "p2-decision",
      "title": "12. Báo cáo hiệu quả cần câu hỏi trước con số|12. Define the evaluation question before the number",
      "text": "Bạn đang chọn toàn bộ danh mục rủi ro, một phần bổ sung cho danh mục đã đa dạng hay kiểm tra chi phí vốn? Mỗi câu cần thước đo và benchmark phù hợp. Nêu dữ liệu, kỳ, tiền tệ, phí, beta, vol và cách xử lý dòng ngoài; không áp công thức return một kỳ lên dữ liệu có góp/rút giữa kỳ chưa điều chỉnh. Kiểm tra bất định ước lượng, thay đổi chế độ, đuôi, thanh khoản và hạn chế thực. Một danh mục có Jensen dương vẫn có thể không phù hợp lịch chi hoặc khả năng chịu lỗ. Hãy viết kết luận có điều kiện cùng dữ liệu còn thiếu, không chọn chỉ tiêu đẹp nhất rồi bỏ chỉ tiêu còn lại. Các ví dụ là giảng dạy tự soạn, không đề CFA hay kiểm định độc lập.|Are you selecting an entire risky portfolio, adding a sleeve to diversified wealth or evaluating a cost of capital? Each needs appropriate measures and benchmarks. State data, horizon, currency, fees, beta, volatility and external-flow handling; do not apply an unadjusted one-period return to mid-period contributions. Check estimation uncertainty, regimes, tails, liquidity and real constraints. Positive Jensen does not ensure spending or loss-capacity suitability. Give conditional conclusions and missing evidence rather than select the most flattering metric. Examples are original teaching, not official CFA questions or independent certification."
    }
  ],
  "concepts": [
    {
      "id": "p2-funding-c",
      "title": "Lãi vay và mức tiếp xúc|Borrowing and exposure",
      "preview": "Vay để tăng P khuếch đại rủi ro; lãi vay khác lãi cho vay làm CAL thực hiện không còn một đường chung.|Borrowing amplifies exposure; differing borrowing/lending rates break one common implementation line.",
      "text": "Vay để tăng P khuếch đại rủi ro; lãi vay khác lãi cho vay làm CAL thực hiện không còn một đường chung.|Borrowing amplifies exposure; differing borrowing/lending rates break one common implementation line.",
      "example": "y 1,5 ở P 10%, vay 4% cho mean 13%.|y 1.5 in P 10% with borrowing 4% gives mean 13%.",
      "aliases": [
        "portfolio borrowing rate"
      ],
      "related": [
        "p2-cml-c"
      ]
    },
    {
      "id": "p2-cml-c",
      "title": "Đường thị trường vốn|Capital market line",
      "preview": "CML là CAL dùng danh mục thị trường hiệu quả theo mô hình; trục rủi ro là tổng vol của các kết hợp đó.|The CML is the market-portfolio CAL under the model, using total volatility for those combinations.",
      "text": "CML là CAL dùng danh mục thị trường hiệu quả theo mô hình; trục rủi ro là tổng vol của các kết hợp đó.|The CML is the market-portfolio CAL under the model, using total volatility for those combinations.",
      "example": "Không mọi cổ phiếu đơn lẻ nằm trên CML.|Individual stocks need not lie on the CML.",
      "aliases": [
        "capital market line",
        "CML"
      ],
      "related": [
        "p2-sml-c"
      ]
    },
    {
      "id": "p2-sml-c",
      "title": "Đường thị trường chứng khoán|Security market line",
      "preview": "SML dùng beta cho tỷ suất yêu cầu CAPM của tài sản hoặc danh mục, không dùng tổng vol thay beta.|The SML uses beta for asset/portfolio CAPM-required returns, not total volatility.",
      "text": "SML dùng beta cho tỷ suất yêu cầu CAPM của tài sản hoặc danh mục, không dùng tổng vol thay beta.|The SML uses beta for asset/portfolio CAPM-required returns, not total volatility.",
      "example": "Beta 1,2, rf 2%, premium 8% cho required 11,6%.|Beta 1.2, rf 2%, premium 8% give required 11.6%.",
      "aliases": [
        "security market line",
        "SML"
      ],
      "related": [
        "p2-system-c"
      ]
    },
    {
      "id": "p2-system-c",
      "title": "Rủi ro hệ thống|Systematic risk",
      "preview": "Phần cùng thị trường theo mô hình không tự mất khi đếm thêm tài sản cùng nguồn; beta là độ nhạy tuyến tính.|The modeled market component does not disappear by adding assets with shared exposure; beta measures linear sensitivity.",
      "text": "Phần cùng thị trường theo mô hình không tự mất khi đếm thêm tài sản cùng nguồn; beta là độ nhạy tuyến tính.|The modeled market component does not disappear by adding assets with shared exposure; beta measures linear sensitivity.",
      "example": "Tăng mã cùng ngành chưa xóa cú sốc chung.|More same-sector tickers do not remove common shocks.",
      "aliases": [
        "systematic portfolio risk"
      ],
      "related": [
        "p2-idio-c"
      ]
    },
    {
      "id": "p2-idio-c",
      "title": "Rủi ro riêng không tự vô hại|Specific risk is not harmless",
      "preview": "CAPM không trả thêm phần bù cho rủi ro có thể đa dạng hóa nhưng người tập trung vẫn có thể lỗ nặng.|CAPM does not price diversifiable risk, but concentrated holders can still suffer severe losses.",
      "text": "CAPM không trả thêm phần bù cho rủi ro có thể đa dạng hóa nhưng người tập trung vẫn có thể lỗ nặng.|CAPM does not price diversifiable risk, but concentrated holders can still suffer severe losses.",
      "example": "Lương và cổ phần cùng công ty tạo tập trung kinh tế.|Employment and shares in one company concentrate economic exposure.",
      "aliases": [
        "nonsystematic risk",
        "specific risk"
      ],
      "related": [
        "p2-model-c"
      ]
    },
    {
      "id": "p2-model-c",
      "title": "Market model và phần dư|Market model and residual",
      "preview": "Raw-return intercept khác Jensen; phần dư không tương quan thị trường là giả định cần kiểm tra.|A raw-return intercept differs from Jensen; residual-market orthogonality requires validation.",
      "text": "Raw-return intercept khác Jensen; phần dư không tương quan thị trường là giả định cần kiểm tra.|A raw-return intercept differs from Jensen; residual-market orthogonality requires validation.",
      "example": "α 1%, β 1,2, Rm−5%, ε 2% cho Ri−3%.|α 1%, β 1.2, Rm−5%, ε 2% give Ri−3%.",
      "aliases": [
        "market model residual"
      ],
      "related": [
        "p2-beta-c"
      ]
    },
    {
      "id": "p2-beta-c",
      "title": "Beta theo benchmark|Benchmark-dependent beta",
      "preview": "Beta bằng covariance chia variance thị trường; không là correlation hay xác suất và đổi theo dữ liệu, leverage, chuẩn.|Beta is covariance over market variance, not correlation or probability; data, leverage and benchmark change it.",
      "text": "Beta bằng covariance chia variance thị trường; không là correlation hay xác suất và đổi theo dữ liệu, leverage, chuẩn.|Beta is covariance over market variance, not correlation or probability; data, leverage and benchmark change it.",
      "example": "ρ 0,8 ×vol 30%/20% cho beta 1,2.|ρ 0.8 ×vol 30%/20% gives beta 1.2.",
      "aliases": [
        "CAPM beta"
      ],
      "related": [
        "p2-decomp-c"
      ]
    },
    {
      "id": "p2-decomp-c",
      "title": "Phân rã variance|Variance decomposition",
      "preview": "Dạng β²var thị trường cộng var riêng cần phần dư không tương quan với thị trường; nếu không còn phần chéo.|The β²market-variance plus residual-variance form requires uncorrelated residuals; otherwise a cross term remains.",
      "text": "Dạng β²var thị trường cộng var riêng cần phần dư không tương quan với thị trường; nếu không còn phần chéo.|The β²market-variance plus residual-variance form requires uncorrelated residuals; otherwise a cross term remains.",
      "example": "β 1,2, σ m 20%, σ ε 18% cho σ i 30%.|β 1.2, σ m 20%, σ ε 18% give σ i 30%.",
      "aliases": [
        "market model variance decomposition"
      ],
      "related": [
        "p2-capm-c"
      ]
    },
    {
      "id": "p2-capm-c",
      "title": "Giả định CAPM|CAPM assumptions",
      "preview": "Mô hình cân bằng dựa trên thị trường, kỳ vọng và sở thích được giả định; không bảo đảm realized return bằng required return.|The equilibrium model relies on market, belief and preference assumptions; realized return need not match required return.",
      "text": "Mô hình cân bằng dựa trên thị trường, kỳ vọng và sở thích được giả định; không bảo đảm realized return bằng required return.|The equilibrium model relies on market, belief and preference assumptions; realized return need not match required return.",
      "example": "Chỉ số cổ phiếu chỉ là proxy của market lý thuyết.|An equity index is only a proxy for the theoretical market.",
      "aliases": [
        "CAPM assumptions"
      ],
      "related": [
        "p2-premium-c"
      ]
    },
    {
      "id": "p2-premium-c",
      "title": "Phần bù thị trường|Market risk premium",
      "preview": "Là E(Rm)−rf cùng kỳ/đồng tiền; nếu đề đã cho premium thì không trừ rf lần hai.|It is E(Rm)−rf on matching horizon/currency; do not subtract rf again from a supplied premium.",
      "text": "Là E(Rm)−rf cùng kỳ/đồng tiền; nếu đề đã cho premium thì không trừ rf lần hai.|It is E(Rm)−rf on matching horizon/currency; do not subtract rf again from a supplied premium.",
      "example": "Rm 10%, rf 2% cho premium 8%.|Rm 10%, rf 2% give premium 8%.",
      "aliases": [
        "market risk premium"
      ],
      "related": [
        "p2-expected-alpha-c"
      ]
    },
    {
      "id": "p2-expected-alpha-c",
      "title": "Expected alpha theo giả định|Model-conditional expected alpha",
      "preview": "Chênh dự báo với CAPM là kỳ vọng theo input; trên SML không là bằng chứng chắc mua sẽ lời.|Forecast minus CAPM is input-conditional; above the SML does not prove a trade will profit.",
      "text": "Chênh dự báo với CAPM là kỳ vọng theo input; trên SML không là bằng chứng chắc mua sẽ lời.|Forecast minus CAPM is input-conditional; above the SML does not prove a trade will profit.",
      "example": "Forecast 13%−required 11,6%=1,4 điểm phần trăm.|Forecast 13%−required 11.6%=1.4 percentage points.",
      "aliases": [
        "expected alpha on SML"
      ],
      "related": [
        "p2-sharpe-c"
      ]
    },
    {
      "id": "p2-sharpe-c",
      "title": "Sharpe theo tổng rủi ro|Sharpe uses total risk",
      "preview": "Phần vượt rf chia total vol, cùng kỳ, tiền và phí; không tự bao phủ tail hoặc thanh khoản.|Excess return over total volatility, with matching period/currency/fees; it does not capture all tails or liquidity.",
      "text": "Phần vượt rf chia total vol, cùng kỳ, tiền và phí; không tự bao phủ tail hoặc thanh khoản.|Excess return over total volatility, with matching period/currency/fees; it does not capture all tails or liquidity.",
      "example": "Rp 12%, rf 2%, σ 20% cho 0,5.|Rp 12%, rf 2%, σ 20% give 0.5.",
      "aliases": [
        "portfolio Sharpe ratio"
      ],
      "related": [
        "p2-treynor-c"
      ]
    },
    {
      "id": "p2-treynor-c",
      "title": "Treynor theo beta|Treynor uses beta",
      "preview": "Phần vượt rf chia beta; beta 0 không xác định, gần 0 hoặc âm cần diễn giải thận trọng theo mục tiêu.|Excess return over beta; zero beta is undefined and near-zero/negative beta defeats ordinary mechanical ranking.",
      "text": "Phần vượt rf chia beta; beta 0 không xác định, gần 0 hoặc âm cần diễn giải thận trọng theo mục tiêu.|Excess return over beta; zero beta is undefined and near-zero/negative beta defeats ordinary mechanical ranking.",
      "example": "10% excess chia 1,2 cho 8,333333% mỗi beta.|10% excess divided by 1.2 gives 8.333333% per beta.",
      "aliases": [
        "Treynor ratio"
      ],
      "related": [
        "p2-jensen-c"
      ]
    },
    {
      "id": "p2-jensen-c",
      "title": "Jensen alpha quan sát|Observed Jensen alpha",
      "preview": "Kết quả trừ phần CAPM theo beta cùng chuẩn/kỳ; không tự bằng intercept raw-return model hoặc kỹ năng chắc chắn.|Observed return less benchmark-consistent beta CAPM compensation; not automatically a raw-return intercept or proof of skill.",
      "text": "Kết quả trừ phần CAPM theo beta cùng chuẩn/kỳ; không tự bằng intercept raw-return model hoặc kỹ năng chắc chắn.|Observed return less benchmark-consistent beta CAPM compensation; not automatically a raw-return intercept or proof of skill.",
      "example": "Rp 12% trừ 11,6% cho+0,4 điểm phần trăm.|Rp 12% less 11.6% gives+0.4 percentage points.",
      "aliases": [
        "Jensen alpha"
      ],
      "related": [
        "p2-m2-c"
      ]
    },
    {
      "id": "p2-m2-c",
      "title": "M²: mức và chênh chuẩn|M² level and benchmark difference",
      "preview": "Risk-matched return và chênh với benchmark là hai số có tên gần nhau; phải ghi rõ quy ước.|Risk-matched return and its benchmark difference are distinct values often labeled similarly; state the convention.",
      "text": "Risk-matched return và chênh với benchmark là hai số có tên gần nhau; phải ghi rõ quy ước.|Risk-matched return and its benchmark difference are distinct values often labeled similarly; state the convention.",
      "example": "Mức 9,5% so benchmark 10% cho chênh−0,5 điểm.|Level 9.5% against benchmark 10% gives−0.5 points.",
      "aliases": [
        "M2 performance",
        "Modigliani Modigliani measure"
      ],
      "related": [
        "p2-consistency-c"
      ]
    },
    {
      "id": "p2-consistency-c",
      "title": "Kỳ, đồng tiền và fee basis|Period, currency and fee consistency",
      "preview": "So ratios cần chung định nghĩa return, risk, benchmark và xử lý dòng tiền; không chọn số đẹp bất kể cơ sở.|Ratios need matching return, risk, benchmark and flow definitions rather than selecting the most flattering number.",
      "text": "So ratios cần chung định nghĩa return, risk, benchmark và xử lý dòng tiền; không chọn số đẹp bất kể cơ sở.|Ratios need matching return, risk, benchmark and flow definitions rather than selecting the most flattering number.",
      "example": "Mean năm không chia vol tháng chưa quy đổi phù hợp.|Do not divide annual mean by unadjusted monthly volatility.",
      "aliases": [
        "portfolio appraisal consistency"
      ],
      "related": [
        "p2-funding-c"
      ]
    }
  ],
  "formulas": [
    {
      "id": "p2-mix-return-f",
      "name": "Kết hợp rf và P cùng lãi funding|Risk-free/P return with one funding rate",
      "eq": "E(R_C)=r_f+y×(E(R_P)−r_f)",
      "vars": "y tỷ trọng P, rf cùng kỳ/tiền và chung cho vay/vay; không phí/dòng khác.|y is P weight, rf matching horizon/currency and common borrowing/lending; no fees/other flows.",
      "example": "y 1,5, P 10%, rf 2% cho 14%.|y 1.5, P 10%, rf 2% give 14%.",
      "trap": "Không áp đoạn vay nếu lãi vay khác.|Do not apply the borrowing segment with a different borrowing rate."
    },
    {
      "id": "p2-mix-vol-f",
      "name": "Vol khi tăng hoặc giảm tỷ trọng P|Volatility from risky weight",
      "eq": "σ_C=(y^2×σ_P^2)^{frac(1;2)}",
      "vars": "Tài sản rf variance 0 theo mô hình; y ký hiệu tỷ trọng có dấu, σ P cùng kỳ.|The rf asset has model variance zero; y is signed weight, σ P matches the period.",
      "example": "y 1,5, σ P 20% cho 30%.|y 1.5 and σ P 20% give 30%.",
      "trap": "Không coi leverage làm kỳ vọng tăng mà giữ vol cũ.|Leverage does not raise expectation while leaving volatility unchanged."
    },
    {
      "id": "p2-borrow-f",
      "name": "Kỳ vọng khi lãi vay riêng|Expected return with a distinct borrowing rate",
      "eq": "E(R_C)=y×E(R_P)−(y−1)×r_b",
      "vars": "y>1, rb lãi vay hiệu dụng cùng kỳ, không dòng/phí khác; phần vay y−1 so vốn chủ đầu.|y>1, rb is matching effective borrowing rate, no other costs/flows; debt is y−1 times initial equity.",
      "example": "y 1,5, P 10%, rb 4% cho 13%.|y 1.5, P 10%, rb 4% give 13%.",
      "trap": "Cần thêm margin và điều kiện thực hiện ngoài kỳ vọng.|Margin and implementation terms remain beyond expected return."
    },
    {
      "id": "p2-market-f",
      "name": "Market model raw returns|Raw-return market model",
      "eq": "R_i=α_i+β_i×R_m+ε_i",
      "vars": "Ri/Rm raw returns cùng kỳ; α intercept, β độ nhạy, ε phần dư. Không tự coi α là Jensen.|Ri/Rm are same-period raw returns, α intercept, β sensitivity and ε residual; α is not automatically Jensen.",
      "example": "α 1%, β 1,2, Rm−5%, ε 2% cho−3%.|α 1%, β 1.2, Rm−5%, ε 2% give−3%.",
      "trap": "Raw và excess-return model cần phân biệt.|Distinguish raw and excess-return models."
    },
    {
      "id": "p2-beta-cov-f",
      "name": "Beta từ covariance|Beta from covariance",
      "eq": "β_i=frac(Cov_im;σ_m^2)",
      "vars": "Cov và variance thị trường cùng dữ liệu/cơ sở/kỳ; σ m²>0.|Covariance and positive market variance share data, basis and period.",
      "example": "Cov 0,048, varm 0,04 cho beta 1,2.|Cov 0.048 and market variance 0.04 give beta 1.2.",
      "trap": "Beta không đơn vị, không xác suất.|Beta is dimensionless, not a probability."
    },
    {
      "id": "p2-beta-corr-f",
      "name": "Beta từ correlation và vol|Beta from correlation and volatility",
      "eq": "β_i=ρ_im×frac(σ_i;σ_m)",
      "vars": "σ m>0, σ i≥0, ρ hợp lệ và cùng kỳ/cơ sở; không tự annualize beta.|Positive market vol, nonnegative asset vol and valid correlation on the same basis/horizon; no automatic annualization.",
      "example": "ρ 0,8, σ i 30%, σ m 20% cho 1,2.|ρ 0.8, σ i 30%, σ m 20% give 1.2.",
      "trap": "Correlation 0,8 không có nghĩa beta 0,8.|Correlation 0.8 does not imply beta 0.8."
    },
    {
      "id": "p2-beta-port-f",
      "name": "Beta danh mục theo trọng số|Weighted portfolio beta",
      "eq": "β_p=Σ_{i=1}^{N} w_i×β_i",
      "vars": "Trọng số có dấu cùng cơ sở vốn, beta cùng chuẩn/kỳ; bao gồm tiền và nợ nếu có.|Signed capital-consistent weights and betas share benchmark/horizon; include cash and borrowing where applicable.",
      "example": "60% beta 1,5 và 40% beta 0,5 cho 1,1.|60% at beta 1.5 and 40% at 0.5 give 1.1.",
      "trap": "Phái sinh phi tuyến cần độ nhạy và beta phù hợp thời điểm.|Nonlinear derivatives require time-appropriate sensitivities/betas."
    },
    {
      "id": "p2-variance-f",
      "name": "Phương sai một yếu tố khi phần dư trực giao|One-factor variance with orthogonal residual",
      "eq": "σ_i^2=β_i^2×σ_m^2+σ_ε^2",
      "vars": "Cov(ε, Rm)=0; σ và beta cùng kỳ/mô hình; σ eps² là variance riêng.|Cov(ε, Rm)=0, with matching period/model and residual variance σ eps².",
      "example": "β 1,2, σ m 20%, σ ε 18% cho variance 0,09, vol 30%.|β 1.2, σ m 20%, σ ε 18% give variance 0.09 and vol 30%.",
      "trap": "Nếu còn covariance với phần dư phải có phần chéo.|A nonzero residual covariance requires the cross term."
    },
    {
      "id": "p2-capm-f",
      "name": "Tỷ suất yêu cầu CAPM|CAPM required return",
      "eq": "E(R_i)=r_f+β_i×(E(R_m)−r_f)",
      "vars": "rf, E(Rm) cùng kỳ/tiền/cơ sở; beta tương ứng model. E(Ri) là kỳ vọng yêu cầu theo mô hình, không realized chắc chắn.|rf and E(Rm) share horizon/currency/basis with a model-compatible beta; E(Ri) is required expectation, not certain realization.",
      "example": "rf 2%, market 10%, beta 1,2 cho 11,6%.|rf 2%, market 10%, beta 1.2 give 11.6%.",
      "trap": "Premium đã cho thì không trừ rf lần hai.|Do not subtract rf again from a supplied premium."
    },
    {
      "id": "p2-expected-alpha-f",
      "name": "Chênh dự báo với required return|Forecast minus required return",
      "eq": "α_expected=Forecast−R_required",
      "vars": "Forecast là kỳ vọng phân tích riêng; Rrequired là CAPM cùng kỳ/tiền; kết quả dạng return, không bằng chứng đảm bảo định giá sai.|Forecast is your expected return, Rrequired matching CAPM; the return difference does not prove mispricing.",
      "example": "13%−11,6%=1,4 điểm phần trăm.|13%−11.6%=1.4 percentage points.",
      "trap": "Không gọi đây là alpha đã thực nhận.|Do not label it realized alpha."
    },
    {
      "id": "p2-sharpe-f",
      "name": "Sharpe theo tổng vol|Sharpe over total volatility",
      "eq": "Sharpe=frac(R_p−r_f;σ_p)",
      "vars": "Rp mean hoặc realized summary được cho, rf và σ p>0 cùng kỳ/cơ sở; quy ước phí và annualization nhất quán.|Rp is the supplied mean/realized summary, rf and positive σ p share period/basis and fee/annualization conventions.",
      "example": "Rp 12%, rf 2%, σ 20% cho 0,5.|Rp 12%, rf 2%, σ 20% give 0.5.",
      "trap": "Không dùng beta thay vol.|Do not replace volatility with beta."
    },
    {
      "id": "p2-treynor-f",
      "name": "Treynor theo beta|Treynor over beta",
      "eq": "Treynor=frac(R_p−r_f;β_p)",
      "vars": "Rp, rf cùng kỳ/tiền; β p≠0 cùng chuẩn. So thông thường giả định beta dương đáng tin và bối cảnh đa dạng hóa thích hợp.|Rp/rf match horizon/currency, nonzero β p the benchmark; ordinary ranking assumes reliable positive beta and suitable diversification context.",
      "example": "Excess 10% chia 1,2 cho 0,083333 return/beta.|Excess 10% over 1.2 gives 0.083333 return per beta.",
      "trap": "Beta 0 không xác định; beta gần 0/âm không xếp hạng máy móc.|Zero beta is undefined; near-zero/negative beta defeats mechanical ranking."
    },
    {
      "id": "p2-jensen-f",
      "name": "Jensen alpha theo kết quả được cho|Jensen alpha on supplied outcomes",
      "eq": "α_J=R_p−(r_f+β_p×(R_m−r_f))",
      "vars": "Rp/Rm/rf cùng kỳ/cơ sở; beta ước lượng cho benchmark đó; α J là chênh return quan sát, không tự là skill.|Rp/Rm/rf share period/basis and beta matches the benchmark; α J is observed return difference rather than automatic skill.",
      "example": "12%−(2%+1,2 × 8%)=0,4 điểm phần trăm.|12%−(2%+1.2 × 8%)=0.4 percentage points.",
      "trap": "Không dùng raw-return intercept làm α J nếu chưa chuyển đúng mô hình.|Do not substitute a raw-return intercept without the correct model transformation."
    },
    {
      "id": "p2-m2-level-f",
      "name": "M²: mức lợi nhuận đã khớp vol|M²: risk-matched return level",
      "eq": "R_{M²}=r_f+Sharpe_p×σ_m",
      "vars": "σ m là vol benchmark cùng kỳ, Sharpep cùng cơ sở; cho vay/vay tại rf theo mô hình, không chi khác.|σ m is same-period benchmark volatility and Sharpe uses matching conventions; model borrowing/lending at rf, no other costs.",
      "example": "rf 2%, Sharpe 0,5, σ m 15% cho mức 9,5%.|rf 2%, Sharpe 0.5, σ m 15% give level 9.5%.",
      "trap": "Đây mức, không tự chênh với benchmark.|This is the level, not automatically the benchmark difference."
    },
    {
      "id": "p2-m2-relative-f",
      "name": "M²: chênh với benchmark|M²: difference from benchmark",
      "eq": "M²=R_{M²}−R_m",
      "vars": "RM 2 là mức đã khớp vol, Rm return benchmark cùng kỳ/cơ sở; kết quả là chênh return.|RM 2 is the risk-matched level and Rm the matching benchmark return; result is a return difference.",
      "example": "9,5%−10%=−0,5 điểm phần trăm.|9.5%−10%=−0.5 percentage points.",
      "trap": "Không so mức 9,5% với alpha 0,4 điểm như cùng loại số.|Do not treat a 9.5% level and 0.4-point alpha as identical types of measure."
    }
  ],
  "examples": [
    {
      "id": "p2-case-funding",
      "los": [
        1,
        2
      ],
      "title": "Tình huống · Lãi vay phá đường thẳng chung|Case · Borrowing costs change the opportunity line",
      "facts": "P mean 10%, vol 20%; lending rf 2%, y 1,5. So vay 2% theo mô hình với vay 4% thực hiện; không phí khác.|P mean 10%/vol 20%, lending rf 2%, y 1.5. Compare model borrowing 2% with implementation borrowing 4%, no other costs.",
      "answer": "Cùng rf cho mean 14%, vol 30%; vay 4% cho mean 13%, vol vẫn 30% trong giả định không đổi P. Leverage không là alpha; còn margin và hạn mức. Đừng dùng CML liền mạch với cùng rf khi lãi vay khác.|Common rf gives 14% mean/30% vol; borrowing 4% gives 13% mean and still 30% vol at unchanged P. Leverage is not alpha and margin/limits remain. Do not apply one common-rate line to distinct borrowing costs."
    },
    {
      "id": "p2-case-model",
      "los": [
        3,
        4,
        5
      ],
      "title": "Tình huống · Raw intercept khác Jensen|Case · A raw intercept is not Jensen alpha",
      "facts": "Raw-return model α 1%, β 1,2, Rm−5%, ε 2%. Riêng risk decomposition σ m 20%, σ ε 18%, Cov(ε, Rm)=0 và cùng β.|Raw-return model α 1%, β 1.2, Rm−5%, ε 2%. Separately decompose risk with σ m 20%, σ ε 18%, Cov(ε, Rm)=0 and the same beta.",
      "answer": "Ri−3%; systematic variance 0,0576, residual 0,0324, total 0,09, vol 30%. Intercept 1% không tự là Jensen; cần mô hình excess/raw và rf phù hợp. Nếu residual không trực giao thì cần cross covariance.|Ri−3%; systematic variance 0.0576 plus residual 0.0324 gives 0.09 and vol 30%. Intercept 1% is not automatically Jensen; align raw/excess conventions and rf. Nonorthogonal residuals require the covariance cross term."
    },
    {
      "id": "p2-case-capm",
      "los": [
        6,
        7,
        8
      ],
      "title": "Tình huống · Forecast cao hơn tỷ suất yêu cầu|Case · A forecast above required return",
      "facts": "rf 2%, market expected 10%, β 1,2 cùng kỳ/tiền. Dự báo phân tích 13%, chưa có chi, sai số hoặc dữ liệu xác minh.|rf 2%, expected market 10%, β 1.2 on one horizon/currency. Analyst forecast 13%, without cost, uncertainty or validation evidence.",
      "answer": "CAPM required 11,6%, expected alpha 1,4 điểm. Có thể gọi trên SML theo input, không tự đủ khuyến nghị. Cần kiểm tra forecast, beta, giá và điều kiện khiến luận điểm sai.|CAPM required 11.6%, expected alpha 1.4 points. It is above the SML under inputs, not sufficient for an automatic recommendation. Test forecasts, beta, price and thesis falsifiers."
    },
    {
      "id": "p2-case-appraisal",
      "los": [
        9
      ],
      "title": "Tình huống · Jensen dương mà M²-relative âm|Case · Positive Jensen with negative relative M²",
      "facts": "Rp 12%, σ p 20%, β p 1,2; Rm 10%, σ m 15%, rf 2%, cùng kỳ/cơ sở/phí. Giả định chuẩn hóa qua rf chung, không dòng khác.|Rp 12%, σ p 20%, β p 1.2; Rm 10%, σ m 15%, rf 2%, matching period/basis/fees. Standardize using common rf with no other flows.",
      "answer": "Sharpe P 0,5; Treynor 0,083333 return/beta; Jensen+0,4 điểm. M² level 9,5%, relative−0,5 điểm. Benchmark Sharpe 0,533333. Kết quả không mâu thuẫn: beta và total vol là hai thước đo khác.|P Sharpe 0.5, Treynor 0.083333 return/beta, Jensen+0.4 points. M² level 9.5%, relative−0.5 points; benchmark Sharpe 0.533333. These are consistent because beta and total volatility measure different risks."
    },
    {
      "id": "p2-case-beta",
      "los": [
        5,
        6
      ],
      "title": "Tình huống · Beta không là correlation hay xác suất|Case · Beta is not correlation or a probability",
      "facts": "Asset vol 30%, market vol 20%, ρ 0,8; dữ liệu cùng kỳ/tiền và có variance thị trường dương. Báo cáo gọi 0,8 là beta và 1,2 là xác suất thắng 120%.|Asset vol 30%, market 20%, ρ 0.8 with matched data and positive market variance. A report calls 0.8 beta and 1.2 a 120% success probability.",
      "answer": "Cov 0,048, beta 1,2. Beta không đơn vị và có thể vượt 1; correlation bị chặn trong−1 đến 1; không số nào tự là xác suất thắng. Cần nêu market proxy và sai số ước lượng.|Covariance 0.048, beta 1.2. Beta is dimensionless and can exceed 1; correlation is bounded−1 to 1; neither is a success probability. State the market proxy and estimation uncertainty."
    },
    {
      "id": "p2-case-choice",
      "los": [
        1,
        2,
        3,
        8,
        9
      ],
      "title": "Tình huống · Chọn chỉ tiêu phù hợp vai trò|Case · Choose measures for the portfolio role",
      "facts": "Một quỹ là toàn bộ tài sản rủi ro của khách, quỹ kia chỉ là sleeve trong danh mục rộng. Hai báo cáo khác tiền tệ, kỳ và phí; một beta gần 0. Chỉ có ba con số đẹp về Sharpe, Treynor và alpha.|One fund is a client’s whole risky holding, another a sleeve in diversified wealth. Reports differ in currency, horizon and fees, with one near-zero beta. Only attractive Sharpe, Treynor and alpha figures are supplied.",
      "answer": "Chưa so được. Khớp dữ liệu/benchmark, xem xét tổng rủi ro khi quỹ là toàn bộ tài sản rủi ro, và beta phù hợp khi quỹ là một phần danh mục đã đa dạng hóa, đồng thời stress tail/liquidity. Treynor gần β 0 bất ổn; không chọn số lớn nhất bỏ ngữ cảnh.|Comparison is premature. Align data/benchmarks, consider total risk for the whole holding and appropriate beta for a diversified sleeve, and stress tails/liquidity. Treynor near zero beta is unstable; do not choose the largest number without context."
    }
  ],
  "questions": [
    {
      "id": "p2-q01",
      "los": 1,
      "question": "P kỳ vọng 10%, rf chung 2%, y=1,5. Lợi nhuận kết hợp kỳ vọng, phần trăm?|P expected return 10%, common rf 2%, y=1.5. Complete expected return, percent?",
      "options": [
        "14|14",
        "15|15",
        "13|13"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 2%+1,5 ×(10%−2%)=14%; nợ tài trợ 50% vốn chủ.|Numerical enrichment for a descriptive outcome. 2%+1.5 ×(10%−2%)=14%; borrowing funds 50% of initial equity.",
      "type": "numerical"
    },
    {
      "id": "p2-q02",
      "los": 1,
      "question": "P có vol 20%, tài sản phi rủi ro chắc chắn, y=1,5. Vol kết hợp, phần trăm?|P volatility 20%, a certain risk-free asset, y=1.5. Complete volatility, percent?",
      "options": [
        "30|30",
        "20|20",
        "10|10"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Vol bằng trị tuyệt đối y nhân vol P trong mô hình này.|Numerical enrichment for a descriptive outcome. Volatility is absolute y times P volatility under this model.",
      "type": "numerical"
    },
    {
      "id": "p2-q03",
      "los": 1,
      "question": "P kỳ vọng 10%, y=1,5 nhưng chi phí vay 4%. Lợi nhuận kết hợp kỳ vọng, phần trăm?|P expected return 10%, y=1.5, borrowing costs 4%. Complete expected return, percent?",
      "options": [
        "13|13",
        "14|14",
        "11|11"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 1,5 × 10%−0,5 × 4%=13%; không dùng lãi cho vay 2% cho khoản nợ này.|Numerical enrichment for a descriptive outcome. 1.5 × 10%−0.5 × 4%=13%; do not apply a 2% lending rate to this borrowing.",
      "type": "numerical"
    },
    {
      "id": "p2-q04",
      "los": 1,
      "question": "Trước khi dùng leverage ngoài đời cần kiểm tra điều gì?|What must be checked before using real-world leverage?",
      "options": [
        "Giới hạn, phí vay, tài sản bảo đảm và margin call|Limits, borrowing cost, collateral and margin calls",
        "Chỉ lợi nhuận bình quân|Only average return",
        "Chỉ tên quỹ|Only the fund name"
      ],
      "correct": 0,
      "explanation": "Tài trợ và thanh khoản có thể buộc bán khi lỗ.|Funding and liquidity can force sales after losses.",
      "type": "application"
    },
    {
      "id": "p2-q05",
      "los": 2,
      "question": "Phát biểu nào phân biệt CAL và CML?|Which statement distinguishes CAL from CML?",
      "options": [
        "CAL dùng danh mục rủi ro đã chọn; CML dùng thị trường hiệu quả trong mô hình|A CAL uses a chosen risky portfolio; the CML uses the efficient market portfolio under the model",
        "Mọi CAL là CML|Every CAL is the CML",
        "CML dùng beta làm trục ngang|The CML has beta on its horizontal axis"
      ],
      "correct": 0,
      "explanation": "Cả hai dùng độ lệch chuẩn toàn phần; điều kiện của danh mục rủi ro khác nhau.|Both use total standard deviation; the risky portfolio condition differs.",
      "type": "application"
    },
    {
      "id": "p2-q06",
      "los": 2,
      "question": "E(RM)=10%, rf=2%, σ M=15%. Độ dốc CML theo tỷ lệ thập phân?|E(RM)=10%, rf=2%, market volatility 15%. CML slope using decimal rates?",
      "options": [
        "0,533333|0.533333",
        "0,666667|0.666667",
        "0,08|0.08"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. (0,10−0,02)/0,15≈0,533333; đây là phần bù mỗi đơn vị vol.|Numerical enrichment for a descriptive outcome. (0.10−0.02)/0.15≈0.533333, excess return per unit of volatility.",
      "type": "numerical"
    },
    {
      "id": "p2-q07",
      "los": 2,
      "question": "SML dùng thước đo rủi ro và tập đối tượng nào trong CAPM?|Which risk measure and claims does the SML use under CAPM?",
      "options": [
        "Beta; tài sản riêng và danh mục theo mô hình|Beta; individual assets and portfolios under the model",
        "Vol; chỉ danh mục hiệu quả|Volatility; efficient portfolios only",
        "Xác suất thắng; mọi giao dịch|Win probability; every trade"
      ],
      "correct": 0,
      "explanation": "SML không dùng tổng vol làm biến rủi ro.|The SML does not use total volatility as its risk coordinate.",
      "type": "application"
    },
    {
      "id": "p2-q08",
      "los": 2,
      "question": "Một cổ phiếu có rủi ro riêng lớn có bắt buộc nằm trên CML không?|Must a stock with substantial specific risk lie on the CML?",
      "options": [
        "Không; CML áp dụng các kết hợp hiệu quả theo điều kiện mô hình|No; the CML describes efficient combinations under its conditions",
        "Có vì mọi tài sản dùng tổng vol|Yes because every asset uses total volatility",
        "Có nếu beta dương|Yes whenever beta is positive"
      ],
      "correct": 0,
      "explanation": "Tài sản riêng có thể được xét trên SML mà không thuộc CML.|An individual asset can be evaluated on the SML without lying on the CML.",
      "type": "application"
    },
    {
      "id": "p2-q09",
      "los": 3,
      "question": "Rủi ro riêng của một nhà máy thường có thể giảm bằng cách nào?|How can plant-specific risk generally be reduced?",
      "options": [
        "Đa dạng hóa thích hợp qua các rủi ro riêng không cùng biến động mạnh|Suitable diversification across specific risks that do not strongly co-move",
        "Đổi tên danh mục|Rename the portfolio",
        "Chỉ tăng beta|Only raise beta"
      ],
      "correct": 0,
      "explanation": "Đếm nhiều mã cùng một yếu tố chưa đủ.|More tickers with a common exposure need not achieve this.",
      "type": "application"
    },
    {
      "id": "p2-q10",
      "los": 3,
      "question": "CAPM không trả phần bù riêng cho rủi ro idiosyncratic nghĩa là gì?|What does no separate CAPM premium for idiosyncratic risk mean?",
      "options": [
        "Mô hình không định giá phần có thể đa dạng hóa; khoản lỗ vẫn có thể xảy ra|The model does not price diversifiable risk separately; losses can still occur",
        "Khoản lỗ riêng không gây hại|Specific losses cannot hurt",
        "Rủi ro riêng luôn bằng 0|Specific risk is always zero"
      ],
      "correct": 0,
      "explanation": "Không được định giá khác với không nguy hiểm cho người nắm tập trung.|Unpriced does not mean harmless for a concentrated investor.",
      "type": "application"
    },
    {
      "id": "p2-q11",
      "los": 3,
      "question": "Beta 1,2; σ M=20%; σ ε=18%; residual không tương quan thị trường. Tổng phương sai thập phân bình phương?|Beta 1.2, market vol 20%, residual vol 18%, with orthogonal residual. Total variance in squared-decimal units?",
      "options": [
        "0,09|0.09",
        "0,42|0.42",
        "0,0576|0.0576"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 1,2²× 0,20²+0,18²=0,09; tổng vol 30%.|Numerical enrichment for a descriptive outcome. 1.2²× 0.20²+0.18²=0.09; total volatility is 30%.",
      "type": "numerical"
    },
    {
      "id": "p2-q12",
      "los": 3,
      "question": "Tài sản chiếm 90% tài sản ròng khách hàng có beta thấp. Kết luận phù hợp?|An asset is 90% of client wealth and has low beta. Appropriate conclusion?",
      "options": [
        "Vẫn kiểm tra tập trung, rủi ro riêng, thanh khoản và nghĩa vụ|Still examine concentration, specific risk, liquidity and liabilities",
        "Không có rủi ro đáng kể|There is no material risk",
        "Beta thấp bảo đảm giữ vốn|Low beta guarantees capital preservation"
      ],
      "correct": 0,
      "explanation": "Beta không bao phủ toàn bộ khả năng mất tiền.|Beta does not capture every source of financial loss.",
      "type": "application"
    },
    {
      "id": "p2-q13",
      "los": 4,
      "question": "Mô hình raw-return: α=1%, β=1,2, RM=−5%, ε=2%. Ri thực hiện, phần trăm?|Raw-return model: intercept 1%, beta 1.2, RM=−5%, residual 2%. Realized Ri, percent?",
      "options": [
        "−3|−3",
        "−5|−5",
        "9|9"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 1%+1,2 ×(−5%)+2%=−3%.|Numerical enrichment for a descriptive outcome. 1%+1.2 ×(−5%)+2%=−3%.",
      "type": "numerical"
    },
    {
      "id": "p2-q14",
      "los": 4,
      "question": "Hệ số chặn trong hồi quy raw Ri lên RM có luôn là Jensen alpha không?|Is the raw-return regression intercept always Jensen alpha?",
      "options": [
        "Không; phải phân biệt raw và excess return, rf cùng cơ sở|No; distinguish raw and excess returns and align rf",
        "Có theo định nghĩa ở mọi dữ liệu|Yes by definition in all data",
        "Có nếu beta lớn hơn 1|Yes if beta exceeds 1"
      ],
      "correct": 0,
      "explanation": "Với rf không đổi, intercept excess bằng intercept raw trừ (1−beta)×rf.|With constant rf, excess-return intercept equals raw intercept minus (1−beta)×rf.",
      "type": "application"
    },
    {
      "id": "p2-q15",
      "los": 4,
      "question": "Muốn dùng σ i²=β²σ M²+σ ε² cần điều kiện nào?|What condition supports σ i²=β²σ M²+σ ε²?",
      "options": [
        "Covariance giữa residual và thị trường bằng 0|Zero covariance between residual and market",
        "Residual và thị trường correlation 1|Residual and market correlation one",
        "Mọi return luôn dương|Every return is positive"
      ],
      "correct": 0,
      "explanation": "Nếu không, phương sai có thêm phần chéo.|Otherwise a cross term remains in the variance.",
      "type": "application"
    },
    {
      "id": "p2-q16",
      "los": 4,
      "question": "R² cao trong mẫu chứng minh điều gì?|What does high in-sample R² establish?",
      "options": [
        "Mô hình giải thích tỷ trọng phương sai lớn trong mẫu; chưa chứng minh nhân quả/dự báo|The model explains a large variance share in sample, without proving causality or forecast accuracy",
        "Mọi giao dịch lời|Every trade is profitable",
        "CAPM chắc chắn đúng|CAPM is certainly correct"
      ],
      "correct": 0,
      "explanation": "Fit thống kê và giá trị mô hình cần tách riêng.|Statistical fit and model validity are separate.",
      "type": "application"
    },
    {
      "id": "p2-q17",
      "los": 5,
      "question": "Cov(i, M)=0,048; Var(M)=0,04. Beta?|Cov(i, M)=0.048; Var(M)=0.04. Beta?",
      "options": [
        "1,2|1.2",
        "0,192|0.192",
        "0,8|0.8"
      ],
      "correct": 0,
      "explanation": "0,048/0,04=1,2; cùng kỳ và đơn vị.|0.048/0.04=1.2 using matched periods and units.",
      "type": "numerical"
    },
    {
      "id": "p2-q18",
      "los": 5,
      "question": "ρ=0,8; σ i=30%; σ M=20%. Beta?|Correlation 0.8, asset vol 30%, market vol 20%. Beta?",
      "options": [
        "1,2|1.2",
        "0,8|0.8",
        "0,533333|0.533333"
      ],
      "correct": 0,
      "explanation": "0,8 × 0,30/0,20=1,2.|0.8 × 0.30/0.20=1.2.",
      "type": "numerical"
    },
    {
      "id": "p2-q19",
      "los": 5,
      "question": "Danh mục trọng số 60%/40%, beta 1,5/0,5 cùng benchmark. Beta danh mục?|Portfolio weights 60%/40%, betas 1.5/0.5 against the same benchmark. Portfolio beta?",
      "options": [
        "1,1|1.1",
        "1|1",
        "2|2"
      ],
      "correct": 0,
      "explanation": "0,6 × 1,5+0,4 × 0,5=1,1.|0.6 × 1.5+0.4 × 0.5=1.1.",
      "type": "numerical"
    },
    {
      "id": "p2-q20",
      "los": 5,
      "question": "Beta 1,2 có nghĩa xác suất lời 120% không?|Does beta 1.2 mean a 120% probability of profit?",
      "options": [
        "Không; đó là độ nhạy tuyến tính theo benchmark và mô hình|No; it is model- and benchmark-specific linear sensitivity",
        "Có|Yes",
        "Là mức lỗ tối đa 1,2%|It is a maximum loss of 1.2%"
      ],
      "correct": 0,
      "explanation": "Beta khác correlation, xác suất và giới hạn lỗ.|Beta differs from correlation, probability and a loss bound.",
      "type": "application"
    },
    {
      "id": "p2-q21",
      "los": 6,
      "question": "Điều kiện nào thuộc CAPM nền tảng?|Which condition belongs to baseline CAPM?",
      "options": [
        "Kỳ vọng đồng nhất, lựa chọn mean–variance và thị trường không ma sát theo mô hình|Homogeneous expectations, mean–variance choice and frictionless markets under the model",
        "Mọi nhà đầu tư có cùng A|All investors have identical risk aversion",
        "Mọi cổ phiếu có cùng beta|All stocks have identical beta"
      ],
      "correct": 0,
      "explanation": "Nhà đầu tư vẫn có mức ngại rủi ro khác nhau.|Investors can still have different risk aversion.",
      "type": "application"
    },
    {
      "id": "p2-q22",
      "los": 6,
      "question": "Một chỉ số cổ phiếu đại diện có phải toàn bộ market portfolio lý thuyết?|Is an equity index necessarily the full theoretical market portfolio?",
      "options": [
        "Không; thường chỉ là proxy cho một tập tài sản|No; it is typically a proxy for a subset of assets",
        "Có nếu tên có chữ market|Yes if its name includes market",
        "Có nếu nắm 10 cổ phiếu|Yes if it holds ten stocks"
      ],
      "correct": 0,
      "explanation": "Lý thuyết nói tập tài sản rủi ro rộng trong điều kiện mô hình.|Theory refers to a broad risky-asset opportunity set under its assumptions.",
      "type": "application"
    },
    {
      "id": "p2-q23",
      "los": 6,
      "question": "CAPM expected return có bảo đảm realized return đúng số đó năm tới?|Does CAPM expected return guarantee the same realized return next year?",
      "options": [
        "Không; cả bất định kết quả và rủi ro mô hình vẫn tồn tại|No; outcome uncertainty and model risk remain",
        "Có nếu beta chính xác|Yes if beta is precise",
        "Có nếu rf dương|Yes if rf is positive"
      ],
      "correct": 0,
      "explanation": "Yêu cầu cân bằng mô hình không là dòng tiền cam kết.|An equilibrium required return is not a contractual cash promise.",
      "type": "application"
    },
    {
      "id": "p2-q24",
      "los": 6,
      "question": "rf=2%, E(RM)=10%. Độ dốc SML theo phần trăm lợi nhuận cho mỗi beta?|rf=2%, E(RM)=10%. SML slope in return percent per beta?",
      "options": [
        "8|8",
        "10|10",
        "12|12"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. Market risk premium=10%−2%=8%.|Numerical enrichment for a descriptive outcome. Market risk premium is 10%−2%=8%.",
      "type": "numerical"
    },
    {
      "id": "p2-q25",
      "los": 7,
      "question": "rf=2%, E(RM)=10%, beta 1,2. CAPM return phần trăm?|rf=2%, E(RM)=10%, beta 1.2. CAPM return, percent?",
      "options": [
        "11,6|11.6",
        "14|14",
        "9,6|9.6"
      ],
      "correct": 0,
      "explanation": "2%+1,2 × 8%=11,6%.|2%+1.2 × 8%=11.6%.",
      "type": "numerical"
    },
    {
      "id": "p2-q26",
      "los": 7,
      "question": "Đề cho thẳng market risk premium 8%, rf=2%, beta 1,2. CAPM phần trăm?|Market risk premium is supplied directly as 8%, rf=2%, beta 1.2. CAPM return, percent?",
      "options": [
        "11,6|11.6",
        "9,2|9.2",
        "13,6|13.6"
      ],
      "correct": 0,
      "explanation": "Không trừ rf thêm lần nữa khỏi phần bù 8%.|Do not subtract rf a second time from the 8% premium.",
      "type": "numerical"
    },
    {
      "id": "p2-q27",
      "los": 7,
      "question": "rf=2%, market premium 8%, beta −0,5. CAPM return phần trăm?|rf=2%, market premium 8%, beta −0.5. CAPM return, percent?",
      "options": [
        "−2|−2",
        "6|6",
        "2|2"
      ],
      "correct": 0,
      "explanation": "2%−0,5 × 8%=−2%; đây là kỳ vọng theo mô hình, không lỗ chắc chắn.|2%−0.5 × 8%=−2%; this is a model expectation, not a certain loss.",
      "type": "numerical"
    },
    {
      "id": "p2-q28",
      "los": 7,
      "question": "rf=2%, E(RM)=10%, beta 1. CAPM return phần trăm?|rf=2%, E(RM)=10%, beta one. CAPM return, percent?",
      "options": [
        "10|10",
        "8|8",
        "12|12"
      ],
      "correct": 0,
      "explanation": "Beta 1 cho đúng lợi nhuận kỳ vọng thị trường theo mô hình.|Beta one gives the market expected return under the model.",
      "type": "numerical"
    },
    {
      "id": "p2-q29",
      "los": 8,
      "question": "Dự báo 13%, CAPM required 11,6%. Expected alpha, điểm phần trăm?|Forecast 13%, CAPM required 11.6%. Expected alpha, percentage points?",
      "options": [
        "1,4|1.4",
        "11,6|11.6",
        "24,6|24.6"
      ],
      "correct": 0,
      "explanation": "Minh họa tính toán mở rộng cho mục tiêu mô tả. 13−11,6=1,4 điểm phần trăm; chưa trừ phí nếu dự báo là gross.|Numerical enrichment for a descriptive outcome. 13−11.6=1.4 percentage points, before fees if the forecast is gross.",
      "type": "numerical"
    },
    {
      "id": "p2-q30",
      "los": 8,
      "question": "Tài sản ở trên SML dựa trên dự báo riêng cho phép kết luận gì?|What does an asset above the SML under your forecast imply?",
      "options": [
        "Expected alpha dương theo mô hình/dự báo đang dùng|Positive expected alpha conditional on that model and forecast",
        "Giá chắc chắn tăng ngay|Price certainly rises immediately",
        "Không cần kiểm tra beta|Beta needs no checking"
      ],
      "correct": 0,
      "explanation": "Thử độ nhạy giả định, chi phí và bằng chứng bác bỏ trước quyết định.|Test assumptions, costs and disconfirming evidence before deciding.",
      "type": "application"
    },
    {
      "id": "p2-q31",
      "los": 8,
      "question": "Giữ nguyên dòng tiền kỳ vọng, tăng discount rate thường tác động PV thế nào với dòng tiền dương?|Holding expected positive cash flows fixed, how does a higher discount rate affect PV?",
      "options": [
        "Giảm PV, các yếu tố khác không đổi|Reduces PV, other things equal",
        "Tăng PV chắc chắn|Certainly increases PV",
        "Không đổi theo định nghĩa|Unchanged by definition"
      ],
      "correct": 0,
      "explanation": "Tách thay đổi tỷ suất yêu cầu khỏi thay đổi dự báo dòng tiền.|Separate required-return changes from changes in forecast cash flows.",
      "type": "application"
    },
    {
      "id": "p2-q32",
      "los": 8,
      "question": "Expected alpha 1,4 điểm phần trăm có tự là lệnh mua không?|Is expected alpha of 1.4 percentage points automatically a buy instruction?",
      "options": [
        "Không; còn sai số, phí, ràng buộc và mục tiêu|No; errors, fees, constraints and objectives still matter",
        "Có, bỏ qua mọi điều kiện|Yes, regardless of conditions",
        "Có vì alpha luôn thực hiện được|Yes because alpha is always realized"
      ],
      "correct": 0,
      "explanation": "Kết luận định giá là có điều kiện.|Valuation conclusions are conditional.",
      "type": "application"
    },
    {
      "id": "p2-q33",
      "los": 9,
      "question": "RP=12%, rf=2%, σ P=20%, cùng một năm. Sharpe?|RP=12%, rf=2%, σ P=20%, all for one year. Sharpe?",
      "options": [
        "0,5|0.5",
        "0,6|0.6",
        "0,1|0.1"
      ],
      "correct": 0,
      "explanation": "(0,12−0,02)/0,20=0,5.|(0.12−0.02)/0.20=0.5.",
      "type": "numerical"
    },
    {
      "id": "p2-q34",
      "los": 9,
      "question": "RP=12%, rf=2%, beta 1,2. Treynor, lợi nhuận thập phân mỗi beta?|RP=12%, rf=2%, beta 1.2. Treynor, decimal return per beta?",
      "options": [
        "0,083333|0.083333",
        "8,333333|8.333333",
        "0,5|0.5"
      ],
      "correct": 0,
      "explanation": "0,10/1,2≈0,083333; tương đương 8,333333 điểm phần trăm mỗi beta.|0.10/1.2≈0.083333, equivalent to 8.333333 percentage points per beta.",
      "type": "numerical"
    },
    {
      "id": "p2-q35",
      "los": 9,
      "question": "RP=12%, RM=10%, rf=2%, beta 1,2. Jensen alpha, điểm phần trăm?|RP=12%, RM=10%, rf=2%, beta 1.2. Jensen alpha, percentage points?",
      "options": [
        "0,4|0.4",
        "1,4|1.4",
        "−0,5|−0.5"
      ],
      "correct": 0,
      "explanation": "12−[2+1,2 ×(10−2)]=0,4 điểm phần trăm.|12−[2+1.2 ×(10−2)]=0.4 percentage points.",
      "type": "numerical"
    },
    {
      "id": "p2-q36",
      "los": 9,
      "question": "RP=12%, σ P=20%, RM=10%, σ M=15%, rf=2%. M² tương đối benchmark, điểm phần trăm?|RP=12%, σ P=20%, RM=10%, σ M=15%, rf=2%. Benchmark-relative M², percentage points?",
      "options": [
        "−0,5|−0.5",
        "9,5|9.5",
        "0,4|0.4"
      ],
      "correct": 0,
      "explanation": "Sharpe 0,5; mức M²=2%+0,5 × 15%=9,5%; chênh benchmark 9,5−10=−0,5 điểm phần trăm.|Sharpe 0.5; M² return level=2%+0.5 × 15%=9.5%; benchmark difference=9.5−10=−0.5 percentage points.",
      "type": "numerical"
    }
  ],
  "losLinks": [
    [
      [
        "p2-funding-c"
      ],
      [
        "p2-mix-return-f",
        "p2-mix-vol-f",
        "p2-borrow-f"
      ]
    ],
    [
      [
        "p2-cml-c",
        "p2-sml-c"
      ],
      []
    ],
    [
      [
        "p2-system-c",
        "p2-idio-c",
        "p2-decomp-c"
      ],
      [
        "p2-variance-f"
      ]
    ],
    [
      [
        "p2-model-c",
        "p2-decomp-c"
      ],
      [
        "p2-market-f",
        "p2-variance-f"
      ]
    ],
    [
      [
        "p2-beta-c",
        "p2-decomp-c"
      ],
      [
        "p2-beta-cov-f",
        "p2-beta-corr-f",
        "p2-beta-port-f"
      ]
    ],
    [
      [
        "p2-capm-c",
        "p2-premium-c"
      ],
      []
    ],
    [
      [
        "p2-premium-c",
        "p2-capm-c"
      ],
      [
        "p2-capm-f"
      ]
    ],
    [
      [
        "p2-expected-alpha-c",
        "p2-sml-c"
      ],
      [
        "p2-expected-alpha-f"
      ]
    ],
    [
      [
        "p2-sharpe-c",
        "p2-treynor-c",
        "p2-jensen-c",
        "p2-m2-c",
        "p2-consistency-c"
      ],
      [
        "p2-sharpe-f",
        "p2-treynor-f",
        "p2-jensen-f",
        "p2-m2-level-f",
        "p2-m2-relative-f"
      ]
    ]
  ],
  "recall": "Tại sao Jensen alpha dương nhưng M² tương đối âm vẫn có thể nhất quán?|Why can positive Jensen alpha coexist with negative benchmark-relative M²?",
  "recallAnswer": "Jensen so lợi nhuận với yêu cầu theo beta; M² so lợi nhuận đã khớp tổng vol với benchmark. Hai thước đo điều chỉnh rủi ro khác nhau nên có thể xếp hạng khác. Khớp kỳ, tiền tệ, phí và vai trò danh mục trước khi so.|Jensen compares return with a beta-based requirement; M² compares a total-volatility-matched return with the benchmark. Different risk adjustments can give different rankings. Align period, currency, fees and portfolio role first."
});})();
