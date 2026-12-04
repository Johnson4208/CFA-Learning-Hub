/* Original LevelII development;2027 official mapping pending. */
(function(){'use strict';if(window.CFA_LEVEL2_LOGISTIC)return;const D={
  "id": "l2-influence-logistic-decisions",
  "level": "II",
  "batch": 102,
  "scopeStatus": "2027-official-outcome-mapping-pending",
  "title": "Level II · Điểm ảnh hưởng, logistic và quyết định|Level II · Influence, logistic models and decisions",
  "sections": [
    {
      "id": "l2log-s1",
      "title": "Đặt câu hỏi trước khi fit|Define the event before fitting",
      "text": "Bạn phụ trách cảnh báo rủi ro doanh nghiệp: sự kiện Y=1 là default trong 12 tháng sau ngày quyết định, Y=0 là không default trong đủ 12 tháng theo dõi. Cần định nghĩa default, universe và ngày chốt dữ liệu trước xem kết quả. Một công ty mới theo dõi ba tháng chưa default không tự là Y=0 đã biết. Features phải có thật vào ngày quyết định; số liệu công bố muộn hoặc điều chỉnh sau đó tạo leakage. Bài này nối tiếp hồi quy Level II, gồm influence cho OLS và logistic cho binary target. Hai nhóm công thức có giả định khác nhau; không mang trực tiếp Cook OLS sang logistic. Đây là bài gốc đang phát triển, chưa đối chiếu đủ LOS2027.|You build a corporate-risk alert: Y=1 means default during the 12 months after the decision date; Y=0 means no default over a full 12-month follow-up. Define default, the universe and the information cutoff before inspecting results. A firm followed for only three months without default is not automatically a known Y=0. Features must have been available at the decision date; later publications or revisions create leakage. This original LevelII development lesson follows regression, covering OLS influence and binary-target logistic models. Their formulas have different assumptions: OLS Cook diagnostics do not transfer directly to logistic. Full2027 outcome mapping remains pending."
    },
    {
      "id": "l2log-s2",
      "title": "Leverage, outlier và influence khác nhau|Leverage, outliers and influence differ",
      "text": "Leverage đo vị trí bất thường trong không gian predictors: doanh nghiệp có assets rất lớn so với mẫu có thể có leverage cao. Outlier theo residual là Y lệch nhiều khỏi fitted value tại X đó; không chỉ là Y tuyệt đối lớn. Influence hỏi fit hoặc estimates đổi bao nhiêu khi bỏ một quan sát. Một điểm X cực đoan nằm sát đường fit có thể có residual nhỏ; điều này chưa bảo đảm an toàn vì nó có thể kéo đường fit về phía mình. Với OLS có intercept và k slopes, average leverage là (k+1)/n. Quy tắc sàng lọc 3(k+1)/n là gợi ý kiểm tra, không phải lệnh xóa hay kiểm định có mức ý nghĩa cố định. Kiểm tra đơn vị, sáp nhập, restatement và tính đại diện của điểm trước sửa dữ liệu.|Leverage describes unusual predictor location: a firm with assets far beyond the sample may have high leverage. A residual outlier has Y far from its fitted value at that X, not merely a large absolute Y. Influence asks how much estimates or fitted values change when an observation is removed. An extreme X point near the fitted line can have a small residual partly because it pulls the fit toward itself. For intercept OLS with k slopes, average leverage is (k+1)/n. The screening rule3(k+1)/n invites investigation, not automatic deletion or a fixed-significance test. Check units, mergers, restatements and representativeness before changing data."
    },
    {
      "id": "l2log-s3",
      "title": "Residual chuẩn hóa và Cook: dùng đúng phạm vi|Studentization and Cook: respect the scope",
      "text": "Internally studentized residual dùng độ lệch residual ước lượng từ toàn mẫu và điều chỉnh theo leverage. Externally studentized residual dùng variance ước lượng khi đã bỏ chính quan sát đó; đừng dùng tên hai loại thay nhau hoặc đem ngưỡng t external áp cho internal. Cook kết hợp residual và leverage, so thay đổi toàn bộ fitted values theo thang variance của mô hình đầy đủ. Giá trị lớn yêu cầu sensitivity: fit giữ điểm, fit bỏ điểm và so luận điểm kinh tế, coefficients, dự báo. Nếu điểm là lỗi nhập số, sửa theo nguồn và ghi log. Nếu là doanh nghiệp có thật thuộc universe, cân nhắc mô hình phân nhóm hoặc dạng hàm thay vì loại để kết quả đẹp. Influence diagnostics mô tả độ nhạy, không tự chứng minh nguyên nhân hay mô hình đúng.|Internally studentized residuals use residual scale estimated from the full sample and adjust for leverage. Externally studentized residuals use variance estimated after deleting that observation; do not interchange the names or apply an external t cutoff to an internal residual. Cook combines residual size and leverage, measuring changes in all fitted values relative to full-model variance. Large values require sensitivity fits with and without the point, comparing economics, coefficients and predictions. Correct genuine input errors from source records and log the repair. For a real firm within the universe, consider groups or functional form instead of deleting it to improve results. Influence diagnostics measure sensitivity; they do not establish causes or validate the model."
    },
    {
      "id": "l2log-s4",
      "title": "Logistic mô hình hóa xác suất thế nào?|How logistic models probability",
      "text": "Với target binary, linear predictor z cộng intercept và các slope nhân features; logistic chuyển z thành p nằm giữa0 và1. Chính log odds mới tuyến tính theo predictors, không phải probability. Ước lượng binary logistic thường dùng maximum likelihood: chọn coefficients làm các outcomes quan sát được có likelihood cao dưới mô hình. Không tính logit của từng nhãn0/1 rồi hồi quy OLS, vì logit tại hai biên không hữu hạn. Một predicted probability0,2 không có nghĩa công ty sẽ default chắc vào một phần năm năm hay giá trái phiếu giảm20%. Nó là dự báo event theo horizon và thông tin đã định nghĩa, có estimation uncertainty và model risk. Likelihood Bernoulli thông thường giả định các observations độc lập có điều kiện; dữ liệu lặp theo firm cần xem lại cấu trúc phụ thuộc và inference. Không cần giả định normal error của OLS cho binary Y.|For a binary target, the linear predictor z combines an intercept and slopes times features; the logistic function maps z to p between0 and1. Log odds, rather than probability, is linear in predictors. Binary logistic estimation usually uses maximum likelihood, selecting coefficients that make the observed outcomes more likely under the model. Do not take the logit of each observed0/1 label and fit OLS: boundary logits are not finite. A predicted probability0.2 does not mean certain default in one-fifth of a year or a20% bond-price fall. It forecasts the defined event over the specified horizon and information set, with estimation uncertainty and model risk. The usual Bernoulli likelihood assumes conditionally independent observations; repeated firm records require attention to dependence and inference. Binary Y does not require an OLS normal-error assumption."
    },
    {
      "id": "l2log-s5",
      "title": "Odds ratio khác thay đổi probability|An odds ratio is not a probability change",
      "text": "Probability0,2 tương ứng odds0,25: một phần event so với bốn phần non-event. Tăng X một đơn vị với slope bằng ln2 nhân odds với2, giữ các predictors khác cố định. Odds mới0,5 cho probability một phần ba, không phải40% và không phải cộng2 điểm phần trăm. Tác động probability phụ thuộc baseline; ở baseline0,8, cùng nhân đôi odds cho probability8/9. Với interaction, odds ratio của X còn phụ thuộc giá trị biến tương tác; cần cộng đúng slope có điều kiện. Các diễn giải này là model association. Không kết luận can thiệp X làm rủi ro thay đổi nhân quả nếu thiết kế nghiên cứu chưa hỗ trợ.|Probability0.2 corresponds to odds0.25: one event part to four non-event parts. A one-unit X increase with slope ln2 doubles odds, holding other predictors fixed. New odds0.5 imply probability one-third, not40% or an extra2 percentage points. The probability effect depends on baseline: from0.8, doubling odds gives8/9. With interactions, the X odds ratio also depends on the interacting variable, so combine the conditional slopes correctly. These are model associations, not causal effects of intervening on X without a supporting research design."
    },
    {
      "id": "l2log-s6",
      "title": "Ngưỡng quyết định xuất phát từ chi phí|Decision thresholds follow costs",
      "text": "Prediction và action là hai bước. Trong mô phỏng binary loss: flag một non-event mất C_FP, bỏ sót một event mất C_FN, hai quyết định đúng có loss0 và không có ràng buộc capacity. Với p đã calibrated cho population/horizon đang xét, loss kỳ vọng khi flag là (1−p)C_FP; khi không flag là pC_FN. So hai số để suy ra ngưỡng, thay vì mặc định0,5. Khi chi phí phụ thuộc exposure, có phí kiểm tra ngay cả true positive, hoặc review capacity hạn chế, công thức ngưỡng đơn giản phải sửa. Flag ở đây chỉ là nhãn cảnh báo trong bài tập, không tự chứng minh rằng review sẽ ngăn default hay là quyết định cho vay tối ưu.|Prediction and action are separate steps. In the simulated binary loss table, flagging a non-event costs C_FP, missing an event costs C_FN, correct decisions cost zero and capacity is unconstrained. With p calibrated for the population and horizon, expected flag loss is(1−p)C_FP; no-flag loss is pC_FN. Compare these losses to derive a threshold instead of defaulting to0.5. Exposure-dependent costs, review costs even for true positives or limited capacity require a different rule. A flag here is an exercise alert label; it does not establish that review prevents default or optimizes lending."
    },
    {
      "id": "l2log-s7",
      "title": "Accuracy, recall, precision và calibration|Accuracy, recall, precision and calibration",
      "text": "Khi event hiếm, dự báo tất cả non-event có thể đạt accuracy cao nhưng bỏ sót toàn bộ rủi ro. Recall tính số event bắt đúng trên tổng event; precision tính số event thật trong nhóm được flag. Calibration hỏi nhóm dự báo khoảng20% có event rate gần20% qua đủ quan sát hay không; một ranking tốt chưa bảo đảm calibration. So loss trên cùng mẫu và loss table; phân tách train, validation chọn threshold và test cuối theo thời gian. Không điều chỉnh threshold trên test rồi vẫn gọi đó là kiểm tra độc lập. Kiểm uncertainty khi event ít, theo nhóm ngành và qua chế độ kinh tế. Lịch sử có cost thấp hơn chưa bảo đảm tương lai tốt hơn.|With rare events, predicting every firm as a non-event can produce high accuracy while missing every risk event. Recall is detected events divided by all events; precision is actual events among flagged observations. Calibration asks whether a group assigned about20% probability has an event rate near20% over enough observations; strong ranking need not imply calibration. Compare loss on the same sample and cost table, separating training, threshold-validation and final chronological test data. Do not tune a threshold on the test set and still call that test independent. Examine uncertainty with few events, across sectors and economic regimes. Lower historical cost does not guarantee better future performance."
    },
    {
      "id": "l2log-s8",
      "title": "Separation, kiểm tra và memo đưa vào dùng|Separation, validation and the deployment memo",
      "text": "Nếu một feature hoặc tổ hợp features tách hoàn toàn event khỏi non-event trong sample, coefficients logistic không phạt có thể chạy tới vô hạn: đây là separation, không phải bằng chứng xác suất thật chắc chắn0/1. Kiểm leakage, cỡ mẫu event, convergence, uncertainty và thay đổi base rate trước tin estimates. Regularization có thể giúp ổn định nhưng thay bài toán ước lượng và cần chọn trên validation; không bảo đảm causal hay calibrated. Memo cuối nêu target/horizon, ngày dữ liệu, ảnh hưởng của các điểm đặc biệt, baseline model, cost matrix, threshold, held-out loss và điều kiện dừng dùng. Bài chưa thay thế học phần time series/ML hoặc xác minh LOS năm thi; cần đi tiếp theo roadmap.|If a feature or combination perfectly separates observed events from non-events, unpenalized logistic coefficients may diverge: separation is not proof of true probabilities exactly0/1. Check leakage, event sample size, convergence, uncertainty and base-rate changes before trusting estimates. Regularization can stabilize fitting but changes estimation and needs validation; it guarantees neither causality nor calibration. The deployment memo states the target/horizon, data dates, influential observations, baseline model, cost matrix, threshold, held-out loss and stop conditions. This lesson does not replace time-series/ML development or exam-year outcome verification; continue through the roadmap."
    }
  ],
  "cases": [
    {
      "id": "l2log-case1",
      "title": "Một doanh nghiệp khổng lồ có nên bị loại?|Should a very large firm be excluded?",
      "facts": "Mẫu OLS100 doanh nghiệp, k2 slopes và intercept; s3 points. Một doanh nghiệp có hi0,4 và residual6 points; dữ liệu đã kiểm đúng. A giữ full fit rồi báo sensitivity; B loại do Cook lớn; C xây nhóm riêng nếu có cơ chế khác. Tính internal residual, Cook và screening3(k+1)/n; chọn kế hoạch tạm thời và nêu bằng chứng cần để chuyển sang C.|OLS sample100 firms, k2 slopes plus intercept; s3 points. One firm has hi0.4 and residual6 points; source data are correct. A retains the full fit with sensitivity; B excludes it for high Cook; C builds a separate group if a different mechanism exists. Compute the internal residual, Cook and screening3(k+1)/n; choose provisionally and state evidence needed for C.",
      "answer": "Internal residual≈2,5819889; Cook≈1,4814815; screening leverage0,09 nên cần điều tra. Chọn A làm baseline, so refit bỏ điểm và tác động tới quyết định; chưa có kết quả refit nên không thể nói slope đổi bao nhiêu. B chỉ hợp lý nếu xác định điểm ngoài target universe hoặc có tiêu chuẩn loại từ trước, không chỉ vì Cook. C cần cơ chế kinh tế, đủ mẫu nhóm và kiểm holdout, tránh fit riêng một điểm. Giữ log mọi lựa chọn; không coi internal residual là external t-stat.|Internal residual≈2.5819889; Cook≈1.4814815; leverage screening0.09 warrants investigation. Use A as a baseline and compare deletion refits and decision effects; no refit results are supplied, so a slope change cannot be claimed. B needs evidence the firm is outside the target universe or a pre-existing exclusion rule, not Cook alone. C needs economic reasoning, enough group observations and holdouts, not a model for one point. Log the choices; the internal residual is not an external t-statistic."
    },
    {
      "id": "l2log-case2",
      "title": "Rủi ro tăng gấp đôi nghĩa là gì?|What does doubling risk mean?",
      "facts": "X là điểm financial leverage chuẩn hóa bằng mean/SD của training sample, một đơn vị bằng một training SD; không phải OLS hat leverage h. Mô hình cảnh báo default12 tháng tại X hiện tại cho p20%. Giữ biến khác cố định, leverage feature tăng1 đơn vị với logistic slope ln2, không interaction. Colleague nói probability lên40%. Tính lại bằng odds và linear predictor. So với một doanh nghiệp baseline80%; cùng hệ số có cùng số điểm tăng không?|X is financial leverage standardized using training mean/SD, so one unit is one training SD; it is not OLS hat leverage h. A12-month default-alert model gives p20% at current X. Holding other features fixed, a leverage feature rises1 unit with logistic slope ln2 and no interaction. A colleague says probability becomes40%. Recompute through odds and the linear predictor. Compare a firm with baseline80%; does the same coefficient create the same percentage-point increase?",
      "answer": "Baseline odds0,25; nhân2 thành0,5; p mới1/3≈33,3333%, tăng13,3333 points. z ban đầu ln0,25; cộng ln2 được ln0,5, inverse logit cho cùng kết quả. Baseline80% có odds4; nhân2 thành8; p8/9≈88,8889%, tăng8,8889 points. Giữ OR chứ không giữ mức tăng probability. Để ra quyết định cần cost, calibration, confidence và dữ liệu đúng thời điểm; đây không phải tác động causal từ can thiệp leverage.|Baseline odds0.25 double to0.5; new p1/3≈33.3333%, up13.3333 points. Initial z=ln0.25; adding ln2 gives ln0.5, and inverse logit agrees. Baseline80% has odds4, doubled to8, giving p8/9≈88.8889%, up8.8889 points. The OR is constant, not the probability increment. Decisions still need costs, calibration, uncertainty and point-in-time data; this is not a causal intervention effect of leverage."
    },
    {
      "id": "l2log-case3",
      "title": "Chọn ngưỡng cho cảnh báo mô phỏng|Choose a simulated alert threshold",
      "facts": "Loss flag nhầm2, bỏ sót event18, correct decisions0; không capacity limit. Một hồ sơ có calibrated p15%. A flag trên50% cho quy tắc thống nhất; B dùng loss-implied threshold; C chọn top20 hồ sơ vì ngân sách hữu hạn. Trong dữ kiện hiện tại, tính loss của flag/no-flag và giải thích khi nào C phù hợp hơn B.|False-positive loss2, false-negative loss18, correct decisions0; no capacity limit. One record has calibrated p15%. A flags above50% for a uniform rule; B uses the loss-implied threshold; C selects the top20 records under a budget. Under the stated facts compute flag/no-flag loss, then explain when C becomes more appropriate.",
      "answer": "Ngưỡng2/(2+18)=10%; flag loss0,85×2=1,7; no-flag loss0,15×18=2,7 nên B flag trong loss model đã cho. A có thể phù hợp với cost đối xứng trong thiết lập tương ứng, không phải ở đây. C trở nên cần thiết khi có capacity; tối ưu lúc đó dựa trên expected incremental benefit/cost, không nhất thiết top probability khi exposure khác nhau. Nếu probability chưa calibrated hoặc có cost khác cho review, ngưỡng10% chưa được bảo đảm tối ưu. Không diễn giải flag như tránh được default.|Threshold2/(2+18)=10%; flag loss0.85×2=1.7; no-flag loss0.15×18=2.7, so B flags under this loss model. A can suit symmetric costs in the corresponding setup, not the present table. C becomes relevant with capacity, optimizing expected incremental benefit/cost rather than necessarily the highest probability when exposures differ. Without calibration or with other review costs,10% need not be optimal. A flag does not imply default is prevented."
    },
    {
      "id": "l2log-case4",
      "title": "98% accuracy nhưng bỏ sót mọi event|98% accuracy while missing every event",
      "facts": "Tập test chronological chưa dùng fit/threshold có1000 hồ sơ,20 events. Baseline không flag ai. Candidate threshold đã khóa từ validation flag40:12 true positives,28 false positives,8 false negatives,952 true negatives. Dùng loss table CFP2,CFN18, correct0. Tính accuracy, recall, precision và tổng loss; chọn có nên triển khai rộng ngay?|An untouched chronological test has1000 records and20 events. The baseline flags none. A candidate threshold fixed on validation flags40:12 true positives,28 false positives,8 false negatives,952 true negatives. Use CFP2,CFN18, correct0. Compute accuracy, recall, precision and total loss. Is immediate full deployment justified?",
      "answer": "Baseline accuracy98%, recall0, loss360; precision không xác định vì không flag ai. Candidate accuracy96,4%, recall60%, precision30%, loss28×2+8×18=200. Candidate có loss thấp hơn160 trên đúng test và bảng cost này dù accuracy thấp hơn. Đây là bằng chứng để cân nhắc pilot, chưa đủ bảo đảm triển khai rộng: chỉ20 events, cần uncertainty, calibration, subgroup stability và operational cost/capacity. Không tune lại threshold trên test rồi giữ nguyên tuyên bố độc lập; nếu thay phải có test mới.|Baseline accuracy98%, recall0 and loss360; precision is undefined because it flags nobody. Candidate accuracy96.4%, recall60%, precision30% and loss28×2+8×18=200. Candidate lowers loss by160 on this test and cost table despite lower accuracy. This supports considering a pilot, not guaranteed full deployment: only20 events require uncertainty, calibration, subgroup stability and operational-cost/capacity checks. Retuning the threshold on this test forfeits its independent-test claim; use a new test after changes."
    }
  ],
  "formulas": [
    {
      "id": "l2log-leverage",
      "name": "Leverage trong hồi quy đơn có intercept|Leverage in simple intercept regression",
      "eq": "h_i=frac(1;n)+frac((x_i−xbar)²;Sxx)",
      "vars": "n: số quan sát; xi: predictor tại điểm i; xbar: mean X; Sxx: tổng bình phương xi−xbar, phải dương. Chỉ hồi quy đơn có intercept.|n observations; xi predictor at observation i; xbar mean X; Sxx sum of squared predictor deviations, positive. Simple regression with an intercept only.",
      "example": "X=0,1,2,3,4: n5,mean2,Sxx10. Điểm X4 có leverage0,6.|X=0,1,2,3,4: n5,mean2,Sxx10. X4 has leverage0.6.",
      "trap": "Hồi quy nhiều biến cần leverage từ toàn design matrix; không dùng riêng công thức một X.|Multiple regression needs leverage from the full design matrix, not this single-X formula.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-internal-residual",
      "name": "Internally studentized residual OLS|Internally studentized OLS residual",
      "eq": "r_i=frac(e_i;s×√(1−h_i))",
      "vars": "ei=yi−fitted yi; s: residual standard error của mô hình đầy đủ; hi: leverage, nhỏ hơn1. s>0; r không có đơn vị.|ei observed minus fitted Y; s full-model residual standard error; hi leverage below1. s>0; r is unitless.",
      "example": "ei6,s3,hi0,4 cho r≈2,5819889.|ei6,s3,hi0.4 give r≈2.5819889.",
      "trap": "Khác external studentization dùng deleted variance; không gán ngay t critical của external.|External studentization uses deleted variance; its t cutoff is not automatically applicable here.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-cook",
      "name": "Cook distance cho OLS|Cook distance for OLS",
      "eq": "D_i=frac(e_i²;P×s²)×frac(h_i;(1−h_i)²)",
      "vars": "P=k+1: tổng tham số gồm intercept; s²=SSE/(n−P) full model; ei residual; hi leverage. n>P,s>0,hi<1,design full rank.|P=k+1 parameters including intercept; s²=SSE/(n−P) from full model; ei residual; hi leverage. n>P,s>0,hi<1,full-rank design.",
      "example": "P3,ei6,s3,hi0,4 cho D≈1,4814815.|P3,ei6,s3,hi0.4 give D≈1.4814815.",
      "trap": "Screening lớn cần sensitivity, không tự xóa điểm. Đây là OLS Cook, không phải logistic Cook.|A large screening value calls for sensitivity, not deletion. This is OLS Cook, not logistic Cook.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-probability",
      "name": "Xác suất từ linear predictor logistic|Probability from the logistic linear predictor",
      "eq": "p=frac(1;1+e^{−z})",
      "vars": "p: conditional probability event Y1; e: cơ số log tự nhiên; z=b0+b1X1+…: linear predictor, đồng thời là log odds mô hình. Coefficients và features cùng coding.|p conditional event probability Y1; e natural-log base; z=b0+b1X1+… the linear predictor and model log odds. Coefficients/features use matching coding.",
      "example": "z0 cho p0,5; z=ln0,25 cho p0,2.|z0 gives p0.5; z=ln0.25 gives p0.2.",
      "trap": "Không coi z là probability hoặc fit OLS trên logit các nhãn0/1.|Do not treat z as a probability or fit OLS to logits of0/1 labels.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-odds",
      "name": "Odds từ probability|Odds from probability",
      "eq": "O=frac(p;1−p)",
      "vars": "p: probability từ0 đến1 không gồm hai biên; O: event odds so với non-event. Hai đại lượng cùng nói một event/horizon.|p probability strictly between0 and1; O event-to-non-event odds. Both refer to the same event/horizon.",
      "example": "p20% tương ứng O0,25; odds1 tương ứng p50%.|p20% implies O0.25; odds1 implies p50%.",
      "trap": "Odds0,25 không phải probability25%.|Odds0.25 do not mean probability25%.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-odds-ratio",
      "name": "Odds ratio cho thay đổi feature|Odds ratio for a feature change",
      "eq": "OR=e^{b×ΔX}",
      "vars": "b: logistic slope của X; ΔX: thay đổi X theo đơn vị đã fit. Giữ biến khác cố định; công thức không có interaction với X, hoặc b đã là slope có điều kiện.|b logistic slope for X; ΔX change in fitted units. Other features held fixed; no X interaction, or b already denotes the conditional slope.",
      "example": "b=ln2,ΔX1 cho OR2; đây là nhân odds.|b=ln2,ΔX1 give OR2, multiplying odds.",
      "trap": "Không nhân trực tiếp probability với OR, cũng không tự kết luận causal.|Do not multiply probability directly by OR or infer causality.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-updated-probability",
      "name": "Probability sau odds ratio|Probability after an odds ratio",
      "eq": "p_1=frac(OR×p_0;1−p_0+OR×p_0)",
      "vars": "p0: baseline probability; OR>0: odds multiplier cho thay đổi được mô hình hóa; p1: probability mới. Cùng mô hình và biến khác cố định.|p0 baseline probability; OR>0 modeled odds multiplier; p1 updated probability. Same model and other features fixed.",
      "example": "p0=0,2,OR2 cho p1=1/3; p0=0,8 cho p1=8/9.|p0=0.2,OR2 give p1=1/3; p0=0.8 give p1=8/9.",
      "trap": "Cùng OR có probability change khác nhau theo baseline.|The same OR has different probability changes at different baselines.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    },
    {
      "id": "l2log-threshold",
      "name": "Ngưỡng theo binary loss đơn giản|Threshold under the simple binary loss table",
      "eq": "p_critical=frac(C_FP;C_FP+C_FN)",
      "vars": "CFP>0: loss flag nhầm non-event; CFN>0: loss bỏ sót event. Correct decisions loss0; p calibrated; không capacity constraint. Flag nếu p lớn hơn ngưỡng, hòa thì indifferent trong mô hình này.|CFP>0 false-positive loss; CFN>0 false-negative loss. Correct decisions cost0; calibrated p; no capacity constraint. Flag above the threshold; equality implies indifference in this model.",
      "example": "CFP2,CFN18 cho ngưỡng0,1. Tại p0,15: flag loss1,7; no-flag loss2,7.|CFP2,CFN18 give threshold0.1. At p0.15: flag loss1.7; no-flag loss2.7.",
      "trap": "Nếu có thêm cost cho true positive, exposure khác hoặc capacity, tính lại toàn loss table.|With true-positive costs, heterogeneous exposure or capacity limits, recompute the full loss table.",
      "c": "quantitative",
      "u": "l2-influence-logistic-decisions"
    }
  ],
  "questions": [
    {
      "id": "l2log-q01",
      "question": "Event p0,2. Odds?|Event p0.2. Odds?",
      "options": [
        "0,25|0.25",
        "0,2|0.2",
        "4|4"
      ],
      "correct": 0,
      "explanation": "Chia probability cho1 trừ probability.|Divide probability by one minus probability.",
      "type": "numerical"
    },
    {
      "id": "l2log-q02",
      "question": "Logistic linear predictor z0. Probability?|Logistic linear predictor z0. Probability?",
      "options": [
        "0|0",
        "0,5|0.5",
        "1|1"
      ],
      "correct": 1,
      "explanation": "Inverse logistic tại0 bằng0,5.|Inverse logistic at0 equals0.5.",
      "type": "numerical"
    },
    {
      "id": "l2log-q03",
      "question": "Baseline p0,2; OR2. Probability mới dạng thập phân?|Baseline p0.2; OR2. Updated probability as a decimal?",
      "options": [
        "0,4|0.4",
        "0,5|0.5",
        "0,3333333333|0.3333333333"
      ],
      "correct": 2,
      "explanation": "Odds0,25→0,5; đổi lại probability một phần ba.|Odds0.25→0.5; convert to probability one-third.",
      "type": "numerical"
    },
    {
      "id": "l2log-q04",
      "question": "Hồi quy đơn intercept: n5,meanX2,Sxx10,xi4. Leverage?|Simple intercept regression:n5,meanX2,Sxx10,xi4. Leverage?",
      "options": [
        "0,6|0.6",
        "0,4|0.4",
        "0,2|0.2"
      ],
      "correct": 0,
      "explanation": "Thành phần intercept0,2 cộng4/10.|Intercept term0.2 plus4/10.",
      "type": "numerical"
    },
    {
      "id": "l2log-q05",
      "question": "OLS ei6,s3,hi0,4: internal residual?|OLS ei6,s3,hi0.4: internal residual?",
      "options": [
        "2|2",
        "2,5819888975|2.5819888975",
        "3,3333333333|3.3333333333"
      ],
      "correct": 1,
      "explanation": "Điều chỉnh residual scale theo căn1−h.|Adjust residual scale by the square root of1−h.",
      "type": "numerical"
    },
    {
      "id": "l2log-q06",
      "question": "OLS P3,ei6,s3,hi0,4: Cook distance?|OLS P3,ei6,s3,hi0.4: Cook distance?",
      "options": [
        "0,5333333333|0.5333333333",
        "0,1481481481|0.1481481481",
        "1,4814814815|1.4814814815"
      ],
      "correct": 2,
      "explanation": "Kết hợp squared residual theo variance và leverage factor.|Combine squared residual relative to variance with the leverage factor.",
      "type": "numerical"
    },
    {
      "id": "l2log-q07",
      "question": "CFP2,CFN18,correct0,calibrated p,no capacity constraint: threshold?|CFP2,CFN18,correct0,calibrated p,no capacity constraint: threshold?",
      "options": [
        "0,1|0.1",
        "0,5|0.5",
        "0,9|0.9"
      ],
      "correct": 0,
      "explanation": "Ngưỡng bằng false-positive cost chia tổng hai error costs.|Threshold equals false-positive cost divided by the sum of both error costs.",
      "type": "numerical"
    },
    {
      "id": "l2log-q08",
      "question": "Test28 FP,8 FN; CFP2,CFN18,correct0: total loss?|Test28 FP,8 FN; CFP2,CFN18,correct0: total loss?",
      "options": [
        "360|360",
        "200|200",
        "160|160"
      ],
      "correct": 1,
      "explanation": "56 cộng144;160 là phần tiết kiệm so baseline360.|56 plus144;160 is savings versus baseline360.",
      "type": "numerical"
    },
    {
      "id": "l2log-q09",
      "question": "Logistic slope ln2 cho X không interaction nghĩa là gì?|What does a logistic slope ln2 for X without interactions mean?",
      "options": [
        "Probability tăng2 điểm cho mỗi đơn vị X|Probability rises2 points per X unit",
        "Probability nhân2 cho mọi baseline|Probability doubles at every baseline",
        "Odds nhân2 mỗi đơn vị X, giữ biến khác cố định|Odds double per X unit, holding other features fixed"
      ],
      "correct": 2,
      "explanation": "Log odds tuyến tính, probability thay đổi theo baseline.|Log odds are linear; probability effects depend on baseline.",
      "type": "application"
    },
    {
      "id": "l2log-q10",
      "question": "Một firm dữ liệu đúng, Cook cao. Kế hoạch có căn cứ?|One firm has valid source data and high Cook. Supported plan?",
      "options": [
        "Giữ baseline và báo sensitivity, kiểm universe/mechanism|Keep a baseline and report sensitivity, checking universe/mechanism",
        "Loại ngay vì mọi Cook cao là lỗi dữ liệu|Delete immediately because high Cook always means bad data",
        "Giữ và bỏ qua sensitivity vì source đúng|Retain and skip sensitivity because the source is correct"
      ],
      "correct": 0,
      "explanation": "High influence yêu cầu điều tra, không tự là lỗi hoặc lệnh xóa.|High influence requires investigation, not an automatic error diagnosis or deletion.",
      "type": "application"
    },
    {
      "id": "l2log-q11",
      "question": "Accuracy baseline98%, candidate96,4%; loss360 và200. Kết luận có cơ sở?|Baseline/candidate accuracy98%/96.4%; losses360/200. Supported conclusion?",
      "options": [
        "Baseline tốt hơn chắc chắn vì accuracy cao|Baseline is certainly better because accuracy is higher",
        "Candidate giảm loss trên test/cost table này; còn cần uncertainty và validation|Candidate reduces loss on this test/cost table; uncertainty and validation remain",
        "Candidate bảo đảm giảm loss160 ở mọi kỳ tương lai|Candidate guarantees160 lower loss in every future period"
      ],
      "correct": 1,
      "explanation": "Accuracy khác economic loss; một test chưa bảo đảm tương lai.|Accuracy differs from economic loss; one test does not guarantee future results.",
      "type": "application"
    },
    {
      "id": "l2log-q12",
      "question": "Features tách hoàn toàn event trong training, unpenalized logistic coefficients rất lớn. Cần làm gì?|Features perfectly separate training events and unpenalized logistic coefficients grow very large. Next step?",
      "options": [
        "Coi xác suất0/1 là chắc chắn và triển khai|Treat0/1 probabilities as certainty and deploy",
        "Fit OLS trên logit nhãn0/1 để ổn định|Fit OLS to logits of0/1 labels for stability",
        "Kiểm separation/leakage/convergence và validate regularization nếu dùng|Check separation/leakage/convergence and validate regularization if used"
      ],
      "correct": 2,
      "explanation": "Separation không chứng minh certainty; logit nhãn biên không hữu hạn.|Separation does not establish certainty; boundary-label logits are not finite.",
      "type": "application"
    }
  ],
  "refs": [
    [
      "CFA · 2026 extensions background; not2027 scope verification",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/extensions-multiple-regression"
    ],
    [
      "statsmodels · OLS influence and internal/external residual definitions",
      "https://www.statsmodels.org/stable/generated/statsmodels.stats.outliers_influence.OLSInfluence.html"
    ],
    [
      "statsmodels · Logistic probability function",
      "https://www.statsmodels.org/stable/generated/statsmodels.discrete.discrete_model.Logit.cdf.html"
    ],
    [
      "scikit-learn · Decision threshold and separate validation",
      "https://scikit-learn.org/stable/modules/classification_threshold.html"
    ],
    [
      "Penn State STAT501 · Influence and Cook formula; indexed primary notes",
      "https://online.stat.psu.edu/stat501/Lesson11"
    ],
    [
      "Penn State STAT501 · Logistic estimation; indexed primary notes",
      "https://online.stat.psu.edu/stat501/Lesson13"
    ]
  ]
};
const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2log-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết memo: giữ điểm nào, xác suất nào, hành động nào và cần kiểm tra gì trước dùng?|Write a memo: observations retained, event probability, action and checks before use?',answer:D.cases[3].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Học sau bài hồi quy: influence OLS, logistic, odds và quyết định theo chi phí. Bài gốc đang phát triển; LOS2027 còn chờ đối chiếu.|Study after regression: OLS influence, logistic probability, odds and cost-based decisions. Original development teaching;2027 outcome mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_LOGISTIC={data:D,attachFormulas};})();
