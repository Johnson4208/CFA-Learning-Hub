/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-curve-empirical-risk",
  "batch": 62,
  "pdfPage": 21,
  "moduleTitle": "Curve-Based and Empirical Fixed-Income Risk Measures",
  "title": "Effective risk, key rates và empirical duration|Curve-Based and Empirical Fixed-Income Risk Measures",
  "lead": "Effective duration đổi benchmark curve trong valuation model, còn modified duration đổi own yield với fixed cash flows. Key rate duration tách từng node; empirical duration học từ dữ liệu và có thể chứa cả spread co-movement.|Effective duration bumps the benchmark curve in a valuation model; modified duration bumps own yield with fixed CFs. Key rate duration separates nodes; empirical duration learns from data and can include spread co-movement.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/curve-based-and-empirical-fixed-income-risk-measures"
    ],
    [
      "CFA · 2027 Level I outline",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích effective duration/convexity khi cash flows có embedded options.|Explain effective duration/convexity for embedded-option cash flows.",
    "Ước tính price change theo benchmark shift từ effective measures.|Estimate price change under a benchmark shift from effective measures.",
    "Giải thích key rate duration và ứng dụng với curve changes.|Explain key rate duration and its uses for curve changes.",
    "Phân biệt analytical và empirical duration.|Distinguish analytical and empirical duration."
  ],
  "losLinks": [
    [
      [
        "fi13-effective",
        "fi13-model",
        "fi13-negative"
      ],
      [
        "fi13-effective-d",
        "fi13-effective-c"
      ]
    ],
    [
      [
        "fi13-scenario",
        "fi13-negative"
      ],
      [
        "fi13-change"
      ]
    ],
    [
      [
        "fi13-keyrate",
        "fi13-partition"
      ],
      [
        "fi13-krd",
        "fi13-keychange",
        "fi13-keyportfolio"
      ]
    ],
    [
      [
        "fi13-empirical",
        "fi13-confounding",
        "fi13-analytical"
      ],
      []
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi13-risk-variable",
      "title": "1. Bạn đang bump biến nào?|1. Which variable is bumped?",
      "text": "Yield-based modified duration giữ promised cash schedule cố định và đổi own YTM. Curve-based effective duration đổi benchmark curve và revalue trong model. Với option-free bond và mapping nhất quán,các measures có thể gần nhau,nhưng không mặc định identical khi spread,curve shape hoặc option behavior khác. Một con số chỉ có ý nghĩa kèm risk variable,bump,model,date và assumptions giữ cố định. Không lấy effective duration rồi nhân một credit-spread change và gọi đó là benchmark hedge.|Yield-based modified duration freezes promised CFs and changes own YTM. Curve-based effective duration changes the benchmark curve and revalues through a model. They may be close for option-free debt with consistent mapping,but not automatically when spreads,curve shapes or options differ. A statistic needs its risk variable,bump,model,date and held-fixed assumptions. Do not multiply effective duration by a credit-spread change and label it a benchmark hedge."
    },
    {
      "los": [
        1
      ],
      "id": "fi13-options",
      "title": "2. Embedded option làm cash schedule phụ thuộc rates|2. Embedded options make the schedule rate-dependent",
      "text": "Issuer call có thể được thực hiện khi refinance có lợi,đưa repayment tới sớm và làm mất coupons cao; holder put là quyền ngược phía. Mortgage prepayment còn phụ thuộc hành vi và frictions. Vì vậy phải rerun valuation/exercise/prepayment model trên mỗi bumped curve thay vì discount nguyên cash schedule đã chọn ở base. Giữ consistent volatility,chosen spread và behavioral assumptions nếu scenario chỉ muốn đo rate risk; actual market có thể đổi cả chúng. Effective measures không tự dự báo đúng exercise,model assumptions vẫn cần kiểm định.|Issuer calls may accelerate repayment when refinancing helps,removing high coupons; holder puts have different ownership. Mortgage prepayment also involves behavior/frictions. Rerun valuation/exercise/prepayment models on bumped curves instead of discounting a base-selected schedule unchanged. Hold volatility,chosen spreads and behavior consistent when isolating rates,while actual markets can change them. Effective measures do not guarantee correct exercise forecasts; assumptions still need validation."
    },
    {
      "los": [
        1
      ],
      "id": "fi13-bumps",
      "title": "3. Effective duration và effective convexity|3. Effective duration and convexity",
      "text": "Từ model full values Pminus tại benchmark−h,P 0 tại base,Pplus tại benchmark+h,central difference bậc nhất cho effective duration,bậc hai cho effective convexity. h là annual benchmark shift dạng decimal theo quotation model. Giá hai phía phải là cùng instrument và cùng model conventions. Negative effective convexity có thể xuất hiện ở callable near exercise region: rate giảm làm price upside bị hạn chế hơn straight bond. Không suy mọi callable luôn negative ở mọi rate hoặc mọi put luôn cùng dấu.|Model full values at benchmark−h,base,+h yield first- and second-difference effective measures. h is an annual decimal benchmark shift under model convention. Use the same instrument/model conventions on both sides. Callable debt near an exercise region can show negative effective convexity because falling-rate upside is limited versus straight debt. Not every callable is negative at every rate and puts need separate analysis."
    },
    {
      "los": [
        2
      ],
      "id": "fi13-change-section",
      "title": "4. Taylor estimate với negative convexity|4. Taylor estimates with negative convexity",
      "text": "Dùng−Deff×Δbenchmark+½Ceff×Δbenchmark². Ceff âm làm convexity contribution âm cho cả hai hướng shock: downshift tạo duration gain nhưng negative curvature offset một phần; upshift tạo duration loss và negative curvature làm loss thêm. Ví dụ Deff 5,Ceff−200,shock+50 bp cho−2,75%;shock−50 bp cho+2,25%. Định nghĩa curve shift và dấu trước tính,vì một chữ upward/downward sai sẽ đảo duration contribution.|Use−Deff×Δbenchmark+½Ceff×Δbenchmark². Negative Ceff contributes negatively for either direction: it offsets part of duration gains on downshifts and adds to losses on upshifts. Deff 5,Ceff−200,+50 bp gives−2.75%;−50 bp gives+2.25%. Specify shift and sign first; reversing upward/downward reverses the duration contribution."
    },
    {
      "los": [
        2
      ],
      "id": "fi13-large-shock",
      "title": "5. Effective không biến approximation thành exact|5. Effective does not make approximations exact",
      "text": "Hai effective statistics là local summaries của chosen model/bump. Repricing model có thể xử lý optional cash changes,nhưng Taylor estimate từ một D/C pair không exact cho arbitrary large moves hoặc nhiều exercise regimes. Dùng scenario repricing trực tiếp nếu call/prepayment behavior đổi mạnh; so estimate với full model output và ghi error. Benchmark rate,spread và volatility shocks phải tách hoặc phối hợp có chủ ý. Không hứa effective D/C loại bỏ model risk,liquidity hay default risk.|Effective statistics summarize a chosen model/bump locally. A repricing model can change optional cash flows,but Taylor estimates from one D/C pair are not exact for arbitrary large moves or exercise regimes. Use direct repricing when behavior changes substantially and report the approximation error. Separate or intentionally combine benchmark,spread and volatility shocks. Effective D/C does not eliminate model,liquidity or default risk."
    },
    {
      "los": [
        3
      ],
      "id": "fi13-keyrates",
      "title": "6. Key rate duration là một vector|6. Key rate duration is a vector",
      "text": "KRD đo price sensitivity với benchmark yield ở một node và chosen interpolation khi nodes khác giữ theo rule. Cần ghi node maturities,shape của localized bump,endpoints và model assumptions. Một 3-year KRD không là duration của bond maturity 3 năm; bond 10 năm có thể nhạy ở nhiều nodes. Để estimate nonparallel move,nhân từng KRD với node yield change tương ứng rồi cộng với dấu âm; không thêm một maturity weight tùy ý vì sensitivity đã tính trong KRD.|KRD measures sensitivity to a benchmark node under chosen interpolation while other nodes follow the bump rule. Specify node maturities,localized bump shape,endpoints and model assumptions. A 3-year KRD is not the duration of a 3-year bond; a ten-year bond can load on several nodes. Estimate nonparallel changes by summing negative KRD times each node move; do not add arbitrary maturity weights because KRD already contains sensitivity."
    },
    {
      "los": [
        3
      ],
      "id": "fi13-sum",
      "title": "7. Khi nào cộng key rates gần effective duration?|7. When do key rates sum approximately to effective duration?",
      "text": "Nếu local bump basis functions cùng partition một parallel shift,toàn bộ nodes/endpoints và valuation conventions nhất quán,first-order sum KRD gần parallel effective duration. Không giả sum exact nếu finite bumps lớn,nonlinear exercise hoặc bucket coverage không đủ. Portfolio KRD tại mỗi node là full-market-value weighted average individual KRDs cho compatible measures. Scalar portfolio convexity không đủ cho twist: cần cross/key-rate convexities hoặc full repricing để có second-order multi-node effects.|If local bump basis functions partition a parallel move with complete nodes/endpoints and consistent valuation,the first-order KRD sum approximates parallel effective duration. Finite bumps,nonlinear exercise or incomplete coverage can break exact equality. Portfolio node KRDs are full-MV-weighted individual KRDs with matching conventions. Scalar convexity is insufficient for twists:second-order multinode effects need cross/key-rate convexities or full repricing."
    },
    {
      "los": [
        4
      ],
      "id": "fi13-analytical",
      "title": "8. Analytical là kết quả từ model cấu trúc|8. Analytical risk follows a structural model",
      "text": "Analytical duration có thể tính từ derivatives của fixed-CF formula hoặc finite model bumps; không phải mọi numerical calculation đều là empirical. Chọn spread/vol/CF behavior giữ cố định quyết định what-if sensitivity. Khi credit bond price phản ứng với benchmark,spread có thể co-move; analytical benchmark duration giữ spread cố định không nhất thiết bằng observed return sensitivity. Điều đó không tự chứng minh formula sai:hai measures trả lời hai câu hỏi khác.|Analytical duration may come from fixed-CF derivatives or finite model bumps; numerical calculation is not automatically empirical. Held-fixed spreads,volatility and behavior define the what-if. Credit spreads may co-move with benchmark yields,so fixed-spread analytical benchmark duration need not equal observed sensitivity. This need not invalidate formulas:the measures answer different questions."
    },
    {
      "los": [
        4
      ],
      "id": "fi13-regression",
      "title": "9. Empirical dùng thống kê trên dữ liệu lịch sử|9. Empirical risk uses historical statistics",
      "text": "Ví dụ regression price-only fractional return lên benchmark yield change dạng decimal,với intercept và controls thích hợp:âm fitted slope được đọc như duration-like sensitivity. Nếu yield dùng basis points hoặc returns dùng percent,phải đổi scale; slope−0,04 percentage point per bp tương đương D 4,không 0,04. Dùng consistent observation dates,horizon,full-price/coupon/carry treatment;stale marks,outliers và sample selection có thể làm estimate lệch. Đây là descriptive historical relationship,chưa chứng minh causation hoặc future stability.|A regression of price-only fractional returns on decimal benchmark changes,with intercept/appropriate controls,can yield a duration-like negative slope. Convert units if yields use bp or returns percent:a slope−.04 percentage point per bp corresponds to D 4,not 0.04. Match dates,horizons,full-price/coupon/carry treatment;stale marks,outliers and selection affect estimates. This describes history rather than proves causation or future stability."
    },
    {
      "los": [
        4
      ],
      "id": "fi13-spreads",
      "title": "10. Khi spread bù benchmark move|10. When spreads offset benchmark changes",
      "text": "Trong illustrative local model,own-yield sensitivity 6 và spread change bằng−1/3 benchmark change. Total own-yield change còn 2/3 benchmark change nên observed benchmark sensitivity≈4. Nếu spread widening vượt benchmark decline,credit price có thể giảm dù government yields xuống; regression estimate có thể thấp,0 hoặc negative tùy sample/covariance. Không hard-code negative benchmark/spread correlation cho mọi issuer/regime. Báo sample period,uncertainty,controls và scenario sensitivities cùng nhau trước dùng hedge.|In an illustrative local model,own-yield sensitivity 6 with spread changes−1/3 of benchmark changes gives total yield changes 2/3 of benchmark changes and observed benchmark sensitivity≈4. Spread widening can exceed a benchmark decline so credit prices fall as government yields fall; fitted sensitivity can be low,zero or negative by sample/covariance. Do not hard-code negative benchmark/spread correlation for all issuers/regimes. Report sample,uncertainty,controls and scenario sensitivities before hedging."
    }
  ],
  "concepts": [
    {
      "id": "fi13-effective",
      "title": "Effective duration|Effective duration",
      "preview": "Model sensitivity theo benchmark curve.|Model sensitivity to a benchmark curve.",
      "text": "Reprice optional behavior theo bumped curves. Không tự là own-spread sensitivity.|Reprice optional behavior on bumped curves. Not automatically own-spread sensitivity.",
      "example": "D 5 cho duration term−2,5% khi benchmark+50 bp.|D 5 gives duration term−2.5% for benchmark+50 bp.",
      "aliases": [
        "effective duration"
      ],
      "related": []
    },
    {
      "id": "fi13-model",
      "title": "Option-aware repricing|Option-aware repricing",
      "preview": "Rerun consistent exercise/CF model.|Rerun consistent exercise/CF modeling.",
      "text": "Giữ chosen non-rate inputs cố định để isolate rates. Không freeze base CF schedule khi model cần đổi.|Hold chosen nonrate inputs fixed to isolate rates. Do not freeze base CFs when the model changes them.",
      "example": "Callable exercise có thể đổi theo rates.|Call exercise may change with rates.",
      "aliases": [
        "option-aware",
        "exercise model"
      ],
      "related": []
    },
    {
      "id": "fi13-negative",
      "title": "Negative effective convexity|Negative effective convexity",
      "preview": "Curvature bất lợi cho holder locally.|Locally adverse curvature for holders.",
      "text": "Contribution âm cả hai hướng rate shock. Không phải mọi callable luôn negative.|Negative contribution in both shock directions. Not every callable is always negative.",
      "example": "C−200,shock 0,005 →−0,25%.|C−200,shock 0.005 →−.25%.",
      "aliases": [
        "negative convexity",
        "negative effective convexity"
      ],
      "related": []
    },
    {
      "id": "fi13-scenario",
      "title": "Benchmark scenario|Benchmark scenario",
      "preview": "Ghi đúng biến và dấu shock.|Specify variable and shock sign.",
      "text": "Giữ spread/vol hoặc shock chúng riêng có chủ ý. Taylor estimate vẫn approximate.|Hold spread/vol or intentionally shock them separately. Taylor estimates remain approximate.",
      "example": "+50 bp là 0,005.|+50 bp is 0.005.",
      "aliases": [
        "benchmark shift"
      ],
      "related": []
    },
    {
      "id": "fi13-keyrate",
      "title": "Key rate duration|Key rate duration",
      "preview": "Độ nhạy từng maturity node.|Sensitivity at a maturity node.",
      "text": "Một bond có nhiều node exposures. Không nhân thêm maturity weights.|One bond can have several node exposures. Do not add maturity weights.",
      "example": "KRD 1/2/3 ở nodes 2/5/10 năm.|KRD 1/2/3 at 2/5/10-year nodes.",
      "aliases": [
        "key rate duration",
        "KRD"
      ],
      "related": []
    },
    {
      "id": "fi13-partition",
      "title": "Key-rate partition|Key-rate partition",
      "preview": "Bump basis cần bao phủ parallel move.|Bump basis must span the parallel move.",
      "text": "Sum KRD≈parallelD theo consistent first-order setup. Không universal exact equality.|Sum KRD≈parallelD under consistent first-order setup. Not universal exact equality.",
      "example": "Incomplete endpoints có thể làm sum khác.|Incomplete endpoints can change the sum.",
      "aliases": [
        "key-rate partition"
      ],
      "related": []
    },
    {
      "id": "fi13-empirical",
      "title": "Empirical duration|Empirical duration",
      "preview": "Historical statistical sensitivity.|Historical statistical sensitivity.",
      "text": "Regression negative slope cần unit conversion. Không chứng minh causation.|Regression negative slope needs unit conversion. Does not prove causation.",
      "example": "Price return−0,4% cho benchmark+10 bp gợi D 4 trong simple relation.|Price return−.4% for benchmark+10 bp suggests D 4 in a simple relation.",
      "aliases": [
        "empirical duration"
      ],
      "related": []
    },
    {
      "id": "fi13-confounding",
      "title": "Spread co-movement|Spread co-movement",
      "preview": "Observed return chứa nhiều drivers.|Observed return has multiple drivers.",
      "text": "Spread,carry,liquidity và model inputs có thể confound. Không hard-code correlations.|Spread,carry,liquidity and inputs may confound. Do not hard-code correlations.",
      "example": "Spread offset có thể giảm observed benchmark sensitivity.|Spread offsets can reduce observed benchmark sensitivity.",
      "aliases": [
        "spread co-movement"
      ],
      "related": []
    },
    {
      "id": "fi13-analytical",
      "title": "Analytical duration|Analytical duration",
      "preview": "What-if sensitivity từ mô hình cấu trúc.|What-if sensitivity from a structural model.",
      "text": "Derivatives hoặc finite model bumps đo response theo assumptions đã nêu; việc dùng máy tính không tự làm estimate thành empirical. Empirical dùng statistical historical observations.|Derivatives or finite model bumps measure response under stated assumptions;using a computer does not make a measure empirical. Empirical measures use statistical historical observations.",
      "example": "Giữ spread/vol fixed rồi bump benchmark và revalue là analytical model sensitivity.|Hold spread/vol fixed,bump the benchmark and revalue for analytical model sensitivity.",
      "aliases": [
        "analytical duration"
      ],
      "related": [
        "fi13-empirical"
      ]
    }
  ],
  "formulas": [
    {
      "id": "fi13-effective-d",
      "name": "Effective duration từ model prices|Effective duration from model prices",
      "eq": "D_eff=frac(P_minus−P_plus;2×h×P₀)",
      "vars": "P_minus/P_plus: full model values sau parallel benchmark shift−h/+h; P₀:base;h:annual decimal benchmark bump>0. Same spread/vol/model assumptions.|P_minus/P_plus: full model values after parallel benchmark−h/+h;P₀:base;h>0:annual decimal benchmark bump;consistent spread/vol/model assumptions.",
      "example": "P−100,49,P+99,49,P₀ = 100,h 0,001 →D 5.|P−100.49,P+99.49,P₀ = 100,h 0.001 →D 5.",
      "trap": "Model có thể đổi exercise/CF trên mỗi curve.|Model may change exercise/CFs on each curve."
    },
    {
      "id": "fi13-effective-c",
      "name": "Effective convexity từ model prices|Effective convexity from model prices",
      "eq": "C_eff=frac(P_minus+P_plus−2×P₀;h^2×P₀)",
      "vars": "P_minus: full model value sau benchmark curve−h;P_plus:sau+h;P₀:full base value;h>0:annual decimal parallel benchmark bump;C_eff:annual normalized curvature. Same spread/vol assumptions,rerun exercise/CF model ở mỗi curve.|P_minus:full model value after benchmark curve−h;P_plus:after+h;P₀:full base value;h>0:annual decimal parallel benchmark bump;C_eff:annual normalized curvature. Hold stated spread/vol inputs fixed and rerun exercise/CF modeling on each curve.",
      "example": "100,49+99,49−200=−0,02;chia 0,0001 →C−200.|100.49+99.49−200=−.02;divide 0.0001 →C−200.",
      "trap": "Không ép C_eff luôn dương.|Do not force C_eff positive."
    },
    {
      "id": "fi13-change",
      "name": "Effective duration–convexity scenario|Effective duration–convexity scenario",
      "eq": "frac(ΔP;P₀)≈−D_eff×Δb+frac(1;2)×C_eff×(Δb)^2",
      "vars": "Δb: annual decimal parallel benchmark shift;D_eff,C_eff: matching effective statistics;P₀:full base price. Non-rate assumptions held as specified.|Δb: annual decimal parallel benchmark move;D_eff,C_eff: matching measures;P₀:base full price;nonrate assumptions held as specified.",
      "example": "D 5,C−200,Δb+0,005 →−2,75%.|D 5,C−200,Δb+.005 →−2.75%.",
      "trap": "Downshift đảo duration sign,không đảo squared contribution.|Downshifts reverse duration sign,not squared contribution."
    },
    {
      "id": "fi13-krd",
      "name": "Key rate central difference|Key-rate central difference",
      "eq": "KRD_k=frac(P_minus_k−P_plus_k;2×h_k×P₀)",
      "vars": "k: benchmark maturity node;P±k: full repriced values under localized±h_k bump and stated interpolation;h_k:decimal annual node bump;P₀:base.|k:benchmark node;P±k:full values under localized±h_k and stated interpolation;h_k:decimal annual node bump;P₀:base.",
      "example": "P−100,2,P+99,8,h 0,001,P₀ = 100 →KRD 2.|P−100.2,P+99.8,h 0.001,P₀ = 100 →KRD 2.",
      "trap": "Nêu interpolation và endpoints.|Specify interpolation and endpoints."
    },
    {
      "id": "fi13-keychange",
      "name": "First-order nonparallel estimate|First-order nonparallel estimate",
      "eq": "frac(ΔP;P₀)≈−ΣKRD_k×Δb_k",
      "vars": "KRD_k: compatible node sensitivities;Δb_k: decimal annual benchmark node changes;P₀:full base price. First order only.|KRD_k:compatible node sensitivities;Δb_k:decimal annual benchmark node changes;P₀:base full price;first order only.",
      "example": "KRD 1/2/3,shocks−0,002/0/+0,002 →−0,4%.|KRD 1/2/3,shocks−.002/0/+.002 →−.4%.",
      "trap": "Second-order twists cần cross terms hoặc reprice.|Second-order twists need cross terms or repricing."
    },
    {
      "id": "fi13-keyportfolio",
      "name": "Portfolio KRD mỗi node|Portfolio KRD by node",
      "eq": "KRD_p_k=Σw_i×KRD_i_k",
      "vars": "w_i: opening full-value weights trong long-only portfolio;KRD_i_k: bond i exposure node k;KRD_p_k:portfolio exposure node k. Same bump conventions.|w_i:opening full-value long-only weights;KRD_i_k:bond i node-k exposure;KRD_p_k:portfolio node-k exposure;consistent bump conventions.",
      "example": "Weights 60/40%,node exposures 1/3 →1,8.|Weights 60/40%,node exposures 1/3 →1.8.",
      "trap": "Không dùng face weight khi prices khác.|Do not use face weights when prices differ."
    }
  ],
  "examples": [
    {
      "id": "fi13-case-model",
      "los": [
        1,
        2
      ],
      "title": "Một bộ giá model có negative convexity|Model prices with negative convexity",
      "facts": "Hypothetical option-aware valuation outputs:P₀ = 100,benchmark−10 bp cho 100,49,+10 bp cho 99,49. Spread/vol held fixed,model rerun;không tuyên bố một actual callable bond cụ thể.|Hypothetical option-aware outputs:P₀ = 100,benchmark−10 bp 100.49,+10 bp 99.49;spread/vol fixed,model rerun;not a specified actual callable.",
      "answer": "h 0,001;Deff 5,Ceff−200. Cho scenario+50 bp,Taylor estimate−2,75%;−50 bp,+2,25%. Chỉ là extrapolation từ local bumped prices;model reprice cần thiết nếu exercise regime đổi.|h 0.001;Deff 5,Ceff−200. Taylor+50 bp estimate−2.75%;−50 bp,+2.25%. These extrapolate local bumps;reprice the model when exercise regimes change."
    },
    {
      "id": "fi13-case-twist",
      "los": [
        3
      ],
      "title": "Cùng duration 6 nhưng twist có kết quả ngược|Equal duration 6 but opposite twist outcomes",
      "facts": "Nodes 2/5/10 năm,KRD A=[1,2,3],B=[3,2,1];consistent first-order partition. Mỗi portfolio MV 1 triệu USD. Node changes−20/0/+20 bp,no other changes.|2/5/10-year nodes,KRD A=[1,2,3],B=[3,2,1],consistent first-order partition;each MV$1 million. Node changes−20/0/+20 bp,no other changes.",
      "answer": "Cả hai sumKRD 6 nhưng A fractional estimate−0,004,currency−4000;B+0,004,+4000. Không thêm scalar convexity cho twist khi chưa có cross-node curvature. Nếu tất cả nodes+10 bp thì cả hai first-order−0,6%.|Both sum to 6,but A estimates−.004 or−4000;B+.004 or+4000. Do not add scalar convexity to a twist without cross-node curvature. A parallel+10 bp gives both−.6% first order."
    },
    {
      "id": "fi13-case-portfolio",
      "los": [
        3
      ],
      "title": "Aggregate từng bucket thay vì cộng mọi numbers|Aggregate each bucket separately",
      "facts": "Long full values 600 k/400 k;bond A KRD=[1,2,3],bond B=[3,2,1] trên same nodes/method. Compatible local sensitivities.|Long full values 600 k/400 k;bond A KRD=[1,2,3],bond B=[3,2,1],same nodes/method;compatible local sensitivities.",
      "answer": "Portfolio vector=[1,8;2;2,2],sum 6. Với−20/0/+20 bp,estimate−0,08% hay−800 USD trên 1 triệu. Đây là weighted node derivative,không một yield-average maturity calculation.|Portfolio vector=[1.8,2,2.2],sum 6. For−20/0/+20 bp,estimate−.08% or−800 on 1 million. This weights node derivatives,not yield-average maturities."
    },
    {
      "id": "fi13-case-empirical",
      "los": [
        4
      ],
      "title": "Observed sensitivity 4 dù structural own-yield duration 6|Observed sensitivity 4 with structural own-yield duration 6",
      "facts": "Illustrative first-order data:benchmark changes−10/0/+10 bp;price-only fractional returns+0,004/0/−0,004;ignore carry/fees. Structural own-yieldD 6;spread change=−1/3 benchmark change.|Illustrative first-order data:benchmark−10/0/+10 bp;price-only fractional returns+.004/0/−.004;ignore carry/fees. Structural own-yieldD 6;spread change=−1/3 benchmark change.",
      "answer": "Regression slope−4 trên decimal units,duration-like 4;total yield change=(2/3)benchmark nên−6×(2/3)=−4. Different measures không mâu thuẫn. Dữ liệu này không chứng minh future spread relation hay thực tế issuer nào;test sample/controls trước hedge.|Decimal regression slope−4 gives duration-like 4;total yield move=(2/3)benchmark and−6×(2/3)=−4. The measures do not conflict. These data establish neither a future spread rule nor a real issuer pattern;test samples/controls before hedging."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi13-q01",
      "question": "Vì sao callable cần effective risk model?|Why does callable debt need effective risk modeling?",
      "options": [
        "Exercise có thể đổi cash schedule|Exercise can change CFs",
        "Coupon luôn floating|Coupon always floats",
        "Own yield không có units|Own yield has no units"
      ],
      "correct": 0,
      "explanation": "Rerun exercise/valuation khi curve đổi.|Rerun exercise/valuation when curves change.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi13-q02",
      "question": "Effective duration thường bump biến nào?|Which variable does effective duration usually bump?",
      "options": [
        "Benchmark curve theo model|Benchmark curve under the model",
        "Số cổ phần|Share count",
        "Chỉ coupon rate|Only coupon rate"
      ],
      "correct": 0,
      "explanation": "Khác fixed-CF own-yield duration.|Distinct from fixed-CF own-yield duration.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi13-q03",
      "question": "Isolate benchmark risk nên xử lý spread/vol thế nào?|To isolate benchmark risk,how handle spread/vol?",
      "options": [
        "Giữ theo assumptions nhất quán đã nêu|Hold under stated consistent assumptions",
        "Đổi tùy ý mỗi phía|Change arbitrarily on each side",
        "Không cần ghi|No need to state"
      ],
      "correct": 0,
      "explanation": "Khác inputs làm sensitivity khó diễn giải.|Different inputs confound sensitivity.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi13-q04",
      "question": "Mọi callable luôn negative convexity?|Is every callable always negatively convex?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có bất kể call dates|Yes regardless of call dates"
      ],
      "correct": 0,
      "explanation": "Phụ thuộc rate/exercise region/model.|Depends on rates,exercise region and model.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi13-q05",
      "question": "Pminus 100,49,Pplus 99,49,P₀ = 100,h 0,001 benchmark bump. Deff?|Pminus 100.49,Pplus 99.49,P₀ = 100,h 0.001 benchmark bump. Deff?",
      "options": [
        "5|5",
        "0,5|0.5",
        "10|10"
      ],
      "correct": 0,
      "explanation": "1/(2×0,001×100).|1/(2×.001×100).",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi13-q06",
      "question": "Pminus 100,49,Pplus 99,49,P₀ = 100,h 0,001. Ceff?|Pminus 100.49,Pplus 99.49,P₀ = 100,h 0.001. Ceff?",
      "options": [
        "−200|−200",
        "200|200",
        "−20|−20"
      ],
      "correct": 0,
      "explanation": "−0,02/(0,001 ²×100).|−.02/(.001 ²×100).",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi13-q07",
      "question": "Deff 5,Ceff−200,benchmark+50 bp. Approx percent change?|Deff 5,Ceff−200,benchmark+50 bp. Approx percent change?",
      "options": [
        "−2,75%|−2.75%",
        "−2,25%|−2.25%",
        "+2,25%|+2.25%"
      ],
      "correct": 0,
      "explanation": "−2,5%−0,25%.|−2.5%−.25%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi13-q08",
      "question": "Deff 5,Ceff−200,benchmark−50 bp. Approx percent change?|Deff 5,Ceff−200,benchmark−50 bp. Approx percent change?",
      "options": [
        "2,25%|2.25%",
        "2,75%|2.75%",
        "−2,75%|−2.75%"
      ],
      "correct": 0,
      "explanation": "+2,5%−0,25%.|+2.5%−.25%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi13-q09",
      "question": "Ceff âm,downshift:convexity contribution có dấu gì?|Negative Ceff,downshift:sign of convexity contribution?",
      "options": [
        "Âm,offset một phần duration gain|Negative,partially offsets duration gains",
        "Dương vì rates giảm|Positive because rates fall",
        "Luôn 0|Always 0"
      ],
      "correct": 0,
      "explanation": "Shock squared,C vẫn âm.|Shock is squared,C stays negative.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi13-q10",
      "question": "Effective Taylor approximation có exact cho mọi large shock?|Are effective Taylor approximations exact for every large shock?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu dùng 2 decimals|Yes with 2 decimals"
      ],
      "correct": 0,
      "explanation": "Model/CF nonlinearity còn quan trọng.|Model/CF nonlinearity still matters.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi13-q11",
      "question": "Exercise regime đổi mạnh thì bước tốt hơn?|If exercise regimes change sharply,what is preferable?",
      "options": [
        "Full scenario repricing trong model|Full scenario repricing in the model",
        "Scale duration cũ vô hạn|Scale old duration indefinitely",
        "Bỏ options|Ignore options"
      ],
      "correct": 0,
      "explanation": "Local summary có thể kém.|Local summaries can weaken.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi13-q12",
      "question": "+50 bp decimal là gì?|What decimal is+50 bp?",
      "options": [
        "0,005|0.005",
        "0,05|0.05",
        "50|50"
      ],
      "correct": 0,
      "explanation": "50×0,0001.|50×.0001.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi13-q13",
      "question": "KRD đo sensitivity ở đâu?|Where does KRD measure sensitivity?",
      "options": [
        "Một benchmark maturity node theo bump rule|A benchmark maturity node under a bump rule",
        "Chỉ final maturity cash|Only final maturity cash",
        "Chỉ spread issuer|Only issuer spread"
      ],
      "correct": 0,
      "explanation": "Specify interpolation/endpoints.|Specify interpolation/endpoints.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi13-q14",
      "question": "SumKRD≈parallelDeff cần gì?|What supports sumKRD≈parallelDeff?",
      "options": [
        "Bump partition,coverage và model consistent|Consistent bump partition,coverage and model",
        "Chỉ cùng units dollar|Only matching dollar units",
        "Không cần assumptions|No assumptions"
      ],
      "correct": 0,
      "explanation": "Không universal exact equality.|Not universal exact equality.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi13-q15",
      "question": "Ứng dụng:KRD 1/2/3,node shocks−20/0/+20 bp. Approx percent change?|Enrichment:KRD 1/2/3,node shocks−20/0/+20 bp. Approx percent change?",
      "options": [
        "−0,4%|−0.4%",
        "+0,4%|+0.4%",
        "−0,6%|−0.6%"
      ],
      "correct": 0,
      "explanation": "−[1×−0,002+3×0,002].|−[1×−.002+3×.002].",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi13-q16",
      "question": "Ứng dụng:full MV 600 k/400 k,nodeKRD 1/3. Portfolio nodeKRD?|Enrichment:full MV 600 k/400 k,nodeKRD 1/3. Portfolio nodeKRD?",
      "options": [
        "1,8|1.8",
        "2|2",
        "4|4"
      ],
      "correct": 0,
      "explanation": "0,6×1+0,4×3.|.6×1+.4×3.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi13-q17",
      "question": "Ứng dụng:KRD 1,8/2/2,2,shocks−20/0/+20 bp. Estimate trên MV 1 triệu USD?|Enrichment:KRD 1.8/2/2.2,shocks−20/0/+20 bp. Estimate on MV$1 million?",
      "options": [
        "−800|−800",
        "800|800",
        "−8.000|−8,000"
      ],
      "correct": 0,
      "explanation": "−0,0008×1 triệu.|−.0008×1 million.",
      "type": "numerical"
    },
    {
      "los": 3,
      "id": "fi13-q18",
      "question": "Scalar convexity có đủ second-order cho twist bất kỳ?|Does scalar convexity suffice for arbitrary second-order twists?",
      "options": [
        "Không;cross-node curvature hoặc repricing cần thiết|No;cross-node curvature or repricing needed",
        "Có|Yes",
        "Có nếu same D|Yes if same D"
      ],
      "correct": 0,
      "explanation": "Nhiều risk factors có cross terms.|Multiple risk factors have cross terms.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q19",
      "question": "Empirical duration được ước lượng chủ yếu bằng gì?|How is empirical duration principally estimated?",
      "options": [
        "Statistical historical data models|Statistical historical data models",
        "Chỉ đọc coupon|Only read coupons",
        "Không dùng thống kê|No statistics"
      ],
      "correct": 0,
      "explanation": "Khác structural what-if model.|Different from a structural what-if.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q20",
      "question": "Analytical duration tính bằng numerical bumps có trở thành empirical?|Does numerical bumping make analytical duration empirical?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu code dài|Yes with long code"
      ],
      "correct": 0,
      "explanation": "Nguồn estimate/model khác phương pháp arithmetic.|Estimate source/model differs from arithmetic technique.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q21",
      "question": "Observed benchmark sensitivity khác fixed-spread analytical value chứng minh formula sai?|Does different observed benchmark sensitivity prove fixed-spread formulas wrong?",
      "options": [
        "Không,spread co-movement có thể giải thích|No,spread co-movement may explain it",
        "Có|Yes",
        "Có nếu nhiều dữ liệu|Yes with much data"
      ],
      "correct": 0,
      "explanation": "Hai measures trả lời khác questions.|They answer different questions.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q22",
      "question": "Historical coefficient có guarantee future hedge ratio?|Does a historical coefficient guarantee the future hedge ratio?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu regression fit cao|Yes with high fit"
      ],
      "correct": 0,
      "explanation": "Regime/sample/model uncertainty.|Regime,sample and model uncertainty.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q23",
      "question": "Price returns gồm carry/coupon nhưng regression không xử lý có thể làm gì?|What can untreated carry/coupons in returns do to a regression?",
      "options": [
        "Confound interpretation|Confound interpretation",
        "Luôn cải thiện causal estimate|Always improve causality",
        "Không ảnh hưởng bao giờ|Never affect it"
      ],
      "correct": 0,
      "explanation": "Align definition/horizon/controls.|Align definitions,horizons and controls.",
      "type": "application"
    },
    {
      "los": 4,
      "id": "fi13-q24",
      "question": "Negative empirical benchmark duration có tự là arithmetic error?|Is negative empirical benchmark duration automatically an arithmetic error?",
      "options": [
        "Không;drivers/covariance/sample có thể tạo sign này|No;drivers,covariance and samples can produce it",
        "Có|Yes",
        "Có nếu bond long|Yes for a long bond"
      ],
      "correct": 0,
      "explanation": "Không đồng nhất fixed-CF own-yield với observed benchmark sensitivity.|Fixed-CF own-yield and observed benchmark sensitivities differ.",
      "type": "application"
    }
  ],
  "recall": "Tại sao hai duration numbers khác nhau có thể cùng đúng?|Why can different duration numbers both be valid?",
  "recallAnswer": "Chúng có thể bump khác variables,giữ khác assumptions hoặc dùng historical covariance thay structural what-if. So definitions,units và scenario trước.|They may bump different variables,hold different assumptions or use historical covariance rather than structural what-ifs. Compare definitions,units and scenarios first."
});})();
