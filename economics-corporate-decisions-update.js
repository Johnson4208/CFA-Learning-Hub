/* Batch 97 original cross-topic decision cases; no new official modules. */
(function(){'use strict';if(window.CFA_ECON_CORPORATE_DECISIONS)return;const D={
  "batch": 97,
  "units": [
    {
      "course": "corporate-finance",
      "unit": "working-capital",
      "section": {
        "id": "ec97-s1",
        "title": "Kéo dài DPO: tốt cho thời điểm tiền, chưa chắc tốt cho giá trị|Longer DPO: cash timing versus economic cost",
        "text": "DPO tăng làm CCC giảm nếu DIO và DSO không đổi. Nhưng mất chiết khấu có thể khiến nguồn tài trợ đắt hơn vay ngân hàng. So sánh hai phương án tại cùng ngày trả tiền, cùng chi phí và khả năng vay; không chỉ so số ngày. Không coi trả quá hạn là tín dụng được thỏa thuận.|Higher DPO lowers CCC if DIO and DSO are unchanged. Lost discounts can nevertheless make supplier financing dearer than bank borrowing. Compare alternatives on matching payment dates, costs and borrowing feasibility rather than days alone. Overdue payments are not automatically agreed credit."
      },
      "case": {
        "id": "ec97-case1",
        "title": "Tín dụng nhà cung cấp hay hạn mức ngân hàng?|Supplier credit or a bank line?",
        "facts": "Hóa đơn giả định 100.000 USD, điều khoản chiết khấu 1% nếu trả ngày 10, nếu không trả đủ ngày 40. DIO 50, DSO 30. Ngân hàng cho vay đúng 99.000 USD ngày 10, lãi đơn 12%/năm theo 360 ngày, trả ngày 40, không phí. Không thiếu hạn mức. Hãy so CCC và tiền phải chi ở ngày 40.|A fictional USD 100,000 invoice offers 1% off for payment on day 10; otherwise full payment on day 40. DIO is 50 and DSO 30. A bank can lend exactly USD 99,000 on day 10 at 12% simple annual interest, 360-day basis, repaid on day 40 without fees or a credit constraint. Compare CCC and day-40 payments.",
        "answer": "DPO 10 cho CCC 70 ngày; DPO 40 cho CCC 40 ngày. Tài trợ thêm 30 ngày từ nhà cung cấp làm CCC giảm 30 nhưng mất 1.000 USD chiết khấu trên khoản 99.000 USD lẽ ra trả: chi phí kỳ khoảng 1,010101%. Vay ngân hàng tốn 990 USD, trả 99.990 USD ngày 40, thấp hơn 100.000 USD đúng 10 USD. Theo giả định này vay để lấy chiết khấu rẻ hơn rất ít; một khoản phí trên 10 USD có thể đảo lựa chọn. Đây là kết luận chi phí, còn khả năng vay và rủi ro thanh khoản phải kiểm riêng.|DPO 10 gives CCC 70 days; DPO 40 gives CCC 40 days. Extra supplier financing reduces CCC by 30 days but sacrifices USD 1,000 on the USD 99,000 otherwise payable: about 1.010101% over the extra period. Bank interest is USD 990; repayment of USD 99,990 is USD 10 below the full invoice. Borrowing to take the discount is only slightly cheaper under these assumptions; fees above USD 10 could reverse that choice. Funding feasibility and liquidity risk remain separate checks."
      }
    },
    {
      "course": "economics",
      "unit": "business-cycle",
      "section": {
        "id": "ec97-s2",
        "title": "Tồn kho: nối số lượng với dòng bán, tránh kết luận từ một tỷ số|Inventory: reconcile stocks and sales before labeling the cycle",
        "text": "Đọc tồn kho cùng tốc độ bán và sản xuất. Tỷ số thấp có thể do bán hồi phục nhanh, nhưng cũng có thể do thiếu hàng; tỷ số cao có thể do nhu cầu yếu hoặc chủ động dự trữ. Khi so kỳ, giữ đơn vị, giá, mùa vụ và định nghĩa mẫu số nhất quán. Một quan sát không đủ xác định toàn bộ pha chu kỳ.|Read inventories alongside sales and production. A low ratio can reflect recovering sales or stock shortages; a high ratio can reflect weak demand or planned buffers. Keep units, prices, seasonality and denominator conventions consistent. One observation cannot establish the entire cycle phase."
      },
      "case": {
        "id": "ec97-case2",
        "title": "Hồi phục doanh số hay gián đoạn nguồn cung?|Sales recovery or a supply disruption?",
        "facts": "Nhà sản xuất giả định có 300 sản phẩm đầu tháng, sản xuất 900 và bán 1.000; giá không đổi, không hàng hỏng hay trả lại. Tháng sau sản xuất 1.100 và bán 1.000. Tính tồn kho cuối tháng và tỷ số tồn kho cuối tháng/doanh số theo số lượng. Dữ kiện có chứng minh toàn nền kinh tế đang mở rộng không?|A fictional producer starts with 300 units, produces 900 and sells 1,000 in month 1. Prices are unchanged, with no spoilage or returns. Month 2 production is 1,100 and sales 1,000. Calculate ending inventories and ending-inventory/monthly-unit-sales ratios. Does this establish economy-wide expansion?",
        "answer": "Tháng 1 còn 200, tỷ số 0,2 tháng bán; tháng 2 còn 300, tỷ số 0,3. Stock-flow identity đóng ở cả hai tháng. Sản xuất thấp hơn bán làm rút kho, sau đó sản xuất vượt bán làm tái tích lũy. Cần đơn hàng, công suất, thời gian giao hàng và số liệu ngành để phân biệt cầu hồi phục với nguồn cung gián đoạn. Không lấy số lượng tồn kho chia doanh thu tiền, hoặc tự đổi tỷ số này thành DIO theo COGS.|Month 1 ends with 200 units, ratio 0.2 months of sales; month 2 ends with 300, ratio 0.3. Stock-flow identities reconcile. Production below sales draws inventory down; production above sales rebuilds it. Orders, capacity, delivery times and industry data help distinguish recovering demand from disrupted supply. Do not divide inventory units by monetary revenue or equate this ratio with COGS-based DIO."
      }
    },
    {
      "course": "economics",
      "unit": "policy",
      "section": {
        "id": "ec97-s3",
        "title": "Thâm hụt lớn hơn: tách chu kỳ trước khi gọi là kích thích mới|A larger deficit: separate the cycle from new stimulus",
        "text": "Phân biệt cán cân headline với phần do chu kỳ và phần cơ cấu. Automatic stabilizers có thể làm thâm hụt tăng mà chưa có quyết định mới. Ước lượng điều chỉnh chu kỳ phụ thuộc mô hình; không trực tiếp dự báo tăng trưởng hay lợi suất tài sản. Xét thêm cơ cấu thu chi, thực thi và phản ứng tiền tệ.|Separate the headline balance from cyclical and structural components. Automatic stabilizers can widen deficits without a new decision. Cyclical adjustment is model-dependent and does not directly predict growth or asset returns. Also examine spending/tax composition, execution and monetary responses."
      },
      "case": {
        "id": "ec97-case3",
        "title": "Bản tin thâm hụt và quyết định phân tích|A deficit headline and an analytical decision",
        "facts": "Mô hình giả định biểu thị mọi số bằng điểm phần trăm của cùng GDP tham chiếu cố định. Kỳ 1: headline −3, phần chu kỳ −1. Kỳ 2: headline −6, phần chu kỳ −4. Giả sử chỉ có hai thành phần cộng, không lãi vay hay one-off cần tách thêm. Một bản tin gọi chênh lệch 3 điểm là toàn bộ kích thích tùy nghi mới. Hãy kiểm tra.|A fictional decomposition expresses every value as percentage points of the same fixed reference GDP. Period 1 headline balance is −3, cyclical component −1. Period 2 headline is −6, cyclical component −4. Assume only two additive components, with no further interest or one-off adjustments. A headline calls the three-point deterioration entirely new discretionary stimulus. Test that claim.",
        "answer": "Phần cơ cấu bằng headline trừ phần chu kỳ: cả hai kỳ đều −2. Headline giảm 3 điểm, phần chu kỳ cũng giảm 3, nên mô hình này không cho bằng chứng về thay đổi cơ cấu. Điều đó không có nghĩa automatic stabilizers không hỗ trợ cầu hoặc mọi khoản chi không đổi. Kết luận phụ thuộc giả định, dữ liệu và ước lượng; không suy ra trái phiếu hay cổ phiếu chắc chắn tăng. Cần kiểm bảng ngân sách thực và phương pháp điều chỉnh trước khi phát hành nhận định.|Structural component equals headline less cyclical component: −2 in both periods. Headline and cyclical balances each deteriorate by three points, leaving no structural change in this model. This does not imply automatic stabilizers provide no demand support or every spending item is unchanged. The conclusion depends on assumptions and estimates, not a guaranteed bond/equity return. Review the budget and adjustment methodology before publishing a view."
      }
    }
  ],
  "questions": [
    {
      "unitIndex": 0,
      "id": "ec97-q01",
      "question": "DIO 50, DSO 30, DPO 40. CCC ngày?|DIO 50, DSO 30, DPO 40. CCC in days?",
      "options": [
        "40|40",
        "120|120",
        "70|70"
      ],
      "correct": 0,
      "explanation": "50 + 30 − 40 = 40.|50 + 30 − 40 = 40.",
      "type": "numerical"
    },
    {
      "unitIndex": 0,
      "id": "ec97-q02",
      "question": "Case vay 99.000, 12%, 30/360 năm. Lãi USD?|Borrow 99,000 at 12% for 30/360 years. Interest USD?",
      "options": [
        "1000|1000",
        "330|330",
        "990|990"
      ],
      "correct": 2,
      "explanation": "99.000 × 12% × 30/360 = 990.|99,000 × 12% × 30/360 = 990.",
      "type": "numerical"
    },
    {
      "unitIndex": 0,
      "id": "ec97-q03",
      "question": "Tiền trả ngày 40: nhà cung cấp 100.000; ngân hàng 99.990. Tiết kiệm USD?|Day-40 supplier payment 100,000 versus bank 99,990. Saving USD?",
      "options": [
        "990|990",
        "10|10",
        "1000|1000"
      ],
      "correct": 1,
      "explanation": "100.000 − 99.990 = 10, trước phí chưa nêu.|100,000 − 99,990 = 10 before any additional fees.",
      "type": "numerical"
    },
    {
      "unitIndex": 0,
      "id": "ec97-q04",
      "question": "CCC ngắn hơn có tự chứng minh phương án rẻ hơn?|Does a shorter CCC itself establish lower financing cost?",
      "options": [
        "Không, cần so chi phí và thời điểm|No; compare costs and dates",
        "Có trong mọi trường hợp|Always",
        "Có nếu DPO tăng|Yes whenever DPO rises"
      ],
      "correct": 0,
      "explanation": "Thời điểm tiền khác chi phí kinh tế.|Cash timing differs from economic cost.",
      "type": "application"
    },
    {
      "unitIndex": 1,
      "id": "ec97-q05",
      "question": "Đầu 300, sản xuất 900, bán 1000. Tồn cuối?|Opening 300, production 900, sales 1000. Ending stock?",
      "options": [
        "300|300",
        "400|400",
        "200|200"
      ],
      "correct": 2,
      "explanation": "300 + 900 − 1000 = 200.|300 + 900 − 1000 = 200.",
      "type": "numerical"
    },
    {
      "unitIndex": 1,
      "id": "ec97-q06",
      "question": "Tháng 2 đầu 200, sản xuất 1100, bán 1000. Tồn cuối/bán tháng?|Month 2 opens 200, produces 1100, sells 1000. Ending inventory/monthly sales?",
      "options": [
        "3|3",
        "0,3|0.3",
        "0,2|0.2"
      ],
      "correct": 1,
      "explanation": "(200 + 1100 − 1000)/1000 = 0,3.|(200 + 1100 − 1000)/1000 = 0.3.",
      "type": "numerical"
    },
    {
      "unitIndex": 1,
      "id": "ec97-q07",
      "question": "Tỷ số tồn kho thấp tự chứng minh phục hồi toàn nền kinh tế?|Does a low inventory ratio alone prove economy-wide recovery?",
      "options": [
        "Không, cần bằng chứng bổ sung|No; seek corroborating evidence",
        "Có, luôn là phục hồi|Yes, always recovery",
        "Chỉ cần một doanh nghiệp|One firm is sufficient"
      ],
      "correct": 0,
      "explanation": "Cần phân biệt cầu, cung và tính đại diện.|Separate demand, supply and representativeness.",
      "type": "application"
    },
    {
      "unitIndex": 2,
      "id": "ec97-q08",
      "question": "Headline −6, cyclical −4 theo mô hình hai phần. Structural?|Headline −6, cyclical −4 in a two-part model. Structural balance?",
      "options": [
        "−10|−10",
        "+2|+2",
        "−2|−2"
      ],
      "correct": 2,
      "explanation": "−6 − (−4) = −2.|−6 − (−4) = −2.",
      "type": "numerical"
    },
    {
      "unitIndex": 2,
      "id": "ec97-q09",
      "question": "Cơ cấu −2 cả hai kỳ. Mức thay đổi điểm phần trăm?|Structural balance −2 in both periods. Change in percentage points?",
      "options": [
        "+3|+3",
        "0|0",
        "−3|−3"
      ],
      "correct": 1,
      "explanation": "Không đổi theo mô hình; không kết luận mọi khoản chi không đổi.|Unchanged in the model; not a claim that every spending item is unchanged.",
      "type": "numerical"
    }
  ]
};
const book=window.CFA_TEXTBOOK;book.sources['ec97-errata']=['CFA · December 2026 errata pp22–24','https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf'];
for(const [i,x]of D.units.entries()){const ch=book.chapters[x.course][x.unit];ch.sections.push(x.section);(ch.workedExamples??=[]).push(x.case);(ch.practice??=[]).push(...D.questions.filter(q=>q.unitIndex===i));ch.refs=[...new Set([...(ch.refs||[]),'ec97-errata'])];}window.CFA_ECON_CORPORATE_DECISIONS={data:D};})();
