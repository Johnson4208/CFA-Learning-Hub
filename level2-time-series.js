/* Original LevelII development;2027 official mapping remains pending. */
(function(){'use strict';if(window.CFA_LEVEL2_TIMESERIES)return;const D={
  "id": "l2-time-series-foundations",
  "level": "II",
  "batch": 105,
  "scopeStatus": "2027-official-outcome-mapping-pending",
  "title": "Level II · Chuỗi thời gian, tính dừng và dự báo|Level II · Time series, stationarity and forecasting",
  "sections": [
    {
      "id": "l2ts-s1",
      "title": "Quyết định, ngày dữ liệu và horizon|Decision, information dates and horizon",
      "text": "Bạn lập ngân sách doanh thu quý tới hoặc đánh giá rủi ro tỷ giá sau hai tháng: cần định nghĩa target, đơn vị, tần suất và forecast origin trước chọn mô hình. Origin là thời điểm ra dự báo; horizon là số kỳ nhìn về trước. Số liệu quý vừa kết thúc chưa công bố vào origin không thể dùng như đã biết. Kiểm các ngày thiếu, đổi đơn vị, sửa số liệu và kỳ nghỉ; không tự xem các quan sát cách nhau không đều là các tháng liên tiếp. Bài này dành cho Level II, học sau hồi quy, với ví dụ tự xây dựng và nguồn nền tảng2026; chưa xác nhận độ phủ LOS2027.|For next-quarter revenue budgeting or two-month currency-risk planning, define the target, units, frequency and forecast origin before selecting a model. Origin is the information date; horizon is the number of future periods. A quarter-end observation not yet published at the origin is not available information. Check gaps, unit changes, revisions and holidays; irregular observations are not automatically consecutive months. This LevelII lesson follows regression, using original cases and2026 background without verified2027 outcome coverage."
    },
    {
      "id": "l2ts-s2",
      "title": "Linear trend hay log-linear trend?|Linear trend or log-linear trend?",
      "text": "Nếu một cơ sở giả định tăng đều ba triệu mỗi quý, linear trend là benchmark dễ giải thích. Nếu tăng theo tỷ lệ ổn định và target dương, log-linear có thể phù hợp hơn. Hệ số thời gian0,05 trong log không chính xác là tăng5%; dùng hàm mũ để chuyển về tỷ lệ. Exponentiate fitted log chưa tự cho arithmetic mean tiền tệ: cần giả định về log errors hoặc hiệu chỉnh retransformation, như bài hồi quy trước. Residual có cấu trúc sau khi fit trend gợi ý còn dynamics hoặc seasonality; đường xu hướng đẹp không đủ để ngoại suy mãi. So các mô hình ở cùng đơn vị target và cùng horizon, không chỉ so R² của log với level.|A business assumed to gain three million per quarter suggests a linear-trend benchmark. Positive outcomes growing at a stable proportional rate may suit a log-linear model. A time slope0.05 in logs is not exactly5% growth; exponentiate to obtain the rate. Exponentiating fitted logs does not automatically produce an arithmetic monetary mean: log-error assumptions or retransformation corrections are needed, as in the regression lesson. Structured trend residuals suggest remaining dynamics or seasonality; an attractive trend line does not justify indefinite extrapolation. Compare models in the same target units and at the same horizon, not R² across log and level targets."
    },
    {
      "id": "l2ts-s3",
      "title": "Tính dừng: điều gì phải ổn định?|Stationarity: what must be stable?",
      "text": "Covariance stationarity yêu cầu mean hữu hạn không đổi, variance hữu hạn không đổi và covariance chỉ phụ thuộc khoảng cách giữa hai thời điểm, không phụ thuộc lịch cụ thể. Một chuỗi có mean ổn định vẫn có thể vi phạm do variance đổi chế độ. Trend xác định có thể xử lý bằng detrending nếu mô hình đó đúng; stochastic trend do unit root thường cần một cách biến đổi khác. Plot chỉ là dấu hiệu ban đầu, không chứng minh stationarity. Kiểm thay đổi cơ chế kinh doanh: mở nhà máy, thay chính sách hay khủng hoảng có thể làm tham số lịch sử không còn đại diện. Một mẫu ngắn ổn định không bảo đảm cả quá trình ổn định.|Covariance stationarity requires a finite constant mean, finite constant variance and covariance depending only on the time gap rather than calendar dates. Stable mean alone is insufficient if variance changes regime. A deterministic trend can be removed by detrending when that model is appropriate; a stochastic unit-root trend generally calls for different treatment. Plots provide clues, not proof of stationarity. Business expansions, policy changes or crises can make historical parameters unrepresentative. A stable-looking short sample does not establish a stable data-generating process."
    },
    {
      "id": "l2ts-s4",
      "title": "AR(1): dự báo bằng thông tin hiện có|AR(1): forecast using available information",
      "text": "Trong AR(1), giá trị hiện tại phụ thuộc một lag cộng innovation chưa dự báo được. Với intercept2 và slope0,8, quan sát mới nhất15 cho dự báo kỳ sau14. Dự báo hai kỳ tại cùng origin dùng14 làm đầu vào để ra13,2, không dùng actual của kỳ chưa xảy ra. Nếu sau một kỳ đã có actual mới, forecast origin đã thay đổi: đó là dự báo cập nhật, không phải dự báo hai kỳ ban đầu. Công thức conditional mean giả định innovations tương lai có kỳ vọng0 theo thông tin hiện tại và các hệ số dùng để dự báo được coi cố định. Point forecast chưa có prediction interval hoặc sai số ước lượng tham số.|In AR(1), the current value depends on one lag plus an unpredictable innovation. Intercept2, slope0.8 and latest observation15 give next-period forecast14. A two-step forecast from the same origin uses14 as its input to obtain13.2, not the future realized value. If a new actual is observed one period later, the origin changes: this is an updated forecast, not the original two-step forecast. Conditional-mean recursion assumes future innovations have zero conditional expectation and forecast coefficients are treated as fixed. Point forecasts do not supply prediction intervals or parameter-estimation uncertainty."
    },
    {
      "id": "l2ts-s5",
      "title": "Mean reversion và variance dài hạn|Mean reversion and long-run variance",
      "text": "Với causal AR(1) ổn định, trị tuyệt đối slope nhỏ hơn1; intercept2 và slope0,8 cho long-run mean10. Forecast từ15 tiến dần về10, nhưng realized path vẫn chịu shocks nên không giảm đều chắc chắn. Intercept2 không phải mean2. Nếu slope bằng1, không dùng công thức chia cho1 trừ slope; random walk không có stationary mean theo cách này. Long-run variance phụ thuộc innovation variance, khác variance sai số dự báo một bước và khác squared RMSE trên một test. Với innovation variance9, slope0,8, stationary variance bằng25 theo các giả định của AR(1). Slope âm có thể tạo dao động quanh mean; AR nhiều lag cần điều kiện ổn định chung, không chỉ kiểm từng hệ số nhỏ hơn1.|A stable causal AR(1) has absolute slope below1. Intercept2 and slope0.8 imply long-run mean10. Forecasts starting from15 approach10, but realized paths still contain shocks and need not decline smoothly. Intercept2 is not mean2. At slope1 the denominator vanishes; a random walk has no stationary mean of this form. Long-run variance differs from one-step forecast-error variance and squared test RMSE. Innovation variance9 with slope0.8 implies stationary variance25 under the AR(1) assumptions. Negative slopes can produce oscillation around the mean. Multiple-lag AR stability requires joint conditions, not merely checking each coefficient is smaller than1."
    },
    {
      "id": "l2ts-s6",
      "title": "Unit root, random walk và sai phân|Unit roots, random walks and differencing",
      "text": "Random walk với drift0,5 và giá trị hiện tại100 có conditional forecast101 sau hai kỳ nếu drift cố định và innovations tương lai mean0. Bất định không biến mất khi forecast trông đơn giản. First difference đổi target từ mức sang thay đổi; ba mức100,103,101 tạo hai thay đổi3 và−2. Việc tính được sai phân chưa chứng minh chuỗi mới dừng. ADF kiểm null có unit root; cần chọn deterministic terms và lag, rồi dùng p-value/critical phù hợp, không dùng bảng t OLS thông thường. Với statistic−2,3 và critical−2,9 được cung cấp, chưa reject null; điều này không chứng minh null đúng. Đừng hồi quy hai level series cùng tăng rồi coi fit cao là quan hệ kinh tế đã xác nhận; cointegration cần phân tích riêng.|A random walk with drift0.5 and current value100 has conditional two-step forecast101 with fixed drift and mean-zero future innovations. Simple forecasts do not eliminate uncertainty. First differencing changes the target from a level to a change: levels100,103,101 yield changes3 and−2. Computing differences does not establish their stationarity. ADF tests a unit-root null, requiring deterministic-term and lag choices with appropriate critical values or p-values rather than ordinary OLS t tables. With supplied statistic−2.3 and critical−2.9, do not reject; this does not prove the null true. Two trending level series with high regression fit do not establish an economic relationship; cointegration needs separate analysis."
    },
    {
      "id": "l2ts-s7",
      "title": "Mùa vụ và dữ liệu quý đã biết|Seasonality and available quarterly lags",
      "text": "Một cửa hàng bán mạnh vào cùng quý mỗi năm không chỉ có persistence giữa hai quý liên tiếp. Với forecast Y ở t+1, một seasonal lag bốn quý dùng Y ở t−3, đã có tại origin t; không phải Y ở t−4. Case có intercept1, coefficient lag gần nhất0,5, seasonal coefficient0,2, Yt20 và Yt−3 bằng10 cho forecast13. Phân biệt seasonal AR với seasonal dummy hoặc seasonal differencing: chúng thể hiện cơ chế khác nhau. Đánh giá residual ở các seasonal lags, kiểm đủ số mùa quan sát và so seasonal-naive benchmark; không thêm nhiều lag chỉ để khớp mùa đã biết trong mẫu.|A retailer peaking in the same quarter each year may have more than adjacent-quarter persistence. For Y at t+1, a four-quarter seasonal lag uses Y at t−3, already known at origin t, not Y at t−4. Intercept1, recent-lag coefficient0.5, seasonal coefficient0.2, Yt20 and Yt−3=10 give forecast13. Seasonal AR, seasonal indicators and seasonal differencing represent different mechanisms. Inspect residuals at seasonal lags, ensure enough observed seasons and compare a seasonal-naive benchmark; do not add many lags merely to fit familiar historical peaks."
    },
    {
      "id": "l2ts-s8",
      "title": "Residual, holdout và lựa chọn có trách nhiệm|Residuals, holdouts and a defensible choice",
      "text": "Đánh giá phần residual còn dự đoán được qua thời gian, không chỉ fit cao. Residual autocorrelation gợi ý dynamics còn thiếu; không reject một kiểm định không chứng minh model đúng. Chia dữ liệu theo thời gian và dùng expanding/rolling origins phù hợp quyết định. Mỗi lần refit chỉ dùng thông tin đã có ở origin; preprocessing như chuẩn hóa cũng phải fit trên training. So RMSE trên cùng target, cùng horizon và cùng tập ngày đánh giá; RMSE có đơn vị target, nhạy với errors lớn. Một model thắng bốn forecasts là bằng chứng rất hạn chế: xét downside, uncertainty, structural breaks và chi phí vận hành. Nếu tối ưu mean cash budget khác quantile thanh khoản, phải chọn loss phù hợp mục đích.|Check remaining time-predictable residual structure rather than fit alone. Residual autocorrelation suggests missing dynamics; failure to reject a test does not validate a model. Use chronological splits and expanding or rolling origins suited to the decision. Every refit and preprocessing step must use only information available at its origin. Compare RMSE on identical targets, horizons and evaluation dates; it has target units and emphasizes large errors. Winning on four forecasts is limited evidence: examine downside, uncertainty, structural breaks and operating costs. Mean cash budgeting and liquidity quantiles require losses aligned with their distinct decisions."
    }
  ],
  "formulas": [
    {
      "id": "l2ts-linear",
      "name": "Linear trend|Linear trend",
      "eq": "Yhat_t=b_0+b_1×t",
      "vars": "t: chỉ số kỳ theo origin/time coding khi fit; b0 intercept, b1 thay đổi mỗi kỳ, Yhat dự báo theo đơn vị Y.|t period index with the fitted time coding; b0 intercept, b1 per-period change, Yhat forecast in Y units.",
      "example": "b0=100,b1=3,t4 cho112 triệu.|b0=100,b1=3,t4 give112 million.",
      "trap": "Đổi gốc t mà giữ intercept cũ làm dự báo sai.|Changing the t origin without adjusting the intercept changes predictions.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-logtrend",
      "name": "Tỷ lệ tăng của log-linear trend|Log-linear trend growth",
      "eq": "g=e^{b}−1",
      "vars": "b: slope theo thời gian trong log Y; e cơ số tự nhiên; g tỷ lệ mỗi kỳ, nhân100 để ra phần trăm.|b time slope in log Y; e natural-log base; g per-period rate, multiply100 for percent.",
      "example": "b=ln1,05 cho g0,05; slope0,05 cho g≈0,0512711.|b=ln1.05 gives g0.05; slope0.05 gives g≈0.0512711.",
      "trap": "Không nhầm log rate với exact percentage; retransformation mean cần giả định riêng.|Do not equate log rate with the exact percentage; arithmetic-mean retransformation requires separate assumptions.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-one",
      "name": "Dự báo AR(1) một kỳ|One-step AR(1) forecast",
      "eq": "Yhat_{t+1}=c+φ×Y_t",
      "vars": "c intercept, φ lag slope, Yt quan sát cuối đã biết; innovations tương lai conditional mean0, coi coefficients cố định.|c intercept, φ lag slope, Yt latest available observation; future innovations conditional mean0, coefficients treated as fixed.",
      "example": "c2,φ0,8,Yt15 cho14.|c2,φ0.8,Yt15 give14.",
      "trap": "Đây là point forecast; chưa có khoảng dự báo.|This is a point forecast, not a prediction interval.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-two",
      "name": "Dự báo AR(1) hai kỳ cùng origin|Two-step AR(1) same-origin forecast",
      "eq": "Yhat_{t+2}=c+φ×(c+φ×Y_t)",
      "vars": "c,φ,Yt như công thức một kỳ; không dùng actual ở t+1 chưa biết.|c,φ,Yt as in the one-step expression; do not use an unknown t+1 actual.",
      "example": "2+0,8×14=13,2.|2+0.8×14=13.2.",
      "trap": "Forecast cập nhật sau khi nhận actual có origin khác.|A forecast updated after receiving an actual has a different origin.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-mean",
      "name": "Mean dài hạn AR(1) ổn định|Stable AR(1) long-run mean",
      "eq": "μ=frac(c;1−φ)",
      "vars": "μ unconditional mean; c intercept, φ lag slope, trị tuyệt đối φ<1 trong stable causal AR(1), innovations mean0.|μ unconditional mean; c intercept, φ lag slope, absolute φ<1 in a stable causal AR(1), innovations mean0.",
      "example": "c2,φ0,8 cho μ10.|c2,φ0.8 give μ10.",
      "trap": "Không dùng cho unit root; intercept khác long-run mean.|Not valid at a unit root; intercept differs from long-run mean.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-variance",
      "name": "Variance dài hạn AR(1)|AR(1) long-run variance",
      "eq": "V=frac(σ²;1−φ²)",
      "vars": "σ²: innovation variance hữu hạn, innovations không tương quan; V: stationary variance; stable causal AR(1), absolute φ<1.|σ² finite innovation variance with uncorrelated innovations; V stationary variance; stable causal AR(1), absolute φ<1.",
      "example": "σ²9,φ0,8 cho V25.|σ²9,φ0.8 give V25.",
      "trap": "V không phải forecast-error variance một kỳ hoặc prediction interval.|V is not one-step forecast-error variance or a prediction interval.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-difference",
      "name": "First difference|First difference",
      "eq": "ΔY_t=Y_t−Y_{t−1}",
      "vars": "Yt: mức tại kỳ t; Yt−1: kỳ trước; ΔYt thay đổi một kỳ, cùng đơn vị Y.|Yt level at t; Yt−1 previous level; ΔYt one-period change in Y units.",
      "example": "Các mức100,103,101 cho3 và−2.|Levels100,103,101 give3 and−2.",
      "trap": "Sai phân có thể giúp xử lý unit root nhưng không tự chứng minh stationarity.|Differencing may help with a unit root but does not establish stationarity.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-season",
      "name": "Forecast quý với seasonal lag|Quarterly seasonal-lag forecast",
      "eq": "Yhat_{t+1}=c+φ×Y_t+θ×Y_{t−3}",
      "vars": "c intercept; φ coefficient lag1; θ coefficient lag4 trong mô hình Yt; tại forecast t+1, lag4 là Yt−3, đã biết.|c intercept; φ lag1 coefficient; θ lag4 coefficient in the Yt model; at t+1 its lag4 is the available Yt−3.",
      "example": "c1,φ0,5,θ0,2,Yt20,Yt−3=10 cho13.|c1,φ0.5,θ0.2,Yt20,Yt−3=10 give13.",
      "trap": "Dùng sai ngày seasonal lag tạo lỗi forecast; cần kiểm model stability riêng.|Wrong seasonal dates distort forecasts; model stability needs separate checks.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-rmse",
      "name": "Root mean squared forecast error|Root mean squared forecast error",
      "eq": "RMSE=√(frac(e_1²+e_2²+…+e_H²;H))",
      "vars": "eh: actual trừ forecast ngoài mẫu cho cùng horizon; H số forecasts đánh giá>0. Cùng target, đơn vị và dates khi so model.|eh actual minus out-of-sample forecast at a common horizon; H>0 evaluated forecasts. Compare models on matching targets, units and dates.",
      "example": "Errors1,−1,2,−2 cho√2,5≈1,5811388.|Errors1,−1,2,−2 give√2.5≈1.5811388.",
      "trap": "Không chia H trừ số tham số như residual variance fit trong mẫu.|Do not use H minus fitted parameters as for in-sample residual variance.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    }
  ],
  "cases": [
    {
      "id": "l2ts-case1",
      "title": "Dự báo ngân sách mở rộng cửa hàng|Store-expansion budget forecast",
      "facts": "Doanh thu triệu đồng. Linear trend fit100+3t; dự báo t4. Kế hoạch B dùng log trend slope ln1,05. Hội đồng chọn B chỉ vì R² log cao hơn. Hãy tính forecast A và tốc độ B, rồi đề xuất cách so. Chưa có intercept B hoặc log-error distribution.|Revenue in millions. A fits linear trend100+3t and forecasts t4. B has log-trend slope ln1.05. The committee selects B for higher log-target R². Compute A and B growth, then design a comparison. B intercept and log-error distribution are not supplied.",
      "answer": "A cho112 triệu; B tăng5% mỗi kỳ theo log trend nhưng chưa đủ dữ kiện tính forecast mức hoặc arithmetic mean của B. Không suy ra B thắng từ R² khác target. So forecasts trên cùng chronological holdout ở đơn vị triệu; xử lý retransformation phù hợp, residual mùa vụ và thay đổi capacity. A hợp lý nếu tăng đều về mức, B nếu cơ chế tỷ lệ phù hợp; chưa có holdout nên chưa chọn winner.|A gives112 million; B implies5% growth per period, but its level forecast and arithmetic mean are not determined. R² on different targets does not establish B as a winner. Compare on one chronological holdout in millions, with appropriate retransformation, seasonal residual checks and capacity changes. A suits additive growth; B may suit proportional growth. No holdout evidence selects a winner."
    },
    {
      "id": "l2ts-case2",
      "title": "Spread có thực sự hồi về mean?|Does the spread really revert?",
      "facts": "Một spread giả lập tính bằng points có AR(1) intercept2, slope0,8, innovation variance9 và Yt15; coi các hệ số đúng/cố định, innovations conditional mean0. Tính một/hai kỳ, stationary mean/variance. Trader nói spread chắc giảm nên có thể dùng đòn bẩy lớn. Hãy đánh giá.|A simulated spread in points has AR(1) intercept2, slope0.8, innovation variance9 and Yt15. Treat coefficients as correct/fixed with conditionally mean-zero innovations. Compute one/two-step forecasts and stationary mean/variance. A trader treats a decline as certain and proposes high leverage. Evaluate.",
      "answer": "Forecast14 và13,2; mean10, variance25 theo stable AR(1). Đây là conditional means, không phải actual chắc chắn hoặc chiến lược đã có lời. Trước dùng vốn cần estimation uncertainty, stability, residual dependence, transaction costs và adverse-shock scenarios. Có thể dùng AR làm baseline nhưng so benchmark và holdout; không dùng stationary variance25 như số lỗ tối đa. Nếu φ tiến sát1, mean estimate nhạy và cần xem lại stationarity.|Forecasts14 and13.2; mean10 and variance25 under the stable AR(1). Conditional means are neither guaranteed actuals nor evidence of a profitable strategy. Capital use requires uncertainty, stability, residual-dependence, costs and adverse-shock analysis. Use AR as a benchmark candidate and compare holdouts; stationary variance25 is not a maximum loss. Near-unit φ makes the mean estimate sensitive and stationarity needs reconsideration."
    },
    {
      "id": "l2ts-case3",
      "title": "Mức tỷ giá hay thay đổi tỷ giá?|Currency level or change?",
      "facts": "Chuỗi giả lập Y100,103,101. Random-walk-with-drift benchmark dùng drift0,5. ADF statistic−2,3, critical−2,9 theo specification đã chọn. Một nhóm muốn dùng hồi quy level vì fit cao; nhóm khác muốn difference mọi dữ liệu. Bạn cần dự báo hai kỳ từ mức100 trong một scenario riêng. Nêu phép tính và kế hoạch.|Simulated levels100,103,101. A random-walk-with-drift benchmark uses drift0.5. ADF statistic−2.3 versus supplied critical−2.9 for the chosen specification. One team prefers level regression for high fit; another differences all data. In a separate scenario forecast two periods from100. Compute and propose a plan.",
      "answer": "Differences3,−2; forecast scenario100+2×0,5=101. Không reject unit-root null ở threshold đã cho, không chứng minh unit root. Kiểm specification/lag, breaks và residual; nếu difference thì target đổi và phải tích lũy forecasts changes về level đúng origin. Trend-stationary series có thể cần detrend, không máy móc difference tất cả. Level relationship có thể cần cointegration analysis; bài này chưa chứng nhận điều đó. Chọn bằng economic rationale và out-of-sample loss.|Differences3,−2; scenario forecast100+2×0.5=101. Do not reject the unit-root null under the supplied rule, without proving it true. Review specification/lags, breaks and residuals; differences change the target and must be accumulated back to levels at the correct origin. Trend-stationary data may call for detrending rather than automatic differencing. Level relationships may require cointegration analysis, not established here. Use economic reasoning and out-of-sample loss."
    },
    {
      "id": "l2ts-case4",
      "title": "Seasonal model hay benchmark đơn giản?|Seasonal model or simpler benchmark?",
      "facts": "Doanh thu quý: model B có c1,lag1 coefficient0,5,lag4 coefficient0,2; tại origin t biết Yt20 và Yt−3=10. Bốn errors ngoài mẫu cùng target/horizon/dates: A=[1,−1,2,−2],B=[0,0,3,−3]. Cả hai được fit/chọn trước test. Tính forecast B và RMSE, chọn cách trình bày kết quả cho CFO.|Quarterly revenue:model B has c1,lag1 coefficient0.5,lag4 coefficient0.2; origin t has Yt20 and Yt−3=10. Four out-of-sample errors on identical target/horizon/dates:A=[1,−1,2,−2],B=[0,0,3,−3]. Both were fitted/selected before the test. Compute B forecast/RMSE and present findings to the CFO.",
      "answer": "Forecast B13; RMSE A≈1,58114, B≈2,12132 nên A có squared forecast loss nhỏ hơn trên test nhỏ này. B có hai dự báo đúng hẳn nhưng hai errors lớn làm RMSE xấu hơn. Chưa suy ra A thắng mọi quý: chỉ bốn điểm, có seasonality/regime risk và chi phí nghiệp vụ. Giữ A làm benchmark, khảo sát nhiều rolling origins và tail errors; không sửa B sau xem test rồi gọi test ấy độc lập. Nếu CFO quan tâm downside liquidity, so thêm loss phù hợp cash buffer.|B forecasts13; A RMSE≈1.58114 versus B≈2.12132, so A has lower squared forecast loss on this small test. B has two exact forecasts but larger other errors. This is not an all-quarter guarantee: four observations leave seasonal/regime and operating-cost uncertainty. Retain A as a benchmark, examine more rolling origins and tail errors; modifying B after viewing this test forfeits independence. Downside-liquidity decisions need a cash-buffer-appropriate loss as well."
    }
  ],
  "questions": [
    {
      "id": "l2ts-q01",
      "question": "Linear trend100+3t, t4. Forecast?|Linear trend100+3t, t4. Forecast?",
      "options": [
        "112|112",
        "103|103",
        "104|104"
      ],
      "correct": 0,
      "explanation": "100 cộng3×4.|100 plus3×4.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q02",
      "question": "Log-trend slope ln1,05. Exact growth percent?|Log-trend slope ln1.05. Exact growth percent?",
      "options": [
        "4,879|4.879",
        "5|5",
        "0,05|0.05"
      ],
      "correct": 1,
      "explanation": "Exponentiate slope rồi trừ1 và nhân100.|Exponentiate slope, subtract1, multiply100.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q03",
      "question": "AR c2,φ0,8,Yt15. Một kỳ?|AR c2,φ0.8,Yt15. One step?",
      "options": [
        "12|12",
        "17|17",
        "14|14"
      ],
      "correct": 2,
      "explanation": "2+0,8×15.|2+0.8×15.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q04",
      "question": "Cùng AR, hai kỳ tại cùng origin?|Same AR, two steps from the same origin?",
      "options": [
        "13,2|13.2",
        "14|14",
        "12|12"
      ],
      "correct": 0,
      "explanation": "Dùng forecast14 cho lag kế tiếp.|Use forecast14 for the next lag.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q05",
      "question": "Stable AR c2,φ0,8. Long-run mean?|Stable AR c2,φ0.8. Long-run mean?",
      "options": [
        "2|2",
        "10|10",
        "15|15"
      ],
      "correct": 1,
      "explanation": "Intercept chia1 trừ slope.|Intercept divided by one minus slope.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q06",
      "question": "Stable AR φ0,8,innovation variance9. Stationary variance?|Stable AR φ0.8,innovation variance9. Stationary variance?",
      "options": [
        "45|45",
        "9|9",
        "25|25"
      ],
      "correct": 2,
      "explanation": "9/(1−0,64).|9/(1−0.64).",
      "type": "numerical"
    },
    {
      "id": "l2ts-q07",
      "question": "Errors1,−1,2,−2. RMSE?|Errors1,−1,2,−2. RMSE?",
      "options": [
        "1,5811388301|1.5811388301",
        "2,5|2.5",
        "1,5|1.5"
      ],
      "correct": 0,
      "explanation": "Căn của10 chia4.|Square root of10 divided by4.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q08",
      "question": "Quarterly forecast c1,φ0,5,θ0,2,Yt20,Yt−3=10. Forecast?|Quarterly forecast c1,φ0.5,θ0.2,Yt20,Yt−3=10. Forecast?",
      "options": [
        "12|12",
        "13|13",
        "15|15"
      ],
      "correct": 1,
      "explanation": "1+0,5×20+0,2×10.|1+0.5×20+0.2×10.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q09",
      "question": "Level100 sang103. First difference?|Level100 to103. First difference?",
      "options": [
        "103|103",
        "1,03|1.03",
        "3|3"
      ],
      "correct": 2,
      "explanation": "Mức hiện tại trừ mức kỳ trước.|Current minus prior level.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q10",
      "question": "Random walk drift0,5,Yt100. Conditional two-step forecast?|Random walk drift0.5,Yt100. Conditional two-step forecast?",
      "options": [
        "101|101",
        "100,5|100.5",
        "102|102"
      ],
      "correct": 0,
      "explanation": "100 cộng hai kỳ drift0,5.|100 plus two periods of drift0.5.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q11",
      "question": "ADF statistic−2,3, supplied critical−2,9. Kết luận?|ADF statistic−2.3,supplied critical−2.9. Conclusion?",
      "options": [
        "Reject vì−2,3 lớn hơn−2,9|Reject because−2.3 exceeds−2.9",
        "Không reject unit-root null; không chứng minh null đúng|Do not reject the unit-root null; it is not proved",
        "Chứng minh series dừng|Prove the series stationary"
      ],
      "correct": 1,
      "explanation": "Thống kê phải đủ âm theo rejection rule này.|The statistic must be sufficiently negative under this rule.",
      "type": "application"
    },
    {
      "id": "l2ts-q12",
      "question": "Cần forecast thật theo thời gian. Thiết kế nào?|Need actual chronological forecasts. Which design?",
      "options": [
        "Shuffle rows và fit scaler trên toàn mẫu|Shuffle rows and fit scaler on all data",
        "Tối ưu lag trên test cuối rồi báo test độc lập|Optimize lags on the final test and call it independent",
        "Rolling origins; mỗi fit/preprocessing chỉ dùng dữ liệu đã có|Rolling origins with fitting/preprocessing restricted to available data"
      ],
      "correct": 2,
      "explanation": "Không cho tương lai lọt vào development.|Do not let future information enter development.",
      "type": "application"
    },
    {
      "id": "l2ts-q13",
      "question": "Stable AR mean10, current15, forecast14. Diễn giải?|Stable AR mean10,current15,forecast14. Interpretation?",
      "options": [
        "Conditional mean giảm; actual vẫn chịu shocks|Conditional mean declines; actual outcomes still contain shocks",
        "Actual chắc giảm đúng1|Actual must decline exactly1",
        "Stationary variance là maximum loss|Stationary variance is a maximum loss"
      ],
      "correct": 0,
      "explanation": "Mean forecast khác realized path hoặc risk bound.|A mean forecast differs from a realized path or risk bound.",
      "type": "application"
    },
    {
      "id": "l2ts-q14",
      "question": "A RMSE thấp hơn trên bốn forecasts. Báo cáo nào?|A has lower RMSE on four forecasts. Which report?",
      "options": [
        "A chắc thắng mọi horizon|A certainly wins at every horizon",
        "A thắng test này; cần thêm origins/uncertainty và loss đúng mục tiêu|A wins this test; more origins/uncertainty and decision-aligned loss are needed",
        "B chắc tốt hơn vì phức tạp hơn|B is certainly better because it is more complex"
      ],
      "correct": 1,
      "explanation": "Không biến bằng chứng test nhỏ thành guarantee.|Do not turn a small test into a guarantee.",
      "type": "application"
    }
  ],
  "refs": [
    [
      "CFA ·2026 LevelII background, not2027 mapping",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
    ],
    [
      "Hyndman & Athanasopoulos ·ARIMA, stationarity and differencing",
      "https://otexts.com/fpp3/arima.html"
    ],
    [
      "Hyndman & Athanasopoulos ·forecast diagnostics and accuracy",
      "https://otexts.com/fpp3/toolbox.html"
    ],
    [
      "statsmodels ·autoregressions and forecasting",
      "https://www.statsmodels.org/stable/examples/notebooks/generated/autoregressions.html"
    ],
    [
      "statsmodels ·ADF specification and unit-root inference",
      "https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.adfuller.html"
    ]
  ]
};
const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2ts-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết kế hoạch forecast với target, origin, horizon, benchmark và điều kiện dừng dùng.|Write a forecast plan with target, origin, horizon, benchmark and stop conditions.',answer:D.cases[3].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Time series LevelII: xu hướng, tính dừng, AR và đánh giá forecast trên dữ liệu theo thời gian. LOS2027 còn chờ đối chiếu.|LevelII time series: trend, stationarity, AR and chronological forecast evaluation.2027 outcome mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_TIMESERIES={data:D,attachFormulas};})();
