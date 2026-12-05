/* Original LevelII development;official2027 mapping pending. */
(function(){'use strict';if(window.CFA_LEVEL2_ML)return;const D={
  "id": "l2-machine-learning-evaluation",
  "level": "II",
  "batch": 108,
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
    },
    {
      "id": "l2ml-s10",
      "title": "Ridge và lasso: vì sao hệ số co lại?|Ridge and lasso: why do coefficients shrink?",
      "text": "Một nhóm nghiên cứu có nhiều chỉ báo gần trùng nhau: leverage, debt ratio và các biến tăng trưởng. OLS có thể cho hệ số biến động mạnh khi thay mẫu; penalization đánh đổi độ khớp training lấy một cấu trúc ổn định hơn, nhưng không đảm bảo dự báo tốt hơn. Với một quan sát minh họa x = y = 1, không có intercept, ridge tối thiểu hóa sai số bình phương cộng λ lần bình phương hệ số; đạo hàm bằng zero cho nghiệm 1 chia cho 1 + λ. Lasso dùng trị tuyệt đối nên có một điểm gấp tại zero: khi λ đủ lớn, nghiệm chính xác bằng zero. Công thức ở dưới chỉ áp dụng cho bài một biến này, không giải thay bài nhiều biến tương quan. Scale features trong từng training fold trước khi so penalties; một hệ số bằng zero không chứng minh biến đó vô ích hay không có tác động nhân quả. Cần kiểm độ ổn định lựa chọn biến, loss ngoài mẫu và cách chuẩn hóa loss. Không đem λ trong bài đồng nhất với alpha của mọi thư viện.|A research team has overlapping leverage and growth indicators. OLS coefficients may change sharply across samples. Penalization trades training fit for more constrained estimates, without guaranteeing better forecasts. In the one-observation illustration x = y = 1 with no intercept, ridge minimizes squared error plus λ times the squared coefficient; a zero derivative yields 1 divided by 1 + λ. Lasso uses absolute magnitude, creating a kink at zero and an exactly zero solution for a sufficiently large penalty. The formulas below solve only this one-variable example, not general correlated multivariate regression. Scale features within training folds. A zero coefficient does not establish irrelevance or absence of causality. Evaluate selection stability, out-of-sample loss and loss normalization; the lesson λ is not universally a library alpha."
    },
    {
      "id": "l2ml-s11",
      "title": "k-NN: định nghĩa gần quyết định dự báo|k-NN: the definition of nearby changes the forecast",
      "text": "k-NN lưu các quan sát training và tìm k điểm gần một khách hàng mới theo metric đã chọn. Classification thường dùng phiếu bầu; regression có thể dùng trung bình, có hoặc không gán trọng số khoảng cách. k nhỏ phản ứng mạnh với nhiễu cục bộ; k lớn làm trơn hơn nhưng có thể trộn các nhóm khác nhau. Trong hồ sơ tín dụng, một cột tính bằng hàng trăm có thể lấn át một cột chỉ thay đổi vài đơn vị. Chia các chênh lệch cho scale lấy từ training thay đổi hình học và có thể đổi người hàng xóm gần nhất. Đây là lựa chọn mô hình cần kiểm định, không phải bảo đảm rằng dữ liệu chuẩn hóa luôn thắng. Khi thêm nhiều features ít thông tin, khái niệm gần có thể kém hữu ích. Chọn k, metric và cách weighting bằng validation phù hợp thời gian/nhóm; quy định xử lý hòa phiếu, missing values và khách hàng nằm xa mọi training point.|k-NN stores training observations and finds k nearby points under a chosen metric. Classification commonly uses votes; regression can average outcomes, optionally with distance weights. Small k is sensitive to local noise; larger k smooths more but may mix distinct groups. A credit feature measured in hundreds can dominate another varying by a few units. Dividing differences by training-derived scales changes geometry and can change the nearest neighbor. This is a model choice to validate, not a guarantee that scaling wins. Many irrelevant dimensions can make proximity less informative. Tune k, metric and weighting on suitable temporal/group validation, with explicit rules for ties, missing values and observations far from the training support."
    },
    {
      "id": "l2ml-s12",
      "title": "Cây quyết định: chia mẫu và kiểm soát lá nhỏ|Decision trees: splitting samples and controlling tiny leaves",
      "text": "Một cây hỏi lần lượt các câu dạng leverage vượt ngưỡng nào, rồi chia mỗi vùng thành các vùng nhỏ hơn. Ở node phân loại, Gini đo độ trộn nhãn: hai class cân bằng cho 0,5, một class thuần cho zero. Chọn split theo mức giảm impurity có trọng số số quan sát, không lấy trung bình hai nhánh khi kích thước khác nhau. Quy tắc tham lam tốt nhất tại node chưa chắc tạo cây tối ưu toàn bộ. Giới hạn depth, số quan sát tối thiểu ở lá và pruning là cách kiểm soát độ phức tạp. Một lá training chỉ có ba defaults không đủ chứng minh probability tương lai là 100%. Tỷ lệ trong lá là estimate cần xem sample size, ổn định thời gian và calibration. Cây regression tối ưu tiêu chí khác như squared error, không áp Gini vào dự báo lợi suất liên tục. Mỗi ví dụ dưới đây là dữ liệu mô phỏng để hiểu cơ chế, không phải ngưỡng tín dụng thực tế.|A tree successively partitions observations using feature thresholds. Classification Gini measures label mixing: a balanced binary node has 0.5 impurity and a pure node zero. Evaluate split improvement using child sample weights, rather than an unweighted mean when sizes differ. The best greedy split need not produce a globally optimal tree. Depth limits, minimum leaf size and pruning constrain complexity. A tiny all-default training leaf does not establish 100% future probability. Leaf frequencies need sample-size, temporal-stability and calibration checks. Regression trees use other criteria such as squared error; Gini is not a continuous-return loss. The cases are simulations for understanding mechanics, not real credit thresholds."
    },
    {
      "id": "l2ml-s13",
      "title": "Bagging, random forest và phần rủi ro không biến mất|Bagging, random forests and the variation that remains",
      "text": "Bagging lấy nhiều bootstrap samples rồi kết hợp dự báo. Random forest còn có thể chọn ngẫu nhiên nhóm features ứng viên tại mỗi split để các cây bớt giống nhau. Với các dự báo có cùng variance và cùng pairwise correlation, có thể tách variance của trung bình thành phần tương quan chung và phần riêng giảm theo số cây. Đây là mô hình covariance minh họa, không phải công thức ước lượng chắc chắn của mọi forest. Tăng số cây không xóa bias, leakage, regime shift hay phần sai số chung. Forest regression thường lấy trung bình; classification có thể vote nhãn hoặc lấy trung bình probabilities tùy cách triển khai, nên phải ghi rõ. OOB dùng những hàng không được lấy vào bootstrap của từng cây; nếu training chứa tương lai so với hàng OOB, nó không thay cho kiểm định forward theo thời gian. Báo cáo cả cấu hình, validation cùng mẫu, chi phí tính toán và ổn định; feature importance vẫn không phải tác động nhân quả.|Bagging combines predictions from bootstrap-fitted learners. Random forests can additionally randomize candidate features at splits to diversify trees. Under equal prediction variance and equal pairwise correlation, the average has a common component and a component declining with tree count. This is an illustrative covariance model, not a universal estimated forest variance. More trees do not remove bias, leakage, regime shifts or shared errors. Regression typically averages predictions; classification may vote labels or average probabilities depending on implementation. OOB evaluates rows omitted from each bootstrap, but future information elsewhere in training can invalidate a forward-time interpretation. Report configuration, comparable validation, computing costs and stability; feature importance is not causality."
    },
    {
      "id": "l2ml-s14",
      "title": "Boosting: học phần còn sai theo từng bước|Boosting: learning the remaining errors stage by stage",
      "text": "Trong ví dụ squared-error regression, bắt đầu từ trung bình target training; tính residual hiện tại, fit một cây nhỏ vào residual rồi cộng một phần dự báo của cây. Learning rate quyết định độ lớn bước; ở loss khác, hướng cập nhật liên quan negative gradient chứ không phải luôn residual thông thường. Số vòng và learning rate tương tác: bước nhỏ thường cần nhiều vòng hơn, nhưng không tự miễn overfit. Ví dụ hai target 2 và 4 có dự báo ban đầu đều bằng 3; cây residual dự báo −1 và +1. Với learning rate 0,2, dự báo mới là 2,8 và 3,2. Sai số training giảm không phải bằng chứng lợi nhuận hay test performance. Fit cây tiếp theo vào residual mới, không tiếp tục tái dùng residual cũ. Chọn độ sâu, số vòng và stopping rule bằng validation; để final test nguyên vẹn. Một cây chỉ có hai lá trong hai quan sát là minh họa đại số, không phải khuyến nghị thiết kế sản xuất.|For squared-error regression, initialize with the training-target mean, fit a small tree to current residuals and add a shrunk tree prediction. With other losses the update follows a negative gradient, not necessarily ordinary residuals. Learning rate and iteration count interact; smaller steps often need more iterations but do not prevent overfitting. Targets 2 and 4 start with predictions 3 and 3; a residual learner predicts −1 and +1. A 0.2 step gives 2.8 and 3.2. Lower training loss establishes neither profits nor test performance. Refit the next learner to new residuals rather than reusing old ones. Select depth, iterations and stopping through validation, preserving the final test. This two-row/two-leaf illustration teaches algebra, not a production architecture."
    },
    {
      "id": "l2ml-s15",
      "title": "SVM: margin, hinge loss và quyết định có giải thích|SVM: margins, hinge loss and explainable decisions",
      "text": "Với nhãn −1 hoặc +1 và score có dấu, tích nhãn với score là functional margin. Dự báo đúng dấu nhưng nằm trong margin vẫn có hinge loss dương; zero loss yêu cầu margin ít nhất bằng 1 theo quy ước score này. Ví dụ nhãn −1 và score +0,4 vừa sai dấu vừa cho hinge loss 1,4. Score không phải probability và hinge loss không có đơn vị tiền. Soft-margin SVM cân bằng độ phức tạp với vi phạm margin; trong cấu hình chuẩn, C lớn tăng trọng số lỗi margin so với regularization, không có nghĩa C chính là λ của ridge. Kernel cho phép boundary phi tuyến nhưng cần chọn scale và hyperparameters trong training/validation. Với một nhóm tín dụng cần giải thích quyết định, hãy so SVM với benchmark tuyến tính và cây giới hạn độ sâu trên cùng các split, cùng chi phí lỗi; giải thích rõ trade-off về độ khớp, ổn định, vận hành và lý do chọn, thay vì chọn chỉ vì tên thuật toán.|For labels −1 or +1 and a signed score, label times score is the functional margin. Correct sign can still incur positive hinge loss inside the margin; zero hinge requires margin at least 1 under this score convention. Label −1 and score +0.4 give loss 1.4. A score is not a probability and hinge loss is not money. Soft-margin SVM balances complexity and margin violations; in a standard formulation larger C emphasizes violations relative to regularization, rather than being ridge λ. Kernels allow nonlinear boundaries, requiring scale and hyperparameter selection within development. For credit decisions needing explanations, compare against linear and depth-limited-tree benchmarks on matching splits and error costs; justify accuracy, stability, operations and explanation tradeoffs rather than selecting an algorithm by name."
    },
    {
      "id": "l2ml-s16",
      "title": "PCA và k-means: nén dữ liệu khác tìm lợi suất|PCA and k-means: compressing data differs from finding returns",
      "text": "PCA trên dữ liệu centered tìm các hướng vuông góc giữ nhiều feature variance. Với covariance training đường chéo 9 và 1, PC đầu giữ 90% variance và đi theo feature đầu; nếu target chỉ phụ thuộc feature thứ hai, nén còn một PC có thể bỏ mất tín hiệu. Đổi đơn vị hay scale có thể đổi kết quả: PCA không mặc nhiên standardize mọi cột, và phần trăm variance không phải phần trăm lợi suất được giải thích. k-means bắt đầu từ centers, gán mỗi điểm vào center gần nhất, cập nhật center bằng trung bình rồi lặp lại. Bài một chiều 0, 2, 8, 10 với centers 0 và 8 cập nhật thành 1 và 9; tổng bình phương khoảng cách là 4. Initialization, outliers và lựa chọn số clusters có thể đổi nghiệm; một lần hội tụ không chứng minh global optimum. Fit toàn bộ biến đổi trong training, kiểm stability và giá trị của quyết định downstream; cluster số 1 không có nghĩa là nhóm đáng mua.|PCA on centered training features finds orthogonal high-variance directions. Diagonal training covariance 9 and 1 gives a first component retaining 90% of feature variance along the first axis. If the target depends only on the second feature, retaining one component can discard predictive information. Units/scaling matter; PCA does not automatically standardize every feature, and explained feature variance is not explained return. k-means alternates nearest-center assignments and mean-center updates. Points 0, 2, 8, 10 initialized at 0 and 8 update to 1 and 9, with squared-distance sum 4. Initialization, outliers and cluster count can change the solution; convergence need not be a global optimum. Fit transforms within training and assess stability/downstream value. Cluster 1 is not a buy recommendation."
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
    },
    {
      "id": "l2ml-ridge-one",
      "name": "Nghiệm ridge một quan sát|One-observation ridge solution",
      "eq": "β_R=frac(1;1+λ)",
      "vars": "Minimize (1 − β)² cộng λβ²; x = y = 1, không intercept, λ ≥ 0. βR là nghiệm tối ưu trong bài một biến này.|Minimize (1 − β)² plus λβ²; x = y = 1, no intercept, λ ≥ 0. βR is the optimum for this one-variable problem.",
      "example": "λ = 1 cho hệ số 0,5 thay vì hệ số OLS bằng 1.|λ = 1 gives coefficient 0.5 instead of OLS coefficient 1.",
      "trap": "Không áp trực tiếp vào mô hình nhiều biến; normalization khác cho numerical λ khác.|Do not apply directly to multivariate models; another normalization changes numerical λ.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-lasso-one",
      "name": "Nghiệm lasso một quan sát|One-observation lasso solution",
      "eq": "β_L=max(1−frac(λ;2),0)",
      "vars": "Minimize (1 − β)² cộng λ nhân trị tuyệt đối β; x = y = 1, không intercept, λ ≥ 0. βL là nghiệm.|Minimize (1 − β)² plus λ times absolute β; x = y = 1, no intercept, λ ≥ 0. βL is the optimum.",
      "example": "λ = 1 cho 0,5; λ = 3 cho zero. Hệ số 2 đến từ loss không có hệ số một nửa.|λ = 1 gives 0.5; λ = 3 gives zero. The factor 2 comes from the loss without a one-half factor.",
      "trap": "Trị tuyệt đối tạo điểm gấp; hệ số bằng zero không chứng minh không có quan hệ kinh tế.|Absolute magnitude creates a kink; a zero coefficient does not prove economic irrelevance.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-distance",
      "name": "Khoảng cách Euclid hai features|Two-feature Euclidean distance",
      "eq": "d=sqrt((x_1−a_1)²+(x_2−a_2)²)",
      "vars": "x là query, a là training point; cả hai phải trên cùng scale. d không âm.|x is the query, a a training point; both must use the same scale. d is nonnegative.",
      "example": "Query (0; 0), A (1; 100) cho khoảng 100,005. Chia cột thứ hai cho training scale 100 cho khoảng √2.|Query (0; 0), A (1; 100) give about 100.005. Dividing the second column by training scale 100 gives √2.",
      "trap": "Không fit scale bằng query; khoảng cách nhỏ không bảo đảm cùng rủi ro.|Do not fit scales using the query; small distance does not ensure matching risk.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-gini",
      "name": "Gini tại node binary|Gini at a binary node",
      "eq": "G=1−p²−(1−p)²",
      "vars": "p là tỷ lệ positive trong một node không rỗng, không sample weights trong case; G là impurity.|p is the positive fraction in a nonempty node, no sample weights in the case; G is impurity.",
      "example": "4 positive trong 10 hàng cho p = 0,4 và G = 0,48.|4 positives in 10 rows give p = 0.4 and G = 0.48.",
      "trap": "Không phải Gini concentration index của kinh tế học hay probability default trực tiếp.|Not the economics concentration Gini or a default probability itself.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-gini-gain",
      "name": "Giảm impurity có trọng số|Sample-weighted impurity reduction",
      "eq": "ΔG=G_parent−frac(n_L;n)×G_L−frac(n_R;n)×G_R",
      "vars": "n = nL + nR, hai nhánh không rỗng; GL, GR là child impurity, Gparent của node trước split. Không có sample weights.|n = nL + nR, both children nonempty; GL, GR are child impurities and Gparent the original node impurity. No sample weights.",
      "example": "Parent 0,48; hai nhánh 5 hàng có G 0,32 và 0: weighted impurity 0,16, gain 0,32.|Parent 0.48; two five-row children have G 0.32 and 0: weighted impurity 0.16, gain 0.32.",
      "trap": "Training gain không phải mức cải thiện ngoài mẫu; phải kiểm minimum leaf size và validation.|Training gain is not out-of-sample improvement; check minimum leaf size and validation.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-ensemble-variance",
      "name": "Variance của trung bình dự báo tương quan|Variance of correlated average predictions",
      "eq": "Var(mean)=σ²×(ρ+frac(1−ρ;B))",
      "vars": "B số learners, mỗi dự báo có variance σ²; mọi cặp có correlation ρ và covariance matrix hợp lệ. Phân phối qua repeated training samples, không phải return variance.|B learners, each prediction has variance σ²; every pair has correlation ρ and the covariance matrix is valid. Variation across repeated training samples, not return variance.",
      "example": "σ² = 9, ρ = 0,25, B = 10 cho 2,925; B rất lớn tiến tới 2,25.|σ² = 9, ρ = 0.25, B = 10 give 2.925; large B approaches 2.25.",
      "trap": "Equal variance/correlation là giả định minh họa. Không gọi đây là toàn bộ prediction MSE hoặc variance danh mục.|Equal variance/correlation are illustrative assumptions. This is not total prediction MSE or portfolio variance.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-boost-step",
      "name": "Một bước squared-error boosting|One squared-error boosting step",
      "eq": "F_m(x)=F_{m−1}(x)+ν×h_m(x)",
      "vars": "Fm−1 là model trước bước m; hm fit residual mới trên training; ν là learning rate. Case hấp thụ bước fit tối ưu vào hm.|Fm−1 is the previous model; hm fits current training residuals; ν is learning rate. The case absorbs the fitted step into hm.",
      "example": "F0 = 3; h1 = −1; ν = 0,2 cho F1 = 2,8. Bước tiếp fit residual mới −0,8.|F0 = 3; h1 = −1; ν = 0.2 give F1 = 2.8. The next step fits the new residual −0.8.",
      "trap": "Loss khác có negative-gradient update khác; không coi model là ensemble trung bình đơn giản.|Other losses have different negative-gradient updates; this is not a simple averaging ensemble.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hinge",
      "name": "Hinge loss với nhãn có dấu|Hinge loss with signed labels",
      "eq": "L=max(0,1−y×f(x))",
      "vars": "y thuộc {−1; +1}; f(x) là signed score, y f(x) là functional margin. L là hinge loss của một observation.|y is −1 or +1; f(x) is a signed score, y f(x) the functional margin. L is one-observation hinge loss.",
      "example": "y = −1, f(x) = +0,4 cho 1,4; y = +1, f(x) = 0,4 đúng dấu nhưng loss 0,6.|y = −1, f(x) = +0.4 give 1.4; y = +1, f(x) = 0.4 has correct sign but loss 0.6.",
      "trap": "Score không phải probability, loss không phải tiền; không tự suy ra calibration.|The score is not a probability and the loss is not money; calibration does not follow.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-pca-ratio",
      "name": "Tỷ lệ feature variance giữ bởi PC đầu|Feature-variance ratio retained by the first PC",
      "eq": "EVR_1=frac(λ_1;λ_1+…+λ_p)",
      "vars": "λj là eigenvalues không âm của covariance training đã chọn, sắp giảm dần, tổng dương; p là số features. EVR1 là phần variance của PC đầu.|λj are descending nonnegative eigenvalues of the chosen training covariance, with positive sum; p is feature count. EVR1 is the first-PC variance share.",
      "example": "Eigenvalues 9 và 1 cho 90%; đây là feature variance, không phải forecast accuracy.|Eigenvalues 9 and 1 give 90%; this is feature variance, not forecast accuracy.",
      "trap": "Ký hiệu λ ở đây là eigenvalue, khác penalty λ trong ridge/lasso; scale quyết định covariance.|Here λ denotes an eigenvalue, unlike the ridge/lasso penalty; scales determine the covariance.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-kmeans-sse",
      "name": "Tổng bình phương khoảng cách của k-means|k-means within-cluster squared-distance sum",
      "eq": "SSE=Σ_i d(x_i,μ_{c(i)})²",
      "vars": "xi là observation, c(i) là cluster assignment, μc(i) là center, d là Euclidean distance trên scale đã chọn. Tổng trên mọi training observation.|xi is an observation, c(i) its assigned cluster, μc(i) its center, d Euclidean distance on the chosen scale. Sum over all training observations.",
      "example": "0, 2 gần center 1; 8, 10 gần center 9; bốn squared distances đều bằng 1, SSE = 4.|0, 2 use center 1; 8, 10 use center 9; each squared distance is 1, SSE = 4.",
      "trap": "SSE giảm khi thêm clusters không tự xác định số nhóm có ý nghĩa; không dùng nhãn cluster như rating.|Lower SSE with more clusters does not establish a meaningful cluster count; cluster labels are not ratings.",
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
    },
    {
      "id": "l2ml-case5",
      "title": "Có nên bỏ hẳn một chỉ báo tín dụng?|Should a credit indicator be removed entirely?",
      "facts": "Bạn kiểm tra cơ chế shrinkage trước khi fit mô hình nhiều biến. Bài mô phỏng chỉ có x = y = 1, không intercept. So objective ridge và lasso đã định nghĩa, λ = 1 rồi λ = 3. Đồng nghiệp muốn loại chỉ báo khỏi mọi mô hình nếu lasso đưa hệ số về zero. Tính nghiệm và viết một phản biện có bước kiểm tra tiếp theo.|Before fitting a multivariate model, inspect shrinkage in the x = y = 1, no-intercept simulation. Compare the defined ridge/lasso objectives at λ = 1 and then λ = 3. A colleague would permanently discard any indicator whose lasso coefficient becomes zero. Compute the optima and propose a justified next check.",
      "answer": "λ = 1: cả hai nghiệm 0,5. λ = 3: ridge 0,25, lasso 0. Với β âm, residual tăng và penalty không giảm theo cách tạo nghiệm tốt hơn zero; ở phía β dương, slope của L1 objective xác định điểm gấp. Zero phụ thuộc penalty, scale và các predictors cạnh tranh; không chứng minh biến vô dụng. Giữ benchmark, chọn penalty trên validation, kiểm ổn định qua thời gian và xem biến tương quan có thay vai trò không. Đánh giá final test sau khi khóa pipeline. Ví dụ một quan sát không đủ cho quyết định tín dụng thực.|At λ = 1 both optima are 0.5; at λ = 3 ridge gives 0.25 and lasso zero. Negative β increases residual loss and does not beat zero; the positive-side L1 slope determines the kink solution. Zero depends on penalty, scale and competing predictors, rather than proving irrelevance. Retain a benchmark, validate the penalty, check temporal/selection stability and correlated substitutes, then evaluate a frozen pipeline on the final test. A single observation cannot justify a real credit decision."
    },
    {
      "id": "l2ml-case6",
      "title": "Đổi đơn vị có đổi khách hàng tương đồng?|Does changing units change the comparable borrower?",
      "facts": "Query Q có hai features (0; 0). Training A (1; 100), label 1; B (3; 0), label 0. Dùng 1-NN và Euclidean distance. So raw features với cách chia chênh lệch từng cột cho training scales đã được cung cấp là 1 và 100; không fit lại trên query. Tính khoảng cách, dự báo và đề xuất cách chọn giữa hai pipeline.|Query Q has features (0; 0). Training A (1; 100), label 1; B (3; 0), label 0. Use 1-NN with Euclidean distance. Compare raw features with differences divided by supplied training scales 1 and 100, without refitting on the query. Compute distances/predictions and decide how to compare the pipelines.",
      "answer": "Raw: khoảng cách A ≈ 100,0049999; B = 3, nên chọn B và label 0. Scaled: A = √2 ≈ 1,4142136; B = 3, nên chọn A và label 1. Không có ground-truth label của query, nên chưa biết dự báo nào đúng. Scaling làm thay đổi quan niệm tương đồng; cần validation phù hợp, xem chất lượng features, outliers và so k khác nhau. Không chọn pipeline vì nó đưa đúng câu trả lời mong muốn cho một khách hàng. Các scales được cung cấp từ training là giả định, không thể suy chúng từ hai điểm A/B.|Raw distances are A ≈ 100.0049999 and B = 3, selecting B/label 0. Scaled distances are A = √2 ≈ 1.4142136 and B = 3, selecting A/label 1. Without the query truth neither forecast is established as correct. Scaling changes similarity; compare suitable validation, feature quality, outliers and alternative k values. Do not select a pipeline because it gives a desired answer for one borrower. The supplied scales come from training by assumption and cannot be inferred from only A/B."
    },
    {
      "id": "l2ml-case7",
      "title": "Split đẹp trên training có đủ để duyệt model?|Is an attractive training split enough to approve a model?",
      "facts": "Một node có 10 hàng, 4 positive. Split A: trái 5 hàng gồm 4 positive; phải 5 hàng gồm 0 positive. Split B: trái 2 hàng đều positive; phải 8 hàng gồm 2 positive. Min leaf size = 3. Tính Gini và gain; kiểm split hợp lệ. Một nhóm khác đề xuất ensemble với variance mỗi prediction 9, correlation mọi cặp 0,25. Tính variance trung bình 10 cây và giới hạn khi số cây tăng rất lớn.|A node has 10 rows and 4 positives. Split A: five left rows with four positives, five right rows with none. Split B: two left rows both positive, eight right rows with two positives. Minimum leaf size is 3. Compute impurities/gains and check admissibility. Another team proposes an ensemble with each prediction variance 9 and common pairwise correlation 0.25. Compute the ten-tree average variance and its large-tree limit.",
      "answer": "Parent G = 0,48. A có child G 0,32 và 0; weighted G = 0,16, gain 0,32, hai lá đạt size 3. B có child G 0 và 0,375; weighted G = 0,30, gain 0,18 nhưng lá size 2 không hợp lệ. A tốt hơn theo tiêu chí training đã cho, chưa là mô hình được duyệt. Ensemble có variance 2,925 và giới hạn 2,25 theo giả định equal covariance; không gọi đây là toàn bộ forecast error. Kiểm temporal validation, calibration, stability và chi phí trước pilot; OOB ngẫu nhiên không tự là kiểm định tương lai.|Parent G = 0.48. A has child G 0.32 and 0, weighted G 0.16 and gain 0.32; both leaves meet size 3. B has child G 0 and 0.375, weighted G 0.30 and gain 0.18, but its two-row leaf is inadmissible. A is better under the supplied training criterion, not yet approved. The average-prediction variance is 2.925 with limit 2.25 under equal-covariance assumptions, not total forecast error. Check temporal validation, calibration, stability and costs before a pilot; random OOB is not automatically future testing."
    },
    {
      "id": "l2ml-case8",
      "title": "Boosting giảm training loss: bước tiếp theo là gì?|Boosting lowers training loss: what comes next?",
      "facts": "Hai target training là 2 và 4, có một feature phân biệt hai hàng. Khởi tạo prediction đều bằng 3. Cây residual đầu dự báo −1 và +1. Learning rate 0,2; vòng hai fit chính xác residual mới của hai hàng, cùng learning rate. Tính predictions và MSE sau từng vòng. Bạn phải chọn giữa tiếp tục đến training loss gần zero, dừng theo temporal validation đã định sẵn, hoặc đổi thuật toán chỉ vì training MSE còn dương.|Two training targets are 2 and 4, with a feature distinguishing the rows. Both initial predictions are 3. The first residual tree predicts −1 and +1. Learning rate is 0.2; the second learner exactly fits the new two-row residuals at the same rate. Compute predictions and MSE after both steps. Choose between continuing until training loss approaches zero, following a predefined temporal-validation stop, or changing algorithms merely because training MSE remains positive.",
      "answer": "Vòng một: 2,8 và 3,2; residual −0,8 và +0,8, MSE 0,64. Vòng hai: 2,64 và 3,36; residual −0,64 và +0,64, MSE 0,4096. Chọn theo validation rule đã định, không theo mong muốn training loss bằng zero. Không được coi MSE này là test MSE hoặc investment return. So baseline/chi phí, ghi số cấu hình đã thử và giữ final test. Trong ví dụ hai hàng, cây vừa dữ liệu rất dễ; kết quả chỉ minh họa cách update và shrinkage.|Step one gives 2.8 and 3.2, residuals −0.8 and +0.8, MSE 0.64. Step two gives 2.64 and 3.36, residuals −0.64 and +0.64, MSE 0.4096. Follow the predefined validation rule rather than seeking zero training loss. These are neither test MSEs nor investment returns. Compare baseline/costs, record configurations tried and preserve the final test. A two-row tree fits trivially; the example illustrates updates and shrinkage only."
    },
    {
      "id": "l2ml-case9",
      "title": "Giữ 90% variance có đủ để mua cổ phiếu?|Does retaining 90% of variance justify buying a stock?",
      "facts": "PCA dùng covariance training đã centered, không standardize, đường chéo (9; 1), off-diagonal zero. Xét thêm tình huống target bằng feature thứ hai. Một bài segmentation khác có các điểm một chiều 0, 2, 8, 10, hai centers ban đầu 0 và 8. Thực hiện một vòng k-means, tính SSE rồi phản biện đề xuất gọi cluster có center cao hơn là nhóm lợi suất tốt.|PCA uses centered, unstandardized training covariance with diagonal (9; 1) and zero off-diagonal. Also consider a target equal to the second feature. A separate segmentation exercise has one-dimensional points 0, 2, 8, 10, initialized centers 0 and 8. Perform one k-means iteration, compute SSE, and assess calling the higher-center cluster a high-return group.",
      "answer": "PC đầu theo feature thứ nhất và giữ 90% feature variance; trong tình huống target đã cho, bỏ feature thứ hai có thể bỏ toàn bộ thông tin dự báo tuyến tính. k-means gán {0; 2} và {8; 10}, cập nhật centers 1 và 9; SSE giảm từ 8 xuống 4, assignments ổn định. Đây là một nghiệm của ví dụ, không bảo đảm mọi initialization cho global optimum. Center cao chỉ nói feature đang dùng, không chứng minh expected return. Cần kiểm nhãn kinh tế, stability và kết quả downstream ngoài mẫu; không fit PCA/clusters lên final test rồi coi kết quả còn độc lập.|The first PC follows the first feature and retains 90% of feature variance; under the specified target, dropping the second feature can discard all linear predictive information. k-means assigns {0; 2} and {8; 10}, updates centers to 1 and 9 and lowers SSE from 8 to 4 with stable assignments. This example does not guarantee a global optimum for every initialization. A high center describes the chosen feature, not expected returns. Assess economic interpretation, stability and out-of-sample downstream outcomes; fitting PCA/clusters on the final test forfeits its independence."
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
    },
    {
      "id": "l2ml-q15",
      "question": "Bài một biến x = y = 1, không intercept, ridge loss (1 − β)² + λβ², λ = 1. Nghiệm?|One-variable x = y = 1, no intercept, ridge loss (1 − β)² + λβ², λ = 1. Optimum?",
      "options": [
        "1|1",
        "0|0",
        "0.5|0.5"
      ],
      "correct": 2,
      "explanation": "Đạo hàm cho 2(β − 1) + 2λβ = 0; nghiệm bằng 0,5 theo normalization đã cho.|The derivative gives 2(β − 1) + 2λβ = 0; the optimum is 0.5 under the supplied normalization.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q16",
      "question": "Cùng bài nhưng penalty λ nhân trị tuyệt đối β, λ = 1. Nghiệm lasso?|Same problem with λ times absolute β, λ = 1. Lasso optimum?",
      "options": [
        "0.5|0.5",
        "0|0",
        "1|1"
      ],
      "correct": 0,
      "explanation": "Trên phía dương, nghiệm 1 − λ/2 = 0,5; kiểm điểm gấp zero và phía âm.|On the positive side the optimum is 1 − λ/2 = 0.5; check the zero kink and negative side.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q17",
      "question": "Cùng lasso, λ = 3. Nghiệm?|Same lasso, λ = 3. Optimum?",
      "options": [
        "-0.5|-0.5",
        "0|0",
        "0.25|0.25"
      ],
      "correct": 1,
      "explanation": "Nghiệm dương đề xuất âm nên điểm gấp zero tối ưu; không dùng nghiệm ridge 0,25.|The positive-side candidate is negative, so the zero kink is optimal; do not use ridge 0.25.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q18",
      "question": "Euclidean distance từ Q (0; 0) đến A (1; 100), chưa scaling?|Raw Euclidean distance from Q (0; 0) to A (1; 100)?",
      "options": [
        "101|101",
        "10001|10001",
        "100.004999875|100.004999875"
      ],
      "correct": 2,
      "explanation": "Lấy căn của 1 cộng 10000, không cộng trực tiếp khoảng cách từng trục.|Take the square root of 1 plus 10000 rather than adding axis differences.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q19",
      "question": "Chia chênh lệch hai cột cho training scales 1 và 100. Distance Q đến A?|Divide the two differences by training scales 1 and 100. Q-to-A distance?",
      "options": [
        "1.41421356237|1.41421356237",
        "100.004999875|100.004999875",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Hai tọa độ chênh lệch thành 1 và 1; distance bằng √2.|The scaled differences are 1 and 1; the distance is √2.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q20",
      "question": "Node có 10 hàng, 4 positive. Binary Gini?|Ten-row node with four positives. Binary Gini?",
      "options": [
        "0.4|0.4",
        "0.48|0.48",
        "0.6|0.6"
      ],
      "correct": 1,
      "explanation": "Một trừ 0,4 bình phương trừ 0,6 bình phương bằng 0,48.|One minus squared 0.4 minus squared 0.6 gives 0.48.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q21",
      "question": "Hai child cùng 5 hàng, Gini 0,32 và 0. Weighted child impurity?|Two children of five rows each, Gini 0.32 and 0. Weighted child impurity?",
      "options": [
        "0.32|0.32",
        "0.08|0.08",
        "0.16|0.16"
      ],
      "correct": 2,
      "explanation": "Mỗi nhánh có trọng số một nửa.|Each child has one-half weight.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q22",
      "question": "Parent Gini 0,48 và weighted child impurity 0,16. Gain?|Parent Gini 0.48 and weighted child impurity 0.16. Gain?",
      "options": [
        "0.32|0.32",
        "0.64|0.64",
        "0.16|0.16"
      ],
      "correct": 0,
      "explanation": "Gain bằng impurity trước trừ impurity sau.|Gain is impurity before minus impurity after.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q23",
      "question": "10 predictions có variance mỗi cái 9, common pairwise correlation 0,25. Variance trung bình?|Ten predictions each with variance 9 and common pairwise correlation 0.25. Average variance?",
      "options": [
        "0.9|0.9",
        "2.925|2.925",
        "2.25|2.25"
      ],
      "correct": 1,
      "explanation": "Phần chung 2,25 cộng phần riêng 6,75 chia 10; 2,25 chỉ là giới hạn.|Common component 2.25 plus idiosyncratic 6.75 divided by ten; 2.25 is only the limit.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q24",
      "question": "Targets 2 và 4, predictions sau bước boosting đầu 2,8 và 3,2. Training MSE?|Targets 2 and 4, first-step predictions 2.8 and 3.2. Training MSE?",
      "options": [
        "0.8|0.8",
        "1.28|1.28",
        "0.64|0.64"
      ],
      "correct": 2,
      "explanation": "Trung bình hai squared residuals 0,64 bằng 0,64.|The mean of two squared residuals of 0.64 is 0.64.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q25",
      "question": "Prediction hàng đầu 2,8, residual mới −0,8, bước tiếp learning rate 0,2 fit residual đó. Prediction mới?|First-row prediction 2.8, new residual −0.8, next residual-fit step at learning rate 0.2. New prediction?",
      "options": [
        "2.64|2.64",
        "2.6|2.6",
        "2.96|2.96"
      ],
      "correct": 0,
      "explanation": "Cộng 0,2 lần residual mới, không tái dùng residual cũ −1.|Add 0.2 times the new residual rather than reusing the old residual −1.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q26",
      "question": "Signed label −1, score +0,4. Hinge loss?|Signed label −1, score +0.4. Hinge loss?",
      "options": [
        "0.6|0.6",
        "1.4|1.4",
        "0.4|0.4"
      ],
      "correct": 1,
      "explanation": "Functional margin bằng −0,4; hinge bằng max của zero và 1,4.|Functional margin is −0.4; hinge is the maximum of zero and 1.4.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q27",
      "question": "Raw 1-NN chọn B, scaled 1-NN chọn A; chưa có query label. Kết luận nào phù hợp?|Raw 1-NN selects B, scaled 1-NN selects A; query truth unavailable. Which conclusion follows?",
      "options": [
        "Ưu tiên raw để giữ nguyên đơn vị kinh tế, rồi khỏi cần validation|Prefer raw economic units and dispense with validation",
        "Ưu tiên scaled vì distance nhỏ hơn nghĩa là forecast chính xác hơn|Prefer scaled because smaller distance proves greater forecast accuracy",
        "Hình học đã đổi; so validation trước khi chọn pipeline|Geometry changed; compare validation before selecting a pipeline"
      ],
      "correct": 2,
      "explanation": "Distances giữa hai scale không so trực tiếp để suy ra accuracy; cần đánh giá cùng quyết định và labels.|Distances on different scales do not directly establish accuracy; evaluate matching decisions and labels.",
      "type": "application"
    },
    {
      "id": "l2ml-q28",
      "question": "OOB error thấp với dữ liệu tín dụng nhiều năm. Mục tiêu là dự báo năm sau. Kế hoạch nào tốt nhất?|Low OOB error on multi-year credit data, with next-year forecasting as the goal. Best plan?",
      "options": [
        "Dùng OOB như bằng chứng bổ trợ, thêm chronological validation với label availability|Use OOB as supplementary evidence and add chronological validation with label availability",
        "Chỉ tăng số cây để OOB trở thành đánh giá forward tự động|Increase tree count until OOB automatically becomes forward evaluation",
        "Thay test tương lai bằng random row split vì OOB đã bỏ từng hàng|Replace future testing with random row splits because OOB omitted individual rows"
      ],
      "correct": 0,
      "explanation": "Bỏ một hàng khỏi bootstrap không loại thông tin tương lai trong các hàng training khác.|Omitting a bootstrap row does not remove future information in other training rows.",
      "type": "application"
    },
    {
      "id": "l2ml-q29",
      "question": "Hai pipeline forest có cùng cost và validation sample. Cần xác nhận gì để so predicted probabilities?|Two forest pipelines have matching cost and validation samples. What should be checked before comparing probabilities?",
      "options": [
        "Số cây bằng nhau là đủ để hiểu output probability|Equal tree count alone establishes the probability interpretation",
        "Cách aggregate probabilities/votes và calibration trên dữ liệu phù hợp|How probabilities/votes are aggregated and calibration on suitable data",
        "Vote share luôn là population default probability đã calibrated|Vote share is always a calibrated population default probability"
      ],
      "correct": 1,
      "explanation": "Aggregation conventions có thể khác; vote share hoặc averaged probabilities đều cần kiểm calibration, không tự bảo đảm.|Aggregation conventions differ; vote shares and averaged probabilities both need calibration checks.",
      "type": "application"
    },
    {
      "id": "l2ml-q30",
      "question": "Bạn thử 200 cấu hình boosting và thấy validation tốt nhất. Hành động tiếp?|After trying 200 boosting configurations you select the best validation score. Next action?",
      "options": [
        "Dùng validation tốt nhất làm final performance vì đã so nhiều model|Use the best validation as final performance because many models were compared",
        "Chọn lại mỗi khi final test kém cho đến khi đạt target|Keep retuning whenever the final test disappoints until reaching the target",
        "Ghi search budget, khóa pipeline rồi đánh giá untouched test theo design đã định|Record the search budget, freeze the pipeline and evaluate an untouched test under the planned design"
      ],
      "correct": 2,
      "explanation": "Nhiều lần thử có thể overfit validation; không dùng final test như một vòng tuning khác.|Many searches can overfit validation; the final test is not another tuning round.",
      "type": "application"
    },
    {
      "id": "l2ml-q31",
      "question": "Covariance training có eigenvalues 9 và 1. Tỷ lệ feature variance PC đầu?|Training covariance has eigenvalues 9 and 1. First-PC feature-variance ratio?",
      "options": [
        "0.9|0.9",
        "9|9",
        "0.1|0.1"
      ],
      "correct": 0,
      "explanation": "9 chia tổng 10 bằng 0,9; không phải forecast accuracy.|9 divided by total 10 is 0.9, not forecast accuracy.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q32",
      "question": "Points 0, 2, 8, 10, centers sau cập nhật 1 và 9, gán nearest. SSE?|Points 0, 2, 8, 10 with updated centers 1 and 9, nearest assignments. SSE?",
      "options": [
        "2|2",
        "4|4",
        "8|8"
      ],
      "correct": 1,
      "explanation": "Bốn squared distances đều bằng 1 nên tổng bằng 4.|Each of the four squared distances is 1, giving sum 4.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q33",
      "question": "PCA giữ 90% feature variance nhưng target chỉ phụ thuộc feature bị bỏ. Nhận định?|PCA retains 90% of feature variance but the target depends only on the discarded feature. Interpretation?",
      "options": [
        "Model chắc giữ ít nhất 90% forecast accuracy|The model must retain at least 90% forecast accuracy",
        "PCA có target nên sẽ tự sửa component trước test|PCA has the target and will automatically correct the component before testing",
        "Variance retention không bảo đảm giữ thông tin dự báo target|Variance retention does not ensure retaining target-predictive information"
      ],
      "correct": 2,
      "explanation": "PCA không tối ưu target loss; kiểm downstream prediction và scale trong training/validation.|PCA does not optimize target loss; evaluate downstream prediction and scale within development.",
      "type": "application"
    },
    {
      "id": "l2ml-q34",
      "question": "Cluster center cao hơn trong một feature đã chọn. Có thể gọi nhóm đó đáng đầu tư hơn chưa?|A cluster has a higher center in one selected feature. Is it the better investment group?",
      "options": [
        "Cần diễn giải kinh tế, stability và outcomes ngoài mẫu trước khi gán ý nghĩa đầu tư|Economic interpretation, stability and out-of-sample outcomes are needed before investment meaning",
        "Có nếu k-means đã hội tụ vì center tối ưu profit|Yes if k-means converged because centers optimize profit",
        "Có nếu SSE thấp vì SSE chính là investment risk|Yes if SSE is low because SSE is investment risk"
      ],
      "correct": 0,
      "explanation": "Cluster objective tối ưu feature geometry, không phải expected return hoặc decision utility.|The cluster objective optimizes feature geometry, not expected returns or decision utility.",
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
    ],
    [
      "scikit-learn · decision-tree criteria",
      "https://scikit-learn.org/stable/modules/tree.html"
    ],
    [
      "scikit-learn · neighbors",
      "https://scikit-learn.org/stable/modules/neighbors.html"
    ],
    [
      "scikit-learn · ensemble mechanics",
      "https://scikit-learn.org/stable/modules/ensemble.html"
    ],
    [
      "scikit-learn · gradient boosting",
      "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html"
    ],
    [
      "scikit-learn · random forest/OOB",
      "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html"
    ],
    [
      "scikit-learn · support vector machines",
      "https://scikit-learn.org/stable/modules/svm.html"
    ],
    [
      "scikit-learn · PCA",
      "https://scikit-learn.org/stable/modules/decomposition.html"
    ],
    [
      "scikit-learn · k-means",
      "https://scikit-learn.org/stable/modules/clustering.html"
    ]
  ]
};
const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2ml-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết kế hoạch chọn model: target,ngày dữ liệu,pipeline,validation,metric và test độc lập.|Write a model-selection plan:target,data dates,pipeline,validation,metric and independent test.',answer:D.cases[3].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Machine learning LevelII: phân loại/regression,overfitting,pipeline không leakage và kiểm định ngoài mẫu. LOS2027 còn chờ đối chiếu.|LevelII machine learning:classification/regression,overfitting,leakage-controlled pipelines and out-of-sample evaluation.2027 mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_ML={data:D,attachFormulas};})();
