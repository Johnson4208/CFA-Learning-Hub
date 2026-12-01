/* Original USD reconciliation games, not promised investment P&L. */
(function(){const bank=window.CFA_DECISION_EXTRA??={};bank["fixed-income"]??={};Object.assign(bank["fixed-income"],{
  "fi-instrument-features": [
    {
      "item": {
        "title": "Coupon không giảm theo clean quote|Coupon does not fall with the clean quote",
        "context": "Face 1 triệu USD, annual coupon 6% quarterly, clean quote 98 ngay sau coupon, AI 0, no fees. Delta là âm độ lớn lỗi tiền coupon mỗi quý.|Face $1 million, annual 6% quarterly coupon, clean quote 98 just after coupon, AI 0, no fees. Delta is negative absolute quarterly-coupon cash error.",
        "task": "Coupon một quý?|One quarter’s coupon?",
        "guidance": "Coupon 15.000; clean purchase 980.000 không thay face basis.|Coupon 15,000; clean purchase 980,000 does not change the face basis."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "15.000 USD|$15,000",
            "delta": 0,
            "reason": "1 triệu×6%/4.|1 million×6%/4.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "14.700 USD vì mua giá 98|$14,700 because purchase quote is 98",
            "delta": -300,
            "reason": "Nhầm price paid làm coupon base.|Confuses paid price with coupon base.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "60.000 USD|$60,000",
            "delta": -45000,
            "reason": "Dùng annual coupon cho một quý.|Uses annual coupon for one quarter.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-cash-flows-types": [
    {
      "item": {
        "title": "Reset kế tiếp trong ngân sách|The next reset in a budget",
        "context": "Face 1 triệu USD, reset-in-advance reference mới 4%, margin 1%, 90/360, không cap/floor. Delta là âm độ lớn lỗi coupon mới.|Face $1 million, new reset-in-advance reference 4%, margin 1%, 90/360, no cap/floor. Delta is negative absolute new-coupon error.",
        "task": "Cash coupon kỳ mới?|New-period coupon cash?",
        "guidance": "All-in annual 5%, accrual 1/4 → 12.500.|All-in annual 5%, one-quarter accrual → 12,500."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "12.500 USD|$12,500",
            "delta": 0,
            "reason": "Face×5%×90/360.|Face×5%×90/360.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "10.000 USD|$10,000",
            "delta": -2500,
            "reason": "Bỏ margin 1%.|Omits the 1% margin.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "50.000 USD|$50,000",
            "delta": -37500,
            "reason": "Bỏ accrual fraction.|Omits accrual fraction.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-issuance-trading": [
    {
      "item": {
        "title": "Đừng đổi quote spread thành yield spread|Do not turn a quote spread into a yield spread",
        "context": "Face 2 triệu USD, executable bid/ask 99,8/100,2, AI 0, no fees, quotes không đổi khi mua rồi bán ngay. Delta là âm độ lớn lỗi round-trip spread cash.|Face $2 million, executable bid/ask 99.8/100.2, AI 0, no fees, unchanged quotes for immediate purchase/resale. Delta is negative absolute round-trip cash-spread error.",
        "task": "Round-trip spread cost?|Round-trip spread cost?",
        "guidance": "Mua 2.004.000, bán 1.996.000, cost 8.000.|Buy for 2,004,000, sell for 1,996,000, cost 8,000."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "8.000 USD|$8,000",
            "delta": 0,
            "reason": "0,4/100×2 triệu.|0.4/100×2 million.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "4.000 USD|$4,000",
            "delta": -4000,
            "reason": "Chỉ one-way so mid.|Only one-way versus mid.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "800 USD|$800",
            "delta": -7200,
            "reason": "Sai scale quote per100.|Wrong per100 quote scale.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-corporate-markets": [
    {
      "item": {
        "title": "Cash repayment khác collateral top-up|Cash repayment differs from collateral top-up",
        "context": "Repo loan 98.000 USD, collateral MV mới 96.000, haircut target 2% trên V, bỏ interest trong margin test; không thêm collateral. Delta là âm độ lớn lỗi cash repayment.|Repo loan $98,000, new collateral MV 96,000, target haircut 2% on V, omit interest in this margin test; no added collateral. Delta is negative absolute cash-repayment error.",
        "task": "Repay cash để giữ target haircut?|Cash repayment to restore target haircut?",
        "guidance": "Allowed loan 94.080; repay 3.920. Collateral top-up 4.000 là remedy khác.|Allowed loan 94,080; repay 3,920. Collateral top-up 4,000 is a different remedy."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "3.920 USD|$3,920",
            "delta": 0,
            "reason": "98.000−96.000×98%.|98,000−96,000×98%.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "4.000 USD|$4,000",
            "delta": -80,
            "reason": "Nhầm asset top-up với cash repayment.|Confuses asset top-up and cash repayment.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "2.000 USD|$2,000",
            "delta": -1920,
            "reason": "Không duy trì haircut 2%.|Does not restore the 2% haircut.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-government-markets": [
    {
      "item": {
        "title": "Gross issue và debt tăng ròng|Gross issuance and net debt growth",
        "context": "Cash budget USD: spend 100.000 gồm interest, revenue 90.000, principal maturity 20.000, cash buffer không đổi; par issue, không other flows. Delta là âm độ lớn lỗi gross issue.|USD cash budget: spending 100,000 includes interest, revenue 90,000, principal maturity 20,000, cash buffer unchanged; par issuance, no other flows. Delta is negative absolute gross-issuance error.",
        "task": "Gross issue cần bao nhiêu?|Required gross issuance?",
        "guidance": "Deficit 10.000 cộng refinance 20.000 cho 30.000; debt tăng ròng 10.000.|Deficit 10,000 plus refinancing 20,000 gives 30,000; net debt rises 10,000."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "30.000 USD|$30,000",
            "delta": 0,
            "reason": "Tài trợ cả deficit và principal maturity.|Fund the deficit and maturing principal.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "10.000 USD|$10,000",
            "delta": -20000,
            "reason": "Bỏ refinancing.|Omits refinancing.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "20.000 USD|$20,000",
            "delta": -10000,
            "reason": "Bỏ deficit.|Omits the deficit.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-prices-yields": [
    {
      "item": {
        "title": "Invoice có AI nhưng không đếm hai lần|Invoice includes AI only once",
        "context": "Face position 1 triệu USD, regular cum-coupon; full quote chính xác 97,63827790068 per100, AI 1 per100, không fees. Delta là âm độ lớn lỗi invoice.|Face position $1 million, regular cum-coupon; full quote exactly 97.63827790068 per100, AI 1 per100, no fees. Delta is negative absolute invoice error.",
        "task": "Invoice gần nhất?|Closest invoice?",
        "guidance": "Full đã gồm AI; cash khoảng 976.382,779.|Full already includes AI; cash about 976,382.779."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "976.382,779 USD|$976,382.779",
            "delta": 0,
            "reason": "Full per100 nhân face/100.|Full per100 times face/100.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "966.382,779 USD|$966,382.779",
            "delta": -10000,
            "reason": "Trả chỉ clean, thiếu AI.|Pays only clean, omitting AI.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "986.382,779 USD|$986,382.779",
            "delta": -10000,
            "reason": "Cộng AI hai lần.|Adds AI twice.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ],
  "fi-fixed-rate-yields-spreads": [
    {
      "item": {
        "title": "Nominal và effective không cùng nhãn|Nominal and effective are different labels",
        "context": "Mô hình accumulation 100.000 USD ở nominal annual 6% semiannual trong đúng một năm, được reinvest theo rate này, không taxes/fees/default. Delta là âm độ lớn lỗi earnings mô hình.|Accumulate $100,000 at nominal annual 6% semiannual for exactly one year, reinvest at that rate, no taxes/fees/default. Delta is negative absolute modeled-earnings error.",
        "task": "Interest/growth sau một năm?|One-year interest/growth?",
        "guidance": "100.000×(1,03²−1)=6.090. Đây là mô hình giả định, không lời hứa return.|100,000×(1.03²−1)=6,090. This is a stipulated model, not a return promise."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "6.090 USD|$6,090",
            "delta": 0,
            "reason": "EAR 6,09%.|EAR 6.09%.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "6.000 USD|$6,000",
            "delta": -90,
            "reason": "Bỏ compounding.|Omits compounding.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          },
          {
            "title": "3.000 USD|$3,000",
            "delta": -3090,
            "reason": "Chỉ một half-year.|Only one half-year.",
            "assumption": "Sai lệch so đáp án của mô hình; không phải tiền thị trường mất hay kiếm.|Error against the modeled answer; not market money lost or earned.",
            "metric": "Âm độ lớn lỗi đối chiếu (USD)|Negative absolute reconciliation error (USD)"
          }
        ]
      }
    }
  ]
});})();
