/* Original LevelII development;2027 official mapping remains pending. */
(function(){'use strict';if(window.CFA_LEVEL2_TIMESERIES)return;const D={
  "id": "l2-time-series-foundations",
  "level": "II",
  "batch": 112,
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
    },
    {
      "id": "l2ts-s9",
      "title": "Tách kiểm tra mean khỏi kiểm tra variance|Separate mean and variance diagnostics",
      "text": "Residual autocorrelation hỏi còn cấu trúc tuyến tính theo thời gian sau khi fit mean model hay không. Ljung–Box xét một nhóm lags; khi tính p-value phải dùng điều chỉnh degrees of freedom phù hợp model đã fit. Ví dụ ARMA với p1,q1 và8 lags thường dùng6 bậc tự do trong cách triển khai chuẩn, không phải8. Kiểm nhiều lag riêng rồi chọn p-value nhỏ nhất làm tăng nguy cơ kết luận sai. Không reject nhóm lag đã chọn không chứng minh residual độc lập, normal hoặc variance không đổi. Xem cả squared residuals: mean có thể khó dự đoán trong khi cường độ biến động có persistence. Chẩn đoán mean và variance phục vụ hai quyết định khác nhau: forecast giá trị và đánh giá độ bất định.|Residual autocorrelation asks whether linear time structure remains after fitting the mean. Ljung–Box examines a group of lags; its p-value needs a degrees-of-freedom adjustment appropriate to the fitted model. For ARMA p1,q1 and8 tested lags, the usual implementation uses6 degrees of freedom rather than8. Searching many individual lags for the smallest p-value raises false-positive risk. Non-rejection at selected lags proves neither independence, normality nor constant variance. Inspect squared residuals too: the mean may be difficult to predict while volatility remains persistent. Mean and variance diagnostics support distinct decisions: forecasting a value and assessing uncertainty."
    },
    {
      "id": "l2ts-s10",
      "title": "Mùa vụ: hai bước không dùng tương lai|Seasonality: two steps without future actuals",
      "text": "Dùng model quý đã học, origin t biết Yt20,Yt−3=10,Yt−2=12. Forecast bước1 là13. Forecast bước2 tại cùng origin dùng13 làm lag gần nhất nhưng seasonal input là Yt−2 bằng12, vẫn đã biết: kết quả9,9. Không giữ seasonal input10 cho cả hai bước và không dùng actual t+1 chưa xuất hiện. Dự báo xa hơn có thể cần dùng một seasonal value cũng là forecast; ghi rõ lịch thời gian trước recursion. So với seasonal-naive benchmark và kiểm residual lag4, lag8; thêm lag4 không tự chứng minh seasonality đã xử lý hết. Structural break như mở chuỗi cửa hàng mới có thể cần model mới hoặc điều chỉnh judgement có ghi căn cứ.|For the quarterly model, origin t knows Yt20,Yt−3=10 and Yt−2=12. Step1 forecasts13. Step2 from the same origin uses13 for the recent lag and the available seasonal input Yt−2=12, giving9.9. Do not reuse seasonal input10 at both steps or insert the unknown actual at t+1. Longer forecasts may eventually need forecast seasonal inputs; draw the time calendar before recursion. Compare a seasonal-naive benchmark and inspect residual lag4/lag8; adding lag4 does not prove all seasonality resolved. A structural break such as opening a new store network may require a new model or a documented judgment adjustment."
    },
    {
      "id": "l2ts-s11",
      "title": "ARCH: dự báo độ bất định, không phải alpha|ARCH forecasts uncertainty rather than alpha",
      "text": "Viết return bằng conditional mean cộng innovation e. ARCH(1) mô hình hóa variance innovation kỳ tới h bằng một mức nền dương ω cộng α nhân squared innovation gần nhất; e không phải raw return nếu mean model có giá trị khác0. Với returns dạng decimal, e0,02 là shock2%, bình phương bằng0,0004. Cho ω0,0001 và α0,6, forecast variance0,00034, forecast standard deviation khoảng1,8439%. Không gọi0,00034 là volatility0,034% mà bỏ bước căn. Hai shocks trái dấu cùng độ lớn có cùng forecast theo ARCH đối xứng; model này chưa mô tả leverage asymmetry. Volatility dự báo tăng không cho biết hướng return tăng hay giảm và chưa tự tạo tín hiệu alpha.|Write a return as a conditional mean plus innovation e. ARCH(1) models next-period innovation variance h as a positive baseline ω plus α times the latest squared innovation; e is not the raw return when the mean forecast is nonzero. With decimal returns, e0.02 is a2% shock, whose square is0.0004. Given ω0.0001 and α0.6, forecast variance is0.00034 and standard deviation about1.8439%. Do not label0.00034 a0.034% volatility and omit the square root. Equal-size opposite-sign shocks produce identical forecasts in symmetric ARCH; leverage asymmetry is not modeled here. Higher forecast volatility identifies neither return direction nor alpha."
    },
    {
      "id": "l2ts-s12",
      "title": "Variance nhiều kỳ và giới hạn dùng cho risk|Multi-step variance and risk limits",
      "text": "Để dự báo h ở t+2 tại origin t, innovation t+1 chưa biết; thay squared innovation tương lai bằng conditional expectation của nó, là h forecast t+1 theo model. Với ω0,0001,α0,6 và h bước1 là0,00034, bước2 bằng0,000304. Nếu ω>0,0≤α<1 và innovation chuẩn hóa có conditional mean0 và conditional second moment1 theo quá khứ, unconditional variance hữu hạn là0,00025; đây là giới hạn dài hạn, không phải variance hai kỳ. Forecast innovation variance ở một ngày tương lai khác variance cumulative return nhiều ngày. Muốn cộng daily variances phải xét covariance, mean dynamics và target; không máy móc nhân một daily volatility với căn horizon khi volatility thay đổi. VaR/expected shortfall còn cần phân phối tail và giả định; ARCH không tự cung cấp chúng.|At origin t, the t+1 innovation is unknown when forecasting h at t+2. Replace its square with its model-implied conditional expectation, the step1 variance forecast. With ω0.0001,α0.6 and step1 h0.00034, step2 h is0.000304. Under ω>0,0≤α<1 and standardized innovations with conditional mean0 and conditional second moment1 given the past, finite unconditional variance is0.00025: a long-run limit rather than the two-step variance. Future-date innovation variance differs from variance of a multi-day cumulative return. Adding daily variances requires attention to covariance, mean dynamics and the target; do not mechanically scale one daily volatility by the square root of horizon under changing volatility. VaR/expected shortfall also need tail-distribution assumptions, not supplied by ARCH alone."
    },
    {
      "id": "l2ts-s13",
      "title": "Cointegration: kiểm quan hệ mức đúng cách|Cointegration: assess a level relationship properly",
      "text": "Trong thiết lập hai chuỗi I(1), cointegration nghĩa là có một tổ hợp tuyến tính không tầm thường dừng. Correlation cao, R² đẹp hoặc hai chuỗi cùng trend chưa chứng minh điều này. Engle–Granger hai bước ước lượng quan hệ mức rồi kiểm tính dừng residual; null của kiểm cointegration là không có cointegration. Residual từ quan hệ đã ước lượng cần reference distribution phù hợp, không dùng critical value ADF univariate thông thường như thể coefficients đã biết. Kiểm deterministic terms, lag selection, integration order và structural breaks. Không reject không chứng minh không tồn tại quan hệ; reject cũng chưa chứng minh quan hệ causal, coefficients ổn định hoặc có trading profit. Phải giữ data/hedge ratio point-in-time khi backtest.|For two I(1) series, cointegration means a nontrivial linear combination is stationary. High correlation, strong R² or a shared trend does not establish it. Two-step Engle–Granger estimates a level relationship and tests the residual for stationarity; its null is no cointegration. Residuals from an estimated relationship require an appropriate reference distribution, rather than ordinary univariate ADF critical values as though coefficients were known. Check deterministic terms, lag selection, integration order and breaks. Non-rejection does not prove no relationship exists; rejection establishes neither causality, stable coefficients nor trading profit. Keep data and hedge-ratio estimates point-in-time in backtests."
    },
    {
      "id": "l2ts-s14",
      "title": "Error correction và memo quyết định|Error correction and the decision memo",
      "text": "Một model error-correction nối biến động ngắn hạn với độ lệch khỏi quan hệ dài hạn. Ví dụ spread S=Y−2−1,5X, quan sát Y154,X100 cho S2. Với conditional mean thay đổi Y là−0,2×S cộng0,5×thay đổi X, scenario ΔX4 cho1,6. Thành phần correction bằng−0,4, không phải−2 hoặc toàn thay đổi1,6. λ âm ở phương trình Y minh họa điều chỉnh khi Y đang cao tương đối, nhưng stability của hệ hai biến còn phụ thuộc phương trình X và các dynamics khác. Một λ âm riêng chưa chứng minh cointegration hoặc thời gian đóng spread. Memo phải phân biệt: diagnostics mean, diagnostics variance, unit-root/cointegration evidence, forecast scenario, execution costs và các trigger dừng model. Chưa đủ evidence thì ghi rõ chưa chọn được winner.|An error-correction model links short-run changes to deviation from a long-run relationship. For spread S=Y−2−1.5X, Y154 and X100 give S2. A conditional mean change in Y of−0.2×S plus0.5×change in X gives1.6 when scenario ΔX4. The correction component is−0.4, neither−2 nor the full1.6 change. Negative λ in the Y equation illustrates adjustment when Y is relatively high, but joint-system stability also depends on the X equation and other dynamics. One negative λ establishes neither cointegration nor a spread-closing time. Separate mean/variance diagnostics, unit-root/cointegration evidence, scenario forecasts, execution costs and stop triggers in the memo. State when the evidence cannot select a winner."
    },
    {
      "id": "l2ts-s15",
      "title": "AR(p): đọc từng lag trên lịch dữ liệu|AR(p): place each lag on the information calendar",
      "text": "AR(p) dùng p giá trị quá khứ của cùng target để mô hình hóa conditional mean. Intercept có cùng đơn vị với Y; các lag slopes không có đơn vị nếu tất cả lag cùng đơn vị Y. Trong công thức bên dưới, p là bậc lớn nhất khi dùng đủ lags1 đến p; model chỉ dùng lags1 và4 không giống model dùng đủ bốn lag. Chuỗi tháng phải có lịch đều: thiếu tháng không được nối tháng trước và sau thành hai kỳ liên tiếp. Xác định dữ liệu nào đã công bố tại origin; một lag có ngày quan sát cũ nhưng công bố muộn vẫn có thể chưa biết. Ví dụ riêng của phần này giả định báo cáo doanh thu nội bộ hoàn tất ngay cuối tháng, không có revision; đây không phải giả định chung cho dữ liệu kinh tế. Tại30/09/2026, doanh thu tháng9 là20 triệu và tháng8 là18 triệu. Với intercept2, lag1 bằng0,5 và lag2 bằng0,2, forecast tháng10 là15,6 triệu. Hệ số lag là quan hệ có điều kiện, không phải tác động nhân quả của việc chủ động tăng doanh thu quá khứ. Muốn ước lượng AR(2), các hàng training bắt đầu sau khi có đủ hai lag; so lag orders trên cùng các hàng đủ dữ liệu, không dùng AIC khác sample như đã lưu ý trong bài hồi quy.|AR(p) uses past values of the same target to model its conditional mean. The intercept has Y units; lag slopes are unitless when all lags use the same units. Here p is the highest order with all lags1 through p; selecting only lags1 and4 differs from including four consecutive lags. Missing months must not be compressed into adjacent observations. Publication availability, not just observation date, governs usable inputs. This original example assumes internal monthly revenue is finalized at month-end without revision, unlike many economic releases. At30/09/2026, September revenue is20 million and August is18 million. Intercept2 and slopes0.5/0.2 imply October15.6 million. Conditional lag relationships are not causal effects. AR(2) estimation loses initial rows without two lags; compare lag orders on aligned usable samples."
    },
    {
      "id": "l2ts-s16",
      "title": "AR(2) ổn định: kiểm hệ số như một hệ|Stable AR(2): assess coefficients jointly",
      "text": "Không được mở rộng quy tắc AR(1) thành việc kiểm từng slope riêng lẻ. Với causal AR(2) có innovation mean0, variance hữu hạn và không tương quan, điều kiện dừng là: lag2 nằm giữa−1 và1; tổng lag1 và lag2 nhỏ hơn1; lag2 trừ lag1 nhỏ hơn1. Bộ0,5 và0,2 thỏa cả ba; mean dài hạn là2 chia cho0,3, khoảng6,666667 triệu. Bộ0,8 và0,4 có từng hệ số nhỏ hơn1 nhưng tổng1,2, nên không phải stable causal AR(2). Bộ0,8 và0,2 nằm trên biên unit root; mẫu số mean bằng0. Một mẫu số khác0 cũng chưa đủ: không tính−10 từ2 chia cho−0,2 rồi gọi đó là stationary mean của bộ0,8/0,4. Với AR(p) tổng quát, nghiệm của lag polynomial phải ở ngoài unit circle; đừng nhầm với eigenvalues của companion matrix, phải ở trong unit circle. Các điều kiện này nói về model có tham số cố định và innovations phù hợp, không chứng minh coefficients thực tế sẽ không đổi. Nếu tăng trưởng, mùa vụ hoặc break chưa được mô hình hóa, ổn định đại số vẫn chưa đủ để dùng ngân sách.|Do not extend the AR(1) rule to separate slope checks. For causal AR(2) with appropriate zero-mean finite-variance uncorrelated innovations, require lag2 between−1 and1, lag1 plus lag2 below1, and lag2 minus lag1 below1. Slopes0.5/0.2 meet these restrictions and intercept2 implies mean6.666667 million. Slopes0.8/0.4 fail jointly despite each being below1;0.8/0.2 lies on a unit-root boundary. A nonzero mean denominator alone is insufficient:−10 from the unstable example is not a stationary mean. General AR lag-polynomial roots must lie outside the unit circle, while companion-matrix eigenvalues lie inside. Fixed-parameter algebraic stability does not establish stable real-world coefficients or adequate trend/seasonal/break specification."
    },
    {
      "id": "l2ts-s17",
      "title": "Dự báo nhiều kỳ: thay đúng lag, giữ nguyên origin|Multi-step forecasting: replace the right lag at one origin",
      "text": "Giữ origin30/09, coefficients2/0,5/0,2 và thông tin20/18. Forecast tháng10 là15,6. Tháng11 dùng forecast tháng10 làm lag1 nhưng tháng9 đã biết làm lag2: kết quả13,8. Tháng12 dùng13,8 và15,6, ra12,02. Bảng lịch bên dưới phân biệt dữ kiện thật đã biết và giá trị dự báo; tuyệt đối không chèn actual tháng10 vào forecast tháng11 được tạo từ30/09. Khi target là tổng doanh thu quý4, point forecast mean là tổng ba conditional means,41,42 triệu trong ví dụ; variance của tổng không bằng tổng ba forecast-error variances nếu chúng tương quan. Đây là forecast theo coefficients cố định, chưa cộng parameter uncertainty. Dự báo có thể tiến về mean khi model stable nhưng mỗi realization vẫn có shocks. Chọn horizon theo quyết định: thanh toán một hóa đơn tháng12 khác chuẩn bị tổng tiền cho cả quý. Không so RMSE một bước của model A với RMSE ba bước của model B rồi tuyên bố A tốt hơn.|Keep the30/09 origin, coefficients2/0.5/0.2 and known values20/18. October is15.6; November uses forecast October and known September to give13.8; December uses13.8/15.6 to give12.02. The calendar distinguishes known observations from forecasts. The quarterly conditional-mean total is41.42 million, but its error variance includes cross-horizon covariances. These are fixed-coefficient forecasts, excluding parameter uncertainty. Stable forecasts can approach a mean while realizations contain shocks. Match the horizon to the cash decision; comparing one-step RMSE with three-step RMSE confounds model and task."
    },
    {
      "id": "l2ts-s18",
      "title": "Shock lan truyền và forecast cập nhật|Shock propagation and an updated forecast",
      "text": "Đặt innovation variance là4 triệu bình phương, shocks tương lai có conditional mean0, cùng conditional variance4 và không tương quan theo model. Sai số một bước là innovation mới. Sai số hai bước còn chứa0,5 lần shock bước1; sai số ba bước chứa0,5 lần shock bước2 và0,45 lần shock bước1, vì0,45 bằng0,5 bình phương cộng0,2. Vì vậy các forecast-error variances lần lượt4;5;5,81. Không dùng ARCH variance của một innovation tương lai thay cho variance của forecast error đã tích lũy. Đây là bất định do shocks dưới model đã biết, không phải intervals đã hiệu chuẩn; cần thêm phân phối/ước lượng hoặc simulation phù hợp để tạo interval. Khi31/10 thực sự có doanh thu16, updated forecast tháng11 dùng16 và20, ra14, cao hơn original13,8 đúng0,2 triệu. Sai số forecast tháng10 là0,4, nhân lag1 slope0,5 tạo revision0,2 nếu giữ nguyên coefficients. Nếu refit coefficients hoặc sửa dữ liệu, revision còn có các thành phần khác. Không thay số14 vào hồ sơ forecast cũ để làm backtest trông tốt hơn.|Assume future innovations have conditional mean0, constant conditional variance4 million-squared and the maintained unpredictability conditions. Two-step error carries0.5 of the first shock; three-step error carries0.5 of the second and0.45 of the first, because0.45 equals0.5 squared plus0.2. Error variances are4,5 and5.81. They are not future-date ARCH innovation variances or already calibrated intervals. Parameter uncertainty is excluded. If October actual16 becomes available on31/10, the updated November forecast is14 rather than the original13.8: a0.2 revision from0.5 times October surprise0.4. Re-estimation or revisions can add other effects. Preserve the original forecast log; never overwrite it with later information."
    },
    {
      "id": "l2ts-s19",
      "title": "Đọc hệ số theo ngày: drift, break hay cửa sổ khác?|Dated coefficients: drift, break or a different window?",
      "text": "Case riêng trong bảng snapshot dùng cùng target doanh thu triệu, AR(2), không trend và không seasonal dummy. Tại30/06, expanding A có intercept2 và slopes0,5/0,2; tại30/09, A là3 và0,4/0,2, còn rolling B là6 và0,2/0,1. Mỗi bộ là output được cung cấp cho bài tập, không được fit từ bốn forecasts ở bảng đánh giá. Các hàng khác origin và sample: sự khác nhau có thể do thông tin mới, estimation noise, thay đổi cửa sổ hoặc cơ chế kinh doanh. Không có covariance/SE hoặc kiểm định joint ổn định được cung cấp, nên không kết luận structural break có ý nghĩa thống kê hay xác định một tháng break. Khoảng tin cậy riêng từng slope nếu có cũng không thay một kiểm định joint phù hợp. CUSUM hoặc kiểm định instability khác chỉ được đọc với assumptions và cách hiệu chỉnh đúng; không tự đặt p-value từ chênh slopes. Để chẩn đoán, kiểm dữ liệu/vintage và đối chiếu cùng target/specification; so expanding và rolling tại cùng origin; xem residuals theo lịch; kiểm bằng thiết kế định trước hoặc công cụ phù hợp dynamic errors. Window B phản ứng nhanh nhưng ít quan sát hơn; A giữ thông tin dài hơn nhưng có thể mang regime cũ. Chọn cửa sổ tối ưu sau khi nhìn hết kết quả rồi báo như đã định trước là selection bias.|The separate dated snapshot case uses revenue in millions and AR(2) without trends or seasonal indicators. Expanding A changes from intercept/slopes2/0.5/0.2 at30/06 to3/0.4/0.2 at30/09; rolling B at30/09 is6/0.2/0.1. Supplied coefficients are not estimated from four evaluation forecasts. Different origins and samples confound new information, noise, window changes and genuine drift/breaks. No covariance estimates or joint stability-test output are supplied, so neither a significant break nor its date is established. Separate slope intervals do not replace an appropriate joint test. CUSUM requires valid assumptions/calibration; slope differences do not supply its p-value. Audit vintages/specifications, compare windows at common origins and inspect dated errors before inference. B adapts with less data; A retains history that may contain an old regime. Choosing a window after inspecting all outcomes introduces selection risk."
    },
    {
      "id": "l2ts-s20",
      "title": "Phê duyệt chính sách forecast bằng log theo origin|Approve a forecast policy using origin-stamped records",
      "text": "Bảng log dưới là bốn forecasts một bước được lưu trước khi actual xuất hiện, do hai chính sách refit chỉ dùng training đến origin tương ứng; cả preprocessing và chọn lag/cửa sổ đều phải tuân theo hạn thông tin. Bốn rows dùng expanding A và rolling B, không áp coefficients30/09 ngược về tháng6. Các coefficients cho ba origins đầu không được cung cấp; không tuyên bố đã tái ước lượng chúng từ bảng này. A có squared errors tổng18,96, RMSE khoảng2,177154; B tổng20,64, RMSE2,271563. B có absolute error1 ở ba rows đầu nhưng thiếu dự báo4,2 triệu ở row cuối. A kém ở tháng9 với error3; lời khuyên có trách nhiệm phải giữ cả hai điểm yếu. A thắng RMSE trên mẫu này, không đủ kết luận win có ý nghĩa thống kê hay A sẽ thắng mọi regime. Nếu mục tiêu là dự phòng thanh khoản thì loss bất đối xứng/đuôi thiếu tiền quan trọng hơn chỉ RMSE; positive error ở đây nghĩa forecast doanh thu quá thấp, không tự đồng nghĩa thiếu cash vì còn công nợ/chi phí. Phải định nghĩa cash target riêng. Memo có thể chọn A tạm thời cho mean revenue, giữ B làm challenger, so naive/seasonal benchmark trên thêm origins và final test chưa xem. Ghi ngày review, giới hạn sử dụng và fallback khi dữ liệu lỗi hoặc sai số vượt tolerance đã đặt trước; không đặt tolerance sau khi nhìn errors.|The four one-step forecasts are origin-stamped before actuals and come from refit policies using information through each origin, including preprocessing and window/lag selection. Do not apply September coefficients retrospectively. Earlier coefficients are not provided; this table does not reconstruct their estimation. A has SSE18.96/RMSE2.177154; B has SSE20.64/RMSE2.271563. B has three errors of magnitude1 then underpredicts by4.2; A misses September by3. A provisionally wins this small-sample mean-revenue criterion, without a significance or future-win claim. Liquidity needs a separately defined cash target and downside loss: positive revenue error alone does not imply a cash shortfall. Keep B as a challenger, compare benchmarks on more origins, reserve an unseen final test and specify review/fallback rules before seeing new errors."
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
    },
    {
      "id": "l2ts-season-two",
      "name": "Seasonal forecast hai kỳ cùng origin|Two-step seasonal forecast at one origin",
      "eq": "Yhat_{t+2}=c+φ×Yhat_{t+1}+θ×Y_{t−2}",
      "vars": "Model Yt có lag1 và lag4; c intercept, φ lag1 slope, θ lag4 slope. Tại origin t, Yt−2 đã biết; innovations mean0 có điều kiện.|The Yt model has lags1/4; c intercept, φ lag1 slope, θ lag4 slope. Yt−2 is available at origin t; innovations have zero conditional mean.",
      "example": "1+0,5×13+0,2×12=9,9.|1+0.5×13+0.2×12=9.9.",
      "trap": "Không dùng Yt−3 lần nữa hoặc actual t+1 chưa biết.|Do not reuse Yt−3 or use an unknown t+1 actual.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-arch-one",
      "name": "Variance ARCH(1) một bước|One-step ARCH(1) variance",
      "eq": "h_{t+1}=ω+α×e_t²",
      "vars": "h: conditional innovation variance; ω>0 baseline; α≥0 shock coefficient; et innovation đã quan sát từ mean model. Return dùng decimal.|h conditional innovation variance; ω>0 baseline; α≥0 shock coefficient; et observed innovation from the mean model. Returns use decimals.",
      "example": "ω0,0001,α0,6,et0,02 cho h0,00034; căn h≈0,0184391.|ω0.0001,α0.6,et0.02 give h0.00034; its square root≈0.0184391.",
      "trap": "Variance có đơn vị return bình phương; volatility cần căn, rồi nhân100 để ra%.|Variance has squared-return units; volatility needs the square root, then multiply100 for percent.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-arch-two",
      "name": "Variance ARCH hai bước tại origin t|Two-step ARCH variance at origin t",
      "eq": "hhat_{t+2}=ω+α×hhat_{t+1}",
      "vars": "hhat: conditional forecasts tại cùng origin; ω,α từ ARCH(1). Kỳ vọng squared future innovation bằng future conditional variance theo mean/variance model phù hợp.|hhat conditional forecasts at the same origin; ω,α from ARCH(1). Expected squared future innovation equals its variance forecast under the maintained mean/variance model.",
      "example": "0,0001+0,6×0,00034=0,000304.|0.0001+0.6×0.00034=0.000304.",
      "trap": "Đây là variance innovation tại ngày t+2, không phải variance tổng return hai ngày.|This is innovation variance at t+2, not variance of a cumulative two-day return.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-arch-mean",
      "name": "Unconditional variance ARCH(1)|ARCH(1) unconditional variance",
      "eq": "hbar=frac(ω;1−α)",
      "vars": "hbar: unconditional variance hữu hạn khi model ổn định second moment; ω>0,0≤α<1, innovation chuẩn hóa conditional mean0 và conditional second moment1 theo quá khứ.|hbar finite unconditional variance under second-moment stability; ω>0,0≤α<1, standardized innovations have conditional mean0 and conditional second moment1 given the past.",
      "example": "0,0001/(1−0,6)=0,00025.|0.0001/(1−0.6)=0.00025.",
      "trap": "Không bảo đảm fourth moment hữu hạn hoặc mean model đúng; α≥1 không dùng stationary variance này.|This guarantees neither a finite fourth moment nor a valid mean model; do not use this stationary variance for α≥1.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-spread",
      "name": "Độ lệch quan hệ dài hạn giả định|Deviation from an assumed long-run relationship",
      "eq": "S_t=Y_t−a−b×X_t",
      "vars": "a intercept,b coefficient của quan hệ mức; St độ lệch. Cointegration phải được xác minh riêng, không suy từ phép tính này.|a intercept,b coefficient of the level relationship; St deviation. Cointegration needs separate evidence, not merely this calculation.",
      "example": "Y154,a2,b1,5,X100 cho S2.|Y154,a2,b1.5,X100 give S2.",
      "trap": "Residual/spread nhỏ trong mẫu chưa chứng minh stationary hay tradable.|A small in-sample residual/spread does not establish stationarity or tradability.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ecm",
      "name": "Conditional mean change trong ECM minh họa|Conditional mean change in an illustrative ECM",
      "eq": "ΔYhat_t=λ×S_{t−1}+γ×ΔX_t",
      "vars": "λ: adjustment coefficient trong phương trình Y; St−1: prior spread, đã biết; γ: short-run slope; ΔXt là scenario đầu vào, không tự biết trước. Ví dụ bỏ intercept/lags khác theo giả định.|λ adjustment coefficient in the Y equation; St−1 prior known spread; γ short-run slope; ΔXt is a scenario input, not automatically known in advance. The example assumes no other intercept/lags.",
      "example": "λ−0,2,S2,γ0,5,scenarioΔX4 cho1,6; correction riêng−0,4.|λ−0.2,S2,γ0.5,scenarioΔX4 give1.6; correction alone is−0.4.",
      "trap": "Một coefficient âm không chứng minh hệ ổn định hoặc causal; ΔX chưa biết thì forecast có điều kiện theo scenario.|One negative coefficient does not establish joint-system stability or causality; unknown ΔX makes this scenario-conditional.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-arp",
      "name": "Mô hình AR(p) với intercept|AR(p) with an intercept",
      "eq": "Y_t=c+φ_1×Y_{t−1}+…+φ_p×Y_{t−p}+ε_t",
      "vars": "c intercept cùng đơn vị Y; φj hệ số lagj; p số lags liên tiếp; εt innovation conditional mean0 theo quá khứ.|c intercept in Y units; φj lag-j slope; p consecutive lags; εt innovation with conditional mean0 given the past.",
      "example": "AR(2): c2,φ1=0,5,φ2=0,2,Yt20,Yt−1=18 cho forecast15,6 ở bước1.|AR(2): c2,φ1=0.5,φ2=0.2,Yt20,Yt−1=18 give step1 forecast15.6.",
      "trap": "Lag order không phải forecast horizon; availability của lag vẫn cần kiểm.|Lag order is not forecast horizon; lag availability still needs checking.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-one",
      "name": "AR(2): một bước tại origin t|AR(2): one step at origin t",
      "eq": "Yhat_{t+1}=c+φ_1×Y_t+φ_2×Y_{t−1}",
      "vars": "Yhat tạo tại cùng origin t; c,φ cố định trong recursion; Yt vàYt−1 đã biết.|Yhat is made at origin t; c,φ fixed through recursion; Yt/Yt−1 are available.",
      "example": "2+0,5×20+0,2×18=15,6 triệu.|2+0.5×20+0.2×18=15.6 million.",
      "trap": "Không thay Yt−1 bằng Yt; đây là hai observations khác nhau.|Do not replace Yt−1 with Yt; they are different observations.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-two",
      "name": "AR(2): hai bước cùng origin|AR(2): two steps at one origin",
      "eq": "Yhat_{t+2}=c+φ_1×Yhat_{t+1}+φ_2×Y_t",
      "vars": "Yhat t+1 là forecast, Yt là actual đã biết tại origin t; future innovations có conditional mean0.|Yhat t+1 is a forecast; Yt is known at origin t; future innovations have conditional mean0.",
      "example": "2+0,5×15,6+0,2×20=13,8.|2+0.5×15.6+0.2×20=13.8.",
      "trap": "Không dùng actual t+1 chỉ có sau origin.|Do not insert an actual t+1 observed only after the origin.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-three",
      "name": "AR(2): ba bước cùng origin|AR(2): three steps at one origin",
      "eq": "Yhat_{t+3}=c+φ_1×Yhat_{t+2}+φ_2×Yhat_{t+1}",
      "vars": "Cả hai lag đầu vào đều là forecasts tạo tại origin t, coefficients cố định.|Both inputs are forecasts generated at origin t with fixed coefficients.",
      "example": "2+0,5×13,8+0,2×15,6=12,02.|2+0.5×13.8+0.2×15.6=12.02.",
      "trap": "Không giữ Yt làm lag2 mãi khi horizon tăng.|Do not keep Yt as lag2 at every horizon.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-mean",
      "name": "Mean dài hạn của stable causal AR(2)|Stable causal AR(2) long-run mean",
      "eq": "μ=frac(c;1−φ_1−φ_2)",
      "vars": "μ unconditional mean hữu hạn; c intercept; φ1,φ2 thỏa mọi điều kiện AR(2) stable, innovations mean0 và variance hữu hạn.|μ finite unconditional mean; c intercept; φ1/φ2 satisfy all causal AR(2) stability restrictions; innovations zero-mean with finite variance.",
      "example": "2/(1−0,5−0,2)=6,666667 triệu.|2/(1−0.5−0.2)=6.666667 million.",
      "trap": "Mẫu số khác0 chưa đủ; không áp cho bộ unstable0,8/0,4.|A nonzero denominator is insufficient; do not apply to unstable0.8/0.4.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-psi2",
      "name": "Trọng số shock sau hai khoảng trong AR(2)|AR(2) shock weight after two intervals",
      "eq": "ψ_2=φ_1²+φ_2",
      "vars": "ψ2 là hệ số của innovation t+1 trong sai số forecast t+3; φ1,φ2 từ model cố định.|ψ2 weights innovation t+1 in the t+3 forecast error; φ1/φ2 from the fixed model.",
      "example": "0,5²+0,2=0,45.|0.5²+0.2=0.45.",
      "trap": "Shock có đường truyền trực tiếp lag2 và gián tiếp qua hai lag1.|A shock travels directly through lag2 and indirectly through two lag1 links.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-error3",
      "name": "Variance sai số forecast AR(2) ba bước|AR(2) three-step forecast-error variance",
      "eq": "V_3=σ²×(1+φ_1²+(φ_1²+φ_2)²)",
      "vars": "σ² innovation variance không đổi; shocks tương lai mean0 và uncorrelated theo model với conditional variance này; V3 đơn vị Y bình phương, coefficients coi đã biết.|σ² constant innovation variance; future shocks have mean0 and are uncorrelated with this conditional variance under the model; V3 in squared Y units, coefficients treated as known.",
      "example": "σ²4,φ1=0,5,φ2=0,2 cho4×(1+0,25+0,2025)=5,81.|σ²4,φ1=0.5,φ2=0.2 give4×(1+0.25+0.2025)=5.81.",
      "trap": "Không phải variance tổng ba kỳ hoặc interval; chưa có parameter uncertainty.|Not variance of a three-period sum or an interval; parameter uncertainty excluded.",
      "c": "quantitative",
      "u": "l2-time-series-foundations"
    },
    {
      "id": "l2ts-ar2-revision",
      "name": "Revision forecast hai bước khi có actual mới|Two-step forecast revision after a new actual",
      "eq": "R=φ_1×(Y_{t+1}−Yhat_{t+1})",
      "vars": "R bằng updated forecast t+2 tại origin t+1 trừ forecast cũ t+2 tại origin t; cùng coefficients, Yt không đổi, không refit.|R is updated t+2 forecast at origin t+1 minus old t+2 forecast at origin t; same coefficients and Yt, no refit.",
      "example": "Actual16 trừ forecast15,6 là0,4; nhân0,5 ra revision0,2.|Actual16 minus forecast15.6 is0.4; times0.5 gives revision0.2.",
      "trap": "Khi refit hoặc sửa dữ liệu, không quy toàn bộ revision cho shock này.|With refits or data revisions, this shock alone does not explain the whole revision.",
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
    },
    {
      "id": "l2ts-case5",
      "title": "Mean ổn nhưng risk budget tăng?|Stable mean but a higher risk budget?",
      "facts": "Model daily return có residual Ljung–Box p0,40 ở lags đã chọn; kiểm ARCH p0,02, alpha0,05. Cho mean model đúng, shock cuối2% dạng decimal0,02; ARCH ω0,0001,α0,6. A giữ variance cố định để đơn giản; B forecast ARCH và validate; C thêm AR lag để tăng expected return. Tính variance/volatility một bước, variance hai bước và dài hạn rồi đề xuất kế hoạch.|Daily-return model residual Ljung–Box p0.40 at selected lags; ARCH-test p0.02, alpha0.05. Assume a valid mean model, latest2% shock as decimal0.02; ARCH ω0.0001,α0.6. A retains constant variance for simplicity; B forecasts ARCH with validation; C adds an AR lag to increase expected return. Compute one-step variance/volatility, two-step and long-run variance, then propose a plan.",
      "answer": "Không reject null không có residual autocorrelation tại các lags đã chọn; reject no-ARCH null theo p được cho. h1=0,00034, sigma≈1,8439089%; h2=0,000304; unconditional0,00025. Chọn B làm candidate kiểm ngoài mẫu về variance/risk; chưa đủ forecast errors để tuyên bố B tốt nhất. A có thể là benchmark hữu ích và thắng khi estimates ARCH không ổn định. C cần evidence về mean, không suy từ squared residuals. Forecast volatility tăng chưa định hướng return hoặc tự quyết position size; còn constraints, tails, costs và uncertainty.|Do not reject the null of no residual autocorrelation at tested lags; reject the no-ARCH null using the supplied p-value. h1=0.00034,sigma≈1.8439089%;h2=0.000304;unconditional0.00025. B is a candidate for out-of-sample variance/risk validation, not a proven winner without forecast errors. A remains a useful benchmark and may win with unstable ARCH estimates. C needs mean evidence, not squared-residual dependence. Higher volatility identifies neither return direction nor automatic position size; consider constraints, tails, costs and uncertainty."
    },
    {
      "id": "l2ts-case6",
      "title": "Bản kế hoạch forecast quý đã khóa|A frozen quarterly forecast plan",
      "facts": "Dùng c1,φ0,5,θ0,2,origin t biết Yt20,Yt−3=10,Yt−2=12. Báo cáo A tính bước1=13 rồi dùng seasonal10 tiếp cho bước2; B dùng seasonal12; C chờ actual t+1 rồi tính bước2 nhưng ghi cùng origin t. Chọn kế hoạch phù hợp yêu cầu phải ra hai forecast ngay hôm nay; sau đó đặt kiểm tra bổ sung.|Use c1,φ0.5,θ0.2,with origin t observations Yt20,Yt−3=10,Yt−2=12. A forecasts step1=13 and reuses seasonal10 for step2; B uses seasonal12; C waits for the t+1 actual but labels the forecast as origin t. Choose a plan when both forecasts are required today and specify further checks.",
      "answer": "B cho hai forecast13 và9,9. A cho9,5 do dùng sai seasonal date; C là updated-origin forecast hợp lệ nếu ghi đúng origin nhưng không đáp ứng yêu cầu ban đầu. Ghi bảng ngày của từng input, backtest cùng origin/horizon và so seasonal naive. Chưa biết coefficients estimated uncertainty, residual autocorrelation hoặc structural break nên chưa phê duyệt toàn bộ model chỉ từ phép tính đúng.|B gives forecasts13 and9.9. A gives9.5 from the wrong seasonal date. C can be a valid updated-origin forecast when labeled correctly, but does not meet the original requirement. Record dates for every input, backtest matched origins/horizons and compare seasonal naive. Correct arithmetic alone does not approve the model without coefficient uncertainty, residual and structural-break checks."
    },
    {
      "id": "l2ts-case7",
      "title": "Spread nhỏ có đủ để giao dịch?|Is a small spread enough to trade?",
      "facts": "Hai chuỗi được giả định I(1), quan hệ estimate Y=2+1,5X+S. Latest Y154,X100; Engle–Granger p0,04 trong specification được cung cấp, alpha0,05. ECM scenario ΔYhat=−0,2Sprev+0,5ΔX; prior spread2,scenarioΔX4. A trade ngay vì correlation cao; B kiểm point-in-time relationship, stability và execution; C difference hai series và bỏ hoàn toàn long-run term. Hãy tính và cân nhắc.|Assume two I(1) series with estimated relationship Y=2+1.5X+S. Latest Y154,X100; supplied Engle–Granger p0.04 for the chosen specification, alpha0.05. ECM scenario ΔYhat=−0.2Sprev+0.5ΔX,with prior spread2 and scenarioΔX4. A trades immediately for high correlation; B checks point-in-time stability/execution; C differences both and drops the long-run term. Compute and assess.",
      "answer": "S2; conditional ΔY1,6 gồm correction−0,4 và short-run2. Reject no-cointegration null trong specification đã cho, không xác nhận causal hoặc profit. B là quy trình có căn cứ; cần holdout, costs, borrow availability, hedge ratio và breaks. C có thể phù hợp nếu cointegration không được hỗ trợ hoặc model levels không đáng tin, nhưng nếu cointegration có cơ sở thì bỏ long-run term có thể mất thông tin. ScenarioΔX4 không phải forecastX đã chứng minh. Một λ âm không xác nhận hệ hai phương trình ổn định.|S2;conditional ΔY1.6 combines correction−0.4 and short-run2. Reject the no-cointegration null in the supplied specification, without establishing causality/profit. B is a defensible process requiring holdouts,costs,borrow availability,hedge ratios and breaks. C can suit unsupported cointegration or unreliable levels, but dropping a supported long-run term may discard information. ScenarioΔX4 is not a validated X forecast. One negative λ does not establish joint-system stability."
    },
    {
      "id": "l2ts-case8",
      "title": "Kế hoạch doanh thu quý4 trước ngày tháng10 bắt đầu|A fourth-quarter revenue plan before October begins",
      "facts": "Bạn là analyst ngày30/09/2026. Doanh thu nội bộ tháng9 là20 triệu, tháng8 là18 triệu, đã có ngay cuối tháng. AR(2) cố định c2,slopes0,5/0,2, future innovations conditional mean0. Phòng kinh doanh gửi kế hoạch tháng11 dùng actual tháng10 là16; con số đó chỉ xuất hiện31/10. Hãy lập forecasts tháng10,11,12 có thể lưu thật sự tại30/09; chỉ rõ input actual/forecast và tính mean tổng quý4.|You are the analyst on30/09/2026. Finalized internal September/August revenue is20/18 million. A fixed AR(2) has intercept2 and slopes0.5/0.2 with zero conditional-mean future innovations. Sales supplies a November plan using October actual16, available only31/10. Produce the October–December forecasts genuinely available on30/09, identify actual/forecast inputs and total the quarterly conditional means.",
      "answer": "Các forecasts là15,6;13,8;12,02, tổng41,42 triệu. Bước2 dùng forecast15,6 và actual tháng9 là20; bước3 dùng cả hai forecasts13,8/15,6. Không sử dụng16 trong hồ sơ30/09. Có thể cập nhật sau31/10 nhưng phải giữ phiên bản cũ. Tổng point forecasts là conditional mean tổng theo model, không phải cash thu chắc chắn; thời điểm thu tiền, chi phí và uncertainty cần kế hoạch riêng. Runner-up seasonal-naive chỉ có thể so công bằng khi có cùng dates/horizon và dữ liệu mùa vụ, chưa được cho ở case.|Forecasts15.6/13.8/12.02 total41.42 million. Step2 uses forecast15.6 and known September20; step3 uses forecasts13.8/15.6. Keep October16 out of the30/09 record; later updates get new origins. The sum is a model conditional mean, not guaranteed cash receipts. Collection timing, costs and uncertainty need separate planning. A seasonal-naive challenger requires matching dates/horizons and seasonal observations not supplied here."
    },
    {
      "id": "l2ts-case9",
      "title": "Phê duyệt một model có từng slope dưới1|Approve a model whose individual slopes are below1",
      "facts": "Trưởng nhóm đề xuất AR(2) c2 với slopes0,8 và0,4 vì cả hai nhỏ hơn1. Một analyst tính mean−10 và muốn dùng cho ngân sách dài hạn. Model thay thế có slopes0,5/0,2. Hãy phân biệt việc thực hiện phép chia với việc model có stationary mean và đưa điều kiện phê duyệt.|A manager proposes intercept2 and AR(2) slopes0.8/0.4 because both are below1. An analyst computes mean−10 for long-range budgeting. A challenger has slopes0.5/0.2. Distinguish a possible division from a valid stationary mean and set approval conditions.",
      "answer": "Bộ0,8/0,4 không stable causal vì tổng1,2 vượt1;−10 không phải stationary mean hợp lệ. Bộ0,5/0,2 thỏa các bất đẳng thức AR(2), mean6,666667 theo giả định innovations. Chưa vì vậy tự động chọn challenger: còn cần phù hợp target, residual diagnostics, chronological validation và kiểm drift. Kiểm mã nguồn không dùng nhầm inverse lag roots với companion eigenvalues; ghi convention. Nếu unit-root/trend có căn cứ, xét biến đổi/đặc tả phù hợp thay vì ép một mean hữu hạn.|Slopes0.8/0.4 fail causal stability because their sum1.2 exceeds1;−10 is not a valid stationary mean. Slopes0.5/0.2 satisfy the joint restrictions and imply6.666667 under maintained innovation assumptions. Challenger approval still requires target fit, residual diagnostics, chronological validation and drift checks. Document root conventions; do not confuse inverse lag roots and companion eigenvalues. A supported unit root/trend calls for appropriate specification rather than forcing a finite mean."
    },
    {
      "id": "l2ts-case10",
      "title": "Có số thật mới: sửa dự báo hay sửa lịch sử?|New actual: update the forecast or rewrite history?",
      "facts": "Dùng case AR(2)2/0,5/0,2, origin30/09 biết20/18. Innovation variance4, innovations tương lai conditional mean0 và conditional variance cố định. Đến31/10 mới biết actual tháng10 bằng16. Hãy tính original forecast tháng11, updated forecast tháng11 nếu không refit và revision; giải thích vì sao variance forecast-error ba bước khác4 và vì sao không được thay forecast gốc trong đánh giá.|Use the2/0.5/0.2 AR(2) case with30/09 information20/18. Future innovations have conditional mean0 and constant variance4. October actual16 arrives on31/10. Calculate original and updated November forecasts and their revision with no refit; explain the three-step error variance and why the original forecast log must remain intact.",
      "answer": "Original13,8; updated14; revision0,2 từ0,5×(16−15,6). Shock bước1 đi vào error bước3 với weight0,45; variance bước3 là5,81, khác innovation variance4. Có thể kiểm bằng các đường shocks±2 nhưng không dùng phân phối hai điểm để ngầm tuyên bố interval chuẩn95%. Giữ cả record30/09 và31/10; đánh giá đúng origin/horizon. Nếu đồng thời refit thì phải tách revision do data mới và do parameter update. Một backtest dùng bản mới thay bản cũ có look-ahead bias.|Original13.8, updated14, revision0.2 from0.5×(16−15.6). The first shock reaches step3 with weight0.45; three-step error variance5.81 differs from innovation variance4. Enumerating±2 shock paths can check moments without implying normal95% intervals. Preserve both origin records and compare matching horizons. If coefficients are also refitted, distinguish information and parameter updates. Replacing the old record with the newer forecast creates look-ahead bias."
    },
    {
      "id": "l2ts-case11",
      "title": "Hội đồng chọn expanding hay rolling?|Committee choice: expanding or rolling?",
      "facts": "Xem hai bảng dated snapshots/log trong phần19–20: A expanding và B rolling36 tháng. Tại30/09, A c3,slopes0,4/0,2; B c6,slopes0,2/0,1, cùng September20/August18. Bốn actuals tháng7–10 là20/18/20/16; forecasts A18/16/17/14,6; B19/19/19/11,8. Mọi forecast được cung cấp như record lưu trước actual, mỗi origin refit bằng dữ liệu sẵn có. Trưởng nhóm muốn chọn B vì coefficient mới nhỏ hơn và3/4 errors tốt hơn. Bạn cần tính RMSE, đọc row cuối, nhận xét stability và đề xuất quyết định kèm điều kiện đảo chiều.|Use the dated snapshot/log tables in sections19–20: expanding A and rolling36-month B. At30/09, A has3/0.4/0.2 and B6/0.2/0.1 with September20/August18. July–October actuals are20/18/20/16; A forecasts18/16/17/14.6, B19/19/19/11.8. Each is supplied as an origin-stamped refit forecast using available data. A manager favors B for smaller recent slopes and better errors on three dates. Calculate RMSE, inspect the final miss, assess what stability evidence is missing and propose a reversible decision.",
      "answer": "RMSE A√4,74≈2,177154, B√5,16≈2,271563. A thấp hơn nhưng miss tháng9 bằng3; B tốt hơn3 rows nhưng miss tháng10 bằng4,2. Nếu mục tiêu mean revenue và chi phí triển khai tương đương, có thể giữ A tạm thời, B là challenger; không có formal uncertainty/significance hoặc final test để tuyên bố winner chung. Chênh coefficients không chứng minh break: samples/windows khác, chưa có covariance/test phù hợp. Nếu B thắng thêm origins/đổi regime và giảm decision loss sau chi phí thì đổi lựa chọn; nếu cash target/loss khác thì thiết kế đánh giá lại. Ghi tolerance trước các forecasts mới và dùng fallback khi dữ liệu ngoài phạm vi. Không suy alpha/profit từ RMSE hoặc coi3/4 số đếm là đủ.|A RMSE√4.74≈2.177154 beats B√5.16≈2.271563 here; A misses September by3, while B wins three dates but misses October by4.2. For mean revenue with similar costs, provisionally retain A and challenge with B. No formal uncertainty/significance evidence or unseen final test establishes a universal winner. Different coefficients across samples/windows do not prove a break without suitable inference. Reverse the choice if new comparable origins/regime evidence favors B on decision loss after costs; redesign evaluation for a different cash target/loss. Set future tolerances in advance and retain a fallback. RMSE does not establish alpha/profit and a three-of-four win count ignores magnitudes."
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
    },
    {
      "id": "l2ts-q15",
      "question": "c1,φ0,5,θ0,2,Yhat1=13,Yt−2=12. Seasonal two-step?|c1,φ0.5,θ0.2,Yhat1=13,Yt−2=12. Seasonal two-step?",
      "options": [
        "9,5|9.5",
        "13|13",
        "9,9|9.9"
      ],
      "correct": 2,
      "explanation": "1+0,5×13+0,2×12.|1+0.5×13+0.2×12.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q16",
      "question": "ARCH ω0,0001,α0,6,e0,02. One-step variance?|ARCH ω0.0001,α0.6,e0.02. One-step variance?",
      "options": [
        "0,00034|0.00034",
        "0,00025|0.00025",
        "0,0121|0.0121"
      ],
      "correct": 0,
      "explanation": "Bình phương decimal shock trước nhânα.|Square the decimal shock before multiplying by α.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q17",
      "question": "h0,00034. Volatility ở đơn vị phần trăm?|h0.00034. Volatility in percent?",
      "options": [
        "0,0184391|0.0184391",
        "1,8439088915|1.8439088915",
        "0,034|0.034"
      ],
      "correct": 1,
      "explanation": "Căn variance rồi nhân100.|Take square root of variance,then multiply100.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q18",
      "question": "ARCH ω0,0001,α0,6,hhat1=0,00034. hhat2?|ARCH ω0.0001,α0.6,hhat1=0.00034. hhat2?",
      "options": [
        "0,00034|0.00034",
        "0,00068|0.00068",
        "0,000304|0.000304"
      ],
      "correct": 2,
      "explanation": "Future squared innovation được thay bằng conditional variance forecast.|Replace the future squared innovation with its conditional variance forecast.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q19",
      "question": "ARCH ω0,0001,α0,6,stable second moment. Unconditional variance?|ARCH ω0.0001,α0.6,stable second moment. Unconditional variance?",
      "options": [
        "0,00025|0.00025",
        "0,0001|0.0001",
        "0,00034|0.00034"
      ],
      "correct": 0,
      "explanation": "ω chia1−α.|ω divided by1−α.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q20",
      "question": "Spread Y−2−1,5X;Y154,X100. S?|Spread Y−2−1.5X;Y154,X100. S?",
      "options": [
        "−2|-2",
        "2|2",
        "4|4"
      ],
      "correct": 1,
      "explanation": "154−2−150.|154−2−150.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q21",
      "question": "ECM conditional ΔY=−0,2×S+0,5×ΔX;S2,scenarioΔX4. ΔY?|ECM conditional ΔY=−0.2×S+0.5×ΔX;S2,scenarioΔX4. ΔY?",
      "options": [
        "−0,4|-0.4",
        "2|2",
        "1,6|1.6"
      ],
      "correct": 2,
      "explanation": "Correction−0,4 cộng short-run2.|Correction−0.4 plus short-run2.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q22",
      "question": "Ljung–Box ở8 lags,ARMA p1,q1,usual model_df=p+q. Test df?|Ljung–Box8 lags,ARMA p1,q1,usual model_df=p+q. Test df?",
      "options": [
        "6|6",
        "2|2",
        "8|8"
      ],
      "correct": 0,
      "explanation": "8 trừ2 model degrees of freedom.|8 minus2 model degrees of freedom.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q23",
      "question": "Residual LB p0,40 và ARCH p0,02,alpha0,05. Diễn giải?|Residual LB p0.40 and ARCH p0.02,alpha0.05. Interpretation?",
      "options": [
        "ARCH chứng minh expected return tăng|ARCH proves expected returns rise",
        "Chưa reject null không có residual autocorrelation; variance dynamics cần xem lại|Do not reject the null of no residual autocorrelation; reconsider variance dynamics",
        "Mean/variance đều đã được chứng minh đúng|Both mean and variance are proved correct"
      ],
      "correct": 1,
      "explanation": "Hai test hỏi hai cấu trúc khác nhau; non-rejection không chứng minh model.|The tests address different structures; non-rejection does not validate the model.",
      "type": "application"
    },
    {
      "id": "l2ts-q24",
      "question": "Trong ARCH(1) đối xứng, shock+2% so với−2% cùng mean model?|In symmetric ARCH(1),compare+2% versus−2% shocks under the same mean model?",
      "options": [
        "Shock dương luôn tăng expected return|Positive shocks always raise expected return",
        "Shock âm luôn cho variance thấp hơn|Negative shocks always imply lower variance",
        "Cùng forecast variance do cùng squared shock|Same variance forecast because squared shocks match"
      ],
      "correct": 2,
      "explanation": "Mô hình này không có sign asymmetry.|This model has no sign asymmetry.",
      "type": "application"
    },
    {
      "id": "l2ts-q25",
      "question": "Kiểm residual từ estimated cointegrating equation cần gì?|What is needed when testing residuals of an estimated cointegrating equation?",
      "options": [
        "Cointegration-specific reference và kiểm I(1)/deterministic terms|Cointegration-specific reference and I(1)/deterministic-term checks",
        "Chỉ Pearson correlation cao|Only high Pearson correlation",
        "OLS t critical chuẩn thay cho mọi test|Ordinary OLS t critical values for every test"
      ],
      "correct": 0,
      "explanation": "Estimation ở bước đầu thay distribution của residual-based test.|First-stage estimation changes the residual-test reference distribution.",
      "type": "application"
    },
    {
      "id": "l2ts-q26",
      "question": "Engle–Granger p0,04,alpha0,05 trong specification đã cho. Kết luận?|Engle–Granger p0.04,alpha0.05 under the supplied specification. Conclusion?",
      "options": [
        "Chứng minh X gây Y|Prove X causes Y",
        "Reject no-cointegration null; vẫn cần stability và execution checks|Reject no-cointegration null; still check stability and execution",
        "Bảo đảm profit nếu spread khác0|Profit is guaranteed for nonzero spreads"
      ],
      "correct": 1,
      "explanation": "Cointegration evidence không đồng nghĩa causal hay tradable profit.|Cointegration evidence is not causality or tradable profit.",
      "type": "application"
    },
    {
      "id": "l2ts-q27",
      "question": "AR(2) c2,φ1=0,5,φ2=0,2,Yt20,Yt−1=18. Forecast một bước?|AR(2) c2,φ1=0.5,φ2=0.2,Yt20,Yt−1=18. One-step forecast?",
      "options": [
        "15,6|15.6",
        "16|16",
        "14,6|14.6"
      ],
      "correct": 0,
      "explanation": "2 cộng10 cộng3,6; cả hai lags đã biết.|2 plus10 plus3.6; both lags are known.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q28",
      "question": "Giữ cùng origin và model câu trước, forecast bước1 là15,6. Forecast bước2?|Same origin/model as above, step1 forecast15.6. Step2 forecast?",
      "options": [
        "13,4|13.4",
        "13,8|13.8",
        "12,92|12.92"
      ],
      "correct": 1,
      "explanation": "Dùng forecast15,6 ở lag1,actual20 ở lag2;2+7,8+4=13,8.|Use forecast15.6 at lag1 and actual20 at lag2;2+7.8+4=13.8.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q29",
      "question": "AR(2) c2,slopes0,5/0,2; forecasts bước1/2 là15,6/13,8. Forecast bước3 cùng origin?|AR(2) c2,slopes0.5/0.2; steps1/2 forecasts15.6/13.8. Step3 at that origin?",
      "options": [
        "12,9|12.9",
        "11,66|11.66",
        "12,02|12.02"
      ],
      "correct": 2,
      "explanation": "2+0,5×13,8+0,2×15,6=12,02; không giữ actual20 mãi.|2+0.5×13.8+0.2×15.6=12.02; do not keep using actual20.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q30",
      "question": "Stable causal AR(2) c2,φ1=0,5,φ2=0,2,innovations mean0. Long-run mean?|Stable causal AR(2) c2,φ1=0.5,φ2=0.2,zero-mean innovations. Long-run mean?",
      "options": [
        "6,666666667|6.666666667",
        "4|4",
        "10|10"
      ],
      "correct": 0,
      "explanation": "Mẫu số1−0,5−0,2=0,3; chỉ hợp lệ dưới giả định stable.|Denominator1−0.5−0.2=0.3; valid under the stability assumptions.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q31",
      "question": "Bộ AR(2)φ1=0,8,φ2=0,4: tổng hai slopes để kiểm joint restriction bằng bao nhiêu?|AR(2)φ1=0.8,φ2=0.4: what is their sum for the joint restriction?",
      "options": [
        "0,32|0.32",
        "1,2|1.2",
        "0,4|0.4"
      ],
      "correct": 1,
      "explanation": "Tổng1,2 vượt1 nên không stable causal, dù từng slope nhỏ hơn1.|Sum1.2 exceeds1, violating causal stability despite individual slopes below1.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q32",
      "question": "AR(2) slopes0,5/0,2. Weight shock bước1 trong error bước3?|AR(2) slopes0.5/0.2. First-shock weight in the step3 error?",
      "options": [
        "0,25|0.25",
        "0,7|0.7",
        "0,45|0.45"
      ],
      "correct": 2,
      "explanation": "Cộng đường gián tiếp0,5² với đường lag2 trực tiếp0,2.|Add indirect0.5 squared to direct lag2 weight0.2.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q33",
      "question": "AR(2)slopes0,5/0,2,innovations uncorrelated với constant conditional variance4,coefficients biết. Variance error bước3?|AR(2)slopes0.5/0.2,uncorrelated innovations with constant conditional variance4,known coefficients. Step3 error variance?",
      "options": [
        "5,81|5.81",
        "5|5",
        "12|12"
      ],
      "correct": 0,
      "explanation": "4 nhân tổng squared weights1;0,5;0,45,ra5,81. Không phải variance tổng ba kỳ.|4 times the sum of squared weights1,0.5,0.45 gives5.81; not variance of a three-period sum.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q34",
      "question": "Origin mới biết Yt+1=16,Yt20; vẫn c2,slopes0,5/0,2. Updated forecast t+2?|New origin knows Yt+1=16,Yt20; unchanged c2,slopes0.5/0.2. Updated t+2 forecast?",
      "options": [
        "13,8|13.8",
        "14|14",
        "14,2|14.2"
      ],
      "correct": 1,
      "explanation": "2+0,5×16+0,2×20=14; forecast cũ13,8 được giữ riêng.|2+0.5×16+0.2×20=14; preserve old13.8 separately.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q35",
      "question": "Actuals20/18/20/16; forecast policy A18/16/17/14,6. RMSE bốn forecasts?|Actuals20/18/20/16; policy A forecasts18/16/17/14.6. Four-forecast RMSE?",
      "options": [
        "2,514956|2.514956",
        "2,1|2.1",
        "2,177154106|2.177154106"
      ],
      "correct": 2,
      "explanation": "Errors2,2,3,1,4; squared total18,96,chia4 rồi căn.|Errors2,2,3,1.4; square sum18.96, divide by4 and take the root.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q36",
      "question": "Cùng actuals20/18/20/16; forecast B19/19/19/11,8. RMSE?|Same actuals20/18/20/16; B forecasts19/19/19/11.8. RMSE?",
      "options": [
        "2,271563338|2.271563338",
        "1,8|1.8",
        "4,543126677|4.543126677"
      ],
      "correct": 0,
      "explanation": "Errors1,−1,1,4,2; squared total20,64 nên RMSE√5,16.|Errors1,−1,1,4.2; squared total20.64 gives RMSE√5.16.",
      "type": "numerical"
    },
    {
      "id": "l2ts-q37",
      "question": "Bạn nhận actual tháng10 vào31/10. Đánh giá forecast hai bước được lưu30/09 thế nào?|October actual arrives31/10. How do you evaluate the two-step forecast stored30/09?",
      "options": [
        "Dùng actual tháng10 để tái tạo record30/09 rồi so cùng horizon|Insert October actual into the30/09 record and compare at that horizon",
        "Giữ record30/09; updated forecast31/10 là origin/horizon khác|Preserve30/09; the31/10 update has a different origin/horizon",
        "Gộp original và updated theo ngày target rồi chỉ giữ bản sai ít hơn|Group originals/updates by target date and keep the lower-error version"
      ],
      "correct": 1,
      "explanation": "Forecast vintage và horizon là một phần của đối tượng đánh giá; không chọn version bằng errors tương lai.|Vintage and horizon define the evaluated forecast; future errors cannot select its version.",
      "type": "application"
    },
    {
      "id": "l2ts-q38",
      "question": "Model AR(2) slopes0,8/0,4 so với0,5/0,2. Cách phê duyệt nào có căn cứ?|Compare AR(2)slopes0.8/0.4 with0.5/0.2. Which approval basis is justified?",
      "options": [
        "Chọn bộ0,8/0,4 vì slopes riêng nhỏ hơn1 và mean tính được−10|Choose0.8/0.4 because individual slopes are below1 and mean computes to−10",
        "Dùng mean của hai bộ như scenarios stable vì mẫu số đều khác0|Treat both computed means as stable scenarios because neither denominator is zero",
        "Bộ đầu không stable causal; bộ sau đạt joint restrictions nhưng còn cần validation|The first fails causal stability; the second meets joint restrictions but still needs validation"
      ],
      "correct": 2,
      "explanation": "Stable mean cần toàn bộ điều kiện, không chỉ từng slope hay denominator.|A stable mean needs all restrictions, not individual slopes or denominator alone.",
      "type": "application"
    },
    {
      "id": "l2ts-q39",
      "question": "Expanding slopes đổi từ0,5/0,2 ngày30/06 sang0,4/0,2 ngày30/09; rolling cùng30/09 là0,2/0,1. Chưa có covariance hoặc stability test. Kết luận?|Expanding slopes change0.5/0.2 on30/06 to0.4/0.2 on30/09; rolling at30/09 is0.2/0.1. No covariance or stability test. Conclusion?",
      "options": [
        "Có thay đổi estimates cần audit dates/windows và kiểm định phù hợp; chưa xác nhận break|Estimates differ; audit dates/windows and use suitable inference before confirming a break",
        "Xác nhận break tại30/09 từ chênh rolling/expanding cùng ngày và dùng B ngay|Confirm a30/09 break from same-date window differences and switch immediately to B",
        "Xác nhận mean ổn định vì mọi snapshot đều có slopes cùng dấu và nhỏ hơn1|Confirm mean stability because all snapshots have same-sign slopes below1"
      ],
      "correct": 0,
      "explanation": "Thay đổi estimates có thể do sample/noise/windows; chưa có output để kết luận ý nghĩa thống kê hoặc ngày break.|Estimate changes can reflect samples,noise or windows; significance and break date are not supplied.",
      "type": "application"
    },
    {
      "id": "l2ts-q40",
      "question": "A có RMSE2,177154; B2,271563 trên4 origins,nhưng B thắng3 dates. Chọn cho mean revenue với operating costs tương đương?|A RMSE2.177154;B2.271563 on4 origins,but B wins3 dates. Choose for mean revenue with similar operating costs?",
      "options": [
        "Đổi sang B vì số dates thắng là tiêu chí đủ, bỏ row cuối như một outlier|Switch to B because win count suffices, excluding the final row as an outlier",
        "Ưu tiên A tạm thời theo RMSE,giữ B làm challenger và kiểm thêm origins/final test|Provisionally favor A by RMSE, retain B as challenger and evaluate more origins/an unseen final test",
        "Chọn A làm winner lâu dài và dùng RMSE này để đặt cash buffer cho mọi khách hàng|Declare A the permanent winner and use this RMSE as the cash buffer for every client"
      ],
      "correct": 1,
      "explanation": "RMSE xét magnitude,nhưng bốn origins không chứng minh dominance. Cash/risk decision cần target/loss riêng.|RMSE reflects magnitudes, but four origins cannot prove dominance. Cash/risk decisions need their own targets/losses.",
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
    ],
    [
      "statsmodels ·residual Ljung–Box and model degrees of freedom",
      "https://www.statsmodels.org/stable/generated/statsmodels.stats.diagnostic.acorr_ljungbox.html"
    ],
    [
      "arch ·conditional variance forecasting",
      "https://arch.readthedocs.io/en/latest/univariate/forecasting.html"
    ],
    [
      "statsmodels ·Engle–Granger assumptions/null/reference distribution",
      "https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html"
    ],
    [
      "statsmodels ·AutoReg lags, common estimation samples",
      "https://www.statsmodels.org/stable/generated/statsmodels.tsa.ar_model.AutoReg.html"
    ],
    [
      "statsmodels ·CUSUM assumptions and parameter-stability output",
      "https://www.statsmodels.org/stable/generated/statsmodels.stats.diagnostic.breaks_cusumolsresid.html"
    ],
    [
      "Hyndman & Athanasopoulos ·origin-matched validation",
      "https://otexts.com/fpptr/tscv.html"
    ]
  ],
  "calendar": {
    "headers": [
      "Target|Target",
      "Lag1 tại origin30/09|Lag1 at30/09 origin",
      "Lag2 tại origin30/09|Lag2 at30/09 origin",
      "Forecast triệu|Forecast million"
    ],
    "rows": [
      [
        "10/2026",
        "Actual09/2026:20",
        "Actual08/2026:18",
        "15.6"
      ],
      [
        "11/2026",
        "Forecast10/2026:15.6",
        "Actual09/2026:20",
        "13.8"
      ],
      [
        "12/2026",
        "Forecast11/2026:13.8",
        "Forecast10/2026:15.6",
        "12.02"
      ]
    ]
  },
  "snapshots": {
    "headers": [
      "Origin|Origin",
      "Policy / cửa sổ observation|Policy / observation window",
      "c",
      "φ1",
      "φ2"
    ],
    "rows": [
      [
        "30/06/2026",
        "A expanding ·01/2022–06/2026",
        "2",
        "0.5",
        "0.2"
      ],
      [
        "30/09/2026",
        "A expanding ·01/2022–09/2026",
        "3",
        "0.4",
        "0.2"
      ],
      [
        "30/09/2026",
        "B rolling ·10/2023–09/2026",
        "6",
        "0.2",
        "0.1"
      ]
    ]
  },
  "forecastLog": {
    "headers": [
      "Origin / cutoff",
      "Target / actual công bố cuối tháng|Target / actual finalized at month-end",
      "Actual",
      "A expanding",
      "B rolling"
    ],
    "rows": [
      [
        "30/06/2026",
        "07/2026",
        "20",
        "18",
        "19"
      ],
      [
        "31/07/2026",
        "08/2026",
        "18",
        "16",
        "19"
      ],
      [
        "31/08/2026",
        "09/2026",
        "20",
        "17",
        "19"
      ],
      [
        "30/09/2026",
        "10/2026",
        "16",
        "14.6",
        "11.8"
      ]
    ]
  }
};

function renderSection(id){
const lang=window.CFA_STUDY_CONTEXT?.lang||window.document?.documentElement?.lang||'vi',tr=s=>String(s).split('|')[lang==='en'?1:0]??String(s).split('|')[0],esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const rows=id==='l2ts-s17'?D.calendar:id==='l2ts-s19'?D.snapshots:id==='l2ts-s20'?D.forecastLog:null;if(!rows)return '';
const label=id==='l2ts-s17'?'Lịch forecast AR(2) cùng origin|Same-origin AR(2) forecast calendar':id==='l2ts-s19'?'Snapshot hệ số theo ngày giả lập|Synthetic dated coefficient snapshots':'Log dự báo theo origin giả lập|Synthetic origin-stamped forecast log';
return '<div class="textbook-table-wrap" data-time-series-table="112"><table aria-label="'+esc(tr(label))+'"><thead><tr>'+rows.headers.map(h=>'<th scope="col">'+esc(tr(h))+'</th>').join('')+'</tr></thead><tbody>'+rows.rows.map(row=>'<tr>'+row.map((v,i)=>i?'<td>'+esc(tr(v))+'</td>':'<th scope="row">'+esc(tr(v))+'</th>').join('')+'</tr>').join('')+'</tbody></table></div><p>'+esc(tr('Dữ liệu và output được cung cấp riêng cho bài tập; không phải kết quả nghiên cứu doanh nghiệp thật.|Original exercise-supplied data/output; not empirical results from a real issuer.'))+'</p>';
}

const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2ts-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,renderSection,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết kế hoạch forecast với target, origin, horizon, benchmark và điều kiện dừng dùng.|Write a forecast plan with target, origin, horizon, benchmark and stop conditions.',answer:D.cases[3].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Time series LevelII: xu hướng, tính dừng, AR và đánh giá forecast trên dữ liệu theo thời gian. LOS2027 còn chờ đối chiếu.|LevelII time series: trend, stationarity, AR and chronological forecast evaluation.2027 outcome mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_TIMESERIES={data:D,attachFormulas,renderSection};})();
