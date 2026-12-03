/* Original bilingual equity decision cases; supplementary teaching. */
(function(){'use strict';if(window.CFA_FCFE_FUNDING_UPDATE)return;const D={
  "batch": 94,
  "sections": [
    {
      "id": "fcfe94-bridge",
      "title": "Từ FCFE đến tiền cuối kỳ|From FCFE to ending cash",
      "text": "FCFE không phải số dư tiền và không phải dòng tiền đã trả cho cổ đông. Với doanh nghiệp giả định chỉ có các dòng đã nêu, FCFE = CFO sau lãi vay − capex + vay ròng; biến động tiền = FCFE − cổ tức − mua lại cổ phiếu + tiền phát hành cổ phiếu. Phương trình thứ hai là cầu nối tiền, không phải định nghĩa mới của FCFE. Nếu có mua bán tài sản ngoài hoạt động, FX hoặc dòng khác phải nối riêng. Hạn mức tiền tối thiểu là ràng buộc thanh khoản, không tự động trừ lần nữa khỏi FCFE nếu nhu cầu vốn đã nằm trong dự báo.|FCFE is neither a cash balance nor cash actually paid to shareholders. For a fictional company with only the stated flows, FCFE = CFO after interest − capex + net borrowing; change in cash = FCFE − dividends − repurchases + equity issuance proceeds. The second equation reconciles cash; it does not redefine FCFE. Bridge nonoperating asset transactions, FX and other flows separately when present. A minimum cash target is a liquidity constraint, not an automatic second deduction from FCFE if capital needs are already modeled."
    },
    {
      "id": "fcfe94-negative",
      "title": "FCFE âm và khoảng thiếu tài trợ|Negative FCFE and the funding gap",
      "text": "FCFE âm có thể do capex tăng hoặc trả nợ, ngay cả khi lợi nhuận và CFO dương. Phát hành vốn chủ bù thiếu tiền nhưng không trực tiếp biến FCFE âm thành dương. Tính tiền cuối kỳ trước tài trợ vốn chủ, so với mức dự trữ tối thiểu, rồi xác định số vốn cần huy động; không dùng toàn bộ số dư tiền nếu còn nghĩa vụ thanh toán. FCFE âm một kỳ không tự chứng minh giá trị cổ phần âm: cần forecast nhiều kỳ, tài trợ khả thi, chi phí vốn và phân bổ quyền khi pha loãng.|FCFE may be negative because of investment or debt repayment despite positive income and CFO. Equity issuance can fund the shortage without directly turning negative FCFE positive. Forecast cash before equity funding, compare it with the minimum buffer and size the funding need; cash committed to payments is not freely usable. One negative FCFE period does not establish negative equity value: forecast multiple periods, feasible financing, equity costs and the allocation of claims after dilution."
    }
  ],
  "cases": [
    {
      "id": "fcfe94-positive",
      "title": "Case · Tiền dư và phân phối|Case · Cash retention and payout",
      "facts": "Tiền đầu kỳ 18, CFO sau lãi 90, capex 55, vay 12 và trả gốc 7, cổ tức 14, mua lại 9, phát hành vốn 4. Tiền tối thiểu 20; mọi số là triệu đồng, không có dòng khác. Tính FCFE, phân phối ròng, tiền cuối kỳ và khoảng đệm.|Opening cash 18, CFO after interest 90, capex 55, debt raised 12 and principal repaid 7, dividends 14, repurchases 9, equity issuance 4. Minimum cash 20; all in millions, no other flows. Compute FCFE, net payout, ending cash and buffer.",
      "answer": "Vay ròng 5, FCFE 40, phân phối ròng 14+9−4=19, tiền tăng 21 và cuối kỳ 39. Khoảng đệm 19 so với mức tối thiểu. Mua lại và phát hành không trực tiếp sửa FCFE 40. Nếu bỏ phát hành, cuối kỳ 35, vẫn trên mức tối thiểu 20; cần kiểm tra thời điểm chi trả và hạn chế pháp lý trước quyết định.|Net borrowing 5, FCFE 40, net payout 14+9−4=19, cash increases 21 to 39. Buffer above minimum is 19. Repurchases and issuance do not directly alter FCFE of 40. Without issuance, cash ends at 35, still above 20; assess payment timing and legal constraints before acting."
    },
    {
      "id": "fcfe94-gap",
      "title": "Case · Tài trợ capex khi FCFE âm|Case · Funding capex with negative FCFE",
      "facts": "Tiền đầu kỳ 25, CFO sau lãi 42, capex 58, vay 8, trả gốc 14; không cổ tức hay mua lại. Mức tiền tối thiểu 12. Giả định phát hành cổ phần thu tiền ngay, không phí, không ảnh hưởng gián tiếp khác. Cần huy động tối thiểu bao nhiêu? Nếu phát hành giá 5 mỗi cổ phiếu và có 10 triệu cổ phiếu cũ, tỷ lệ sở hữu gộp của cổ đông cũ còn bao nhiêu?|Opening cash 25, CFO after interest 42, capex 58, debt raised 8, principal repaid 14; no dividends or repurchases. Minimum cash 12. Equity proceeds arrive immediately with no fees or other indirect effects. What minimum funding is needed? At 5 per share and 10 million old shares, what fraction is owned by old shareholders as a group?",
      "answer": "Vay ròng −6, FCFE −22; tiền trước phát hành 3, thiếu 9 so với mức tối thiểu. Phát hành 9 đưa tiền lên 12, FCFE vẫn −22. Phát hành 1,8 triệu cổ phần; nếu cổ đông cũ không mua mới, tỷ lệ sở hữu gộp là 10/11,8≈84,75%. Pha loãng tỷ lệ không đồng nghĩa thiệt hại giá trị mỗi cổ phần; cần giá trị và điều khoản phát hành. Đây là kiểm tra cuối kỳ, không bảo đảm đủ tiền từng ngày.|Net borrowing −6, FCFE −22; pre-issue cash 3, shortfall 9 versus minimum. Issuing 9 raises cash to 12; FCFE stays −22. Issue 1.8 million shares; if old shareholders buy none, their aggregate ownership is 10/11.8≈84.75%. Percentage dilution does not establish per-share value loss; valuation and issue terms matter. This is an end-period check, not proof of daily liquidity."
    }
  ],
  "questions": [
    {
      "id": "fcfe94-q01",
      "question": "CFO 90, capex 55, vay 12, trả gốc 7. FCFE?|CFO 90, capex 55, debt raised 12, principal repaid 7. FCFE?",
      "options": [
        "40|40",
        "35|35",
        "19|19"
      ],
      "correct": 0,
      "explanation": "90−55+12−7=40.|90−55+12−7=40.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q02",
      "question": "Cổ tức 14, mua lại 9, phát hành vốn 4. Phân phối ròng?|Dividends 14, repurchases 9, equity issue 4. Net payout?",
      "options": [
        "23|23",
        "19|19",
        "27|27"
      ],
      "correct": 1,
      "explanation": "14+9−4=19.|14+9−4=19.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q03",
      "question": "Tiền đầu kỳ 18, FCFE 40, phân phối ròng 19, không dòng khác. Tiền cuối kỳ?|Opening cash 18, FCFE 40, net payout 19, no other flows. Ending cash?",
      "options": [
        "21|21",
        "59|59",
        "39|39"
      ],
      "correct": 2,
      "explanation": "18+40−19=39.|18+40−19=39.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q04",
      "question": "CFO 42, capex 58, vay 8, trả gốc 14. FCFE?|CFO 42, capex 58, debt raised 8, principal repaid 14. FCFE?",
      "options": [
        "−22|−22",
        "−16|−16",
        "−13|−13"
      ],
      "correct": 0,
      "explanation": "42−58+8−14=−22.|42−58+8−14=−22.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q05",
      "question": "Tiền đầu 25, FCFE −22, tiền tối thiểu 12, không phân phối. Vốn chủ cần huy động?|Opening cash 25, FCFE −22, minimum cash 12, no payout. Equity funding required?",
      "options": [
        "3|3",
        "12|12",
        "9|9"
      ],
      "correct": 2,
      "explanation": "Tiền trước phát hành 3; thiếu 12−3=9.|Pre-issue cash is 3; shortfall is 12−3=9.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q06",
      "question": "Phát hành 9 triệu ở giá 5, có 10 triệu cổ phiếu cũ; cổ đông cũ không mua thêm. Tỷ lệ gộp sau phát hành?|Issue 9 million at 5 per share, 10 million old shares; old holders buy none. Their combined ownership?",
      "options": [
        "18%|18%",
        "84.75%|84.75%",
        "100%|100%"
      ],
      "correct": 1,
      "explanation": "10/(10+9/5)≈84,75%.|10/(10+9/5)≈84.75%.",
      "type": "numerical"
    },
    {
      "id": "fcfe94-q07",
      "question": "Phát hành vốn bù thiếu tiền trong case FCFE âm. FCFE trực tiếp thay đổi thế nào?|Equity issue funds a negative-FCFE cash gap. What is its direct effect on FCFE?",
      "options": [
        "Tăng bằng tiền phát hành|Rises by proceeds",
        "Không đổi nếu các dòng FCFE không đổi|Unchanged if FCFE inputs are unchanged",
        "Luôn bằng 0|Always becomes zero"
      ],
      "correct": 1,
      "explanation": "Phát hành là tài trợ vốn chủ, không phải thành phần trực tiếp của FCFE.|Issuance is equity financing, not a direct FCFE component.",
      "type": "application"
    }
  ]
};
const book=window.CFA_TEXTBOOK,ch=book.chapters.equity.valuation;
ch.sections.push(...D.sections);(ch.workedExamples??=[]).push(...D.cases);(ch.practice??=[]).push(...D.questions);
book.sources['fcfe94-errata']=['CFA · 2027 Level I errata, equity DCF correction dated 18 August 2026','https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf'];ch.refs=[...new Set([...(ch.refs||[]),'fcfe94-errata'])];window.CFA_FCFE_FUNDING_UPDATE={data:D};})();
