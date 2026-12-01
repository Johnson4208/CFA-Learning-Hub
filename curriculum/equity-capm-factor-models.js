/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "equity",
  "id": "equity-capm-factor-models",
  "batch": 49,
  "pdfPage": 17,
  "moduleTitle": "The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models",
  "title": "CAPM, market model và các mô hình nhân tố|The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models",
  "lead": "Tách suất sinh lời yêu cầu khỏi lợi suất thực nhận, beta khỏi tương quan và một phương trình hồi quy khỏi kết luận định giá.|Separate required from realized return, beta from correlation and a regression equation from a pricing conclusion.",
  "refs": [
    [
      "CFA · Portfolio Risk and Return: Part II (2026 supporting reading)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-2"
    ],
    [
      "CFA · Using Multifactor Models (2026 Level II supplementary mechanics)",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/using-multifactor-models"
    ]
  ],
  "outcomes": [
    "Ước tính và phản biện suất vốn chủ bằng CAPM cùng thông tin market model.|Estimate and challenge equity required returns using CAPM and market-model information.",
    "Giải thích APT và vai trò mô hình đa nhân tố trong phân tích cổ phiếu.|Explain APT and the role of multifactor models in equity analysis."
  ],
  "losLinks": [
    [
      [
        "eqfm-capm",
        "eqfm-beta",
        "eqfm-systematic",
        "eqfm-market",
        "eqfm-alpha",
        "eqfm-estimate"
      ],
      [
        "eqfm-capm-formula",
        "eqfm-beta-cov",
        "eqfm-beta-rho",
        "eqfm-raw",
        "eqfm-alpha-convert",
        "eqfm-rsquare"
      ]
    ],
    [
      [
        "eqfm-apt",
        "eqfm-premium",
        "eqfm-factor"
      ],
      [
        "eqfm-apt-formula",
        "eqfm-factor-return"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "eqfm-capm-section",
      "title": "1. Suất yêu cầu là chi phí cơ hội có rủi ro|1. Required return is a risk-adjusted opportunity cost",
      "text": "CAPM dùng risk-free rate cộng beta nhân equity market risk premium để ước tính suất vốn chủ trong mô hình. Đó là suất kỳ vọng cân bằng hoặc yêu cầu phù hợp rủi ro hệ thống theo giả định, không là cổ tức cam kết hay return chắc nhận năm tới. Giá trị DCF nhạy với ke nên phải giải thích tiền tệ, thời hạn và cơ sở nominal/real của các đầu vào. Không dùng một mức risk-free USD cho cash flow VND danh nghĩa mà bỏ mọi điều chỉnh chỉ vì số liệu dễ lấy.|CAPM adds a beta-scaled equity market risk premium to a risk-free rate to estimate equity cost under the model. This is an equilibrium expected or required return for systematic exposure, not a promised dividend or guaranteed next-year result. DCF sensitivity to ke requires explaining currency, horizon and nominal/real basis. Do not pair an unadjusted USD risk-free rate with nominal VND cash flows merely because the data are convenient."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-assumptions",
      "title": "2. Vì sao mô hình chỉ trả phần bù cho systematic risk?|2. Why does the model price systematic risk?",
      "text": "Trong khung chuẩn, nhà đầu tư quan tâm mean-variance, có cùng chân trời và kỳ vọng theo giả định, tiếp cận tài sản thị trường và lãi phi rủi ro trong điều kiện lý tưởng. Rủi ro riêng có thể giảm qua đa dạng hóa nên không nhận phần bù riêng trong CAPM; rủi ro đồng biến thị trường còn lại mới được định giá. Thị trường lý thuyết gồm toàn bộ tài sản rủi ro, trong thực hành thường dùng chỉ số làm proxy. Chi phí giao dịch, giới hạn vay, thông tin và hành vi thực tế làm giả định không hoàn hảo. Hiểu giả định giúp dùng mô hình có giới hạn, không biến nó thành cam kết chính xác.|In the standard framework, investors use mean-variance choices with common horizons and expectations under ideal access to market assets and risk-free borrowing/lending. Diversifiable risk earns no separate CAPM premium; market co-movement is priced. The theoretical market contains all risky assets, while practice uses index proxies. Trading costs, borrowing limits, information and behavior weaken ideal assumptions. Understanding assumptions supports bounded use rather than claims of exact prediction."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-beta-section",
      "title": "3. Beta là một độ dốc có đơn vị tương thích|3. Beta is a slope on matched returns",
      "text": "Beta bằng covariance lợi suất cổ phiếu và thị trường chia variance thị trường; tương đương rho nhân sigma cổ phiếu trên sigma thị trường. Tương quan bị chặn từ −1 đến 1, beta thì không. Cổ phiếu tương quan 0,6 nhưng biến động gấp đôi thị trường có beta 1,2. Beta 1 không có nghĩa mọi tháng lợi suất bằng thị trường: residual còn có thể lớn. Đính chính CFA 26/10/2026 sửa định nghĩa nhầm tương quan riêng; luôn kiểm tra cả tỷ lệ biến động và benchmark.|Beta is stock-market return covariance divided by market variance, equivalently correlation times the volatility ratio. Correlation lies between −1 and 1; beta need not. A stock correlated .6 with twice market volatility has beta 1.2. Beta 1 does not mean equal monthly returns because residual variation can remain large. The 26 October 2026 CFA correction removes a correlation-only definition; check volatility scaling and benchmark."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-estimation",
      "title": "4. Ước lượng beta không phải một hằng số tự nhiên|4. Estimated beta is not a natural constant",
      "text": "Chọn benchmark, tần suất, cửa sổ và xử lý cổ tức, split, tiền tệ nhất quán. Một hãng đổi từ sản xuất ổn định sang dịch vụ chu kỳ hoặc tăng nợ có thể có beta tương lai khác lịch sử. Thị trường ít giao dịch tạo độ trễ giá; mẫu ngắn làm sai số lớn. Không chọn cửa sổ chỉ vì cho beta thấp để tăng DCF. Nếu dùng beta peer hoặc điều chỉnh leverage, cần giả định và phương pháp riêng được giải thích; đây không là phép thay dữ liệu tùy ý. Báo dải và độ nhạy thay vì nhiều chữ số thập phân giả chính xác.|Match benchmark, frequency, window, dividends, splits and currency. A shift from stable production to cyclical services or higher debt can change future beta. Thin trading creates stale-price effects; short samples increase estimation error. Do not select windows to minimize beta and raise DCF. Peer or leverage-adjusted betas require their own stated methods and assumptions rather than arbitrary substitution. Report ranges and sensitivities instead of spurious decimal precision."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-market-section",
      "title": "5. Market model mô tả gì?|5. What does the market model describe?",
      "text": "Raw-return market model viết return cổ phiếu bằng intercept a cộng beta nhân return chỉ số cộng residual. Hồi quy lịch sử ước lượng quan hệ đồng biến trong mẫu. Để dự báo tương lai, bạn cần expected market return, giả định hệ số bền và residual kỳ vọng bằng không; output là một forecast có điều kiện. Nó không tự là suất yêu cầu cân bằng. Muốn dùng thông tin đó cho cost of equity, thường lấy beta vào một mô hình định giá như CAPM, hoặc phải biện minh rõ kỳ vọng alpha và khung yêu cầu return khác.|A raw-return market model expresses stock return as intercept a plus beta times index return plus a residual. Historical regression estimates sample co-movement. Forward prediction additionally needs expected market return, coefficient stability and zero expected residual; the output is conditional. It is not automatically an equilibrium required return. For equity cost, one can use estimated beta in a pricing model such as CAPM, or explicitly justify an alpha expectation and another required-return framework."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-alpha-section",
      "title": "6. Intercept raw khác alpha của excess return|6. Raw intercept differs from excess-return alpha",
      "text": "Nếu risk-free không đổi cùng kỳ, chuyển raw model sang excess return cho alpha bằng a cộng (beta−1) nhân rf. Vì thế raw intercept 1%, beta 1,2 và rf 3% cho excess alpha 1,6%, không phải 1%. CAPM alpha bằng không sẽ tương ứng raw intercept rf×(1−beta) trong quan hệ kỳ vọng lý tưởng. Khi rf biến động hoặc mẫu và tần suất khác, không áp công thức chuyển đơn giản vô điều kiện. Luôn nêu phương trình dùng raw hay excess để người học không cộng risk-free hai lần.|With a constant same-period risk-free rate, converting the raw model to excess returns gives alpha equal to a plus (beta−1)rf. Thus raw intercept 1%, beta 1.2 and rf 3% imply excess alpha 1.6%, not 1%. Zero CAPM alpha corresponds to ideal expected raw intercept rf(1−beta). Varying rf or different samples and frequencies complicate the shortcut. State raw versus excess specification to avoid adding the risk-free rate twice."
    },
    {
      "los": [
        1
      ],
      "id": "eqfm-interpret",
      "title": "7. Beta âm, R² và điều không suy được|7. Negative beta, R² and invalid inferences",
      "text": "Với phần bù thị trường dương, CAPM beta âm có thể cho suất yêu cầu thấp hơn rf vì payoff có tính phòng vệ trong khung đó. Không có nghĩa cổ phiếu an toàn hoặc chắc giảm khi thị trường tăng từng ngày. Trong hồi quy đơn có intercept và cùng dữ liệu, R² bằng bình phương tương quan, đo tỷ lệ biến thiên trong mẫu được giải thích, không xác suất dự báo đúng và không mức beta. Một mẫu fit tốt cũng không chứng minh quan hệ nhân quả hoặc hệ số ổn định khi công ty đổi ngành.|With a positive market premium, negative-beta CAPM assets can require less than rf because of their model hedging role. This does not mean safety or certain inverse daily returns. In a same-data single regression with intercept, R² is squared correlation, an in-sample variance explanation rather than forecast success probability or beta size. Good fit does not prove causality or coefficient stability after business changes."
    },
    {
      "los": [
        2
      ],
      "id": "eqfm-apt-section",
      "title": "8. APT: không-arbitrage dưới cấu trúc nhân tố|8. APT: no arbitrage under a factor structure",
      "text": "Arbitrage pricing theory kết nối expected return với các độ nhạy hệ thống và phần bù rủi ro của chúng trong mô hình tuyến tính, khả năng đa dạng hóa rủi ro riêng và điều kiện không-arbitrage. Khác CAPM, APT không cần chỉ một market portfolio mean-variance hiệu quả theo cùng cách, nhưng cũng không tự cho biết danh sách nhân tố đúng cho mọi tài sản. Một phương trình nhiều biến không tự là mô hình APT đã được xác thực. Cần lý do kinh tế, đo lường, kiểm tra rủi ro chung và sự ổn định của phần bù.|Arbitrage pricing theory links expected return to systematic sensitivities and their risk premia under a linear factor structure, diversifiable residual risk and no arbitrage. Unlike CAPM, it does not rely on one mean-variance-efficient market portfolio in the same way, but does not automatically identify the right factors. A multivariable equation alone is not a validated APT model. Economic rationale, measurement, common-risk assessment and premium stability still matter."
    },
    {
      "los": [
        2
      ],
      "id": "eqfm-factors-section",
      "title": "9. Nhân tố, factor premium và realization|9. Factors, premia and realizations",
      "text": "Nhân tố có thể đại diện thay đổi kinh tế như lãi suất hoặc lạm phát bất ngờ, đặc tính danh mục như size/value, hoặc được tìm từ cấu trúc thống kê. Factor risk premium là bù kỳ vọng cho tiếp xúc rủi ro, khác factor realization đã xảy ra trong một tháng. Dùng lambda kỳ vọng để ước expected return; dùng realization và residual để mô tả kỳ thực tế. Cùng hệ số nhưng thay nhầm loại đầu vào có thể cho số hợp lý nhìn bề ngoài mà sai ý nghĩa. Tính toán đa nhân tố ở ví dụ này là phần bổ trợ; LOS 2027 ở đây tập trung giải thích vai trò và APT.|Factors can represent macro shocks such as unexpected rates or inflation, portfolio characteristics such as size/value, or statistical structure. A risk premium is expected compensation for exposure, unlike an observed monthly realization. Use expected premia for expected returns and realizations plus residuals for a historical period. Misusing one as the other can produce plausible-looking numbers with incorrect meaning. Numerical multifactor examples here are enrichment; the 2027 outcome focuses on explaining APT and model importance."
    },
    {
      "los": [
        2
      ],
      "id": "eqfm-use",
      "title": "10. Dùng đa nhân tố để hiểu danh mục|10. Use multiple factors to understand portfolios",
      "text": "Các mô hình hỗ trợ phát hiện danh mục tưởng đa dạng nhưng cùng exposure, tách return do factor khỏi phần chưa giải thích và lập stress theo kênh kinh tế. Một quỹ nhiều ticker vẫn có thể tập trung vào tăng trưởng, quy mô nhỏ hoặc rủi ro tín dụng. Không diễn giải alpha lịch sử là skill chắc chắn: còn phí, lựa chọn nhân tố, may mắn và sai mô hình. Thêm nhân tố thường tăng fit trong mẫu, có thể overfit; cần kiểm tra ngoài mẫu và cơ sở kinh tế. Diversification theo nhân tố không xóa rủi ro thanh khoản hay mọi rủi ro cực đoan.|Models can reveal shared exposures in apparently diversified portfolios, separate factor-related returns from unexplained components and support economic stress tests. Many tickers may still concentrate growth, small-size or credit exposure. Historical alpha is not certain skill: fees, factor selection, luck and model error remain. More factors can improve in-sample fit while overfitting; examine out-of-sample behavior and economics. Factor diversification does not remove liquidity or every tail risk."
    }
  ],
  "concepts": [
    {
      "id": "eqfm-capm",
      "title": "Mô hình CAPM|Capital asset pricing model",
      "preview": "Liên hệ required return với beta thị trường.|Links required return to market beta.",
      "text": "Risk-free cộng phần bù thị trường điều chỉnh beta trong khung giả định. Không phải return thực nhận được bảo đảm.|Risk-free plus beta-scaled market premium under assumptions. Not guaranteed realized return.",
      "example": "rf 4%, beta 1,2, premium 5% cho ke 10%.|rf 4%, beta 1.2, premium 5% imply ke 10%.",
      "aliases": [
        "CAPM"
      ],
      "related": []
    },
    {
      "id": "eqfm-beta",
      "title": "Beta|Beta",
      "preview": "Covariance trên variance thị trường.|Covariance divided by market variance.",
      "text": "Cũng bằng tương quan nhân tỷ lệ độ lệch chuẩn. Beta có thể vượt 1 hoặc âm.|Also correlation times volatility ratio. Beta can exceed 1 or be negative.",
      "example": "0,6×30%/15%=1,2.|.6×30%/15%=1.2.",
      "aliases": [
        "beta",
        "β"
      ],
      "related": []
    },
    {
      "id": "eqfm-systematic",
      "title": "Rủi ro hệ thống và riêng|Systematic and idiosyncratic risk",
      "preview": "Rủi ro chung khác phần riêng có thể đa dạng hóa.|Common exposure differs from diversifiable residual risk.",
      "text": "CAPM định giá phần hệ thống theo giả định. Tổng volatility cao không tự kéo required premium cùng tỷ lệ.|CAPM prices systematic exposure under assumptions. High total volatility need not scale the required premium.",
      "example": "Hai cổ phiếu khác tên vẫn cùng beta thị trường.|Different tickers can share market exposure.",
      "aliases": [
        "systematic risk",
        "rủi ro hệ thống",
        "rủi ro riêng"
      ],
      "related": []
    },
    {
      "id": "eqfm-market",
      "title": "Market model|Market model",
      "preview": "Hồi quy return trên market return theo specification.|A specified return-on-market regression.",
      "text": "Forecast cần expected inputs và giả định hệ số/residual. Conditional forecast khác equilibrium required return.|Forecasts need expected inputs and coefficient/residual assumptions. Conditional forecast differs from equilibrium required return.",
      "example": "a 1%+beta 1,2×market 8%=10,6%.|a 1%+beta 1.2×market 8%=10.6%.",
      "aliases": [
        "market model"
      ],
      "related": []
    },
    {
      "id": "eqfm-alpha",
      "title": "Alpha và raw intercept|Alpha versus raw intercept",
      "preview": "Phải xác định raw hay excess return.|Specify raw versus excess returns.",
      "text": "Với rf cố định, alpha_excess=a+(beta−1)rf. Không tự gọi raw a là excess alpha.|With constant rf, excess alpha=a+(beta−1)rf. Do not automatically call raw a excess alpha.",
      "example": "a 1%, beta 1,2, rf 3% cho alpha 1,6%.|a 1%, beta 1.2, rf 3% give alpha 1.6%.",
      "aliases": [
        "alpha",
        "raw intercept"
      ],
      "related": []
    },
    {
      "id": "eqfm-estimate",
      "title": "Sai số ước lượng beta|Beta estimation uncertainty",
      "preview": "Kết quả phụ thuộc dữ liệu và specification.|Results depend on data and specification.",
      "text": "Benchmark, tần suất, cửa sổ và thay đổi doanh nghiệp quan trọng. Không chọn mẫu theo giá trị mong muốn.|Benchmark, frequency, window and business changes matter. Do not choose samples for desired valuation.",
      "example": "Beta mẫu trước đổi leverage có thể không phù hợp tương lai.|Pre-leverage-change sample beta may not fit the future.",
      "aliases": [
        "ước lượng beta",
        "beta estimation"
      ],
      "related": []
    },
    {
      "id": "eqfm-apt",
      "title": "Lý thuyết APT|Arbitrage pricing theory",
      "preview": "Expected return theo phơi nhiễm hệ thống dưới điều kiện no-arbitrage.|Expected return linked to systematic exposures under no-arbitrage conditions.",
      "text": "Giả định cấu trúc tuyến tính và đa dạng hóa rủi ro riêng. Không tự xác định bộ factor đúng.|Assumes linear structure and diversifiable idiosyncratic risk. Does not automatically identify the correct factors.",
      "example": "Hai factor có thể cho bù rủi ro khác nhau.|Two factors can carry different premia.",
      "aliases": [
        "APT",
        "arbitrage pricing theory"
      ],
      "related": []
    },
    {
      "id": "eqfm-premium",
      "title": "Phần bù nhân tố|Factor risk premium",
      "preview": "Bù kỳ vọng cho phơi nhiễm, không phải realization đã xảy ra.|Expected compensation for exposure, not a historical realization.",
      "text": "Cần đúng kỳ, tiền tệ và định nghĩa factor. Không dùng realization thay forecast premium.|Match frequency, currency and factor definitions. Do not substitute realization for expected premium.",
      "example": "λ 4% khác return factor tháng vừa qua−2%.|A 4% premium differs from last month’s −2% factor return.",
      "aliases": [
        "factor premium",
        "phần bù nhân tố"
      ],
      "related": []
    },
    {
      "id": "eqfm-factor",
      "title": "Mô hình đa nhân tố|Multifactor model",
      "preview": "Giải thích hoặc định giá qua nhiều độ nhạy chung.|Explains or prices multiple common sensitivities.",
      "text": "Ứng dụng exposure, attribution và stress phụ thuộc specification. Fit cao chưa chứng minh skill hay causality.|Exposure, attribution and stress use depend on specification. High fit does not prove skill or causality.",
      "example": "Nhiều mã cùng value exposure chưa đa dạng theo factor.|Many tickers with shared value exposure need not diversify factors.",
      "aliases": [
        "đa nhân tố",
        "multifactor"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "eqfm-capm-formula",
      "name": "Chi phí vốn chủ theo CAPM|CAPM cost of equity",
      "eq": "kₑ=r_f+β×ERP",
      "vars": "kₑ suất yêu cầu vốn chủ; r_f risk-free; β beta thị trường; ERP expected market return trừ r_f; cùng kỳ, tiền tệ và nominal/real.|kₑ required equity return; r_f risk-free; β market beta; ERP expected market return less r_f; matched frequency, currency and nominal/real basis.",
      "example": "4%+1,2×5%=10%.|4%+1.2×5%=10%.",
      "trap": "ERP là phần bù, không toàn market return.|ERP is a premium, not the entire market return."
    },
    {
      "id": "eqfm-beta-cov",
      "name": "Beta từ covariance|Beta from covariance",
      "eq": "β=frac(Cov(Rᵢ;Rₘ);Var(Rₘ))",
      "vars": "Rᵢ,Rₘ lợi suất cổ phiếu và thị trường cùng quan sát; Cov covariance; Var variance thị trường dương; β hệ số độ nhạy.|Rᵢ,Rₘ stock and market returns on matched observations; Cov covariance; Var positive market variance; β sensitivity.",
      "example": "0,027/0,0225=1,2 với returns dạng thập phân.|.027/.0225=1.2 with decimal returns.",
      "trap": "Không trộn covariance tháng và variance năm.|Do not mix monthly covariance with annual variance."
    },
    {
      "id": "eqfm-beta-rho",
      "name": "Beta từ tương quan và volatility|Beta from correlation and volatility",
      "eq": "β=ρ×frac(σᵢ;σₘ)",
      "vars": "ρ tương quan; σᵢ,σₘ độ lệch chuẩn cổ phiếu và thị trường cùng kỳ/cửa sổ; σₘ>0; β beta.|ρ correlation; σᵢ,σₘ matched-frequency/window stock and market standard deviations; σₘ>0; β beta.",
      "example": "0,6×30%/15%=1,2.|.6×30%/15%=1.2.",
      "trap": "Tương quan bị chặn ±1; beta không bị chặn như vậy.|Correlation is bounded by ±1; beta is not."
    },
    {
      "id": "eqfm-raw",
      "name": "Market model dùng raw returns|Raw-return market model",
      "eq": "Rᵢ=a+β×Rₘ+εᵢ",
      "vars": "Rᵢ return cổ phiếu; Rₘ return chỉ số; a raw intercept; β slope; εᵢ residual cùng kỳ. Forecast thay expected market và giả định Eε=0.|Rᵢ stock return; Rₘ index return; a raw intercept; β slope; εᵢ same-period residual. A forecast uses expected market return and assumes Eε=0.",
      "example": "a 1%, β 1,2, expected Rₘ 8%, Eε 0: expected Rᵢ 10,6%.|a 1%, β 1.2, expected Rₘ 8%, Eε 0: expected Rᵢ 10.6%.",
      "trap": "Không tự là required return; cần giả định forward và pricing.|Not automatically a required return; forward and pricing assumptions are needed."
    },
    {
      "id": "eqfm-alpha-convert",
      "name": "Đổi raw intercept sang excess alpha|Raw intercept to excess alpha",
      "eq": "α=a+(β−1)×r_f",
      "vars": "α intercept excess-return; a raw intercept; β cùng slope; r_f risk-free cố định cùng kỳ và mẫu.|α excess-return intercept; a raw intercept; β matching slope; r_f constant same-period and sample risk-free rate.",
      "example": "1%+(1,2−1)×3%=1,6%.|1%+(1.2−1)×3%=1.6%.",
      "trap": "Không áp shortcut khi rf biến động mà chưa xử lý specification.|Do not apply the shortcut to varying rf without specification treatment."
    },
    {
      "id": "eqfm-rsquare",
      "name": "R² trong hồi quy đơn có intercept|R² in single regression with intercept",
      "eq": "R²=ρ²",
      "vars": "R² tỷ lệ biến thiên trong mẫu được giải thích; ρ tương quan Rᵢ,Rₘ cùng bộ dữ liệu; hồi quy đơn với intercept.|R² in-sample explained variance fraction; ρ stock-market correlation on the same dataset; single regression with intercept.",
      "example": "ρ 0,6 cho R² 0,36=36%.|ρ 0.6 gives R² 0.36=36%.",
      "trap": "Không là xác suất dự báo đúng hoặc mức beta.|Not forecast success probability or beta size."
    },
    {
      "id": "eqfm-apt-formula",
      "name": "Expected return đa nhân tố, bổ trợ|Multifactor expected return, enrichment",
      "eq": "E(Rᵢ)=r_f+β₁×λ₁+β₂×λ₂",
      "vars": "E(Rᵢ) expected return; r_f risk-free; β₁,β₂ exposures; λ₁,λ₂ expected factor premia cùng kỳ/tiền tệ; phần tính số bổ trợ.|E(Rᵢ) expected return; r_f risk-free; β₁,β₂ exposures; λ₁,λ₂ expected factor premia on matching frequency/currency; numerical enrichment.",
      "example": "3%+1,2×4%−0,5×2%=6,8%.|3%+1.2×4%−.5×2%=6.8%.",
      "trap": "Giả định factor pricing và premia cần cơ sở; không bảo đảm realized return.|Factor pricing and premia require support; no realized-return guarantee."
    },
    {
      "id": "eqfm-factor-return",
      "name": "Realized excess return theo factor, bổ trợ|Realized factor excess return, enrichment",
      "eq": "Xᵢ=α+β₁×F₁+β₂×F₂+εᵢ",
      "vars": "Xᵢ realized excess return; α excess intercept; β exposures; F₁,F₂ realized factor values theo specification; εᵢ residual; mọi số cùng kỳ.|Xᵢ realized excess return; α excess intercept; β exposures; F₁,F₂ realized factor values under the specification; εᵢ residual; all same period.",
      "example": "0,2%+1,1×3%+0,5×(−2%)−1%=1,5%.|.2%+1.1×3%+.5×(−2%)−1%=1.5%.",
      "trap": "F realized không tự là λ expected premium.|Realized F is not automatically expected premium λ."
    }
  ],
  "examples": [
    {
      "id": "eqfm-beta-case",
      "los": [
        1
      ],
      "title": "Tương quan vừa phải, beta hơn một|Moderate correlation, beta above one",
      "facts": "ρ 0,6, stock σ 30%, market σ 15%, cùng bộ returns. r_f 4%, ERP 5% năm, giả định beta phù hợp forward và CAPM áp dụng.|ρ 0.6, stock σ 30%, market σ 15%, same return sample. Annual r_f 4%, ERP 5%, assuming a forward-suitable beta and applicable CAPM.",
      "answer": "Beta 1,2; ke 10%, không 7% do nhầm beta 0,6. Dùng ke để chiết khấu cash flow cùng tiền tệ và rủi ro. Return năm tới vẫn có thể âm hoặc cao hơn 10%; mức yêu cầu không dự báo chắc một kết quả.|Beta 1.2; ke 10%, not 7% from using .6 as beta. Match ke to cash-flow currency and risk. Next-year return may be negative or exceed 10%; required return is not a guaranteed outcome."
    },
    {
      "id": "eqfm-intercept-case",
      "los": [
        1
      ],
      "title": "Hai phương trình cho hai loại kết luận|Two equations, different conclusions",
      "facts": "Raw market model a 1%, beta 1,2. Expected market return 8%, r_f cố định 3%, residual kỳ vọng 0, mọi số năm. So CAPM cùng market expectation và beta.|Raw market model a 1%, beta 1.2. Expected market return 8%, constant r_f 3%, expected residual 0, all annual. Compare CAPM using the same market expectation and beta.",
      "answer": "Market-model conditional forecast 10,6%; CAPM required return 9%. Chênh 1,6% chính là excess alpha theo chuyển đổi, không phải raw a 1%. Để kỳ vọng alpha này tiếp diễn cần bằng chứng; không tự chọn 10,6% làm ke vì nó cao hơn hoặc fit lịch sử tốt hơn.|Conditional market-model forecast 10.6%; CAPM required return 9%. The 1.6% difference equals converted excess alpha, not raw a 1%. Sustained alpha needs evidence; do not choose 10.6% as ke merely because it is higher or fits history better."
    },
    {
      "id": "eqfm-factors-case",
      "los": [
        2
      ],
      "title": "Bổ trợ: premium khác tháng thực tế|Enrichment: premia differ from realized factors",
      "facts": "Expected pricing model: rf 3%, exposures 1,2 và−0,5, premia 4% và 2%. Một mô hình realized excess-return riêng có alpha 0,2%, exposures 1,1/0,5, factor tháng 3%/−2%, residual−1%. Hai specification và kỳ khác nhau, không so như cùng forecast.|Expected pricing model: rf 3%, exposures 1.2 and−.5, premia 4% and 2%. A separate realized excess-return model has alpha 0.2%, exposures 1.1/.5, monthly factors 3%/−2%, residual−1%. Different specifications and periods are not one forecast comparison.",
      "answer": "Expected return mô hình đầu 6,8% theo kỳ premia. Realized excess return mô hình tháng 1,5%; muốn total return tháng còn cần rf tháng. Không gọi 1,5% là bằng chứng forecast 6,8% sai vì khác kỳ, specification và loại return. Mục tiêu chính là phân biệt đầu vào và ứng dụng factor.|The first model implies expected 6.8% over its premium period. The monthly realized excess return is 1.5%; monthly total return also needs monthly rf. The 1.5% is not evidence against 6.8% because periods, specifications and return types differ. The main goal is distinguishing inputs and uses."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "eqfm-q01",
      "question": "ρ 0,6, stock σ 30%, market σ 15%, cùng kỳ. Beta?|ρ 0.6, stock σ 30%, market σ 15%, matched period. Beta?",
      "options": [
        "1,2|1.2",
        "0,6|0.6",
        "2|2"
      ],
      "correct": 0,
      "explanation": "0,6×30/15=1,2.|.6×30/15=1.2.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q02",
      "question": "Cov returns 0,027, market variance 0,0225, cùng cơ sở. Beta?|Return covariance 0.027, market variance 0.0225, matched basis. Beta?",
      "options": [
        "0,6075|0.6075",
        "1,2|1.2",
        "0,8333|0.8333"
      ],
      "correct": 1,
      "explanation": "0,027/0,0225=1,2.|.027/.0225=1.2.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q03",
      "question": "rf 4%, beta 1,2, ERP 5% năm. CAPM ke?|Annual rf 4%, beta 1.2, ERP 5%. CAPM ke?",
      "options": [
        "7%|7%",
        "9%|9%",
        "10%|10%"
      ],
      "correct": 2,
      "explanation": "4%+1,2×5%=10%.|4%+1.2×5%=10%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q04",
      "question": "rf 3%, beta−0,2, ERP 5%. CAPM ke?|rf 3%, beta−.2, ERP 5%. CAPM ke?",
      "options": [
        "2%|2%",
        "4%|4%",
        "−1%|−1%"
      ],
      "correct": 0,
      "explanation": "3%−0,2×5%=2%; không bảo đảm an toàn.|3%−.2×5%=2%; not a safety guarantee.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q05",
      "question": "Raw model a 1%, beta 1,2; expected market 8%, E residual 0, hệ số giữ nguyên. Conditional expected return?|Raw model a 1%, beta 1.2; expected market 8%, expected residual 0, stable coefficients. Conditional expected return?",
      "options": [
        "9%|9%",
        "10,6%|10.6%",
        "12,6%|12.6%"
      ],
      "correct": 1,
      "explanation": "1%+1,2×8%=10,6%; chưa tự là required return.|1%+1.2×8%=10.6%; not automatically a required return.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q06",
      "question": "rf 3%, expected market 8%, beta 1,2. CAPM required return?|rf 3%, expected market 8%, beta 1.2. CAPM required return?",
      "options": [
        "10,6%|10.6%",
        "12,6%|12.6%",
        "9%|9%"
      ],
      "correct": 2,
      "explanation": "3%+1,2×(8%−3%)=9%.|3%+1.2×(8%−3%)=9%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q07",
      "question": "Raw intercept 1%, beta 1,2, rf cố định 3% cùng kỳ. Excess alpha?|Raw intercept 1%, beta 1.2, constant matched rf 3%. Excess alpha?",
      "options": [
        "1,6%|1.6%",
        "1%|1%",
        "−1,6%|−1.6%"
      ],
      "correct": 0,
      "explanation": "1%+(1,2−1)×3%=1,6%.|1%+(1.2−1)×3%=1.6%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q08",
      "question": "Trong hồi quy đơn có intercept, cùng dữ liệu, ρ 0,6. R²?|Single regression with intercept on matched data, ρ 0.6. R²?",
      "options": [
        "60%|60%",
        "36%|36%",
        "120%|120%"
      ],
      "correct": 1,
      "explanation": "0,6 ²=0,36, không xác suất forecast đúng.|.6 ²=.36, not prediction success probability.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "eqfm-q09",
      "question": "Beta 1 có bảo đảm cổ phiếu bằng market return mọi kỳ không?|Does beta 1 guarantee the stock equals market return every period?",
      "options": [
        "Có vì slope 1|Yes because slope 1",
        "Có nếu listed|Yes if listed",
        "Không; intercept và residual vẫn có thể khác|No; intercept and residual can still differ"
      ],
      "correct": 2,
      "explanation": "Độ nhạy chung không phải đồng nhất đường lợi suất.|Common sensitivity is not identical return paths.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "eqfm-q10",
      "question": "Dùng beta mẫu trước khi công ty đổi ngành và tăng nợ. Cần gì?|Using beta estimated before a business change and debt increase. What is needed?",
      "options": [
        "Đánh giá tính phù hợp forward, benchmark và sai số|Assess forward relevance, benchmark and error",
        "Giữ nguyên vì beta là hằng số|Keep it because beta is constant",
        "Chỉ thêm chữ số thập phân|Only add decimal places"
      ],
      "correct": 0,
      "explanation": "Beta ước lượng phụ thuộc mẫu và mô hình kinh tế.|Estimated beta depends on the sample and economics.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqfm-q11",
      "question": "APT liên hệ expected return với gì?|What does APT relate expected returns to?",
      "options": [
        "Chỉ tổng volatility riêng|Only total idiosyncratic volatility",
        "Các exposure hệ thống và premia dưới giả định factor/no-arbitrage|Systematic exposures and premia under factor/no-arbitrage assumptions",
        "Giá mục tiêu do CEO đặt|A CEO’s target price"
      ],
      "correct": 1,
      "explanation": "Cần cấu trúc nhân tố và đa dạng hóa phù hợp.|A factor structure and appropriate diversification are needed.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqfm-q12",
      "question": "Factor realization tháng vừa rồi có tự là expected factor premium năm tới không?|Is last month’s factor realization automatically next year’s expected premium?",
      "options": [
        "Có nếu cùng tên factor|Yes if the factor name matches",
        "Có nếu realization dương|Yes if the realization is positive",
        "Không; khác kỳ và ý nghĩa thống kê/kinh tế|No; period and statistical/economic meaning differ"
      ],
      "correct": 2,
      "explanation": "Expected compensation khác biến đã xảy ra.|Expected compensation differs from an observed realization.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqfm-q13",
      "question": "Nhiều ticker cùng factor exposure có thể có vấn đề gì?|Many tickers share a factor exposure. What issue can remain?",
      "options": [
        "Tập trung rủi ro chung dù nhiều tên|Common-risk concentration despite many names",
        "Mọi rủi ro tự biến mất|All risk automatically disappears",
        "Không thể dùng mô hình nào|No model can be used"
      ],
      "correct": 0,
      "explanation": "Đa dạng số mã khác đa dạng exposure.|Ticker diversification differs from exposure diversification.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqfm-q14",
      "question": "Thêm nhiều factor làm fit mẫu cao hơn. Có đủ chứng minh forecasting tốt hơn không?|More factors improve in-sample fit. Does that establish better forecasts?",
      "options": [
        "Có vì R² luôn là xác suất|Yes because R² is always a probability",
        "Không; cần kiểm tra ngoài mẫu, ổn định và kinh tế|No; test out-of-sample behavior, stability and economics",
        "Có nếu mô hình dài|Yes if the model is long"
      ],
      "correct": 1,
      "explanation": "Có nguy cơ overfitting.|Overfitting is possible.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "eqfm-q15",
      "question": "Bổ trợ: rf 3%, b 1=1,2 λ 1=4%, b 2=−0,5 λ 2=2%, cùng kỳ. Expected return?|Enrichment: rf 3%, b 1=1.2 λ 1=4%, b 2=−.5 λ 2=2%, matched period. Expected return?",
      "options": [
        "8,8%|8.8%",
        "4,8%|4.8%",
        "6,8%|6.8%"
      ],
      "correct": 2,
      "explanation": "3%+4,8%−1%=6,8%; model-based, không bảo đảm.|3%+4.8%−1%=6.8%; model-based, not guaranteed.",
      "type": "enrichment"
    },
    {
      "los": 2,
      "id": "eqfm-q16",
      "question": "Alpha lịch sử dương có đủ chứng minh skill bền không?|Does positive historical alpha establish lasting skill?",
      "options": [
        "Không; còn may mắn, phí, specification và thay đổi exposure|No; luck, fees, specification and exposure changes matter",
        "Có nếu báo cáo gọi là alpha|Yes if the report calls it alpha",
        "Có nếu beta dưới 1|Yes if beta is below 1"
      ],
      "correct": 0,
      "explanation": "Phần chưa giải thích có thể là sai mô hình hoặc ngẫu nhiên.|Unexplained returns can reflect misspecification or randomness.",
      "type": "application"
    }
  ],
  "recall": "Một raw market-model forecast 10,6% có tự là ke nên dùng cho DCF không?|Is a raw market-model forecast 10.6% automatically the ke for DCF?",
  "recallAnswer": "Không. Nó cần giả định forward về hệ số và residual; tách expected alpha khỏi suất yêu cầu theo mô hình định giá, khớp tiền tệ và kỳ.|No. It needs forward coefficient and residual assumptions; separate expected alpha from pricing-model required return and match currency and period.",
  "table": {
    "headers": [
      "Mô hình|Model",
      "Câu hỏi chính|Main question",
      "Giới hạn cần nhớ|Limit to remember"
    ],
    "rows": [
      [
        "CAPM|CAPM",
        "Suất yêu cầu cân bằng theo beta thị trường.|Equilibrium required return from market beta.",
        "Giả định thị trường và đo lường proxy; không bảo đảm realized return.|Market assumptions and proxy measurement; no realized-return guarantee."
      ],
      [
        "Market model|Market model",
        "Đồng biến lợi suất với chỉ số, rồi dự báo có điều kiện.|Return co-movement with an index, then conditional prediction.",
        "Intercept raw khác excess alpha; hồi quy không tự là luật định giá.|Raw intercept differs from excess alpha; regression is not automatically a pricing law."
      ],
      [
        "APT/đa nhân tố|APT/multifactor",
        "Định giá hoặc giải thích các phơi nhiễm hệ thống khác nhau.|Price or explain multiple systematic exposures.",
        "Risk premium khác realization; chọn nhân tố và độ ổn định còn cần kiểm tra.|Risk premia differ from realizations; factor choice and stability need testing."
      ]
    ]
  }
});})();
