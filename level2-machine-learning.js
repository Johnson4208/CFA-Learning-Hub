/* Original LevelII development;official2027 mapping pending. */
(function(){'use strict';if(window.CFA_LEVEL2_ML)return;const D={
  "id": "l2-machine-learning-evaluation",
  "level": "II",
  "batch": 113,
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
    },
    {
      "id": "l2ml-s17",
      "title": "Từ một neuron đến một dự báo có thể kiểm lại|From a neuron to a forecast you can reconstruct",
      "text": "Neuron nhận các features, nhân mỗi feature với một weight, cộng bias rồi áp dụng activation. Weight mô tả cách model kết hợp đầu vào; bias dịch điểm kích hoạt, không phải một chỉ báo tài chính mới. Trong ví dụ hai features đã được chuẩn hóa bằng training, x₁ = 0,4 và x₂ = 0,2; weights 2 và −1, bias −0,1 cho pre-activation 0,5. ReLU giữ phần dương nên hidden output vẫn là 0,5. Một neuron khác cho pre-activation −0,2 sẽ có output zero. Các hidden outputs tiếp tục vào lớp cuối. Score cuối 0,4 qua sigmoid cho khoảng 0,598688, nhưng con số nằm giữa zero và một chưa chứng minh model calibrated. Nếu mọi hidden activation đều identity, các phép biến đổi affine chồng nhau rút lại thành một phép affine; thêm lớp như vậy không tự tạo quan hệ phi tuyến. Hãy tự tính forward pass trước khi tin nhãn dự báo trên dashboard.|A neuron weights input features, adds a bias and applies an activation. Weights combine inputs; the bias shifts activation rather than adding a new financial indicator. With training-scaled inputs 0.4 and 0.2, weights 2 and −1 and bias −0.1, pre-activation is 0.5 and ReLU output remains 0.5. Another neuron at −0.2 outputs zero. Hidden outputs feed the final layer; score 0.4 through a sigmoid gives about 0.598688, without establishing calibration. Stacked affine transformations with identity hidden activations collapse into one affine map. Reconstruct the forward pass before relying on a dashboard label."
    },
    {
      "id": "l2ml-s18",
      "title": "Kiến trúc, số tham số và ý nghĩa của deep|Architecture, parameter counts and the meaning of deep",
      "text": "Input layer biểu diễn dữ liệu; hidden layers học các representations trung gian; output layer phải khớp target. Binary classification có thể dùng một sigmoid output, còn regression thường dùng output không bị giới hạn vào khoảng zero–một. Một mạng fully connected với 2 inputs, 3 hidden neurons và 1 output có 6 hidden weights, 3 hidden biases, 3 output weights và 1 output bias: tổng 13 tham số. Đếm biases riêng; số neurons không phải số parameters. Nhiều hidden layers tạo chiều sâu, nhưng không tự là unsupervised learning: cách có target và loss mới xác định bài học. CNN dùng kết nối cục bộ/chia sẻ weights, mô hình tuần tự xử lý cấu trúc theo thứ tự, attention học cách kết hợp vị trí trong ngữ cảnh; chúng không phải các nhãn thay thế cho kiểm định tài chính. Với dữ liệu doanh nghiệp dạng bảng ít quan sát, hãy so mạng nhỏ với regression và tree benchmark trước khi tăng độ phức tạp. Parameter count không thay thế việc đánh giá effective sample size, dữ liệu tương quan và regime shift.|Inputs represent data, hidden layers learn intermediate representations and outputs must match the target. Binary classification can use one sigmoid output, while regression often has an unrestricted output. A fully connected 2-input, 3-hidden, 1-output network has 6 hidden weights, 3 hidden biases, 3 output weights and 1 output bias: 13 parameters. Neuron count is not parameter count. Multiple hidden layers add depth; supervision depends on targets/loss, not depth. CNNs share local weights, sequence models use order and attention combines context. These architectures still need financial validation. Compare a small network with regression/tree benchmarks before increasing complexity on limited tabular data; parameter count alone does not measure effective sample size."
    },
    {
      "id": "l2ml-s19",
      "title": "Forward, loss, backpropagation và bước cập nhật|Forward pass, loss, backpropagation and the update",
      "text": "Forward pass tính prediction; loss đo sai lệch với target training; backpropagation truyền đạo hàm ngược qua computational graph bằng chain rule; optimizer mới dùng gradient để đổi weights. Đây là bốn vai trò khác nhau. Với binary cross-entropy và sigmoid output, gradient theo output score bằng probability trừ label. Muốn đi đến weight của neuron đầu, nhân tiếp với output weight, đạo hàm activation trên nhánh đó và input tương ứng; nếu weight đi vào nhiều nhánh thì phải cộng các đường đóng góp. Trong ví dụ ReLU đang dương, gradient theo weight đầu khoảng −0,1926299231 khi label bằng 1. Gradient âm không có nghĩa feature tốt về kinh tế: nó chỉ chỉ hướng giảm loss cục bộ của model này. Một bài riêng chỉ có sigmoid, x = 2, y = 1, w = 0 và bias cố định zero cho gradient −1. SGD learning rate 0,1 đưa w lên 0,1, probability lên 0,549834 và loss xuống khoảng 0,598139. Đây là một bước training mô phỏng, không phải bằng chứng generalization hay tín dụng thật.|The forward pass predicts; loss compares with training targets; backpropagation applies the chain rule backward; the optimizer updates weights. With sigmoid/binary cross-entropy, the output-score gradient is probability minus label. Follow the output weight, activation derivative and input to a hidden weight, summing paths when needed. The active-ReLU example has first-weight gradient about −0.1926299231 at label 1. Its sign describes local loss reduction, not economic value. In a separate sigmoid-only example, x = 2, y = 1, w = 0 and fixed zero bias give gradient −1. A 0.1 SGD step gives w = 0.1, probability 0.549834 and loss about 0.598139: a training illustration, not generalization evidence."
    },
    {
      "id": "l2ml-s20",
      "title": "Huấn luyện ổn định và dừng đúng chỗ|Stable training and stopping at the right point",
      "text": "Learning rate, batch size, số lớp, số neurons và mức penalty là hyperparameters; weights và biases là parameters được fit. Một epoch là một lượt qua training, còn mini-batch là phần dữ liệu dùng trong một lần cập nhật. Backpropagation không tự chọn kiến trúc tốt nhất. Penalty, dropout hoặc early stopping có thể giảm overfitting, nhưng phải kiểm trên design phù hợp. Dropout thay đổi hoạt động neurons trong training; evaluation dùng quy ước inference của kiến trúc đã khóa, không ngẫu nhiên tắt neurons tùy ý khi chấm. Với dữ liệu theo thời gian, đừng dùng một random validation split mặc định nếu nó cho training nhìn thấy tương lai so với validation. Chọn epoch dừng bằng temporal validation trong development; final test chỉ đánh giá cấu hình đã khóa. Ghi seed và lặp lại các seed/split có lý do để đánh giá độ ổn định, không chọn riêng lần chạy đẹp nhất. Scaling, imputation và feature selection vẫn phải fit trong training fold. Một loss giảm đều không giải quyết labels sai, nguồn dữ liệu thay đổi hay thiếu event hiếm.|Architecture, learning rate, batch size and penalties are hyperparameters; fitted weights/biases are parameters. An epoch traverses training data; a mini-batch supports one update. Backpropagation does not choose architecture. Penalties, dropout and early stopping need suitable validation; inference must follow the frozen architecture rather than arbitrary random neuron removal. Avoid default random validation when future rows leak into training. Select stopping epochs within temporal development validation and reserve the final test. Record seeds and assess justified repetitions rather than cherry-picking the best run. Fit scaling, imputation and selection within training folds. Falling loss cannot repair incorrect labels, changing sources or too few rare events."
    },
    {
      "id": "l2ml-s21",
      "title": "Reinforcement learning: quyết định nối tiếp và reward|Reinforcement learning: sequential decisions and rewards",
      "text": "Supervised learning thường học từ cặp features–target; reinforcement learning đặt một agent trong environment, quan sát state, chọn action theo policy, nhận reward và chuyển sang state tiếp theo. Trong mô phỏng thực thi, state có thể gồm inventory và thanh khoản, action là cách chia một lệnh giả định, reward phải phản ánh cả kết quả và chi phí. Một quyết định làm thay đổi state tương lai, nên không chỉ là đổi tên classification. Hai rewards đã cho −2 và +5 với discount factor 0,9 tạo discounted return 2,5; đây là tổng utility của một đường đi trong mô phỏng, không phải lãi suất đầu tư 250%. Reward không bao gồm rủi ro sẽ khuyến khích hành vi sai mục tiêu. Khả năng simulator khác thị trường, thiếu dữ liệu về các actions chưa từng thử và sự đánh đổi exploration–exploitation làm đánh giá policy khó hơn. Không dùng thành công trong simulator như quyền tự động triển khai hay giao dịch thật; cần đánh giá ngoài mẫu, risk limits và so baseline. Mục này giải thích framework, chưa triển khai thuật toán RL đầy đủ.|Supervised learning uses feature–target examples; reinforcement learning has an agent observe a state, choose an action under a policy, receive reward and transition. In an execution simulation, states can include inventory/liquidity and rewards must include costs. Actions affect future states, unlike merely relabeling classification. Rewards −2 and +5 at discount factor 0.9 give discounted return 2.5, a simulated utility total rather than a 250% investment return. Poor rewards encourage wrong behavior. Simulator mismatch, unsupported historical actions and exploration complicate policy evaluation. Simulation success does not justify live deployment; compare baselines, evaluate out of sample and impose risk limits. This is a framework introduction, not a complete RL algorithm."
    },
    {
      "id": "l2ml-s22",
      "title": "Dữ liệu tài chính: biết vào ngày nào mới quan trọng|Financial data: when information became known matters",
      "text": "Bắt đầu từ quyết định, target, horizon và thời điểm prediction, rồi lập data dictionary: định nghĩa cột, đơn vị, entity ID, period end, release timestamp, revision/version và quyền sử dụng. Period end khác ngày thông tin công bố. Một báo cáo kết thúc 31/12 nhưng công bố tháng 2 không được dùng để dự báo tại 31/12. Đối với dữ liệu đã sửa, lấy vintage biết tại thời điểm đó; bản mới nhất hôm nay có thể chứa tương lai đối với backtest. Missing value không tự là zero; duplicate IDs, đổi đơn vị và joins nhiều–nhiều có thể tạo sai số trước cả fit model. Với training labels 12 tháng, kiểm ngày nhãn hoàn tất và ngày thực sự có thể biết, không chỉ ngày bắt đầu quan sát. Giữ các doanh nghiệp từng tồn tại trong mẫu lịch sử đúng thời điểm để tránh survivorship; điều đó không có nghĩa đưa một doanh nghiệp đã hủy niêm yết vào universe có thể giao dịch hôm nay. Lưu log các dòng loại và lý do; chỉ sau đó mới fit preprocessing trong fold.|Define the decision, target, horizon and prediction timestamp, then document units, entity IDs, period ends, release dates, revisions and usage rights. Period end differs from information availability. A December report released in February is unavailable for a December forecast. Use the vintage known then rather than today’s revised history. Missing is not automatically zero; duplicates, units and many-to-many joins can corrupt inputs before modeling. Twelve-month training labels need maturity and availability checks. Preserve historically eligible firms to avoid survivorship, without treating a delisted firm as currently tradeable. Log exclusions and reasons before fitting fold-specific preprocessing."
    },
    {
      "id": "l2ml-s23",
      "title": "Từ báo cáo văn bản đến feature có thể tái lập|From financial text to reproducible features",
      "text": "Văn bản cần nguồn và timestamp của phiên bản thực sự có thể truy cập, không chỉ ngày tải file. Loại bản trùng và chia train/validation trước khi học vocabulary hay IDF. Với bài TF–IDF bên dưới, tokenizer chỉ lowercase rồi tách theo khoảng trắng; TF là số lần xuất hiện; IDF dùng smoothing; không chuẩn hóa vector L2, không sublinear TF và không tự bỏ stopwords. Tài liệu mới được transform bằng vocabulary/IDF training, không refit để làm score đẹp hơn. Bag-of-words có thể mất thứ tự và phủ định: risk và no risk không mang cùng nghĩa. N-grams, xử lý negation hoặc representations theo ngữ cảnh là candidates cần validation; stemming, lemmatization hay loại stopwords có thể làm mất thông tin kinh tế nếu áp máy móc. TF–IDF cao chỉ nói độ nổi bật của term theo corpus và quy ước; chưa là positive sentiment, expected return hay causal signal. Lưu tokenizer, vocabulary, IDF, dedup rules và phiên bản nguồn để tái lập. Tôn trọng quyền dùng dữ liệu và phân biệt thông tin công khai với thông tin không được phép sử dụng.|Text needs source/version availability timestamps. Deduplicate and split before learning vocabulary/IDF. The toy tokenizer lowercases and splits whitespace; TF is raw count, IDF smoothed, with no L2 normalization, sublinear TF or stopword removal. Transform new documents using training vocabulary/IDF. Bag-of-words can lose order and negation; risk differs from no risk. N-grams, negation handling and contextual representations require validation; automatic stemming or stopword removal can discard economic meaning. High TF–IDF means corpus-specific term prominence, not positive sentiment or returns. Preserve preprocessing/source versions for reproducibility and respect data-use rights and information restrictions."
    },
    {
      "id": "l2ml-s24",
      "title": "Từ metric sang quyết định: một memo triển khai có điều kiện|From metrics to a conditional deployment memo",
      "text": "Chọn model theo cùng prediction dates, universe, target và evaluation design; accuracy của một bài phân loại không so trực tiếp với MSE của bài lợi suất khác. Với bài giao dịch mô phỏng, so gross edge, turnover và cost trên cùng đơn vị; ghi rõ turnover là tổng one-way notional đã giao dịch chia capital, không tự thêm hoặc bỏ hệ số hai. Kiểm cost stress, capacity và uncertainty, thay vì coi chênh lệch vài basis points trên validation là chắc chắn. Nếu forest và neural network có net edge bằng nhau trong base case nhưng khác độ nhạy cost và chi phí vận hành, cần một lý do chọn có điều kiện. Khóa model, preprocessing, threshold, position rules và stopping rule trước final test; mọi lần xem test để sửa model phải được khai báo. Memo cuối nêu nguồn/vintage, giới hạn labels, baseline, search budget, sample/event count, rủi ro nhóm nhỏ, khả năng giải thích, monitoring và fallback owner. Các case tự biên soạn là luyện reasoning; không thay cho complete official-year coverage, kiểm định độc lập hay yêu cầu PSM chính thức.|Compare models on matching dates, universe, targets and evaluation designs; classification accuracy and return MSE are not interchangeable. In the trading simulation, reconcile gross edge, turnover and costs; turnover is total one-way traded notional divided by capital, with no automatic factor two. Stress costs, capacity and uncertainty rather than treating small validation differences as certain. Equal base net edge can still imply different cost sensitivity and operating burdens. Freeze preprocessing, model, thresholds, position rules and stopping before final testing, disclosing test-driven revisions. Document vintages, label limitations, baselines, search budget, event counts, subgroup risk, monitoring and fallback ownership. Original cases do not establish complete exam-year coverage, independent validation or official PSM completion."
    },
    {
      "id": "l2ml-s25",
      "title": "Hierarchical clustering: từ câu hỏi đến cây nhóm|Hierarchical clustering: from a question to a hierarchy",
      "text": "Giả sử bạn cần tạo peer groups để so chi phí quỹ, không có nhãn nhóm đúng đã biết. Đây là unsupervised learning: mô hình tổ chức những observations giống nhau theo các features và khoảng cách đã chọn, không dự báo một target đã gắn nhãn. Agglomerative bắt đầu mỗi quỹ là một cụm; ở mỗi bước, gộp cặp cụm tốt nhất theo linkage rồi cập nhật khoảng cách. Các cụm đã gộp không được tách lại trong cùng quá trình. Khi dựng full tree, n observations tạo n−1 lần gộp; cắt cây cho một partition. Divisive đi từ tất cả trong một cụm rồi chia dần; không mặc định là phép đảo của cùng kết quả agglomerative. Khác k-means cố định k và có thể chuyển điểm giữa centroids trong quá trình tối ưu, hierarchy lưu các nhóm lồng nhau. Greedy merge không bảo đảm partition tốt nhất toàn cục cho mọi k. Trong ví dụ tự tạo bên dưới, A/B/C/D có một feature score0/1/4/6 đã nằm trên cùng thang đo; đây không phải lợi suất, rating hoặc dự báo default. Mục tiêu là tự tính được các bước và nói rõ cây có thể, và không thể, trả lời câu hỏi gì.|Suppose you need fund peer groups for fee comparisons without known correct group labels. Unsupervised clustering organizes observations using chosen features/distances rather than a labeled target. Agglomerative clustering starts with singleton groups, repeatedly merges the best pair under a linkage criterion and never splits a completed merge within that run. A full n-leaf tree has n−1 merges; cutting it produces a partition. Divisive clustering splits from one group and is not automatically an inverse yielding the same result. Unlike fixed-k centroid reassignment in k-means, the hierarchy stores nested groups; greedy merges do not guarantee a globally optimal partition at every k. Our original A/B/C/D scores0/1/4/6 share one feature scale and are not returns,ratings or default predictions."
    },
    {
      "id": "l2ml-s26",
      "title": "Distance và preprocessing quyết định ý nghĩa của nhóm|Distance and preprocessing define what a group means",
      "text": "Feature matrix có hàng là doanh nghiệp/quỹ và cột là các đặc điểm quan sát được tại ngày phân tích. Euclidean distance trên hai cột cộng squared differences rồi lấy căn. Nếu dùng doanh thu triệu và leverage ratio trực tiếp, cột có scale số lớn có thể chi phối. Đổi doanh thu từ triệu sang đồng mà làm cây khác đi là dấu hiệu cần xem quy tắc scale, không phải doanh nghiệp đã đổi bản chất. Chuẩn hóa không phải luôn đúng: nó ngầm đặt trọng số theo độ phân tán training; feature ít variance hoặc outlier có thể làm khoảng cách thiếu ý nghĩa. Chọn transformations,weights,missing-value policy và time window theo câu hỏi trước; khi dùng trong backtest, fit tất cả từ training/vintage đã biết, không dùng thống kê tương lai vì thuật toán không có labels. Debt âm, dữ liệu thiếu hay quỹ mới cần giải thích, không tự thay mọi missing bằng0. Correlation/cosine và Euclidean thể hiện notion of similarity khác nhau; Ward trong cách dùng tiêu chuẩn cần Euclidean geometry. Không đưa một dissimilarity matrix bất kỳ vào Ward rồi gọi output là tăng SSE đúng nghĩa. Ví dụ một chiều0/1/4/6 đã là input sau bước chọn scale, nên không tự standardize lại giữa các phép tính.|Rows are firms/funds and columns are features available at the analysis date. Euclidean geometry combines squared feature differences. Large numerical scales can dominate; changing revenue units should prompt a scaling audit rather than an economic interpretation. Standardization embeds dispersion-based weights and can be distorted by outliers or low-variance features. Choose transformations,weights,missing-value handling and windows for the question; historical evaluations must fit them on available training vintages even without labels. Missing is not automatically zero. Correlation/cosine and Euclidean represent different similarities; standard Ward requires Euclidean geometry,not arbitrary dissimilarities. Our one-dimensional scores are already the chosen inputs and are not restandardized between calculations."
    },
    {
      "id": "l2ml-s27",
      "title": "Single, complete và average: tự tính từng lần gộp|Single, complete and average: calculate each merge",
      "text": "Với scores A0,B1,C4,D6, sáu pairwise distances là AB1,AC4,AD6,BC3,BD5,CD2. Khởi đầu, mọi linkage dựa trên pairwise distance gộp A/B trước ở1. Sau đó, single distance từ AB đến C là min của4 và3, bằng3; đến D là5. Complete tương ứng là4 và6; average tương ứng3,5 và5,5. C/D có distance2, nên cả ba tiếp tục gộp C/D. Bước cuối giữa AB và CD: single chọn cặp gần nhất BC,ra3; complete chọn xa nhất AD,ra6; average lấy cả bốn cross-pairs4,6,3,5,ra4,5. Average ở đây là trung bình mọi pair, không phải tự cho hai cụm cùng weight bất kể size như một số thuật toán weighted khác. Single dễ tạo chaining: một chuỗi các liên kết gần có thể nối hai đầu rất xa; sau khi gộp cả bốn, diameter vẫn6 dù final single height chỉ3. Complete nhấn mạnh worst pair và có thể bị điểm ngoại lai kéo cao. Không có linkage luôn tốt nhất: chọn theo khái niệm peer mà bạn cần và kiểm độ nhạy. Nếu có tie, thứ tự gộp có thể phụ thuộc implementation; ví dụ này không có tie ở cặp tối thiểu của từng bước.|For scores A0,B1,C4,D6,the six distances are1,4,6,3,5,2 for AB,AC,AD,BC,BD,CD. All three criteria first merge AB at1. Distances from AB to C/D are3/5 under single,4/6 under complete and3.5/5.5 under average,so CD merges next at2. Final cross-cluster distances are3,6 and4.5 respectively. Average means all cross-pairs,not an alternative equal-cluster-weight update. Single can chain distant endpoints through close links: the final cluster diameter is6 despite single height3. Complete emphasizes the worst pair and can react strongly to outliers. Linkage choice depends on the meaning of a peer group; ties require documented handling,but this example has unique minimal pairs at each merge."
    },
    {
      "id": "l2ml-s28",
      "title": "Đọc dendrogram: độ cao khác thứ tự trái phải|Read a dendrogram: height differs from left-to-right order",
      "text": "Hai cây bên dưới dùng cùng bốn điểm và cùng trục height0 đến6; chỉ thay linkage. Leaves là observations, các nhánh ngang đánh dấu linkage height khi gộp. Khoảng cách ngang giữa chữ A/B/C/D chỉ để bố trí, không phải feature distance. Đổi chỗ hai nhánh con không đổi cấu trúc nhóm. Cắt ngang ở height4: single đã gộp cuối tại3 nên chỉ có một cụm; complete chưa gộp cuối tại6 nên còn AB và CD. Average final height4,5 cũng cho hai cụm ở cutoff4. Cắt một full tree theo k=2 trong cả ba cách ở ví dụ này đều cho AB/CD; điều đó không có nghĩa mọi dataset hay mọi cutoff sẽ giống nhau. Không chọn k=2 chỉ vì hai nhánh nhìn cân đối. Height của single là nearest cross-pair, của complete là farthest cross-pair; so chiều cao giữa hai cây phải nhớ định nghĩa. Tại đúng merge height, quy ước threshold có thể khác theo phần mềm; ví dụ cutoff4 được chọn tránh đúng các merge heights1;2;3;4,5;6. Độ cao không phải xác suất, mức ý nghĩa thống kê, expected return hay bằng chứng rằng hai công ty có cùng rủi ro.|Both trees use the same four observations and common0–6 height scale; only linkage changes. Leaves identify observations and horizontal branches mark merge heights. Horizontal spacing and child swaps do not encode distances or alter group structure. Cutting at4 leaves one single-linkage group but two complete-linkage groups AB/CD; average also leaves two because its final height is4.5. Cutting to k=2 happens to agree here,not universally. Do not select k from visual balance. Height meanings depend on linkage and are neither probabilities nor significance or expected returns. Exact-height threshold conventions vary; cutoff4 avoids the example’s merge heights."
    },
    {
      "id": "l2ml-s29",
      "title": "Ward: tối thiểu phần SSE tăng thêm, không phải distance bất kỳ|Ward: minimize incremental SSE,not an arbitrary distance",
      "text": "Ward chọn cặp gộp làm tổng within-cluster SSE tăng ít nhất ở bước hiện tại trong Euclidean feature space. Với cụm AB, centroid0,5 và SSE0,5; cụm CD, centroid5 và SSE2. Gộp hai cụm size2/2: squared centroid distance20,25 nhân hệ số size bằng1, nên ΔSSE20,25. SSE sau khi gộp tất cả là0,5+2+20,25=22,75; centroid chung2,75 cũng cho cùng tổng khi tính trực tiếp từ bốn điểm. Ward không chọn bằng raw centroid distance đơn thuần: size factor rất quan trọng khi sizes khác nhau. Theo distance convention Ward của SciPy/scikit-learn trong ví dụ Euclidean không connectivity constraints này, merge height bằng căn của2ΔSSE; lần cuối khoảng6,363961, không phải20,25. Đừng so số20,25 trực tiếp với complete height6 như cùng đơn vị: SSE có đơn vị feature bình phương, height đã biến đổi. Ward có objective gần k-means về compactness nhưng không đồng nghĩa thuật toán hay bảo đảm global minimum. Nếu tự thêm connectivity constraints, đó là một giả định mới hạn chế merges; phải ghi rõ thay vì âm thầm diễn giải cây như unrestricted.|Ward greedily minimizes the increase in total within-cluster SSE in Euclidean feature space. AB has centroid0.5/SSE0.5;CD centroid5/SSE2. With sizes2/2,the final merge adds20.25,bringing total SSE to22.75; direct deviations from overall mean2.75 agree. Cluster sizes matter,so raw centroid distance alone is not Ward’s criterion. Under the standard SciPy/scikit-learn Ward distance convention for this unrestricted Euclidean example,height equals the square root of twice the SSE increase:6.363961 at the final merge,not20.25. SSE and linkage height have different units. Ward’s compactness objective resembles k-means without making the algorithms equivalent or globally optimal. Connectivity constraints introduce an additional modeling restriction that must be disclosed."
    },
    {
      "id": "l2ml-s30",
      "title": "Chọn cut và dùng nhóm trong quyết định đầu tư|Choose a cut and use groups in an investment decision",
      "text": "Silhouette của một observation so mean distance tới các điểm khác trong cùng cụm, gọi a, với mean distance nhỏ nhất tới một cụm khác, gọi b. Với partition AB/CD: B có a1,b4 nên silhouette0,75; A0,8,C3/7,D7/11, mean khoảng0,653734. Đây là tính toán trên bốn điểm tự tạo, không phải kiểm định học thuật hay xác suất nhóm đúng. Mean silhouette cần ít nhất hai clusters và không phải mọi observation một cụm; singleton thường nhận0 trong implementation chuẩn. Chỉ số cao ưu tiên một kiểu geometry, không xác nhận economic usefulness. Khi so peers để định giá, còn cần business model,accounting,leverage và ngày dữ liệu tương đồng; khi dùng để phân bổ, cần covariance,risk/liquidity/cost constraints riêng. Khác cụm theo fee/size không chứng minh returns ít tương quan. Thử sensitivity theo feature/window và resampling phù hợp; cluster IDs có thể bị hoán vị, nên so membership chứ không so số nhãn. Không chọn features/cut bằng future returns của final test. Với quỹ mới, agglomerative fit không tự cung cấp quy tắc predict cho điểm mới như classifier: cần định trước việc refit toàn universe hoặc một extension như nearest frozen centroid,kiểm định extension và ghi rõ nó không phải kết quả merge lại nguyên bản. Memo nêu mục đích,inputs/dates,scaler/metric/linkage/cut,runner-up,vì sao chọn và khi nào review; không gọi một cây đẹp là mô hình đầu tư đã sẵn sàng.|A silhouette compares mean distance a to other members of the same group with b,the smallest mean distance to another group. For AB/CD,B has a1,b4 and score0.75;A0.8,C3/7,D7/11 give mean0.653734. These four synthetic points establish neither significant structure nor economically useful groups. The mean requires at least two groups and fewer groups than observations;standard singleton convention is0. Geometry must be complemented by relevant business/accounting/risk evidence. Different fee/size clusters do not imply low return correlation. Audit sensitivity and membership stability rather than numerical label IDs;never select cuts using final-test future returns. Agglomerative fitting does not automatically predict a new observation’s label. Predefine refitting or a separately validated frozen-centroid extension and disclose the difference. A decision memo specifies purpose,dated inputs,pipeline,metric/linkage/cut,alternatives and review conditions."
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
    },
    {
      "id": "l2ml-neuron",
      "name": "Pre-activation một neuron|One-neuron pre-activation",
      "eq": "z=b+w_1×x_1+w_2×x_2",
      "vars": "x₁, x₂: hai features trên scale training; w₁, w₂: weights; b: bias; z: tổng trước activation.|x₁, x₂ are training-scale features; w₁, w₂ weights; b bias; z the sum before activation.",
      "example": "x = (0,4; 0,2), w = (2; −1), b = −0,1 cho z = 0,5.|x = (0.4; 0.2), w = (2; −1), b = −0.1 give z = 0.5.",
      "trap": "z không phải probability; weights minh họa chưa được fit từ dữ liệu thật.|z is not a probability; illustrative weights were not fitted to real data.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-relu",
      "name": "ReLU và nhánh hoạt động|ReLU and the active branch",
      "eq": "h=max(0,z)",
      "vars": "z: pre-activation; h: hidden output. Đạo hàm bằng 1 khi z dương, zero khi z âm; tại zero cần quy ước riêng.|z pre-activation; h hidden output. Derivative is 1 for positive z and zero for negative z; zero requires a convention.",
      "example": "z = 0,5 cho h = 0,5; z = −0,2 cho h = 0.|z = 0.5 gives h = 0.5; z = −0.2 gives h = 0.",
      "trap": "Không suy ra feature vô dụng chỉ vì một observation nằm ở nhánh inactive.|One inactive observation does not establish feature irrelevance.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-sigmoid",
      "name": "Sigmoid của output score|Sigmoid of an output score",
      "eq": "p=frac(1;1+exp(−s))",
      "vars": "s: signed output score; p: model binary positive-class probability trong khoảng zero–một; exp: exponential tự nhiên.|s signed output score; p model binary positive-class probability between zero and one; exp is the natural exponential.",
      "example": "s = 0,4 cho p ≈ 0,5986876601.|s = 0.4 gives p ≈ 0.5986876601.",
      "trap": "Chặn output vào khoảng probability không chứng minh calibration hoặc đúng event/horizon.|A bounded output does not establish calibration or matching event/horizon.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-network-count",
      "name": "Đếm parameters mạng một hidden layer|Count parameters in a one-hidden-layer network",
      "eq": "P=(d+1)×h+(h+1)×o",
      "vars": "d inputs; h hidden neurons; o outputs; fully connected với bias cho mỗi hidden/output neuron, không parameter sharing.|d inputs; h hidden neurons; o outputs; fully connected with one bias per hidden/output neuron and no parameter sharing.",
      "example": "d = 2, h = 3, o = 1 cho P = 13; h = 2 cho P = 9.|d = 2, h = 3, o = 1 give P = 13; h = 2 gives P = 9.",
      "trap": "Không dùng công thức này để đếm CNN, shared weights hay nhiều hidden layers mà không mở rộng cấu trúc.|Do not count CNN/shared weights or multiple hidden layers without adapting the architecture.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-binary-ce",
      "name": "Binary cross-entropy một observation|One-observation binary cross-entropy",
      "eq": "L=−(y×ln(p)+(1−y)×ln(1−p))",
      "vars": "y là label 0/1; p là positive-class probability, 0 < p < 1; ln tự nhiên; L không gồm penalty hoặc class weights.|y is label 0/1; p positive-class probability with 0 < p < 1; ln is natural; L excludes penalties and class weights.",
      "example": "y = 1, p = 0,5 cho ln(2) ≈ 0,69314718; p = sigmoid(0,2) cho khoảng 0,59813887.|y = 1, p = 0.5 give ln(2) ≈ 0.69314718; p = sigmoid(0.2) give about 0.59813887.",
      "trap": "Không phải Brier score; forecast tự tin sai có loss lớn. Ở endpoints cần xử lý giới hạn/numerical stability.|Not Brier score; confident errors have large loss. Endpoints require limits/numerical stability.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-chain-rule",
      "name": "Chain rule trên một đường qua hidden neuron|Chain rule along one hidden-neuron path",
      "eq": "frac(∂L;∂w)=frac(∂L;∂s)×frac(∂s;∂h)×frac(∂h;∂z)×frac(∂z;∂w)",
      "vars": "L loss; s output score; h hidden output; z pre-activation; w hidden weight chỉ đi vào đường đang xét. Nếu có nhiều đường phải cộng đóng góp.|L loss; s output score; h hidden output; z pre-activation; w hidden weight on this path. Sum contributions for multiple paths.",
      "example": "Case forward: label 1, s = 0,4, output weight 1,2, active ReLU, input 0,4 cho gradient ≈ −0,1926299231.|Forward case: label 1, s = 0.4, output weight 1.2, active ReLU and input 0.4 give gradient ≈ −0.1926299231.",
      "trap": "Gradient là sensitivity loss cục bộ, không phải causal effect của feature hay lợi nhuận.|A gradient is local loss sensitivity, not a feature causal effect or profit.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-scalar-gradient",
      "name": "Gradient sigmoid–cross-entropy một weight|One-weight sigmoid–cross-entropy gradient",
      "eq": "g=(p−y)×x",
      "vars": "p = sigmoid(wx + b); x scalar input, y label 0/1; b cố định; g là đạo hàm loss theo w, một observation không penalty.|p = sigmoid(wx + b); x scalar input, y label 0/1; b fixed; g is the loss derivative with respect to w for one unpenalized observation.",
      "example": "x = 2, y = 1, w = b = 0 cho p = 0,5, g = −1.|x = 2, y = 1, w = b = 0 give p = 0.5 and g = −1.",
      "trap": "Mạng nhiều lớp cần chain rule; mini-batch averaging/penalty làm gradient khác.|Multilayer networks require the chain rule; mini-batch averaging/penalties change the gradient.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-sgd-step",
      "name": "Một bước gradient descent|One gradient-descent step",
      "eq": "w_new=w_old−η×g",
      "vars": "wold: weight trước bước; g: gradient tại wold; η dương: learning rate; wnew: weight sau bước SGD đơn giản.|wold weight before the step; g gradient evaluated there; positive η learning rate; wnew after a plain SGD step.",
      "example": "wold = 0, g = −1, η = 0,1 cho wnew = 0,1; không phải −0,1.|wold = 0, g = −1, η = 0.1 give wnew = 0.1, not −0.1.",
      "trap": "Không mô tả đầy đủ momentum/Adam; một bước không đảm bảo global optimum hay test loss giảm.|Not the full momentum/Adam update; one step guarantees neither global optimality nor falling test loss.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-tfidf",
      "name": "Raw TF nhân smoothed IDF|Raw TF times smoothed IDF",
      "eq": "TFIDF(t,d)=TF(t,d)×(ln(frac(1+N;1+df_t))+1)",
      "vars": "TF(t,d): count của term t trong document d; N: số training documents; dft: số documents chứa t ít nhất một lần. Natural log, không L2 normalization/sublinear TF.|TF(t,d) is term count in document d; N training-document count; dft documents containing t at least once. Natural log, no L2 normalization/sublinear TF.",
      "example": "N = 3, dfprofit = 2 cho IDF ≈ 1,2876820725; count 2 cho raw TF–IDF ≈ 2,5753641449.|N = 3, dfprofit = 2 give IDF ≈ 1.2876820725; count 2 gives raw TF–IDF ≈ 2.5753641449.",
      "trap": "Khác output thư viện có L2 normalization mặc định; không refit IDF bằng holdout documents.|Differs from library outputs with default L2 normalization; do not refit IDF with holdout documents.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-rl-return",
      "name": "Discounted return hai rewards|Two-reward discounted return",
      "eq": "G=r_1+γ×r_2",
      "vars": "r₁ reward ngay bước đầu; r₂ reward bước kế; γ trong [0; 1] là discount factor của bài hai bước hữu hạn; G là utility theo reward đã định nghĩa.|r₁ first reward; r₂ next reward; γ in [0,1] is the discount factor in this finite two-step example; G is utility under the defined reward.",
      "example": "r₁ = −2, r₂ = 5, γ = 0,9 cho G = 2,5.|r₁ = −2, r₂ = 5, γ = 0.9 give G = 2.5.",
      "trap": "Không tự là suất sinh lời đầu tư; một trajectory không cho expected policy value.|Not automatically an investment return; one trajectory does not establish expected policy value.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-net-edge",
      "name": "Gross edge trừ chi phí turnover trong mô phỏng|Gross edge less turnover cost in the simulation",
      "eq": "NetEdge=GrossEdge−T×c",
      "vars": "T: total one-way traded notional chia capital; c: basis-point cost trên một đơn vị notional; gross/net edge cùng bps trên capital, cùng kỳ. Case chỉ có chi phí này.|T total one-way traded notional divided by capital; c basis-point cost per unit notional; gross/net edge are same-period bps on capital. This case includes only this cost.",
      "example": "Forest gross edge 10 bps, T = 0,5, c = 5 bps cho net 7,5 bps; c = 10 cho net 5 bps.|Forest gross edge 10 bps, T = 0.5, c = 5 bps give net 7.5 bps; c = 10 gives net 5 bps.",
      "trap": "Không áp factor hai nếu T đã là total one-way trades; funding, impact và capacity cần mô hình riêng nếu chưa tính.|Do not add a factor two when T already counts total one-way trades; funding, impact and capacity need separate treatment if absent.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-euclidean",
      "name": "Euclidean distance trên hai features|Euclidean distance on two features",
      "eq": "d_{ij}=√((x_{i1}−x_{j1})²+(x_{i2}−x_{j2})²)",
      "vars": "xik là featurek của observationi sau transforms/scaling đã khóa; d cùng scale geometry đã chọn.|xik is featurek of observationi after frozen transforms/scaling;d uses that chosen geometry.",
      "example": "Hai vectors(0,0) và(3,4) cho distance5;ví dụ1D A0/B1 cho1.|Vectors(0,0)/(3,4) have distance5;one-dimensional A0/B1 gives1.",
      "trap": "Raw units hoặc weights khác đổi geometry;không trộn features chưa chọn scale.|Different raw units/weights change geometry;choose scales before mixing features.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-single",
      "name": "Single linkage giữa hai cụm|Single linkage between two clusters",
      "eq": "d_{single}=min(d_{ij})",
      "vars": "i thuộc cụmU,j thuộc cụmV;chọn minimum trên mọi cross-pairs;dij dùng cùng metric.|i in clusterU,j inV;minimum over all cross-pairs using one common metric.",
      "example": "AB/CD có cross distances4,6,3,5 nên single3.|AB/CD cross-distances4,6,3,5 give single3.",
      "trap": "Không phải diameter của cụm sau merge;diameter ví dụ vẫn6.|Not the merged cluster’s diameter;the example’s diameter remains6.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-complete",
      "name": "Complete linkage giữa hai cụm|Complete linkage between two clusters",
      "eq": "d_{complete}=max(d_{ij})",
      "vars": "i thuộcU,j thuộcV;maximum trên mọi cross-pairs với metric đã chọn.|i inU,j inV;maximum over all cross-pairs under the chosen metric.",
      "example": "Cross distances4,6,3,5 cho complete6.|Cross-distances4,6,3,5 give complete6.",
      "trap": "Criterion chọn cặp cụm có maximum nhỏ nhất;không phải gộp cặp xa nhất toàn bộ.|Merge the cluster pair with the smallest maximum;do not merge the globally farthest pair.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-average",
      "name": "Average linkage: mọi cross-pairs|Average linkage: all cross-pairs",
      "eq": "d_{average}=frac(Σ_iΣ_j d_{ij};n_U×n_V)",
      "vars": "i thuộcU,j thuộcV;nU,nV số observations;sum mọi cross-pairs chia số pairs.|i inU,j inV;nU/nV group sizes;sum all cross-pairs and divide by their count.",
      "example": "(4+6+3+5)/4=4,5.|(4+6+3+5)/4=4.5.",
      "trap": "Không lấy average của hai centroids hoặc nhầm với weighted linkage update.|Not centroid averaging or a different weighted-linkage update.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-ward",
      "name": "Ward: chi phí tăng SSE|Ward: incremental SSE cost",
      "eq": "ΔW=frac(n_U×n_V;n_U+n_V)×d_{centroid}²",
      "vars": "nU,nV số điểm,weight mỗi điểm bằng1;dcentroid Euclidean distance giữa centroids;ΔW tăng within-cluster SSE.|nU/nV counts with unit observation weights;dcentroid Euclidean centroid distance;ΔW increases within-cluster SSE.",
      "example": "AB/CD size2/2,centroids0,5/5:factor1×4,5²=20,25.|AB/CD sizes2/2,centroids0.5/5:factor1×4.5²=20.25.",
      "trap": "Không dùng arbitrary non-Euclidean dissimilarity;greedy local cost không bảo đảm global optimum.|Not for arbitrary non-Euclidean dissimilarities;a greedy local cost is not a global guarantee.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-ward-height",
      "name": "Ward distance convention trong ví dụ|Ward distance convention in the example",
      "eq": "h=√(2×ΔW)",
      "vars": "ΔW là SSE tăng với unit point weights và Euclidean geometry;h là linkage height theo convention SciPy/scikit-learn được nêu,không phải mọi phần mềm.|ΔW is incremental SSE for unit-weight Euclidean observations;h is the stated SciPy/scikit-learn Ward linkage convention,not every software convention.",
      "example": "ΔW20,25 cho h√40,5≈6,363961.|ΔW20.25 gives h√40.5≈6.363961.",
      "trap": "Đọc documentation/convention trước so height;không gọi ΔW là raw height.|Check documentation/convention before comparing heights;ΔW is not the raw height.",
      "c": "quantitative",
      "u": "l2-machine-learning-evaluation"
    },
    {
      "id": "l2ml-hc-silhouette",
      "name": "Silhouette của observation không singleton|Silhouette for a nonsingleton observation",
      "eq": "s_i=frac(b_i−a_i;max(a_i,b_i))",
      "vars": "ai mean distance tới các điểm khác cùng cụm;bi minimum mean distance tới một cụm khác;dùng cùng metric,max>0;singleton và zero/zero cần convention riêng.|ai mean distance to other members of its own cluster;bi smallest mean distance to another cluster;same metric and positive denominator;singletons/zero-over-zero need separate conventions.",
      "example": "B trong AB/CD:a1,b(3+5)/2=4 nên0,75.|B in AB/CD:a1,b(3+5)/2=4 gives0.75.",
      "trap": "Mean của scores khác score tính từ pooled means;không phải probability hoặc profit.|Mean sample scores differ from a score of pooled means;neither probability nor profit.",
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
    },
    {
      "id": "l2ml-case10",
      "title": "Mở hộp đen của một mạng tín dụng nhỏ|Open the black box of a small credit network",
      "facts": "Features đã ở training scale: x₁ = 0,4, x₂ = 0,2. Hidden neuron 1 có weights (2; −1), bias −0,1; neuron 2 có weights (−1; 0,5), bias 0,1. Cả hai dùng ReLU. Output weights (1,2; −0,8), bias −0,2, sigmoid binary output. Với label training y = 1, tính forward pass, số parameters của mạng này và gradient theo weight từ x₁ đến neuron 1. So parameter count nếu hidden width tăng lên 3.|Training-scale features are x₁ = 0.4, x₂ = 0.2. Hidden neuron 1 has weights (2; −1), bias −0.1; neuron 2 weights (−1; 0.5), bias 0.1. Both use ReLU. Output weights are (1.2; −0.8), bias −0.2, with a sigmoid binary output. At training label y = 1 compute the forward pass, parameter count and gradient of the x₁-to-first-neuron weight. Compare the count at hidden width 3.",
      "answer": "Pre-activations 0,5 và −0,2; hidden outputs 0,5 và 0. Output score 0,4, probability 0,5986876601. Mạng 2→2→1 có 4 + 2 + 2 + 1 = 9 parameters; width 3 có 13. Gradient output-score là p − 1; nhân 1,2, ReLU derivative 1 và input 0,4 cho −0,1926299231. Nhánh neuron 2 inactive tại observation này; không suy ra luôn vô dụng. Đây là weights giả định, không cho phép kết luận credit risk thực. Cần training có labels đúng, kiểm calibration và validation/test độc lập trước ứng dụng.|Pre-activations are 0.5 and −0.2, hidden outputs 0.5 and 0. Output score is 0.4 and probability 0.5986876601. The 2→2→1 network has 4 + 2 + 2 + 1 = 9 parameters; width 3 gives 13. The output-score gradient p − 1 times 1.2, ReLU derivative 1 and input 0.4 gives −0.1926299231. Neuron 2 is inactive for this observation, not necessarily useless. Assumed weights establish no real credit risk; appropriate labels, calibration and independent validation remain necessary."
    },
    {
      "id": "l2ml-case11",
      "title": "Một bước học có thực sự giảm loss?|Does one learning step actually lower loss?",
      "facts": "Bài riêng sigmoid-only, không hidden layer: một observation x = 2, y = 1; weight ban đầu zero, bias cố định zero, không penalty; dùng binary cross-entropy natural log và plain SGD η = 0,1. Tính gradient, weight mới, probability và loss trước/sau. Một analyst muốn dùng giảm loss trên observation này để chọn model cho toàn danh mục.|Separate sigmoid-only exercise without a hidden layer: one observation x = 2, y = 1; initial weight zero, fixed zero bias, no penalty; natural-log binary cross-entropy and plain SGD η = 0.1. Compute gradient, new weight, probabilities and losses. An analyst wants to use this one-row loss improvement to select the portfolio-wide model.",
      "answer": "Ban đầu score 0, p = 0,5, loss ln(2) ≈ 0,6931471806. Gradient = −1, weight mới 0,1, score mới 0,2, p ≈ 0,5498339973, loss ≈ 0,5981388694. Dấu trừ trong update làm weight tăng khi gradient âm. Một positive observation không xác định mô hình population; nếu chỉ fit nó, optimum unpenalized còn đẩy score lên nữa mà chưa chứng minh generalization. So benchmark bằng temporal validation, kiểm event counts/seed stability rồi khóa pipeline trước final test. Gradient là phép tính training, không phải lãi tiền.|Initially score 0, p = 0.5 and loss ln(2) ≈ 0.6931471806. Gradient is −1; the new weight is 0.1, score 0.2, p ≈ 0.5498339973 and loss ≈ 0.5981388694. The update minus sign increases the weight for a negative gradient. One positive observation does not identify a population model; unpenalized fitting can keep increasing its score without proving generalization. Compare a benchmark through temporal validation, event counts and seed stability before freezing the pipeline for final testing. Training gradients are not profits."
    },
    {
      "id": "l2ml-case12",
      "title": "Ngày kết thúc báo cáo khác ngày biết thông tin|Report period end differs from information availability",
      "facts": "Prediction cutoff 31/12/2024, model fit 01/01/2025. A: period end 30/09/2024, published 15/11/2024. B: period end 31/12/2024, published 20/02/2025. C: giá trị 100 công bố 20/11/2024, revised thành 80 ngày 15/02/2025. Một training row bắt đầu 30/06/2024 có default label 12 tháng kết thúc 30/06/2025. D hủy niêm yết 10/2024 nhưng có các historical prediction rows trước khi hủy. Bạn được dùng gì và phải giữ gì trong lịch sử?|Prediction cutoff is 31 December 2024; fit date 1 January 2025. A: period end 30 September, published 15 November 2024. B: period end 31 December 2024, published 20 February 2025. C: value 100 released 20 November 2024, revised to 80 on 15 February 2025. A training row originating 30 June 2024 has a 12-month default label ending 30 June 2025. D delisted in October 2024 but has earlier historical prediction rows. What is available and what history should be retained?",
      "answer": "A có thể dùng nếu các điều kiện khác hợp lệ; B chưa công bố nên loại tại cutoff này. C dùng vintage 100 đã biết, không dùng revision 80 của tương lai. Training label 12 tháng chưa hoàn tất nên không coi là known non-default; kiểm availability thực ngay cả sau end date. Giữ historical rows của D nếu từng đủ điều kiện tại ngày prediction tương ứng để tránh chỉ chọn survivors; không đưa D vào tradeable universe tại cutoff sau delisting. Log nguồn/version, exclusions và ngày có thông tin. Gap theo số hàng chỉ hỗ trợ split, không tự chữa revision hay label leakage.|A may be used if other conditions hold; B is unavailable at this cutoff. C uses the known vintage 100, not future revision 80. The twelve-month training label is incomplete and cannot be called a known non-default; check actual availability even after horizon end. Retain D’s historically eligible rows to avoid survivor-only history, without making D tradeable after delisting. Log sources, versions, exclusions and availability. Row-count gaps can support splitting but do not automatically fix revisions or label leakage."
    },
    {
      "id": "l2ml-case13",
      "title": "Đếm từ trong báo cáo: fit trước hay sau split?|Counting report terms: fit before or after splitting?",
      "facts": "Training documents: d₁ “profit growth profit”; d₂ “profit risk”; d₃ “risk”. Tokenizer lowercase và tách whitespace, không L2 normalization, không sublinear TF/stopwords. Tính df của profit, smoothed IDF và raw TF–IDF của profit trong d₁. Holdout có một document “profit loss”; team muốn thêm nó vào corpus để cập nhật vocabulary/IDF trước khi chấm. Hãy nêu ảnh hưởng và đề xuất pipeline.|Training documents: d₁ “profit growth profit”; d₂ “profit risk”; d₃ “risk”. Tokenize by lowercase/whitespace, without L2 normalization, sublinear TF or stopword removal. Compute profit document frequency, smoothed IDF and d₁ raw TF–IDF. A holdout document is “profit loss”; the team proposes adding it before scoring to refresh vocabulary/IDF. Explain the effect and propose a pipeline.",
      "answer": "Profit xuất hiện ở 2 documents, dù có 3 occurrences toàn corpus. N = 3, df = 2 cho IDF ln(4/3) + 1 ≈ 1,2876820725; TF trong d₁ là 2 nên raw TF–IDF ≈ 2,5753641449. Fit cả holdout làm N = 4, dfprofit = 3 và IDF ln(5/4) + 1 ≈ 1,2231435513, đồng thời thêm term loss: đó là thay preprocessing bằng holdout information. Giữ vocabulary/IDF training rồi transform holdout; từ unseen không tự có coefficient. Ghi rõ quy ước norm vì output L2-normalized sẽ khác các giá trị raw này. Term prominence chưa là sentiment hoặc expected return; kiểm ngữ cảnh, negation, timestamp và downstream validation.|Profit occurs in two documents despite three corpus occurrences. N = 3 and df = 2 give IDF ln(4/3) + 1 ≈ 1.2876820725; d₁ count 2 gives raw TF–IDF ≈ 2.5753641449. Including holdout gives N = 4, dfprofit = 3, IDF ln(5/4) + 1 ≈ 1.2231435513 and adds loss to the vocabulary: preprocessing changed using holdout information. Freeze training vocabulary/IDF and transform holdout; unseen terms do not automatically acquire coefficients. Record normalization since L2-normalized values differ. Term prominence is not sentiment or expected returns; check context, negation, timestamps and downstream validation."
    },
    {
      "id": "l2ml-case14",
      "title": "Cùng net edge: chọn mạng sâu hay forest?|Equal net edge: choose the network or forest?",
      "facts": "Cùng temporal validation, cùng universe và capital, một kỳ giả định: baseline gross 3 bps/T 0,2; forest gross 10 bps/T 0,5; neural gross 12 bps/T 0,9. T là total one-way notional/capital. Cost ban đầu 5 bps trên traded notional, stress 10 bps; không funding/tax/extra impact trong bài. Chưa xem final test. Tính net edge base/stress, so phương án và viết điều kiện pilot, thay vì chọn model có gross cao nhất.|On matching temporal validation, universe/capital and one simulated period: baseline gross 3 bps/T 0.2; forest gross 10 bps/T 0.5; neural gross 12 bps/T 0.9. T is total one-way notional/capital. Trading cost is initially 5 bps per traded notional, stressed to 10; no funding/tax/additional impact in the exercise. The final test is unseen. Compute base/stress net edges and propose conditional pilot criteria rather than choosing the highest gross edge.",
      "answer": "Base net: baseline 2, forest 7,5, neural 7,5 bps. Stress: baseline 1, forest 5, neural 3 bps. Forest giữ net tốt hơn trong stress đã cho và có turnover thấp hơn; đây là lý do cân nhắc, không phải kết luận mọi future regime. Kiểm sự bất định/paired outcomes, capacity, cost realism và operating burden; không có dữ liệu để khẳng định statistical significance. Giữ neural như candidate nếu có thêm bằng chứng ổn định phù hợp. Khóa pipeline/position rules trước final test; pilot cần limits, monitoring, owner và fallback. Không biến validation numbers thành kết quả đầu tư thật; không gấp đôi cost khi T đã đếm tất cả one-way trades.|Base nets are baseline 2, forest 7.5 and neural 7.5 bps; stressed nets are 1, 5 and 3 bps. Forest has lower turnover and better supplied stressed net, supporting consideration rather than universal future superiority. Check uncertainty/paired outcomes, capacity, realistic costs and operating burden; significance cannot be established from these summaries. Retain neural as a candidate if justified by more stable evidence. Freeze pipeline/position rules before testing; a pilot needs limits, monitoring, ownership and fallback. These are validation simulations, not investment results; do not double costs when T already counts all one-way trades."
    },
    {
      "id": "l2ml-case15",
      "title": "Tự dựng peer tree thay vì tin nhãn phần mềm|Build the peer tree instead of trusting software labels",
      "facts": "Bạn nhận bốn score A0,B1,C4,D6 và đề xuất dùng average linkage. Score là một feature tự tạo đã cố định scale,không phải rating. Tính distance matrix,sau khi gộp AB thì các candidates kế tiếp là gì? Tính final cross-cluster distance theo single/complete/average rồi giải thích vì sao không lấy khoảng cách hai centroids thay mọi linkage.|You receive fixed-scale synthetic scores A0,B1,C4,D6 and propose average linkage. Build pairwise distances,identify next candidates after AB and calculate final single/complete/average distances. Explain why centroid distance cannot replace every linkage rule.",
      "answer": "AB1,AC4,AD6,BC3,BD5,CD2. Average từ AB tới C3,5/tới D5,5,còn CD2 nên chọn CD. Final single3,complete6,average4,5. Centroids0,5 và5 cũng cách4,5 ở ví dụ1D này là sự trùng số,không phải định nghĩa average;ở geometry khác mean cross-distance và centroid distance có thể khác. Chẳng hạn U{−1,1},V{0}:centroids đều0 nhưng average distance1. Memo giữ criterion,scale và tie policy;thay criterion nghĩa đổi notion of peers.|Distances are1/4/6/3/5/2 for AB/AC/AD/BC/BD/CD. Average AB-to-C/D is3.5/5.5,so CD at2 merges next. Final distances are3,6,4.5. The centroid distance happens to equal4.5 here but is not average linkage’s definition:U{−1,1},V{0} has equal centroids yet average distance1. Record criterion,scale and tie policy;changing linkage changes the meaning of peers."
    },
    {
      "id": "l2ml-case16",
      "title": "Cùng cutoff4 nhưng sao số cụm khác?|Why does cutoff4 give different group counts?",
      "facts": "Nhìn hai dendrogram cùng scores0/1/4/6. Người quản lý muốn hai peer groups và nói height4 đồng nghĩa mọi pair trong cùng cụm cách nhau không quá4. Hãy cắt cả hai cây,đọc diameter của nhóm single và đề xuất criterion phù hợp hơn nếu cần một giới hạn worst-pair;chưa có economic validation.|With scores0/1/4/6,a manager wants two peer groups and assumes cutoff4 limits every within-group pair distance to4. Cut both dendrograms,check single’s group diameter and suggest a criterion for a worst-pair requirement. No economic validation is supplied.",
      "answer": "Single final merge3 nên ở cutoff4 còn1 cụm với diameter6;nhận định worst-pair sai do chaining. Complete final merge6 nên còn AB/CD,diameters1/2. Nếu requirement là compactness theo worst Euclidean pair thì complete là lựa chọn có lý hơn trong case này;không tự suy peers tương đồng về business. Có thể chọn k=2 nhưng cần giải thích vì sao hai nhóm phục vụ comparison. Nếu bỏ D chỉ để tạo cây đẹp thì đã thay universe;phải có data-quality/economic reason. Leaf order không xếp hạng tốt/xấu.|Single merges finally at3,so cutoff4 leaves one group with diameter6:chaining defeats the worst-pair interpretation. Complete leaves AB/CD with diameters1/2. It is more defensible for this case’s worst-Euclidean-pair requirement,but business comparability still needs evidence. Choosing k=2 needs a use-based rationale. Dropping D for a prettier tree changes the universe and needs justification;leaf order is not a quality ranking."
    },
    {
      "id": "l2ml-case17",
      "title": "Ward report:20,25 hay6,363961?|A Ward report:20.25 or6.363961?",
      "facts": "AB có mean0,5,SSE0,5;CD mean5,SSE2,và mỗi cụm2 điểm. Một report nói merge cost20,25 nhưng dendrogram Ward ghi khoảng6,363961. Analyst cho rằng một trong hai sai vì complete height bằng6. Kiểm cost,SSE cuối và convention trước khi kết luận.|AB has mean0.5/SSE0.5;CD mean5/SSE2;each contains2 points. A report gives merge cost20.25 while its Ward dendrogram reads6.363961. An analyst suspects an error because complete height is6. Audit the cost,final SSE and conventions.",
      "answer": "Size factor2×2/(2+2)=1,centroid gap4,5 nên ΔW20,25. SSE cuối22,75 cũng bằng tổng squared deviations quanh2,75 của0/1/4/6. Theo convention đã nêu,height√(2ΔW)=√40,5≈6,363961. Hai số cùng đúng nhưng khác đại lượng;complete6 là maximum cross-pair,không cùng criterion. Nếu software khác convention phải đọc docs;không sửa height bằng cách ép nó bằngΔW. Không dùng kết quả này như variance/risk của một danh mục vì đây chỉ là within-feature SSE.|Size factor1 and centroid gap4.5 give incremental SSE20.25. Final SSE22.75 also equals squared deviations of0/1/4/6 from2.75. Under the stated convention,Ward height is√40.5≈6.363961. Both reports can be correct;complete6 is a different criterion. Check other software conventions rather than forcing height to equal cost. This feature SSE is not portfolio return variance/risk."
    },
    {
      "id": "l2ml-case18",
      "title": "Dùng cluster để nghiên cứu quỹ,không biến nó thành alpha|Use clusters for fund research without inventing alpha",
      "facts": "Bạn xây peer groups từ fee,size và leverage tại30/06/2026 để so chi phí quỹ. Một candidate partition có mean silhouette0,653734 trên bốn điểm minh họa. Đồng nghiệp muốn chọn một quỹ mỗi cluster và gọi danh mục đã đa dạng hóa;quỹ E mới xuất hiện tháng7 thì họ dự định refit cùng dữ liệu cuối năm rồi gán ngược tháng7. Hãy viết kế hoạch triển khai với alternative hợp lý.|You build fee/size/leverage peer groups using data available30/06/2026. The illustrative four-point partition has silhouette0.653734. A colleague proposes one fund per cluster as a diversified portfolio and plans to assign a July entrant by refitting with year-end data. Write a deployment plan with a reasonable alternative.",
      "answer": "Silhouette đo geometry,không đo returns/correlation hay alpha. Cho fee comparison,cần kiểm mandate,accounting,availability và scale;đối chiếu một sector/mandate peer baseline,kiểm membership stability qua windows và xử lýmissing/outliers trước. Cho portfolio,cần return covariance,stress/liquidity/cost/weight constraints riêng. E phải dùng thông tin đã có tại ngày quyết định;chọn refit theo lịch hoặc nearest frozen centroid như một extension được kiểm định,không refit bằng cuối năm rồi gán về quá khứ. Theo dõi đổi membership sau khi căn chỉnh labels,đặt tiêu chí review theo mục đích và giữ final test nếu dùng clusters trong dự báo/strategy. Lựa chọn gần nhất theo centroid dễ vận hành nhưng không được gọi là original agglomerative assignment.|Silhouette measures geometry,not return correlation or alpha. For fee comparisons,audit mandates,accounting,availability and scales;compare a mandate-based baseline and test membership/window sensitivity and data-quality rules. Portfolio allocation separately needs covariance,stress,liquidity,cost and weight constraints. Assign E using contemporaneously available information through scheduled refitting or a validated frozen-centroid extension,never future-year-end information. Align labels when monitoring membership and preserve a final test for downstream prediction/strategies. A convenient centroid extension is not an original agglomerative prediction rule."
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
    },
    {
      "id": "l2ml-q35",
      "question": "x = (0,4; 0,2), weights (2; −1), bias −0,1. Pre-activation?|x = (0.4; 0.2), weights (2; −1), bias −0.1. Pre-activation?",
      "options": [
        "0.6|0.6",
        "0.5|0.5",
        "0.9|0.9"
      ],
      "correct": 1,
      "explanation": "Tổng có weight rồi cộng bias cho 0,5.|The weighted sum plus bias gives 0.5.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q36",
      "question": "ReLU với pre-activation −0,2. Hidden output?|ReLU at pre-activation −0.2. Hidden output?",
      "options": [
        "-0.2|-0.2",
        "0.2|0.2",
        "0|0"
      ],
      "correct": 2,
      "explanation": "ReLU lấy maximum giữa zero và pre-activation.|ReLU takes the maximum of zero and pre-activation.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q37",
      "question": "Output score 0,4 đi qua sigmoid. Probability?|Output score 0.4 through a sigmoid. Probability?",
      "options": [
        "0.598687660112|0.598687660112",
        "0.4|0.4",
        "0.401312339888|0.401312339888"
      ],
      "correct": 0,
      "explanation": "Sigmoid khác chính score; output trong khoảng probability chưa chứng minh calibration.|The sigmoid differs from its score; a probability-range output does not establish calibration.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q38",
      "question": "Fully connected 2 inputs, 3 hidden neurons, 1 output, bias mỗi hidden/output. Parameters?|Fully connected 2 inputs, 3 hidden neurons, 1 output, bias per hidden/output. Parameters?",
      "options": [
        "9|9",
        "13|13",
        "10|10"
      ],
      "correct": 1,
      "explanation": "Đếm 6 hidden weights, 3 biases, 3 output weights và 1 bias.|Count 6 hidden weights, 3 biases, 3 output weights and 1 bias.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q39",
      "question": "Case mạng: y = 1, score 0,4, output weight 1,2, active ReLU, input 0,4. Gradient theo hidden weight?|Network case: y = 1, score 0.4, output weight 1.2, active ReLU, input 0.4. Hidden-weight gradient?",
      "options": [
        "-0.401312339888|-0.401312339888",
        "-0.200656169944|-0.200656169944",
        "-0.192629923146|-0.192629923146"
      ],
      "correct": 2,
      "explanation": "Chain rule nhân p − y với 1,2, 1 và 0,4 trên đường đang xét.|The chain rule multiplies p − y by 1.2, 1 and 0.4 along the specified path.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q40",
      "question": "Sigmoid-only, x = 2, y = 1, w = b = 0, cross-entropy không penalty. Gradient theo w?|Sigmoid-only, x = 2, y = 1, w = b = 0, unpenalized cross-entropy. Weight gradient?",
      "options": [
        "-1|-1",
        "-0.5|-0.5",
        "1|1"
      ],
      "correct": 0,
      "explanation": "p = 0,5; nhân p − y với input 2.|p = 0.5; multiply p − y by input 2.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q41",
      "question": "w ban đầu 0, gradient −1, plain SGD learning rate 0,1. Weight mới?|Initial w 0, gradient −1, plain SGD learning rate 0.1. New weight?",
      "options": [
        "-0.1|-0.1",
        "0.1|0.1",
        "1|1"
      ],
      "correct": 1,
      "explanation": "Trừ gradient âm làm weight tăng.|Subtracting a negative gradient increases the weight.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q42",
      "question": "Sau update w = 0,1, x = 2, bias 0. Sigmoid probability?|After updating w = 0.1, x = 2, bias 0. Sigmoid probability?",
      "options": [
        "0.524979187479|0.524979187479",
        "0.598687660112|0.598687660112",
        "0.549833997312|0.549833997312"
      ],
      "correct": 2,
      "explanation": "Score bằng 0,2 trước khi áp sigmoid.|The score is 0.2 before applying the sigmoid.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q43",
      "question": "Với y = 1, p = sigmoid(0,2), binary cross-entropy natural log?|At y = 1, p = sigmoid(0.2), natural-log binary cross-entropy?",
      "options": [
        "0.598138869382|0.598138869382",
        "0.69314718056|0.69314718056",
        "0.450166002688|0.450166002688"
      ],
      "correct": 0,
      "explanation": "Loss bằng âm log của p, khác 1 − p và Brier.|Loss is negative log p, unlike 1 − p or Brier.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q44",
      "question": "3 training documents, term có mặt trong 2. Smoothed IDF theo bài?|Three training documents, term present in two. Lesson smoothed IDF?",
      "options": [
        "1.405465108108|1.405465108108",
        "1.287682072452|1.287682072452",
        "2.098612288668|2.098612288668"
      ],
      "correct": 1,
      "explanation": "Dùng ln(4/3) + 1, đếm documents chứ không occurrences.|Use ln(4/3) + 1, counting documents rather than occurrences.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q45",
      "question": "Term count 2, training IDF ln(4/3) + 1; không vector normalization. Raw TF–IDF?|Term count 2, training IDF ln(4/3) + 1, no vector normalization. Raw TF–IDF?",
      "options": [
        "1.287682072452|1.287682072452",
        "0.575364144904|0.575364144904",
        "2.575364144904|2.575364144904"
      ],
      "correct": 2,
      "explanation": "Nhân raw count với IDF; L2-normalized output là quy ước khác.|Multiply raw count by IDF; L2-normalized output uses another convention.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q46",
      "question": "Hai rewards −2 và +5, discount factor 0,9. Discounted return hai bước?|Two rewards −2 and +5 at discount factor 0.9. Two-step discounted return?",
      "options": [
        "2.5|2.5",
        "3|3",
        "2.7|2.7"
      ],
      "correct": 0,
      "explanation": "Reward đầu không discount; reward sau nhân 0,9. Utility này không tự là phần trăm đầu tư.|The first reward is undiscounted; the second is multiplied by 0.9. This utility is not an investment percentage.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q47",
      "question": "Forest gross 10 bps, total one-way turnover 0,5, cost 5 bps/notional. Net edge bps?|Forest gross 10 bps, total one-way turnover 0.5, cost 5 bps/notional. Net edge in bps?",
      "options": [
        "5|5",
        "7.5|7.5",
        "9.5|9.5"
      ],
      "correct": 1,
      "explanation": "Trừ 0,5 lần 5 bps; không thêm factor hai.|Subtract 0.5 times 5 bps, without adding a factor two.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q48",
      "question": "Cùng forest, cost stress 10 bps/notional. Net edge bps?|Same forest at stressed cost 10 bps/notional. Net edge bps?",
      "options": [
        "0|0",
        "7.5|7.5",
        "5|5"
      ],
      "correct": 2,
      "explanation": "Gross 10 trừ turnover 0,5 lần cost 10.|Gross 10 less turnover 0.5 times cost 10.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q49",
      "question": "Backtest tại 31/12/2024, báo cáo period end cùng ngày nhưng công bố 20/02/2025. Xử lý?|Backtest at 31 December 2024, same report period end but release 20 February 2025. Treatment?",
      "options": [
        "Chưa dùng report này tại cutoff; chỉ dùng vintage đã available|Exclude this report at the cutoff; use an available vintage",
        "Dùng vì period end khớp ngày prediction và chỉ standardize trên train|Use it because period end matches prediction and scale only on training",
        "Dùng giá trị latest nhưng thêm gap theo số hàng để chữa mọi leakage|Use the latest value and a row-count gap to cure all leakage"
      ],
      "correct": 0,
      "explanation": "Publication availability khác period end; training-only scaling/gap không sửa việc dùng thông tin chưa công bố.|Release availability differs from period end; training-only scaling/gaps do not fix unavailable information.",
      "type": "application"
    },
    {
      "id": "l2ml-q50",
      "question": "Neural network train loss còn giảm sau epoch validation tốt nhất. Cách chọn final model?|Training loss keeps falling after the best validation epoch. How should the final model be selected?",
      "options": [
        "Theo training minimum vì gradient cập nhật từ training nên objective là đủ|Use the training minimum because gradients optimize training",
        "Theo stopping rule development đã định, sau đó test pipeline đã khóa|Follow the predefined development stopping rule, then test the frozen pipeline",
        "Theo final test tốt nhất sau mỗi epoch rồi gọi đó là untouched test|Use the best final-test epoch and still call the test untouched"
      ],
      "correct": 1,
      "explanation": "Early stopping là model selection trong development; final test không phải training monitor.|Early stopping is development model selection; the final test is not a training monitor.",
      "type": "application"
    },
    {
      "id": "l2ml-q51",
      "question": "Mạng có nhiều hidden layers. Có thể suy ra unsupervised không?|A network has multiple hidden layers. Does that imply unsupervised learning?",
      "options": [
        "Có nếu số hidden layers lớn hơn số outputs|Yes if hidden layers outnumber outputs",
        "Có nếu input là dữ liệu văn bản chưa chuẩn hóa|Yes if inputs are unscaled text",
        "Không; cần xem targets và training objective|No; inspect targets and the training objective"
      ],
      "correct": 2,
      "explanation": "Depth là kiến trúc, supervised/unsupervised là cách học theo mục tiêu/labels.|Depth is architecture; supervision depends on objectives/labels.",
      "type": "application"
    },
    {
      "id": "l2ml-q52",
      "question": "TF–IDF term risk cao trong một báo cáo. Kết luận có căn cứ?|A report has a high risk TF–IDF weight. Supported interpretation?",
      "options": [
        "Term nổi bật theo corpus/quy ước; cần ngữ cảnh và validation để suy sentiment hoặc return|Term prominence under the corpus/convention; context and validation are needed for sentiment or returns",
        "Công ty chắc default vì vocabulary đã fit bằng training|The company must default because vocabulary was fitted on training",
        "Giá cổ phiếu phải giảm vì IDF loại được mọi negation|The stock must fall because IDF removes all negation"
      ],
      "correct": 0,
      "explanation": "TF–IDF không tự hiểu no risk hoặc định giá tài sản; preprocessing đúng chưa đủ cho kết luận kinh tế.|TF–IDF does not automatically understand no risk or asset pricing; correct preprocessing is insufficient for an economic conclusion.",
      "type": "application"
    },
    {
      "id": "l2ml-q53",
      "question": "RL policy tốt trong simulator nhưng lịch sử thiếu nhiều actions. Bước tiếp phù hợp?|An RL policy works in simulation but historical data omit many actions. Appropriate next step?",
      "options": [
        "Giữ reward hiện tại và tăng số episodes để bảo đảm live profit|Keep rewards and increase episodes to guarantee live profits",
        "Kiểm simulator mismatch, support của actions và risk limits trước đánh giá ngoài mẫu/pilot|Assess simulator mismatch, action support and risk limits before out-of-sample evaluation or a pilot",
        "Đổi tên simulator return thành forecast accuracy để so với classifier|Rename simulation return as forecast accuracy for classifier comparison"
      ],
      "correct": 1,
      "explanation": "Sequential-policy evaluation cần assumptions về dynamics và dữ liệu; một trajectory reward không chứng minh expected live value.|Sequential policy evaluation needs dynamics/data assumptions; one trajectory does not establish expected live value.",
      "type": "application"
    },
    {
      "id": "l2ml-q54",
      "question": "Forest và neural cùng base net 7,5 bps nhưng stress net 5 và 3. Có đủ khẳng định forest luôn thắng?|Forest/neural both have base net 7.5 bps but stressed net 5/3. Does forest always win?",
      "options": [
        "Có vì stress case duy nhất đã thay mọi future regime|Yes because one stress case replaces all future regimes",
        "Chưa vì neural gross cao hơn nên neural phải thắng sau cost|No because higher neural gross requires it to win after cost",
        "Chưa; forest bền cost hơn trong giả định đã cho, còn uncertainty/test/capacity cần kiểm|Not established; forest is more cost-robust under the supplied assumptions, with uncertainty/test/capacity still to check"
      ],
      "correct": 2,
      "explanation": "So base/stress là decision evidence có điều kiện, không là thống kê đầy đủ hay future guarantee.|Base/stress comparisons are conditional decision evidence, not complete statistics or future guarantees.",
      "type": "application"
    },
    {
      "id": "l2ml-q55",
      "question": "Scores A0,B1,C4,D6,distance Euclidean1D. Khoảng cách cặp gộp đầu tiên?|Scores A0,B1,C4,D6,Euclidean1D. First merge pair distance?",
      "options": [
        "1|1",
        "2|2",
        "3|3"
      ],
      "correct": 0,
      "explanation": "AB có distance1,nhỏ nhất trong sáu pairs.|AB distance1 is minimal among six pairs.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q56",
      "question": "Sau khi có cụm AB và CD,single linkage distance giữa hai cụm?|After AB and CD form,their single-linkage distance?",
      "options": [
        "4,5|4.5",
        "3|3",
        "6|6"
      ],
      "correct": 1,
      "explanation": "Minimum trong4,6,3,5 là3,ở BC.|Minimum of4,6,3,5 is3 at BC.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q57",
      "question": "AB/CD có cross distances4,6,3,5. Complete linkage distance?|AB/CD cross-distances4,6,3,5. Complete-linkage distance?",
      "options": [
        "3|3",
        "4,5|4.5",
        "6|6"
      ],
      "correct": 2,
      "explanation": "Maximum cross-pair là6,không phải minimum hay average.|Largest cross-pair is6,not the minimum or average.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q58",
      "question": "AB/CD có cross distances4,6,3,5. Average linkage distance?|AB/CD cross-distances4,6,3,5. Average-linkage distance?",
      "options": [
        "4,5|4.5",
        "4|4",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Tổng18 chia4cross-pairs ra4,5.|Sum18 divided by4 cross-pairs gives4.5.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q59",
      "question": "Ward Euclidean:AB/CD sizes2/2,centroids0,5/5. ΔSSE khi gộp?|Euclidean Ward:AB/CD sizes2/2,centroids0.5/5. Incremental SSE?",
      "options": [
        "40,5|40.5",
        "20,25|20.25",
        "4,5|4.5"
      ],
      "correct": 1,
      "explanation": "Factor2×2/4 bằng1,nhân squared gap4,5².|Size factor2×2/4 is1 times squared gap4.5 squared.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q60",
      "question": "Scores0/1/4/6:hai cụm có SSE0,5/2 và final merge tăng20,25. SSE một cụm cuối?|Scores0/1/4/6:two group SSEs0.5/2,final increase20.25. Final one-group SSE?",
      "options": [
        "20,25|20.25",
        "25,25|25.25",
        "22,75|22.75"
      ],
      "correct": 2,
      "explanation": "Cộng0,5+2+20,25;đối chiếu squared deviations quanh mean2,75.|Add0.5+2+20.25;check deviations from overall mean2.75.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q61",
      "question": "Ward distance convention h=√(2ΔSSE),ΔSSE20,25. Final height?|Ward convention h=√(2ΔSSE),ΔSSE20.25. Final height?",
      "options": [
        "6,363961031|6.363961031",
        "4,5|4.5",
        "20,25|20.25"
      ],
      "correct": 0,
      "explanation": "Căn40,5;SSE cost vàheight không cùng đại lượng.|Square root40.5;SSE cost differs from height.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q62",
      "question": "Partition AB/CD,score B1,A0,C4,D6. Silhouette của B?|Partition AB/CD,scores B1,A0,C4,D6. B silhouette?",
      "options": [
        "0,5|0.5",
        "0,75|0.75",
        "0,8|0.8"
      ],
      "correct": 1,
      "explanation": "a1,b(3+5)/2=4,nên(4−1)/4=0,75.|a1,b(3+5)/2=4,so(4−1)/4=0.75.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q63",
      "question": "Scores AB/CD cho silhouettes0,8;0,75;3/7;7/11. Mean silhouette?|AB/CD sample silhouettes0.8,0.75,3/7,7/11. Mean silhouette?",
      "options": [
        "0,75|0.75",
        "0,8|0.8",
        "0,653733766|0.653733766"
      ],
      "correct": 2,
      "explanation": "Lấy mean bốn individual scores,không tính score từ pooled means.|Average individual scores rather than scoring pooled means.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q64",
      "question": "Cụm chỉ A0 vàB1 có centroid0,5. Within-cluster SSE?|Cluster of A0/B1 with centroid0.5. Within-cluster SSE?",
      "options": [
        "0,5|0.5",
        "1|1",
        "0,25|0.25"
      ],
      "correct": 0,
      "explanation": "Hai squared deviations0,25 cộng lại0,5;không chia n.|Two squared deviations0.25 sum to0.5;do not divide by n.",
      "type": "numerical"
    },
    {
      "id": "l2ml-q65",
      "question": "Cắt ởheight4:single final merge3,complete final6. Diễn giải nào đúng?|Cut at4:single final merge3,complete final6. Correct interpretation?",
      "options": [
        "Hai cây đều2clusters vì cutoff4 đồng nghĩa k2 trên4observations|Both have2 groups because cutoff4 means k2 on4 observations",
        "Single1cluster,complete2;cutoff không phải bound chung cho pairwise distances|Single1 group,complete2;a cutoff is not a common pairwise-distance bound",
        "Single2clusters,complete1 vì complete ưu tiên nhóm compact hơn|Single2 groups,complete1 because complete favors compact groups"
      ],
      "correct": 1,
      "explanation": "Single có chaining;ởcutoff4cụm chứa endpoints cách6. Định nghĩaheight khác theo linkage.|Single chains endpoints6 apart under cutoff4;height definitions differ by linkage.",
      "type": "application"
    },
    {
      "id": "l2ml-q66",
      "question": "Muốn dùng Ward với arbitrary correlation dissimilarities đã tính sẵn. Lựa chọn nào hợp lý?|You want Ward on arbitrary precomputed correlation dissimilarities. Defensible approach?",
      "options": [
        "Dùng Ward trực tiếp và đọc output như tăng Euclidean SSE trên original features|Use Ward directly and interpret it as Euclidean SSE increments on original features",
        "Bình phương mọi dissimilarity rồi dùng Ward,không cần kiểm geometry thêm|Square every dissimilarity and use Ward without further geometry checks",
        "Xác minh Euclidean representation phù hợp hoặc dùng linkage chấp nhận metric đã chọn|Verify an appropriate Euclidean representation or use a linkage compatible with the chosen metric"
      ],
      "correct": 2,
      "explanation": "Một transformation tùy ý không bảo đảm Euclidean geometry. Criterion vàmetric phải hợp nhau.|An arbitrary transformation does not establish Euclidean geometry;criterion and metric must agree.",
      "type": "application"
    },
    {
      "id": "l2ml-q67",
      "question": "Quỹ E mới xuất hiện sau fit;muốn gán cluster mà không dùng tương lai. Kế hoạch nào rõ ràng?|Fund E arrives after fitting;assign a group without future data. Which plan is explicit?",
      "options": [
        "Định trước refit theo lịch hoặc kiểm định frozen-centroid extension,ghi rõ khác agglomerative fit|Predefine scheduled refits or validate a frozen-centroid extension,disclosing its difference from agglomerative fitting",
        "Fit lại toàn universe vào cuối năm rồi giữ nhãn đó cho E tại ngày tham gia|Refit the year-end universe and use that label for E at its entry date",
        "Gọi fit_predict chỉ trên E và coi nhãn trả về tương đương nhãn của cây cũ|Call fit_predict on E alone and treat its label as equivalent to old-tree labels"
      ],
      "correct": 0,
      "explanation": "Clustering labels phụ thuộc fitted universe;extension cần quy tắc kiểm định riêng vàđúng data cutoff.|Labels depend on the fitted universe;extensions need their own validation and data cutoff.",
      "type": "application"
    },
    {
      "id": "l2ml-q68",
      "question": "Peer groups theo fee/size có silhouette cao. Trước phân bổ một quỹ mỗi cụm cần gì?|Fee/size peer groups have high silhouette. What is needed before allocating one fund per group?",
      "options": [
        "Giữ cut có silhouette cao nhất rồi dùng mỗi group cùng weight để hoàn tất risk check|Keep the highest-silhouette cut and equal-weight groups to finish the risk check",
        "Đánh giá return covariance,stress/liquidity/cost và mục tiêu riêng,ngoài geometry của peers|Assess return covariance,stress,liquidity,costs and the allocation objective beyond peer geometry",
        "Xếp nhãn cluster theo thứ tự trái phải rồi dùng thứ tự đó làm mức risk tăng dần|Order cluster IDs left-to-right and use that sequence as increasing risk levels"
      ],
      "correct": 1,
      "explanation": "Feature separation không chứng minh thấp correlation hay lợi nhuận;labels không phải ranks.|Feature separation proves neither low correlation nor profitability;labels are not ranks.",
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
    ],
    [
      "scikit-learn · supervised neural networks",
      "https://scikit-learn.org/stable/modules/neural_networks_supervised.html"
    ],
    [
      "D2L · multilayer perceptrons",
      "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html"
    ],
    [
      "D2L · backpropagation",
      "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html"
    ],
    [
      "D2L · cross-entropy background",
      "https://d2l.ai/chapter_linear-classification/softmax-regression.html"
    ],
    [
      "OpenAI Spinning Up · RL concepts",
      "https://spinningup.openai.com/en/latest/spinningup/rl_intro.html"
    ],
    [
      "CFA ·2026 Big Data Projects background;not2027 mapping",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/big-data-projects"
    ],
    [
      "scikit-learn · text feature extraction conventions",
      "https://scikit-learn.org/stable/modules/feature_extraction.html"
    ],
    [
      "scikit-learn · temporal splits and gap",
      "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
    ],
    [
      "St. Louis Fed · real-time vintages",
      "https://fred.stlouisfed.org/docs/api/fred/realtime_period.html"
    ],
    [
      "SciPy ·linkage definitions and Euclidean restrictions",
      "https://docs.scipy.org/doc/scipy/reference/generated/scipy.cluster.hierarchy.linkage.html"
    ],
    [
      "scikit-learn ·AgglomerativeClustering criteria and thresholds",
      "https://scikit-learn.org/stable/modules/generated/sklearn.cluster.AgglomerativeClustering.html"
    ],
    [
      "scikit-learn ·Ward distance convention",
      "https://scikit-learn.org/stable/modules/generated/sklearn.cluster.ward_tree.html"
    ],
    [
      "scikit-learn ·silhouette definition and limits",
      "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html"
    ]
  ],
  "reviewAnswer": "Một memo đầy đủ xác định decision, universe, target/horizon và ngày có thể dự báo; kiểm publication/vintage và label maturity trước khi chia temporal train/validation/test. Fit scaler, imputer, vocabulary/IDF và feature selection chỉ trong training fold. So baseline và candidates trên cùng labels/dates bằng metric phù hợp; với probabilities kiểm calibration, với strategy mô phỏng đối chiếu turnover/cost/capacity và uncertainty. Ghi search budget, hyperparameters, stopping rule và seed checks; khóa toàn bộ pipeline/position rules trước untouched test. Nếu đã dùng test để sửa model, khai báo và cần bằng chứng độc lập mới. Kết luận pilot có điều kiện, owner, monitoring/fallback; không suy ra guaranteed profits, official PSM completion hay complete2027 coverage.|A complete memo defines the decision, universe, target/horizon and prediction date; checks publication vintages and label maturity before temporal training/validation/test splits; and fits scaling, imputation, vocabulary/IDF and selection only within training folds. Compare baselines/candidates on matching labels/dates with suitable metrics, calibration for probabilities and turnover/cost/capacity/uncertainty for simulated strategies. Document search budget, hyperparameters, stopping and seed checks, then freeze pipeline/position rules before untouched testing. Disclose test-driven revisions and obtain new independent evidence. Recommend a conditional pilot with ownership, monitoring and fallback, without claiming guaranteed profits, official PSM completion or complete2027 coverage.",
  "hierarchy": {
    "points": [
      [
        "A",
        0
      ],
      [
        "B",
        1
      ],
      [
        "C",
        4
      ],
      [
        "D",
        6
      ]
    ],
    "cut": 4,
    "trees": [
      {
        "id": "single",
        "title": "Single linkage",
        "merges": [
          [
            0,
            1,
            1
          ],
          [
            2,
            3,
            2
          ],
          [
            4,
            5,
            3
          ]
        ],
        "groupsAtCut": 1
      },
      {
        "id": "complete",
        "title": "Complete linkage",
        "merges": [
          [
            0,
            1,
            1
          ],
          [
            2,
            3,
            2
          ],
          [
            4,
            5,
            6
          ]
        ],
        "groupsAtCut": 2
      }
    ],
    "distances": {
      "headers": [
        "Pair",
        "AB",
        "AC",
        "AD",
        "BC",
        "BD",
        "CD"
      ],
      "rows": [
        [
          "Distance",
          "1",
          "4",
          "6",
          "3",
          "5",
          "2"
        ]
      ]
    },
    "ward": {
      "headers": [
        "Merge",
        "ΔSSE",
        "SSE sau merge trong cụm mới|Merged-group SSE",
        "Ward height"
      ],
      "rows": [
        [
          "A + B",
          "0.5",
          "0.5",
          "1"
        ],
        [
          "C + D",
          "2",
          "2",
          "2"
        ],
        [
          "AB + CD",
          "20.25",
          "22.75",
          "6.363961"
        ]
      ]
    }
  }
};

function renderSection(id){
const lang=window.CFA_STUDY_CONTEXT?.lang||window.document?.documentElement?.lang||'vi',tr=s=>String(s).split('|')[lang==='en'?1:0]??String(s).split('|')[0],esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const table=(v,label)=>'<div class="textbook-table-wrap"><table aria-label="'+esc(tr(label))+'"><thead><tr>'+v.headers.map(h=>'<th scope="col">'+esc(tr(h))+'</th>').join('')+'</tr></thead><tbody>'+v.rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+esc(tr(x))+'</td>':'<th scope="row">'+esc(tr(x))+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
if(id==='l2ml-s27')return table(D.hierarchy.distances,'Sáu khoảng cách của dữ liệu giả lập|Six synthetic pairwise distances');
if(id==='l2ml-s29')return table(D.hierarchy.ward,'Ward cost và height trong ví dụ|Example Ward costs and heights');
if(id!=='l2ml-s28')return '';
return '<div data-hierarchy-plots="113" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px">'+D.hierarchy.trees.map(tree=>{
const y=h=>240-30*h,pos=D.hierarchy.points.map((p,i)=>({x:[80,160,260,340][i],h:0}));let branches='';
for(const [l,r,h]of tree.merges){const a=pos[l],b=pos[r];branches+='<path data-merge-height="'+h+'" d="M '+a.x+' '+y(a.h)+' V '+y(h)+' H '+b.x+' V '+y(b.h)+'" fill="none" stroke="currentColor" stroke-width="2"/>';pos.push({x:(a.x+b.x)/2,h});}
const label='l2ml-hc-'+tree.id+'-'+lang,description=tr('Cắt ở height4: |Cut at height4: ')+tree.groupsAtCut+tr(' cụm. Dữ liệu giả lập A0,B1,C4,D6.| groups. Synthetic scores A0,B1,C4,D6.');
return '<figure style="margin:0;padding:12px;border:1px solid #d4d4d8;border-radius:8px"><figcaption><strong>'+esc(tree.title)+'</strong></figcaption><svg role="img" aria-labelledby="'+label+'" viewBox="0 0 420 290" style="display:block;width:100%;height:auto;color:#18181b;font:12px Arial,sans-serif"><title id="'+label+'">'+esc(tree.title+'; '+description)+'</title><line x1="52" x2="52" y1="40" y2="240" stroke="#71717a"/>'+[0,1,2,3,4,5,6].map(h=>'<text x="44" y="'+(y(h)+4)+'" text-anchor="end">'+h+'</text>').join('')+branches+'<line x1="60" x2="380" y1="'+y(D.hierarchy.cut)+'" y2="'+y(D.hierarchy.cut)+'" stroke="#71717a" stroke-dasharray="5 4"/>'+D.hierarchy.points.map((p,i)=>'<text x="'+pos[i].x+'" y="260" text-anchor="middle">'+esc(p[0])+'</text>').join('')+'<text x="20" y="135" text-anchor="middle" transform="rotate(-90 20 135)">'+esc(tr('Linkage height|Linkage height'))+'</text><text x="380" y="112" text-anchor="end">'+esc(tr('Cut 4|Cut 4'))+'</text></svg><p>'+esc(description)+'</p></figure>';
}).join('')+'</div>';
}

const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const key='l2ml-ref'+i;b.sources[key]=r;return key;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,renderSection,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết kế hoạch chọn model: target,ngày dữ liệu,pipeline,validation,metric và test độc lập.|Write a model-selection plan:target,data dates,pipeline,validation,metric and independent test.',answer:D.reviewAnswer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Machine learning LevelII: phân loại/regression,overfitting,pipeline không leakage và kiểm định ngoài mẫu. LOS2027 còn chờ đối chiếu.|LevelII machine learning:classification/regression,overfitting,leakage-controlled pipelines and out-of-sample evaluation.2027 mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_ML={data:D,attachFormulas,renderSection};})();
