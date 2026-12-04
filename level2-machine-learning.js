/* Original LevelII development;official2027 mapping pending. */
(function(){'use strict';if(window.CFA_LEVEL2_ML)return;const D={
  "id": "l2-machine-learning-evaluation",
  "level": "II",
  "batch": 107,
  "scopeStatus": "2027-official-outcome-mapping-pending",
  "title": "Level II · Machine learning: lựa chọn và kiểm định mô hình|Level II · Machine learning: selection and validation",
  "sections": [
    {
      "id": "l2ml-s1",
      "title": "Bắt đầu từ câu hỏi và nhãn dữ liệu|Start with a decision and a label",
      "text": "Dự báo lợi suất liên tục là regression; dự báo có default trong12 tháng là classification; nhóm doanh nghiệp theo đặc điểm khi chưa có nhãn là unsupervised learning. Supervised learning cần features X và target y ở các quan sát training, nhưng nhãn phải được xác định đúng horizon và chỉ dùng khi đã biết. Một công ty chưa theo dõi đủ12 tháng chưa tự có nhãn không-default. Feature là thông tin dùng để dự báo, không phải mọi cột có trong file. Model học association theo dữ liệu, không tự suy ra tác động causal. Bài phát triển LevelII này học sau hồi quy/logistic/time series; nguồn2026 là nền tảng, phạm vi LOS2027 chưa được đối chiếu đầy đủ.|Forecasting a continuous return is regression; predicting12-month default is classification; grouping firms without target labels is unsupervised learning. Supervised learning requires training features X and targets y, with labels defined over the right horizon and used only once known. A firm without a full12-month follow-up is not automatically a known non-default. Features are prediction-time information, not every column in a file. Learning associations does not establish causal effects. This LevelII development lesson follows regression/logistic/time series;2026 sources are background, without complete2027 outcome verification."
    },
    {
      "id": "l2ml-s2",
      "title": "Bản đồ lựa chọn thuật toán|An algorithm-selection map",
      "text": "Penalized regression là benchmark có cấu trúc và thường dễ diễn giải; ridge dùng L2, lasso dùng L1 và có thể tạo coefficients bằng0. k-nearest neighbors dùng các quan sát gần trong feature space nên nhạy với scaling, distance và số chiều. SVM xây decision boundary có margin, kernel cho phép quan hệ phi tuyến nhưng cần tuning. Tree chia không gian thành các vùng; sâu quá có thể nhớ noise. Random forest kết hợp nhiều randomized trees, còn boosting xây ensemble tuần tự để cải thiện loss theo quy tắc riêng. Neural/deep models có thể học cấu trúc phức tạp nhưng cần dữ liệu, regularization và kiểm định phù hợp. Không có thuật toán thắng mọi bài toán; chọn candidates theo target, dữ liệu, chi phí và khả năng giải thích rồi so ngoài mẫu.|Penalized regression is a structured, often interpretable benchmark; ridge uses L2 and lasso L1, which can produce zero coefficients. Nearest neighbors use nearby feature-space observations and are sensitive to scaling, distance and dimension. SVM constructs a margin-based boundary, with kernels allowing nonlinear relationships but requiring tuning. Trees partition feature space; excessive depth can memorize noise. Random forests combine randomized trees, while boosting builds an ensemble sequentially to improve a specified loss. Neural/deep models can capture complex structure but need suitable data, regularization and validation. No algorithm wins every problem; choose candidates based on target, data, cost and explanation needs, then compare out of sample."
    },
    {
      "id": "l2ml-s3",
      "title": "Train, validation và test có vai trò khác nhau|Training, validation and testing have different jobs",
      "text": "Parameters như coefficients được fit từ training; hyperparameters như tree depth, số neighbors hoặc penalty được chọn qua validation hoặc cross-validation chỉ trong development. Test cuối được để riêng để đánh giá pipeline đã khóa. Với dữ liệu theo thời gian, dùng chronology và ngày có thông tin thực; khi labels có horizon chồng lấn, chỉ cho training dùng nhãn đã hoàn tất/đã biết tại origin và xét gap phù hợp. Một gap cố định theo hàng không tự giải quyết mọi label overlap hoặc publication delay. Nếu mục tiêu là dự báo doanh nghiệp hoàn toàn mới, còn cần xem holdout theo doanh nghiệp; nếu mục tiêu là tương lai của cùng nhóm firms, chronological design là câu hỏi khác. Không gọi test là độc lập sau khi đã liên tục chọn model theo test đó.|Parameters such as coefficients are fitted on training data; hyperparameters such as depth, neighbor count or penalties are selected through validation or cross-validation within development. The final test evaluates a frozen pipeline. Time-indexed data need chronology and actual information dates; with overlapping label horizons, training labels must be complete/available at the origin and gaps must suit the design. A fixed row gap does not automatically solve all overlaps or publication delays. Generalizing to entirely new firms may also require firm holdouts; forecasting later observations of existing firms is a different task. A test repeatedly used to select models is no longer independent."
    },
    {
      "id": "l2ml-s4",
      "title": "Leakage có thể xuất hiện trước khi fit model|Leakage can occur before model fitting",
      "text": "Chuẩn hóa, imputation, feature selection và PCA đều có thể học thông tin từ dữ liệu. Fit các bước này trên training của từng fold, sau đó áp cùng phép biến đổi đã học cho validation/test. Không chọn features bằng toàn bộ nhãn rồi mới chia mẫu. Với feature training10,20,30, mean20 và population standard deviation khoảng8,16497; validation40 được transform thành khoảng2,44949. Nếu đưa40 vào phép fit scaler, mean đổi25 và độ lệch chuẩn đổi; đó là một pipeline khác có thông tin holdout. Pipeline giúp kiểm soát phạm vi fit nhưng không tự phát hiện cột chứa dữ liệu tương lai, nhãn công bố muộn hoặc sample survivorship. Cần audit từng timestamp và nguồn.|Standardization, imputation, feature selection and PCA can learn information from data. Fit them on each fold’s training partition and apply the learned transformation to validation/test. Do not select features using all labels before splitting. Training values10,20,30 have mean20 and population standard deviation about8.16497; validation40 transforms to about2.44949. Including40 in scaler fitting changes the mean to25 and changes its standard deviation, creating a different holdout-informed pipeline. Pipelines help control fitting boundaries but do not detect every future-information feature, delayed label or survivorship problem. Audit timestamps and sources."
    },
    {
      "id": "l2ml-s5",
      "title": "Overfitting và regularization|Overfitting and regularization",
      "text": "Overfitting là học đặc điểm mẫu training không chuyển tốt sang dữ liệu mới. Model A train MSE0,01/validation0,18, model B0,06/0,08 gợi ý B tốt hơn trên validation theo MSE dù A fit training đẹp hơn. Một split chưa xác định chắc nguyên nhân: có thể noise, shift hoặc dữ liệu khác chất lượng. Regularization cân bằng loss và complexity; penalty mạnh quá có thể underfit. Tăng dữ liệu hữu ích khác việc thêm nhiều hàng tương quan hoặc nhiều features. Penalty phải được chọn trong development; normalization của loss thay đổi ý nghĩa giá trị lambda giữa cách triển khai. Tree depth, pruning, early stopping và kiểm feature là các biện pháp có điều kiện, không bảo đảm generalization.|Overfitting learns training-sample features that transfer poorly to new data. Model A train MSE0.01/validation0.18 versus B0.06/0.08 favors B on validation MSE despite A’s better training fit. One split does not identify the cause with certainty: noise, shift or data quality may contribute. Regularization balances loss and complexity; excessive penalty can underfit. More informative data differs from more correlated rows or more features. Select penalties within development; changing loss normalization changes what a numerical lambda means across implementations. Depth limits, pruning, early stopping and feature checks are conditional tools, not generalization guarantees."
    },
    {
      "id": "l2ml-s6",
      "title": "Đọc confusion matrix theo mục tiêu quyết định|Read the confusion matrix for the decision",
      "text": "Với positive class là default, TP là default được flag đúng, FP là non-default bị flag, FN là default bỏ sót, TN là non-default không flag. Accuracy có thể che lỗi khi event hiếm. Precision trả lời trong nhóm flag có bao nhiêu default; recall hỏi bắt được bao nhiêu trong toàn bộ defaults. F1 là harmonic mean precision/recall, bỏ qua TN và không tự tối ưu chi phí đầu tư. Balanced accuracy trung bình recall của hai classes, khác accuracy thông thường. Khi không có predicted positives, precision có denominator0; cần quy ước rõ, không âm thầm hiểu là không có rủi ro. Chọn metric và threshold trước xem test, dựa trên loss và capacity thực tế.|With default as the positive class, TP is a correctly flagged default, FP a flagged non-default, FN a missed default and TN an unflagged non-default. Accuracy can conceal errors with rare events. Precision asks how many flagged cases are actual defaults; recall asks how many actual defaults are detected. F1 is their harmonic mean, ignores TN and does not automatically optimize investment costs. Balanced accuracy averages recall for both classes and differs from ordinary accuracy. Precision is undefined without predicted positives unless a convention is specified; do not silently interpret this as no risk. Choose metrics/thresholds before inspecting the test, guided by losses and capacity."
    },
    {
      "id": "l2ml-s7",
      "title": "Đánh giá xác suất khác đánh giá nhãn|Probability evaluation differs from label evaluation",
      "text": "Hai model có thể dự báo cùng nhãn tại threshold0,5 nhưng cho probabilities rất khác nhau. Binary positive-class Brier ở bài này là trung bình squared probability errors, nằm trong0 đến1; một quy ước multiclass khác có thể khác scaling. Brier thấp hơn trên cùng mẫu cho probabilistic loss thấp hơn, không riêng lẻ chứng minh calibration tốt hơn vì còn resolution và uncertainty. Calibration cần kiểm predicted probabilities với event rates qua đủ dữ liệu/nhóm, thường kèm uncertainty. ROC/PR curves đánh giá ranking ở nhiều thresholds, không trực tiếp cho position sizing, calibration hay net return. Dùng probabilities để tính expected loss chỉ có ý nghĩa khi population/horizon/cost assumptions phù hợp.|Two models may predict identical labels at threshold0.5 while assigning different probabilities. This lesson uses binary positive-class Brier: mean squared probability error on a0–1 scale; other multiclass conventions may use different scaling. Lower Brier on one sample means lower probability loss, not proof of better calibration alone, because resolution and uncertainty also matter. Calibration requires comparing predictions with event rates over enough observations/groups, with uncertainty. ROC/PR curves assess ranking across thresholds, not position sizing, calibration or net returns directly. Probability-based expected loss needs matching population, horizon and cost assumptions."
    },
    {
      "id": "l2ml-s8",
      "title": "Unsupervised learning không tự tạo tín hiệu đầu tư|Unsupervised learning does not create an investment signal",
      "text": "PCA tìm các hướng giải thích variation trong features, không dùng target để tối ưu forecast và không chứng minh quan hệ kinh tế. Scale các cột đúng mục đích; fit PCA trong training để tránh holdout leakage. K-means nhóm điểm theo distance với các giả định hình học nhất định; tên cluster không phải credit rating hoặc expected return. Cần kiểm độ ổn định clusters, sensitivity theo số nhóm và scaling. Deep learning không đồng nghĩa unsupervised: neural networks có thể dùng supervised targets hoặc các mục tiêu khác. Trong báo cáo, ghi rõ unsupervised output dùng để giảm chiều, phân khúc hay phát hiện bất thường, rồi kiểm tác dụng ngoài mẫu cho quyết định cuối.|PCA finds directions explaining feature variation; it does not use the target to optimize forecasts or establish an economic relationship. Scale columns for the intended meaning and fit PCA within training to prevent holdout leakage. K-means groups observations by distance under particular geometric assumptions; cluster labels are not credit ratings or expected returns. Check stability and sensitivity to cluster count/scaling. Deep learning is not synonymous with unsupervised learning: networks can learn supervised targets or other objectives. State whether unsupervised outputs reduce dimension, segment observations or detect anomalies, then evaluate their downstream out-of-sample decision value."
    },
    {
      "id": "l2ml-s9",
      "title": "Memo chọn model và điều kiện dừng|Model-selection memo and stop conditions",
      "text": "Một model có metric tốt hơn chỉ là candidate. Ghi baseline, target/horizon, ngày dữ liệu, preprocessing, tập hyperparameters đã thử, design validation và test còn nguyên. So metric cùng mẫu và nhãn; thêm chi phí dữ liệu, turnover, execution và interpretability phù hợp use case. Feature importance không tự có nghĩa causal; predictors tương quan có thể làm attribution thiếu ổn định. Ghi nhóm nào model thất bại, cách giám sát drift, owner và khi nào fallback. Nếu dùng lại final test để sửa model, cần test mới hoặc ghi rõ bằng chứng đã bị dùng trong development. Bài này là nền tảng evaluation; các thuật toán sẽ được đào sâu tiếp, không coi phần giới thiệu là đã hoàn tất toàn bộ ML hay LOS năm thi.|A better metric makes a model a candidate. Document the baseline, target/horizon, data dates, preprocessing, hyperparameters tried, validation design and untouched test. Compare metrics on matching samples/labels and include data cost, turnover, execution and explanation needs. Feature importance is not causality; correlated predictors can destabilize attribution. Record failure groups, drift monitoring, ownership and fallback triggers. Reusing the final test to modify a model needs a new test or an explicit acknowledgment that it entered development. This is an evaluation-foundations lesson; algorithm mechanics require further depth rather than treating this introduction as complete ML or exam-year coverage."
    }
  ],
  "formulas": [
    {
      "id": "l2ml-accuracy",
      "name": "Accuracy nhãn binary|Binary-label accuracy",
      "eq": "Accuracy=frac(TP+TN;N)",
      "vars": "N=TP+FP+FN+TN>0;positive=default trong case. TP/TN đúng;FP/FN sai.|N=TP+FP+FN+TN>0;positive=default in the case. TP/TN correct;FP/FN errors.",
      "example": "TP12,FP8,FN18,TN162,N200 cho0,87.|TP12,FP8,FN18,TN162,N200 give0.87.",
      "trap": "Không đo chất lượng probability hay economic loss.|Not a measure of probability quality or economic loss.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-precision",
      "name": "Precision của nhóm flag|Precision among flagged observations",
      "eq": "Precision=frac(TP;TP+FP)",
      "vars": "TP:default flag đúng;FP:non-default bị flag. TP+FP>0.|TP correctly flagged defaults;FP flagged non-defaults. TP+FP>0.",
      "example": "12/(12+8)=0,6.|12/(12+8)=0.6.",
      "trap": "Không predicted positives thì ratio không xác định, cần quy ước rõ.|Without predicted positives,the ratio is undefined and needs an explicit convention.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-recall",
      "name": "Recall của events|Event recall",
      "eq": "Recall=frac(TP;TP+FN)",
      "vars": "FN:default bỏ sót; TP+FN>0; cùng event/horizon.|FN missed defaults;TP+FN>0;matching event/horizon.",
      "example": "12/(12+18)=0,4.|12/(12+18)=0.4.",
      "trap": "Recall cao có thể đi cùng nhiều false positives.|High recall can coexist with many false positives.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-f1",
      "name": "F1 từ confusion counts|F1 from confusion counts",
      "eq": "F1=frac(2×TP;2×TP+FP+FN)",
      "vars": "TP,FP,FN như trên;denominator>0. Đây là F1 cho positive class.|TP,FP,FN as above;positive denominator. This is positive-class F1.",
      "example": "24/(24+8+18)=0,48.|24/(24+8+18)=0.48.",
      "trap": "Bỏ qua TN và không tự gán đúng cost của FP/FN.|It ignores TN and does not automatically assign the right FP/FN costs.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-balanced",
      "name": "Balanced accuracy binary|Binary balanced accuracy",
      "eq": "BalancedAccuracy=frac(frac(TP;TP+FN)+frac(TN;TN+FP);2)",
      "vars": "Hai class đều có observations;term đầu là sensitivity,term sau specificity.|Both classes have observations;first term sensitivity,second specificity.",
      "example": "(0,4+162/170)/2≈0,6764706.|(0.4+162/170)/2≈0.6764706.",
      "trap": "Khác accuracy0,87 khi class frequencies không cân bằng.|Different from accuracy0.87 with imbalanced class frequencies.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-brier",
      "name": "Binary positive-class Brier|Binary positive-class Brier",
      "eq": "Brier=frac((p_1−y_1)²+…+(p_N−y_N)²;N)",
      "vars": "pi:probability event positive;yi:0/1;N>0 matching labels,dates,horizon. Quy ước binary0–1.|pi positive-event probability;yi0/1;N>0 matching labels,dates,horizon. Binary0–1 convention.",
      "example": "y0,0,1,1 và p0,1;0,4;0,6;0,9 cho0,085.|y0,0,1,1 and p0.1;0.4;0.6;0.9 give0.085.",
      "trap": "Score tốt hơn không tự chứng minh calibration riêng lẻ tốt hơn.|A better score does not by itself prove better calibration.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-ridge",
      "name": "MSE cộng L2 penalty minh họa|Illustrative MSE plus L2 objective",
      "eq": "J=MSE+λ×(β_1²+…+β_k²)",
      "vars": "MSE:average squared training errors;λ≥0;k slopes β;intercept không penalize theo quy ước bài. Coefficients trên scale đã chọn.|MSE average squared training errors;λ≥0;k slopes β;intercept unpenalized by this lesson convention. Coefficients use the chosen scale.",
      "example": "MSE0,04,λ0,1,β0,5 và−0,25: J0,07125.|MSE0.04,λ0.1,β0.5 and−0.25 give J0.07125.",
      "trap": "Đây là quy ước loss của bài, không đồng nhất numericalλ với mọi library/SSE normalization.|This lesson convention does not equate numericalλ across libraries/SSE normalizations.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-cost",
      "name": "Loss từ các lỗi phân loại|Loss from classification errors",
      "eq": "Loss=C_FP×FP+C_FN×FN",
      "vars": "CFP,CFN:cost mỗi error đã cho;correct predictions cost0,không thêm operational cost trong case.|CFP,CFN supplied per-error costs;correct predictions cost0,no extra operating cost in the case.",
      "example": "CFP2,CFN10,FP8,FN18 cho196 loss units.|CFP2,CFN10,FP8,FN18 give196 loss units.",
      "trap": "Không gọi loss units là tiền lãi đầu tư;cost khác theo exposure cần tổng riêng từng case.|Loss units are not investment returns;exposure-dependent costs need observation-level sums.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-standardize",
      "name": "Standardize bằng training statistics|Standardize with training statistics",
      "eq": "z=frac(x−μ_train;s_train)",
      "vars": "x:feature cần transform;μtrain,s_train:mean và positive scale fit trên training. Case dùng population SD,ddof0.|x feature to transform;μtrain,s_train mean and positive scale fitted on training. The case uses population SD,ddof0.",
      "example": "Train10,20,30:mean20,SD√(200/3);validation40 cho z√6≈2,4494897.|Train10,20,30:mean20,SD√(200/3);validation40 gives z√6≈2.4494897.",
      "trap": "Transform holdout bằng scaler training,không refit scaler trên holdout.|Transform holdouts using the training scaler;do not refit it on holdouts.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    }
  ],
  "cases": [
    {
      "id": "l2ml-case1",
      "title": "Scaler trông vô hại nhưng dùng tương lai|A harmless-looking scaler uses the future",
      "facts": "Feature training10,20,30;validation40 cùng đơn vị. A fit scaler trên cả bốn giá trị để thống nhất scale;B fit chỉ training rồi transform40;C bỏ scaling vì tree hiện tại ít cần. Team có thể đổi sang kNN/ridge trong tuning. Chọn pipeline và tính transform theo population SD.|Training feature10,20,30;validation40 in the same units. A fits a scaler on all four values for consistency;B fits only training then transforms40;C skips scaling because the current tree needs it less. The team may tune kNN/ridge too. Choose a pipeline and compute the population-SD transform.",
      "answer": "B có mean20,variance200/3,SD≈8,16497 và z≈2,44949. A có mean25,SD≈11,18034,z≈1,34164 nhưng đã dùng holdout khi fit. C có thể hợp lý với model không cần scale nếu đánh giá đúng;không phải biện pháp sửa toàn bộ leakage. Mỗi fold phải fit transformations trong train;tuỳ model có pipeline riêng và cùng dates khi so. Không đổi sang scale toàn mẫu sau khi đã chọn model.|B has mean20,variance200/3,SD≈8.16497,z≈2.44949. A yields mean25,SD≈11.18034,z≈1.34164 but used holdout data in fitting. C can suit a model that does not need scaling under valid evaluation;it does not repair all leakage. Fit transformations within each fold’s training partition,use model-appropriate pipelines and compare matching dates. Do not switch to full-sample scaling after model selection."
    },
    {
      "id": "l2ml-case2",
      "title": "Model phức tạp hay baseline regularized?|Complex model or regularized baseline?",
      "facts": "Cùng target/scale và validation dates:deep tree A train MSE0,01/validation0,18;regularized B0,06/0,08. Test cuối chưa mở. Candidate penalty minh họa có MSE0,04,λ0,1 và slopes0,5;−0,25. A chọn tree vì train tốt nhất;B giữ regularized model làm candidate;C thử thêm hyperparameters trong development. Hãy tính objective và lập kế hoạch.|Same target/scale and validation dates:deep tree A train MSE0.01/validation0.18;regularized B0.06/0.08. Final test unopened. An illustrative penalty candidate has MSE0.04,λ0.1 and slopes0.5;−0.25. A selects the tree for best training fit;B retains the regularized model as a candidate;C searches more development hyperparameters. Compute the objective and plan.",
      "answer": "J0,07125 dưới quy ước MSE+λsum squared slopes,không penalize intercept. B tốt hơn trên validationMSE đã cho nhưng chưa có final-test winner. A train tốt không đủ;C hợp lý nếu search budget và validation design đã quy định,có nguy cơ overfit validation khi thử quá nhiều. Chốt pipeline/threshold/metric rồi đánh giá một lần trên test chưa dùng. Không coi objective0,07125 là forecast MSE hoặc probability default;đừng so loss normalization khác nhau.|J0.07125 under MSE+λsum of squared slopes with unpenalized intercept. B has better supplied validation MSE but no final-test winner yet. A’s training fit is insufficient;C can be appropriate with a defined search budget/design but extensive search can overfit validation. Freeze pipeline/threshold/metrics and evaluate on untouched test data. Objective0.07125 is neither forecast MSE nor default probability;do not compare differently normalized losses."
    },
    {
      "id": "l2ml-case3",
      "title": "Bộ cảnh báo default cần metric nào?|Which metric should a default alert use?",
      "facts": "Untouched test200 firms:TP12,FP8,FN18,TN162,positive=default. Loss CFP2,CFN10,correct0. So baseline không flag ai. Tính accuracy,precision,recall,F1,balanced accuracy và cost. Có đủ bằng chứng triển khai rộng chưa?|Untouched test200 firms:TP12,FP8,FN18,TN162,positive=default. Costs CFP2,CFN10,correct0. Compare a never-flag baseline. Compute accuracy,precision,recall,F1,balanced accuracy and cost. Is broad deployment established?",
      "answer": "Accuracy0,87;precision0,6;recall0,4;F1=0,48;balanced≈0,6764706;loss196. Baseline accuracy0,85,recall0,loss300,precision undefined. Candidate giảm104 loss units trên test/cost table này nhưng bỏ sót18/30 defaults. Xét uncertainty,event count,subgroups,capacity và calibration trước pilot;không điều chỉnh threshold trên test rồi vẫn gọi test độc lập. Một metric không thay thế mục tiêu/constraints;loss không gồm mọi chi phí thật.|Accuracy0.87;precision0.6;recall0.4;F1=0.48;balanced≈0.6764706;loss196. Baseline accuracy0.85,recall0,loss300,precision undefined. Candidate saves104 loss units on this test/cost table but misses18/30 defaults. Check uncertainty,event count,subgroups,capacity and calibration before a pilot;retuning on this test forfeits independence. No single metric replaces objectives/constraints;this loss excludes other real costs."
    },
    {
      "id": "l2ml-case4",
      "title": "Cùng nhãn đúng nhưng khác probability|Identical correct labels,different probabilities",
      "facts": "Bốn untouched test labels y=[0,0,1,1]. A dự báo[0,1;0,4;0,6;0,9],B[0,01;0,49;0,51;0,99]. Cùng threshold0,5. Tính accuracy và binary positive-class Brier. Analyst khẳng định Brier tốt hơn chứng minh model calibrated toàn population. Hãy phản biện và đề xuất bước tiếp.|Four untouched test labels y=[0,0,1,1]. A predicts[0.1,0.4,0.6,0.9],B[0.01,0.49,0.51,0.99]. Common threshold0.5. Compute accuracy and binary positive-class Brier. An analyst claims a better Brier proves population-wide calibration. Challenge and propose next steps.",
      "answer": "Cả hai accuracy1;BrierA0,085,B0,1201. A có probability loss thấp hơn trên bốn quan sát này;không chứng minh calibration population hoặc ranking tốt hơn. Cần thêm data,event-rate/calibration checks với uncertainty và loss theo decision. B có hai forecasts tự tin đúng nhưng hai forecasts sát0,5 kém hơn A;metric nhãn không thấy khác biệt này. Không fit calibration trên final test rồi chấm lại như chưa dùng nó.|Both have accuracy1;BrierA0.085,B0.1201. A has lower probability loss on these four observations,not proof of population calibration or better ranking. Obtain more data,event-rate/calibration checks with uncertainty and decision-aligned losses. B has two confident correct probabilities but two near0.5 forecasts that perform worse than A;label accuracy misses this difference. Do not fit calibration on the final test and rescore it as untouched."
    }
  ],
  "questions": [
    {
      "id": "l2ml-q01",
      "question": "TP12,FP8,FN18,TN162. Accuracy?|TP12,FP8,FN18,TN162. Accuracy?",
      "options": [
        "0,87|0.87",
        "0,6|0.6",
        "0,4|0.4"
      ],
      "correct": 0,
      "explanation": "174 đúng trên200.|174 correct out of200.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q02",
      "question": "Cùng matrix,precision?|Same matrix,precision?",
      "options": [
        "0,4|0.4",
        "0,6|0.6",
        "0,87|0.87"
      ],
      "correct": 1,
      "explanation": "12/20 flagged.|12/20 flagged.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q03",
      "question": "Cùng matrix,recall?|Same matrix,recall?",
      "options": [
        "0,6|0.6",
        "0,87|0.87",
        "0,4|0.4"
      ],
      "correct": 2,
      "explanation": "12/30 actual positives.|12/30 actual positives.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q04",
      "question": "Cùng matrix,F1?|Same matrix,F1?",
      "options": [
        "0,48|0.48",
        "0,5|0.5",
        "0,87|0.87"
      ],
      "correct": 0,
      "explanation": "24/(24+8+18).|24/(24+8+18).",
      "type": "numerical"
    },
    {
      "id": "l2ml-q05",
      "question": "Cùng matrix,binary balanced accuracy?|Same matrix,binary balanced accuracy?",
      "options": [
        "0,87|0.87",
        "0,6764705882|0.6764705882",
        "0,48|0.48"
      ],
      "correct": 1,
      "explanation": "Trung bình sensitivity0,4 và specificity162/170.|Average sensitivity0.4 and specificity162/170.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q06",
      "question": "FP8,FN18,CFP2,CFN10,correct0. Loss?|FP8,FN18,CFP2,CFN10,correct0. Loss?",
      "options": [
        "104|104",
        "300|300",
        "196|196"
      ],
      "correct": 2,
      "explanation": "16+180;104 là savings so baseline300.|16+180;104 is savings versus baseline300.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q07",
      "question": "y0,0,1,1;p0,1;0,4;0,6;0,9. Binary Brier?|y0,0,1,1;p0.1,0.4,0.6,0.9. Binary Brier?",
      "options": [
        "0,085|0.085",
        "0,34|0.34",
        "1|1"
      ],
      "correct": 0,
      "explanation": "(.01+.16+.16+.01)/4.|(.01+.16+.16+.01)/4.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q08",
      "question": "Cùng y;p0,01;0,49;0,51;0,99. Binary Brier?|Same y;p0.01,0.49,0.51,0.99. Binary Brier?",
      "options": [
        "0,085|0.085",
        "0,1201|0.1201",
        "0,4804|0.4804"
      ],
      "correct": 1,
      "explanation": "(.0001+.2401+.2401+.0001)/4.|(.0001+.2401+.2401+.0001)/4.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q09",
      "question": "J=MSE+λsum slopes²;MSE0,04,λ0,1,slopes0,5;−0,25. J?|J=MSE+λsum slopes²;MSE0.04,λ0.1,slopes0.5;−0.25. J?",
      "options": [
        "0,04|0.04",
        "0,115|0.115",
        "0,07125|0.07125"
      ],
      "correct": 2,
      "explanation": "0,04+0,1×0,3125.|0.04+0.1×0.3125.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q10",
      "question": "Train10,20,30;population SD;transform validation40. z?|Train10,20,30;population SD;transform validation40. z?",
      "options": [
        "2,4494897428|2.4494897428",
        "1,3416407865|1.3416407865",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Dùng mean20,SD√(200/3) từ train.|Use training mean20,SD√(200/3).",
      "type": "numerical"
    },
    {
      "id": "l2ml-q11",
      "question": "Cần PCA trước classifier. Thiết kế nào tránh holdout leakage?|Need PCA before a classifier. Which design avoids holdout leakage?",
      "options": [
        "Fit PCA toàn data vì không dùng y|Fit PCA on all data because it ignores y",
        "Fit scaling/PCA trong train mỗi fold,rồi transform validation|Fit scaling/PCA within each training fold,then transform validation",
        "Chọn component theo final-test scores lặp lại|Repeatedly choose components by final-test scores"
      ],
      "correct": 1,
      "explanation": "Unsupervised preprocessing vẫn học distribution của holdout nếu fit toàn mẫu.|Unsupervised preprocessing still learns holdout distribution when fitted on all data.",
      "type": "application"
    },
    {
      "id": "l2ml-q12",
      "question": "A train/validation MSE.01/.18;B.06/.08,matching data. Kết luận?|A train/validation MSE.01/.18;B.06/.08,matching data. Conclusion?",
      "options": [
        "A chắc generalize tốt vì train thấp|A certainly generalizes better because training loss is lower",
        "B chắc thắng mọi future period|B certainly wins every future period",
        "B tốt hơn trên validation này;cần untouched test và stability|B is better on this validation;untouched testing and stability remain"
      ],
      "correct": 2,
      "explanation": "Validation advantage chưa là future guarantee.|A validation advantage is not a future guarantee.",
      "type": "application"
    },
    {
      "id": "l2ml-q13",
      "question": "Brier thấp hơn trên bốn observations nghĩa là gì?|What does lower Brier on four observations mean?",
      "options": [
        "Probability loss thấp hơn trên sample này,chưa chứng minh population calibration|Lower probability loss on this sample,not proof of population calibration",
        "Causal model đúng|The causal model is correct",
        "Net investment return chắc cao hơn|Net investment return is certainly higher"
      ],
      "correct": 0,
      "explanation": "Brier kết hợp nhiều khía cạnh và sample nhỏ.|Brier combines multiple aspects and the sample is small.",
      "type": "application"
    },
    {
      "id": "l2ml-q14",
      "question": "Labels12 tháng,chronological split. Cần kiểm gì thêm?|12-month labels,chronological split. What else must be checked?",
      "options": [
        "Chỉ sort theo ngày là đủ mọi leakage|Sorting dates solves every leakage",
        "Ngày nhãn hoàn tất/available và overlapping horizons ở boundary|Label completion/availability dates and overlapping boundary horizons",
        "Cho train dùng nhãn tương lai để tăng sample|Use future training labels to enlarge the sample"
      ],
      "correct": 1,
      "explanation": "Một row có ngày trước validation nhưng label còn nhìn vào tương lai vẫn có thể leak.|An earlier-dated row can still leak when its label looks into the future.",
      "type": "application"
    }
  ],
  "refs": [
    [
      "CFA ·2026 ML background;not2027 scope verification",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/machine-learning"
    ],
    [
      "scikit-learn ·preprocessing and leakage",
      "https://scikit-learn.org/stable/common_pitfalls.html"
    ],
    [
      "scikit-learn ·metrics/Brier conventions and limits",
      "https://scikit-learn.org/stable/modules/model_evaluation.html"
    ],
    [
      "scikit-learn ·cross-validation and temporal designs",
      "https://scikit-learn.org/stable/modules/cross_validation.html"
    ],
    [
      "scikit-learn ·linear-model regularization conventions",
      "https://scikit-learn.org/stable/modules/linear_model.html"
    ]
  ]
};
const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2ml-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết kế hoạch chọn model: target,ngày dữ liệu,pipeline,validation,metric và test độc lập.|Write a model-selection plan:target,data dates,pipeline,validation,metric and independent test.',answer:D.cases[3].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Machine learning LevelII: phân loại/regression,overfitting,pipeline không leakage và kiểm định ngoài mẫu. LOS2027 còn chờ đối chiếu.|LevelII machine learning:classification/regression,overfitting,leakage-controlled pipelines and out-of-sample evaluation.2027 mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_ML={data:D,attachFormulas};})();
