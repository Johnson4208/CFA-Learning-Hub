/* Original Fixed Income settlement practice; no official question reproduced. */
(function(){'use strict';if(window.CFA_FI_EXECUTION_UPDATE)return;const D={
  "batch": 98,
  "unit": "structures-yields",
  "sections": [
    {
      "id": "fi98-execution",
      "title": "Từ giá trên màn hình đến tiền thanh toán|From screen quote to settlement cash",
      "text": "Phân biệt phía giao dịch trước khi tính: khách mua theo ask, khách bán theo bid trong bảng giá hai chiều đang xét. Mid là mốc tham chiếu, chưa phải giá có thể thực hiện. Kiểm tra quote có thực thi được cho quy mô cần giao dịch, cùng thời điểm và cơ sở clean/full hay không. Nếu clean, cộng accrued interest theo điều kiện trái phiếu để ra full price; phí riêng phải nêu riêng.|Identify the trade side: the customer buys at ask and sells at bid in the two-way quote considered here. Mid is a reference, not assured execution. Check size, time, executability and clean/full basis. For a clean quote, add accrued interest under the bond terms to obtain full price; disclose separate fees."
    },
    {
      "id": "fi98-coupon",
      "title": "Kiểm tra tần suất coupon và đơn vị quote|Check coupon frequency and quote units",
      "text": "Coupon rate năm không phải coupon mỗi lần trả. Chia khoản coupon năm cho số kỳ trả đều; accrued interest dùng coupon của kỳ và day-count phù hợp. Quote theo phần trăm par khác tiền mặt: phải nhân đúng mệnh giá. Case dưới giả định trái phiếu fixed-rate thông thường, không default, ex-coupon, amortization hay phí; không áp công thức máy móc cho mọi công cụ.|Annual coupon rate is not the payment each period. Divide annual coupon by the number of equal payments; use the period coupon and stated day count for accrual. Percent-of-par quotes differ from cash and require notional scaling. The case assumes an ordinary fixed-rate bond, no default, ex-coupon feature, amortization or fees; it is not a universal template."
    }
  ],
  "cases": [
    {
      "id": "fi98-trade",
      "title": "Case · Mid-price không đủ để duyệt ngân sách mua|Case · Mid-price is not a purchase budget",
      "facts": "Quote giả định clean, có thể thực hiện đủ quy mô: bid 99,20 / ask 99,80 trên 100 par. Lệnh mua mệnh giá 200.000 USD; AI cho cùng settlement là 0,60 trên 100 par. Không commission hay phí khác, không có coupon giữa mua và bán ngay. Bạn có ngân sách 200.500 USD. Tính tiền mua, tiền bán lại ngay cùng quote, và quyết định ngân sách có đủ không.|Fictional executable clean quote for the required size: bid 99.20 / ask 99.80 per 100 par. Purchase face value USD 200,000; AI at the same settlement is 0.60 per 100 par. No commission, other fees or coupon between an immediate purchase and resale. Your budget is USD 200,500. Compute purchase cash, immediate resale cash and budget sufficiency.",
      "answer": "Mid clean là 99,50; nhưng khách mua tại ask. Tiền mua full = 200.000 × 100,40/100 = 200.800 USD, vượt ngân sách 300. Bán lại cùng settlement thu 200.000 × 99,80/100 = 199.600 USD; lỗ round-trip 1.200 USD do spread, AI triệt tiêu vì cùng cơ sở. Giá trị theo mid full là 200.200 USD, không bảo đảm khớp lệnh. Chặn lệnh thiếu tiền hoặc điều chỉnh quy mô theo quy trình; không thay ask bằng mid để hợp thức hóa ngân sách.|Clean mid is 99.50, but the buyer pays ask. Full purchase cash is 200,000 × 100.40/100 = USD 200,800, exceeding budget by 300. Immediate resale at the same settlement yields 200,000 × 99.80/100 = USD 199,600. Round-trip loss is USD 1,200 from the spread; AI cancels on the same basis. Full mid value is USD 200,200, not guaranteed execution. Reject an unfunded order or resize under procedure; do not substitute mid to make the budget pass."
    },
    {
      "id": "fi98-accrual",
      "title": "Case · Coupon, accrued và tiền mua là ba đại lượng|Case · Coupon, accrual and invoice are distinct",
      "facts": "Trái phiếu giả định par 2.000 USD, coupon năm 6%, trả hai kỳ đều. Settlement sau 45 ngày trong kỳ coupon 180 ngày theo quy ước đã cho. Clean price 101% par, không phí và không ex-coupon. Tính coupon mỗi kỳ, AI, full cash. Một đồng nghiệp cộng cả coupon kỳ 60 USD thay cho AI: lỗi ở đâu?|A fictional bond has USD 2,000 par, 6% annual coupon and two equal payments. Settlement occurs 45 days into a 180-day coupon period under the specified convention. Clean price is 101% of par, with no fees or ex-coupon feature. Compute period coupon, AI and full cash. A colleague adds the whole USD 60 period coupon instead of AI. What is wrong?",
      "answer": "Coupon năm 120 USD, mỗi kỳ 60 USD. AI theo giả định = 60 × 45/180 = 15 USD. Clean cash 2.020 USD, full cash 2.035 USD. Cộng toàn bộ 60 làm báo thừa 45 USD. Người mua nhận coupon kỳ theo điều kiện công cụ, nhưng không vì vậy mà AI trả cho người bán bằng cả kỳ. Không gọi coupon rate là yield; không suy ra realized return từ một khoản thanh toán riêng.|Annual coupon is USD 120, period coupon USD 60. Under the stated convention AI is 60 × 45/180 = USD 15. Clean cash is USD 2,020 and full cash USD 2,035. Adding the entire 60 overstates cash by 45. Coupon entitlement does not make seller compensation equal to a whole period. Coupon rate is not yield; a single payment does not establish realized return."
    }
  ],
  "questions": [
    {
      "id": "fi98-q01",
      "question": "Case quote: tiền mua full USD?|Quote case: full purchase cash USD?",
      "options": [
        "200800|200800",
        "199600|199600",
        "200200|200200"
      ],
      "correct": 0,
      "explanation": "Ask cộng AI rồi nhân par.|Add AI to ask, then scale by par.",
      "type": "numerical"
    },
    {
      "id": "fi98-q02",
      "question": "Cùng quote và settlement, tiền bán lại USD?|Same quote and settlement: resale cash USD?",
      "options": [
        "200800|200800",
        "200200|200200",
        "199600|199600"
      ],
      "correct": 2,
      "explanation": "Khách bán theo bid; AI cùng cơ sở.|The seller receives bid, with AI on the same basis.",
      "type": "numerical"
    },
    {
      "id": "fi98-q03",
      "question": "Lỗ mua rồi bán ngay USD?|Immediate round-trip loss USD?",
      "options": [
        "0|0",
        "1200|1200",
        "600|600"
      ],
      "correct": 1,
      "explanation": "200800 − 199600 = 1200. Bỏ phí và biến động.|200800 − 199600 = 1200, ignoring fees and changes.",
      "type": "numerical"
    },
    {
      "id": "fi98-q04",
      "question": "Case par 2000, coupon 6%, hai kỳ. Coupon kỳ USD?|Par 2000, coupon 6%, two payments. Period coupon USD?",
      "options": [
        "60|60",
        "120|120",
        "30|30"
      ],
      "correct": 0,
      "explanation": "2000 × 6% / 2 = 60.|2000 × 6% / 2 = 60.",
      "type": "numerical"
    },
    {
      "id": "fi98-q05",
      "question": "Coupon kỳ 60, elapsed45/180. AI USD?|Period coupon60, elapsed45/180. AI USD?",
      "options": [
        "60|60",
        "45|45",
        "15|15"
      ],
      "correct": 2,
      "explanation": "60 × 45/180 = 15.|60 × 45/180 = 15.",
      "type": "numerical"
    },
    {
      "id": "fi98-q06",
      "question": "Clean101% par2000, AI15. Full cash USD?|Clean101% on par2000, AI15. Full cash USD?",
      "options": [
        "2060|2060",
        "2035|2035",
        "2020|2020"
      ],
      "correct": 1,
      "explanation": "2000 × 1,01 + 15 = 2035.|2000 × 1.01 + 15 = 2035.",
      "type": "numerical"
    },
    {
      "id": "fi98-q07",
      "question": "Mid có tự bảo đảm khớp đủ quy mô?|Does mid assure execution for the entire size?",
      "options": [
        "Không, cần quote thực thi được|No; require an executable quote",
        "Có trong mọi thị trường|Yes in every market",
        "Có khi chưa tính phí|Yes before fees"
      ],
      "correct": 0,
      "explanation": "Mid là mốc tham chiếu; kiểm side, size, time, basis.|Mid is a reference; verify side, size, time and basis.",
      "type": "application"
    }
  ],
  "refs": [
    [
      "SOA · Determinants of Interest Rates (educational background)",
      "https://www.soa.org/globalassets/assets/Files/Edu/2016/edu-2016-fm-26-17-determinants-interest-rates.pdf"
    ],
    [
      "Charles Schwab · Fixed Income FAQs (market mechanics background)",
      "https://www.schwab.com/fixed-income/faqs"
    ]
  ]
};
const b=window.CFA_TEXTBOOK,ch=b.chapters['fixed-income'][D.unit];ch.sections.push(...D.sections);(ch.workedExamples??=[]).push(...D.cases);(ch.practice??=[]).push(...D.questions);const keys=D.refs.map((r,i)=>{const k='fi98-'+i;b.sources[k]=r;return k;});ch.refs=[...new Set([...(ch.refs||[]),...keys])];window.CFA_FI_EXECUTION_UPDATE={data:D};})();
