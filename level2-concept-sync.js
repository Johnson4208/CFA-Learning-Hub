/* Synchronize existing LevelII teaching into named Concept Library entries. */
(function(){'use strict';const rows=[
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-residual",
    "title": "Residual · Phần dư|Residual",
    "aliases": [
      "residual",
      "residuals",
      "phần dư"
    ],
    "text": "Actual trừ fitted value của model đã ước lượng;khác error của quá trình thực. Pattern có thể gợi ý vấn đề,không tự chứng minh nguyên nhân.|Observed outcome minus an estimated model’s fitted value;different from the true-process error. Patterns suggest checks,not a proven cause.",
    "example": "Actual16,fitted15,6:residual dương0,4 nghĩa model dự báo thấp hơn observation.|Actual16,fitted15.6:positive residual0.4 means the model underpredicts.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "Actual trừ fitted value của model đã ước lượng;khác error của quá trình thực. Pattern có thể gợi ý vấn đề,không tự chứng minh nguyên nhân.|Observed outcome minus an estimated model’s fitted value;different from the true-process error. Patterns suggest checks,not a proven cause."
  },
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-anova",
    "title": "ANOVA · Phân rã biến thiên|ANOVA",
    "aliases": [
      "ANOVA",
      "analysis of variance"
    ],
    "text": "Trong OLS có intercept,phân chia tổng biến thiên quanh mean thành phần giải thích và residual. Degrees of freedom gắn với sample và số parameters.|For intercept OLS,decomposes variation around the mean into explained and residual components. Degrees of freedom depend on sample size and parameters.",
    "example": "SST90,SSE18:phần giải thích72. Classical F cần assumptions phù hợp,chứ bảng đẹp không bảo đảm dự báo.|SST90,SSE18 imply explained variation72. Classical F needs its assumptions;fit does not guarantee prediction.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "Trong OLS có intercept,phân chia tổng biến thiên quanh mean thành phần giải thích và residual. Degrees of freedom gắn với sample và số parameters.|For intercept OLS,decomposes variation around the mean into explained and residual components. Degrees of freedom depend on sample size and parameters."
  },
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-aic",
    "title": "AIC · Tiêu chí thông tin Akaike|AIC · Akaike information criterion",
    "aliases": [
      "AIC",
      "Akaike"
    ],
    "text": "Tiêu chí cân bằng likelihood fit và độ phức tạp;so các model có sample,target và likelihood convention tương thích. Giá trị thấp hơn được ưu tiên theo tiêu chí này.|Balances likelihood fit against complexity. Compare compatible samples,targets and likelihood conventions;lower is preferred under this criterion.",
    "example": "AIC A287,79,B286,74 ưu tiên B trong ví dụ,không chứng minh B thắng ngoài mẫu.|AIC A287.79/B286.74 favors B in the example,not proof of out-of-sample superiority.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "Tiêu chí cân bằng likelihood fit và độ phức tạp;so các model có sample,target và likelihood convention tương thích. Giá trị thấp hơn được ưu tiên theo tiêu chí này.|Balances likelihood fit against complexity. Compare compatible samples,targets and likelihood conventions;lower is preferred under this criterion."
  },
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-bic",
    "title": "BIC · Tiêu chí thông tin Bayes|BIC · Bayesian information criterion",
    "aliases": [
      "BIC",
      "Bayesian information criterion"
    ],
    "text": "Tiêu chí fit/complexity với penalty phụ thuộc số quan sát. Có thể chọn khác AIC;không trộn scores dùng parameter-count conventions khác nhau.|A fit/complexity criterion whose penalty depends on sample size. It may disagree with AIC;parameter-count conventions must match.",
    "example": "Trong bài có cùng100 observations,BIC ưu tiên A dù AIC ưu tiên B.|In the common100-observation example,BIC favors A while AIC favors B.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "Tiêu chí fit/complexity với penalty phụ thuộc số quan sát. Có thể chọn khác AIC;không trộn scores dùng parameter-count conventions khác nhau.|A fit/complexity criterion whose penalty depends on sample size. It may disagree with AIC;parameter-count conventions must match."
  },
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-hc-hac",
    "title": "HC/HAC · Covariance vững|HC/HAC · Robust covariance",
    "aliases": [
      "HC",
      "HAC",
      "robust covariance"
    ],
    "text": "HC điều chỉnh inference cho variance thay đổi;HAC còn xét dependence theo lag dưới điều kiện phù hợp. Không tự sửa mean sai,endogeneity hoặc leakage.|HC adjusts inference for heteroskedasticity;HAC also addresses lag dependence under suitable conditions. Neither repairs wrong means,endogeneity or leakage.",
    "example": "SE đổi có thể làm t statistic tăng hoặc giảm;robust không có nghĩa SE luôn lớn hơn.|Changed SEs can raise or lower a t statistic;robust does not mean always larger.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "HC điều chỉnh inference cho variance thay đổi;HAC còn xét dependence theo lag dưới điều kiện phù hợp. Không tự sửa mean sai,endogeneity hoặc leakage.|HC adjusts inference for heteroskedasticity;HAC also addresses lag dependence under suitable conditions. Neither repairs wrong means,endogeneity or leakage."
  },
  {
    "course": "quantitative",
    "lesson": "l2-multiple-regression-foundations",
    "id": "l2-collinearity",
    "title": "Multicollinearity · Đa cộng tuyến|Multicollinearity",
    "aliases": [
      "multicollinearity",
      "collinearity",
      "đa cộng tuyến"
    ],
    "text": "Predictors có quan hệ tuyến tính mạnh làm khó tách ảnh hưởng từng hệ số. Prediction vẫn có thể tương đối ổn;đừng nhầm với causal identification.|Strong linear relationships among predictors complicate separate coefficient estimates. Prediction may remain useful;this is distinct from causal identification.",
    "example": "Revenue và assets cùng đo quy mô:kiểm VIF,coefficient stability và mục tiêu trước khi xóa biến.|Revenue/assets both measure size:check VIF,stability and the goal before dropping one.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
      ]
    ],
    "preview": "Predictors có quan hệ tuyến tính mạnh làm khó tách ảnh hưởng từng hệ số. Prediction vẫn có thể tương đối ổn;đừng nhầm với causal identification.|Strong linear relationships among predictors complicate separate coefficient estimates. Prediction may remain useful;this is distinct from causal identification."
  },
  {
    "course": "quantitative",
    "lesson": "l2-influence-logistic-decisions",
    "id": "l2-leverage",
    "title": "Leverage · Điểm xa trong predictor space|Leverage",
    "aliases": [
      "leverage",
      "điểm đòn bẩy"
    ],
    "text": "Trong chẩn đoán hồi quy,leverage nói về vị trí predictors so với mẫu,không phải leverage tài chính. Điểm leverage cao chưa nhất thiết có residual lớn hoặc influence lớn.|Regression leverage concerns predictor-space position,not financial debt leverage. High leverage alone establishes neither a large residual nor high influence.",
    "example": "Một doanh nghiệp rất lớn có thể là high-leverage observation;kiểm sai dữ liệu và influence trước khi loại.|An unusually large firm may be a high-leverage observation;check data and influence before removal.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
      ]
    ],
    "preview": "Trong chẩn đoán hồi quy,leverage nói về vị trí predictors so với mẫu,không phải leverage tài chính. Điểm leverage cao chưa nhất thiết có residual lớn hoặc influence lớn.|Regression leverage concerns predictor-space position,not financial debt leverage. High leverage alone establishes neither a large residual nor high influence."
  },
  {
    "course": "quantitative",
    "lesson": "l2-influence-logistic-decisions",
    "id": "l2-cook",
    "title": "Cook’s distance · Điểm ảnh hưởng|Cook’s distance",
    "aliases": [
      "Cook",
      "Cook’s distance",
      "Cook's distance"
    ],
    "text": "Diagnostic tổng hợp mức thay đổi fit liên quan đến việc bỏ một observation trong OLS. Là dấu hiệu để audit,không phải quy tắc xóa tự động.|OLS diagnostic summarizing fit sensitivity associated with omitting an observation. An audit signal,not an automatic deletion rule.",
    "example": "Đối chiếu estimates khi giữ/bỏ điểm cùng economic rationale;ghi lại sensitivity thay vì giấu điểm.|Compare fits with/without a point alongside its economic rationale;record rather than hide sensitivity.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
      ]
    ],
    "preview": "Diagnostic tổng hợp mức thay đổi fit liên quan đến việc bỏ một observation trong OLS. Là dấu hiệu để audit,không phải quy tắc xóa tự động.|OLS diagnostic summarizing fit sensitivity associated with omitting an observation. An audit signal,not an automatic deletion rule."
  },
  {
    "course": "quantitative",
    "lesson": "l2-influence-logistic-decisions",
    "id": "l2-logistic",
    "title": "Logistic regression · Hồi quy logistic|Logistic regression",
    "aliases": [
      "logistic",
      "logistic regression"
    ],
    "text": "Mô hình hóa xác suất event qua score biến đổi bằng logistic link. Cần định nghĩa event,horizon và information date;probability chưa phải hành động.|Models an event probability through a logistic transformation of a score. Define the event,horizon and information date;probability alone is not an action.",
    "example": "Default trong12 tháng khác overdue30 ngày;không gộp hai labels như cùng một outcome.|Twelve-month default differs from30-day delinquency;do not treat the labels as identical.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
      ]
    ],
    "preview": "Mô hình hóa xác suất event qua score biến đổi bằng logistic link. Cần định nghĩa event,horizon và information date;probability chưa phải hành động.|Models an event probability through a logistic transformation of a score. Define the event,horizon and information date;probability alone is not an action."
  },
  {
    "course": "quantitative",
    "lesson": "l2-influence-logistic-decisions",
    "id": "l2-odds-ratio",
    "title": "Odds ratio · Tỷ số odds|Odds ratio",
    "aliases": [
      "odds ratio",
      "odds"
    ],
    "text": "Odds so probability event với probability không event. Odds ratio khi predictor đổi không phải số percentage points của probability.|Odds compare event and nonevent probabilities. An odds ratio for a predictor change is not a probability-point change.",
    "example": "Probability0,2 có odds0,25;odds gấp đôi thành0,5 tương ứng probability khoảng0,3333.|Probability0.2 gives odds0.25;doubling odds to0.5 implies probability about0.3333.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
      ]
    ],
    "preview": "Odds so probability event với probability không event. Odds ratio khi predictor đổi không phải số percentage points của probability.|Odds compare event and nonevent probabilities. An odds ratio for a predictor change is not a probability-point change."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-forecast-origin",
    "title": "Forecast origin · Ngày ra dự báo|Forecast origin",
    "aliases": [
      "forecast origin",
      "origin",
      "ngày ra dự báo"
    ],
    "text": "Thời điểm chốt tập thông tin dùng để tạo forecast. Phải dùng dữ liệu đã available,tính cả publication vàrevision dates.|The information cutoff for a forecast,including publication and revision availability.",
    "example": "Dự báo lưu30/09 không dùng actual chỉ có31/10;cập nhật sau đó là origin mới.|A30/09 forecast cannot use an actual released31/10;that later update has a new origin.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Thời điểm chốt tập thông tin dùng để tạo forecast. Phải dùng dữ liệu đã available,tính cả publication vàrevision dates.|The information cutoff for a forecast,including publication and revision availability."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-forecast-horizon",
    "title": "Forecast horizon · Khoảng dự báo|Forecast horizon",
    "aliases": [
      "forecast horizon",
      "horizon"
    ],
    "text": "Số kỳ từ origin đến target. Cùng target date nhưng origins khác có thể cho horizons khác vàkhông cùng nhiệm vụ đánh giá.|Periods from origin to target. A common target date with different origins can imply different evaluation tasks.",
    "example": "Dự báo tháng11 từ30/09 là hai bước;từ31/10 là một bước.|November forecast from30/09 is two-step;from31/10 is one-step.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Số kỳ từ origin đến target. Cùng target date nhưng origins khác có thể cho horizons khác vàkhông cùng nhiệm vụ đánh giá.|Periods from origin to target. A common target date with different origins can imply different evaluation tasks."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-arp",
    "title": "AR(p) · Tự hồi quy|AR(p) · Autoregression",
    "aliases": [
      "AR(p)",
      "AR(1)",
      "AR(2)",
      "autoregressive",
      "autoregression"
    ],
    "text": "Conditional mean phụ thuộc các lag của chính chuỗi. Lag order khác horizon;khi forecast nhiều bước tại cùng origin,thay unknown future lags bằng forecasts theo model.|Conditional mean depends on the series’ own lags. Lag order differs from horizon;multi-step forecasts replace unknown future inputs with model forecasts.",
    "example": "AR(2) trong bài biết20/18,c2,slopes0,5/0,2:forecast đầu15,6;hai bước13,8.|The lesson’s AR(2) with20/18,intercept2,slopes0.5/0.2 gives15.6 then13.8.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Conditional mean phụ thuộc các lag của chính chuỗi. Lag order khác horizon;khi forecast nhiều bước tại cùng origin,thay unknown future lags bằng forecasts theo model.|Conditional mean depends on the series’ own lags. Lag order differs from horizon;multi-step forecasts replace unknown future inputs with model forecasts."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-stationarity",
    "title": "Covariance stationarity · Tính dừng|Covariance stationarity",
    "aliases": [
      "stationarity",
      "covariance stationary",
      "tính dừng"
    ],
    "text": "Mean vàvariance hữu hạn,không đổi;covariance chỉ phụ thuộc khoảng cách thời gian. Plot ổn định ngắn không chứng minh quá trình dừng.|Finite constant mean/variance with covariance depending only on time separation. A stable short plot does not prove stationarity.",
    "example": "AR(2) cần joint stability restrictions;không chỉ kiểm từng slope nhỏ hơn1.|AR(2) requires joint stability restrictions,not simply separate slopes below1.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Mean vàvariance hữu hạn,không đổi;covariance chỉ phụ thuộc khoảng cách thời gian. Plot ổn định ngắn không chứng minh quá trình dừng.|Finite constant mean/variance with covariance depending only on time separation. A stable short plot does not prove stationarity."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-innovation",
    "title": "Innovation · Shock chưa dự báo|Innovation",
    "aliases": [
      "innovation",
      "innovations"
    ],
    "text": "Phần mới không dự báo được bằng tập thông tin quá khứ dưới mean model đã giả định. Innovation variance khác variance của forecast error nhiều bước.|New information unpredictable from the past under the maintained mean model. Innovation variance differs from multi-step forecast-error variance.",
    "example": "Trong case AR(2),innovation variance4 nhưng variance error bước3 là5,81 vì shocks lan truyền.|The AR(2) example has innovation variance4 but step3 error variance5.81 through shock propagation.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Phần mới không dự báo được bằng tập thông tin quá khứ dưới mean model đã giả định. Innovation variance khác variance của forecast error nhiều bước.|New information unpredictable from the past under the maintained mean model. Innovation variance differs from multi-step forecast-error variance."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-arch",
    "title": "ARCH · Variance có điều kiện|ARCH · Conditional variance",
    "aliases": [
      "ARCH",
      "conditional variance"
    ],
    "text": "Mô hình variance innovation phụ thuộc squared innovations quá khứ. Có thể dự báo volatility persistence mà không dự báo hướng return.|Innovation variance depends on past squared innovations. Volatility persistence does not forecast return direction.",
    "example": "Với shock return decimal0,02 vàparameters đã cho,variance0,00034 tương ứng SD khoảng1,8439%.|The stated decimal return shock0.02 and parameters give variance0.00034,or SD about1.8439%.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Mô hình variance innovation phụ thuộc squared innovations quá khứ. Có thể dự báo volatility persistence mà không dự báo hướng return.|Innovation variance depends on past squared innovations. Volatility persistence does not forecast return direction."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-unit-root",
    "title": "Unit root · Nghiệm đơn vị|Unit root",
    "aliases": [
      "unit root",
      "random walk",
      "nghiệm đơn vị"
    ],
    "text": "Một dạng stochastic persistence làm stationary mean/variance thông thường không áp dụng. Differencing thay target từ mức sang thay đổi;test cần specification phù hợp.|A stochastic-persistence feature invalidating ordinary stationary moments. Differencing changes the target to changes;testing requires a suitable specification.",
    "example": "Không reject ADF null không có nghĩa đã chứng minh unit root đúng hoặc model đã tốt.|Failure to reject an ADF null proves neither the null nor model adequacy.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Một dạng stochastic persistence làm stationary mean/variance thông thường không áp dụng. Differencing thay target từ mức sang thay đổi;test cần specification phù hợp.|A stochastic-persistence feature invalidating ordinary stationary moments. Differencing changes the target to changes;testing requires a suitable specification."
  },
  {
    "course": "quantitative",
    "lesson": "l2-time-series-foundations",
    "id": "l2-cointegration",
    "title": "Cointegration · Đồng tích hợp|Cointegration",
    "aliases": [
      "cointegration",
      "đồng tích hợp"
    ],
    "text": "Quan hệ dài hạn mà một tổ hợp thích hợp của các level series không dừng có thể dừng,dưới integration assumptions. Không suy ra chỉ từ correlation cao.|A long-run relation where a suitable combination of nonstationary level series can be stationary under integration assumptions;high correlation alone is insufficient.",
    "example": "Spread nhỏ trong mẫu chưa đủ;residual-based test cần reference distribution phù hợp vàkiểm stability.|A small sample spread is insufficient;residual-based tests need appropriate reference distributions and stability checks.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-series-analysis"
      ]
    ],
    "preview": "Quan hệ dài hạn mà một tổ hợp thích hợp của các level series không dừng có thể dừng,dưới integration assumptions. Không suy ra chỉ từ correlation cao.|A long-run relation where a suitable combination of nonstationary level series can be stationary under integration assumptions;high correlation alone is insufficient."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-hierarchical",
    "title": "Hierarchical clustering · Phân cụm phân cấp|Hierarchical clustering",
    "aliases": [
      "hierarchical clustering",
      "phân cụm phân cấp"
    ],
    "text": "Tạo các nhóm lồng nhau. Agglomerative gộp từ singleton;divisive chia từ toàn bộ;không có nhãn target đúng được cung cấp.|Builds nested groups. Agglomerative merges singletons;divisive splits a whole set;no correct target labels are supplied.",
    "example": "Bốn điểm tạo full tree với ba merges;cluster IDs không phải xếp hạng đầu tư.|Four observations yield three full-tree merges;cluster IDs are not investment ranks.",
    "studyCategory": "core",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Tạo các nhóm lồng nhau. Agglomerative gộp từ singleton;divisive chia từ toàn bộ;không có nhãn target đúng được cung cấp.|Builds nested groups. Agglomerative merges singletons;divisive splits a whole set;no correct target labels are supplied."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-linkage",
    "title": "Linkage · Quy tắc gộp cụm|Linkage",
    "aliases": [
      "linkage",
      "single linkage",
      "complete linkage",
      "average linkage"
    ],
    "text": "Định nghĩa khoảng cách hoặc cost giữa cụm để chọn merge. Single dùng nearest cross-pair,complete farthest,average mọi cross-pairs.|Defines the intercluster distance/cost for merging. Single uses the nearest cross-pair,complete the farthest,average all cross-pairs.",
    "example": "Với AB/CD trong bài,final distances3/6/4,5;khác tiêu chí có thể đổi partition ở cùng cutoff.|Lesson AB/CD final distances3/6/4.5 can yield different partitions at one cutoff.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Định nghĩa khoảng cách hoặc cost giữa cụm để chọn merge. Single dùng nearest cross-pair,complete farthest,average mọi cross-pairs.|Defines the intercluster distance/cost for merging. Single uses the nearest cross-pair,complete the farthest,average all cross-pairs."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-dendrogram",
    "title": "Dendrogram · Cây phân cụm|Dendrogram",
    "aliases": [
      "dendrogram",
      "cây phân cụm"
    ],
    "text": "Nhánh cho hierarchy vàmerge height theo linkage. Khoảng cách ngang vàthứ tự leaves không phải feature distance hoặc quality rank.|Shows hierarchy and linkage-defined merge heights. Horizontal leaf spacing/order is neither feature distance nor quality ranking.",
    "example": "Cut4 cho single một cụm nhưng complete hai cụm trong ví dụ;bằng merge height cần kiểm threshold convention.|Cut4 yields one single group but two complete groups;exact heights need a threshold convention.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Nhánh cho hierarchy vàmerge height theo linkage. Khoảng cách ngang vàthứ tự leaves không phải feature distance hoặc quality rank.|Shows hierarchy and linkage-defined merge heights. Horizontal leaf spacing/order is neither feature distance nor quality ranking."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-ward",
    "title": "Ward · Tăng within-cluster SSE|Ward",
    "aliases": [
      "Ward",
      "Ward linkage"
    ],
    "text": "Trong Euclidean geometry,chọn merge có SSE tăng ít nhất ở bước đó. Greedy criterion không bảo đảm global optimum của mọi partition.|In Euclidean geometry,chooses the smallest incremental within-cluster SSE at each step. Greedy selection is not a global optimum guarantee.",
    "example": "Final cost20,25 vàstandard Ward height6,363961 trong bài là hai đại lượng khác;không phải portfolio variance.|The lesson’s final cost20.25 and standard Ward height6.363961 differ;neither is portfolio variance.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ],
      [
        "SciPy · linkage conventions",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.cluster.hierarchy.linkage.html"
      ]
    ],
    "preview": "Trong Euclidean geometry,chọn merge có SSE tăng ít nhất ở bước đó. Greedy criterion không bảo đảm global optimum của mọi partition.|In Euclidean geometry,chooses the smallest incremental within-cluster SSE at each step. Greedy selection is not a global optimum guarantee."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-silhouette",
    "title": "Silhouette · Độ tách cụm|Silhouette",
    "aliases": [
      "silhouette"
    ],
    "text": "So mean within-cluster distance với nearest other-cluster mean distance. Đánh giá geometry,không phải probability hoặc profit;singleton cần convention riêng.|Compares mean within-group distance with the nearest other-group mean. A geometric score,not a probability or profit;singletons need a convention.",
    "example": "B có within mean1,other mean4:score0,75. Mean bốn scores trong bài khoảng0,653734.|B has within mean1,other mean4 and score0.75;the four-point mean is about0.653734.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "So mean within-cluster distance với nearest other-cluster mean distance. Đánh giá geometry,không phải probability hoặc profit;singleton cần convention riêng.|Compares mean within-group distance with the nearest other-group mean. A geometric score,not a probability or profit;singletons need a convention."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-leakage",
    "title": "Data leakage · Rò rỉ thông tin|Data leakage",
    "aliases": [
      "data leakage",
      "leakage",
      "look-ahead bias"
    ],
    "text": "Thông tin không được phép tại thời điểm quyết định lọt vào features,preprocessing,selection hoặc validation. Chia thời gian thôi chưa bảo đảm label maturity.|Unavailable information contaminates features,preprocessing,selection or validation. Chronological splitting alone does not establish label maturity.",
    "example": "Fit vocabulary/scaler trên training;không fit bằng cả test rồi báo kết quả như untouched test.|Fit vocabulary/scalers on training,not the test subsequently described as untouched.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Thông tin không được phép tại thời điểm quyết định lọt vào features,preprocessing,selection hoặc validation. Chia thời gian thôi chưa bảo đảm label maturity.|Unavailable information contaminates features,preprocessing,selection or validation. Chronological splitting alone does not establish label maturity."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-backpropagation",
    "title": "Backpropagation · Lan truyền ngược|Backpropagation",
    "aliases": [
      "backpropagation",
      "chain rule"
    ],
    "text": "Tính gradients bằng chain rule qua network để optimizer cập nhật parameters. Không tự chọn architecture vàkhông chứng minh generalization.|Computes parameter gradients through a network using the chain rule. It neither selects architecture nor establishes generalization.",
    "example": "Training loss giảm sau một step chưa chứng minh model thắng trên future data.|Lower loss after a training step does not establish future performance.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Tính gradients bằng chain rule qua network để optimizer cập nhật parameters. Không tự chọn architecture vàkhông chứng minh generalization.|Computes parameter gradients through a network using the chain rule. It neither selects architecture nor establishes generalization."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-tfidf",
    "title": "TF–IDF · Trọng số từ|TF–IDF",
    "aliases": [
      "TF–IDF",
      "TF-IDF",
      "IDF"
    ],
    "text": "Kết hợp tần suất từ trongdocument với độ hiếm trên training corpus. Tokenization,smoothing vànormalization conventions quyết định con số.|Combines within-document frequency with rarity across a training corpus. Tokenization,smoothing and normalization conventions determine values.",
    "example": "IDF của từprofit khoảng1,287682 theo ba trainingdocuments trong bài;đừng tính lại bằng holdout.|The lesson’s three training documents give profit IDF about1.287682;do not refit with holdout.",
    "studyCategory": "optional",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Kết hợp tần suất từ trongdocument với độ hiếm trên training corpus. Tokenization,smoothing vànormalization conventions quyết định con số.|Combines within-document frequency with rarity across a training corpus. Tokenization,smoothing and normalization conventions determine values."
  },
  {
    "course": "quantitative",
    "lesson": "l2-machine-learning-evaluation",
    "id": "l2-validation",
    "title": "Validation vs final test · Chọn vàđánh giá|Validation versus final test",
    "aliases": [
      "validation",
      "final test",
      "untouched test"
    ],
    "text": "Development validation phục vụ chọn cấu hình;final test dành cho pipeline đã khóa. Dùng test để sửa model làm mất vai trò bằng chứng độc lập.|Development validation selects configurations;final testing evaluates a frozen pipeline. Test-driven revisions forfeit independent evaluation.",
    "example": "Giữ cùng target,horizon,dates khi so candidates;metric đẹp không tự là quyết định triển khai.|Compare matching targets,horizons and dates;an attractive metric alone does not approve deployment.",
    "studyCategory": "application",
    "related": [],
    "refs": [
      [
        "CFA2026 background · exam-year mapping pending",
        "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
      ]
    ],
    "preview": "Development validation phục vụ chọn cấu hình;final test dành cho pipeline đã khóa. Dùng test để sửa model làm mất vai trò bằng chứng độc lập.|Development validation selects configurations;final testing evaluates a frozen pipeline. Test-driven revisions forfeit independent evaluation."
  }
];const target=window.CFA_CONCEPT_DEPTH??=[];for(const item of rows)if(!target.some(x=>x.id===item.id))target.push(item);window.CFA_LEVEL2_CONCEPT_SYNC={ids:rows.map(x=>x.id)};})();
