/* Original bilingual teaching and fictional cases; CFA2027 LevelI scope. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "alternatives",
  "id": "alternative-performance-returns",
  "batch": 80,
  "pdfPage": 25,
  "moduleTitle": "Alternative Investment Performance and Returns",
  "title": "Đầu tư thay thế: đo lường kết quả, lợi nhuận và phí|Alternative Investment Performance and Returns",
  "lead": "Lập sổ dòng tiền trước khi đọc IRR hoặc tỷ lệ phí. Tách lợi nhuận gộp với ròng, tiền đã thu với NAV còn lại, rồi tính phí quản lý, ngưỡng lợi nhuận, HWM và thứ tự phân phối theo hợp đồng.|Build a cash-flow ledger before interpreting IRR or fee rates. Separate gross/net and realized/residual value, then calculate fees, hurdles, high-water marks and waterfalls under the actual terms.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/alternative-investment-performance-and-returns"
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
      "ILPA · 2025 granular performance definitions",
      "https://ilpa.org/wp-content/uploads/2025/04/ILPA-Performance-Template-Definitions-Granular-Methodology-v1.1.pdf"
    ],
    [
      "ILPA · 2017 subscription-line guidance; historical methodological support",
      "https://ilpa.org/wp-content/uploads/2017/06/ILPA-Subscription-Lines-of-Credit-and-Alignment-of-Interests-June-2017.pdf"
    ]
  ],
  "outcomes": [
    "Đánh giá kết quả đầu tư thay thế theo thời điểm dòng tiền, định giá, chuẩn so sánh và sai lệch dữ liệu.|Appraise alternative-investment performance using cash-flow timing, valuation, benchmarks and relevant data biases.",
    "Tính và giải thích lợi nhuận gộp/ròng, các lớp phí và phân chia tiền thu theo giả định được nêu rõ.|Calculate and interpret gross/net returns, fee layers and proceeds allocation under explicit assumptions."
  ],
  "losLinks": [
    [
      [
        "alt2-basis",
        "alt2-hpr",
        "alt2-twr",
        "alt2-irr",
        "alt2-dpi",
        "alt2-rvpi",
        "alt2-tvpi",
        "alt2-moic",
        "alt2-line",
        "alt2-bias"
      ],
      [
        "alt2-hpr",
        "alt2-twr",
        "alt2-irr",
        "alt2-dpi",
        "alt2-rvpi",
        "alt2-tvpi",
        "alt2-moic",
        "alt2-single-irr"
      ]
    ],
    [
      [
        "alt2-mf",
        "alt2-order",
        "alt2-hard",
        "alt2-soft",
        "alt2-hwm",
        "alt2-catchup",
        "alt2-crystallize",
        "alt2-waterfall",
        "alt2-clawback",
        "alt2-leverage"
      ],
      [
        "alt2-management",
        "alt2-independent",
        "alt2-postmanagement",
        "alt2-hard-hwm",
        "alt2-soft",
        "alt2-hwm-update",
        "alt2-catchup",
        "alt2-net-nav",
        "alt2-net-return",
        "alt2-equity-return",
        "alt2-single-irr"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "alt2-ledger",
      "title": "1. Chọn góc nhìn và ghi ngày từng dòng tiền|1. Choose the perspective and date every cash flow",
      "text": "Trước tiên chọn cấp tài sản, toàn quỹ hay một nhóm quyền lợi của LP. Lợi nhuận gộp của tài sản trước phí quỹ khác lợi nhuận ròng của nhà đầu tư sau phí, chi phí và carry. Cùng tên MOIC có thể dùng mẫu số hoặc cơ sở gộp/ròng khác nhau giữa báo cáo; cần yêu cầu định nghĩa. Với LP, góp vốn mang dấu âm, nhận phân phối mang dấu dương. NAV còn lại tại ngày định giá được dùng làm giá trị cuối kỳ ước tính khi tính IRR tạm thời; đó chưa phải tiền đã thu. Ghi nhận khoản góp để trả phí và chi phí nhất quán theo định nghĩa báo cáo, dù khoản đó nằm trong hay ngoài hạn mức cam kết. Trước khi so nhà quản lý, cần khớp đồng tiền, thời gian đo lường, ngày định giá và cách xử lý tài trợ vốn. Không trừ phí lần nữa nếu NAV hoặc phân phối đã là số ròng.|First choose the asset, whole fund or an LP share class. Gross investment return before fund fees differs from investor return after fees, expenses and carry. Reports can use different gross/net bases and denominators for MOIC; request definitions rather than assume. From the LP perspective, contributions are negative and distributions positive; remaining LP NAV is an estimated terminal value in interim IRR, not realized cash. Include fee/expense contributions consistently under the reporting definition, whether inside or outside commitment limits. Match currency, horizon, valuation date and financing treatment before comparing managers. Do not subtract fees again from already net NAV or distributions."
    },
    {
      "los": [
        1
      ],
      "id": "alt2-measures",
      "title": "2. HPR, TWR và IRR trả lời những câu khác nhau|2. HPR, TWR and IRR answer different questions",
      "text": "Lợi nhuận trong kỳ nắm giữ (HPR) đơn giản dùng giá trị đầu kỳ, cuối kỳ và phân phối cuối kỳ khi không có góp vốn bên ngoài giữa kỳ. Nếu có dòng tiền giữa kỳ, cần chia các kỳ nhỏ tại thời điểm dòng tiền hoặc dùng phương pháp có ngày cụ thể. TWR nối lợi nhuận các kỳ nhỏ, giảm ảnh hưởng của quy mô và thời điểm dòng tiền bên ngoài. IRR tìm tỷ lệ chiết khấu làm NPV của dòng tiền nhà đầu tư bằng 0, nên phụ thuộc cả số tiền lẫn ngày thu chi. TWR hữu ích để so quá trình đầu tư khi nhà quản lý không kiểm soát dòng tiền bên ngoài; lợi nhuận theo trọng số tiền phản ánh trải nghiệm nhà đầu tư và thời điểm gọi vốn nhưng vẫn cần diễn giải. Danh mục từ 100 lên 110, nhận thêm vốn 50 rồi từ 160 giảm còn 144 có TWR bằng 1,1 × 0,9 − 1 = −1%. Phép tính (144 − 100 − 50)/100 = −6% không phải TWR. Không chọn chỉ tiêu chỉ vì nó cao hơn.|A simple holding-period return uses beginning value, ending value and end-period distributions without interim external contributions. Mid-period flows require subperiod splitting or dated cash-flow methods. TWR links subperiod returns to reduce external flow size/timing effects; IRR solves zero NPV for investor cash flows and therefore depends on amounts and dates. TWR helps compare an investment process when external flows are outside manager control; money-weighted returns describe investor experience and drawdown timing but still require interpretation. A 100→110 path, then contribution 50 and ending 144 has TWR 1.1 × 0.9−1=−1%; the−6% simple cash subtraction is not TWR. Do not choose the metric merely because it is higher."
    },
    {
      "los": [
        1
      ],
      "id": "alt2-irr",
      "title": "3. IRR cần đúng dấu, ngày và giá trị còn lại|3. IRR requires signs, dates and residual NAV",
      "text": "LP góp 100 tại thời điểm 0, nhận 60 sau một năm và 60 sau hai năm, không còn NAV hay phí khác: IRR xấp xỉ 13,066239%. Tổng nhận 120 không đồng nghĩa lợi nhuận năm 20% vì tiền về vào hai thời điểm. Nếu quỹ chưa thoái hết khoản đầu tư, thêm NAV ròng còn lại như một khoản thu ước tính tại ngày định giá để tính IRR tạm thời, đồng thời công bố mức phụ thuộc vào thẩm định. Dòng tiền đổi dấu nhiều lần có thể có nhiều IRR hoặc không có nghiệm duy nhất có ý nghĩa; kết quả phần mềm không tự là kết luận kinh tế. IRR không chứng minh mọi khoản phân phối thực tế sẽ được tái đầu tư ở chính IRR. So NPV hoặc tài sản cuối cùng cần giả định riêng về tái đầu tư và chi phí vốn. Quy đổi một giai đoạn rất ngắn ra năm có thể tạo tỷ lệ cao nhưng không tương ứng số tiền lời lớn.|An LP pays 100 at 0 and receives 60 at year 1 and 60 at year 2, with no residual or other fees: IRR≈13.066239%. Receiving 120 in total does not imply 20% annually because cash arrives on two dates. For an unfinished fund, include residual net NAV at the valuation date as a terminal inflow in interim IRR and disclose its appraisal dependence. Multiple cash-flow sign changes can produce multiple IRRs or no meaningful unique IRR; do not treat a solver’s output as truth. IRR does not prove distributions can actually be reinvested at that rate; NPV and wealth comparisons need their own reinvestment/cost-of-capital assumptions. Annualizing short horizons can produce impressive headlines with modest wealth gains."
    },
    {
      "los": [
        1
      ],
      "id": "alt2-multiples",
      "title": "4. DPI, RVPI và TVPI: phần đã nhận và phần còn trên sổ|4. DPI, RVPI and TVPI separate received and residual value",
      "text": "Trên cùng cơ sở ròng của LP, DPI bằng phân phối lũy kế chia vốn đã góp; RVPI bằng NAV ròng còn lại chia vốn đã góp; TVPI bằng DPI cộng RVPI. Đã góp 100, nhận phân phối 45 và còn NAV 75 cho DPI 0,45x, RVPI 0,75x, TVPI 1,20x. Không thay mẫu số bằng cam kết 150: phần chưa góp chưa được cấp vốn. Phân phối có thể bằng tiền hoặc bằng tài sản theo giá trị báo cáo xác định, và có thể gồm hoàn vốn cùng lợi nhuận. Các tình huống tính toán ở đây dùng phân phối tiền mặt để tách số đã nhận với NAV còn lại. NAV 75 chưa hiện thực hóa; giảm định giá 20% còn 60 làm TVPI thành 1,05x trong khi DPI vẫn 0,45x. TVPI không chứa thời gian: chỉ với một lần góp 100 ban đầu, không dòng tiền giữa kỳ hay NAV còn lại và một lần thu 120 cuối cùng, nhận sau một năm cho IRR 20%, sau hai năm cho IRR 9,544512%. Có phân phối giữa kỳ thì cùng TVPI 1,2x chưa đủ suy IRR. MOIC gộp cấp tài sản không mặc nhiên là TVPI ròng của LP; luôn đọc định nghĩa báo cáo.|On a consistent LP net basis, DPI is cumulative distributions divided by paid-in, RVPI is remaining net NAV divided by paid-in, and TVPI equals DPI plus RVPI. Paid-in 100, distributions 45 and NAV 75 giveDPI 0.45 x, RVPI 0.75 x and TVPI 1.20 x. Do not divide by commitment 150: unfunded capital has not been supplied. Distributions can be cash or in-kind assets at the specified reporting value and can include returned capital and profit. The original cases here use cash-only distributions to avoid mixing received proceeds with residual NAV. A 20%haircut of unrealized NAV 75 to 60 lowersTVPI to 1.05 x whileDPI remains 0.45 x. TVPI omits timing: only with one initial contribution 100, no interim flows or residual NAV, and one final cash distribution 120 does receipt after one year implyIRR 20% versus 9.544512% after two years. With interim distributions, TVPI 1.2 x alone cannot determine IRR. Asset-level gross MOIC is not automatically LP net TVPI; read definitions when reports label a net multiple MOIC."
    },
    {
      "los": [
        1
      ],
      "id": "alt2-lines",
      "title": "5. Vay cầu nối có thể tăng IRR nhưng giảm tiền lời|5. A subscription line can raise IRR while reducing profit",
      "text": "Tài sản mua 100 tại thời điểm 0, bán 121 sau hai năm. Không vay cầu nối: LP góp 100 lúc đầu, nhận 121 cuối năm 2, IRR 10%, hệ số thu về 1,21x. Nếu hạn mức tín dụng ứng tiền mua tài sản lúc đầu, rồi LP góp 105 cuối năm 1 để trả gốc 100 và lãi, phí 5, LP vẫn nhận 121 cuối năm 2: IRR 15,238095%, hệ số 1,152381x, lợi nhuận tiền giảm từ 21 còn 16. Tài sản không tạo thêm lợi nhuận; thời gian vốn LP thực góp ngắn hơn làm IRR cao trong trường hợp này. Không suy rằng trì hoãn gọi vốn luôn tăng IRR: khoản đầu tư lỗ hoặc chi phí vay cao có thể cho kết quả ngược lại. Hãy đọc đòn bẩy, nghĩa vụ tài trợ của LP, ngày bắt đầu tính lợi nhuận ưu tiên và kết quả có/không dùng khoản vay. Chưa bị gọi vốn không đồng nghĩa chưa chịu rủi ro hay không có nghĩa vụ tiền mặt tương lai.|An asset buys 100 at 0 and sells 121 at year 2. Without a line, the LP contributes 100 at 0 and receives 121 at 2: IRR 10%, multiple 1.21 x. A line funds the purchase, then the LP contributes 105 at year 1 to repay 100 principal plus 5 interest/fees and receives 121 at year 2: IRR 15.238095%, multiple 1.152381 x and profit 16 instead of 21. The asset earned no extra return; shorter call timing raises headline IRR in this case. Delay does not always raise IRR: losses or high financing costs can reverse the effect. Review line leverage, funding obligations, preferred-return accrual dates and performance with/without the line. Uncalled LP capital does not mean no exposure or future funding duty."
    },
    {
      "los": [
        1
      ],
      "id": "alt2-bias",
      "title": "6. Nhận diện sai lệch dữ liệu và chọn chuẩn so sánh|6. Name data biases and use a matching benchmark",
      "text": "Sai lệch sống sót (survivorship bias) xuất hiện khi cơ sở dữ liệu bỏ quỹ đã đóng hoặc thất bại và chỉ giữ quỹ còn hoạt động. Sai lệch bổ sung lịch sử (backfill bias) có thể phát sinh khi nhà quản lý đưa thành tích quá khứ vào sau lúc quyết định báo cáo, thường lựa chọn lịch sử thuận lợi. Sai lệch chọn mẫu còn đến từ báo cáo tự nguyện và phạm vi dữ liệu, khác hai cơ chế trên. Làm mượt định giá hoặc dùng giá cũ là vấn đề đo lường và thời điểm, không phải sai lệch sống sót. Khi so kết quả, cần khớp chiến lược, niên khóa đầu tư, thời gian, đồng tiền, phí, đòn bẩy và ngày định giá. Trung vị nhóm quỹ không tự là danh mục có thể đầu tư. Phương pháp tương đương thị trường niêm yết (PME) áp lịch góp và phân phối tương ứng lên chuẩn công khai để đánh giá chi phí cơ hội; không đơn giản lấy IRR tư nhân trừ lợi nhuận năm của chỉ số. Độ biến động báo cáo thấp có thể làm Sharpe đẹp giả; cần kiểm tra rủi ro kinh tế, thanh khoản và định giá cùng tiền ròng thực nhận.|Survivorship bias omits failed/closed funds while retaining survivors. Backfill can occur when a manager adds historical results after deciding to report, often selecting favorable history. Selection bias also arises from voluntary reporting and sample coverage. Appraisal smoothing and stale prices are measurement/timing issues, not survivorship. Match strategy, vintage, horizon, currency, fees, leverage and valuation dates; the peer median is not automatically investable. Public-market-equivalent analysis applies matched contribution/distribution timing to a public benchmark to assess opportunity cost, rather than simply subtract index returns from private IRR. Suppressed volatility can inflate a reported Sharpe; combine net cash results with exposure, liquidity and valuation stress."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-fee-ledger",
      "title": "7. Lập bảng phí trước khi tính “2 và 20”|7. Build a fee ledger before calculating two-and-twenty",
      "text": "Ghi NAV đầu kỳ, NAV gộp cuối kỳ, dòng tiền bên ngoài, cơ sở và thời điểm tính phí. Phí quản lý 2% có thể áp trên NAV đầu kỳ, NAV gộp cuối kỳ, NAV bình quân, vốn cam kết hoặc vốn đã đầu tư; không có một cơ sở mặc định cho mọi quỹ. Sau đó ghi chi phí quỹ, bù trừ hoặc miễn phí, phí quản lý, cơ sở phí khuyến khích, hurdle/HWM, thời điểm chốt phí và NAV ròng cuối kỳ. Nhóm nhà đầu tư ban đầu có thể đàm phán mức khác. Điều khoản “hoặc phí quản lý hoặc phí kết quả”, chẳng hạn lấy số lớn hơn, khác cộng cả hai; cần đọc hợp đồng. Nếu không có phí và dòng tiền khác, NAV đầu 100, NAV gộp cuối 120, phí 2% giá trị gộp cuối kỳ cho phí quản lý 2,4. Không trừ lại nếu NAV đã sau phí. Phí trên tổng tài sản khi dùng đòn bẩy có thể khác phí trên NAV. Hãy xác định cơ sở bằng số tiền trước khi nhân tỷ lệ.|Record opening NAV, ending gross NAV, external flows and fee bases/timing. A 2%management fee can use beginning NAV, ending gross NAV, average NAV, commitments or invested capital; there is no universal default base. Then record expenses, offsets/waivers, management fee, incentive base, hurdle/HWM, crystallization and net ending NAV. Founder classes can negotiate rates; either/or terms can charge management or performance—for example, the greater—rather than both, and require the contract. With opening 100, gross 120 and 2%of ending gross, MF is 2.4. Do not subtract fees twice from already net NAV. Levered gross assets and NAV can produce different bases. Identify the currency base before multiplying by the rate."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-order",
      "title": "8. Phí khuyến khích độc lập và sau phí quản lý|8. Independent and post-management incentives differ",
      "text": "Không có hurdle, HWM, chi phí hay dòng tiền khác: NAV đầu 100, NAV gộp cuối 120, phí quản lý 2% trên 120 bằng 2,4. Nếu phí khuyến khích 20% tính độc lập trên lợi nhuận gộp 20, phí này bằng 4, NAV ròng 113,6, lợi nhuận 13,6%. Nếu tính sau phí quản lý, lợi nhuận đủ điều kiện là 117,6 − 100 = 17,6; phí khuyến khích 3,52, NAV ròng 114,08, lợi nhuận 14,08%. Cùng tên “2 và 20” nhưng thứ tự khác cho kết quả khác. Không chọn con số trông hợp lý hơn; hợp đồng quyết định. Phí quản lý vẫn 2,4 trong cả hai trường hợp vì cơ sở đã cho; tính khuyến khích sau phí quản lý không có nghĩa tính lại 2% trên 117,6. Đính chính chính thức cũng loại bỏ một chỉ dẫn tính phí độc lập mâu thuẫn với điều khoản sau phí quản lý.|With no hurdle, HWM, expenses or other flows, opening 100 and gross 120 give MF 2.4 at 2%of 120. An incentive 20%independently on gross profit 20 charges 4, leaving 113.6 and 13.6%return. An incentive 20%after management uses 117.6−100=17.6, charges 3.52 and leaves 114.08, or 14.08%. The same two-and-twenty headline has different results. Follow the contract rather than choose the more plausible figure. MF remains 2.4 because its base was given; after management does not recalculate 2%on 117.6. The official errata likewise removes an independent-fee sentence conflicting with post-management terms."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-hurdle",
      "title": "9. Hard hurdle, soft hurdle và catch-up|9. Hard hurdles, soft hurdles and catch-up differ",
      "text": "Cho NAV đầu 100, NAV 115 đã sau phí quản lý, ngưỡng lợi nhuận một năm 8%, tỷ lệ carry 20%, không HWM. Với hard hurdle, chỉ phần vượt 108 chịu phí: 20% × (115 − 108) = 1,4; NAV ròng 113,6. Với soft hurdle đơn giản, 115 > 108 nên tính 20% toàn bộ lợi nhuận đủ điều kiện 15: phí 3, NAV ròng 112. Không áp quy tắc soft nếu chưa vượt ngưỡng; cách xử lý đúng bằng ngưỡng tùy hợp đồng, bài này quy định phải cao hơn hẳn. Catch-up là một bậc phân phối hữu hạn sau quyền ưu tiên của LP, không tự giống bước nhảy phí của soft hurdle. Ngưỡng có thể tính theo năm hoặc lũy kế, đơn hoặc kép, trước hoặc sau phí quản lý; dòng tiền giữa kỳ đòi hỏi điều chỉnh cơ sở vốn. Các công thức ở đây áp cho giả định đã nêu, không phải bộ tính phí chung cho mọi quỹ.|Take opening 100, NAV 115 already after management, an 8%one-year hurdle, 20%carry and no HWM. A hard hurdle charges 20%of 115−108=1.4, leaving 113.6. A simple soft hurdle qualifies because 115>108, then charges 20%of all 15 eligible profit=3, leaving 112. If the threshold is not cleared, this stated soft rule charges 0; the example explicitly uses a strictly-above trigger. Catch-up is a finite allocation tier after LP preference, not automatically the same as a soft cliff. Hurdles can be annual/cumulative, simple/compound and gross/net-of-management; interim flows require adjusted capital bases. These formulas implement specified cases rather than a universal fee engine."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-hwm",
      "title": "10. HWM bảo vệ phần phục hồi lỗ|10. A high-water mark protects loss recovery, not management fees",
      "text": "Xét một nhóm quyền lợi, không dòng tiền bên ngoài, không phí quản lý hay hurdle; phí khuyến khích 20% phần NAV vượt HWM sau phí khuyến khích trước đó. NAV đầu 100; năm 1 giá trị gộp 120 cho phí 4, ròng 116 và HWM mới 116. Năm 2 giá trị gộp 110: phí khuyến khích 0, ròng 110, HWM giữ 116. Năm 3 giá trị gộp 125: phí 20% × (125 − 116) = 1,8, ròng 123,2, HWM mới 123,2. Tính phí trên toàn mức tăng 15 từ đầu kỳ 110 sẽ thu phí cả phần phục hồi lỗ 110→116. Phí quản lý vẫn có thể phát sinh trong năm lỗ nếu hợp đồng quy định. Góp và rút vốn làm tổng tài sản thay đổi; HWM thực tế cần xét theo đơn vị, nhóm quyền lợi hoặc cơ chế cân bằng theo hợp đồng, tránh coi tiền góp mới là thành tích. Tần suất chốt phí và điều khoản đặt lại HWM có ý nghĩa lớn.|For one share class, no external flows, no MF/hurdle and 20%incentive above the previous post-incentive HWM: opening 100, year 1 gross 120 gives fee 4, net 116 and HWM 116. Year 2 gross 110 gives no incentive and HWM stays 116. Year 3 gross 125 charges 20%of 125−116=1.8, leaving 123.2 and new HWM 123.2. Charging all 15 gain from opening 110 would charge the 110→116 loss recovery again. MF can still be due in a loss year. Subscriptions/redemptions change total AUM, so actual HWM uses appropriate per-unit/share class or equalization rules rather than treating new money as performance. Crystallization frequency and reset terms matter."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-combined",
      "title": "11. Kết hợp HWM và hurdle theo hợp đồng|11. Combine HWM and hurdle using the agreement",
      "text": "Trong trường hợp hard hurdle một năm được chỉ định, không dòng tiền bên ngoài và trừ phí quản lý trước: gọi V là NAV sau phí quản lý; ngưỡng bằng số lớn hơn giữa HWM và NAV đầu kỳ × (1 + h); phí khuyến khích bằng i nhân phần dương vượt ngưỡng. Đây là hai phép kiểm tra riêng, không tự lấy HWM × (1 + h). Tình huống gốc: NAV đầu 100, gộp cuối 120, phí quản lý 2% gộp cuối, HWM 105, h = 8%, i = 20%. Khi đó V = 117,6, ngưỡng 108, phí khuyến khích 1,92, NAV ròng 115,68, lợi nhuận 15,68%. Nếu HWM là 115, phí còn 0,52; nếu hurdle bằng 0 và HWM 125, không có phí khuyến khích dù kỳ hiện tại tăng. Đính chính tháng 12 của bài chính thức dùng giá trị sau phí quản lý rồi lấy số lớn hơn giữa HWM và ngưỡng tính trên vốn đầu kỳ; chỉ dẫn độc lập mâu thuẫn đã được xóa. Hợp đồng thực tế có thể kết hợp HWM, hurdle và catch-up khác, nên luôn đọc định nghĩa.|In this specified one-year hard hurdle case without external flows, calculate MF before IF. For post MF value V, the threshold is max(HWM, N 0(1+h)) and IF=i max(0, V−threshold). These are separate tests; do not automatically multiply HWM by 1+h. Original inputs N 0100, gross 120, MF 2%of ending gross, HWM 105, h 8%, i 20% give V 117.6, threshold 108, IF 1.92, net 115.68 and 15.68%return. HWM 115 instead gives fee 0.52; HWM 125 with h 0 gives no incentive despite a positive current year. The official December M 2 correction uses post management value and the greater of HWM and opening capital hurdle, removing a contradictory independent-fee instruction. Other contracts can combine tests differently."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-catchup",
      "title": "12. Dựng thứ tự phân phối có bậc catch-up 100% cho GP|12. Build an explicitly stipulated 100%GP catch-up waterfall",
      "text": "Hợp đồng giả lập: LP đầu tư 100, lợi nhuận ưu tiên một năm 8, carry 20%, không phí quản lý, chi phí khác hay vốn đồng đầu tư của GP; tổng tiền thu 120. Trước hết hoàn vốn 100, rồi trả LP phần ưu tiên 8. Tiếp theo, 100% tiền ở bậc catch-up trả GP đến khi GP đạt tỷ phần mục tiêu 20% lợi nhuận đã phân phối. Gọi khoản này là x: x/(8 + x) = 20%, nên bậc đầy đủ cần 2. Còn 10 chia 80/20: LP nhận thêm 8, GP thêm 2. Tổng LP 116, GP 4; GP được 20% lợi nhuận tổng 20, không phải 100%. Nếu tổng tiền thu chỉ 109, bậc catch-up còn 1: LP 108, GP 1, chưa đạt 20% lợi nhuận 9. Đây là bậc 100% được quy định riêng trong ví dụ, không khẳng định mọi hợp đồng hợp danh hay mẫu ILPA đều dùng 100%. Với hard hurdle không catch-up trên cùng lợi nhuận 20, GP chỉ nhận 2,4 và LP 117,6: điều khoản khác cho phân chia khác.|An explicitly fictional contract invests 100, owes LP one-year preferred profit 8 and pays 20%carry, with no MF, othercosts or GP co-investment; proceeds 120. First return capital 100, then pay LP 8. The GP then receives 100%of cash until its share of distributed profit reaches 20%. Solvex/(8+x)=20%for full catchup 2. Remaining 10 splits 80/20 into LP 8 and GP 2. Totals LP 116, GP 4, so the GP receives 20%of profit 20, not 100%. With proceeds 109, only 1 remains for catchup: GP 1, LP 108, short of 20%of profit 9. This stipulated 100%tier is not a universal LPA or ILPAmodel term. A hard hurdle without catchup on profit 20 instead gives GP 2.4 and LP 117.6."
    },
    {
      "los": [
        2
      ],
      "id": "alt2-waterfall",
      "title": "13. Carry từng thương vụ và nghĩa vụ hoàn trả|13. Deal-level carry and clawback must include losers",
      "text": "Hợp đồng giả lập đơn giản: LP đầu tư 100 vào mỗi trong hai thương vụ, không hurdle hay phí; thoái vốn lần lượt thu 160 và 40. Carry sớm theo thương vụ thắng bằng 20% lợi nhuận 60, trả GP 12. LP nhận 148 từ thương vụ thắng và 40 từ thương vụ lỗ, tổng 188. Nhưng lợi nhuận toàn vòng đời quỹ bằng 160 + 40 − 200 = 0, nên carry mục tiêu bằng 0. Nếu hợp đồng buộc hoàn trả đầy đủ trước thuế, không giới hạn hay mất mát thu hồi, GP phải hoàn 12; LP nhận tổng 200. Cơ chế hoàn vốn toàn quỹ trước sẽ không trả carry trong tình huống lợi nhuận tổng bằng 0 này. Hợp đồng từng thương vụ thực tế có thể bù lỗ, suy giảm giá trị hoặc chi phí trước khi trả carry sớm, không phải luôn bỏ qua thương vụ lỗ. Clawback là quyền yêu cầu hoàn trả; thuế, thời gian, rủi ro tín dụng và khả năng thực thi có thể khiến số thực thu khác 12.|In a simplified fictional contract, LP invests 100 in each of two deals, no hurdle/fees and exits 160/40. Early deal-level 20%carry on the winner’s 60 profit pays GP 12; the LP receives 148 from the winner and 40 from the loser, total 188. Lifetime fund profit is 0 and target carry 0. If the contract requires a full gross clawback with no tax, caps or collection losses, the GP returns 12 and the LP totals 200. A whole-fund capital-return-first waterfall pays no carry here. Actual deal-level contracts can net prior losses, impairments and expenses before early carry; they do not universally ignore losers. Clawback is a claim whose tax, timing, credit and enforcement risks can reduce collection."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "alt2-leverage",
      "title": "14. Đòn bẩy khuếch đại lợi nhuận và rủi ro so sánh|14. Leverage magnifies returns and comparison errors",
      "text": "Tài sản 200 được tài trợ bằng nợ 100 và vốn chủ 100; lợi nhuận tài sản một năm 10%, lãi nợ 5%, không vỡ nợ, thuế hay phí. Tài sản lời 20, trừ lãi 5 còn lợi nhuận vốn chủ 15, tức 15%. Nếu tài sản lỗ 10%, giá trị cuối 180 trừ nợ gốc 100 và lãi 5 còn vốn chủ 75, lợi nhuận −25%. Không dùng chuẩn không đòn bẩy để kết luận nhà quản lý tạo alpha khi mức vay khác nhau. Công thức đơn ở đây giả định nợ được thực hiện đầy đủ, không mô hình hóa vỡ nợ với trách nhiệm hữu hạn hay thanh lý do ký quỹ. Mức rủi ro còn phụ thuộc vị thế gộp/ròng, tài trợ vốn, làm mượt giá và đồng tiền. Đánh giá kết quả cần so rủi ro tương ứng, không chỉ chọn IRR cao nhất.|Assume asset 200, debt 100, equity 100, one-year asset return 10%, debt interest 5% and no default, tax or fees. Asset gain 20 less interest 5 gives equity profit 15, or 15%. At asset return−10%, asset 180 less principal 100 and interest 5 leaves equity 75, or−25%. Do not call leveraged excess returns alpha against an unmatched unlevered benchmark. This simple equation assumes performing debt and does not model limited-liability default or margin liquidation. Exposure, financing, smoothing and currency affect reported risk. Performance appraisal requires matching risk rather than selecting the highest IRR."
    },
    {
      "los": [
        1,
        2
      ],
      "id": "alt2-committee",
      "title": "15. Tổng hợp thành báo cáo cho ủy ban đầu tư|15. Synthesize the evidence for an investment committee",
      "text": "Trước khi đề xuất phân bổ, gửi bảng đối chiếu từ kết quả gộp của tài sản đến số ròng của LP: gọi vốn, phân phối, NAV cuối kỳ, phí và carry. Kèm DPI/RVPI/TVPI, IRR có và không dùng vay cầu nối, bất định định giá và chuẩn cùng niên khóa, chiến lược, đồng tiền. Quỹ A có IRR ròng 18% nhưng TVPI 1,1x chủ yếu từ NAV còn lại; quỹ B có IRR 14%, DPI 1,0x và TVPI 1,4x ở niên khóa hoặc thời gian khác: chưa đủ dữ liệu xếp hạng. Cần hỏi vốn chịu rủi ro trong bao lâu, tiền đã hiện thực hóa, phí đã trả, ngân sách rủi ro và nghĩa vụ thanh khoản. Viết kết luận có điều kiện: chỉ tiêu nào cao hơn, bao nhiêu đã nhận bằng tiền, phần nào phụ thuộc định giá và điều gì cần kiểm tra trước đầu tư. Các tình huống và công thức là tài liệu giảng dạy tự soạn theo mục tiêu học tập, không phải quy trình pháp lý chung cho mọi khoản đầu tư.|Before proposing an allocation, reconcile asset gross to LP net: calls, distributions, ending NAV, fees and carry. Include DPI/RVPI/TVPI, IRR with/without lines, valuation uncertainty and matched vintage/strategy/currency benchmarks. Fund A’s 18%net IRR and 1.1 x TVPI dominated by residual NAV cannot be ranked against Fund B’s 14%IRR, 1.0 x DPI and 1.4 x TVPI at another vintage/horizon without more information. Ask about capital-at-risk duration, realizations, paid fees, risk budget and liquidity duties. State conclusions conditionally: which metric is higher, what was realized, what depends on valuation and what must be checked before investing. Original cases/formulas support the outcomes rather than certify a manager."
    }
  ],
  "concepts": [
    {
      "id": "alt2-basis",
      "title": "Góc nhìn gộp hay ròng của LP|Performance reporting basis",
      "preview": "Khớp đồng tiền, ngày, phí và tài trợ vốn khi so kết quả.|Asset and investor ledgers differ.",
      "text": "Khớp đồng tiền, ngày, phí và tài trợ vốn khi so kết quả. Không trừ phí lần nữa nếu NAV đã là số ròng.|Match currency, date, fees and financing; do not subtract already netted fees twice.",
      "example": "Lợi nhuận tài sản trước phí khác số LP thực nhận sau phí.|Asset gross MOIC need not equal LP net TVPI.",
      "aliases": [
        "performance reporting basis",
        "gross versus net"
      ],
      "related": [
        "alt2-hpr"
      ]
    },
    {
      "id": "alt2-hpr",
      "title": "Lợi nhuận trong kỳ nắm giữ|Holding-period return",
      "preview": "HPR đơn giản áp cho giả định về dòng tiền đã nêu; không xử lý tùy ý các khoản góp giữa kỳ như TWR.|Specify external-flow assumptions.",
      "text": "HPR đơn giản áp cho giả định về dòng tiền đã nêu; không xử lý tùy ý các khoản góp giữa kỳ như TWR.|Simple HPR does not treat arbitrary interim contributions as TWR.",
      "example": "Giá trị 100 lên 110, không dòng tiền khác, cho HPR 10%.|Initial 100, ending 108 and 5 end distribution give 13%.",
      "aliases": [
        "holding-period return"
      ],
      "related": [
        "alt2-twr"
      ]
    },
    {
      "id": "alt2-twr",
      "title": "Lợi nhuận theo trọng số thời gian|Time-weighted return",
      "preview": "Chia kỳ tại dòng tiền bên ngoài và nối các hệ số lợi nhuận để so quá trình đầu tư.|Chain-link around external flows.",
      "text": "Chia kỳ tại dòng tiền bên ngoài và nối các hệ số lợi nhuận để so quá trình đầu tư. Phương pháp cần định giá chính xác tại điểm chia.|Split at flows to compare the investment process, requiring accurate valuations.",
      "example": "Tăng 10% rồi giảm 10% cho TWR −1%, không phải 0%.|+10% then−10% give−1%, not 0.",
      "aliases": [
        "time-weighted return",
        "TWR"
      ],
      "related": [
        "alt2-irr"
      ]
    },
    {
      "id": "alt2-irr",
      "title": "Tỷ suất làm NPV dòng tiền bằng 0|Internal rate of return",
      "preview": "IRR phụ thuộc số tiền và ngày thu chi.|Sensitive to amounts and dates.",
      "text": "IRR phụ thuộc số tiền và ngày thu chi. NAV còn lại làm IRR tạm thời phụ thuộc định giá; nhiều lần đổi dấu có thể tạo nhiều nghiệm.|Residual NAV makes interim IRR valuation-dependent; multiple sign changes can produce multiple IRRs.",
      "example": "Góp 100, nhận 60 sau một năm và 60 sau hai năm cho IRR khoảng 13,066239%.|−100, 60, 60 at 0/1/2 years give 13.066239%.",
      "aliases": [
        "internal rate of return",
        "IRR"
      ],
      "related": [
        "alt2-dpi"
      ]
    },
    {
      "id": "alt2-dpi",
      "title": "Phân phối trên vốn đã góp|DPI",
      "preview": "DPI đo phân phối lũy kế chia vốn đã góp trên cơ sở LP nhất quán.|Not automatically a profit multiple.",
      "text": "DPI đo phân phối lũy kế chia vốn đã góp trên cơ sở LP nhất quán. Phân phối gồm hoàn vốn hoặc lợi nhuận và có thể bằng tài sản theo giá trị báo cáo được quy định.|Distributions include capital return and profit; use consistent net LP cash flows. Include in-kind distributions at the defined reporting value when required by the reporting methodology.",
      "example": "Đã góp 100, phân phối 45 cho DPI 0,45x; không có nghĩa lỗ chắc chắn 55% khi còn NAV.|45 distributions/100 paid-in give 0.45 x.",
      "aliases": [
        "DPI",
        "distributions to paid-in"
      ],
      "related": [
        "alt2-rvpi"
      ]
    },
    {
      "id": "alt2-rvpi",
      "title": "Giá trị còn lại trên vốn đã góp|RVPI",
      "preview": "RVPI đo NAV ròng còn lại chia vốn đã góp.|The unrealized value component.",
      "text": "RVPI đo NAV ròng còn lại chia vốn đã góp. Giảm giá trị thẩm định làm RVPI thay đổi nhưng không đổi tiền phân phối đã nhận.|An appraisal haircut changes RVPI without altering cash DPI already received.",
      "example": "NAV 75 trên vốn góp 100 cho RVPI 0,75x.|75 NAV/100 paid-in give 0.75 x.",
      "aliases": [
        "RVPI",
        "residual value to paid-in"
      ],
      "related": [
        "alt2-tvpi"
      ]
    },
    {
      "id": "alt2-tvpi",
      "title": "Tổng giá trị trên vốn đã góp|TVPI",
      "preview": "TVPI cộng phân phối với NAV còn lại rồi chia vốn đã góp.|DPI+RVPI on a consistent basis.",
      "text": "TVPI cộng phân phối với NAV còn lại rồi chia vốn đã góp. Không dùng cam kết chưa góp làm mẫu số. Hệ số không tự quy đổi theo năm.|Do not use unfunded commitments in the denominator; multiples are not annualized.",
      "example": "DPI 0,45x cộng RVPI 0,75x bằng TVPI 1,20x.|0.45+0.75=1.20 x.",
      "aliases": [
        "TVPI",
        "total value to paid-in"
      ],
      "related": [
        "alt2-moic"
      ]
    },
    {
      "id": "alt2-moic",
      "title": "Hệ số giá trị theo vốn đầu tư xác định|MOIC",
      "preview": "MOIC cần định nghĩa rõ giá vốn và cơ sở gộp/ròng.|Read gross/net and denominator definitions.",
      "text": "MOIC cần định nghĩa rõ giá vốn và cơ sở gộp/ròng. MOIC cấp tài sản có thể khác TVPI ròng của LP vì phí và cơ sở vốn khác nhau.|Asset MOIC can differ from LP net TVPI when fees/capital bases differ.",
      "example": "Cùng tài sản lời nhưng phí quỹ làm hệ số ròng nhà đầu tư thấp hơn.|144 total value/100 invested gives 1.44 x, not 44%annually regardless of horizon.",
      "aliases": [
        "MOIC",
        "multiple on invested capital"
      ],
      "related": [
        "alt2-line"
      ]
    },
    {
      "id": "alt2-line",
      "title": "Hạn mức vay cầu nối của quỹ|Subscription line",
      "preview": "Chi phí tài trợ có thể giảm tiền lời ròng dù IRR báo cáo cao hơn do LP góp muộn.|Delayed calls do not create asset alpha.",
      "text": "Chi phí tài trợ có thể giảm tiền lời ròng dù IRR báo cáo cao hơn do LP góp muộn. Nên báo cáo có và không dùng khoản vay.|Financing costs can reduce wealth despite a higher reported IRR; show with/without line.",
      "example": "Nhận 121 sau góp muộn 105 cho IRR một năm cao hơn góp 100 hai năm, nhưng tiền lời chỉ 16 thay vì 21.|Asset 100→121 with a 105 call at year 1 gives IRR 15.238095% and profit 16.",
      "aliases": [
        "subscription line",
        "capital call facility"
      ],
      "related": [
        "alt2-bias"
      ]
    },
    {
      "id": "alt2-bias",
      "title": "Sai lệch chọn và lưu dữ liệu|Alternative data bias",
      "preview": "Bỏ quỹ thất bại khác thêm lịch sử thành tích sau khi chọn tham gia báo cáo.|Survivorship differs from backfill.",
      "text": "Bỏ quỹ thất bại khác thêm lịch sử thành tích sau khi chọn tham gia báo cáo. Giá cũ là một vấn đề đo lường khác.|Omitting failed funds differs from adding history after electing to report; stale prices are separate.",
      "example": "Cơ sở dữ liệu chỉ còn quỹ sống sót có thể đánh giá quá cao thành tích chung.|A survivors-only database can overstate returns.",
      "aliases": [
        "survivorship bias",
        "backfill bias"
      ],
      "related": [
        "alt2-mf"
      ]
    },
    {
      "id": "alt2-mf",
      "title": "Phí quản lý theo cơ sở hợp đồng|Management fee basis",
      "preview": "NAV đầu kỳ, gộp cuối kỳ, bình quân, vốn cam kết và vốn đã đầu tư có thể cho tiền phí khác nhau với cùng một tỷ lệ.|A rate alone cannot calculate the fee.",
      "text": "NAV đầu kỳ, gộp cuối kỳ, bình quân, vốn cam kết và vốn đã đầu tư có thể cho tiền phí khác nhau với cùng một tỷ lệ.|Beginning, ending gross, average NAV, commitment or invested capital can give different amounts.",
      "example": "Phí 2% trên NAV gộp cuối 120 bằng 2,4.|2%of 120=2.4 differs from 2%of 100=2.",
      "aliases": [
        "management fee basis"
      ],
      "related": [
        "alt2-order"
      ]
    },
    {
      "id": "alt2-order",
      "title": "Thứ tự tính phí khuyến khích|Fee calculation order",
      "preview": "Giữ đúng cơ sở phí quản lý khi chuyển giữa tính khuyến khích độc lập và tính sau phí quản lý.|Independent differs from after management.",
      "text": "Giữ đúng cơ sở phí quản lý khi chuyển giữa tính khuyến khích độc lập và tính sau phí quản lý.|Keep the stipulated MF base even when incentive follows MF.",
      "example": "Lợi nhuận gộp 20 chịu khuyến khích độc lập 20% cho phí 4; sau MF 2,4 thì phí chỉ 3,52.|Gross 120, MF 2.4 give IF 4 independent or 3.52 post MF in the case.",
      "aliases": [
        "fee calculation order",
        "post-management incentive"
      ],
      "related": [
        "alt2-hard"
      ]
    },
    {
      "id": "alt2-hard",
      "title": "Hard hurdle: chỉ thu trên phần vượt ngưỡng|Hard hurdle",
      "preview": "Trong ví dụ một năm, ngưỡng tính từ vốn đầu kỳ theo điều khoản.|Threshold and profit base follow the agreement.",
      "text": "Trong ví dụ một năm, ngưỡng tính từ vốn đầu kỳ theo điều khoản. Không tự cộng lãi kép lên HWM khi hợp đồng quy định hai phép kiểm tra riêng.|The one-year case appliesh to opening capital; do not automatically compound HWM.",
      "example": "NAV đầu 100, sau MF 115, hurdle 8%, carry 20% cho phí 1,4.|Post MF 115, opening 100, h 8%, carry 20% give fee 1.4.",
      "aliases": [
        "hard hurdle"
      ],
      "related": [
        "alt2-soft"
      ]
    },
    {
      "id": "alt2-soft",
      "title": "Soft hurdle: ngưỡng mở quyền thu phí|Soft hurdle",
      "preview": "Theo ví dụ đơn giản, vượt hẳn ngưỡng thì tính phí trên toàn lợi nhuận đủ điều kiện.|An eligibility gate differs from a finite catch-uptier.",
      "text": "Theo ví dụ đơn giản, vượt hẳn ngưỡng thì tính phí trên toàn lợi nhuận đủ điều kiện. Cách xử lý tại đúng ngưỡng phụ thuộc hợp đồng.|Once cleared, the stated simple case charges all profit; contracts differ on equality rules.",
      "example": "Sau MF 115 vượt 108, carry 20% trên lợi nhuận 15 cho phí 3.|Post MF 115, opening 100, h 8%, 20% give fee 3.",
      "aliases": [
        "soft hurdle"
      ],
      "related": [
        "alt2-hwm"
      ]
    },
    {
      "id": "alt2-hwm",
      "title": "HWM bảo vệ phần phục hồi lỗ|High-water mark",
      "preview": "HWM sau phí theo nhóm quyền lợi khác tổng tài sản quản lý.|Check measurement and flow adjustments.",
      "text": "HWM sau phí theo nhóm quyền lợi khác tổng tài sản quản lý. Phí quản lý vẫn có thể phải trả khi phí khuyến khích bằng 0.|A post-incentive share class HWM differs from total AUM; MF may remain due with IF 0.",
      "example": "HWM 116, giá trị mới 125 thì cơ sở phí là 9, không phải mức tăng từ đáy 110.|HWM 116, gross 125, no MF/hurdle, 20% give IF 1.8.",
      "aliases": [
        "high-water mark",
        "HWM"
      ],
      "related": [
        "alt2-catchup"
      ]
    },
    {
      "id": "alt2-catchup",
      "title": "Bậc catch-up và tỷ phần lợi nhuận GP|GP catch-up",
      "preview": "Catch-up giúp GP tiến tới tỷ phần mục tiêu sau quyền ưu tiên của LP.|A 100%tier is not 100%lifetime carry.",
      "text": "Catch-up giúp GP tiến tới tỷ phần mục tiêu sau quyền ưu tiên của LP. Bậc đầy đủ cần đủ tiền; sau đó phần còn lại chia theo hợp đồng.|Full catchup requires enough cash; then apply the contractual residual split.",
      "example": "Ưu tiên LP 8, mục tiêu GP 20%, bậc GP 100% cần catch-up đầy đủ 2.|LP preference 8, 20%carry and 100%GP catchup imply full catchup 2.",
      "aliases": [
        "GP catch-up",
        "catch-up tier"
      ],
      "related": [
        "alt2-crystallize"
      ]
    },
    {
      "id": "alt2-crystallize",
      "title": "Thời điểm chốt phí khuyến khích|Fee crystallization",
      "preview": "Tần suất chốt, điều khoản đặt lại, nhóm quyền lợi và kỳ hurdle ảnh hưởng số tiền phí cùng HWM.|Accrual and payment need not share a date.",
      "text": "Tần suất chốt, điều khoản đặt lại, nhóm quyền lợi và kỳ hurdle ảnh hưởng số tiền phí cùng HWM.|Frequency, resets, share class and hurdle period affect cash fees and HWM.",
      "example": "Phí chốt hằng quý có thể tạo dòng tiền khác chốt cuối năm.|Quarterly crystallization differs from annual netting.",
      "aliases": [
        "fee crystallization"
      ],
      "related": [
        "alt2-waterfall"
      ]
    },
    {
      "id": "alt2-waterfall",
      "title": "Phân phối theo toàn quỹ hay từng thương vụ|Whole-fund versus deal waterfall",
      "preview": "Hợp đồng theo từng thương vụ có thể bù lỗ, suy giảm giá trị và chi phí trước carry sớm; không phải luôn bỏ qua khoản lỗ.|Carry becomes distributable at different times.",
      "text": "Hợp đồng theo từng thương vụ có thể bù lỗ, suy giảm giá trị và chi phí trước carry sớm; không phải luôn bỏ qua khoản lỗ.|Actual deal-level terms can net losses/impairments rather than universally ignore losers.",
      "example": "Tổng lợi nhuận quỹ bằng 0 có thể vẫn đã trả carry cho thương vụ thắng trước đó.|A 60 profit winner and 60 loss loser give 0 lifetime carry in the case.",
      "aliases": [
        "whole-fund waterfall",
        "deal-by-deal waterfall"
      ],
      "related": [
        "alt2-clawback"
      ]
    },
    {
      "id": "alt2-clawback",
      "title": "Hoàn trả carry đã nhận thừa|Carry clawback",
      "preview": "Quyền hưởng cuối cùng khác khoản đã phân phối sớm.|Subject to collection, tax and timing risk.",
      "text": "Quyền hưởng cuối cùng khác khoản đã phân phối sớm. Nghĩa vụ hoàn trả theo hợp đồng không bảo đảm tiền tự động được thu đủ.|Final entitlement can differ from early distribution; refunds are not automatically guaranteed.",
      "example": "Nhận carry sớm 12 nhưng mục tiêu cuối 0 tạo khoản phải hoàn 12, còn chịu rủi ro thu hồi.|Early GP 12 versus target 0 implies 12 owed under full gross clawback.",
      "aliases": [
        "carry clawback"
      ],
      "related": [
        "alt2-leverage"
      ]
    },
    {
      "id": "alt2-leverage",
      "title": "Lợi nhuận tài sản khác lợi nhuận vốn chủ|Leverage in performance",
      "preview": "So rủi ro và tài trợ vốn trước khi kết luận alpha.|Debt funding magnifies losses.",
      "text": "So rủi ro và tài trợ vốn trước khi kết luận alpha. Công thức đơn chỉ áp khi nợ được thực hiện đầy đủ, không mô hình hóa vỡ nợ hoặc thanh lý ký quỹ.|Match risk and financing before claiming alpha; the simple formula assumes performing debt.",
      "example": "Tài sản 200, nợ 100, lãi nợ 5%, tài sản lỗ 10% cho vốn chủ lỗ 25%.|Assets 200, debt 100, asset−10%, interest 5% give equity−25%.",
      "aliases": [
        "leverage in performance"
      ],
      "related": [
        "alt2-basis"
      ]
    }
  ],
  "formulas": [
    {
      "id": "alt2-hpr",
      "name": "HPR không có góp vốn bên ngoài giữa kỳ|HPR without interim external contributions",
      "eq": "r=frac(V_1+D−V_0;V_0)",
      "vars": "V 0 > 0 là giá trị đầu kỳ; V 1 là giá trị cuối kỳ sau phân phối; D là tiền phân phối tại cuối kỳ, tất cả cùng đồng tiền. Không có góp vốn giữa kỳ; nếu gọi là lợi nhuận ròng thì phí đã được phản ánh.|V 0>0 beginning value, V 1 ending value after distribution and D end-period cash distribution, all one currency; no interim contributions and fees already included if labeled net.",
      "example": "Giá trị đầu 100, cuối sau phân phối 108 và phân phối cuối kỳ 5 cho lợi nhuận 13%.|V 0100, V 1108, D 5 giver 13%.",
      "trap": "D có thể gồm hoàn vốn chứ không chỉ thu nhập. Dòng tiền giữa kỳ cần phương pháp theo thời điểm phù hợp.|D can include returned capital, not only income; interim flows require dated treatment."
    },
    {
      "id": "alt2-twr",
      "name": "Nối lợi nhuận theo trọng số thời gian|Chain-linked time-weighted return",
      "eq": "R_TW=∏(1+r_j)−1",
      "vars": "r_j là lợi nhuận dạng thập phân của kỳ nhỏ giữa hai dòng tiền bên ngoài. Tích các hệ số cho lợi nhuận toàn giai đoạn, chưa tự quy đổi ra năm. Cần định giá ngay trước dòng tiền và điều chỉnh giá trị đầu kỳ tiếp theo sau dòng tiền.|r_j is a decimal subperiod return between external flows; the product is for the horizon, not automatically annualized. Value just before each flow and adjust the next start after it.",
      "example": "100→110, góp thêm 50 thành 160 rồi giảm còn 144: lợi nhuận hai kỳ 10% và −10%, TWR −1%.|100→110, then contribute 50 to start 160→144: r 1=10%, r 2=−10%, TWR−1%.",
      "trap": "Không cộng đơn giản các tỷ lệ hoặc chia lợi nhuận cuối cho NAV đầu khi có dòng tiền giữa kỳ lớn.|Do not add returns or divide total gain by initial NAV with a large interim flow."
    },
    {
      "id": "alt2-irr",
      "name": "IRR theo dòng tiền có ngày|Money-weighted IRR from dated cash",
      "eq": "0=Σfrac(CF_t;(1+IRR)^t)",
      "vars": "CFt là dòng tiền có dấu của nhà đầu tư: góp vốn âm, nhận phân phối dương. Khi định giá tạm thời, cộng NAV ròng còn lại vào dòng tiền cuối như giá trị ước tính. t tính bằng năm từ thời điểm đầu; IRR là tỷ lệ năm dạng thập phân nếu có nghiệm duy nhất phù hợp.|CFt is signed investor cash flow: negative contributions, positive distributions; add residual net NAV to terminal CF for interim valuation; t is years from origin. IRR is decimal annualized if uniquely defined.",
      "example": "−100 tại năm 0, +60 tại năm 1, +60 tại năm 2 cho IRR khoảng 13,066239%.|−100 at 0, +60 at 1, +60 at 2 give IRR 13.066239%.",
      "trap": "Không coi NAV thẩm định cuối kỳ là tiền đã nhận. Nhiều lần đổi dấu có thể tạo nhiều IRR.|Do not call appraised terminal NAV realized cash; multiple sign changes can produce multiple IRRs."
    },
    {
      "id": "alt2-dpi",
      "name": "DPI: phân phối trên vốn đã góp|DPI: distributions received over paid-in",
      "eq": "DPI=frac(Dist;P)",
      "vars": "Dist là phân phối lũy kế cho LP; P > 0 là vốn LP đã góp lũy kế trên cơ sở ròng nhất quán, gồm khoản góp trả phí và chi phí theo định nghĩa mẫu số. Kết quả là hệ số x, không phải lợi nhuận năm. Phân phối có thể bằng tiền hoặc tài sản theo giá trị báo cáo; các tình huống gốc ở đây dùng tiền mặt.|Dist is cumulative LP distributions and P>0 cumulative LP paid-in on a consistent net basis, including fee/expense contributions in the defined denominator. It is an x multiple, not annual return. Distributions can be cash or in-kind at the specified reporting value; the original cases here are cash-only.",
      "example": "Phân phối 45, vốn đã góp 100 cho DPI 0,45x.|Dist 45, P 100 give DPI 0.45 x.",
      "trap": "Không coi toàn bộ phân phối là lợi nhuận hoặc dùng cam kết chưa góp làm mẫu số.|Do not treat all Dist as profit or divide by unfunded commitment."
    },
    {
      "id": "alt2-rvpi",
      "name": "RVPI: NAV còn lại trên vốn đã góp|RVPI: remaining LP NAV overpaid-in",
      "eq": "RVPI=frac(NAV_res;P)",
      "vars": "NAVres là NAV ròng còn lại của LP tại ngày định giá; P > 0 là vốn đã góp lũy kế nhất quán. Kết quả là hệ số x phản ánh phần giá trị chưa hiện thực hóa.|NAVres is remaining LP net NAV at the valuation date, P consistent cumulative paid-in>0; the xratio is an unrealized valuation component.",
      "example": "NAV 75 chia vốn góp 100 bằng 0,75x; giảm NAV 20% cho RVPI 0,60x.|NAV 75/P 100=0.75 x; a 20%NAV haircut gives 0.60 x.",
      "trap": "NAV không bảo đảm được hoàn bằng tiền đúng giá báo cáo.|NAV does not guarantee cashout at the reported value."
    },
    {
      "id": "alt2-tvpi",
      "name": "TVPI và các thành phần|TVPI and its decomposition",
      "eq": "TVPI=frac(Dist+NAV_res;P)=DPI+RVPI",
      "vars": "Phân phối và NAV còn lại phải cùng cơ sở gộp/ròng, đồng tiền và ngày chốt. P là vốn đã góp, không phải tổng cam kết. Hệ số x không cho biết thời gian thu tiền.|All LP cash/residual NAV share gross/net basis, currency and cutoff date; P is paid-in, not total commitment. The x ratio contains no horizon information.",
      "example": "(45 + 75)/100 = 1,20x; khi NAV còn 60, TVPI bằng 1,05x.|(45+75)/100=1.20 x; NAV 60 gives 1.05 x.",
      "trap": "Không trừ phí lần hai nếu phân phối và NAV đã là số ròng.|Do not subtract fees twice from already net Dist and NAV."
    },
    {
      "id": "alt2-moic",
      "name": "MOIC tài sản theo giá vốn xác định|Asset MOIC on the defined cost basis",
      "eq": "MOIC=frac(Realized+Residual;Invested)",
      "vars": "Tiền đã thu, giá trị tài sản còn lại và giá vốn đã đầu tư phải cùng cơ sở gộp/ròng, đồng tiền và ngày chốt. Đây là phép tính cấp tài sản, không tự là TVPI ròng của LP.|Realized proceeds, residual asset value and invested asset cost share a defined gross/net basis, currency/cutoff. This is the asset level case, not automatically LP net TVPI.",
      "example": "Giá vốn 100, tổng giá trị tài sản 144 cho MOIC 1,44x.|Cost 100, total asset value 144 give MOIC 1.44 x.",
      "trap": "Hệ số không cho biết thời gian thu tiền hoặc quy mô danh mục. Cần đọc định nghĩa báo cáo.|Multiples omit timing and portfolio scale; read the report definition."
    },
    {
      "id": "alt2-management",
      "name": "Phí quản lý theo cơ sở hợp đồng|Management fee on its contractual base",
      "eq": "MF=m×Base",
      "vars": "m là tỷ lệ phí dạng thập phân cho đúng kỳ; Base là cơ sở tiền tệ theo hợp đồng, chẳng hạn NAV đầu kỳ, gộp cuối kỳ, bình quân hoặc vốn cam kết. MF là số tiền phí quản lý.|m is the decimal fee rate for the period; Base is the contractual currency base(beginning/ending gross/average NAV, commitments, etc.); MF is currency.",
      "example": "2% × giá trị gộp cuối 120 = 2,4; 2% × giá trị đầu 100 = 2.|2%×gross ending 120=2.4; 2%×opening 100=2.",
      "trap": "Tỷ lệ năm cần điều chỉnh kỳ theo hợp đồng. Không tự đổi cơ sở khi tính phí khuyến khích.|Apply contractual period adjustments to annual rates; do not change the base while calculating IF."
    },
    {
      "id": "alt2-independent",
      "name": "Khuyến khích độc lập, không hurdle|Independent incentive in the no-hurdle case",
      "eq": "IF_ind=i×max(0;V_gross−V_0)",
      "vars": "i là tỷ lệ phí khuyến khích dạng thập phân; Vgross là NAV gộp cuối kỳ trước phí; V 0 là NAV đầu kỳ. Không có HWM, hurdle, dòng tiền hay chi phí khác; cơ sở khuyến khích được quy định trước phí quản lý.|i is decimal incentive rate, Vgross ending pre-fee NAV, V 0 opening NAV; no HWM, hurdle, flows or other expenses and the incentive base is explicitly before MF.",
      "example": "i = 20%, Vgross = 120, giá trị đầu 100 cho IF = 4.|i 20%, Vgross 120, V 0100 give IF 4.",
      "trap": "Không áp công thức này khi hợp đồng yêu cầu tính sau phí quản lý.|Do not reuse when terms specify after management."
    },
    {
      "id": "alt2-postmanagement",
      "name": "Khuyến khích sau phí quản lý, không hurdle|Post-management incentive in the no-hurdle case",
      "eq": "IF_post=i×max(0;V_gross−MF−V_0)",
      "vars": "Không có dòng tiền, HWM, hurdle hay chi phí khác. i là tỷ lệ khuyến khích dạng thập phân; Vgross, V 0 và MF là số tiền cùng đồng tiền. Tính MF trước trên cơ sở hợp đồng đã cho.|No flows, HWM, hurdle or other expenses; i is decimal, Vgross, V 0 and MF currency. Compute MF first on its contractual base.",
      "example": "Vgross = 120, MF = 2,4, giá trị đầu 100, i = 20% cho IF = 3,52.|Vgross 120, MF 2.4, V 0100, i 20% give IF 3.52.",
      "trap": "Tính sau phí quản lý không đồng nghĩa trừ tỷ lệ phí thẳng khỏi lợi nhuận gộp bất kể cơ sở.|After management does not mean subtracting fee rates directly from gross return regardless of base."
    },
    {
      "id": "alt2-hard-hwm",
      "name": "Hard hurdle kết hợp HWM theo điều khoản ví dụ|Specified hard hurdle combined with HWM",
      "eq": "IF=i×max(0;V_post−max(HWM;V_0×(1+h)))",
      "vars": "Vpost là NAV cuối kỳ sau phí quản lý MF, trước phí khuyến khích IF; HWM là mức đỉnh áp dụng trước đó; V 0 là vốn đầu kỳ; h là hard hurdle một năm dạng thập phân; i là tỷ lệ khuyến khích. Không dòng tiền bên ngoài; cùng đồng tiền và điều khoản tương ứng.|Vpost is ending NAV after MF and before IF, HWM the applicable previous mark, V 0 opening capital, h a one-year hard hurdle decimal and i incentive decimal. No flows, with matched currency/terms.",
      "example": "Vpost = 117,6, HWM = 105, giá trị đầu 100, h = 8%, i = 20% cho ngưỡng 108 và IF = 1,92.|Vpost 117.6, HWM 105, V 0100, h 8%, i 20% give threshold 108, IF 1.92.",
      "trap": "Không tự tính HWM × (1 + h). Điều khoản khác hoặc dòng tiền giữa kỳ cần xử lý riêng.|Do not automatically use HWM×(1+h); other terms and flow adjustments require another calculation."
    },
    {
      "id": "alt2-soft",
      "name": "Soft hurdle đơn giản, phải vượt hẳn ngưỡng|Simple soft hurdle with a strict trigger",
      "eq": "IF_soft=i×max(0;V_post−V_0) , V_post>V_0×(1+h)",
      "vars": "Chỉ áp dụng khi vượt hẳn ngưỡng theo quy định bài; nếu không, IF = 0. Vpost là NAV sau phí quản lý; V 0 là NAV đầu kỳ; không có HWM hay dòng tiền khác. h là ngưỡng một năm; i là tỷ lệ carry.|The formula applies only strictly above the threshold; otherwise IF 0. Vpost is after MF, V 0 opening, no HWM/flows, h a one-year threshold and i carry fraction.",
      "example": "Vpost = 115, giá trị đầu 100, h = 8%, i = 20% cho IF = 3; nếu Vpost = 107 thì IF = 0.|Vpost 115, V 0100, h 8%, i 20% give IF 3; Vpost 107 gives IF 0.",
      "trap": "Khác hard hurdle cho phí 1,4 và khác bậc catch-up hữu hạn.|Different from hard hurdle 1.4 and from a finite catch-uptier."
    },
    {
      "id": "alt2-hwm-update",
      "name": "Cập nhật HWM sau phí trong ví dụ|HWM update after incentives in the stated case",
      "eq": "HWM_new=max(HWM_old;V_net)",
      "vars": "Một nhóm quyền lợi, không dòng tiền bên ngoài; HWM đo sau phí khuyến khích. Vnet là giá trị cuối sau mọi phí quy định. Không đặt lại mức đỉnh hay điều chỉnh nhóm quyền lợi trong ví dụ.|Single class, no external flows and an after incentive HWM; Vnet ends after all stipulated fees. No resets or share class adjustments in this case.",
      "example": "HWM = 116, Vnet = 110 thì giữ 116; Vnet = 123,2 thì nâng HWM lên 123,2.|HWM 116, Vnet 110 keep 116; Vnet 123.2 raises HWM to 123.2.",
      "trap": "Không coi tổng tài sản tăng do vốn mới là thành tích; quy tắc HWM thực tế phụ thuộc hợp đồng.|Do not treat new money AUM as performance or this update as universal."
    },
    {
      "id": "alt2-catchup",
      "name": "Catch-up đầy đủ với bậc GP 100% được chỉ định|Full catch-up under a stated 100%GP tier",
      "eq": "Catchup_full=frac(k×Pref;1−k)",
      "vars": "Pref là lợi nhuận ưu tiên đã trả LP, tính bằng tiền; k là tỷ phần carry mục tiêu của GP, 0 < k < 1. Bậc này phân bổ 100% tiền lợi nhuận tiếp theo cho GP. Số catch-up thực trả bị giới hạn bởi tiền còn sẵn. Không phí hay vốn đồng đầu tư của GP.|Pref is LP preferred profit already paid, k target GP carry share with 0<k<1; the tier allocates 100%of next profit cash to GP. Actual catchup is capped by available cash. No fees/GP co-investment.",
      "example": "Pref = 8, k = 20% cho bậc đầy đủ 2; nếu chỉ còn tiền 1 thì chỉ trả 1.|Pref 8, k 20% give full 2; available 1 pays only 1.",
      "trap": "Không phải mọi hợp đồng đều dùng bậc GP 100%. Chỉ chia phần còn lại sau khi hoàn thành bậc theo điều khoản.|This is not a universal 100%GP rule; residual splits start only after the tier completes."
    },
    {
      "id": "alt2-net-nav",
      "name": "NAV ròng cuối kỳ từ bảng đối chiếu gộp|Ending net NAV from the gross ledger",
      "eq": "V_net=V_gross−MF−IF−Other",
      "vars": "Vgross là giá trị trước các phí này; MF, IF và Other là tiền phí quản lý, khuyến khích và chi phí khác đã tính đúng cơ sở, thời điểm. Ví dụ không có dòng tiền góp hoặc rút vốn.|Vgross is before these fees; MF, IF and Other are currency amounts calculated on the right bases/timing; no flows in the illustration.",
      "example": "Gộp 120 − MF 2,4 − IF 1,92 − chi phí khác 0 = ròng 115,68.|Gross 120−MF 2.4−IF 1.92−Other 0 give net 115.68.",
      "trap": "Không trừ lần hai phí hoặc khoản giảm định giá đã phản ánh trong số ròng.|Do not double-subtract already netted fees or valuation haircuts."
    },
    {
      "id": "alt2-net-return",
      "name": "Lợi nhuận ròng không dòng tiền bên ngoài|Net return without external flows",
      "eq": "r_net=frac(V_net−V_0;V_0)",
      "vars": "Vnet là NAV ròng cuối kỳ; V 0 > 0 là NAV đầu kỳ, cùng đồng tiền. Không phân phối hoặc góp vốn trong ví dụ. Kết quả dạng thập phân, nhân 100 để ra phần trăm.|Vnet is ending net NAV, V 0>0 beginning NAV, same currency; no distributions/contributions in this case. Output decimal, multiply 100 for%.",
      "example": "115,68/100 − 1 = 15,68%; 113,6/100 − 1 = 13,6%.|115.68/100−1=15.68%; 113.6/100−1=13.6%.",
      "trap": "Nếu có dòng tiền bên ngoài, cần HPR, TWR hoặc IRR theo ngày với giả định thích hợp.|External flows require appropriate HPR/TWR/dated IRR treatment."
    },
    {
      "id": "alt2-equity-return",
      "name": "Lợi nhuận vốn chủ khi thực hiện đầy đủ nghĩa vụ nợ|Equity return with performing debt",
      "eq": "r_E=frac(A_0×r_A−D_0×r_D;E_0) , E_0=A_0−D_0",
      "vars": "A 0 là tài sản đầu kỳ, D 0 là nợ, E 0 > 0 là vốn chủ sở hữu. r A là lợi nhuận tài sản và r D là lãi nợ dạng thập phân cho cùng một kỳ. Không có phí, thuế, vỡ nợ hoặc thanh lý ký quỹ.|A 0 is initial assets, D 0 debt, E 0>0 equity; one-period decimal asset return r A and debt interest r D share the horizon; no fees, tax, default or margin liquidation.",
      "example": "Tài sản đầu 200, nợ 100, vốn chủ 100, tài sản lỗ 10%, lãi nợ 5% cho vốn chủ lỗ 25%.|A 0200, D 0100, E 0100, r A−10%, r D 5% giver E−25%.",
      "trap": "Không kéo công thức vốn chủ âm không giới hạn sang trường hợp vỡ nợ hoặc trách nhiệm hữu hạn.|Do not extend an unbounded negative equity formula through a limited-liability/default regime."
    },
    {
      "id": "alt2-single-irr",
      "name": "IRR một lần góp và một lần nhận cuối|IRR for one contribution and one final distribution",
      "eq": "IRR=(frac(Final;Initial))^{frac(1;T)}−1",
      "vars": "Initial > 0 là khoản góp ban đầu; Final > 0 là phân phối sau T năm. Không dòng tiền giữa kỳ. Kết quả là lợi nhuận hiệu dụng năm dạng thập phân.|Initial>0 is the starting contribution, Final>0 the distribution after T years, no interim cash flows; the result is annual-effective decimal.",
      "example": "100→121 trong hai năm cho 10%; góp 105 cuối năm 1, nhận 121 cuối năm 2 cho 15,238095%.|100→121 over 2 years gives 10%; 105 at year 1→121 at year 2 gives 15.238095%.",
      "trap": "Không dùng khi có nhiều lần gọi vốn, phân phối hoặc bỏ quên chi phí tài trợ.|Do not use with multiple calls/distributions or omit financing costs."
    }
  ],
  "examples": [
    {
      "id": "alt2-case-multiples",
      "los": [
        1
      ],
      "title": "Tình huống 1 · Lợi nhuận còn phụ thuộc thẩm định|Case 1 · Part of the return remains appraisal-dependent",
      "facts": "LP đã góp 100, nhận phân phối tiền mặt lũy kế 45, còn NAV ròng 75; cùng đồng tiền, ngày và cơ sở. Cam kết 150. Kiểm tra giảm NAV 20%, tiền đã nhận không đổi; chưa cho ngày dòng tiền.|LP paid-in 100, cumulative cash distributions 45, remaining net NAV 75, same currency/date/basis, commitment 150. Stress NAV 20%lower with received cash unchanged. Cash-flow dates are not provided.",
      "answer": "DPI 0,45x, RVPI 0,75x, TVPI 1,20x. Khi NAV còn 60, RVPI 0,60x, TVPI 1,05x, DPI vẫn 0,45x. Không dùng cam kết 150 làm mẫu số; thiếu ngày thu chi nên chưa tính chính xác IRR.|DPI 0.45 x, RVPI 0.75 x, TVPI 1.20 x. Stress NAV 60 gives RVPI 0.60 x, TVPI 1.05 x and unchanged DPI 0.45 x. Commitment 150 is not the denominator; exact IRR needs dates."
    },
    {
      "id": "alt2-case-irr",
      "los": [
        1
      ],
      "title": "Tình huống 2 · Tổng thu 120 không phải 20% mỗi năm|Case 2 · Total receipts 120 do not mean 20%annually",
      "facts": "Góp 100 lúc đầu, nhận 60 cuối năm 1 và 60 cuối năm 2; không NAV còn lại hay phí khác. Chuyên viên gọi đây là lợi nhuận 20% năm vì tổng thu 120.|Contribute 100 at 0, receive 60 at year 1 and 60 at year 2, no residual/other fees. An analyst calls this 20%annually because total receipts are 120.",
      "answer": "Giải NPV bằng 0 với các ngày đã cho được IRR 13,066239%. Hệ số 1,20x không chứa thời gian. Nếu chỉ nhận 120 cuối năm 2, IRR là 9,544512%; khoản 60 nhận sớm làm IRR tình huống gốc cao hơn.|Solving−100+60/(1+r)+60/(1+r)^2=0 gives IRR 13.066239%. The 1.20 x multiple omits timing. Receiving 120 only at year 2 instead gives 9.544512%; the earlier 60 raises the original IRR."
    },
    {
      "id": "alt2-case-order",
      "los": [
        2
      ],
      "title": "Tình huống 3 · Cùng “2 và 20”, khác kết quả|Case 3 · Same two-and-twenty, two results",
      "facts": "NAV đầu 100, gộp cuối 120; phí quản lý 2% giá trị gộp cuối; khuyến khích 20%; không HWM, hurdle, chi phí hay dòng tiền khác. So khuyến khích độc lập trên lợi nhuận gộp với khuyến khích sau phí quản lý.|N 0100, gross ending 120, MF 2%of ending gross, incentive 20%, no HWM/hurdle/expenses/flows. Compare independent IF on gross profit with IF after MF.",
      "answer": "Phí quản lý đều 2,4. Khuyến khích độc lập 4 cho NAV ròng 113,6 và lợi nhuận 13,6%. Sau phí quản lý, khuyến khích 3,52 cho NAV ròng 114,08 và lợi nhuận 14,08%. Không trộn quy ước hoặc đổi cơ sở phí quản lý khi đổi thứ tự khuyến khích.|MF is 2.4 in both. Independent IF 4 leaves 113.6 and 13.6%; post MF IF 3.52 leaves 114.08 and 14.08%. Do not combine conventions or change the MF base with the incentive order."
    },
    {
      "id": "alt2-case-hurdle",
      "los": [
        2
      ],
      "title": "Tình huống 4 · Hard, soft và ngưỡng kết hợp|Case 4 · Hard, soft and a combined threshold",
      "facts": "Trường hợp A: NAV đầu 100, sau phí quản lý 115; hurdle một năm 8%, khuyến khích 20%, không HWM. So hard với soft đơn giản chỉ tính khi vượt hẳn ngưỡng. Trường hợp B riêng: NAV gộp 120, phí quản lý 2% gộp cuối, HWM 105, NAV đầu 100, h = 8%, i = 20%, hard hurdle.|Subcase A: opening 100, post MF value 115, one-year hurdle 8%, incentive 20%, no HWM. Compare hard with a strict-trigger simple-soft rule. Separate Subcase B: gross 120, MF 2%of ending gross, HWM 105, opening 100, h 8%, i 20%, hard case.",
      "answer": "A: hard thu 1,4, ròng 113,6; soft thu 3, ròng 112. B: sau phí quản lý 117,6; ngưỡng lớn hơn giữa 105 và 108 là 108; khuyến khích 1,92, ròng 115,68. Không dùng 105 × 1,08 hoặc lấy 115 của A thay 117,6 của B.|A: hard fee 1.4/net 113.6; soft fee 3/net 112. B: post MF 117.6, threshold max(105, 108)=108, IF 1.92, net 115.68. Do not use 105 × 1.08 or replace B 117.6 with A 115."
    },
    {
      "id": "alt2-case-hwm",
      "los": [
        2
      ],
      "title": "Tình huống 5 · Không thu phí lại trên phần phục hồi lỗ|Case 5 · Do not charge carry twice on loss recovery",
      "facts": "Một nhóm quyền lợi, không dòng tiền bên ngoài, phí quản lý hay hurdle. Khuyến khích 20% phần vượt HWM sau phí trước đó. Bắt đầu 100; giá trị gộp cuối năm 1/2/3 lần lượt 120/110/125.|One class, no external flows, no MF/hurdle, IF 20%above the previous post IF HWM. Start 100; gross ending values in years 1/2/3 are 120/110/125.",
      "answer": "Phí 4/0/1,8; NAV ròng 116/110/123,2; HWM 116/116/123,2. Cơ sở phí năm 3 là 9, không phải 15. Giá trị gộp cuối mỗi năm là dữ kiện riêng; không lấy 120 trước phí thay 116 sau phí làm HWM.|Fees 4/0/1.8; net 116/110/123.2; HWM 116/116/123.2. Year 3 fee base is 9, not 15. Each year’s gross ending value is given; do not use pre fee 120 rather than net 116 for HWM."
    },
    {
      "id": "alt2-case-catchup",
      "los": [
        2
      ],
      "title": "Tình huống 6 · Bậc catch-up 100% có giới hạn|Case 6 · A 100%catch-up tier is finite",
      "facts": "Thứ tự phân phối giả lập: vốn LP 100, ưu tiên một năm 8; trả GP 100% ở bậc catch-up đến tỷ phần 20% lợi nhuận đã chia; sau đó chia LP/GP 80/20. Không phí khác hoặc GP đồng đầu tư. Tổng thu 120; kiểm tra thêm tổng thu chỉ 109.|Fictional waterfall: LP capital 100, one-year preference 8, 100%GP catchup until a 20%share of distributed profit, then 80/20 LP/GP, no other fees/GP co-investment. Proceeds 120; stress proceeds 109.",
      "answer": "Với 120: hoàn vốn 100, ưu tiên 8, catch-up 2, còn 10 chia 8/2; tổng LP 116, GP 4. Với 109: hoàn 100, ưu tiên 8, chỉ còn 1 cho GP; LP 108, GP 1. Catch-up chưa đầy đủ, không ép trả 20% × 9 = 1,8 khi không đủ tiền.|Base: return 100, pref 8, catchup 2, residual 10 split 8/2, total LP 116, GP 4. Stress: return 100, pref 8 and only 1 for GP, so LP 108, GP 1. Catchup is incomplete; do not force 20%× 9=1.8 without the cash."
    },
    {
      "id": "alt2-case-line",
      "los": [
        1,
        2
      ],
      "title": "Tình huống 7 · IRR tăng nhưng tiền lời giảm|Case 7 · Higher IRR, lower profit",
      "facts": "Mua tài sản 100 lúc đầu, bán 121 cuối năm 2. Không vay: LP chi 100 lúc đầu, nhận 121 cuối năm 2. Có vay: LP chi 105 cuối năm 1 để trả gốc 100 và chi phí 5, nhận 121 cuối năm 2. Không phí khác hoặc NAV còn lại.|Asset invests 100 at 0 and exits 121 at year 2. No-line LP cash: −100 at 0, +121 at 2. Line LP cash: −105 at year 1 to repay 100 principal+5 cost, +121 at year 2. No other fees, zero residual.",
      "answer": "Không vay: IRR 10%, TVPI 1,21x, lợi nhuận tiền 21. Có vay: IRR 15,238095%, TVPI 1,152381x, lợi nhuận 16. Cần báo cáo cả hai; tài sản chưa tạo thêm alpha. Với khoản đầu tư lỗ, chi phí vay có thể làm IRR giảm nên không có quy tắc luôn tăng.|No-line IRR 10%, TVPI 1.21 x, profit 21. Line IRR 15.238095%, TVPI 1.152381 x, profit 16. Report both; the manager created no asset alpha. With a losing asset, costs can reduce IRR, so the higher IRR effect is not universal."
    },
    {
      "id": "alt2-case-clawback",
      "los": [
        2
      ],
      "title": "Tình huống 8 · Thắng sớm, lỗ muộn và hoàn carry|Case 8 · An early winner, a late loser and carry repayment",
      "facts": "Hợp đồng từng thương vụ giả lập: LP góp 100 mỗi thương vụ, tổng 200. Thương vụ thắng thu 160, thương vụ lỗ thu 40. Carry sớm 20% lợi nhuận thương vụ thắng; không phí quản lý/hurdle. Mục tiêu cuối 20% lợi nhuận tổng dương, hoàn trả đầy đủ trước thuế, không giới hạn hay mất mát thu hồi.|Fictional deal-level case: LP funds 100 per deal, total 200; winner exits 160, loser 40; early carry 20%of winner profit; no MF/hurdle. Final target 20%of positive aggregate profit, full gross clawback, no taxes/caps/collection losses.",
      "answer": "GP sớm nhận 12, LP nhận 148 + 40 = 188. Lợi nhuận toàn quỹ bằng 0, carry mục tiêu 0, GP phải hoàn 12; nếu trả đủ thì LP nhận 200. Đây là đối chiếu theo hợp đồng; rủi ro thu hồi thực tế có thể làm nhận ít hơn, và hợp đồng khác có thể bù lỗ sớm hơn.|Early GP 12, LP 148+40=188. Lifetime fund profit 0, target GP 0, owed clawback 12; payment restores LP 200. This is contractual reconciliation; actual collection risk can reduce recovery, and actual deal-level terms may net losses earlier."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "alt2-q01",
      "question": "LP đã góp 100, phân phối 45, NAV ròng còn 75, cùng cơ sở. TVPI bằng bao nhiêu lần?|LP paid-in 100, distributions 45, remaining net NAV 75, same basis. TVPI in x?",
      "options": [
        "1,20|1.20",
        "0,80|0.80",
        "0,45|0.45"
      ],
      "correct": 0,
      "explanation": "(45 + 75)/100 = 1,20x.|(45+75)/100=1.20 x.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q02",
      "question": "LP đã góp 100, nhận phân phối 45. DPI bằng bao nhiêu lần?|LP paid-in 100, distributions 45. DPI in x?",
      "options": [
        "0,45|0.45",
        "1,45|1.45",
        "0,75|0.75"
      ],
      "correct": 0,
      "explanation": "45/100 = 0,45x; khoản phân phối không tự là toàn bộ lợi nhuận.|45/100=0.45 x; not all profit.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q03",
      "question": "LP đã góp 100, NAV ròng còn 75. RVPI bằng bao nhiêu lần?|LP paid-in 100, remaining net NAV 75. RVPI in x?",
      "options": [
        "0,75|0.75",
        "1,75|1.75",
        "0,25|0.25"
      ],
      "correct": 0,
      "explanation": "75/100 = 0,75x.|75/100=0.75 x.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q04",
      "question": "Đã góp 100, phân phối 45, NAV 75 giảm định giá 20%, tiền đã nhận không đổi. TVPI mới?|Paid-in 100, distributions 45, NAV 75 has 20%haircut, received cash unchanged. New TVPI in x?",
      "options": [
        "1,05|1.05",
        "0,96|0.96",
        "1,20|1.20"
      ],
      "correct": 0,
      "explanation": "NAV mới 60; (45 + 60)/100 = 1,05x.|(45+60)/100=1.05 x.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q05",
      "question": "Góp 100 lúc đầu, chỉ nhận một khoản phân phối 144 sau hai năm, không phí. IRR hiệu dụng năm tính theo phần trăm?|Contribute 100 at 0, sole distribution 144 at year 2, no fees. Annual-effective IRR in%?",
      "options": [
        "20|20",
        "44|44",
        "22|22"
      ],
      "correct": 0,
      "explanation": "Căn bậc hai của 1,44 trừ 1 bằng 20%.|sqrt(1.44)−1=20%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q06",
      "question": "Dòng tiền −100 lúc đầu, +60 cuối năm 1, +60 cuối năm 2, NAV còn lại 0. IRR tính theo phần trăm?|Cash−100 at 0, +60 at year 1, +60 at year 2, residual 0. IRR in%?",
      "options": [
        "13,066239|13.066239",
        "20|20",
        "9,544512|9.544512"
      ],
      "correct": 0,
      "explanation": "Giải phương trình NPV bằng 0 với đúng ngày thu chi cho khoảng 13,066239%.|Solve zero NPV with the dated cash flows.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q07",
      "question": "Danh mục 100→110 trước dòng tiền, góp thêm 50 rồi từ 160→144. TWR tính theo phần trăm?|100→110 before flow, +50 contribution then 160→144. TWR in%?",
      "options": [
        "−1|−1",
        "0|0",
        "−6|−6"
      ],
      "correct": 0,
      "explanation": "1,1 × 0,9 − 1 = −1%.|1.1 × 0.9−1=−1%.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "alt2-q08",
      "question": "Lợi nhuận theo thẩm định ít biến động có đủ chứng minh rủi ro thấp không?|Do smoothed appraisal returns prove low risk?",
      "options": [
        "Không; cần kiểm tra định giá và kịch bản rủi ro kinh tế|No; check valuation and exposure stress",
        "Luôn đủ|Always yes",
        "Đủ nếu TVPI > 1|Yes if TVPI>1"
      ],
      "correct": 0,
      "explanation": "Giá chậm cập nhật có thể làm độ biến động và tương quan báo cáo thấp giả tạo.|Stale valuation can suppress volatility/correlation.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "alt2-q09",
      "question": "Cơ sở dữ liệu bỏ quỹ thất bại và giữ quỹ còn hoạt động. Đây là sai lệch gì?|A database omits failed funds but retains survivors. Which bias?",
      "options": [
        "Sai lệch sống sót|Survivorship",
        "Chỉ sai lệch bổ sung lịch sử|Only backfill",
        "Chỉ chênh lệch quy đổi ngoại tệ|Only FX translation"
      ],
      "correct": 0,
      "explanation": "Bỏ quỹ thất bại khác thêm thành tích quá khứ vào dữ liệu.|Failure/exit omission differs from adding history.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "alt2-q10",
      "question": "Nhà quản lý tham gia cơ sở dữ liệu rồi thêm lịch sử thành tích tốt được lựa chọn. Sai lệch nào?|A manager joins a database and adds a selected favorable history. Which bias?",
      "options": [
        "Sai lệch bổ sung lịch sử (backfill)|Backfill",
        "Chỉ độ trễ thẩm định|Only appraisal lag",
        "Không thể có sai lệch|Cannot be biased"
      ],
      "correct": 0,
      "explanation": "Cần kiểm tra cách chọn thời điểm tham gia và lịch sử được báo cáo.|Review entry and history selection.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "alt2-q11",
      "question": "So IRR quỹ niên khóa 2019 với 2024 và lợi nhuận chỉ số ở thời gian khác. Cần làm gì?|Compare a 2019 fund IRR with a 2024 fund and apublic index over another horizon. Conclusion?",
      "options": [
        "Khớp niên khóa, thời gian, chiến lược, phí và rủi ro|Match vintage, horizon, strategy, fees and risk",
        "IRR cao hơn chắc chắn kỹ năng cao hơn|Higher IRR proves skill",
        "Chỉ cần cùng đồng tiền|Only currency must match"
      ],
      "correct": 0,
      "explanation": "Chuẩn so sánh và thời điểm dòng tiền ảnh hưởng kết luận.|Benchmarks and cash flow timing matter.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "alt2-q12",
      "question": "IRR tạm thời có tính NAV còn lại có nghĩa toàn bộ lợi nhuận đã hiện thực hóa không?|Does interim IRR including residual NAV mean the whole return is realized?",
      "options": [
        "Không; phần còn lại phụ thuộc định giá|No; the residual depends on valuation",
        "Có|Yes",
        "Có nếu GP công bố NAV|Yes if GP reports NAV"
      ],
      "correct": 0,
      "explanation": "Cần tách phân phối tiền mặt với giá trị còn lại được thẩm định.|Separate distributions from appraised value.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "alt2-q13",
      "question": "NAV gộp cuối kỳ 120, phí quản lý 2% giá trị gộp cuối kỳ. Số tiền phí quản lý?|Gross ending NAV 120, MF 2%on ending gross. MF?",
      "options": [
        "2,4|2.4",
        "2|2",
        "0,4|0.4"
      ],
      "correct": 0,
      "explanation": "0,02 × 120 = 2,4.|0.02 × 120=2.4.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q14",
      "question": "NAV đầu 100, gộp cuối 120, phí khuyến khích độc lập 20% lợi nhuận gộp, không hurdle/HWM. Số tiền phí khuyến khích?|Opening 100, gross 120, independent IF 20%of gross profit, no hurdle/HWM. IF?",
      "options": [
        "4|4",
        "3,52|3.52",
        "24|24"
      ],
      "correct": 0,
      "explanation": "20% × 20 = 4.|20%× 20=4.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q15",
      "question": "NAV đầu 100, gộp cuối 120, phí quản lý 2,4, phí khuyến khích độc lập 4, không khoản khác. Lợi nhuận ròng phần trăm?|Opening 100, gross 120, MF 2.4, independent IF 4, no other flows/fees. Net return in%?",
      "options": [
        "13,6|13.6",
        "14,08|14.08",
        "20|20"
      ],
      "correct": 0,
      "explanation": "NAV ròng 113,6; chia 100 rồi trừ 1 cho 13,6%.|Net 113.6/100−1=13.6%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q16",
      "question": "NAV đầu 100, gộp cuối 120, phí quản lý 2,4, khuyến khích 20% lợi nhuận sau phí quản lý, không hurdle/HWM. Phí khuyến khích?|Opening 100, gross 120, MF 2.4, IF 20%after MF, no hurdle/HWM. IF?",
      "options": [
        "3,52|3.52",
        "4|4",
        "23,52|23.52"
      ],
      "correct": 0,
      "explanation": "20% × (117,6 − 100) = 3,52.|20%×(117.6−100)=3.52.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q17",
      "question": "NAV đầu 100, gộp cuối 120, phí quản lý 2,4, phí khuyến khích sau quản lý 3,52, không khoản khác. Lợi nhuận ròng phần trăm?|Opening 100, gross 120, MF 2.4, post MF IF 3.52, no other flows/fees. Net return in%?",
      "options": [
        "14,08|14.08",
        "13,6|13.6",
        "17,6|17.6"
      ],
      "correct": 0,
      "explanation": "NAV ròng bằng 120 − 2,4 − 3,52 = 114,08; lợi nhuận 14,08%.|120−2.4−3.52=114.08.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q18",
      "question": "NAV đầu 100, sau phí quản lý 115, hard hurdle một năm 8%, carry 20%, không HWM. Phí khuyến khích?|Opening 100, post MF NAV 115, one-year hard hurdle 8%, carry 20%, no HWM. IF?",
      "options": [
        "1,4|1.4",
        "3|3",
        "0|0"
      ],
      "correct": 0,
      "explanation": "20% × (115 − 108) = 1,4.|20%×(115−108)=1.4.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q19",
      "question": "NAV đầu 100, sau phí quản lý 115, soft hurdle một năm 8%, carry 20% toàn lợi nhuận nếu vượt ngưỡng, không HWM. Phí khuyến khích?|Opening 100, post MF NAV 115, simple one-year soft hurdle 8%, carry 20%on all profit when cleared, no HWM. IF?",
      "options": [
        "3|3",
        "1,4|1.4",
        "0|0"
      ],
      "correct": 0,
      "explanation": "115 > 108 nên phí bằng 20% × 15 = 3.|115>108, then 20%× 15=3.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q20",
      "question": "NAV đầu 100, sau phí quản lý 117,6, HWM 105, hard hurdle 8%, khuyến khích 20% phần vượt ngưỡng lớn hơn, không dòng tiền. Phí?|Opening 100, post MF 117.6, HWM 105, hard hurdle 8%, 20%IF above max threshold, no flows. IF?",
      "options": [
        "1,92|1.92",
        "0,84|0.84",
        "2,52|2.52"
      ],
      "correct": 0,
      "explanation": "Ngưỡng lớn hơn là 108; 20% × 9,6 = 1,92.|Threshold 108, 20%× 9.6=1.92.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q21",
      "question": "NAV đầu 100, gộp cuối 120, phí quản lý 2,4, khuyến khích 1,92, không khoản khác. Lợi nhuận ròng phần trăm?|Opening 100, gross 120, MF 2.4, IF 1.92, no other flows/fees. Net return in%?",
      "options": [
        "15,68|15.68",
        "17,6|17.6",
        "14,08|14.08"
      ],
      "correct": 0,
      "explanation": "NAV ròng 115,68; chia 100 rồi trừ 1 cho 15,68%.|Net 115.68/100−1=15.68%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q22",
      "question": "HWM sau phí trước đó 116, giá trị gộp hiện tại 125, không phí quản lý/hurdle/dòng tiền, khuyến khích 20% phần vượt. Số tiền phí?|Previous post IF HWM 116, current gross 125, no MF/hurdle/flows, IF 20%of excess. Fee?",
      "options": [
        "1,8|1.8",
        "3|3",
        "5|5"
      ],
      "correct": 0,
      "explanation": "20% × (125 − 116) = 1,8.|20%×(125−116)=1.8.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q23",
      "question": "LP đã nhận lợi nhuận ưu tiên 8; bậc catch-up trả 100% cho GP đến tỷ phần 20% lợi nhuận đã phân phối; không phí hay GP đồng đầu tư. Catch-up đầy đủ?|LP preferred profit 8, 100%GP catchup tier until 20%of distributed profit, no fees/GP co invest. Full catchup amount?",
      "options": [
        "2|2",
        "1,6|1.6",
        "8|8"
      ],
      "correct": 0,
      "explanation": "0,2 × 8/(1 − 0,2) = 2.|0.2 × 8/(1−0.2)=2.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q24",
      "question": "Hợp đồng giả lập: vốn 100, ưu tiên LP 8, catch-up 100% cho GP tới 20%, sau đó chia LP/GP 80/20, tổng thu 120, không phí khác. Tổng carry GP?|Fictional waterfall: capital 100, pref 8, 100%GP catchup to 20%, then 80/20 LP/GP, proceeds 120, no other fees. Total GP carry?",
      "options": [
        "4|4",
        "2|2",
        "20|20"
      ],
      "correct": 0,
      "explanation": "Catch-up 2 cộng 20% phần còn 10 cho tổng GP bằng 4.|Catchup 2+residual 10 × 20%=4.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q25",
      "question": "Cùng thứ tự phân phối: vốn 100, ưu tiên 8, catch-up 100% tới tỷ phần 20%, tổng thu chỉ 109, không phí. GP thực nhận?|Same explicit waterfall capital 100, pref 8, 100%catchup to 20%, proceeds 109, no fees. Actual GP cash?",
      "options": [
        "1|1",
        "1,8|1.8",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Sau hoàn vốn 100 và ưu tiên 8 chỉ còn 1; catch-up chưa đầy đủ.|After 100+8, only 1 remains; catchup is incomplete.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q26",
      "question": "LP góp 200, hai khoản thoái thu 160/40, GP nhận carry sớm 12, mục tiêu cuối 20% lợi nhuận tổng dương, hoàn trả đầy đủ trước thuế, không chi phí khác. GP phải hoàn bao nhiêu?|LP capital 200, two exits 160/40, early GP carry 12, lifetime target 20%of positive aggregate profit, full gross clawback, no other costs. Refund owed?",
      "options": [
        "12|12",
        "0|0",
        "4|4"
      ],
      "correct": 0,
      "explanation": "Lợi nhuận toàn vòng đời bằng 0, carry mục tiêu 0 nên phải hoàn 12; số thu thực phụ thuộc khả năng thu hồi.|Lifetime profit 0, target 0, 12 owed subject to recovery.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q27",
      "question": "Tài sản 200, nợ 100, vốn chủ 100; tài sản lỗ 10%, lãi nợ 5% một năm; không vỡ nợ, thuế, phí. Lợi nhuận vốn chủ phần trăm?|Asset 200, debt 100, equity 100, asset return−10%, debt interest 5%, no default/tax/fees, one year. Equity return in%?",
      "options": [
        "−25|−25",
        "−15|−15",
        "−10|−10"
      ],
      "correct": 0,
      "explanation": "Lỗ tài sản 20 cộng lãi 5 trên vốn chủ 100 cho −25%.|Asset loss 20+interest 5 over equity 100 give−25%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q28",
      "question": "Dòng tiền LP khi dùng vay cầu nối: −105 cuối năm 1, +121 cuối năm 2, không khoản khác. IRR năm phần trăm?|Line LP cash−105 at year 1, +121 at year 2, no other flows. Annual IRR in%?",
      "options": [
        "15,238095|15.238095",
        "10|10",
        "21|21"
      ],
      "correct": 0,
      "explanation": "121/105 − 1 xấp xỉ 15,238095%.|121/105−1≈15.238095%.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q29",
      "question": "Hợp đồng chọn số lớn hơn giữa phí quản lý MF và khuyến khích IF; MF tính được 2, IF là 3, không phí khác. Phí thực thu?|Contract either/or fee=max(MF, IF), computed MF 2, IF 3, no other fees. Charged amount?",
      "options": [
        "3|3",
        "5|5",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Theo điều khoản lấy số lớn hơn, thu 3 chứ không cộng thành 5.|The stipulated rule takes max, not sum.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "alt2-q30",
      "question": "Chỉ biết mức “2 và 20”, thiếu cơ sở, thứ tự, hurdle và HWM. Đã tính được duy nhất lợi nhuận ròng LP chưa?|Only two-and-twenty is known, without bases, order, hurdles or HWM. Is a unique LP net return calculable?",
      "options": [
        "Chưa; cần điều khoản và dòng tiền|No; obtain terms and cash flows",
        "Được; trừ 22% khỏi lợi nhuận gộp|Yes; subtract 22%from gross return",
        "Được nếu quỹ nổi tiếng|Yes; if the fund is well known"
      ],
      "correct": 0,
      "explanation": "Chi tiết hợp đồng là đầu vào bắt buộc của phép tính.|Contract details are inputs, not irrelevant smallprint.",
      "type": "application"
    }
  ],
  "recall": "Đối chiếu từ kết quả gộp cấp tài sản đến số ròng của LP, tách DPI/RVPI, giải thích thời điểm trong IRR rồi tính phí đúng cơ sở, thứ tự và ngưỡng. IRR cao hơn có bảo đảm nhận nhiều tiền hơn không?|Reconcile asset gross to LP net, separate DPI/RVPI, explain IRR timing, then compute fees with the stipulated bases/order/thresholds. Does higher IRR guarantee higher wealth?",
  "recallAnswer": "Không. Phí, tài trợ vốn, thời điểm thu chi và NAV còn lại ảnh hưởng khác nhau đến từng chỉ tiêu. Cơ sở phí, thứ tự tính, hurdle, HWM và catch-up theo hợp đồng. TVPI thiếu thông tin thời gian; IRR phụ thuộc dòng tiền có ngày. Cần đánh giá định giá, sai lệch và chuẩn có rủi ro tương ứng trước kết luận.|No; fees, financing, timing and residual NAV affect metrics differently. MF bases, IF order and hurdle/HWM/catch-up follow terms; TVPI omits timing while IRR depends on dated cash. Assess valuation, bias and risk-matched benchmarks before judgment."
});})();
