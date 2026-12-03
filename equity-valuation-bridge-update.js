/* Original bilingual cross-topic valuation bridge; Level II enrichment, not full official mapping. */
(function(){'use strict';if(window.CFA_VALUATION_BRIDGE_UPDATE)return;const D={
  "batch": 95,
  "sections": [
    {
      "id": "bridge95-capital",
      "title": "Bốn mô hình, một hệ giả định|Four valuation models, one assumption set",
      "text": "Trước khi so kết quả DDM, FCFE, FCFF và Residual Income, hãy khớp thời điểm, phạm vi tài sản, quyền tài trợ và tốc độ tăng trưởng. Trong trạng thái tăng trưởng ổn định của case dưới đây, tỷ trọng nợ theo giá trị thị trường duy trì 20%, nợ tăng 3% mỗi năm, lãi trên nợ đầu kỳ và thuế được khấu trừ ngay. WACC dùng tỷ trọng thị trường, không dùng book equity; FCFE = FCFF − lãi sau thuế + vay ròng. FCFF định giá hoạt động, trừ nợ thị trường để ra vốn chủ; FCFE định giá vốn chủ trực tiếp. Không trừ nợ hai lần.|Before comparing DDM, FCFE, FCFF and residual income, align timing, asset perimeter, financing claims and growth. In the stable-growth case below, market debt weight remains 20%, debt grows 3% annually, interest is charged on opening debt and the tax shield is immediate. WACC uses market weights, not book equity; FCFE = FCFF − after-tax interest + net borrowing. FCFF values operations, then market debt is deducted to reach equity; FCFE values equity directly. Do not deduct debt twice."
    },
    {
      "id": "bridge95-ri",
      "title": "Clean surplus, tái đầu tư và kiểm tra tăng trưởng|Clean surplus, reinvestment and growth checks",
      "text": "Trong case không OCI, không phát hành/mua lại và không giao dịch trực tiếp khác với cổ đông, book equity cuối kỳ = đầu kỳ + NI − cổ tức. Residual income là NI trừ chi phí cơ hội vốn chủ trên book equity đầu kỳ. Tốc độ tăng trưởng phải khớp phần giữ lại và lợi suất vốn: nếu ROE ổn định, g = tỷ lệ giữ lại × ROE; nếu ROIC và cơ chế tái đầu tư hoạt động ổn định, g = tỷ lệ tái đầu tư × ROIC. Đây là điều kiện của mô hình, không áp cho mọi doanh nghiệp. Khi kết quả lệch, kiểm tra cash-flow period, market weights, tài sản ngoài hoạt động, net borrowing, payout và terminal value trước khi chọn giá.|In this case with no OCI, issuance, repurchases or other direct shareholder transactions, closing book equity equals opening book equity plus NI less dividends. Residual income is NI minus the opportunity cost of beginning book equity. Growth must reconcile with retention and capital returns: with stable ROE, g = retention × ROE; with stable ROIC and operating reinvestment economics, g = reinvestment rate × ROIC. These are model conditions, not universal rules. When values disagree, check cash-flow periods, market weights, nonoperating assets, net borrowing, payout and terminal value before selecting a value."
    }
  ],
  "cases": [
    {
      "id": "bridge95-unified",
      "title": "Case · Đối chiếu bốn giá trị|Case · Reconcile four values",
      "facts": "Đơn vị triệu đồng. Đầu kỳ book equity 400, nợ có book và market value cùng bằng 200; mục tiêu nợ thị trường 20%. Ke 10%, Kd trước thuế 5%, thuế 20%, g ổn định 3%. Năm tới NOPAT 76, tái đầu tư ròng hoạt động 18, vay ròng 6, cổ tức bằng FCFE. Không tài sản ngoài hoạt động, preferred, NCI, OCI hay giao dịch vốn chủ khác. Mọi dòng và số dư liên quan tăng 3% các năm sau, chi phí vốn giữ nguyên. Tính giá trị vốn chủ theo cả bốn phương pháp và kiểm tra tỷ trọng nợ.|Amounts in millions. Opening book equity 400, debt with book and market value both 200; target market debt weight 20%. Ke 10%, pre-tax Kd 5%, tax 20%, stable g 3%. Next-year NOPAT 76, net operating reinvestment 18, net borrowing 6, dividends equal FCFE. No nonoperating assets, preferred, NCI, OCI or other equity transactions. All relevant flows and balances grow 3% thereafter, capital costs stay constant. Compute equity value by all four methods and verify debt weight.",
      "answer": "WACC=0,8×10%+0,2×5%×0,8=8,8%. FCFF1=76−18=58; EV0=58/(0,088−0,03)=1.000; equity=800. Lãi sau thuế=200×5%×0,8=8; FCFE1=58−8+6=56; FCFE value=56/0,07=800. DDM cũng 56/0,07=800. NI1=76−8=68; RI1=68−0,1×400=28; RI value=400+28/0,07=800. Book equity cuối=412; nợ cuối=206; vốn vận hành book tăng 18 từ 600 lên 618. Market debt weight=200/1.000=20%; equity và nợ cùng tăng 3%, giữ tỷ trọng. ROE=17%, retention=12/68; ROIC=76/600, reinvestment=18/76; cả hai tích bằng 3%.|WACC=.8×10%+.2×5%×.8=8.8%. FCFF1=76−18=58; EV0=58/(.088−.03)=1,000; equity=800. After-tax interest=200×5%×.8=8; FCFE1=58−8+6=56; FCFE value=56/.07=800. DDM also gives 56/.07=800. NI1=76−8=68; RI1=68−.1×400=28; RI value=400+28/.07=800. Ending book equity=412; ending debt=206; book operating capital rises 18 from 600 to 618. Market debt weight=200/1,000=20%; equity and debt both grow 3%, preserving weights. ROE=17%, retention=12/68; ROIC=76/600, reinvestment=18/76; both products equal 3%."
    },
    {
      "id": "bridge95-errors",
      "title": "Case · Phát hiện lỗi định giá|Case · Detect valuation inconsistencies",
      "facts": "Dùng case trước. Analyst A lấy FCFE1=56 chia WACC−g rồi trừ 200. Analyst B lấy trọng số book 400 và 200 để tính WACC, giữ nguyên các dòng và Ke, Kd. Analyst C cộng giá trị DDM với RI value. Xác định lỗi và giá trị sai để đối chiếu.|Use the prior case. Analyst A divides FCFE1=56 by WACC−g then subtracts 200. Analyst B uses book weights of 400 and 200 for WACC while leaving cash flows and Ke, Kd unchanged. Analyst C adds DDM value to RI value. Identify each error and the incorrect values.",
      "answer": "A dùng sai discount rate và trừ nợ hai lần: 56/0,058−200≈765,52. B tính WACC book=8%; EV sai=58/0,05=1.160; equity sai=960, không còn khớp tỷ trọng thị trường giả định. C đếm cùng quyền vốn chủ hai lần: 800+800=1.600. Giá trị mô hình nhất quán vẫn 800. Khi dữ liệu thực không hỗ trợ giả định ổn định, phải đổi mô hình thay vì ép kết quả bằng nhau.|A uses the wrong discount rate and deducts debt from an equity flow: 56/.058−200≈765.52. B computes book-weight WACC=8%; erroneous EV=58/.05=1,160; erroneous equity=960, inconsistent with assumed market leverage. C double counts the same equity claim: 800+800=1,600. Consistent model value remains 800. When real evidence does not support stable assumptions, change the model rather than force equality."
    }
  ],
  "questions": [
    {
      "id": "bridge95-q01",
      "question": "E weight 80%, D weight 20%, Ke 10%, Kd 5%, tax 20%. WACC?|E weight 80%, D weight 20%, Ke 10%, Kd 5%, tax 20%. WACC?",
      "options": [
        "8.8%|8.8%",
        "9%|9%",
        "8%|8%"
      ],
      "correct": 0,
      "explanation": "0,8×10%+0,2×4%=8,8%.|.8×10%+.2×4%=8.8%.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q02",
      "question": "NOPAT1 76, tái đầu tư ròng 18. FCFF1?|NOPAT1 76, net reinvestment 18. FCFF1?",
      "options": [
        "76|76",
        "58|58",
        "68|68"
      ],
      "correct": 1,
      "explanation": "76−18=58.|76−18=58.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q03",
      "question": "FCFF1 58, WACC 8,8%, g 3%, nợ 200. Equity value?|FCFF1 58, WACC 8.8%, g 3%, debt 200. Equity value?",
      "options": [
        "1000|1000",
        "600|600",
        "800|800"
      ],
      "correct": 2,
      "explanation": "58/(.088−.03)−200=800.|58/(.088−.03)−200=800.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q04",
      "question": "FCFF1 58, lãi sau thuế 8, vay ròng 6. FCFE1?|FCFF1 58, after-tax interest 8, net borrowing 6. FCFE1?",
      "options": [
        "56|56",
        "50|50",
        "72|72"
      ],
      "correct": 0,
      "explanation": "58−8+6=56.|58−8+6=56.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q05",
      "question": "NI1 68, book equity đầu 400, Ke 10%. RI1?|NI1 68, opening book equity 400, Ke 10%. RI1?",
      "options": [
        "68|68",
        "28|28",
        "12|12"
      ],
      "correct": 1,
      "explanation": "68−40=28.|68−40=28.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q06",
      "question": "B0 400, RI1 28, Ke 10%, g 3%. RI equity value?|B0 400, RI1 28, Ke 10%, g 3%. RI equity value?",
      "options": [
        "400|400",
        "1200|1200",
        "800|800"
      ],
      "correct": 2,
      "explanation": "400+28/.07=800.|400+28/.07=800.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q07",
      "question": "Book equity đầu 400, NI 68, cổ tức 56, không giao dịch khác. Book equity cuối?|Opening book equity 400, NI 68, dividends 56, no other changes. Closing book equity?",
      "options": [
        "412|412",
        "468|468",
        "456|456"
      ],
      "correct": 0,
      "explanation": "400+68−56=412.|400+68−56=412.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q08",
      "question": "Dùng WACC book 8%, FCFF1 58, g 3%, nợ 200. Equity sai bằng bao nhiêu?|Using erroneous book-weight WACC 8%, FCFF1 58, g 3%, debt 200. Incorrect equity value?",
      "options": [
        "1160|1160",
        "960|960",
        "800|800"
      ],
      "correct": 1,
      "explanation": "58/.05−200=960.|58/.05−200=960.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q09",
      "question": "Tỷ lệ giữ lại 12/68, ROE 17%. Tăng trưởng ổn định theo giả định?|Retention 12/68, ROE 17%. Assumed stable growth?",
      "options": [
        "17%|17%",
        "12%|12%",
        "3%|3%"
      ],
      "correct": 2,
      "explanation": "12/68×17%=3%.|12/68×17%=3%.",
      "type": "numerical"
    },
    {
      "id": "bridge95-q10",
      "question": "DDM và RI cùng cho 800. Giá trị vốn chủ nên ghi thế nào nếu giả định nhất quán?|DDM and RI both give 800. What equity value follows under consistent assumptions?",
      "options": [
        "800, không cộng hai mô hình|800, do not add models",
        "1600 vì hai nguồn giá trị|1600 as two value sources",
        "400 vì book là trần|400 because book is a ceiling"
      ],
      "correct": 0,
      "explanation": "Hai cách định giá cùng một quyền vốn chủ.|Both value the same equity claim.",
      "type": "application"
    }
  ]
};
const book=window.CFA_TEXTBOOK,ch=book.chapters.equity.valuation;
ch.sections.push(...D.sections);(ch.workedExamples??=[]).push(...D.cases);(ch.practice??=[]).push(...D.questions);
book.sources['bridge95-fcf']=['CFA Institute · Free Cash Flow Valuation (2026 background, Level II)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation'];book.sources['bridge95-ri']=['CFA Institute · Residual Income Valuation (2026 background, Level II)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/residual-income-valuation'];book.sources['bridge95-ddm']=['CFA Institute · Discounted Dividend Valuation (2026 background, Level II)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/discounted-dividend-valuation'];ch.refs=[...new Set([...(ch.refs||[]),'bridge95-fcf','bridge95-ri','bridge95-ddm'])];window.CFA_VALUATION_BRIDGE_UPDATE={data:D};})();
