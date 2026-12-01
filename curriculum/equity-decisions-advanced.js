/* Original USD simulations. Effects are labeled model errors or planning differences, not investment profit. */
(function(){const bank=window.CFA_DECISION_EXTRA??={};bank.equity??={};Object.assign(bank.equity,{
  "relative-equity-valuation": [
    {
      "item": {
        "title": "Từ peer multiple về đúng quyền|Bridge a peer multiple to the right claim",
        "context": "EBITDA 20 USD, EV multiple 9. Nợ 50, ưu đãi 5, NCI 3, tiền dư ngoài hoạt động 10, 12 cổ phần. Không quyền khác. File hiển thị âm độ lớn sai lệch tổng common value; đúng bằng 0, không là lãi/lỗ đầu tư.|EBITDA $20, EV multiple 9. Debt 50, preferred 5, NCI 3, surplus nonoperating cash 10, 12 shares, no other claims. The file displays negative absolute common-value error; correct is zero, not investment P&L.",
        "task": "Giá trị chỉ báo mỗi cổ phần?|Indicated value per share?",
        "guidance": "EV 180; common 132; mỗi cổ phần 11. Multiple không bỏ nhu cầu bridge.|EV 180; common 132; per-share 11. A multiple does not remove the bridge."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "11 USD|$11",
            "delta": 0,
            "reason": "(180−50−5−3+10)/12=11.|(180−50−5−3+10)/12=11.",
            "assumption": "Đối chiếu đúng nên sai lệch bằng 0.|Correct reconciliation has zero error.",
            "metric": "Âm độ lớn lỗi giá trị phổ thông|Negative absolute common-value error"
          },
          {
            "title": "15 USD|$15",
            "delta": -48,
            "reason": "Đã chia EV cho cổ phần mà bỏ quyền khác.|Divides EV by shares without allocating other claims.",
            "assumption": "15×12−132=48 báo cao trong mô hình.|15×12−132=48 model overstatement.",
            "metric": "Âm độ lớn lỗi giá trị phổ thông|Negative absolute common-value error"
          },
          {
            "title": "12 USD|$12",
            "delta": -12,
            "reason": "Giá này cho common 144 thay vì 132.|This implies common 144 rather than 132.",
            "assumption": "12×12−132=12 sai lệch, không phải lỗ thị trường.|12×12−132=12 error, not market loss.",
            "metric": "Âm độ lớn lỗi giá trị phổ thông|Negative absolute common-value error"
          }
        ]
      }
    }
  ],
  "equity-financial-forecasting": [
    {
      "item": {
        "title": "Lợi nhuận và khoản chi tùy ý|Income and discretionary spending",
        "context": "Cash đầu 20 USD; CFO 68,25, capex 50, vay ròng 10, cổ tức bắt buộc theo case 10; không dòng khác. Cần giữ dự phòng cuối kỳ ít nhất 30. Bản nháp định chi thêm 28,25 sau các dòng trên.|Opening cash $20; CFO 68.25, capex 50, net borrowing 10, case-required dividends 10; no other flows. Closing reserve must be at least 30. A draft plans additional discretionary spending 28.25.",
        "task": "Mức chi thêm tối đa trong ràng buộc này?|Maximum additional spending under this constraint?",
        "guidance": "Trước chi tùy ý cash cuối 38,25. Chỉ chi 8,25 để còn 30. Giảm kế hoạch 20 tránh thiếu dự phòng, không tạo lợi nhuận.|Before discretionary spending closing cash is 38.25. Spend at most 8.25 to retain 30. Reducing the plan by 20 avoids a reserve shortfall, not creates profit."
      },
      "decision": {
        "correct": 1,
        "options": [
          {
            "title": "Chi 28,25 USD vì đó là FCFE|Spend $28.25 because it is FCFE",
            "delta": -20,
            "reason": "FCFE không thay ràng buộc tiền dự phòng.|FCFE does not replace the reserve constraint.",
            "assumption": "Cash còn 10, thiếu 20 so dự phòng 30.|Cash becomes 10, a 20 reserve shortfall.",
            "metric": "Dự phòng thiếu|Reserve shortfall"
          },
          {
            "title": "Giới hạn 8,25 USD|Limit to $8.25",
            "delta": 20,
            "reason": "38,25−8,25=30.|38.25−8.25=30.",
            "assumption": "Delta là thiếu dự phòng 20 tránh được so bản nháp, không phải tiền kiếm thêm.|Delta is the 20 reserve gap avoided against the draft, not earned cash.",
            "metric": "Thiếu dự phòng tránh được|Reserve shortfall avoided"
          },
          {
            "title": "Chi 18,25 USD là toàn bộ cash tăng|Spend $18.25, all cash growth",
            "delta": -10,
            "reason": "Cash cuối còn 20, thấp hơn dự phòng.|Closing cash 20 is below the reserve.",
            "assumption": "Dự phòng 30 trừ cash 20 cho thiếu 10.|Reserve 30 less cash 20 gives shortfall 10.",
            "metric": "Dự phòng thiếu|Reserve shortfall"
          }
        ]
      }
    }
  ],
  "equity-industry-analysis": [
    {
      "item": {
        "title": "Supplier power và capex tuân thủ|Supplier power and compliance capex",
        "context": "Input cost 400 USD tăng 10%; giá bán thu hồi 25% chi phí tăng, lượng không đổi. Capex tuân thủ 20 chi ngay, chưa DA trong kỳ. Không thuế hoặc dòng khác. Delta hiển thị âm độ lớn lỗi ước cash, đúng bằng 0.|Input cost $400 rises 10%; selling prices recover 25% of the increase at fixed units. Compliance capex 20 is paid now with no period depreciation. No taxes or other flows. Delta displays negative absolute cash-estimate error; correct is zero.",
        "task": "Tổng thay đổi cash trước thuế so cơ sở?|Total pretax cash change against baseline?",
        "guidance": "Chi input thêm 40, thu hồi 10, capex 20: cash giảm 50. EBIT giảm 30; capex chưa là EBIT expense trong case.|Extra input 40, recovery 10, capex 20: cash falls 50. EBIT falls 30; capex is not yet EBIT expense in the case."
      },
      "decision": {
        "correct": 2,
        "options": [
          {
            "title": "Cash giảm 30 USD|Cash falls $30",
            "delta": -20,
            "reason": "Bỏ dòng đầu tư 20.|Omits investment cash 20.",
            "assumption": "Sai lệch cash estimate 20, không phải lỗ thị trường.|Cash-estimate error 20, not market loss.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          },
          {
            "title": "Cash giảm 70 USD|Cash falls $70",
            "delta": -20,
            "reason": "Đếm thêm một khoản 20 không có trong case.|Counts an extra 20 not present in the case.",
            "assumption": "Sai lệch dự báo 20.|Forecast error 20.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          },
          {
            "title": "Cash giảm 50 USD; EBIT giảm 30|Cash falls $50; EBIT falls 30",
            "delta": 0,
            "reason": "Tách chi phí hoạt động và đầu tư.|Separates operating expense from investment.",
            "assumption": "Sai lệch đối chiếu bằng 0; cash thực trong mô hình vẫn giảm 50.|Reconciliation error 0; actual modeled cash still falls 50.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          }
        ]
      }
    }
  ],
  "equity-company-analysis": [
    {
      "item": {
        "title": "CCC không đổi có giữ cash không?|Does unchanged CCC preserve cash?",
        "context": "Sales 7.300 USD/năm, COGS 3.650, cơ sở 365; driver khác không đổi và không mùa vụ. DIO giảm 5 ngày, DSO tăng 5, DPO không đổi. Delta là âm độ lớn lỗi cash, không phải return.|Annual sales $7,300, COGS 3,650, 365 basis; other drivers fixed, no seasonality. DIO falls 5 days, DSO rises 5, DPO unchanged. Delta is negative absolute cash error, not return.",
        "task": "Ảnh hưởng cash từ hai cấu phần?|Cash effect from these components?",
        "guidance": "Tồn kho giải phóng 50, AR hút 100, cash ròng giảm 50 dù CCC không đổi.|Inventory releases 50, AR absorbs 100, net cash falls 50 despite unchanged CCC."
      },
      "decision": {
        "correct": 0,
        "options": [
          {
            "title": "Cash giảm 50 USD|Cash falls $50",
            "delta": 0,
            "reason": "Hai số ngày dùng mẫu số tiền khác nhau.|The day measures have different cash denominators.",
            "assumption": "Sai lệch bằng 0; đây không là lợi nhuận 0 của doanh nghiệp.|Error 0; this is not a zero company-profit claim.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          },
          {
            "title": "Cash không đổi vì CCC không đổi|Cash unchanged because CCC is unchanged",
            "delta": -50,
            "reason": "Nhầm tổng ngày với tổng tiền.|Confuses days with cash.",
            "assumption": "Báo cao cash 50 so đối chiếu.|Overstates cash 50 against reconciliation.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          },
          {
            "title": "Cash tăng 50 USD|Cash rises $50",
            "delta": -100,
            "reason": "Đảo chiều tác động ròng.|Reverses the net effect.",
            "assumption": "Ước +50 thay −50 tạo sai lệch 100.|Estimating+50 instead of−50 creates error 100.",
            "metric": "Âm độ lớn lỗi cash|Negative absolute cash error"
          }
        ]
      }
    }
  ],
  "equity-research-reports": [
    {
      "item": {
        "title": "Cập nhật một định giá đã cũ|Update an outdated valuation",
        "context": "Bản cũ common value 1.070 USD. Forecast mới FCFF1 70,8, WACC 11%, g 2%, nợ thị trường 200, tiền dư 20, không quyền khác. Giả định stable-growth hợp lệ trong game. Cần sửa báo cáo, không giao dịch thật.|Old common value $1,070. New forecast FCFF1 70.8, WACC 11%, g 2%, market debt 200, surplus cash 20, no other claims. Assume valid stable growth for the game. Update a report, not a real trade.",
        "task": "Bạn trình common value nào?|Which common value should be reported?",
        "guidance": "EV≈786,67, common≈606,67. Sửa báo cáo tránh giữ ước tính cao khoảng 463,33; đây là sai lệch mô hình, không khoản lỗ chắc nhận.|EV≈786.67, common≈606.67. Updating avoids retaining about 463.33 of model overstatement, not a certain investment loss."
      },
      "decision": {
        "correct": 1,
        "options": [
          {
            "title": "Giữ 1.070 USD vì đã phát hành|Keep $1,070 because it was published",
            "delta": -463.3333333333,
            "reason": "Bảo vệ target cũ thay vì cập nhật giả định.|Defends the old target instead of updating assumptions.",
            "assumption": "1.070−606,6667≈463,3333 báo cao.|1,070−606.6667≈463.3333 overstatement.",
            "metric": "Sai lệch báo cao|Overstatement"
          },
          {
            "title": "Cập nhật khoảng 606,67 USD|Update to about $606.67",
            "delta": 463.3333333333,
            "reason": "70,8/9%−200+20.|70.8/9%−200+20.",
            "assumption": "Delta là overstatement tránh được, không lãi đầu tư.|Delta is avoided overstatement, not investment profit.",
            "metric": "Sai lệch báo cao tránh được|Overstatement avoided"
          },
          {
            "title": "Dùng 786,67 USD làm common|Use $786.67 as common",
            "delta": -180,
            "reason": "Dùng EV thay common value.|Uses EV instead of common value.",
            "assumption": "Nợ ròng 180 chưa trừ.|Net debt 180 remains undeducted.",
            "metric": "Sai lệch báo cao|Overstatement"
          }
        ]
      }
    }
  ],
  "equity-capm-factor-models": [
    {
      "item": {
        "title": "Beta hay tương quan trong ke?|Beta or correlation in equity cost?",
        "context": "ρ 0,6; stock σ 30%, market σ 15% cùng mẫu. rf 4%, market premium 5% cùng năm/tiền tệ. Cổ tức kỳ tới 10 USD cố định vô hạn, không tài sản hoặc quyền khác, giả định DDM hợp lệ. Delta âm độ lớn lỗi value, đúng 0.|ρ 0.6; stock σ 30%, market σ 15% on one sample. rf 4%, market premium 5% same year/currency. Next dividend $10 stays fixed forever, no other assets/claims, valid assumed DDM. Delta is negative absolute value error; correct 0.",
        "task": "Giá trị DDM nào dùng đúng CAPM?|Which DDM value uses CAPM correctly?",
        "guidance": "Beta 1,2; ke 10%; value 100. Dùng rho làm beta cho ke 7% và value≈142,86 là nhầm. Dùng tổng market return 9% thay premium 5% cho ke 14,8% và value≈67,57 cũng sai.|Beta 1.2, ke 10%, value 100. Using rho as beta gives ke 7% and value≈142.86. Using market total 9% instead of premium 5% gives ke 14.8%, value≈67.57; both are errors."
      },
      "decision": {
        "correct": 2,
        "options": [
          {
            "title": "Khoảng 142,86 USD|About $142.86",
            "delta": -42.8571428571,
            "reason": "Đã dùng correlation 0,6 thay beta 1,2.|Uses correlation 0.6 rather than beta 1.2.",
            "assumption": "10/7%−100≈42,8571 lỗi value.|10/7%−100≈42.8571 value error.",
            "metric": "Âm độ lớn lỗi DDM|Negative absolute DDM error"
          },
          {
            "title": "Khoảng 67,57 USD|About $67.57",
            "delta": -32.4324324324,
            "reason": "Nhầm market total return và premium.|Confuses market total return with premium.",
            "assumption": "100−10/14,8%≈32,4324 lỗi value.|100−10/14.8%≈32.4324 value error.",
            "metric": "Âm độ lớn lỗi DDM|Negative absolute DDM error"
          },
          {
            "title": "100 USD|$100",
            "delta": 0,
            "reason": "4%+1,2×5%=10%;10/10%=100.|4%+1.2×5%=10%;10/10%=100.",
            "assumption": "Sai lệch value bằng 0, không phải return chắc nhận.|Value error 0, not a guaranteed return.",
            "metric": "Âm độ lớn lỗi DDM|Negative absolute DDM error"
          }
        ]
      }
    }
  ]
});})();
