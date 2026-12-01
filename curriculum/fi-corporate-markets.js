/* Original bilingual instruction and fictional cases. CFA 2027 Level I. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-corporate-markets",
  "batch": 53,
  "pdfPage": 20,
  "moduleTitle": "Fixed-Income Markets for Corporate Issuers",
  "title": "Nguồn vốn doanh nghiệp và cơ chế repo|Fixed-Income Markets for Corporate Issuers",
  "lead": "Tài trợ ngắn hạn giải quyết cash timing nhưng tạo nhu cầu rollover. Repo phải được đọc từ cả hai phía: bên vay tiền giao collateral, bên cho vay tiền giữ hoặc tái sử dụng chứng khoán theo quyền hợp đồng.|Short-term funding addresses cash timing but creates rollover needs. Read repo from both sides: the cash borrower delivers collateral and the cash lender holds or reuses securities under contractual rights.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-markets-for-corporate-issuers"
    ],
    [
      "CFA · 2027 Level I outline",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ],
    [
      "New York Fed · Repo haircuts and counterparty exposure",
      "https://tellerwindow.newyorkfed.org/2025/04/08/haircuts-in-treasury-repo-a-look-at-the-non-centrally-cleared-bilateral-repo-market/"
    ]
  ],
  "outcomes": [
    "So sánh tài trợ ngắn hạn của doanh nghiệp và định chế tài chính.|Compare short-term funding of corporations and financial institutions.",
    "Giải thích repo, mục đích sử dụng, lợi ích và rủi ro.|Explain repo mechanics, uses, benefits and risks.",
    "So sánh cách tiếp cận vốn dài hạn của investment-grade và high-yield issuers.|Compare long-term funding approaches of investment-grade and high-yield issuers."
  ],
  "losLinks": [
    [
      [
        "fi4-cp",
        "fi4-revolver",
        "fi4-bank"
      ],
      []
    ],
    [
      [
        "fi4-repo",
        "fi4-haircut",
        "fi4-margin",
        "fi4-reuse"
      ],
      [
        "fi4-cash",
        "fi4-margin-ratio",
        "fi4-interest",
        "fi4-repurchase",
        "fi4-cash-call",
        "fi4-short-pnl"
      ]
    ],
    [
      [
        "fi4-ig-hy"
      ],
      []
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi4-needs",
      "title": "1. Nhu cầu vốn trước tên sản phẩm|1. Funding needs before product names",
      "text": "Lập cash forecast theo ngày: khi nào trả lương, mua tồn kho, thu receivables, đáo hạn debt và chi capex? Trade credit dời payment cho supplier nhưng có thể mất discount hoặc ảnh hưởng nguồn cung. Bank loan hỗ trợ khoản cần cố định; revolver cho phép rút và trả trong limit/tenor với conditions. Tài sản dài tài trợ hoàn toàn bằng debt ngắn làm doanh nghiệp phụ thuộc rollover; giá rẻ hôm nay chưa phản ánh chi phí bị mất access trong stress. Cash buffer và committed backup cũng có chi phí cơ hội/fees.|Forecast cash by date: payroll, inventory, receivable collections, debt maturities and capex. Trade credit delays supplier payment but may forfeit discounts or affect supply. Bank loans fund fixed needs; revolvers allow drawings and repayments within limits, tenor and conditions. Financing long assets entirely with short debt creates rollover dependence; today’s low rate omits the cost of lost stress access. Cash buffers and committed backups also have opportunity costs or fees."
    },
    {
      "los": [
        1
      ],
      "id": "fi4-cp-section",
      "title": "2. Commercial paper và back-up liquidity|2. Commercial paper and backup liquidity",
      "text": "Commercial paper là nợ ngắn thường unsecured của issuer có market access; có thể phát hành discount hoặc cấu trúc khác. Asset-backed CP do chương trình có underlying assets/support tạo cấu trúc claim khác CP doanh nghiệp đơn giản. CP đến hạn cần tiền từ operating cash, asset sale hoặc debt mới; không coi việc luôn roll được là dữ kiện chắc chắn. Backup line giảm rủi ro nhưng cần kiểm tra committed amount, expiry, covenants và điều kiện draw; một uncommitted indication không thay facility có nghĩa vụ pháp lý. Maturity ladder giúp thấy nhiều khoản đáo hạn cùng ngày.|Commercial paper is short-term debt, commonly unsecured for issuers with market access, issued at discount or under other structures. Asset-backed CP uses a program with underlying assets/support and differs from simple corporate CP. Maturity needs operating cash, asset sales or new funding; perpetual rollover is not certain. Backups help but require checking commitment, expiry, covenants and draw conditions; an uncommitted indication does not replace a legally committed facility. A maturity ladder reveals clustered repayments."
    },
    {
      "los": [
        1
      ],
      "id": "fi4-bank-section",
      "title": "3. Nguồn vốn của ngân hàng có thêm các kênh riêng|3. Banks have additional funding channels",
      "text": "Banks có thể dùng deposits, negotiable CDs, bank-issued commercial paper khi có access, interbank borrowing, repo và các facilities của central bank nếu đủ điều kiện. Deposits khác nhau về khả năng rút và concentration; deposit insurance chỉ theo scope luật, không bảo đảm mọi khoản mọi quy mô. Wholesale funding thường nhạy với confidence và collateral. Central-bank access có eligibility, collateral, pricing và điều kiện; không là nguồn vô hạn không điều kiện. Liquidity mismatch xuất hiện khi assets dài/khó bán trong khi liabilities rút hoặc đáo hạn nhanh; solvency và liquidity liên quan nhưng không là cùng một khái niệm.|Banks may use deposits, negotiable CDs, bank-issued commercial paper where accessible, interbank borrowing, repo and eligible central-bank facilities. Deposits differ in withdrawal rights and concentration; insurance has legal scope rather than unlimited coverage. Wholesale funding can be confidence- and collateral-sensitive. Central-bank access has eligibility, collateral, pricing and conditions rather than unlimited unconditional availability. Liquidity mismatch arises when long or illiquid assets face quickly withdrawable or maturing liabilities; solvency and liquidity are related but distinct."
    },
    {
      "los": [
        2
      ],
      "id": "fi4-repo-legs",
      "title": "4. Hai phía của repo: ghi từng cash leg|4. Repo perspectives: write each cash leg",
      "text": "Repo thường là bán chứng khoán kèm cam kết mua lại; về kinh tế thường là secured cash borrowing. Bên vay tiền nhận cash và giao chứng khoán lúc đầu, sau đó trả repurchase price để lấy lại. Cùng giao dịch nhìn từ cash lender là reverse repo: chi cash đầu và nhận principal cộng interest cuối. Repo rate trả cho bên cho vay tiền theo day count; nó không tự là coupon của collateral. Coupon giữa kỳ có thể cần manufactured payment theo hợp đồng; ví dụ của bài bỏ coupon giữa kỳ để thấy rõ legs.|Repo commonly involves sale and repurchase and economically acts as secured cash borrowing. The borrower receives cash and delivers securities initially, then pays repurchase cash to recover them. To the cash lender the same trade is a reverse repo: pay cash initially and receive principal plus interest later. Repo interest accrues to the cash lender under the day count; it is not the collateral coupon. Interim collateral coupons may require contractual manufactured payments; examples omit them to isolate the legs."
    },
    {
      "los": [
        2
      ],
      "id": "fi4-haircuts",
      "title": "5. Haircut khác initial margin ratio|5. Haircut versus initial margin ratio",
      "text": "Theo định nghĩa trong bài, haircut là phần collateral value không được tài trợ bằng cash, chia cho collateral value. Initial margin ratio là collateral value chia cash lent; hai mẫu số khác nhau. Collateral 100, haircut 2% → cash 98, margin ratio 100/98 khoảng 102,0408%, không chính xác 102%. Thị trường có cách gọi margin khác nên luôn ghi công thức/denominator. Haircut phụ thuộc asset, volatility, liquidity và counterparty; không giả mọi repo có haircut dương giống nhau hoặc fixed mãi.|Here haircut is the unfunded portion of collateral value divided by collateral value. Initial margin ratio is collateral value divided by cash lent; denominators differ. Collateral 100 with 2% haircut finances 98 and has margin ratio 100/98, about 102.0408%, not exactly 102%. Market terminology varies, so state the denominator. Haircuts depend on assets, volatility, liquidity and counterparty; do not assume a universal positive or permanently fixed haircut."
    },
    {
      "los": [
        2
      ],
      "id": "fi4-margin-calls",
      "title": "6. Mark-to-market và liquidity spiral|6. Mark-to-market and liquidity spirals",
      "text": "Collateral giảm giá có thể kích hoạt margin call dù issuer collateral chưa default. Nếu cash loan giữ nguyên và haircut target không đổi, cần thêm collateral đủ lấy lại tỷ lệ; trả bớt cash là cách khác và số tiền khác collateral top-up. Haircuts có thể tăng trong stress, khiến nhu cầu cash thêm đúng lúc khó tài trợ. Chỉ collateral tốt không xóa exposure: counterparty có thể fail trước khi bán collateral, giá thay trong thời gian closeout và legal/reuse terms ảnh hưởng quyền. Rollover repo ngắn cho asset dài cũng tạo funding risk.|Collateral declines can trigger margin calls without collateral-issuer default. With the loan and target haircut unchanged, add enough collateral to restore the ratio; cash repayment is another remedy with a different amount. Stress haircuts may rise when funding is already scarce. Good collateral does not eliminate exposure: counterparties can fail before liquidation, prices can move during closeout, and legal/reuse terms affect rights. Short repo funding of long assets also creates rollover risk."
    },
    {
      "los": [
        2
      ],
      "id": "fi4-repo-uses",
      "title": "7. Tài trợ vị thế và tìm chứng khoán|7. Financing positions and sourcing securities",
      "text": "Cash borrower có thể repo inventory để tài trợ long position; coupon và price return của bond phải trừ funding, fees và hedge costs để có P&L. Cash lender có thể reverse repo để đầu tư cash hoặc tìm một security cần giao/short; muốn bán collateral phải có quyền reuse cụ thể. General collateral và security-specific nhu cầu có thể tạo rates khác nhau, kể cả specials thấp. Tri-party agents hoặc clearing arrangements thay operations/risk management chứ không biến giao dịch thành không rủi ro. Không gộp repo với mọi securities-lending contract vì fee và cash direction có thể khác.|A borrower may repo inventory to finance a long; bond coupon and price returns need funding, fees and hedge costs deducted for P&L. A lender may reverse repo to invest cash or source a security for delivery/shorting; collateral sale needs explicit reuse rights. General-collateral and security-specific demand can generate different rates, including lower specials. Tri-party or clearing arrangements change operations/risk management without eliminating risk. Do not conflate repo with every securities-lending contract because fees and cash direction can differ."
    },
    {
      "los": [
        2
      ],
      "id": "fi4-short-sign",
      "title": "8. Một short có reverse repo: đừng đảo dấu interest|8. Reverse-repo-sourced short: do not reverse interest",
      "text": "Trong case đơn giản này, trader cho vay 100 cash qua reverse repo, nhận bond và được phép bán ngay 100. Hai legs đầu net 0. Đến cuối nhận cash 100,5 từ reverse repo; chi 100,3 mua bond trả lại: net +0,2 trước fees. Giá tăng gây short price loss 0,3 nhưng interest kiếm được 0,5 bù phần đó. Đây không phải short thông thường được vay chứng khoán với borrow fee, và không hứa short luôn lời. Nếu closeout, margin, sale proceeds restrictions hoặc funding costs khác, phải thêm các cash legs tương ứng.|In this simple case the trader lends 100 via reverse repo, receives a bond and is allowed to sell it immediately for 100. Initial legs net to zero. At the end the reverse repo returns 100.5 cash and buying the bond for return costs 100.3: net +0.2 before fees. Rising price creates a 0.3 short price loss offset by 0.5 earned interest. This is not an ordinary borrowed-security short paying a borrow fee and does not promise shorting profits. Add closeout, margin, restricted proceeds or funding legs when applicable."
    },
    {
      "los": [
        3
      ],
      "id": "fi4-ig",
      "title": "9. Investment-grade funding: credit access vẫn có điều kiện|9. Investment-grade funding: access remains conditional",
      "text": "Investment-grade issuers thường có access rộng hơn, spread thấp hơn comparable HY và có thể phát hành senior unsecured với covenants nhẹ hơn. Đây là xu hướng giữ currency, tenor và market conditions tương đương, không quy tắc mọi IG luôn rẻ hoặc không collateral. Issuer cần chọn maturity ladder, currency/hedging, fixed versus floating và refinancing timing. Rating downgrade có thể tăng spread, giảm buyer eligibility hoặc ảnh hưởng covenants theo contract; rating là opinion về credit, không guarantee hay dự báo price chính xác.|IG issuers often have broader access, lower spreads than comparable HY, and may issue senior unsecured debt with lighter covenants. These are tendencies for comparable currency, tenor and markets, not rules that all IG is cheap or unsecured. Issuers choose maturity ladders, currency/hedges, fixed/floating mix and refinancing timing. Downgrades can raise spreads, reduce eligible buyers or affect contractual terms; ratings are credit opinions rather than guarantees or precise price forecasts."
    },
    {
      "los": [
        3
      ],
      "id": "fi4-hy",
      "title": "10. High yield: đọc cash, collateral và restrictions cùng nhau|10. High yield: read cash, collateral and restrictions together",
      "text": "HY thường có credit risk cao hơn và investor đòi compensation/covenant protection khác; có thể dùng secured loans, secured/unsecured bonds hoặc sponsor-backed financing. Debt-incurrence, restricted payments, liens và asset-sale clauses có thể quan trọng; collateral không thay khả năng tạo cash. Call schedules cho issuer refinance nếu credit cải thiện nhưng giới hạn upside của holder. Yield cao có thể đi với expected loss cao và liquidity yếu; không coi headline yield là expected realized return. Phải định giá cả cash outcomes thay vì chỉ so ratings.|HY commonly carries more credit risk and different required compensation/protection; issuers may use secured loans, secured/unsecured bonds or sponsor-backed financing. Debt-incurrence, restricted-payment, lien and asset-sale clauses can matter; collateral does not replace cash generation. Call schedules allow refinancing after credit improvement but limit holder upside. High yields may accompany expected losses and illiquidity; headline yield is not expected realized return. Evaluate cash outcomes rather than ratings alone."
    },
    {
      "los": [
        1,
        3
      ],
      "id": "fi4-decision",
      "title": "11. Checklist chọn nguồn vốn|11. A funding-choice checklist",
      "text": "So sánh net proceeds, all-in cost, tenor, refinancing concentration, committed availability, collateral encumbrance và restrictions. Stress test sales collection chậm, spread tăng và collateral haircut tăng đồng thời. Một CP rate thấp hơn line rate không đủ chọn CP nếu maturity gap khiến doanh nghiệp không thể trả khi thị trường đóng. Một covenant linh hoạt có giá trị nhưng không làm debt an toàn hơn cho investor. Kết luận phải gắn nhu cầu cash cụ thể và trade-offs, không một bảng xếp hạng mọi công cụ từ tốt tới xấu.|Compare net proceeds, all-in cost, tenor, maturity concentration, committed availability, encumbered collateral and restrictions. Stress slower collections, higher spreads and higher collateral haircuts together. A cheaper CP rate does not settle the choice if a maturity gap prevents repayment when markets close. Covenant flexibility has value but does not make debt safer for investors. Conclusions should address dated cash needs and trade-offs rather than rank instruments universally."
    }
  ],
  "concepts": [
    {
      "id": "fi4-cp",
      "title": "Commercial paper|Commercial paper",
      "preview": "Nguồn vốn ngắn có rollover risk.|Short funding with rollover risk.",
      "text": "Thường unsecured corporate issuance; ABCP có cấu trúc assets/support khác. Rate rẻ không bảo đảm roll được.|Commonly unsecured corporate funding; ABCP has different assets/support. Low cost does not guarantee rollover.",
      "example": "CP đáo hạn trước khi khách trả cần liquidity bridge.|CP maturing before customer collections needs a liquidity bridge.",
      "aliases": [
        "commercial paper",
        "rollover"
      ],
      "related": []
    },
    {
      "id": "fi4-revolver",
      "title": "Revolver và commitment|Revolver and commitment",
      "preview": "Quyền rút vốn theo limit/conditions.|Drawing rights under limits/conditions.",
      "text": "Committed không có nghĩa không conditions; đọc tenor, fees và covenant. Không thay bằng uncommitted quote.|Committed does not mean unconditional; read tenor, fees and covenants. An uncommitted quote is not equivalent.",
      "example": "Facility hết hạn trước CP không là backup đủ.|A facility expiring before CP is not adequate backup.",
      "aliases": [
        "revolver",
        "committed backup"
      ],
      "related": []
    },
    {
      "id": "fi4-bank",
      "title": "Nguồn vốn ngân hàng|Bank funding",
      "preview": "Deposits và wholesale sources.|Deposits and wholesale sources.",
      "text": "Maturity và withdrawal rights ảnh hưởng liquidity. Central-bank access có điều kiện.|Maturity and withdrawal rights affect liquidity. Central-bank access is conditional.",
      "example": "Interbank và repo có counterparties/terms khác deposits.|Interbank and repo differ from deposits in counterparties/terms.",
      "aliases": [
        "interbank",
        "negotiable CDs"
      ],
      "related": []
    },
    {
      "id": "fi4-repo",
      "title": "Repo và reverse repo|Repo and reverse repo",
      "preview": "Cùng giao dịch, khác phía cash.|Same trade, different cash perspective.",
      "text": "Borrower nhận cash đầu; lender chi cash đầu và nhận interest. Repo interest không là collateral coupon.|Borrower receives initial cash; lender pays it and earns interest. Repo interest is not the collateral coupon.",
      "example": "Borrow 98 rồi repay 98,326667.|Borrow 98 then repay 98.326667.",
      "aliases": [
        "repo",
        "reverse repo"
      ],
      "related": []
    },
    {
      "id": "fi4-haircut",
      "title": "Haircut|Haircut",
      "preview": "Mẫu số là collateral value trong bài.|Denominator is collateral value here.",
      "text": "Haircut 2% cho cash bằng 98% collateral. Margin ratio dùng mẫu cash khác.|A 2% haircut funds 98% of collateral. Margin ratio uses cash instead.",
      "example": "Collateral 100 cho cash 98.|Collateral 100 funds cash 98.",
      "aliases": [
        "haircut"
      ],
      "related": []
    },
    {
      "id": "fi4-margin",
      "title": "Margin call|Margin call",
      "preview": "Khôi phục mức bảo vệ đã thỏa.|Restore agreed protection.",
      "text": "Top-up collateral và repay cash là hai số khác nhau. Ví dụ bỏ interest khi margin test.|Collateral top-up and cash repayment are different amounts. This margin example excludes interest.",
      "example": "100 xuống 96, loan 98, haircut 2%: add collateral 4 hoặc repay cash 3,92.|100 falls to 96, loan 98, 2% haircut: add collateral 4 or repay cash 3.92.",
      "aliases": [
        "margin call"
      ],
      "related": []
    },
    {
      "id": "fi4-reuse",
      "title": "Tái sử dụng collateral|Collateral reuse",
      "preview": "Cần quyền hợp đồng.|Requires contractual permission.",
      "text": "Có collateral không tự được bán/rehypothecate. Theo dõi obligations trả security.|Holding collateral does not automatically permit sale/rehypothecation. Track security-return obligations.",
      "example": "Reverse-repo short case cho phép reuse rõ.|The reverse-repo short case expressly permits reuse.",
      "aliases": [
        "reuse",
        "security-specific"
      ],
      "related": []
    },
    {
      "id": "fi4-ig-hy",
      "title": "IG và HY|IG and HY",
      "preview": "Nhóm credit không thay phân tích claim.|Credit groups do not replace claim analysis.",
      "text": "Access, spreads, collateral và covenants thường khác với điều kiện so sánh. Không bảo đảm mọi IG không default.|Access, spreads, security and covenants commonly differ under comparable conditions. IG does not guarantee no default.",
      "example": "HY callable refinancing tạo option cho issuer.|HY callable refinancing gives the issuer an option.",
      "aliases": [
        "investment-grade",
        "high-yield"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi4-cash",
      "name": "Cash repo từ haircut|Repo cash from haircut",
      "eq": "L=V×(1−h)",
      "vars": "V: collateral MV tiền; h: haircut decimal theo V; L: cash principal; thời điểm mở.|V: collateral currency MV; h: decimal haircut on V; L: cash principal at inception.",
      "example": "100×98%=98.|100×98%=98.",
      "trap": "Giá collateral và face không luôn bằng nhau.|Collateral market value need not equal face."
    },
    {
      "id": "fi4-margin-ratio",
      "name": "Margin ratio và haircut|Margin ratio and haircut",
      "eq": "M=frac(V;L); h=1−frac(1;M)",
      "vars": "V: collateral MV; L: cash loan; M: decimal ratio, có thể trình %; h: haircut trên V.|V: collateral MV; L: cash loan; M: decimal ratio, optionally displayed as percent; h: haircut on V.",
      "example": "V 100/L 98 → M 1,020408 = 102,0408%.|V 100/L 98 → M 1.020408 = 102.0408%.",
      "trap": "Không đồng nhất M−1 với haircut.|M−1 is not the haircut."
    },
    {
      "id": "fi4-interest",
      "name": "Repo interest simple|Simple repo interest",
      "eq": "I=L×r×frac(d;B)",
      "vars": "L: cash loan; r: annual repo rate decimal; d: days; B: annual day basis; I: interest cash cho lender.|L: cash loan; r: decimal annual repo rate; d: days; B: annual day basis; I: interest to lender.",
      "example": "98×4%×30/360=0,326667.|98×4%×30/360=0.326667.",
      "trap": "Bên vay tiền trả interest này.|The cash borrower pays this interest."
    },
    {
      "id": "fi4-repurchase",
      "name": "Tiền repurchase|Repurchase cash",
      "eq": "K=L+I",
      "vars": "L: cash principal; I: repo interest; K: tiền trả lại cash lender; giả không dòng/adjustment khác.|L: cash principal; I: repo interest; K: cash returned to lender; no other adjustments.",
      "example": "98+0,326667=98,326667.|98+0.326667=98.326667.",
      "trap": "Không cộng coupon collateral lần nữa khi không có.|Do not add a nonexistent collateral coupon."
    },
    {
      "id": "fi4-cash-call",
      "name": "Repay cash để giữ haircut|Cash repayment to restore haircut",
      "eq": "Pay=max(L−V₁×(1−h);0)",
      "vars": "L: cash loan trước margin; V₁: collateral MV mới; h: target haircut; Pay: cash repayment; bỏ interest, không top-up thêm.|L: pre-call loan; V₁: new collateral MV; h: target haircut; Pay: cash repayment; interest omitted, no collateral addition.",
      "example": "98−96×98%=3,92.|98−96×98%=3.92.",
      "trap": "Collateral top-up trong case là 4, khác Pay.|Collateral top-up is 4 in the case, different from Pay."
    },
    {
      "id": "fi4-short-pnl",
      "name": "P&L reverse-repo short trong case|Case reverse-repo short P&L",
      "eq": "Π=S₀−S_T+I−Fees",
      "vars": "S₀: cash bán bond đầu; S_T: cash mua cover cuối; I: interest nhận từ reverse repo; Fees: chi phí thêm; Π: cash P&L. Giả sale proceeds bằng cash loan, reuse được phép, không coupon/margin/funding khác.|S₀: initial sale cash; S_T: final cover cash; I: reverse-repo interest received; Fees: extra costs; Π: cash P&L. Sale proceeds equal cash loan, reuse allowed, no coupons/margin/other funding.",
      "example": "100−100,3+0,5=0,2.|100−100.3+0.5=0.2.",
      "trap": "Không dùng cho mọi securities-borrow short.|Not a formula for every securities-borrow short."
    }
  ],
  "examples": [
    {
      "id": "fi4-case-liquidity",
      "los": [
        1,
        3
      ],
      "title": "CP rẻ nhưng đáo hạn trước khoản thu|Cheap CP matures before collections",
      "facts": "Doanh nghiệp cần 10 triệu trong 90 ngày, nhưng receivable stress thu ở ngày 120. CP đáo hạn ngày 90; committed revolver hết hạn ngày 180, còn đủ room và draw conditions thỏa theo case. Không giả chắc CP roll.|A company needs 10 million over 90 days, but stressed receivables arrive on day 120. CP matures on day 90; a committed revolver expires on day 180 with sufficient room and satisfied draw conditions in this case. CP rollover is not assumed.",
      "answer": "CP có maturity gap 30 ngày trong stress. So all-in fee/rate, hạn mức và conditions của backup để quyết định mix. Không thể chọn CP chỉ vì coupon thấp; chưa đủ dữ kiện tối ưu chi phí. Access dài hơn mua được liquidity flexibility, không bảo đảm business profit.|CP has a 30-day stress maturity gap. Compare backup fees/rates, size and conditions to choose the mix. A lower CP rate alone does not settle the choice; cost optimization needs more inputs. Longer access buys liquidity flexibility, not guaranteed business profit."
    },
    {
      "id": "fi4-case-repo",
      "los": [
        2
      ],
      "title": "Repo 30 ngày và một margin call|A 30-day repo and margin call",
      "facts": "Collateral MV 100 USD, haircut 2% trên V; cash loan 98; annual simple repo rate 4%, 30/360. Margin test riêng trước interest: collateral xuống 96, haircut vẫn 2%.|Collateral MV $100, haircut 2% on V; cash loan 98; annual simple repo rate 4%, 30/360. Separate pre-interest margin test: collateral falls to 96, target haircut stays 2%.",
      "answer": "Interest 0,326667; repurchase cash 98,326667. Để giữ loan 98 phải restore collateral 100, thêm 4. Hoặc giữ collateral 96 và giảm loan về 94,08, repay cash 3,92. Không vừa top-up 4 vừa repay 3,92 trừ khi hợp đồng đòi cả hai theo điều kiện khác.|Interest 0.326667; repurchase 98.326667. Keeping loan 98 requires collateral 100, an addition of 4. Alternatively keep collateral 96 and reduce loan to 94.08 by repaying 3.92. Do not require both remedies unless another contract condition says so."
    },
    {
      "id": "fi4-case-short",
      "los": [
        2
      ],
      "title": "Giá bond tăng mà cash short vẫn dương|Bond rises while this short’s net cash is positive",
      "facts": "Trader reverse repo: lend 100 USD, nhận bond được phép reuse, bán ngay 100. Cuối kỳ nhận 100,5 từ reverse repo, mua bond trả lại giá 100,3. Không coupon, fees, margin hoặc chi phí funding khác; tất cả legs đóng đúng hạn.|Trader lends $100 in reverse repo, receives a reusable bond, sells for 100. At end receives 100.5 from reverse repo and buys the bond for 100.3 to return. No coupons, fees, margin or other funding costs; all legs close on time.",
      "answer": "Đầu kỳ −100+100=0. Cuối +100,5−100,3=+0,2. Interest earned 0,5 bù price loss 0,3. Nếu cover cost 101 thì net −0,5. Cần map cash direction chứ không ghi mọi repo interest là cost của mọi short.|Initially −100+100=0. Finally +100.5−100.3=+0.2. Earned interest 0.5 offsets price loss 0.3. Covering at 101 instead gives net −0.5. Map cash direction rather than call all repo interest a cost for every short."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi4-q01",
      "question": "CP đáo hạn ngày 90, receivable stress ngày 120, không đảm bảo roll. Rủi ro chính?|CP matures day 90, stressed collection day 120, rollover not guaranteed. Main risk?",
      "options": [
        "Liquidity/rollover gap|Liquidity/rollover gap",
        "Không có vì CP ngắn|None because CP is short",
        "Coupon tự tăng thành cash|Coupon automatically becomes cash"
      ],
      "correct": 0,
      "explanation": "Cần bridge 30 ngày, không suy chắc refinancing.|A 30-day bridge is needed; refinancing is not certain.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi4-q02",
      "question": "Backup line nên kiểm tra gì?|What should be checked in a backup line?",
      "options": [
        "Commitment, tenor, size và draw conditions|Commitment, tenor, size and draw conditions",
        "Chỉ tên ngân hàng|Only bank name",
        "Chỉ rate quảng cáo|Only advertised rate"
      ],
      "correct": 0,
      "explanation": "Uncommitted indication không thay legal commitment.|An uncommitted indication is not a legal commitment.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi4-q03",
      "question": "Nguồn vốn nào đặc trưng thêm ở bank so với nonfinancial issuer?|Which is an additional characteristic bank source relative to a nonfinancial issuer?",
      "options": [
        "Customer deposits|Customer deposits",
        "Chỉ cổ tức nhận|Only dividend receipts",
        "Coupon investor trả cho bank vì mua bond|Coupons investors pay banks for buying bonds"
      ],
      "correct": 0,
      "explanation": "Deposit liabilities là nguồn vốn, withdrawal terms cần đọc.|Deposit liabilities fund assets; read withdrawal terms.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi4-q04",
      "question": "Central-bank facility có nên giả unlimited/unconditional?|Assume a central-bank facility is unlimited and unconditional?",
      "options": [
        "Không, kiểm tra eligibility/collateral/terms|No, check eligibility/collateral/terms",
        "Có cho mọi issuer|Yes for every issuer",
        "Có nếu corporate HY|Yes for HY corporations"
      ],
      "correct": 0,
      "explanation": "Nguồn cuối không tự bỏ điều kiện.|A backstop does not erase conditions.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi4-q05",
      "question": "Trade credit có luôn free không?|Is trade credit always free?",
      "options": [
        "Không, có thể mất discount và có trade-offs|No, discounts and trade-offs may matter",
        "Có, không bao giờ có cost|Yes, never any cost",
        "Chỉ free nếu dùng USD|Free only in USD"
      ],
      "correct": 0,
      "explanation": "Cash timing có economic cost dù không ghi coupon.|Cash timing can have economic costs without a coupon label.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi4-q06",
      "question": "Asset-backed CP có tự cùng claim structure với unsecured corporate CP?|Does asset-backed CP necessarily have the same claim structure as unsecured corporate CP?",
      "options": [
        "Không; program assets/support cần phân tích|No; analyze program assets/support",
        "Có vì cùng chữ CP|Yes because both say CP",
        "Có vì cùng maturity|Yes because maturities match"
      ],
      "correct": 0,
      "explanation": "Tên nhóm không thay cấu trúc pháp nhân/assets.|A group label does not replace entity/asset structure.",
      "type": "application"
    },
    {
      "los": 2,
      "id": "fi4-q07",
      "question": "Collateral 100, haircut 2% trên collateral MV. Cash lent?|Collateral 100, haircut 2% of collateral MV. Cash lent?",
      "options": [
        "98|98",
        "102|102",
        "100|100"
      ],
      "correct": 0,
      "explanation": "V nhân 1−h.|V times 1−h.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi4-q08",
      "question": "Collateral 100, cash 98. Initial margin ratio V/L theo %?|Collateral 100, cash 98. Initial margin ratio V/L as percent?",
      "options": [
        "102,040816%|102.040816%",
        "102%|102%",
        "98%|98%"
      ],
      "correct": 0,
      "explanation": "100/98×100%, khác 1+haircut.|100/98×100%, different from 1+haircut.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi4-q09",
      "question": "Cash loan 98, repo 4% simple năm, 30/360. Interest nhận bởi cash lender?|Cash loan 98, 4% simple annual repo, 30/360. Interest to cash lender?",
      "options": [
        "0,326667|0.326667",
        "3,92|3.92",
        "0,032667|0.032667"
      ],
      "correct": 0,
      "explanation": "98×4%×30/360.|98×4%×30/360.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi4-q10",
      "question": "Loan 98, collateral mới 96, haircut target 2%, test bỏ interest. Repay cash bao nhiêu nếu không thêm collateral?|Loan 98, new collateral 96, target haircut 2%, interest excluded. Cash repayment without adding collateral?",
      "options": [
        "3,92|3.92",
        "4|4",
        "2|2"
      ],
      "correct": 0,
      "explanation": "Loan allowed 96×98%=94,08; repay 3,92.|Allowed loan 96×98%=94.08; repay 3.92.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi4-q11",
      "question": "Reverse-repo short được phép reuse: lend 100, sell 100, cuối nhận 100,5 và cover 100,3; no costs/other legs. P&L?|Permitted-reuse reverse-repo short: lend 100, sell 100, receive 100.5 and cover 100.3 at end; no costs/other legs. P&L?",
      "options": [
        "+0,2|+0.2",
        "−0,8|−0.8",
        "−0,3|−0.3"
      ],
      "correct": 0,
      "explanation": "Lender earns 0,5, short price leg mất 0,3.|Lender earns 0.5, short price leg loses 0.3.",
      "type": "numerical"
    },
    {
      "los": 2,
      "id": "fi4-q12",
      "question": "Chỉ collateral tốt có xóa repo counterparty risk?|Does high-quality collateral alone eliminate repo counterparty risk?",
      "options": [
        "Không; closeout, prices, legal terms và funding vẫn cần xét|No; closeout, prices, legal terms and funding still matter",
        "Có, repo luôn risk-free|Yes, repo is always risk-free",
        "Có nếu overnight|Yes if overnight"
      ],
      "correct": 0,
      "explanation": "Haircut là một bảo vệ, không mọi bảo vệ.|Haircuts are one protection, not every protection.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q13",
      "question": "So IG với HY cùng currency/tenor và thị trường, xu hướng nào thường gặp?|For comparable currency/tenor/market, which IG/HY tendency is common?",
      "options": [
        "IG thường access rộng và spread thấp hơn|IG often has broader access and lower spreads",
        "IG không bao giờ default|IG never defaults",
        "HY yield là cash return chắc chắn|HY yield is a certain cash return"
      ],
      "correct": 0,
      "explanation": "Xu hướng không là guarantee cho từng issuer.|A tendency is not an issuer guarantee.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q14",
      "question": "Trong HY, restricted-payment clause chủ yếu hạn chế gì?|In HY, what does a restricted-payment clause mainly constrain?",
      "options": [
        "Distributions theo định nghĩa/ngoại lệ hợp đồng|Distributions under contract definitions/exceptions",
        "Mọi operating cash collection|Every operating cash receipt",
        "Nhà đầu tư bán bond|Any investor bond resale"
      ],
      "correct": 0,
      "explanation": "Phải đọc baskets và conditions.|Read baskets and conditions.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q15",
      "question": "HY collateral có thay hoàn toàn cash-generation analysis?|Does HY collateral replace cash-generation analysis?",
      "options": [
        "Không|No",
        "Có nếu senior|Yes if senior",
        "Có nếu rating công khai|Yes if rated publicly"
      ],
      "correct": 0,
      "explanation": "Khả năng trả và recovery khác nhau.|Payment capacity and recovery are distinct.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q16",
      "question": "Issuer credit cải thiện và rates giảm, call có thể làm gì?|If issuer credit improves and rates fall, what may a call enable?",
      "options": [
        "Refinance nhưng giảm upside/coupon cao của holder|Refinance while limiting holder upside/high coupons",
        "Bảo đảm holder lời nhiều hơn|Guarantee larger holder profits",
        "Xóa maturity debt không cần trả|Erase maturity debt without payment"
      ],
      "correct": 0,
      "explanation": "Option issuer có thể bất lợi holder.|Issuer optionality may disadvantage holders.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q17",
      "question": "Rating downgrade có thể ảnh hưởng access qua kênh nào?|How can a downgrade affect access?",
      "options": [
        "Spreads, eligibility và contractual terms|Spreads, eligibility and contractual terms",
        "Chỉ đổi logo|Only changes the logo",
        "Tự đổi mọi nợ thành equity|Automatically converts all debt to equity"
      ],
      "correct": 0,
      "explanation": "Rating không tự quy định mọi hậu quả.|A rating does not determine every consequence.",
      "type": "application"
    },
    {
      "los": 3,
      "id": "fi4-q18",
      "question": "So hai funding offers cần gì ngoài coupon?|What matters beyond coupon when comparing funding offers?",
      "options": [
        "Fees, tenor, collateral, covenants và refinancing risk|Fees, tenor, collateral, covenants and refinancing risk",
        "Chỉ face|Only face",
        "Chỉ listing venue|Only listing venue"
      ],
      "correct": 0,
      "explanation": "All-in economics và cash timing phải cùng đánh giá.|Assess all-in economics and cash timing together.",
      "type": "application"
    }
  ],
  "recall": "Vì sao interest trong một reverse-repo-sourced short không tự là cost?|Why is interest in a reverse-repo-sourced short not automatically a cost?",
  "recallAnswer": "Vì trader là cash lender trong leg đó và nhận interest; phải cộng đầy đủ cash legs, reuse conditions, coupon/fees và funding. Không áp dấu của cash borrower cho cash lender.|The trader is the cash lender on that leg and receives interest; include all cash legs, reuse terms, coupons/fees and funding. Do not apply a borrower’s sign to the lender."
});})();
