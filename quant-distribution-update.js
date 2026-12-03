/* Original clarification of selected December2026 deltas; not a new official module or academic certification. */
(function(){
'use strict';
if(window.CFA_QUANT_DISTRIBUTION_UPDATE)return;
const D={
  "id": "quant-distribution-delta-2027",
  "batch": 92,
  "checkedOn": "2026-12-03",
  "refs": [
    [
      "CFA · 2027 scope",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata; local wording ambiguity recorded",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ],
    [
      "Columbia · Sigman 2006 GBM notes; log-drift convention",
      "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
    ],
    [
      "Columbia · Whitt 2007 notes; price/log drift distinction",
      "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
    ]
  ],
  "sections": [
    {
      "unit": "probability",
      "id": "qd-support",
      "title": "Cập nhật 2027 · Log return không bị chặn, giá vẫn dương|2027 clarification · Unbounded log returns, positive prices",
      "text": "Với giá đầu và cuối dương, log price return là ln(P₁/P₀), còn simple price return bằng exp(log return)−1. Log return có thể là bất kỳ số thực; simple return của vị thế long không leverage với giá dương nằm trên−100%, nhưng có thể lớn tùy ý. Giá dương không buộc log return dương. Một log return rất âm đưa giá về gần 0, không xuống giá âm; exact total loss P₁=0 không có log hữu hạn và cần mô hình có default atom nếu muốn biểu diễn đúng. Không nói mọi log return phải normal: đó là giả định phân phối bổ sung. Công thức giá này bỏ cổ tức; nếu dùng total return, cần chuỗi gross wealth/index có reinvestment và quyền dòng tiền nhất quán. Đính chính 6/11 sửa cách gọi log return bị chặn; ở đây hỗ trợ và giả định được nêu riêng.|With positive initial and final prices, log price return is ln(P₁/P₀), while simple price return is exp(log return)−1. Log returns can take any real value; an unlevered long position with positive prices has simple return above−100%, with no finite upper bound. Positive price does not require positive log return. Very negative log returns approach zero price without producing negative prices. Exact total loss has no finite log and requires an additional default atom if modeled explicitly. Normality is a further assumption, not a property of every log return. These price formulas exclude dividends; total-return use requires a consistent reinvested wealth/index series. The 6 November correction motivates distinguishing support from distribution assumptions."
    },
    {
      "unit": "probability",
      "id": "qd-moments",
      "title": "Mean của log khác log của mean|Mean of logs differs from log of the mean",
      "text": "Nếu ln(X) có phân phối normal với mean m và variance v, X dương theo lognormal: median exp(m), mean exp(m+v/2). Khi v>0, mean lớn hơn median vì exponential là hàm lồi; không phải vì mỗi đường giá đều tăng. m là mean log level, không phải giá, v là variance chứ không phải standard deviation. Nếu v=0, hai đại lượng trùng; nếu volatility lớn hơn mà m cố định, mean tăng nhưng không tự làm lựa chọn đầu tư tốt hơn, vì tails và mục tiêu vẫn quan trọng. Cụm “giá có mean 6%” thiếu định nghĩa: cần biết đó là return đơn, mean log rate hay drift liên tục. Median từ một kịch bản Z=0 của normal log không tự là expected price. Hãy viết rõ biến ngẫu nhiên, kỳ, đơn vị và tham số trước khi thay số.|If ln(X) is normal with mean m and variance v, positive lognormal X has median exp(m) and mean exp(m+v/2). For v>0 the mean exceeds the median because exponentiation is convex, not because every path rises. m is the log-level mean, not a price, and v is variance rather than standard deviation. At v=0 they coincide. Increasing volatility at fixed m raises the mean but does not automatically improve suitability; tails and goals remain. “Mean return 6%” needs a convention: simple return, mean log rate or continuous price drift. A Z=0 normal-log scenario is not automatically expected price. Specify variable, period, units and parameters before calculating."
    },
    {
      "unit": "probability",
      "id": "qd-conventions",
      "title": "Hai quy ước drift: đổi ký hiệu là chưa đủ|Two drift conventions require an explicit bridge",
      "text": "Gọi a là mean log-return rate mỗi năm và σ là log volatility mỗi căn năm. Trong GBM, ln(ST/S₀) có mean aT, variance σ²T; khi đó E(ST)=S₀ exp((a+σ²/2)T). Nếu thay vào đó μ là instantaneous proportional price drift trong dS/S=μdt+σdW, thì a=μ−σ²/2 và E(ST)=S₀ exp(μT). Cùng chữ μ ở hai nguồn không bảo đảm cùng định nghĩa; ghi rõ tên tham số hơn là nhớ máy móc dấu cộng/trừ. Với S₀=80, σ 25%, T 2: μ 6% cho mean 90,199748 và median 84,734822; a 6% cho mean 96,017132 và median 90,199748. Hai kết quả khác nhau vì hai giả định khác, không vì một cách làm tròn. Đổi a sang μ bằng a+σ²/2 nếu muốn so cùng process.|Let a be annual mean log-return rate and σ log volatility per square-root year. Under GBM, ln(ST/S₀) has mean aT and variance σ²T, so E(ST)=S₀ exp((a+σ²/2)T). If μ instead denotes instantaneous proportional price drift in dS/S=μdt+σdW, then a=μ−σ²/2 and E(ST)=S₀ exp(μT). The same symbol μ in two sources need not mean the same quantity. With S₀=80, σ 25%, T 2, price drift μ 6% gives mean 90.199748 and median 84.734822; log drift a 6% gives mean 96.017132 and median 90.199748. Different assumptions, not rounding, produce the difference. Convert a to μ by adding σ²/2 to compare the same process."
    },
    {
      "unit": "probability",
      "id": "qd-aggregation",
      "title": "Cộng theo thời gian khác cộng theo trọng số danh mục|Time aggregation differs from portfolio weighting",
      "text": "Log returns cộng qua các kỳ liên tiếp vì các gross returns nhân với nhau. +25% rồi−20% cho gross 1,25 × 0,8=1, cumulative simple return 0 và tổng log 0; arithmetic mean hai simple returns vẫn 2,5%, không là tăng trưởng kép. Trong một kỳ, portfolio simple return là bình quân theo beginning weights khi không có flow ngoài và cùng basis. Portfolio log return là log của gross portfolio return, không là bình quân log của holdings. Weights 50/50, asset returns+50%/−50% cho portfolio simple và log đều 0; average constituent logs≈−0,143841 khác 0. Khi tính variance của tổng log returns, phải cộng covariance các kỳ; quy tắc vol√T cần giả định increments độc lập/không tương quan và variance scale phù hợp, không áp cho mọi chuỗi tài chính.|Consecutive log returns add because gross returns multiply. Returns+25% then−20% give gross 1.25 × 0.8=1, zero cumulative simple return and zero total log return, while their arithmetic simple-return mean is 2.5%. Within one period, portfolio simple return uses beginning weights with no external flows and matching bases. Portfolio log return is the log of gross portfolio return, not average constituent logs. Equal weights with returns+50%/−50% give zero portfolio simple/log returns, but average constituent logs≈−0.143841. Variance across periods includes covariances; square-root-of-time volatility needs suitable independent/uncorrelated increments and variance scaling rather than universal use."
    },
    {
      "unit": "probability",
      "id": "qd-binomial",
      "title": "Binomial skew: nhìn phía đuôi, không chỉ nhìn p|Binomial skew follows the tail direction",
      "text": "Với X đếm successes trong n trials độc lập cùng p, mean np và variance np(1−p). Khi 0<p<1, skewness=(1−2×p)/√(np(1−p)): p<0,5 lệch phải, p>0,5 lệch trái, p=0,5 đối xứng. Với n 10, p 0,2, mean 2, variance 1,6 và skew≈+0,474342; phân phối tập trung gần số success thấp với đuôi hướng về count cao. p 0,8 phản chiếu cho skew âm cùng độ lớn. Ở p 0 hoặc 1, count chắc chắn, variance 0 và standardized skew không xác định; không chia 0 rồi báo vô hạn như một shape hợp lệ. Đính chính 26/10 đảo hướng skew ở bản cũ. Điều kiện độc lập/cùng p cũng phải được kiểm; defaults cùng chịu recession có thể không binomial.|For X counting successes in n independent equal-p trials, mean is np and variance np(1−p). For 0<p<1, skewness=(1−2×p)/√(np(1−p)): p<0.5 is right-skewed, p>0.5 left-skewed, and p=0.5 symmetric. With n 10, p 0.2, mean 2, variance 1.6 and skew≈+0.474342; low counts dominate with a tail toward high counts. At p 0.8 the distribution reflects with negative skew. At p 0 or 1 the count is certain, variance zero and standardized skew undefined. Do not divide by zero and report a meaningful shape. The 26 October correction motivates the direction check. Independence and equal probabilities still require scrutiny; recession-linked defaults may not be binomial."
    },
    {
      "unit": "model-governance",
      "id": "qd-read-input",
      "title": "Đọc đề và nguồn: giữ nguyên định nghĩa tham số|Read prompts and sources without silently changing parameter definitions",
      "text": "Một mô phỏng cần nêu process, currency, time unit, drift convention, volatility và loại measure đang dùng. Đính chính 17/11 mô tả mean của log returns, trong khi phép triển khai ở lời giải dùng dạng μ−σ²/2 và expected price theo price drift μ. Learning Hub ghi nhận điểm mơ hồ giữa wording và convention đó, không âm thầm coi hai mean là một. Dùng ví dụ tự tạo với nhãn rõ a hoặc μ, đối chiếu hai bộ notes Columbia có quy ước được định nghĩa. Nếu đề nguồn chỉ ghi “mean” thiếu biến, nêu giả định và kiểm lại bản LES/đính chính hiện hành trước kết luận. Đây không là xác nhận toàn bộ case thay thế ở PDF ngoài; case đó chưa được đọc trọn trong đợt này. Không tái bản câu hỏi hoặc bảng chính thức.|A simulation must state process, currency, time units, drift convention, volatility and measure. The 17 November wording describes a mean of log returns while its solution uses the μ−σ²/2 form and expected price associated with price drift μ. Learning Hub records this wording/convention ambiguity rather than silently equating the means. Original examples explicitly label a or μ and compare two Columbia notes with declared conventions. When a source only says “mean,” state the assumption and check the current LES/erratum before concluding. This is not a verification of the full externally linked replacement case, which was not fully retrieved in this batch. No official question or table is reproduced."
    },
    {
      "unit": "model-governance",
      "id": "qd-scenario",
      "title": "Z=0 là median trong GBM, không phải mean giá|Z=0 gives the GBM median, not the price mean",
      "text": "Khi log price normal và σ>0, đặt Z=0 cho giá ở median. Giá kỳ vọng cao hơn vì tích phân trên toàn phân phối, không bằng một draw “trung bình” sau nonlinear transformation. Với price drift μ 6%, σ 25%, T 2, S_0=80, Z 0 cho 84,734822 nhưng mean 90,199748. Tăng số Monte Carlo draws có thể đưa sample mean về expectation theo model nếu sampling phù hợp; không biến median thành mean và không sửa drift sai. Probability SE≈√(p(1−p)/N) là sampling error cho Bernoulli paths độc lập, không bao gồm model risk; quadruple N mới giảm SE một nửa. Nếu estimated p=0 hoặc 1 từ mẫu nhỏ, SE plug-in 0 không chứng minh xác suất thật chắc chắn. Kiểm units, convergence, seeds và dữ liệu trước khi tin report.|For normal log price with positive volatility, Z=0 yields the median. Expected price integrates the entire distribution and is not one “average” draw passed through a nonlinear transformation. With price drift μ 6%, σ 25%, T 2, S_0=80, Z 0 gives 84.734822 but the mean is 90.199748. More suitable Monte Carlo draws can move the sample mean toward the model expectation; they do not turn a median into a mean or fix a wrong drift. Probability SE≈√(p(1−p)/N) describes sampling error for independent Bernoulli paths, not model risk. Quadrupling N halves SE. Plug-in SE zero from estimated p 0 or 1 in a small sample does not prove certainty. Check units, convergence, seeds and data."
    },
    {
      "unit": "model-governance",
      "id": "qd-model-limits",
      "title": "Process giả lập không là dự báo hay pricing measure mặc định|A process assumption is not a forecast or an automatic pricing measure",
      "text": "GBM cố định μ, σ cho giá dương liên tục và log increments normal, độc lập theo mô hình. Nó không tự có jumps, default về 0, stochastic volatility hoặc liquidity freeze. Physical drift cho dự báo khác risk-neutral drift dùng trong định giá có điều kiện thị trường; không thay μ bằng risk-free chỉ vì tiện. Đặc điểm volatility clustering hoặc serial dependence làm giả định scaling cần xem lại. Một công cụ tính đúng E(ST) vẫn có thể trả lời sai câu hỏi nếu khách cần xác suất đủ tiền đúng ngày, median hoặc tail. Report phải ghi model/convention, dữ liệu, sensitivity và giới hạn; benchmark thực tế cần cùng basis dividend/fees/currency. Công thức chuẩn hóa không miễn kiểm chứng mô hình hay làm biến mất bất định.|Constant-parameter GBM gives continuous positive prices and independent normal log increments under the model. It does not automatically represent jumps, default at zero, stochastic volatility or liquidity freezes. Physical forecast drift differs from risk-neutral pricing drift under market assumptions; do not replace μ with risk-free merely for convenience. Volatility clustering or serial dependence requires revisiting scaling. A correct E(ST) can answer the wrong question if the client needs dated funding probability, a median or a tail. Report conventions, data, sensitivity and limitations, and align dividend, fee and currency bases. Correct arithmetic does not validate the model or remove uncertainty."
    },
    {
      "unit": "tvm",
      "id": "qd-option",
      "title": "Giá trị linh hoạt là chênh lệch với baseline cùng cơ sở|Flexibility value is incremental to a consistent baseline",
      "text": "Khi so dự án có quyền linh hoạt với dự án không có quyền, dùng cùng ngày định giá, chi, risk và tập thông tin. Chênh NPV_flexible−NPV_baseline là giá trị tăng thêm theo mô hình, không phải hai “outcomes” riêng để cộng cả chênh và option PV lần nữa. Ví dụ giả lập NPV có quyền trì hoãn 2,4 triệu, baseline−1,1 triệu cho incremental 3,5 triệu; không phải 1,3 triệu. Nếu tập lựa chọn linh hoạt chứa baseline và không có chi phí mua quyền thêm, giá trị gross của quyền không âm theo lựa chọn tối ưu; nếu kết quả âm, kiểm mô hình/cost/baseline. Muốn net value sau phí mua quyền phải trừ phí riêng, tránh đếm trong NPV rồi trừ lại. Đây áp dụng nguyên tắc nhất quán từ đính chính 25/11 bằng số tự tạo, không tái bản ví dụ CFA.|Compare flexible and inflexible projects on the same valuation date, cost, risk and information basis. NPV_flexible−NPV_baseline is incremental model value, not two outcomes allowing both the increment and option PV to be added again. A fictional flexible NPV 2.4 million versus baseline−1.1 million gives increment 3.5 million, not 1.3 million. If the flexible choice set includes the baseline and excludes an additional option-acquisition cost, gross option value is nonnegative under optimal choice; negative results require checking costs, baseline or modeling. Net value subtracts acquisition cost separately without double counting it inside both NPVs. This applies the 25 November consistency principle with original numbers rather than reproducing the official example."
    }
  ],
  "formulas": [
    {
      "c": "quantitative",
      "u": "tvm",
      "id": "qd-simple-from-log",
      "name": "Từ log return về simple return|Simple return from log return",
      "eq": "R=exp(r_log)−1",
      "vars": "R là simple return, r_log là log gross return cùng kỳ. Gross return phải dương; công thức price-only nếu không tái đầu tư phân phối.|R is simple return, r_log log gross return on the same period. Gross return must be positive; price-only absent reinvested distributions.",
      "example": "Log(1,25)+log(0,8)=0 cho cumulative simple 0.|Log(1.25)+log(0.8)=0 gives cumulative simple 0.",
      "trap": "Exact total loss không có finite log return.|Exact total loss has no finite log return."
    },
    {
      "c": "quantitative",
      "u": "probability",
      "id": "qd-drift-bridge",
      "name": "Nối price drift với mean log rate|Price-drift to mean-log-rate bridge",
      "eq": "a=μ−frac(σ²;2)",
      "vars": "a mean log-return rate/năm; μ instantaneous proportional price drift/năm trong GBM; σ annual log volatility, cùng process/currency.|a is annual mean log-return rate, μ annual instantaneous proportional price drift in GBM, σ annual log volatility, same process/currency.",
      "example": "μ 6%, σ 25% cho a 2,875%; ngược lại a 6% cho μ 9,125%.|μ 6%, σ 25% give a 2.875%; conversely a 6% gives μ 9.125%.",
      "trap": "Không trừ variance adjustment lần nữa nếu đầu vào đã là a.|Do not subtract the variance adjustment again when input is already a."
    },
    {
      "c": "quantitative",
      "u": "probability",
      "id": "qd-price-mean-log",
      "name": "Mean giá khi đầu vào là mean log rate|Price mean from mean log-return rate",
      "eq": "E(S_T)=S_0×exp((a+frac(σ²;2))×T)",
      "vars": "S₀>0 giá đầu, T≥0 năm, a mean log rate/năm, σ annual log vol; log increment normal với variance σ²T, không cổ tức/flow.|S₀>0 initial price, T≥0 years, a annual mean log rate, σ annual log volatility; normal log increment variance σ²T, no dividends/flows.",
      "example": "S₀=80, a 6%, σ 25%, T 2 cho 96,017132.|S₀=80, a 6%, σ 25%, T 2 give 96.017132.",
      "trap": "Nếu đầu vào là price drift μ thì dùng exp(μT), không cộng thêm σ²/2.|If input is price drift μ, use exp(μT) without anotherσ²/2 adjustment."
    },
    {
      "c": "quantitative",
      "u": "probability",
      "id": "qd-price-median",
      "name": "Median giá từ mean log rate|Price median from mean log-return rate",
      "eq": "Med(S_T)=S_0×exp(a×T)",
      "vars": "S₀>0, T≥0, a mean log rate; normal log increments, same currency. Với price drift μ thì thay a=μ−σ²/2.|S₀>0, T≥0, a mean log rate, normal log increments, matching currency. With price drift μ substitute a=μ−σ²/2.",
      "example": "S₀=80, price drift 6%, σ 25%, T 2 cho 84,734822.|S₀=80, price drift 6%, σ 25%, T 2 give 84.734822.",
      "trap": "Z=0 cho median trong mô hình, không mean khi σ>0.|Z=0 gives the model median, not the mean whenσ>0."
    },
    {
      "c": "quantitative",
      "u": "model-governance",
      "id": "qd-price-mean-mu",
      "name": "Mean giá từ price drift|Price mean from price drift",
      "eq": "E(S_T)=S_0×exp(μ×T)",
      "vars": "μ là GBM price drift, không phải mean log rate; S₀>0, T≥0, σ volatility cố định theo process, không cổ tức.|μ is GBM price drift, not mean log rate; S₀>0, T≥0, constant process volatility, no dividends.",
      "example": "S₀=80, μ 6%, T 2 cho 90,199748 với mọiσ trong đúng convention này.|S₀=80, μ 6%, T 2 give 90.199748 for any σ under this convention.",
      "trap": "Mean không là assured outcome hoặc risk-free return.|The mean is neither assured outcome nor a risk-free return."
    },
    {
      "c": "quantitative",
      "u": "model-governance",
      "id": "qd-price-variance",
      "name": "Variance giá dưới GBM|GBM price variance",
      "eq": "Var(S_T)=S_0²×exp(2×μ×T)×(exp(σ²×T)−1)",
      "vars": "S₀ price tiền, μ price drift/năm, σ log vol annual, T năm; Var đơn vị giá tiền bình phương, khác variance log return.|S₀ is monetary price, μ annual price drift, σ annual log volatility, T years; variance has squared-price units, unlike log-return variance.",
      "example": "S₀=80, μ 6%, σ 25%, T 2 cho 1083,295090.|S₀=80, μ 6%, σ 25%, T 2 give 1083.295090.",
      "trap": "Không báo σ²T=0,125 như variance tiền của giá.|Do not report log variance σ²T=0.125 as monetary price variance."
    },
    {
      "c": "quantitative",
      "u": "probability",
      "id": "qd-binomial-skew",
      "name": "Skewness binomial|Binomial skewness",
      "eq": "γ_1=frac(1−2×p;√(n×p×(1−p)))",
      "vars": "n số trials nguyên dương,0<p<1 xác suất success độc lập/cùng p; γ₁ standardized skewness không đơn vị.|n is a positive integer trial count,0<p<1 equal independent success probability; γ₁ is dimensionless standardized skewness.",
      "example": "n 10, p 0,2 cho+0,474342; p 0,8 cho−0,474342.|n 10, p 0.2 give+0.474342; p 0.8 gives−0.474342.",
      "trap": "p 0/1 làm variance 0 và skew chuẩn hóa không xác định.|p 0/1 give zero variance and undefined standardized skewness."
    },
    {
      "c": "quantitative",
      "u": "tvm",
      "id": "qd-flex-increment",
      "name": "Giá trị linh hoạt tăng thêm|Incremental flexibility value",
      "eq": "ΔV=NPV_flexible−NPV_baseline",
      "vars": "Hai NPV cùng date, currency, cost/risk basis; ΔV là chênh giá trị, không cộng thêm option PV nếu đã được định giá trong NPV flexible.|The NPVs share date, currency, cost/risk basis; ΔV is incremental value, not another option PV to add when already included in flexible NPV.",
      "example": "NPV flexible 2,4 triệu, baseline−1,1 triệu cho ΔV 3,5 triệu.|Flexible NPV 2.4 million, baseline−1.1 million giveΔV 3.5 million.",
      "trap": "Phí mua quyền tính riêng theo convention, tránh đếm hai lần.|Treat acquisition cost under the stated convention without double counting."
    }
  ],
  "concepts": [
    {
      "course": "quantitative",
      "lesson": "probability",
      "id": "qd-drift-convention",
      "title": "Mean log rate và price drift|Mean log rate versus price drift",
      "preview": "Mean log rate a và price drift μ nối bằng a=μ−σ²/2 trong GBM|Mean log rate a and price drift μ satisfy a=μ−σ²/2 under GBM",
      "text": "Mean log rate a và price drift μ nối bằng a=μ−σ²/2 trong GBM. Tên ký hiệu không đủ; phải nêu variable, process và kỳ.|Mean log rate a and price drift μ satisfy a=μ−σ²/2 under GBM. Symbols alone are insufficient; state variable, process and period.",
      "example": "Price drift 6% khác mean log rate 6% khi σ 25%.|Price drift 6% differs from mean log rate 6% at σ 25%.",
      "aliases": [
        "mean log-return rate",
        "price drift",
        "drift convention"
      ],
      "related": [
        "geometric-brownian-motion",
        "qd-mean-median"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    },
    {
      "course": "quantitative",
      "lesson": "probability",
      "id": "qd-log-support",
      "title": "Hỗ trợ của log return|Log-return support",
      "preview": "Giá dương cho log price return hữu hạn có thể âm hoặc dương và không có bound hữu hạn|Positive prices give finite log price returns that can be negative or positive with no finite bounds",
      "text": "Giá dương cho log price return hữu hạn có thể âm hoặc dương và không có bound hữu hạn. Exact loss 100% cần xử lý riêng. Normality là giả định thêm.|Positive prices give finite log price returns that can be negative or positive with no finite bounds. Exact total loss needs separate treatment. Normality is an additional assumption.",
      "example": "Giá 100→1 cho log return âm lớn nhưng giá vẫn dương.|Price 100→1 gives a large negative log return while price remains positive.",
      "aliases": [
        "log-return support",
        "positive price support"
      ],
      "related": [
        "lognormal-distribution",
        "qd-log-time-portfolio"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    },
    {
      "course": "quantitative",
      "lesson": "tvm",
      "id": "qd-log-time-portfolio",
      "title": "Log qua thời gian và danh mục|Log time versus portfolio aggregation",
      "preview": "Cộng log qua kỳ liên tiếp, nhưng trong một kỳ phải lấy log của gross portfolio return; không cộng constituent logs theo weight như simple returns.|Add logs over consecutive periods; within one period take the log of gross portfolio return rather than weight constituent logs as simple returns.",
      "text": "Cộng log qua kỳ liên tiếp, nhưng trong một kỳ phải lấy log của gross portfolio return; không cộng constituent logs theo weight như simple returns.|Add logs over consecutive periods; within one period take the log of gross portfolio return rather than weight constituent logs as simple returns.",
      "example": "50/50 returns+50%/−50% cho log portfolio 0, khác average logs−0,143841.|50/50 returns+50%/−50% give portfolio log 0, unlike average logs−0.143841.",
      "aliases": [
        "log-return aggregation",
        "portfolio log return"
      ],
      "related": [
        "qd-log-support",
        "qd-mean-median"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    },
    {
      "course": "quantitative",
      "lesson": "probability",
      "id": "qd-mean-median",
      "title": "Mean và median lognormal|Lognormal mean versus median",
      "preview": "Exponentiation làm mean và median khác khi variance log dương|Exponentiation separates mean and median with positive log variance",
      "text": "Exponentiation làm mean và median khác khi variance log dương. Một Z 0 scenario là median trong GBM, không expected price.|Exponentiation separates mean and median with positive log variance. A GBM Z 0 scenario is the median, not expected price.",
      "example": "S_0=80, price drift 6%, σ 25%, T 2: median 84,734822, mean 90,199748.|S_0=80, price drift 6%, σ 25%, T 2: median 84.734822, mean 90.199748.",
      "aliases": [
        "lognormal mean median",
        "Jensen mean median"
      ],
      "related": [
        "lognormal-distribution",
        "qd-drift-convention"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    },
    {
      "course": "quantitative",
      "lesson": "probability",
      "id": "qd-binomial-direction",
      "title": "Hướng skew binomial|Binomial skew direction",
      "preview": "Với 0<p<1 và n>0, p<0,5 lệch phải, p>0,5 lệch trái, p=0,5 đối xứng|With 0<p<1 and n>0, p<0.5 is right-skewed, p>0.5 left-skewed, p=0.5 symmetric",
      "text": "Với 0<p<1 và n>0, p<0,5 lệch phải, p>0,5 lệch trái, p=0,5 đối xứng. Degenerate p 0/1 không có standardized skew.|With 0<p<1 and n>0, p<0.5 is right-skewed, p>0.5 left-skewed, p=0.5 symmetric. Degenerate p 0/1 have no standardized skew.",
      "example": "n 10, p 0,2 tập trung count thấp với đuôi count cao.|n 10, p 0.2 concentrate at low counts with a high-count tail.",
      "aliases": [
        "binomial skewness",
        "binomial skew direction"
      ],
      "related": [
        "qd-log-support"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    },
    {
      "course": "quantitative",
      "lesson": "tvm",
      "id": "qd-incremental-option",
      "title": "Giá trị quyền theo baseline|Option value relative to baseline",
      "preview": "Giá trị thêm từ flexibility là chênh hai valuation cùng cơ sở; không cộng chênh rồi cộng quyền đã nằm trong đó lần nữa.|Incremental flexibility is the difference between consistently based valuations; do not add an option already included in that difference again.",
      "text": "Giá trị thêm từ flexibility là chênh hai valuation cùng cơ sở; không cộng chênh rồi cộng quyền đã nằm trong đó lần nữa.|Incremental flexibility is the difference between consistently based valuations; do not add an option already included in that difference again.",
      "example": "2,4−(−1,1)=3,5 triệu, không 1,3 triệu.|2.4−(−1.1)=3.5 million, not 1.3 million.",
      "aliases": [
        "incremental flexibility value",
        "real option baseline"
      ],
      "related": [
        "qd-log-time-portfolio"
      ],
      "refs": [
        [
          "CFA · 2027 scope",
          "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
        ],
        [
          "CFA · December 2026 errata; local wording ambiguity recorded",
          "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
        ],
        [
          "Columbia · Sigman 2006 GBM notes; log-drift convention",
          "https://www.columbia.edu/~ks20/FE-Notes/4700-07-Notes-GBM.pdf"
        ],
        [
          "Columbia · Whitt 2007 notes; price/log drift distinction",
          "https://columbia.edu/~ww2040/4701Sum07/lec0820.pdf"
        ]
      ],
      "crossLink": true
    }
  ],
  "cases": [
    {
      "unit": "probability",
      "id": "qd-case-conventions",
      "title": "Case · Cùng con số 6%, hai định nghĩa|Case · The same 6%, two definitions",
      "facts": "Hai báo cáo cùng dùng GBM không cổ tức, giá hiện tại 80 USD, độ biến động log 25% mỗi căn năm, kỳ hạn 2 năm. Báo cáo A ghi μ = 6% là drift tỷ lệ của giá; báo cáo B ghi a = 6% là tốc độ trung bình log return. Bạn phải duyệt dự báo cho khách hàng: hai con số 6% có thể dùng thay nhau không? Hãy xác định mean và variance của log increment trước khi tính mean/median giá.|Two reports use dividend-free GBM, current price USD 80, log volatility 25% per square-root year and a two-year horizon. Report A defines μ = 6% as proportional price drift; report B defines a = 6% as mean log-return rate. You must approve a client forecast. Are the two 6% inputs interchangeable? Identify log-increment mean and variance before price mean/median.",
      "answer": "A: a = 2,875%/năm; log increment có mean 0,0575 và variance 0,125; median giá 84,734822 USD, mean giá 90,199748 USD. B: log increment có mean 0,12 và variance 0,125; median 90,199748 USD, mean 96,017132 USD. B tương đương μ = 9,125%, nên mô tả một quá trình khác A. Kết luận: yêu cầu người lập báo cáo ghi định nghĩa drift; không đổi công thức chỉ để khớp kết quả và không điều chỉnh variance hai lần.|A: a = 2.875% annually; log increment mean 0.0575 and variance 0.125; price median USD 84.734822 and mean USD 90.199748. B: log increment mean 0.12 and variance 0.125; median USD 90.199748 and mean USD 96.017132. B corresponds to μ = 9.125%, so it describes a different process. Require an explicit drift definition; do not change formulas to fit an answer or apply the variance adjustment twice."
    },
    {
      "unit": "tvm",
      "id": "qd-case-aggregation",
      "title": "Case · Qua kỳ khác cùng kỳ|Case · Across periods versus within a period",
      "facts": "Bạn kiểm tra hai bảng hiệu suất không có phí hay dòng tiền ngoài. A: một tài sản tăng 25% kỳ đầu rồi giảm 20% kỳ sau. B: trong một kỳ, hai tài sản có tỷ trọng đầu kỳ 50/50 lần lượt tăng 50% và giảm 50%. Một đồng nghiệp cộng log returns theo trọng số trong cả hai bảng. Bước nào cần sửa?|You review two performance reports with no fees or external flows. A: one asset rises 25% then falls 20% over consecutive periods. B: two assets with 50/50 beginning weights return +50% and −50% during one period. A colleague weights and adds log returns in both reports. Which step needs correction?",
      "answer": "A: gross return 1,25 × 0,8 = 1; cumulative simple return và tổng log return đều 0. Trung bình số học của simple returns là 2,5%, không phải tăng trưởng kép. B: gross portfolio return = 0,5 × 1,5 + 0,5 × 0,5 = 1, nên simple/log return đều 0. Bình quân log của holdings khoảng −0,143841, không bằng log return danh mục. Hãy cộng log qua thời gian; với holdings cùng kỳ, tính gross portfolio return trước rồi lấy log.|A: gross return 1.25 × 0.8 = 1; cumulative simple return and total log return are both zero. Arithmetic simple-return mean is 2.5%, not compounded growth. B: gross portfolio return = 0.5 × 1.5 + 0.5 × 0.5 = 1, so simple/log returns are zero. Average constituent logs are approximately −0.143841, not portfolio log return. Add logs across time; within one period compute gross portfolio return before taking its log."
    },
    {
      "unit": "probability",
      "id": "qd-case-binomial",
      "title": "Case · Đọc chiều đuôi|Case · Read the tail direction",
      "facts": "Nhóm vận hành theo dõi số lần một quy trình đạt tiêu chuẩn trong 10 phép thử. Tạm giả định các phép thử độc lập và có cùng xác suất thành công p. Bạn cần giải thích hình dạng phân phối khi p = 0,2; 0,8; 0,5 và 0. Có thể dùng mô hình này ngay cho các khoản vỡ nợ cùng chịu một cuộc suy thoái không?|An operations team counts successful checks in ten trials. Assume independence and a common success probability p. Explain the distribution at p = 0.2, 0.8, 0.5 and 0. Can the same binomial model automatically describe defaults exposed to one recession?",
      "answer": "p = 0,2: mean 2, variance 1,6, skewness +0,474342; phần lớn khối lượng ở count thấp, đuôi hướng count cao. p = 0,8 phản chiếu: mean 8, variance 1,6, skewness −0,474342. p = 0,5 đối xứng. p = 0 cho count chắc chắn bằng 0 và variance 0; skewness chuẩn hóa không xác định. Với vỡ nợ cùng chịu suy thoái, cần kiểm tra sự phụ thuộc và xác suất có khác nhau không trước khi dùng binomial.|At p = 0.2, mean is 2, variance 1.6 and skewness +0.474342: most mass is at low counts with a tail toward high counts. At p = 0.8 the distribution reflects: mean 8, variance 1.6 and skewness −0.474342. At p = 0.5 it is symmetric. At p = 0 the count is certainly zero with zero variance; standardized skewness is undefined. Recession-linked defaults require checking dependence and heterogeneous probabilities before using a binomial model."
    },
    {
      "unit": "model-governance",
      "id": "qd-case-mc",
      "title": "Case · SE mô phỏng không là model risk|Case · Simulation SE is not model risk",
      "facts": "Một báo cáo ước lượng xác suất thiếu tiền là 0,16 từ 2.500 đường mô phỏng Bernoulli độc lập theo cùng mô hình. Người lập báo cáo muốn tăng lên 10.000 đường và khẳng định như vậy sẽ sửa được giả định drift sai. Họ còn lấy kịch bản Z = 0 làm giá kỳ vọng trong GBM. Bạn cần phản biện hai kết luận này như thế nào?|A report estimates a funding-shortfall probability of 0.16 using 2,500 independent Bernoulli simulation paths under one model. The author claims that increasing the count to 10,000 will correct a wrong drift assumption. They also report the Z = 0 GBM scenario as expected price. How would you challenge these claims?",
      "answer": "Sampling SE xấp xỉ 0,0073321211 dưới dạng fraction, tương đương 0,733212 điểm phần trăm. Với 10.000 đường và giữ cùng p, SE giảm còn 0,366606 điểm phần trăm. Tăng số đường giảm sampling error, không sửa drift hay model risk. Trong GBM có log variance dương, Z = 0 cho median, không cho mean giá. Nếu mẫu ghi nhận p = 0, SE plug-in bằng 0 cũng không chứng minh xác suất thật bằng 0; cần xem độ bất định của ước lượng.|Sampling SE is approximately 0.0073321211 as a fraction, or 0.733212 percentage points. With 10,000 paths and unchanged p, it falls to 0.366606 percentage points. More paths reduce sampling error, not drift or model error. Under GBM with positive log variance, Z = 0 gives the median rather than mean price. A plug-in SE of zero at sample p = 0 does not establish a true zero probability; estimation uncertainty still matters."
    },
    {
      "unit": "tvm",
      "id": "qd-case-option",
      "title": "Case · Đừng cộng quyền hai lần|Case · Do not count flexibility twice",
      "facts": "Bạn kiểm tra định giá một dự án có quyền trì hoãn: NPV linh hoạt 2,4 triệu USD; NPV baseline không linh hoạt −1,1 triệu USD, cùng ngày và cơ sở định giá. Phí mua quyền 0,2 triệu USD được nêu riêng và chưa nằm trong hai NPV. Người lập mô hình cộng thêm giá trị quyền vào NPV linh hoạt. Hãy xác định giá trị tăng thêm trước/sau phí và sửa lỗi đếm trùng.|You review a project with a deferral option: flexible NPV USD 2.4 million and inflexible baseline NPV −USD 1.1 million on matching valuation bases. A separate USD 0.2 million option-acquisition fee is excluded from both NPVs. The analyst adds option value again to flexible NPV. Identify incremental value before/after the fee and correct the double count.",
      "answer": "Gross increment = 2,4 − (−1,1) = 3,5 triệu USD. Net increment sau phí mua quyền = 3,5 − 0,2 = 3,3 triệu USD. NPV linh hoạt đã phản ánh lợi ích quyền; không cộng gross increment thêm lần nữa. Nếu phí đã có trong NPV ban đầu, phải đối chiếu lại cơ sở và không trừ phí hai lần. Báo cáo cần trình bày baseline, quyền lựa chọn và chi phí riêng để người duyệt kiểm tra được.|Gross increment = 2.4 − (−1.1) = USD 3.5 million. Net increment after the separate acquisition fee = 3.5 − 0.2 = USD 3.3 million. Flexible NPV already reflects the option benefit; do not add the gross increment again. If the original NPV includes the fee, reconcile the basis rather than deducting it twice. Show baseline, available choices and separate costs for review."
    }
  ],
  "questions": [
    {
      "unit": "probability",
      "id": "qd-q01",
      "question": "Giá đầu/cuối dương có buộc log return không âm?|Do positive initial/final prices require nonnegative log return?",
      "options": [
        "Không; log return có thể âm không bị chặn hữu hạn|No; log return can be negative without a finite lower bound",
        "Có vì giá không âm|Yes because price is nonnegative",
        "Có nếu giá lognormal|Yes if price is lognormal"
      ],
      "correct": 0,
      "explanation": "Giá dương khác lợi nhuận dương.|Positive price differs from positive return.",
      "type": "application"
    },
    {
      "unit": "probability",
      "id": "qd-q02",
      "question": "Exact price loss 100% có finite log return không?|Does an exact 100% price loss have a finite log return?",
      "options": [
        "Không; giá cuối 0 nằm ngoài finite log support|No; terminal zero lies outside finite-log support",
        "Có, log return−1|Yes, log return−1",
        "Có, log return 0|Yes, log return 0"
      ],
      "correct": 0,
      "explanation": "GBM dương không tự mô tả default atom tại 0.|Positive GBM does not automatically model a default atom at zero.",
      "type": "application"
    },
    {
      "unit": "probability",
      "id": "qd-q03",
      "question": "GBM price drift μ 6%, σ 25%. Annual mean log rate a phần trăm?|GBM price drift μ 6%, σ 25%. Annual mean log rate a, percent?",
      "options": [
        "2,875|2.875",
        "6|6",
        "9,125|9.125"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 6%−0,25²/2=2,875%.|Original calculation to check parameter conventions. 6%−0.25²/2=2.875%.",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q04",
      "question": "S_0=80, price drift μ 6%, σ 25%, T 2, không dividend. Expected price?|S_0=80, price drift μ 6%, σ 25%, T 2, no dividends. Expected price?",
      "options": [
        "90,199748|90.199748",
        "84,734822|84.734822",
        "96,017132|96.017132"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 80 exp(0,06 × 2)≈90,199748.|Original calculation to check parameter conventions. 80 exp(0.06 × 2)≈90.199748.",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q05",
      "question": "S_0=80, price drift μ 6%, σ 25%, T 2, GBM. Median price?|S_0=80, price drift μ 6%, σ 25%, T 2, GBM. Median price?",
      "options": [
        "84,734822|84.734822",
        "90,199748|90.199748",
        "96,017132|96.017132"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 80 exp((0,06−0,25²/2)× 2).|Original calculation to check parameter conventions. 80 exp((0.06−0.25²/2)× 2).",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q06",
      "question": "S_0=80, annual mean log rate a 6%, σ 25%, T 2. Expected price?|S_0=80, annual mean log rate a 6%, σ 25%, T 2. Expected price?",
      "options": [
        "96,017132|96.017132",
        "90,199748|90.199748",
        "84,734822|84.734822"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 80 exp((0,06+0,25²/2)× 2).|Original calculation to check parameter conventions. 80 exp((0.06+0.25²/2)× 2).",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q07",
      "question": "S_0=80, annual mean log rate a 6%, σ 25%, T 2. Median price?|S_0=80, annual mean log rate a 6%, σ 25%, T 2. Median price?",
      "options": [
        "90,199748|90.199748",
        "96,017132|96.017132",
        "84,734822|84.734822"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 80 exp(0,06 × 2); không thêm variance adjustment cho median.|Original calculation to check parameter conventions. 80 exp(0.06 × 2); no variance adjustment for the median.",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q08",
      "question": "S_0=80, price drift μ 6%, σ 25%, T 2, GBM. Price variance đơn vị giá bình phương?|S_0=80, price drift μ 6%, σ 25%, T 2, GBM. Price variance in squared-price units?",
      "options": [
        "1083,295090|1083.295090",
        "0,125|0.125",
        "80|80"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 80²exp(2 × 0,06 × 2)×(exp(0,25²× 2)−1).|Original calculation to check parameter conventions. 80²exp(2 × 0.06 × 2)×(exp(0.25²× 2)−1).",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q09",
      "question": "GBM annual log volatility 25%, T 2. Variance của log increment?|GBM annual log volatility 25%, T 2. Log-increment variance?",
      "options": [
        "0,125|0.125",
        "0,25|0.25",
        "0,5|0.5"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 0,25²× 2=0,125; khác price variance.|Original calculation to check parameter conventions. 0.25²× 2=0.125; different from price variance.",
      "type": "numerical"
    },
    {
      "unit": "tvm",
      "id": "qd-q10",
      "question": "Price-only return+25% rồi−20%, không flows. Cumulative simple return phần trăm?|Price-only returns+25% then−20%, no flows. Cumulative simple return percent?",
      "options": [
        "0|0",
        "2,5|2.5",
        "5|5"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 1,25 × 0,8−1=0.|Original calculation to check parameter conventions. 1.25 × 0.8−1=0.",
      "type": "numerical"
    },
    {
      "unit": "tvm",
      "id": "qd-q11",
      "question": "Beginning weights 50/50, asset returns+50%/−50%, không flow/fees. Portfolio log return?|Beginning weights 50/50, asset returns+50%/−50%, no flows/fees. Portfolio log return?",
      "options": [
        "0|0",
        "−0,143841|−0.143841",
        "0,5|0.5"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. Portfolio gross 1 nên log 0; không lấy average constituent logs.|Original calculation to check parameter conventions. Portfolio gross 1 implies log 0; do not average constituent logs.",
      "type": "numerical"
    },
    {
      "unit": "probability",
      "id": "qd-q12",
      "question": "Binomial n 10, p 0,2 có hướng skew nào?|Binomial n 10, p 0.2 has which skew direction?",
      "options": [
        "Lệch phải|Right-skewed",
        "Lệch trái|Left-skewed",
        "Luôn đối xứng|Always symmetric"
      ],
      "correct": 0,
      "explanation": "1−2×p>0 với denominator dương.|1−2×p>0 with a positive denominator.",
      "type": "application"
    },
    {
      "unit": "probability",
      "id": "qd-q13",
      "question": "Binomial n 10, p 0,2, independent equal-p trials. Standardized skewness?|Binomial n 10, p 0.2, independent equal-p trials. Standardized skewness?",
      "options": [
        "0,474342|0.474342",
        "−0,474342|−0.474342",
        "1,6|1.6"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 0,6/√1,6≈0,474342.|Original calculation to check parameter conventions. 0.6/√1.6≈0.474342.",
      "type": "numerical"
    },
    {
      "unit": "model-governance",
      "id": "qd-q14",
      "question": "Estimated p 0,16, N 2500 IID Bernoulli paths. Plug-in SE, điểm phần trăm?|Estimated p 0.16, N 2500 IID Bernoulli paths. Plug-in SE, percentage points?",
      "options": [
        "0,733212|0.733212",
        "7,332121|7.332121",
        "0,16|0.16"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 100√(0,16 × 0,84/2500)≈0,733212.|Original calculation to check parameter conventions. 100√(0.16 × 0.84/2500)≈0.733212.",
      "type": "numerical"
    },
    {
      "unit": "model-governance",
      "id": "qd-q15",
      "question": "Giữ p và IID assumptions, N từ 2500 lên 10000. SE mới/chỉ số SE cũ?|Hold p and IID assumptions, N rises 2500 to 10000. New SE divided by old SE?",
      "options": [
        "0,5|0.5",
        "0,25|0.25",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. SE scale 1/√N nên ratio 1/2.|Original calculation to check parameter conventions. SE scales 1/√N, so ratio 1/2.",
      "type": "numerical"
    },
    {
      "unit": "tvm",
      "id": "qd-q16",
      "question": "NPV flexible 2,4 triệu, baseline−1,1 triệu cùng basis, chưa phí quyền. Gross increment triệu?|Flexible NPV 2.4 million, baseline−1.1 million, matching bases, before option fee. Gross increment, million?",
      "options": [
        "3,5|3.5",
        "1,3|1.3",
        "2,4|2.4"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 2,4−(−1,1)=3,5.|Original calculation to check parameter conventions. 2.4−(−1.1)=3.5.",
      "type": "numerical"
    },
    {
      "unit": "tvm",
      "id": "qd-q17",
      "question": "Gross flexibility increment 3,5 triệu, phí quyền 0,2 triệu riêng chưa tính. Net increment triệu?|Gross flexibility increment 3.5 million, separate uncounted acquisition fee 0.2 million. Net increment, million?",
      "options": [
        "3,3|3.3",
        "3,5|3.5",
        "3,7|3.7"
      ],
      "correct": 0,
      "explanation": "Bài tính tự biên soạn để kiểm tra convention. 3,5−0,2=3,3; không trừ fee hai lần.|Original calculation to check parameter conventions. 3.5−0.2=3.3; do not deduct the fee twice.",
      "type": "numerical"
    },
    {
      "unit": "model-governance",
      "id": "qd-q18",
      "question": "Nguồn chỉ nói “mean 6%”, không định nghĩa biến. Cách xử lý đúng?|A source says only “mean 6%” without defining the variable. Appropriate response?",
      "options": [
        "Làm rõ convention, ghi giả định và đối chiếu nguồn hiện hành|Clarify the convention, state assumptions and check the current source",
        "Luôn coi là mean log rate và price drift cùng lúc|Treat it as both mean log rate and price drift",
        "Chọn đáp án khớp rồi đổi định nghĩa|Choose an answer then change definitions"
      ],
      "correct": 0,
      "explanation": "Không âm thầm đổi input để khớp kết quả.|Do not silently change input definitions to match an answer.",
      "type": "application"
    }
  ]
};
const book=window.CFA_TEXTBOOK,depth=window.CFA_CONCEPT_DEPTH;
if(!book||!depth)throw Error('Quantitative update requires textbook and concept data');
const refKeys=D.refs.map((ref,i)=>{const key='quant-delta-2027-'+i;book.sources[key]=ref;return key;});
const shuffle=q=>{const order=q.options.map((_,i)=>i);let seed=2166136261;for(const ch of q.id)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;for(let i=order.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}return{...q,options:order.map(i=>q.options[i]),correct:order.indexOf(q.correct)};};
D.questions=D.questions.map(shuffle);
for(const u of['tvm','probability','model-governance']){
 const ch=book.chapters.quantitative[u];
 ch.sections.push(...D.sections.filter(x=>x.unit===u));
 (ch.workedExamples??=[]).push(...D.cases.filter(x=>x.unit===u));
 (ch.practice??=[]).push(...D.questions.filter(x=>x.unit===u));
 ch.refs=[...new Set([...(ch.refs||[]),...refKeys])];
}
for(const x of D.concepts)if(!depth.some(c=>c.id===x.id))depth.push(x);
const patchConcept=(id,fields)=>{const x=depth.find(c=>c.id===id);if(!x)throw Error('Missing concept '+id);Object.assign(x,fields);x.refs=[...(x.refs||[]),...D.refs];};
patchConcept('lognormal-distribution',{text:'Nếu ln(X) normal(m,v), X dương lognormal: mean exp(m+v/2), median exp(m). v là variance log. Nếu mean log-return rate a thì mean giá S0 exp((a+σ²/2)T); nếu price drift μ thì S0 exp(μT). Không nhầm hai convention.|If ln(X) is normal(m,v), positive lognormal X has mean exp(m+v/2) and median exp(m). v is log variance. Mean log-return rate a gives mean price S0 exp((a+σ²/2)T); price drift μ instead gives S0 exp(μT). Distinguish conventions.'});
patchConcept('geometric-brownian-motion',{text:'GBM với price drift μ và log volatility σ cho mean log rate a=μ−σ²/2. Z=0 cho median S0 exp(aT), còn expected price S0 exp(μT). Cùng ký hiệu ở nguồn khác có thể định nghĩa là log drift. Không tự có jumps/default atom; physical khác risk-neutral measure.|GBM with price drift μ and log volatility σ has mean log rate a=μ−σ²/2. Z=0 gives median S0 exp(aT), while expected price is S0 exp(μT). Other sources may use the same symbol for log drift. No automatic jumps/default atom; physical differs from risk-neutral measure.'});
const existing=book.chapters.quantitative['model-governance'].practice.find(q=>q.id==='q2027-advancedquant-12');
if(existing){existing.question='GBM: S0=100, μ là price drift 6%, σ = 20%, T = 1, Z = 0. Giá kịch bản, không phải mean giá?|GBM: S0=100, μ is price drift 6%, σ = 20%, T = 1, Z = 0. Scenario price, not the price mean?';existing.explanation='100exp(0,06−0,02)=104,08 là median theo mô hình; expected price 100exp(0,06)=106,18.|100exp(0.06−0.02)=104.08 is the model median; expected price 100exp(0.06)=106.18.';}
function attachFormulas(){
 const rows=window.CFA_FORMULA_DATA?.rows;if(!rows)return;
 const patches={
 'q-lognormal-mean':{eq:'E(X)=exp(m+frac(v;2))',vars:'ln(X) normal với mean m và variance v≥0; X dương. Đây log level, không tự là GBM price drift.|ln(X) is normal with mean m and variance v≥0; X is positive. This is log level, not automatically GBM price drift.',trap:'Median exp(m),mean exp(m+v/2);v là variance, không SD. Cần xác định input convention.|Median exp(m),mean exp(m+v/2);v is variance, not SD. Specify the input convention.'},
 'q-gbm':{eq:'S_T=S_0×exp((μ−frac(σ²;2))×T+σ×√(T)×Z)',vars:'S0>0 giá đầu; μ proportional price drift/năm; σ annual log volatility; T≥0 năm; Z standard normal. Không cổ tức/flows trong price process giả lập.|S0>0 initial price; μ annual proportional price drift; σ annual log volatility; T≥0 years; Z standard normal. No dividends/flows in this fictional price process.',trap:'Z0 cho median khi log normal,không expected price. Nếu cho mean log rate a thì không trừσ²/2 lần nữa.|Z0 gives the median under normal logs, not expected price. If mean log rate a is supplied, do not subtractσ²/2 again.'},
 'q-mc-prob-se':{vars:'p là xác suất sự kiện ước lượng;N>0 Bernoulli paths độc lập cùng model. SE dạng fraction, nhân100 để ra điểm phần trăm. Plug-in0 không chứng minh xác suất thật 0.|p is estimated event probability;N>0 independent Bernoulli paths under one model. SE is a fraction, times100 for percentage points. Plug-in zero does not establish true probability zero.',trap:'Sampling SE không bao gồm model/input risk hoặc dependence giữa paths.|Sampling SE excludes model/input risk and dependence between paths.'}
 };
 for(const[id,fields]of Object.entries(patches)){const f=rows.find(x=>x.id===id);if(!f)throw Error('Missing formula '+id);Object.assign(f,fields);}
 for(const f of D.formulas)if(!rows.some(x=>x.id===f.id))rows.push(f);
 for(const u of['tvm','probability','model-governance']){
  const ch=book.chapters.quantitative[u],wanted=[...D.formulas.filter(f=>f.u===u),...rows.filter(f=>Object.hasOwn(patches,f.id)&&f.u===u)];
  for(const f of wanted){const old=(ch.formulaRows??=[]).find(x=>x.id===f.id);if(old)Object.assign(old,f);else ch.formulaRows.push(f);}
 }
}
window.CFA_QUANT_DISTRIBUTION_UPDATE={data:D,attachFormulas};
})();
