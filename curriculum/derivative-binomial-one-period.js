/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "derivatives",
  "id": "derivative-binomial-one-period",
  "batch": 78,
  "pdfPage": 24,
  "moduleTitle": "Valuing a Derivative Using a One-Period Binomial Model",
  "title": "Binomial một kỳ: replication và xác suất trung hòa rủi ro|Valuing a Derivative Using a One-Period Binomial Model",
  "lead": "Xây một thị trường hai trạng thái rõ ràng, giải số shares và khoản cash sao chép derivative, rồi suy công thức risk-neutral. Tự kiểm tra hai trạng thái và điều kiện no-arbitrage trước khi nhận một con số.|Build an explicit two-state market, solve the stock and cash positions replicating a derivative, then derive risk-neutral pricing. Check both states and no-arbitrage conditions before accepting a number.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/valuing-derivative-one-period-binomial-model"
    ],
    [
      "CFA · 2027 scope",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ],
    [
      "Columbia · M. Haugh, one-period binomial replication",
      "https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    ]
  ],
  "outcomes": [
    "Giải thích và thực hiện định giá derivative bằng danh mục sao chép trong mô hình binomial một kỳ.|Explain and implement derivative valuation with a replicating portfolio in a one-period binomial market.",
    "Giải thích risk-neutral pricing và phân biệt pricing weights với xác suất thực tế hoặc khẩu vị rủi ro.|Explain risk-neutral pricing and distinguish pricing weights from physical probabilities or investor risk preferences."
  ],
  "losLinks": [
    [
      [
        "d10-states",
        "d10-growth",
        "d10-noarb",
        "d10-delta",
        "d10-bank",
        "d10-replica",
        "d10-hedged",
        "d10-income",
        "d10-exercise"
      ],
      [
        "d10-growth",
        "d10-delta",
        "d10-bank",
        "d10-value",
        "d10-known-div",
        "d10-american"
      ]
    ],
    [
      [
        "d10-noarb",
        "d10-rn",
        "d10-physical",
        "d10-stateprice",
        "d10-income"
      ],
      [
        "d10-weight",
        "d10-rn-value",
        "d10-stateprice",
        "d10-known-div"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "d10-market",
      "title": "1. Ghi toàn bộ thị trường trước khi giải|1. Specify the whole market before solving",
      "text": "Mô hình base có một date hôm nay và một date T, đúng hai possible terminal states. Stock no-income có S 0 hiện tại, Su=u S 0 và Sd=d S 0 vớiu>d>0. Risk-free cash 1 hôm nay thành gross a>0 tại T. a là growth factor cả kỳ, không phải annual rate nếu kỳ khác 1 năm. Derivative terminal payoffs Hu, Hd phải xác định trên cùng states, currency và date. Case xuyên suốt: S 0=110, Su 132, Sd 88, K 115, a 1,04 cho 1 năm; u 1,2, d 0,8. Không nói stock chắc chỉ tăng/giảm 20% ngoài đời; đây là discrete model assumption. Giả trading, funding, shorting và performance không frictions để replicate. Khi payoff phụ thuộc extra unspanned state, hai công cụ stock/cash có thể không đủ.|The base model has today and one terminal date T with exactly two possible states. A no-income stock has S 0 now, Su=u S 0 and Sd=d S 0, with u>d>0. One risk-free cash unit grows to gross a>0. a is the whole-step growth factor, not automatically an annual rate for a shorter step. Derivative payoffs Hu, Hd must use the same states, currency and date. Our running case is S 0=110, Su 132, Sd 88, K 115 and one-year a 1.04, u 1.2, d 0.8. This is a discrete modeling assumption, not a claim that real stocks only move±20%. Replication assumes feasible frictionless trading, funding, shorting and performance. Extra unspanned payoff states may require more instruments."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d10-noarb",
      "title": "2. Kiểm tra d<a<u trước khi tính probability|2. Check d<a<u before computing a probability",
      "text": "Trong base model với cả hai states có thể xảyra và stock/cash tradable, no-arbitrage cần d<a<u. Nếu risk-free gross a lớn hơn hoặc bằngu, stock không outperform cash ởmọistate; short stock và lend proceeds tạo nonnegative cash với positive gain ít nhất một state. Nếu a≤d, mua stock bằng borrowing tạo gain tương tự. Vì vậy p* ngoài[0,1] không phải probability cần“sửa” bằngclamp về 0/1; đó là inconsistent inputs hoặc assumptions. Caseu 1,02, d 0,8, a 1,04: short stock 110, lend 110; cash T 114,4 trong khi repurchase stock tối đa 112,2, ít nhất gain 2,2. Strict boundary matters khi cả hai states possible. Nếu u=d, hai payoff vectors không independent; không divide by zero rồi giả model vẫn complete.|With both states possible and tradable stock/cash, the base model requires d<a<u. If risk-free gross a≥u, stock never outperforms cash; short stock and lend the proceeds for nonnegative cash with a positive gain in at least one state. If a≤d, buy stock with borrowing for the analogous trade. A p* outside[0,1] is not a probability to repair by clamping: it flags inconsistent inputs or assumptions. With u 1.02, d 0.8, a 1.04, short stock 110 and lend 110; cash grows 114.4 while repurchase costs at most 112.2, leaving at least 2.2. Strict boundaries matter when both states are possible. Ifu=d, the payoff vectors lose independence; do not divide by zero and pretend the model remains complete."
    },
    {
      "los": [
        1
      ],
      "id": "d10-payoffs",
      "title": "3. Tính derivative payoff ở từng nhánh|3. Compute derivative payoff at each node",
      "text": "Call K 115 trên Su 132, Sd 88 có Hu 17, Hd 0. Put cùng K có Hu 0, Hd 27. Số này là payoff/underlying unit, không phải current premium hoặc profit đãtrừ cost. Hãy viết table bằng lời: up state 132→call 17/put 0; down state 88→call 0/put 27. Digital claim trả 100 nếu up và 0 nếu down là derivative khác, cần HU 100/Hd 0 chứ không reuse call 17. Derivative value không chỉ phụ thuộc forecast direction; stock price, branch payoffs và funding đều ràng buộc replication. Contract Qunits thì nhân value cuối hoặc scale tấtcả hedge legs nhấtquán, không nhân option payoff hai lần.|A K 115 call on Su 132, Sd 88 has Hu 17, Hd 0; the matching put has Hu 0, Hd 27. These are per-underlying-unit payoffs, not current premiums or profits after cost. Write the states explicitly:132 gives call 17/put 0;88 gives call 0/put 27. A digital claim paying 100 in the up state and 0 otherwise is a different derivative and needs 100/0 rather than reusing 17/0. Forecast direction alone does not price a derivative; stock prices, branch payoffs and funding constrain replication. For Qunits, scale the final value or every hedge leg consistently without multiplying payoff twice."
    },
    {
      "los": [
        1
      ],
      "id": "d10-delta",
      "title": "4. Giải delta từ sự khác biệt giữa hai states|4. Solve delta from the difference between states",
      "text": "Chọn Δ shares và signed bank position B 0 để Δ Su+a B 0=Hu, Δ Sd+a B 0=Hd. Trừ hai equations cho Δ=(Hu−Hd)/(Su−Sd). Callcase Δ 17/44≈0,386364 shares cho 1 call unit; put Δ−27/44≈−0,613636, cần short stock khi replicate long put. Deltaởđây là hedge ratio giữa hai discrete states, không tự là physical probability stock tăng hoặc exercise probability. Với vanilla non income call thường Δ trong[0,1], nhưng generic claim có thể lớn 1: up digital 100/down 0 cho Δ 2,272727. Một contract 100 call units cần 38,636364 shares dưới model fractional trading, không 0,386364 shares cho cả contract.|Choose Δ shares and signed bank position B 0 so Δ Su+a B 0=Hu and Δ Sd+a B 0=Hd. Subtraction gives Δ=(Hu−Hd)/(Su−Sd). The call uses 17/44≈0.386364 shares per call unit; the put uses−27/44≈−0.613636, requiring a short stock in the long put replica. Delta is a discrete-state hedge ratio, not a physical up-probability or an exercise probability. Vanilla no-income call deltas generally lie within[0,1], but generic claims can exceed 1: the 100/0 digital has delta 2.272727. A 100-unit call contract requires 38.636364 shares under fractional-trading assumptions, not 0.386364 shares for the entire contract."
    },
    {
      "los": [
        1
      ],
      "id": "d10-bank",
      "title": "5. Bank position có dấu và phải discount|5. The bank position is signed and discounted",
      "text": "Từ down state, B 0=(Hd−Δ Sd)/a. B 0>0 là lend/deposit; B 0<0 là borrow. Callcase Δ Sd=34, Hd 0, nên B 0=−34/1,04=−32,692308. Portfolio initial cost Δ S 0+B 0=42,5−32,692308=9,807692. Tạiup: stock value 51 trừ debt 34=17; down:34−34=0. Put replica cần short stock−67,5 và lend 77,884615, cost 10,384615; up−81+81=0, down−54+81=27. Nếu dùng B 0−34 thay vì−32,692308 sẽsai vì trộn terminal debt với cash hôm nay. Không tự coi borrow cash là profit; debt phải repay đúnga.|From the down state, B 0=(Hd−Δ Sd)/a. Positive B 0 is lending/deposit; negative B 0 is borrowing. For the call, Δ Sd=34 and Hd 0, so B 0=−34/1.04=−32.692308. Initial cost is Δ S 0+B 0=42.5−32.692308=9.807692. Up state stock 51 less debt 34 gives 17; down 34−34 gives 0. The put replica shorts stock−67.5 and lends 77.884615, cost 10.384615; up−81+81 gives 0, down−54+81 gives 27. Using B 0−34 confuses terminal debt with today’s cash. Borrowed cash is not a profit; the debt must be repaid at the stated growth factor."
    },
    {
      "los": [
        1
      ],
      "id": "d10-hedge",
      "title": "6. Replicate long option hay hedge short option?|6. Replicating a long option versus hedging a short",
      "text": "Với call, riskless hedged portfolio Δ stock−call có terminal 34 ở cả hai states: up 51−17=34, down 34−0=34. Present cost phải là 34/a=32,692308 nên call value=Δ S 0−34/a. Nếu writer bán call ởfair 9,807692, mua stock 42,5 và borrow 32,692308, initial cash net 0; terminal stock−call−debt=0 cả hai states. Nếu market call 11 trong same model, writer nhận thêm 1,192308 hôm nay sau khi dựng replica; invest surplus để complete arbitrage dưới assumptions. Nếu call quote 8 thì buy under priced call, sell replica; không nhầm buy option đồng nghĩa automatically hedged. Real bid/ask, integer contracts, fractional shares, borrowing, margin và model risk có thể xóa tính thực thi.|For the call, the riskless hedged portfolio Δ stock−call pays 34 in both states:51−17 or 34−0. Its current cost must be 34/a=32.692308, so call value=Δ S 0−34/a. A writer selling the call at fair 9.807692, buying stock 42.5 and borrowing 32.692308 has zero net initial cash; terminal stock minus call minus debt is 0 in both states. A market call 11 leaves an extra 1.192308 after funding the replica; invest that surplus to complete the model arbitrage. A quote 8 reverses the trade: buy the under priced call and sell its replica. Real bid/ask, integer contracts, fractional shares, borrowing, margin and model risk can defeat execution."
    },
    {
      "los": [
        2
      ],
      "id": "d10-prob",
      "title": "7. Risk-neutral probability được suy ra, không phải đoán|7. Derive the risk-neutral probability rather than guessing",
      "text": "Thay replication equations vàthu gọncho H 0=[p*Hu+(1−p*)Hd]/a, vớip*=(a−d)/(u−d). Đây là weights khiến discounted stock price match S 0: p*Su+(1−p*)Sd=a S 0. Casep*=(1,04−0,8)/0,4=0,6; call PV=0,6 × 17/1,04=9,807692, khớp stock-bank replica. Down weight 0,4 không phải bỏ down state, chỉ down call payoff 0. Không discount derivative bằng stock expected return sau khi đã dùng risk neutral weights; pricing measure đãđổi weights để dùng risk-free discounting. Trong model valid, p*thuộc(0,1), không phải require mọi investor thật risk neutral.|Substituting the replica equations gives H 0=[p*Hu+(1−p*)Hd]/a, withp*=(a−d)/(u−d). These weights make the discounted stock match S 0: p*Su+(1−p*)Sd=a S 0. Herep*=(1.04−0.8)/0.4=0.6, so the call PV is 0.6 × 17/1.04=9.807692, matching the stock-bank replica. A down weight 0.4 still matters; only the call’s down payoff is 0. Do not then discount at the stock’s expected return: risk-neutral weighting is what allows risk-free discounting. A valid model hasp* within(0,1), without requiring actual investors to be risk neutral."
    },
    {
      "los": [
        2
      ],
      "id": "d10-physical",
      "title": "8. Physical probability dùng cho forecast, không thay pricing weight|8. Physical probabilities forecast outcomes rather than replace pricing weights",
      "text": "Cho analyst physical probability up 0,8, down 0,2 nhưng market S 0 và same branches/rates giữ nguyên. Expected call payoff thực 13,6; discount 4% cho 13,076923 làsai no-arbitrage price 9,807692. Physical expected stock return 12%, khác risk free 4%; option physical expected return≈38,666667% tại fair premium, không tự discount option ởstock return 12%. Sự khác biệt đến risk/leverage và priced state weights. Không có physical probability trong replication linear equations, nhưng không có nghĩa thực markets hoàn toàn independent risk preferences: observed stock price và model inputs đã phản ánh market. Risk-neutral probability là pricing device, không prediction up 60% chắc đúng hay beliefs must agree.|Suppose an analyst assigns physical up/down probabilities 0.8/0.2 while observed S 0, branches and rates stay fixed. Physical expected call payoff is 13.6; discounting it at 4% gives 13.076923, not the no-arbitrage price 9.807692. Physical expected stock return is 12% versus risk-free 4%; the option’s physical expected return is≈38.666667% at its fair premium, not automatically the stock’s 12%. Risk/leverage and priced state weights differ. Physical probabilities do not appear in the replica equations, but observed stock prices and model inputs already reflect markets; real pricing is not universally independent of risk preferences. Risk-neutral probability is a pricing device, not a prediction that up occurs 60% or a requirement that beliefs agree."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d10-time",
      "title": "9. Đúng step length, âm rates và payoff đơn giản|9. Match the step length and handle negative rates",
      "text": "Annual effective 4% trên nửa năm choa=(1,04)^0,5≈1,019803903, không 1,04 và không automatic 1,02 simple. Giữu 1,2, d 0,8, call payoffs 17/0 thìp*≈0,549509757 vàvalue≈9,160257. Model branch sizes phải được calibrate cho đúng horizon; case này cho sẵn branches cho 0,5 year để minh họa convention, không reuse annual volatility tùyý. Negative per-step rate−2% choa 0,98 vẫn valid nếu 0,8<0,98<1,2; p*0,45, call 7,806122. Claim constant 5 ở cả hai states có delta 0, bank 5/a, không cần forecast. Nhớ up/down là relative terminal states, không đảm bảo up return luôn positive nếu underlying declines ở cả hai states và cash growth còn thấp hơn.|Annual-effective 4% over half a year givesa=(1.04)^0.5≈1.019803903, not 1.04 or automatically simple 1.02. Givenu 1.2, d 0.8 and call payoffs 17/0 for that half-year case, p*≈0.549509757 and value≈9.160257. Calibrate branches to the actual horizon; the illustration explicitly supplies half-year branches rather than reusing annual volatility without adjustment. A negative whole-step rate−2% givesa 0.98 and remains valid if 0.8<0.98<1.2: p*0.45 and call 7.806122. A constant 5 claim has delta 0 and bank 5/a without a forecast. Up/down label relative terminal states; both stock returns can be negative if risk-free growth is lower still."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d10-income",
      "title": "10. Dividend phải xuất hiện trong stock hedge|10. Dividends belong in the stock hedge",
      "text": "Base formula p*=(a−d)/(u−d) giảno-income price factors. Extension có known cash dividend 10 trả ngay trước exercise ở T: S 0=110, ex-dividend terminal stock 122/78, a 1,04, call K 115, payoffs 7/0. Stock hedge nhận total 132/88 vì dividend thuộc shareholder. Pricing weight p*=[a S 0−(Sd+10)]/(Su−Sd)=0,6; call value 0,6 × 7/1,04=4,038462. Delta 7/44, bank−Δ(78+10)/a≈−13,461538; stock plus dividend cash trừ debt cho 7/0. Nếu bỏ dividend và dùng ex-dividend prices như total returns sẽ sai weight và replication. Unknown income, stochastic rates hoặc index basis cầnmô hình thêm; không tự thay expected income thành known hedge cash.|The basep*=(a−d)/(u−d) assumes no-income price factors. For an extension, a known cash dividend 10 is paid immediately before exercise at T: S 0=110, ex-dividend terminal stock 122/78, a 1.04 and call K 115 give payoffs 7/0. A stock hedge receives total 132/88 because shareholders also receive the dividend. The pricing weight[a S 0−(Sd+10)]/(Su−Sd)=0.6 gives call value 4.038462. Delta 7/44 and bank−Δ(78+10)/a≈−13.461538 replicate 7/0 using stock plus dividend cash less debt. Omitting the dividend mistakes ex-dividend price changes for total returns. Unknown income, stochastic rates or index basis require richer modeling, not a silent replacement with expected cash."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "d10-limits",
      "title": "11. Một kỳ chưa phải mô hình giá mọi option|11. One period does not price every option",
      "text": "Mô hình complete hai-state định giá mọi claim chỉ phụ thuộc hai states ấy, nhưng branch calibration và assumptions quyết định độ hữu dụng. American style với opportunity exercise hôm nay cần compare current intrinsic với continuation PV; các dates giữa kỳ khác cầntree nhiều steps. Deep-ITM put S 10, Su 12, Sd 8, K 100, a 1,05: European continuation 85,238095, immediate exercise 90 nên American value ít nhất 90 và trong model chỉ allowed t 0/T bằng 90. Không gọi European price 85,238 là in valid vìnhỏ hơn 90. Khi nhiều unspanned states, transaction costs hoặc borrowing constraints, unique perfect replication có thể không còn. Numerical practice ởđây giải thích LOS và là bước chuẩn bị cho advanced models, chưa thay thế PSM, timed mocks hoặc independent academic review.|A complete two-state market prices claims depending only on those states, but branch calibration and assumptions determine practical usefulness. American exercise available today requires comparing immediate intrinsic with continuation PV; additional exercise dates need more tree steps. For a deep-ITM put S 10, Su 12, Sd 8, K 100, a 1.05, European continuation is 85.238095 while immediate exercise is 90. An American option exercisable only today or T has value 90 in this model. The European 85.238 price is not invalid for lying below 90. Extra unspanned states, transaction costs or borrowing constraints can remove unique perfect replication. Numerical practice supports explanatory outcomes and advanced models; it does not replace PSM, timed mocks or independent academic review."
    }
  ],
  "concepts": [
    {
      "id": "d10-states",
      "title": "Hai states và hai công cụ độc lập|Two states and independent instruments",
      "preview": "Stock/cash span hai terminal claims.|Stock/cash span two terminal claims.",
      "text": "Payoffs phải dùng cùng date/currency; additional unspanned states cần model khác.|Match payoff date/currency; additional unspanned states need another model.",
      "example": "Stock 132/88 và risk free cash 1,04 khácstate vectors.|Stock 132/88 and risk free cash 1.04 have independent state vectors.",
      "aliases": [
        "two-state market",
        "complete binomial market"
      ],
      "related": [
        "d10-growth"
      ]
    },
    {
      "id": "d10-growth",
      "title": "Growth factor cho cả step|Whole-step growth factor",
      "preview": "a không phải rate annualized.|a is not an annualized rate.",
      "text": "Annual effectiver và step T choa=(1+r)^T; nửa năm không dùng 1+r tùyý.|Annual effectiver over step T givesa=(1+r)^T; half a year does not automatically use 1+r.",
      "example": "Annual 4%, half year choa≈1,019803903.|Annual 4% over half year givesa≈1.019803903.",
      "aliases": [
        "whole-step growth factor",
        "step accumulation"
      ],
      "related": [
        "d10-noarb"
      ]
    },
    {
      "id": "d10-noarb",
      "title": "Điều kiện no-arbitrage hai trạng thái|Two-state no-arbitrage condition",
      "preview": "d<a<u khi cả hai states possible.|d<a<u when both states are possible.",
      "text": "Weights ngoài 0..1 báo inconsistency, khôngclamp; u=d mất independence.|Weights outside 0..1 flag inconsistency, not a need to clamp; u=d loses independence.",
      "example": "u 1,02 thấp hơna 1,04 cho stock dominatedby cash.|u 1.02 belowa 1.04 lets cash dominate stock.",
      "aliases": [
        "binomial no-arbitrage",
        "d less than a less than u"
      ],
      "related": [
        "d10-delta"
      ]
    },
    {
      "id": "d10-delta",
      "title": "Số shares replicate một claim|Discrete hedge ratio",
      "preview": "Δ=(Hu−Hd)/(Su−Sd).|Δ=(Hu−Hd)/(Su−Sd).",
      "text": "Delta khác physical probability; generic digital có thể delta>1.|Delta differs from physical probability; genericdigitals can have delta>1.",
      "example": "Call 17/0, stock 132/88 cho 17/44 shares.|Call 17/0 on stock 132/88 gives 17/44 shares.",
      "aliases": [
        "discrete hedge ratio",
        "binomial delta"
      ],
      "related": [
        "d10-bank"
      ]
    },
    {
      "id": "d10-bank",
      "title": "Khoản deposit hoặc borrowing có dấu|Signed bank position",
      "preview": "B 0 dương lend, âm borrow.|Positive B 0 lends; negative B 0 borrows.",
      "text": "Terminal bank cash=a B 0; cần discount future debt về hôm nay.|Terminal bank cash=a B 0; discount future debt to today.",
      "example": "Call replica borrow 32,692308 để repay 34.|The call replica borrows 32.692308 to repay 34.",
      "aliases": [
        "signed bank position",
        "replicating cash position"
      ],
      "related": [
        "d10-replica"
      ]
    },
    {
      "id": "d10-replica",
      "title": "Giá bằng cost của replica|Replicating portfolio value",
      "preview": "H 0=Δ S 0+B 0.|H 0=Δ S 0+B 0.",
      "text": "Kiểm tra upvà down cash trước khi accept price; không dùng forecast mean thay replica.|Check up/down cash before accepting price; do not replace replication with a forecast mean.",
      "example": "Stock 42,5−borrow 32,692308=call 9,807692.|Stock 42.5−borrowing 32.692308 gives call 9.807692.",
      "aliases": [
        "replicating portfolio value",
        "stock-bank replica"
      ],
      "related": [
        "d10-hedged"
      ]
    },
    {
      "id": "d10-hedged",
      "title": "Stock hedge cho một short option|Riskless hedged portfolio",
      "preview": "Δ stock−option có same-state cash.|Δ stock−option has equal statewise cash.",
      "text": "Short call writer mua Δ stock và fund đúng bank leg để offset obligation.|A short call writer buys Δ stock and funds the bank leg to offset the obligation.",
      "example": "51−17=34 và 34−0=34.|51−17=34 and 34−0=34.",
      "aliases": [
        "riskless hedged portfolio",
        "short-option hedge"
      ],
      "related": [
        "d10-rn"
      ]
    },
    {
      "id": "d10-rn",
      "title": "Pricing weight trung hòa rủi ro|Risk-neutral pricing weight",
      "preview": "Suy từ stock/cash prices.|Derived from stock/cash prices.",
      "text": "p*=(a−d)/(u−d) trong no income model; không phải up forecast.|p*=(a−d)/(u−d) in the no-income model; it is not an up forecast.",
      "example": "a 1,04, u 1,2, d 0,8 chop*0,6.|a 1.04, u 1.2, d 0.8 givep*0.6.",
      "aliases": [
        "risk-neutral pricing weight",
        "risk-neutral probability"
      ],
      "related": [
        "d10-physical"
      ]
    },
    {
      "id": "d10-physical",
      "title": "Xác suất thực tế|Physical probability",
      "preview": "Dùng cho expected outcomes, khác pricing weights.|Used for expected outcomes, not pricing weights.",
      "text": "Không discount physical expected option payoff ởrisk free rate nếu chưa risk-adjusted.|Do not discount physical expected option payoffs at the risk-free rate without risk adjustment.",
      "example": "Physical up 0,8 cho Ecall 13,6 nhưng fair price 9,807692.|Physical up 0.8 gives Ecall 13.6 but fair price 9.807692.",
      "aliases": [
        "physical probability",
        "real-world probability"
      ],
      "related": [
        "d10-stateprice"
      ]
    },
    {
      "id": "d10-stateprice",
      "title": "Giá hiện tại của cash theo state|State price",
      "preview": "DF nhân risk-neutral weight.|Discount factor times risk-neutral weight.",
      "text": "q_up=p*/a, q_down=(1−p*)/a, sum 1/a; đây là prices không phải probabilities cộng 1.|q_up=p*/a, q_down=(1−p*)/a, sum 1/a; these prices need not sum to 1.",
      "example": "0,6/1,04≈0,576923; down 0,384615.|0.6/1.04≈0.576923; down 0.384615.",
      "aliases": [
        "state price",
        "Arrow-Debreu price"
      ],
      "related": [
        "d10-income"
      ]
    },
    {
      "id": "d10-income",
      "title": "Stock hedge gồm dividend entitlement|Dividend-inclusive stock hedge",
      "preview": "Price change khác total cash return.|Price change differs from total cash return.",
      "text": "Known fixed dividend ở T phải include vào Δ stock cash; không reuse no-income price factors sai.|A known fixed dividend at T belongs in Δ stock cash; do not misuse no-income price factors.",
      "example": "Exdiv 122/78+div 10 cho total 132/88.|Exdiv 122/78 plus div 10 gives total 132/88.",
      "aliases": [
        "dividend-inclusive hedge",
        "binomial dividend treatment"
      ],
      "related": [
        "d10-exercise"
      ]
    },
    {
      "id": "d10-exercise",
      "title": "Continuation và immediate exercise|Continuation versus exercise",
      "preview": "American cần compare giá trị quyền.|American rights require a value comparison.",
      "text": "One-step American exercisabletoday/T lấy max(intrinsic, continuation); nhiều dates cần model thêm.|One-step American exercise today/T uses max(intrinsic, continuation); more dates need a richer model.",
      "example": "Deep ITM put intrinsic 90>European continuation 85,238095.|Deep ITM put intrinsic 90 exceeds European continuation 85.238095.",
      "aliases": [
        "continuation value",
        "binomial early exercise"
      ],
      "related": [
        "d10-states"
      ]
    }
  ],
  "formulas": [
    {
      "id": "d10-growth",
      "name": "Step growth từ annual-effective rate|Step growth from an annual-effective rate",
      "eq": "a=(1+r)^T",
      "vars": "r là annual effective decimal rate, T sốnăm của whole step, a>0 là growth factor. Không tự dùng nominal/simple rate chưa đổi convention.|r is the annual effective decimal rate, T the whole-step years and a>0 the growth factor. Convert nominal/simple conventions before using it.",
      "example": "r 4%, T 0,5 choa≈1,019803903.|r 4%, T 0.5 givea≈1.019803903.",
      "trap": "a 1,04 khácr 0,04; formula probability cầngross a.|a 1.04 differs fromr 0.04; the probability formula needs gross a."
    },
    {
      "id": "d10-delta",
      "name": "Delta của replica hai-state|Two-state replicating delta",
      "eq": "Δ=frac(H_u−H_d;S_u−S_d)",
      "vars": "Hu/Hd derivative currency/unit, Su/Sd terminal stock currency/share, cùng state/date; Δ shares/claim unit, Su≠Sd.|Hu/Hd are derivative currency/claim unit, Su/Sd terminal stock currency/share, in matching states/dates; Δ is shares/claim unit, requiring Su≠Sd.",
      "example": "Call 17/0, stock 132/88 cho Δ 17/44≈0,386364.|Call 17/0, stock 132/88 give Δ 17/44≈0.386364.",
      "trap": "Đây hedge ratio không phải physical probability; generic claim có thểabs(Δ)>1.|This is a hedge ratio, not a physical probability; generic claims can haveabs(Δ)>1."
    },
    {
      "id": "d10-bank",
      "name": "Signed bank cash hôm nay|Signed bank cash today",
      "eq": "B_0=frac(H_d−Δ×S_d;a)",
      "vars": "B 0 currency per claim unit, a whole step growth factor; positive lend, negative borrow. No-income stock hedge.|B 0 is currency per claim unit, a the whole-step growth factor; positive lends, negative borrows. Assumes a no-income stock hedge.",
      "example": "Call Δ 17/44, Sd 88, Hd 0, a 1,04 cho−32,692308.|Call Δ 17/44, Sd 88, Hd 0, a 1.04 give−32.692308.",
      "trap": "Terminal debt 34 không phải initial borrow 34.|Terminal debt 34 is not initial borrowing 34."
    },
    {
      "id": "d10-value",
      "name": "Cost của danh mục sao chép|Replicating portfolio cost",
      "eq": "H_0=Δ×S_0+B_0",
      "vars": "H 0 currency/claim unit, S 0 currency/share, Δ shares/claim unit, B 0 signed current bank cash. Perfect statewise performance assumed.|H 0 is currency/claim unit, S 0 currency/share, Δ shares/claim unit and B 0 signed current bank cash, assuming perfect statewise performance.",
      "example": "0,386363636 × 110−32,692307692=9,807692308.|0.386363636 × 110−32.692307692=9.807692308.",
      "trap": "Đừng cộng borrow amount dương khi B 0 âm; fees/model risk nằm ngoài case.|Do not add a positive borrowing amount when B 0 is negative; fees/model risk are outside the case."
    },
    {
      "id": "d10-weight",
      "name": "Risk-neutral up weight|Risk-neutral up weight",
      "eq": "p^*=frac(a−d;u−d)",
      "vars": "u=Su/S 0, d=Sd/S 0, no interim income, a cash growth factor; d<a<u cho cả hai states possible. p*dimensionless; down weight 1−p*.|u=Su/S 0, d=Sd/S 0, no interim income, a cash growth factor; d<a<u when both states are possible. p* is dimensionless and the down weight is 1−p*.",
      "example": "a 1,04, u 1,2, d 0,8 chop*0,6.|a 1.04, u 1.2, d 0.8 givep*0.6.",
      "trap": "Không dùngr thay a, khôngclampinvalidweights và không gọi đây physical forecast.|Do not user instead ofa, clamp invalid weights or call this a physical forecast."
    },
    {
      "id": "d10-rn-value",
      "name": "Risk-neutral discounted payoff|Risk-neutral discounted payoff",
      "eq": "H_0=frac(p^*×H_u+(1−p^*)×H_d;a)",
      "vars": "Hu/Hd terminal currency/claim unit; p* pricing weight từ matching stock/cash; a whole step growth factor. Nó equivalent replication trong valid complete model.|Hu/Hd are terminal currency/claim unit, p* the pricing weight from matching stock/cash and a the whole-step growth factor. This equals replication in a valid complete model.",
      "example": "Call 0,6 × 17/1,04=9,807692; put 0,4 × 27/1,04=10,384615.|Call 0.6 × 17/1.04=9.807692; put 0.4 × 27/1.04=10.384615.",
      "trap": "Không trộn physical weights với risk free discount hoặc discount lần thứ hai.|Do not mix physical weights with risk-free discounting or discount twice."
    },
    {
      "id": "d10-stateprice",
      "name": "State prices và risk-free discount factor|State prices and the risk-free discount factor",
      "eq": "q_u=frac(p^*;a) , q_d=frac(1−p^*;a) , q_u+q_d=frac(1;a)",
      "vars": "q_up/q_down là currency hôm nay cho một currency unit trả only state up/down tại T; p*dimensionless, a whole-step growth. State prices khác probabilities.|q_up/q_down are today’s currency costs of one currency unit paid only in the up/down state at T; p* is dimensionless, a whole-step growth. State prices differ from probabilities.",
      "example": "p*0,6, a 1,04 choq_up 0,576923, q_down 0,384615, sum 0,961538.|p*0.6, a 1.04 giveq_up 0.576923, q_down 0.384615, sum 0.961538.",
      "trap": "Sum state prices là DF, không phải 1 trừ khi a 1.|State prices sum to DF, not 1 unlessa 1."
    },
    {
      "id": "d10-known-div",
      "name": "Pricing weight với dividend cash cuối kỳ|Pricing weight with an end-period cash dividend",
      "eq": "p^*=frac(a×S_0−(S_d+h);S_u−S_d)",
      "vars": "h known cash dividend/share trả ngay trước European expiry; Su/Sd ex-dividend terminal prices; S 0 cum-entitlement; no other income, a risk free growth. Fixed dividend cả hai states.|h is a known cash dividend/share paid immediately before European expiry; Su/Sd are ex-dividend terminal prices, S 0 includes entitlement, no other income and a is risk free growth. The dividend is the same in both states.",
      "example": "S 0=110, Su 122, Sd 78, h 10, a 1,04 chop*0,6; call K 115 value 4,038462.|S 0=110, Su 122, Sd 78, h 10, a 1.04 givep*0.6; call K 115 value 4.038462.",
      "trap": "Stockreplica bank leg phảiinclude Δ h; không áp formula này cho arbitrary early dividend dates không reinvest.|The stockreplica bank leg must include Δ h; do not apply this formula to arbitrary earlier dividend dates without reinvestment."
    },
    {
      "id": "d10-american",
      "name": "American với hai ngày exercise được cho|American with the specified two exercise dates",
      "eq": "V_A=max(I_0;V_cont)",
      "vars": "I 0 current intrinsic, Vcont replication PV của continuation, same currency/unit. American/Bermudan-style model chỉ allow exercise hôm nay hoặc T, cần more steps cho rights nhiều dates.|I 0 is current intrinsic and Vcont continuation replication PV in the same currency/unit. This specified model allows exercise today or T; more exercise dates require more steps.",
      "example": "Put S 10, K 100, I 90, Vcont 85,238095 cho VA 90.|Put S 10, K 100, I 90, Vcont 85.238095 give VA 90.",
      "trap": "Không max immediate intrinsic vào European không early rights.|Do not add immediate exercise to European options lacking that right."
    }
  ],
  "examples": [
    {
      "id": "d10-case-call",
      "los": [
        1
      ],
      "title": "Case 1 · Dựng một call từ shares và vay|Case 1 · Build a call from shares and borrowing",
      "facts": "S 0=110, Su 132, Sd 88, call K 115, no income, one-stepa 1,04. Fractional trading/borrowing allowed, no fees. Solve Δ, B 0 vàvalue; verify both states.|S 0=110, Su 132, Sd 88, call K 115, no income, one-stepa 1.04. Fractional trading/borrowing allowed, no fees. Solve Δ, B 0, value and verify both states.",
      "answer": "Payoffs 17/0, Δ 17/44, B 0−32,692308, value 9,807692. Terminal debt 34; up stock 51−34=17, down stock 34−34=0. 100 call units scale to 38,636364 shares, borrowing 3.269,230769, premium 980,769231.|Payoffs 17/0, Δ 17/44, B 0−32.692308, value 9.807692. Terminal debt 34; up stock 51−34=17, down stock 34−34=0. 100 call units require 38.636364 shares, borrowing 3,269.230769 and premium 980.769231."
    },
    {
      "id": "d10-case-put",
      "los": [
        1,
        2
      ],
      "title": "Case 2 · Long put cần short stock trong replica|Case 2 · A long-put replica shorts the stock",
      "facts": "S 0=110, Su 132, Sd 88, K 115, a 1,04, no income. Price European put bằng replication và risk neutral; check parity với call 9,807692.|S 0=110, Su 132, Sd 88, K 115, a 1.04, no income. Price a European put by replication and risk neutral pricing; check parity with call 9.807692.",
      "answer": "Put 0/27, Δ−27/44, bank 77,884615, value 10,384615. Risk neutralp*0,6 cho 0,4 × 27/1,04=10,384615. C−P≈−0,576923=S 0−115/1,04. Negative put delta không có nghĩa negative put premium.|Put 0/27, Δ−27/44, bank 77.884615, value 10.384615. Risk neutralp*0.6 gives 0.4 × 27/1.04=10.384615. C−P≈−0.576923=S 0−115/1.04. Negative put delta does not mean a negative put premium."
    },
    {
      "id": "d10-case-belief",
      "los": [
        2
      ],
      "title": "Case 3 · Analyst dự báo up 80%|Case 3 · An analyst forecasts an 80% upchance",
      "facts": "Same no-income S 0=110, Su 132, Sd 88, K 115, a 1,04; physical up 0,8. Analyst discounts call expected payoff bằng risk free 4%.|Same no-income S 0=110, Su 132, Sd 88, K 115, a 1.04; physical up 0.8. An analyst discounts the physical expected call payoff at risk free 4%.",
      "answer": "Physical Epayoff 13,6, PV naive 13,076923; replication/RN price 9,807692 vẫn không đổi khionlybelief changes. RNp*0,6 là pricing weight, không up forecast. Physical expected stock return 12%, call return 38,666667%; không dùng stock return như option discount rate.|Physical Epayoff 13.6 gives naive PV 13.076923; replication/RN price stays 9.807692 when onlybelief changes. RNp*0.6 is a pricing weight, not an up forecast. Physical stock expected return 12% differs from the call’s 38.666667%; do not use the stock return as an option discount rate."
    },
    {
      "id": "d10-case-invalid",
      "los": [
        1,
        2
      ],
      "title": "Case 4 · Model trả probability 1,090909|Case 4 · A model returns probability 1.090909",
      "facts": "S 0=110, u 1,02, d 0,8, a 1,04, no income. Both states possible. Software clamps p*1,090909 về 1 rồi report option fair value.|S 0=110, u 1.02, d 0.8, a 1.04, no income, both states possible. Software clamps p*1.090909 to 1 and reports an option fair value.",
      "answer": "Inputs violate a<u. Short stock 110, lend 110, tại T cash 114,4, repurchase 112,2 hoặc 88, gain 2,2 hoặc 26,4. Clamp che giấu arbitrage/inconsistent calibration. Cần review inputs/model assumptions trước pricing, không coi 1,090909 là physical probability.|The inputs violate a<u. Short stock 110 and lend 110; terminal cash 114.4 repurchases 112.2 or 88, leaving 2.2 or 26.4. Clamping hides arbitrage/inconsistent calibration. Review inputs/assumptions before pricing rather than interpreting 1.090909 as a physical probability."
    },
    {
      "id": "d10-case-div",
      "los": [
        1,
        2
      ],
      "title": "Case 5 · Dividend làm hedge stock có cash khác option|Case 5 · A dividend gives the stock hedge extra cash",
      "facts": "Stock S 0=110, ex-dividend Su 122/Sd 78, known cash dividend 10 paid just before European exercise T, a 1,04, call K 115. No other income/costs.|Stock S 0=110, ex-dividend Su 122/Sd 78, known cash dividend 10 paid just before European exercise T, a 1.04, call K 115, no other income/costs.",
      "answer": "Stock total cash 132/88; call payoff 7/0; p*0,6; value 4,038462. Δ 7/44, bank−13,461538 repays 14; up Δ 132−14=7, down Δ 88−14=0. Bỏ dividend tạo sai hedge; call holder không nhận dividend tự động.|Stock total cash 132/88; call payoff 7/0; p*0.6; value 4.038462. Δ 7/44, bank−13.461538 repays 14; up Δ 132−14=7, down Δ 88−14=0. Omitting the dividend breaks replication; the call holder does not automatically receive it."
    },
    {
      "id": "d10-case-exercise",
      "los": [
        1,
        2
      ],
      "title": "Case 6 · European continuation và quyền exercise hôm nay|Case 6 · European continuation versus exercise today",
      "facts": "S 0=10, Su 12, Sd 8, put K 100, a 1,05, no income. Compare European với option chỉ cho exercise hôm nay hoặc T.|S 0=10, Su 12, Sd 8, put K 100, a 1.05, no income. Compare European with an option allowing exercise only today or T.",
      "answer": "p*0,625, put payoffs 88/92, European PV 85,238095. Immediate intrinsic 90, so extra exercise rights value 90 trong specified two-date model. Không đổi European thành 90; negative European residual−4,761905 là hệ quả restriction/carry.|p*0.625, put payoffs 88/92 and European PV 85.238095. Immediate intrinsic 90 makes the specified two-date exercisable option worth 90. Do not overwrite the European price with 90; its negative residual−4.761905 reflects restrictions/carry."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "d10-q01",
      "question": "No-income S 0=110, Su 132, Sd 88, K 115. Up call payoff/unit?|No-income S 0=110, Su 132, Sd 88, K 115. Up call payoff/unit?",
      "options": [
        "17|17",
        "22|22",
        "0|0"
      ],
      "correct": 0,
      "explanation": "max(132−115,0)=17.|max(132−115,0)=17.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q02",
      "question": "No-income Su 132, Sd 88, call payoffs 17/0. Shares delta/claim unit?|No-income Su 132, Sd 88, call payoffs 17/0. Shares delta/claim unit?",
      "options": [
        "0,386364|0.386364",
        "0,6|0.6",
        "−0,386364|−0.386364"
      ],
      "correct": 0,
      "explanation": "17/(132−88)=17/44.|17/(132−88)=17/44.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q03",
      "question": "Call replica Δ 17/44, Sd 88, Hd 0, a 1,04. Signed B 0?|Call replica Δ 17/44, Sd 88, Hd 0, a 1.04. Signed B 0?",
      "options": [
        "−32,692308|−32.692308",
        "+32,692308|+32.692308",
        "−34|−34"
      ],
      "correct": 0,
      "explanation": "(0−34)/1,04=−32,692308.|(0−34)/1.04=−32.692308.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q04",
      "question": "S 0=110, call Δ 17/44, B 0−32,692307692. Current call value?|S 0=110, call Δ 17/44, B 0−32.692307692. Current call value?",
      "options": [
        "9,807692|9.807692",
        "13,076923|13.076923",
        "17|17"
      ],
      "correct": 0,
      "explanation": "42,5−32,692308=9,807692.|42.5−32.692308=9.807692.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q05",
      "question": "Put payoffs 0/27, Su 132, Sd 88. Put delta?|Put payoffs 0/27, Su 132, Sd 88. Put delta?",
      "options": [
        "−0,613636|−0.613636",
        "+0,613636|+0.613636",
        "0,4|0.4"
      ],
      "correct": 0,
      "explanation": "−27/44≈−0,613636.|−27/44≈−0.613636.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q06",
      "question": "Put delta−27/44, Sd 88, Hd 27, a 1,04. Signed bank B 0?|Put delta−27/44, Sd 88, Hd 27, a 1.04. Signed bank B 0?",
      "options": [
        "77,884615|77.884615",
        "−77,884615|−77.884615",
        "81|81"
      ],
      "correct": 0,
      "explanation": "(27+54)/1,04=77,884615.|(27+54)/1.04=77.884615.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q07",
      "question": "Hedged portfolio Δ stock−call: up stock 51/call 17, down stock 34/call 0. Terminal cash both states?|Hedged portfolio Δ stock−call: up stock 51/call 17, down stock 34/call 0. Terminal cash both states?",
      "options": [
        "34|34",
        "17|17",
        "0|0"
      ],
      "correct": 0,
      "explanation": "51−17=34−0=34.|51−17=34−0=34.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q08",
      "question": "Generic claim pays 100 up/0 down, stock 132/88. Delta?|A generic claim pays 100 up/0 down, stock 132/88. Delta?",
      "options": [
        "2,272727|2.272727",
        "1|1",
        "0,6|0.6"
      ],
      "correct": 0,
      "explanation": "100/44≈2,272727; generic delta không cần≤1.|100/44≈2.272727; generic delta need not be≤1.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q09",
      "question": "100 call units, delta 17/44 shares/unit. Total shares hedge?|100 call units, delta 17/44 shares/unit. Total hedge shares?",
      "options": [
        "38,636364|38.636364",
        "0,386364|0.386364",
        "60|60"
      ],
      "correct": 0,
      "explanation": "100 × 17/44≈38,636364.|100 × 17/44≈38.636364.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q10",
      "question": "Replica price 9,807692, executable call quote 11, same frictionless model. Initial surplus khi sell call/buy replica?|Replica price 9.807692, executable call quote 11, same frictionless model. Initial surplus from sell call/buy replica?",
      "options": [
        "1,192308|1.192308",
        "−1,192308|−1.192308",
        "11|11"
      ],
      "correct": 0,
      "explanation": "11−9,807692=1,192308.|11−9.807692=1.192308.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "d10-q11",
      "question": "No-incomeu=d trong model hai-state: formula Delta denominator 0. Nên làm gì?|No-incomeu=d gives a zero Delta denominator in the two-state model. What should happen?",
      "options": [
        "Kiểm tra degeneracy/independence, không divide by zero|Check degeneracy/independence, do not divide by zero",
        "Đặt Delta 1 luôn|Always set Delta 1",
        "Đặt probability 0,5 và ignore|Set probability 0.5 and ignore"
      ],
      "correct": 0,
      "explanation": "Two independent instruments assumption đãhỏng.|The independent-instrument assumption has failed.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "d10-q12",
      "question": "B 0 âm trong replica nghĩa gì?|What does negative B 0 mean in a replica?",
      "options": [
        "Borrow cash và repay a×abs(B₀)|Borrow cash and repay a×abs(B₀)",
        "Negative option premium|Negative option premium",
        "Risklessprofit không repay|A risklessprofit with no repayment"
      ],
      "correct": 0,
      "explanation": "Bank position có dấu, khác option value.|The bank position is signed and differs from option value.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d10-q13",
      "question": "No-incomeu 1,2, d 0,8, a 1,04. Risk neutralp*?|No-incomeu 1.2, d 0.8, a 1.04. Risk neutralp*?",
      "options": [
        "0,6|0.6",
        "0,8|0.8",
        "−1,9|−1.9"
      ],
      "correct": 0,
      "explanation": "(1,04−0,8)/0,4=0,6.|(1.04−0.8)/0.4=0.6.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q14",
      "question": "p*0,6, call payoffs 17/0, a 1,04. Current value?|p*0.6, call payoffs 17/0, a 1.04. Current value?",
      "options": [
        "9,807692|9.807692",
        "10,2|10.2",
        "13,076923|13.076923"
      ],
      "correct": 0,
      "explanation": "0,6 × 17/1,04=9,807692.|0.6 × 17/1.04=9.807692.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q15",
      "question": "p*0,6, put payoffs 0/27, a 1,04. Current value?|p*0.6, put payoffs 0/27, a 1.04. Current value?",
      "options": [
        "10,384615|10.384615",
        "10,8|10.8",
        "20,769231|20.769231"
      ],
      "correct": 0,
      "explanation": "0,4 × 27/1,04=10,384615.|0.4 × 27/1.04=10.384615.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q16",
      "question": "Physical up 0,8, call payoffs 17/0. Physical expected payoff, không phải fair price?|Physical up 0.8, call payoffs 17/0. Physical expected payoff, not fair price?",
      "options": [
        "13,6|13.6",
        "10,2|10.2",
        "9,807692|9.807692"
      ],
      "correct": 0,
      "explanation": "0,8 × 17=13,6; pricing cần replication/RN weights.|0.8 × 17=13.6; pricing uses replication/RN weights.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q17",
      "question": "No-incomeu 1,02, d 0,8, a 1,04 chop*1,090909. Nên clamp về 1 không?|No-incomeu 1.02, d 0.8, a 1.04 givep*1.090909. Should it be clamped to 1?",
      "options": [
        "Không; inputsviolate no-arbitrage|No; inputs violate no-arbitrage",
        "Có, đó là pricing chuẩn|Yes, that is standard pricing",
        "Có vì physical probability luôn 1|Yes because physical probability is always 1"
      ],
      "correct": 0,
      "explanation": "d<a<u khôngthoả mãn.|d<a<u is not satisfied.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "d10-q18",
      "question": "p*0,6, a 1,04. Giá claim trả 1 chỉ ởup state?|p*0.6, a 1.04. Price of a claim paying 1 only in theup state?",
      "options": [
        "0,576923|0.576923",
        "0,6|0.6",
        "1|1"
      ],
      "correct": 0,
      "explanation": "State price=p*/a, khác probability.|State price=p*/a, not probability.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q19",
      "question": "Claim constant 5 ở cả states, a 1,04. Current value?|A claim pays 5 in both states, a 1.04. Current value?",
      "options": [
        "4,807692|4.807692",
        "5|5",
        "3|3"
      ],
      "correct": 0,
      "explanation": "5/1,04=4,807692.|5/1.04=4.807692.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q20",
      "question": "Half-year a=sqrt(1,04), u 1,2, d 0,8, Hu 17, Hd 0, no income. Derivative value?|Half-year a=sqrt(1.04), u 1.2, d 0.8, Hu 17, Hd 0, no income. Derivative value?",
      "options": [
        "9,160257|9.160257",
        "9,807692|9.807692",
        "8,5|8.5"
      ],
      "correct": 0,
      "explanation": "p*≈0,549509757 rồi E*/a≈9,160257.|p*≈0.549509757 then E*/a≈9.160257.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q21",
      "question": "Negative whole-step rate−2%: a 0,98, u 1,2, d 0,8, Hu 17, Hd 0, no income. Value?|Negative whole-step rate−2%: a 0.98, u 1.2, d 0.8, Hu 17, Hd 0, no income. Value?",
      "options": [
        "7,806122|7.806122",
        "0|0",
        "−7,806122|−7.806122"
      ],
      "correct": 0,
      "explanation": "p*0,45, PV 0,45 × 17/0,98.|p*0.45, PV 0.45 × 17/0.98.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q22",
      "question": "S 0=110, ex-dividend Su 122/Sd 78, known end div 10, a 1,04, European call K 115. Value?|S 0=110, ex-dividend Su 122/Sd 78, known end div 10, a 1.04, European call K 115. Value?",
      "options": [
        "4,038462|4.038462",
        "9,807692|9.807692",
        "7|7"
      ],
      "correct": 0,
      "explanation": "Total stock cash 132/88, p*0,6, call 7/0 cho 4,038462.|Total stock cash 132/88, p*0.6, call 7/0 give 4.038462.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q23",
      "question": "Put intrinsic 90, continuation 85,238095, quyền chỉ exercise hôm nay hoặc T. Value?|Put intrinsic 90, continuation 85.238095, exercise allowed only today or T. Value?",
      "options": [
        "90|90",
        "85,238095|85.238095",
        "175,238095|175.238095"
      ],
      "correct": 0,
      "explanation": "Max rights values, không cộng hai ways.|Take the maximum of alternatives, not their sum.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "d10-q24",
      "question": "RNp*0,6 có nghĩa investors thật neutral risk và up forecast 60%không?|Does RNp*0.6 mean real investors are risk neutral and the up forecast is 60%?",
      "options": [
        "Không; đây là pricing weight từ replication|No; it is a pricing weight derived from replication",
        "Có luôn|Always yes",
        "Chỉ đúng khi call ITM|Only if the call is ITM"
      ],
      "correct": 0,
      "explanation": "Observed inputs và state prices định pricing weights, khác beliefs.|Observed inputs and state prices determine pricing weights, not beliefs.",
      "type": "application"
    }
  ],
  "recall": "Giải Δ và B 0, check payoff cả hai states, rồiderivep*. Vìsao physical up 80% không đượcdiscountởrisk free để thay price? Nếu p*>1, nên sửa cái gì?|Solve Δ and B 0, check both state payoffs, then derivep*. Why cannot a physical 80%upchance be discounted at risk free to replace the price? Ifp*>1, what needs review?",
  "recallAnswer": "No-arbitrage cầnd<a<u vàno-income matched inputs. H 0=Δ S 0+B 0=E*[H]/a, p*pricing weight khác physical probability. Invalidp* báo inconsistent model; khôngclamp. Includeincome, signed funding, step conventions và exercise rights trước pricing.|No-arbitrage needs d<a<u and matched no-income inputs. H 0=Δ S 0+B 0=E*[H]/a with pricing weights distinct from physical probabilities. Invalidp* signals model inconsistency; do not clamp. Include income, signed funding, step conventions and exercise rights."
});})();
