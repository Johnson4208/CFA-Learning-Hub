/* Original Level II development lesson; official 2027 LOS mapping remains pending. */
(function(){'use strict';if(window.CFA_LEVEL2_REGRESSION)return;const D={
  "id": "l2-multiple-regression-foundations",
  "level": "II",
  "batch": 100,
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
    ]
  ]
};
const b=window.CFA_TEXTBOOK,keys=D.refs.map((r,i)=>{const k='l2mr-ref'+i;b.sources[k]=r;return k;});const first=D.cases[0];b.chapters.quantitative[D.id]={title:D.title,sections:D.sections,worked:{facts:first.facts,answer:first.answer},workedExamples:D.cases.slice(1),question:'Viết memo quyết định dùng mô hình, cần bằng chứng gì và khi nào dừng?|Write a model-use memo: evidence needed and stop conditions?',answer:D.cases[2].answer,practice:D.questions,formulaRows:D.formulas,refs:keys};
(window.CFA_ADDITIONAL_UNITS??=[]).push({course:'quantitative',unit:{id:D.id,levels:['II'],title:D.title,lead:'Bài Level II đang phát triển: hồi quy có điều kiện, fit, kiểm định chung và chẩn đoán; phạm vi2027 còn chờ đối chiếu.|Level II development: conditional regression, fit, joint tests and diagnostics; 2027 scope mapping remains pending.',points:D.sections.map(s=>s.title),caseTitle:first.title,caseFacts:first.facts,caseQuestion:b.chapters.quantitative[D.id].question,solution:first.answer,source:D.refs[0][1]}});
function attachFormulas(){const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;for(const f of D.formulas)if(!rows.some(r=>r.id===f.id))rows.push(f);}
window.CFA_LEVEL2_REGRESSION={data:D,attachFormulas};})();
