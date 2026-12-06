/* Original Level II development lesson; official 2027 LOS mapping remains pending. */
(function(){'use strict';if(window.CFA_LEVEL2_REGRESSION)return;const D={
  "id": "l2-multiple-regression-foundations",
  "level": "II",
  "batch": 111,
  "scopeStatus": "2027-official-outcome-mapping-pending",
  "title": "Level II · Hồi quy nhiều biến và đọc kết quả|Level II · Multiple regression and interpreting results",
  "sections": [
    {
      "id": "l2mr-s1",
      "title": "Vai trò của mô hình|Define the modeling decision",
      "text": "Bắt đầu từ câu hỏi: giải thích lợi suất, dự báo hay đo tác động nhân quả? Xác định biến phụ thuộc, kỳ quan sát và tập thông tin có sẵn tại thời điểm quyết định. Một mô hình dự báo tốt không tự chứng minh quan hệ nhân quả. Bài này là bước Level II dựa trên nguồn nền tảng 2026; phạm vi LOS 2027 chưa được đối chiếu đầy đủ.|Start with the decision: explain returns, forecast, or estimate a causal effect? Define the target, observation horizon and information available at decision time. Predictive performance alone does not establish causality. This Level II development lesson uses 2026 background; full 2027 outcome mapping remains pending."
    },
    {
      "id": "l2mr-s2",
      "title": "Hệ số có điều kiện và đơn vị|Conditional coefficients and units",
      "text": "Trong ví dụ lợi suất tính bằng điểm phần trăm, hệ số thị trường 1,2 nghĩa là dự báo Y tăng 1,2 điểm khi X thị trường tăng một điểm, giữ các biến khác cố định. Đây là diễn giải mô hình, không phải kết luận rằng có thể can thiệp thị trường để tạo lợi suất. Intercept là giá trị dự báo tại mọi X bằng 0; có thể ngoài vùng dữ liệu.|In the percentage-point return example, market coefficient 1.2 means predicted Y rises 1.2 points per one-point increase in market X, holding other regressors fixed. This is a model interpretation, not an intervention claim. The intercept predicts Y when every X is zero, potentially outside observed support."
    },
    {
      "id": "l2mr-s3",
      "title": "Sai số, residual và giả định|Errors, residuals and assumptions",
      "text": "Error không quan sát được khác residual tính từ mẫu đã fit. Cần mô hình tuyến tính theo tham số, không đa cộng tuyến hoàn hảo và điều kiện ngoại sinh phù hợp để diễn giải OLS. Với suy luận t/F cổ điển còn cần cấu trúc phương sai và phụ thuộc sai số thích hợp; normality cho các kết quả hữu hạn mẫu chính xác cần được xét riêng. Không kiểm định được mọi giả định chỉ bằng residual plot.|The unobserved error differs from an in-sample fitted residual. OLS interpretation needs a model linear in parameters, no perfect multicollinearity and suitable exogeneity. Classical t/F inference additionally needs the appropriate variance/dependence structure; normality for exact finite-sample results is a separate condition. Residual plots cannot establish every assumption."
    },
    {
      "id": "l2mr-s4",
      "title": "R², adjusted R² và bậc tự do|Fit measures and degrees of freedom",
      "text": "Case có intercept, n=40, k=2 biến giải thích, SSE=50 và SST=200, cùng mẫu và cùng target. Residual degrees of freedom bằng 37. R² là tỷ lệ biến thiên mẫu được giải thích, không phải độ chính xác dự báo ngoài mẫu. Adjusted R² phạt thêm biến; có thể âm. Không so R² giữa hai target biến đổi khác nhau hoặc các mẫu khác nhau như bằng chứng trực tiếp mô hình tốt hơn.|The intercept model has n=40, k=2 regressors, SSE=50 and SST=200 on one sample/target. Residual degrees of freedom are 37. R² describes in-sample variation explained, not out-of-sample forecast accuracy. Adjusted R² penalizes extra regressors and can be negative. R² across transformed targets or different samples is not a direct ranking."
    },
    {
      "id": "l2mr-s5",
      "title": "Kiểm định tổng thể và kiểm định nhóm|Overall and joint tests",
      "text": "Overall F kiểm tra đồng thời các slope bằng 0 trong mô hình có intercept. Partial F so mô hình restricted và unrestricted lồng nhau, cùng dữ liệu và target. Không cộng hai t-statistics hoặc chọn một t riêng để thay kiểm định chung. Giá trị F tự nó chưa quyết định reject: còn cần bậc tự do, mức ý nghĩa và critical value/p-value phù hợp.|Overall F jointly tests zero slopes in an intercept model. Partial F compares nested restricted/unrestricted models on identical data and target. Adding t-statistics or selecting one individual t does not replace a joint test. An F value alone does not determine rejection; use degrees of freedom, significance level and an appropriate critical value or p-value."
    },
    {
      "id": "l2mr-s6",
      "title": "Quy trình chẩn đoán và quyết định dùng|Diagnostics and a deployment decision",
      "text": "Residual hình quạt gợi ý phương sai không đồng nhất; residual theo thời gian có cấu trúc gợi ý phụ thuộc; quan hệ cong gợi ý functional form cần xem lại. Collinearity có thể làm hệ số kém ổn định mà dự báo vẫn tương đối ổn. Robust SE không sửa omitted-variable bias hoặc look-ahead leakage. Giữ holdout theo thời gian, kiểm economic plausibility, sai số ngoài mẫu và sensitivity; ghi rõ điều kiện dừng dùng mô hình.|A residual fan suggests heteroskedasticity, temporal structure suggests dependence and curvature suggests functional-form problems. Collinearity can destabilize coefficients even with usable predictions. Robust SE does not cure omitted-variable bias or look-ahead leakage. Keep chronological holdouts; examine plausibility, out-of-sample errors and sensitivity, with explicit conditions for stopping model use."
    },
    {
      "id": "l2mr-s7",
      "title": "Phương sai thay đổi: sửa suy luận nào?|Changing variance: which inference needs repair?",
      "text": "Bạn so sánh lợi suất các công ty lớn và nhỏ, thấy residual phân tán rộng ở nhóm nhỏ. Đây là tín hiệu cần kiểm tra heteroskedasticity, chưa đủ chứng minh một nguyên nhân. Với conditional mean đúng và ngoại sinh phù hợp, OLS có thể vẫn ước lượng slope nhất quán; SE cổ điển có thể sai. HC thay covariance dùng cho SE, khoảng tin cậy và Wald test; giữ nguyên coefficients và fitted values của cùng phép fit. SE robust có thể lớn hơn hoặc nhỏ hơn SE cổ điển. Báo rõ HC variant, cỡ mẫu và quy tắc suy luận; không thay đổi phương pháp chỉ để p-value đẹp. Nếu target sai, bỏ sót biến gây bias hoặc dữ liệu tương lai lọt vào mẫu, thay SE chưa giải quyết vấn đề đó.|You compare returns across large and small firms and see wider residual dispersion among small firms. This prompts a heteroskedasticity check, without proving a cause. With a correct conditional mean and suitable exogeneity, OLS slopes can remain consistent while classical SE are invalid. HC changes the covariance used for SE, intervals and Wald tests; coefficients and fitted values from the same fit stay unchanged. Robust SE may be larger or smaller. Report the HC variant, sample size and inference rule; do not select it to obtain a preferred p-value. Wrong targets, confounding omitted variables and future-data leakage need separate repairs."
    },
    {
      "id": "l2mr-s8",
      "title": "HC, HAC và cấu trúc dữ liệu|HC, HAC and the data structure",
      "text": "Ví dụ chuỗi lợi suất tháng có sai số kéo dài qua nhiều tháng: HC chỉ chịu được phương sai thay đổi, không tự xử lý phụ thuộc theo thời gian. Xem residual theo thứ tự, cấu trúc kỳ chồng lấn và kiểm định BG phù hợp trước chọn HAC. HAC cần chọn lag/bandwidth, kernel và quy tắc hữu hạn mẫu; kiểm độ nhạy khi thay các lựa chọn hợp lý. Nó không bảo đảm kết quả tốt với mẫu quá ngắn hoặc mô hình động sai. Serial correlation tự nó không nhất thiết làm OLS biased nếu còn ngoại sinh phù hợp; hồi quy có lagged dependent variable và error tương quan có thể vi phạm điều kiện đó. Với panel nhiều công ty, cần xét phụ thuộc trong nhóm thay vì coi mọi hàng độc lập. Ghi cấu trúc lấy mẫu trước chọn covariance.|For monthly returns with persistent errors, HC tolerates changing variance but does not by itself handle serial dependence. Inspect time-ordered residuals, overlapping horizons and an appropriate BG diagnostic before choosing HAC. HAC needs lag/bandwidth, kernel and finite-sample choices; test sensitivity to reasonable alternatives. It cannot guarantee reliable inference in very short samples or a misspecified dynamic model. Serial correlation alone need not bias OLS under suitable exogeneity; a lagged dependent variable with correlated errors may violate that condition. In firm panels, consider within-group dependence instead of treating every row as independent. Specify the sampling structure before selecting covariance."
    },
    {
      "id": "l2mr-s9",
      "title": "Đa cộng tuyến: tách dự báo và giải thích|Collinearity: separate prediction from attribution",
      "text": "Mô hình dùng doanh thu và quy mô tài sản để giải thích margin; hai biến cùng đo quy mô nên khó tách riêng ảnh hưởng. VIF của một biến dùng R² từ hồi quy biến đó trên tất cả biến giải thích còn lại, không phải R² của mô hình target. Auxiliary R² bằng 0,9 cho VIF 10: precision từng slope giảm trong điều kiện so sánh thích hợp; đây không phải xác suất mô hình sai 90%. Không có ngưỡng cơ học bắt buộc xóa biến. Nếu mục tiêu là giải thích độc lập, xem lại đo lường, thiết kế mẫu và kiểm định chung; bỏ biến có cơ sở kinh tế có thể tạo omitted-variable bias. Nếu mục tiêu dự báo, có thể giữ mô hình làm benchmark nhưng kiểm chronological holdout và sự thay đổi quan hệ giữa predictors. Perfect collinearity khác high collinearity: trường hợp hoàn hảo không nhận dạng riêng các slope.|Revenue and asset size both proxy for scale in a margin model, making separate effects hard to identify precisely. A regressor’s VIF uses R² from regressing that regressor on all the other predictors, not the target model’s R². Auxiliary R² of 0.9 gives VIF 10: individual slope precision deteriorates under the relevant comparison, not a 90% probability the model is wrong. No mechanical threshold mandates deletion. For attribution, reconsider measurement, sampling and joint tests; dropping an economically relevant predictor can introduce omitted-variable bias. For prediction, retain a benchmark if justified but check chronological holdouts and changes in predictor relationships. Perfect collinearity prevents separate identification; high collinearity is different."
    },
    {
      "id": "l2mr-s10",
      "title": "Chọn dạng hàm và đưa dự báo về đơn vị gốc|Functional form and retransformation",
      "text": "Level–level mô tả mức thay đổi Y khi X tăng một đơn vị; log–level mô tả thay đổi theo tỷ lệ của Y; level–log mô tả thay đổi mức Y khi X thay đổi theo tỷ lệ; log–log cho elasticity cục bộ. Log cần dữ liệu dương và chọn theo cơ chế kinh tế, không chỉ để tăng R². Trong log–level, b bằng 0,08 và X tăng một đơn vị cho tỷ lệ tăng chính xác khoảng 8,3287%, còn 8% chỉ gần đúng. Với log error có conditional median 0, exponentiate fitted log cho conditional median Y, chưa tự là mean tiền tệ. Nếu error log normal, mean 0 và variance cố định σ² thì conditional mean có thêm hệ số exp(σ²/2); với variance thay đổi hoặc phân phối khác phải có cách retransformation phù hợp. Đánh giá dự báo trên cùng target gốc và cùng holdout để so mô hình.|Level–level describes a change in Y units per unit X; log–level describes proportional Y changes; level–log describes Y-unit changes for proportional X changes; log–log gives local elasticity. Logs require positive data and an economic rationale, not just a higher R². In log–level, b=0.08 and a one-unit X increase imply approximately 8.3287% exactly, versus the 8% approximation. With log errors having conditional median zero, exponentiating fitted logs gives conditional median Y, not automatically its monetary mean. For normal log errors with mean zero and constant variance σ², the conditional mean includes exp(σ²/2); changing variance or a different distribution needs appropriate retransformation. Compare predictions on the same original target and holdout."
    },
    {
      "id": "l2mr-s11",
      "title": "Biến giả và interaction: đọc đúng nhóm|Indicators and interactions: read the group",
      "text": "Khi có intercept và ba ngành, dùng hai dummy để chọn một ngành tham chiếu; thêm đủ ba dummy tạo perfect collinearity. Intercept dummy dịch mức, còn interaction D×X cho phép slope khác theo nhóm. Với dự báo Y = 1 + 0,5X + 1D + 1(D×X), nhóm D=0 có intercept 1, slope 0,5; nhóm D=1 có intercept 2, slope 1,5. Tại X=3, hai fitted values là 2,5 và 6,5; chênh lệch nhóm là 4 chứ không chỉ coefficient dummy 1. Không gọi đây là tác động nhân quả của chuyển ngành. Trước dùng, hỏi hai nhóm có vùng X chồng nhau không, mẫu từng nhóm có đủ và quan hệ có ổn định qua thời gian không.|With an intercept and three sectors, use two indicators with a reference sector; all three indicators create perfect collinearity. An intercept indicator shifts the level, whereas D×X permits a different group slope. For fitted Y = 1 + 0.5X + 1D + 1(D×X), group D=0 has intercept 1 and slope 0.5; D=1 has intercept 2 and slope 1.5. At X=3, fitted values are 2.5 and 6.5: the group difference is 4, not just dummy coefficient 1. This is not a causal effect of changing sector. Check overlapping X support, adequate group samples and temporal stability before use."
    },
    {
      "id": "l2mr-s12",
      "title": "Điểm ảnh hưởng và memo phê duyệt mô hình|Influential observations and the approval memo",
      "text": "Một công ty rất lớn có X cực đoan là high leverage; một residual lớn là điều khác. Một điểm có thể thay slope mạnh khi kết hợp vị trí X và độ lệch Y. Kiểm dữ liệu gốc và lý do kinh tế, so kết quả giữ/bỏ điểm trong sensitivity, không xóa chỉ vì làm p-value xấu. Memo nên có: mục tiêu quyết định, đơn vị và thời điểm dữ liệu; bằng chứng chẩn đoán cùng giới hạn; phương án sửa và chi phí của từng phương án; kiểm định chung phù hợp covariance; lỗi holdout bằng đơn vị kinh tế; điều kiện dừng sử dụng. Trong bài tập, viết cả vì sao phương án thứ hai hợp lý trong hoàn cảnh khác, rồi chỉ ra dữ kiện nào khiến bạn chọn phương án hiện tại.|An extremely large firm may have high leverage in X, which differs from a large residual. Influence on slopes depends on both predictor location and Y deviation. Check source data and economic meaning, then report sensitivity with and without the observation; do not delete it merely for worsening a p-value. An approval memo needs the decision target, units and information dates; diagnostic evidence and limits; alternative repairs and their costs; covariance-appropriate joint inference; holdout error in economic units; and stop conditions. In exercises, explain when the runner-up plan would be reasonable and which present fact changes your choice."
    },
    {
      "id": "l2mr-s13",
      "title": "Đọc residual plot từ dấu đến câu hỏi chẩn đoán|Read residual plots from signs to diagnostic questions",
      "text": "Residual là observed outcome trừ fitted value: dấu dương nghĩa model dự báo thấp hơn observation, dấu âm nghĩa dự báo cao hơn. Trục ngang phải được đọc trước: residual theo fitted value giúp xem hình dạng/độ phân tán; residual theo thứ tự thời gian giúp tìm cấu trúc theo thời điểm. Bốn hình dưới dùng dữ liệu giả lập tự tạo, không phải dữ liệu doanh nghiệp thật. Hình A có độ rộng tương đối đều; B mở thành hình quạt; C cong chữ U; D có các chuỗi cùng dấu theo thời gian. Với OLS có intercept, tổng residual bằng zero là ràng buộc đại số của fit, không phải chứng minh model đúng. Các hình A/B/C còn có residual trực giao với fitted values, nhưng B/C vẫn có cấu trúc đáng kiểm tra. Đừng chỉ nhìn zero line hay một điểm xấu: đọc pattern, scale, nhóm dữ liệu và thông tin tại prediction date. Không có hình nào tự chứng minh exogeneity, normality hoặc khả năng dự báo tương lai.|A residual is observed minus fitted outcome: positive means underprediction for that observation. First read the horizontal axis: fitted values reveal shape/spread, while date order reveals temporal structure. The four original synthetic panels show roughly even spread, a fan, a U-shape and same-sign time runs. In intercept OLS, zero residual sum is a fit identity, not model validation. Panels A/B/C are also orthogonal to fitted values, yet B/C retain visible structure. Inspect pattern, scale, groups and information dates rather than only the zero line. No panel proves exogeneity, normality or future performance."
    },
    {
      "id": "l2mr-s14",
      "title": "Từ hình quạt, đường cong và chuỗi dấu đến phương án sửa|From fans, curves and runs to repair options",
      "text": "B gợi ý residual variance thay đổi theo fitted value. Nếu conditional mean/exogeneity phù hợp, HC có thể sửa covariance inference, nhưng không làm residual biến mất hoặc tự chữa mean specification. C gợi ý conditional mean có cấu trúc chưa được mô hình hóa: xem biến thiếu, transformation, interaction hoặc phân nhóm có ý nghĩa kinh tế; chỉ đổi SE không làm đường cong thành phù hợp. D gợi ý dependence hoặc thay đổi regime; kiểm time ordering, overlapping horizons và diagnostics rồi cân nhắc dynamic model/HAC phù hợp. A cũng chưa được duyệt chỉ vì trông ngẫu nhiên: sample nhỏ, đo lường sai hoặc leakage có thể không lộ trên plot. Với mỗi hình, hãy viết giả thuyết ban đầu, dữ liệu/kiểm định cần thêm và điều kiện để chọn phương án khác. Điểm cực đoan cần đối chiếu nguồn, không xóa tự động để làm p-value đẹp. Các patterns là gợi ý chẩn đoán chứ không phải p-values hoặc bằng chứng nhân quả.|A fan suggests changing variance; with a suitable conditional mean/exogeneity, HC can repair covariance inference without repairing the mean itself. A curve suggests missing mean structure: assess omitted variables, transformations, interactions or economically justified groups. Time runs suggest dependence or instability; inspect dates, overlap and diagnostics before considering dynamics/HAC. Even a pattern-free plot can hide measurement problems or leakage. For each panel propose a hypothesis, further evidence and a condition favoring another repair. Verify extreme observations against sources rather than deleting them to improve p-values. Patterns are clues, not test results or causal evidence."
    },
    {
      "id": "l2mr-s15",
      "title": "Dựng và kiểm tra bảng ANOVA đầy đủ|Build and audit a complete ANOVA table",
      "text": "Case mới có n = 12 observations, 2 slopes và intercept, SST = 90, SSE = 18. Dùng quy ước SSR là explained/regression sum of squares và SSE là residual/error sum; một số software dùng tên ssr cho residual sum nên phải đọc định nghĩa. Explained SS là 72. Dòng regression có df 2 và mean square 36; error có df 9 và mean square 2; total có df 11. Ratio MSR/MSE cho overall F = 18, không lấy SSR/SSE rồi quên degrees of freedom. R² = 0,8; adjusted R² ≈ 0,755556; SEE = √2 đơn vị outcome. Nếu bài cho classical F critical 4,26 tại α = 5%, thì reject joint zero-slopes null trong các giả định đã nêu; critical này chỉ dành cho exercise/df này. Không suy ra mọi slope đều individually significant, model causal, hay expected return sẽ cao. Với heteroskedasticity/dependence, cần joint test/covariance thích hợp, không tự coi classical F table vẫn chính xác.|For a new intercept model, n = 12, two slopes, SST = 90 and SSE = 18. Here SSR means explained/regression SS; some software instead names residual SS ssr, so inspect definitions. Regression SS/df/MS are 72/2/36; error 18/9/2; total 90/11. Overall F is MSR/MSE = 18, R² = 0.8, adjusted R² ≈ 0.755556 and SEE = √2 outcome units. Given exercise critical F 4.26 at 5%, reject joint zero slopes under classical assumptions. This proves neither individual significance of every slope, causality nor returns. Changing variance/dependence calls for suitable covariance-aware joint inference."
    },
    {
      "id": "l2mr-s16",
      "title": "AIC, BIC và quy ước đếm parameters|AIC, BIC and parameter-count conventions",
      "text": "AIC và BIC kết hợp mức khớp likelihood với penalty cho độ phức tạp; thường chọn giá trị nhỏ hơn trong một tập model thực sự có thể so sánh. Ở đây p đếm các mean coefficients gồm intercept, không đếm variance; đây là quy ước được ghi rõ, không đồng nhất với mọi package. Nếu cùng thêm variance parameter cho tất cả models, absolute AIC tăng 2 và BIC tăng ln(n), nhưng ranking giữ nguyên khi n và likelihood conventions giống nhau. Natural log dùng trong mọi công thức. Gaussian OLS likelihood trong ví dụ dùng variance MLE là SSE/n, khác residual MSE là SSE/(n−k−1) để ước lượng noise scale. Không dùng MSE unbiased thay vào MLE likelihood rồi vẫn gọi score tương đương. Cần cùng observations, target/units, weighting và likelihood definition; không so trực tiếp model level với log-target hoặc model mất missing rows khác nhau. Lower criterion không phải p-value, xác suất model đúng hay guarantee ngoài mẫu.|AIC/BIC combine likelihood fit with complexity penalties; lower values guide comparison only among genuinely comparable models. Here p counts mean coefficients including the intercept, excluding variance. Adding one variance parameter consistently shifts all AIC by 2 and BIC by ln(n) without changing rankings at common n. All logs are natural. Gaussian OLS likelihood uses MLE variance SSE/n, distinct from residual MSE SSE/(n−k−1); substituting the latter changes the likelihood. Match observations, targets/units, weights and likelihood conventions. Level and log-target scores or differing missing-row samples are not directly interchangeable. A lower criterion is neither a p-value nor a future guarantee."
    },
    {
      "id": "l2mr-s17",
      "title": "Cùng dữ liệu, AIC và BIC có thể chọn khác nhau|Same data, different AIC and BIC choices",
      "text": "Một bài riêng có n = 100 cùng observations và target. Model A có 1 slope + intercept, p = 2, SSE = 100; model B có thêm 1 slope, p = 3, SSE = 97. Gaussian maximized log-likelihood lần lượt khoảng −141,893853 và −140,370893. AIC: A 287,787707, B 286,741786 nên B thấp hơn khoảng 1,045921. BIC: A 292,998047, B 294,557296 nên A thấp hơn khoảng 1,559249. B cải thiện fit nhưng BIC phạt thêm parameter bằng ln(100), lớn hơn penalty 2 của AIC. Sự khác nhau phản ánh tiêu chí/giả định, không phải lỗi tính hay một model chắc chắn thắng. Hai chênh lệch nhỏ này không tự chứng minh predictive superiority. Thử nghiệm thêm nhiều cấu hình trên cùng validation cũng có selection risk. Tính chênh lệch trên cùng data/target giúp triệt phần hằng chung; tuyệt đối không trộn scores dùng p gồm variance với scores không gồm variance.|A separate common-sample Gaussian case has n = 100. A uses one slope/intercept, p = 2, SSE = 100; B adds a slope, p = 3, SSE = 97. Maximized log-likelihoods are about −141.893853 and −140.370893. AIC values 287.787707/286.741786 favor B by 1.045921; BIC values 292.998047/294.557296 favor A by 1.559249. B fits better but BIC penalizes the added parameter by ln(100), exceeding AIC’s 2. Different preferences are not calculation errors or proof of superiority. Small differences and repeated validation searches need caution. Use common conventions; do not mix scores that count variance differently."
    },
    {
      "id": "l2mr-s18",
      "title": "Kết hợp plots, bảng model và validation thành quyết định|Combine plots, model output and validation into a decision",
      "text": "Hãy dùng một thứ tự có thể kiểm tra: xác định target/dates và benchmark; đối chiếu sample/units; đọc residual structure; kiểm ANOVA/coefficient inference theo assumptions; so criteria; rồi xem validation cùng horizon/dates và chi phí áp dụng. Trong case A/B bên dưới, B có AIC tốt hơn nhưng A có validation RMSE nhỏ hơn trên bốn forecasts. Có thể ưu tiên A tạm thời cho mục tiêu dự báo đã chọn, đồng thời ghi rõ sample rất nhỏ và final test chưa xem; không kết luận B vô dụng ở mọi regime. Nếu diagnostics chỉ ra mean sai hoặc future information, hãy sửa design thay vì chọn score đẹp nhất. Memo nêu model đề xuất, runner-up hợp lý khi nào, dữ kiện nào sẽ đổi quyết định và monitoring/fallback. Bài mở rộng này bổ sung bằng chứng luyện tập nội bộ, không tự xác nhận đủ LOS 2027 hoặc kiểm định học thuật độc lập.|Use an auditable order: target/dates and benchmark, comparable samples/units, residual structure, assumption-appropriate inference, information criteria, then matched-horizon/date validation and operating costs. B may have better AIC while A has lower validation RMSE on four forecasts. A provisional preference for A should acknowledge the small sample and an unseen final test, rather than declaring B universally useless. Wrong means or future information require design repairs, not score shopping. State the recommendation, when the runner-up would make sense, reversal evidence and monitoring/fallback. This strengthens original practice without establishing complete 2027 outcomes or independent academic review."
    }
  ],
  "cases": [
    {
      "id": "l2mr-case1",
      "title": "Dự báo cho hội đồng đầu tư|Forecast for an investment committee",
      "facts": "Mô hình giả định lợi suất quỹ theo points: intercept0,5, slope thị trường1,2, slope size−0,3. Scenario thị trường2, size1. Hội đồng muốn gọi dự báo là alpha chắc chắn. Hãy tính và phản biện.|A fictional fund-return model in points has intercept0.5, market slope1.2 and size slope−0.3. Scenario market2, size1. The committee calls the prediction guaranteed alpha. Compute and challenge.",
      "answer": "Dự báo2,6 points. Intercept không tự là alpha causal hay skill; phụ thuộc biến/đơn vị/horizon và estimation error. Xét estimation window, exposure stability, holdout và model risk trước dùng.|Prediction is2.6 points. Intercept is not automatically causal alpha or skill; definitions, horizon and estimation error matter. Review window, exposure stability, holdout and model risk."
    },
    {
      "id": "l2mr-case2",
      "title": "Báo cáo fit và quyết định thêm biến|Fit report and adding a variable",
      "facts": "Cùng mẫu n40, intercept, unrestricted k2,SSE50,SST200; restricted bỏ một slope có SSE60. Tính fit và joint test; dữ kiện đủ để kết luận mô hình sẽ dự báo tốt chưa?|Same sample n40, intercept, unrestricted k2,SSE50,SST200; restricted model drops one slope and has SSE60. Compute fit/joint statistics. Is future forecast quality established?",
      "answer": "R²0,75; adjusted≈0,7364865; SEE≈1,1624764; overallF55,5 df2/37; partialF7,4 df1/37. Chưa kết luận significance nếu không có alpha/critical hoặc p-value. Chưa có holdout nên không kết luận dự báo tốt.|R²0.75; adjusted≈0.7364865; SEE≈1.1624764; overallF55.5 df2/37; partialF7.4 df1/37. Significance requires alpha/critical or p-value. No holdout evidence establishes predictive success."
    },
    {
      "id": "l2mr-case3",
      "title": "Fit đẹp nhưng có thông tin tương lai|Good fit with future information",
      "facts": "Mô hình dùng dữ liệu lợi nhuận được sửa lại cuối năm để dự báo đầu năm; residual còn có hình quạt. Analyst đề nghị chỉ đổi sang robust SE rồi triển khai. Viết kế hoạch kiểm tra.|A model uses year-end revised earnings to predict at the year start; residuals also fan out. The analyst proposes robust SE alone before launch. Write a validation plan.",
      "answer": "Dừng kết luận từ backtest hiện tại. Tái dựng point-in-time dataset và ngày công bố, fit trên train, đánh giá holdout theo thời gian và sensitivity. Kiểm heteroskedasticity/functional form rồi chọn inference phù hợp. Robust SE không loại leakage; có thể model phải thiết kế lại. Ghi owner, tiêu chí chấp nhận và trigger giám sát.|Stop relying on this backtest. Reconstruct point-in-time data/publication dates, train and evaluate chronological holdouts and sensitivity. Examine heteroskedasticity/form before selecting inference. Robust SE does not remove leakage; redesign may be needed. Record ownership, acceptance criteria and monitoring triggers."
    },
    {
      "id": "l2mr-case4",
      "title": "Có nên công bố tín hiệu đầu tư?|Should the investment signal be published?",
      "facts": "Case mô phỏng: 120 công ty độc lập cùng thời điểm, b=0,6; SE cổ điển0,2 và HC0,3; residual hình quạt, chưa thấy lỗi conditional mean sau kiểm tra ban đầu. Cho quy tắc bài tập reject H0:b=0 nếu trị tuyệt đối statistic>2,1. Phương án A dùng classical do hiệu quả khi homoskedastic; B dùng HC và giữ ước lượng; C fit WLS theo mô hình variance có cơ sở. Tính, chọn kế hoạch hôm nay và nêu bằng chứng để đổi kế hoạch.|Simulation:120 independent firms at one date, b=0.6; classical SE0.2 and HC0.3; a residual fan, no mean-specification defect found in initial checks. Exercise rule:reject H0:b=0 if absolute statistic>2.1. A retains classical inference for efficiency under homoskedasticity; B retains OLS with HC; C fits WLS using a justified variance model. Compute, choose today and specify evidence that could change the plan.",
      "answer": "Classical statistic3 reject; HC statistic2 không reject theo quy tắc đã cho, không chứng minh slope bằng0. Chọn B cho suy luận tạm thời nếu độc lập và các điều kiện HC phù hợp; chưa quảng bá tín hiệu chắc chắn. A hợp lý nếu variance structure cổ điển được hỗ trợ, C có thể tăng hiệu quả nếu variance model đúng nhưng weights sai tạo rủi ro. Cần sensitivity finite sample, kiểm omitted variables, dữ liệu và holdout trước giao dịch. HC không đổi b=0,6; không kết luận HC luôn tăng SE.|Classical statistic3 rejects; HC statistic2 does not under the supplied rule, without proving a zero slope. Choose B provisionally if independence and HC conditions hold; do not advertise certainty. A is defensible with supported classical variance assumptions; C may improve efficiency with a valid variance model but wrong weights add risk. Review finite-sample sensitivity, omitted variables, source data and holdouts before trading. HC leaves b=0.6 unchanged and need not always increase SE."
    },
    {
      "id": "l2mr-case5",
      "title": "Hai biến quy mô và một quyết định dự báo|Two size proxies and a forecast decision",
      "facts": "Auxiliary R² của revenue trên các regressors còn lại là0,9; target R²0,82. Kế hoạch A giữ cả revenue và assets, dùng kiểm định chung và holdout; B chọn một proxy theo economic measurement rồi refit; C thu thập thêm firm-years và kiểm cấu trúc panel. Hội đồng cần dự báo margin quý tới, không cần quy trách nhiệm riêng cho mỗi slope. Lập kế hoạch và chỉ rõ điều kiện nào làm B tốt hơn A.|Revenue auxiliary R² against the remaining regressors is0.9; target R² is0.82. A keeps revenue/assets with joint tests and holdouts; B chooses one proxy on measurement grounds and refits; C collects more firm-years with panel dependence checks. The committee needs next-quarter margin forecasts rather than separate slope attribution. Propose a plan and state when B would beat A.",
      "answer": "VIF10 từ auxiliary0,9, không phải từ target0,82. A là benchmark hợp lý nếu holdout ổn định; so B trên cùng chronological holdout, cùng đơn vị target và chi phí dữ liệu. Chọn B nếu proxy còn lại đo cơ chế rõ hơn và forecast loss/rủi ro dữ liệu tốt hơn, không chỉ vì t-stat lớn. C tốn thời gian; nhiều hàng tương quan chưa tương đương nhiều thông tin độc lập. Không có dữ liệu holdout nên chưa xác định được mô hình thắng. Báo slope sensitivity khi quan hệ revenue/assets thay đổi.|VIF10 uses auxiliary0.9, not target0.82. A is a reasonable benchmark if holdouts are stable; compare B on identical chronological holdouts, target units and data costs. Prefer B if the retained proxy measures the mechanism better and improves forecast loss/data risk, not merely its t-statistic. C costs time; correlated rows do not equal independent information. With no holdout data supplied, no forecasting winner is established. Report slope sensitivity to changing revenue/asset relationships."
    },
    {
      "id": "l2mr-case6",
      "title": "Dự báo doanh thu: median khác ngân sách mean|Revenue forecasts: median versus budget mean",
      "facts": "Doanh thu dương. Log–level slope của một đơn vị marketing là0,08, giữ biến khác cố định. Tại budget hiện tại, exp(fitted log)=100 triệu. Giả sử log error normal, mean0, conditional variance cố định0,08. Tính thay đổi tỷ lệ chính xác và conditional arithmetic mean. So kế hoạch dùng median cho typical outcome với dùng mean cho expected cash planning; cần bổ sung gì cho liquidity buffer?|Positive revenue. The log–level slope per marketing unit is0.08, holding other inputs fixed. At the current budget, exp(fitted log)=100 million. Assume normal log errors with mean0 and constant conditional variance0.08. Compute the exact proportional change and conditional arithmetic mean. Compare the median for a typical outcome with the mean for expected-cash planning; what else is needed for a liquidity buffer?",
      "answer": "Exact change≈8,3287068%, không đúng8%; median100 triệu, mean≈104,0810774 triệu theo giả định normal đã cho. Median phù hợp câu hỏi typical, mean phù hợp expected arithmetic revenue; cả hai chưa cho cash khi chưa biết collection và expenses. Buffer cần phân phối downside, horizon, collection delay và stress test, không chỉ mean. Nếu log variance thay đổi theo marketing, tỷ lệ median không tự bằng tỷ lệ mean; fit và validate correction trước dùng. So level/log model trên cùng holdout ở đơn vị triệu, không so hai R² khác target.|Exact change≈8.3287068%, not exactly8%; median100 million, mean≈104.0810774 million under the stated normal assumptions. Median answers a typical-outcome question; mean answers expected arithmetic revenue. Neither equals cash without collection and expense data. Buffers need downside distributions, horizon, collection delays and stress tests. If log variance changes with marketing, median and mean ratios need not coincide; fit and validate the correction. Compare level/log models on one holdout in millions, not R² across different targets."
    },
    {
      "id": "l2mr-case7",
      "title": "Exposure theo nhóm ngành|Sector-specific exposure",
      "facts": "Fitted Y points =1+0,5X+1D+1D×X; D1 là nhóm cyclicals, D0 nhóm tham chiếu. X=3. Analyst đề xuất cộng đúng1 point cho mọi X vì coefficient dummy bằng1. Tính hai dự báo, slope của D1 và chênh lệch nhóm. Khi nào nên cân nhắc mô hình intercept-only dummy đơn giản hơn?|Fitted Y points=1+0.5X+1D+1D×X; D1 indicates cyclicals and D0 the reference group. X=3. An analyst adds exactly1 point at every X because the dummy coefficient is1. Compute both fitted values, the D1 slope and the group difference. When might a simpler intercept-only indicator model be preferable?",
      "answer": "D0 dự báo2,5; D1 dự báo6,5; slope D1=1,5; group gap4 points tại X3. Interaction làm group gap thay đổi theo X. Mô hình đơn giản có thể hợp lý nếu cơ chế slope chung được hỗ trợ, covariance-appropriate joint tests và holdout không ủng hộ thêm interaction, nhất là mẫu nhóm nhỏ. Không tự bỏ interaction chỉ vì một t-stat riêng yếu; xét joint restrictions, economic cost và support. Đây là conditional fit, không phải causal sector premium.|D0 predicts2.5; D1 predicts6.5; D1 slope1.5; gap4 points at X3. The interaction makes the gap depend on X. A simpler model may be reasonable when a common-slope mechanism is supported and covariance-appropriate joint tests/holdouts do not justify an interaction, especially with small group samples. Do not delete it solely for one weak t-stat; examine joint restrictions, economic cost and support. These are conditional fits, not a causal sector premium."
    },
    {
      "id": "l2mr-case8",
      "title": "Chẩn đoán bốn hình mà không tự kết luận quá mức|Diagnose four panels without overstating evidence",
      "facts": "Xem panels A–D trong mục residual plots. Bạn cần chọn provisional repair cho một mô hình forecast và một mô hình inference. Team đề xuất dùng HC cho mọi hình vì tổng residual đều gần zero. Hãy phân biệt điều HC sửa được, mean specification, temporal dependence và dữ liệu cần kiểm thêm.|Inspect panels A–D in the residual section. Choose provisional repairs for forecasting and inference. A team proposes HC everywhere because residual sums are near zero. Separate covariance repair, mean specification, temporal dependence and further data checks.",
      "answer": "A: chưa thấy pattern rõ, vẫn cần holdout/dates/source checks. B: nghi variance thay đổi; nếu mean/exogeneity đúng thì HC là candidate cho inference, nhưng cần kiểm thêm. C: kiểm conditional mean/transformations, không chỉ đổi SE. D: kiểm dates/overlap/regimes và dynamic specification trước covariance choice; HC riêng không xử lý mọi serial dependence. Zero residual sum và orthogonality với fitted values là OLS identities, không giải quyết patterns. Không có plot nào tự cho p-value, causal validity hay deployment approval.|A: no clear pattern, but holdout/date/source checks remain. B: changing variance is suspected; with a suitable mean/exogeneity HC is an inference candidate. C: inspect conditional mean/transformations, not SE alone. D: inspect dates, overlap, regimes and dynamics before covariance choices; HC alone does not handle every serial dependence. OLS residual identities do not resolve visible structure. No plot alone establishes p-values, causality or deployment approval."
    },
    {
      "id": "l2mr-case9",
      "title": "Từ raw observations đến bảng ANOVA|From raw observations to an ANOVA table",
      "facts": "Bài độc lập có 12 observations và intercept cùng 2 regressors. Bảng mới cho SST90 và SSE18. Hoàn thành Regression/Error/Total SS,df,MS và overall F. Critical F được cung cấp là4,26 tại5% trong exercise này. Tính R²,adjusted R²,SEE và viết điều có thể/không thể suy ra.|A separate exercise has12 observations,an intercept and2 regressors,SST90 andSSE18. Complete Regression/Error/Total SS,df,MS and overall F. Exercise critical F is4.26 at5%. Calculate R²,adjusted R²,SEE and state inference limits.",
      "answer": "Regression72/2/36; Error18/9/2; Total90/11/MS không dùng để lập overall F. F18 vượt4,26 nên reject joint zero slopes dưới classical assumptions. R²0,8,adjusted≈0,7555556,SEE≈1,4142136. F không chứng minh mọi slope individually significant hoặc model causal. Bảng phải khớp sample,target,intercept/df và units; không tráo software residual ssr thành explained SSR. Nếu variance/dependence assumptions sai, dùng inference phù hợp chứ không giữ critical này máy móc.|Regression72/2/36; Error18/9/2; Total90/11,with total MS not used for overall F. F18 exceeds4.26,so reject joint zero slopes under classical assumptions. R²0.8,adjusted≈0.7555556,SEE≈1.4142136. F proves neither every slope individually significant nor causality. Reconcile sample,target,intercept/df and units; software residual ssr is not explained SSR. Violated variance/dependence assumptions require appropriate inference."
    },
    {
      "id": "l2mr-case10",
      "title": "AIC chọn B nhưng BIC chọn A: lỗi hay trade-off?|AIC selects B but BIC selects A: error or tradeoff?",
      "facts": "Cùng100 observations,target và independent homoskedastic Gaussian likelihood: A p2/SSE100; B p3/SSE97,p gồm intercept không variance. Tính likelihood,AIC/BIC và chênh B−A. Một analyst trộn AIC_A có đếm variance với AIC_B không đếm variance để công bố winner. Bạn sửa thế nào?|Same100 observations,target and independent homoskedastic Gaussian likelihood:A p2/SSE100;B p3/SSE97,p includes intercept but excludes variance. Compute likelihood,AIC/BIC and B−A differences. An analyst mixes variance-counted AIC_A with variance-excluded AIC_B. How should this be repaired?",
      "answer": "ℓA≈−141,8938533,ℓB≈−140,3708929; AIC_A≈287,7877066,AIC_B≈286,7417859; BIC_A≈292,9980470,BIC_B≈294,5572965. ΔAIC≈−1,04592075,ΔBIC≈1,55924944. Khớp conventions trước khi so; thêm variance parameter đồng nhất tăng mỗi AIC2/mỗi BIC ln100 nên không đổi ranking. Không xem sự khác nhau criteria là lỗi hay dùng nó làm p-value. Ghi assumptions và kiểm validation/diagnostics trước decision.|ℓA≈−141.8938533,ℓB≈−140.3708929;AIC_A≈287.7877066,AIC_B≈286.7417859;BIC_A≈292.9980470,BIC_B≈294.5572965. ΔAIC≈−1.04592075,ΔBIC≈1.55924944. Match conventions first; adding variance consistently raises every AIC by2/BIC by ln100 without changing ranks. Different criteria are not errors or p-values. State assumptions and assess validation/diagnostics before deciding."
    },
    {
      "id": "l2mr-case11",
      "title": "Khi holdout trái với AIC|When holdout evidence differs from AIC",
      "facts": "Giữ A/B của case criteria,thêm validation forecasts cùng4dates/horizon/target,không refit trên validation. Errors A=[1,−1,1,−1],B=[0,0,2,−2]. Final test chưa xem. AIC ưu tiên B; BIC ưu tiên A. Hãy tính RMSE và đề xuất model cho mục tiêu forecast,điều kiện để runner-up trở lại và checks còn thiếu.|Keep A/B from the criteria case; add validation forecasts on the same4dates/horizon/target,without fitting on validation. Errors A=[1,−1,1,−1],B=[0,0,2,−2]. Final test is unseen. AIC favors B,BIC favors A. Calculate RMSE and recommend a forecasting candidate,runner-up conditions and remaining checks.",
      "answer": "RMSE_A1,RMSE_B√2≈1,4142136. Có thể chọn A provisional cho forecast theo evidence này,không tuyên bố significance từ4errors. Kiểm dated residuals,regime changes,độ nhạy assumptions và cost/complexity. B vẫn hợp lý nếu thêm dữ liệu phù hợp cho thấy predictive benefit ổn định đủ bù chi phí. Khóa selection rule/model/pipeline rồi đánh giá final test; không xem test để chọn lại nhiều lần mà vẫn gọi independent. AIC/BIC và holdout trả lời các câu hỏi khác nhau,không có score thay thế toàn bộ memo.|RMSE_A1,RMSE_B√2≈1.4142136. A can be a provisional forecasting choice,without claiming significance from4errors. Check dated residuals,regimes,assumption sensitivity and costs/complexity. B remains reasonable if additional matching data show stable predictive benefits worth the cost. Freeze selection/model/pipeline before final testing; repeated test-driven selection forfeits independence. Criteria and holdouts answer different questions; no score replaces the whole memo."
    }
  ],
  "formulas": [
    {
      "id": "l2mr-prediction",
      "name": "Dự báo có điều kiện|Conditional fitted value",
      "eq": "Yhat=b_0+b_1×X_1+b_2×X_2",
      "vars": "Yhat: giá trị dự báo; b0: intercept; b1,b2: slope ước lượng; X1,X2: đầu vào cùng đơn vị và horizon. Ví dụ tất cả returns tính bằng điểm phần trăm.|Yhat is the prediction; b0 intercept; b1,b2 estimated slopes; X1,X2 compatible inputs/horizons. Returns in this example are percentage points.",
      "example": "0,5 + 1,2 × 2 − 0,3 × 1 = 2,6 điểm phần trăm.|0.5 + 1.2 × 2 − 0.3 × 1 = 2.6 percentage points.",
      "trap": "Không đưa 2% thành 0,02 khi hệ số được fit trên points.|Do not enter 2% as 0.02 when coefficients use points.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-r2",
      "name": "R² có intercept|R² with an intercept",
      "eq": "R²=1−frac(SSE;SST)",
      "vars": "SSE: tổng bình phương residual; SST: tổng bình phương độ lệch Y quanh mean, SST>0. Cùng mẫu, cùng target, mô hình có intercept.|SSE is residual sum of squares; SST is total squared deviation from mean Y, SST>0. Same sample/target, intercept model.",
      "example": "1 − 50/200 = 0,75.|1 − 50/200 = 0.75.",
      "trap": "Không phải xác suất dự báo đúng 75%.|Not a 75% probability of a correct forecast.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-adjusted",
      "name": "Adjusted R²|Adjusted R²",
      "eq": "R²_adj=1−frac(frac(SSE;n−k−1);frac(SST;n−1))",
      "vars": "n: số quan sát; k: số slope không gồm intercept; SSE,SST như trên; n>k+1, SST>0.|n observations; k slopes excluding intercept; SSE,SST as above; n>k+1, SST>0.",
      "example": "n40,k2,SSE50,SST200 cho 0,7364864865.|n40,k2,SSE50,SST200 give 0.7364864865.",
      "trap": "Dùng k+1 tham số với intercept; có thể âm.|Count k+1 fitted parameters including intercept; it can be negative.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-see",
      "name": "Sai số chuẩn của hồi quy|Regression standard error",
      "eq": "SEE=√(frac(SSE;n−k−1))",
      "vars": "SEE: độ lệch residual ước lượng, đơn vị Y; n,k,SSE như trên. Mẫu đủ bậc tự do.|SEE estimates residual scale in Y units; n,k,SSE as above, with positive residual degrees of freedom.",
      "example": "√(50/37) ≈ 1,1624763874 điểm phần trăm.|√(50/37) ≈ 1.1624763874 percentage points.",
      "trap": "Khác SE của hệ số và prediction interval cho quan sát mới.|Different from coefficient SE and a new-observation prediction interval.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-f",
      "name": "F tổng thể|Overall F",
      "eq": "F=frac(frac(SST−SSE;k);frac(SSE;n−k−1))",
      "vars": "k>0 slope; n>k+1; SSE>0; intercept model, classic inference assumptions. H0: mọi slope bằng0.|k>0 slopes; n>k+1; SSE>0; intercept model, classical inference assumptions. H0: all slopes zero.",
      "example": "(150/2)/(50/37) = 55,5; df (2,37).|(150/2)/(50/37) = 55.5; df (2,37).",
      "trap": "Không suy ra reject nếu chưa chọn alpha và critical/p-value.|Do not declare rejection without alpha and critical value/p-value.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-partial-f",
      "name": "Partial F cho mô hình lồng nhau|Partial F for nested models",
      "eq": "F=frac(frac(SSE_R−SSE_U;q);frac(SSE_U;n−k_U−1))",
      "vars": "R: restricted; U: unrestricted; q: số ràng buộc độc lập; kU slope U; n cùng mẫu. Cùng target, lồng nhau, classic assumptions.|R restricted; U unrestricted; q independent restrictions; kU unrestricted slopes; n same sample. Same target, nested models, classical assumptions.",
      "example": "SSE_R60,SSE_U50,q1,n40,kU2: F7,4, df(1,37).|SSE_R60,SSE_U50,q1,n40,kU2: F7.4, df(1,37).",
      "trap": "SSE không so trực tiếp giữa mẫu khác; robust inference có quy trình riêng.|Do not compare SSE from different samples; robust inference uses an appropriate separate procedure.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-robust-t",
      "name": "Thống kê hệ số với SE đã chọn|Coefficient statistic with the chosen SE",
      "eq": "t=frac(b_j−β_0;SE_j)",
      "vars": "bj: slope ước lượng; β0: giá trị theo H0; SEj: SE theo covariance đã chọn. Reference distribution phải phù hợp estimator và sample.|bj estimated slope; β0 hypothesized value; SEj from the selected covariance. Use a reference distribution suitable for estimator and sample.",
      "example": "b=0,6, H0=0: SE cổ điển 0,2 cho 3; HC 0,3 cho 2. Với quy tắc bài tập reject khi trị tuyệt đối lớn hơn 2,1, hai quyết định khác nhau.|b=0.6, H0=0: classical SE0.2 gives3; HC SE0.3 gives2. Under the exercise rule reject for absolute statistic above2.1, decisions differ.",
      "trap": "2,1 là ngưỡng cung cấp của bài, không phải critical value HC dùng chung mọi mẫu.|2.1 is a supplied exercise threshold, not a universal HC critical value.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-vif",
      "name": "Variance inflation factor|Variance inflation factor",
      "eq": "VIF_j=frac(1;1−R_j²)",
      "vars": "Rj²: fit hồi quy Xj trên các predictors còn lại, có intercept; Rj²<1. VIF: inflation variance, không phải SE.|Rj² from an intercept auxiliary regression of Xj on remaining predictors; Rj²<1. VIF measures variance inflation, not SE.",
      "example": "Auxiliary R²=0,9 cho VIF=10; SE scale tương ứng √10 nếu giữ các thành phần khác cố định.|Auxiliary R²=0.9 gives VIF10; corresponding SE scale is √10 with other components fixed.",
      "trap": "Không thay bằng R² của target model hoặc suy rằng phải xóa Xj ngay.|Do not insert the target regression R² or infer immediate mandatory deletion.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-log-change",
      "name": "Thay đổi chính xác trong log–level|Exact log–level proportional change",
      "eq": "ChangePercent=100×(e^{b×ΔX}−1)",
      "vars": "e: cơ số log tự nhiên; b: slope trong log Y theo X; ΔX: thay đổi X. Các biến khác cố định và cơ chế error không đổi.|e natural-log base; b slope of log Y on X; ΔX change in X. Other predictors and error mechanism held fixed.",
      "example": "b=0,08 và ΔX=1 cho 8,3287068%; gần đúng 8% chỉ tốt với thay đổi nhỏ.|b=0.08 and ΔX=1 give8.3287068%; the8% approximation is useful for small changes.",
      "trap": "Không gọi tỷ lệ này là thay đổi mean tiền tệ nếu chưa xử lý retransformation.|Do not label this a monetary-mean change without handling retransformation.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-interaction",
      "name": "Dự báo với dummy và interaction|Prediction with indicator and interaction",
      "eq": "Yhat=b_0+b_1×X+b_2×D+b_3×D×X",
      "vars": "D:0 hoặc1; b0,b1: intercept/slope nhóm tham chiếu; b2,b3: thay đổi intercept/slope. X cùng đơn vị ở hai nhóm.|D zero or one; b0,b1 reference intercept/slope; b2,b3 intercept/slope differences. X uses comparable units across groups.",
      "example": "b0=1,b1=0,5,b2=1,b3=1; X=3,D=1 cho6,5; D=0 cho2,5.|b0=1,b1=0.5,b2=1,b3=1; X=3,D=1 gives6.5; D=0 gives2.5.",
      "trap": "Chênh lệch nhóm phụ thuộc X khi có interaction.|The group difference depends on X with an interaction.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-log-mean",
      "name": "Conditional mean khi log error normal|Conditional mean under normal log errors",
      "eq": "M_mean=M_median×e^{frac(σ²;2)}",
      "vars": "Mmedian=exp(m), m: fitted conditional log mean; σ²: variance log error normal, mean0, constant conditional variance. Mmean: conditional arithmetic mean Y.|Mmedian=exp(m), m fitted conditional log mean; σ² variance of a mean-zero normal log error with constant conditional variance. Mmean conditional arithmetic mean Y.",
      "example": "Median100, variance log0,08 cho mean104,0810774 cùng đơn vị tiền.|Median100, log variance0.08 give mean104.0810774 in the same currency units.",
      "trap": "Không áp dụng correction normal cho mọi phân phối hoặc variance thay đổi; chưa phải prediction interval.|Do not apply the normal correction to every distribution or changing variance; it is not a prediction interval.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-residual",
      "name": "Dấu của residual|Residual sign",
      "eq": "e_i=y_i−ŷ_i",
      "vars": "yi là observed outcome, ŷi fitted value tại cùng observation; ei là residual, không phải error population được quan sát trực tiếp.|yi observed outcome, ŷi fitted value at the same observation; ei residual, not the directly observed population error.",
      "example": "Observed 7, fitted 5 cho residual +2: underprediction của observation này.|Observed 7 and fitted 5 give residual +2: underprediction for this observation.",
      "trap": "Tổng zero trong intercept OLS không chứng minh model đúng.|Zero residual sum in intercept OLS does not validate the model.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-anova-ss",
      "name": "Phân rã sum of squares|Sum-of-squares decomposition",
      "eq": "SST=SSR+SSE",
      "vars": "SST centered total SS; SSR explained/regression SS; SSE residual SS. Intercept OLS trên cùng sample, cùng target.|SST centered total SS; SSR explained/regression SS; SSE residual SS. Intercept OLS on one sample/target.",
      "example": "90 = 72 + 18 trong case n12.|90 = 72 + 18 in the n12 case.",
      "trap": "Không áp identity centered này tự động cho mô hình không intercept; tên ssr trong software có thể chỉ residual SS.|Do not automatically apply the centered identity without an intercept; software ssr may denote residual SS.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-anova-msr",
      "name": "Regression mean square|Regression mean square",
      "eq": "MSR=frac(SSR;k)",
      "vars": "k số slopes không gồm intercept; SSR explained SS; MSR là SS chia regression df.|k slopes excluding intercept; SSR explained SS; MSR SS divided by regression df.",
      "example": "SSR72,k2 cho MSR36.|SSR72,k2 give MSR36.",
      "trap": "Không chia regression SS cho residual df.|Do not divide regression SS by residual df.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-anova-mse",
      "name": "Residual mean square|Residual mean square",
      "eq": "MSE=frac(SSE;n−k−1)",
      "vars": "n observations; k slopes; intercept; n>k+1; MSE residual SS/residual df.|n observations; k slopes; intercept; n>k+1; MSE residual SS/residual df.",
      "example": "SSE18,n12,k2 cho MSE2; SEE√2.|SSE18,n12,k2 give MSE2 and SEE√2.",
      "trap": "MSE dùng residual df khác Gaussian likelihood variance MLE SSE/n.|Residual-df MSE differs from Gaussian likelihood variance MLE SSE/n.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-aic",
      "name": "AIC với convention đã nêu|AIC under the stated convention",
      "eq": "AIC=−2×ℓ+2×p",
      "vars": "ℓ maximized Gaussian log-likelihood; p mean coefficients gồm intercept, không variance trong bài. Natural logs.|ℓ maximized Gaussian log-likelihood; p mean coefficients including intercept, excluding variance here. Natural logs.",
      "example": "Model A ℓ≈−141,8938533,p2 cho AIC≈287,7877066.|Model A ℓ≈−141.8938533,p2 gives AIC≈287.7877066.",
      "trap": "So cùng data/likelihood/parameter convention; không phải p-value hoặc forecast guarantee.|Match data/likelihood/parameter conventions; not a p-value or forecast guarantee.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-bic",
      "name": "BIC với convention đã nêu|BIC under the stated convention",
      "eq": "BIC=−2×ℓ+p×ln(n)",
      "vars": "ℓ,p cùng convention AIC; n observations chung; ln tự nhiên.|ℓ,p use the AIC convention; n common observation count; ln natural.",
      "example": "Model A n100,p2 cho BIC≈292,9980470.|Model A n100,p2 give BIC≈292.9980470.",
      "trap": "BIC khác penalty AIC; nhỏ hơn chưa chứng minh model đúng.|BIC uses another penalty; a lower value does not prove the model true.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-delta-aic",
      "name": "Chênh AIC Gaussian cùng sample|Gaussian same-sample AIC difference",
      "eq": "ΔAIC=n×ln(frac(SSE_B;SSE_A))+2×(p_B−p_A)",
      "vars": "Δ là B trừ A; positive SSEs; cùng Gaussian likelihood,target,n,units và weighting; intercept included trong p.|Δ is B minus A; positive SSEs; matching Gaussian likelihood,target,n,units and weighting; p includes intercept.",
      "example": "n100,SSEA100,SSEB97,Δp1 cho ΔAIC≈−1,04592075.|n100,SSEA100,SSEB97,Δp1 give ΔAIC≈−1.04592075.",
      "trap": "Đây là difference, không absolute AIC; không dùng sample khác.|This is a difference, not absolute AIC; do not use differing samples.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-delta-bic",
      "name": "Chênh BIC Gaussian cùng sample|Gaussian same-sample BIC difference",
      "eq": "ΔBIC=n×ln(frac(SSE_B;SSE_A))+(p_B−p_A)×ln(n)",
      "vars": "Δ là B trừ A; cùng assumptions và p convention của ΔAIC.|Δ is B minus A; same assumptions and p convention as ΔAIC.",
      "example": "Cùng case cho ΔBIC≈1,55924944, B có BIC cao hơn.|The same case gives ΔBIC≈1.55924944; B has higher BIC.",
      "trap": "Criteria không cùng penalty nên có thể chọn khác nhau.|Different penalties can favor different models.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    },
    {
      "id": "l2mr-gaussian-ll",
      "name": "Gaussian maximized OLS log-likelihood|Gaussian maximized OLS log-likelihood",
      "eq": "ℓ=−frac(n;2)×(ln(2π)+1+ln(frac(SSE;n)))",
      "vars": "Homoskedastic independent normal errors, OLS fitted mean, positive SSE; variance MLE SSE/n; n cùng sample. ℓ là log-likelihood tại MLE.|Homoskedastic independent normal errors, OLS fitted mean, positive SSE; variance MLE SSE/n; n common sample. ℓ is log-likelihood at the MLE.",
      "example": "n100,SSE100 cho ℓ≈−141,8938533205.|n100,SSE100 give ℓ≈−141.8938533205.",
      "trap": "Normal-likelihood assumption/conventions cần nêu; robust SE không tự thay Gaussian likelihood thành một likelihood đúng khác.|State normal-likelihood assumptions/conventions; robust SE does not automatically supply another correct likelihood.",
      "c": "quantitative",
      "u": "l2-multiple-regression-foundations"
    }
  ],
  "questions": [
    {
      "id": "l2mr-q01",
      "question": "Dự báo case points 0,5+1,2×2−0,3×1?|Predict the points case 0.5+1.2×2−0.3×1?",
      "options": [
        "2,6|2.6",
        "2,9|2.9",
        "0,521|0.521"
      ],
      "correct": 0,
      "explanation": "Giữ units theo points.|Keep percentage-point units.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q02",
      "question": "n40,k2 có intercept. Residual df?|n40,k2 with intercept. Residual df?",
      "options": [
        "38|38",
        "39|39",
        "37|37"
      ],
      "correct": 2,
      "explanation": "40−2−1=37.|40−2−1=37.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q03",
      "question": "SSE50,SST200 có intercept. R²?|SSE50,SST200 with intercept. R²?",
      "options": [
        "4|4",
        "0,75|0.75",
        "0,25|0.25"
      ],
      "correct": 1,
      "explanation": "1−50/200=0,75.|1−50/200=0.75.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q04",
      "question": "Cùng case, adjusted R² gần nhất?|Same case, adjusted R² closest?",
      "options": [
        "0,736486|0.736486",
        "0,75|0.75",
        "0,756410|0.756410"
      ],
      "correct": 0,
      "explanation": "1−(50/37)/(200/39).|1−(50/37)/(200/39).",
      "type": "numerical"
    },
    {
      "id": "l2mr-q05",
      "question": "Cùng case, SEE gần nhất?|Same case, SEE closest?",
      "options": [
        "1,351351|1.351351",
        "0,25|0.25",
        "1,162476|1.162476"
      ],
      "correct": 2,
      "explanation": "Căn của mean squared error.|Square root of mean squared error.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q06",
      "question": "Cùng case, overall F?|Same case, overall F?",
      "options": [
        "3|3",
        "55,5|55.5",
        "7,4|7.4"
      ],
      "correct": 1,
      "explanation": "(150/2)/(50/37).|(150/2)/(50/37).",
      "type": "numerical"
    },
    {
      "id": "l2mr-q07",
      "question": "SSE_R60,SSE_U50,q1,df37. Partial F?|SSE_R60,SSE_U50,q1,df37. Partial F?",
      "options": [
        "7,4|7.4",
        "55,5|55.5",
        "10|10"
      ],
      "correct": 0,
      "explanation": "(60−50)/(50/37).|(60−50)/(50/37).",
      "type": "numerical"
    },
    {
      "id": "l2mr-q08",
      "question": "Có F7,4 nhưng chưa alpha/p-value. Kết luận nào?|F7.4 with no alpha/p-value. Appropriate conclusion?",
      "options": [
        "Luôn reject vì F>1|Always reject since F>1",
        "Luôn giữ H0 vì n40|Always retain H0 since n40",
        "Cần thêm quy tắc kiểm định trước quyết định reject|Need the testing rule before a rejection decision"
      ],
      "correct": 2,
      "explanation": "F không thay mức ý nghĩa.|F does not replace significance level.",
      "type": "application"
    },
    {
      "id": "l2mr-q09",
      "question": "Hệ số thị trường1,2 dùng points. X tăng1 point, giữ biến khác. Yhat đổi?|Market slope1.2 in points; X rises1 point, others fixed. Yhat change?",
      "options": [
        "2,4|2.4",
        "1,2|1.2",
        "0,012|0.012"
      ],
      "correct": 1,
      "explanation": "Diễn giải có điều kiện, không causal mặc định.|Conditional interpretation, not automatic causality.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q10",
      "question": "Robust SE có sửa look-ahead leakage?|Does robust SE cure look-ahead leakage?",
      "options": [
        "Không; phải sửa tập thông tin theo thời điểm|No; repair point-in-time information",
        "Có vì SE lớn hơn|Yes because SE is larger",
        "Có nếu R² cao|Yes with high R²"
      ],
      "correct": 0,
      "explanation": "Inference adjustment không sửa dữ liệu tương lai.|Inference adjustment does not repair future data.",
      "type": "application"
    },
    {
      "id": "l2mr-q11",
      "question": "Hai sample khác nhau có SSE50 và60. Dùng partial F ngay?|Different samples give SSE50 and60. Apply partial F directly?",
      "options": [
        "Có vì cùng model name|Yes with the same model name",
        "Có nếu SSE giảm|Yes whenever SSE falls",
        "Không; cần cùng sample/target và nesting|No; require same sample/target and nesting"
      ],
      "correct": 2,
      "explanation": "Không so nested restriction khi sample đổi.|Changing samples invalidates that nested comparison.",
      "type": "application"
    },
    {
      "id": "l2mr-q12",
      "question": "Chọn mô hình cho dự báo: bằng chứng nào cần bổ sung?|For forecasting, which further evidence matters?",
      "options": [
        "Chỉ số biến nhiều hơn|Only a higher regressor count",
        "Sai số holdout theo thời gian và kiểm leakage|Chronological holdout errors and leakage checks",
        "Chỉ R² trong mẫu|Only in-sample R²"
      ],
      "correct": 1,
      "explanation": "Goodness-of-fit chưa là forecast performance.|Fit is not forecast performance.",
      "type": "application"
    },
    {
      "id": "l2mr-q13",
      "question": "b0,6; H0=0; classicalSE0,2. Statistic?|b0.6; H0=0; classicalSE0.2. Statistic?",
      "options": [
        "3|3",
        "2|2",
        "0,12|0.12"
      ],
      "correct": 0,
      "explanation": "Lấy chênh lệch hệ số chia SE:3.|Coefficient minus null divided by SE gives3.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q14",
      "question": "Cùng b0,6 nhưng HCSE0,3. Statistic?|Same b0.6 but HCSE0.3. Statistic?",
      "options": [
        "3|3",
        "2|2",
        "0,18|0.18"
      ],
      "correct": 1,
      "explanation": "Đổi covariance giữ b, thay SE; statistic2.|Covariance changes SE, not b; statistic2.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q15",
      "question": "Auxiliary R²0,9, target R²0,82. VIF của biến?|Auxiliary R²0.9, target R²0.82. Regressor VIF?",
      "options": [
        "5,555556|5.555556",
        "0,9|0.9",
        "10|10"
      ],
      "correct": 2,
      "explanation": "Dùng auxiliary fit:1/(1−0,9)=10.|Use auxiliary fit:1/(1−0.9)=10.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q16",
      "question": "Log–level b0,08, ΔX1: exact change% khi error mechanism không đổi?|Log–level b0.08, ΔX1: exact change% with unchanged error mechanism?",
      "options": [
        "8,3287068|8.3287068",
        "0,08|0.08",
        "8|8"
      ],
      "correct": 0,
      "explanation": "Exponentiate log difference rồi trừ1 và nhân100.|Exponentiate log difference, subtract1 and multiply100.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q17",
      "question": "b1=0,5 và interaction b3=1: slope khi D1?|b1=0.5 and interaction b3=1: slope when D1?",
      "options": [
        "1|1",
        "1,5|1.5",
        "0,5|0.5"
      ],
      "correct": 1,
      "explanation": "Slope nhóm bằng b1+b3.|Group slope equals b1+b3.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q18",
      "question": "Fitted Y=1+0,5X+D+D×X; X3,D1. Giá trị?|Fitted Y=1+0.5X+D+D×X; X3,D1. Value?",
      "options": [
        "3,5|3.5",
        "2,5|2.5",
        "6,5|6.5"
      ],
      "correct": 2,
      "explanation": "1+1,5+1+3=6,5; nhớ interaction.|1+1.5+1+3=6.5; include the interaction.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q19",
      "question": "Ba ngành mutually exclusive/exhaustive và intercept: bao nhiêu dummy để giữ full rank?|Three mutually exclusive/exhaustive sectors and intercept: how many indicators retain full rank?",
      "options": [
        "2|2",
        "1|1",
        "3|3"
      ],
      "correct": 0,
      "explanation": "Chọn một reference category, dùng hai dummy.|Choose one reference category and two indicators.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q20",
      "question": "Conditional median100, normal log error mean0, constant variance0,08: mean Y?|Conditional median100, normal log error mean0, constant variance0.08: mean Y?",
      "options": [
        "108|108",
        "104,0810774|104.0810774",
        "100|100"
      ],
      "correct": 1,
      "explanation": "Theo giả định normal,100×exp(0,08/2).|Under normal assumptions,100×exp(0.08/2).",
      "type": "numerical"
    },
    {
      "id": "l2mr-q21",
      "question": "Dữ liệu tháng có error serial dependence. Chọn suy luận tạm thời nào sau khi kiểm mean specification?|Monthly data have serially dependent errors. Which provisional inference follows mean-specification checks?",
      "options": [
        "HC, giữ mọi giả định độc lập như cross-section|HC retaining independent-cross-section assumptions",
        "Classical, chọn sample window có t lớn nhất|Classical using the window with the largest t",
        "HAC, công bố lag/kernel và sensitivity|HAC with disclosed lag/kernel and sensitivity"
      ],
      "correct": 2,
      "explanation": "HC alone không bảo vệ serial dependence; HAC vẫn cần điều kiện thích hợp và không sửa mean sai.|HC alone does not protect against serial dependence; HAC still needs suitable conditions and does not fix a wrong mean.",
      "type": "application"
    },
    {
      "id": "l2mr-q22",
      "question": "VIF10; yêu cầu dự báo, chưa có holdout. Kế hoạch có căn cứ nhất?|VIF10; forecasting goal, no holdout evidence yet. Best-supported plan?",
      "options": [
        "Giữ benchmark, so proxy alternatives trên cùng holdout|Keep a benchmark and compare proxy alternatives on one holdout",
        "Giữ tất cả rồi coi R² cao chứng minh forecast|Retain all and treat high R² as forecast proof",
        "Loại revenue rồi công bố thắng vì t tăng|Drop revenue and declare victory because t rises"
      ],
      "correct": 0,
      "explanation": "Chưa có forecast winner; tránh xóa biến theo ngưỡng cơ học.|No forecasting winner yet; avoid mechanical threshold deletion.",
      "type": "application"
    },
    {
      "id": "l2mr-q23",
      "question": "Một điểm high leverage nhưng data đúng. Xử lý nào bảo toàn tính minh bạch?|One high-leverage observation has correct source data. Which action preserves transparency?",
      "options": [
        "Giữ và coi không thể ảnh hưởng vì residual nhỏ|Retain and assume no influence because the residual is small",
        "Kiểm influence, so sensitivity và báo lý do giữ/bỏ|Check influence, compare sensitivity and report retention/exclusion reasons",
        "Xóa vì predictors cực đoan bất kể mục tiêu|Delete for extreme predictors regardless of target"
      ],
      "correct": 1,
      "explanation": "Leverage khác residual; xem tác động tới estimates, đừng chọn mẫu để làm p-value.|Leverage differs from residual size; inspect estimate sensitivity rather than selecting observations for p-values.",
      "type": "application"
    },
    {
      "id": "l2mr-q24",
      "question": "Case HC statistic2, quy tắc reject nếu trị tuyệt đối>2,1. Kết luận?|HC case statistic2, supplied rule rejects for absolute value>2.1. Conclusion?",
      "options": [
        "Reject vì classical statistic3 vẫn dùng được|Reject because classical statistic3 remains decisive",
        "Không reject nên đảm bảo không có investment signal|Do not reject, guaranteeing there is no investment signal",
        "Không reject; chưa chứng minh slope bằng0|Do not reject; a zero slope is not proved"
      ],
      "correct": 2,
      "explanation": "Quy tắc suy luận đã chọn cho kết luận có điều kiện; không reject khác chứng minh null.|The chosen rule gives a conditional conclusion; non-rejection is not proof of the null.",
      "type": "application"
    },
    {
      "id": "l2mr-q25",
      "question": "SST90,SSE18,intercept OLS. Explained SSR?|SST90,SSE18,intercept OLS. Explained SSR?",
      "options": [
        "72|72",
        "108|108",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Total trừ error SS.|Total less error SS.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q26",
      "question": "n12,k2 slopes và intercept. Error df?|n12,k2 slopes and intercept. Error df?",
      "options": [
        "10|10",
        "9|9",
        "11|11"
      ],
      "correct": 1,
      "explanation": "Trừ2 slopes và1 intercept.|Subtract2 slopes and1 intercept.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q27",
      "question": "SSR72,k2. MSR?|SSR72,k2. MSR?",
      "options": [
        "8|8",
        "72|72",
        "36|36"
      ],
      "correct": 2,
      "explanation": "Regression SS chia regression df.|Regression SS divided by regression df.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q28",
      "question": "SSE18,error df9. MSE?|SSE18,error df9. MSE?",
      "options": [
        "2|2",
        "1.5|1.5",
        "9|9"
      ],
      "correct": 0,
      "explanation": "Residual SS chia residual df.|Residual SS divided by residual df.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q29",
      "question": "MSR36,MSE2. Overall F?|MSR36,MSE2. Overall F?",
      "options": [
        "4|4",
        "18|18",
        "0.0555555556|0.0555555556"
      ],
      "correct": 1,
      "explanation": "Lấy ratio của mean squares.|Take the mean-square ratio.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q30",
      "question": "n12,k2,SST90,SSE18. Adjusted R²?|n12,k2,SST90,SSE18. Adjusted R²?",
      "options": [
        "0.8|0.8",
        "0.777777777778|0.777777777778",
        "0.755555555556|0.755555555556"
      ],
      "correct": 2,
      "explanation": "Một trừ error MS chia total centered MS.|One minus error MS divided by total centered MS.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q31",
      "question": "Residual MSE2. SEE?|Residual MSE2. SEE?",
      "options": [
        "1.4142135623730951|1.4142135623730951",
        "2|2",
        "4|4"
      ],
      "correct": 0,
      "explanation": "SEE là căn MSE,đơn vị outcome.|SEE is square-root MSE,in outcome units.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q32",
      "question": "Same Gaussian n100,SSEA100,SSEB97,pA2,pB3. ΔAIC B−A?|Same Gaussian n100,SSEA100,SSEB97,pA2,pB3. ΔAIC B−A?",
      "options": [
        "1.04592074847|1.04592074847",
        "-1.0459207484708575|-1.0459207484708575",
        "-3.04592074847|-3.04592074847"
      ],
      "correct": 1,
      "explanation": "Likelihood improvement trừ penalty gain tạo chênh âm cho AIC.|The fit improvement relative to the added penalty gives a negative AIC difference.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q33",
      "question": "Cùng case,natural log. ΔBIC B−A?|Same case,natural log. ΔBIC B−A?",
      "options": [
        "-1.55924943752|-1.55924943752",
        "-1.04592074847|-1.04592074847",
        "1.5592494375172343|1.5592494375172343"
      ],
      "correct": 2,
      "explanation": "BIC dùng penalty ln100 cho parameter thêm.|BIC penalizes the added parameter by ln100.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q34",
      "question": "Gaussian OLS n100,SSE100,variance MLE SSE/n. Maximized ℓ?|Gaussian OLS n100,SSE100,variance MLE SSE/n. Maximized ℓ?",
      "options": [
        "-141.89385332046726|-141.89385332046726",
        "-100|-100",
        "141.893853320467|141.893853320467"
      ],
      "correct": 0,
      "explanation": "Dùng full Gaussian likelihood với natural logs.|Use the full Gaussian likelihood with natural logs.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q35",
      "question": "ℓA≈−141,893853320467,pA2 không variance. AIC_A?|ℓA≈−141.893853320467,pA2 excluding variance. AIC_A?",
      "options": [
        "283.787706640935|283.787706640935",
        "287.787706640935|287.787706640935",
        "289.787706640935|289.787706640935"
      ],
      "correct": 1,
      "explanation": "Âm2 lần log-likelihood cộng2p.|Negative twice log-likelihood plus2p.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q36",
      "question": "Cùng A,n100. BIC_A?|Same A,n100. BIC_A?",
      "options": [
        "287.787706640935|287.787706640935",
        "297.603217198899|297.603217198899",
        "292.998047012911|292.998047012911"
      ],
      "correct": 2,
      "explanation": "Penalty là p ln n,không2p.|Penalty is p ln n,rather than2p.",
      "type": "numerical"
    },
    {
      "id": "l2mr-q37",
      "question": "Fan residuals nhưng conditional mean/exogeneity còn hợp lý. Bước nào có điều kiện phù hợp?|Fan residuals with a plausible conditional mean/exogeneity. Which conditional step is appropriate?",
      "options": [
        "Kiểm variance và cân nhắc HC cho inference,cùng holdout/source checks|Check variance and consider HC for inference alongside holdout/source checks",
        "Đổi SE sẽ tự sửa mọi mean specification|Changing SE automatically repairs every mean specification",
        "Xóa các residual lớn để giữ classical F|Delete large residuals to preserve classical F"
      ],
      "correct": 0,
      "explanation": "HC sửa covariance chứ không tự sửa mean hay dữ liệu.|HC changes covariance,not automatically the mean or data.",
      "type": "application"
    },
    {
      "id": "l2mr-q38",
      "question": "Residuals sum zero và trực giao fitted values nhưng plot chữ U. Kết luận?|Residuals sum to zero and are orthogonal to fitted values but form a U-shape. Conclusion?",
      "options": [
        "OLS identities đủ để xác nhận model|OLS identities suffice for validation",
        "Vẫn cần kiểm functional form và conditional mean|Functional form and conditional mean still need checks",
        "Chữ U chứng minh variance constant|The U-shape proves constant variance"
      ],
      "correct": 1,
      "explanation": "OLS normal equations có thể đúng dù conditional mean bị đặc tả sai.|OLS normal equations can hold despite conditional-mean misspecification.",
      "type": "application"
    },
    {
      "id": "l2mr-q39",
      "question": "Cùng n và likelihood convention,thêm variance parameter đồng nhất vào A/B. Ảnh hưởng ranking?|Same n and likelihood convention,consistently include variance in both parameter counts. Ranking effect?",
      "options": [
        "AIC luôn đổi winner vì thêm2 chỉ cho B|AIC always changes winner because2 is added only to B",
        "BIC tự thành một p-value|BIC becomes a p-value",
        "Absolute scores đổi nhưng ranking A/B giữ nguyên|Absolute scores shift but A/B rankings remain"
      ],
      "correct": 2,
      "explanation": "Cùng cộng constant penalty cho mọi model khi n giống nhau.|The same penalty constant is added to all models at common n.",
      "type": "application"
    },
    {
      "id": "l2mr-q40",
      "question": "AIC chọn B nhưng matched validation RMSE_A1,RMSE_B√2 chỉ4errors,final test chưa xem. Kế hoạch?|AIC favors B but matched validation RMSE_A1,RMSE_B√2 on only4errors;final test unseen. Plan?",
      "options": [
        "Có thể chọn A provisional,ghi uncertainty và khóa pipeline trước final test|Provisionally favor A,record uncertainty and freeze the pipeline before final testing",
        "A chắc thắng mọi regime vì RMSE nhỏ hơn|A must win every regime because RMSE is smaller",
        "Chọn lại theo final test mỗi lần cho tới khi B thắng|Retune on the final test until B wins"
      ],
      "correct": 0,
      "explanation": "Không có future guarantee hoặc significance từ bốn errors.|Four errors establish neither a future guarantee nor significance.",
      "type": "application"
    }
  ],
  "refs": [
    [
      "CFA · 2026 Level II conceptual background; not 2027 scope verification",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/multiple-regression"
    ],
    [
      "CFA · 2026 model-fit background",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-regression-model-fit"
    ],
    [
      "CFA · 2026 misspecification background",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/model-misspecification"
    ],
    [
      "CFA · 2026 extensions background; not 2027 mapping",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
    ],
    [
      "statsmodels · HC/HAC covariance and inference documentation",
      "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.OLSResults.get_robustcov_results.html"
    ],
    [
      "Penn State STAT501 · transformations; statistical background",
      "https://online.stat.psu.edu/stat501/Lesson09"
    ],
    [
      "NIST · residual diagnostics background",
      "https://www.itl.nist.gov/div898/handbook/pri/section2/pri24.htm"
    ],
    [
      "statsmodels · Gaussian OLS AIC convention",
      "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.OLSResults.aic.html"
    ],
    [
      "statsmodels · BIC convention",
      "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.OLSResults.bic.html"
    ],
    [
      "statsmodels · include/exclude variance parameter",
      "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.OLSResults.info_criteria.html"
    ]
  ],
  "visuals": [
    {
      "id": "A",
      "title": "A · Độ rộng khá đều|A · Roughly even spread",
      "xLabel": "Fitted outcome",
      "points": [
        [
          1,
          -0.8
        ],
        [
          1,
          0.8
        ],
        [
          2,
          -0.6
        ],
        [
          2,
          0.6
        ],
        [
          3,
          -1
        ],
        [
          3,
          1
        ],
        [
          4,
          -0.7
        ],
        [
          4,
          0.7
        ],
        [
          5,
          -0.9
        ],
        [
          5,
          0.9
        ]
      ],
      "caption": "Không thấy pattern rõ không chứng minh mọi giả định.|No obvious pattern does not establish every assumption."
    },
    {
      "id": "B",
      "title": "B · Hình quạt|B · Fan shape",
      "xLabel": "Fitted outcome",
      "points": [
        [
          1,
          -0.25
        ],
        [
          1,
          0.25
        ],
        [
          2,
          -0.5
        ],
        [
          2,
          0.5
        ],
        [
          3,
          -1
        ],
        [
          3,
          1
        ],
        [
          4,
          -1.5
        ],
        [
          4,
          1.5
        ],
        [
          5,
          -2
        ],
        [
          5,
          2
        ]
      ],
      "caption": "Cần kiểm variance và mean specification riêng.|Assess variance and mean specification separately."
    },
    {
      "id": "C",
      "title": "C · Đường cong|C · Curvature",
      "xLabel": "Fitted outcome",
      "points": [
        [
          1,
          2
        ],
        [
          2,
          -1
        ],
        [
          3,
          -2
        ],
        [
          4,
          -1
        ],
        [
          5,
          2
        ]
      ],
      "caption": "Zero sum/orthogonality vẫn đi cùng curvature.|Zero sum/orthogonality can coexist with curvature."
    },
    {
      "id": "D",
      "title": "D · Chuỗi cùng dấu|D · Same-sign runs",
      "xLabel": "Time order",
      "points": [
        [
          1,
          -1
        ],
        [
          2,
          -1
        ],
        [
          3,
          -1
        ],
        [
          4,
          1
        ],
        [
          5,
          1
        ],
        [
          6,
          1
        ],
        [
          7,
          -1
        ],
        [
          8,
          -1
        ],
        [
          9,
          1
        ],
        [
          10,
          1
        ]
      ],
      "caption": "Thứ tự thời gian cần diagnostic phù hợp,không chỉ HC.|Time order needs suitable diagnostics,not HC alone."
    }
  ],
  "anova": {
    "headers": [
      "Nguồn|Source",
      "SS|SS",
      "df|df",
      "MS|MS",
      "F|F"
    ],
    "rows": [
      [
        "Regression|Regression",
        "72",
        "2",
        "36",
        "18"
      ],
      [
        "Error|Error",
        "18",
        "9",
        "2",
        "—"
      ],
      [
        "Total|Total",
        "90",
        "11",
        "—",
        "—"
      ]
    ]
  },
  "comparison": {
    "headers": [
      "Model|Model",
      "n|n",
      "p|p",
      "SSE|SSE",
      "ℓ|ℓ",
      "AIC|AIC",
      "BIC|BIC"
    ],
    "rows": [
      [
        "A",
        "100",
        "2",
        "100",
        "-141.893853",
        "287.787707",
        "292.998047"
      ],
      [
        "B",
        "100",
        "3",
        "97",
        "-140.370893",
        "286.741786",
        "294.557296"
      ]
    ]
  }
};
function renderSection(id){
const lang=window.CFA_STUDY_CONTEXT?.lang||window.document?.documentElement?.lang||'vi',tr=s=>String(s).split('|')[lang==='en'?1:0]??String(s).split('|')[0],esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const table=(data,label)=>'<div class="textbook-table-wrap"><table aria-label="'+esc(tr(label))+'"><thead><tr>'+data.headers.map(h=>'<th scope="col">'+esc(tr(h))+'</th>').join('')+'</tr></thead><tbody>'+data.rows.map(row=>'<tr>'+row.map((v,i)=>i?'<td>'+esc(tr(v))+'</td>':'<th scope="row">'+esc(tr(v))+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
if(id==='l2mr-s15')return table(D.anova,'Bảng ANOVA giả lập|Synthetic ANOVA table');
if(id==='l2mr-s17')return table(D.comparison,'So model cùng dữ liệu|Same-data model comparison');
if(id!=='l2mr-s13')return '';
return '<div data-regression-plots="111" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px">'+D.visuals.map(v=>{
const maxX=Math.max(...v.points.map(p=>p[0])),X=x=>52+(x-1)/(maxX-1)*340,Y=y=>112-y*36,title='l2mr-plot-'+v.id+'-'+lang;
const points=v.points.map(([x,y])=>'<circle cx="'+X(x).toFixed(2)+'" cy="'+Y(y).toFixed(2)+'" r="4" fill="currentColor"/>').join('');
const ticks=[1,maxX].map(x=>'<text x="'+X(x)+'" y="211" text-anchor="middle">'+x+'</text>').join('');
return '<figure style="margin:0;padding:12px;border:1px solid #d4d4d8;border-radius:8px;min-width:0"><figcaption><strong>'+esc(tr(v.title))+'</strong></figcaption><svg role="img" aria-labelledby="'+title+'" viewBox="0 0 420 245" style="display:block;width:100%;height:auto;color:#18181b;font:12px Arial,sans-serif"><title id="'+title+'">'+esc(tr(v.title))+'; '+esc(tr(v.caption))+'</title><line x1="52" x2="392" y1="198" y2="198" stroke="#71717a"/><line x1="52" x2="52" y1="24" y2="198" stroke="#71717a"/><line x1="52" x2="392" y1="112" y2="112" stroke="#71717a" stroke-dasharray="4 4"/>'+[-2,0,2].map(y=>'<text x="44" y="'+(Y(y)+4)+'" text-anchor="end">'+y+'</text>').join('')+ticks+points+'<text x="222" y="235" text-anchor="middle">'+esc(v.xLabel==='Time order'?tr('Thứ tự thời gian|Time order'):tr('Giá trị fitted (đơn vị outcome)|Fitted value (outcome units)'))+'</text><text x="15" y="112" text-anchor="middle" transform="rotate(-90 15 112)">'+esc(tr('Residual|Residual'))+'</text></svg><p>'+esc(tr(v.caption))+'</p></figure>';
}).join('')+'</div><p>'+esc(tr('Điểm giả lập tự tạo để học pattern; không phải kiểm định hoặc dữ liệu doanh nghiệp thật.|Original synthetic teaching points; not tests or real issuer data.'))+'</p>';
}

const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const k='l2mr-ref'+i;b.sources[k]=r;return k;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,renderSection,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết memo quyết định dùng mô hình, cần bằng chứng gì và khi nào dừng?|Write a model-use memo: evidence needed and stop conditions?',answer:D.cases[2].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Bài Level II đang phát triển: hồi quy có điều kiện, fit, kiểm định chung và chẩn đoán; phạm vi2027 còn chờ đối chiếu.|Level II development: conditional regression, fit, joint tests and diagnostics; 2027 scope mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_REGRESSION={data:D,attachFormulas,renderSection};})();
