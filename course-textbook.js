/* Original bilingual teaching notes. Examples use hypothetical businesses and stated assumptions. */
(function(){
  'use strict';
  const B=(title,vi,en)=>({title,text:vi+'|'+en});
  const W=(facts,answer)=>({facts,answer});
  const chapters={};
  const add=(course,id,sections,worked,question,answer,extra={})=>{(chapters[course]??={})[id]={sections,worked,question,answer,...extra}};
  const sources={
    business:['CFA Institute · Business Models','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/business-models'],
    ownership:['CFA Institute · Organizational Forms and Ownership','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/organizational-forms-corporate-issuer-features-and-ownership'],
    governance:['OECD · Principles of Corporate Governance','https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html'],
    accounting:['IFRS Foundation · Issued Standards','https://www.ifrs.org/issued-standards/list-of-standards/'],
    analysis:['CFA Institute · Financial Statement Analysis','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-financial-statement-analysis'],
    curriculum:['CFA Institute · Curriculum','https://www.cfainstitute.org/programs/cfa-program/curriculum'],
    ethics:['CFA Institute · Code and Standards','https://www.cfainstitute.org/standards/professionals/code-ethics-standards'],
    performance:['CFA Institute · Performance Evaluation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-performance-evaluation']
  };
  add('business-foundations','business-model',[
    B('Doanh nghiệp thực sự là gì?|What is a business?',
      'Doanh nghiệp là một hệ thống phối hợp con người, tài sản, hợp đồng và vốn để giải quyết nhu cầu của khách hàng. Ví dụ quán cà phê cần khách muốn mua đồ uống, nhân viên pha chế, mặt bằng, máy móc, nhà cung cấp, giấy phép và tiền vận hành. Tên thương hiệu chỉ là một phần của hệ thống. Sản phẩm tốt chưa đủ nếu không có khả năng giao hàng, thu tiền và thanh toán nghĩa vụ.',
      'A business coordinates people, assets, contracts and capital to meet customer needs. A café needs paying customers, staff, premises, machines, suppliers, permissions and operating cash. Its brand is only one part of this system. A good product is insufficient without delivery, collection and the ability to meet obligations.'),
    B('Sáu bộ phận cấu thành|Six building blocks',
      'Thứ nhất là khách hàng và giá trị cung cấp. Thứ hai là hoạt động: mua nguyên liệu, sản xuất, bán và phục vụ. Thứ ba là nguồn lực: con người, tài sản hữu hình, phần mềm và dữ liệu. Thứ tư là tổ chức và quyền quyết định. Thứ năm là nguồn tài trợ: vốn chủ và nợ. Thứ sáu là pháp nhân và hợp đồng quy định tài sản thuộc ai, ai được ký và ai chịu nghĩa vụ. Sáu bộ phận phải khớp nhau: bán chịu quá nhanh có thể làm hết tiền dù hoạt động có lãi.',
      'First are customers and the value offered. Second are activities: procurement, production, selling and service. Third are resources: people, physical assets, software and data. Fourth are organization and decision rights. Fifth is funding through equity and debt. Sixth are legal entities and contracts defining ownership, authority and obligations. These parts must fit: rapid credit sales can exhaust cash even when operations are profitable.'),
    B('Equity, share và shareholder|Equity, shares and shareholders',
      'Equity là quyền lợi còn lại của chủ sở hữu sau nợ phải trả. Share là một đơn vị quyền sở hữu trong công ty có vốn chia thành cổ phần; shareholder là cá nhân hoặc tổ chức giữ cổ phần đó. Công ty có thể sở hữu nhà xưởng; cổ đông sở hữu cổ phần công ty, không trực tiếp sở hữu từng chiếc máy. Vốn góp ban đầu là một thành phần của equity. Chủ sở hữu có thể góp tiền hoặc góp tài sản đổi cổ phần; doanh nghiệp cũng có thể chuyển nợ thành cổ phần theo thỏa thuận với chủ nợ. Trong hệ thống có mệnh giá, vốn cổ phần và thặng dư vốn cổ phần là các cấu phần thường gặp của vốn góp. Lợi nhuận giữ lại, lỗ lũy kế và một số khoản điều chỉnh khác cũng làm equity thay đổi; mua lại cổ phần thường làm giảm equity.',
      'Equity is the owners’ residual interest after liabilities. A share is a unit of ownership in a share company; a shareholder is the person or institution holding it. The company may own a factory; shareholders own shares in the company rather than individual machines. Contributed capital is one component of equity. Owners may contribute cash or fixed assets in exchange for stock; a company may also negotiate a debt-to-equity swap with creditors. In par-value systems, share capital and share premium are common components of contributed capital. Retained earnings, accumulated losses and other adjustments also change equity; a share repurchase generally reduces equity.'),
    B("IPO · Phát hành lần đầu|IPO · Initial public offering",
      "IPO đưa cổ phiếu ra công chúng lần đầu; có thể gồm cổ phiếu mới và cổ phiếu hiện hữu. Chỉ phần phát hành mới đem vốn về công ty. Bảo lãnh phát hành hỗ trợ định giá, phân phối và thực hiện giao dịch.",
      "An IPO offers shares to the public for the first time and may include new and existing shares. Only newly issued shares raise issuer capital. Underwriters assist pricing, distribution and execution."),
    B("Direct Listing · Niêm yết trực tiếp|Direct listing",
      "Niêm yết trực tiếp cho phép cổ phiếu giao dịch công khai mà không nhất thiết có đợt chào bán bảo lãnh truyền thống. Niêm yết chỉ cổ phiếu hiện hữu không làm tăng vốn góp; một số thị trường cho phép phát hành mới cùng lúc.",
      "A direct listing admits shares to public trading without necessarily using a traditional underwritten offering. A secondary-only listing raises no contributed capital; some markets permit simultaneous primary issuance."),
    B("Primary và secondary shares|Primary and secondary shares",
      "Phát hành 1 triệu cổ phiếu mới giá 10 USD, mệnh giá 1 USD: tiền tăng 10 triệu, vốn cổ phần tăng 1 triệu, APIC tăng 9 triệu trước chi phí. Nếu nhà sáng lập bán 1 triệu cổ phiếu hiện hữu, tiền thuộc về người bán, không phải công ty. Không ghi nhận doanh thu từ phát hành cổ phiếu.",
      "Issuing one million new shares at $10 with $1 par increases cash by $10m, share capital by $1m and APIC by $9m before costs. If a founder sells one million existing shares, proceeds go to the seller, not the issuer. Share issuance is not revenue."),
    B("Follow-on, rights offering và private placement|Follow-on, rights offering and private placement",
      "Follow-on offering diễn ra sau IPO, có thể gồm cổ phiếu mới hoặc hiện hữu. Rights offering trao quyền mua cho cổ đông hiện hữu theo điều khoản. Private placement chào bán cho nhóm nhà đầu tư chọn lọc theo quy định. ATM bán cổ phiếu mới dần theo giá thị trường qua đại lý.",
      "A follow-on offering occurs after an IPO and may include new or existing shares. A rights offering grants existing holders subscription rights under stated terms. A private placement targets selected investors under applicable rules. An at-the-market offering sells new shares gradually through an agent at prevailing market prices."),
    B("Dilution và cap table|Dilution and capitalization table",
      "Cổ đông có 20 trong 100 cổ phiếu sở hữu 20%. Nếu công ty phát hành thêm 25 cổ phiếu cho người khác, tỷ lệ giảm còn 16%. Pha loãng tỷ lệ không nhất thiết làm giảm giá trị khoản đầu tư nếu vốn mới tạo đủ giá trị. Cap table ghi số lượng, loại cổ phần và tỷ lệ sở hữu.",
      "A holder of 20 out of 100 shares owns 20%. If 25 new shares go to others, ownership falls to 16%. Percentage dilution need not destroy investment value if new capital creates sufficient value. A cap table records share counts, classes and ownership percentages."),
    B("SPAC · Công ty mua lại mục đích đặc biệt|SPAC · Special purpose acquisition company",
      "SPAC huy động tiền trước để tìm doanh nghiệp mục tiêu. Sáp nhập có thể đưa mục tiêu ra thị trường đại chúng; vốn thực nhận phụ thuộc tiền còn lại sau hoàn vốn cho cổ đông, tài trợ bổ sung và chi phí. Cần xem quyền mua và cổ phần nhà tài trợ gây pha loãng.",
      "A SPAC raises funds before seeking a target. A merger may take the target public; net funding depends on cash remaining after redemptions, additional financing and costs. Sponsor shares and warrants may dilute ownership."),
    B('Book equity khác market equity|Book equity versus market equity',
      'Book equity lấy từ số liệu tài sản trừ nợ trên bảng cân đối; market equity của công ty niêm yết thường là giá cổ phiếu nhân số cổ phần đang lưu hành. Hai con số khác nhau vì thị trường định giá khả năng tạo tiền tương lai, thương hiệu và rủi ro, còn kế toán tuân theo cơ sở ghi nhận và đo lường cụ thể. Công ty có book equity 500 triệu vẫn có thể được thị trường định giá 2 tỷ hoặc 200 triệu. Vốn điều lệ cũng không phải giá trị thị trường.',
      'Book equity is balance-sheet assets less liabilities. Market equity of a listed company is normally share price times shares outstanding. They differ because markets price future cash, intangible advantages and risk, while accounting follows specific recognition and measurement rules. A firm with book equity of 500 million might trade at 2 billion or 200 million. Registered capital is not market value either.'),
    B('Shareholder, stakeholder và creditor|Shareholder, stakeholder and creditor',
      'Shareholder hưởng phần còn lại và thường có quyền biểu quyết theo loại cổ phần. Creditor là chủ nợ có quyền nhận khoản thanh toán theo hợp đồng, không mặc nhiên có quyền sở hữu. Stakeholder rộng hơn: cổ đông, người lao động, khách hàng, nhà cung cấp, chủ nợ và cộng đồng chịu ảnh hưởng. Một ngân hàng cho quán vay tiền là creditor và stakeholder nhưng chỉ trở thành shareholder nếu thực sự nhận cổ phần.',
      'Shareholders hold residual claims and often voting rights according to share class. Creditors have contractual payment claims, not automatic ownership. Stakeholders include owners, employees, customers, suppliers, lenders and affected communities. A bank lending to a café is a creditor and stakeholder; it becomes a shareholder only if it actually acquires shares.'),
    B("Trách nhiệm của chủ sở hữu|Owner liability and ownership rights","Công ty cổ phần và công ty trách nhiệm hữu hạn thường bảo vệ chủ theo cơ chế trách nhiệm hữu hạn, khác với kinh doanh cá thể thường chịu trách nhiệm vô hạn. Một cổ đông có thể mất hết vốn nhưng không tự chịu nợ công ty ngoài ngoại lệ như bảo lãnh cá nhân. Cổ phần phổ thông thường hưởng phần còn lại; cổ phần ưu đãi có quyền ưu tiên theo điều khoản. Cổ tức là phân phối, không phải lương hay chi phí vận hành. Hội đồng quản trị giám sát, còn điều hành thực thi. Xem luật áp dụng để xác định quyền và trách nhiệm.","A corporation or limited liability company commonly shields owners through limited liability, unlike a sole proprietorship with typical unlimited liability. A shareholder can lose the entire investment but does not automatically bear company debts beyond exceptions such as a personal guarantee. Common stock generally receives residual claims; preferred stock has contractual preferences. A dividend is a distribution, not salary or operating expense. The board of directors oversees while management executes. Applicable law determines the exact rights and obligations."),
    B('Ba cách phân loại không được trộn|Three separate classifications',
      'Pháp lý trả lời doanh nghiệp tồn tại dưới hình thức nào và ai chịu trách nhiệm. Mô hình kinh doanh trả lời doanh nghiệp phục vụ ai và kiếm tiền thế nào. Cơ cấu tổ chức trả lời ai làm việc gì và báo cáo cho ai. Một công ty cổ phần có thể dùng mô hình thuê bao và tổ chức theo chức năng; một công ty trách nhiệm hữu hạn cũng có thể làm tương tự. B2B và B2C mô tả loại khách hàng, không tự nói cách ghi nhận doanh thu hay hình thức pháp lý.',
      'Legal form identifies the entity and liability. The business model explains whom it serves and how it earns money. Organizational structure assigns work and reporting lines. A corporation may use subscriptions and a functional organization; a limited-liability entity may do the same. B2B and B2C describe customer types, not revenue recognition or legal form.'),
    B('Từ sở hữu đến vận hành|From ownership to operations',
      'Trong công ty điển hình, cổ đông bầu hội đồng; hội đồng giám sát và bổ nhiệm điều hành theo luật và điều lệ; CEO tổ chức hoạt động. CFO quản lý tài chính và nguồn vốn; COO điều phối vận hành; bộ phận kinh doanh tìm khách; nhân sự tuyển và phát triển người; kế toán ghi nhận giao dịch. Chức danh không tự xác định quyền ký. Ở doanh nghiệp nhỏ một người có thể giữ nhiều vai trò, nhưng vẫn phải phân biệt người đó đang hành động với tư cách nào.',
      'In a typical corporation, shareholders elect a board; the board oversees and appoints executives under governing rules; the CEO organizes operations. The CFO manages finance and funding, the COO operations, sales acquires customers, HR develops staff and accounting records transactions. A job title does not alone establish signing authority. One person may fill several roles in a small firm, but the capacities remain distinct.')
  ],W('Bạn góp 600 triệu, bạn đồng hành góp 400 triệu; công ty vay ngân hàng 500 triệu. Giả sử có 100.000 cổ phần phổ thông cùng quyền, phân bổ theo vốn góp.|You contribute 600 million and a partner 400 million; the company borrows 500 million. Assume 100,000 equal ordinary shares allocated by contributed capital.',
    'Ban đầu tài sản tiền là 1,5 tỷ, nợ 500 triệu và book equity 1 tỷ. Bạn có 60.000 cổ phần, tương ứng 60%; bạn đồng hành 40%. Ngân hàng là chủ nợ, không có 33,3% sở hữu chỉ vì tài trợ một phần ba tài sản. Nếu công ty mua máy 800 triệu bằng tiền, tổng tài sản và equity chưa đổi: tiền giảm và máy tăng cùng 800 triệu.|Initially cash assets are 1.5 billion, debt 500 million and book equity 1 billion. You hold 60,000 shares, or 60%; the partner holds 40%. The bank is a creditor, not a 33.3% owner because it funds one-third of assets. Buying an 800 million machine for cash initially changes asset composition, not total assets or equity.'),
    'Công ty có 1 tỷ tiền nhưng equity chỉ 300 triệu. Hai số này có mâu thuẫn không? Hãy giải thích cho người mới mở công ty.|A company has 1 billion cash but only 300 million equity. Is that contradictory? Explain to a new founder.',
    'Không. Tiền là một loại tài sản; equity là tài sản trừ toàn bộ nợ. Công ty có thể vay 700 triệu và được chủ góp 300 triệu rồi giữ nguyên 1 tỷ tiền mặt. Cần biết các tài sản và nghĩa vụ còn lại trước khi kết luận.|No. Cash is an asset; equity is total assets less liabilities. A company could borrow 700 million, receive 300 million from owners and retain 1 billion cash. Other assets and obligations must also be considered.',
    {title:'Doanh nghiệp, cấu trúc và quyền sở hữu|Business anatomy, structure and ownership',refs:['ownership','business'],table:{headers:['Khái niệm|Concept','Bạn cần hiểu|Meaning'],rows:[['Tài sản|Assets','Nguồn lực doanh nghiệp kiểm soát; gồm cả tài sản ngoài tiền.|Controlled resources, including noncash assets.'],['Nợ phải trả|Liabilities','Nghĩa vụ hiện tại; không đồng nghĩa toàn bộ là nợ ngân hàng.|Present obligations; not all liabilities are bank loans.'],['Equity','Quyền lợi còn lại; có thể âm, không phải tiền mặt.|Residual interest; can be negative and is not cash.'],['Cổ phần|Share','Đơn vị sở hữu với quyền tùy theo loại cổ phần.|Ownership unit with class-specific rights.'],['Cổ đông|Shareholder','Người hoặc tổ chức sở hữu cổ phần.|Person or institution owning shares.'],['Điều hành|Management','Người được giao tổ chức hoạt động; không mặc nhiên là chủ.|People entrusted with operations; not automatically owners.']]}});

  add('business-foundations','unit-economics',[
    B('Nhà sản xuất và thương mại|Manufacturing and merchandising','Nhà sản xuất biến đầu vào thành hàng hóa: mua máy, nguyên liệu, tổ chức sản xuất rồi bán. Lợi nhuận phụ thuộc giá bán, năng suất, công suất và chất lượng. Nhà bán buôn hoặc bán lẻ mua hàng để bán lại: không cần tự sản xuất nhưng phải quản lý tồn kho, mặt bằng, logistics và markdown. Biên gộp thấp chưa chắc mô hình xấu nếu vòng quay vốn rất nhanh.','Manufacturers transform inputs into products; economics depend on price, productivity, utilization and quality. Merchants buy and resell rather than produce, but manage inventory, stores, logistics and markdowns. A low gross margin need not be poor if capital turns rapidly.'),
    B('Dịch vụ, dự án và thuê bao|Services, projects and subscriptions','Dịch vụ chuyên môn như tư vấn thường bán thời gian hoặc kết quả; số người có thể giới hạn doanh thu. Dự án xây dựng thu tiền theo mốc nhưng gánh chi phí vượt dự toán và bảo hành. Thuê bao thu phí để cung cấp dịch vụ liên tục: tính lặp lại giúp dự báo nhưng chỉ khi khách còn gia hạn và chi phí phục vụ được kiểm soát. Trả trước một năm giúp tiền mặt, không mặc nhiên cho phép ghi hết doanh thu ngay.','Professional services sell time or outcomes and may be limited by staff capacity. Projects collect at milestones but carry overrun and warranty risk. Subscriptions charge for continuing service; predictability depends on renewal and controlled service cost. Annual prepayment helps cash but does not automatically permit immediate revenue recognition.'),
    B('Marketplace và mô hình quảng cáo|Marketplace and advertising','Marketplace kết nối các bên và thu hoa hồng, như nền tảng đặt dịch vụ. Tổng giá trị giao dịch không nhất thiết là doanh thu của nền tảng; phải xét vai trò principal hay agent theo chuẩn kế toán. Mô hình quảng cáo phục vụ người dùng nhưng thu tiền từ nhà quảng cáo. Cần theo dõi chất lượng người dùng, doanh thu trên lượt hiển thị, quyền riêng tư và sự tập trung ngân sách. Người dùng và người trả tiền có thể khác nhau.','A marketplace connects parties and earns commissions. Gross transaction value is not necessarily platform revenue; principal-agent accounting matters. Advertising businesses serve users but collect from advertisers. Analyze audience quality, revenue per impression, privacy and budget concentration. User and payer can differ.'),
    B('Franchise và licensing|Franchise and licensing','Nhượng quyền cung cấp thương hiệu cùng quy trình vận hành, đổi lấy phí ban đầu và royalty theo điều khoản. Người nhận quyền thường bỏ vốn mở điểm bán và chịu rủi ro tại cửa hàng. Licensing cấp quyền dùng tài sản trí tuệ như bằng sáng chế hay nội dung, không nhất thiết kèm toàn bộ hệ thống kinh doanh. Cả hai có thể nhẹ vốn cho bên cấp quyền nhưng vẫn cần kiểm soát chất lượng và bảo vệ quyền sở hữu.','Franchising supplies brand and operating systems for initial fees and royalties; franchisees often fund outlets and bear store risk. Licensing grants rights to intellectual property without necessarily supplying a full operating system. Both may be capital-light for the licensor, but quality control and IP protection remain essential.'),
    B('Freemium, usage và sản phẩm kèm vật tư|Freemium, usage and consumables','Freemium miễn phí một tầng sản phẩm để thu hút người dùng; khách trả tiền phải đủ bù chi phí toàn hệ thống. Usage-based thu theo lượng sử dụng nên doanh thu gắn hoạt động khách. Razor-and-blade bán thiết bị để tạo nhu cầu vật tư hoặc dịch vụ lặp lại; cần đánh giá sản phẩm tương thích thay thế. Một công ty có thể kết hợp nhiều cách, ví dụ phí nền cộng usage và dịch vụ triển khai.','Freemium offers a free tier; paying users must cover the whole system. Usage pricing charges by consumption and follows customer activity. A consumables model installs a device that creates recurring demand, subject to compatible substitutes. Firms can combine a base fee, consumption and implementation services.'),
    B('Từ mô hình đến phép tính|From model to calculation','Đơn vị phân tích phải khớp cách tạo tiền: một đơn hàng, một khách, một cửa hàng hoặc một giờ máy. Revenue trừ biến phí cho contribution margin; phần còn lại trả định phí. CAC là chi phí có liên quan để thu hút khách mới; payback dùng lợi nhuận đóng góp hoặc biên gộp được định nghĩa nhất quán. LTV giản lược chỉ đáng dùng khi churn và biên ổn định; không dùng làm lời hứa về tương lai.','Choose the unit that matches money creation: order, customer, store or machine-hour. Revenue less variable costs gives contribution to fixed costs. CAC measures relevant acquisition spending; payback must consistently use the chosen profit measure. Simplified LTV assumes stable churn and margins and is not a promise about the future.')
  ],W('SaaS thu 200 mỗi khách mỗi tháng; chi phí phục vụ biến đổi 60; CAC 1.400; chưa tính chiết khấu, churn hay chi phí cố định. Một khách trả trước 2.400 cho cả năm.|A SaaS earns 200 per customer per month, incurs 60 variable service cost and pays CAC of 1,400. Ignore discounting, churn and fixed cost. A customer prepays 2,400 for one year.',
    'Đóng góp tháng là 140 và payback giản lược là 10 tháng. Trả trước làm tiền đến sớm nhưng công ty vẫn phải phục vụ 12 tháng. Sau một tháng, giả sử nghĩa vụ thực hiện đều, doanh thu là 200 và nghĩa vụ chưa thực hiện 2.200. Không được coi toàn bộ 2.400 là lợi nhuận.|Monthly contribution is 140 and simple payback is ten months. Prepayment accelerates cash, but twelve months of service remain. After one month of evenly delivered service, revenue is 200 and the unfulfilled liability is 2,200. The 2,400 is not all profit.'),
    'Bạn mở dịch vụ giao đồ ăn. Đơn hàng 100, nền tảng thu 15, trả xử lý và giao nhận 12, trợ giá 5. Có nên mua thêm tăng trưởng?|You launch food delivery. Order value is 100; platform revenue 15; processing and delivery cost 12; subsidy 5. Should you buy more growth?',
    'Mỗi đơn lỗ đóng góp 2 trước định phí. Cần thử khả năng giảm trợ giá, tăng phí hoặc giảm chi phí theo mật độ mà vẫn giữ khách. Tăng đơn theo cấu trúc hiện tại làm lỗ lớn hơn; một thử nghiệm có ngân sách và tiêu chí dừng rõ mới cung cấp bằng chứng.|Contribution is negative 2 before fixed cost. Test lower subsidies, higher fees or density savings without losing customers. Current growth increases losses; a budgeted experiment with explicit stopping criteria can produce evidence.',{title:'Các mô hình kinh doanh và cách kiếm tiền|Business models and how they earn',refs:['business']} );

  add('business-foundations','industry-moat',[
    B('Cơ cấu theo chức năng|Functional organization','Công ty phân nhóm marketing, bán hàng, sản xuất, tài chính và nhân sự. Cách này phát triển chuyên môn và tiết kiệm nguồn lực, phù hợp giai đoạn sản phẩm còn ít. Điểm yếu là bàn giao chậm: bán hàng hứa thời gian giao nhưng vận hành không biết, hoặc từng phòng tối ưu KPI riêng. Cần một chủ quy trình chịu trách nhiệm từ đặt hàng đến thu tiền.','Functional firms group marketing, sales, operations, finance and HR. Specialization and shared resources suit a limited product set. Handoffs can fail when sales promises delivery without operations input or departments optimize separate KPIs. Assign accountability for the full order-to-cash process.'),
    B('Theo sản phẩm, khu vực và ma trận|Divisional and matrix structures','Cơ cấu theo sản phẩm hoặc khu vực cho đơn vị kinh doanh quyền quyết định và báo cáo lãi lỗ riêng; phản ứng nhanh nhưng có thể trùng chi phí. Ma trận kết hợp chức năng và sản phẩm, tạo hai tuyến phối hợp. Nếu quyền quyết định không rõ, nhân viên nhận ưu tiên mâu thuẫn. Hãy hỏi ai có quyền ngân sách, định giá, tuyển người và chịu trách nhiệm kết quả.','Product or geographic divisions have decision rights and separate profit accountability, gaining responsiveness but duplicating costs. Matrix structures combine functional and product coordination. Unclear authority creates conflicting priorities. Identify who controls budget, pricing, hiring and results.'),
    B('Cơ cấu tập đoàn và chuỗi giá trị|Group structure and value chain','Holding company nắm cổ phần công ty con; công ty con có pháp nhân và nghĩa vụ riêng. Tích hợp dọc là sở hữu nhiều khâu, như sản xuất rồi phân phối; giúp kiểm soát nhưng tăng vốn và độ phức tạp. Outsourcing dùng nhà cung cấp ngoài để giảm tài sản cố định nhưng tạo phụ thuộc. Đây là lựa chọn vận hành khác với cơ cấu phòng ban.','A holding company owns subsidiaries with separate legal identities and obligations. Vertical integration owns multiple value-chain stages, improving control but raising capital needs and complexity. Outsourcing reduces fixed assets while creating supplier dependence. These operating choices differ from departmental structure.'),
    B('Chiến lược và lợi thế cạnh tranh|Strategy and advantage','Chiến lược là các lựa chọn về khách hàng, giá trị cung cấp và hoạt động không làm. Lợi thế cạnh tranh cần một cơ chế giữ giá hoặc giảm chi phí mà đối thủ khó sao chép. Ví dụ switching cost do dữ liệu và đào tạo khác với thương hiệu; network effect do mỗi bên tham gia tăng giá trị cho bên khác khác với quảng cáo lớn. Thị phần và tăng trưởng là kết quả có thể quan sát, không tự chứng minh moat.','Strategy chooses customers, value and activities to forgo. Advantage requires protected pricing or cost economics. Data and training switching costs differ from branding; network effects differ from large advertising budgets. Market share and growth are observable outcomes, not automatic proof of a moat.')
  ],W('Hai chuỗi bán lẻ cùng doanh thu 100. A tự sở hữu kho, giữ tồn kho 60 ngày; B thuê ngoài, tồn kho 25 ngày nhưng phí logistics cao hơn 2. A nói biên gộp cao hơn nên tốt hơn.|Two retailers each sell 100. A owns warehouses and holds 60 days of inventory. B outsources, holds 25 days, but pays 2 more in logistics. A claims superior gross margin proves superiority.',
    'So tổng chi phí, vốn đầu tư và chất lượng phục vụ. Biên gộp của A có thể cao nhưng tài sản và vốn lưu động lớn. B có thể đạt ROIC và free cash flow cao hơn dù biên thấp hơn. Cần số liệu capex, thuê kho, thất thoát, giao hàng đúng hẹn và khả năng mở rộng.|Compare total cost, invested capital and service. A may have higher margins but more fixed and working capital. B could generate higher ROIC and free cash flow despite lower margin. Examine capex, rent, shrinkage, on-time delivery and scalability.'),
    'Một công ty có phòng bán hàng hưởng thưởng theo doanh thu còn kho chịu KPI tồn kho thấp. Mâu thuẫn nào có thể xảy ra?|Sales earns revenue bonuses while warehousing is rewarded for low stock. What conflict can result?',
    'Sales thúc đơn lớn và hứa giao nhanh, kho giữ ít hàng dẫn đến thiếu hàng hoặc vận chuyển gấp. Dùng KPI kết hợp contribution, giao đúng hạn và cash conversion; làm rõ ai quyết định dự báo và tồn kho.|Sales pushes volume and quick delivery while lean stock causes shortages or expedited shipping. Combine contribution, delivery and cash-conversion measures and clarify forecast and inventory authority.',{title:'Cơ cấu tổ chức, chuỗi giá trị và lợi thế|Organization, value chain and competitive advantage',refs:['business','governance']} );

  add('business-foundations','operating-leverage',[
    B('Giá vốn, chi phí hoạt động và tiền|Cost of sales, operating expense and cash','Giá vốn gắn hàng hoặc dịch vụ bán ra; operating expenses gồm các chi phí vận hành khác theo cách phân loại báo cáo. Fixed/variable là một góc nhìn khác: khấu hao nhà máy có thể nằm trong giá vốn nhưng là định phí trong một khoảng công suất. Capex mua máy là dòng tiền đầu tư, không nhất thiết là chi phí toàn bộ ngay trong kỳ.','Cost of sales relates to delivered products or services; operating expenses are other operating costs under the reporting classification. Fixed-versus-variable is a different perspective: factory depreciation can be cost of sales and still fixed within a capacity band. Equipment capex is investing cash flow, not necessarily immediate full expense.'),
    B('Contribution và hòa vốn|Contribution and break-even','Mỗi đơn vị đóng góp phần giá bán còn lại sau biến phí để trả định phí. Tại hòa vốn EBIT bằng không trong mô hình đơn giản; sau đó mỗi đơn vị tăng thêm làm lợi nhuận tăng theo contribution cho đến khi công suất hoặc mix thay đổi. Mô hình giả định giá, biến phí và định phí phù hợp một khoảng hoạt động, không áp dụng vô hạn.','Each unit contributes price less variable cost to fixed costs. At simple operating break-even EBIT is zero; additional units then add contribution until capacity or mix changes. The model assumes stable price and relevant costs within an activity range, not unlimited linearity.'),
    B('Đòn bẩy hoạt động và đòn bẩy tài chính|Operating and financial leverage','Định phí làm EBIT nhạy với doanh thu; nợ và lãi vay làm lợi nhuận cổ đông nhạy thêm với EBIT. Công ty có thể ít nợ nhưng vẫn rủi ro vì thuê mặt bằng dài hạn và công suất thấp. Ngược lại, mô hình biến phí linh hoạt vẫn có thể gặp áp lực từ nợ đến hạn. Luôn stress riêng hoạt động, lãi vay và nguồn thanh khoản.','Fixed cost makes EBIT sensitive to sales; debt interest adds sensitivity to owner earnings. A low-debt firm may remain risky because of long leases and weak utilization. Flexible variable costs do not eliminate refinancing pressure. Stress operations, interest and liquidity separately.'),
    B('Đơn hàng, mở rộng và chi phí cơ hội|Orders, expansion and opportunity cost','Nhận đơn giá thấp chỉ nên dựa trên dòng tiền tăng thêm và chi phí cơ hội có liên quan. Khi còn công suất, một phần định phí cũ không đổi; khi đầy công suất, đơn mới có thể thay thế khách có biên tốt hơn. Quyết định mở nhà máy cần dòng tiền nhiều năm, vốn lưu động, capex và giá trị chờ, không chỉ giá vốn bình quân.','Special orders require incremental cash and opportunity costs. With spare capacity some existing fixed cost is unchanged; at full capacity the new order may displace better-margin customers. A new plant requires multiyear cash flows, working capital, capex and the value of waiting, not only average unit cost.')
  ],W('Quán có định phí 120 triệu/tháng, giá 50.000/ly và biến phí 20.000/ly. Dự kiến bán 5.000 ly. Bỏ qua thuế.|A café has monthly fixed cost of 120 million, price 50,000 and variable cost 20,000 per cup. Expected sales are 5,000 cups. Ignore tax.',
    'Contribution 30.000/ly; hòa vốn 4.000 ly. EBIT tại 5.000 ly là 30 triệu. Nếu sản lượng giảm 10% xuống 4.500, EBIT còn 15 triệu, giảm 50%. DOL tại điểm ban đầu là 5, nhưng thay đổi giá hay định phí sẽ làm hệ số khác đi.|Contribution is 30,000 per cup; break-even 4,000. EBIT at 5,000 is 30 million. A 10% volume decline to 4,500 reduces EBIT to 15 million, down 50%. Initial DOL is five, but changes in price or fixed cost alter it.'),
    'Chủ quán đề nghị giảm giá 10% vì chỉ cần tăng số ly 10% là đủ. Lập luận có đúng không?|The owner says a 10% price cut needs only 10% more volume to preserve profit. Is that correct?',
    'Không. Giá mới 45.000 và contribution 25.000; để giữ tổng đóng góp 150 triệu cần 6.000 ly, tăng 20%. Còn phải kiểm tra công suất và chi phí phục vụ tăng thêm.|No. New price is 45,000 and contribution 25,000. Preserving total contribution of 150 million requires 6,000 cups, a 20% increase, before capacity or extra service cost.',{refs:['business']} );

  add('business-foundations','business-memo',[
    B('Từ lợi nhuận đến giá trị|From earnings to value','Một doanh nghiệp tạo giá trị khi dòng tiền tương lai sau tái đầu tư có lợi suất phù hợp với rủi ro vượt chi phí vốn. ROIC cao không bảo đảm cổ phiếu rẻ: giá mua có thể đã đòi hỏi thành công rất lớn. Equity value là phần giá trị dành cho chủ sau khi xét các quyền ưu tiên khác; enterprise value thường đo hoạt động dành cho các nhà cung cấp vốn. Cầu nối phải xử lý nợ, tiền dư và các claim liên quan nhất quán.','Value depends on future cash after reinvestment relative to risk and capital cost. High ROIC does not make a stock cheap if price already demands exceptional success. Equity value belongs to owners after other claims; enterprise value normally measures operating value for capital providers. Bridge them consistently using debt, excess cash and other relevant claims.'),
    B('Bản đồ một trang trước khi định giá|A one-page map before valuation','Viết rõ pháp nhân, chủ sở hữu, khách hàng, sản phẩm, mô hình thu tiền, chi phí và nguồn lực. Vẽ đường đi của một đơn hàng: khách đặt, doanh nghiệp giao, kế toán ghi nhận, khách thanh toán, nhà cung cấp nhận tiền. Chỉ sau đó dự báo volume, price, churn, margin, vốn lưu động và capex. Mỗi giả định phải có nguồn hoặc được ghi là giả định.','Document entity, owners, customers, product, monetization, costs and resources. Trace an order through placement, delivery, recognition, collection and supplier payment. Only then forecast volume, price, churn, margins, working capital and capex. Each assumption should have evidence or be explicitly labeled as an assumption.'),
    B('Viết quyết định có thể kiểm chứng|Writing a testable decision','Một memo có kết luận, ba driver, valuation range, downside và điều kiện đánh giá lại. Phân biệt fact, assumption và judgment. Nếu thesis dựa vào retention, ghi ngưỡng và giai đoạn quan sát; nếu dựa vào mở nhà máy, theo dõi công suất, vốn đầu tư và đơn hàng. Kịch bản xấu cần nhất quán: doanh thu thấp có thể đi cùng tồn kho tăng và refinancing khó hơn.','A memo states a decision, three drivers, valuation range, downside and review triggers. Separate facts, assumptions and judgment. A retention thesis needs thresholds and an observation period; expansion needs utilization, capex and order tracking. Downside assumptions must fit together: weak sales may coincide with inventory buildup and tighter funding.')
  ],W('Hoạt động được định giá 150 tỷ; nợ vay 50 tỷ; tiền dư 10 tỷ; 10 triệu cổ phần phổ thông. Giả sử không có claim khác.|Operations are worth 150 billion; debt 50 billion; excess cash 10 billion; 10 million ordinary shares. Assume no other claims.',
    'Equity value là 110 tỷ và giá trị mỗi cổ phần 11.000. Nếu lấy 150 tỷ chia cổ phần sẽ nhầm giá trị hoạt động với phần của cổ đông. Nếu 10 tỷ là tiền vận hành thiết yếu đã nằm trong mô hình hoạt động thì không tự cộng lại như tiền dư.|Equity value is 110 billion and value per share 11,000. Dividing 150 billion directly by shares confuses operating value with the owners’ claim. Essential operating cash already included in operations should not automatically be added again as excess cash.'),
    'Bạn phải trình bày doanh nghiệp cho người chưa học tài chính trong 5 phút. Thứ tự nào giúp họ hiểu?|You must explain a company to a finance beginner in five minutes. What sequence helps?',
    'Bắt đầu nhu cầu khách và sản phẩm; giải thích ai sở hữu, ai điều hành; đi qua một giao dịch; phân biệt doanh thu, lợi nhuận và tiền; kết thúc bằng nguồn vốn, rủi ro và điều kiện tạo giá trị.|Start with customer need and product; explain ownership and management; trace one transaction; distinguish revenue, profit and cash; finish with funding, risks and value conditions.',{refs:['business','analysis']} );

  add('corporate-law','legal-forms',[
    B('Pháp nhân và tài sản riêng|Entity and separate assets','Pháp nhân là chủ thể có thể có quyền và nghĩa vụ riêng theo luật áp dụng. Tiền công ty là tài sản công ty; chủ không nên rút tùy ý như tiền cá nhân. Phải ghi việc rút là khoản lương, cổ tức, vay hoặc giao dịch khác theo đúng bản chất và điều kiện pháp lý. Đăng ký thương hiệu không tự tạo pháp nhân.','An entity may hold rights and obligations separately under applicable law. Company cash belongs to the company; an owner’s withdrawal must be classified as salary, dividend, loan or another transaction according to its substance and legal conditions. Registering a brand does not itself create an entity.'),
    B('Cá nhân, hợp danh và công ty|Sole ownership, partnerships and companies','Kinh doanh cá nhân thường gắn trách nhiệm với chủ. Hợp danh phân chia quản lý, lợi ích và nghĩa vụ theo hình thức và thỏa thuận. Công ty trách nhiệm hữu hạn và công ty cổ phần thường tạo phân tách giữa chủ và pháp nhân, nhưng chi tiết về trách nhiệm, thuế, chuyển nhượng và quyền phát hành khác theo quốc gia. Không dùng một bảng tên gọi của Mỹ để suy ra quy định Việt Nam.','Sole ownership often links liability to the individual. Partnerships allocate management, benefits and obligations under their form and agreement. Limited-liability and share companies generally separate entity and owner, but tax, transfers, issuance and exceptions vary by jurisdiction. US entity names do not determine Vietnamese rules.'),
    B("Trách nhiệm hữu hạn thực sự bảo vệ điều gì?|What does limited liability actually protect?","Tư cách pháp nhân và trách nhiệm hữu hạn là hai khái niệm riêng. Công ty vẫn chịu nghĩa vụ bằng tài sản của mình; chủ đã góp đủ vốn thường không phải dùng tài sản cá nhân trả nợ công ty chỉ vì là chủ. Trách nhiệm vô hạn có thể khiến nợ kinh doanh vượt vốn đầu tư. Limited liability không loại trừ nghĩa vụ góp vốn chưa thanh toán, bảo lãnh cá nhân, sai phạm cá nhân hoặc ngoại lệ phá vỡ bức màn pháp nhân theo luật. Ví dụ chủ góp $20k, công ty còn nợ $80k sau thanh lý: nếu không có ngoại lệ, $80k không tự chuyển sang chủ; bảo lãnh $30k có thể tạo nghĩa vụ thêm theo hợp đồng.","Separate legal personality and limited liability are distinct. The company remains liable with its assets; fully paid owners generally do not pay entity debts personally merely because they own it. Unlimited liability can expose personal assets beyond invested capital. Limited liability does not eliminate unpaid capital, a personal guarantee, personal wrongdoing or exceptional corporate veil piercing under law. For example an owner invests $20k and $80k remains after liquidation: absent exceptions the debt does not automatically become personal; a $30k guarantee can create additional contractual exposure."),
    B("So sánh các loại hình pháp lý|Compare organizational forms","Kinh doanh cá thể thường gắn nghĩa vụ với cá nhân. Hợp danh thông thường có nhiều partners, thường cùng quyền quản lý và trách nhiệm cá nhân. Hợp danh hữu hạn gồm general partner và limited partner; GP có thể là công ty, LP vẫn chịu cam kết vốn chưa gọi. Hợp danh trách nhiệm hữu hạn là LLP, không đồng nhất LP. Công ty trách nhiệm hữu hạn (LLC trong một số hệ thống) thường bảo vệ chủ và có quản trị linh hoạt. Công ty cổ phần có cổ phần và quản trị theo điều lệ. Tên và cơ chế pháp lý phải kiểm tra theo từng nước.","Sole proprietorship generally exposes the individual. A general partnership has partners commonly sharing management and personal liability. A limited partnership has a general partner and a limited partner; a GP may itself be a company and LPs still owe callable commitments. A limited liability partnership (LLP) differs from an LP. A limited liability company (LLC in some systems) commonly offers owner protection and flexible governance. A corporation has share ownership and charter-based governance. Verify legal names and rules by jurisdiction."),
    B("Hình thức pháp lý không đồng nghĩa chế độ thuế|Legal form is not tax treatment","Pass-through taxation phân bổ thu nhập chịu thuế cho chủ, kể cả khi chưa nhận tiền theo chế độ tương ứng. Đánh thuế hai tầng có thể xảy ra khi lãi chịu thuế công ty rồi cổ tức chịu thuế chủ. Lãi 100, thuế công ty 25%, thuế cổ tức 20% trên 75: chủ còn 60, tổng thuế 40, không phải 45. Không mặc định mọi LLC pass-through hoặc mọi corporation chịu thuế hai tầng. Công ty đại chúng cũng không đồng nghĩa công ty niêm yết hoặc nhà nước.","Pass-through taxation allocates taxable income to owners, potentially even before cash distribution under the applicable regime. Double taxation can occur when company profit and shareholder dividends are taxed. Profit 100, corporate tax 25%, dividend tax 20% on 75: owner retains 60 and combined tax is 40, not 45. Do not assume every LLC is pass-through or every corporation double-taxed. A public company is not necessarily a listed or state-owned company."),
    B('Cơ cấu vốn và cơ cấu sở hữu|Capital and ownership structure','Capital structure mô tả nguồn tài trợ như debt và equity; ownership structure mô tả ai nắm quyền lợi và kiểm soát. Công ty không niêm yết vẫn có thể là công ty cổ phần. Niêm yết là trạng thái giao dịch và công bố trên thị trường, không đồng nghĩa mọi người đều có quyền quản lý trực tiếp.','Capital structure describes funding such as debt and equity; ownership structure describes who owns and controls. A share company can remain unlisted. Listing concerns market trading and disclosure rather than giving every investor direct managerial authority.')
  ],W('Bạn lập công ty để mở cửa hàng và ký bảo lãnh cá nhân cho khoản vay 800 triệu.|You form a company for a shop and personally guarantee its 800 million loan.','Tài sản và nghĩa vụ công ty vẫn riêng, nhưng bảo lãnh tạo một nghĩa vụ riêng của bạn theo điều khoản. Không thể suy ra mất tiền chỉ giới hạn ở vốn góp. Đọc giới hạn bảo lãnh và luật điều chỉnh.|Company obligations remain separate, but the guarantee creates your own contractual obligation. Exposure cannot be assumed limited to contributed capital. Read its limits and governing law.'),
    'Nhà đầu tư hỏi: B2B có phải một loại pháp nhân không?|An investor asks whether B2B is a legal entity type.',
    'Không. B2B là bán cho doanh nghiệp; pháp lý có thể là nhiều hình thức công ty. Cần hai câu trả lời riêng về khách hàng và chủ thể chịu trách nhiệm.|No. B2B means selling to businesses. The seller may have several possible legal forms. Customer category and legal responsibility are separate questions.',{refs:['ownership','governance']});
  add('corporate-law','authority-contracts',[
    B('Một hợp đồng tạo ra gì?|What does a contract create?','Hợp đồng xác định quyền, nghĩa vụ và biện pháp khi không thực hiện. Đọc đối tượng, giá, điều kiện giao nhận, thanh toán, bảo hành, chấm dứt và giới hạn trách nhiệm. Một hợp đồng có doanh thu lớn nhưng cho khách quyền hủy tự do có độ chắc chắn thấp hơn backlog không thể hủy.','A contract sets rights, duties and remedies. Read deliverables, price, acceptance, payment, warranty, termination and liability limits. Large headline revenue with unrestricted cancellation is less certain than noncancelable backlog.'),
    B('Ai có quyền ràng buộc công ty?|Who can bind the firm?','Quyền thực tế có thể đến từ điều lệ, quyết định hoặc ủy quyền. Quyền biểu kiến và việc công ty phê chuẩn sau giao dịch có thể ảnh hưởng hiệu lực tùy luật. Hạn mức nội bộ và hiệu lực với bên ngoài không luôn giống nhau. Nhà phân tích cần xác nhận pháp lý khi tranh chấp trọng yếu.','Actual authority may come from constitutional documents, resolutions or delegation. Apparent authority and later ratification may affect enforceability under local law. Internal limits and external enforceability are not always identical. Material disputes require legal confirmation.'),
    B('Từ điều khoản sang dự báo|From clauses to forecasts','Điều khoản trả trước giảm vốn lưu động nhưng tạo nghĩa vụ giao hàng. Retention payment làm doanh thu khác tiền thu. Covenant vay có thể chặn cổ tức hoặc tăng lãi. Change-of-control có thể làm mất hợp đồng khi mua công ty. Chuyển từng điều khoản sang thời gian, dòng tiền và kịch bản rủi ro.','Prepayment reduces funding needs but creates delivery duties. Retained payments separate revenue from collection. Debt covenants may restrict dividends or increase interest. Change-of-control clauses may terminate contracts after an acquisition. Translate clauses into timing, cash and risk scenarios.')
  ],W('Hợp đồng 10 tỷ: khách trả 20% khi ký, 60% khi nghiệm thu và 20% sau bảo hành. Chi phí trước nghiệm thu 6 tỷ.|A 10 billion contract pays 20% on signing, 60% on acceptance and 20% after warranty; costs before acceptance are 6 billion.','Trước nghiệm thu, nhận 2 tỷ nhưng chi 6 tỷ tạo nhu cầu tài trợ tối thiểu 4 tỷ theo giả định, chưa gồm dự phòng. Lợi nhuận toàn dự án không giải quyết tự động thiếu tiền trong kỳ. Cần kiểm tra nghiệm thu, thời gian và giữ lại bảo hành.|Before acceptance, 2 billion received against 6 billion spent creates at least a 4 billion funding need under these assumptions. Total project profit does not remove interim cash shortages. Review acceptance, timing and warranty retention.'),
    'Một sales manager ký vượt hạn mức. Bạn có thể xóa nghĩa vụ khỏi mô hình ngay không?|A sales manager exceeds authority. Can you immediately remove the obligation?',
    'Không. Kiểm tra thẩm quyền, hành vi trước đó, phê chuẩn và luật. Dùng kịch bản thực thi và không thực thi, cùng xác suất hoặc mức dự phòng có căn cứ.|No. Review authority, prior conduct, ratification and law; model enforceable and unenforceable outcomes with justified risk estimates.',{refs:['governance','ownership']});
  add('corporate-law','board-duties',[
    B('Chủ sở hữu và người đại diện|Owners and their agents','Cổ đông cung cấp vốn nhưng không trực tiếp thực hiện mọi giao dịch. Board giám sát, management điều hành. Principal–agent problem xuất hiện khi người được giao quyền có thông tin hoặc động cơ khác người chịu rủi ro, chẳng hạn CEO mở rộng để tăng quy mô lương dù ROIC thấp.','Shareholders provide capital but do not execute every transaction. Boards oversee; executives operate. Agency problems arise when decision-makers have information or incentives different from those bearing risk, such as expansion that raises executive pay despite poor returns.'),
    B('Kiểm soát phải có người thực hiện|Controls need accountable owners','Phân tách đặt hàng, nhận hàng và thanh toán giúp giảm gian lận. Kiểm toán nội bộ đánh giá quy trình; kiểm toán bên ngoài đưa ý kiến về báo cáo trong phạm vi nhiệm vụ, không bảo đảm không có mọi sai phạm. Hội đồng cần thông tin độc lập và cơ chế báo cáo vấn đề không bị quản lý chặn.','Separating purchase approval, receipt and payment reduces fraud risk. Internal audit assesses processes; external audit opines on reporting within its remit, not the absence of every wrongdoing. Boards need independent information and escalation channels that management cannot suppress.'),
    B('Lương thưởng và xung đột|Pay and conflicts','Thưởng theo revenue có thể khuyến khích bán chịu rủi ro; EPS có thể khuyến khích mua lại bằng nợ. Đánh giá thời hạn thưởng, chất lượng KPI, clawback và quyền biểu quyết độc lập. Giao dịch bên liên quan không tự là sai nhưng cần công bố, người có xung đột rút khỏi quyết định và quy trình phù hợp.','Revenue pay can promote risky credit sales; EPS targets can encourage debt-funded buybacks. Assess horizon, metric quality, clawbacks and independent approval. Related-party transactions are not automatically improper but need disclosure, recusal and appropriate process.')
  ],W('CEO được thưởng 2% doanh thu và đề xuất giảm giá 15% để tăng sản lượng 10%, khi chi phí đơn vị chưa đổi.|A CEO paid 2% of revenue proposes a 15% price cut to gain 10% volume with unchanged unit cost.','Revenue mới bằng 0,85 × 1,10 = 93,5% cũ, thực ra giảm 6,5%; contribution có thể giảm mạnh hơn. Hội đồng cần mô hình lợi nhuận và tiền, không chỉ mục tiêu sản lượng hay cách tính thưởng.|New revenue is 93.5% of the old level, a 6.5% decline; contribution may fall much more. The board needs profit and cash analysis, not only volume targets or pay calculations.'),
    'Vì sao một board có nhiều thành viên độc lập vẫn có thể giám sát yếu?|Why can a board with many independent directors still oversee poorly?',
    'Thiếu chuyên môn, thông tin bị lọc, quan hệ lợi ích hoặc thiếu quyền thách thức đều làm tính độc lập hình thức không chuyển thành giám sát hiệu quả.|Weak expertise, filtered information, economic ties or inability to challenge can prevent formal independence from producing effective oversight.',{refs:['governance']});
  add('corporate-law','shareholder-rights',[
    B('Một cổ phần gồm một bó quyền|A share bundles rights','Quyền kinh tế gồm hưởng phân phối được quyết định hợp lệ và phần còn lại khi thanh lý. Quyền quản trị có thể gồm biểu quyết và bầu hội đồng. Cổ phần ưu đãi có thể được ưu tiên cổ tức hoặc thanh lý nhưng hạn chế biểu quyết. Không suy ra quyền từ tên gọi; đọc điều khoản và luật.','Economic rights include validly declared distributions and residual liquidation claims. Governance rights may include voting and electing directors. Preferred shares may rank ahead for distributions while limiting votes. Rights depend on terms and law, not merely labels.'),
    B('Phát hành mới và thị trường thứ cấp|Primary issuance and secondary trading','Phát hành sơ cấp đưa tiền vào công ty. Mua cổ phần của một cổ đông cũ thường chuyển tiền cho người bán, không tăng tiền công ty. Khi phát hành mới, số cổ phần tăng và tỷ lệ sở hữu cũ giảm nếu không tham gia. Pha loãng tỷ lệ không luôn phá giá trị nếu vốn mới được huy động và đầu tư ở điều kiện hợp lý.','Primary issuance funds the company. Buying existing shares usually pays the selling investor, not the company. New issuance reduces existing percentage ownership unless investors participate. Percentage dilution need not destroy value if financing and investment terms are fair.'),
    B('Cổ tức, retained earnings và quyền kiểm soát|Dividends, retained earnings and control','Lợi nhuận không bắt buộc được chia hết: công ty có thể giữ lại để trả nợ hoặc tái đầu tư. Cổ tức tiền thường làm tài sản và equity giảm, không tạo tiền mới. Kiểm soát còn phụ thuộc loại phiếu, thỏa thuận và quyền bổ nhiệm; 40% cổ phần đôi khi có ảnh hưởng lớn hơn tỷ lệ kinh tế cho thấy.','Profit need not all be distributed; firms may repay debt or reinvest. Cash dividends usually reduce assets and equity rather than create new cash. Control also depends on vote classes, agreements and appointment rights; a 40% interest may exert more influence than economic ownership suggests.')
  ],W('Bạn có 60 trong 100 cổ phần. Nhà đầu tư mới mua 25 cổ phần do công ty phát hành.|You own 60 of 100 shares. A new investor buys 25 newly issued shares.','Tổng thành 125, bạn còn 48%; nhà đầu tư mới 20%, người còn lại 32%. Nếu nhà đầu tư chỉ mua 25 cổ phần cũ từ bạn, tổng vẫn 100 và bạn còn 35%; tiền đến bạn, không đến công ty.|Total shares become 125: you hold 48%, the newcomer 20%, the partner 32%. If the investor instead buys 25 of your existing shares, total stays 100 and you hold 35%; proceeds go to you, not the company.'),
    'Bạn giữ 20% equity, công ty lãi 1 tỷ. Có được rút ngay 200 triệu không?|You own 20% and the company earns 1 billion. May you immediately withdraw 200 million?',
    'Không tự động. Lợi nhuận của công ty không phải khoản tiền cá nhân sẵn rút. Phải xét quyết định phân phối, loại cổ phần, thanh khoản, nghĩa vụ và điều kiện pháp lý.|Not automatically. Company profit is not freely withdrawable personal cash. Distribution decisions, share rights, liquidity, obligations and legal requirements matter.',{refs:['governance','ownership']});
  add('corporate-law','distress-priority',[
    B('Thiếu tiền khác âm vốn|Illiquidity versus negative equity','Thiếu thanh khoản là không có tiền đúng hạn; âm equity là nợ ghi sổ vượt tài sản ghi sổ. Công ty có equity dương vẫn có thể không trả được tiền tuần tới vì tài sản là máy và phải thu. Kiểm tra mất khả năng thanh toán cần luật cụ thể; chỉ báo kế toán không tự là kết luận pháp lý.','Illiquidity means insufficient cash when due; negative book equity means recorded liabilities exceed recorded assets. Positive-equity firms may still fail next week because assets are machines and receivables. Legal insolvency tests depend on jurisdiction, not accounting labels alone.'),
    B('Tài sản và waterfall|Assets and recovery waterfall','Xác định tài sản thuộc pháp nhân nào và tài sản bảo đảm cho nghĩa vụ nào trước khi phân bổ. Giá trị going concern và thanh lý khác nhau. Trừ chi phí, kiểm tra quyền ưu tiên và chia phần còn lại cho từng nhóm claim theo luật, hợp đồng và cấu trúc; equity thường đứng cuối.','Locate each asset and its secured claim before allocation. Going-concern and liquidation values differ. Deduct relevant costs, check priority and allocate to claims under law, contracts and entity structure; equity normally ranks last.'),
    B('Tái cấu trúc và lựa chọn của chủ nợ|Restructuring and creditor choice','Gia hạn, giảm lãi hoặc đổi nợ lấy cổ phần có thể giữ giá trị hoạt động hơn thanh lý. Chủ nợ phải so recovery sau thời gian và rủi ro, không chỉ số tiền danh nghĩa. Nhận equity mới có nghĩa đổi quyền thanh toán ưu tiên lấy quyền còn lại với rủi ro khác.','Extensions, reduced interest or debt-equity swaps can preserve more going-concern value than liquidation. Compare recoveries after time and risk, not face amounts alone. New equity exchanges senior contractual payment rights for a residual risk profile.')
  ],W('Một pool tài sản thu ròng 90 sau chi phí; theo thứ tự giả định có nợ bảo đảm 50, unsecured 60, equity 20.|A single asset pool yields 90 net of costs; assumed priority is secured debt 50, unsecured 60, equity 20.','Secured nhận 50; unsecured nhận 40, recovery 66,7%; equity không nhận. Đây là waterfall giả định, chỉ đúng khi xác nhận pool, collateral và ưu tiên đã mô tả.|Secured receives 50; unsecured 40, or 66.7% recovery; equity zero. This hypothetical waterfall applies only if the pool, collateral and priorities match the assumptions.'),
    'Nếu cổ phiếu giảm 90%, có chắc trái phiếu cũng mất 90% không?|If equity falls 90%, must bonds lose 90% too?',
    'Không. Equity chịu phần còn lại nên nhạy hơn; trái phiếu dựa quyền thanh toán, collateral và recovery. Cần định giá riêng từng claim.|No. Equity is residual and more sensitive; bonds depend on payment rights, collateral and recovery. Value each claim separately.',{refs:['ownership','governance']});

  add('accounting-foundations','accounting-equation',[
    B('Năm nhóm tài khoản|Five account families','Assets là nguồn lực kiểm soát; liabilities là nghĩa vụ hiện tại; equity là phần còn lại; revenue và expenses đo hoạt động trong kỳ. Doanh thu làm tăng lợi nhuận và thường tăng equity; góp vốn cũng tăng equity nhưng không phải revenue. Vay tiền tăng tài sản và nợ, không tạo lợi nhuận.','Assets are controlled resources; liabilities present obligations; equity the residual; revenue and expenses measure period activity. Revenue contributes to profit and usually equity; owner contributions also increase equity but are not revenue. Borrowing adds cash and debt without creating profit.'),
    B('Debit và credit không nghĩa là tốt/xấu|Debit and credit are recording directions','Trong quy ước bút toán thông thường, tài sản tăng ghi nợ và nợ phải trả tăng ghi có; chi phí thường tăng ghi nợ, doanh thu thường tăng ghi có. Các tài khoản điều chỉnh có thể ngược. Hai bên phải bằng nhau nhưng cân bằng không chứng minh đúng kỳ hay đúng bản chất. Học bằng biến động tài sản–nợ–vốn trước khi học thuộc tên.','In ordinary entry conventions, asset increases are debits and liability increases credits; expenses generally increase by debit and revenues by credit. Contra accounts can differ. Equal entries do not prove proper timing or substance. Start with changes in assets, liabilities and equity.'),
    B('Một chuỗi giao dịch hoàn chỉnh|A full transaction sequence','Chủ góp tiền tạo cash và contributed capital. Mua hàng tạo inventory; bán hàng vừa ghi revenue/receivable vừa chuyển inventory thành cost of sales. Thu nợ chỉ chuyển receivable thành cash, không bán lại lần hai. Trả nợ gốc giảm debt và cash; lãi vay là expense riêng.','Owner funding creates cash and contributed capital. Buying goods creates inventory; selling records revenue/receivable and moves inventory into cost of sales. Collection converts receivables to cash without a second sale. Principal repayment reduces debt and cash; interest is a separate expense.')
  ],W('Góp vốn 100; mua hàng tiền mặt 40; bán chịu toàn bộ giá 70; bỏ qua thuế.|Contribute 100, buy goods for 40 cash, sell them on credit for 70; ignore tax.','Cuối chuỗi cash 60, receivable 70, inventory 0: tài sản 130. Không nợ, equity 130 gồm vốn 100 và lãi 30. Chưa thu tiền bán hàng nhưng đã ghi lợi nhuận theo giả định giao hàng hợp lệ.|Ending cash 60, receivable 70, inventory zero: assets 130. No liabilities; equity 130 comprises capital 100 and profit 30. Collection is pending but profit is recognized under the valid-delivery assumption.'),
    'Công ty vay 50 để trả chi phí 20. Chủ nói lợi nhuận tăng 30. Sai ở đâu?|The company borrows 50 and pays expense 20. The owner says profit rose 30. What is wrong?',
    'Cash tăng ròng 30, nhưng khoản vay không phải doanh thu. Với chi phí được ghi nhận trong kỳ và không có revenue, lợi nhuận giảm 20; nợ tăng 50.|Cash rises net 30, but borrowing is not revenue. With current-period expense and no revenue, profit falls 20 and debt rises 50.',{refs:['accounting','analysis']});
  add('accounting-foundations','three-statements',[
    B('Snapshot, performance và cash|Snapshot, performance and cash','Balance sheet tại một ngày cho biết nguồn lực và nghĩa vụ. Income statement theo một kỳ giải thích revenue, expenses và profit. Cash flow statement theo kỳ giải thích nguồn và sử dụng tiền trong operating, investing và financing. Statement of changes in equity và notes cũng cần để hiểu đầy đủ; ba báo cáo không phải toàn bộ bộ báo cáo.','The balance sheet at a date shows resources and obligations. The income statement for a period explains revenue, expenses and profit. Cash flow for the period classifies operating, investing and financing cash. Changes in equity and notes are also needed; the three statements are not the complete reporting package.'),
    B('Ba cầu nối cần tự dựng|Three bridges to construct','Ending cash phải khớp đầu kỳ cộng cash movement và điều chỉnh phù hợp. Retained earnings đi từ đầu kỳ cộng lợi nhuận trừ phân phối, cùng các thay đổi liên quan. PP&E đi từ đầu kỳ cộng đầu tư trừ khấu hao, thanh lý và impairment, có thể thêm FX hoặc revaluation. Chênh lệch không giải thích được là tín hiệu phải đọc notes.','Ending cash ties beginning cash to movement and relevant adjustments. Retained earnings links opening balance, profit and distributions. PP&E rolls from opening assets through investment, depreciation, disposals and impairment, possibly FX or revaluation. Unexplained residuals require the notes.'),
    B('Gián tiếp từ profit sang CFO|Indirect profit-to-CFO bridge','Cộng lại khoản phi tiền như depreciation rồi điều chỉnh working capital và các khoản ngoài operating theo chuẩn áp dụng. Tăng receivable thường làm CFO thấp hơn profit; tăng payable có thể hỗ trợ CFO. Phân loại lãi và cổ tức còn phụ thuộc chuẩn và kỳ áp dụng, vì vậy phải chuẩn hóa khi so sánh.','Add noncash expenses such as depreciation and adjust working capital and nonoperating items under the applicable rules. Higher receivables usually depress CFO versus profit; higher payables can support it. Interest and dividend classification depends on the reporting framework and period, requiring normalization.')
  ],W('Net income 30; depreciation 10; receivable tăng 15; inventory tăng 5; payable tăng 8. Bỏ qua khoản khác.|Net income 30, depreciation 10, receivables up 15, inventory up 5, payables up 8; ignore other items.','CFO là 28: bắt đầu 30, cộng 10, trừ 15 và 5, cộng 8. Nếu capex 40 và vay mới 20, cash tăng 8 trước các khoản khác. Profit 30 không nghĩa cash tăng 30.|CFO is 28: 30 plus 10 less 15 less 5 plus 8. With capex 40 and new borrowing 20, cash rises 8 before other items. Profit 30 does not imply a 30 cash increase.'),
    'Mua máy 100 bằng tiền có làm lợi nhuận giảm ngay 100 không?|Does a cash machine purchase of 100 immediately reduce profit by 100?',
    'Nếu đáp ứng điều kiện vốn hóa, ghi máy và giảm tiền. Chi phí phân bổ qua depreciation hoặc impairment theo quy định; CFI chi ra 100. Không đánh đồng capex và expense ngay kỳ mua.|If capitalization criteria are met, record the machine and reduce cash. Expense follows depreciation or impairment under the rules; investing cash outflow is 100. Capex and immediate expense differ.',{refs:['accounting','analysis']});
  add('accounting-foundations','accrual-working-capital',[
    B('Dồn tích có mục đích gì?|Why accrual accounting?', 'Dồn tích đặt kết quả vào kỳ quyền và nghĩa vụ kinh tế phát sinh thay vì chỉ ngày tiền di chuyển. Một khách đã nhận hàng có thể chưa trả; một khách đã trả có thể chưa được phục vụ. Phải phân biệt receivable, contract asset và contract liability theo điều kiện hợp đồng.','Accrual accounting places performance in the period economic rights and obligations arise rather than only cash dates. Delivered goods may remain unpaid; prepaid customers may remain unserved. Distinguish receivables, contract assets and contract liabilities using contract terms.'),
    B('Năm bước doanh thu|Five revenue steps','Theo IFRS 15, xác định hợp đồng; xác định nghĩa vụ thực hiện; xác định giá giao dịch; phân bổ giá; ghi nhận khi hoặc trong quá trình đáp ứng nghĩa vụ. Ví dụ bán máy kèm bảo trì phải đánh giá hai phần riêng, không chỉ nhìn hóa đơn. Đây là khung nhập môn; điều khoản acceptance, returns và variable consideration cần phân tích thêm.','IFRS 15 identifies the contract, performance obligations, transaction price, allocation and recognition when or as obligations are satisfied. A machine bundled with maintenance may require separate components rather than invoice-based recognition. Acceptance, returns and variable consideration need further analysis.'),
    B('Working capital là tiền đang đi qua hệ thống|Working capital as cash in the operating cycle','Inventory chờ bán; receivable chờ thu; payable là phần được nhà cung cấp tài trợ. Cash conversion cycle dùng DIO cộng DSO trừ DPO trong định nghĩa thông thường. Kéo DPO không bền nếu mất chiết khấu hoặc nhà cung cấp ngừng bán; DSO giảm do bán nợ cũng cần xem chi phí và recourse.','Inventory awaits sale, receivables collection, and payables represent supplier funding. The conventional cash conversion cycle is DIO plus DSO less DPO. Longer payment terms may sacrifice discounts or supply; lower DSO through factoring requires analysis of cost and recourse.')
  ],W('Máy và bảo trì một năm bán gói 120. Giá bán độc lập máy 100, bảo trì 50; giả sử hai nghĩa vụ riêng và dịch vụ cung cấp đều.|A machine and one-year service bundle sells for 120. Standalone prices are 100 and 50; assume distinct obligations and even service delivery.','Phân bổ giá theo tỷ lệ: máy 80, bảo trì 40. Khi chuyển kiểm soát máy ghi 80; dịch vụ ghi dần 40 trong năm nếu đáp ứng theo thời gian. Thu trước 120 không làm tất cả thành revenue ngay.|Allocate proportionately: 80 to the machine and 40 to service. Recognize 80 when machine control transfers; recognize service over the year if satisfied over time. Collecting 120 upfront does not make all of it immediate revenue.'),
    'Tăng DPO từ 30 lên 90 ngày có luôn là quản trị tốt không?|Is extending DPO from 30 to 90 days always good management?',
    'Không. Cần phân biệt thương lượng chủ động và không đủ tiền trả. Kiểm tra overdue, phí phạt, sức khỏe nhà cung cấp và khả năng tiếp tục nhận hàng.|No. Distinguish negotiated terms from inability to pay. Review overdue balances, penalties, supplier health and continuing supply.',{refs:['accounting','analysis']});
  add('accounting-foundations','cost-allocation',[
    B("Từ chi phí sang giá trị ghi sổ|From expenditure to carrying amount","PPE là tài sản hữu hình dài hạn phục vụ hoạt động. Chi phí đủ điều kiện tạo asset, không phải toàn bộ tiền chi đều vốn hóa. Khấu hao phân bổ cost trừ residual theo useful life; impairment kiểm tra khả năng thu hồi, không phải cùng một phép tính. Contra asset như accumulated depreciation làm giảm carrying amount nhưng không phải quỹ tiền. Ví dụ máy 100, residual 10, life 5 năm: khấu hao 18/năm, carrying amount 82 cuối năm đầu trước impairment.","PPE comprises long-lived tangible operating assets. Only qualifying expenditure creates an asset; cash spending is not automatically capitalized. Depreciation allocates cost less residual value over useful life; impairment tests recoverability and is a different calculation. A contra asset such as accumulated depreciation reduces carrying amount but is not a cash reserve. Equipment100, residual10, life5 years: annual depreciation18, carrying amount82 after year1 before impairment."),
    B('Tồn kho chuyển thành chi phí khi nào?|When inventory becomes expense','Mua tồn kho tạo tài sản nếu đáp ứng tiêu chí; hàng bán chuyển thành giá vốn. FIFO và bình quân phân bổ giá mua khác nhau khi giá thay đổi. IAS 2 không cho LIFO; US GAAP có thể cho phép. Khi giá trị thuần có thể thực hiện thấp hơn cost, đánh giá write-down theo chuẩn áp dụng. Không áp một chính sách cho mọi quốc gia.','Purchasing qualifying inventory creates an asset; sale transfers cost to expense. FIFO and weighted average allocate purchase costs differently. IAS 2 disallows LIFO while US GAAP may allow it. Assess write-downs under the applicable standard when recoverable selling value falls below cost.'),
    B('Depreciation khác định giá thị trường|Depreciation is not market appraisal','Khấu hao phân bổ giá trị phải khấu hao qua thời gian sử dụng. Straight-line dùng cost trừ residual rồi chia useful life. Nó không dự đoán giá bán máy mỗi năm. Impairment là câu hỏi về khả năng thu hồi; maintenance và cải tạo có thể có cách ghi nhận khác tùy bản chất.','Depreciation allocates depreciable cost across useful life. Straight-line uses cost less residual divided by life. It does not estimate each year’s resale price. Impairment concerns recoverability; repairs and improvements may receive different treatment depending on substance.'),
    B('Vốn hóa và thay đổi ước tính|Capitalization and estimates','Chi phí chỉ được vốn hóa khi đáp ứng chuẩn, không phải vì quản lý muốn tăng profit. Kéo dài useful life làm giảm expense hiện tại nhưng cần bằng chứng. Thay đổi ước tính và sửa lỗi khác nhau; ảnh hưởng thời gian và công bố cần đúng chuẩn. Khi so peers phải tách khác biệt vận hành khỏi chính sách.','Capitalize only when standards are met, not to improve profit. Longer useful lives reduce current expense but need evidence. Changes in estimates differ from error corrections and have distinct timing and disclosure treatment. Peer comparisons must separate operations from policy.')
  ],W('Mua 10 hàng giá 10 rồi 10 hàng giá 14; bán 12 hàng giá 20. Không còn chi phí khác.|Buy 10 units at 10 and 10 at 14; sell 12 at 20. Ignore other costs.','FIFO: COGS 128, tồn kho 112, lãi gộp 112. Bình quân đơn giản sau hai lần mua: unit cost 12, COGS 144, tồn kho 96, lãi gộp 96. Cùng doanh thu 240 và tiền mua 240; thời điểm ghi cost khác.|FIFO gives COGS 128, inventory 112 and gross profit 112. Average cost of 12 gives COGS 144, inventory 96 and gross profit 96. Both have revenue 240 and purchase cash 240; allocation differs.'),
    'Máy có book value thấp có nghĩa không cần capex tương lai không?|Does low machine book value mean no future capex is needed?',
    'Không. Tài sản đã khấu hao có thể sắp cần thay; book value không đo chi phí thay thế hay tình trạng kỹ thuật. Kiểm tra tuổi máy, bảo trì và maintenance capex.|No. Depreciated assets may soon need replacement; book value does not measure replacement cost or condition. Review age, maintenance and replacement needs.',{refs:['accounting']});
  add('accounting-foundations','earnings-quality',[
    B('Reported, recurring và sustainable|Reported, recurring and sustainable','Reported profit theo chuẩn có thể gồm bán tài sản hoặc tác động ước tính. Recurring profit loại khoản không thường xuyên phù hợp, nhưng một chi phí bị gọi “one-off” mỗi năm có thể là chi phí thật sự lặp lại. Sustainable earnings cần phản ánh chi phí duy trì năng lực kinh doanh và rủi ro tín dụng hợp lý.','Reported profit can include asset sales and estimate effects. Recurring profit adjusts genuine unusual items, but an expense called one-off every year may recur economically. Sustainable earnings must reflect the cost of maintaining operations and reasonable credit losses.'),
    B('Kiểm tra lợi nhuận bằng bằng chứng|Testing earnings with evidence','So revenue với receivable, inventory và cash collection nhiều kỳ; kiểm tra chính sách trả hàng, credit terms và kỳ ghi nhận. Tỷ lệ CFO/net income thấp là câu hỏi, không tự chứng minh gian lận. Negative working-capital businesses có thể thu cash tốt dù margin thấp; ngành tăng trưởng có thể dùng cash hợp lý.','Compare revenue with receivables, inventory and collections across periods; examine returns, credit terms and cutoff. Low CFO/net income prompts investigation rather than proves fraud. Negative-working-capital firms may collect well despite low margins; growing firms may legitimately consume cash.'),
    B('Điều chỉnh và ghi lại giới hạn|Adjustments and limitations','Mỗi normalization cần nêu lý do, số tiền, thuế và tác động bảng cân đối/cash. Không xóa restructuring chỉ vì không thích khoản giảm profit. Nếu thiếu disclosure, ghi khoảng ước tính và ảnh hưởng đến valuation thay vì tạo một số chính xác giả.','Every normalization needs rationale, amount, tax and balance-sheet/cash effects. Do not remove restructuring merely because it lowers profit. Missing disclosure calls for ranges and valuation sensitivity rather than false precision.')
  ],W('Net income 80 gồm lãi bán đất 30 sau thuế; CFO 25; receivable tăng 40 vì nới tín dụng.|Net income 80 includes an after-tax land-sale gain of 30; CFO is 25; receivables rose 40 after looser credit.','Lợi nhuận sau loại gain là 50, không phải 80. CFO thấp hơn vẫn cần giải thích: xem thu tiền sau kỳ, provision và điều khoản. Không tự cộng toàn bộ receivable vào cash; phải kiểm tra khả năng thu hồi.|Profit excluding the gain is 50, not 80. The remaining cash gap requires subsequent-collection, provision and contract analysis. Do not simply treat all receivables as cash; test collectability.'),
    'Một công ty tạo cash từ bán nhà xưởng. Đây có phải bằng chứng earnings hoạt động chất lượng cao?|A company generates cash by selling its factory. Does that prove high-quality operating earnings?',
    'Không. Cash bán tài sản có thể không lặp lại và làm mất năng lực tạo tiền. Phân biệt nguồn operating với investing và xem nhu cầu thuê lại hoặc thay thế.|No. Asset-sale cash may be nonrecurring and reduce earning capacity. Distinguish operating from investing sources and assess leaseback or replacement needs.',{refs:['analysis','accounting']});

  add('ethics','ethical-framework',[
    B('Luật, chuẩn mực và phán đoán|Law, standards and judgment','Luật quy định nghĩa vụ theo thẩm quyền; chuẩn nghề nghiệp và chính sách có thể nghiêm hơn. Xác định các yêu cầu thực sự áp dụng trước khi chọn hành động. Đạo đức cần xét ai chịu thiệt, thông tin có bị che giấu và quyết định có thể giải thích công khai hay không.','Applicable law, professional standards and policy can impose different requirements. Identify the rules before acting. Ethical judgment also considers who bears harm, hidden information and whether the decision can withstand transparent explanation.'),
    B('Quy trình khi bị áp lực|Responding to pressure','Ghi dữ kiện, phân biệt giả định, xác định nghĩa vụ, cân nhắc phương án và lưu lý do. Escalation phải đúng kênh, bảo mật phù hợp và tránh tiếp tục tham gia hành vi vi phạm. Ý tốt không tự làm thông tin sai trở thành chấp nhận được.','Record facts, distinguish assumptions, identify duties, compare actions and document reasons. Escalate through appropriate channels, preserve confidentiality and avoid participating in misconduct. Good intentions do not justify misleading information.')
  ],W('Quản lý yêu cầu dời expense 20 sang quý tới để đạt covenant.|Management asks to move expense of 20 into next quarter to meet a covenant.','Kiểm tra cơ sở ghi nhận, từ chối thay đổi không có căn cứ và báo người kiểm soát phù hợp. Việc này thay đổi thông tin chủ nợ dựa vào, dù cash chưa đổi.|Verify recognition, refuse unsupported changes and escalate appropriately. The shift changes information relied on by creditors even if cash is unchanged.'),
    'Vì sao “mọi người đều làm” không đủ làm căn cứ?|Why is common practice insufficient justification?', 'Tần suất không quyết định nghĩa vụ. Cần căn cứ luật, chuẩn và ảnh hưởng lên người được giao phục vụ.|Frequency does not determine duties; applicable rules and obligations to those served do.',{refs:['ethics']});
  add('ethics','mnpi',[
    B('Material và nonpublic|Material and nonpublic','Material liên quan mức quan trọng đối với quyết định nhà đầu tư hợp lý; nonpublic liên quan việc phổ biến rộng rãi. Tin từ người trong công ty có thể đáng tin nhưng chưa công khai. Không có một ngưỡng phần trăm giá chung cho mọi tình huống.','Materiality concerns importance to a reasonable investor; nonpublic concerns broad dissemination. Insider information may be reliable but private. No universal price-percentage threshold resolves every situation.'),
    B('Mosaic và giới hạn|Mosaic and its limits','Mosaic kết hợp thông tin công khai và thông tin không trọng yếu chưa công khai để tạo kết luận. Nó không hợp pháp hóa một thông tin trọng yếu bí mật chỉ vì được trộn với dữ liệu công khai. Báo compliance khi có nghi vấn, không giao dịch hộ hay gợi ý người khác giao dịch.','Mosaic combines public and nonmaterial nonpublic information. Adding public data does not cleanse material private information. Consult compliance when uncertain and avoid trading indirectly or tipping others.')
  ],W('CFO nói riêng khách lớn đã hủy hợp đồng, công ty chưa công bố.|A CFO privately says a major customer canceled, with no public announcement.','Đánh giá tính trọng yếu, ghi nhận nguồn và báo compliance; không dùng tin để bán tài khoản cá nhân hay khách. Tin đồn online không tự làm cuộc gọi riêng thành công khai.|Assess materiality, document and notify compliance; do not use it to sell personally or for clients. Online rumors do not automatically make the private facts public.'),
    'Giao dịch nhỏ có giải quyết vi phạm thông tin không?|Does small trade size resolve the information issue?', 'Không. Cơ sở thông tin và nghĩa vụ mới là điều cần đánh giá, không chỉ giá trị giao dịch.|No. The information basis and duties matter, not only trade size.',{refs:['ethics']});
  add('ethics','client-duties',[
    B('Suitability bắt đầu từ khách|Suitability begins with the client','Sản phẩm phù hợp phải khớp mục tiêu, năng lực và thái độ chịu rủi ro, thời hạn, thanh khoản và ràng buộc. Expected return cao không bù được việc khách cần tiền đúng lúc sản phẩm bị khóa. Đánh giá trong bối cảnh toàn danh mục.','Suitability matches objectives, risk capacity and tolerance, horizon, liquidity and constraints. High expected return does not offset a lockup when cash is needed. Evaluate the whole portfolio.'),
    B('Fair dealing và loyalty|Fair dealing and loyalty','Đối xử công bằng không có nghĩa mọi tài khoản nhận sản phẩm giống nhau. Phân bổ theo chính sách, suitability và điều kiện dịch vụ công bố. Ưu tiên lợi ích khách, bảo mật dữ liệu và cập nhật hồ sơ khi hoàn cảnh đổi.','Fair treatment does not mean identical investments. Allocate under policy, suitability and disclosed service terms. Prioritize clients, protect information and update their profiles as circumstances change.')
  ],W('Khách cần 500 triệu học phí sau 9 tháng, được giới thiệu quỹ khóa 3 năm.|A client needs 500 million tuition in nine months but is offered a three-year locked fund.','Giữ nguồn phù hợp cho nghĩa vụ gần trước; không dùng khoản học phí để đạt return dài hạn. Chỉ xem quỹ cho phần tài sản thực sự chịu khóa được.|Fund the near-term obligation first; tuition cash cannot support a long-horizon return objective. Consider the fund only for assets that can tolerate the lockup.'),
    'Risk tolerance cao có luôn cho phép rủi ro cao?|Does high risk tolerance always permit high risk?', 'Không. Khả năng gánh lỗ và ràng buộc thực tế có thể thấp hơn mong muốn chủ quan.|No. Financial loss capacity and actual constraints may be lower than stated willingness.',{refs:['ethics']});
  add('ethics','research-basis',[
    B('Reasonable basis là quá trình|Reasonable basis is a process','Một kết luận cần dữ liệu đáng tin, giả định phù hợp và kiểm tra giới hạn mô hình. Sử dụng báo cáo bên ngoài vẫn cần đánh giá chất lượng, cập nhật và tính phù hợp; không chuyển toàn bộ trách nhiệm sang nhà cung cấp dữ liệu.','A conclusion needs reliable data, suitable assumptions and model-limit checks. External research still requires quality, currency and relevance assessment; outsourcing does not remove responsibility.'),
    B('Giao tiếp kết quả|Communicating results','Tách fact khỏi opinion, nêu rủi ro và thay đổi phương pháp trọng yếu. Một backtest đẹp cần giải thích chi phí, universe và khả năng triển khai. Độ chính xác số thập phân không thay thế chất lượng bằng chứng.','Separate facts from opinions and disclose material risks and method changes. Attractive backtests require costs, universe and implementability context. Decimal precision does not substitute for evidence.')
  ],W('AI tạo forecast 18% nhưng không xác định nguồn doanh thu đầu vào.|An AI forecasts 18% growth but the input revenue source is unknown.','Chưa đủ cơ sở phát hành recommendation. Kiểm tra nguồn, tái tính, thử độ nhạy và lưu assumptions trước khi dùng.|The recommendation lacks an adequate basis. Verify sources, recalculate, stress assumptions and preserve documentation first.'),
    'Mô hình đúng code có nghĩa recommendation đúng không?|Does correct code make a recommendation sound?', 'Không. Dữ liệu, giả định kinh tế, suitability và giới hạn vẫn cần đánh giá.|No. Data, economic assumptions, suitability and limitations still require judgment.',{refs:['ethics']});
  add('ethics','conflicts',[
    B('Xung đột phát sinh thế nào?|How conflicts arise','Hoa hồng giới thiệu, quà tặng, sở hữu cá nhân và lương thưởng có thể làm phán đoán lệch. Nhận diện xung đột trước khi giao dịch; tránh khi phù hợp và công bố đầy đủ, rõ ràng các xung đột cần báo. Disclosure không tự chữa mọi hành vi.','Referral fees, gifts, personal holdings and compensation can bias judgment. Identify conflicts before acting, avoid where appropriate and disclose required conflicts clearly and fully. Disclosure does not cure every conduct problem.'),
    B('Ưu tiên và phân bổ|Priority and allocation','Không để giao dịch cá nhân hưởng trước quyết định của khách. Dùng preclearance và chính sách phân bổ được xác định trước; không chọn tài khoản được lợi sau khi thấy giá chạy. Ghi lại ngoại lệ có lý do phù hợp.','Personal trades should not take advantage of client decisions. Use preclearance and predetermined allocation rather than selecting favored accounts after prices move. Document legitimate exceptions.')
  ],W('Bạn biết quỹ sắp mua mạnh và muốn mua trước cho mình.|You know the fund will buy heavily and want to buy personally first.','Không đặt lợi ích cá nhân trước khách; tuân theo hạn chế và preclearance. Lợi nhuận tiềm năng từ lệnh khách là dấu hiệu xung đột rõ.|Do not place personal benefit ahead of clients; follow restrictions and preclearance. Profiting from upcoming client orders is a clear conflict.'),
    'Công bố quà tặng là đủ trong mọi trường hợp?|Is disclosing a gift always sufficient?', 'Không. Còn xét quy tắc chấp thuận và ảnh hưởng đến tính độc lập, khách và chủ lao động.|No. Approval requirements and effects on independence, clients and employer also matter.',{refs:['ethics']});

  add('quantitative','tvm',[
    B('Vì sao tiền có giá theo thời gian?|Why money has time value','Tiền hôm nay có thể đầu tư, còn tiền tương lai chịu chờ đợi và rủi ro. Future value cộng dồn; present value đi ngược về cùng ngày định giá. So sánh các dòng tiền ở cùng thời điểm và cùng đơn vị tiền.','Money today can be invested; future cash entails waiting and risk. Future value compounds and present value discounts to a common date. Compare cash flows on the same date and in the same currency.'),
    B('Lãi suất và dòng tiền phải khớp|Rates must match cash flows','Dòng tiền tháng dùng lãi tháng tương ứng; nominal và real cần nhất quán. Annuity là khoản đều theo kỳ; perpetuity là mô hình vô hạn có điều kiện. Lãi suất chiết khấu phản ánh rủi ro, không chỉ lãi ngân hàng bạn thích.','Monthly cash needs matching monthly rates; nominal and real inputs must align. Annuities have regular payments, perpetuities model an infinite stream under assumptions. Discount rates reflect risk rather than an arbitrary bank rate.')
  ],W('Nhận 110 sau một năm; suất phù hợp 10% năm.|Receive 110 in one year at an appropriate 10% annual rate.','Giá hiện tại 100. Trả 105 nghĩa lợi suất chỉ khoảng 4,76%, thấp hơn mức yêu cầu 10%.|Present value is 100. Paying 105 implies about 4.76%, below the required 10%.'),
    'Có thể dùng 12% năm trực tiếp cho mỗi tháng không?|Can 12% annual be applied directly each month?', 'Không; phải chuyển về lãi kỳ phù hợp và biết đó là nominal hay effective rate.|No; convert to the matching periodic rate and distinguish nominal from effective rates.');
  add('quantitative','probability',[
    B('Kỳ vọng khác kết quả chắc chắn|Expectation is not certainty','Expected value là trung bình có trọng số xác suất của các outcome, không nhất thiết là outcome có thể xảy ra. Variance đo độ phân tán; covariance đo cách hai biến đi cùng nhau. Tương quan không tự chứng minh nhân quả.','Expected value is a probability-weighted average and need not be an attainable outcome. Variance measures dispersion; covariance measures joint movement. Correlation alone does not establish causation.'),
    B('Cập nhật bằng chứng|Updating evidence','Xác suất có điều kiện hỏi kết quả sau khi biết một sự kiện. Bayes nối prior với độ có khả năng thấy bằng chứng trong từng trạng thái. Bỏ base rate dễ làm đánh giá quá cao một tín hiệu hiếm.','Conditional probability uses known events. Bayes combines prior probabilities with evidence likelihood under each state. Ignoring base rates can greatly overstate a rare signal.')
  ],W('40% tăng 20%, 60% giảm 10%.|A 40% chance of +20% and 60% chance of −10%.','Expected return là 2%, nhưng không kịch bản nào cho đúng 2%. Độ phân tán và mức lỗ vẫn ảnh hưởng quyết định.|Expected return is 2%, although neither scenario returns 2%. Dispersion and loss capacity still matter.'),
    'Vì sao expected return dương chưa đủ để đầu tư?|Why is a positive expected return insufficient?', 'Cần so required return, rủi ro, uncertainty của xác suất và ràng buộc người đầu tư.|Compare required return, risk, probability uncertainty and investor constraints.');
  add('quantitative','sampling',[
    B("Độ chính xác của ước lượng|Precision of an estimate","Phương sai và độ lệch chuẩn đo phân tán của dữ liệu; standard error đo biến động của estimator giữa các mẫu. Với IID observations, SE(mean)=s/√n khi dùng sample SD. Khoảng tin cậy dùng critical value nhân SE; confidence level mô tả coverage lặp lại, không phải xác suất parameter cố định nằm trong khoảng đã tính. Ví dụ mean 8%, SE 2 điểm %, critical value 2: CI 4%–12%.","Variance and standard deviation measure data dispersion; standard error measures estimator variation across samples. For IID observations, SE(mean)=s/√n using sample SD. A confidence interval uses a critical value times SE; confidence level describes repeated-sampling coverage, not a probability for a fixed parameter in an observed interval. Mean8%, SE2 percentage points, critical value2: CI4%–12%."),
    B('Population, sample và estimator|Population, sample and estimator','Population là tổng thể quan tâm; sample là phần quan sát. Estimator suy ra tham số từ mẫu và có sampling error. Mẫu lớn giảm biến động ngẫu nhiên trong điều kiện phù hợp nhưng không chữa selection bias.','Population is the target universe; a sample is observed data. An estimator infers population parameters with sampling error. Large samples can reduce random variation under suitable conditions but do not cure selection bias.'),
    B('Confidence interval và sai lệch|Confidence intervals and bias','Khoảng tin cậy phản ánh quy trình ước lượng dưới giả định, không bảo đảm tham số nằm trong mỗi khoảng đã tính. Survivorship bỏ các công ty thất bại; look-ahead dùng dữ liệu chưa có lúc quyết định. Cả hai có thể tạo kết quả đẹp giả.','Confidence levels describe a procedure under assumptions, not certainty about every computed interval. Survivorship excludes failures and look-ahead uses information unavailable at the decision time. Both can inflate results.')
  ],W('Backtest chỉ dùng 100 cổ phiếu còn trong chỉ số hôm nay cho 10 năm trước.|A ten-year backtest uses only the 100 stocks still in today’s index.','Universe đã biết người sống sót. Dùng constituent lịch sử và bao gồm delisting để giảm bias.|The universe selects known survivors. Use historical membership and include delistings.'),
    'Thêm một triệu quan sát có sửa nguồn dữ liệu sai không?|Will a million extra observations fix a biased source?', 'Không; nó có thể tạo khoảng tin cậy hẹp quanh kết luận sai.|No; it may yield narrow intervals around a biased conclusion.');
  add('quantitative','regression',[
    B('Hồi quy đang ước lượng gì?|What regression estimates','Hồi quy mô tả quan hệ có điều kiện giữa biến phụ thuộc và explanatory variables. Intercept là giá trị dự báo khi biến giải thích bằng không trong mô hình; slope là thay đổi dự báo khi một biến tăng một đơn vị, giữ biến khác cố định. Đơn vị đo rất quan trọng.','Regression estimates conditional relationships between an outcome and explanatory variables. The intercept is the model prediction at zero inputs; slopes describe changes holding other inputs fixed. Measurement units matter.'),
    B('Ý nghĩa thống kê và kinh tế|Statistical and economic significance','p-value không phải xác suất giả thuyết không đúng. Nó đánh giá dữ liệu cực đoan dưới null và giả định mô hình. Omitted variables, endogeneity, autocorrelation và structural break có thể làm suy luận sai dù R² cao.','A p-value is not the probability the null is true. It assesses extreme data under the null and model assumptions. Omitted variables, endogeneity, autocorrelation and structural breaks can invalidate inference despite high R².')
  ],W('Model ước lượng sales tăng 2 triệu khi advertising tăng 1 triệu.|A model associates one million more advertising with two million more sales.','Chưa chứng minh thêm ads tạo đúng 2 triệu sales: có thể doanh nghiệp quảng cáo khi nhu cầu vốn đã cao. Kiểm tra thiết kế nhận diện hoặc thử nghiệm.|This does not prove a causal two-million gain: advertising may rise when demand is already strong. Examine identification or experiment.'),
    'R² cao có đủ chọn model định giá không?|Is high R² enough to choose a valuation model?', 'Không; xem giả định, causal story, stability và out-of-sample performance.|No; examine assumptions, causal story, stability and out-of-sample performance.');
  add('quantitative','model-governance',[
    B('Simulation và backtest|Simulation and backtest','Simulation tạo outcome theo mô hình giả định; backtest tái hiện quyết định trên dữ liệu lịch sử. Cả hai cần thời điểm thông tin, trading cost, thanh khoản và quy tắc được định trước. Kết quả không vượt được chất lượng giả định.','Simulation generates outcomes from assumptions; backtests replay rules on historical data. Both require information timing, costs, liquidity and predefined rules. Results cannot overcome poor assumptions.'),
    B('Overfit và quản trị|Overfitting and governance','Thử nhiều tham số rồi chọn người thắng làm tăng nguy cơ may mắn. Tách train, validation và test; dùng walk-forward phù hợp. Lưu version, nguồn dữ liệu, owner, giới hạn và trigger dừng khi phân phối đổi.','Testing many settings and reporting the winner increases luck selection. Separate training, validation and tests and use suitable walk-forward methods. Record versions, sources, ownership, limits and shutdown triggers.')
  ],W('Chiến lược gross return 12%; phí và slippage 5%; benchmark 8%.|A strategy returns 12% gross, with 5% costs, versus an 8% benchmark.','Net 7% trước các điều chỉnh khác, dưới benchmark 1 điểm %. Không dùng gross alpha để quảng bá khả năng triển khai.|Net return is 7% before other adjustments, one percentage point below benchmark. Gross alpha does not establish implementable success.'),
    'Tại sao không dùng test set nhiều lần để sửa model?|Why not repeatedly tune using the test set?', 'Test set sẽ thành một phần training, làm mất kiểm chứng độc lập.|It becomes part of training and loses independence.');

  add('economics','supply-demand',[
    B('Di chuyển và dịch chuyển đường cầu|Movement versus shift','Giá của chính sản phẩm thay đổi tạo di chuyển dọc cầu, giữ yếu tố khác. Thu nhập, sở thích hoặc giá sản phẩm liên quan thay đổi có thể dịch đường cầu. Cung đổi vì đầu vào, công nghệ và công suất. Phân biệt trước khi giải thích giá và lượng.','Own-price changes move along demand holding other drivers fixed. Income, tastes and related-product prices can shift demand. Input costs, technology and capacity shift supply. Distinguish these before interpreting price and quantity.'),
    B('Elasticity và doanh thu|Elasticity and revenue','Price elasticity so phần trăm lượng với phần trăm giá. Cầu co giãn mạnh làm tăng giá dễ giảm doanh thu; nhưng lợi nhuận còn phụ thuộc contribution, không chỉ revenue. Sản phẩm thay thế và thời gian điều chỉnh ảnh hưởng độ co giãn.','Elasticity compares percentage quantity and price changes. Elastic demand can make price rises lower revenue, but profit depends on contribution too. Substitutes and adjustment time affect responsiveness.')
  ],W('Giá tăng 10%, lượng giảm 15% theo giả định.|Price rises 10% and quantity falls 15%.','Revenue mới 1,10 × 0,85 = 93,5% cũ. Kiểm tra chi phí giảm theo lượng trước khi kết luận profit.|Revenue becomes 93.5% of its old level. Examine volume-related cost savings before concluding about profit.'),
    'Doanh thu giảm sau tăng giá có chắc nhu cầu toàn thị trường giảm?|Does falling revenue after a price rise prove market demand fell?', 'Không; có thể là di chuyển dọc đường cầu do giá của công ty đổi.|No; it may be movement along demand caused by the firm’s price change.');
  add('economics','market-structure',[
    B('Các cấu trúc cạnh tranh|Competitive structures','Perfect competition có nhiều bên bán đồng nhất; monopolistic competition có khác biệt; oligopoly có ít bên phụ thuộc chiến lược; monopoly có một bên cung cấp trong thị trường định nghĩa. Phải xác định đúng thị trường, sản phẩm thay thế và địa lý.','Perfect competition has many homogeneous sellers; monopolistic competition adds differentiation; oligopoly has a few strategically interdependent firms; monopoly has one supplier in a defined market. Market boundaries and substitutes matter.'),
    B('Quyết định cận biên|Marginal decisions','Sản lượng tối ưu trong mô hình lợi nhuận đơn giản gắn marginal revenue với marginal cost trong điều kiện thích hợp. Chi phí chìm không phải chi phí tăng thêm. Doanh nghiệp có thể tiếp tục ngắn hạn dù lỗ kế toán nếu còn bù được chi phí tránh được.','Simple profit models compare marginal revenue and marginal cost under appropriate conditions. Sunk costs are not incremental. Short-run operation may continue despite accounting losses if avoidable costs are covered.')
  ],W('Khách mới trả 70; chi phí biến đổi 50; máy còn trống; định phí cũ không đổi.|A customer offers 70; variable cost is 50, capacity is spare and existing fixed costs unchanged.','Contribution 20 có thể hữu ích, nhưng kiểm tra ảnh hưởng giá khách cũ và chi phí tăng thêm khác.|Contribution of 20 can be useful, subject to price spillovers and other incremental costs.'),
    'Có ít đối thủ có chắc pricing power cao?|Do few rivals guarantee pricing power?', 'Không; substitutes, buyer power, regulation và khả năng entry có thể giới hạn giá.|No; substitutes, buyer power, regulation and entry can constrain prices.');
  add('economics','business-cycle',[
    B('Chu kỳ và mức hoạt động|Cycles and activity levels','Recovery, expansion, slowdown và contraction mô tả các pha; peak/trough là turning points, không là lịch cố định. Leading indicators gợi ý tương lai; coincident phản ánh hiện tại; lagging phản ứng sau. Dữ liệu có thể sửa và các ngành đổi khác nhau.','Recovery, expansion, slowdown and contraction describe phases; peaks and troughs are turning points, not a fixed calendar. Leading indicators signal, coincident indicators reflect current activity and lagging indicators follow. Data are revised and sectors differ.'),
    B('Tín dụng khuếch đại|Credit amplification','Tài sản thế chấp tăng giúp vay và chi tiêu; khi giá giảm, lender siết và forced selling có thể đẩy giá giảm thêm. Với doanh nghiệp chu kỳ, peak earnings không nên được giả định là mức bình thường dài hạn.','Higher collateral supports credit and spending; falling prices may tighten lending and trigger forced sales. Peak cyclical earnings should not automatically become long-run normalized profits.')
  ],W('Nhà sản xuất có margin 20% ở full capacity, lịch sử bình thường 10%.|A manufacturer earns 20% margin at full capacity versus a normal historical 10%.','Dự báo cả sản lượng và margin chuẩn hóa; định giá trên peak profit có thể làm cổ phiếu trông rẻ giả.|Normalize both volume and margins; valuation on peak profit can appear artificially cheap.'),
    'Một chỉ báo giảm có đủ kết luận suy thoái?|Does one weak indicator establish recession?', 'Không; so nhiều nguồn, revisions, breadth và thời điểm.|No; consider multiple sources, revisions, breadth and timing.');
  add('economics','policy',[
    B('Monetary và fiscal|Monetary and fiscal policy','Monetary policy tác động lãi suất, tín dụng và điều kiện tài chính; fiscal policy tác động thuế, chi tiêu và ngân sách. Kênh truyền có độ trễ và phụ thuộc kỳ vọng, cấu trúc nợ, ngân hàng và nguồn cung. Không suy ra giá cổ phiếu chỉ từ hướng lãi suất.','Monetary policy affects rates, credit and financial conditions; fiscal policy affects taxes, spending and budgets. Transmission has lags and depends on expectations, debt and supply. Rate direction alone does not determine equity prices.'),
    B('Nominal và real|Nominal and real','Nominal return đo tiền; real return đo sức mua. Lạm phát có thể tăng doanh thu danh nghĩa nhưng giảm margin khi doanh nghiệp không chuyển chi phí sang khách. Discount rate và dòng tiền phải cùng cơ sở real hoặc nominal.','Nominal returns measure money; real returns measure purchasing power. Inflation can raise nominal sales but squeeze margins without pass-through. Discount rates and cash flows must use matching real or nominal bases.')
  ],W('Lợi suất danh nghĩa 8%, lạm phát 5%.|Nominal return is 8% and inflation 5%.','Real return chính xác là 1,08/1,05 − 1 ≈ 2,86%, không đúng hoàn toàn 3%.|Exact real return is about 2.86%; subtracting gives only an approximation.'),
    'Lãi giảm nhưng giá cổ phiếu giảm có vô lý?|Is falling equity with falling rates irrational?', 'Không; earnings kỳ vọng hoặc risk premium có thể xấu đi mạnh hơn tác động chiết khấu.|No; earnings expectations or risk premiums may deteriorate more than discounting improves.');
  add('economics','fx',[
    B('Đọc quote trước khi tính|Read the quotation first','Một quote là số đơn vị đồng định giá cho một đơn vị đồng cơ sở. Đồng cơ sở tăng giá khi quote tăng theo quy ước đó. Xuất khẩu, nhập khẩu và vay ngoại tệ tạo tiếp xúc khác nhau; đồng tiền báo cáo không đủ mô tả rủi ro.','A quote states units of price currency per unit of base currency. Under that convention a higher quote means base appreciation. Exports, imports and foreign debt create different exposures; reporting currency alone is insufficient.'),
    B('Parity và thực tế|Parity and practice','Covered interest parity nối spot, forward và lãi suất trong điều kiện no-arbitrage phù hợp. Purchasing power parity liên quan mức giá dài hạn, không bảo đảm dự báo tỷ giá tháng tới. Capital controls, funding và transaction costs cần xét.','Covered interest parity links spot, forward and rates under appropriate no-arbitrage conditions. Purchasing power parity concerns relative prices over time, not a guaranteed near-term forecast. Consider controls, funding and transaction costs.')
  ],W('Doanh nghiệp nợ 1 triệu USD; tỷ giá từ 25.000 lên 26.000 VND/USD.|A firm owes USD 1 million; the rate moves from 25,000 to 26,000 VND/USD.','Nghĩa vụ quy đổi tăng 1 tỷ VND trước các yếu tố khác. Doanh thu USD có thể bù tự nhiên một phần.|The translated obligation rises by VND 1 billion before other effects. USD revenue might provide a partial natural offset.'),
    'Forward premium có chắc đồng tiền sẽ lên giá?|Does a forward premium guarantee appreciation?', 'Không; forward phản ánh điều kiện định giá và lãi suất, không là lời hứa về spot tương lai.|No; it reflects pricing and rates, not a promise about future spot.');

  add('fsa','framework',[
    B("Tách từng nguồn tạo ROE|Separate the drivers of ROE","Gross profit margin, operating margin và net profit margin trả lời các câu hỏi khác nhau về chi phí. DuPont phân rã ROE = net margin × asset turnover × equity multiplier. Ví dụ NI10, sales100, average assets50, average equity25: 10%×2×2=40%. ROE có thể tăng do leverage dù margin không đổi; phải so cả ROIC, khả năng thanh toán và chi phí vốn.","Gross profit margin, operating margin and net profit margin answer different cost questions. DuPont decomposes ROE = net margin × asset turnover × equity multiplier. NI10, sales100, average assets50, average equity25: 10%×2×2=40%. ROE can increase through leverage without margin improvement; also assess ROIC, solvency and financing costs."),
    B('Từ câu hỏi đến tỷ số|From question to ratio','Chọn tỷ số theo mục tiêu: creditor quan tâm debt service, cổ đông quan tâm lợi nhuận trên vốn và giá. Common-size loại ảnh hưởng quy mô; trend cho thấy thay đổi. So với peer cần cùng ngành, kỳ, chính sách và giai đoạn chu kỳ.','Choose ratios for the decision: creditors focus on debt service, shareholders on returns and value. Common-size removes scale; trends reveal change. Peer comparisons require consistent sectors, periods, policies and cycles.'),
    B('DuPont và nguyên nhân ROE|DuPont and ROE drivers','ROE có thể tăng do margin, asset turnover hoặc leverage. Tăng bằng nợ không giống cải thiện vận hành. Dùng số dư bình quân phù hợp khi so flow theo kỳ với tài sản hoặc vốn tại thời điểm.','ROE may rise through margin, turnover or leverage; more debt is not operating improvement. Use suitable average balances when comparing period flows with point-in-time assets or equity.')
  ],W('Net margin 10%, turnover 1,5 và equity multiplier 2.|Net margin 10%, turnover 1.5 and equity multiplier 2.','ROE theo phân rã là 30%; một phần đến từ leverage 2 lần. Cần kiểm tra nợ và sustainability.|The decomposition gives 30% ROE, partly from two-times leverage. Review debt and sustainability.'),
    'ROE cao có luôn tốt khi equity gần bằng không?|Is high ROE meaningful when equity is near zero?', 'Không; mẫu số nhỏ hoặc âm làm tỷ số dễ gây hiểu lầm.|No; a tiny or negative denominator can make the ratio misleading.',{refs:['analysis','accounting']});
  add('fsa','revenue-tax',[
    B('Revenue và expense cần đúng bản chất|Recognition must match substance','Đọc performance obligations, principal-agent, returns và estimates trước khi so tăng trưởng. Doanh thu gross và net có thể tạo quy mô khác dù kinh tế gần nhau. Expense timing thay đổi margin nên chuẩn hóa cần cả balance-sheet effects.','Read obligations, principal-agent status, returns and estimates before comparing growth. Gross and net revenue can differ greatly despite similar economics. Expense timing affects margins and balance-sheet normalization.'),
    B('Current tax và deferred tax|Current and deferred tax','Current tax liên quan khoản phải trả theo tính thuế hiện hành; deferred tax thường xuất phát temporary differences giữa tax base và carrying amount. DTA cần đánh giá khả năng sử dụng. Tax expense không bằng cash tax mọi kỳ.','Current tax reflects current taxable obligations; deferred tax usually arises from temporary differences between tax bases and carrying values. Deferred tax assets require recoverability assessment. Tax expense and cash tax can differ.')
  ],W('Accounting pretax income 100, taxable income 80, thuế suất 20%; giả sử chênh lệch tạm thời chịu thuế.|Book pretax income 100, taxable income 80, tax rate 20%; assume a taxable temporary difference.','Current tax 16 và deferred tax expense 4 tạo tổng expense 20 theo giả định; không coi cash tax thấp là giảm thuế vĩnh viễn.|Current tax 16 plus deferred tax expense 4 gives total 20 under the assumptions; low current cash tax is not necessarily a permanent saving.'),
    'Có thể xóa toàn bộ DTA để “thận trọng” không?|May you erase every deferred tax asset to be conservative?', 'Không; đánh giá căn cứ sử dụng và chuẩn áp dụng, rồi làm sensitivity hợp lý.|No; assess recoverability and applicable rules and use reasoned sensitivity.',{refs:['accounting','analysis']});
  add('fsa','assets-debt',[
    B('Tài sản hỗ trợ dòng tiền nào?|Which cash flows do assets support?','Tồn kho cần bán, receivables cần thu, PPE cần phục vụ sản xuất. Giá trị ghi sổ không tự là liquidation value. Xem useful life, impairment và tài sản bị thế chấp trước khi suy khả năng vay hoặc thu hồi.','Inventory must sell, receivables collect and PPE support production. Carrying value is not liquidation value. Examine lives, impairment and pledges before inferring funding or recovery.'),
    B('Nghĩa vụ rộng hơn bond|Obligations extend beyond bonds','Trade payables, leases, pensions và provisions cũng tạo nghĩa vụ. Một số estimate có timing bất định. Khi so leverage phải định nghĩa debt nhất quán và đọc off-balance-sheet commitments; không cộng lặp nghĩa vụ đã phản ánh.','Payables, leases, pensions and provisions also matter. Some estimates have uncertain timing. Define debt consistently for leverage and review commitments without double counting amounts already recognized.')
  ],W('Inventory 100 nhưng chỉ bán được 80, tốn chi phí bán 5; dùng mô hình NRV giản lược.|Inventory costs 100 but sells for 80 with selling costs 5; use a simple NRV model.','NRV 75; write-down 25 nếu quy định áp dụng yêu cầu. Lỗ phản ánh khả năng thu hồi, không phải dòng tiền mới chi 25.|NRV is 75; write-down is 25 if required by the applicable rule. The loss reflects recovery, not a new 25 cash outflow.'),
    'Tài sản 1.000 có đủ bảo đảm nợ 800 không?|Do assets of 1,000 prove debt of 800 is covered?', 'Không; cần loại tài sản, khả năng bán, collateral, pháp nhân và claim ưu tiên.|No; assess asset quality, saleability, collateral, entities and senior claims.',{refs:['accounting','analysis']});
  add('fsa','cash-quality',[
    B('Nguồn cash quan trọng hơn tổng|Cash sources matter','CFO từ thu khách khác cash từ vay hoặc bán tài sản. CFO cao do trì hoãn trả supplier có thể không bền. Xem factoring, customer advances và supplier finance để hiểu tính lặp lại và cách phân loại.','Customer cash differs from borrowing or asset sales. CFO boosted by delayed supplier payments may not persist. Review factoring, advances and supplier finance for recurrence and classification.'),
    B('Free cash flow cần định nghĩa|Define free cash flow','CFO trừ capex là một phép đo thông dụng nhưng không tự là FCFF trong mọi bối cảnh. FCFF và FCFE xử lý lãi, thuế và nợ khác nhau. Ghi định nghĩa trước, rồi khớp với discount rate và claim được định giá.','CFO less capex is common but not automatically FCFF. FCFF and FCFE treat interest, tax and debt differently. Define the measure and match it to discount rate and claim.')
  ],W('CFO 90, gồm payable tăng bất thường 40; capex 60.|CFO is 90 including an unusual 40 rise in payables; capex is 60.','CFO trừ capex là 30 reported, nhưng nếu payable về bình thường thì dòng tiền tương ứng có thể âm 10, giữ yếu tố khác. Cần giải thích reversal.|Reported CFO less capex is 30; normalization of payables could make the corresponding cash measure negative 10, all else equal. Analyze the reversal.'),
    'Cash tốt một kỳ có đủ chứng minh earnings tốt?|Does one strong cash period prove high earnings quality?', 'Không; xem nguồn, tính lặp lại, nhiều kỳ và chi phí duy trì.|No; examine source, recurrence, multiple periods and maintenance needs.',{refs:['analysis','accounting']});
  add('fsa','forecast',[
    B('Forecast phải có driver|Forecasts need drivers','Dự báo revenue bằng khách, price và quantity hoặc thị trường và share; forecast margin bằng cost structure. Forecast tài sản qua turnover, DSO, DIO và capex. Cách này cho biết tăng trưởng cần bao nhiêu vốn thay vì chỉ kéo net income.','Build revenue from customers, price and volume or market share; margins from costs; assets from turnover, working-capital days and capex. This reveals funding needs rather than merely extrapolating income.'),
    B('Ba báo cáo phải đóng|Statements must reconcile','Một model đầy đủ nối retained earnings, cash, debt và assets. Cash shortfall cần funding rule và interest tương ứng. Terminal assumptions phải đi cùng reinvestment đủ hỗ trợ growth, không chỉ thêm phần trăm tăng trưởng.','Link retained earnings, cash, debt and assets. Cash shortages need funding rules and related interest. Terminal growth requires supporting reinvestment rather than an isolated growth percentage.')
  ],W('Revenue từ 100 lên 120; receivables luôn bằng 20% sales.|Revenue rises from 100 to 120; receivables remain 20% of sales.','Receivables tăng từ 20 lên 24, dùng thêm cash 4 trong bridge giản lược. Growth 20 không tạo toàn bộ cash ngay.|Receivables rise from 20 to 24, using 4 of cash in the simplified bridge. Revenue growth does not all arrive as cash immediately.'),
    'Forecast revenue tăng nhưng vốn lưu động giữ nguyên có hợp lý?|Is rising revenue with unchanged working capital reasonable?', 'Chỉ khi có cơ chế như hiệu quả vòng quay hoặc thu trước; phải giải thích và kiểm chứng.|Only with a justified mechanism such as faster turnover or prepayments.',{refs:['analysis']});

  add('corporate-finance','governance',[
    B('Quyết định tài chính của doanh nghiệp|Corporate financial decisions','Finance lựa chọn đầu tư gì, huy động bằng nguồn nào và trả bao nhiêu cho chủ. Mục tiêu giá trị cần xét rủi ro, thời gian và tác động của quyền quyết định; tăng doanh thu hoặc EPS riêng lẻ không đủ.','Finance decides what to invest in, how to fund it and what to distribute. Value depends on risk, time and decision rights; revenue or EPS growth alone is insufficient.'),
    B('Xung đột giữa các bên|Stakeholder conflicts','Shareholders có residual upside; lenders muốn khả năng trả nợ; employees cần ổn định; management có KPI riêng. Đòn bẩy quá cao có thể khuyến khích equity chọn dự án rủi ro để chuyển downside cho chủ nợ. Covenant và governance giảm một phần xung đột.','Owners hold residual upside, lenders want repayment, employees stability and managers their incentives. Heavy leverage can encourage risky projects that transfer downside to creditors. Covenants and governance help constrain this.')
  ],W('Dự án thêm revenue 50 nhưng return on capital chỉ 5% khi cost of capital 9%.|A project adds 50 of sales but earns 5% on capital versus a 9% capital cost.','Tăng trưởng có thể phá giá trị nếu dòng tiền và rủi ro đúng các giả định. Hỏi vì sao công ty vẫn đề xuất và KPI nào thưởng cho quyết định.|Growth can destroy value under these assumptions. Ask why it is proposed and which incentives reward it.'),
    'Cổ đông muốn tăng nợ, chủ nợ có luôn đồng ý?|Will lenders always support shareholders seeking more debt?', 'Không; leverage mới có thể làm giảm coverage và recovery của debt cũ.|No; new leverage can weaken coverage and recovery on existing debt.',{refs:['governance','business']});
  add('corporate-finance','working-capital',[
    B("Đo thời gian vốn bị giữ|Measure cash tied up in the cycle","Khoản phải thu là quyền thu tiền; khoản phải trả là nghĩa vụ trả tiền. CCC = DIO + DSO − DPO. DIO dùng average inventory/COGS, DSO dùng average trade receivables/revenue, DPO dùng average trade payables/purchases, mỗi tỷ số nhân số ngày cùng kỳ. Nếu thiếu purchases có thể dùng COGS làm proxy có ghi chú. CCC 25 ngày (40+35−50) giảm còn 15 nếu DSO giảm 10 ngày, nhưng cần kiểm tra chi phí factoring và supplier terms.","Accounts receivable are collection rights; accounts payable are payment obligations. CCC = DIO + DSO − DPO. DIO uses average inventory/COGS, DSO average trade receivables/revenue, DPO average trade payables/purchases, each multiplied by matched period days. COGS is only a disclosed proxy when purchases are unavailable. CCC25 days (40+35−50) falls to15 if DSO falls10; check factoring costs and supplier terms."),
    B('Lợi nhuận cần được tài trợ|Profit needs funding','Bán chịu và dự trữ dùng vốn trước khi thu cash. Liquidity policy quyết định minimum cash, credit limits và nguồn dự phòng. Current ratio bỏ qua thời điểm cụ thể nên phải thêm cash forecast theo tuần hoặc tháng.','Credit sales and inventory tie up cash before collection. Liquidity policy sets minimum cash, credit limits and backup facilities. Current ratios miss timing, so use weekly or monthly cash forecasts.'),
    B('Tín dụng thương mại và chiết khấu|Trade credit and discounts','Điều khoản 2/10 net 30 nghĩa có thể giảm 2% nếu trả trong 10 ngày, còn không trả đủ ngày 30 theo điều khoản. Bỏ discount thực chất là trả chi phí để giữ tiền thêm; so annualized cost với financing alternative, có xét khả năng vay.','Terms 2/10 net 30 offer a 2% discount within ten days, otherwise full payment by day thirty. Forgoing the discount finances extra days at a cost; compare it with available funding.')
  ],W('Phải thu 60, tồn kho 45 và phải trả 30 ngày.|Receivables 60 days, inventory 45 and payables 30.','Cash conversion cycle giản lược 75 ngày. Giảm DSO 10 ngày có thể giải phóng cash nhưng cần xem tác động credit policy lên sales.|Simplified cash conversion cycle is 75 days. Cutting DSO ten days can release cash but may affect sales through credit policy.'),
    'Current ratio cao có chắc đủ trả lương ngày mai?|Does a high current ratio guarantee tomorrow’s payroll?', 'Không; current assets có thể là tồn kho chậm và phải thu chưa thu.|No; current assets may be slow inventory and uncollected receivables.');
  add('corporate-finance','npv',[
    B('Incremental after-tax cash flow|Dòng tiền tăng thêm sau thuế','NPV cộng giá trị hiện tại các dòng tiền tăng thêm và trừ vốn đầu tư. Bao gồm opportunity cost, working capital và terminal recovery; loại sunk cost đã xảy ra. Financing cost thường xử lý qua discount rate phù hợp, tránh trừ hai lần.','NPV discounts incremental cash and deducts investment. Include opportunity cost, working capital and terminal recovery; exclude sunk costs. Financing is normally reflected through the matching discount rate without double counting.'),
    B('NPV, IRR và lựa chọn loại trừ|NPV, IRR and exclusive choices','IRR là rate làm NPV bằng không, nhưng có thể nhiều nghiệm khi cash đổi dấu nhiều lần. Dự án loại trừ khác quy mô hoặc timing có thể xếp hạng IRR khác NPV. Tập trung giá trị tăng thêm và giả định rủi ro hợp lý.','IRR sets NPV to zero but may have multiple roots with changing cash-flow signs. Different scale or timing can make IRR and NPV rankings conflict. Focus on incremental value and justified risk assumptions.')
  ],W('Chi 100 hôm nay, nhận 60 cuối mỗi năm trong hai năm, discount 10%.|Pay 100 now and receive 60 at each of the next two year-ends; discount at 10%.','PV dòng thu khoảng 104,13; NPV khoảng 4,13. Dự án tạo giá trị nhỏ theo giả định, nên sensitivity chi phí và thu nhập rất quan trọng.|Inflows have PV about 104.13 and NPV 4.13. Value creation is modest, making cost and revenue sensitivity important.'),
    'Phí nghiên cứu đã chi có làm loại dự án tốt không?|Should already-spent research expense reject a good project?', 'Chi phí chìm không đổi theo quyết định hiện tại; chỉ các dòng tăng thêm liên quan cần xét.|Sunk cost does not change with today’s decision; evaluate relevant incremental flows.');
  add('corporate-finance','wacc',[
    B('Debt và equity có chi phí|Debt and equity both cost','Debt có payment theo hợp đồng và thường ưu tiên trước equity. Equity không có coupon bắt buộc nhưng nhà đầu tư vẫn đòi expected return. WACC cân chi phí theo cấu trúc vốn phù hợp, thường dùng market weights và tax treatment có căn cứ.','Debt has contractual payments and usually ranks ahead of equity. Equity has no mandatory coupon but investors still require return. WACC weights suitable capital costs, usually using market values and justified tax treatment.'),
    B('Giới hạn lợi ích nợ|Limits to debt benefits','Tax shield có thể giảm chi phí vốn nhưng phụ thuộc khả năng khấu trừ. Leverage quá cao tăng distress, agency và refinancing risk. Dự án khác rủi ro hoặc tiền tệ không nên dùng một WACC công ty cho mọi trường hợp.','Tax shields can help if deductions are usable, while high leverage raises distress, agency and refinancing risks. Projects with different risk or currency should not all use the same corporate WACC.')
  ],W('60% equity cost 12%, 40% debt cost 6%, tax 25%; giả sử tax shield sử dụng được.|60% equity at 12%, 40% debt at 6%, 25% tax; assume usable deductions.','WACC 9%: equity góp 7,2 điểm %, debt sau thuế 1,8 điểm %. Cost of equity không phải bằng không vì không trả cổ tức.|WACC is 9%: equity contributes 7.2 percentage points and after-tax debt 1.8. Equity is not free merely because no dividend is paid.'),
    'Tăng tỷ trọng nợ rẻ có làm WACC giảm vô hạn?|Does more cheap debt reduce WACC indefinitely?', 'Không; rủi ro làm cả cost of debt và equity thay đổi, cùng giới hạn khấu trừ và distress.|No; debt and equity risk costs change, as do deduction limits and distress exposure.');
  add('corporate-finance','restructuring',[
    B('M&A là mua quyền lợi nào?|What does M&A acquire?','Mua shares nhận quyền sở hữu entity với nghĩa vụ liên quan; mua assets nhận tài sản và nghĩa vụ theo cấu trúc giao dịch. Không tự coi hai cách tương đương về tax, contract transfer và liability. Synergy là lợi ích tăng thêm cần chi phí và thời gian hiện thực.','Share acquisitions buy entity ownership and associated obligations; asset deals transfer specified assets and liabilities. Tax, contract transfers and exposures differ. Synergies are incremental benefits with implementation costs and delays.'),
    B('Accretion khác tạo giá trị|Accretion versus value creation','EPS accretion có thể do financing hoặc chênh P/E chứ không phải NPV dương. So combined value sau synergy và integration cost với giá trả, premium và risk. Xem cổ đông nào giữ phần lợi ích.','EPS accretion can arise from financing or multiple differences rather than positive NPV. Compare combined value after synergy and integration costs with price, premium and risk, including who captures benefits.')
  ],W('Target đáng 100 độc lập; synergy PV 30, integration PV 10; giá mua 125.|Standalone target value 100, synergy PV 30, integration PV 10, price 125.','Giá trị nhận ròng 120, thấp hơn giá trả 5. Deal không tạo giá trị cho bên mua theo mô hình dù EPS có thể tăng.|Net value received is 120, five below price. The acquisition destroys buyer value under the model even if EPS rises.'),
    'Có được cộng synergy rồi quên chi phí tích hợp?|May synergy be added without integration costs?', 'Không; tính dòng tiền tăng thêm ròng và khả năng thực hiện.|No; use net incremental cash flows and implementation probabilities.');

  add('equity','markets-indexes',[
    B('Share và thị trường giao dịch|Shares and trading venues','Cổ phiếu là quyền lợi trong công ty; sàn là nơi giao dịch, không phải nơi tạo mọi giá trị. Primary issuance tài trợ issuer, secondary trading đổi người sở hữu. Market order ưu tiên thực hiện nhưng không bảo đảm giá; limit order giới hạn giá nhưng có thể không khớp.','Shares are company claims; exchanges facilitate trading. Primary issuance funds issuers and secondary trades change owners. Market orders prioritize execution without price guarantees; limit orders constrain price but may not execute.'),
    B('Chỉ số không trung lập hoàn toàn|Index rules affect exposure','Price-weighted, market-cap và equal-weight tạo tỷ trọng khác. Rebalancing, float adjustment và inclusion rules quyết định concentration và turnover. Benchmark cần phù hợp mandate, không chọn sau khi thấy kết quả.','Price, market-cap and equal weighting produce different exposures. Rebalancing, float and membership rules affect concentration and turnover. Benchmarks should match mandates and be chosen before results.')
  ],W('Hai mã giá 10 và 100, cùng số cổ phần; price-weighted nghiêng về mã 100.|Two stocks priced 10 and 100 have equal shares; a price-weighted index emphasizes the 100 stock.','Giá mỗi share cao không tự chứng minh công ty tốt hơn. Quy tắc chỉ số quyết định exposure; split có thể cần điều chỉnh divisor.|A higher share price does not imply a better company. Index rules determine exposure, and splits can require divisor adjustments.'),
    'Limit order có bảo đảm mua được không?|Does a limit order guarantee purchase?', 'Không; nó giới hạn giá chấp nhận, không bảo đảm thanh khoản hay khớp lệnh.|No; it limits acceptable price rather than guaranteeing execution.');
  add('equity','industry-moat',[
    B('Từ ngành đến firm economics|Industry to firm economics','Xác định thị trường thực, rival, substitutes và switching. Công ty tốt trong ngành khó vẫn có thể tạo lợi thế, nhưng phải chứng minh bằng margins, retention và incremental returns. Không dùng narrative thương hiệu thay cho bằng chứng.','Define the actual market, rivals, substitutes and switching. Strong firms can outperform difficult industries, but margins, retention and incremental returns must support the claim. Brand narratives are not evidence.'),
    B('Lợi thế có bị định giá hết?|Is advantage fully priced?','Moat kéo dài thời gian excess returns nhưng giá cổ phiếu có thể đã giả định moat hoàn hảo. Dự báo erosion của ROIC, thị phần và runway thay vì gắn một premium cố định cho mọi công ty nổi tiếng.','Moats can extend excess returns, but price may already assume perfection. Model ROIC erosion, share and reinvestment runway instead of applying a fixed premium to famous firms.')
  ],W('ROIC 25% nhưng cơ hội tái đầu tư chỉ 2% vốn mỗi năm.|ROIC is 25%, but only 2% of capital can be reinvested annually.','Chất lượng vốn hiện có cao nhưng runway nhỏ. Không tự dự báo tăng trưởng mạnh từ ROIC cao đơn lẻ.|Existing capital is productive but the runway is limited. High ROIC alone does not justify rapid growth.'),
    'Thị phần tăng do giảm giá có chứng minh moat mạnh hơn?|Does discount-driven share growth prove a stronger moat?', 'Chưa; xem contribution, retention và chi phí duy trì thị phần.|Not necessarily; examine contribution, retention and the cost of maintaining share.');
  add('equity','forecast-roic',[
    B('Revenue và reinvestment cùng đi|Revenue and reinvestment move together','Forecast bottom-up dùng price, volume, khách và retention. Sales tăng thường đòi working capital, capacity hoặc intangible investment. Growth có giá trị khi incremental returns phù hợp vượt cost of capital, không chỉ vì EPS tăng.','Bottom-up forecasts use price, volume, customers and retention. Growth often needs working capital, capacity or intangible investment. Value depends on suitable incremental returns above capital cost rather than EPS alone.'),
    B('ROIC và economic profit|ROIC and economic profit','ROIC nối NOPAT với invested capital nhất quán. Economic profit so NOPAT với charge cho vốn sử dụng. Accounting policies, goodwill và acquired intangibles ảnh hưởng so sánh; nêu rõ điều chỉnh và không tùy tiện loại tài sản.','ROIC relates NOPAT to consistently defined invested capital. Economic profit subtracts a capital charge. Policies, goodwill and acquired intangibles affect comparisons; disclose adjustments rather than arbitrarily removing assets.')
  ],W('NOPAT 15, invested capital 100, WACC 10%.|NOPAT 15, invested capital 100, WACC 10%.','ROIC 15%; capital charge 10; economic profit 5. Cần đánh giá khả năng duy trì và tái đầu tư ở return này.|ROIC is 15%, capital charge 10 and economic profit 5. Assess durability and reinvestment at that return.'),
    'ROIC cũ cao có bảo đảm dự án mới cũng tốt?|Do strong historical returns guarantee new project returns?', 'Không; incremental investment có thể ở thị trường hoặc công nghệ khác.|No; new investments may face different markets and technologies.');
  add('equity','valuation',[
    B('Chọn claim và cash flow|Choose claim and cash flow','DDM định giá phân phối cho cổ đông; FCFE định giá dòng có thể dành cho equity sau debt needs; FCFF định giá hoạt động trước phân phối cho nhà cung cấp vốn. Dùng cost of equity cho equity flows, WACC phù hợp cho firm flows.','DDM values shareholder distributions; FCFE cash available to equity after debt needs; FCFF operations before capital-provider distributions. Match equity flows with equity costs and firm flows with a suitable WACC.'),
    B('Relative valuation cần comparability|Relative valuation needs comparability','P/E dùng equity earnings; EV/EBITDA dùng hoạt động trước financing nhưng bỏ capex, taxes và working capital. Peer thấp multiple có thể phản ánh risk hoặc growth thấp. Terminal growth cần thấp hơn discount rate trong perpetuity ổn định.','P/E uses equity earnings; EV/EBITDA compares operations before financing but omits capex, tax and working capital. Low multiples can reflect low growth or high risk. Stable perpetuities require growth below the discount rate.')
  ],W('Dividend năm tới 3, cost of equity 10%, stable growth 4%.|Next dividend 3, equity cost 10%, stable growth 4%.','Gordon value 50 trong giả định tăng ổn định vô hạn và phân phối phù hợp. Không dùng nếu transition, leverage hoặc payout còn biến động mạnh.|Gordon value is 50 under stable perpetual growth and suitable distributions; it is inappropriate for unstable transitions, leverage or payout.'),
    'EBITDA có phải free cash flow?|Is EBITDA free cash flow?', 'Không; còn thuế, capex, vốn lưu động và các khoản khác.|No; tax, capex, working capital and other flows remain.');
  add('equity','memo-risk',[
    B('Giá trị là một khoảng|Value is a range','Forecast có uncertainty; dùng scenario nhất quán, sensitivity và embedded expectations từ giá hiện tại. Margin of safety là khoảng đệm dựa phân tích, không một phần trăm cố định bảo đảm không mất tiền.','Forecasts are uncertain; use coherent scenarios, sensitivities and price-implied expectations. A margin of safety is an analytical buffer, not a fixed percentage guaranteeing no loss.'),
    B('Catalyst và thesis breaker|Catalysts and thesis breakers','Catalyst là sự kiện có thể giúp market nhận ra giá trị; thesis breaker là dữ kiện làm cơ chế tạo giá trị không còn đúng. Theo dõi driver trước price và ghi rõ điều kiện thay đổi quyết định.','Catalysts may reveal value; thesis breakers undermine the value mechanism. Monitor operating drivers as well as price and state conditions for changing the decision.')
  ],W('Base value 100, bear 50, market 80; thesis dựa vào giữ khách 95%.|Base value 100, bear 50, market 80; thesis requires 95% retention.','Upside base 25% nhưng downside bear 37,5%. Nếu retention rơi cấu trúc xuống 85%, phải cập nhật model trước khi gọi cổ phiếu rẻ hơn.|Base upside is 25%, bear downside 37.5%. Structural retention deterioration to 85% requires a new model before declaring the stock cheaper.'),
    'Giá giảm luôn làm margin of safety tăng?|Does a lower price always improve safety?', 'Chỉ nếu value estimate và risk không xấu đi tương ứng hoặc mạnh hơn.|Only if value and risk have not deteriorated as much or more.');

  add('fixed-income','structures-yields',[
    B('Bond là tập hợp quyền dòng tiền|Bonds are cash-flow claims','Face value, coupon, maturity, currency và covenant mô tả nghĩa vụ issuer. Fixed-rate, floating-rate, zero-coupon và callable có dòng tiền khác. Coupon rate là mức chi trả trên face, không phải return nhà đầu tư tại mọi giá.','Face, coupon, maturity, currency and covenants define issuer obligations. Fixed, floating, zero-coupon and callable structures differ. Coupon rate is a payment rate on face, not the investor’s return at every price.'),
    B('YTM và realized return|YTM and realized return','Price bằng PV dòng tiền với rate phù hợp. YTM là internal rate theo promised cash flows; realized return còn phụ thuộc default, bán trước hạn và reinvestment. Clean price loại accrued interest; settlement thường xét full price.','Price discounts cash at suitable rates. YTM is the internal rate on promised flows; realized returns depend on default, early sale and reinvestment. Clean price excludes accrued interest; settlement uses the full amount.')
  ],W('Zero-coupon face 1.000 đáo hạn một năm, giá 950.|A one-year zero-coupon pays 1,000 and costs 950.','Promised yield khoảng 5,26% nếu trả đầy đủ; khác coupon 0%. Credit risk có thể làm realized return thấp hơn.|Promised yield is about 5.26% if paid, despite a zero coupon. Credit risk can reduce realized return.'),
    'Bond coupon 10% luôn lời hơn coupon 5%?|Does a 10% coupon always outperform a 5% coupon?', 'Không; còn price, maturity, credit và reinvestment.|No; price, maturity, credit and reinvestment matter.');
  add('fixed-income','spot-curve',[
    B('Ba đường cong khác nhau|Three different curves','Spot rate chiết khấu một khoản nhận ở ngày xác định; par yield làm coupon bond có giá par; forward rate là rate ngụ ý cho giai đoạn tương lai từ cấu trúc hiện tại. Không thay các khái niệm cho nhau.','A spot rate discounts a single dated payment; par yield prices a coupon bond at par; a forward is an implied future-period rate from today’s term structure. They are not interchangeable.'),
    B('Bootstrap và no-arbitrage|Bootstrapping and no-arbitrage','Dùng giá công cụ ngắn để suy discount factor, rồi tách PV coupon đã biết khỏi bond dài để tìm factor tiếp. Forward nối các discount factors theo quy ước compounding nhất quán. Forward không phải dự báo chắc chắn.','Infer short discount factors first, then strip known coupon PV from longer bonds. Forwards connect discount factors using consistent compounding. An implied forward is not a certain forecast.')
  ],W('Spot một năm 4%, hai năm 5%, annual compounding.|One-year spot 4%, two-year spot 5%, annual compounding.','Forward năm thứ hai bằng 1,05²/1,04 − 1 ≈ 6,01%. Đây là rate ngụ ý bởi giá, không bảo đảm lãi năm tới.|The second-year forward is about 6.01%, implied by current prices rather than guaranteed next-year rates.'),
    'Dùng YTM một bond cho mọi dòng tiền có luôn đúng curve valuation?|Is one bond’s YTM always the right curve discount rate?', 'Không; mỗi maturity có thể có spot rate khác.|No; different payment dates may have different spot rates.');
  add('fixed-income','duration-convexity',[
    B('Duration đo gì?|What duration measures','Modified duration xấp xỉ phần trăm price change khi yield thay đổi nhỏ. Macaulay duration là thời gian nhận PV bình quân; effective duration xử lý cash flow phụ thuộc rate bằng repricing. Chọn measure theo cấu trúc bond.','Modified duration approximates percentage price change for small yield changes. Macaulay is PV-weighted payment time; effective duration reprices rate-dependent cash flows. Choose the measure for the structure.'),
    B('Convexity và curve risk|Convexity and curve risk','Convexity thêm độ cong vào xấp xỉ tuyến tính. Parallel duration không nắm hết steepening hoặc twisting; key-rate durations phân rã theo vùng curve. Callable bonds có thể đổi dòng tiền và convexity khi rate đổi.','Convexity adds curvature to the linear approximation. Parallel duration misses steepening and twists; key-rate durations split curve exposures. Callable cash flows and convexity can change with rates.')
  ],W('Modified duration 6, yield tăng 0,50 điểm %, bỏ convexity.|Modified duration is 6; yield rises 0.50 percentage points, ignoring convexity.','Price giảm xấp xỉ 3%. Nhập 0,005 chứ không 0,50 cho biến yield dạng thập phân.|Price falls about 3%. Use 0.005, not 0.50, for the decimal yield change.'),
    'Duration match có loại hết curve risk?|Does duration matching eliminate all curve risk?', 'Không; nonparallel shifts, convexity, credit và cash-flow changes còn lại.|No; nonparallel shifts, convexity, credit and changing cash flows remain.');
  add('fixed-income','credit',[
    B('Default probability và recovery|Default probability and recovery','Credit loss phụ thuộc khả năng default, exposure và loss given default. Recovery cần waterfall theo collateral và priority, không chỉ rating. Credit analysis dự báo cash đủ trả debt, refinancing và downside.','Credit loss depends on default probability, exposure and loss given default. Recovery follows collateral and priority rather than rating alone. Analyze debt-service cash, refinancing and downside.'),
    B('Spread chứa nhiều thành phần|Spreads contain several components','Credit spread còn bù liquidity, uncertainty và risk premium. Spread tăng có thể làm price giảm dù chưa default; duration của spread và rate cần tách để hedge đúng. Rating thay đổi thường không theo đúng thời gian market price.','Spreads compensate for liquidity, uncertainty and risk premiums too. Widening reduces prices before default; distinguish spread and rate duration for hedging. Ratings and prices adjust on different schedules.')
  ],W('Default probability một năm 3%, exposure 100, recovery 40%.|One-year default probability 3%, exposure 100, recovery 40%.','Expected loss giản lược 1,8. Không tự coi 180 bps là fair spread vì còn timing, discounting, liquidity và risk premium.|Simplified expected loss is 1.8, not automatically a fair 180-bps spread because timing, discounting, liquidity and risk premiums remain.'),
    'Secured bond có bảo đảm không mất tiền?|Does security guarantee no loss?', 'Không; collateral có thể thiếu giá trị hoặc tốn chi phí, thời gian thu hồi.|No; collateral may be insufficient or costly and slow to realize.');
  add('fixed-income','portfolio-hedge',[
    B('Cash-flow matching và immunization|Cash-flow matching and immunization','Cash-flow matching tìm khoản thu khớp nghĩa vụ; immunization dùng duration và PV phù hợp để hạn chế tác động rate dưới giả định. Cần theo dõi curve, reinvestment và thay đổi liability, không chỉ match một lần.','Cash-flow matching aligns receipts with liabilities; immunization uses suitable PV and duration to reduce rate effects under assumptions. Monitor curves, reinvestment and liability changes rather than matching once.'),
    B('Hedge phải đo theo tiền|Measure hedge exposure in money','Dollar duration hoặc DV01 đo độ nhạy tiền. Hedge futures còn conversion factor, cheapest-to-deliver và basis. Một hedge rate không tự hedge spread hoặc default; collateral và margin cần liquidity riêng.','Dollar duration or DV01 measures cash sensitivity. Futures hedges involve conversion factors, cheapest-to-deliver and basis. Rate hedges do not automatically hedge spread or default, and margin needs separate liquidity.')
  ],W('Liability PV 100, duration 8; assets PV 100, duration 5.|Liabilities have PV 100 and duration 8; assets PV 100 and duration 5.','Funding balance bằng nhau nhưng duration gap còn lớn. Khi yield giảm nhỏ, liability tăng nhiều hơn assets theo xấp xỉ.|PV funding matches, but duration does not. A small rate decline increases liabilities more than assets in the approximation.'),
    'Trái phiếu giữ đến hạn hết rủi ro?|Does holding to maturity remove risk?', 'Không; default, reinvestment, inflation và khả năng phải bán để trả nghĩa vụ còn tồn tại.|No; default, reinvestment, inflation and forced-sale needs remain.');

  add('derivatives','payoff-arbitrage',[
    B('Underlying, notional và value|Underlying, notional and value','Derivative lấy giá trị từ underlying hoặc biến tham chiếu. Notional là quy mô để tính payment, không nhất thiết là market value hay số tiền tối đa có thể mất. Long và short có quyền/nghĩa vụ ngược; xác định bên nào trước khi tính.','A derivative references an asset or variable. Notional determines payment scale rather than necessarily market value or maximum loss. Long and short positions have opposite rights or duties; identify the side first.'),
    B('Payoff, profit và replication|Payoff, profit and replication','Payoff là giá trị hợp đồng tại thời điểm xét; profit còn premium và các chi phí liên quan. Replication dùng portfolio có dòng tiền tương đương để suy giá trong điều kiện no-arbitrage. Financing, shorting và transaction constraints có thể giới hạn giao dịch thực tế.','Payoff is contract value at the specified time; profit also includes premiums and costs. Replication uses equivalent cash flows to infer no-arbitrage prices. Funding, shorting and trading constraints limit practical arbitrage.')
  ],W('Long call strike 100, premium 8, underlying đáo hạn 115; bỏ time value của premium.|Long call strike 100, premium 8, terminal underlying 115; ignore premium financing.','Payoff 15, profit 7. Tại giá 105, payoff dương 5 nhưng profit âm 3.|Payoff is 15 and profit 7. At 105, payoff is positive 5 but profit negative 3.'),
    'Notional 1 triệu có nghĩa phải trả ngay 1 triệu?|Does one million notional mean paying one million immediately?', 'Không; xem loại hợp đồng, payment, premium, margin và exposure.|No; examine contract payments, premiums, margin and exposure.');
  add('derivatives','forwards-futures',[
    B('Forwards và futures|Forwards and futures','Forward thường thỏa thuận OTC cho giao dịch tương lai; futures chuẩn hóa và mark-to-market qua cơ chế clearing. Forward price lúc ký và forward value sau ký khác nhau. Margin tạo nhu cầu cash dù hedge kinh tế đúng.','Forwards are usually negotiated OTC; futures are standardized and marked to market through clearing arrangements. Initial forward price and later contract value differ. Margin creates cash needs even for economically sensible hedges.'),
    B('Cost of carry|Chi phí nắm giữ','Giá kỳ hạn liên kết spot, financing, income và storage theo tài sản. Convenience yield của hàng hóa phản ánh lợi ích sở hữu vật chất trong mô hình. Không xem mọi chênh forward-spot là dự báo thị trường chắc chắn.','Forward pricing links spot, financing, income and storage according to the asset. Commodity convenience yield captures benefits of physical ownership in the model. Forward-spot differences are not certain price forecasts.')
  ],W('Tài sản không trả income giá 100, simple funding một năm 5%, giả sử không phí và no-arbitrage.|An income-free asset costs 100 with simple one-year funding 5%; assume no costs and no-arbitrage.','Giá forward lý thuyết 105 theo quy ước này. Sau ký, value có thể đổi vì spot và rates; initial fair value không phải notional 105.|The theoretical forward price is 105 under this convention. Its value changes afterward; initial fair value is not the 105 notional price.'),
    'Hedge futures có thể cần cash khi underlying đang tăng giá trị không?|Can a futures hedge need cash while the underlying gains value?', 'Có; short futures có thể bị margin call trong khi lãi underlying chưa thành tiền.|Yes; short futures can require margin while underlying gains remain unrealized.');
  add('derivatives','options-greeks',[
    B('Call, put và bất đối xứng|Calls, puts and asymmetry','Call cho người mua quyền mua; put quyền bán theo điều khoản. Người mua trả premium để có quyền, người bán nhận premium và gánh nghĩa vụ. American và European mô tả exercise timing, không phải địa lý.','A call grants a right to buy and a put to sell under contract terms. Buyers pay premiums for rights; sellers accept obligations. American and European describe exercise timing, not geography.'),
    B('Greeks là độ nhạy cục bộ|Greeks are local sensitivities','Delta đo thay đổi theo underlying, gamma đo thay đổi delta, vega theo volatility, theta theo thời gian. Hedge delta cần cập nhật và không xóa gamma hay jump risk. Put-call parity cần cùng strike, maturity và điều kiện phù hợp.','Delta measures underlying sensitivity, gamma delta changes, vega volatility and theta time. Delta hedges need updating and do not eliminate gamma or jumps. Put-call parity needs matching terms and suitable assumptions.')
  ],W('Call delta 0,6, hợp đồng đại diện 100 shares; bạn long 10 hợp đồng.|A call has delta 0.6 and multiplier 100; you own ten contracts.','Share-equivalent delta là 600. Short khoảng 600 shares hedge delta tại thời điểm này, chưa xét cost, gamma và thay đổi market.|Equivalent delta is 600 shares. Shorting about 600 shares hedges current delta before costs, gamma and market changes.'),
    'Mua put có bảo vệ miễn phí cho cổ phiếu?|Does a put provide free equity protection?', 'Không; premium làm giảm return và bảo vệ phụ thuộc strike, maturity, terms.|No; premium reduces return and protection depends on strike, maturity and terms.');
  add('derivatives','swaps',[
    B('Swap là đổi chuỗi payment|Swaps exchange payment streams','Interest-rate swap thường đổi fixed và floating trên notional; notional có thể không trao đổi. Currency swap có thể trao principal tùy cấu trúc. Fair fixed rate làm PV hai legs cân bằng khi khởi tạo theo giả định giá thị trường.','Interest-rate swaps exchange fixed and floating payments on notional, often without principal exchange. Currency swaps may exchange principal. At inception a fair fixed rate equates leg PVs under market assumptions.'),
    B('Ai chịu tăng lãi?|Who benefits from rising rates?','Pay-fixed/receive-floating thường tăng giá trị khi rates tăng, giữ yếu tố khác. Value là chênh PV legs, không cộng dòng nhận mà bỏ dòng trả. Reset timing, collateral, counterparty và basis cần được xét.','Pay-fixed/receive-floating generally gains from rising rates, all else equal. Value is the difference between leg PVs, not receipts alone. Consider reset timing, collateral, counterparty and basis.')
  ],W('Notional 10 triệu, fixed 4%, floating kỳ 5%, accrual 0,5 năm; giả sử net settlement.|Notional 10 million, fixed 4%, floating 5%, accrual half a year; assume net settlement.','Pay-fixed/receive-floating nhận ròng 50.000 kỳ đó. Đây là cash settlement, chưa phải tổng market value còn lại.|The fixed payer receives net 50,000 for that period. This is settlement, not the full remaining market value.'),
    'Swap fair value bằng 0 nghĩa không có risk?|Does zero initial fair value mean no risk?', 'Không; rate, basis, liquidity và counterparty exposure có thể phát sinh.|No; rate, basis, liquidity and counterparty exposures can develop.');
  add('derivatives','hedge-design',[
    B('Bắt đầu từ exposure|Start with the exposure','Xác định biến gây thiệt hại, quy mô, ngày và điều kiện. Chọn hedge theo mục tiêu cash-flow ổn định, value hoặc tail protection. Không tăng notional chỉ để có forecast lãi lớn; overhedge tạo exposure mới.','Identify the harmful variable, amount, date and conditions. Choose hedges for cash stability, value or tail protection. Increasing notional to chase forecasts can create overhedging and new exposure.'),
    B('Hiệu quả kinh tế và thanh khoản|Economics and liquidity','Hedge có thể bù giá trị cuối kỳ nhưng tạo margin call trước đó. Basis risk xuất hiện khi underlying hedge không khớp exposure. Lập limit, collateral buffer và trigger điều chỉnh khi exposure thay đổi.','A hedge may offset final value while requiring interim margin. Basis risk arises when the hedge reference differs from the exposure. Set limits, collateral buffers and adjustment triggers.')
  ],W('Nhà nhập khẩu cần USD 500.000 sau ba tháng nhưng mua forward 800.000.|An importer needs USD 500,000 in three months but buys 800,000 forward.','500.000 có thể hedge nghĩa vụ; 300.000 dư là vị thế FX mới nếu không có exposure khác. Cần khớp amount và timing.|The first 500,000 may hedge the liability; the extra 300,000 creates a new FX position without other exposure. Match amount and timing.'),
    'Hedge lỗ có nghĩa quyết định sai?|Does a losing hedge mean the decision was wrong?', 'Không; đánh giá cùng exposure gốc và mục tiêu, cộng cost và residual risk.|No; evaluate it with the original exposure, objective, cost and residual risk.');

  add('alternatives','features-fees',[
    B('Sở hữu qua fund|Ownership through funds','Limited partners cung cấp vốn; general partner quản lý theo thỏa thuận. Commitment không bằng NAV hay cash đã gọi. Lockup, capital calls và distributions khiến liquidity khác quỹ giao dịch hàng ngày.','Limited partners provide capital; general partners manage under agreements. Commitment differs from NAV and drawn capital. Lockups, calls and distributions create liquidity needs unlike daily-traded funds.'),
    B('Phí cần đọc toàn bộ waterfall|Read the whole fee waterfall','Management fee có thể tính trên committed hoặc invested capital. Carry phụ thuộc hurdle, catch-up, clawback và deal-by-deal hay whole-fund terms. Net return của LP mới phản ánh kinh nghiệm sau phí.','Management fees may use committed or invested capital. Carry depends on hurdles, catch-ups, clawbacks and deal versus whole-fund terms. LP net return reflects the post-fee experience.')
  ],W('Capital 100, profit 20; giả sử carry đơn giản 20% lợi nhuận, không fee khác.|Capital 100 and profit 20; assume simple 20% profit carry and no other fees.','Carry 4, LP profit 16. Không áp ví dụ này cho hợp đồng có hurdle và catch-up khác.|Carry is 4 and LP profit 16. Different hurdle and catch-up terms require different calculations.'),
    'Cam kết 1 triệu nhưng chưa được gọi có cần dự trữ liquidity?|Does an undrawn one-million commitment need liquidity planning?', 'Có; capital calls có thời hạn và có thể đến khi thị trường xấu.|Yes; calls have deadlines and can arrive in stressed markets.');
  add('alternatives','real-assets',[
    B('Real estate kiếm tiền từ đâu?|How property earns','Thu nhập thuê trừ operating expenses tạo NOI theo định nghĩa phù hợp, trước financing và một số capital costs. Occupancy, rent reset, maintenance và location quyết định cash. Giá trị đất tăng không thay thế kiểm tra rent collection.','Rent less relevant operating expenses produces NOI before financing and certain capital costs. Occupancy, lease resets, maintenance and location determine cash. Land appreciation does not substitute for collecting rent.'),
    B('Infrastructure và hợp đồng|Infrastructure and contracts','Doanh thu có thể từ user-pay, availability hoặc regulation; từng cách chuyển demand risk khác. Construction, concession length, inflation pass-through và chính trị ảnh hưởng giá trị. Leverage làm equity nhạy hơn asset cash.','Revenue may be user-pay, availability-based or regulated, allocating demand risk differently. Construction, concession life, inflation pass-through and politics affect value. Leverage amplifies equity sensitivity.')
  ],W('NOI ổn định 6, cap rate 6%; bỏ adjustment khác.|Stable NOI 6 and capitalization rate 6%; ignore other adjustments.','Giá trị đơn giản 100. Cap rate lên 7% với NOI không đổi làm giá trị còn 85,71; debt khiến equity giảm mạnh hơn tỷ lệ tài sản.|Simple value is 100. At a 7% cap rate and unchanged NOI, value falls to 85.71; debt magnifies equity losses.'),
    'NOI có phải cash cho chủ sau mọi chi phí?|Is NOI cash available to owners after every cost?', 'Không; cần financing, taxes, capex và reserve theo cấu trúc.|No; financing, tax, capex and reserves still matter.');
  add('alternatives','private-capital',[
    B('VC, growth, buyout và credit|VC, growth, buyout and credit','VC tài trợ sớm với rủi ro sản phẩm; growth capital giúp mở rộng; buyout thường mua kiểm soát và có thể dùng leverage; private credit cung cấp nghĩa vụ debt theo điều khoản. Không xem mọi private investment là cùng mức risk.','VC funds early product risk; growth capital expansion; buyouts control and potentially leverage; private credit contractual debt. Private investments do not all share one risk profile.'),
    B('Giá trị và quyền trong term sheet|Value and term-sheet rights','Pre-money/post-money, liquidation preference, anti-dilution và quyền kiểm soát làm phân bổ outcome khác headline ownership. Exit cần người mua, financing và timing; tăng EBITDA không bảo đảm multiple exit giữ nguyên.','Pre/post-money valuation, liquidation preference, anti-dilution and control rights alter outcomes beyond headline ownership. Exits depend on buyers, financing and timing; EBITDA growth does not guarantee the same exit multiple.')
  ],W('Pre-money 8 triệu; equity mới 2 triệu, giả sử cùng quyền và không claim khác.|Pre-money 8 million and new equity 2 million, equal rights and no other claims.','Post-money 10 triệu; investor 20%. Nếu preference khác thì 20% không có nghĩa mọi exit luôn chia đúng 20%.|Post-money is 10 million and ownership 20%. Preferences can make exit proceeds differ from a simple 20% allocation.'),
    'Debt paydown có tăng equity dù EV không đổi?|Can debt repayment raise equity when EV is unchanged?', 'Có, nếu cash tạo để giảm nợ không bị bù bởi điều chỉnh khác; phải theo toàn bộ cash bridge.|Yes, subject to the full cash bridge and offsetting changes.');
  add('alternatives','hedge-commodities',[
    B('Hedge fund mô tả cấu trúc, không đảm bảo hedge|Hedge funds are not guaranteed hedges','Long/short, market-neutral, event-driven và macro có nguồn return khác. Gross/net exposure không nắm hết factor, leverage và liquidity. Short positions có borrow cost, recall và loss profile khác long.','Long/short, market-neutral, event-driven and macro strategies differ. Gross/net exposure misses factors, leverage and liquidity. Shorts have borrowing costs, recall risk and asymmetric losses.'),
    B('Commodity exposure khác nắm cổ phiếu|Commodity exposure differs from equities','Futures return chịu spot changes, curve/roll và collateral return theo cấu trúc. Contango có thể làm roll bất lợi cho long, nhưng total return còn phụ thuộc các yếu tố khác. Kho, seasonality và supply shocks quan trọng.','Futures exposure combines spot changes, curve or roll effects and collateral returns according to structure. Contango can hurt long rolls, but total return has other components. Storage, seasonality and supply shocks matter.')
  ],W('Long oil futures trong khi spot không đổi nhưng phải roll sang hợp đồng đắt hơn.|You hold oil futures with unchanged spot but roll into a more expensive contract.','Return có thể âm do curve/roll và costs. Không suy ETF futures luôn bám spot hoàn hảo.|Returns can be negative from curve effects and costs; a futures vehicle need not perfectly track spot.'),
    'Market-neutral hết risk?|Is market-neutral risk-free?', 'Không; factor mismatch, leverage, liquidity và tail risk vẫn có.|No; factor mismatch, leverage, liquidity and tail risk remain.');
  add('alternatives','valuation-risk',[
    B('Giá ít cập nhật không nghĩa ít rủi ro|Stale prices do not mean low risk','Appraisal và model valuation có thể làm return mượt, giảm volatility quan sát và correlation. Exposure kinh tế vẫn tồn tại khi không có giao dịch. Đánh giá valuation policy, independent checks và uncertainty range.','Appraisal and model prices can smooth returns and depress measured volatility and correlation. Economic exposure remains without trading. Review policies, independent checks and valuation ranges.'),
    B('IRR, multiple và liquidity|IRR, multiples and liquidity','IRR nhạy timing; money multiple không xét thời gian. So vintages, fees, cash calls và distributions. Không gộp các fund IRR bằng trung bình đơn giản để suy IRR danh mục.','IRR is timing-sensitive; money multiples ignore time. Compare vintages, fees, calls and distributions. Averaging fund IRRs does not produce portfolio IRR.')
  ],W('Đầu tư 100, nhận 150 sau một năm hoặc sau năm năm.|Invest 100 and receive 150 after one year or five years.','Cả hai multiple 1,5; annualized return khoảng 50% và 8,45%. Cùng multiple không cùng hiệu quả theo thời gian.|Both have 1.5 multiples; annualized returns are 50% and about 8.45%. Equal multiples do not mean equal time-adjusted performance.'),
    'NAV ổn định có đủ làm tài sản đáp ứng chi tiền tháng tới?|Does stable NAV make an asset suitable for next month’s payment?', 'Không; redemption, market liquidity và valuation uncertainty cần xét.|No; redemption terms, market liquidity and valuation uncertainty matter.');

  add('portfolio','ips',[
    B('IPS biến mục tiêu thành quy tắc|IPS turns goals into rules','Investment Policy Statement ghi mục tiêu return, risk và constraints về time, liquidity, tax, legal và circumstances. Phân biệt khả năng chịu lỗ với mong muốn chịu lỗ. Target return phải xét feasibility chứ không chỉ số khách yêu cầu.','An IPS documents return and risk goals plus time, liquidity, tax, legal and special constraints. Distinguish loss capacity from willingness. Required returns need feasibility analysis, not merely a requested target.'),
    B('Danh mục phục vụ nghĩa vụ|Portfolios serve obligations','Tài sản phải gắn thời điểm chi. Một phần có horizon dài không biến toàn bộ tài sản thành dài hạn. Phân tầng cash và risk theo mục tiêu giúp tránh bán tài sản rủi ro đúng lúc thị trường giảm.','Assets should match spending dates. A long-horizon goal does not make all assets long term. Separate liquidity and risk by goals to reduce forced selling during downturns.')
  ],W('Gia đình có 5 tỷ, cần 1 tỷ sau sáu tháng; phần còn lại cho hưu trí 20 năm.|A family has 5 billion, needs 1 billion in six months and invests the remainder for retirement in 20 years.','Tách nguồn cho nghĩa vụ gần trước khi phân bổ phần hưu trí. Không áp allocation cổ phiếu cao lên toàn bộ 5 tỷ chỉ vì horizon hưu trí dài.|Fund the near-term obligation before allocating retirement assets. Do not apply a high equity allocation to all 5 billion solely because retirement is distant.'),
    'Khách cần return 20% có nên chỉ tăng risk để đáp ứng?|Should risk simply be raised to meet a 20% requirement?', 'Không; trao đổi feasibility, saving, spending và mục tiêu, cùng capacity.|No; address feasibility, savings, spending and objectives alongside capacity.');
  add('portfolio','risk-return',[
    B('Return và compounding|Return and compounding','Holding-period return gồm income và price change so vốn đầu. Arithmetic average mô tả kỳ đơn; geometric average mô tả tăng trưởng qua thời gian. Drawdown đo giảm từ đỉnh; standard deviation không nắm mọi tail hoặc liquidity risk.','Holding-period return includes income and price change. Arithmetic averages describe single periods; geometric averages describe compounded growth. Drawdown measures peak-to-trough loss; standard deviation misses some tail and liquidity risks.'),
    B('Correlation quyết định lợi ích kết hợp|Correlation drives combinations','Portfolio risk phụ thuộc weights, variance và covariance, không chỉ bình quân volatility. Correlation có thể đổi khi stress. Một danh mục nhiều mã cùng factor có thể vẫn tập trung.','Portfolio risk depends on weights, variances and covariances rather than average volatility. Correlations can change in stress. Many securities sharing one factor may remain concentrated.')
  ],W('Tài sản tăng 50% rồi giảm 50%.|An asset rises 50% and then falls 50%.','100 thành 150 rồi 75; cumulative return âm 25%, dù arithmetic average bằng 0.|100 becomes 150 then 75: cumulative return is −25%, although the arithmetic average is zero.'),
    'Danh mục 100 mã có chắc đa dạng hóa?|Do 100 holdings ensure diversification?', 'Không nếu cùng industry, factor hoặc liquidity exposure.|No, if they share industries, factors or liquidity exposure.');
  add('portfolio','capm',[
    B('Systematic và specific risk|Systematic and specific risk','Diversification có thể giảm risk riêng doanh nghiệp; market-wide risk vẫn còn. Beta đo covariance với market chia market variance, khác total volatility. CAPM là mô hình required return với giả định, không cam kết return thực tế.','Diversification can reduce firm-specific risk while market-wide exposure remains. Beta is market covariance divided by market variance, not total volatility. CAPM models required return under assumptions, not realized promises.'),
    B('Alpha cần benchmark đúng|Alpha needs the right benchmark','Outperformance có thể đến từ beta cao hoặc exposure value, size và momentum. Đánh giá alpha cần mô hình phù hợp và dữ liệu đủ; beta lịch sử cũng có estimation error và thay đổi theo leverage, business mix.','Outperformance may come from beta or value, size and momentum exposures. Alpha needs a suitable model and data; historical beta has estimation error and changes with leverage and business mix.')
  ],W('Risk-free 3%, market premium 5%, beta 1,2.|Risk-free 3%, market premium 5%, beta 1.2.','CAPM required return 9%. Đó là estimate theo model, không phải mức tối thiểu chắc chắn nhận.|CAPM required return is 9%, a model estimate rather than guaranteed minimum income.'),
    'Beta thấp có nghĩa tổng rủi ro thấp?|Does low beta imply low total risk?', 'Không; specific risk, liquidity hoặc tail exposure có thể cao.|No; specific, liquidity or tail exposures may be high.');
  add('portfolio','rebalancing',[
    B('Vì sao phải rebalance?|Why rebalance?','Price moves làm weights và risk lệch mandate. Calendar và threshold rules cân cost với drift. Rebalancing thường bán tài sản đã tăng để mua tài sản giảm, nhưng phải xét IPS và thay đổi fundamental.','Price changes move weights and risks away from mandates. Calendar and threshold rules trade costs against drift. Rebalancing often sells winners and buys laggards, subject to policy and changed fundamentals.'),
    B('Tax-aware không nghĩa không bao giờ bán|Tax-aware does not mean never sell','Taxes, transaction costs và liquidity làm tối ưu trước thuế khác sau thuế. Cash inflows có thể rebalance ít realized gains hơn. So lợi ích risk control với tax cost; xét rules từng jurisdiction trước tax-loss strategies.','Taxes, costs and liquidity change the after-tax optimum. Cash inflows can rebalance with fewer gains realized. Compare risk benefits with tax costs and check local rules before tax-loss strategies.')
  ],W('Target equity 60%, sau tăng giá thành 72%; IPS cho band 55–65%.|Equity target is 60%; gains lift it to 72% with an IPS band of 55–65%.','Review và rebalance theo policy, dùng cash mới nếu có và xét tax/cost; không tự đổi target sau một kỳ thắng.|Review and rebalance under policy, using new cash where possible and considering tax and costs rather than changing the target after gains.'),
    'Giữ nguyên số shares có giữ nguyên risk không?|Does holding the same share count preserve risk?', 'Không; giá, weights, correlation và exposures đều có thể đổi.|No; prices, weights, correlations and exposures change.');
  add('portfolio','wealth-risk',[
    B('Total wealth và human capital|Total wealth and human capital','Tài sản tài chính chỉ một phần: nhà, doanh nghiệp riêng, thu nhập lao động và nghĩa vụ đều ảnh hưởng capacity. Người làm trong công ty công nghệ và nắm cổ phiếu cùng ngành có concentration cả lương và tài sản.','Financial assets are only part of wealth; housing, businesses, employment income and liabilities affect capacity. A technology employee holding technology stocks concentrates both salary and investments.'),
    B('Risk transfer và hành vi|Risk transfer and behavior','Insurance có thể chuyển rủi ro hiếm nhưng gây thiệt hại lớn theo terms. Cash buffers tránh bán ép. Loss aversion, overconfidence và anchoring có thể làm lệch plan; thiết lập quy tắc và review schedule trước stress.','Insurance can transfer low-frequency severe losses under contract terms. Cash buffers reduce forced sales. Loss aversion, overconfidence and anchoring can distort plans; establish rules before stress.')
  ],W('70% tài sản là cổ phần công ty gia đình; đề nghị bỏ thêm 20% vào cùng ngành.|70% of wealth is a family business; another 20% is proposed for its industry.','Đánh giá tổng concentration và khả năng bán business, không chỉ danh mục chứng khoán nhỏ. Diversify phần liquid nếu phù hợp mục tiêu.|Assess total concentration and business saleability, not only the securities account. Diversify liquid wealth where suitable.'),
    'Lương ổn định và lương theo commission có cùng risk capacity?|Do stable and commission incomes imply equal risk capacity?', 'Không; volatility và tương quan với market ảnh hưởng dự phòng và allocation.|No; volatility and market correlation affect buffers and allocation.');

  add('asset-allocation','cme',[
    B('Capital market expectations|Kỳ vọng thị trường vốn','Expected returns cần horizon, currency và assumptions rõ. Building-block methods tách yield, growth, valuation change và inflation theo tài sản. Historical averages là bằng chứng, không forecast tự động; regime và starting valuation có thể khác.','Return expectations need explicit horizon, currency and assumptions. Building blocks separate yields, growth, valuation and inflation by asset. Historical averages are evidence rather than automatic forecasts; regimes and starting valuations change.'),
    B('Consistency giữa các đầu vào|Input consistency','Return, volatility và correlation phải dùng cùng bối cảnh kinh tế và horizon. Không ghép bull equity return với crisis bond correlation chỉ vì tối ưu cho đẹp. Ước lượng có sai số nên dùng ranges và stress.','Returns, volatilities and correlations should share an economic setting and horizon. Do not combine bullish returns with crisis correlations to improve optimization. Use ranges and stress for estimation error.')
  ],W('Bond yield 4%, expected inflation 2%; nhà phân tích dự báo real return chắc chắn 5%.|Bond yield is 4%, expected inflation 2%, but an analyst predicts a certain 5% real return.','Các giả định không nối được nếu thiếu price gains hoặc cơ chế khác; real return cũng không chắc chắn. Yêu cầu bridge từ yield tới forecast.|The assumptions need price gains or another mechanism, and real return is not certain. Require a yield-to-return bridge.'),
    'Historical equity return có thể áp cho mọi entry valuation?|Can historical equity returns apply to every starting valuation?', 'Không; valuation, earnings, rates và risk premium ban đầu ảnh hưởng outcome.|No; starting valuation, earnings, rates and risk premiums affect outcomes.');
  add('asset-allocation','saa',[
    B('Strategic asset allocation|Phân bổ chiến lược','SAA chuyển IPS thành weights dài hạn và ranges. Mean–variance tìm kết hợp risk-return theo inputs và constraints; efficient frontier là kết quả mô hình. Nó không biết mục tiêu chi tiêu nếu bạn không đưa vào.','SAA translates an IPS into long-term weights and ranges. Mean–variance optimization finds risk-return combinations under inputs and constraints. Its frontier does not capture spending goals unless specified.'),
    B('Tối ưu nhạy sai số|Optimization is sensitive','Expected returns khó ước lượng khiến weights cực đoan. Constraints, shrinkage và robust scenarios có thể làm danh mục thực tế hơn nhưng cần giải thích lý do. Kiểm tra concentration, turnover và liquidity trước phê duyệt.','Noisy returns can produce extreme weights. Constraints, shrinkage and robust scenarios can improve practicality with justified choices. Check concentration, turnover and liquidity before approval.')
  ],W('Optimizer đề nghị 80% một asset vì return assumption chỉ cao hơn 0,5 điểm %.|An optimizer allocates 80% to one asset after its expected return is raised 0.5 percentage points.','Test sensitivity và giới hạn concentration; kết quả có thể phản ánh noise hơn conviction kinh tế.|Stress inputs and concentration limits; the result may reflect noise rather than economic conviction.'),
    'Optimal weights có miễn kiểm tra IPS?|Do optimal weights bypass IPS review?', 'Không; IPS và triển khai là điều kiện của bài toán, không bước tùy chọn.|No; policy and implementation constraints are part of the problem.');
  add('asset-allocation','taa',[
    B('SAA và tactical deviations|SAA and tactical deviations','TAA là lệch ngắn/trung hạn có chủ đích khỏi SAA dựa view. Cần benchmark, horizon, conviction, size, stop/review và costs. Không đổi SAA để che giao dịch tactical thua lỗ.','TAA deliberately deviates from SAA over a shorter horizon. Specify benchmark, view, horizon, size, review and costs. Do not relabel a losing tactical trade as strategic allocation.'),
    B('Risk budget khác capital weight|Risk budgets differ from weights','Tỷ trọng tiền thấp vẫn có thể đóng góp risk cao nếu volatility hoặc leverage lớn. Marginal contribution to risk xét covariance với phần còn lại. Dùng tracking error cho active risk khi phù hợp mandate.','Small capital weights can contribute large risk through volatility or leverage. Marginal risk contribution considers covariance with the rest of the portfolio. Use tracking error for appropriate active-risk mandates.')
  ],W('Một sleeve chỉ 10% vốn nhưng tạo 45% risk tổng theo model.|A sleeve uses 10% of capital but contributes 45% of modeled risk.','Không coi nó nhỏ vì weights; kiểm tra leverage, covariance, stress và risk budget được phép.|It is not small merely by capital weight. Review leverage, covariance, stress and permitted risk budget.'),
    'Lãi tactical có đủ chứng minh skill?|Does a profitable tactical trade prove skill?', 'Không; cần process, risk-adjusted attribution và mẫu đủ dài.|No; assess process, risk-adjusted attribution and a meaningful sample.');
  add('asset-allocation','ldi',[
    B('Tài sản so với nghĩa vụ|Assets relative to liabilities','Asset-only optimization tối ưu tài sản riêng; LDI xét funded status và rủi ro tương đối với liabilities. Discount rate thay đổi có thể tăng PV nghĩa vụ nhanh hơn tài sản. Goals-based tách mục tiêu thiết yếu và mong muốn với xác suất hoàn thành khác.','Asset-only optimization ignores liabilities; LDI considers funded status and relative risk. Discount-rate changes can increase liabilities faster than assets. Goals-based allocation distinguishes essential and aspirational goals with different success requirements.'),
    B('Hedge và growth portfolios|Hedge and growth portfolios','Liability hedge giảm mismatch; growth assets hỗ trợ return nhưng tạo surplus risk. Cần horizon, inflation linkage, sponsor strength và liquidity. Cùng target return không có nghĩa cùng strategy cho mọi quỹ.','Liability hedges reduce mismatch; growth assets support returns but add surplus risk. Consider horizon, inflation linkage, sponsor strength and liquidity. Equal return targets do not imply identical strategies.')
  ],W('Assets 110, liability PV 100; liabilities tăng 12%, assets chỉ tăng 3%.|Assets 110 and liability PV 100; liabilities rise 12% while assets gain 3%.','Surplus từ 10 xuống 1,3: assets 113,3 và liabilities 112. Positive asset return vẫn làm funded position xấu đi.|Surplus falls from 10 to 1.3: assets 113.3, liabilities 112. Positive asset returns can accompany weaker funding.'),
    'Liability hedge có cần khớp currency và inflation?|Must hedges match currency and inflation exposure?', 'Có; duration nominal đơn lẻ không nắm hết nghĩa vụ.|Yes; nominal duration alone does not capture every liability dimension.');
  add('asset-allocation','liquidity-stress',[
    B('Stress là một chuỗi sự kiện|Stress is an event sequence','Giá giảm có thể gây margin call, redemptions và mất nguồn vay cùng lúc. Model cả thời gian, haircut và cash settlement thay vì chỉ giảm mọi asset một tỷ lệ. Cash không thể đồng thời dùng cho hai nghĩa vụ.','Price declines can trigger margin calls, redemptions and funding loss simultaneously. Model timing, haircuts and settlement rather than only uniform price shocks. The same cash cannot fund two obligations.'),
    B('Governance trước khủng hoảng|Governance before a crisis','Xác định người quyết định, tài sản bán trước, limits, credit lines và escalation. Rebalancing bands cần phù hợp liquidity và mandate. Một plan có thể executable về market nhưng không được phép theo quy định nội bộ.','Define authority, sale priorities, limits, credit lines and escalation. Bands must respect liquidity and mandate. A market-executable plan may still breach internal permissions.')
  ],W('Cash 5, chi bắt buộc 4, margin call stress 3 trong cùng tuần.|Cash is 5, mandatory spending 4 and stressed margin call 3 in the same week.','Thiếu 2 trước buffer. Sắp nguồn và settlement trước thời hạn, không tính 5 hai lần.|The shortfall is 2 before a buffer. Arrange funding and settlement before deadlines rather than counting cash twice.'),
    'Tài sản thanh khoản hôm nay có chắc giữ haircut khi stress?|Do today’s liquid assets keep the same stress haircuts?', 'Không; bid–ask, market depth và collateral eligibility có thể xấu đi.|No; spreads, depth and collateral eligibility can deteriorate.');

  add('performance','return-measures',[
    B('Time-weighted và money-weighted|Time-weighted and money-weighted','TWR nối return các kỳ giữa external cash flows để giảm ảnh hưởng timing của khách. MWR dùng timing và amount nên phản ánh trải nghiệm vốn thực tế. Chọn measure theo ai kiểm soát dòng tiền và câu hỏi đánh giá.','TWR links periods around external flows, reducing investor-timing effects. MWR includes cash timing and amount and reflects the capital experience. Choose according to cash-flow control and the evaluation question.'),
    B('Định giá tại cash-flow dates|Valuation at cash-flow dates','TWR cần valuation đáng tin lúc flow. Modified Dietz là xấp xỉ có giả định thời điểm; IRR có thể gặp nhiều nghiệm với cash patterns bất thường. Fees và currency phải nhất quán với benchmark.','TWR needs reliable valuations around flows. Modified Dietz is an approximation with timing assumptions; unusual cash patterns can create multiple IRRs. Align fees and currency with the benchmark.')
  ],W('100 tăng thành 110, khách góp thêm 100, sau đó 210 giảm thành 189.|100 grows to 110, the client adds 100, and 210 then falls to 189.','TWR là 1,10 × 0,90 − 1 = −1%. Trải nghiệm tiền thực tế chịu lỗ mạnh hơn vì vốn thêm trước kỳ giảm; cần dates để annualize MWR.|TWR is −1%. More capital was exposed before the decline; actual dates are needed for an annualized money-weighted measure.'),
    'TWR và MWR khác nhau có nghĩa một bên tính sai?|Does a TWR–MWR gap mean a calculation is wrong?', 'Không; chúng đo câu hỏi khác và cash-flow timing tạo khác biệt.|No; they answer different questions and cash timing creates differences.',{refs:['performance']});
  add('performance','attribution',[
    B('Measurement, attribution và appraisal|Measurement, attribution and appraisal','Measurement hỏi return bao nhiêu; attribution hỏi từ quyết định nào; appraisal hỏi có bằng chứng skill hay không. Phân biệt allocation giữa nhóm và selection trong nhóm. Interaction xử lý khác theo framework.','Measurement asks how much, attribution which decisions, and appraisal whether skill is supported. Separate allocation across groups from selection within groups; interaction treatment depends on framework.'),
    B('Benchmark và reconciliation|Benchmark and reconciliation','Attribution phải khớp total active return theo định nghĩa. Currency, fees, cash, derivatives và timing có thể tạo residual nếu bỏ sót. Chọn framework phản ánh decision process; không ép stock-selection model lên mọi mandate.','Attribution should reconcile to defined active return. Currency, fees, cash, derivatives and timing create residuals if omitted. Match the framework to actual decisions rather than forcing one equity model onto every mandate.')
  ],W('Portfolio 9%, benchmark 7%; báo cáo allocation +1, selection +0,5, interaction +0,5 điểm %.|Portfolio 9%, benchmark 7%; allocation +1, selection +0.5, interaction +0.5 percentage points.','Tổng active 2 điểm % khớp. Vẫn cần xem framework, fees và benchmark có phản ánh mandate trước khi kết luận skill.|The two-point active return reconciles. Framework, fee basis and benchmark suitability still matter before inferring skill.'),
    'Allocation thắng có chứng minh manager chọn stock tốt?|Does strong allocation prove stock-selection skill?', 'Không; đó là quyết định khác, attribution cần tách nguồn.|No; these are different decisions and sources.',{refs:['performance']});
  add('performance','appraisal',[
    B('Risk-adjusted không chỉ một ratio|Risk adjustment needs context','Sharpe dùng total volatility và excess return; information ratio dùng active return và tracking error; Sortino tập trung downside theo target. Chọn ratio phù hợp strategy và phân phối; volatility thấp do stale marks có thể làm ratio cao giả.','Sharpe uses excess return and total volatility; information ratio uses active return and tracking error; Sortino focuses on downside relative to a target. Match the strategy and distribution; stale marks can inflate ratios.'),
    B('Skill, luck và sample size|Skill, luck and sample size','Một năm thắng có thể là factor exposure hoặc may mắn. Đánh giá process, consistency, capacity và drawdown cùng số liệu nhiều kỳ. Tính thống kê phụ thuộc independence và stability, thường không hoàn hảo trong thực tế.','A winning year may reflect factors or luck. Evaluate process, consistency, capacity and drawdowns across periods. Statistical inference depends on independence and stability that are imperfect in practice.')
  ],W('Manager A excess return 6%, volatility 12%; B excess 4%, volatility 5%.|A has 6% excess return and 12% volatility; B 4% and 5%.','Sharpe lần lượt 0,5 và 0,8 theo inputs. Chưa đủ chọn B nếu liquidity, tails và valuation khác nhau.|The input Sharpes are 0.5 and 0.8. That alone does not select B when liquidity, tails and valuation differ.'),
    'Ratio cao có thể do pricing ít cập nhật?|Can a high ratio result from stale pricing?', 'Có; smoothing làm measured volatility thấp hơn economic risk.|Yes; smoothing can understate economic volatility.',{refs:['performance']});
  add('performance','gips',[
    B('Tính so sánh cần quy tắc|Comparability requires rules','Performance presentation phải xác định firm, composite, strategy và periods nhất quán. Composite nhóm các portfolio theo định nghĩa và requirements áp dụng; không chỉ chọn tài khoản thắng. GIPS là bộ standards với điều kiện đầy đủ, không một nhãn tự đặt.','Presentation needs consistent firm, composite, strategy and periods. Composites group portfolios under applicable definitions and requirements rather than selecting winners. GIPS is a standards framework, not a self-created label.'),
    B('Claim và verification|Claims and verification','Không tuyên bố compliance từ một vài tỷ lệ đúng. Phải đáp ứng requirements thích hợp; verification và performance examination có phạm vi khác. Luôn đọc standards hiện hành khi lập claim thay vì suy từ bài nhập môn.','A few correct ratios do not establish compliance. Applicable requirements must be met; verification and performance examinations have distinct scopes. Consult current standards before making claims.')
  ],W('Firm quảng cáo average của ba account thắng, bỏ hai account lỗ cùng strategy.|A firm advertises three winning accounts and omits two losing accounts in the same strategy.','Kết quả không đại diện vì selection bias. Xem composite definition, inclusion và presentation requirements thay vì dùng nhóm thắng.|The result is selection-biased. Review composite definitions, inclusion and presentation requirements.'),
    'External verification có bảo đảm mọi portfolio return hoàn toàn đúng?|Does external verification guarantee every portfolio return is correct?', 'Không; cần hiểu đúng phạm vi xác minh và mọi claim cụ thể.|No; understand the exact verification scope and any specific claims.',{refs:['performance','ethics']});
  add('performance','manager-selection',[
    B('People, process và portfolio|People, process and portfolio','Due diligence xem đội ngũ, quyền quyết định, nguồn lợi thế, risk controls, capacity và business stability. Past return cần attribution và benchmark phù hợp. Thay key person hoặc asset growth quá nhanh có thể làm process không còn như lịch sử.','Diligence examines team, authority, advantage, controls, capacity and business stability. Attribute past returns against an appropriate benchmark. Key-person change or rapid asset growth may alter the historical process.'),
    B('Implementation shortfall|Thiếu hụt do thực thi','So kết quả thực với giá/quyết định tham chiếu, gồm explicit costs, price impact, delay và opportunity cost của phần chưa khớp. Commission thấp chưa chắc execution tốt nếu market impact cao.','Compare execution with a decision reference, including explicit costs, impact, delay and missed-trade opportunity costs. Low commission does not ensure good execution when market impact is high.')
  ],W('Giá khi quyết định 100; mua 1.000 shares giá bình quân 101; phí 100.|Decision price 100; buy 1,000 shares at 101; fees 100.','Shortfall thực hiện 1.100 so reference, giả sử không phần bỏ lỡ khác. Phí chỉ 100 không phản ánh toàn bộ chi phí.|Executed shortfall is 1,100 against the reference, assuming no unfilled part. The 100 fee understates total cost.'),
    'Manager thắng vì concentrated factor có phù hợp mandate neutral?|Is a winner from concentrated factor exposure suitable for a neutral mandate?', 'Chưa chắc; xét strategy fit và active risk được cho phép.|Not necessarily; assess strategy fit and permitted active risk.',{refs:['performance']});

  add('pathways','pathway-execution',[
    B('Chọn chuyên sâu theo năng lực cần dùng|Choose specialization by intended use','Portfolio Management tập trung xây và thực thi danh mục; Private Markets tập trung underwriting và ownership; Private Wealth tập trung khách cá nhân và hoàn cảnh toàn tài sản. Đây là định hướng học, không phải quy định mỗi nghề chỉ được học một hướng.','Portfolio Management emphasizes construction and execution; Private Markets underwriting and ownership; Private Wealth individuals and total-wealth circumstances. These are learning emphases rather than exclusive career permissions.'),
    B('Constructed response theo command|Respond to the command','Identify, calculate, justify và discuss yêu cầu đầu ra khác nhau. Viết quyết định trước, dữ kiện hỗ trợ sau; calculation cần unit và interpretation. Chỉ dùng số lý do được yêu cầu, tránh liệt kê lý do mâu thuẫn nhau.','Identify, calculate, justify and discuss require different outputs. State the decision, then supporting facts; calculations need units and interpretation. Give the requested reasons without contradictory extras.')
  ],W('Đề yêu cầu justify hai lý do chọn bond ngắn hạn cho nghĩa vụ sáu tháng.|The task asks for two reasons to choose short bonds for a six-month liability.','Dùng hai lý do gắn case: maturity/cash timing gần nghĩa vụ và rate sensitivity phù hợp thấp hơn. Không viết bài tổng quát về mọi ưu điểm bonds.|Give two case-linked reasons: cash timing aligned with the liability and lower relevant rate sensitivity. Avoid a generic essay on all bond benefits.'),
    'Viết dài có tự được nhiều điểm hơn?|Does a longer answer automatically earn more credit?', 'Không; cần đúng command, dữ kiện và số lý do, có kết luận rõ.|No; match the command, facts and requested reasoning with a clear conclusion.');
  add('pathways','pm-path',[
    B('Active decision phải có budget|Active decisions need budgets','Chọn security, factor, sector và currency đều dùng risk budget. Expected alpha phải so cost, tracking error, liquidity và capacity. Gross exposure và cash weight không đủ nắm derivative exposures.','Security, factor, sector and currency decisions consume risk budgets. Compare expected alpha with costs, tracking error, liquidity and capacity. Gross exposure and cash weights miss some derivative risk.'),
    B('Implementation và monitoring|Implementation and monitoring','Xác định benchmark, sizing, trading route và review trigger trước giao dịch. Dùng attribution để biết view nào đóng góp; thay risk khi exposure drift, không chỉ khi giá lỗ.','Specify benchmark, size, trading approach and review triggers before execution. Attribution identifies contributing views; adjust risk when exposures drift, not only after losses.')
  ],W('Danh mục equity 20 triệu beta 1,2; muốn beta 1; futures beta 1, mỗi contract 100.000.|An equity portfolio of 20 million has beta 1.2; target beta 1; beta-one contracts are 100,000 each.','Giảm exposure beta 4 triệu bằng short khoảng 40 contracts theo hedge giản lược. Cần basis, margin và cập nhật portfolio.|Reduce beta exposure by 4 million with roughly 40 short contracts in the simplified hedge. Review basis, margin and portfolio changes.'),
    'Hedge market beta có xóa stock-specific risk?|Does a beta hedge remove stock-specific risk?', 'Không; hedge market exposure không tự hedge selection, sector và liquidity.|No; market hedging does not automatically eliminate selection, sector or liquidity risk.');
  add('pathways','private-markets-path',[
    B('Underwriting từ operating case|Underwrite the operations','Bắt đầu business model, customers, contracts, margin và reinvestment; sau đó mới dùng leverage. Due diligence phải nối forecast với quality of earnings, legal rights và management capability. Exit multiple cao không thể thay thiếu cash generation.','Start with model, customers, contracts, margins and reinvestment before adding leverage. Connect forecasts to earnings quality, rights and management capacity. A high exit multiple cannot substitute for cash generation.'),
    B('Value creation plan có owner|Assign ownership of value creation','Mỗi lever cần người chịu trách nhiệm, cost, timeline và KPI. Debt repayment cần cash sau capex và working capital. Stress cả margin và financing; downside thường có nhiều biến xấu cùng lúc.','Each lever needs an owner, cost, timeline and KPI. Debt repayment needs cash after capex and working capital. Stress margins and financing together; downside often hits multiple drivers.')
  ],W('Entry EV 100, debt 60, equity 40; exit EV 120 và debt 40, không interim cash.|Entry EV 100, debt 60, equity 40; exit EV 120, debt 40 and no interim cash.','Exit equity 80, multiple 2 lần trước phí và các adjustments. Cần thời gian holding để annualize; tăng EV và trả nợ đóng góp khác nhau.|Exit equity is 80, a two-times multiple before fees and adjustments. Holding period is needed for annualization; EV growth and debt paydown are separate sources.'),
    'Thấy EBITDA tăng có thể bỏ working capital?|Can working capital be ignored when EBITDA grows?', 'Không; growth có thể khóa cash và làm kế hoạch trả nợ không thực hiện được.|No; growth may trap cash and prevent planned debt repayment.');
  add('pathways','private-wealth-path',[
    B('Một household, nhiều mục tiêu|One household, many goals','Kết hợp income, business, property, liabilities, tax residence và family goals. Không giả định luật thuế hay thừa kế giống nhau giữa nơi cư trú và nơi tài sản đặt. Khi áp dụng cụ thể cần thông tin và chuyên môn theo jurisdiction.','Combine income, business, property, liabilities, tax residence and family goals. Tax and estate rules can differ across residence and asset locations. Specific implementation needs jurisdiction-appropriate information and expertise.'),
    B('After-tax và hành vi|After-tax outcomes and behavior','After-tax cash cho mục tiêu mới là đầu ra, không gross return riêng lẻ. Concentrated business, unstable income và emotional attachment có thể hạn chế diversification. Lập kế hoạch chuyển dần, liquidity và decision rules với khách.','Goal-funding after-tax cash matters more than gross return alone. Business concentration, unstable income and emotional attachment can constrain diversification. Plan staged transitions, liquidity and decision rules with clients.')
  ],W('Khách có 80% wealth ở business riêng, muốn thêm private fund khóa 10 năm.|A client has 80% of wealth in a private business and wants a ten-year locked fund.','Đánh giá total liquidity, capital calls và income shocks trước expected return. Phần liquid nhỏ có thể phải bảo vệ nhu cầu thiết yếu.|Assess total liquidity, calls and income shocks before return. The small liquid portion may need to protect essential spending.'),
    'Lời hứa giữ đầu tư 10 năm có thay được cash plan?|Does promising a ten-year hold replace cash planning?', 'Không; obligations, family events và capital calls vẫn có thể đến sớm.|No; obligations, family events and calls can arrive sooner.');
  add('pathways','committee-capstone',[
    B('Ủy ban cần quyết định thực hiện được|Committees need executable decisions','Memo nêu recommendation, sizing, bằng chứng, downside, liquidity và authority. Dữ liệu quan sát, giả định và judgment phải phân biệt. Nếu có hai lựa chọn hợp lý, trình bày trade-off và điều kiện chọn thay vì giả một đáp án chắc chắn.','A memo needs recommendation, size, evidence, downside, liquidity and authority. Distinguish observations, assumptions and judgment. Where alternatives are reasonable, state trade-offs and decision conditions rather than false certainty.'),
    B('Sau phê duyệt vẫn còn trách nhiệm|Responsibility continues after approval','Gán owner cho implementation và monitoring. Chỉ báo cần có threshold, ngày review và action; risk được ghi mà không có người theo dõi dễ bị bỏ qua. Dùng performance attribution để phản hồi process, không sửa lịch sử thesis theo outcome.','Assign implementation and monitoring owners. Indicators need thresholds, review dates and actions. Unowned risks are easily ignored. Use attribution to improve the process without rewriting the original thesis after results.')
  ],W('Quỹ có cash 4, cần chi 6 tuần tới và dự kiến margin buffer 1.|A fund has cash 4, must pay 6 next week and needs a margin buffer of 1.','Thu xếp ít nhất 3 nguồn liquid phù hợp trước settlement, rồi mới thêm positions dùng margin. Chỉ hedge value không giải quyết cash shortfall.|Arrange at least 3 of suitable liquidity before settlement, then consider margin-consuming positions. Value hedging does not solve a cash shortfall.'),
    'Một recommendation đủ cần những gì ngoài target return?|What must a recommendation include beyond target return?', 'Sizing, cơ sở, downside, funding, authority, execution và trigger đánh giá lại.|Size, evidence, downside, funding, authority, execution and review triggers.');

  chapters['business-foundations']['unit-economics'].models=[
    {name:'Sản xuất|Manufacturing',how:'Mua đầu vào, sở hữu hoặc thuê năng lực sản xuất, biến thành sản phẩm rồi bán cho nhà phân phối hoặc khách cuối. Giá trị đến từ thiết kế, chất lượng, năng suất và độ tin cậy. Cần vốn máy móc, hàng đang làm và tồn kho.|Buy inputs and use owned or rented production capacity to sell products. Design, quality, productivity and reliability create value. Machines, work in progress and inventory require capital.',example:'Xưởng làm 1.000 ghế, giá bán 500.000, biến phí 300.000/ghế: đóng góp 200 triệu trước định phí. Ghế chưa bán khóa vốn và có rủi ro lỗi mẫu.|A workshop makes 1,000 chairs at price 500,000 and variable cost 300,000 each: contribution 200 million before fixed cost. Unsold chairs tie up capital and risk obsolescence.',watch:'Theo dõi utilization, defect rate, contribution, inventory days và maintenance capex.|Track utilization, defects, contribution, inventory days and maintenance capex.'},
    {name:'Bán buôn và bán lẻ|Wholesale and retail',how:'Mua hàng từ người khác rồi bán lại; kiếm chênh lệch sau logistics, mặt bằng, nhân sự và thất thoát. Bán buôn thường phục vụ đơn lớn cho doanh nghiệp; bán lẻ gần khách cuối. Volume và turnover quan trọng cùng margin.|Buy and resell goods, retaining a spread after logistics, premises, staff and shrinkage. Wholesalers tend to serve large business orders; retailers serve end customers. Turnover matters alongside margins.',example:'Cửa hàng mua 80, bán 100, chi giao nhận và xử lý 8: còn 12 trước thuê và lương cố định. Gross profit 20 chưa phải net profit.|A store buys at 80, sells at 100 and spends 8 on delivery and processing: 12 remains before fixed rent and pay. Gross profit 20 is not net profit.',watch:'Xem same-store sales, stock turns, markdown, shrinkage và cash cycle.|Review same-store sales, turns, markdowns, shrinkage and the cash cycle.'},
    {name:'Dịch vụ chuyên môn|Professional services',how:'Bán thời gian, năng lực hoặc kết quả của con người: tư vấn, sửa chữa, thiết kế. Growth theo giờ làm bị giới hạn năng lực; muốn mở rộng cần đào tạo, chuẩn hóa hoặc công cụ. Revenue theo hợp đồng không tự bảo đảm thu tiền.|Sell expertise, time or outcomes through consulting, repairs or design. Staff capacity limits time-based growth; scaling needs training, standardization or tools. Contract revenue does not guarantee collection.',example:'Nhóm có 1.000 giờ khả dụng, billable utilization 70%, phí 1 triệu/giờ: revenue 700 triệu trước lương, sales và overhead.|A team has 1,000 available hours at 70% billable utilization and a one-million hourly fee: revenue 700 million before pay, selling and overhead.',watch:'Billable hours, realization, backlog chất lượng, collection và phụ thuộc key person.|Billable hours, realization, quality backlog, collection and key-person dependence.'},
    {name:'Dự án và hợp đồng dài hạn|Project business',how:'Nhận việc có phạm vi, mốc tiến độ và nghiệm thu riêng. Profit phụ thuộc estimate tổng cost và quản lý thay đổi; cash theo milestone có thể chậm hơn cost. Mỗi dự án lớn có thể tạo concentration risk.|Undertake defined work with milestones and acceptance. Profit depends on total-cost estimates and change control; cash may lag spending. Large projects can concentrate risk.',example:'Hợp đồng 10 tỷ, cost dự kiến 8 tỷ. Cost tăng 15% thành 9,2 tỷ làm lãi trước khoản khác từ 2 còn 0,8 tỷ.|A 10-billion contract has expected cost 8 billion. A 15% cost increase raises cost to 9.2 and reduces profit before other items from 2 to 0.8 billion.',watch:'Cost to complete, claims, acceptance, advance payments, warranty và funding gap.|Cost to complete, claims, acceptance, advances, warranty and funding gaps.'},
    {name:'Thuê bao|Subscription',how:'Khách trả phí định kỳ để tiếp tục nhận quyền truy cập hoặc dịch vụ. Tạo revenue lặp lại nếu khách gia hạn; khác bán một lần vì công ty phải duy trì chất lượng trong suốt thời hạn. ARR là run rate, không nhất thiết bằng revenue đã ghi nhận.|Customers pay periodically for continuing access or service. Recurrence depends on renewals and continuing quality. ARR is a run rate, not necessarily recognized revenue.',example:'100 khách trả 200/tháng tạo monthly recurring revenue 20.000. Nếu 10 khách rời mà không có khách mới, MRR còn 18.000; trả trước không xóa churn risk tương lai.|100 customers at 200/month create MRR 20,000. Losing ten without replacement reduces it to 18,000; prepayment does not remove future churn risk.',watch:'Logo churn, revenue retention, cohort, service cost, CAC payback và nghĩa vụ trả trước.|Logo churn, revenue retention, cohorts, service cost, CAC payback and prepaid obligations.'},
    {name:'Marketplace hai phía|Two-sided marketplace',how:'Tạo nơi gặp giữa bên cung và cầu, thu phí niêm yết, commission hoặc dịch vụ. Phải giải bài toán thu hút cả hai phía. GMV đo giao dịch nền tảng; net revenue tùy vai trò và chuẩn ghi nhận, không dùng GMV như sales của chính mình.|Connect supply and demand and charge listing, commission or service fees. Both sides must be attracted. GMV measures platform transactions; recognized revenue depends on role and rules, not automatically all GMV.',example:'GMV 1 tỷ, take rate 10% tạo fee 100 triệu trước khuyến mại, payment, hỗ trợ và các điều chỉnh ghi nhận. Take rate cao quá có thể đẩy giao dịch ra ngoài.|GMV of 1 billion at 10% yields fees of 100 million before incentives, payments, support and recognition adjustments. Excess fees can encourage off-platform dealing.',watch:'Match rate, density, repeat transactions, multi-homing, take rate và contribution.|Match rate, density, repeats, multi-homing, take rate and contribution.'},
    {name:'Quảng cáo|Advertising',how:'Cung cấp nội dung hoặc tiện ích để thu hút người dùng, rồi bán khả năng tiếp cận cho nhà quảng cáo. Người dùng tạo attention; advertiser tạo cash. Chất lượng audience quan trọng hơn lượt truy cập giả hoặc không có nhu cầu.|Provide content or utility to attract users, then sell advertiser access. Users supply attention; advertisers supply cash. Audience quality matters more than fake or low-intent visits.',example:'Một triệu lượt hiển thị có thể bán với CPM 20 tạo gross billings 20.000, trước chia doanh thu và cost nội dung. CPM và fill rate có thể giảm khi ngân sách ads yếu.|One million impressions at CPM 20 produce gross billings 20,000 before sharing and content costs. CPM and fill rates can fall with weak advertising budgets.',watch:'Engagement chất lượng, fill rate, CPM, concentration advertiser và privacy constraints.|Quality engagement, fill rate, CPM, advertiser concentration and privacy constraints.'},
    {name:'Freemium|Freemium',how:'Một tầng miễn phí giúp dùng thử hoặc lan truyền; tầng trả tiền cung cấp tính năng hoặc hạn mức thêm. Free users vẫn tốn hạ tầng và hỗ trợ. Conversion chỉ có ích nếu profit của nhóm trả tiền vượt cost cả hệ thống và acquisition.|A free tier encourages trial or distribution; a paid tier adds features or limits. Free users still consume infrastructure and support. Conversion works only if paid economics cover system and acquisition costs.',example:'10.000 người dùng, 5% trả 100/tháng tạo revenue 50.000. Nếu 9.500 free users mỗi người tốn 6/tháng thì riêng cost free đã 57.000.|With 10,000 users and 5% paying 100/month, revenue is 50,000. If each of 9,500 free users costs 6, free-tier cost alone is 57,000.',watch:'Conversion theo cohort, free-to-paid cost, paid retention và giá trị referral.|Cohort conversion, free-tier cost, paid retention and referral value.'},
    {name:'Thu theo mức dùng|Usage-based',how:'Tính phí theo giao dịch, dung lượng, số cuộc gọi API hoặc đơn vị sử dụng khác. Khớp chi trả với lợi ích khách nhưng revenue khó dự báo nếu usage biến động. Hybrid đặt phí nền cộng usage để chia rủi ro.|Charge per transaction, storage, API call or other usage unit. Billing follows customer activity but revenue becomes less predictable. Hybrids combine a base fee and consumption pricing.',example:'Phí nền 100 cộng 0,02/request; 20.000 requests tạo bill 500. Nếu cloud cost 0,015/request thì contribution usage chỉ 100 trước base-service cost.|A base fee 100 plus 0.02/request yields bill 500 at 20,000 requests. Cloud cost 0.015/request leaves usage contribution of only 100 before base-service costs.',watch:'Usage per account, unit margin, bill shock, forecast dispersion và minimum commitments.|Usage per account, unit margin, bill shock, forecast ranges and minimum commitments.'},
    {name:'Nhượng quyền|Franchising',how:'Bên nhượng quyền cung cấp thương hiệu và hệ thống; bên nhận quyền đầu tư, vận hành theo agreement và trả fee. Cần phân biệt unit economics của cửa hàng với economics của franchisor. Cửa hàng lỗ lâu sẽ làm mạng lưới không bền dù royalty hiện tại tốt.|The franchisor provides brand and systems; franchisees invest and operate under agreement and pay fees. Store economics differ from franchisor economics. Persistently unprofitable outlets undermine the network despite current royalties.',example:'Cửa hàng sales 1 tỷ, royalty 5% là 50 triệu cho bên nhượng quyền trước nghĩa vụ hỗ trợ; không có nghĩa franchisor sở hữu toàn bộ revenue 1 tỷ.|A store with sales of 1 billion pays a 5% royalty of 50 million before franchisor support duties. The franchisor does not thereby own all store revenue.',watch:'Franchisee profitability, openings/closures, same-store sales, renewal và brand control.|Franchisee profit, openings and closures, same-store sales, renewals and brand control.'},
    {name:'Cấp phép tài sản trí tuệ|Licensing',how:'Cho đối tác quyền khai thác công nghệ, nội dung hoặc thương hiệu theo phạm vi và thời hạn. Thu royalty hoặc fee mà có thể không tự sản xuất. IP hết hạn, vi phạm quyền và dependence vào licensee tạo rủi ro. Khác franchise ở mức cung cấp hệ thống kinh doanh.|Grant defined rights to technology, content or brands for fees or royalties without necessarily producing goods. Expiry, infringement and licensee dependence create risk. It differs from franchising in the operating system provided.',example:'Royalty 3% trên qualified sales 200 triệu tạo 6 triệu, nếu hợp đồng không có điều chỉnh khác. Phải xác nhận định nghĩa sales và quyền kiểm toán đối tác.|A 3% royalty on qualified sales of 200 million gives 6 million absent other terms. Verify sales definitions and audit rights.',watch:'IP life, minimum guarantee, territorial rights, auditability và counterparty.|IP life, minimum guarantees, territory, auditability and counterparty quality.'},
    {name:'Thiết bị và vật tư lặp lại|Device and recurring consumables',how:'Thiết bị tạo installed base; doanh nghiệp tiếp tục bán vật tư, bảo trì hoặc phần mềm. Định giá thiết bị thấp chỉ hợp lý nếu retention và margin vòng đời bù được subsidy. Compatible products và công nghệ mới có thể làm đứt chuỗi thu nhập.|Devices create an installed base for repeat consumables, maintenance or software. Low device prices need lifecycle margins and retention to repay subsidies. Compatible substitutes and new technology can break recurring economics.',example:'Thiết bị lỗ 20 lúc bán; mỗi lần mua vật tư đóng góp 5. Cần ít nhất bốn lần mua để bù subsidy trước discounting, overhead và churn.|A device loses 20 at sale and each consumable purchase contributes 5. At least four purchases recover the subsidy before discounting, overhead and churn.',watch:'Installed active base, attachment, repeat usage, subsidy payback và substitute compatibility.|Active installed base, attachment, repeats, subsidy payback and compatible substitutes.'}
  ];
  const formulas={
    'business-foundations/business-model':['E=A−L','E: vốn chủ; A: tổng tài sản; L: tổng nợ phải trả, cùng ngày và cùng cơ sở kế toán.|E: equity; A: total assets; L: total liabilities, on the same date and accounting basis.'],
    'business-foundations/business-memo':['EquityValue=EV−Debt+ExcessCash','EV: giá trị hoạt động; Debt: giá trị nợ trong cầu nối; ExcessCash: tiền dư chưa tính trong EV. Giả sử không còn claim hay tài sản điều chỉnh khác.|EV: operating value; Debt: debt value in the bridge; ExcessCash: surplus cash excluded from EV. Assume no other claims or asset adjustments.'],
    'corporate-law/shareholder-rights':['Ownership=frac(SharesOwned;TotalShares)','SharesOwned: cổ phần bạn nắm; TotalShares: tổng cùng cơ sở sau giao dịch. Nhân 100 để biểu thị phần trăm; quyền biểu quyết có thể khác.|SharesOwned: shares held; TotalShares: comparable shares after the transaction. Multiply by 100 for percent; voting rights can differ.'],
    'accounting-foundations/cost-allocation':['Depreciation=frac(Cost−Residual;Life)','Cost: nguyên giá; Residual: giá trị còn lại ước tính; Life: thời gian hữu ích. Công thức đường thẳng với tài sản sẵn sàng sử dụng cả kỳ.|Cost: initial cost; Residual: estimated residual value; Life: useful life. Straight-line formula assumes availability for the full period.']
  };
  function formatEquation(source){
    const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ᵗ':'t','ᵀ':'T','ᵈ':'d','ᶠ':'f'};
    const subs={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ᵢ':'i','ₜ':'t','ₚ':'p','ₑ':'e','ₘ':'m','ᵦ':'b','ₐ':'a','ₗ':'l','ᵣ':'r','ₛ':'s'};
    let cursor=0;
    const atom=value=>/^\d+(?:\.\d+)?$/.test(value)?'<mn>'+safe(value)+'</mn>':'<mi>'+safe(value)+'</mi>';
    function parse(stops=''){
      const nodes=[];
      while(cursor<source.length&&!stops.includes(source[cursor])){
        const c=source[cursor];
        if(/\s/.test(c)){cursor++;continue;}
        if(source.startsWith('frac(',cursor)){cursor+=5;const num=parse(';');cursor++;const den=parse(')');cursor++;nodes.push('<mfrac>'+num+den+'</mfrac>');continue;}
        if(c==='('){cursor++;const inside=parse(')');if(source[cursor]===')')cursor++;nodes.push('<mrow><mo>(</mo>'+inside+'<mo>)</mo></mrow>');continue;}
        if((supers[c]||subs[c]||c==='_'||c==='^')&&nodes.length){
          const isSuper=Boolean(supers[c])||c==='^',map=isSuper?supers:subs;let value='';
          if(c==='_'||c==='^'){cursor++;if(source[cursor]==='{'){cursor++;const end=source.indexOf('}',cursor);if(end<0)throw Error('Unclosed script group');value=source.slice(cursor,end);cursor=end+1;}else{const m=source.slice(cursor).match(/^[−-]?[A-Za-z0-9]+/);value=m?m[0]:source[cursor++]||'';if(m)cursor+=value.length;}}
          else {while(map[source[cursor]])value+=map[source[cursor++]];}
          // Fractional exponents need a real MathML fraction, rather than a literal code label.
          const script=value.startsWith('frac(')?formatEquation(value).replace(/^<math[^>]*>/,'').replace(/<\/math>$/,''):atom(value);
          const base=nodes.pop();nodes.push('<m'+(isSuper?'sup':'sub')+'>'+base+script+'</m'+(isSuper?'sup':'sub')+'>');continue;
        }
        // Grouped radicals must contain the complete expression, including nested fractions.
        if(source.startsWith('sqrt(',cursor)||(c==='√'&&source[cursor+1]==='(')){
          cursor+=c==='√'?2:5;const inside=parse(')');
          if(source[cursor]!==')')throw Error('Unclosed square-root group');
          cursor++;nodes.push('<msqrt>'+inside+'</msqrt>');continue;
        }
        if(c==='√'){cursor++;const m=source.slice(cursor).match(/^[A-Za-z0-9]+/);const value=m?m[0]:source[cursor]||'';cursor+=value.length;nodes.push('<msqrt>'+atom(value)+'</msqrt>');continue;}
        const match=source.slice(cursor).match(/^[A-Za-z]+|^[Α-ω]|^\d+(?:\.\d+)?/u);
        if(match){cursor+=match[0].length;nodes.push(atom(match[0]));}
        else {cursor++;nodes.push('<mo>'+safe(c)+'</mo>');}
      }
      return '<mrow>'+nodes.join('')+'</mrow>';
    }
    return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+parse()+'</math>';
  }
  Object.assign(formulas,{
  "business-foundations/unit-economics": [
    "LTV≈frac(ARPU×GM;churn)",
    "ARPU tháng, GM dạng thập phân, churn khách hàng tháng >0. Ước tính lợi nhuận gộp vòng đời với ARPU, GM và churn ổn định, không chiết khấu; chưa trừ CAC.|Monthly ARPU, decimal GM, monthly customer churn >0. Approximate lifetime gross profit with constant ARPU, GM and churn, no discounting; excludes CAC."
  ],
  "business-foundations/operating-leverage": [
    "Q*=frac(F;P−V)",
    "F định phí cùng kỳ; P giá bán đơn vị; V biến phí đơn vị. P>V; giả định giá, biến phí đơn vị và định phí ổn định trong phạm vi hoạt động. Làm tròn lên nếu chỉ bán nguyên đơn vị.|F period fixed cost; P unit price; V unit variable cost. P>V; constant prices, unit variable costs and fixed costs in relevant range. Round up for whole units."
  ],
  "quantitative/tvm": [
    "PV=frac(CF₁;(1+r)¹)+frac(CF₂;(1+r)²)",
    "Hiện giá hai dòng tiền cuối kỳ, r>−100% là suất chiết khấu mỗi kỳ phù hợp. Với n kỳ, cộng toàn bộ CF_t/(1+r)^t.|Present value of two end-period cash flows; r>−100% is the appropriate periodic rate. For n periods sum all CF_t/(1+r)^t."
  ],
  "economics/fx": [
    "F_{0,1}=S₀×frac(1+i_d;1+i_f)",
    "Tỷ giá nội tệ trên một ngoại tệ; lãi suất hiệu dụng một năm cùng kỳ hạn; giả định không arbitrage, bỏ qua phí và cross-currency basis. Đảo tỷ giá phải đảo tỷ lệ lãi suất.|Domestic currency per foreign currency; one-year effective rates; no-arbitrage ignoring fees and cross-currency basis. Inverting the quote also inverts the interest-rate ratio."
  ],
  "fsa/framework": [
    "ROE=frac(NI;Sales)×frac(Sales;AverageAssets)×frac(AverageAssets;AverageEquity)",
    "Biên ròng × vòng quay tài sản × đòn bẩy; dùng tài sản và equity bình quân cùng kỳ, lợi nhuận tương ứng quyền lợi equity.|Net margin × asset turnover × leverage; use average assets and equity from the same period, earnings corresponding to equity."
  ],
  "fsa/cash-quality": [
    "CFO=NI+NetNoncashAdjustments−ΔOperatingNWC",
    "NI lợi nhuận ròng; điều chỉnh phi tiền mặt ròng (cộng chi phí, trừ thu nhập phi tiền mặt và loại lãi/lỗ đầu tư/tài trợ); ΔOperatingNWC tăng vốn lưu động hoạt động phi tiền mặt. Điều chỉnh theo phân loại dòng tiền áp dụng.|NI net income; net noncash adjustments (add noncash expenses, subtract noncash income and remove investing/financing gains or losses); ΔOperatingNWC increase in noncash operating working capital. Adjust for cash-flow classification."
  ],
  "corporate-finance/wacc": [
    "WACC=wₑ×rₑ+w_d×r_d×(1−T)",
    "Trọng số mục tiêu theo giá thị trường, tổng bằng 1 trong mô hình nợ/cổ phần thường. r_d chi phí nợ cận biên, T thuế suất cận biên khi sử dụng được lá chắn thuế; thêm preferred stock nếu có.|Target market-value weights sum to one for debt/common equity. r_d marginal pretax debt cost, T marginal tax rate when shield usable; add preferred stock separately if present."
  ],
  "corporate-finance/restructuring": [
    "NPV_acquirer=V_T+PV(Synergy)−PV(IntegrationCost)−Price",
    "Giá trị độc lập của target; synergy và chi phí tích hợp đều là hiện giá sau thuế; tất cả trên cùng cơ sở equity hoặc EV, không trừ chi phí hai lần.|Standalone target value; synergies and integration costs are after-tax PVs; consistent equity or EV basis, avoid double counting."
  ],
  "equity/forecast-roic": [
    "ROIC=frac(NOPAT;AverageInvestedCapital)",
    "NOPAT=EBIT×(1−thuế suất hiệu dụng phù hợp). Theo danh sách tỷ số CFA, invested capital bình quân=nợ chịu lãi bình quân+equity bình quân. Thực tế có thể dùng tài sản hoạt động ròng hoặc loại tiền dư nhưng đồng bộ tử và mẫu.|NOPAT=EBIT×(1−appropriate effective tax rate). CFA ratio-list convention: average invested capital=average interest-bearing debt+average equity. Practical analysis may use net operating assets or exclude excess cash, aligning numerator and denominator."
  ],
  "equity/valuation": [
    "V₀=frac(D₁;r−g)",
    "D₁ cổ tức kỳ tới dương, r required equity return, g tăng trưởng dài hạn bền vững. r>g, cả hai >−100%, cùng kỳ, mô hình perpetuity ổn định.|Positive next-period dividend, required equity return r, sustainable long-run growth g. r>g, both >−100%, same period, stable perpetuity."
  ],
  "fixed-income/structures-yields": [
    "P=Σfrac(CFₜ;(1+y)ᵗ)",
    "P full/dirty price; CF coupon và gốc; y yield hiệu dụng mỗi kỳ. t nguyên nếu định giá ngày coupon; giữa kỳ dùng kỳ lẻ thích hợp, clean price=dirty price−accrued interest.|P full/dirty price; CF coupon and principal; y effective periodic yield. Integer t assumes coupon date; between coupons use fractional periods; clean price=dirty price−accrued interest."
  ],
  "fixed-income/duration-convexity": [
    "frac(ΔP;P)≈−D_mod×Δy+frac(1;2)×Convexity×(Δy)²",
    "Modified duration và convexity cùng quy ước yield; Δy dạng thập phân (100 bp=0,01). Xấp xỉ thay đổi nhỏ; optionality và curve shift không song song cần thước đo phù hợp.|Modified duration and convexity use consistent yield conventions; decimal Δy (100 bp=0.01). Local approximation; optionality and nonparallel shifts require suitable measures."
  ],
  "fixed-income/credit": [
    "EL=PD×LGD×EAD",
    "Mô hình đơn giản cùng kỳ hạn, PD xác suất default, LGD tổn thất có điều kiện, EAD dư nợ lúc default. Nếu LGD/EAD bất định cần kỳ vọng có điều kiện và chiết khấu thích hợp; không phải toàn bộ mô hình IFRS 9.|Simplified same-horizon model: PD probability, LGD conditional loss fraction, EAD exposure at default. Uncertain LGD/EAD require conditional expectation and discounting; not a complete IFRS 9 model."
  ],
  "fixed-income/portfolio-hedge": [
    "N=frac((D_P−D_target)×V_P;D_F×V_F)",
    "N số hợp đồng bán có dấu; D_target duration mục tiêu (0 nếu trung hòa), V_F và D_F là exposure và duration hiệu dụng mỗi futures, xét CTD/conversion factor nếu cần.|N signed short contract count; target duration zero for neutral hedge; V_F and D_F effective exposure and duration per futures contract, including CTD/conversion factor if applicable."
  ],
  "derivatives/payoff-arbitrage": [
    "Profit_call=max(S_T−K;0)−C₀",
    "Lãi/lỗ long call tại đáo hạn mỗi đơn vị, bỏ qua tài trợ premium, phí và thuế. Nhân multiplier; payoff chưa trừ premium.|Long-call expiry profit per unit, ignoring premium financing, fees and taxes. Apply multiplier; payoff excludes premium."
  ],
  "derivatives/forwards-futures": [
    "F_{0,T}=S₀×(1+r)^T",
    "Giá giao forward không arbitrage, không thu nhập/lưu kho/lợi ích nắm giữ; r phi rủi ro hiệu dụng năm, T năm. Thu nhập tiền xác định: (S₀−PV(income))×(1+r)^T; thêm carry thích hợp.|No-arbitrage delivery price without income, storage costs or holding benefits; r annual effective risk-free, T years. Known cash income: (S₀−PV(income))×(1+r)^T; adjust for other carry."
  ],
  "derivatives/hedge-design": [
    "h*=ρ×frac(σ_S;σ_F)",
    "ρ và volatility của thay đổi giá spot/futures cùng kỳ và cơ sở nhất quán, σ_F>0. Đây là tỷ lệ exposure, không phải trực tiếp số hợp đồng; quy đổi multiplier, đơn vị và chiều hedge.|Correlation and volatility of spot/futures price changes on matching horizon and basis; σ_F>0. Exposure hedge ratio, not directly contract count; convert multiplier, units and direction."
  ],
  "portfolio/capm": [
    "E(Rᵢ)=R_f+βᵢ×(E(Rₘ)−R_f)",
    "Lợi suất kỳ vọng cân bằng/required return; risk-free và market premium cùng kỳ và đồng tiền; beta đo rủi ro hệ thống. Không phải dự báo chắc chắn hay realized return.|Equilibrium expected/required return; risk-free and market premium on matched horizon and currency; beta measures systematic risk. Not a guaranteed forecast or realized return."
  ],
  "asset-allocation/ldi": [
    "ΔS≈−Dₐ×A×Δy+Dₗ×L×Δy",
    "S=A−L, A/L theo hiện giá; dùng duration nhạy giá nhất quán, Δy dạng thập phân. Giả định dịch chuyển yield song song cùng mức, bỏ qua convexity và spread changes.|S=A−L, A/L at present value; consistent price-sensitivity durations and decimal Δy. Assumes common parallel yield shift, ignores convexity and spread changes."
  ],
  "performance/return-measures": [
    "TWR=Π(1+rₜ)−1",
    "Return kỳ con giữa external flows, định giá tại ngày dòng tiền. TWR này là lũy kế, annualize khi cần; MWR dùng IRR của dòng tiền nhà đầu tư.|Subperiod returns between external flows, value at flow dates. This TWR is cumulative; annualize as needed; MWR uses investor cash-flow IRR."
  ],
  "performance/appraisal": [
    "IR=frac(MeanActiveReturn;TrackingError)",
    "MeanActiveReturn là trung bình số học portfolio return−benchmark; TE là SD active return cùng chuỗi/kỳ hạn. IR khác appraisal ratio=alpha/residual risk.|MeanActiveReturn is arithmetic mean portfolio-minus-benchmark return; TE is SD of matched active returns. IR differs from appraisal ratio=alpha/residual risk."
  ]
});
  // Batch 2: original Level I 2027 return, benchmark and TVM learning sections.
  const returnModule=chapters.quantitative.tvm;
  returnModule.sections.push(...[
  {
    "title": "Lợi suất: phần thưởng cho thời gian và rủi ro|Returns: compensation for time and risk",
    "text": "Lợi suất thực hiện (realized return) được quan sát sau đầu tư, expected return là kỳ vọng trước đầu tư và required return là mức tối thiểu nhà đầu tư đòi hỏi cho rủi ro và thời hạn. Discount rate dùng để quy dòng tiền về hiện tại; opportunity cost là lợi ích của phương án thay thế tốt nhất bị bỏ qua. Risk-free rate phải khớp tiền tệ và kỳ hạn, và không đồng nghĩa lợi suất thực không rủi ro nếu có lạm phát bất định. Có thể phân tích lãi suất danh nghĩa thành lãi thực phi rủi ro và phần bù lạm phát, tín dụng, thanh khoản, kỳ hạn; phép cộng là xấp xỉ, các premiums không nhất thiết độc lập. Nếu lãi thực 2% và lạm phát kỳ vọng 3%, nominal risk-free chính xác theo Fisher là 1,02×1,03−1=5,06%, trước các premium khác.|Realized return is observed after investment, expected return is a forward-looking estimate, and required return is the minimum compensation demanded for horizon and risk. A discount rate converts future cash to present value; opportunity cost is the benefit of the best forgone alternative. A risk-free rate must match currency and maturity and is not risk-free in real purchasing power when inflation is uncertain. Nominal yields can be analyzed through a real risk-free rate and inflation, credit, liquidity and maturity premia; adding components is an approximation, not a claim of independence. With real rate 2% and expected inflation 3%, exact Fisher nominal risk-free is 1.02×1.03−1=5.06%, before other premia."
  },
  {
    "title": "Holding period return và các nguồn lợi suất|Holding period return and its components",
    "text": "Holding period return (HPR) = (P₁−P₀+D)/P₀ khi cổ tức D nhận cuối kỳ, không có dòng vốn ngoài. Income yield = D/P₀; capital gain yield=(P₁−P₀)/P₀. Ví dụ mua 80, bán 84, cổ tức 2: HPR=7,5%, gồm 5% tăng giá và 2,5% thu nhập. Nếu nhận phân phối giữa kỳ, tổng giá trị cuối kỳ phụ thuộc giả định tái đầu tư; đo TWR bằng chia kỳ tại dòng vốn ngoài. Gross return trước phí quản lý khác net return; after-tax return phụ thuộc thuế từng nguồn và thời điểm. Nếu toàn bộ lợi suất 10% chịu thuế 20% ngay cuối kỳ, net after-tax=8%; đây không phải công thức phổ quát cho thuế hoãn lại. Với leverage đơn giản: tài sản 150, vốn chủ 100, vay 50 lãi 6%; tài sản tăng 10% tạo 15, trừ lãi 3 còn 12, tức equity return 12% trước thuế/phí. Nếu tài sản giảm 10%, equity return −18%.|Holding period return (HPR)=(P₁−P₀+D)/P₀ when distribution D arrives at period end and no external capital flows occur. Income yield=D/P₀; capital gain yield=(P₁−P₀)/P₀. Buy at 80, sell at 84, receive 2: HPR=7.5%, consisting of 5% capital gain and 2.5% income. Intermediate distributions require a reinvestment convention for terminal wealth; TWR splits at external flows. Gross return before management fees differs from net return; after-tax return depends on taxation of components and timing. If all 10% return is taxed at 20% at period end, after-tax return is 8%; deferred taxes require different treatment. Simple leverage: assets150, equity100, borrow50 at 6%; asset return10% generates15, less interest3 gives equity return12% before tax/fees. An asset loss of10% gives equity return−18%."
  },
  {
    "title": "Trung bình số học, hình học và điều hòa|Arithmetic, geometric and harmonic means",
    "text": "Arithmetic mean là tổng lợi suất chia số kỳ, thích hợp mô tả kỳ trung bình hoặc ước lượng kỳ vọng một kỳ trong điều kiện phù hợp. Geometric mean đo lãi kép: [Π(1+Rₜ)]^(1/n)−1, yêu cầu gross returns dương cho công thức thông thường. Hai năm +25% và −20%: arithmetic=2,5%, cumulative=1,25×0,8−1=0%, geometric=0%. Không lấy trung bình trực tiếp của phần trăm khi đo tăng trưởng tài sản. Harmonic mean = n/Σ(1/xᵢ) cho giá trị dương, phù hợp trung bình giá mua khi đầu tư số tiền bằng nhau. Đầu tư 120 tại giá 10 và 120 tại giá 20, mua 12+6=18 đơn vị; cost/unit=240/18=13,3333, không phải 15. Trọng số điều hòa dùng tỷ trọng số tiền nếu số tiền khác nhau. Không dùng harmonic mean của chuỗi signed returns như tốc độ tăng trưởng.|The arithmetic mean averages periodic returns and can describe a typical period or estimate one-period expectation under suitable conditions. The geometric mean measures compounding: [Π(1+Rₜ)]^(1/n)−1, with positive gross returns for the usual formula. Two years +25% and −20% yield arithmetic mean2.5%, cumulative return1.25×0.8−1=0%, and geometric mean0%. Do not directly average percentages to measure wealth growth. The harmonic mean=n/Σ(1/xᵢ) for positive observations is useful for average acquisition price with equal cash purchases. Invest120 at price10 and120 at price20: acquire12+6=18 units, cost/unit240/18=13.3333, not15. A weighted harmonic mean uses capital weights for unequal purchases. Do not use the harmonic mean of signed returns as a growth rate."
  },
  {
    "title": "Annualization, log return và sức mua|Annualization, log returns and purchasing power",
    "text": "Nếu HPR trong T năm, annualized effective return=(1+HPR)^(1/T)−1; không nhân tuyến tính trừ khi rõ là simple annualization. 6 tháng tăng 8% cho 16,64% năm theo giả định lặp lại, không phải dự báo. Continuously compounded return=ln(1+HPR), đổi ngược exp(r)−1; log returns cộng qua kỳ liên tiếp nhưng không cộng trọng số danh mục như simple returns. Gross return phải dương. Fisher exact: real return=(1+nominal)/(1+inflation)−1. Nominal 8%, lạm phát 5%: real=2,8571%, không phải chính xác 3%. APR 12% ghép tháng: periodic rate=1%, EAR=(1,01)^12−1=12,6825%; nếu 12% là EAR thì monthly=(1,12)^(1/12)−1. Continuous compounding FV=PV×exp(rT), annual effective=exp(r)−1 khi r là continuous annual rate.|For HPR over T years, annualized effective return=(1+HPR)^(1/T)−1; linear scaling is only a stated simple annualization. A six-month gain of8% annualizes to16.64% assuming repetition, not a forecast. Continuously compounded return=ln(1+HPR), reversed by exp(r)−1; log returns add across consecutive periods but portfolio log returns are not ordinary weighted averages of constituent log returns. Gross return must be positive. Exact Fisher real return=(1+nominal)/(1+inflation)−1. Nominal8%, inflation5% gives real2.8571%, not exactly3%. APR12% compounded monthly gives periodic1%, EAR=(1.01)^12−1=12.6825%; if12% is EAR, monthly rate=(1.12)^(1/12)−1. Continuous compounding FV=PV×exp(rT), effective annual rate=exp(r)−1 for continuous annual r."
  },
  {
    "title": "TWR và MWR: ai quyết định dòng tiền?|TWR and MWR: who controls cash flows?",
    "text": "Time-weighted return (TWR) chia danh mục tại mỗi external cash flow, tính lợi suất giữa giá trị ngay sau dòng vốn trước và ngay trước dòng vốn sau, rồi nhân gross returns. Money-weighted return (MWR) là IRR theo góc nhìn nhà đầu tư, tiền góp âm, tiền rút và terminal proceeds dương. Ví dụ đầu năm 1 góp100; cuối năm 1 danh mục110, góp thêm90 thành200; cuối năm 2 còn180. R₁=10%, R₂=−10%; TWR lũy kế=1,1×0,9−1=−1%, annualized≈−0,5013%. MWR năm giải −100−90/(1+r)+180/(1+r)^2=0, nghiệm hợp lệ≈−3,49%. MWR thấp hơn do thêm vốn trước kỳ xấu. TWR phù hợp đánh giá manager không kiểm soát dòng vốn; MWR mô tả trải nghiệm vốn nhà đầu tư. IRR có thể nhiều hoặc không có nghiệm, đặc biệt khi đổi dấu nhiều lần. Dòng tiền không đều cần thời gian thực theo quy ước day count.|Time-weighted return (TWR) splits the portfolio at external cash flows, measures returns from values just after the prior flow to just before the next, then links gross returns. Money-weighted return (MWR) is investor-perspective IRR, with contributions negative and withdrawals and terminal proceeds positive. Invest100 at year1 start; value110 at year1 end, add90 to reach200; year2 ends at180. R₁=10%, R₂=−10%; cumulative TWR=1.1×0.9−1=−1%, annualized≈−0.5013%. Annual MWR solves −100−90/(1+r)+180/(1+r)^2=0, valid root≈−3.49%. MWR is lower because more capital preceded the bad period. TWR suits manager evaluation when flows are outside control; MWR captures the investor's capital experience. IRR can have multiple or no solutions, especially with multiple sign changes. Irregular flows require actual elapsed times under a stated day-count convention."
  },
  {
    "title": "Benchmark và xây dựng chỉ số|Benchmarks and index construction",
    "text": "Benchmark phải khớp mandate, asset class, currency, risk và return convention. Price-weighted index=ΣP/divisor; market-cap-weighted index=Σ(P×shares)/divisor; float-adjusted dùng số cổ phần tự do giao dịch. Equal-weighted phân bổ cùng trọng số tại rebalance, sau đó weights drift; fundamental weighting dùng số liệu như sales/book value theo phương pháp công bố. Ví dụ A giá20 với 10 shares, B giá80 với 10 shares; giá cuối 22 và76, không cổ tức hay corporate action. Price weights 20%/80%; cap weights trùng vì shares bằng nhau; return=−2%. Equal-weight return=(10%−5%)/2=2,5%. Nếu A 40 shares, B 10 shares, cap ban đầu bằng nhau, cap-weight return=2,5%. Price index không tính cash dividends; total return index giả định tái đầu tư theo phương pháp index. Khi split hoặc thành phần thay đổi, điều chỉnh divisor để không tạo return giả. Ví dụ tổng giá100, divisor1, split B 2:1 làm tổng giá60; divisor mới0,6 giữ index100.|A benchmark should match mandate, asset class, currency, risk and return convention. Price-weighted index=ΣP/divisor; market-cap-weighted index=Σ(P×shares)/divisor; float adjustment uses eligible freely traded shares. Equal weights apply at rebalancing and subsequently drift; fundamental weighting uses metrics such as sales or book value under a stated method. A price20 with10 shares, B price80 with10 shares; closing prices22 and76, no dividends or corporate actions. Price weights20%/80%; cap weights coincide because share counts match; return−2%. Equal-weight return=(10%−5%)/2=2.5%. If A has40 shares and B10, initial caps are equal and cap-weight return=2.5%. Price indexes exclude cash dividends; total-return indexes reinvest under their methodology. Splits or constituent changes require divisor adjustment to avoid artificial returns. If summed prices100 with divisor1 and a 2-for-1 split of B lowers sum to60, new divisor0.6 preserves index100."
  },
  {
    "title": "Định giá dòng tiền trái phiếu và cổ phiếu|Valuing bond and equity cash flows",
    "text": "PV=Σ CFₜ/(1+rₜ)^t với rₜ là spot discount rate phù hợp kỳ hạn, currency và risk. Nếu flat annual effective 5%, bond 2 năm mệnh giá100, coupon6 mỗi năm: giá=6/1,05+106/1,05²=101,8594. YTM là nghiệm dùng một rate chung cho promised cash flows; với zero-coupon giá90, nhận100 sau 2 năm, y=(100/90)^(1/2)−1≈5,4093%. Gordon DDM P₀=D₁/(k−g) với k>g và tăng trưởng bền vững; P₀=50, D₁=3, g=4% cho implied k=10%; nếu k=9%, implied g=3% khi giữ D₁ cố định. Preferred perpetual không callable/nonconvertible, dividend cố định4, k8%: value50. Ordinary annuity PV=C[1−(1+r)^−n]/r; r=0 dùng nC; annuity due nhân (1+r). So sánh implied return với required return trên cùng basis, không xem implied return là realized return chắc chắn.|PV=Σ CFₜ/(1+rₜ)^t using spot discount rates matched to maturity, currency and risk. At flat annual effective5%, a two-year bond with par100 and annual coupon6 is worth6/1.05+106/1.05²=101.8594. YTM solves a single rate for promised cash flows; zero-coupon price90 and maturity100 in two years implies y=(100/90)^(1/2)−1≈5.4093%. Gordon DDM P₀=D₁/(k−g), requiring k>g and sustainable growth; price50, D₁3, g4% imply k10%; if k9%, implied g3% holding D₁ fixed. Noncallable, nonconvertible perpetual preferred paying4 at k8% is worth50. Ordinary annuity PV=C[1−(1+r)^−n]/r; at r=0 use nC; annuity due multiplies by (1+r). Compare implied and required returns on matching bases, not as guaranteed realized returns."
  },
  {
    "title": "Cash-flow additivity, forward và quyền chọn|Cash-flow additivity, forwards and options",
    "text": "Cash-flow additivity: hai danh mục có cùng dòng tiền ở mọi thời điểm và trạng thái phải cùng giá trong mô hình không arbitrage (bỏ qua ma sát, với khả năng giao dịch phù hợp). Spot 1 năm 4%, spot 2 năm 5%: forward năm thứ hai=(1,05²/1,04)−1=6,0096%, vì hai cách đầu tư risk-free đến năm2 phải tương đương. Covered interest parity với tỷ giá USD/EUR=1,20, lãi USD5%, EUR2%: forward USD/EUR=1,20×1,05/1,02=1,235294. Đây là giá khóa theo no-arbitrage, không phải dự báo spot. Một-period call: S₀=100, Sᵤ=120, S_d=80, K=100, risk-free gross1,05. Payoffs 20/0. Replicating portfolio giữ Δ=(20−0)/(120−80)=0,5 share; vay 40/1,05=38,0952 hôm nay để trả40 cuối kỳ. Call value=50−38,0952=11,9048. Risk-neutral q=(1,05−0,8)/(1,2−0,8)=0,625, chiết khấu expected payoff12,5/1,05=11,9048. Điều kiện d<1+r<u, không cổ tức và giao dịch không ma sát; q không phải xác suất thực tế.|Cash-flow additivity: portfolios with identical cash flows at every date and state have identical prices in a no-arbitrage model with feasible trading and no frictions. One-year spot4%, two-year spot5% imply year-two forward=(1.05²/1.04)−1=6.0096% because two risk-free investment routes to year2 must agree. Covered interest parity with USD/EUR1.20, USD rate5%, EUR rate2% gives forward USD/EUR=1.20×1.05/1.02=1.235294. This is a no-arbitrage locked price, not a spot forecast. One-period call: S₀100, Sᵤ120, S_d80, K100, risk-free gross1.05. Payoffs20/0. Replicate with Δ=(20−0)/(120−80)=0.5 share and borrow40/1.05=38.0952 today, repaying40 at maturity. Call value50−38.0952=11.9048. Risk-neutral q=(1.05−0.8)/(1.2−0.8)=0.625; discounted expected payoff12.5/1.05=11.9048. Requires d<1+r<u, no dividends and frictionless trading; q is not the real-world probability."
  }
]);
  returnModule.practice=[
  {
    "id": "q2027-return-1",
    "question": "Mua giá 50, cuối kỳ 47, cổ tức 4. HPR?|Buy at50, end47, dividend4. HPR?",
    "options": [
      "2%",
      "−6%",
      "8%"
    ],
    "correct": 0,
    "explanation": "(47−50+4)/50=2%; −6% chỉ là price return.|(47−50+4)/50=2%; −6% is price-only return."
  },
  {
    "id": "q2027-return-2",
    "question": "Hai kỳ +20%, −20%. Lợi suất gộp?|Two periods +20%, −20%. Cumulative return?",
    "options": [
      "0%",
      "−4%",
      "4%"
    ],
    "correct": 1,
    "explanation": "1,2×0,8−1=−4%.|1.2×0.8−1=−4%."
  },
  {
    "id": "q2027-return-3",
    "question": "Mua cùng số tiền tại giá 10 và 40. Giá vốn trung bình?|Equal cash purchases at prices10 and40. Average cost?",
    "options": [
      "25",
      "16",
      "20"
    ],
    "correct": 1,
    "explanation": "Harmonic mean=2/(1/10+1/40)=16.|Harmonic mean=2/(1/10+1/40)=16."
  },
  {
    "id": "q2027-return-4",
    "question": "6 tháng tăng 10%, annualized effective?|Six-month gain10%, annualized effective?",
    "options": [
      "20%",
      "21%",
      "10%"
    ],
    "correct": 1,
    "explanation": "1,10²−1=21%.|1.10²−1=21%."
  },
  {
    "id": "q2027-return-5",
    "question": "Nominal 12%, inflation 5%. Real return?|Nominal12%, inflation5%. Real return?",
    "options": [
      "7%",
      "6.67%",
      "7.35%"
    ],
    "correct": 1,
    "explanation": "1,12/1,05−1≈6,67%.|1.12/1.05−1≈6.67%."
  },
  {
    "id": "q2027-return-6",
    "question": "APR 6% ghép tháng: EAR?|APR6% monthly: EAR?",
    "options": [
      "6%",
      "6.17%",
      "6.50%"
    ],
    "correct": 1,
    "explanation": "1,005^12−1≈6,17%.|1.005^12−1≈6.17%."
  },
  {
    "id": "q2027-return-7",
    "question": "R₁=20%, R₂=−10%. TWR lũy kế?|R₁=20%, R₂=−10%. Cumulative TWR?",
    "options": [
      "10%",
      "8%",
      "12%"
    ],
    "correct": 1,
    "explanation": "1,2×0,9−1=8%.|1.2×0.9−1=8%."
  },
  {
    "id": "q2027-return-8",
    "question": "Góp100 tại t0, góp100 tại t1, nhận231 tại t2. MWR năm?|Contribute100 at t0,100 at t1, receive231 at t2. Annual MWR?",
    "options": [
      "10%",
      "15.5%",
      "21%"
    ],
    "correct": 0,
    "explanation": "−100−100/1,1+231/1,1²=0; nghiệm10%.|−100−100/1.1+231/1.1²=0; root10%."
  },
  {
    "id": "q2027-return-9",
    "question": "Hai cổ phiếu giá10/30 tăng 10% và giảm 10%, số shares bằng nhau. Price-weighted return?|Two stocks priced10/30 gain10% and lose10%; equal shares. Price-weighted return?",
    "options": [
      "0%",
      "−5%",
      "5%"
    ],
    "correct": 1,
    "explanation": "0,25×10%+0,75×(−10%)=−5%.|0.25×10%+0.75×(−10%)=−5%."
  },
  {
    "id": "q2027-return-10",
    "question": "Tổng giá chỉ số80, divisor2. Split làm tổng giá60. Divisor mới?|Index price sum80, divisor2. Split lowers sum to60. New divisor?",
    "options": [
      "1.5",
      "2",
      "2.67"
    ],
    "correct": 0,
    "explanation": "Mức chỉ số cũ40; divisor=60/40=1,5.|Prior index40; divisor=60/40=1.5."
  },
  {
    "id": "q2027-return-11",
    "question": "Zero coupon trả121 sau 2 năm, yield10%. PV?|Zero coupon pays121 in two years, yield10%. PV?",
    "options": [
      "100",
      "110",
      "99"
    ],
    "correct": 0,
    "explanation": "121/1,1²=100.|121/1.1²=100."
  },
  {
    "id": "q2027-return-12",
    "question": "P₀=40, D₁=2, g=3%. Required return hàm ý?|P₀40, D₁2, g3%. Implied required return?",
    "options": [
      "5%",
      "8%",
      "3%"
    ],
    "correct": 1,
    "explanation": "k=2/40+3%=8%.|k=2/40+3%=8%."
  },
  {
    "id": "q2027-return-13",
    "question": "Spot 1 năm 3%, 2 năm 4%. Forward năm thứ hai?|One-year spot3%, two-year spot4%. Year-two forward?",
    "options": [
      "5.01%",
      "4%",
      "1%"
    ],
    "correct": 0,
    "explanation": "1,04²/1,03−1≈5,01%.|1.04²/1.03−1≈5.01%."
  },
  {
    "id": "q2027-return-14",
    "question": "USD/EUR 1.10, USD rate4%, EUR rate2%. Forward 1 năm?|USD/EUR1.10, USD rate4%, EUR rate2%. One-year forward?",
    "options": [
      "1.0788",
      "1.1216",
      "1.1000"
    ],
    "correct": 1,
    "explanation": "1,10×1,04/1,02≈1,1216.|1.10×1.04/1.02≈1.1216."
  },
  {
    "id": "q2027-return-15",
    "question": "S₀100, Su120, Sd80, strike100, r5%. Giá call?|S₀100, Su120, Sd80, strike100, r5%. Call value?",
    "options": [
      "10",
      "12.5",
      "11.90"
    ],
    "correct": 2,
    "explanation": "q=0,625; 20×0,625/1,05≈11,90.|q=0.625; 20×0.625/1.05≈11.90."
  },
  {
    "id": "q2027-return-16",
    "question": "Lợi suất log của HPR 10%?|Log return of HPR10%?",
    "options": [
      "9.53%",
      "10%",
      "10.52%"
    ],
    "correct": 0,
    "explanation": "ln(1,1)=0,09531.|ln(1.1)=0.09531."
  }
];
  returnModule.refs=['curriculum','quant2027','quantRates','quantTVM'];
  sources.quant2027=['CFA Institute · 2027 Level I topic outline','https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf'];
  sources.quantRates=['CFA Institute · Rates and Returns (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/rates-and-returns'];
  sources.quantTVM=['CFA Institute · Time Value of Money (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/time-value-money'];
  // Batch 3: original Level I statistical methods.
  const statsSections={
  "probability": [
    {
      "title": "5.1 Xu hướng trung tâm và vị trí|5.1 Central tendency and location",
      "text": "Sắp xếp lợi suất −10%,0%,5%,10%,20%: arithmetic mean=5%, median=5%, range=30 điểm %. Mode là giá trị xuất hiện nhiều nhất; có thể nhiều mode. Median ít nhạy outlier. Percentile theo quy ước nội suy L=(n+1)p với p dạng thập phân: Q1 tại 1,5 =−5%, Q3 tại 4,5=15%, IQR=20 điểm %. Chỉ nội suy giữa các vị trí hợp lệ; nhiều quy ước khác nhau cho mẫu nhỏ, đọc yêu cầu đề. Quartiles chia bốn, quintiles chia năm, deciles chia mười. Trimmed mean bỏ quan sát hai đuôi; winsorized mean thay chúng bằng ngưỡng. Cả hai giảm ảnh hưởng outlier nhưng có thể che giấu crash risk.|Order returns −10%,0%,5%,10%,20%: arithmetic mean5%, median5%, range30 percentage points. Mode is the most frequent observation; multiple modes are possible. Median is less sensitive to extremes. For illustrative percentile convention L=(n+1)p with decimal p, Q1 at1.5 is−5%, Q3 at4.5 is15%, IQR20 pp. Interpolate only between valid ranks; small-sample conventions differ. Quartiles divide into four, quintiles five, deciles ten. Trimmed means discard tail observations; winsorized means replace them with cutoffs. Both reduce outlier influence but may hide crash risk."
    },
    {
      "title": "5.2 Dispersion và downside risk|5.2 Dispersion and downside risk",
      "text": "Cùng chuỗi, deviations quanh mean5% là −15,−5,0,5,15 điểm %. Mean absolute deviation=8 điểm %, sum squared deviations=500 điểm % bình phương. Population variance=100, SD10 điểm %; sample variance=125, SD11,1803 điểm %. Bessel correction n−1 bù một bậc tự do do ước lượng mean; sample SD không tự unbiased. Target semi-deviation với B=5% dùng min(R−B,0): nếu chia n−1, sqrt(250/4)=7,9057 điểm %, nếu chia n thì 7,0711; ghi rõ convention. Không lấy SD riêng nhóm dưới target. CV=s/mean=2,2361, chỉ so meaningful khi mean dương và không gần zero. Risk annualization bằng căn thời gian cần assumptions về dependence.|For the same series, deviations from mean5% are −15,−5,0,5,15 pp. Mean absolute deviation8 pp, sum of squares500 squared pp. Population variance100, SD10 pp; sample variance125, SD11.1803 pp. Bessel correction n−1 accounts for a degree of freedom lost estimating the mean; sample SD need not be unbiased. Target semi-deviation at B=5% uses min(R−B,0): divide by n−1 for sqrt(250/4)=7.9057 pp, or n for7.0711; state convention. Do not calculate SD of only below-target observations. CV=s/mean=2.2361 is meaningful for positive means not near zero. Square-root annualization requires appropriate dependence assumptions."
    },
    {
      "title": "5.3 Skewness và kurtosis|5.3 Skewness and kurtosis",
      "text": "Moment trung tâm bậc k là E[(X−μ)^k]. Skewness=E[(X−μ)^3]/σ³; kurtosis=E[(X−μ)^4]/σ⁴ nếu moments hữu hạn và σ>0. Skew âm thường đuôi trái dài, dương đuôi phải; thứ tự mean/median/mode chỉ là heuristic. Normal skew0, raw kurtosis3, excess0. Leptokurtic excess dương, platykurtic âm, mesokurtic0. Kurtosis nhạy extreme observations, không trực tiếp cho tail probability tại một ngưỡng. Ví dụ P(−3)=P(3)=0,05, P(0)=0,9: mean0, variance0,9, skew0, raw kurtosis10, excess7. Sample estimators có corrections khác nhau. Strategy thu phí đều nhưng hiếm lỗ lớn có thể skew âm dù mean dương.|The kth central moment is E[(X−μ)^k]. Skewness=E[(X−μ)^3]/σ³; kurtosis=E[(X−μ)^4]/σ⁴ when moments are finite and σ>0. Negative skew often has a long left tail; positive a long right tail; mean/median/mode ordering is a heuristic. Normal skew0, raw kurtosis3, excess0. Leptokurtic excess positive, platykurtic negative, mesokurtic zero. Kurtosis is sensitive to extremes, not a direct tail probability at a threshold. P(−3)=P(3)=0.05, P(0)=0.9: mean0, variance0.9, skew0, raw kurtosis10, excess7. Sample estimators use different corrections. A strategy collecting small premiums with rare large losses may have negative skew despite a positive mean."
    },
    {
      "title": "5.4 Covariance và correlation|5.4 Covariance and correlation",
      "text": "A=(0,10,20)%, B=(20,10,0)% cùng ngày. Mean đều10%; sample covariance=[(−10)(10)+0+(10)(−10)]/2=−100 điểm % bình phương, SD mỗi bên10 điểm %, correlation=−1. Correlation=Cov/(σAσB), không đơn vị, nằm [−1,1] nếu SD dương. Covariance đổi theo đơn vị; zero correlation không hàm ý independence (X đối xứng, Y=X²). Independence với moments hữu hạn hàm ý covariance0. Không đồng nhất association và causation; kiểm tra outliers, regime shifts, currency, timing và nonlinearity. Constant series làm correlation undefined.|Matched dates A=(0,10,20)%, B=(20,10,0)%. Means10%; sample covariance=[(−10)(10)+0+(10)(−10)]/2=−100 squared pp, each SD10 pp, correlation−1. Correlation=Cov/(σAσB), dimensionless and in [−1,1] for positive SDs. Covariance changes with units; zero correlation does not imply independence (symmetric X and Y=X²). Independence with finite moments implies zero covariance. Association is not causation; check outliers, regimes, currency, timing and nonlinearity. Constant series make correlation undefined."
    },
    {
      "title": "6.1 Xác suất và phân phối đồng thời|6.1 Probability and joint distributions",
      "text": "P(A∪B)=P(A)+P(B)−P(A∩B); conditional probability=P(A∩B)/P(B) nếu P(B)>0. Mutually exclusive events có xác suất dương không independent. PMF gán mass rời rạc; PDF là mật độ liên tục, probability là diện tích; CDF=P(X≤x). Joint distribution gán xác suất cho nhiều biến; marginal cộng qua biến khác. Joint up/good0,4, up/bad0,1, down/good0,2, down/bad0,3: P(up)=0,5, P(good)=0,6, P(up given good)=2/3. Không independent vì 0,4≠0,5×0,6. Đảm bảo xác suất không âm, tổng outcome loại trừ đầy đủ=1.|P(A∪B)=P(A)+P(B)−P(A∩B); conditional probability=P(A∩B)/P(B) for P(B)>0. Mutually exclusive positive-probability events are not independent. PMF gives discrete mass; PDF gives continuous density, probability is area; CDF=P(X≤x). Joint distributions assign probabilities to multiple variables; marginalize over the other variable. Joint up/good0.4, up/bad0.1, down/good0.2, down/bad0.3: P(up)=0.5, P(good)=0.6, P(up given good)=2/3. Not independent because0.4 differs from0.5×0.6. Nonnegative exhaustive disjoint outcome probabilities sum to1."
    },
    {
      "title": "6.2 Moments không điều kiện|6.2 Unconditional moments",
      "text": "60% growth (A10%,B20%),40% recession (A−5%,B−10%). E(A)=4%, E(B)=8%; E(A²)=0,007, variance A=0,007−0,04²=0,0054, SD≈7,35%. E(AB)=0,014, covariance=0,014−0,04×0,08=0,0108; B=2A nên correlation1. E(aX+b)=aE(X)+b, Var(aX+b)=a²Var(X), Cov(aX,bY)=abCov(X,Y). Kỳ vọng cộng không cần independence; variance tổng cần covariance. Đây là distribution với p weights, không chia n−1 như sample. Xác suất và returns giả định có model risk.|Growth60% (A10%,B20%), recession40% (A−5%,B−10%). E(A)=4%, E(B)=8%; E(A²)=0.007, variance A=0.007−0.04²=0.0054, SD≈7.35%. E(AB)=0.014, covariance=0.014−0.04×0.08=0.0108; B=2A gives correlation1. E(aX+b)=aE(X)+b, Var(aX+b)=a²Var(X), Cov(aX,bY)=abCov(X,Y). Expectation adds without independence; variance of a sum needs covariance. Probability weights are not the sample n−1 denominator. Assumed probabilities and returns carry model risk."
    },
    {
      "title": "6.3 Các phân phối tài chính|6.3 Financial probability distributions",
      "text": "Bernoulli (0/1): mean p, variance p(1−p). Binomial n trials độc lập cùng p: mean np, variance np(1−p), mass C(n,k)p^k(1−p)^(n−k). 3 defaults độc lập p10%: P(ít nhất1)=1−0,9³=27,1%, independence có thể sai trong recession. Uniform liên tục [a,b]: mean(a+b)/2, variance(b−a)²/12. Normal N(μ,σ²), z=(x−μ)/σ, khoảng ±1,2,3 SD chứa khoảng68,27%,95,45%,99,73%; normal simple returns có thể dưới −100%. Nếu ln(S)~N(m,v), lognormal price dương, mean exp(m+v/2), median exp(m), variance=(exp(v)−1)exp(2m+v). Student t đuôi dày, mean0 nếu df>1, variance df/(df−2) nếu df>2. Chi-square df k: mean k, variance2k. F(d1,d2) là tỷ số independent chi-square đã chia df; mean d2/(d2−2) nếu d2>2, variance hữu hạn nếu d2>4. Poisson đếm với rate λ cố định và independent increments: mean=variance=λ. Chọn phân phối theo support, moments, tails và dependence.|Bernoulli (0/1): mean p, variance p(1−p). Binomial n independent equal-p trials: mean np, variance np(1−p), mass C(n,k)p^k(1−p)^(n−k). Three independent defaults p10%: P(at least one)=1−0.9³=27.1%; independence can fail in recessions. Continuous uniform [a,b]: mean(a+b)/2, variance(b−a)²/12. Normal N(μ,σ²), z=(x−μ)/σ; within ±1,2,3 SD lie about68.27%,95.45%,99.73%; normal simple returns can fall below−100%. If ln(S)~N(m,v), lognormal price is positive, mean exp(m+v/2), median exp(m), variance=(exp(v)−1)exp(2m+v). Student t has heavier tails, mean0 for df>1, variance df/(df−2) for df>2. Chi-square df k: mean k, variance2k. F(d1,d2) ratios independent df-scaled chi-squares, mean d2/(d2−2) if d2>2, finite variance if d2>4. Poisson counts with constant rate λ and independent increments have mean=variance=λ. Choose distributions by support, moments, tails and dependence."
    },
    {
      "title": "6.4 Conditional moments và luật tổng rủi ro|6.4 Conditional moments and total risk",
      "text": "P(G)=0,6, P(R)=0,4. Trong G, outcome đồng xác suất (A,B)=(10%,20%) hoặc (20%,10%); trong R, (−10%,−20%) hoặc (0%,0%). E(A given G)=15%, E(B given G)=15%, Var(A given G)=0,0025, Cov(A,B given G)=−0,0025. Trong R means −5%,−10%, Var(A)=0,0025, Cov=0,005. E(A)=7%, E(B)=5%. Law of total variance: Var(A)=E[Var(A given regime)]+Var(E[A given regime])=0,0025+0,0096=0,0121, SD11%. Law of total covariance: Cov=E[conditional covariance]+Cov(conditional means)=0,0005+0,012=0,0125. Risk trong trạng thái thấp không bảo đảm risk tổng thấp; correlation/covariance có thể đổi dấu. Chuẩn hóa probability trong mỗi nhánh.|P(G)=0.6, P(R)=0.4. Within G equally likely (A,B)=(10%,20%) or (20%,10%); within R (−10%,−20%) or (0%,0%). E(A given G)=15%, E(B given G)=15%, Var(A given G)=0.0025, Cov(A,B given G)=−0.0025. In R means−5%,−10%, Var(A)=0.0025, Cov=0.005. E(A)=7%, E(B)=5%. Total variance=expected conditional variance+variance of conditional means=0.0025+0.0096=0.0121, SD11%. Total covariance=expected conditional covariance+covariance of conditional means=0.0005+0.012=0.0125. Low within-regime risk need not imply low total risk; covariance can change sign. Normalize within-branch probabilities."
    },
    {
      "title": "6.5 Bayesian updating|6.5 Bayesian updating",
      "text": "Prior default5%; signal xấu nếu default80%, nếu không10%. Joint default/signal0,04; nondefault/signal0,095; evidence0,135. Posterior default=0,04/0,135≈29,63%, không phải80%. Không signal: posterior=0,05×0,2/(0,05×0,2+0,95×0,9)≈1,156%. Nếu recovery40%, expected loss fraction trước signal3%, sau signal17,78%. Không đồng nhất với accounting ECL chiết khấu. Cập nhật posterior thành prior khi có evidence mới; nếu signals dependent, likelihood phải condition trên evidence cũ để tránh double-counting. Kiểm tra false positives, calibration và model uncertainty.|Prior default5%; bad signal conditional on default80%, otherwise10%. Joint default/signal0.04; nondefault/signal0.095; evidence0.135. Posterior default=0.04/0.135≈29.63%, not80%. No signal: posterior=0.05×0.2/(0.05×0.2+0.95×0.9)≈1.156%. With recovery40%, expected loss fraction rises from3% to17.78%. Not discounted accounting ECL. Use posterior as prior for new evidence; dependent signals require conditioning likelihood on previous evidence to avoid double-counting. Check false positives, calibration and model uncertainty."
    }
  ],
  "sampling": [
    {
      "title": "7.1 Chọn mẫu và estimator|7.1 Sampling and estimators",
      "text": "Population là tập mục tiêu, sampling frame là danh sách truy cập, sample là quan sát. Parameter μ khác statistic x̄; estimator là quy tắc, estimate là giá trị. Simple random sampling cho mỗi mẫu cỡ n cơ hội bằng nhau; stratified lấy trong mỗi stratum; cluster chọn một số nhóm rồi khảo sát toàn bộ hoặc một phần; systematic chọn mỗi k sau random start, dễ sai nếu dữ liệu có periodicity. Convenience/judgment không bảo đảm xác suất chọn biết được. Selection, nonresponse, survivorship, look-ahead bias làm suy luận sai. Unbiased estimator có E(estimator)=parameter; consistency hội tụ xác suất, efficiency so variance giữa estimator phù hợp. Mẫu lớn không chữa bias; cluster/serial dependence làm effective n thấp.|Population is the target set, sampling frame the accessible list, sample the observations. Parameter μ differs from statistic x̄; estimator is a rule, estimate its realized value. Simple random sampling gives equal chance to every size-n sample; stratification samples each stratum; cluster sampling selects groups then surveys all or some members; systematic uses every kth unit after a random start, vulnerable to periodicity. Convenience/judgment lack guaranteed known inclusion probabilities. Selection, nonresponse, survivorship and look-ahead bias distort inference. Unbiased means expected estimator equals parameter; consistency is convergence in probability; efficiency compares estimator variances. Large samples do not cure bias; clustering/serial dependence can reduce effective n."
    },
    {
      "title": "7.2 CLT và khoảng tin cậy|7.2 CLT and confidence intervals",
      "text": "CLT: với IID finite variance, standardized sample mean tiến về normal khi n tăng; không biến raw data thành normal, không bảo đảm n=30 đủ mọi heavy tails. SE(mean)=σ/√n, ước s/√n. Với IID normal, σ biết dùng z; chưa biết dùng t df=n−1. Mẫu lớn t≈z; dependence cần SE thích hợp (cluster/HAC). n25, mean8%, s10%, SE2 điểm %, t*2,064: CI95%=3,872% đến12,128%. 95% là coverage của phương pháp, không là posterior probability cho μ cố định. Tăng confidence làm CI rộng hơn; tăng n25→100 làm SE giảm nửa nếu s không đổi. Prediction interval cho observation mới rộng hơn CI mean. SRS không hoàn lại từ population hữu hạn cần finite-population correction khi sampling fraction lớn.|CLT: for IID finite-variance data, standardized sample mean approaches normality as n grows; raw data do not become normal and n=30 is not universally enough. SE(mean)=σ/√n, estimated by s/√n. For IID normal data use z with known σ, t with unknown σ and df=n−1. Large-sample t approaches z; dependence needs suitable SE such as cluster/HAC. n25, mean8%, s10%, SE2 pp, t*2.064: 95% CI3.872% to12.128%. 95% is repeated-procedure coverage, not posterior probability for fixed μ. Higher confidence widens CI; increasing n25 to100 halves SE holding s fixed. Prediction intervals for new observations are wider than mean CI. Finite-population correction matters with substantial sampling fractions without replacement."
    },
    {
      "title": "7.3 Kiểm định và sai lầm|7.3 Hypothesis testing and errors",
      "text": "Đặt H0/H1, tail, alpha trước dữ liệu; kiểm assumptions, tính statistic/p-value, so critical region, diễn giải economic significance. H0 μ=0, H1 μ≠0, n25, mean4%, s10%: t=4/(10/5)=2, df24, critical ±2,064 tại5%, fail reject; p≈5,69%. H1 μ>0 định trước thì critical1,711, reject5%; không đổi tail sau kết quả. Type I reject true H0, alpha; Type II fail reject false H0, beta tại alternative cụ thể; power=1−beta. Với n cố định giảm alpha thường giảm power; n, effect size, variance tác động. 20 tests độc lập true null, alpha5%: P(ít nhất1 false positive)=1−0,95^20≈64,15%; Bonferroni alpha/m kiểm soát familywise error. Significant không chứng minh skill hoặc profit sau phí.|Prespecify H0/H1, tails and alpha; check assumptions, calculate statistic/p-value, compare critical region and assess economic significance. H0 μ=0, H1 μ≠0, n25, mean4%, s10%: t=4/(10/5)=2, df24, critical±2.064 at5%, fail to reject; p≈5.69%. Prespecified H1 μ>0 has critical1.711, reject5%; do not switch tails post hoc. Type I rejects true H0, alpha; Type II fails to reject false H0, beta at a specific alternative; power=1−beta. With fixed n, lower alpha generally reduces power; n, effect size and variance matter. For20 independent true nulls at5%, P(at least one false positive)=1−0.95^20≈64.15%; Bonferroni alpha/m controls familywise error. Significance does not establish skill or after-cost profit."
    },
    {
      "title": "7.4 Kiểm định tham số|7.4 Parametric tests",
      "text": "One-sample t kiểm mean với σ chưa biết, z với σ biết và mean normal/xấp xỉ thích hợp. Welch t cho hai mẫu independent: (x̄1−x̄2−δ0)/√(s1²/n1+s2²/n2), df Welch–Satterthwaite; pooled t dùng pooled variance và df n1+n2−2 nếu equal variances. Paired t dùng differences từng cặp: n16, mean difference1%, SD2%, t2, df15, critical hai phía2,131 nên fail reject5%. Chi-square variance test cho normal population: χ²=(n−1)s²/σ₀², df n−1. F-test independent normal variances F=s1²/s2², df n1−1,n2−1, nhạy nonnormality. Pearson zero correlation test t=r√((n−2)/(1−r²)), df n−2, IID bivariate normal hoặc điều kiện regression phù hợp. r0,5,n18: t2,309, critical2,120, reject hai phía5%. Không suy ra causality.|One-sample t tests mean with unknown σ; z uses known σ and normal or suitable approximate mean distribution. Welch independent-sample t=(x̄1−x̄2−δ0)/√(s1²/n1+s2²/n2), Welch–Satterthwaite df; pooled t uses pooled variance and df n1+n2−2 if equal variances. Paired t uses differences: n16, mean difference1%, SD2%, t2, df15, two-sided critical2.131, fail to reject5%. Normal-population variance test χ²=(n−1)s²/σ₀², df n−1. Independent normal variance F-test F=s1²/s2², df n1−1,n2−1, sensitive to nonnormality. Pearson zero correlation test t=r√((n−2)/(1−r²)), df n−2, IID bivariate normal or suitable regression conditions. r0.5,n18: t2.309, critical2.120, reject two-sided5%. No causal inference."
    },
    {
      "title": "7.5 Kiểm định phi tham số|7.5 Nonparametric and independence tests",
      "text": "Nonparametric không assumption-free. Sign test bỏ zero differences, dùng Binomial(n,0,5) dưới median difference0 và continuous independent differences. 9/10 dương: p hai phía=2×(10+1)/1024≈0,02148. Wilcoxon signed-rank dùng ranks độ lớn differences, symmetry cho location; Mann–Whitney rank-sum so independent distributions, không mặc nhiên kiểm median khi shapes khác. Spearman là Pearson của ranks, không ties rho=1−6Σd²/[n(n²−1)], ties dùng midranks; n5, Σd²4: rho0,8; cần exact/permutation hoặc approximation để test. Chi-square independence: E=rowTotal×colTotal/N, χ²=Σ(O−E)²/E, df=(r−1)(c−1). [[30,10],[10,30]], mỗi E20: χ²20 df1, reject5% critical3,841. Cần independent observations và adequate expected counts; sparse cells dùng exact test khi thích hợp. Phi tham số hữu ích ordinal/non-normal, có thể kém power khi parametric assumptions đúng.|Nonparametric is not assumption-free. Sign test drops zero differences and uses Binomial(n,0.5) under zero median and continuous independent differences. 9/10 positive: two-sided p=2×(10+1)/1024≈0.02148. Wilcoxon signed-rank uses absolute-difference ranks, symmetry for location; Mann–Whitney rank-sum compares independent distributions, not automatically medians with differing shapes. Spearman is Pearson of ranks; without ties rho=1−6Σd²/[n(n²−1)], with ties use midranks; n5, Σd²4: rho0.8; significance needs exact/permutation or suitable approximation. Chi-square independence E=rowTotal×colTotal/N, χ²=Σ(O−E)²/E, df=(r−1)(c−1). [[30,10],[10,30]], each E20: χ²20 df1, reject5% critical3.841. Requires independent observations and adequate expected counts; sparse cells may need exact tests. Rank methods suit ordinal/nonnormal data and may lose power when parametric assumptions hold."
    }
  ]
};
  const statsPractice={
  "probability": [
    {
      "id": "q2027-stat-1",
      "question": "Median của −8,0,4,6,30%?|Median of −8,0,4,6,30%?",
      "options": [
        "6%",
        "4%",
        "6.4%"
      ],
      "correct": 1,
      "explanation": "Quan sát giữa 4%.|Middle observation4%."
    },
    {
      "id": "q2027-stat-2",
      "question": "IQR của −10,0,5,10,20% theo L=(n+1)p?|IQR of −10,0,5,10,20% using L=(n+1)p?",
      "options": [
        "15 pp",
        "30 pp",
        "20 pp"
      ],
      "correct": 2,
      "explanation": "Q3−Q1=15−(−5)=20.|Q3−Q1=15−(−5)=20."
    },
    {
      "id": "q2027-stat-3",
      "question": "Sample variance của 0,10,20% dạng decimal?|Sample variance of 0,10,20% in decimals?",
      "options": [
        "0.01",
        "0.006667",
        "0.1"
      ],
      "correct": 0,
      "explanation": "0,02/(3−1)=0,01.|0.02/(3−1)=0.01."
    },
    {
      "id": "q2027-stat-4",
      "question": "Downside deviation target5%, −10,0,5,10,20%, chia n−1?|Downside deviation target5%, −10,0,5,10,20%, denominator n−1?",
      "options": [
        "7.07%",
        "11.18%",
        "7.91%"
      ],
      "correct": 2,
      "explanation": "√(250/4)≈7,91 điểm %.|√(250/4)≈7.91 pp."
    },
    {
      "id": "q2027-stat-5",
      "question": "Mean5%, SD10%, CV?|Mean5%, SD10%, CV?",
      "options": [
        "0.5",
        "2",
        "5"
      ],
      "correct": 1,
      "explanation": "10/5=2.|10/5=2."
    },
    {
      "id": "q2027-stat-6",
      "question": "Excess kurtosis normal?|Normal excess kurtosis?",
      "options": [
        "0",
        "3",
        "1"
      ],
      "correct": 0,
      "explanation": "Raw3 trừ3.|Raw3 minus3."
    },
    {
      "id": "q2027-stat-7",
      "question": "A=(0,10,20)%, B=(20,10,0)%, correlation?|A=(0,10,20)%, B=(20,10,0)%, correlation?",
      "options": [
        "0",
        "1",
        "−1"
      ],
      "correct": 2,
      "explanation": "Quan hệ tuyến tính âm hoàn hảo.|Perfect negative linear relation."
    },
    {
      "id": "q2027-stat-8",
      "question": "P(A∩B)=0,12, P(B)=0,3. P(A given B)?|P(A∩B)=0.12, P(B)=0.3. P(A given B)?",
      "options": [
        "0.4",
        "0.036",
        "0.12"
      ],
      "correct": 0,
      "explanation": "Chia joint cho evidence.|Divide joint by evidence."
    },
    {
      "id": "q2027-stat-9",
      "question": "60% A10%,40% A−5%. Expected return?|60% A10%,40% A−5%. Expected return?",
      "options": [
        "2.5%",
        "6%",
        "4%"
      ],
      "correct": 2,
      "explanation": "0,6×10−0,4×5=4%.|0.6×10−0.4×5=4%."
    },
    {
      "id": "q2027-stat-10",
      "question": "Cùng dữ liệu, variance dạng decimal?|Same data, variance in decimals?",
      "options": [
        "0.007",
        "0.0054",
        "0.054"
      ],
      "correct": 1,
      "explanation": "0,007−0,04²=0,0054.|0.007−0.04²=0.0054."
    },
    {
      "id": "q2027-stat-11",
      "question": "B=2A, Var(A)=0,0054. Cov?|B=2A, Var(A)=0.0054. Cov?",
      "options": [
        "0.0108",
        "0.0216",
        "0.0054"
      ],
      "correct": 0,
      "explanation": "Cov(A,2A)=2Var(A).|Cov(A,2A)=2Var(A)."
    },
    {
      "id": "q2027-stat-12",
      "question": "3 defaults độc lập p10%. P(ít nhất1)?|3 independent defaults p10%. P(at least one)?",
      "options": [
        "30%",
        "0.1%",
        "27.1%"
      ],
      "correct": 2,
      "explanation": "1−0,9³.|1−0.9³."
    },
    {
      "id": "q2027-stat-13",
      "question": "Uniform liên tục [2,8], variance?|Continuous uniform [2,8], variance?",
      "options": [
        "5",
        "3",
        "6"
      ],
      "correct": 1,
      "explanation": "(8−2)²/12=3.|(8−2)²/12=3."
    },
    {
      "id": "q2027-stat-14",
      "question": "Normal mean5%, SD10%, x25%. z?|Normal mean5%, SD10%, x25%. z?",
      "options": [
        "2",
        "2.5",
        "−2"
      ],
      "correct": 0,
      "explanation": "(25−5)/10=2.|(25−5)/10=2."
    },
    {
      "id": "q2027-stat-15",
      "question": "ln(price)~N(4,0,04). Mean price?|ln(price)~N(4,0.04). Mean price?",
      "options": [
        "exp(4)",
        "exp(4.04)",
        "exp(4.02)"
      ],
      "correct": 2,
      "explanation": "Mean=exp(m+v/2).|Mean=exp(m+v/2)."
    },
    {
      "id": "q2027-stat-16",
      "question": "Expected conditional variance0,0025, variance conditional means0,0096. Total?|Expected conditional variance0.0025, variance conditional means0.0096. Total?",
      "options": [
        "0.0071",
        "0.0121",
        "0.0025"
      ],
      "correct": 1,
      "explanation": "Cộng within và between.|Add within and between."
    },
    {
      "id": "q2027-stat-17",
      "question": "Expected conditional covariance0,0005, covariance conditional means0,012. Total?|Expected conditional covariance0.0005, covariance conditional means0.012. Total?",
      "options": [
        "0.0125",
        "0.0115",
        "0.0005"
      ],
      "correct": 0,
      "explanation": "Cộng hai thành phần.|Add the two terms."
    },
    {
      "id": "q2027-stat-18",
      "question": "Prior5%, likelihood80% default,10% nondefault. Posterior?|Prior5%, likelihood80% default,10% nondefault. Posterior?",
      "options": [
        "80%",
        "40%",
        "29.63%"
      ],
      "correct": 2,
      "explanation": "0,04/0,135≈29,63%.|0.04/0.135≈29.63%."
    }
  ],
  "sampling": [
    {
      "id": "q2027-stat-19",
      "question": "Lấy ngẫu nhiên cổ phiếu trong mỗi ngành theo tỷ trọng ngành?|Randomly sample stocks within each sector proportionally?",
      "options": [
        "Cluster",
        "Stratified",
        "Convenience"
      ],
      "correct": 1,
      "explanation": "Stratified lấy trong mỗi stratum.|Stratified samples every stratum."
    },
    {
      "id": "q2027-stat-20",
      "question": "n100, SD20%, SE?|n100, SD20%, SE?",
      "options": [
        "2%",
        "20%",
        "0.2%"
      ],
      "correct": 0,
      "explanation": "20/√100=2%.|20/√100=2%."
    },
    {
      "id": "q2027-stat-21",
      "question": "Mean8%, SE2 pp, t*2,064. Lower CI?|Mean8%, SE2 pp, t*2.064. Lower CI?",
      "options": [
        "4%",
        "5.936%",
        "3.872%"
      ],
      "correct": 2,
      "explanation": "8−2,064×2.|8−2.064×2."
    },
    {
      "id": "q2027-stat-22",
      "question": "n25, mean4%, s10%, H0 mean0. t?|n25, mean4%, s10%, H0 mean0. t?",
      "options": [
        "0.4",
        "2",
        "10"
      ],
      "correct": 1,
      "explanation": "4/(10/5)=2.|4/(10/5)=2."
    },
    {
      "id": "q2027-stat-23",
      "question": "t2, critical hai phía ±2,064. Quyết định?|t2, two-sided critical ±2.064. Decision?",
      "options": [
        "Không bác bỏ H0|Fail to reject H0",
        "Bác bỏ H0|Reject H0",
        "Chứng minh H0|Prove H0"
      ],
      "correct": 0,
      "explanation": "Chưa vào vùng bác bỏ.|Outside rejection region."
    },
    {
      "id": "q2027-stat-24",
      "question": "Beta0,2. Power?|Beta0.2. Power?",
      "options": [
        "20%",
        "100%",
        "80%"
      ],
      "correct": 2,
      "explanation": "1−beta=80%.|1−beta=80%."
    },
    {
      "id": "q2027-stat-25",
      "question": "20 independent true nulls, alpha5%. Ít nhất1 false positive?|20 independent true nulls, alpha5%. At least one false positive?",
      "options": [
        "5%",
        "64.15%",
        "100%"
      ],
      "correct": 1,
      "explanation": "1−0,95^20.|1−0.95^20."
    },
    {
      "id": "q2027-stat-26",
      "question": "Hai quỹ cùng ngày, kiểm mean differences?|Two funds same dates, test mean differences?",
      "options": [
        "Paired t",
        "Independent F",
        "Variance test"
      ],
      "correct": 0,
      "explanation": "Dùng paired differences, kiểm dependence.|Use paired differences and check dependence."
    },
    {
      "id": "q2027-stat-27",
      "question": "Normal sample n11,s²4,H0 variance2. χ²?|Normal sample n11,s²4,H0 variance2. χ²?",
      "options": [
        "2",
        "22",
        "20"
      ],
      "correct": 2,
      "explanation": "10×4/2=20.|10×4/2=20."
    },
    {
      "id": "q2027-stat-28",
      "question": "r0,5,n18. Pearson zero correlation t?|r0.5,n18. Pearson zero correlation t?",
      "options": [
        "2",
        "2.309",
        "1.155"
      ],
      "correct": 1,
      "explanation": "0,5√(16/0,75).|0.5√(16/0.75)."
    },
    {
      "id": "q2027-stat-29",
      "question": "Sign test 9/10 positive, H0 p0,5. p hai phía?|Sign test 9/10 positive, H0 p0.5. Two-sided p?",
      "options": [
        "0.02148",
        "0.01074",
        "0.1"
      ],
      "correct": 0,
      "explanation": "2×11/1024.|2×11/1024."
    },
    {
      "id": "q2027-stat-30",
      "question": "Spearman không ties n5, Σd²4. Rho?|Spearman no ties n5, Σd²4. Rho?",
      "options": [
        "0.2",
        "0.6",
        "0.8"
      ],
      "correct": 2,
      "explanation": "1−24/(5×24).|1−24/(5×24)."
    },
    {
      "id": "q2027-stat-31",
      "question": "Contingency [[30,10],[10,30]], E20 mỗi cell. χ²?|Contingency [[30,10],[10,30]], E20 each cell. χ²?",
      "options": [
        "10",
        "20",
        "40"
      ],
      "correct": 1,
      "explanation": "4×100/20=20.|4×100/20=20."
    }
  ]
};
  for(const u of ['probability','sampling']){
    chapters.quantitative[u].sections.push(...statsSections[u]);
    chapters.quantitative[u].practice=[...(chapters.quantitative[u].practice||[]),...statsPractice[u]];
    chapters.quantitative[u].refs=['quant2027','quantStats','quantInference','quantTesting','quantIndependence'];
  }
  sources.quantStats=['CFA Institute · Statistical Measures (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/statistical-measures-of-asset-returns'];
  sources.quantInference=['CFA Institute · Estimation and Inference (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/estimation-and-inference'];
  sources.quantTesting=['CFA Institute · Hypothesis Testing (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/hypothesis-testing'];
  sources.quantIndependence=['CFA Institute · Tests of Independence (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/parametric-and-non-parametric-tests-of-independence'];
  // Batch 4: original portfolio, simulation, regression and data-science material.
  const quant4Sections={
  "probability": [
    {
      "title": "8.1 Toán danh mục từ covariance matrix|8.1 Portfolio mathematics from the covariance matrix",
      "text": "Danh mục fully invested có Σw=1, short positions có weight âm; leverage và cash phải được ghi rõ. Portfolio expected return=wᵀμ; portfolio variance=wᵀΣw=ΣᵢΣⱼwᵢwⱼCov(Rᵢ,Rⱼ). Với hai tài sản: w²σA²+(1−w)²σB²+2w(1−w)ρABσAσB. A mean10%, SD20%; B mean5%, SD10%; ρ=0,25, covariance=0,005. Weight50/50: expected return7,5%, variance0,015, SD12,2474%. Không lấy trung bình SD (15%) trừ điều kiện đặc biệt. Covariance giữa hai danh mục w,v cùng universe là wᵀΣv, correlation chia SD hai danh mục. Nếu covariance matrix không positive semidefinite, variance có thể âm: kiểm dữ liệu, missingness và estimation. Portfolio risk contribution theo Euler: RCᵢ=wᵢ(Σw)ᵢ/σp khi σp>0; tổng RC=σp. RC có thể âm với hedge.|A fully invested portfolio has Σw=1; short positions have negative weights, and leverage/cash must be stated. Portfolio expected return=wᵀμ; portfolio variance=wᵀΣw=ΣᵢΣⱼwᵢwⱼCov(Rᵢ,Rⱼ). With two assets: w²σA²+(1−w)²σB²+2w(1−w)ρABσAσB. A mean10%, SD20%; B mean5%, SD10%; ρ0.25, covariance0.005. Equal weights: expected return7.5%, variance0.015, SD12.2474%. Do not average SDs (15%) except in special cases. Covariance of portfolios w,v on the same universe is wᵀΣv, correlation divides by their SDs. A non-positive-semidefinite covariance matrix can imply negative variance: check missingness and estimation. Euler risk contribution RCᵢ=wᵢ(Σw)ᵢ/σp for positive portfolio SD; contributions sum to σp and may be negative for hedges."
    },
    {
      "title": "8.2 Global minimum variance và efficient frontier|8.2 Global minimum variance and efficient frontier",
      "text": "Minimize variance theo w với full investment. Hai tài sản, không constraint short: wA*=(σB²−CovAB)/(σA²+σB²−2CovAB), wB=1−wA; denominator=Var(A−B)>0. Ví dụ trên wA=(0,01−0,005)/(0,04+0,01−0,01)=0,125, wB=0,875. Expected return5,625%, variance0,009375, SD9,6825%. Long-only: clip wA vào [0,1]; nếu denominator=0 cần xét degeneracy, không chia0. N assets với positive definite Σ: wGMV=Σ⁻¹1/(1ᵀΣ⁻¹1). Efficient frontier là phần danh mục khả thi không bị dominated về mean/variance; minimum-variance frontier chứa cả nhánh không hiệu quả. Target return μt cho hai tài sản khác mean: wA=(μt−μB)/(μA−μB), ví dụ 8% cần60% A, variance0,0184, SD13,5647%. N assets: minimize wᵀΣw với 1ᵀw=1, μᵀw=μt, và bounds nếu có. Matrix singular, estimation error, fees, turnover, liquidity và short constraints ảnh hưởng nghiệm. Thực hành bảng tính: weights ở B2:B3, means C2:C3, covariance E2:F3; return=SUMPRODUCT(B2:B3,C2:C3), variance=SUMPRODUCT(B2:B3,MMULT(E2:F3,B2:B3)); Solver tối thiểu variance với sum=1, target return tùy bài, bounds ≥0 nếu long-only. So sánh với grid weights từ0 đến1 để kiểm tra.|Minimize variance over fully invested weights. Two assets without short constraints: wA*=(σB²−CovAB)/(σA²+σB²−2CovAB), wB=1−wA; denominator=Var(A−B)>0. Above example wA=(0.01−0.005)/(0.04+0.01−0.01)=0.125, wB0.875. Expected return5.625%, variance0.009375, SD9.6825%. Long-only: clip wA to [0,1]; zero denominator requires examining degeneracy, not division. N assets with positive definite Σ: wGMV=Σ⁻¹1/(1ᵀΣ⁻¹1). The efficient frontier is the feasible mean–variance nondominated set; the minimum-variance frontier also includes an inefficient branch. Target return μt for two unequal means: wA=(μt−μB)/(μA−μB); target8% requires60% A, variance0.0184, SD13.5647%. For N assets minimize wᵀΣw subject to 1ᵀw=1, μᵀw=μt and bounds if applicable. Singularity, estimation error, fees, turnover, liquidity and short constraints matter. Spreadsheet: weights B2:B3, means C2:C3, covariance E2:F3; return=SUMPRODUCT(B2:B3,C2:C3), variance=SUMPRODUCT(B2:B3,MMULT(E2:F3,B2:B3)); use Solver to minimize variance with sum=1, optional target return and nonnegative bounds for long-only. Cross-check against a grid of weights from0 to1."
    },
    {
      "title": "8.3 Utility, risk aversion, CAL và CML|8.3 Utility, risk aversion, CAL and CML",
      "text": "Mean-variance utility U=E(R)−0,5Aσ² với returns dạng decimal và A>0 risk aversion; A=0 risk neutral, A<0 risk seeking trong mô hình. Indifference curve nối danh mục cùng utility, risk-averse đòi expected return cao hơn khi risk tăng. Với risk-free Rf=2%, risky portfolio mean8%, SD15%, tỷ trọng y risky: E(Rc)=Rf+y(E(Rp)−Rf), SD=abs(y)σp. CAL slope (Sharpe)=0,06/0,15=0,4 cho y≥0. Unconstrained optimal risky weight y*=(E(Rp)−Rf)/(Aσp²); A=3 →0,8889, expected return7,3333%, SD13,3333%, U4,6667%. Nếu A=1, y*=2,6667 cần vay; giới hạn no borrowing thì y=1 nếu excess positive. CAL tangent với risky efficient frontier là CAL tối ưu dưới assumptions common borrowing/lending rate, no frictions. CML là CAL dùng market portfolio trong CAPM equilibrium; chỉ áp dụng efficient combinations với risk-free, không cho mọi individual securities. SML dùng beta và expected return mọi tài sản theo CAPM. Với covariance ước lượng không ổn định, max Sharpe có thể tạo extreme weights; constraints và stress tests cần thiết.|Mean-variance utility U=E(R)−0.5Aσ² with decimal returns and A>0 risk aversion; A=0 is risk neutral, A<0 risk seeking in the model. Indifference curves connect equal utility portfolios; risk-averse investors demand higher expected return for higher risk. With risk-free Rf2%, risky mean8%, SD15%, risky weight y: E(Rc)=Rf+y(E(Rp)−Rf), SD=abs(y)σp. CAL slope (Sharpe)=0.06/0.15=0.4 for y≥0. Unconstrained optimal risky weight y*=(E(Rp)−Rf)/(Aσp²); A3 gives0.8889, mean7.3333%, SD13.3333%, U4.6667%. A1 gives y*=2.6667 requiring borrowing; no-borrowing constraint caps at1 for positive excess. The tangent CAL is optimal under a common borrowing/lending rate and frictionless assumptions. CML is the CAL using the market portfolio in CAPM equilibrium; it applies to efficient risk-free/market combinations, not arbitrary securities. SML uses beta and expected returns for all assets under CAPM. Unstable covariance estimates may produce extreme max-Sharpe weights; constraints and stress tests help."
    }
  ],
  "regression": [
    {
      "title": "10.1 OLS từ dữ liệu gốc|10.1 OLS from raw observations",
      "text": "Simple linear regression Yᵢ=b₀+b₁Xᵢ+εᵢ, OLS minimize SSE=Σ(Y−Ŷ)². b̂₁=Sxy/Sxx với Sxy=Σ(X−x̄)(Y−ȳ), Sxx=Σ(X−x̄)²>0, b̂₀=ȳ−b̂₁x̄. Dữ liệu minh họa X=1,2,3,4; Y=2,3,5,6. x̄2,5, ȳ4, Sxx5, Sxy7, slope1,4, intercept0,5. Predictions 1,9;3,3;4,7;6,1, residuals0,1;−0,3;0,3;−0,1. SSE0,2. Residual khác unobservable population error; intercept có thể không có ý nghĩa kinh tế nếu X=0 ngoài domain. Với intercept, residuals sum0 và orthogonal X trong sample, không chứng minh exogeneity. Đổi units X đổi slope. Sheet X A2:A5, Y B2:B5: SLOPE(B2:B5,A2:A5), INTERCEPT(B2:B5,A2:A5), C2=intercept+slope*A2, D2=B2-C2. Không đảo X/Y.|Simple linear regression Yᵢ=b₀+b₁Xᵢ+εᵢ, OLS minimizes SSE=Σ(Y−Ŷ)². b̂₁=Sxy/Sxx with Sxy=Σ(X−x̄)(Y−ȳ), Sxx=Σ(X−x̄)²>0; b̂₀=ȳ−b̂₁x̄. Data X=1,2,3,4; Y=2,3,5,6. Means2.5 and4, Sxx5, Sxy7, slope1.4, intercept0.5. Predictions1.9,3.3,4.7,6.1; residuals0.1,−0.3,0.3,−0.1; SSE0.2. Residuals differ from unobservable population errors. Intercept may lack economic meaning outside observed X. With intercept residuals sum to zero and are orthogonal to X in sample; this does not prove exogeneity. Units change slope. Spreadsheet X A2:A5, Y B2:B5: SLOPE(B2:B5,A2:A5), INTERCEPT(B2:B5,A2:A5), C2=intercept+slope*A2, D2=B2-C2. Do not reverse X and Y."
    },
    {
      "title": "10.2 ANOVA, goodness-of-fit và kiểm định hệ số|10.2 ANOVA, fit and coefficient inference",
      "text": "Với OLS có intercept: SST=Σ(Y−ȳ)²=10, SSR=Σ(Ŷ−ȳ)²=9,8, SSE=0,2, SST=SSR+SSE. ANOVA regression df1, residual df=n−2=2, total df=n−1=3; MSR=9,8, MSE=0,1, F=98. R²=SSR/SST=0,98, adjusted R²=1−(SSE/(n−2))/(SST/(n−1))=0,97. SEE=√MSE=0,31623. SE(slope)=SEE/√Sxx=0,14142. t kiểm H0 slope0 =1,4/0,14142≈9,8995; F=t² trong simple regression một slope với cùng assumptions. df2 critical t hai phía5%≈4,303 nên reject. Intercept SE=SEE√(1/n+x̄²/Sxx)=0,3873, t≈1,291, không reject5%. R² cao không bảo đảm causal, forecast tốt hoặc significance mọi coefficient. Khi SST=0 R² thông thường undefined; mô hình không intercept có decomposition khác. Dùng actual data, không chọn model chỉ vì R².|For OLS with intercept: SST=Σ(Y−ȳ)²=10, SSR=Σ(Ŷ−ȳ)²=9.8, SSE0.2, SST=SSR+SSE. ANOVA regression df1, residual df=n−2=2, total df=n−1=3; MSR9.8, MSE0.1, F98. R²=SSR/SST=0.98, adjusted R²=1−(SSE/(n−2))/(SST/(n−1))=0.97. SEE=√MSE=0.31623. SE(slope)=SEE/√Sxx=0.14142. t for H0 slope0=1.4/0.14142≈9.8995; F=t² for one slope under matching assumptions. df2 two-sided5% critical≈4.303, reject. Intercept SE=SEE√(1/n+x̄²/Sxx)=0.3873, t≈1.291, fail to reject5%. High R² does not establish causality, forecasting performance or significance of every coefficient. Constant Y makes conventional R² undefined; no-intercept decomposition differs. Do not select solely by R²."
    },
    {
      "title": "10.3 Residual diagnostics và giả định|10.3 Residual diagnostics and assumptions",
      "text": "OLS cần functional form phù hợp, variation X và E(ε given X)=0 cho unbiased conditional estimates. Homoskedasticity và uncorrelated errors hỗ trợ conventional SE; normal errors cần cho exact small-sample t/F, không cần để tính OLS. Residual versus fitted: fan shape gợi heteroskedasticity; curvature gợi misspecification; time plot clusters gợi autocorrelation; Q-Q plot gợi departures from normality; outliers và high leverage có thể ảnh hưởng slope. Heteroskedasticity không tự bias slope nếu exogeneity giữ; conventional SE có thể sai, dùng robust SE. Autocorrelation cần xem dynamic model và HAC/cluster SE phù hợp; endogeneity từ omitted variable, reverse causality, measurement error có thể bias coefficient, robust SE không sửa bias đó. Structural break và nonstationary prices có thể tạo spurious regression. Diagnostics là evidence chứ không chứng minh assumptions. Thực hành vẽ residual plot và so holdout forecast với baseline.|OLS requires appropriate functional form, variation in X and E(ε given X)=0 for unbiased conditional estimates. Homoskedasticity and uncorrelated errors support conventional SE; normal errors enable exact small-sample t/F, not computation of OLS itself. Residual versus fitted fan shapes suggest heteroskedasticity; curvature suggests misspecification; time clusters suggest autocorrelation; Q-Q plots suggest nonnormality; outliers and high leverage can affect slope. Heteroskedasticity need not bias slope under exogeneity, but conventional SE can fail; use suitable robust SE. Autocorrelation calls for dynamic specification and suitable HAC/cluster SE; endogeneity from omitted variables, reverse causality or measurement error may bias coefficients and robust SE cannot fix that. Structural breaks and nonstationary prices may yield spurious regression. Diagnostics are evidence, not proof of assumptions. Plot residuals and compare holdout forecast to a baseline."
    },
    {
      "title": "10.4 Forecast, confidence interval và prediction interval|10.4 Forecast and prediction intervals",
      "text": "Tại X*=5, fitted value0,5+1,4×5=7,5. Mean-response SE=SEE√(1/n+(X*−x̄)²/Sxx)=√0,1×√1,5=0,38730. Individual prediction SE=SEE√(1+1/n+(X*−x̄)²/Sxx)=0,5. Dưới normal IID homoskedastic errors, correct linear model, fixed new X, t*4,303: mean CI95%≈[5,833,9,167], prediction interval≈[5,3485,9,6515]. Prediction interval rộng hơn vì thêm new observation noise. X*=5 ngoài sample range1–4, extrapolation làm model risk lớn, interval chỉ đúng nếu model giữ. Functional forms: level-level slope ΔY/ΔX; log-level lnY=a+bX, tăng X một đơn vị nhân predicted conditional median (hoặc geometric mean) exp(b), percent change100(exp(b)−1); level-log Y=a+b lnX, tăng X1% cho ΔY≈0,01b; log-log slope elasticity, tăng X1% cho predicted median/geometric mean Y tăng khoảng b%. Log yêu cầu positive values. Đổi ngược lnY không tự cho arithmetic conditional mean; normal log error variance s² thì conditional mean exp(fitted+s²/2) dưới assumptions, hoặc dùng smearing phù hợp.|At X*=5, fitted value0.5+1.4×5=7.5. Mean-response SE=SEE√(1/n+(X*−x̄)²/Sxx)=√0.1×√1.5=0.38730. Individual prediction SE=SEE√(1+1/n+(X*−x̄)²/Sxx)=0.5. Under normal IID homoskedastic errors, correct linear model and fixed new X, t*4.303: mean95% CI≈[5.833,9.167], prediction interval≈[5.3485,9.6515]. Prediction is wider due to new observation noise. X*=5 is outside observed1–4; extrapolation adds model risk, intervals assume model validity. Functional forms: level-level slope ΔY/ΔX; log-level lnY=a+bX, a unit increase in X multiplies predicted conditional median (or geometric mean) by exp(b), percent change100(exp(b)−1); level-log Y=a+b lnX, 1% X rise gives ΔY≈0.01b; log-log slope is elasticity, 1% X rise changes predicted median/geometric mean Y about b%. Logs require positive values. Exponentiating fitted lnY does not yield arithmetic conditional mean automatically; with normal log error variance s², mean exp(fitted+s²/2) under assumptions, or use suitable smearing."
    },
    {
      "title": "10.5 Ước lượng CAPM từ excess returns|10.5 Estimating CAPM from excess returns",
      "text": "CAPM expected relation E(Ri)=Rf+βi[E(Rm)−Rf]. Empirical market regression: Yi=Ri−Rf, Xi=Rm−Rf, Yi=α+βXi+εi. Beta=Cov(Y,X)/Var(X), với Rf constant tương đương raw return covariance ratio; nếu Rf thay đổi cần đồng bộ excess returns từng kỳ. Ví dụ Xi=−2%,0%,2%,4%, Yi=−2%,1%,3%,6%: x̄1%, ȳ2%, Sxx20 pp², Sxy26 pp², β1,3, α0,7 điểm % mỗi kỳ. Với Rf3%/năm, market expected8%/năm và beta phù hợp horizon, CAPM required return9,5%; empirical alpha không mặc nhiên cộng vào CAPM required return. Beta>1 là sensitivity thị trường, không phải total risk; residual variance phản ánh variation ngoài factor trong sample. R² không phải tỷ lệ xác suất thắng. Test alpha bằng SE phù hợp; alpha estimate dương không chứng minh skill. Benchmark, currency, horizon, stale prices, changing beta và fees ảnh hưởng kết luận.|CAPM expected relation E(Ri)=Rf+βi[E(Rm)−Rf]. Empirical market regression: Yi=Ri−Rf, Xi=Rm−Rf, Yi=α+βXi+εi. Beta=Cov(Y,X)/Var(X); with constant Rf this equals raw-return covariance ratio, while variable Rf requires matched excess returns per period. Xi=−2%,0%,2%,4%, Yi=−2%,1%,3%,6%: means1%,2%, Sxx20 squared pp, Sxy26 squared pp, β1.3, α0.7 pp per period. For annual Rf3%, market expected8% and horizon-appropriate beta, CAPM required return9.5%; empirical alpha is not automatically added to CAPM required return. Beta>1 is market sensitivity, not total risk; residual variance captures variation outside the factor in sample. R² is not win probability. Test alpha with suitable SE; positive alpha estimate does not establish skill. Benchmark, currency, horizon, stale prices, changing beta and fees affect conclusions."
    }
  ],
  "model-governance": [
    {
      "title": "9.1 Historical simulation và empirical VaR|9.1 Historical simulation and empirical VaR",
      "text": "Historical simulation tái sử dụng các vector returns hoặc shocks thực tế, áp vào exposure hiện tại, giữ cross-asset dependence cùng ngày. Không đồng nhất với backtest chiến lược vốn thay đổi theo thời gian. Ví dụ current value100.000, returns 5 ngày −4%,−1%,0%,2%,3% cho P/L −4000,−1000,0,2000,3000; losses L=−P/L. Empirical 80% VaR theo nearest-rank ceil(0,8×5)=4 trong loss đã sort −3000,−2000,0,1000,4000 →1000; 95% →4000, tail quá ít để ước lượng tin cậy. VaR là quantile loss, không phải maximum loss hoặc average tail loss (ES). Sheet: returns A2:A6, current value D1=100000, B2=−$D$1*A2 kéo xuống; =SMALL(B2:B6,ROUNDUP(0.8*COUNT(B2:B6),0)) cho nearest rank. PERCENTILE.INC dùng interpolation khác; không trộn conventions. Với bonds/options, revalue theo shocks thay vì nhân return tuyến tính nếu cần. Historical window có thể thiếu crisis, cấu trúc portfolio mới khác lịch sử; stress scenarios bổ sung.|Historical simulation reuses observed return or shock vectors on current exposures, preserving contemporaneous cross-asset dependence. It is not a strategy backtest with historical position changes. Current value100,000; five daily returns −4%,−1%,0%,2%,3% yield P/L −4000,−1000,0,2000,3000; loss L=−P/L. Empirical 80% VaR under nearest rank ceil(0.8×5)=4 of sorted losses −3000,−2000,0,1000,4000 is1000; 95% is4000, too few tails for reliable estimation. VaR is a loss quantile, not maximum loss or expected shortfall. Spreadsheet: returns A2:A6, value D1=100000, B2=−$D$1*A2 fill down; =SMALL(B2:B6,ROUNDUP(0.8*COUNT(B2:B6),0)) implements nearest rank. PERCENTILE.INC interpolates differently; state the convention. Revalue nonlinear options/bonds under shocks where needed. Historical windows may omit crises and current holdings may differ; supplement with stress scenarios."
    },
    {
      "title": "9.2 Bootstrap resampling|9.2 Bootstrap resampling",
      "text": "Bootstrap lấy lại n observations có hoàn lại từ empirical sample, tính statistic mỗi replicate, lặp B lần để ước sampling distribution. Ví dụ mẫu returns −4%,−1%,0%,2%,3% có mean0%; một resample −4%,−4%,0%,3%,3% có mean−0,4%. Có thể lặp giá trị và bỏ sót giá trị khác. Sheet: A2:A6 raw returns; B2=INDEX($A$2:$A$6,RANDBETWEEN(1,ROWS($A$2:$A$6))) fill B2:F2 để lấy5 draws, G2=AVERAGE(B2:F2); fill xuống nhiều replicate; STDEV.S(G2:G1001) ước bootstrap SE, PERCENTILE.INC hai đầu 0.025/0.975 cho percentile CI. Freeze random values khi ghi kết quả, vì RAND/RANDBETWEEN volatile. IID bootstrap không giữ serial correlation; block bootstrap lấy blocks, còn multivariate resampling phải lấy toàn row để bảo toàn dependence. Bootstrap không sinh tail chưa có ngoài dữ liệu (đối với resample thô). CI phụ thuộc sample, statistic và assumptions; B lớn giảm simulation noise không sửa sampling bias.|Bootstrap resamples n observations with replacement from the empirical sample, computes a statistic per replicate, and repeats B times to estimate its sampling distribution. Returns −4%,−1%,0%,2%,3% have mean0%; one resample −4%,−4%,0%,3%,3% has mean−0.4%. Repeated and omitted values are expected. Spreadsheet: A2:A6 raw returns; B2=INDEX($A$2:$A$6,RANDBETWEEN(1,ROWS($A$2:$A$6))) fill B2:F2 for five draws; G2=AVERAGE(B2:F2); fill down; STDEV.S(G2:G1001) estimates bootstrap SE, PERCENTILE.INC at0.025/0.975 gives percentile CI. Freeze random values when recording results since RAND/RANDBETWEEN are volatile. IID bootstrap loses serial dependence; block bootstrap samples blocks, and multivariate resampling takes whole rows to retain dependence. Raw resampling cannot create unseen tails. CI depends on sample, statistic and assumptions; more replicates reduce simulation noise, not sample bias."
    },
    {
      "title": "9.3 Monte Carlo: tạo đường giá và kiểm tra hội tụ|9.3 Monte Carlo: price paths and convergence",
      "text": "Chọn model và inputs, draw random shocks, tính payoffs/P&L, lặp N paths, summarize distribution và stress assumptions. Geometric Brownian motion: S_T=S₀exp((μ−0,5σ²)T+σ√T Z), Z~N(0,1), μ drift continuous, σ annual volatility, T năm; E(S_T)=S₀exp(μT). Với S₀100, μ6%, σ20%, T1, Z=−1 →85,2144; Z=0 →104,0811; Z=1 →127,1249. Sheet A2=RAND(), B2=NORM.S.INV(MAX(1E-12,MIN(1-1E-12,A2))), C2=100*EXP((0.06-0.5*0.2^2)+0.2*B2), D2=C2/100-1; fill 10000 paths, AVERAGE(C2:C10001) đối chiếu analytic mean106,1837, COUNTIF(D2:D10001,\"<0\")/10000 ước P(loss). Với correlated normals ZB=ρZA+√(1−ρ²)ε; ZA, ε independent standard normal. N assets dùng Cholesky factor L với LLᵀ=Σ. Monte Carlo SE(mean)=s/√N nếu IID; probability SE=√(p(1−p)/N). 1800/10000 losses: p18%, SE0,3842 điểm %, xấp xỉ 95% simulation interval17,247–18,753%. Không bao gồm model risk. Physical drift dùng forecast, risk-neutral drift dùng pricing phù hợp, không thay thế lẫn nhau. Random seed hoặc freeze draws để reproduce; tăng N và kiểm convergence.|Specify model and inputs, draw shocks, compute payoffs/P&L, repeat N paths, summarize distributions and stress assumptions. Geometric Brownian motion: S_T=S₀exp((μ−0.5σ²)T+σ√T Z), Z standard normal, μ continuous drift, σ annual volatility, T years; E(S_T)=S₀exp(μT). S₀100, μ6%, σ20%, T1: Z−1 gives85.2144; Z0 gives104.0811; Z1 gives127.1249. Spreadsheet A2=RAND(), B2=NORM.S.INV(MAX(1E-12,MIN(1-1E-12,A2))), C2=100*EXP((0.06-0.5*0.2^2)+0.2*B2), D2=C2/100-1; fill10000 paths, compare AVERAGE(C2:C10001) with analytic mean106.1837; COUNTIF(D2:D10001,\"<0\")/10000 estimates P(loss). Correlated normals ZB=ρZA+√(1−ρ²)ε for independent standard normal ZA,ε. N assets use Cholesky L with LLᵀ=Σ. Monte Carlo SE(mean)=s/√N for IID paths; probability SE=√(p(1−p)/N). 1800/10000 losses give18%, SE0.3842 pp, approximate95% simulation interval17.247–18.753%. This excludes model risk. Physical drift is for forecasts; risk-neutral drift for appropriate pricing. Use a seed or freeze draws for reproduction, increase N and check convergence."
    },
    {
      "title": "11.1 Big data và financial data pipeline|11.1 Big data and financial data pipeline",
      "text": "Big data thường mô tả volume, velocity, variety, veracity và value. Structured data như bảng giá và filings XBRL; semi-structured như JSON/XML; unstructured như transcript, ảnh và tin. Alternative data như foot traffic hoặc satellite data cần kiểm license, privacy, representativeness, timestamp và MNPI. Pipeline: collect→validate schema→deduplicate→align timestamps/currency→handle missingness→feature engineering→train→validate→deploy→monitor. Missing value khác zero; forward-fill chỉ khi thông tin đã thực sự biết. Point-in-time data lưu publication timestamp, revisions và historical universe, tránh look-ahead/survivorship. Fintech ứng dụng fraud detection, credit scoring, robo-advice, execution và compliance. Ví dụ dự báo earnings surprise: dùng transcript công khai trước decision, không dùng actual EPS chỉ công bố sau; so baseline consensus, đo error và net economic value. Data lineage ghi nguồn, transformations, quyền truy cập và version.|Big data is often described by volume, velocity, variety, veracity and value. Structured data include prices and XBRL tables; semi-structured JSON/XML; unstructured transcripts, images and news. Alternative data such as foot traffic or satellite data require licensing, privacy, representativeness, timestamps and MNPI checks. Pipeline: collect→validate schema→deduplicate→align dates/currency→handle missingness→feature engineering→train→validate→deploy→monitor. Missing is not zero; forward-fill only when information was available. Point-in-time data record publication timestamps, revisions and historical universe to avoid look-ahead/survivorship. Fintech applications include fraud detection, credit scoring, robo-advice, execution and compliance. For earnings-surprise forecasts, use public transcripts available before decision, not later realized EPS; compare consensus baseline, errors and net economic value. Data lineage records sources, transformations, access and versions."
    },
    {
      "title": "11.2 Machine learning và model evaluation|11.2 Machine learning and model evaluation",
      "text": "AI rộng hơn ML; machine learning học patterns từ data, deep learning dùng neural networks nhiều layers. Supervised learning có labels: regression dự báo continuous (EPS), classification dự báo class (default). Unsupervised learning không labels: clustering nhóm cổ phiếu, dimensionality reduction như PCA; reinforcement learning tối ưu policy theo rewards qua interactions, có rủi ro simulator mismatch. Linear/logistic models dễ diễn giải hơn nhiều tree ensembles; decision trees split features, random forest kết hợp trees để giảm variance, boosting học tuần tự sửa errors. Không mặc định complex model tốt hơn. Train fit parameters, validation chọn hyperparameters, test untouched đánh giá cuối; financial time series dùng chronological/walk-forward split, fit scaling/imputation chỉ trên train. Data leakage là dùng future hoặc target-derived features không có lúc dự báo. Overfitting train tốt nhưng test kém; underfitting cả hai kém; regularization, simpler features và cross-validation phù hợp giúp. Regression metrics MAE=mean abs error, RMSE=sqrt(mean squared error); RMSE phạt large errors mạnh hơn. Classification: TP,FP,TN,FN; precision=TP/(TP+FP), recall=TP/(TP+FN), accuracy=(TP+TN)/N. 100 cases, TP8 FP12 TN78 FN2: accuracy86%, precision40%, recall80%; baseline all-negative90% accuracy nên accuracy không đủ với imbalance. Chọn threshold theo cost, calibration, fairness, explainability và monitoring drift; net strategy performance phải tính fees/slippage.|AI is broader than ML; machine learning learns patterns from data, deep learning uses multilayer neural networks. Supervised learning has labels: regression for continuous EPS, classification for default classes. Unsupervised learning lacks labels: clustering stocks, dimensionality reduction such as PCA; reinforcement learning optimizes policies through rewards and interactions, with simulator mismatch risk. Linear/logistic models are often more interpretable than tree ensembles; trees split features, random forests combine trees to reduce variance, boosting sequentially corrects errors. Complexity is not automatically better. Train fits parameters, validation chooses hyperparameters, untouched test evaluates final performance; financial series use chronological/walk-forward splits, fitting scaling/imputation only on train. Data leakage uses future or target-derived information unavailable at prediction. Overfitting is strong train/weak test, underfitting weak both; regularization, simpler features and appropriate cross-validation help. Regression MAE=mean absolute error, RMSE=sqrt(mean squared error); RMSE penalizes large errors more. Classification TP,FP,TN,FN; precision=TP/(TP+FP), recall=TP/(TP+FN), accuracy=(TP+TN)/N. 100 cases, TP8 FP12 TN78 FN2: accuracy86%, precision40%, recall80%; all-negative baseline achieves90% accuracy, so imbalance matters. Choose thresholds by costs, calibration, fairness, explainability and drift; net strategies require costs/slippage."
    },
    {
      "title": "11.3 LLM, NLP và kiểm soát rủi ro|11.3 LLMs, NLP and risk controls",
      "text": "Natural language processing (NLP) xử lý văn bản: sentiment, entity extraction, topic classification, summarization. Large language model (LLM) dự đoán token từ context đã học; tokens không nhất thiết là từ, context window có giới hạn. Transformer attention mô hình quan hệ tokens; embedding là vector biểu diễn similarity. Retrieval-augmented generation (RAG) lấy tài liệu liên quan đưa vào context; không bảo đảm câu trả lời đúng, cần verify passages, as-of date, citations và calculations. Hallucination là output có vẻ hợp lý nhưng không có căn cứ; prompt injection từ tài liệu không đáng tin có thể làm model làm sai nhiệm vụ. Financial use: trích management guidance từ earnings call, so tone qua quý, hỗ trợ research draft, không tự động xem narrative là fact hoặc trade signal. Quy trình: chỉ input dữ liệu được phép, giữ source citation, dùng deterministic calculation cho ratios, analyst review, record versions, access controls, redaction, test bias và monitor drift. Không nhập MNPI hoặc confidential client data vào công cụ không được cấp phép. Model-generated recommendation cần suitability và compliance; người chịu trách nhiệm vẫn phải review. Ví dụ LLM ghi revenue 120 khi filing thực ghi 102: đối chiếu source table, sửa trước dùng forecast, log lỗi. PSM chính thức là yêu cầu riêng, bài thực hành này không thay thế.|Natural language processing (NLP) handles text: sentiment, entity extraction, topic classification and summarization. A large language model (LLM) predicts tokens given learned context; tokens need not be words and context windows are finite. Transformer attention models token relationships; embeddings are vector similarity representations. Retrieval-augmented generation (RAG) adds retrieved material to context; it does not guarantee accuracy, so verify passages, as-of dates, citations and calculations. Hallucinations are plausible unsupported outputs; prompt injection from untrusted documents can divert tasks. Finance uses include extracting guidance, comparing quarterly tone, drafting research, not automatically treating narratives as facts or trading signals. Workflow: authorized inputs, source citations, deterministic ratio calculations, analyst review, version records, access controls, redaction, bias tests and drift monitoring. Never put MNPI or confidential client data into unauthorized tools. Recommendations need suitability and compliance review. If an LLM reports revenue120 when filing says102, verify the table, correct before forecasting and log the error. Official PSM completion remains a separate requirement."
    }
  ]
};
  const quant4Questions={
  "probability": [
    {
      "id": "q2027-advancedquant-1",
      "question": "A mean10%, B5%, weights60/40. Expected return?|A mean10%, B5%, weights60/40. Expected return?",
      "options": [
        "7%",
        "8%",
        "9%"
      ],
      "correct": 1,
      "explanation": "0,6×10+0,4×5=8%.|0.6×10+0.4×5=8%."
    },
    {
      "id": "q2027-advancedquant-2",
      "question": "SD20%/10%, corr0,25. Covariance?|SD20%/10%, corr0.25. Covariance?",
      "options": [
        "0.005",
        "0.05",
        "0.025"
      ],
      "correct": 0,
      "explanation": "0,25×0,2×0,1=0,005.|0.25×0.2×0.1=0.005."
    },
    {
      "id": "q2027-advancedquant-3",
      "question": "Cùng dữ liệu, weights50/50. Portfolio SD?|Same data, equal weights. Portfolio SD?",
      "options": [
        "15%",
        "10%",
        "12.25%"
      ],
      "correct": 2,
      "explanation": "Variance0,015, căn bậc hai.|Variance0.015, take square root."
    },
    {
      "id": "q2027-advancedquant-4",
      "question": "GMV weight A với variance0,04/0,01, cov0,005?|GMV weight A with variances0.04/0.01, cov0.005?",
      "options": [
        "25%",
        "12.5%",
        "50%"
      ],
      "correct": 1,
      "explanation": "(0,01−0,005)/(0,04+0,01−0,01).|(0.01−0.005)/(0.04+0.01−0.01)."
    },
    {
      "id": "q2027-advancedquant-5",
      "question": "GMV variance với A12,5%, B87,5%?|GMV variance with A12.5%, B87.5%?",
      "options": [
        "0.009375",
        "0.015",
        "0.005"
      ],
      "correct": 0,
      "explanation": "Tính cả cross term.|Include cross term."
    },
    {
      "id": "q2027-advancedquant-6",
      "question": "Rf2%, risky mean8%, SD15%. CAL slope?|Rf2%, risky mean8%, SD15%. CAL slope?",
      "options": [
        "0.5333",
        "0.15",
        "0.4"
      ],
      "correct": 2,
      "explanation": "(0,08−0,02)/0,15.|(0.08−0.02)/0.15."
    },
    {
      "id": "q2027-advancedquant-7",
      "question": "Cùng CAL, A=3. Optimal risky weight?|Same CAL, A=3. Optimal risky weight?",
      "options": [
        "88.89%",
        "66.67%",
        "100%"
      ],
      "correct": 0,
      "explanation": "0,06/(3×0,15²).|0.06/(3×0.15²)."
    },
    {
      "id": "q2027-advancedquant-8",
      "question": "CML dùng thước đo risk nào?|Which risk measure does CML use?",
      "options": [
        "Beta",
        "Total portfolio SD",
        "Residual variance"
      ],
      "correct": 1,
      "explanation": "CML dùng SD cho efficient portfolios, SML dùng beta.|CML uses SD for efficient portfolios; SML uses beta."
    }
  ],
  "regression": [
    {
      "id": "q2027-advancedquant-15",
      "question": "X1,2,3,4; Y2,3,5,6. OLS slope?|X1,2,3,4; Y2,3,5,6. OLS slope?",
      "options": [
        "0.5",
        "2",
        "1.4"
      ],
      "correct": 2,
      "explanation": "Sxy7/Sxx5.|Sxy7/Sxx5."
    },
    {
      "id": "q2027-advancedquant-16",
      "question": "Cùng dữ liệu, intercept?|Same data, intercept?",
      "options": [
        "0.5",
        "1.4",
        "4"
      ],
      "correct": 0,
      "explanation": "4−1,4×2,5=0,5.|4−1.4×2.5=0.5."
    },
    {
      "id": "q2027-advancedquant-17",
      "question": "SST10, SSE0,2. R²?|SST10, SSE0.2. R²?",
      "options": [
        "0.02",
        "0.98",
        "0.8"
      ],
      "correct": 1,
      "explanation": "1−0,2/10.|1−0.2/10."
    },
    {
      "id": "q2027-advancedquant-18",
      "question": "n4, SSE0,2. SEE?|n4, SSE0.2. SEE?",
      "options": [
        "0.1",
        "0.2236",
        "0.3162"
      ],
      "correct": 2,
      "explanation": "√(0,2/(4−2)).|√(0.2/(4−2))."
    },
    {
      "id": "q2027-advancedquant-19",
      "question": "MSR9,8, MSE0,1. F statistic?|MSR9.8, MSE0.1. F statistic?",
      "options": [
        "98",
        "9.8",
        "0.01"
      ],
      "correct": 0,
      "explanation": "MSR/MSE.|MSR/MSE."
    },
    {
      "id": "q2027-advancedquant-20",
      "question": "Slope1,4, SEE0,31623, Sxx5. t for slope0?|Slope1.4, SEE0.31623, Sxx5. t for slope0?",
      "options": [
        "4.43",
        "9.90",
        "1.4"
      ],
      "correct": 1,
      "explanation": "Slope/(SEE/√Sxx).|Slope/(SEE/√Sxx)."
    },
    {
      "id": "q2027-advancedquant-21",
      "question": "Predict X=5 với intercept0,5, slope1,4?|Predict X=5 with intercept0.5, slope1.4?",
      "options": [
        "5.5",
        "7",
        "7.5"
      ],
      "correct": 2,
      "explanation": "0,5+1,4×5.|0.5+1.4×5."
    },
    {
      "id": "q2027-advancedquant-22",
      "question": "Prediction interval cho observation mới so với CI của mean?|New-observation prediction interval versus mean CI?",
      "options": [
        "Rộng hơn|Wider",
        "Hẹp hơn|Narrower",
        "Bằng nhau|Equal"
      ],
      "correct": 0,
      "explanation": "Có thêm residual noise.|Includes new residual noise."
    },
    {
      "id": "q2027-advancedquant-23",
      "question": "Residual fan shape gợi ý?|Residual fan shape suggests?",
      "options": [
        "Perfect fit",
        "Heteroskedasticity",
        "Zero slope"
      ],
      "correct": 1,
      "explanation": "Conditional error variance thay đổi.|Conditional error variance varies."
    },
    {
      "id": "q2027-advancedquant-24",
      "question": "Log-log slope1,2. X tăng1%, median Y tăng xấp xỉ?|Log-log slope1.2. X rises1%, median Y rises approximately?",
      "options": [
        "0.12%",
        "12%",
        "1.2%"
      ],
      "correct": 2,
      "explanation": "Slope là elasticity.|Slope is elasticity."
    },
    {
      "id": "q2027-advancedquant-25",
      "question": "Rf3%, market mean8%, beta1,3. CAPM return?|Rf3%, market mean8%, beta1.3. CAPM return?",
      "options": [
        "9.5%",
        "10.4%",
        "6.5%"
      ],
      "correct": 0,
      "explanation": "3%+1,3×5%=9,5%.|3%+1.3×5%=9.5%."
    },
    {
      "id": "q2027-advancedquant-26",
      "question": "Excess return means X1%,Y2%, beta1,3. Alpha?|Excess-return means X1%,Y2%, beta1.3. Alpha?",
      "options": [
        "1.3%",
        "0.7%",
        "2%"
      ],
      "correct": 1,
      "explanation": "2−1,3×1=0,7%.|2−1.3×1=0.7%."
    }
  ],
  "model-governance": [
    {
      "id": "q2027-advancedquant-9",
      "question": "Losses −3000,−2000,0,1000,4000. Nearest-rank 80% VaR?|Losses −3000,−2000,0,1000,4000. Nearest-rank 80% VaR?",
      "options": [
        "4000",
        "0",
        "1000"
      ],
      "correct": 2,
      "explanation": "Rank ceil(0,8×5)=4.|Rank ceil(0.8×5)=4."
    },
    {
      "id": "q2027-advancedquant-10",
      "question": "Bootstrap thông thường lấy mẫu thế nào?|How does ordinary bootstrap sample?",
      "options": [
        "Không hoàn lại|Without replacement",
        "Có hoàn lại|With replacement",
        "Chỉ lấy tails|Only tails"
      ],
      "correct": 1,
      "explanation": "Cho phép quan sát lặp lại.|Repeated observations are allowed."
    },
    {
      "id": "q2027-advancedquant-11",
      "question": "Resample −4,−4,0,3,3%. Mean?|Resample −4,−4,0,3,3%. Mean?",
      "options": [
        "−0.4%",
        "0%",
        "−1%"
      ],
      "correct": 0,
      "explanation": "Tổng−2 chia5.|Sum−2 divided by5."
    },
    {
      "id": "q2027-advancedquant-12",
      "question": "GBM S0=100, μ6%, σ20%, T1, Z0. Price?|GBM S0=100, μ6%, σ20%, T1, Z0. Price?",
      "options": [
        "106.18",
        "100",
        "104.08"
      ],
      "correct": 2,
      "explanation": "100exp(0,06−0,02).|100exp(0.06−0.02)."
    },
    {
      "id": "q2027-advancedquant-13",
      "question": "Monte Carlo p18%, N10000. Simulation SE in pp?|Monte Carlo p18%, N10000. Simulation SE in pp?",
      "options": [
        "1.8",
        "0.384",
        "0.18"
      ],
      "correct": 1,
      "explanation": "100√(0,18×0,82/10000).|100√(0.18×0.82/10000)."
    },
    {
      "id": "q2027-advancedquant-14",
      "question": "Tăng paths gấp4, Monte Carlo SE?|Quadruple IID paths, Monte Carlo SE?",
      "options": [
        "Giảm nửa|Halves",
        "Giảm còn 1/4|Quarters",
        "Không đổi|Unchanged"
      ],
      "correct": 0,
      "explanation": "SE tỷ lệ 1/√N.|SE scales with 1/√N."
    },
    {
      "id": "q2027-advancedquant-27",
      "question": "Dự báo default có labels là loại ML nào?|Default prediction with labels is which ML type?",
      "options": [
        "Unsupervised",
        "Reinforcement",
        "Supervised classification"
      ],
      "correct": 2,
      "explanation": "Nhãn default/nondefault là target class.|Default/nondefault is a class label."
    },
    {
      "id": "q2027-advancedquant-28",
      "question": "TP8 FP12 TN78 FN2. Precision?|TP8 FP12 TN78 FN2. Precision?",
      "options": [
        "40%",
        "80%",
        "86%"
      ],
      "correct": 0,
      "explanation": "8/(8+12)=40%.|8/(8+12)=40%."
    },
    {
      "id": "q2027-advancedquant-29",
      "question": "Cùng confusion matrix, recall?|Same confusion matrix, recall?",
      "options": [
        "40%",
        "80%",
        "90%"
      ],
      "correct": 1,
      "explanation": "8/(8+2)=80%.|8/(8+2)=80%."
    },
    {
      "id": "q2027-advancedquant-30",
      "question": "Feature dùng EPS công bố sau decision date là gì?|Feature uses EPS published after decision date. What issue?",
      "options": [
        "Regularization",
        "Clustering",
        "Data leakage"
      ],
      "correct": 2,
      "explanation": "Thông tin tương lai không sẵn lúc dự báo.|Future information unavailable at prediction."
    },
    {
      "id": "q2027-advancedquant-31",
      "question": "Test set dùng để tune liên tục thì sao?|What if the test set is repeatedly used for tuning?",
      "options": [
        "Mất đánh giá độc lập|Loses independence",
        "Tăng tính độc lập|Improves independence",
        "Không ảnh hưởng|No effect"
      ],
      "correct": 0,
      "explanation": "Test đã trở thành validation.|Test becomes validation."
    },
    {
      "id": "q2027-advancedquant-32",
      "question": "LLM có RAG thì điều gì đúng?|Which is true of an LLM with RAG?",
      "options": [
        "Không thể sai|Cannot err",
        "Vẫn phải kiểm nguồn và số học|Verify sources and arithmetic",
        "Thay thế compliance|Replaces compliance"
      ],
      "correct": 1,
      "explanation": "Retrieval không bảo đảm grounding đúng.|Retrieval does not guarantee correct grounding."
    }
  ]
};
  for(const u of Object.keys(quant4Sections)){
    chapters.quantitative[u].sections.push(...quant4Sections[u]);
    chapters.quantitative[u].practice=[...(chapters.quantitative[u].practice||[]),...quant4Questions[u]];
    chapters.quantitative[u].refs=[...new Set([...(chapters.quantitative[u].refs||[]),'quant2027','quantPortfolio','quantSimulation','quantRegression','quant2027Update'])];
  }
  sources.quantPortfolio=['CFA Institute · Portfolio Mathematics (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-mathematics'];
  sources.quantSimulation=['CFA Institute · Simulation Methods (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/simulation-methods'];
  sources.quantRegression=['CFA Institute · Simple Linear Regression (2026 reference)','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/simple-linear-regression'];
  sources.quant2027Update=['CFA Institute · 2027 curriculum updates','https://www.cfainstitute.org/sites/default/files/curriculum-update-2027.pdf'];
  // Batch 5 — cumulative audit supplements.
  const q5s={
  "tvm": [
    {
      "title": "CAGR, lợi suất ngoại tệ và phí|CAGR, currency returns and fees",
      "text": "Nếu không có dòng tiền giữa kỳ, CAGR=(V_T/V₀)^(1/T)−1; vốn100 thành133,1 sau3 năm cho10%/năm. V₀>0, V_T≥0, T>0. Mất toàn bộ cho simple return−100% nhưng log return không hữu hạn. Home-currency return=(1+R_local)(1+R_FX)−1; S đo đơn vị đồng tiền nhà đầu tư trên một đơn vị ngoại tệ; R_FX=S₁/S₀−1. Tài sản tăng8%, ngoại tệ giảm5%: return2,6%, không phải3%. Đảo quote lấy nghịch đảo, không chỉ đổi dấu. Gross10%, phí2% trên giá trị cuối trước phí: net7,8%; nếu phí trên vốn đầu kỳ thì8%. Nêu cơ sở phí.|Without intermediate cash flows CAGR=(V_T/V₀)^(1/T)−1; 100 to133.1 over3 years gives10% annually. V₀>0,V_T≥0,T>0. A total loss gives simple return−100% but no finite log return. Home-currency return=(1+R_local)(1+R_FX)−1, where S is home units per foreign unit and R_FX=S₁/S₀−1. Asset gains8%, currency falls5%: return2.6%, not3%. Invert quotes by reciprocals, not sign changes. Gross10%, fee2% of pre-fee ending assets: net7.8%; a fee on initial capital gives8%. Specify fee base."
    },
    {
      "title": "Duy trì và đánh giá benchmark|Benchmark maintenance and appraisal",
      "text": "Rebalancing điều chỉnh weights về mục tiêu; reconstitution đổi constituents theo quy tắc eligibility. Equal-weight A/B ban đầu50/50, A+20%, B−10%: values60/45, weights57,14%/42,86%; bán A7,5 mua B7,5 để về50/50 không phí. Market-cap weights drift theo giá; điều chỉnh shares/float khi cần. Xác định objective, eligible universe, weighting, base level và maintenance. Turnover gây chi phí cho portfolio mô phỏng, khác index return lý thuyết. Price index100→105, dividend2 điểm cuối kỳ: price return5%, total return7%. Đồng bộ currency, risk, fee và dividend basis khi đánh giá.|Rebalancing restores target weights; reconstitution changes constituents under eligibility rules. Equal-weight A/B initially50/50, A+20%, B−10%: values60/45, weights57.14%/42.86%; sell7.5 A and buy7.5 B to restore equal weights without costs. Cap weights drift with prices; update shares/float as needed. Specify objective, eligible universe, weights, base level and maintenance. Turnover costs affect tracking portfolios, distinct from theoretical index returns. Price index100→105, dividend2 points at period end: price return5%, total return7%. Align currency, risk, fee and dividend basis."
    },
    {
      "title": "Lịch trả nợ và implied growth|Loan amortization and implied growth",
      "text": "Vay10.000, 2 năm, rate10%, trả cuối mỗi năm: PMT=PV×r/[1−(1+r)^−n]=5.761,90. Năm1 interest1.000, principal repayment4.761,90, balance5.238,10; năm2 interest523,81, trả hết gốc. Excel =-PMT(0.1,2,10000,0,0). BA II Plus: CLR TVM, P/Y=C/Y=1, END, N2, I/Y10, PV10000, FV0, CPT PMT âm theo sign convention; reset settings khi đổi bài. Máy nhập rate theo phần trăm, Excel theo decimal. Gordon với D₀=2, P₀=50, k10%: g=(P₀k−D₀)/(P₀+D₀)=3/52≈5,7692%; nếu D₁ biết dùng g=k−D₁/P₀. Bond periodic yield phải khớp kỳ coupon; nominal annual=m×periodic, EAR=(1+periodic)^m−1.|Loan10,000, two annual end-period payments, rate10%: PMT=PV×r/[1−(1+r)^−n]=5,761.90. Year1 interest1,000, principal4,761.90, balance5,238.10; year2 interest523.81 and repay remainder. Excel =-PMT(0.1,2,10000,0,0). BA II Plus: CLR TVM, P/Y=C/Y=1, END, N2,I/Y10,PV10000,FV0,CPT PMT negative by cash-flow signs; reset between problems. Calculator rates use percentages, Excel decimals. Gordon with D₀2,P₀50,k10%: g=(P₀k−D₀)/(P₀+D₀)=3/52≈5.7692%; if D₁ known use g=k−D₁/P₀. Match periodic bond yield to coupons; nominal annual=m×periodic, EAR=(1+periodic)^m−1."
    }
  ],
  "probability": [
    {
      "title": "Median và moments phân phối|Median and distribution moments",
      "text": "Sorted n chẵn: median trung bình ranks n/2 và n/2+1; 1,4,7,20 cho5,5. n lẻ dùng rank(n+1)/2. Law of total expectation E(X)=Σp(Sᵢ)E(X given Sᵢ), không thay mean bằng conditional probability. Binomial n5,p0,2: mean1, variance0,8, skew=(1−2p)/√(np(1−p))≈0,6708, excess=(1−6p(1−p))/(np(1−p))=0,05. Continuous uniform skew0, excess−1,2. Lognormal log variance v>0: skew=(exp(v)+2)√(exp(v)−1), excess=exp(4v)+2exp(3v)+3exp(2v)−6. Student t skew0 nếu df>3, excess6/(df−4) nếu df>4; không báo moments không tồn tại.|Sorted even n: average ranks n/2 and n/2+1; 1,4,7,20 gives5.5. Odd n uses rank(n+1)/2. Total expectation E(X)=Σp(Sᵢ)E(X given Sᵢ), not conditional probabilities in place of means. Binomial n5,p0.2: mean1, variance0.8, skew=(1−2p)/√(np(1−p))≈0.6708, excess=(1−6p(1−p))/(np(1−p))=0.05. Continuous uniform skew0, excess−1.2. Lognormal log variance v>0: skew=(exp(v)+2)√(exp(v)−1), excess=exp(4v)+2exp(3v)+3exp(2v)−6. Student t skew0 for df>3, excess6/(df−4) for df>4; do not report nonexistent moments."
    }
  ],
  "sampling": [
    {
      "title": "Lựa chọn test và bậc tự do|Test selection and degrees of freedom",
      "text": "Welch df=(a+b)²/[a²/(n₁−1)+b²/(n₂−1)], a=s₁²/n₁,b=s₂²/n₂. n10/20, variances4/9: SE=√0,85≈0,922, df≈25,41, mean difference2 cho t≈2,169. Pooled variance=[(n₁−1)s₁²+(n₂−1)s₂²]/(n₁+n₂−2) chỉ khi equal variances phù hợp. F-test hai phía dùng lower/upper alpha/2; không tùy tiện so upper5%. Test chọn theo parameter, pairing, distribution, variance assumptions và alternative; ordinal data có thể dùng rank tests. CI difference=estimate±critical×SE đúng design. Quy tắc reject p≤alpha phải định trước, giữ precision gần ngưỡng.|Welch df=(a+b)²/[a²/(n₁−1)+b²/(n₂−1)], a=s₁²/n₁,b=s₂²/n₂. n10/20, variances4/9: SE=√0.85≈0.922, df≈25.41, mean difference2 gives t≈2.169. Pooled variance=[(n₁−1)s₁²+(n₂−1)s₂²]/(n₁+n₂−2) requires justified equal variances. Two-sided F tests use lower/upper alpha/2; not arbitrary upper5%. Select tests by parameter, pairing, distribution, variances and alternative; ordinal data may suit ranks. Difference CI=estimate±critical×design-appropriate SE. Prespecify p≤alpha rule and retain precision near cutoffs."
    }
  ],
  "regression": [
    {
      "title": "Khoảng tin cậy hệ số beta|Beta coefficient confidence interval",
      "text": "Beta coefficient CI khác prediction interval của asset return. Beta1,2, SE0,1, df28, t*2,048: CI95%=[0,9952;1,4048]. H₀ beta=1: t=(1,2−1)/0,1=2, fail reject hai phía5%. Beta khác0 không đồng nghĩa khác1. Dùng coefficient SE, không SEE. Nếu Rf thay đổi, raw return intercept không mặc nhiên Jensen alpha. Phân biệt expected CAPM return và realized return forecast.|Beta coefficient CI differs from an asset-return prediction interval. Beta1.2, SE0.1, df28,t*2.048: 95% CI[0.9952,1.4048]. H₀ beta=1: t=(1.2−1)/0.1=2, fail to reject two-sided5%. Difference from zero does not imply difference from one. Use coefficient SE, not SEE. With variable Rf a raw-return intercept is not automatically Jensen alpha. Distinguish CAPM expected return from realized-return forecast."
    }
  ],
  "model-governance": [
    {
      "title": "Nội suy phân vị lịch sử|Historical percentile interpolation",
      "text": "Sorted losses −3000,−2000,0,1000,4000. Convention p_i=i/n: p4=80%, p5=100%; p90=1000+(0,9−0,8)/(1−0,8)×3000=2500. Nearest rank ceil(np) cho4000; PERCENTILE.INC rank1+(n−1)p cho2800. Không trộn conventions. Tail estimate nhạy với sample nhỏ; VaR dùng loss sign, return percentile thấp là downside. Stress shock ngoài lịch sử để đánh giá tail exposure.|Sorted losses −3000,−2000,0,1000,4000. Convention p_i=i/n: p4=80%,p5=100%; p90=1000+(0.9−0.8)/(1−0.8)×3000=2500. Nearest rank ceil(np) gives4000; PERCENTILE.INC rank1+(n−1)p gives2800. Do not mix conventions. Small samples make tail estimates sensitive; VaR uses losses, low return percentiles represent downside. Stress shocks outside history."
    }
  ]
},q5f={"q2027-stat-10":"60% lợi suất10%,40% lợi suất−5%. Variance dạng decimal?|60% probability return10%,40% return−5%. Decimal variance?","q2027-advancedquant-3":"SD20% và10%, correlation0,25, tỷ trọng đều. Portfolio SD?|SD20% and10%, correlation0.25, equal weights. Portfolio SD?","q2027-advancedquant-7":"Rf2%, risky mean8%, SD15%, A=3. Optimal risky weight?|Rf2%, risky mean8%, SD15%, A3. Optimal risky weight?","q2027-advancedquant-16":"X1,2,3,4; Y2,3,5,6. OLS intercept?|X1,2,3,4; Y2,3,5,6. OLS intercept?","q2027-advancedquant-29":"TP8 FP12 TN78 FN2. Recall?|TP8 FP12 TN78 FN2. Recall?","q2027-return-14":"Spot1,10 USD mỗi EUR, rate USD4%, EUR2%. Forward một năm USD mỗi EUR?|Spot1.10 USD per EUR, USD4%, EUR2%. One-year forward USD per EUR?"};
  sources.quantErrata2027=['CFA Institute · 2027 Level I errata','https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf'];
  for(const [u,ss] of Object.entries(q5s)){const c=chapters.quantitative[u];c.sections.push(...ss);c.refs=[...new Set([...(c.refs||[]),'quantErrata2027'])];for(const q of c.practice||[])if(q5f[q.id])q.question=q5f[q.id];}
  chapters.quantitative['model-governance'].worked.facts='Gross return12%; phí/slippage bằng5% vốn đầu kỳ; benchmark8%.|Gross return12%; fees/slippage equal5% of initial capital; benchmark8%.';
  // Batch 6 — original Ethics teaching and practice; official source links, not copied curriculum.
  Object.assign(sources,{
  "eth2027": [
    "CFA Institute · 2027 Level I outline",
    "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
  ],
  "ethCode": [
    "CFA Institute · Code and Handbook v12",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards"
  ],
  "ethDecision": [
    "CFA Institute · Ethical decision making",
    "https://www.cfainstitute.org/insights/professional-learning/ethics-resources/ethical-decision-making"
  ],
  "ethPCP": [
    "CFA Institute · Professional Conduct",
    "https://www.cfainstitute.org/standards/professionals/conduct"
  ],
  "ethRules": [
    "CFA Institute · Rules of Procedure",
    "https://www.cfainstitute.org/standards/professionals/conduct/rules-procedure"
  ],
  "ethDRC": [
    "CFA Institute · Disciplinary Review Committee",
    "https://www.cfainstitute.org/about/governance/committees/disciplinary-review"
  ],
  "ethPCS": [
    "CFA Institute · Professional Conduct Statement",
    "https://www.cfainstitute.org/standards/professionals/conduct/professional-conduct-statement"
  ],
  "ethIA": [
    "CFA Institute · Standard I(A)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-a"
  ],
  "ethIB": [
    "CFA Institute · Standard I(B)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-b"
  ],
  "ethIC": [
    "CFA Institute · Standard I(C)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-c"
  ],
  "ethID": [
    "CFA Institute · Standard I(D)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-d"
  ],
  "ethIE": [
    "CFA Institute · Standard I(E)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-i-e"
  ]
});
  const eth1=chapters.ethics['ethical-framework'];
  eth1.sections.push(...[
  {
    "title": "1.1 Ethics, trust và bản chất của nghề đầu tư|1.1 Ethics, trust and the investment profession",
    "text": "Ethics là cách đánh giá lựa chọn dựa trên các nguyên tắc về đúng sai và trách nhiệm với người khác; không chỉ là sở thích cá nhân. Profession khác một công việc thuần túy ở tri thức chuyên môn, chuẩn hành vi, cơ chế duy trì năng lực và trách nhiệm trước người sử dụng dịch vụ. Trust cho phép khách giao tiền và quyết định cho chuyên gia dù không thể kiểm tra từng giao dịch. Information asymmetry: chuyên gia thường biết sản phẩm nhiều hơn khách. Principal–agent problem: khách (principal) giao quyền cho manager (agent), nhưng mục tiêu có thể lệch do phí hoặc thưởng. Ví dụ khách nghỉ hưu cần dòng tiền ổn định, adviser được thưởng khi bán quỹ khóa dài; nếu giấu lockup để đạt quota, khách mất khả năng đáp ứng nghĩa vụ. Hậu quả vượt ngoài một giao dịch: khách giảm tin tưởng, chi phí giám sát tăng, vốn có thể rời thị trường. Code of ethics định hướng giá trị chung; tiêu chuẩn cụ thể, đào tạo và kỷ luật tạo cơ chế accountability. Không xem việc có chứng chỉ là bằng chứng tự động rằng mọi quyết định đều đạo đức.|Ethics evaluates choices through principles of right conduct and responsibilities to others, not mere preference. A profession combines specialized knowledge, behavioral norms, continuing capability and accountability to users of its services. Trust enables clients to delegate money and decisions without monitoring each trade. Information asymmetry means the professional often understands products better than the client. A principal–agent problem arises when delegated decisions serve incentives different from the client's aims. Consider a retiree needing steady cash while an adviser earns a bonus selling long-lockup funds. Hiding the lockup to meet a quota threatens the client's obligations. Harm extends beyond one trade: reduced trust raises monitoring costs and may drive capital away. A code sets shared values; concrete standards, training and discipline create accountability. A credential alone is not proof that every decision is ethical."
  },
  {
    "title": "1.2 Ethics versus law: phân biệt các tầng nghĩa vụ|1.2 Ethics versus law: layers of responsibility",
    "text": "Law đặt nghĩa vụ có hiệu lực theo thẩm quyền; professional standards đặt nghĩa vụ nghề nghiệp; firm policy cụ thể hóa kiểm soát nội bộ. Ethical judgment xét hậu quả và quyền lợi ngay cả khi quy tắc chưa bao quát. Một hành động có thể hợp pháp nhưng trái chuẩn nghề nghiệp, hoặc được công ty cho phép nhưng vẫn sai. Ví dụ nước X không buộc công khai hoa hồng giới thiệu nhưng CFA yêu cầu disclosure thích hợp; adviser không thể dùng luật X để bỏ qua chuẩn. Ngược lại, khi luật áp dụng cấm giao dịch dù chuẩn không cấm rõ trường hợp đó, phải tuân luật. Không dùng đạo đức cá nhân để tự miễn trừ luật. Khi có xung đột phức tạp, dừng hành động, hỏi legal/compliance và xác định jurisdiction thực sự áp dụng. Không nhầm quy tắc bắt buộc (must) với best practice (recommended); policy công ty có thể bắt buộc điều vốn chỉ là khuyến nghị trong Handbook.|Law sets enforceable duties within a jurisdiction; professional standards establish occupational obligations; firm policies operationalize controls. Ethical judgment considers harms and rights even where rules leave gaps. An act may be legal yet professionally improper, or permitted by a firm but still wrong. If local law does not require disclosure of referral payments, a CFA obligation to disclose still applies. Conversely, an applicable trading ban must be followed even if the professional standard does not explicitly address that fact pattern. Personal morality does not excuse legal duties. Pause, consult legal/compliance and identify governing jurisdictions when conflicts are complex. Distinguish mandatory obligations from recommended best practices; firm policy may make a Handbook recommendation mandatory internally."
  },
  {
    "title": "1.3 Behavioral pressures và ethical culture|1.3 Behavioral pressures and ethical culture",
    "text": "Situational influence gồm quota, áp lực cấp trên, peer pressure, lợi ích tài chính và sợ mất việc. Overconfidence khiến người phân tích tin mình không thể sai; conformity bias khiến nhân viên làm theo tập thể; rationalization biến vi phạm thành lời biện hộ như chỉ làm lần này; incrementalism làm sai phạm nhỏ tích tụ. Self-serving bias khiến ta đánh giá quy tắc theo lợi ích mình. Ví dụ desk bỏ qua một lỗi giá nhỏ vì cuối quý, rồi dùng cùng cách sửa số mỗi tháng. Không chỉ trông chờ phẩm chất cá nhân: thiết kế incentive có cả chất lượng kiểm soát, independent review, protected escalation, review mẫu báo cáo, phân quyền và ghi audit trail. Psychological safety cho phép nhân viên nêu lo ngại mà không bị trả đũa; không đồng nghĩa được miễn trách nhiệm. Khi kiểm tra case, tìm tác nhân gây áp lực rồi chọn biện pháp loại bỏ nguồn bias, không chỉ yêu cầu mọi người trung thực.|Situational influences include quotas, managerial pressure, peers, personal incentives and job insecurity. Overconfidence reduces skepticism; conformity bias encourages imitation; rationalization excuses an exception; incrementalism turns small deviations into repeated violations. Self-serving bias interprets rules in one's own favor. A desk ignores a small valuation error at quarter-end and then repeats the adjustment each month. Controls should not rely solely on individual virtue: reward control quality, independent review, protected escalation, sample checks, separation of duties and audit trails. Psychological safety supports speaking up without retaliation, not immunity from responsibility. In cases, identify the source of pressure and design controls addressing the bias rather than simply demanding honesty."
  },
  {
    "title": "1.4 Ethical decision-making: Identify–Consider–Act–Reflect|1.4 Ethical decision-making: Identify–Consider–Act–Reflect",
    "text": "Identify: tách dữ kiện đã xác minh khỏi assumptions; xác định stakeholders, duties, conflicts và quy tắc. Consider: so phương án, tác động ngắn/dài hạn, khả năng giải thích công khai; xin ý kiến người độc lập khi cần. Act: chọn hành động phù hợp nghĩa vụ, không trì hoãn để tiếp tục sai phạm; lưu lý do, thông báo đúng kênh. Reflect: xem kết quả, rút kinh nghiệm, cải thiện controls. Case tự biên soạn: khách có khoản thanh toán học phí sau 6 tháng, adviser được thưởng bán note khóa 3 năm. Identify phát hiện mismatch và incentive; Consider so cash reserve với note; Act từ chối dùng tiền học phí, trao đổi lựa chọn phù hợp và disclosure; Reflect kiểm xem cơ chế thưởng có lặp lỗi ở khách khác. Framework hỗ trợ judgment chứ không biến hành vi cấm thành được phép nhờ phân tích lợi ích. Nếu dữ kiện chưa đủ, tìm thêm trước quyết định; không tự giả định kết quả thuận lợi.|Identify: separate verified facts from assumptions and locate stakeholders, duties, conflicts and rules. Consider: compare alternatives, short/long-run effects and explainability; consult an independent party where appropriate. Act: implement a compliant choice without delaying to continue misconduct, documenting reasons and communicating through appropriate channels. Reflect: review outcomes and improve controls. Original case: a client needs tuition in six months while an adviser receives a bonus on a three-year locked note. Identify liquidity mismatch and incentives; Consider cash reserves versus the note; Act by protecting tuition funds, discussing suitable alternatives and disclosing conflicts; Reflect on whether the bonus design creates repeated errors. The framework supports judgment but cannot override prohibitions through cost-benefit reasoning. Seek missing facts rather than assuming favorable outcomes."
  },
  {
    "title": "2.1 CFA Code: sáu nhóm nguyên tắc|2.1 CFA Code: six principle areas",
    "text": "Ghi nhớ sáu ý theo bản diễn giải học tập: (1) hành xử trung thực, có năng lực và tôn trọng những người liên quan; (2) đặt sự liêm chính nghề đầu tư và lợi ích khách lên trên lợi ích cá nhân; (3) dùng sự cẩn trọng và phán đoán độc lập trong nghiên cứu, tư vấn và hành động; (4) bản thân làm gương và thúc đẩy người khác hành nghề đúng mực; (5) bảo vệ tính toàn vẹn và khả năng hoạt động hữu ích của thị trường vốn toàn cầu; (6) duy trì, phát triển năng lực của mình và khuyến khích đồng nghiệp nâng cao năng lực. Đây là bản diễn giải, đọc Code gốc qua liên kết. Code mang tính định hướng toàn nghề; Standards cung cấp yêu cầu có thể áp vào tình huống. Ví dụ từ chối sửa target price chỉ để giành hợp đồng đồng thời bảo vệ nguyên tắc 2,3 và Standard I(B). Không chọn một nguyên tắc để miễn trừ nguyên tắc khác.|Study paraphrase of six principles: (1) behave honestly, capably and respectfully toward relevant parties; (2) place professional integrity and client interests above personal gain; (3) apply care and independent judgment in research, advice and action; (4) model and encourage proper professional behavior; (5) support the integrity and useful functioning of global capital markets; (6) maintain and develop one's competence and encourage colleagues to improve theirs. Read the original Code at the linked source; this is a teaching paraphrase. The Code sets profession-wide direction, whereas Standards make duties applicable to cases. Refusing to alter a price target merely to win a contract illustrates principles 2 and3 and Standard I(B). One principle does not cancel another."
  },
  {
    "title": "2.2 Bản đồ bảy Standards và các tiểu chuẩn|2.2 Map of seven Standards and their subsections",
    "text": "I Professionalism: A luật; B độc lập/khách quan; C thông tin sai lệch; D misconduct; E competence. II Capital Markets: A MNPI; B manipulation. III Clients: A loyalty/prudence/care; B fair dealing; C suitability; D performance presentation; E confidentiality. IV Employers: A loyalty; B additional compensation; C supervisors. V Analysis: A diligence/reasonable basis; B communication; C records. VI Conflicts: A avoid or disclose; B priority of transactions; C referral fees. VII CFA responsibilities: A program conduct; B references to CFA Institute, designation and program. Đây là bản đồ học trước, các nhóm II–VII sẽ được đào sâu ở các đợt sau; GIPS và application cases cũng chưa hoàn chỉnh. Một case có thể có nhiều vi phạm: research báo cáo sai để lấy bonus có thể liên quan I(B), I(C), V(A), VI(A). Đọc stem xem hỏi hành vi nào, tiêu chuẩn trực tiếp nào, và yêu cầu chọn most/least appropriate.|I Professionalism: A law; B independence/objectivity; C misrepresentation; D misconduct; E competence. II Capital Markets: A MNPI; B manipulation. III Clients: A loyalty/prudence/care; B fair dealing; C suitability; D performance presentation; E confidentiality. IV Employers: A loyalty; B additional compensation; C supervisors. V Analysis: A diligence/reasonable basis; B communication; C records. VI Conflicts: A avoid or disclose; B transaction priority; C referral fees. VII CFA responsibilities: A program conduct; B references to CFA Institute, designation and program. This is a roadmap, with detailed II–VII instruction to follow; GIPS and application cases are not complete. A misleading research report written to earn a bonus can implicate I(B), I(C), V(A), VI(A). Read the stem for the specific conduct, most directly relevant rule and most/least appropriate wording."
  },
  {
    "title": "2.3 Professional Conduct Program và quy trình kỷ luật|2.3 Professional Conduct Program and disciplinary process",
    "text": "Professional Conduct Program (PCP) thực thi Code và quy tắc chương trình theo Bylaws/Rules of Procedure. Professional Conduct staff xem xét thông tin từ self-disclosure, khiếu nại, nguồn công khai hoặc giám sát kỳ thi; điều tra, yêu cầu phản hồi và thu thập bằng chứng. DRC là cơ chế peer review với các charterholders tình nguyện tham gia panels. Không phải mọi khiếu nại đều là vi phạm: có thể kết thúc không xử lý, đưa cáo buộc và đề xuất chế tài khi có căn cứ. Khi người bị xem xét chấp nhận đề xuất, Review Panel xem tính hợp lý; khi tranh chấp, Hearing Panel xem bằng chứng và quyết định theo thủ tục. Appeal chỉ theo điều kiện Rules, không phải quyền tự động vô hạn. Sanctions có thể gồm khiển trách, đình chỉ hoặc thu hồi quyền thành viên/designation, hạn chế tham gia kỳ thi. PCS/PCI dùng khai báo conduct theo yêu cầu; không giấu điều tra vì chưa có kết luận. Quy trình thi và nghề nghiệp có chi tiết khác nhau; xem Rules hiện hành, không dùng sơ đồ này thay tư vấn pháp lý.|The Professional Conduct Program (PCP) enforces the Code and program rules under Bylaws and Rules of Procedure. Staff examine disclosures, complaints, public information or exam monitoring, gather evidence and seek a response. The DRC provides peer review through volunteer charterholder panels. A complaint is not a finding: a case may close without action or lead to charges and a proposed sanction when supported. Accepted proposals are subject to Review Panel scrutiny; disputed matters go through a Hearing Panel under the applicable procedure. Appeals depend on the Rules, not an unlimited automatic entitlement. Sanctions can include reprimands, suspension or revocation of membership/designation rights, and exam-program restrictions. PCS/PCI disclosures apply as required; a pending investigation cannot be concealed simply because it is unresolved. Exam and professional matters have procedural differences; consult current Rules rather than treating this overview as legal advice."
  },
  {
    "title": "3.1 Standard I(A) — Knowledge of the Law|3.1 Standard I(A) — Knowledge of the Law",
    "text": "Quy tắc: hiểu các yêu cầu chi phối công việc, áp dụng nghĩa vụ nghiêm hơn giữa luật thực sự áp dụng và Code/Standards; không knowingly hỗ trợ vi phạm, phải dissociate khi liên quan hành vi sai. Case vi phạm: analyst biết team đưa phí giả vào báo cáo, báo quản lý nhưng vẫn ký và phát hành; báo nội bộ không thay thế việc tách khỏi hành vi. Case phù hợp: từ chối ký, yêu cầu gỡ tên, báo compliance, xin chuyển nhiệm vụ; nếu không thể tách thực sự, có thể phải nghỉ việc. Không cần tự động từ chức ngay trong mọi case. External reporting: CFA khuyến khích báo vi phạm nhưng không mặc định bắt buộc báo cơ quan nhà nước nếu luật không yêu cầu; nếu luật bắt buộc, phải báo. Không đồng nhất country of residence với applicable law. Kiểm soát: cập nhật regulatory register theo chức năng/thị trường, legal review sản phẩm cross-border, training, escalation log và quy trình ngừng tham gia. Bẫy đề: supervisor cho phép không miễn trách nhiệm; không biết facts thật khác cố tình né hiểu luật.|Rule: understand requirements governing the work, meet the stricter applicable obligation, avoid knowing assistance in violations and dissociate from wrongdoing. Violation case: an analyst reports fabricated fees to a manager but still signs and releases the report. Internal reporting does not replace separation from the act. Compliant case: refuse signature, remove one's name, notify compliance and seek reassignment; resignation may be necessary if genuine separation is impossible, but is not automatically the first step. External reporting is encouraged by CFA; reporting to authorities is not invariably mandatory unless governing law requires it. Residence does not determine applicable law by itself. Controls: a role/market regulatory register, cross-border legal review, training, escalation logs and a stop-participation process. Exam traps: supervisor permission does not remove responsibility; lacking facts differs from avoiding knowledge of relevant law."
  },
  {
    "title": "3.2 Standard I(B) — Independence and Objectivity|3.2 Standard I(B) — Independence and Objectivity",
    "text": "Độc lập là khả năng không bị chi phối; khách quan là đánh giá dựa vào bằng chứng thay vì kết luận định sẵn. Phải chống cả offer, solicitation và acceptance có thể làm lệch judgment của mình hoặc người khác. Case vi phạm: issuer trả bonus nếu research đưa Buy hoặc gọi vốn thành công; analyst không thể chữa bằng disclosure. Case phù hợp: hợp đồng research trả phí cố định không phụ thuộc kết luận, phân tích độc lập, công bố nguồn tài trợ và conflicts, kiểm chất lượng. Investment banking, sales, issuer access, credit ratings và manager selection đều có thể gây pressure; research/IB firewall, independent reporting lines, restricted list và compensation review là biện pháp giảm risk. Gift từ issuer/vendor có giá trị hoặc có khả năng ảnh hưởng: từ chối; quà nhỏ thông thường có thể phù hợp khi xét context, policy và law. Quà từ khách sau performance tốt khác quà của bên muốn được khuyến nghị: thông báo employer trước nếu có thể, nếu không thì sau khi nhận; nếu tạo additional compensation conflict, xem IV(B) và consent. Chuyến khảo sát nên tự chi trả commercial travel khi khả thi; logistics đặc biệt có thể cho phép tài trợ hợp lý, không phải luxury vacation. Không có một ngưỡng quà tặng CFA áp dụng mọi nước.|Independence concerns freedom from influence; objectivity concerns evidence-based judgment. Guard against offering, soliciting or accepting benefits likely to compromise anyone's judgment. Violation: issuer pays a success bonus for a Buy recommendation or capital raised; disclosure cannot cure the incentive. Compliant case: fixed-fee research independent of conclusions, unbiased work, disclosed sponsorship/conflicts and quality checks. Banking, sales, issuer access, credit ratings and procurement can exert pressure; research/banking firewalls, separate reporting lines, restricted lists and compensation review reduce risk. Decline influential issuer/vendor gifts; modest customary gifts may be acceptable given context, policy and law. A client's reward after good performance differs from inducement by a party seeking coverage: notify the employer before acceptance if possible, otherwise afterward; consider IV(B) written consent for conflicting additional compensation. Pay commercial travel where feasible; necessary reasonable site logistics may be acceptable, unlike luxury holidays. There is no universal CFA monetary gift threshold."
  },
  {
    "title": "3.3 Standard I(C) — Misrepresentation|3.3 Standard I(C) — Misrepresentation",
    "text": "Misrepresentation gồm cố ý hoặc đáng lẽ phải biết việc truyền đạt sai, bỏ thông tin quan trọng hay tạo ấn tượng sai trong công việc. Áp dụng email, slide, website, AI output, lời nói, credentials, firm services, characteristics và performance. Case vi phạm: quảng cáo backtest 18% như realized fund return, giấu phí và lỗ tối đa; dù số18% tính đúng trong backtest, cách trình bày sai. Case phù hợp: phân biệt hypothetical/gross/net, nêu kỳ hạn, assumptions, limitations và benchmark thích hợp. Không hứa lợi suất cổ phiếu chắc chắn; được mô tả bảo đảm thật của sản phẩm nếu nói rõ guarantor, phạm vi, điều kiện và credit risk. Plagiarism: trích dẫn nguồn và tác giả thực sự khi dùng văn bản, biểu đồ, proprietary model/ideas của người khác; không giả vờ đọc nghiên cứu gốc nếu chỉ đọc bản tóm tắt. Facts thống kê thông thường từ nguồn chuẩn được công bố có thể không cần gán tác giả cho từng con số, nhưng không sao chép cách diễn đạt độc đáo. Firm research thuộc employer có thể được sử dụng theo chính sách mà không gán tên mọi cựu nhân viên, không tự nhận công lao cá nhân sai. Khi phát hiện lỗi vô ý, sửa, báo bên nhận cần thiết và lưu correction; không tự kết luận mọi lỗi vô ý vi phạm I(C), nhưng biết sai rồi không sửa có thể vi phạm. Kiểm soát: source log, review quảng cáo, version history, AI verification.|Misrepresentation covers knowing or should-have-known false communications, meaningful omissions or misleading impressions in professional work. It applies to email, slides, websites, AI output, speech, credentials, services, product traits and performance. Violation: promote an18% backtest as realized fund return while hiding costs and drawdowns; the number may be correctly computed but the presentation is false. Compliant: distinguish hypothetical/gross/net results and disclose periods, assumptions, limitations and suitable benchmarks. Never promise certain equity returns; accurately describe a genuine product guarantee including provider, scope, conditions and credit risk. Plagiarism: attribute actual sources and authors for borrowed text, charts and proprietary ideas/models; do not pretend to have read original research if only a summary was reviewed. Widely published standard statistical facts may not require individual attribution, but distinctive expression cannot be copied. Employer-owned research may be used under firm policy without naming every former employee; do not falsely claim individual authorship. Correct inadvertent errors promptly, notify affected recipients where necessary and log the correction. An honest mistake is not automatically I(C), but knowingly leaving it uncorrected may be. Controls: source logs, marketing review, version history and AI verification."
  },
  {
    "title": "3.4 Standard I(D) — Misconduct|3.4 Standard I(D) — Misconduct",
    "text": "I(D) bảo vệ integrity, reputation và competence trong hành vi nghề nghiệp. Case vi phạm: người quản lý làm giả hóa đơn chi phí để lấy tiền firm, hoặc nhân viên đến nơi làm việc mất khả năng thực hiện nhiệm vụ vì say; hành vi không cần trực tiếp là khuyến nghị đầu tư mới liên quan. Case không tự động vi phạm: analyst tham gia biểu tình ôn hòa ngoài giờ hoặc tranh chấp cá nhân không liên quan integrity nghề nghiệp. Không phải mọi hành vi ngoài giờ hay mọi vi phạm pháp luật đều là I(D), nhưng gian lận ngoài giờ có thể phản ánh trực tiếp sự thiếu trung thực và cần đánh giá facts. Không nhầm với I(C) tập trung vào communication sai lệch; làm giả dữ liệu nghề nghiệp có thể đồng thời thuộc cả hai. Biện pháp: quy trình báo gian lận, kiểm tra expense, phân tách phê duyệt, quy tắc fitness for duty và xử lý nhất quán, không dùng PCP để trả đũa cá nhân. Đánh giá bằng evidence và liên hệ với nghĩa vụ nghề nghiệp, không dùng tin đồn để kết tội.|I(D) protects professional integrity, reputation and competence. Violation: a manager falsifies expense receipts to take firm money or an employee arrives unfit to perform duties due to intoxication; the conduct need not be an investment recommendation itself. Not automatically a violation: peaceful off-duty advocacy or a personal dispute unrelated to professional integrity. Not every private act or legal infraction triggers I(D), but off-duty fraud may directly indicate dishonesty and requires factual assessment. Distinguish I(C)'s misleading communications; fabricated professional data may implicate both. Controls: fraud reporting, expense checks, separated approvals, fitness-for-duty procedures and consistent discipline, not retaliatory PCP use. Assess evidence and relevance to professional duties rather than treating rumors as findings."
  },
  {
    "title": "3.5 Standard I(E) — Competence|3.5 Standard I(E) — Competence",
    "text": "Năng lực phụ thuộc role: knowledge (biết nguyên tắc), skills (làm được), abilities (vận dụng trong hoàn cảnh thật). Phải đạt và duy trì competence phù hợp trách nhiệm mới hoặc thay đổi sản phẩm/quy định. Case vi phạm: equity analyst được giao định giá exotic derivative, không hiểu payoff hay model, ký recommendation chỉ vì đã đỗ CFA. Case phù hợp: xin đào tạo, chuyên gia hỗ trợ, giới hạn phạm vi và không tự ký tới khi đủ năng lực; cập nhật khi thị trường/quy định đổi. Negative outcome không tự chứng minh thiếu competence: một recommendation nghiên cứu thận trọng có thể lỗ vì cú sốc bất ngờ. Bằng cấp, passing exam hay số năm kinh nghiệm không tự đủ cho nhiệm vụ mới. Handbook không yêu cầu một chương trình CE riêng hay số giờ chung cho I(E); công ty/licensing law có thể có yêu cầu riêng. Kiểm soát: role competency matrix, skill gap assessment, mentoring, training, documented review và periodic evaluation. I(E) hỏi năng lực làm nhiệm vụ; V(A) hỏi cơ sở nghiên cứu của quyết định cụ thể; IV(C) hỏi giám sát. Một người có năng lực vẫn có thể vi phạm V(A) nếu bỏ qua research.|Competence is role-specific: knowledge, practical skills and the ability to apply them. Achieve and maintain capability as responsibilities, products and regulations change. Violation: an equity analyst signs an exotic-derivative recommendation without understanding payoff or model merely because of passing CFA exams. Compliant: obtain training and expert support, limit scope and refrain from independent approval until qualified; update skills when conditions change. A negative outcome alone does not establish incompetence; diligent research can lose money after an unforeseen shock. Credentials, passing a test and years of experience do not automatically qualify someone for a new task. I(E) mandates no particular CE program or universal hour count; employers/licensing rules may impose their own. Controls: role competency matrix, gap assessment, mentoring, training, documented review and periodic evaluation. I(E) asks about capacity for the role, V(A) the basis of a particular decision, IV(C) supervision. A capable analyst may still violate V(A) by skipping research."
  },
  {
    "title": "3.6 Tình huống tích hợp: research dưới áp lực doanh thu|3.6 Integrated case: research under revenue pressure",
    "text": "Case tự biên soạn: công ty tư vấn nhận hợp đồng cố định 40.000 để phân tích doanh nghiệp pin. Sales đề nghị thêm 10.000 nếu rating Buy; analyst mới chưa hiểu accounting for warranties; dùng AI tạo báo cáo copy biểu đồ không nguồn. Supervisor bảo xuất bản vì khách ký sáng mai. Phân tích: fixed fee không tự sai, bonus phụ thuộc rating gây I(B); biểu đồ và số liệu chưa kiểm có rủi ro I(C), V(A); analyst thiếu kỹ năng về warranty cần I(E) remediation trước ký; biết sai và vẫn ký liên quan I(A), hành vi cố ý gian lận có thể I(D). Cách xử lý: từ chối contingent bonus, rà soát nguồn và assumptions với người có năng lực, disclose sponsorship, đưa conclusions độc lập, dừng phát hành nếu không thể sửa, báo compliance và tách khỏi hoạt động sai. Không tự động kết luận tất cả standards đã vi phạm nếu dữ kiện chỉ nêu nguy cơ. Đọc kỹ thời điểm hành vi, mức nhận biết, loại compensation và vai trò. Bài tập: nếu bonus bỏ, nguồn đã kiểm và analyst được hỗ trợ đúng mức, việc nhận issuer-paid research vẫn có thể phù hợp; disclosure không thay thế research.|Original case: a consulting firm receives a fixed40,000 contract to analyze a battery company. Sales proposes another10,000 for a Buy rating; a new analyst lacks warranty-accounting knowledge and AI drafts a report with unattributed charts. The supervisor wants publication before tomorrow's client meeting. Analysis: a fixed fee is not inherently improper; rating-linked bonus raises I(B); unverified data and charts raise I(C)/V(A); the analyst needs I(E) remediation before signing; knowing participation implicates I(A), and deliberate fraud may implicate I(D). Response: refuse contingent compensation, verify sources and assumptions with competent help, disclose sponsorship, maintain independent conclusions, stop publication if defects remain, escalate and dissociate. Do not declare every standard violated where facts establish only a risk. Examine timing, knowledge, compensation and role. If the bonus is removed, sources checked and capability supported, issuer-paid research may be acceptable; disclosure cannot replace research."
  }
]);
  eth1.practice=[...(eth1.practice||[]),...[
  {
    "id": "q2027-eth1-01",
    "question": "Vì sao trust đặc biệt quan trọng khi quản lý tiền khách?|Why is trust especially important in delegated investment management?",
    "options": [
      "Mọi khoản đầu tư được bảo đảm|All investments are guaranteed",
      "Khách không thể giám sát mọi quyết định|Clients cannot monitor every decision",
      "Trust thay thế kiểm soát|Trust replaces controls"
    ],
    "correct": 1,
    "explanation": "Information asymmetry và delegation cần accountability.|Information asymmetry and delegation require accountability.",
    "standard": "trust"
  },
  {
    "id": "q2027-eth1-02",
    "question": "Adviser chọn quỹ có bonus cao dù khách cần thanh khoản. Đây là ví dụ gì?|Adviser chooses a high-bonus fund despite a client's liquidity need. What does this illustrate?",
    "options": [
      "Diversification",
      "Market efficiency",
      "Principal–agent conflict"
    ],
    "correct": 2,
    "explanation": "Incentive agent lệch mục tiêu principal.|Agent incentives diverge from principal objectives.",
    "standard": "trust"
  },
  {
    "id": "q2027-eth1-03",
    "question": "Một hành vi hợp pháp nhưng CFA cấm. Chọn hành động?|An act is legal but prohibited by the applicable CFA Standards. What should a candidate do?",
    "options": [
      "Không thực hiện|Do not perform it",
      "Chỉ theo luật|Follow law only",
      "Theo supervisor|Follow supervisor"
    ],
    "correct": 0,
    "explanation": "Hợp pháp không đủ nếu nghĩa vụ CFA nghiêm hơn.|Legality alone is insufficient if CFA imposes a stricter duty.",
    "standard": "I(A)"
  },
  {
    "id": "q2027-eth1-04",
    "question": "Nhân viên nói 'ai cũng làm thế' để biện hộ. Bias nào gần nhất?|Employee justifies misconduct by saying everyone does it. Closest bias?",
    "options": [
      "Duration risk",
      "Conformity / rationalization",
      "Sampling error"
    ],
    "correct": 1,
    "explanation": "Áp lực tập thể không làm vi phạm hợp lệ.|Peer behavior does not validate misconduct.",
    "standard": "trust"
  },
  {
    "id": "q2027-eth1-05",
    "question": "Bước đầu trong ethical framework khi facts chưa rõ?|First step in the ethical framework when facts are unclear?",
    "options": [
      "Identify facts, duties and conflicts",
      "Act immediately",
      "Reflect only"
    ],
    "correct": 0,
    "explanation": "Xác định dữ kiện trước khi so phương án.|Identify facts before comparing alternatives.",
    "standard": "framework"
  },
  {
    "id": "q2027-eth1-06",
    "question": "Sau khi xử lý conflict, xem kết quả và sửa quy trình thuộc bước nào?|After resolving a conflict, review the outcome and improve controls. Which step?",
    "options": [
      "Identify",
      "Consider",
      "Reflect"
    ],
    "correct": 2,
    "explanation": "Reflect học từ outcome.|Reflect learns from outcomes.",
    "standard": "framework"
  },
  {
    "id": "q2027-eth1-07",
    "question": "Code và Standards khác nhau chủ yếu ở đâu?|Key distinction between the Code and Standards?",
    "options": [
      "Code chỉ cho khách|Code applies only to clients",
      "Standards không bắt buộc|Standards are optional",
      "Code định hướng; Standards cụ thể hóa nghĩa vụ|Code sets direction; Standards operationalize duties"
    ],
    "correct": 2,
    "explanation": "Cả hai có vai trò trong trách nhiệm nghề nghiệp.|Both shape professional obligations.",
    "standard": "code"
  },
  {
    "id": "q2027-eth1-08",
    "question": "Số nhóm nguyên tắc Code và số Standards chính?|Number of Code principle areas and main Standards?",
    "options": [
      "6 và 7|6 and 7",
      "7 và 6|7 and 6",
      "5 và 7|5 and 7"
    ],
    "correct": 0,
    "explanation": "Sáu Code principles, bảy Standards.|Six Code principles and seven Standards.",
    "standard": "code"
  },
  {
    "id": "q2027-eth1-09",
    "question": "Một complaint gửi PCP có tự chứng minh vi phạm không?|Does a complaint to Professional Conduct establish a violation?",
    "options": [
      "Có, luôn luôn|Yes, always",
      "Không, cần review/evidence|No, evidence and review are required",
      "Có nếu người gửi là khách|Yes if submitted by a client"
    ],
    "correct": 1,
    "explanation": "Complaint khởi đầu xem xét, không phải finding.|A complaint initiates review, not a finding.",
    "standard": "PCP"
  },
  {
    "id": "q2027-eth1-10",
    "question": "Vai trò DRC gần nhất?|Closest role of the Disciplinary Review Committee?",
    "options": [
      "Quản lý portfolio|Manage portfolios",
      "Peer review theo Rules",
      "Ban hành luật quốc gia|Enact national law"
    ],
    "correct": 1,
    "explanation": "DRC hỗ trợ quy trình kỷ luật nghề nghiệp.|DRC supports professional disciplinary review.",
    "standard": "PCP"
  },
  {
    "id": "q2027-eth1-11",
    "question": "PCS hỏi investigation chưa có kết luận. Cách phù hợp?|PCS asks about a pending investigation. Appropriate response?",
    "options": [
      "Chờ kết án mới khai|Wait for conviction",
      "Luôn bỏ qua|Always omit",
      "Khai đúng phạm vi câu hỏi|Disclose as the question requires"
    ],
    "correct": 2,
    "explanation": "Disclosure không phụ thuộc tự đánh giá innocence.|Disclosure does not depend on one's own innocence assessment.",
    "standard": "PCP"
  },
  {
    "id": "q2027-eth1-12",
    "question": "Luật áp dụng nghiêm hơn CFA, phải theo gì?|Applicable law is stricter than CFA Standards. What governs?",
    "options": [
      "Applicable stricter law",
      "Code only",
      "Firm custom"
    ],
    "correct": 0,
    "explanation": "Áp dụng nghĩa vụ nghiêm hơn.|Meet the stricter obligation.",
    "standard": "I(A)"
  },
  {
    "id": "q2027-eth1-13",
    "question": "Analyst đã báo supervisor về báo cáo giả nhưng vẫn ký. Kết luận?|Analyst reports fabricated data to supervisor but still signs. Conclusion?",
    "options": [
      "Tuân thủ vì đã báo|Compliant because reported",
      "Không liên quan I(A)|I(A) irrelevant",
      "Vi phạm do tiếp tục tham gia|Violation through continued participation"
    ],
    "correct": 2,
    "explanation": "Escalation không thay dissociation.|Escalation does not replace dissociation.",
    "standard": "I(A)"
  },
  {
    "id": "q2027-eth1-14",
    "question": "Luật không bắt buộc báo regulator; đã tách khỏi vi phạm. CFA có luôn bắt buộc external reporting không?|Law does not require regulatory reporting; analyst dissociates. Is external reporting always mandatory under CFA?",
    "options": [
      "Có|Yes",
      "Không; xét hoàn cảnh và luật|No; consider facts and law",
      "Không bao giờ được báo|Reporting is never allowed"
    ],
    "correct": 1,
    "explanation": "CFA khuyến khích, nhưng không mặc định bắt buộc báo regulator.|CFA encourages reporting but does not invariably mandate reporting to regulators.",
    "standard": "I(A)"
  },
  {
    "id": "q2027-eth1-15",
    "question": "Issuer trả bonus nếu analyst đưa Buy. Disclosure đầy đủ có chữa được không?|Issuer pays a bonus conditional on Buy. Does full disclosure cure it?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Chỉ nếu bonus nhỏ|Only if small"
    ],
    "correct": 0,
    "explanation": "Incentive lệch judgment, cần từ chối.|The incentive compromises judgment; decline it.",
    "standard": "I(B)"
  },
  {
    "id": "q2027-eth1-16",
    "question": "Issuer-paid research nào phù hợp nhất?|Which issuer-paid research arrangement is most appropriate?",
    "options": [
      "Fixed fee, independent conclusion, disclose sponsor",
      "Bonus for positive report",
      "Hide issuer payment"
    ],
    "correct": 0,
    "explanation": "Fixed fee không tự vi phạm; independence/disclosure vẫn cần.|A fixed fee is not inherently improper; independence and disclosure remain necessary.",
    "standard": "I(B)"
  },
  {
    "id": "q2027-eth1-17",
    "question": "Vendor tặng kỳ nghỉ sang trọng trước khi xét thầu. Hành động?|Vendor offers a luxury holiday before procurement. Appropriate action?",
    "options": [
      "Accept secretly",
      "Accept if not cash",
      "Decline and document"
    ],
    "correct": 2,
    "explanation": "Benefit có thể ảnh hưởng lựa chọn dù không phải tiền.|Benefits may influence selection even if noncash.",
    "standard": "I(B)"
  },
  {
    "id": "q2027-eth1-18",
    "question": "Quà khách sau năm tốt. Cách tốt nhất khi chưa rõ policy?|Client offers a gift after a good year. Best action if policy is unclear?",
    "options": [
      "Không cần nói|No need to inform",
      "Consult policy, notify employer and obtain consent if required",
      "Mọi quà đều bị cấm|All gifts are prohibited"
    ],
    "correct": 1,
    "explanation": "Quà khách khác inducement vendor; xét thêm IV(B).|Client gifts differ from vendor inducements; consider IV(B).",
    "standard": "I(B)"
  },
  {
    "id": "q2027-eth1-19",
    "question": "Backtest18% được quảng cáo như realized return. Standard trực tiếp?|An18% backtest is advertised as realized return. Most direct standard?",
    "options": [
      "I(E) only",
      "II(A)",
      "I(C)"
    ],
    "correct": 2,
    "explanation": "Thông tin tạo impression sai về performance.|Presentation misleads about performance.",
    "standard": "I(C)"
  },
  {
    "id": "q2027-eth1-20",
    "question": "Công bố guarantee có thật từ bên thứ ba. Điều nào đúng?|A genuine third-party product guarantee is described. Which is correct?",
    "options": [
      "Có thể mô tả đúng phạm vi và điều kiện|May accurately describe scope and conditions",
      "Mọi guarantee đều cấm|All guarantees prohibited",
      "Có thể nói không còn risk|May claim no remaining risk"
    ],
    "correct": 0,
    "explanation": "Guarantee có thật khác lời hứa lợi suất không căn cứ.|A genuine guarantee differs from unsupported return promises.",
    "standard": "I(C)"
  },
  {
    "id": "q2027-eth1-21",
    "question": "Analyst sao chép biểu đồ research có bản quyền mà không ghi nguồn, tự nhận tác giả. Vi phạm?|Analyst copies a proprietary research chart without attribution and claims authorship. Violation?",
    "options": [
      "No",
      "Yes, I(C)",
      "Only if chart wrong"
    ],
    "correct": 1,
    "explanation": "Plagiarism và false authorship.|Plagiarism and false authorship.",
    "standard": "I(C)"
  },
  {
    "id": "q2027-eth1-22",
    "question": "Phát hiện typo vô ý trong báo cáo đã gửi. Hành động phù hợp nhất?|Discover an inadvertent typo in a distributed report. Most appropriate action?",
    "options": [
      "Leave it because unintentional",
      "Correct promptly and notify affected recipients as appropriate",
      "Delete evidence"
    ],
    "correct": 1,
    "explanation": "Sửa và lưu correction, không duy trì thông tin sai.|Correct and document; do not perpetuate errors.",
    "standard": "I(C)"
  },
  {
    "id": "q2027-eth1-23",
    "question": "Manager làm giả expense receipts để lấy tiền firm. Standard trực tiếp?|Manager falsifies expense receipts to take firm money. Direct standard?",
    "options": [
      "I(D) Misconduct",
      "II(A) only",
      "No standard"
    ],
    "correct": 0,
    "explanation": "Dishonesty liên quan trách nhiệm nghề nghiệp.|Dishonesty relates to professional responsibilities.",
    "standard": "I(D)"
  },
  {
    "id": "q2027-eth1-24",
    "question": "Analyst tham gia hoạt động ôn hòa ngoài giờ không ảnh hưởng công việc. I(D) tự động vi phạm?|Analyst engages in peaceful off-duty activity unrelated to work. Automatic I(D) violation?",
    "options": [
      "Yes",
      "Yes if unpopular",
      "No, evaluate professional relevance"
    ],
    "correct": 2,
    "explanation": "Không dùng I(D) xử lý bất đồng cá nhân không liên quan.|Do not use I(D) for unrelated personal disagreements.",
    "standard": "I(D)"
  },
  {
    "id": "q2027-eth1-25",
    "question": "Có CFA nhưng chưa hiểu exotic options, được giao ký recommendation. Nên làm gì?|Credentialed analyst lacks exotic-option knowledge but is asked to sign. What should they do?",
    "options": [
      "Sign because credential suffices",
      "Obtain competence/support before independent approval",
      "Sign if fee is high"
    ],
    "correct": 1,
    "explanation": "Competence phụ thuộc nhiệm vụ.|Competence is role-specific.",
    "standard": "I(E)"
  },
  {
    "id": "q2027-eth1-26",
    "question": "Recommendation nghiên cứu cẩn trọng nhưng lỗ sau cú sốc. Kết luận I(E)?|Diligently researched recommendation loses money after a shock. I(E) conclusion?",
    "options": [
      "Always violation",
      "Always proof of competence",
      "Loss alone is insufficient"
    ],
    "correct": 2,
    "explanation": "Outcome không tự xác định competence.|Outcome alone does not establish competence.",
    "standard": "I(E)"
  },
  {
    "id": "q2027-eth1-27",
    "question": "I(E) có bắt buộc một khóa CE cụ thể không?|Does I(E) mandate a specific continuing education course?",
    "options": [
      "No; maintain role-specific competence",
      "Yes, for all roles",
      "Yes, only for analysts"
    ],
    "correct": 0,
    "explanation": "Có nhiều cách duy trì năng lực; luật/policy có thể yêu cầu riêng.|Multiple ways to maintain competence; law/policy may separately require training.",
    "standard": "I(E)"
  },
  {
    "id": "q2027-eth1-28",
    "question": "Analyst có năng lực nhưng bỏ qua toàn bộ research trước khi khuyến nghị. Standard trực tiếp hơn?|Capable analyst skips research before recommendation. More directly relevant standard?",
    "options": [
      "I(E) necessarily",
      "VII(B)",
      "V(A) reasonable basis"
    ],
    "correct": 2,
    "explanation": "Capability khác diligence của một quyết định.|Capability differs from diligence for a specific decision.",
    "standard": "I(E)"
  },
  {
    "id": "q2027-eth1-29",
    "question": "Sales yêu cầu research Buy để giành deal; analyst từ chối và vẫn viết đúng facts. Hành vi?|Sales demands Buy to win a deal; analyst refuses and writes evidence-based research. Conduct?",
    "options": [
      "Violation because refused supervisor",
      "Consistent with I(B)",
      "Violation because result negative"
    ],
    "correct": 1,
    "explanation": "Judgment độc lập được bảo vệ.|Independent judgment is preserved.",
    "standard": "I(B)"
  },
  {
    "id": "q2027-eth1-30",
    "question": "Công ty yêu cầu phát hành báo cáo sai, analyst không thể ngăn hoặc tách tên. Phương án cuối cùng có thể cần?|Firm insists on false report and analyst cannot stop or separate from it. Last-resort option?",
    "options": [
      "Leave the role or employment",
      "Continue signing",
      "Wait for profit"
    ],
    "correct": 0,
    "explanation": "Dissociation thực chất có thể cần rời việc.|Genuine dissociation may require leaving employment.",
    "standard": "I(A)"
  }
]];
  eth1.refs=[...new Set([...(eth1.refs||[]),...["eth2027","ethCode","ethDecision","ethPCP","ethRules","ethDRC","ethPCS","ethIA","ethIB","ethIC","ethID","ethIE"]])];
  // Batch 7 — original teaching examples and practice for Standards II and III.
  Object.assign(sources,{
  "ethIIA": [
    "CFA Institute · Standard II-A",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-ii-a"
  ],
  "ethIIB": [
    "CFA Institute · Standard II-B",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-ii-b"
  ],
  "ethIIIA": [
    "CFA Institute · Standard III-A",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-a"
  ],
  "ethIIIB": [
    "CFA Institute · Standard III-B",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-b"
  ],
  "ethIIIC": [
    "CFA Institute · Standard III-C",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-c"
  ],
  "ethIIID": [
    "CFA Institute · Standard III-D",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-d"
  ],
  "ethIIIE": [
    "CFA Institute · Standard III-E",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-e"
  ]
});
  const eth2Sections={
  "mnpi": [
    {
      "title": "4.1 II(A) — Materiality và nguồn thông tin|4.1 II(A) — Materiality and information sources",
      "text": "Đánh giá đồng thời độ quan trọng và khả năng tiếp cận của thị trường. Materiality phụ thuộc tác động lên quyết định hợp lý, độ tin cậy nguồn, mức bất ngờ và bối cảnh. Một thông tin tưởng nhỏ có thể trọng yếu với doanh nghiệp phụ thuộc một khách hàng. Ví dụ giả định: công ty A có 70% doanh thu từ hợp đồng duy nhất; nguồn được ủy quyền xác nhận riêng hợp đồng bị chấm dứt. Không giao dịch hoặc khuyến khích người khác giao dịch dựa trên thông tin đó. Việc không sở hữu cổ phiếu, chỉ tư vấn người khác, hay không thu lợi không loại bỏ nghĩa vụ. Không có ngưỡng % chung; phân biệt nhận thông tin ngoài ý muốn với sử dụng nó. Ghi thời điểm, nguồn, người nhận và báo compliance khi chưa chắc.|Assess both significance and market accessibility. Materiality depends on decision relevance, source reliability, surprise and context. A seemingly small fact may matter for a concentrated business. Original case: company A earns 70% of revenue from one contract; an authorized source privately confirms termination. Do not trade or encourage others to trade on that information. Lack of holdings, merely advising others or earning no profit does not remove the duty. There is no universal percentage threshold. Distinguish accidental receipt from use. Record timing, source and recipients and consult compliance when uncertain."
    },
    {
      "title": "4.2 Selective disclosure và công bố rộng rãi|4.2 Selective disclosure and broad dissemination",
      "text": "Một webinar chỉ mời analyst không tự biến earnings guidance trọng yếu thành public. Đánh giá kênh công bố, phạm vi tiếp cận và thời gian thị trường có cơ hội tiếp nhận; không có quy tắc chờ 24 giờ chung. Nếu issuer công bố chính thức rộng rãi, tin đã được thị trường tiếp cận hợp lý thì có thể đánh giá lại hạn chế. Closed chat, private group, leaked screenshot và tin đồn không tự chứng minh public status. Nếu được phép, khuyến khích issuer công bố thông tin qua kênh phù hợp; không tự ý tiết lộ MNPI cho công chúng. Thiết kế restricted list, access permissions, log công bố và clearance do compliance quyết định. Không tự giải khóa mã chỉ vì thấy giá đã biến động.|An invitation-only analyst webinar does not make material guidance public. Evaluate dissemination channel, access and whether the market has had reasonable opportunity to receive it; there is no universal 24-hour waiting rule. After broad official dissemination and reasonable access, restrictions can be reassessed. Closed chats, leaked screenshots and rumors do not establish public status. Where appropriate, encourage issuer dissemination rather than publishing MNPI yourself. Use restricted lists, access permissions, disclosure logs and compliance clearance. Price movement alone is not grounds to lift restrictions."
    },
    {
      "title": "4.3 Mosaic theory, due diligence và information barriers|4.3 Mosaic theory, due diligence and information barriers",
      "text": "Một kết luận quan trọng được tự suy ra từ dữ liệu public và từng dữ kiện nonmaterial nonpublic có thể sử dụng. Ví dụ kết hợp giá bán công khai, báo cáo ngành và quan sát nhỏ không trọng yếu để ước margin; lưu evidence, assumptions và timestamps. Nếu nhận trực tiếp forecast trọng yếu bí mật, không biến thành mosaic bằng cách thêm nguồn public. Trong due diligence được ủy quyền cho tín dụng, M&A hoặc rating, có thể dùng thông tin theo đúng mục đích và thỏa thuận; không dùng để giao dịch cá nhân hoặc tư vấn trái phạm vi. Information barrier tách nhóm nhận dữ liệu khỏi nhóm giao dịch; wall crossing cần quy trình, access theo vai trò, giới hạn truyền dữ liệu. Expert networks và alternative data cần hỏi quyền cung cấp, nguồn và giới hạn bảo mật; dừng phỏng vấn khi phát hiện MNPI. Không mặc định trả phí expert làm thông tin hợp pháp.|A material conclusion independently inferred from public and individually nonmaterial private facts may be used. Example: estimate margins using public prices, industry reports and minor nonmaterial observations; preserve evidence, assumptions and timestamps. Direct receipt of confidential material forecasts cannot be cleansed by adding public inputs. Authorized lending, M&A or rating due diligence can use information for its agreed purpose, not personal trading or unrelated advice. Information barriers separate recipients from trading teams; wall crossing requires controlled role access and communication. For expert networks and alternative data, examine authorization, provenance and confidentiality; stop interviews if MNPI emerges. Paying an expert does not establish legality."
    },
    {
      "title": "4.4 II(B) — Market manipulation và ý định|4.4 II(B) — Market manipulation and intent",
      "text": "Thao túng thông tin là phát tán thông tin sai để gây hiểu lầm về giá trị hoặc nhu cầu thị trường. Pump-and-dump là tên một dạng gian lận quảng bá sai rồi bán hưởng lợi. Thao túng giao dịch tạo tín hiệu cung cầu, giá hoặc khối lượng giả; wash trading, spoofing và marking the close là các thuật ngữ nhận diện nguy cơ, không phải hướng dẫn thực hiện. Ví dụ: một người công bố thông báo hợp đồng giả nhằm thúc đẩy người đọc mua cổ phiếu mình nắm. Đây là dấu hiệu II(B) và có thể I(C). Ngược lại, analyst đưa forecast lạc quan có evidence và assumptions rõ, hoặc quỹ bán để đáp ứng redemption làm giá giảm, không tự động thao túng. Xem ý định gây hiểu lầm, căn cứ kinh tế, hồ sơ và chính sách; biến động giá tự nó không chứng minh vi phạm.|Information manipulation uses false communications to mislead about value or market demand. Pump-and-dump names a fraudulent promotional scheme. Transaction manipulation creates deceptive signals of supply, demand, price or volume; wash trading, spoofing and marking the close are risk-recognition terms, not execution instructions. Original case: a holder publishes a fabricated contract announcement to induce purchases. This raises II(B) and potentially I(C). Conversely, an optimistic evidence-based forecast with transparent assumptions or a fund sale to meet redemptions that depresses prices is not automatically manipulation. Examine deceptive intent, economic rationale, records and policy; price changes alone prove nothing."
    },
    {
      "title": "4.5 Giám sát thuật toán, concentration và market impact|4.5 Algorithm oversight, concentration and market impact",
      "text": "Market impact là ảnh hưởng giá của giao dịch thật, không đồng nghĩa manipulation. Một hệ thống khuyến nghị có thể vô tình tập trung nhiều khách vào mã thanh khoản thấp. Giảm rủi ro bằng capacity assessment, kiểm tra thanh khoản, concentration theo issuer/sector, suitability từng khách, independent review, escalation và audit log. Không ép luân phiên mã chỉ để phân bổ đều nếu mã thay thế không phù hợp hoặc thiếu reasonable basis. Ví dụ giả định: 60 khách cùng phù hợp quỹ A, nhưng tổng nhu cầu vượt capacity nội bộ: kiểm tra giới hạn, giải thích và tìm lựa chọn phù hợp thực sự hoặc trì hoãn theo policy công bằng. Không dùng order surveillance như bằng chứng duy nhất để kết tội; alerts cần người review. Phân biệt concentration risk, fair allocation, conflict of interest và hành vi cố ý đánh lừa thị trường.|Market impact is a price effect of genuine trading, not automatically manipulation. A recommendation system may unintentionally concentrate clients in an illiquid instrument. Use capacity assessment, liquidity and issuer/sector concentration review, individual suitability, independent oversight, escalation and audit logs. Do not rotate into unsuitable or unsupported alternatives merely to equalize recommendations. Original example: 60 clients are suitable for fund A but total demand exceeds internal capacity; check limits, explain constraints and seek genuinely suitable alternatives or defer under fair policy. Surveillance alerts require review, not automatic findings. Distinguish concentration risk, fair allocation, conflicts and deliberate market deception."
    }
  ],
  "client-duties": [
    {
      "title": "5.1 III(A) — Loyalty, prudence and care|5.1 III(A) — Loyalty, prudence and care",
      "text": "Loyalty đặt lợi ích khách trước lợi ích bản thân và employer; prudence dùng phán đoán thận trọng theo hoàn cảnh; care thực hiện trách nhiệm với sự cẩn trọng thích hợp. Xác định ai là khách thật và người thụ hưởng: quản lý pension fund phải xem quyền lợi participants/beneficiaries chứ không chỉ người tuyển mình. Nếu chỉ làm execution, nghĩa vụ phù hợp với chức năng và thỏa thuận; CFA không tự tạo legal fiduciary status cho mọi role. Case: sponsor muốn dùng tài sản hưu trí hỗ trợ công ty mẹ dù risk/return không phù hợp, manager phải đánh giá độc lập theo mục tiêu quỹ. Thua lỗ không tự chứng minh thiếu prudence; xem quy trình ex ante, portfolio fit, fees, liquidity và alternatives. Không coi client instruction là phép miễn mọi nghĩa vụ.|Loyalty puts client interests above personal and employer interests; prudence uses considered judgment under circumstances; care demands appropriate diligence in carrying out duties. Identify the actual client and beneficiaries: a pension manager considers participants rather than merely the hiring sponsor. Execution-only responsibilities reflect function and agreement; CFA does not automatically impose legal fiduciary status on every role. Original case: a sponsor wants retirement assets used to support its parent despite unsuitable risk/return; the manager evaluates independently against fund objectives. Loss alone does not establish imprudence; examine ex-ante process, portfolio fit, costs, liquidity and alternatives. Client instructions do not waive all duties."
    },
    {
      "title": "5.2 Best execution, soft dollars và directed brokerage|5.2 Best execution, soft dollars and directed brokerage",
      "text": "Best execution hướng tới giá trị thực hiện tốt cho khách trong ràng buộc, không chỉ commission thấp nhất: xét spread, liquidity, execution quality, timing, settlement và tổng chi phí. Soft dollars sử dụng commission của khách để mua research/dịch vụ; phải có lợi ích tương ứng cho khách, chi phí hợp lý, tuân luật và công bố phù hợp. Ví dụ broker A phí 80, broker B phí 100, B cung cấp research hữu ích cho tài khoản và execution tương đương; không tự kết luận B sai, phải đánh giá giá trị và chi phí. Nếu phần phí tăng trả tiền thuê văn phòng cá nhân manager thì không phù hợp. Directed brokerage do khách yêu cầu khác việc manager tự chuyển lệnh để lấy referral; xác nhận lợi ích người thụ hưởng, giải thích trade-off execution và ghi chỉ dẫn. Không dùng tài sản khách để mua lợi ích riêng.|Best execution seeks valuable execution for the client within constraints, not just lowest commission: consider spreads, liquidity, execution quality, timing, settlement and total costs. Soft dollars use client commissions for research/services; benefits to clients must justify reasonable costs under law and appropriate disclosure. Example: broker A charges80, B charges100 with useful account research and equivalent execution; B is not automatically wrong, but value and cost need review. Extra fees paying a manager's private office costs are inappropriate. Client-directed brokerage differs from a manager diverting orders for referrals; confirm beneficiary benefit, explain execution tradeoffs and document instructions. Client assets are not personal benefits."
    },
    {
      "title": "5.3 Custody, proxy voting và trách nhiệm người thụ hưởng|5.3 Custody, proxy voting and beneficiary responsibilities",
      "text": "Custody là giữ hoặc kiểm soát tài sản khách. Tách tài sản khách khỏi firm và cá nhân; đối chiếu holdings/cash, ghi giao dịch, báo nơi lưu giữ và biến động tài sản. Guidance khuyến nghị statement chi tiết ít nhất hàng quý khi có control, không thay thế yêu cầu pháp luật chặt hơn. Proxy voting là quyền biểu quyết gắn với tài sản khách; đánh giá vấn đề có ảnh hưởng kinh tế, tránh bỏ phiếu theo lợi ích banking/employer. Có thể cân nhắc chi phí so lợi ích khi không bỏ phiếu mọi proxy, công bố policy. Case: biểu quyết sáp nhập chỉ để bảo vệ hợp đồng tư vấn firm là conflict. Sử dụng independent voting review và lưu lý do.|Custody is holding or controlling client assets. Segregate assets from firm and personal holdings; reconcile securities/cash, document transactions and communicate location and movements. Guidance recommends detailed at-least-quarterly statements when controlling assets, without overriding stricter law. Proxy voting is an economic right attached to client holdings; consider material issues rather than banking/employer interests. Cost-benefit analysis may justify not voting every proxy; disclose policy. Original case: vote on a merger solely to protect the firm's advisory contract, creating a conflict. Use independent voting review and documented rationale."
    },
    {
      "title": "5.4 III(B) — Fair dealing trong nghiên cứu và dịch vụ|5.4 III(B) — Fair dealing in research and services",
      "text": "Fair không đồng nghĩa identical: có thể có tier dịch vụ công bố trước, nhưng không dùng tier để cho khách ưu tiên hưởng material recommendation trước khách phù hợp khác. Phân phối research bằng quy trình cho khách phù hợp cơ hội tiếp cận công bằng; không bắt buộc từng người đọc cùng giây. Thay đổi khuyến nghị phải được truyền đến khách bị ảnh hưởng, đặc biệt người từng nhận khuyến nghị cũ; nếu họ đặt lệnh dựa trên thông tin cũ, thông báo thay đổi trước thực hiện khi phù hợp. Case: manager báo Buy riêng cho khách trả phí cao để họ mua trước, rồi mới gửi nhóm còn lại. Fair dealing không được chữa bằng disclosure hay consent cho policy rõ ràng bất công. Premium service có thể bao gồm thêm cuộc gặp hoặc báo cáo riêng sau khi thông tin đã được phân phối công bằng.|Fair does not mean identical: disclosed service tiers may differ, but cannot give favored clients an unfair first opportunity on material recommendations. Distribute research through processes offering suitable recipients fair access; simultaneous reading by everyone is impossible. Communicate recommendation changes to affected clients, especially prior recipients; where appropriate inform a client trading on stale advice before execution. Original case: a manager privately sends Buy to high-fee clients so they can buy before others. Disclosure or consent does not cure manifestly unfair allocation. Premium services may include additional meetings or tailored detail after fair dissemination."
    },
    {
      "title": "5.5 Trade allocation: oversubscription và partial fills|5.5 Trade allocation: oversubscription and partial fills",
      "text": "Thiết lập allocation trước khi biết giá thực hiện: xác định accounts phù hợp, requested quantities, mandate limits, round lots, quy tắc xử lý phần dư, ghi exception. Ví dụ IPO 600 shares, ba account phù hợp yêu cầu 500,300,200 (tổng1.000). Pro rata theo nhu cầu đã xác định: 300,180,120 nếu cho phép lô10; tổng600. Nếu lô100 bắt buộc, quy tắc round-lot và tie-break công bằng đã định trước; không tự ý ưu tiên khách sau khi thấy lời. Account cá nhân của manager và gia đình không được lấy allocation khi thiếu cho khách; family account được quản lý và đối xử như client thực sự không nên tự động loại chỉ vì quan hệ gia đình. Với block order partial fills, dùng chính sách nhất quán và average execution price phù hợp, không cherry-pick trade tốt cho account ưu ái. Không chia đều số shares nếu demand hoặc suitability khác.|Set allocation before execution outcomes are known: identify suitable accounts, requested quantities, mandate limits, round lots, residual rules and documented exceptions. Example: IPO600 shares, eligible requests500,300,200 (total1000). Pro rata gives300,180,120 if lot10 is permitted; total600. For mandatory lots of100, use a predetermined equitable round-lot and tie-break policy, not post-profit favoritism. Personal/immediate-family allocations should give way to clients in shortages; family accounts treated like genuine firm clients should not automatically be excluded because of the relationship. For partial block fills, apply consistent policy and appropriate average execution price rather than cherry-picking profitable trades. Equal share counts need not be fair when demand or suitability differs."
    },
    {
      "title": "5.6 III(C) — Suitability, IPS và rủi ro toàn danh mục|5.6 III(C) — Suitability, IPS and portfolio risk",
      "text": "Trong advisory relationship, thu thập mục tiêu lợi suất/rủi ro, financial circumstances và kinh nghiệm trước khuyến nghị; cập nhật khi hoàn cảnh đổi và định kỳ phù hợp. Investment Policy Statement (IPS) ghi objectives, liquidity, cash flows, horizon, taxes, legal constraints, unique preferences, investable assets và liabilities. Risk tolerance bao gồm willingness và ability; xem cả hai. Case: client có 200.000, cần 50.000 trong 6 tháng; trước tiên bảo vệ nhu cầu gần hạn, phần còn lại xét mục tiêu dài hạn. Một tài sản riêng lẻ volatility cao vẫn có thể phù hợp ở tỷ trọng nhỏ trong portfolio đa dạng; không chỉ xem risk từng mã. Đánh giá correlation, downside, concentration, leverage, liquidity và net costs. Dùng thông tin khách cung cấp thực sự, ghi giới hạn nếu thiếu và không tự giả định tài sản ngoài phạm vi. Written IPS là phương pháp khuyến nghị thực hiện nghĩa vụ, không thay thế judgment.|In an advisory relationship, establish return/risk goals, financial circumstances and experience before recommendations; update when circumstances change and at appropriate intervals. An IPS records objectives, liquidity, cash flows, horizon, tax, legal constraints, unique preferences, investable assets and liabilities. Risk tolerance involves willingness and ability; examine both. Original case: client has200,000 and needs50,000 in six months; protect near-term needs first, then assess long-term assets. A volatile standalone asset may be suitable at a small weight within a diversified portfolio. Consider correlation, downside, concentration, leverage, liquidity and net costs. Use information actually supplied, document limitations and avoid inventing outside assets. A written IPS is a recommended implementation practice, not a replacement for judgment."
    },
    {
      "title": "5.7 Unsolicited trades và pooled fund mandates|5.7 Unsolicited trades and pooled fund mandates",
      "text": "Khách yêu cầu trade trái IPS: không thực hiện ngay; giải thích mismatch và tác động, yêu cầu xác nhận rằng đã hiểu và hành động trái advice. Nếu ảnh hưởng trọng yếu, xem lại IPS để phản ánh mục tiêu/rủi ro thực; không sửa IPS hình thức để hợp thức hóa một trade. Nếu khách vẫn nhất quyết mà không sửa mandate, đánh giá có thể tiếp tục advisory relationship hay cần giới hạn/chấm dứt theo hợp đồng và luật. Execution-only khác advisory, vẫn có duties khác. Manager của pooled fund theo mandate phải tuân mục tiêu và ràng buộc fund; không tự có trách nhiệm xác định suitability cho mọi người mua fund nếu không có advisory relationship. Adviser giới thiệu fund cho khách mới là người đánh giá phù hợp với khách. Ví dụ quỹ large-cap dividend không tự chuyển phần lớn sang speculative small caps dù kỳ vọng return cao.|For client-initiated trades inconsistent with the IPS, pause; explain mismatch and impact, and obtain acknowledgment that the request is against advice. If materially affecting the portfolio, revisit the IPS to reflect genuine goals and risk, not merely to legitimize a trade. If a client insists while rejecting a mandate change, reassess continuation or limitation of the advisory relationship under contract and law. Execution-only differs from advice but other duties remain. A pooled-fund manager follows fund objectives and constraints; without an advisory relationship, the manager does not assess suitability for every purchaser. The recommending adviser assesses the client's fit. A large-cap dividend fund cannot shift predominantly into speculative small caps simply for higher expected returns."
    },
    {
      "title": "5.8 III(D) — Performance presentation và selection bias|5.8 III(D) — Performance presentation and selection bias",
      "text": "Khi giao tiếp performance, nỗ lực hợp lý bảo đảm công bằng, chính xác và đầy đủ. Nêu period, currency, calculation basis, fees, benchmark và giả định trọng yếu; phân biệt realized, hypothetical, backtested và model returns. Ví dụ hai portfolio cùng vốn đầu kỳ100, không external flows: A kết thúc120, B80. Chỉ công bố A20% như thành tích của cả strategy là misleading; aggregate return=(120+80)/200−1=0%. Không gọi phép tính này là GIPS composite đầy đủ: composite cần quy tắc inclusion và weighting phù hợp, xử lý flows và historical portfolios. Cherry-picking, survivorship bias, benchmark mismatch và annualization sai có thể làm kết quả đẹp giả tạo. Gross10% và phí2% vốn cuối trước phí cho net7,8%; nêu fee basis. Giữ supporting records, cung cấp chi tiết khi được yêu cầu, sửa lỗi. GIPS là bộ chuẩn riêng về presentation, không tự động bắt buộc mọi firm theo III(D); không claim compliance nếu chưa đáp ứng.|When communicating performance, make reasonable efforts toward fair, accurate and complete presentation. State period, currency, calculation basis, fees, benchmark and material assumptions; distinguish realized, hypothetical, backtested and model returns. Example: two portfolios start100 each with no flows, A ends120, B80. Advertising A's20% as the strategy result misleads; aggregate return=(120+80)/200−1=0%. This is not a complete GIPS composite calculation: composites require proper inclusion and weighting, treatment of flows and historical portfolios. Cherry-picking, survivorship, benchmark mismatch and wrong annualization can distort results. Gross10% and fee2% of pre-fee ending value yield net7.8%; state fee basis. Keep support, provide detail when requested and correct errors. GIPS is a separate presentation framework, not automatically required of all firms by III(D); do not claim compliance without meeting requirements."
    },
    {
      "title": "5.9 III(E) — Confidentiality, ngoại lệ và dữ liệu số|5.9 III(E) — Confidentiality, exceptions and digital data",
      "text": "Bảo mật áp dụng cho thông tin nhận được trong quan hệ chuyên môn với khách hiện tại, cũ và tiềm năng. Các ngoại lệ gồm thông tin về hoạt động bất hợp pháp của khách, luật yêu cầu công bố, hoặc khách cho phép. Luật áp dụng vẫn chi phối: nếu luật cấm tiết lộ ngay cả khi nghi illegal activity, tuân luật và hỏi counsel; không công bố công khai theo ý mình. Khi được yêu cầu hỗ trợ CFA Professional Conduct investigation, hợp tác theo quy định và giới hạn luật. Case: former client có kế hoạch chuyển tài sản, không được tiết lộ cho bạn bè để bán dịch vụ. Consent phải đúng scope; dùng need-to-know, encryption, access logs, kiểm tra người nhận, redaction và approved tools; không đưa dữ liệu định danh vào AI công cộng không được phép. Với vulnerable investor, cân nhắc trusted contact được khách chỉ định trước, không tự gọi bất kỳ người thân nào. Nếu gửi nhầm file, dừng lan truyền, báo compliance, xử lý theo luật và policy, ghi incident.|Confidentiality covers information from professional relationships with current, former and prospective clients. Exceptions concern client illegal activity, legally required disclosure or client authorization. Applicable law still governs: if it prohibits disclosure even for suspected illegal activity, comply and consult counsel rather than publish independently. Cooperate with CFA Professional Conduct investigations subject to governing law. Original case: do not share a former client's transfer plans with friends for sales leads. Consent is scoped; use need-to-know access, encryption, logs, recipient checks, redaction and approved tools. Do not upload identifiable data to unauthorized public AI. For vulnerable investors, consider a previously authorized trusted contact rather than any relative. If a file is misdirected, contain, notify compliance, follow law/policy and log the incident."
    },
    {
      "title": "5.10 Case tích hợp — Nền tảng khuyến nghị và phân bổ|5.10 Integrated case — Recommendation and allocation platform",
      "text": "Giả định platform có khách A cần tiền sau 6 tháng, B đầu tư 10 năm, C có mandate không mua cổ phiếu. Hệ thống nhận private earnings forecast trọng yếu từ issuer và đề xuất mua cho B; sales muốn gửi trước khách phí cao; marketing chỉ chọn portfolio B có lãi; nhân viên muốn đưa hồ sơ A lên AI không được phép. Phân tích từng hành vi: II(A) dừng recommendation dựa trên MNPI; III(C) suitability/mandate loại A hoặc C nếu sản phẩm không phù hợp; III(B) phân phối research và allocation công bằng; III(D) presentation đầy đủ; III(E) bảo mật; III(A) đặt lợi ích khách trước fee. Nếu thông tin đã công khai hợp lệ và B phù hợp, recommendation có thể được xem lại với reasonable basis. Không tự động chuyển sang mã thứ hai nếu không có căn cứ. Workflow kiểm soát: data provenance→MNPI gate→suitability→capacity/constraints→fair distribution→execution review→performance/reporting→audit. Mỗi gate có quyền dừng, không chỉ cảnh báo để đạt doanh thu.|Suppose a platform serves A needing cash in six months, B investing for ten years and C with a no-equity mandate. It receives a material private earnings forecast and recommends a purchase to B; sales seeks early access for high-fee clients; marketing selects only profitable B; an employee wants to upload A's records to unauthorized AI. Analyze separately: II(A) stop MNPI-based recommendations; III(C) exclude A or C when unsuitable or prohibited; III(B) distribute research and allocations fairly; III(D) present complete performance; III(E) protect confidentiality; III(A) prioritize client interests over fees. Once properly public and B is suitable, reconsider with adequate research. Do not switch to a second ticker without a basis. Controls: provenance→MNPI gate→suitability→capacity/constraints→fair distribution→execution review→reporting→audit. Each gate can stop action, not merely warn while revenue takes precedence."
    }
  ]
},eth2Practice={
  "mnpi": [
    {
      "id": "q2027-eth2-01",
      "standard": "II(A)",
      "question": "CFO xác nhận riêng hợp đồng chiếm70% doanh thu bị hủy, chưa công bố. Analyst nên làm gì?|CFO privately confirms cancellation of a contract representing70% of revenue. Not public. Appropriate action?",
      "options": [
        "Bán nhỏ trước|Sell a small amount",
        "Dừng giao dịch/khuyến nghị và báo compliance|Stop trading/recommendation and consult compliance",
        "Báo bạn bè mua put|Tell friends to buy puts"
      ],
      "correct": 1,
      "explanation": "Quy mô giao dịch không loại nghĩa vụ.|Trade size does not remove the duty."
    },
    {
      "id": "q2027-eth2-02",
      "standard": "II(A)",
      "question": "Webinar chỉ mời 20 analyst công bố forecast trọng yếu. Tin đã public chưa?|Invitation-only webinar for20 analysts reveals material forecasts. Is it public?",
      "options": [
        "Chưa, cần phổ biến rộng|Not yet; broad availability needed",
        "Có vì nhiều người nghe|Yes, multiple listeners",
        "Có nếu ghi âm|Yes if recorded"
      ],
      "correct": 0,
      "explanation": "Selective disclosure khác public.|Selective disclosure differs from public."
    },
    {
      "id": "q2027-eth2-03",
      "standard": "II(A)",
      "question": "Analyst suy luận từ giá công khai và dữ kiện riêng không trọng yếu, có log. Phương pháp?|Analyst infers conclusion from public prices and nonmaterial private facts, documented. Method?",
      "options": [
        "Insider trading necessarily",
        "Market manipulation necessarily",
        "Mosaic theory"
      ],
      "correct": 2,
      "explanation": "Mosaic cho phép tự suy luận từ nguồn phù hợp.|Mosaic permits inference from permissible inputs."
    },
    {
      "id": "q2027-eth2-04",
      "standard": "II(A)",
      "question": "Team M&A nhận MNPI hợp lệ theo NDA. Dùng để định giá deal trong phạm vi được phép?|M&A team receives MNPI legitimately under NDA. May it use it for authorized deal valuation?",
      "options": [
        "Có, đúng mục đích thỏa thuận|Yes, within agreed purpose",
        "Không, mọi use đều cấm|No, all use banned",
        "Có và được giao dịch cá nhân|Yes, including personal trades"
      ],
      "correct": 0,
      "explanation": "Due diligence được phép không mở quyền giao dịch ngoài phạm vi.|Authorized diligence does not permit outside trading."
    },
    {
      "id": "q2027-eth2-05",
      "standard": "II(A)",
      "question": "Thấy giá tăng sau tin đồn bí mật. Có thể bỏ restricted list ngay?|Price rises after a confidential rumor. Remove restrictions immediately?",
      "options": [
        "Có nếu giá tăng5%|Yes if price rises5%",
        "Có sau đúng1 giờ|Yes after exactly1 hour",
        "Không, kiểm public dissemination và clearance|No; verify dissemination and clearance"
      ],
      "correct": 2,
      "explanation": "Giá không chứng minh tin đã public.|Price does not establish public status."
    },
    {
      "id": "q2027-eth2-06",
      "standard": "II(B)",
      "question": "Manager công bố hợp đồng giả để kích thích mua mã đang nắm. Standard trực tiếp?|Manager publishes a fictitious contract to induce purchases of a holding. Direct standard?",
      "options": [
        "III(C) only",
        "II(B)",
        "VII(B)"
      ],
      "correct": 1,
      "explanation": "Thông tin sai nhằm đánh lừa thị trường.|False information intended to mislead the market."
    },
    {
      "id": "q2027-eth2-07",
      "standard": "II(B)",
      "question": "Quỹ bán tài sản đáp ứng redemption, giá giảm. Có tự động là manipulation?|Fund sells to meet redemptions; price falls. Automatically manipulation?",
      "options": [
        "Có vì giá giảm|Yes because price falls",
        "Có nếu quỹ lớn|Yes if fund is large",
        "Không, xem ý định và mục đích hợp lệ|No; examine intent and legitimate purpose"
      ],
      "correct": 2,
      "explanation": "Market impact không tự đồng nghĩa manipulation.|Market impact does not itself establish manipulation."
    },
    {
      "id": "q2027-eth2-08",
      "standard": "II(B)",
      "question": "Hệ thống phát alert giao dịch bất thường. Bước phù hợp?|Surveillance flags unusual trading. Appropriate response?",
      "options": [
        "Tự động kết tội|Automatically declare guilt",
        "Review bằng chứng, rationale, escalation|Review evidence, rationale and escalate",
        "Bỏ qua vì algorithm|Ignore because algorithm"
      ],
      "correct": 1,
      "explanation": "Alert là chỉ dấu cần review.|Alerts are indicators requiring review."
    },
    {
      "id": "q2027-eth2-09",
      "standard": "II(B)",
      "question": "Nhiều khách cùng phù hợp mã thanh khoản thấp. Cách xử lý?|Many clients are suitable for an illiquid security. Appropriate control?",
      "options": [
        "Đánh giá capacity và suitability, dùng policy công bằng|Assess capacity and suitability under fair policy",
        "Luân phiên mã không cần research|Rotate without research",
        "Bỏ giới hạn để tăng phí|Ignore limits to increase fees"
      ],
      "correct": 0,
      "explanation": "Không hy sinh suitability để giảm concentration.|Do not sacrifice suitability to reduce concentration."
    }
  ],
  "client-duties": [
    {
      "id": "q2027-eth2-10",
      "standard": "III(A)",
      "question": "Pension sponsor muốn manager chọn tài sản lợi cho sponsor nhưng hại beneficiaries. Ưu tiên ai?|Pension sponsor wants an investment benefiting sponsor but harming beneficiaries. Priority?",
      "options": [
        "Sponsor always",
        "Participants/beneficiaries",
        "Manager's bonus"
      ],
      "correct": 1,
      "explanation": "Xác định actual client và beneficiary.|Identify the actual client and beneficiaries."
    },
    {
      "id": "q2027-eth2-11",
      "standard": "III(A)",
      "question": "Broker phí cao hơn nhưng execution tốt hơn, lợi ích khách vượt chi phí. Điều đúng?|Higher commission broker provides better execution and client benefit exceeding costs. Correct?",
      "options": [
        "Luôn vi phạm vì phí cao|Always violates due to fee",
        "Luôn chọn nếu quen biết|Always choose if a friend",
        "Có thể phù hợp sau đánh giá|May be appropriate after review"
      ],
      "correct": 2,
      "explanation": "Best execution xét tổng giá trị.|Best execution considers overall value."
    },
    {
      "id": "q2027-eth2-12",
      "standard": "III(A)",
      "question": "Dùng commission khách trả vacation riêng. Hành vi?|Use client commissions to pay personal vacation. Conduct?",
      "options": [
        "Vi phạm loyalty|Violates loyalty",
        "Phù hợp nếu disclosure|Permitted if disclosed",
        "Phù hợp nếu lợi suất cao|Permitted if returns high"
      ],
      "correct": 0,
      "explanation": "Chi phí cá nhân không phục vụ khách.|Personal expense does not benefit clients."
    },
    {
      "id": "q2027-eth2-13",
      "standard": "III(A)",
      "question": "Khách chỉ định broker cụ thể. Manager nên?|Client directs a specific broker. Manager should?",
      "options": [
        "Bỏ mọi nghĩa vụ|Ignore all duties",
        "Tự chuyển cả khách khác sang broker|Move all other clients too",
        "Giải thích execution trade-off, ghi chỉ dẫn và lợi ích|Explain execution tradeoff and document instruction/benefit"
      ],
      "correct": 2,
      "explanation": "Directed brokerage không là giấy phép cho mọi tài khoản.|Directed brokerage does not authorize every account."
    },
    {
      "id": "q2027-eth2-14",
      "standard": "III(A)",
      "question": "Proxy vote có chi phí lớn hơn lợi ích khách. Điều nào đúng?|Proxy voting cost exceeds client benefit. Correct?",
      "options": [
        "Có thể không vote nếu đánh giá hợp lý và theo policy|May abstain after reasoned assessment under policy",
        "Luôn vote mọi proxy|Always vote every proxy",
        "Vote theo lợi ích firm|Vote for firm interest"
      ],
      "correct": 0,
      "explanation": "Đánh giá economic value cho khách.|Assess economic value to clients."
    },
    {
      "id": "q2027-eth2-15",
      "standard": "III(B)",
      "question": "Research thay đổi Sell, khách VIP được báo trước để bán. Kết luận?|Research changes to Sell; VIPs told first to sell. Conclusion?",
      "options": [
        "Được nếu trả phí cao|Permitted with high fees",
        "Vi phạm fair dealing|Violates fair dealing",
        "Được nếu công bố tier|Permitted if tier disclosed"
      ],
      "correct": 1,
      "explanation": "Tier không cho phép ưu tiên bất công.|Tiers do not permit unfair priority."
    },
    {
      "id": "q2027-eth2-16",
      "standard": "III(B)",
      "question": "Premium tier thêm meeting sau khi research phát công bằng. Hành vi?|Premium tier adds meetings after fair research dissemination. Conduct?",
      "options": [
        "Có thể phù hợp|May be appropriate",
        "Luôn vi phạm|Always violates",
        "Phải cho VIP nhận trước|Must send to VIP first"
      ],
      "correct": 0,
      "explanation": "Fair không đồng nghĩa dịch vụ giống nhau.|Fair does not mean identical services."
    },
    {
      "id": "q2027-eth2-17",
      "standard": "III(B)",
      "question": "IPO600 shares; requests500,300,200; pro rata, lô10. Allocation?|IPO600 shares; requests500,300,200; pro rata, lot10. Allocation?",
      "options": [
        "200, 200, 200",
        "300, 180, 120",
        "500, 100, 0"
      ],
      "correct": 1,
      "explanation": "600/1000=0,6; nhân từng request.|600/1000=0.6; multiply each request."
    },
    {
      "id": "q2027-eth2-18",
      "standard": "III(B)",
      "question": "Family account được quản lý như client bình thường. Có tự động loại khỏi IPO thiếu cung?|Family account managed like ordinary firm clients. Automatically exclude from oversubscribed IPO?",
      "options": [
        "Có, mọi family account đều loại|Yes, all family accounts excluded",
        "Luôn ưu tiên|Always prioritize",
        "Không, đối xử theo policy như client thật|No; apply client policy fairly"
      ],
      "correct": 2,
      "explanation": "Phân biệt personal allocation và genuine client account.|Distinguish personal allocation from genuine client account."
    },
    {
      "id": "q2027-eth2-19",
      "standard": "III(B)",
      "question": "Sau khi block order khớp, manager chọn giá tốt cho account ưu ái. Hành vi?|After block fill, manager assigns best prices to favored account. Conduct?",
      "options": [
        "Phù hợp nếu account lớn|Permitted for large account",
        "Cherry-picking, vi phạm fair dealing|Cherry-picking, violates fair dealing",
        "Phù hợp nếu cuối kỳ|Permitted at period end"
      ],
      "correct": 1,
      "explanation": "Allocation không được chọn sau khi biết kết quả để thiên vị.|Do not allocate after outcomes to favor accounts."
    },
    {
      "id": "q2027-eth2-20",
      "standard": "III(C)",
      "question": "Khách chịu rủi ro cao nhưng cần học phí 6 tháng. Chọn gì?|Client willing to take high risk but needs tuition in six months. Appropriate?",
      "options": [
        "Đầu tư toàn bộ vào quỹ khóa3 năm|Invest all in three-year lockup",
        "Chỉ xét willingness|Consider willingness only",
        "Bảo vệ nghĩa vụ ngắn hạn, đánh giá phần còn lại|Protect near-term obligation; assess remaining assets"
      ],
      "correct": 2,
      "explanation": "Ability/liquidity cũng quan trọng.|Ability and liquidity matter."
    },
    {
      "id": "q2027-eth2-21",
      "standard": "III(C)",
      "question": "Tài sản volatility cao có luôn unsuitable?|Is a high-volatility asset always unsuitable?",
      "options": [
        "Không, xem portfolio và mục tiêu|No; assess portfolio and goals",
        "Có, mọi trường hợp|Yes, always",
        "Không cần xét khách|No need for client assessment"
      ],
      "correct": 0,
      "explanation": "Risk của tài sản riêng khác portfolio fit.|Standalone risk differs from portfolio fit."
    },
    {
      "id": "q2027-eth2-22",
      "standard": "III(C)",
      "question": "Khách yêu cầu giao dịch trái IPS, ảnh hưởng trọng yếu. Hành động đầu?|Client requests a materially unsuitable trade outside IPS. First action?",
      "options": [
        "Thực hiện ngay|Execute immediately",
        "Sửa IPS chỉ để hợp thức hóa|Alter IPS merely to legitimize it",
        "Dừng, giải thích mismatch và xem lại IPS phù hợp|Pause, explain mismatch and appropriately revisit IPS"
      ],
      "correct": 2,
      "explanation": "Unsolicited không miễn suitability.|Unsolicited requests do not waive suitability."
    },
    {
      "id": "q2027-eth2-23",
      "standard": "III(C)",
      "question": "Manager quỹ large-cap dividend không tư vấn người mua riêng. Trách nhiệm chính?|Large-cap dividend fund manager has no advisory relationship with purchasers. Main duty?",
      "options": [
        "Đầu tư theo mandate quỹ|Invest according to fund mandate",
        "Đánh giá mọi người mua fund riêng|Assess every purchaser individually",
        "Tự đổi mandate khi có cơ hội|Change mandate freely"
      ],
      "correct": 0,
      "explanation": "Adviser cá nhân chịu suitability của khách tư vấn.|Individual adviser assesses advisory-client suitability."
    },
    {
      "id": "q2027-eth2-24",
      "standard": "III(C)",
      "question": "Khách mất việc, IPS cũ không còn phù hợp. Nên?|Client loses job and old IPS no longer fits. What should adviser do?",
      "options": [
        "Đợi kỳ review bất kể thay đổi|Wait for scheduled review regardless",
        "Cập nhật circumstances và objectives|Update circumstances and objectives",
        "Tăng rủi ro để bù lương|Raise risk to replace salary"
      ],
      "correct": 1,
      "explanation": "Material life change cần review.|Material life changes warrant review."
    },
    {
      "id": "q2027-eth2-25",
      "standard": "III(D)",
      "question": "Hai account vốn100 mỗi bên, cuối120 và80, không flows. Aggregate return?|Two accounts start100 each, end120 and80, no flows. Aggregate return?",
      "options": [
        "0%",
        "20%",
        "−20%"
      ],
      "correct": 0,
      "explanation": "200/200−1=0%; không chọn account thắng.|200/200−1=0%; do not select only winner."
    },
    {
      "id": "q2027-eth2-26",
      "standard": "III(D)",
      "question": "Backtest được mô tả như realized performance. Hành động sửa?|Backtest described as realized performance. Corrective action?",
      "options": [
        "Chỉ đổi font|Change font only",
        "Xóa period thua lỗ|Remove losing periods",
        "Ghi rõ hypothetical và assumptions, sửa report|Label hypothetical and assumptions; correct report"
      ],
      "correct": 2,
      "explanation": "Phân biệt loại performance.|Distinguish performance types."
    },
    {
      "id": "q2027-eth2-27",
      "standard": "III(D)",
      "question": "III(D) có bắt buộc mọi firm claim GIPS compliance không?|Does III(D) require every firm to claim GIPS compliance?",
      "options": [
        "Có, mọi firm|Yes, all firms",
        "Không, GIPS là bộ chuẩn riêng|No; GIPS is a separate framework",
        "Có nếu quỹ có lãi|Yes if profitable"
      ],
      "correct": 1,
      "explanation": "III(D) yêu cầu presentation phù hợp, không tự áp GIPS claim.|III(D) governs presentation, not automatic GIPS claims."
    },
    {
      "id": "q2027-eth2-28",
      "standard": "III(E)",
      "question": "Former client đã rời firm. Có được chia sẻ hồ sơ cho sales bên ngoài?|Former client left the firm. May records be shared with external sales?",
      "options": [
        "Có vì không còn khách|Yes, no longer client",
        "Có nếu không thu phí|Yes if no fee",
        "Không nếu không có ngoại lệ hợp lệ|No, absent a valid exception"
      ],
      "correct": 2,
      "explanation": "Nghĩa vụ bảo mật tiếp tục.|Confidentiality continues."
    },
    {
      "id": "q2027-eth2-29",
      "standard": "III(E)",
      "question": "Nghi client illegal activity nhưng luật cấm disclosure. Hành động?|Suspect client illegal activity but law prohibits disclosure. Action?",
      "options": [
        "Đăng hồ sơ công khai|Publish records",
        "Tuân luật, hỏi counsel/compliance|Follow law and consult counsel/compliance",
        "Gửi cho bạn bè|Send to friends"
      ],
      "correct": 1,
      "explanation": "Ngoại lệ CFA không lấn luật áp dụng.|CFA exceptions do not override governing law."
    },
    {
      "id": "q2027-eth2-30",
      "standard": "III(E)",
      "question": "Adviser muốn dùng public AI không được phép để phân tích hồ sơ định danh. Hành động?|Adviser wants unauthorized public AI to analyze identifiable client records. Action?",
      "options": [
        "Không upload; dùng approved workflow và quyền phù hợp|Do not upload; use approved authorized workflow",
        "Upload vì tiện|Upload for convenience",
        "Upload nếu model miễn phí|Upload if model free"
      ],
      "correct": 0,
      "explanation": "Confidentiality cần kiểm soát công cụ và quyền.|Confidentiality requires tool and access controls."
    }
  ]
};
  for(const u of Object.keys(eth2Sections)){const c=chapters.ethics[u];c.sections.push(...eth2Sections[u]);c.practice=[...(c.practice||[]),...eth2Practice[u]];c.refs=[...new Set([...(c.refs||[]),'eth2027',...["ethIIA","ethIIB","ethIIIA","ethIIIB","ethIIIC","ethIIID","ethIIIE"].filter(k=>u==='mnpi'?/^ethII[AB]$/.test(k):/^ethIII[ABCDE]$/.test(k))])];}

  // Batch 8: employer duties and investment analysis.
  Object.assign(sources,{
  "ethIVA": [
    "CFA Institute · Standard IV(A)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-a"
  ],
  "ethIVB": [
    "CFA Institute · Standard IV(B)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-b"
  ],
  "ethIVC": [
    "CFA Institute · Standard IV(C)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-c"
  ],
  "ethVA": [
    "CFA Institute · Standard V(A)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-a"
  ],
  "ethVB": [
    "CFA Institute · Standard V(B)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-b"
  ],
  "ethVC": [
    "CFA Institute · Standard V(C)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-c"
  ]
});
  const eth3Sections={
  "conflicts": [
    {
      "title": "IV(A) — Employer loyalty và giới hạn|IV(A) — Employer loyalty and its boundaries",
      "text": "Employer loyalty áp dụng trong công việc: dùng thời gian, kỹ năng và tài sản theo nhiệm vụ, không chuyển cơ hội kinh doanh của công ty sang cá nhân. Không có nghĩa phải hy sinh gia đình hay làm theo chỉ đạo trái luật. Nếu lợi ích khách và firm xung đột trong nghiệp vụ đầu tư, lợi ích khách được ưu tiên. Case: nhân viên dành giờ làm để bí mật phân tích cho quỹ riêng có thể vi phạm dù chưa có doanh thu. Kiểm hợp đồng, phạm vi công việc, policy, Standard I(A) và III(A).|Employer loyalty concerns employment-related conduct: devote agreed work resources to assigned duties rather than diverting firm opportunities. It does not require sacrificing family responsibilities or obeying unlawful instructions. In investment practice, client interests come ahead of firm interests. Case: an employee secretly researches for a personal fund during paid work hours even before earning revenue. Check employment terms, scope, policy, Standards I(A) and III(A)."
    },
    {
      "title": "IV(A) — Independent practice và rời công ty|IV(A) — Independent practice and departure",
      "text": "Independent practice cạnh tranh với firm cần thông báo bản chất, thời gian, thù lao và nhận consent của employer trước khi cung cấp dịch vụ. Có thể thuê văn phòng, lập công ty mới hoặc chuẩn bị tài chính trước khi nghỉ nếu không hại employer. Client solicitation cho firm mới trước ngày rời đi không được phép; sau thông báo nghỉ có thể thông tin việc chuyển công tác mà không lôi kéo. Sau khi nghỉ, dùng public contacts nếu không bị thỏa thuận cấm; không lấy database, file hoặc danh sách khách khi chưa có written permission. General skills và kinh nghiệm khác với firm property.|Before providing competing independent practice, explain scope, timing and remuneration and obtain employer consent. Leasing an office or organizing a future company before leaving can be permissible if loyalty is preserved. Do not solicit clients for the new firm while employed; after giving notice, factual departure announcements without solicitation can be permissible. After departure, public contacts may be used absent a restrictive agreement; do not remove client databases or files without written permission. General skills differ from firm property."
    },
    {
      "title": "IV(A) — Social media, firm property và escalation|IV(A) — Social media, firm property and escalation",
      "text": "Social media account có thể thuộc firm, cá nhân hoặc dùng hỗn hợp; xác định quyền sở hữu và quy định khi nghỉ việc. Không sao chép CRM về máy riêng để giữ mạng lưới. Whistleblowing vì bảo vệ khách hoặc thị trường có thể phù hợp dù firm chịu bất lợi; phân biệt với trả đũa hay kiếm lợi. Dùng kênh báo cáo hợp pháp, bảo vệ dữ liệu, không tự ý đăng hồ sơ khách lên mạng. Tình huống: manager yêu cầu sửa giá NAV để đạt bonus; từ chối, lưu dấu vết qua kênh được phép và escalate.|A social media account may be firm-owned, personal or mixed; identify ownership and departure rules. Do not export the CRM for personal networking. Whistleblowing aimed at protecting clients or market integrity may be appropriate despite harm to the firm; distinguish it from retaliation or personal gain. Use lawful reporting channels and protect records. Case: a manager requests an artificial NAV to reach a bonus threshold; refuse, preserve evidence appropriately and escalate."
    },
    {
      "title": "IV(B) — Additional compensation và written consent|IV(B) — Additional compensation and written consent",
      "text": "Additional compensation có thể là tiền, chuyến du lịch, quyền mua, dịch vụ miễn phí hoặc benefit gián tiếp. Nếu khoản đó cạnh tranh hoặc có thể tạo conflict với employer, phải có written consent từ mọi bên liên quan trước khi nhận. Email lưu được có thể đáp ứng dạng văn bản. Ví dụ khách đề nghị trả thêm 2% lợi nhuận vượt benchmark: phải trình điều khoản, giá trị, thời gian và điều kiện cho employer; không bắt đầu nhận rồi xin duyệt sau. Consent không hợp thức hóa quà làm mất independence theo I(B).|Additional compensation may be cash, travel, options, free services or an indirect benefit. A benefit that competes with or could create an employer conflict requires documented agreement from every involved party before acceptance. A retrievable email can qualify. Example: a client offers 2% of profits above a benchmark; specify terms, approximate value, duration and triggers before acceptance. Consent does not cure a benefit that compromises independence under I(B)."
    },
    {
      "title": "IV(B) — Phân biệt quà khách, issuer và referral|IV(B) — Client gifts, issuer gifts and referrals",
      "text": "Một khách thưởng bất ngờ sau kỳ đầu tư và không có thỏa thuận trước: xem I(B), policy, disclosure với employer và khả năng ảnh hưởng tương lai; nếu có conflict thuộc IV(B), cần consent trước khi nhận. Bonus do issuer gắn với Buy rating đe dọa tính khách quan và không thể chỉ dựa vào consent. Referral fee liên quan VI(C) đòi công bố phù hợp; nếu đồng thời là additional compensation xung đột employer thì áp dụng cả IV(B). Đề thi thường phân biệt disclosure, prior approval và cấm hành vi.|An unexpected client gift after a completed period with no prior arrangement calls for I(B), firm policy, employer disclosure and an assessment of future influence; if IV(B) applies, obtain consent before accepting. An issuer bonus conditional on a Buy rating threatens objectivity; approval alone cannot cure it. Referral fees implicate VI(C); conflicting additional compensation can trigger IV(B) too. Exam questions often distinguish disclosure, advance permission and prohibited conduct."
    },
    {
      "title": "IV(C) — Supervisory responsibility và compliance design|IV(C) — Supervisory responsibility and compliance design",
      "text": "Supervisory responsibility đi theo quyền giám sát, kể cả nhân viên không có CFA. Reasonable efforts không phải bảo đảm không có bất kỳ vi phạm nào. Thiết kế risk-based controls: quy định pre-trade, phê duyệt research, hạn chế truy cập, kiểm tra exception, training và audit. Phân công kiểm tra không xóa trách nhiệm: hướng dẫn người được giao và kiểm hiệu lực. Nếu hệ thống không đủ, báo lãnh đạo và đề xuất sửa; nếu rõ ràng không thể giám sát hợp lý, nên từ chối nhận trách nhiệm cho đến khi có quy trình thích hợp.|Supervisory responsibility follows authority, including over staff who are not CFA members. Reasonable efforts are not a guarantee of zero misconduct. Build risk-based controls: trade rules, research approval, access restrictions, exception checks, training and audits. Delegation does not erase accountability; instruct delegates and assess control effectiveness. Raise inadequate systems with senior management and propose corrections; decline supervisory responsibility when adequate supervision is clearly impossible until procedures improve."
    },
    {
      "title": "IV(C) — Xử lý red flags và phân quyền|IV(C) — Red flags and delegation",
      "text": "Red flags như override liên tục, tài khoản được lợi bất thường hoặc research đăng ngoài quy trình là lý do để điều tra, không phải bằng chứng kết tội ngay. Case: ba lần allocation sửa sau khi giá chạy; supervisor không thể chỉ hỏi trader rồi tin lời giải thích. Hạn chế khả năng tái diễn trong khi điều tra, giữ log, xác định phạm vi ảnh hưởng, báo cấp phù hợp và sửa control. Incentive alignment đánh giá cả cách đạt kết quả, không chỉ P&L. Nếu đã có control hợp lý và phản ứng phù hợp, việc cấp dưới lén vi phạm không tự động chứng minh supervisor vi phạm.|Red flags such as repeated overrides, unusually favored accounts or unauthorized publications warrant inquiry, not automatic conclusions. Case: three allocations are edited after prices move; a supervisor cannot merely accept a trader's reassurance. Restrict recurrence during investigation, preserve logs, assess impact, escalate and repair controls. Incentive alignment rewards how results are achieved, not only P&L. A concealed violation does not by itself prove supervisory failure if reasonable controls and response were in place."
    }
  ],
  "research-basis": [
    {
      "title": "V(A) — Diligence, reasonable basis và outcome bias|V(A) — Diligence, reasonable basis and outcome bias",
      "text": "Diligence là mức nỗ lực phù hợp; reasonable basis là chất lượng cơ sở cho quyết định tại thời điểm ra quyết định. Phạm vi phụ thuộc sản phẩm, vai trò, chiến lược và nguồn lực; thiếu thời gian không phải lý do đưa kết luận không đủ bằng chứng. Outcome bias là đánh giá quá trình bằng kết quả đã biết: cổ phiếu tăng không chữa nghiên cứu yếu, lỗ không chứng minh nghiên cứu sai. Quy trình: xác định câu hỏi, lấy dữ liệu, kiểm tra nguồn, mô hình, phản biện, cập nhật và ghi lại cơ sở. Khi thiếu evidence quan trọng, thu hẹp kết luận hoặc hoãn hành động.|Diligence describes appropriate effort; a reasonable basis describes the quality of support at decision time. Scope depends on product, role, strategy and resources; deadlines do not justify unsupported conclusions. Outcome bias judges process by hindsight: gains do not cure weak research, losses do not prove a breach. Define the question, gather data, verify sources, model, challenge, update and document. Narrow or postpone action when key evidence is missing."
    },
    {
      "title": "V(A) — Third-party research và external manager due diligence|V(A) — Third-party research and external manager due diligence",
      "text": "Third-party research không cần tự làm lại toàn bộ nhưng phải đánh giá phương pháp thu thập, độ cập nhật, tính khách quan, xung đột, lịch sử sai số và phù hợp với nhiệm vụ. Nếu dựa vào bộ phận thẩm định có năng lực của firm, không cần lặp vô ích nhưng phải xử lý dấu hiệu đáng ngờ. External manager due diligence xem team, strategy, compliance, internal controls, performance quality, fees, liquidity và mandate adherence. Case: quỹ từng có Sharpe cao nhưng toàn bộ team đổi; không tiếp tục dựa vào hồ sơ cũ như không có gì thay đổi.|Third-party research need not be reproduced completely, but assess collection methods, currency, objectivity, conflicts, error history and relevance. A competent internal review may be relied on without pointless duplication, while red flags require attention. External manager due diligence covers team, strategy, compliance, internal controls, performance quality, fees, liquidity and mandate adherence. Case: a high-Sharpe fund replaces its entire investment team; reassess instead of treating the old record as unchanged."
    },
    {
      "title": "V(A) — Model validation, sensitivity analysis và AI|V(A) — Model validation, sensitivity analysis and AI",
      "text": "Model validation kiểm data lineage, đơn vị, công thức, logic kinh tế, giới hạn, dữ liệu ngoài mẫu và tình huống bất lợi. Sensitivity analysis thay input để đo ảnh hưởng; scenario analysis thay nhóm input nhất quán. Case perpetuity đơn giản: FCF năm tới 10, WACC 10%, g 2%, EV=125; nếu WACC 12%, EV=100, giảm 20%; đòi WACC lớn hơn g. Không dùng kết quả như chắc chắn. AI-generated research phải kiểm nguồn, timestamp, phép tính, giả định và confidential data; trách nhiệm thuộc analyst. Backtest phải xét look-ahead bias, phí và khả năng triển khai.|Model validation checks data lineage, units, formulas, economic logic, limitations, out-of-sample behavior and adverse conditions. Sensitivity analysis varies inputs; scenario analysis changes a coherent group of inputs. Simplified perpetuity: next-year FCF 10, WACC 10%, growth 2%, EV 125; WACC 12% gives EV 100, a 20% decline; WACC must exceed growth. Do not present estimates as certainty. AI-generated research requires source, timestamp, calculation, assumption and confidentiality checks; the analyst remains responsible. Backtests need look-ahead, cost and implementability checks."
    },
    {
      "title": "V(A) — Group research và dissent|V(A) — Group research and dissent",
      "text": "Group research có thể ra kết luận khác quan điểm của thành viên. Nếu kết luận chung độc lập, khách quan và có reasonable basis, không bắt buộc rút tên chỉ vì khác opinion. Nếu majority bỏ data bất lợi để đạt rating do sales yêu cầu, phải phản đối và dissociate phù hợp. Ghi rõ dissent, cơ sở, review và quyết định; không nhầm consensus với bằng chứng. Case: analyst dùng growth 4%, committee chọn 3% có cơ sở do capacity; khác nhau hợp lý, không tự động vi phạm.|Group research may reach a conclusion different from one member's view. If the collective conclusion is independent, objective and adequately supported, disagreement alone does not require removing one's name. If a majority suppresses adverse data to reach a sales-driven rating, object and dissociate appropriately. Document dissent, rationale, review and decision; consensus is not evidence. Case: analyst uses 4% growth while the committee supports 3% due to capacity constraints; reasonable disagreement is not automatically a violation."
    },
    {
      "title": "V(B) — Scope of services, fee disclosure và process|V(B) — Scope of services, fee disclosure and process",
      "text": "Scope of services giải thích client nhận gì: tư vấn, discretionary management hay execution; giới hạn quyền và trách nhiệm. Fee disclosure gồm loại chi phí liên quan dịch vụ và thông tin đủ hiểu cách tính, kể cả chi phí chưa biết chính xác thì giải thích estimate hoặc cơ chế. Ví dụ account 200.000 USD, management fee 0,8% và phí giao dịch giả định 0,2% cùng base: 1.600+400=2.000 USD/năm; không nói all-in nếu còn custody hoặc fund expense. Nêu investment process, selection và construction; cập nhật kịp thời khi thay đổi trọng yếu. Điều chỉnh độ chi tiết theo người đọc, không giấu cost.|Scope of services explains advice, discretionary management or execution and the boundaries of authority. Fee disclosure explains relevant charges and how they are determined; estimate or describe mechanics where exact costs are unknown. On a USD 200,000 account, assuming a common base, a 0.8% management fee plus 0.2% trading costs equals USD 1,600 + 400 = 2,000 per year; do not label this all-in if custody or fund expenses remain. Describe investment process, selection and construction; promptly communicate material changes. Tailor detail, not transparency."
    },
    {
      "title": "V(B) — Risk disclosure, limitations và material changes|V(B) — Risk disclosure, limitations and material changes",
      "text": "Risk disclosure không chỉ nói đầu tư có thể lỗ. Nêu leverage, liquidity, capacity, counterparty, concentration và hạn chế model nếu quan trọng với chiến lược. Case: quỹ 100 vốn tự có vay 100 mua tài sản 200; tài sản giảm 10%, equity còn 80 trước lãi/phí, tức giảm 20%. Nếu chuyển từ long-only sang leveraged strategy, cần thông báo thay đổi trọng yếu kịp thời; có thể cần rà suitability. Rủi ro thật sự không thể biết lúc disclosure không tự chứng minh vi phạm V(B); thiếu thẩm định có thể thuộc V(A).|Risk disclosure must go beyond generic loss warnings. Explain material leverage, liquidity, capacity, counterparty, concentration and model limitations. Case: a fund with 100 equity borrows 100 to own 200 assets; a 10% asset decline leaves equity at 80 before interest and fees, a 20% decline. Moving from long-only to leveraged strategy warrants prompt communication of material changes and possibly a suitability review. A risk genuinely unknown at disclosure does not automatically establish a V(B) breach; inadequate research may implicate V(A)."
    },
    {
      "title": "V(B) — Fact versus opinion, forecast và report scope|V(B) — Fact versus opinion, forecast and report scope",
      "text": "Fact versus opinion: doanh thu đã báo cáo 100 là dữ kiện có nguồn, forecast 115 là ước tính dựa trên giả định; mức tăng kỳ vọng 15% không phải fact về tương lai. Price target cần nêu horizon và drivers, không đảm bảo. Nếu báo cáo chỉ cập nhật tác động của một nhà máy, ghi rõ report scope thay vì ngụ ý đánh giá toàn diện. Trình bày yếu tố quan trọng để người đọc tự phản biện; sửa sai và thông báo thay đổi đáng kể, phân biệt research recommendation với lời khuyên cá nhân theo III(C).|Fact versus opinion: reported revenue of 100 is sourced evidence, forecast revenue of 115 is an assumption-dependent estimate; expected 15% growth is not a future fact. A price target needs a horizon and drivers, not guarantees. If a note only updates one factory, state report scope rather than implying comprehensive coverage. Include key factors so readers can challenge reasoning; correct errors and communicate significant changes. Distinguish general research from personalized advice under III(C)."
    },
    {
      "title": "V(C) — Audit trail, digital records và retention period|V(C) — Audit trail, digital records and retention period",
      "text": "Audit trail nối nguồn dữ liệu, model version, giả định, review, quyết định, order và thông tin khách nhận. Record retention áp dụng cả email, chat, social posts và file phân tích, không chỉ báo cáo PDF. Tuân quy định và firm policy hợp lệ; nếu cả hai không hướng dẫn, CFA Institute khuyến nghị tối thiểu 7 năm, không phải luật chung bắt buộc 7 năm. Chọn approved channels, lưu timestamp, quyền truy cập, version và backup; không xóa bằng chứng theo yêu cầu sales. Bảo vệ dữ liệu khi lưu theo III(E).|An audit trail connects source data, model versions, assumptions, reviews, decisions, orders and client communications. Record retention covers email, chat, social posts and analytical files, not just PDF reports. Follow applicable rules and firm policy; without either, CFA Institute recommends at least seven years, not a universal statutory rule. Use approved channels, timestamps, access controls, versions and backups; do not delete evidence at sales' request. Protect retained information under III(E)."
    },
    {
      "title": "V(C) — Reconstruct records và tích hợp IV–V|V(C) — Reconstructing records and integrating IV–V",
      "text": "Firm records thường là tài sản công ty, không phải của analyst vì họ tạo ra. Khi chuyển việc không mang bản sao nếu chưa được phép; để dùng lại kết luận phải có tài liệu hỗ trợ hợp lệ, nếu không thì reconstruct records từ nguồn được phép tại firm mới. Case: analyst chuyển công ty, dùng lại model từ trí nhớ, xây dữ liệu public mới và lưu nguồn; cần xét hợp đồng/IP và chất lượng cơ sở. Chuỗi kiểm tra: IV(A) quyền sử dụng, IV(C) giám sát, V(A) cơ sở, V(B) giao tiếp, V(C) lưu chứng cứ. Không một bước nào thay thế bước khác.|Firm records ordinarily belong to the firm rather than the analyst who produced them. Do not transfer copies without permission; reuse a conclusion only with appropriate supporting records, otherwise reconstruct records from authorized sources at the new firm. Case: an analyst changes firms and rebuilds a model from general knowledge with new public data and documented sources; assess contractual/IP constraints and research quality. Check IV(A) use rights, IV(C) supervision, V(A) basis, V(B) communication and V(C) evidence. No step substitutes for another."
    }
  ]
};
  const eth3Practice=[
  {
    "id": "q2027-eth3-01",
    "standard": "IV(A)",
    "question": "Analyst thuê văn phòng trước khi nghỉ, không dùng giờ làm hoặc tài sản firm. Hành vi?|Analyst rents office before departure without using firm time or assets. Conduct?",
    "options": [
      "Có thể phù hợp|May be permissible",
      "Luôn vi phạm|Always violates",
      "Chỉ được sau khi có CFA|Only after CFA charter"
    ],
    "correct": 0,
    "explanation": "Chuẩn bị không đồng nghĩa cạnh tranh gây hại.|Preparation is not necessarily harmful competition."
  },
  {
    "id": "q2027-eth3-02",
    "standard": "IV(A)",
    "question": "Nhân viên mời khách ký hợp đồng firm mới trước ngày rời đi. Đánh giá?|Employee invites clients to sign with new firm before leaving. Assessment?",
    "options": [
      "Được nếu chưa thu phí|Allowed if unpaid",
      "Vi phạm loyalty|Breaches loyalty",
      "Được nếu ngoài giờ|Allowed after hours"
    ],
    "correct": 1,
    "explanation": "Không lôi kéo khách khi còn làm việc.|No solicitation during employment."
  },
  {
    "id": "q2027-eth3-03",
    "standard": "IV(A)",
    "question": "Analyst muốn lấy model file của firm cũ. Cần gì?|Analyst wants former firm's model files. What is needed?",
    "options": [
      "Tự ký vì tự viết|Self-approval as author",
      "Chỉ đổi tên file|Rename files only",
      "Quyền bằng văn bản từ firm cũ|Written permission from former firm"
    ],
    "correct": 2,
    "explanation": "Tạo file không tự trao quyền sở hữu.|Authorship does not confer ownership."
  },
  {
    "id": "q2027-eth3-04",
    "standard": "IV(A)",
    "question": "Firm yêu cầu cố ý báo NAV sai. Hành động?|Firm demands intentionally false NAV. Action?",
    "options": [
      "Từ chối và escalate qua kênh phù hợp|Refuse and escalate appropriately",
      "Làm vì loyalty|Obey due to loyalty",
      "Đăng hồ sơ khách công khai|Publish client files"
    ],
    "correct": 0,
    "explanation": "Loyalty không lấn luật, đạo đức và quyền lợi khách.|Loyalty does not override law, ethics or clients."
  },
  {
    "id": "q2027-eth3-05",
    "standard": "IV(A)",
    "question": "Analyst muốn nhận việc tư vấn cạnh tranh có phí ngoài giờ. Cần gì trước khi làm?|Analyst seeks paid competing consulting after hours. Before work?",
    "options": [
      "Chỉ báo sau khi làm|Notify after work",
      "Thông báo điều khoản, nhận consent employer|Disclose terms and obtain employer consent",
      "Không cần vì ngoài giờ|None because after hours"
    ],
    "correct": 1,
    "explanation": "Ngoài giờ không tự loại conflict.|After-hours work does not eliminate conflict."
  },
  {
    "id": "q2027-eth3-06",
    "standard": "IV(B)",
    "question": "Khách hứa thưởng kỳ nghỉ nếu portfolio đạt mục tiêu; có conflict. Trước khi nhận?|Client offers vacation for hitting target; conflict exists. Before acceptance?",
    "options": [
      "Chỉ nói với đồng nghiệp|Tell colleague",
      "Nhận rồi khai sau|Accept then disclose",
      "Written consent mọi bên liên quan|Written consent from all involved parties"
    ],
    "correct": 2,
    "explanation": "Benefit phi tiền cũng thuộc IV(B).|Noncash benefits can trigger IV(B)."
  },
  {
    "id": "q2027-eth3-07",
    "standard": "IV(B)",
    "question": "Employer đồng ý miệng về bonus ngoài. Đủ chưa?|Employer orally approves outside bonus. Sufficient?",
    "options": [
      "Chưa, cần chấp thuận có thể lưu bằng văn bản|No; documented consent required",
      "Đủ nếu bonus nhỏ|Yes if small",
      "Đủ nếu client giàu|Yes if client wealthy"
    ],
    "correct": 0,
    "explanation": "IV(B) yêu cầu written consent.|IV(B) requires written consent."
  },
  {
    "id": "q2027-eth3-08",
    "standard": "IV(B)",
    "question": "Issuer trả bonus khi analyst ra Buy; employer đồng ý. Hành động?|Issuer pays bonus conditional on Buy; employer agrees. Action?",
    "options": [
      "Nhận vì employer đồng ý|Accept due to employer consent",
      "Từ chối arrangement làm lệch judgment|Reject arrangement compromising judgment",
      "Nhận nếu chia cho team|Accept if shared"
    ],
    "correct": 1,
    "explanation": "I(B) không được chữa bằng consent.|Consent does not cure I(B)."
  },
  {
    "id": "q2027-eth3-09",
    "standard": "IV(B)",
    "question": "Bonus khách đã đồng ý trước nhưng chưa xin employer; chưa nhận tiền. Bước tiếp theo?|Client bonus agreed in principle but employer not consulted; unpaid. Next step?",
    "options": [
      "Đợi nhận mới báo|Wait until paid",
      "Chỉ ghi trong note cá nhân|Record personal note only",
      "Xin consent đầy đủ trước khi nhận|Obtain required consent before acceptance"
    ],
    "correct": 2,
    "explanation": "Xử lý trước khi nhận benefit.|Address before accepting benefit."
  },
  {
    "id": "q2027-eth3-10",
    "standard": "IV(B)",
    "question": "Referral fee cạnh tranh lợi ích employer. Tiêu chuẩn nào cần xét?|Referral fee conflicts with employer interests. Which duties?",
    "options": [
      "Cả IV(B) và VI(C)|Both IV(B) and VI(C)",
      "Chỉ V(C)|Only V(C)",
      "Chỉ III(D)|Only III(D)"
    ],
    "correct": 0,
    "explanation": "Một arrangement có thể kích hoạt nhiều chuẩn.|One arrangement can trigger multiple standards."
  },
  {
    "id": "q2027-eth3-11",
    "standard": "IV(C)",
    "question": "Supervisor giám sát intern không có CFA. Có trách nhiệm không?|Supervisor oversees intern without CFA. Responsibility?",
    "options": [
      "Không vì intern|No, intern",
      "Có, theo quyền giám sát|Yes, based on authority",
      "Không vì chưa thi|No, not candidate"
    ],
    "correct": 1,
    "explanation": "Phạm vi không giới hạn CFA holders.|Scope is not limited to charterholders."
  },
  {
    "id": "q2027-eth3-12",
    "standard": "IV(C)",
    "question": "Supervisor giao kiểm trade cho cấp dưới. Có hết trách nhiệm không?|Supervisor delegates trade checks. Accountability gone?",
    "options": [
      "Có khi giao bằng email|Yes if delegated by email",
      "Có nếu người kia giỏi|Yes if delegate skilled",
      "Không, phải hướng dẫn và giám sát hiệu lực|No; instruct and monitor effectiveness"
    ],
    "correct": 2,
    "explanation": "Delegation không xóa duty.|Delegation does not erase duty."
  },
  {
    "id": "q2027-eth3-13",
    "standard": "IV(C)",
    "question": "Không có hệ thống compliance; supervisor rõ ràng không thể giám sát. Hành động?|No compliance system; adequate supervision clearly impossible. Action?",
    "options": [
      "Báo lãnh đạo, đề xuất sửa và từ chối trách nhiệm đến khi đủ|Escalate, recommend improvements and decline until adequate",
      "Nhận chức rồi chờ|Accept and wait",
      "Chỉ yêu cầu staff tự hứa|Ask staff to promise"
    ],
    "correct": 0,
    "explanation": "Không nhận trách nhiệm không thể thực thi hợp lý.|Do not accept impossible supervisory duties."
  },
  {
    "id": "q2027-eth3-14",
    "standard": "IV(C)",
    "question": "Có log sửa allocation sau trade nhiều lần. Supervisor nên?|Repeated post-trade allocation edits. Supervisor should?",
    "options": [
      "Bỏ qua vì desk lãi|Ignore because desk profitable",
      "Điều tra và hạn chế tái diễn|Investigate and restrict recurrence",
      "Kết luận ngay không kiểm|Conclude without checking"
    ],
    "correct": 1,
    "explanation": "Red flags cần kiểm tra và kiểm soát.|Red flags require inquiry and controls."
  },
  {
    "id": "q2027-eth3-15",
    "standard": "IV(C)",
    "question": "Nhân viên lén vi phạm dù có control hợp lý; supervisor xử lý kịp thời. Tự động vi phạm?|Employee evades reasonable controls; supervisor responds promptly. Automatic breach?",
    "options": [
      "Có vì mọi sai phạm đều do supervisor|Yes, all staff errors imply supervisor breach",
      "Không bao giờ có duty|Never has a duty",
      "Không, đánh giá reasonable efforts|No; assess reasonable efforts"
    ],
    "correct": 2,
    "explanation": "Không phải strict liability.|Not strict liability."
  },
  {
    "id": "q2027-eth3-16",
    "standard": "V(A)",
    "question": "Cổ phiếu tăng 30% sau report dựa tin đồn chưa kiểm. Có chữa thiếu diligence?|Stock rises 30% after unchecked rumor report. Does gain cure diligence?",
    "options": [
      "Không|No",
      "Có vì đúng dự báo|Yes, prediction correct",
      "Có nếu khách vui|Yes if client happy"
    ],
    "correct": 0,
    "explanation": "Kết quả không thay bằng chứng lúc quyết định.|Outcome does not replace ex ante support."
  },
  {
    "id": "q2027-eth3-17",
    "standard": "V(A)",
    "question": "Third-party research có thẩm định định kỳ, không red flag. Có thể sử dụng?|Third-party research periodically reviewed with no red flags. May rely?",
    "options": [
      "Không bao giờ|Never",
      "Có nếu phù hợp nhiệm vụ|Yes if relevant",
      "Có mà không cần xem relevance|Yes without checking relevance"
    ],
    "correct": 1,
    "explanation": "Thẩm định hợp lý cho phép reliance.|Reasonable review permits reliance."
  },
  {
    "id": "q2027-eth3-18",
    "standard": "V(A)",
    "question": "Committee chọn growth 3% có cơ sở, analyst chọn 4%. Phải rút tên?|Committee supports 3% growth; analyst prefers 4%. Must withdraw name?",
    "options": [
      "Có vì khác ý|Yes due to disagreement",
      "Không dù report cố ý sai|No even if knowingly false",
      "Không bắt buộc nếu kết luận độc lập và đủ cơ sở|Not required if objective and adequately based"
    ],
    "correct": 2,
    "explanation": "Dissent khác thiếu reasonable basis.|Dissent differs from inadequate basis."
  },
  {
    "id": "q2027-eth3-19",
    "standard": "V(A)",
    "question": "FCF1=10, WACC=10%, g=2%. Perpetuity EV?|FCF1=10, WACC=10%, g=2%. Perpetuity EV?",
    "options": [
      "125",
      "100",
      "50"
    ],
    "correct": 0,
    "explanation": "10/(0.10−0.02)=125; chỉ khi WACC lớn hơn g.|10/(0.10−0.02)=125; requires WACC greater than g."
  },
  {
    "id": "q2027-eth3-20",
    "standard": "V(A)",
    "question": "AI forecast không có nguồn, deadline hôm nay. Bước tiếp theo?|AI forecast lacks sources; deadline today. Next step?",
    "options": [
      "Xuất vì AI có tự tin cao|Publish due to AI confidence",
      "Kiểm nguồn hoặc hoãn kết luận|Verify sources or delay conclusion",
      "Thêm disclaimer rồi dùng vô điều kiện|Add disclaimer and rely unconditionally"
    ],
    "correct": 1,
    "explanation": "Disclaimer không thay reasonable basis.|Disclaimer cannot replace a reasonable basis."
  },
  {
    "id": "q2027-eth3-21",
    "standard": "V(B)",
    "question": "Account 200.000 USD; phí 0,8% và 0,2% cùng base. Tổng hai phí?|USD 200,000 account; fees 0.8% and 0.2% same base. Combined fees?",
    "options": [
      "1.600 USD|USD 1,600",
      "400 USD|USD 400",
      "2.000 USD|USD 2,000"
    ],
    "correct": 2,
    "explanation": "200000×0,01=2000, chưa gồm phí khác.|200000×0.01=2000, excluding other costs."
  },
  {
    "id": "q2027-eth3-22",
    "standard": "V(B)",
    "question": "Đổi strategy từ long-only sang leverage trọng yếu. Cần gì?|Material strategy change from long-only to leverage. Required?",
    "options": [
      "Thông báo kịp thời và rà suitability nếu phù hợp|Prompt communication and suitability review if applicable",
      "Chờ báo cáo năm|Wait for annual report",
      "Không báo vì lợi suất có thể cao|No notice because returns may rise"
    ],
    "correct": 0,
    "explanation": "Thay đổi process trọng yếu cần được truyền đạt.|Material process changes require communication."
  },
  {
    "id": "q2027-eth3-23",
    "standard": "V(B)",
    "question": "100 equity, 100 debt, tài sản giảm 10%; bỏ qua lãi/phí. Equity return?|100 equity, 100 debt, assets decline 10%; ignore interest/fees. Equity return?",
    "options": [
      "−10%",
      "−20%",
      "0%"
    ],
    "correct": 1,
    "explanation": "180−100=80; 80/100−1=−20%.|180−100=80; 80/100−1=−20%."
  },
  {
    "id": "q2027-eth3-24",
    "standard": "V(B)",
    "question": "Revenue lịch sử 100; forecast 115. Trình bày nào đúng?|Historical revenue 100; forecast 115. Correct presentation?",
    "options": [
      "Cả hai là fact|Both facts",
      "115 là bảo đảm|115 is guaranteed",
      "100 là dữ kiện có nguồn; 115 là ước tính|100 is sourced fact; 115 is estimate"
    ],
    "correct": 2,
    "explanation": "Phân biệt forecast và dữ kiện.|Separate forecasts and facts."
  },
  {
    "id": "q2027-eth3-25",
    "standard": "V(B)",
    "question": "Rủi ro thực sự chưa biết khi disclosure nhưng xảy ra sau đó. Có tự động vi phạm V(B)?|Genuinely unknown risk at disclosure later materializes. Automatic V(B) breach?",
    "options": [
      "Không, xét knowledge và V(A) nếu nghiên cứu thiếu|No; assess knowledge and V(A) if diligence deficient",
      "Có mọi trường hợp|Yes always",
      "Không cần xem xét gì|No assessment needed"
    ],
    "correct": 0,
    "explanation": "Xác định rủi ro đã biết và chất lượng nghiên cứu.|Assess knowledge and research quality."
  },
  {
    "id": "q2027-eth3-26",
    "standard": "V(C)",
    "question": "Không luật hoặc policy quy định retention. CFA khuyến nghị?|No regulatory or firm retention guidance. CFA recommendation?",
    "options": [
      "Bắt buộc đúng 7 năm|Exactly seven years mandatory",
      "Tối thiểu 7 năm|At least seven years",
      "Không lưu|No records"
    ],
    "correct": 1,
    "explanation": "7 năm là khuyến nghị trong trường hợp này.|Seven years is guidance in this case."
  },
  {
    "id": "q2027-eth3-27",
    "standard": "V(C)",
    "question": "Luật yêu cầu 10 năm, không có policy dài hơn. Lưu bao lâu?|Law requires ten years, no longer firm policy. Retention?",
    "options": [
      "7 năm|Seven years",
      "1 năm|One year",
      "Theo luật 10 năm|Ten years per law"
    ],
    "correct": 2,
    "explanation": "Khuyến nghị không lấn quy định.|Guidance does not override regulation."
  },
  {
    "id": "q2027-eth3-28",
    "standard": "V(C)",
    "question": "Recommendation gửi qua chat thay email. Cần lưu không?|Recommendation sent via chat rather than email. Retain?",
    "options": [
      "Có, lưu qua quy trình được phép|Yes, archive through approved process",
      "Không vì chat|No, chat",
      "Không nếu xóa trong ngày|No if deleted same day"
    ],
    "correct": 0,
    "explanation": "Format không bỏ duty.|Format does not remove duty."
  },
  {
    "id": "q2027-eth3-29",
    "standard": "V(C)",
    "question": "Analyst chuyển firm, không được phép lấy hồ sơ cũ. Muốn dùng lại kết luận?|Analyst changes firms without permission to take old records. Reuse conclusion?",
    "options": [
      "Dùng kết luận cũ không cần record|Use old conclusion without records",
      "Tái lập cơ sở hợp lệ tại firm mới|Rebuild authorized supporting evidence at new firm",
      "Copy bí mật vào USB|Secretly copy to USB"
    ],
    "correct": 1,
    "explanation": "Phải có supporting documentation hợp lệ.|Valid supporting records are required."
  },
  {
    "id": "q2027-eth3-30",
    "standard": "V(C)",
    "question": "Model version mới ghi đè input cũ đã dùng ra recommendation. Cần cải thiện gì?|New model version overwrites inputs used for recommendation. Improvement?",
    "options": [
      "Chỉ lưu kết quả mới|Keep only latest result",
      "Chỉ chụp chart cuối|Keep final chart screenshot only",
      "Versioned audit trail và lưu input liên quan|Versioned audit trail and retained relevant inputs"
    ],
    "correct": 2,
    "explanation": "Cần tái lập cơ sở quyết định.|Preserve decision support for reconstruction."
  }
];
  for(const [u,ss] of Object.entries(eth3Sections)){const c=chapters.ethics[u];c.sections.push(...ss);c.practice=[...(c.practice||[]),...eth3Practice.filter(q=>u==='conflicts'?q.standard.startsWith('IV'):q.standard.startsWith('V'))];c.refs=[...new Set([...(c.refs||[]),'eth2027',...Object.keys({"ethIVA":["CFA Institute · Standard IV(A)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-a"],"ethIVB":["CFA Institute · Standard IV(B)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-b"],"ethIVC":["CFA Institute · Standard IV(C)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iv-c"],"ethVA":["CFA Institute · Standard V(A)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-a"],"ethVB":["CFA Institute · Standard V(B)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-b"],"ethVC":["CFA Institute · Standard V(C)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-v-c"]}).filter(k=>u==='conflicts'?k.startsWith('ethIV'):!k.startsWith('ethIV'))])];}

  // Batch 9: conflicts and CFA responsibilities.
  Object.assign(sources,{
  "ethVIA": [
    "CFA Institute · Standard VI(A)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-a"
  ],
  "ethVIB": [
    "CFA Institute · Standard VI(B)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-b"
  ],
  "ethVIC": [
    "CFA Institute · Standard VI(C)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-c"
  ],
  "ethVIIA": [
    "CFA Institute · Standard VII(A)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-a"
  ],
  "ethVIIB": [
    "CFA Institute · Standard VII(B)",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-b"
  ]
});
  const eth4Sections={
  "conflicts": [
    {
      "title": "VI(A) — Xung đột thực tế, tiềm năng và biểu hiện|VI(A) — Actual, potential and apparent conflicts",
      "text": "Actual conflict là lợi ích cạnh tranh đang tồn tại; potential conflict có thể ảnh hưởng quyết định tương lai; apparent conflict là tình huống người ngoài có lý do nghi ngờ tính khách quan dù chưa có thiên vị. Ví dụ: platform tư vấn nhận phí cao hơn khi bán Fund A, trong khi Fund B rẻ hơn với cùng exposure. Không đợi có thiệt hại mới xử lý. Lập bản đồ bên hưởng lợi, người chịu cost và người ra quyết định; tránh conflict hợp lý, nếu không thể tránh thì disclosure đầy đủ và giảm thiểu.|An actual conflict exists now, a potential conflict may influence a future decision, and an apparent conflict can reasonably undermine perceived objectivity without proven bias. Example: a platform earns more for Fund A although Fund B offers similar exposure at lower cost. Do not wait for losses. Map beneficiaries, cost bearers and decision makers; avoid reasonably avoidable conflicts and disclose and mitigate those that remain."
    },
    {
      "title": "VI(A) — Conflict mitigation và prominent disclosure|VI(A) — Conflict mitigation and prominent disclosure",
      "text": "Conflict mitigation gồm recusal, independent review, thay đổi incentive hoặc information barrier. Prominent disclosure dùng chữ dễ thấy, ngôn ngữ rõ, xác định bên liên quan, lợi ích và ảnh hưởng đến judgment; không giấu trong footer. Ví dụ firm được issuer trả phí advisory: nêu mối quan hệ trong research và cách tách review, cập nhật khi arrangement thay đổi trọng yếu. Báo employer kịp thời; khách hiện tại và tiềm năng phải có thông tin phù hợp. Disclosure không sửa MNPI trading, unsuitable advice hay rating bị mua chuộc.|Conflict mitigation includes recusal, independent review, incentive redesign or information barriers. Prominent disclosure is visible and understandable, explaining parties, benefits and possible effects on judgment; do not bury it in a footer. Example: a firm earns issuer advisory fees; explain the relationship and review separation in research, updating material changes. Notify the employer promptly and inform affected clients and prospects. Disclosure cannot cure MNPI trading, unsuitable advice or purchased ratings."
    },
    {
      "title": "VI(A) — Beneficial ownership, directorship và proprietary trading|VI(A) — Beneficial ownership, directorship and proprietary trading",
      "text": "Beneficial ownership không chỉ tên trên giấy: quyền hưởng lợi kinh tế, biểu quyết hoặc định đoạt trực tiếp/gián tiếp có thể tạo conflict. Analyst sở hữu cổ phiếu qua tài khoản do mình điều khiển vẫn phải tránh hoặc công bố khi recommend. Directorship tạo nghĩa vụ với cổ đông, equity compensation và khả năng nhận MNPI. Proprietary trading là firm dùng vốn mình để giao dịch; market making có thể khiến firm là đối tác của lệnh khách. Kiểm firm conflicts đã biết, không tự giả định mọi giao dịch đều độc lập. Biện pháp có thể là chuyển coverage cho analyst độc lập.|Beneficial ownership goes beyond registered title: economic interests, voting or disposal authority directly or indirectly may create conflicts. An analyst recommending shares held in a controlled account must address the interest. Directorship creates shareholder duties, possible equity compensation and access to MNPI. Proprietary trading uses firm capital; market making may put the firm on the other side of a client trade. Check known firm conflicts rather than assume independence. Independent reassignment of coverage may help."
    },
    {
      "title": "VI(A) — Incentive conflict, fee rebates và platform design|VI(A) — Incentive conflict, fee rebates and platform design",
      "text": "Một platform nhận 0,3% AUM mỗi năm từ Fund X; nếu khách đầu tư 200.000 USD, khoản firm nhận là 600 USD/năm nếu AUM không đổi. Đây là incentive conflict, không tự đồng nghĩa khách bị tính thêm 600 USD; phải kiểm hợp đồng và expense structure. Fee rebates, revenue sharing và cross-selling có thể thiên lệch ranking. Nếu AI ranking tự ưu tiên sản phẩm trả hoa hồng, phải sửa objective, giám sát kết quả, disclosure và giữ suitability; không thể coi algorithm là bên chịu trách nhiệm. VI(A) xử lý conflict; III(A) và III(C) vẫn chi phối recommendation.|A platform receives 0.3% of AUM annually from Fund X; on USD 200,000 unchanged AUM the firm earns USD 600 per year. This is an incentive conflict, not necessarily a separate USD 600 client charge; inspect agreements and expenses. Fee rebates, revenue sharing and cross-selling may bias rankings. If AI rankings favor commission-paying products, revise objectives, monitor outputs, disclose and preserve suitability; the algorithm is not accountable in place of the professional. VI(A) addresses conflicts; III(A) and III(C) still govern recommendations."
    },
    {
      "title": "VI(B) — Transaction priority, front-running and adequate opportunity|VI(B) — Transaction priority, front-running và adequate opportunity",
      "text": "Không dùng kiến thức về lệnh sắp tới của khách hoặc employer để hưởng lợi cá nhân. Front-running là đặt giao dịch trước lệnh/khuyến nghị đã biết nhằm tận dụng tác động hoặc cơ hội. Khách phải được cơ hội thực tế tiếp nhận và hành động trước firm proprietary trades khi có conflict; client và employer đều có ưu tiên trước personal accounts. Adequate opportunity phụ thuộc kênh, thanh khoản, thời gian và policy; không có một số giờ chung. Ví dụ desk biết report Buy chưa phát hành: không mua cho firm trước khi khách có cơ hội phù hợp.|Do not exploit knowledge of pending client or employer transactions for personal benefit. Front-running takes advantage of known forthcoming orders or recommendations. Clients need a genuine opportunity to receive and act before conflicting proprietary activity; client and employer transactions take priority over personal accounts. Adequate opportunity depends on distribution, liquidity, timing and policy, not a universal number of hours. Example: a desk knows a Buy report is unpublished; do not buy for the firm before clients have an appropriate opportunity."
    },
    {
      "title": "VI(B) — Family accounts và personal financial needs|VI(B) — Family accounts and personal financial needs",
      "text": "Family account không phải luôn xếp cuối: nếu là khách thực sự của firm, áp dụng tiêu chí suitability và allocation như khách tương đương, không thiên vị cũng không phạt vì quan hệ gia đình. Nếu analyst có beneficial interest, tuân preclearance/reporting áp dụng. Có thể bán tài sản vì nhu cầu tài chính riêng dù đang recommend Buy nếu khách không bị bất lợi, không trục lợi từ lệnh khách và tuân policy. Ví dụ cần tiền học phí, đã kiểm lệnh khách, disclosure và approval phù hợp; sự trái chiều không tự động vi phạm.|A family account is not automatically last: a genuine firm client receives the same suitability and allocation treatment as comparable clients, without favor or penalty. Beneficial interests may trigger applicable preclearance and reporting. Personal liquidity needs may justify selling despite a Buy recommendation if clients are not disadvantaged, pending client activity is not exploited, and policy is followed. Example: tuition payment after checking client orders and applicable disclosure and approval; opposite direction alone is not a violation."
    },
    {
      "title": "VI(B) — Preclearance, blackout periods và scarce offerings|VI(B) — Preclearance, blackout periods and scarce offerings",
      "text": "Preclearance là duyệt trước personal trade, không phải giấy miễn mọi nghĩa vụ. Blackout period giới hạn giao dịch quanh research/order; firm đặt theo risk. Restricted list, duplicate confirmations và holdings reporting giúp đối chiếu independent broker records. IPO và private placements khan hiếm dễ tạo ưu đãi hoặc chiếm cơ hội của khách; tránh hoặc hạn chế theo policy, xin duyệt nếu được phép. Ví dụ 600 shares cho nhu cầu hợp lệ 1.000, khách A cần 700 và B 300: nếu pro rata phù hợp, chia 420/180; không lấy 100 cho nhân viên trước.|Preclearance approves a personal trade in advance, not a waiver of every duty. Blackout periods restrict trading around research/orders under risk-based policies. Restricted lists, duplicate confirmations and holdings reports support independent checks. Scarce IPOs and private placements can divert client opportunities or constitute favors; avoid or restrict under policy and preclear permitted participation. Example: 600 shares against eligible demand of 1,000, client A 700 and B 300: appropriate pro rata allocation is 420/180, not 100 to employees first."
    },
    {
      "title": "VI(C) — Referral fees, internal referrals và noncash benefits|VI(C) — Referral fees, internal referrals and noncash benefits",
      "text": "Referral fee là lợi ích trao hoặc nhận do giới thiệu sản phẩm/dịch vụ; có thể cash, research, reciprocal referrals hoặc thưởng giữa phòng ban. Công bố cho employer, khách và khách tiềm năng khi phù hợp trước khi ký thỏa thuận dịch vụ; nêu bản chất, cơ chế tính, thời gian và giá trị USD ước tính. Ví dụ introducer nhận 500 USD cộng 10% advisory fee 2.000 USD mỗi năm: năm đầu 700 USD, năm tiếp theo 200 USD nếu fee không đổi; không giấu phần recurring. Không phải khoản nào cũng tăng chi phí trực tiếp nhưng đều có thể tạo bias.|A referral fee is a benefit paid or received for recommending products or services, including research, reciprocal referrals or internal departmental rewards. Inform appropriate employers, clients and prospects before formal service agreements, explaining nature, calculation, duration and estimated monetary value. Example: an introducer receives USD 500 plus 10% of a USD 2,000 annual advisory fee: USD 700 in year one and USD 200 thereafter if unchanged. Do not omit recurring payments. Bias can exist without a direct incremental client charge."
    },
    {
      "title": "VI(C) — Referral governance và kiểm soát chồng chuẩn|VI(C) — Referral governance and overlapping standards",
      "text": "Referral register nên ghi người trả/nhận, dịch vụ, value estimate, approval, ngày disclosure và review. Guidance khuyến nghị cập nhật employer ít nhất hàng quý với chương trình đã duyệt; không biến khuyến nghị thành luật chung. Nếu firm cấm referral fee thì disclosure không cho phép nhận. Nếu benefit gây conflict với employer, IV(B) cũng có thể đòi written consent; nếu routing làm execution kém, III(A) vẫn áp dụng. Tình huống: tư vấn nhận phí giới thiệu broker đắt hơn, phải đánh giá chất lượng execution và không chọn chỉ vì lợi ích cá nhân.|A referral register can track payer, recipient, service, estimated value, approval, disclosure date and review. Guidance recommends at least quarterly employer updates for approved arrangements, not a universal statutory rule. A firm prohibition cannot be overridden by disclosure. Employer conflicts may also trigger IV(B) written consent; inferior routing still raises III(A). Case: an adviser earns a referral benefit from a more expensive broker; assess execution quality and do not choose merely for personal gain."
    }
  ],
  "ethical-framework": [
    {
      "title": "VII(A) — Exam confidentiality và permitted study|VII(A) — Exam confidentiality and permitted study",
      "text": "Exam confidentiality bảo vệ cả nội dung chi tiết và thông tin chủ đề/công thức đã xuất hiện hoặc không xuất hiện trong kỳ thi chưa được CFA Institute công bố. Sau kỳ thi, không lập memory dump, gửi screenshot hay kể formula đã thi vào study group. Được học từ official public outline, câu tự tạo và tài liệu đã công bố; có thể nói cảm nhận chung về trải nghiệm mà không tiết lộ nội dung. Ví dụ review app luyện thi bằng câu tự viết từ syllabus, không thu thập trí nhớ thí sinh. Quy tắc này cũng áp dụng chat riêng và mạng xã hội.|Exam confidentiality protects question content and information about topics or formulas tested or omitted until authorized public release. Do not produce memory dumps, share screenshots or report tested formulas to study groups. Use public outlines, original questions and released materials; discuss general experiences without revealing content. Example: build a study app with original syllabus-based questions rather than candidate recollections. Private chats and social networks are not exceptions."
    },
    {
      "title": "VII(A) — Exam integrity, volunteer confidentiality và criticism|VII(A) — Exam integrity, volunteer confidentiality and criticism",
      "text": "Exam integrity bao gồm trung thực, không trợ giúp trái phép và tuân testing policies của từng chương trình. Volunteer confidentiality bảo vệ draft questions, thảo luận và scoring nội bộ; không được đổi quyền tiếp cận thành lợi thế kinh doanh. Có thể phản đối chính sách, phí, lịch thi hoặc phương pháp quản lý một cách trung thực mà không tiết lộ confidential material. Ví dụ người chấm đề mở khóa ôn thi riêng: không dùng tài liệu nội bộ để bán dịch vụ. Nếu gặp suspected leak, không phát tán lại để chứng minh; báo CFA Institute qua kênh phù hợp.|Exam integrity includes honesty, no unauthorized assistance and compliance with program-specific testing policies. Volunteer confidentiality covers draft items, deliberations and internal scoring; access must not become a commercial advantage. Honest criticism of fees, schedules or governance is allowed without exposing confidential content. Example: an exam volunteer teaching a private course must not monetize internal material. Report suspected leaks appropriately without redistributing them."
    },
    {
      "title": "VII(B) — Candidate status, exam completion và partial designation|VII(B) — Candidate status, exam completion and partial designation",
      "text": "Candidate status phụ thuộc được chấp nhận và đang đăng ký kỳ thi cụ thể hoặc đã thi nhưng chưa nhận kết quả. Đã pass Level I nhưng chưa đăng ký Level II không tự là Level II candidate; có thể nêu sự kiện đã pass. Passing all three exams không tự cấp charter: còn yêu cầu kinh nghiệm, membership và phê duyệt áp dụng. Partial designation như gắn CFA Level I sau tên gây hiểu nhầm; tránh ghi ngày dự kiến được charter. Dùng factual achievement và current status chính xác trên CV, LinkedIn, website và email.|Candidate status depends on acceptance and enrollment for a specified exam or awaiting results after sitting it. Passing Level I without enrolling for Level II does not make someone a Level II candidate; state the factual pass instead. Passing all exams alone does not award the charter: experience, membership and applicable approval remain. Partial designations such as postnominal CFA Level I mislead; avoid expected charter dates. Describe factual achievements and current status accurately across CVs, profiles, websites and email."
    },
    {
      "title": "VII(B) — Charterholder status, lapsed membership và reinstatement|VII(B) — Charterholder status, lapsed membership and reinstatement",
      "text": "Charterholder status và quyền dùng designation cần duy trì điều kiện membership hàng năm, gồm agreement, Professional Conduct Statement và dues áp dụng. Lapsed membership làm mất quyền trình bày mình đang là charterholder; gỡ designation ở mọi kênh cho đến khi reinstatement hợp lệ. Có thể mô tả lịch sử từng là charterholder một cách đúng sự thật. Nghỉ hưu không tự miễn nghĩa vụ; dùng quy trình retired membership nếu đủ điều kiện. Không gắn designation với pseudonym dùng để che giấu danh tính.|Current charterholder status and use rights require ongoing annual membership requirements, including agreement, Professional Conduct Statement and applicable dues. Lapsed membership removes the right to present oneself as a current charterholder; remove designation references until valid reinstatement. Truthful historical descriptions are permissible. Retirement alone does not waive requirements; use formal retired membership if eligible. Do not attach the designation to a pseudonym concealing identity."
    },
    {
      "title": "VII(B) — Credential claims, performance claims và institutional endorsement|VII(B) — Credential claims, performance claims and institutional endorsement",
      "text": "Credential claims nêu sự kiện có thể kiểm chứng, không bảo đảm năng lực vượt trội hay investment return. Ví dụ firm có 4 charterholders và benchmark excess return 2% trong năm trước: có thể trình bày riêng nếu đúng và performance report phù hợp; không suy ra charter gây alpha hay bảo đảm năm tới. Không ngụ ý CFA Institute phê duyệt sản phẩm chỉ vì người tạo có charter. Website CFA Learning Hub là tài liệu độc lập, không chính thức, không thay thế curriculum được cấp phép. Kiểm marketing, bio, logo và statements trước khi phát hành.|Credential claims describe verifiable facts, not guaranteed superior skill or investment returns. Example: a firm employs four charterholders and earned 2% excess return last year; report separately if accurate and appropriately presented, without attributing alpha to the charter or promising future results. Do not imply institutional endorsement merely because a creator holds a charter. CFA Learning Hub is an independent study aid, not official curriculum. Review marketing, biographies, marks and statements before publication."
    }
  ]
};
  const eth4Practice=[
  {
    "id": "q2027-eth4-01",
    "standard": "VI(A)",
    "question": "Analyst có cổ phiếu công ty được coverage. Xử lý?|Analyst holds stock in a covered company. Action?",
    "options": [
      "Chỉ báo khi lỗ|Report only on losses",
      "Tránh conflict hoặc công bố đầy đủ phù hợp|Avoid conflict or disclose fully as appropriate",
      "Không cần nếu không bán|No need if not selling"
    ],
    "correct": 1,
    "explanation": "Ownership có thể lệch judgment.|Ownership can bias judgment."
  },
  {
    "id": "q2027-eth4-02",
    "standard": "VI(A)",
    "question": "Disclosure được giấu trong footer khó đọc. Đủ?|Disclosure buried in unreadable footer. Sufficient?",
    "options": [
      "Không, cần nổi bật và dễ hiểu|No; prominent and understandable",
      "Có vì tồn tại|Yes; it exists",
      "Có nếu report dài|Yes if report long"
    ],
    "correct": 0,
    "explanation": "Tính hiệu quả quan trọng hơn tồn tại hình thức.|Effective communication matters."
  },
  {
    "id": "q2027-eth4-03",
    "standard": "VI(A)",
    "question": "Firm trả bonus theo doanh số Fund A. Conflict chưa gây lỗ. Cần xử lý?|Firm pays Fund A sales bonus; no loss yet. Address?",
    "options": [
      "Không đến khi có lỗ|Not until loss",
      "Không nếu bonus hợp pháp|No if bonus legal",
      "Có, đánh giá và tránh hoặc disclose|Yes; assess and avoid or disclose"
    ],
    "correct": 2,
    "explanation": "Potential conflict vẫn cần xử lý.|Potential conflicts still matter."
  },
  {
    "id": "q2027-eth4-04",
    "standard": "VI(A)",
    "question": "Platform nhận 0,3% AUM trên 200.000 USD không đổi. Benefit năm?|Platform receives 0.3% of unchanged USD 200,000 AUM. Annual benefit?",
    "options": [
      "60 USD|USD 60",
      "600 USD|USD 600",
      "6.000 USD|USD 6,000"
    ],
    "correct": 1,
    "explanation": "200000×0,003=600.|200000×0.003=600."
  },
  {
    "id": "q2027-eth4-05",
    "standard": "VI(A)",
    "question": "Analyst nhận MNPI qua directorship. Disclosure conflict có cho phép giao dịch?|Analyst receives MNPI through board role. Conflict disclosure permits trading?",
    "options": [
      "Không, II(A) vẫn áp dụng|No; II(A) still applies",
      "Có nếu khách đồng ý|Yes if clients consent",
      "Có nếu firm biết|Yes if firm knows"
    ],
    "correct": 0,
    "explanation": "Disclosure không chữa MNPI trading.|Disclosure cannot cure MNPI trading."
  },
  {
    "id": "q2027-eth4-06",
    "standard": "VI(A)",
    "question": "Arrangement fee thay đổi trọng yếu. Best practice?|Fee arrangement changes materially. Best practice?",
    "options": [
      "Giữ disclosure cũ|Keep old disclosure",
      "Chỉ đổi logo|Change logo only",
      "Cập nhật disclosure kịp thời|Update disclosure promptly"
    ],
    "correct": 2,
    "explanation": "Thông tin phải phản ánh conflict hiện tại.|Information should reflect current conflicts."
  },
  {
    "id": "q2027-eth4-07",
    "standard": "VI(B)",
    "question": "Desk mua tự doanh trước report Buy chưa đến khách. Vấn đề?|Desk buys for firm before clients receive Buy report. Issue?",
    "options": [
      "Được vì không phải personal|Allowed because not personal",
      "Không cho khách adequate opportunity|Denies clients adequate opportunity",
      "Được nếu report đúng|Allowed if report accurate"
    ],
    "correct": 1,
    "explanation": "Client priority cũng liên quan tự doanh.|Client priority also concerns proprietary trading."
  },
  {
    "id": "q2027-eth4-08",
    "standard": "VI(B)",
    "question": "Tài khoản cha mẹ là khách trả phí, suitable. Allocation?|Parents are fee-paying clients and suitable. Allocation?",
    "options": [
      "Áp tiêu chí như khách tương đương|Apply same criteria as comparable clients",
      "Luôn xếp cuối|Always last",
      "Luôn xếp đầu|Always first"
    ],
    "correct": 0,
    "explanation": "Không thiên vị hoặc bất lợi vì quan hệ.|Neither favor nor penalize family relationship."
  },
  {
    "id": "q2027-eth4-09",
    "standard": "VI(B)",
    "question": "600 shares; nhu cầu A 700 B 300, pro rata phù hợp. A nhận?|600 shares; A demands 700 B 300; pro rata appropriate. A receives?",
    "options": [
      "300",
      "500",
      "420"
    ],
    "correct": 2,
    "explanation": "600×700/1000=420.|600×700/1000=420."
  },
  {
    "id": "q2027-eth4-10",
    "standard": "VI(B)",
    "question": "Analyst cần tiền cá nhân và bán ngược Buy; không lợi dụng khách, tuân policy. Tự động vi phạm?|Analyst sells against Buy for personal cash needs, no client exploitation, policy followed. Automatic breach?",
    "options": [
      "Có mọi trường hợp|Yes always",
      "Không|No",
      "Chỉ được nếu khách mua thêm|Only if clients buy more"
    ],
    "correct": 1,
    "explanation": "Giao dịch ngược recommendation có thể hợp lý.|Opposite-direction trades can be justified."
  },
  {
    "id": "q2027-eth4-11",
    "standard": "VI(B)",
    "question": "Preclearance đã được duyệt nhưng analyst biết lệnh khách chưa thực hiện. Có thể trục lợi?|Trade precleared but analyst knows pending client order. May exploit?",
    "options": [
      "Không|No",
      "Có vì đã duyệt|Yes, approved",
      "Có nếu lợi nhuận nhỏ|Yes if small profit"
    ],
    "correct": 0,
    "explanation": "Approval không miễn duty.|Approval does not waive duty."
  },
  {
    "id": "q2027-eth4-12",
    "standard": "VI(B)",
    "question": "Personal IPO bị firm cấm. Analyst disclosure đầy đủ. Được mua?|Firm bans employee IPO purchases. Full disclosure made. May buy?",
    "options": [
      "Có vì disclose|Yes; disclosed",
      "Có nếu mua qua tài khoản khác|Yes via another account",
      "Không, tuân restriction|No; follow restriction"
    ],
    "correct": 2,
    "explanation": "Disclosure không bỏ policy.|Disclosure does not override policy."
  },
  {
    "id": "q2027-eth4-13",
    "standard": "VI(C)",
    "question": "Adviser nhận 500 USD ban đầu và 10% fee năm 2.000 USD. Năm đầu?|Adviser receives USD 500 upfront plus 10% of USD 2,000 annual fee. First year?",
    "options": [
      "500 USD|USD 500",
      "700 USD|USD 700",
      "200 USD|USD 200"
    ],
    "correct": 1,
    "explanation": "500+200=700.|500+200=700."
  },
  {
    "id": "q2027-eth4-14",
    "standard": "VI(C)",
    "question": "Firm trả thưởng giới thiệu giữa hai phòng ban. Có thuộc VI(C)?|Firm rewards referrals between departments. Within VI(C)?",
    "options": [
      "Có, công bố phù hợp|Yes; disclose appropriately",
      "Không vì nội bộ|No; internal",
      "Không nếu cùng manager|No if same manager"
    ],
    "correct": 0,
    "explanation": "Internal referrals có thể gây bias.|Internal referrals can bias advice."
  },
  {
    "id": "q2027-eth4-15",
    "standard": "VI(C)",
    "question": "Broker đổi research miễn phí lấy referrals. Cần công bố?|Broker supplies free research for referrals. Disclose?",
    "options": [
      "Không vì không cash|No; noncash",
      "Chỉ nếu research sai|Only if research wrong",
      "Có, gồm bản chất và giá trị ước tính|Yes; nature and estimated value"
    ],
    "correct": 2,
    "explanation": "Noncash consideration cũng liên quan.|Noncash consideration counts."
  },
  {
    "id": "q2027-eth4-16",
    "standard": "VI(C)",
    "question": "Khách sắp ký service agreement, referral arrangement đã biết. Khi nào báo?|Client about to sign service agreement; referral arrangement known. When disclose?",
    "options": [
      "Sau năm đầu|After first year",
      "Trước khi ký|Before agreement",
      "Chỉ khi khách hỏi|Only on request"
    ],
    "correct": 1,
    "explanation": "Khách cần thông tin để đánh giá trước cam kết.|Client needs information before commitment."
  },
  {
    "id": "q2027-eth4-17",
    "standard": "VI(C)",
    "question": "CFA guidance về employer updates cho referral program đã duyệt?|CFA guidance on employer updates for approved referral program?",
    "options": [
      "Ít nhất hàng quý|At least quarterly",
      "Luôn mỗi ngày theo luật|Daily by universal law",
      "Không bao giờ|Never"
    ],
    "correct": 0,
    "explanation": "Đây là recommended compliance practice.|This is a recommended compliance practice."
  },
  {
    "id": "q2027-eth4-18",
    "standard": "VI(C)",
    "question": "Referral fee khiến adviser chọn broker có execution kém. Disclosure đủ?|Referral fee leads adviser to inferior broker execution. Disclosure sufficient?",
    "options": [
      "Có nếu fee nhỏ|Yes if small",
      "Có nếu broker là bạn|Yes if friend",
      "Không, vẫn xét III(A)|No; III(A) remains"
    ],
    "correct": 2,
    "explanation": "Client duty không biến mất.|Client duty remains."
  },
  {
    "id": "q2027-eth4-19",
    "standard": "VII(A)",
    "question": "Sau kỳ thi, candidate đăng công thức nào xuất hiện. Có được?|After exam, candidate posts which formula appeared. Allowed?",
    "options": [
      "Có nếu không nói số câu|Yes if no question number",
      "Không, nội dung thi bảo mật|No; exam content confidential",
      "Có trong private group|Yes in private group"
    ],
    "correct": 1,
    "explanation": "Thông tin chủ đề/công thức cũng được bảo vệ.|Topic and formula information is protected."
  },
  {
    "id": "q2027-eth4-20",
    "standard": "VII(A)",
    "question": "Study group dùng câu tự tạo từ outline công khai. Được?|Study group uses original questions from public outline. Allowed?",
    "options": [
      "Có nếu không vi phạm quy định khác|Yes absent other rule violations",
      "Không, mọi trao đổi bị cấm|No, all discussion banned",
      "Chỉ sau thi Level III|Only after Level III"
    ],
    "correct": 0,
    "explanation": "Học từ public material được phép.|Study with public material is permitted."
  },
  {
    "id": "q2027-eth4-21",
    "standard": "VII(A)",
    "question": "Volunteer bán course dựa trên draft questions nội bộ. Hành vi?|Volunteer sells course based on internal draft questions. Conduct?",
    "options": [
      "Được vì câu chưa thi|Allowed because not tested",
      "Được nếu đổi tên|Allowed if renamed",
      "Vi phạm bảo mật|Breaches confidentiality"
    ],
    "correct": 2,
    "explanation": "Quyền tiếp cận không cho quyền khai thác.|Access does not authorize exploitation."
  },
  {
    "id": "q2027-eth4-22",
    "standard": "VII(A)",
    "question": "Candidate phê bình phí thi công khai, không tiết lộ nội dung. Vi phạm?|Candidate publicly criticizes exam fees without confidential content. Breach?",
    "options": [
      "Có mọi ý kiến tiêu cực|Yes, any criticism",
      "Không chỉ vì phê bình|Not merely for criticism",
      "Chỉ được nói tích cực|Only positive statements allowed"
    ],
    "correct": 1,
    "explanation": "Phản biện chính sách được phép.|Policy criticism is permitted."
  },
  {
    "id": "q2027-eth4-23",
    "standard": "VII(A)",
    "question": "Candidate nhận tài liệu nghi là đề leak. Nên làm gì?|Candidate receives suspected leaked exam content. Action?",
    "options": [
      "Không phát tán, báo kênh phù hợp|Do not redistribute; report appropriately",
      "Post toàn bộ để hỏi|Post all to ask others",
      "Bán lại|Resell it"
    ],
    "correct": 0,
    "explanation": "Bảo vệ exam integrity.|Protect exam integrity."
  },
  {
    "id": "q2027-eth4-24",
    "standard": "VII(A)",
    "question": "Người thi dùng trợ giúp trái testing policy, không đạt điểm cao. Vi phạm?|Exam taker uses unauthorized assistance but scores poorly. Breach?",
    "options": [
      "Không nếu fail|No if failed",
      "Không nếu không ai biết|No if undetected",
      "Có, kết quả không chữa hành vi|Yes; result does not cure conduct"
    ],
    "correct": 2,
    "explanation": "Testing policy áp dụng bất kể điểm.|Testing policies apply regardless of score."
  },
  {
    "id": "q2027-eth4-25",
    "standard": "VII(B)",
    "question": "Pass Level I, chưa đăng ký Level II. CV phù hợp?|Passed Level I, not enrolled in Level II. Appropriate CV?",
    "options": [
      "Tự nhận Level II candidate|Claim Level II candidacy",
      "Nêu đã pass Level I|State passing Level I",
      "Gắn hậu tố CFA Level I|Use CFA Level I suffix"
    ],
    "correct": 1,
    "explanation": "Thành tích khác current candidate status.|Achievement differs from current candidacy."
  },
  {
    "id": "q2027-eth4-26",
    "standard": "VII(B)",
    "question": "Đã thi, đang chờ kết quả, đáp ứng định nghĩa khác. Candidate status?|Sat exam, awaiting results, other criteria met. Candidate status?",
    "options": [
      "Vẫn là candidate|Still candidate",
      "Đã là charterholder|Already charterholder",
      "Không bao giờ là candidate|Never candidate"
    ],
    "correct": 0,
    "explanation": "Awaiting results có thể vẫn đủ tư cách.|Awaiting results can preserve candidacy."
  },
  {
    "id": "q2027-eth4-27",
    "standard": "VII(B)",
    "question": "Pass cả ba cấp, chưa được cấp charter. Có ghi suffix CFA?|Passed all exams, charter not awarded. Use CFA suffix?",
    "options": [
      "Có ngay khi pass|Yes immediately after pass",
      "Có nếu đã đi làm|Yes if employed",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Exam completion khác charter award.|Exam completion differs from award."
  },
  {
    "id": "q2027-eth4-28",
    "standard": "VII(B)",
    "question": "Charterholder membership hết hiệu lực. Gắn CFA trên LinkedIn?|Charterholder membership lapsed. CFA on LinkedIn?",
    "options": [
      "Có vì từng pass|Yes because passed exams",
      "Không đến khi quyền được khôi phục|No until rights restored",
      "Có nếu đã nghỉ hưu tự động|Yes automatically on retirement"
    ],
    "correct": 1,
    "explanation": "Quyền hiện tại phụ thuộc điều kiện membership.|Current rights depend on membership requirements."
  },
  {
    "id": "q2027-eth4-29",
    "standard": "VII(B)",
    "question": "Firm nói đội ngũ charterholders bảo đảm alpha dương. Đúng?|Firm claims charterholder team guarantees positive alpha. Appropriate?",
    "options": [
      "Không, phóng đại lợi ích|No; exaggerates benefits",
      "Có nếu team có kinh nghiệm|Yes if experienced",
      "Có nếu năm ngoái lãi|Yes if profitable last year"
    ],
    "correct": 0,
    "explanation": "Credential không bảo đảm returns.|Credentials do not guarantee returns."
  },
  {
    "id": "q2027-eth4-30",
    "standard": "VII(B)",
    "question": "Candidate ghi năm dự kiến nhận charter như một chứng chỉ tương lai. Phù hợp?|Candidate lists expected charter year as future credential. Appropriate?",
    "options": [
      "Có nếu dự đoán hợp lý|Yes if plausible",
      "Có nếu đã pass Level II|Yes if passed Level II",
      "Không, chỉ nêu status và thành tích thực|No; state actual status and achievement"
    ],
    "correct": 2,
    "explanation": "Không hứa thời điểm cấp charter.|Do not predict award dates."
  }
];
  for(const [u,ss] of Object.entries(eth4Sections)){const c=chapters.ethics[u];c.sections.push(...ss);c.practice=[...(c.practice||[]),...eth4Practice.filter(q=>u==='ethical-framework'?q.standard.startsWith('VII'):!q.standard.startsWith('VII'))];c.refs=[...new Set([...(c.refs||[]),'eth2027',...Object.keys({"ethVIA":["CFA Institute · Standard VI(A)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-a"],"ethVIB":["CFA Institute · Standard VI(B)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-b"],"ethVIC":["CFA Institute · Standard VI(C)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-c"],"ethVIIA":["CFA Institute · Standard VII(A)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-a"],"ethVIIB":["CFA Institute · Standard VII(B)","https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vii-b"]}).filter(k=>u==='ethical-framework'?k.startsWith('ethVII'):!k.startsWith('ethVII'))])];}

  // Batch 10: Ethics application and supplemental GIPS.
  Object.assign(sources,{"gipsFirm":["GIPS · Firms handbook","https://www.gipsstandards.org/standards/gips-standards-for-firms/gips-standards-handbook-for-firms/"],"gipsVerify":["GIPS · Verifiers","https://www.gipsstandards.org/standards/gips-standards-for-verifiers/"],"gipsIntro":["CFA Institute · Introduction (2026)","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-gips"],"ethOutline":["CFA Institute · 2027 outline","https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"]});
  chapters.ethics['client-duties'].sections.push(...[
  {
    "title": "GIPS — Phạm vi|GIPS — Scope",
    "text": "Global Investment Performance Standards (GIPS) là chuẩn tự nguyện về đo lường và báo cáo hiệu quả đầu tư. Outline Level I 2027 không có LOS GIPS riêng dù trang giới thiệu vẫn nhắc GIPS và bài đọc 2026 có module riêng. Xác nhận theo LES năm thi; học bổ trợ, không tính điểm vào bài 33 câu. GIPS không thay Standard III(D).|Global Investment Performance Standards (GIPS) are voluntary investment performance reporting standards. The public 2027 Level I outline omits separate GIPS outcomes although the exam overview mentions GIPS and the 2026 curriculum includes a reading. Confirm in exam-year LES; supplemental study, excluded from core score. GIPS does not replace III(D)."
  },
  {
    "title": "GIPS — Fair representation và full disclosure|GIPS — Fair representation and full disclosure",
    "text": "Fair representation tránh chọn account hoặc giai đoạn thắng; full disclosure giải thích phương pháp, phí, benchmark và scope. Hai manager có return 12% không nhất thiết tương đương nếu một số gross, một số net. GIPS giúp investor so sánh và tăng confidence, không bảo đảm performance hay suitability. Không claim GIPS vẫn phải trình bày trung thực theo III(D).|Fair representation avoids cherry-picking winners or periods; full disclosure explains methodology, fees, benchmark and scope. Two managers returning 12% are not necessarily comparable if one reports gross and the other net. GIPS improves comparability and confidence, not guaranteed returns or suitability. III(D) applies even without a GIPS claim."
  },
  {
    "title": "GIPS — Firm definition và claim of compliance|GIPS — Firm definition and claim of compliance",
    "text": "Firm definition là đơn vị quản lý đầu tư riêng thực sự được trình bày với khách; không loại desk lỗ chỉ để claim. Claim of compliance ở phạm vi toàn firm, đáp ứng mọi yêu cầu áp dụng, không có partial claim. Asset owner có bộ chuẩn riêng; software vendor, cá nhân và composite không tự claim theo chuẩn firms. Verification khuyến nghị, không bắt buộc. Nếu luật xung đột, tuân luật và disclosure theo chuẩn.|Firm definition is a genuine distinct investment business presented to clients; do not exclude losing desks to claim. A claim of compliance is firm-wide and requires all applicable provisions, not partial compliance. Asset owners have separate standards; vendors, individuals and composites cannot independently claim under the firms standards. Verification is recommended, not mandatory. Follow conflicting law and disclose as required."
  },
  {
    "title": "GIPS — Investment discretion và loại portfolio|GIPS — Investment discretion and portfolio types",
    "text": "Investment discretion là khả năng triển khai strategy, không chỉ quyền đặt lệnh. Hạn chế chỉ được mua 5 mã có thể cản broad equity strategy; phân loại theo hạn chế thực tế và policy trước khi biết return. Segregated account là tài khoản riêng, pooled fund gom vốn. Actual fee-paying discretionary segregated accounts phải vào ít nhất một composite và mọi composite phù hợp; pooled funds cùng điều kiện vào các composite đáp ứng định nghĩa. Không bắt buộc lập composite chỉ cho pooled-only strategy không được cung cấp dưới dạng segregated account.|Investment discretion means ability to implement the strategy, not merely authority to trade. A five-stock restriction may prevent broad equity implementation; classify using actual restrictions and predetermined policies. A segregated account is separately managed; a pooled fund combines capital. Actual fee-paying discretionary segregated accounts must belong to at least one composite and all matching composites; equivalent pooled funds belong to matching composites. A pooled-only strategy not offered as a segregated account does not require a dedicated composite."
  },
  {
    "title": "GIPS — Composite eligibility và lịch sử|GIPS — Composite eligibility and history",
    "text": "Composite gom portfolio cùng mục tiêu hoặc strategy, không phải quỹ chung. Composite eligibility gồm điều kiện minimum size, mandate, inclusion/removal nhất quán. Account đã đóng vẫn giữ performance lịch sử qua kỳ cuối đủ điều kiện; không xóa vì lỗ. Model portfolio không phải actual portfolio. Một account có thể thuộc nhiều composite phù hợp nhưng total firm assets không đếm trùng.|A composite groups portfolios with a defined strategy or objective, not a pooled vehicle. Composite eligibility includes consistent minimum size, mandate and inclusion/removal policies. Retain terminated accounts' history through their last eligible period; do not delete losses. A model portfolio is not actual performance. Accounts can belong to multiple matching composites but total firm assets count each asset once."
  },
  {
    "title": "GIPS — Asset-weighted return, TWR và MWR|GIPS — Asset-weighted return, TWR and MWR",
    "text": "Không external flow: A 6 triệu return 8%, B 4 triệu return −2%; asset-weighted return=(6×0,08−4×0,02)/10=4%, không phải trung bình đơn giản 3%. TWR liên kết subperiod returns để giảm tác động external cash flows; MWR phản ánh thời gian và quy mô flow. GIPS có điều kiện cụ thể khi dùng MWR và phương pháp định giá, ví dụ này chỉ minh họa kỳ không flow.|Without external flows: A 6m returns 8%, B 4m returns −2%; asset-weighted return=(6×0.08−4×0.02)/10=4%, not the simple average of 3%. TWR links subperiod returns to reduce external flow impact; MWR reflects timing and size of flows. GIPS specifies conditions for MWR and valuation methods; this is only a no-flow illustration."
  },
  {
    "title": "GIPS — Gross-of-fees và net-of-fees|GIPS — Gross-of-fees and net-of-fees",
    "text": "Gross-of-fees return của composite đã trừ transaction costs; net-of-fees return còn phản ánh management fees. Pooled fund report có quy tắc tổng phí riêng. Ví dụ vốn 100, sau transaction costs có 108, management fee cuối kỳ 1: gross 8%, net 7%. Công bố cách tính actual/model fee, không so gross A với net B như bằng chứng skill.|Composite gross-of-fees return reflects transaction costs; net-of-fees return also reflects management fees. Pooled fund reports have specific total expense rules. Example: start 100, after trading costs 108, period-end management fee 1: gross 8%, net 7%. Disclose actual/model fee method; comparing gross A with net B is not evidence of skill."
  },
  {
    "title": "GIPS — Performance history và material error|GIPS — Performance history and material error",
    "text": "GIPS TWR report thông thường cần tối thiểu 5 năm phù hợp hoặc từ inception nếu ngắn hơn; thêm từng năm tới ít nhất 10 năm. MWR report có quy tắc riêng. Benchmark cần phù hợp strategy; nếu không có benchmark phù hợp, giải thích. Material error cần policy trọng yếu, sửa report và báo người nhận theo requirement; không chỉ sửa âm thầm website.|Typical GIPS TWR reports require five compliant years or since inception if shorter; build to at least ten years. MWR reports have separate rules. Benchmarks should fit strategy or explain absence of an appropriate benchmark. Material errors require a materiality policy, corrected reports and notification as applicable, not silent website edits."
  },
  {
    "title": "GIPS — Independent verification và performance examination|GIPS — Independent verification and performance examination",
    "text": "Independent verification do verifier độc lập kiểm thiết kế và thực thi policy toàn firm về maintenance, calculation, presentation và distribution. Khuyến nghị chứ không bắt buộc; không bảo đảm mọi return đúng. Performance examination kiểm riêng composite hoặc pooled fund theo yêu cầu áp dụng. Không gọi composite verified chỉ vì firm được verification.|Independent verification tests firm-wide design and implementation of relevant maintenance, calculation, presentation and distribution policies. Recommended, not mandatory; it does not guarantee every return. A performance examination separately tests a specific composite or pooled fund. Do not call a composite verified solely because the firm was verified."
  },
  {
    "title": "GIPS — Case tích hợp|GIPS — Integrated case",
    "text": "A 6 triệu +8%, B 4 triệu −2%, C 2 triệu −15%, cùng strategy đủ điều kiện, không flows: (0,48−0,08−0,30)/12=0,8333%. Chỉ đưa A tạo 8% là cherry-picking. Nếu C thực sự không thể thực hiện strategy, phân loại theo policy có trước và ghi lý do, không loại vì lỗ. Kiểm eligibility, reconcile, calculate, review fee/benchmark, approve, archive và sửa lỗi. Liên hệ I(C), III(D), IV(C), V(C).|A 6m +8%, B 4m −2%, C 2m −15%, same eligible strategy and no flows: (0.48−0.08−0.30)/12=0.8333%. Reporting A alone as 8% cherry-picks. If C truly cannot implement strategy, classify under pre-existing policy and document why, not because of losses. Review eligibility, reconcile, calculate, check fees/benchmark, approve, archive and correct errors. Connect I(C), III(D), IV(C), V(C)."
  }
]);
  chapters.ethics['client-duties'].practice=[...(chapters.ethics['client-duties'].practice||[]),...[
  {
    "id": "eth-gips-01",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Scope",
    "question": "Ai claim GIPS for Firms?|Who claims under GIPS for Firms?",
    "options": [
      "Analyst riêng|Individual analyst",
      "Firm đáp ứng mọi yêu cầu áp dụng|Firm meeting applicable requirements",
      "Composite tốt nhất|Best composite"
    ],
    "correct": 1,
    "explanation": "Claim toàn firm.|Firm-wide claim."
  },
  {
    "id": "eth-gips-02",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Eligibility",
    "question": "Account lỗ nhưng đủ composite definition. Loại?|Losing account meets composite definition. Exclude?",
    "options": [
      "Không|No",
      "Có nếu lỗ lớn|Yes large loss",
      "Có nếu khách rời|Yes client leaves"
    ],
    "correct": 0,
    "explanation": "Không loại theo return.|Do not exclude based on returns."
  },
  {
    "id": "eth-gips-03",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Weighted return",
    "question": "6 triệu +8%, 4 triệu −2%, không flow. Return?|6m +8%, 4m −2%, no flows. Return?",
    "options": [
      "3%",
      "8%",
      "4%"
    ],
    "correct": 2,
    "explanation": "(6×.08−4×.02)/10=.04.|(6×.08−4×.02)/10=.04."
  },
  {
    "id": "eth-gips-04",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Fees",
    "question": "100 lên 108 sau trading costs, fee quản lý 1 cuối kỳ. Gross/net?|100 to 108 after trading costs, management fee 1 at end. Gross/net?",
    "options": [
      "7% / 8%",
      "8% / 7%",
      "8% / 8%"
    ],
    "correct": 1,
    "explanation": "Gross đã trừ trading cost, net thêm management fee.|Gross reflects trading costs; net deducts management fee."
  },
  {
    "id": "eth-gips-05",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Verification",
    "question": "Verification bắt buộc để claim?|Verification mandatory for claim?",
    "options": [
      "Không, khuyến nghị|No, recommended",
      "Có mọi firm|Yes all firms",
      "Chỉ firm lỗ|Only losing firms"
    ],
    "correct": 0,
    "explanation": "Verification không thay requirement.|Verification does not replace requirements."
  },
  {
    "id": "eth-gips-06",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Examination",
    "question": "Verification firm bảo đảm mọi composite return?|Firm verification guarantees each composite return?",
    "options": [
      "Có|Yes",
      "Có nếu firm lớn|Yes large firms",
      "Không, examination là kiểm riêng|No, examination is separate"
    ],
    "correct": 2,
    "explanation": "Verification kiểm policy toàn firm.|Verification tests firm-wide policies."
  },
  {
    "id": "eth-gips-07",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Pooled strategy",
    "question": "Pooled-only strategy không có segregated offering. Luôn cần composite riêng?|Pooled-only strategy not offered as segregated account. Always need composite?",
    "options": [
      "Có mọi fund|Yes all funds",
      "Không theo chuẩn 2020|No under 2020 standards",
      "Không cần report nào|No reports needed"
    ],
    "correct": 1,
    "explanation": "Không bắt buộc composite riêng, report vẫn áp dụng.|No separate composite required; reporting still applies."
  },
  {
    "id": "eth-gips-08",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "History",
    "question": "TWR report có lịch sử đủ điều kiện 3 năm. Initial history?|TWR report has 3 eligible years. Initial history?",
    "options": [
      "Từ inception, thêm dần|Since inception, build over time",
      "Giả lập thêm 2 năm|Simulate two years",
      "Đợi 10 năm|Wait ten years"
    ],
    "correct": 0,
    "explanation": "Dưới 5 năm dùng inception.|Shorter than five years uses inception."
  },
  {
    "id": "eth-gips-09",
    "group": "GIPS",
    "unit": "client-duties",
    "tag": "Assets",
    "question": "Portfolio 2 triệu thuộc 2 composite. Total firm assets?|Portfolio 2m in 2 composites. Contribution to total firm assets?",
    "options": [
      "4 triệu|4 million",
      "0",
      "2 triệu|2 million"
    ],
    "correct": 2,
    "explanation": "Không đếm trùng.|Do not double count."
  }
]];
  chapters.ethics['client-duties'].refs=[...new Set([...(chapters.ethics['client-duties'].refs||[]),'gipsIntro','gipsFirm','gipsVerify'])];
  chapters.ethics['ethical-framework'].sections.push(...[
  {
    "title": "Ethics — Role, facts, duty và remedy|Ethics — Role, facts, duty and remedy",
    "text": "Xác định role, duty, facts đã biết lúc quyết định, phân biệt requirement và recommended procedure, rồi chọn hành động phù hợp. Không chọn phương án nghiêm nhất chỉ vì nghiêm. Nhận MNPI ngoài ý muốn, dừng lệnh và hỏi compliance không tự chứng minh misuse. Luật và Code: tuân yêu cầu nghiêm hơn khi có khác biệt.|Identify role, duties, facts known at decision time, distinguish requirements from recommendations, then assess conduct and remedies. The harshest answer is not automatically correct. Accidentally receiving MNPI and stopping trades to consult compliance does not establish misuse. Follow stricter governing requirements."
  },
  {
    "title": "Ethics — Phân biệt các chuẩn gần nhau|Ethics — Distinguishing adjacent standards",
    "text": "I(B) independence, VI(A) tránh/disclose conflict, IV(B) written consent cho benefit xung đột employer. III(A) lợi ích khách, III(B) fair dealing, III(C) suitability, VI(B) transaction priority. V(A) basis, V(B) communication, V(C) records. Một hành vi có thể vi phạm nhiều chuẩn; most directly cần chọn duty gần facts nhất.|I(B) independence, VI(A) conflict avoidance/disclosure, IV(B) written consent for conflicting benefits. III(A) client interests, III(B) fair dealing, III(C) suitability, VI(B) priority. V(A) basis, V(B) communication, V(C) records. Multiple standards may apply; most directly asks for the duty closest to the stated facts."
  },
  {
    "title": "Ethics — Case platform recommendation|Ethics — Recommendation platform case",
    "text": "Platform nhận commission, AI ưu tiên mã trả phí cao và analyst dùng rumor chưa kiểm. V(A) kiểm basis, VI(A) conflict, I(B) independence, III(C) suitability, V(B) disclosure phí/risk. Concentration cần xem liquidity và capacity; không tự là manipulation nếu không có ý định gây hiểu nhầm. Sửa objective, independent review, suitability filters, conflict register, audit trail và supervision. Remediation không chỉ thêm disclaimer.|A platform receives commissions, AI favors high-fee tickers and analysts use unchecked rumors. V(A) basis, VI(A) conflicts, I(B) independence, III(C) suitability, V(B) fee/risk disclosure. Concentration warrants liquidity and capacity review, not automatic manipulation without deceptive intent. Redesign objectives, independent review, suitability filters, conflict register, audit trail and supervision. Remediation requires more than a disclaimer."
  },
  {
    "title": "Ethics — Đánh giá 33 mục tiêu|Ethics — 33-outcome assessment",
    "text": "Mở Curriculum Coverage Map: bài 33 câu original theo 10 nhóm mục tiêu outline 2027, gợi ý 50 phút, điểm theo nhóm và giải thích. Câu GIPS riêng 9 câu. Làm không xem notes; sau chấm giải thích distractors và mở bài liên quan. Đây không phải đề chính thức, ngưỡng đỗ hoặc kiểm định độc lập.|Open Curriculum Coverage Map: 33 original questions across ten 2027 outline groups, suggested 50 minutes, group scores and explanations. Nine separate GIPS questions. Attempt without notes, then explain distractors and revisit related lessons. Not an official exam, pass threshold or independent validation."
  }
]);
  chapters.ethics['ethical-framework'].refs=[...new Set([...(chapters.ethics['ethical-framework'].refs||[]),'ethOutline'])];

  // Batch 11: Introduction to FSA, five 2027 outcome areas.
  Object.assign(sources,{
  "fsa2027": [
    "CFA Institute · 2027 outline",
    "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
  ],
  "fsaIntro": [
    "CFA Institute · FSA introduction",
    "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-financial-statement-analysis"
  ],
  "fsaSEC": [
    "SEC · Reading 10-K",
    "https://www.sec.gov/answers/reada10k.htm"
  ],
  "fsaAudit": [
    "PCAOB · Modified opinions",
    "https://pcaobus.org/oversight/standards/auditing-standards/details/AS3105"
  ],
  "fsaClean": [
    "PCAOB · Unqualified opinion",
    "https://pcaobus.org/oversight/standards/auditing-standards/details/AS3101"
  ],
  "fsaIFRS18": [
    "IFRS Foundation · IFRS 18",
    "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/"
  ]
});
  const fsaIntro=chapters.fsa.framework;
  fsaIntro.sections.push(...[
  {
    "title": "1.1 — Financial reporting và financial analysis|1.1 — Financial reporting and financial analysis",
    "text": "Financial reporting là quá trình doanh nghiệp lập và công bố thông tin tài chính theo quy định và chuẩn mực; financial analysis là quá trình người sử dụng biến dữ liệu đó thành nhận định về hiệu quả, rủi ro và giá trị. Management chịu trách nhiệm lập báo cáo; auditor đưa ý kiến độc lập; analyst chịu trách nhiệm dự báo và recommendation. Báo cáo không phải bản định giá doanh nghiệp: book equity 80 triệu không chứng minh market value 80 triệu. Equity investor hỏi dòng tiền còn lại, tăng trưởng và giá mua; credit analyst hỏi khả năng trả lãi, gốc, covenant và recovery; supplier hỏi khả năng thanh toán ngắn hạn. Cùng công ty có thể phù hợp cho chủ nợ nhưng cổ phiếu quá đắt. Phân biệt historical evidence, assumptions và forecast.|Financial reporting produces and discloses financial information under applicable requirements; financial analysis converts it into judgments about performance, risks and value. Management prepares the statements, auditors provide an independent opinion, and analysts own forecasts and recommendations. Reports are not valuations: book equity of 80m does not establish market value of 80m. Equity investors focus on residual cash flows, growth and price; credit analysts examine interest, principal, covenants and recovery; suppliers focus on near-term payment. A company can be a reasonable borrower but an overpriced stock. Separate historical evidence, assumptions and forecasts."
  },
  {
    "title": "1.2 — Financial analysis framework: sáu bước|1.2 — Financial analysis framework: six stages",
    "text": "Bước 1 đặt objective, context, horizon, audience và materiality: ví dụ có nên mua trái phiếu kỳ hạn 3 năm? Bước 2 thu thập báo cáo gốc, notes, filings, industry data và nguồn độc lập; ghi period, currency, consolidated scope và publication date. Bước 3 xử lý: common-size, growth, ratios, normalize các khoản bất thường với reconciliation; giữ bản raw. Bước 4 phân tích/diễn giải: so sánh peer, tìm driver, stress assumptions, phân biệt correlation và causation. Bước 5 báo cáo kết luận, recommendation, uncertainty, risks và assumptions rõ ràng. Bước 6 follow-up: cập nhật khi có earnings, covenant breach, restatement hoặc thay đổi giả định. Đây là vòng lặp; không bắt đầu bằng target price có sẵn rồi tìm dữ liệu ủng hộ.|Stage 1 specifies objective, context, horizon, audience and materiality, such as assessing a three-year bond. Stage 2 gathers original statements, notes, filings, industry data and independent evidence, tracking period, currency, scope and publication date. Stage 3 processes data using common-size, growth, ratios and reconciled normalizations, preserving raw figures. Stage 4 interprets drivers, peers, stressed assumptions and causal limitations. Stage 5 communicates conclusions, recommendations, uncertainty, risks and assumptions. Stage 6 follows up on earnings, covenant breaches, restatements and assumption changes. This is iterative; do not begin with a predetermined target price."
  },
  {
    "title": "1.3 — Các báo cáo và stock versus flow|1.3 — Statements and stock versus flow",
    "text": "Statement of financial position (balance sheet) là stock ณ một ngày: assets=liabilities+equity. Income statement và statement of cash flows là flow trong kỳ; không so revenue cả năm với revenue quý mà bỏ period. Statement of changes in equity nối opening equity với profit, OCI, contributions, distributions và các thay đổi khác. Notes là phần của báo cáo tài chính, không phải tài liệu tùy ý. Comprehensive income=profit or loss+OCI trong mô hình đơn giản, còn total equity change có thể khác do giao dịch chủ sở hữu. Consolidated statements gồm parent và controlled subsidiaries; non-controlling interest là phần equity của subsidiary thuộc nhà đầu tư ngoài group, không phải khoản nợ tự động.|A statement of financial position is a stock at a date: assets=liabilities+equity. Income and cash flow statements measure flows over a period; do not compare full-year and quarterly sales without adjusting periods. Changes in equity bridge opening equity through profit, OCI, owner contributions, distributions and other changes. Notes form part of financial statements. Comprehensive income combines profit or loss and OCI, while total equity changes may differ because of owner transactions. Consolidated statements include a parent and controlled subsidiaries; non-controlling interests represent outside ownership in subsidiaries, not automatically debt."
  },
  {
    "title": "1.4 — Case liên kết ba báo cáo|1.4 — Integrated statements case",
    "text": "Ví dụ đơn vị triệu, đầu kỳ cash 30, receivables 20, inventory 30, PPE 70, tổng assets 150; payables 20, debt 50, equity 80. Trong kỳ revenue 100, COGS 55, cash operating expense 20, depreciation 5, interest 4, tax 4; net income 12. Receivables tăng 10, inventory tăng 5, payables tăng 3. Giả định interest/tax đã trả, không thay đổi working capital khác: CFO=12+5−10−5+3=5. Capex cash 15, new debt 10, dividends 4: CFI=−15, CFF=6, cash cuối=26. PPE=70+15−5=80; assets cuối=26+30+35+80=171; liabilities=23+60=83, equity=80+12−4=88. Check 171=83+88. Lãi 12 không đồng nghĩa cash tăng; cash giảm 4 vì capex và funding. Phân loại interest theo giả định case, không coi là quy tắc IFRS chung.|Illustrative millions: opening cash 30, receivables 20, inventory 30 and PPE 70 give assets 150; payables 20, debt 50, equity 80. Revenue 100, COGS 55, cash operating expense 20, depreciation 5, interest 4, tax 4 give net income 12. Receivables rise 10, inventory 5, payables 3. Assume interest/tax paid and no other working capital changes: CFO=12+5−10−5+3=5. Cash capex 15, new debt 10, dividends 4: CFI=−15, CFF=6, closing cash 26. PPE=70+15−5=80; closing assets=26+30+35+80=171; liabilities=23+60=83, equity=80+12−4=88. Check 171=83+88. Profit 12 does not imply cash increased; capex and financing produce a cash decline of 4. Interest classification is a case assumption, not a universal IFRS rule."
  },
  {
    "title": "1.5 — Accounting profit, economic profit và cash flow|1.5 — Accounting profit, economic profit and cash flow",
    "text": "Accounting profit đo revenue và expense được ghi nhận theo chuẩn mực, không chỉ thu chi tiền. Economic profit trong mô hình EVA đơn giản=NOPAT−WACC×invested capital; đo kết quả sau chi phí cơ hội vốn. Ví dụ EBIT 20, tax rate 25%, NOPAT 15, invested capital đầu kỳ 120, WACC 10%, capital charge 12, economic profit 3. Nếu WACC 14% thì economic profit −1,8 dù net income dương. CFO đo cash hoạt động theo classification, FCFF còn xét capex và điều chỉnh phù hợp. Không đồng nhất economic profit với cash flow hay net income; thống nhất kỳ, capital base và tax assumption.|Accounting profit recognizes revenues and expenses under standards, not simply receipts and payments. In a simplified EVA model, economic profit=NOPAT−WACC×invested capital, reflecting capital opportunity cost. EBIT 20, tax 25%, NOPAT 15, opening invested capital 120, WACC 10% give capital charge 12 and economic profit 3. At WACC 14%, economic profit is −1.8 even with positive net income. CFO reflects operating cash flows under classification rules; FCFF additionally considers capex and appropriate adjustments. Do not equate economic profit with cash flow or net income; align period, capital base and tax assumptions."
  },
  {
    "title": "1.6 — Standard setters và regulators|1.6 — Standard setters and regulators",
    "text": "IASB phát hành IFRS Accounting Standards; FASB thiết lập US GAAP cho nongovernmental entities tại Mỹ; SEC giám sát disclosure và securities markets Mỹ, có thẩm quyền quy định reporting của registrants. IOSCO thúc đẩy hợp tác giữa securities regulators, không trực tiếp lập báo cáo hay thay cơ quan quốc gia. PCAOB giám sát kiểm toán public companies và broker-dealers thuộc phạm vi Mỹ; audit standards khác accounting standards. IFRS có thể được từng jurisdiction endorse với khác biệt thời điểm; kiểm accounting basis trong notes, không suy ra chuẩn chỉ từ quốc gia niêm yết. Foreign private issuers có thể dùng IFRS as issued by IASB theo điều kiện SEC thay vì US GAAP.|IASB issues IFRS Accounting Standards; FASB sets US GAAP for nongovernmental entities; SEC oversees US securities disclosures and markets with reporting authority over registrants. IOSCO fosters cooperation among securities regulators, not direct statement preparation or replacement of national authorities. PCAOB oversees relevant US public company and broker-dealer audits; auditing standards differ from accounting standards. Jurisdictions may endorse IFRS on different schedules; read the basis of preparation instead of inferring standards from listing location. Eligible foreign private issuers may use IFRS as issued by IASB under SEC rules instead of US GAAP."
  },
  {
    "title": "1.7 — IFRS versus US GAAP: comparability|1.7 — IFRS versus US GAAP: comparability",
    "text": "Cả hai dùng accrual accounting và yêu cầu judgment; không giản lược IFRS luôn principles còn GAAP luôn rules. Ví dụ US GAAP cho phép LIFO nếu đủ điều kiện, IFRS không; IFRS yêu cầu vốn hóa development costs khi thỏa tiêu chí IAS 38, US GAAP thường expense R&D với ngoại lệ như software; IFRS cho phép revaluation model đối với nhóm PPE phù hợp, US GAAP thông thường không. Khác biệt ảnh hưởng assets, earnings, taxes, ratios và comparability. Tạo adjustment bridge với data notes, ghi rõ khi không đủ dữ liệu; không tự bịa số để chuyển chuẩn. Các bài inventory, assets và income sẽ giải thích chi tiết cơ chế.|Both frameworks use accruals and judgment; avoid reducing IFRS to principles and GAAP to rules. US GAAP permits LIFO where applicable, IFRS does not; IFRS capitalizes development costs meeting IAS 38 criteria, whereas US GAAP generally expenses R&D with exceptions such as software; IFRS permits a revaluation model for eligible PPE classes, ordinary US GAAP does not. Differences affect assets, earnings, taxes, ratios and comparability. Build an adjustment bridge using disclosed data and flag unavailable information rather than invent conversions. Inventory, assets and income lessons develop these mechanisms."
  },
  {
    "title": "1.8 — IFRS 18 và theo dõi effective dates|1.8 — IFRS 18 and monitoring effective dates",
    "text": "IFRS 18 thay IAS 1 về presentation và disclosure, áp dụng cho annual periods bắt đầu từ 01/01/2027, cho phép áp dụng sớm. Introduces categories trong profit or loss (operating, investing, financing, income taxes, discontinued operations), required subtotals operating profit và profit before financing and income taxes (có ngoại lệ áp dụng liên quan specified main business activities), disclosures management-defined performance measures (MPMs), aggregation/disaggregation. Không đánh đồng IFRS 18 operating profit với EBITDA hay mọi EBIT cũ; classification phụ thuộc business activities. Kiểm first adoption, comparative restatement và reconciliation; không áp chuẩn mới tự động cho dữ liệu lịch sử. Với CFA, dùng convention của curriculum năm thi khi đề chỉ định.|IFRS 18 replaces IAS 1 for presentation and disclosure for annual periods starting on or after 1 January 2027, with early adoption permitted. It introduces profit-or-loss categories (operating, investing, financing, income taxes, discontinued operations), operating profit and profit before financing and income taxes subtotals (subject to applicable specified-main-business-activity exceptions), disclosures for management-defined performance measures (MPMs), and aggregation/disaggregation requirements. Do not equate IFRS 18 operating profit with EBITDA or every historical EBIT definition; classification depends on business activities. Check adoption, restated comparatives and reconciliation; do not apply new presentation automatically to historic reports. Use exam-year conventions when specified."
  },
  {
    "title": "1.9 — Regulatory filings và EDGAR|1.9 — Regulatory filings and EDGAR",
    "text": "US domestic public issuers thường có Form 10-K annual comprehensive report với audited financial statements, Form 10-Q quarterly report với interim statements thường unaudited nhưng được review theo yêu cầu, Form 8-K current report cho specified events. Foreign private issuers thường dùng 20-F và 6-K; proxy statement DEF 14A có compensation, governance và voting information. Annual report gửi cổ đông có thể khác 10-K, earnings release không thay filing. EDGAR là kho SEC; XBRL hỗ trợ trích xuất nhưng phải kiểm tags, scaling, fiscal period, amendment và original source. Không xem filing date là balance sheet date; tránh look-ahead bias khi backtest.|US domestic public issuers generally file annual Form 10-K with audited financial statements, quarterly Form 10-Q with usually unaudited interim statements subject to review requirements, and Form 8-K for specified events. Foreign private issuers commonly use 20-F and 6-K; DEF 14A proxy statements provide compensation, governance and voting information. A shareholder annual report may differ from the 10-K; earnings releases do not replace filings. EDGAR is the SEC repository; XBRL helps extraction but check tags, scaling, fiscal period, amendments and the original source. Filing date is not balance-sheet date; avoid look-ahead bias."
  },
  {
    "title": "1.10 — Footnotes và supplementary information|1.10 — Footnotes and supplementary information",
    "text": "Financial statement notes giải thích recognition, measurement, significant judgments, estimates, segment data, debt maturity, commitments, contingencies, related parties, pensions và subsequent events. Ví dụ debt 100 nhưng maturity schedule cho thấy 70 đáo hạn trong 12 tháng; analyst phải kiểm classification, refinancing, covenant và cash access. Segment disclosure giúp tách growth của các business; consolidated margin cao có thể che division đang lỗ. Supplementary schedules bổ sung chi tiết nhưng không phải mọi dữ liệu ngoài statements đều audited. Tìm note reference, reconcile tổng, đọc accounting policy và thay đổi estimate trước khi dùng ratio.|Financial statement notes explain recognition, measurement, significant judgments, estimates, segments, debt maturities, commitments, contingencies, related parties, pensions and subsequent events. Debt of 100 with 70 due within 12 months calls for classification, refinancing, covenant and cash-access checks. Segment information distinguishes business drivers; consolidated margins can mask a losing division. Supplementary schedules add detail but not everything outside statements is audited. Follow note references, reconcile totals, and check policies and estimation changes before using ratios."
  },
  {
    "title": "1.11 — Management commentary, MD&A và non-GAAP|1.11 — Management commentary, MD&A and non-GAAP",
    "text": "MD&A giải thích results, liquidity, capital resources, trends, uncertainty và critical estimates theo phạm vi yêu cầu; management's narrative hữu ích nhưng có incentives. Non-GAAP measures như adjusted EBITDA có thể hữu ích nếu consistent, transparent và reconciled; không tự là audited GAAP metric. Ví dụ reported operating profit 20, management cộng lại restructuring 3 và stock compensation 5 để ra adjusted 28; kiểm vì sao loại, cash/noncash và recurrence. Nếu restructuring xuất hiện 4 năm liên tiếp, không mặc định nonrecurring. So disclosure với notes, cash flow và peer; IFRS 18 MPM scope không bao gồm mọi non-GAAP metric.|MD&A discusses results, liquidity, capital resources, trends, uncertainties and critical estimates within applicable requirements; management narratives are informative but incentivized. Non-GAAP measures such as adjusted EBITDA can help when consistent, transparent and reconciled; they are not automatically audited GAAP metrics. Reported operating profit 20 plus restructuring 3 and stock compensation 5 yields adjusted 28; assess justification, cash effects and recurrence. Four consecutive years of restructuring should not automatically be treated as nonrecurring. Compare notes, cash flow and peers; IFRS 18 MPM scope does not cover every non-GAAP metric."
  },
  {
    "title": "1.12 — Audit assurance, materiality và internal controls|1.12 — Audit assurance, materiality and internal controls",
    "text": "Financial statement audit cung cấp reasonable assurance về absence of material misstatement do fraud/error, không absolute assurance. Auditor dùng risk assessment, evidence, sampling và judgment; management vẫn chịu trách nhiệm báo cáo. Audit materiality xét cả định lượng và tính chất; khoản nhỏ có thể trọng yếu khi che covenant breach. Unmodified opinion (US unqualified) không bảo đảm không fraud, không bảo đảm profitability hoặc khả năng trả nợ. Internal control over financial reporting (ICFR) là hệ thống giảm rủi ro misstatement; audit opinion về ICFR nếu áp dụng là ý kiến khác với financial statements. Kiểm independence, scope, date, entity và applicable framework.|A financial statement audit provides reasonable, not absolute, assurance against material misstatements due to fraud or error. Auditors use risk assessment, evidence, sampling and judgment; management remains responsible. Audit materiality reflects size and nature; a small amount concealing a covenant breach may matter. An unmodified (US unqualified) opinion does not guarantee no fraud, profits or solvency. Internal control over financial reporting (ICFR) reduces misstatement risk; an ICFR audit opinion when applicable is distinct from the statement opinion. Check independence, scope, date, entity and reporting framework."
  },
  {
    "title": "1.13 — Bốn audit opinions và cách đọc|1.13 — Four audit opinions and interpretation",
    "text": "Theo mô hình ISA-style: unmodified khi báo cáo phù hợp trên phương diện trọng yếu; qualified khi identified misstatement hoặc possible effect của thiếu evidence là material nhưng not pervasive; adverse khi identified misstatement material và pervasive; disclaimer khi không đủ evidence và possible effects material/pervasive (các chuẩn cụ thể có điều kiện riêng). US PCAOB gọi clean opinion là unqualified và dùng tiêu chí reporting tương ứng; không coi wording hai hệ giống hệt. Ví dụ inventory 15% assets không kiểm được và không pervasive: qualified có thể phù hợp; records bị mất trên nhiều khoản trọng yếu: disclaimer có thể phù hợp; doanh thu giả pervasive đã được xác định: adverse. Không xếp disclaimer giống adverse: một bên thiếu basis để opine, một bên có basis kết luận sai.|Under an ISA-style framework: unmodified when statements are fairly presented in material respects; qualified for a material but not pervasive identified misstatement or possible effect of insufficient evidence; adverse for identified material and pervasive misstatement; disclaimer when insufficient evidence could have material and pervasive effects (specific standards provide additional conditions). US PCAOB calls a clean opinion unqualified and applies its own reporting criteria; wording is not identical. Unverified inventory limited in scope may warrant qualification; lost records across major areas may warrant disclaimer; established pervasive fictitious revenue may warrant adverse opinion. Disclaimer is lack of a basis to opine, not the same as an adverse conclusion."
  },
  {
    "title": "1.14 — Going concern, KAM/CAM và subsequent events|1.14 — Going concern, KAM/CAM and subsequent events",
    "text": "Going concern là cơ sở hoạt động tiếp tục, không lời hứa doanh nghiệp sống mãi. Material uncertainty/substantial doubt về going concern có thể được báo riêng mà opinion vẫn unmodified nếu disclosure phù hợp theo chuẩn áp dụng. Key audit matters (KAM, ISA) và critical audit matters (CAM, PCAOB) nêu vấn đề kiểm toán quan trọng theo định nghĩa riêng; không tự là modified opinion hay fraud finding. Ví dụ goodwill impairment có valuation uncertainty lớn, CAM/KAM có thể nêu cách audit xử lý. Subsequent events cần xét xảy ra trước hay sau reporting date và có cung cấp evidence về conditions tại ngày báo cáo; phân biệt adjusting event và non-adjusting disclosure. Analyst kiểm cả sự kiện sau audit date.|Going concern is the continuing-operation basis, not a promise of survival. Material uncertainty or substantial doubt may be separately reported with an unmodified opinion when disclosures are adequate under applicable standards. Key audit matters (ISA) and critical audit matters (PCAOB) identify significant audit issues under distinct definitions, not necessarily modified opinions or fraud findings. Goodwill valuation uncertainty may be a KAM/CAM. Subsequent events depend on timing and whether they provide evidence of conditions at the reporting date; distinguish adjustment from non-adjusting disclosure. Analysts also check events after the audit date."
  },
  {
    "title": "1.15 — Alternative information sources và triangulation|1.15 — Alternative information sources and triangulation",
    "text": "Ngoài annual/interim statements, dùng earnings calls, investor presentations, regulatory notices, industry reports, economic data, competitors, supplier/customer interviews hợp lệ và alternative data. Source hierarchy không tuyệt đối: audited numbers có assurance nhưng historical, regulator data độc lập nhưng lag, management guidance forward-looking và có bias. Triangulation: issuer nói volumes tăng 20%, kiểm revenue=price×volume, market shipment data, inventory và receivables; khác biệt có thể do scope, pricing, timing chứ không tự fraud. Ghi source date, methodology, license, MNPI restrictions, uncertainty. Không dùng dữ liệu bí mật trọng yếu để trade; liên hệ Ethics II(A) và V(A).|Beyond annual/interim statements use earnings calls, investor presentations, regulatory notices, industry reports, economic data, peers, lawful supplier/customer interviews and alternative data. Source hierarchy is contextual: audited numbers are historical, regulator data may lag, management guidance is forward-looking and incentivized. Triangulate claimed 20% volume growth with price×volume revenue, industry shipments, inventory and receivables; differences may reflect scope, price or timing, not necessarily fraud. Record date, methods, licensing, MNPI constraints and uncertainty. Do not trade on material nonpublic information; connect Ethics II(A) and V(A)."
  },
  {
    "title": "1.16 — Reporting quality versus earnings quality|1.16 — Reporting quality versus earnings quality",
    "text": "Reporting quality hỏi báo cáo faithfully represents kinh tế, compliant, transparent và decision-useful không. Earnings quality hỏi kết quả underlying business có bền vững, cash-backed và tạo giá trị không. Company báo trung thực loss 20 vì demand giảm có reporting quality cao nhưng results yếu. Company báo lãi cao bằng revenue premature có reporting quality thấp. Red flags như CFO thấp hơn net income, receivables tăng nhanh hơn sales, frequent adjustments, auditor changes là điểm điều tra, không proof. Case ở trên CFO/NI=5/12=41,7%; kiểm collection và inventory build trước kết luận. Phân tích reporting quality đầy đủ sẽ là lượt riêng.|Reporting quality concerns faithful, compliant, transparent and decision-useful reporting. Earnings quality concerns sustainability, cash support and value creation of underlying results. An honestly reported demand-driven loss of 20 may have high reporting quality but weak results. Premature revenue can create high reported profit with poor reporting quality. Low CFO relative to income, faster receivables growth, repeated adjustments and auditor changes warrant investigation, not proof. In the earlier case CFO/NI=5/12=41.7%; examine collections and inventory before concluding. Full reporting-quality analysis follows in a separate batch."
  }
]);
  fsaIntro.practice=[...(fsaIntro.practice||[]),...[
  {
    "id": "q2027-fsa1-01",
    "los": 1,
    "question": "Bước đầu khi được giao đánh giá bond 3 năm?|First step when asked to assess a three-year bond?",
    "options": [
      "Tính target price trước|Compute target price first",
      "Đặt objective, context và horizon|Define objective, context and horizon",
      "Chọn peer có return cao|Choose highest-return peer"
    ],
    "correct": 1,
    "explanation": "Framework bắt đầu từ câu hỏi quyết định.|The framework begins with the decision objective."
  },
  {
    "id": "q2027-fsa1-02",
    "los": 1,
    "question": "Sau khi công bố recommendation, công ty breach covenant. Bước nào?|After recommendation, the company breaches a covenant. Which stage?",
    "options": [
      "Follow-up và đánh giá lại|Follow-up and reassessment",
      "Không cần làm gì|No action",
      "Chỉ sửa font|Change font only"
    ],
    "correct": 0,
    "explanation": "Phân tích là vòng lặp.|Analysis is iterative."
  },
  {
    "id": "q2027-fsa1-03",
    "los": 1,
    "question": "Raw data khác kỳ và currency. Làm gì trước khi so ratio?|Raw data differ in period and currency. Before comparing ratios?",
    "options": [
      "So trực tiếp|Compare directly",
      "Xóa dữ liệu gốc|Delete raw data",
      "Chuẩn hóa scope/kỳ/đơn vị, lưu raw|Align scope/period/units and preserve raw"
    ],
    "correct": 2,
    "explanation": "Processing tạo comparability.|Processing improves comparability."
  },
  {
    "id": "q2027-fsa1-04",
    "los": 1,
    "question": "Case đầu kỳ cash 30, CFO 5, CFI −15, CFF 6. Cash cuối?|Opening cash 30, CFO 5, CFI −15, CFF 6. Closing cash?",
    "options": [
      "34",
      "26",
      "36"
    ],
    "correct": 1,
    "explanation": "30+5−15+6=26.|30+5−15+6=26."
  },
  {
    "id": "q2027-fsa1-05",
    "los": 1,
    "question": "Net income 12, depreciation 5, AR +10, inventory +5, AP +3. CFO?|Net income 12, depreciation 5, AR +10, inventory +5, AP +3. CFO?",
    "options": [
      "5",
      "25",
      "−5"
    ],
    "correct": 0,
    "explanation": "12+5−10−5+3=5, giả định không điều chỉnh khác.|12+5−10−5+3=5, no other adjustments."
  },
  {
    "id": "q2027-fsa1-06",
    "los": 1,
    "question": "Equity đầu 80, profit 12, dividend 4, không OCI/owner changes khác. Cuối?|Opening equity 80, profit 12, dividend 4, no OCI/other changes. Closing?",
    "options": [
      "96",
      "84",
      "88"
    ],
    "correct": 2,
    "explanation": "80+12−4=88.|80+12−4=88."
  },
  {
    "id": "q2027-fsa1-07",
    "los": 2,
    "question": "Credit analyst quan tâm nhất?|Credit analyst's primary concern?",
    "options": [
      "Logo công ty|Company logo",
      "Khả năng trả lãi và gốc|Interest and principal repayment capacity",
      "Chỉ EPS tăng|EPS growth alone"
    ],
    "correct": 1,
    "explanation": "Credit tập trung nghĩa vụ và downside.|Credit focuses on obligations and downside."
  },
  {
    "id": "q2027-fsa1-08",
    "los": 2,
    "question": "Book equity 80 có chứng minh market value 80?|Does book equity 80 establish market value 80?",
    "options": [
      "Không, valuation phụ thuộc cash flows/risk|No, valuation depends on cash flows/risk",
      "Có theo accounting equation|Yes by accounting equation",
      "Có nếu audited|Yes if audited"
    ],
    "correct": 0,
    "explanation": "Book value khác market value.|Book value differs from market value."
  },
  {
    "id": "q2027-fsa1-09",
    "los": 2,
    "question": "EBIT 20, tax 25%, capital 120, WACC 10%. Economic profit?|EBIT 20, tax 25%, capital 120, WACC 10%. Economic profit?",
    "options": [
      "15",
      "12",
      "3"
    ],
    "correct": 2,
    "explanation": "20×0.75−120×0.10=3.|20×0.75−120×0.10=3."
  },
  {
    "id": "q2027-fsa1-10",
    "los": 2,
    "question": "Với case trên WACC 14%, economic profit?|Same case with WACC 14%, economic profit?",
    "options": [
      "1.8",
      "−1.8",
      "15"
    ],
    "correct": 1,
    "explanation": "15−16.8=−1.8.|15−16.8=−1.8."
  },
  {
    "id": "q2027-fsa1-11",
    "los": 2,
    "question": "CFO 5, net income 12. Nhận định?|CFO 5, net income 12. Interpretation?",
    "options": [
      "Điều tra working capital, không kết luận fraud ngay|Investigate working capital, not automatic fraud",
      "Chắc chắn fraud|Definitely fraud",
      "CFO luôn phải bằng NI|CFO must equal NI"
    ],
    "correct": 0,
    "explanation": "Accrual và cash timing khác nhau.|Accrual and cash timing differ."
  },
  {
    "id": "q2027-fsa1-12",
    "los": 2,
    "question": "Doanh nghiệp báo lỗ trung thực vì demand giảm. Reporting quality?|Company honestly reports demand-driven loss. Reporting quality?",
    "options": [
      "Luôn thấp vì lỗ|Always low due to loss",
      "Chỉ phụ thuộc giá cổ phiếu|Depends only on share price",
      "Có thể cao dù results yếu|May be high despite weak results"
    ],
    "correct": 2,
    "explanation": "Reporting quality khác results quality.|Reporting quality differs from results quality."
  },
  {
    "id": "q2027-fsa1-13",
    "los": 3,
    "question": "Muốn đọc audited annual statements của US domestic issuer. Nguồn?|Audited annual statements for US domestic issuer. Source?",
    "options": [
      "Form 8-K luôn|Always Form 8-K",
      "Form 10-K",
      "Social media"
    ],
    "correct": 1,
    "explanation": "10-K có annual audited statements.|10-K includes annual audited statements."
  },
  {
    "id": "q2027-fsa1-14",
    "los": 3,
    "question": "Muốn xem thay đổi auditor sau annual filing. Nguồn thích hợp?|Auditor change after annual filing. Relevant source?",
    "options": [
      "Form 8-K",
      "Chỉ statement of equity|Only equity statement",
      "Chỉ chart giá|Only price chart"
    ],
    "correct": 0,
    "explanation": "8-K báo specified events.|8-K reports specified events."
  },
  {
    "id": "q2027-fsa1-15",
    "los": 3,
    "question": "Debt 100, 70 đáo hạn trong 12 tháng. Nguồn kiểm?|Debt 100, 70 matures within 12 months. Where to check?",
    "options": [
      "Logo auditor|Auditor logo",
      "Chỉ EPS|EPS alone",
      "Debt maturity notes và liquidity disclosures|Debt maturity notes and liquidity disclosures"
    ],
    "correct": 2,
    "explanation": "Notes cung cấp maturity và covenant context.|Notes provide maturity and covenant context."
  },
  {
    "id": "q2027-fsa1-16",
    "los": 3,
    "question": "Auditor có đủ evidence xác định material pervasive misstatement theo ISA-style. Opinion?|Sufficient evidence of material pervasive misstatement under ISA-style framework. Opinion?",
    "options": [
      "Disclaimer",
      "Adverse",
      "Unmodified"
    ],
    "correct": 1,
    "explanation": "Adverse dựa vào established misstatement.|Adverse reflects established misstatement."
  },
  {
    "id": "q2027-fsa1-17",
    "los": 3,
    "question": "Thiếu evidence rộng khắp, possible effects material/pervasive. Opinion ISA-style?|Widespread evidence limitation, possible material/pervasive effects. ISA-style opinion?",
    "options": [
      "Disclaimer",
      "Adverse luôn|Always adverse",
      "Unmodified"
    ],
    "correct": 0,
    "explanation": "Disclaimer khác kết luận báo cáo sai.|Disclaimer differs from adverse conclusion."
  },
  {
    "id": "q2027-fsa1-18",
    "los": 3,
    "question": "Clean opinion bảo đảm doanh nghiệp không phá sản?|Does a clean opinion guarantee solvency?",
    "options": [
      "Có trong 1 năm|Yes for one year",
      "Có nếu Big Four|Yes if Big Four",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Audit assurance không phải credit guarantee.|Audit assurance is not a credit guarantee."
  },
  {
    "id": "q2027-fsa1-19",
    "los": 4,
    "question": "Chuẩn nào không cho LIFO?|Which framework prohibits LIFO?",
    "options": [
      "US GAAP",
      "IFRS",
      "Cả hai đều cho|Both allow"
    ],
    "correct": 1,
    "explanation": "IFRS cấm LIFO; US GAAP có thể cho phép.|IFRS prohibits LIFO; US GAAP may permit it."
  },
  {
    "id": "q2027-fsa1-20",
    "los": 4,
    "question": "IFRS 18 bắt buộc cho annual periods bắt đầu từ?|IFRS 18 mandatory for annual periods beginning when?",
    "options": [
      "1 January 2027",
      "1 January 2025",
      "1 January 2030"
    ],
    "correct": 0,
    "explanation": "Áp dụng sớm được phép.|Early application is permitted."
  },
  {
    "id": "q2027-fsa1-21",
    "los": 4,
    "question": "IFRS 18 operating profit có luôn bằng historical EBITDA?|Does IFRS 18 operating profit always equal historical EBITDA?",
    "options": [
      "Có|Yes",
      "Chỉ cần currency giống|If currency matches",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Definition và classification khác nhau.|Definitions and classifications differ."
  },
  {
    "id": "q2027-fsa1-22",
    "los": 4,
    "question": "Hai firm khác chuẩn; thiếu note để convert. Cách làm?|Two firms use different standards; conversion notes unavailable. Approach?",
    "options": [
      "Ước ngẫu nhiên để cân|Invent balancing figure",
      "Nêu limitation, không bịa adjustment|Disclose limitation; do not invent adjustment",
      "Bỏ qua khác biệt|Ignore differences"
    ],
    "correct": 1,
    "explanation": "Comparability cần evidence.|Comparability requires evidence."
  },
  {
    "id": "q2027-fsa1-23",
    "los": 4,
    "question": "Ai phát hành IFRS Accounting Standards?|Who issues IFRS Accounting Standards?",
    "options": [
      "IASB",
      "SEC",
      "PCAOB"
    ],
    "correct": 0,
    "explanation": "IASB standard setter; SEC/PCAOB khác vai trò.|IASB sets standards; SEC/PCAOB have different roles."
  },
  {
    "id": "q2027-fsa1-24",
    "los": 4,
    "question": "US GAAP R&D và IFRS qualifying development costs khác nhau. Analyst cần?|US GAAP R&D and IFRS qualifying development differ. Analyst should?",
    "options": [
      "Coi mọi R&D luôn asset|Treat all R&D as assets",
      "Coi mọi R&D luôn cash loss|Treat all R&D as cash losses",
      "Rà recognition, asset và profit effects|Review recognition, asset and profit effects"
    ],
    "correct": 2,
    "explanation": "Khác biệt policy ảnh hưởng ratios.|Policy differences affect ratios."
  },
  {
    "id": "q2027-fsa1-25",
    "los": 5,
    "question": "Management claim volume +20%. Kiểm độc lập thế nào?|Management claims volume +20%. How to cross-check?",
    "options": [
      "Tin vì CEO nói|Trust CEO alone",
      "Industry shipments, pricing, revenue, inventory|Industry shipments, pricing, revenue and inventory",
      "Chỉ nhìn ticker|Look only at ticker"
    ],
    "correct": 1,
    "explanation": "Triangulation tìm corroboration và scope effects.|Triangulation checks corroboration and scope effects."
  },
  {
    "id": "q2027-fsa1-26",
    "los": 5,
    "question": "Backtest dùng 10-K công bố tháng 3 như đã biết 31/12. Bias?|Backtest treats March 10-K as known on Dec 31. Bias?",
    "options": [
      "Look-ahead bias",
      "Survivorship bias luôn|Always survivorship bias",
      "Không có bias|No bias"
    ],
    "correct": 0,
    "explanation": "Dùng publication date thực tế.|Use actual publication date."
  },
  {
    "id": "q2027-fsa1-27",
    "los": 5,
    "question": "Adjusted operating profit 28, reported 20. Điều chỉnh 3+5 lặp lại nhiều năm. Cách xử lý?|Adjusted operating profit 28, reported 20. Addbacks 3+5 recur for years. Approach?",
    "options": [
      "Tự coi toàn bộ one-off|Assume all one-off",
      "Chỉ dùng adjusted|Use adjusted only",
      "Rà recurrence và reconciliation|Review recurrence and reconciliation"
    ],
    "correct": 2,
    "explanation": "Non-GAAP không tự là sustainable earnings.|Non-GAAP is not automatically sustainable earnings."
  },
  {
    "id": "q2027-fsa1-28",
    "los": 5,
    "question": "XBRL ghi 1000 với scale khác filing. Nên?|XBRL shows 1000 with scale differing from filing. Action?",
    "options": [
      "Tin API tuyệt đối|Trust API absolutely",
      "Đối chiếu units, tag, period với filing gốc|Check units, tag and period against original filing",
      "Nhân 100 ngẫu nhiên|Multiply randomly by 100"
    ],
    "correct": 1,
    "explanation": "Data extraction cần validation.|Extracted data needs validation."
  },
  {
    "id": "q2027-fsa1-29",
    "los": 5,
    "question": "Analyst nhận merger MNPI khi phỏng vấn supplier. Được trade?|Analyst receives merger MNPI in supplier interview. Trade?",
    "options": [
      "Không dựa trên MNPI|No trading based on MNPI",
      "Có nếu nguồn ngoài công ty|Yes if outside company",
      "Có nếu không ghi tên nguồn|Yes if anonymous"
    ],
    "correct": 0,
    "explanation": "Ethics II(A) vẫn áp dụng.|Ethics II(A) still applies."
  },
  {
    "id": "q2027-fsa1-30",
    "los": 5,
    "question": "Earnings call và audited statements khác scope. Nên?|Earnings call and audited statements differ in scope. What to do?",
    "options": [
      "Luôn chọn số cao hơn|Always choose higher figure",
      "Tự kết luận fraud|Automatically conclude fraud",
      "Reconcile scope, period và definitions|Reconcile scope, period and definitions"
    ],
    "correct": 2,
    "explanation": "Khác biệt cần giải thích bằng evidence.|Explain differences using evidence."
  }
]];
  fsaIntro.refs=[...new Set([...(fsaIntro.refs||[]),...["fsa2027","fsaIntro","fsaSEC","fsaAudit","fsaClean","fsaIFRS18"]])];

  // Batch 12: income statement analysis.
  Object.assign(sources,{"fsaIncome":["CFA Institute · Income statements","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-income-statements"],"fsaIFRS15":["IFRS 15","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/"],"fsaIAS33":["IAS 33","https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/"],"fsaErrata27":["CFA Institute · 2027 errata","https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf"]});
  const income=chapters.fsa['revenue-tax'];income.sections.push(...[
  {
    "title": "2.1 — Cấu trúc báo cáo kết quả kinh doanh|2.1 — Income statement anatomy",
    "text": "Revenue trừ COGS ra gross profit; trừ operating expenses và cộng/trừ các khoản thích hợp ra operating profit. Sau financing, tax và khoản khác theo framework ra net income. EBITDA không phải CFO, depreciation không phải cash outflow hiện tại nhưng capex cần tiền. Phân biệt parent income, NCI, ordinary-holder earnings. IFRS 18 có subtotals riêng, không đồng nhất mọi EBIT với operating profit.|Revenue less cost of sales gives gross profit; operating expenses and applicable items lead to operating profit. Financing, tax and other classified amounts lead to net income. EBITDA is not CFO: depreciation is noncash today but capex consumes cash. Distinguish parent income, NCI and ordinary-holder earnings. IFRS 18 subtotals differ from some historical EBIT definitions."
  },
  {
    "title": "2.2 — Năm bước ghi nhận doanh thu|2.2 — IFRS 15 / ASC 606",
    "text": "Trong scope: contract có quyền, payment terms, commercial substance, commitment và collectibility theo chuẩn; xác định distinct performance obligations; xác định transaction price gồm variable consideration có constraint; phân bổ relative standalone selling prices (trừ ngoại lệ); ghi nhận khi/as transfer of control. Invoice và cash receipt không tự xác định revenue. Threshold collectibility có khác biệt giữa IFRS và US GAAP; leases và instruments có chuẩn riêng.|Within scope: identify contracts with rights, payment terms, commercial substance, commitment and collectibility; identify distinct performance obligations; determine transaction price including constrained variable consideration; allocate relative standalone selling prices (subject to exceptions); recognize upon/as transfer of control. Invoice or cash timing does not establish revenue. Collectibility thresholds differ; leases and instruments have separate standards."
  },
  {
    "title": "2.3 — Phân bổ gói dịch vụ|2.3 — Bundle allocation",
    "text": "Distinct đòi khách hưởng lợi riêng hoặc cùng nguồn lực sẵn có và promise separately identifiable. Máy+support một năm giá 900, SSP 800 và 400: máy 600, support 300. Thu trước 900: cash và contract liability +900. Giao máy chuyển control: revenue 600, liability còn 300; support đều ghi 25/tháng. Không dồn toàn discount vào máy nếu không có căn cứ ngoại lệ.|Distinct means separately beneficial and separately identifiable in the contract. Device plus annual support costs 900; SSPs 800 and 400: allocate 600 and 300. Prepayment raises cash and contract liability by 900. Device control transfer recognizes 600, remaining liability 300; even support recognizes 25 monthly. Do not allocate all discount to one item without grounds for an exception."
  },
  {
    "title": "2.4 — Ghi nhận tại thời điểm hoặc theo thời gian|2.4 — Point-in-time and over-time recognition",
    "text": "Over time khi khách đồng thời nhận/tiêu thụ benefits, kiểm soát asset khi tạo ra, hoặc không alternative use và có enforceable right to payment cho performance đến nay. Nếu không, point in time khi control chuyển; xem possession, title, payment right, risks/rewards, acceptance. Receivable unconditional ngoài thời gian; contract asset còn conditional; contract liability là obligation giao hàng/dịch vụ khi consideration nhận hoặc đến hạn.|Over time when benefits are simultaneously consumed, the customer controls work in progress, or no alternative use and enforceable right to payment for work to date exist. Otherwise recognize at a point in time when control transfers; consider possession, title, payment right, risks/rewards and acceptance. Receivable is unconditional apart from time; contract asset remains conditional; contract liability is an obligation to transfer for consideration received or due."
  },
  {
    "title": "2.5 — Tiến độ hợp đồng và điều chỉnh lũy kế|2.5 — Cost-to-cost and cumulative catch-up",
    "text": "Contract 1.000, expected costs 800, incurred 200: nếu over time và cost-to-cost phản ánh progress thì progress 25%, revenue 250, gross profit 50. Bill 180 chưa thu: AR 180 và contract asset 70 nếu quyền còn conditional. Sau đó cost incurred lũy kế 400, total estimate 1.000: cumulative revenue 400; kỳ này revenue 150, cost 200, loss 50. Dùng cumulative catch-up; loại input không phản ánh progress theo chuẩn. Loss contracts có quy tắc riêng.|Contract 1,000, expected cost 800, incurred 200: if over-time criteria and cost-to-cost faithfully depict progress, progress 25%, revenue 250, gross profit 50. Billing 180 unpaid gives AR 180 and contract asset 70 if conditional. Revised cumulative cost 400 and total estimate 1,000 yield cumulative revenue 400; current revenue 150, cost 200, loss 50. Use cumulative catch-up; exclude inputs not depicting progress as required. Loss contracts have separate rules."
  },
  {
    "title": "2.6 — Hoàn hàng, giá biến đổi và bảo hành|2.6 — Returns, variable consideration and warranties",
    "text": "Expected value hoặc most likely amount tùy predictive method, constraint chống significant reversal. Bán 100 sản phẩm giá 10, cost 6, dự kiến 5 trả lại, recover đủ: revenue 950, refund liability 50, COGS 570, recovery asset 30, gross profit 380. Assurance-only warranty thường provision; separate service warranty là performance obligation. Cập nhật estimate, không nhầm refund với bad debt.|Use expected value or most likely amount as predictive and constrain significant reversals. Sell 100 units at 10, cost 6, expect five returned at full recovery: revenue 950, refund liability 50, COGS 570, recovery asset 30, gross profit 380. Assurance-only warranties generally require provisions; distinct service warranties are performance obligations. Update estimates; refunds differ from bad debts."
  },
  {
    "title": "2.7 — Bên chính, đại lý và giao hàng đặc biệt|2.7 — Principal, agent, consignment and bill-and-hold",
    "text": "Principal kiểm soát good/service trước transfer, agent thu xếp cung cấp. Khách trả 100, supplier nhận 80: principal revenue 100/COGS 80; agent revenue 20, không COGS 80. Cùng gross profit 20 nhưng margin 20% và 100%. Consignment chưa chắc chuyển control; bill-and-hold cần lý do thực chất, hàng identified/ready và không redirect được. Upfront fee không tự là distinct service.|Principal controls the specified good/service before transfer; agent arranges supply. Customer pays 100, supplier gets 80: principal revenue 100/COGS 80; agent revenue 20 without COGS 80. Same gross profit 20 but margins 20% and 100%. Consignment may retain control; bill-and-hold requires substantive reason, identified ready goods and no ability to redirect. Upfront fees are not automatically distinct services."
  },
  {
    "title": "2.8 — Chất lượng doanh thu|2.8 — Revenue quality and channel stuffing",
    "text": "Sales 100 lên 120, AR 20 lên 40: tăng 20% so với 100%; kiểm cutoff, aging, DSO, credit terms, returns, acquisitions. DSO=average AR/credit sales×days (total sales proxy nếu thiếu credit sales). Channel stuffing có thể đẩy doanh thu hiện tại; không kết luận fraud từ một ratio. Đối chiếu contract assets/liabilities, cash collection và volume/price.|Sales 100 to 120 and AR 20 to 40 grow 20% versus 100%; investigate cutoff, aging, DSO, credit terms, returns and acquisitions. DSO=average AR/credit sales×days (total sales proxy when credit sales unavailable). Channel stuffing can accelerate revenue; a single ratio does not prove fraud. Reconcile contract balances, collections, volume and price."
  },
  {
    "title": "2.9 — Ghi nhận chi phí|2.9 — Expense recognition and accruals",
    "text": "Expense giảm asset hoặc tăng liability làm equity giảm ngoài distributions. COGS khi inventory bán; depreciation phân bổ depreciable amount; rent khi sử dụng. Matching không cho tạo asset tùy ý. Prepaid insurance 120/12 tháng: cash −120, prepaid +120 rồi expense 10/tháng; lương earned 30 chưa trả: accrued liability +30 và expense +30, cash chưa đổi. Credit loss estimate 4 giảm net AR và profit không tự giảm cash ngay.|Expenses decrease assets or increase liabilities reducing equity apart from distributions. Recognize COGS upon sale, allocate depreciation, expense rent as consumed. Matching does not authorize arbitrary assets. Prepay insurance 120 for 12 months: cash −120, prepaid +120, then expense 10 monthly. Earned unpaid wages 30 increase accrued liability and expense without cash change. Credit-loss estimate 4 reduces net AR and profit without immediate cash change."
  },
  {
    "title": "2.10 — Vốn hóa so với ghi chi phí ngay|2.10 — Capitalization versus expensing",
    "text": "Chi 100 đầu năm, giả định đủ asset criteria, PPE life 5 năm, residual 0, straight-line, bỏ tax. Expense ngay: profit −100, asset 0, CFO −100. Capitalize PPE: profit −20, asset 80, CFI −100, CFO không chịu khoản này. So expense, năm 1 profit/equity/assets cao hơn 80, CFO cao hơn 100, CFI thấp hơn 100, total cash bằng nhau. Năm 2–5 mỗi năm depreciation 20 so với 0; cumulative expense 100 cả hai. ROA/ROE phụ thuộc cả tử/mẫu. Không được tùy chọn trái chuẩn.|Spend 100 at start, assumed eligible PPE, life five years, residual zero, straight-line, no tax. Expense: profit −100, asset zero, CFO −100. Capitalize: profit −20, asset 80, CFI −100, no CFO outflow for this purchase. Relative to expense year-one profit/equity/assets higher by 80, CFO higher by 100, CFI lower by 100, equal total cash. Years 2–5 depreciation 20 versus zero. Total expense 100 both. ROA/ROE depend on numerator and denominator. Recognition is not elective contrary to standards."
  },
  {
    "title": "2.11 — Lãi vay vốn hóa và đính chính 2027|2.11 — Borrowing costs and 2027 errata",
    "text": "IAS 23 vốn hóa borrowing costs trực tiếp attributable cho qualifying asset khi đủ điều kiện. Lãi cash 10, không depreciation kỳ này, bỏ tax: capitalizing tăng pretax profit/asset 10 so expense. Giả định capitalized interest CFI, expensed interest CFO: expensing làm CFI tăng 10 (ít âm), CFO giảm 10, CFF không đổi. CFA errata 04/08/2026 sửa hướng CFI ở ví dụ. Không áp chung US GAAP: interest paid thường CFO kể cả capitalized; IFRS cần xem chuẩn/version, IFRS 18 sửa IAS 7. IFRS expense research, capitalize qualifying development; US GAAP thường expense R&D trừ ngoại lệ như software.|IAS 23 capitalizes directly attributable borrowing costs of qualifying assets when criteria are met. Paid interest 10, no current depreciation or tax: capitalization raises pretax income/assets 10. Assume capitalized interest CFI and expensed interest CFO: expensing raises CFI 10 (less negative), lowers CFO 10, leaves CFF unchanged. CFA 4 Aug 2026 erratum corrects CFI direction in its example. Not universal US GAAP: interest paid generally CFO including capitalized interest; IFRS requires applicable version, including IFRS 18 amendments to IAS 7. IFRS expenses research and capitalizes qualifying development; US GAAP generally expenses R&D with exceptions such as software."
  },
  {
    "title": "2.12 — Khoản bất thường và hoạt động ngừng|2.12 — Unusual items and discontinued operations",
    "text": "IFRS 5 discontinued operations đòi disposed/held-for-sale component là major business/geography, coordinated plan tương ứng hoặc subsidiary mua để resale. Trình bày after-tax riêng. Continuing pretax 100 gồm asset gain 20, tax 25%, discontinued after-tax loss 10: NI 65, continuing 75, normalized continuing 60 nếu loại gain và thuế tương ứng. Không trừ loss hai lần. Repeated restructuring không tự nonrecurring; IFRS/US GAAP không dùng extraordinary items category hiện hành.|IFRS 5 discontinued operations require a disposed/held-for-sale component representing a major business/geography, corresponding coordinated disposal plan or subsidiary acquired for resale. Separate after-tax presentation. Continuing pretax 100 includes asset gain 20, tax 25%, discontinued after-tax loss 10: NI 65, continuing 75, normalized continuing 60 after removing gain and tax effect. Do not deduct discontinued loss twice. Repeated restructuring is not automatically nonrecurring; current IFRS/US GAAP do not use extraordinary-item classification."
  },
  {
    "title": "2.13 — Chính sách, ước tính và sai sót|2.13 — Policy, estimate and error",
    "text": "Policy change thường retrospective application trừ transition/impracticability. Estimate change từ thông tin mới prospective kỳ hiện tại/tương lai. Material prior error retrospective restatement trừ impracticability. PPE carrying 60 sau 2 năm, remaining life mới 4 năm, residual 0: depreciation 15/năm, không sửa 20/năm trước. Quên depreciation dù thông tin đã có là error.|Policy changes generally require retrospective application except transition/impracticability. Estimate changes from new information apply prospectively. Material prior-period errors require retrospective restatement unless impracticable. PPE carrying 60 after two years, new remaining life four years, residual zero: depreciation 15 yearly without revising prior 20. Omitted depreciation despite available information is an error."
  },
  {
    "title": "2.14 — EPS cơ bản và cổ phần bình quân|2.14 — Basic EPS and weighted shares",
    "text": "Basic EPS=(parent income−preferred dividend adjustments)/weighted-average ordinary shares. Parent income 120, cumulative equity preference dividend kỳ 10 dù chưa declared, opening shares 100, issue 40 ngày 1/4, buyback 20 ngày 1/10: weighted shares 125, EPS 110/125=0,88. Noncumulative trừ declared dividend kỳ; không trừ lại dividend đã là expense. Stock splits/bonus issues điều chỉnh share counts hồi tố; treasury shares không outstanding.|Basic EPS=(parent income−preferred dividend adjustments)/weighted-average ordinary shares. Parent income 120, cumulative equity preference dividend 10 even if undeclared, opening 100 shares, issue 40 April 1, repurchase 20 Oct 1: weighted 125, EPS 110/125=0.88. Noncumulative dividends deducted when declared for period; do not double-count expensed dividends. Splits/bonus issues retrospectively adjust share counts; treasury shares are not outstanding."
  },
  {
    "title": "2.15 — EPS pha loãng: giả định chuyển đổi|2.15 — If-converted method",
    "text": "Potential ordinary shares tạo complex structure. If-converted giả định conversion đầu kỳ hoặc issuance date muộn hơn. Convertible debt cộng after-tax interest và adjustment liên quan, tăng weighted shares; convertible preferred cộng dividend đã trừ. Earnings 100/shares 50=2; interest 10 tax 25% thêm 10 shares: 107,5/60=1,7917. Nếu chỉ thêm 2 shares incremental EPS 3,75, antidilutive. Dùng actual tax effect nếu khác statutory.|Potential ordinary shares create complex structures. If-converted assumes conversion at period start or later issue date. Debt adds after-tax interest and related adjustments and weighted conversion shares; preferred adds back deducted dividends. Earnings 100/shares 50=2; interest 10, tax 25%, 10 shares: 107.5/60=1.7917. Only two shares means incremental EPS 3.75, antidilutive. Use actual tax effects if different from statutory rate."
  },
  {
    "title": "2.16 — Options và warrants|2.16 — Treasury stock method",
    "text": "Giả định exercise, proceeds repurchase theo average market price. 10 options strike 6, average 10: proceeds 60, repurchase 6, incremental shares 4; EPS 100/54=1,8519. Strike 12 > average 10 thì loại. Không dùng closing price. Share-based payment có thể include giá trị future services trong proceeds; ví dụ đơn giản bỏ qua.|Assume exercise and repurchase at average market price. Ten options strike 6, average 10: proceeds 60, repurchase six, incremental shares four; EPS 100/54=1.8519. Strike 12 above average 10 is excluded. Do not use closing price. Share-based payments may include future-service value in assumed proceeds; simplified example ignores it."
  },
  {
    "title": "2.17 — Thứ tự pha loãng và kỳ lỗ|2.17 — Sequential dilution and losses",
    "text": "Xếp theo incremental earnings/share tăng dần; dùng continuing operations ordinary earnings làm control number theo IAS 33. Basic 100/50=2; options thêm 10 shares: 100/60=1,6667; A add 6 earnings và 5 shares: 106/65=1,6308. B add 9 và 5, incremental 1,8: loại vì cao hơn 1,6308 dù thấp hơn basic 2. Kỳ continuing loss, options thêm shares thường antidilutive vì giảm magnitude loss/share. Contingent shares có điều kiện riêng. Round cuối.|Rank by increasing incremental earnings/share; IAS 33 uses continuing-operations ordinary earnings as control number. Basic 100/50=2; options add 10 shares: 100/60=1.6667; A adds six earnings and five shares: 106/65=1.6308. B adds nine and five, incremental 1.8: exclude because above 1.6308 despite below basic 2. With continuing losses, ordinary options usually reduce loss-per-share magnitude and are antidilutive. Contingent shares have separate conditions. Round at end."
  },
  {
    "title": "2.18 — Tỷ trọng báo cáo và cầu nối biên lợi nhuận|2.18 — Common-size income statement and margin bridge",
    "text": "Năm 1 revenue 100, COGS 60, opex 25, interest 5, tax 2,5; NI 7,5. Năm 2 revenue 120, COGS 78, opex 27, interest 5, tax 2,5; NI 7,5. Gross margin 40%→35%, operating 15%→12,5%, net 7,5%→6,25%. Revenue +20%, NI flat. EBIT bridge +20−18−2=0. Coverage EBIT/interest=3 cả hai theo case. Common-size chia revenue; growth chia prior nếu meaningful, không chia 0. Margin giảm 5 percentage points không phải 5% relative. Điều chỉnh gross/net revenue và capitalization khi so peer.|Year one revenue 100, COGS 60, opex 25, interest 5, tax 2.5; NI 7.5. Year two revenue 120, COGS 78, opex 27, interest 5, tax 2.5; NI 7.5. Gross margin 40%→35%, operating 15%→12.5%, net 7.5%→6.25%. Revenue grows 20%, NI flat. EBIT bridge +20−18−2=0. Coverage EBIT/interest=3 both under case definition. Common-size divides by revenue; growth divides by meaningful prior base, never zero. Five percentage points differs from 5% relative. Adjust gross/net revenue and capitalization for comparisons."
  }
]);income.practice=[...(income.practice||[]),...[
  {
    "id": "q2027-fsa2-01",
    "los": 1,
    "question": "Bundle 900, SSP 800/400. Allocate máy?|Bundle 900, SSP 800/400. Device allocation?",
    "options": [
      "800",
      "600",
      "300"
    ],
    "correct": 1,
    "explanation": "900×800/1200=600.|900×800/1200=600."
  },
  {
    "id": "q2027-fsa2-02",
    "los": 1,
    "question": "Thu 900 trước performance. Entry?|Receive 900 before performance. Entry?",
    "options": [
      "Cash +900, contract liability +900",
      "Revenue +900",
      "AR +900"
    ],
    "correct": 0,
    "explanation": "Chưa chuyển control.|No control transfer yet."
  },
  {
    "id": "q2027-fsa2-03",
    "los": 1,
    "question": "Contract 1000, cost 200/800, over time. Revenue?|Contract 1000, cost 200/800, over time. Revenue?",
    "options": [
      "200",
      "800",
      "250"
    ],
    "correct": 2,
    "explanation": "1000×200/800=250.|1000×200/800=250."
  },
  {
    "id": "q2027-fsa2-04",
    "los": 1,
    "question": "Cumulative revenue 250→400. Period revenue?|Cumulative revenue 250→400. Period revenue?",
    "options": [
      "400",
      "150",
      "250"
    ],
    "correct": 1,
    "explanation": "400−250=150.|400−250=150."
  },
  {
    "id": "q2027-fsa2-05",
    "los": 1,
    "question": "100 units giá 10, expected returns 5. Revenue?|100 units price 10, expected returns 5. Revenue?",
    "options": [
      "950",
      "1000",
      "50"
    ],
    "correct": 0,
    "explanation": "95×10=950.|95×10=950."
  },
  {
    "id": "q2027-fsa2-06",
    "los": 1,
    "question": "Agent thu 100, remits 80. Revenue?|Agent collects 100, remits 80. Revenue?",
    "options": [
      "100",
      "80",
      "20"
    ],
    "correct": 2,
    "explanation": "Agent ghi net fee.|Agent recognizes net fee."
  },
  {
    "id": "q2027-fsa2-07",
    "los": 2,
    "question": "Prepay 120/12 tháng. Monthly expense?|Prepay 120 for 12 months. Monthly expense?",
    "options": [
      "120",
      "10",
      "0"
    ],
    "correct": 1,
    "explanation": "120/12=10.|120/12=10."
  },
  {
    "id": "q2027-fsa2-08",
    "los": 2,
    "question": "Wages 30 earned unpaid. Effects?|Wages 30 earned unpaid. Effects?",
    "options": [
      "Expense +30, liability +30, cash unchanged",
      "Cash −30",
      "Asset +30"
    ],
    "correct": 0,
    "explanation": "Accrual ghi obligation trước cash.|Accrual recognizes obligation before cash."
  },
  {
    "id": "q2027-fsa2-09",
    "los": 2,
    "question": "PPE 100, life 5, residual 0, full year. Closing asset?|PPE 100, life 5, residual 0, full year. Closing asset?",
    "options": [
      "100",
      "20",
      "80"
    ],
    "correct": 2,
    "explanation": "100−20=80.|100−20=80."
  },
  {
    "id": "q2027-fsa2-10",
    "los": 2,
    "question": "Cash capitalization vs expensing, bỏ tax. Total cash difference?|Cash capitalization vs expensing, no tax. Total cash difference?",
    "options": [
      "100",
      "0",
      "80"
    ],
    "correct": 1,
    "explanation": "Classification khác, total giống.|Classification differs, total equal."
  },
  {
    "id": "q2027-fsa2-11",
    "los": 2,
    "question": "Capitalized interest 10 CFI, expensed interest CFO theo giả định. Expensing đổi CFI?|Assume capitalized interest 10 CFI, expensed CFO. Expensing changes CFI?",
    "options": [
      "+10",
      "−10",
      "0"
    ],
    "correct": 0,
    "explanation": "CFI ít âm hơn.|CFI less negative."
  },
  {
    "id": "q2027-fsa2-12",
    "los": 2,
    "question": "IFRS research cost không thỏa development criteria. Treatment?|IFRS research costs not meeting development criteria. Treatment?",
    "options": [
      "Capitalize",
      "Ignore",
      "Expense"
    ],
    "correct": 2,
    "explanation": "Research expense; development phải đủ criteria.|Research expensed; development must meet criteria."
  },
  {
    "id": "q2027-fsa2-13",
    "los": 3,
    "question": "Continuing pretax 100, tax 25%, discontinued after-tax loss 10. NI?|Continuing pretax 100, tax 25%, discontinued after-tax loss 10. NI?",
    "options": [
      "75",
      "65",
      "85"
    ],
    "correct": 1,
    "explanation": "75−10=65.|75−10=65."
  },
  {
    "id": "q2027-fsa2-14",
    "los": 3,
    "question": "Continuing pretax 100 gồm gain 20, tax 25%. Normalized continuing NI?|Continuing pretax 100 includes gain 20, tax 25%. Normalized continuing NI?",
    "options": [
      "60",
      "75",
      "65"
    ],
    "correct": 0,
    "explanation": "80×.75=60.|80×.75=60."
  },
  {
    "id": "q2027-fsa2-15",
    "los": 3,
    "question": "Restructuring lặp 4 năm. Tự động one-off?|Restructuring repeats four years. Automatically one-off?",
    "options": [
      "Có|Yes",
      "Chỉ nếu cash|Only if cash",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Kiểm recurrence.|Assess recurrence."
  },
  {
    "id": "q2027-fsa2-16",
    "los": 3,
    "question": "Carrying 60, revised life 4, residual 0. Depreciation?|Carrying 60, revised life 4, residual 0. Depreciation?",
    "options": [
      "20",
      "15",
      "12"
    ],
    "correct": 1,
    "explanation": "60/4=15.|60/4=15."
  },
  {
    "id": "q2027-fsa2-17",
    "los": 3,
    "question": "Material error do quên depreciation. Treatment?|Material error from omitted depreciation. Treatment?",
    "options": [
      "Retrospective restatement (subject to exceptions)",
      "Prospective estimate",
      "Ignore"
    ],
    "correct": 0,
    "explanation": "Error khác estimate.|Error differs from estimate."
  },
  {
    "id": "q2027-fsa2-18",
    "los": 3,
    "question": "Bán một máy nhỏ không phải major line. Discontinued operation?|Sell small machine, not major line. Discontinued operation?",
    "options": [
      "Luôn|Always",
      "Nếu có gain|If gain",
      "Không tự động|Not automatically"
    ],
    "correct": 2,
    "explanation": "Criteria riêng.|Specific criteria apply."
  },
  {
    "id": "q2027-fsa2-19",
    "los": 4,
    "question": "Parent income 120, cumulative pref 10, weighted shares 125. Basic EPS?|Parent income 120, cumulative pref 10, weighted shares 125. Basic EPS?",
    "options": [
      "0.96",
      "0.88",
      "1.1"
    ],
    "correct": 1,
    "explanation": "110/125=.88.|110/125=.88."
  },
  {
    "id": "q2027-fsa2-20",
    "los": 4,
    "question": "100 opening shares, issue 40 Apr 1, buyback 20 Oct 1. Weighted shares?|100 opening shares, issue 40 Apr 1, buyback 20 Oct 1. Weighted shares?",
    "options": [
      "125",
      "120",
      "140"
    ],
    "correct": 0,
    "explanation": "100+30−5=125.|100+30−5=125."
  },
  {
    "id": "q2027-fsa2-21",
    "los": 4,
    "question": "Earnings 100, shares 50, interest 10, tax 25%, convert 10 shares. Diluted EPS?|Earnings 100, shares 50, interest 10, tax 25%, convert 10 shares. Diluted EPS?",
    "options": [
      "1.6667",
      "1.8333",
      "1.7917"
    ],
    "correct": 2,
    "explanation": "107.5/60≈1.7917.|107.5/60≈1.7917."
  },
  {
    "id": "q2027-fsa2-22",
    "los": 4,
    "question": "10 options strike 6, average price 10. Incremental shares?|10 options strike 6, average price 10. Incremental shares?",
    "options": [
      "10",
      "4",
      "6"
    ],
    "correct": 1,
    "explanation": "10−60/10=4.|10−60/10=4."
  },
  {
    "id": "q2027-fsa2-23",
    "los": 4,
    "question": "Basic EPS 2, incremental EPS 3.75. Include?|Basic EPS 2, incremental EPS 3.75. Include?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Nếu có interest|If interest"
    ],
    "correct": 0,
    "explanation": "Antidilutive.|Antidilutive."
  },
  {
    "id": "q2027-fsa2-24",
    "los": 4,
    "question": "After earlier dilution 106/65, B adds earnings 9/shares 5. Include?|After earlier dilution 106/65, B adds earnings 9/shares 5. Include?",
    "options": [
      "Có vì dưới basic 2|Yes because below basic 2",
      "Include all",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "1.8 > 106/65.|1.8 > 106/65."
  },
  {
    "id": "q2027-fsa2-25",
    "los": 5,
    "question": "Revenue 120, COGS 78. Gross margin?|Revenue 120, COGS 78. Gross margin?",
    "options": [
      "65%",
      "35%",
      "42%"
    ],
    "correct": 1,
    "explanation": "42/120=.35.|42/120=.35."
  },
  {
    "id": "q2027-fsa2-26",
    "los": 5,
    "question": "Revenue 120, COGS 78, opex 27. Operating margin?|Revenue 120, COGS 78, opex 27. Operating margin?",
    "options": [
      "12.5%",
      "15%",
      "22.5%"
    ],
    "correct": 0,
    "explanation": "15/120=.125.|15/120=.125."
  },
  {
    "id": "q2027-fsa2-27",
    "los": 5,
    "question": "NI 7.5, sales 120. Net margin?|NI 7.5, sales 120. Net margin?",
    "options": [
      "7.5%",
      "12.5%",
      "6.25%"
    ],
    "correct": 2,
    "explanation": "7.5/120=.0625.|7.5/120=.0625."
  },
  {
    "id": "q2027-fsa2-28",
    "los": 5,
    "question": "Gross margin 40%→35%. Percentage-point change?|Gross margin 40%→35%. Percentage-point change?",
    "options": [
      "−12.5 pp",
      "−5 pp",
      "+5 pp"
    ],
    "correct": 1,
    "explanation": "35−40=−5.|35−40=−5."
  },
  {
    "id": "q2027-fsa2-29",
    "los": 5,
    "question": "Revenue +20, COGS +18, opex +2. EBIT change?|Revenue +20, COGS +18, opex +2. EBIT change?",
    "options": [
      "0",
      "20",
      "−20"
    ],
    "correct": 0,
    "explanation": "20−18−2=0.|20−18−2=0."
  },
  {
    "id": "q2027-fsa2-30",
    "los": 5,
    "question": "Sales 100→120, AR 20→40. Kết luận?|Sales 100→120, AR 20→40. Conclusion?",
    "options": [
      "Chắc chắn fraud|Definitely fraud",
      "Bỏ qua|Ignore",
      "Kiểm collections/cutoff|Investigate collections/cutoff"
    ],
    "correct": 2,
    "explanation": "Red flag không phải proof.|A red flag is not proof."
  }
]];income.refs=[...new Set([...(income.refs||[]),...["fsaIncome","fsaIFRS15","fsaIAS33","fsaErrata27"]])];

  // Batch 13: balance sheet analysis.
  Object.assign(sources,{"fsaBalance":["CFA Institute · Balance sheets","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-balance-sheets"],"fsaIAS38":["IAS 38","https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/"],"fsaIFRS3":["IFRS 3","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/"],"fsaIAS36":["IAS 36","https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/"],"fsaIFRS9":["IFRS 9","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/"],"fsaIFRS7":["IFRS 7","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-7-financial-instruments-disclosures/"],"fsaIAS37":["IAS 37","https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/"],"fsaCovenants":["IFRS · Covenants","https://www.ifrs.org/news-and-events/news/2022/10/iasb-amends-accounting-standard-to-improve-information-about-long-term-debt-with-covenants/"],"fsaIFRS16":["IFRS 16","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"]});
  const bs=chapters.fsa['assets-debt'];bs.sections.push(...[
  {
    "title": "3.1 — Bản chất bảng cân đối|3.1 — Balance sheet: recognition and measurement",
    "text": "Asset là economic resource hiện tại do entity kiểm soát từ past events; liability là present obligation chuyển economic resource từ past events. Equity là residual interest, không phải tiền mặt sẵn có. Recognition còn phụ thuộc chuẩn áp dụng; không phải mọi resource kinh tế đều ghi asset. Historical cost, amortized cost, fair value và recoverable amount khác nhau. Ví dụ brand tự xây mạnh nhưng không ghi riêng trên bảng cân đối; khoản debt 100 có thể market value 90. Book value không phải market value hay liquidation proceeds. Xem legal ownership, control, restrictions, liens và notes.|An asset is a present economic resource controlled as a result of past events; a liability is a present obligation to transfer an economic resource from past events. Equity is residual interest, not available cash. Recognition depends on applicable standards; not every economic resource is recognized. Historical cost, amortized cost, fair value and recoverable amount differ. A strong internally built brand may be unrecognized; debt carrying amount 100 may have market value 90. Book value is not market or liquidation value. Inspect control, restrictions, liens and disclosures."
  },
  {
    "title": "3.2 — Tài sản vô hình và quyền sở hữu trí tuệ|3.2 — Intangible assets and intellectual property",
    "text": "IAS 38 intangible asset là identifiable nonmonetary asset không physical substance; identifiable nếu separable hoặc phát sinh từ contractual/legal rights. Ví dụ patent bảo vệ invention, trademark bảo vệ dấu hiệu thương hiệu, copyright bảo vệ tác phẩm, license cấp quyền theo contract. Goodwill không phải identifiable intangible riêng thuộc IAS 38. Phải xem control, benefits và measurement theo chuẩn; nhân viên giỏi, reputation, customer loyalty không tự tạo recognized asset. Prepaid service hoặc SaaS access không tự là software asset; xem control of underlying resource. Separability không đòi firm thực tế có kế hoạch bán.|IAS 38 intangibles are identifiable nonmonetary assets without physical substance, identifiable through separability or contractual/legal rights. Patents protect inventions, trademarks identify brands, copyrights protect works, licenses grant contractual rights. Goodwill is not a separately identifiable IAS 38 asset. Assess control, benefits and measurement; trained staff, reputation and loyalty do not automatically qualify. A service prepayment or SaaS access is not automatically a software asset; assess control of the resource. Separability does not require an actual sale plan."
  },
  {
    "title": "3.3 — Mua riêng và tự phát triển|3.3 — Purchased versus internally developed intangibles",
    "text": "Purchased patent giá 100, directly attributable preparation cost 10: initial cost 110 nếu đủ điều kiện; general training/advertising thường expense. IAS 38 research expense; development capitalize từ ngày chứng minh đủ 6 điều kiện: technical feasibility, intention to complete, ability to use/sell, probable future benefits, resources, reliable measurement. Research 20, development trước đủ criteria 15, sau đủ 60: expense 35, asset 60; không reinstate 35. Internally generated brand, publishing titles, customer lists tương tự không ghi asset theo IAS 38. US GAAP thường expense R&D, ngoại lệ phần mềm và quy tắc chuyên biệt. Acquisition có thể nhận diện customer relationships/brand riêng dù target trước đó không ghi.|Purchased patent 100 plus directly attributable preparation 10 gives cost 110 if eligible; general training/advertising usually expensed. IAS 38 research is expensed; development capitalized from the date all six criteria are met: technical feasibility, intention to complete, ability to use/sell, probable future benefits, resources and reliable measurement. Research 20, pre-qualification development 15, qualifying later development 60: expense 35, asset 60; no reinstatement of 35. Internally generated brands, publishing titles and similar customer lists are unrecognized under IAS 38. US GAAP generally expenses R&D, with software and other specific exceptions. Acquisition may recognize identifiable brands/customer relationships previously absent from target books."
  },
  {
    "title": "3.4 — Thời hạn sử dụng và công bố|3.4 — Useful life, amortization and disclosures",
    "text": "Finite useful life: amortize từ available for use theo pattern consumption, straight-line nếu không xác định đáng tin; residual thường 0 trừ ngoại lệ. Patent cost 110, life 5, residual 0: expense 22/năm, cuối năm 1 asset 88. Indefinite useful life không có foreseeable limit, không đồng nghĩa vĩnh viễn; không amortize, annual impairment test và khi có indicator. Reassess life; chuyển finite khi có căn cứ, xử lý estimate prospectively và test impairment. IAS 38 revaluation chỉ khi active market, hiếm. Đọc gross carrying amount, accumulated amortization/impairment, additions, disposals, useful lives, R&D expense và restrictions. So firm mua IP với firm tự phát triển cần normalize cẩn trọng.|Finite lives are amortized from availability for use in the consumption pattern, straight-line if not reliably determinable; residual is usually zero subject to exceptions. Patent cost 110, five years, zero residual: annual expense 22, year-one carrying amount 88. Indefinite life means no foreseeable limit, not infinite life; no amortization, annual impairment and indicator testing. Reassess life; supported finite-life changes are prospective estimates with impairment assessment. IAS 38 revaluation requires an active market, rare for intangibles. Review gross carrying amounts, accumulated amortization/impairment, additions, disposals, useful lives, R&D expense and restrictions. Compare purchased versus internally developed IP cautiously."
  },
  {
    "title": "3.5 — Goodwill và phân bổ giá mua|3.5 — Goodwill and purchase price allocation",
    "text": "Trong business combination IFRS 3, goodwill=consideration transferred + NCI measured + fair value previously held interest − acquisition-date identifiable net assets measured under IFRS 3. Giả định mua 100% business giá 150, identifiable assets 180, liabilities 60: net assets 120, goodwill 30. Trong 180 có customer relationship nhận diện 25; không gộp tất cả vào goodwill. Goodwill phản ánh synergies và benefits chưa nhận diện riêng, không phải cash dự trữ. Nếu mua asset group không phải business, không áp goodwill business combination. Internally generated goodwill không ghi nhận. Acquisition costs thông thường expense riêng; issuance costs theo chuẩn liên quan.|Under IFRS 3 business combinations, goodwill=consideration transferred + measured NCI + fair value of previously held interest − acquisition-date identifiable net assets measured under IFRS 3. Buy 100% of a business for 150, identifiable assets 180, liabilities 60: net assets 120, goodwill 30. If assets include identifiable customer relationships of 25, do not bury them in goodwill. Goodwill reflects synergies and unidentifiable benefits, not cash reserves. Asset acquisitions that are not businesses do not use business-combination goodwill. Internally generated goodwill is not recognized. Acquisition-related costs generally expensed; issuance costs follow relevant standards."
  },
  {
    "title": "3.6 — Goodwill toàn phần, một phần và mua rẻ|3.6 — Full and partial goodwill, bargain purchase",
    "text": "Acquirer mua 80% giá 96, net identifiable assets 100, NCI fair value 24: full goodwill=96+24−100=20. Nếu chọn proportionate NCI 20 cho present ownership interests đủ điều kiện IFRS 3: partial goodwill=96+20−100=16. US GAAP thông thường full goodwill. Goodwill measurement phụ thuộc NCI option và không tự cho thấy acquisition tốt/xấu. Mua 100% giá 85 với net assets 100: reassess measurements và identification trước, rồi bargain purchase gain 15 vào profit/loss nếu xác nhận. Không ghi negative goodwill liability. Acquisition valuation xem purchase price, contingent consideration, net debt và future cash flows.|Acquire 80% for 96, identifiable net assets 100, NCI fair value 24: full goodwill=96+24−100=20. If eligible present ownership NCI is measured proportionately at 20 under IFRS 3: partial goodwill=96+20−100=16. US GAAP generally uses full goodwill. The NCI option affects goodwill and does not establish deal quality. Buy 100% for 85 with net assets 100: reassess identification and measurement, then recognize confirmed bargain gain 15 in profit/loss. Do not record negative goodwill as a liability. Assess price, contingent consideration, net debt and future cash flows."
  },
  {
    "title": "3.7 — Suy giảm goodwill và đơn vị tạo tiền|3.7 — Goodwill impairment and cash-generating units",
    "text": "IFRS goodwill phân bổ cho CGU/group hưởng synergy, annual test và khi indicator. Recoverable amount=max(value in use, fair value less costs of disposal). CGU carrying 160 gồm goodwill 30; recoverable 135: loss 25 giảm goodwill còn 5, assets/equity giảm 25 trước tax, expense 25, không cash outflow ngay. Loss vượt goodwill phân bổ asset khác subject to floors. Goodwill impairment không reversal theo IAS 36; tài sản khác có điều kiện reversal riêng. US GAAP public-company goodwill testing dùng reporting unit và fair value framework khác; private-company alternatives có thể amortize. Không cộng impairment lại vào valuation mà bỏ evidence về cash-flow deterioration.|IFRS allocates goodwill to benefiting CGUs/groups, tests annually and on indicators. Recoverable amount=max(value in use, fair value less costs of disposal). CGU carrying 160 including goodwill 30, recoverable 135: loss 25 reduces goodwill to five, assets/equity down 25 before tax, expense 25, no immediate cash outflow. Excess losses allocate to other assets subject to floors. IAS 36 prohibits goodwill impairment reversal; other assets have separate reversal rules. US GAAP public-company testing uses reporting units and a different fair-value framework; private-company alternatives may amortize. Do not add impairment back to valuation while ignoring evidence of cash-flow deterioration."
  },
  {
    "title": "3.8 — Công cụ tài chính: phạm vi và ghi nhận|3.8 — Financial instruments: scope and initial recognition",
    "text": "Financial instrument là contract tạo financial asset ở một entity và financial liability hoặc equity ở entity khác. Cash, receivable, bond holding, equity investment thường là financial assets; inventory/PPE/prepaid service không phải vì không có contractual right to cash. Issued ordinary shares thường equity; redeemable preferred có thể liability theo substance. IFRS 9 recognize khi thành party to contractual provisions; initial fair value, cộng/trừ directly attributable transaction costs nếu không FVTPL (trade receivable có ngoại lệ transaction price). FVTPL transaction costs thường expense. Derecognition asset khi rights expire hoặc transfer đáp ứng criteria; liability khi extinguished. Không nhầm financial asset sale với collateralized borrowing.|A financial instrument is a contract creating a financial asset for one entity and financial liability or equity for another. Cash, receivables, bond holdings and equity investments are typically financial assets; inventory/PPE/service prepayments are not contractual cash rights. Ordinary shares issued generally equity; redeemable preferred may be liability by substance. IFRS 9 recognizes when party to contractual provisions; initially fair value adjusted for direct transaction costs if not FVTPL (qualifying trade receivables use transaction price). FVTPL transaction costs generally expensed. Assets derecognized when rights expire or qualifying transfer occurs, liabilities when extinguished. Distinguish asset sales from collateralized borrowing."
  },
  {
    "title": "3.9 — Phân loại IFRS 9|3.9 — IFRS 9 classification: business model and SPPI",
    "text": "Debt-type asset: hold to collect + SPPI → amortized cost; collect and sell + SPPI → debt FVOCI; còn lại FVTPL, subject to permitted designations. SPPI xét contractual principal/interest, gồm time value, credit risk, basic lending costs/risk và margin; equity-linked payoff thường không SPPI. Business model ở cấp portfolio management, không phải ý định tùy ý từng bond. Reclassify affected debt assets chỉ khi business model thực sự đổi, hiếm; không đổi vì giá giảm. Equity investments thường FVTPL; eligible non-trading equity có irrevocable initial FVOCI election. Derivatives thường FVTPL trừ hedge accounting phù hợp. Investments in subsidiaries/associates có scope riêng.|Debt-type assets: hold to collect + SPPI → amortized cost; collect and sell + SPPI → debt FVOCI; otherwise FVTPL, subject to permitted designations. SPPI assesses principal and interest including time value, credit risk, basic lending costs/risks and margin; equity-linked payoffs usually fail. Business model is portfolio-level management rather than arbitrary intent for one bond. Reclassify affected debt assets only on genuine business-model change, rare; not because price fell. Equity investments generally FVTPL, with irrevocable initial FVOCI election for eligible non-trading equity. Derivatives generally FVTPL absent applicable hedge accounting. Subsidiary/associate interests have separate scope."
  },
  {
    "title": "3.10 — Giá trị phân bổ và lãi suất thực tế|3.10 — Amortized cost and effective interest",
    "text": "Bond mua 95, face 100, coupon cash 4, effective interest rate giả định 6% (minh họa một kỳ, không xác định maturity): interest income 5,7, discount accretion 1,7, gross amortized cost cuối 96,7. Nếu fair value cuối 92, không mark toàn bộ chênh lệch thị trường vào P/L tại amortized cost; ECL đánh giá riêng. Với liability cùng số liệu, interest expense 5,7 và carrying tăng 1,7. Premium amortization ngược lại. EIR chiết khấu estimated contractual cash flows theo quy tắc chuẩn về initial carrying amount; không dùng coupon thay EIR. Xem effective interest, maturity, credit allowance và fair-value disclosures.|Bond bought for 95, face 100, cash coupon four, assumed EIR 6% (one-period illustration without specified maturity): interest income 5.7, discount accretion 1.7, closing gross amortized cost 96.7. If fair value is 92, the entire market-value difference is not marked through P/L at amortized cost; assess ECL separately. For a matching liability, expense 5.7 and carrying amount rises 1.7. Premium amortization works oppositely. EIR discounts estimated contractual cash flows to initial carrying amount under applicable rules; coupon is not EIR. Inspect interest, maturity, allowances and fair-value disclosure."
  },
  {
    "title": "3.11 — FVOCI trái phiếu và cổ phiếu khác nhau|3.11 — Debt FVOCI versus equity FVOCI versus FVTPL",
    "text": "Giả định mua asset 100, fair value 108, không interest/dividends/FX/impairment/cost. FVTPL: asset +8, P/L +8; debt FVOCI: asset +8, OCI +8, cumulative gain recycle vào P/L khi derecognize; eligible equity FVOCI: asset +8, OCI +8, không recycle vào P/L khi bán (có thể chuyển trong equity); dividends thường P/L trừ trường hợp rõ là recovery of investment cost. Debt FVOCI vẫn ghi EIR interest và ECL trong P/L; equity FVOCI không áp ECL. US GAAP debt HTM amortized cost, AFS FVOCI-like, trading FVTPL-like; equity investments trong ASC 321 thường fair value qua net income, ngoại lệ measurement alternative đủ điều kiện. Không map IFRS categories máy móc.|Buy at 100, fair value 108, no interest/dividends/FX/impairment/cost. FVTPL: asset +8, P/L +8; debt FVOCI: asset +8, OCI +8, cumulative gain recycled to P/L upon derecognition; eligible equity FVOCI: asset +8, OCI +8, no P/L recycling on sale (transfer within equity permitted); dividends generally P/L unless clearly recovery of investment cost. Debt FVOCI retains EIR interest and ECL in P/L; equity FVOCI has no ECL model. US GAAP debt HTM amortized cost, AFS FVOCI-like, trading FVTPL-like; ASC 321 equity investments generally fair value through net income, with eligible measurement-alternative exceptions. Categories are not identical across frameworks."
  },
  {
    "title": "3.12 — Tổn thất tín dụng dự kiến|3.12 — Expected credit losses and disclosures",
    "text": "IFRS 9 ECL áp cho các exposure thuộc scope, gồm amortized-cost debt và debt FVOCI. Stage 1 thường 12-month ECL (lifetime shortfalls từ defaults có thể trong 12 tháng); stage 2 khi significant increase in credit risk dùng lifetime ECL; stage 3 credit-impaired lifetime ECL, interest thường trên net amortized cost. Trade receivables simplified approach dùng lifetime ECL theo điều kiện. Minh họa PD 2%, LGD 50%, EAD 100, bỏ discount: ECL 1 (mô hình một scenario đơn giản; thực tế probability-weighted discounted shortfalls và forward-looking). Gross AR 100, allowance 1, net 99. Debt FVOCI allowance ghi OCI, không trừ thêm khỏi fair-value carrying amount. Xem credit, liquidity, market risk, maturity và fair-value hierarchy disclosures; Level 3 input không tự là fraud.|IFRS 9 ECL covers eligible exposures including amortized-cost debt and debt FVOCI. Stage 1 generally 12-month ECL (lifetime shortfalls from defaults possible within 12 months); stage 2 lifetime ECL after significant credit-risk increase; stage 3 credit-impaired lifetime ECL, interest generally on net amortized cost. Simplified trade-receivable approach uses lifetime ECL as applicable. Illustrative PD 2%, LGD 50%, EAD 100, no discount: ECL one (single scenario; actual model uses probability-weighted discounted shortfalls and forward-looking information). Gross AR 100, allowance one, net 99. Debt FVOCI allowance recognized in OCI without additional deduction from fair-value carrying amount. Review credit/liquidity/market risks, maturities and fair-value hierarchy; Level 3 inputs are not automatic fraud."
  },
  {
    "title": "3.13 — Phân loại nợ ngắn và dài hạn|3.13 — Current versus non-current and covenants",
    "text": "Current asset/liability xét operating cycle, trading, 12 tháng và criteria cụ thể; inventory dùng cycle có thể current dù bán sau 12 tháng. IFRS debt non-current cần substantive right defer settlement ít nhất 12 tháng tại reporting date và không thỏa current criteria khác. Covenant phải comply vào/trước reporting date ảnh hưởng classification; covenant chỉ phải comply sau reporting date không tự đổi classification tại date, nhưng disclosures risk cần thiết theo chuẩn. Nếu breach tại date làm payable on demand, thường current trừ waiver đủ điều kiện trước/tại date. Refinancing sau date không tự sửa classification IFRS. US GAAP có khác biệt về refinancing và waiver; kiểm framework. Case assets current 90, CL 45, debt 30 chuyển current: ratio từ 2 xuống 1,2, không cash thay đổi ngay.|Current classification considers operating cycle, trading, 12 months and specific criteria; cycle inventory may be current beyond 12 months. IFRS non-current debt needs a substantive right to defer settlement at least 12 months at reporting date and no other current criterion. Covenants required on/before reporting date affect classification; covenants tested only afterwards do not themselves affect classification at that date but may require risk disclosure. Breach at date making debt payable on demand generally means current unless qualifying waiver exists by date. Later refinancing does not automatically fix IFRS classification. US GAAP refinancing and waiver rules differ. Current assets 90, CL 45, debt 30 reclassified current: ratio falls from 2 to 1.2 without immediate cash change."
  },
  {
    "title": "3.14 — Nợ dài hạn, thuê, hưu trí và thuế|3.14 — Long-term debt, leases, pensions and deferred tax",
    "text": "Long-term borrowings thường amortized cost với EIR, current portion tách. IFRS 16 lessee thường nhận ROU asset và lease liability PV payments, ngoại lệ short-term/low-value theo điều kiện; US GAAP ASC 842 operating/finance leases cũng thường on-balance-sheet nhưng expense pattern khác. Ví dụ lease PV 50: assets/liabilities +50, equity không đổi ban đầu nếu không adjustments. Defined benefit liability/asset dựa funded status và asset ceiling khi áp dụng; DTL/DTA từ temporary differences theo IAS 12, không coi DTL như bond có fixed maturity. Đọc maturity ladder, interest rates, secured/unsecured, covenant, lease terms, pension estimates và tax reversals; không cộng lease liability hai lần vào adjusted debt.|Long-term borrowings generally amortized cost using EIR, separating current portion. IFRS 16 lessees generally recognize ROU assets and PV lease liabilities, subject to short-term/low-value exemptions; US GAAP ASC 842 operating/finance leases generally also on balance sheet but expense patterns differ. Initial lease PV 50 increases assets/liabilities 50, equity unchanged absent adjustments. Defined-benefit funded status and applicable asset ceiling matter; DTL/DTA arise under IAS 12 and DTL is not a fixed-maturity bond. Review maturity ladders, rates, security, covenants, lease terms, pension assumptions and tax reversals; avoid double-counting lease liabilities."
  },
  {
    "title": "3.15 — Dự phòng và nghĩa vụ tiềm tàng|3.15 — Provisions and contingent obligations",
    "text": "IAS 37 provision khi present legal/constructive obligation từ past event, probable outflow và reliable estimate. Measure best estimate, discount nếu time value material; không lập provision cho future operating loss đơn thuần. Lawsuit probable, best estimate 12: expense và liability +12, equity −12 trước tax, chưa cash. Nếu possible obligation hoặc present obligation không probable/reliably measurable: contingent liability, disclose trừ remote, không ghi nhận theo IAS 37 (ngoại lệ chuẩn khác như IFRS 3). Contingent asset không ghi khi chưa virtually certain; disclose nếu inflow probable. US GAAP probable threshold và measurement có khác biệt. Warranty provision khác reserve equity, và bank loan-loss allowance là contra asset, không IAS 37 provision.|IAS 37 provision requires present legal/constructive obligation from past event, probable outflow and reliable estimate. Measure best estimate, discount when time value is material; no provision solely for future operating losses. Probable lawsuit with best estimate 12: expense/liability +12 and equity −12 before tax, no immediate cash. Possible obligation or present obligation lacking probable outflow/reliable measurement is contingent liability, disclosed unless remote and unrecognized under IAS 37 (other standards such as IFRS 3 have exceptions). Contingent assets unrecognized until virtually certain; disclose probable inflow. US GAAP probability and measurement differ. Warranty provision differs from equity reserves and credit-loss allowances are contra assets, not IAS 37 provisions."
  },
  {
    "title": "3.16 — Tỷ trọng bảng cân đối và thanh khoản|3.16 — Common-size and liquidity ratios",
    "text": "Case đơn vị triệu: cash 20, short-term marketable investments 10, AR 30, inventory 40, PPE 100, identifiable intangibles 20, goodwill 30; total assets 250. Current liabilities 50, noncurrent interest-bearing debt 80, other noncurrent liabilities 20, equity 100; giả định CL gồm short-term debt 10. Common-size inventory 16%, goodwill 12%, equity 40%. Current ratio=100/50=2; quick=(20+10+30)/50=1,2; cash ratio=(20+10)/50=0,6; working capital 50. Nếu daily cash expenditure 2, defensive interval=60/2=30 ngày (theo định nghĩa quick assets và cash expenditure). Không tính prepaid hay illiquid pledged assets như cash sẵn dùng; kiểm seasonality và credit access.|Illustrative millions: cash 20, short-term marketable investments 10, AR 30, inventory 40, PPE 100, identifiable intangibles 20, goodwill 30; assets 250. Current liabilities 50, noncurrent interest-bearing debt 80, other noncurrent liabilities 20, equity 100; CL includes short-term debt 10. Common-size inventory 16%, goodwill 12%, equity 40%. Current ratio=100/50=2; quick=(20+10+30)/50=1.2; cash ratio=(20+10)/50=0.6; working capital 50. Daily cash expenditure two gives defensive interval=60/2=30 days under quick-assets/cash-expenditure convention. Do not treat prepaid or illiquid pledged assets as freely available cash; examine seasonality and credit access."
  },
  {
    "title": "3.17 — Khả năng thanh toán dài hạn và đòn bẩy|3.17 — Solvency, leverage and ratio mechanics",
    "text": "Case trên interest-bearing debt=90; debt/assets=36%, debt/equity=0,9; debt/capital=90/(90+100)=47,37%; total liabilities/assets=150/250=60%, khác debt/assets. Equity multiplier cuối kỳ=250/100=2,5; trong DuPont dùng average assets/equity nhất quán. Net debt nếu trừ cash và marketable investments đủ điều kiện=60; nếu chỉ cash=70, ghi convention. Trả CL 10 bằng cash: current assets 90, CL 40, ratio 2,25 tăng dù cash giảm; nếu ratio đầu <1 thì trả cash có thể giảm ratio. Borrow long term 20 nhận cash: assets/liabilities +20, current ratio tăng nhưng debt/equity tăng. Negative equity làm D/E khó diễn giải. So sector và maturity, không gán ngưỡng chung.|Case interest-bearing debt=90; debt/assets=36%, debt/equity=0.9; debt/capital=90/(90+100)=47.37%; total liabilities/assets=150/250=60%, not debt/assets. Ending equity multiplier=250/100=2.5; DuPont uses consistent averages. Net debt after eligible cash and investments=60, or cash only=70; state convention. Pay 10 CL with cash: current assets 90, CL 40, ratio 2.25 rises although cash falls; with starting ratio below one, payment may lower it. Long-term borrowing 20 increases cash/assets/liabilities; current ratio and debt/equity rise. Negative equity makes D/E hard to interpret. Compare sectors and maturity, not universal thresholds."
  },
  {
    "title": "3.18 — Giá trị sổ sách, hữu hình và thị trường|3.18 — Book value, tangible book and market value",
    "text": "Case equity 100, không NCI/preferred, 20 ordinary shares: BVPS=5. Tangible common book equity theo convention đơn giản=100−30 goodwill−20 identifiable intangibles=50, TBVPS=2,5. Market price 8: market cap 160, P/B 1,6, P/TBV 3,2. Tangible book convention có thể điều chỉnh associated deferred tax, NCI và preferred; ghi rõ, không phải liquidation value. Goodwill impairment 25 (no tax): equity 75, goodwill 5, TBV vẫn 50 theo convention, P/B tăng nếu giá unchanged; không tự làm firm mất cash 25. Công ty software có unrecognized intangible value nên P/B cao không tự overvalued. Asset-based valuation cần fair values, liabilities, claims, disposal costs; DCF dùng future cash flows.|Case equity 100, no NCI/preferred, 20 ordinary shares: BVPS=5. Simplified tangible common book equity=100−30 goodwill−20 identifiable intangibles=50, TBVPS=2.5. Price eight: market cap 160, P/B 1.6, P/TBV 3.2. Tangible book conventions may adjust related deferred tax, NCI and preference equity; disclose, not liquidation value. Goodwill impairment 25 (no tax): equity 75, goodwill five, TBV remains 50 under this convention; P/B rises at unchanged price, with no immediate 25 cash loss. Software firms may have unrecognized intangibles, so high P/B does not establish overvaluation. Asset valuation needs fair values, claims and disposal costs; DCF uses future cash flows."
  }
]);bs.practice=[...(bs.practice||[]),...[
  {
    "id": "q2027-fsa3-01",
    "los": 1,
    "question": "Patent mua 100, trực tiếp chuẩn bị 10 đủ điều kiện. Initial cost?|Patent purchased for 100, eligible direct preparation 10. Initial cost?",
    "options": [
      "100",
      "110",
      "10"
    ],
    "correct": 1,
    "explanation": "100+10=110.|100+10=110."
  },
  {
    "id": "q2027-fsa3-02",
    "los": 1,
    "question": "Research 20, development trước đủ criteria 15, sau đủ 60. IFRS asset?|Research 20, pre-criteria development 15, qualifying later 60. IFRS asset?",
    "options": [
      "60",
      "75",
      "95"
    ],
    "correct": 0,
    "explanation": "Chỉ từ ngày đủ criteria.|Only from date criteria met."
  },
  {
    "id": "q2027-fsa3-03",
    "los": 1,
    "question": "Patent 110, life 5, residual 0, một năm đầy đủ. Carrying?|Patent 110, five-year life, zero residual, one full year. Carrying amount?",
    "options": [
      "110",
      "22",
      "88"
    ],
    "correct": 2,
    "explanation": "110−22=88.|110−22=88."
  },
  {
    "id": "q2027-fsa3-04",
    "los": 1,
    "question": "Indefinite-life intangible theo IAS 38?|Indefinite-life intangible under IAS 38?",
    "options": [
      "Amortize 5 năm|Amortize five years",
      "Không bao giờ test|Never test",
      "Không amortize; annual impairment test|No amortization; annual impairment test"
    ],
    "correct": 2,
    "explanation": "Indefinite khác infinite.|Indefinite is not infinite."
  },
  {
    "id": "q2027-fsa3-05",
    "los": 1,
    "question": "Brand tự xây theo IAS 38, có market reputation cao. Ghi riêng asset?|Internally generated brand under IAS 38 has strong reputation. Recognize separately?",
    "options": [
      "Luôn fair value|Always fair value",
      "Không|No",
      "Ghi nếu CEO muốn|If CEO wishes"
    ],
    "correct": 1,
    "explanation": "IAS 38 cấm recognition brand tự tạo.|IAS 38 prohibits internally generated brand recognition."
  },
  {
    "id": "q2027-fsa3-06",
    "los": 1,
    "question": "SaaS subscription có tự là owned software asset?|Does a SaaS subscription automatically create an owned software asset?",
    "options": [
      "Không; xét control và contract|No; assess control and contract",
      "Có mọi subscription|Yes all subscriptions",
      "Có nếu trả trước|Yes if prepaid"
    ],
    "correct": 0,
    "explanation": "Service access khác control resource.|Service access differs from resource control."
  },
  {
    "id": "q2027-fsa3-07",
    "los": 2,
    "question": "Mua 100% business giá 150, identifiable assets 180, liabilities 60. Goodwill?|Mua 100% business giá 150, identifiable assets 180, liabilities 60. Goodwill?",
    "options": [
      "30",
      "150",
      "90"
    ],
    "correct": 0,
    "explanation": "150−(180−60)=30.|150−(180−60)=30."
  },
  {
    "id": "q2027-fsa3-08",
    "los": 2,
    "question": "Mua 80% giá 96, NCI FV 24, net assets 100. Full goodwill?|Mua 80% giá 96, NCI FV 24, net assets 100. Full goodwill?",
    "options": [
      "16",
      "4",
      "20"
    ],
    "correct": 2,
    "explanation": "96+24−100=20.|96+24−100=20."
  },
  {
    "id": "q2027-fsa3-09",
    "los": 2,
    "question": "Cùng case NCI proportionate 20. Partial goodwill?|Same case, proportionate NCI 20. Partial goodwill?",
    "options": [
      "20",
      "16",
      "0"
    ],
    "correct": 1,
    "explanation": "96+20−100=16.|96+20−100=16."
  },
  {
    "id": "q2027-fsa3-10",
    "los": 2,
    "question": "Mua 100% giá 85, net assets 100, đã reassess. Bargain gain?|Buy 100% for 85, net assets 100, reassessed. Bargain gain?",
    "options": [
      "−15",
      "85",
      "15"
    ],
    "correct": 2,
    "explanation": "100−85=15.|100−85=15."
  },
  {
    "id": "q2027-fsa3-11",
    "los": 2,
    "question": "CGU carrying 160 incl goodwill 30, recoverable 135. Closing goodwill?|CGU carrying 160 incl goodwill 30, recoverable 135. Closing goodwill?",
    "options": [
      "5",
      "25",
      "30"
    ],
    "correct": 0,
    "explanation": "Loss 25 allocated to goodwill first.|Loss 25 allocated to goodwill first."
  },
  {
    "id": "q2027-fsa3-12",
    "los": 2,
    "question": "IAS 36 goodwill impairment đã ghi. Năm sau recoverable tăng, reverse?|IAS 36 goodwill impairment recognized. Recoverable amount rises next year. Reverse?",
    "options": [
      "Có toàn bộ|Yes all",
      "Không|No",
      "Có nếu cash tăng|Yes if cash rises"
    ],
    "correct": 1,
    "explanation": "Goodwill impairment không reversal.|Goodwill impairment is not reversed."
  },
  {
    "id": "q2027-fsa3-13",
    "los": 3,
    "question": "Hold to collect debt, SPPI pass, không designation. Category?|Hold-to-collect debt, passes SPPI, no designation. Category?",
    "options": [
      "Debt FVOCI",
      "Equity FVOCI",
      "Amortized cost"
    ],
    "correct": 2,
    "explanation": "Hai criteria đủ.|Both criteria met."
  },
  {
    "id": "q2027-fsa3-14",
    "los": 3,
    "question": "Collect and sell debt, SPPI pass, không designation. Category?|Collect-and-sell debt, passes SPPI, no designation. Category?",
    "options": [
      "Amortized cost",
      "Debt FVOCI",
      "Equity FVOCI"
    ],
    "correct": 1,
    "explanation": "Business model collect and sell + SPPI.|Business model collect and sell + SPPI."
  },
  {
    "id": "q2027-fsa3-15",
    "los": 3,
    "question": "Bond gross cost 95, EIR 6%, coupon 4. Closing gross cost?|Bond gross cost 95, EIR 6%, coupon 4. Closing gross cost?",
    "options": [
      "96.7",
      "99",
      "90"
    ],
    "correct": 0,
    "explanation": "95+5.7−4=96.7.|95+5.7−4=96.7."
  },
  {
    "id": "q2027-fsa3-16",
    "los": 3,
    "question": "Equity FVOCI gain 8 tại disposal. Recycle P/L?|Equity FVOCI gain 8 on disposal. Recycle to P/L?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Chỉ 4|Only four"
    ],
    "correct": 0,
    "explanation": "Equity FVOCI không recycling P/L.|Equity FVOCI has no P/L recycling."
  },
  {
    "id": "q2027-fsa3-17",
    "los": 3,
    "question": "Debt FVOCI cumulative OCI gain 8, derecognition. Treatment?|Debt FVOCI cumulative OCI gain eight, derecognition. Treatment?",
    "options": [
      "Không bao giờ recycle|Never recycle",
      "Recycle vào P/L|Recycle to P/L",
      "Ghi debt mới|Record new debt"
    ],
    "correct": 1,
    "explanation": "Debt FVOCI khác equity FVOCI.|Debt FVOCI differs from equity FVOCI."
  },
  {
    "id": "q2027-fsa3-18",
    "los": 3,
    "question": "PD 2%, LGD 50%, EAD 100, bỏ discount. ECL đơn giản?|PD 2%, LGD 50%, EAD 100, ignore discount. Simplified ECL?",
    "options": [
      "2",
      "50",
      "1"
    ],
    "correct": 2,
    "explanation": "0.02×0.5×100=1.|0.02×0.5×100=1."
  },
  {
    "id": "q2027-fsa3-19",
    "los": 4,
    "question": "Covenant chỉ phải comply sau reporting date. IFRS classification tại date?|Covenant required only after reporting date. IFRS classification at date?",
    "options": [
      "Luôn current|Always current",
      "Không tự ảnh hưởng; xem disclosure|No automatic effect; assess disclosure",
      "Luôn noncurrent dù khác criteria|Always noncurrent despite other criteria"
    ],
    "correct": 1,
    "explanation": "Test timing matters.|Test timing matters."
  },
  {
    "id": "q2027-fsa3-20",
    "los": 4,
    "question": "Debt breach tại reporting date làm payable on demand, không waiver đủ điều kiện. IFRS?|Debt breach at reporting date makes payable on demand, no qualifying waiver. IFRS?",
    "options": [
      "Equity",
      "Noncurrent luôn|Always noncurrent",
      "Current"
    ],
    "correct": 2,
    "explanation": "Không có quyền defer phù hợp.|No qualifying deferral right."
  },
  {
    "id": "q2027-fsa3-21",
    "los": 4,
    "question": "Probable lawsuit, present obligation, best estimate 12, reliable. IAS 37?|Probable lawsuit, present obligation, reliable best estimate 12. IAS 37?",
    "options": [
      "Provision 12",
      "Chỉ disclose|Disclosure only",
      "Cash giảm ngay 12|Immediate cash decline 12"
    ],
    "correct": 0,
    "explanation": "Recognize liability, not immediate cash.|Recognize liability, not immediate cash."
  },
  {
    "id": "q2027-fsa3-22",
    "los": 4,
    "question": "Possible lawsuit, outflow không probable, không remote. IAS 37?|Possible lawsuit, outflow not probable, not remote. IAS 37?",
    "options": [
      "Recognize provision always",
      "Disclose contingent liability",
      "Ignore always"
    ],
    "correct": 1,
    "explanation": "Không đủ recognition nhưng cần disclose.|Recognition not met but disclosure required."
  },
  {
    "id": "q2027-fsa3-23",
    "los": 4,
    "question": "Lease PV 50, không adjustment ban đầu. Balance sheet effect?|Lease PV 50, không adjustment ban đầu. Balance sheet effect?",
    "options": [
      "Assets +50, liabilities +50",
      "Equity +50",
      "Cash +50"
    ],
    "correct": 0,
    "explanation": "ROU and lease liability recognized.|ROU and lease liability recognized."
  },
  {
    "id": "q2027-fsa3-24",
    "los": 4,
    "question": "Future operating loss dự báo 20, không present obligation. Provision?|Forecast future operating loss 20, no present obligation. Provision?",
    "options": [
      "20",
      "10",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Future operating losses alone do not qualify.|Future operating losses alone do not qualify."
  },
  {
    "id": "q2027-fsa3-25",
    "los": 5,
    "question": "Case assets 250, inventory 40. Common-size inventory?|Case assets 250, inventory 40. Common-size inventory?",
    "options": [
      "40%",
      "25%",
      "16%"
    ],
    "correct": 2,
    "explanation": "40/250=.16.|40/250=.16."
  },
  {
    "id": "q2027-fsa3-26",
    "los": 5,
    "question": "Cash 20, investments 10, AR 30, inventory 40, CL 50. Quick ratio?|Cash 20, investments 10, AR 30, inventory 40, CL 50. Quick ratio?",
    "options": [
      "1.2",
      "2",
      "0.6"
    ],
    "correct": 0,
    "explanation": "(20+10+30)/50=1.2.|(20+10+30)/50=1.2."
  },
  {
    "id": "q2027-fsa3-27",
    "los": 5,
    "question": "Cùng case cash ratio?|Same case cash ratio?",
    "options": [
      "1.2",
      "0.6",
      "2"
    ],
    "correct": 1,
    "explanation": "(20+10)/50=.6.|(20+10)/50=.6."
  },
  {
    "id": "q2027-fsa3-28",
    "los": 5,
    "question": "Interest-bearing debt 90, equity 100. Debt/capital?|Interest-bearing debt 90, equity 100. Debt/capital?",
    "options": [
      "47.37%",
      "90%",
      "36%"
    ],
    "correct": 0,
    "explanation": "90/190≈.4737.|90/190≈.4737."
  },
  {
    "id": "q2027-fsa3-29",
    "los": 5,
    "question": "Current assets 100, CL 50, trả CL 10 bằng cash. New current ratio?|Current assets 100, CL 50, pay 10 CL with cash. New current ratio?",
    "options": [
      "1.8",
      "2",
      "2.25"
    ],
    "correct": 2,
    "explanation": "90/40=2.25.|90/40=2.25."
  },
  {
    "id": "q2027-fsa3-30",
    "los": 5,
    "question": "Equity 100, goodwill 30, other intangibles 20, ordinary shares 20. TBVPS?|Equity 100, goodwill 30, other intangibles 20, ordinary shares 20. TBVPS?",
    "options": [
      "5",
      "2.5",
      "3.5"
    ],
    "correct": 1,
    "explanation": "(100−30−20)/20=2.5.|(100−30−20)/20=2.5."
  }
]];bs.refs=[...new Set([...(bs.refs||[]),...["fsaBalance","fsaIAS38","fsaIFRS3","fsaIAS36","fsaIFRS9","fsaIFRS7","fsaIAS37","fsaCovenants","fsaIFRS16"]])];

  // Batch 14: Cash flow preparation and conversion.
  Object.assign(sources,{"fsaCashI":["CFA Institute · Cash flows I","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-statements-of-cash-flows-i"],"fsaIAS7":["IAS 7","https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"],"fsaCash18":["IFRS 18","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/"],"fsaCashTransition":["KPMG · IAS 7 transition","https://kpmg.com/us/en/articles/2026/ifrs-18-changes-statement-cash-flows.html"],"fsaCashOutline":["CFA Institute · 2027 outline","https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"]});
  const cf1=chapters.fsa['cash-quality'];cf1.sections.push(...[
  {
    "title": "4.1 — Dòng tiền và liên kết báo cáo|4.1 — Cash flows and linked statements",
    "text": "Cash flow statement giải thích thay đổi cash and cash equivalents (CCE) trong kỳ. Income statement đo accrual performance, balance sheet là stock tại ngày báo cáo. Cash cuối= cash đầu+CFO+CFI+CFF+FX effect (và reconciliation phù hợp phạm vi CCE). FX effect trên tiền ngoại tệ trình bày riêng, không phải một cash receipt/payment. Ví dụ mở đầu 30, CFO 42, CFI −25, CFF −7, FX +2 thì cuối 42. Profit dương không đảm bảo cash tăng; vay tạo cash nhưng không revenue. Phân biệt thay đổi carrying amount do cash, accrual, FX, fair value, consolidation hoặc noncash transaction.|The cash flow statement reconciles opening and closing cash and cash equivalents (CCE). Income measures accrual performance; the balance sheet is a stock at a date. Closing cash=opening cash+CFO+CFI+CFF+FX effect (with reconciliation to the applicable CCE scope). Currency translation of cash is separately shown, not a receipt/payment. Opening 30, CFO 42, CFI −25, CFF −7, FX +2 gives 42. Profit does not guarantee cash growth; borrowing generates cash but not revenue. Distinguish cash movements from accruals, FX, fair value, consolidation and noncash transactions."
  },
  {
    "title": "4.2 — Tiền tương đương, tiền hạn chế và thấu chi|4.2 — Cash equivalents, restricted cash and overdrafts",
    "text": "Cash equivalents là investment ngắn hạn, highly liquid, dễ chuyển thành known amount of cash, insignificant value risk; IAS 7 thường maturity tối đa khoảng 3 tháng từ acquisition, giữ để đáp ứng short-term cash commitments, không vì investment return. Chuyển cash sang CCE không tạo CFO/CFI/CFF. Bank overdraft theo IFRS chỉ có thể nằm trong CCE khi repayable on demand và integral to cash management; US GAAP thường financing liability. Restricted cash theo US GAAP nằm trong tổng reconciliation của statement theo ASC 230; IFRS xét liệu vẫn đáp ứng định nghĩa cash/CCE và disclosure. Không coi cash bị hạn chế là free liquidity; đọc reconciliation và nature of restrictions.|Cash equivalents are short-term highly liquid investments convertible to known cash amounts with insignificant value risk; IAS 7 normally uses maturity around three months or less from acquisition and a short-term cash commitment purpose. Transfers within CCE are not CFO/CFI/CFF. An IFRS overdraft can enter CCE only when repayable on demand and integral to cash management; US GAAP generally treats overdrafts as financing liabilities. US GAAP includes restricted cash in the ASC 230 cash statement reconciliation total; IFRS assesses whether the balance meets cash/CCE definitions and disclosure requirements. Restricted balances are not necessarily available liquidity."
  },
  {
    "title": "4.3 — Phân loại ba nhóm dòng tiền|4.3 — Operating, investing and financing classification",
    "text": "Operating activities là core revenue-producing activities và hoạt động không investing/financing; investing activities thường mua/bán long-term assets và non-CCE investments; financing activities làm đổi size/composition của contributed equity và borrowings. Thu khách, trả supplier, payroll thường CFO; mua PPE CFI; phát hành cổ phần/vay/trả gốc/repurchase CFF. Một giao dịch có thể tách phần theo nature: loan payment gồm interest và principal; classification interest phụ thuộc framework. Trading securities/dealing assets của financial institution có thể CFO. Không suy classification chỉ từ tên tài khoản hoặc category income statement.|Operating activities are principal revenue-producing and activities outside investing/financing; investing generally covers long-term assets and non-CCE investments; financing changes contributed equity and borrowings. Customer receipts, suppliers and payroll typically CFO; PPE purchases CFI; share issues, borrowing, principal repayments and repurchases CFF. A payment may split by nature: loan interest versus principal, with interest classification framework-dependent. Dealing assets may be operating for financial institutions. Do not infer classification solely from account names or income statement categories."
  },
  {
    "title": "4.4 — Phương pháp trực tiếp và gián tiếp|4.4 — Direct versus indirect method",
    "text": "Direct Method trình bày gross operating receipts/payments chính; Indirect Method reconcile profit measure với CFO qua noncash items, accrual timing và income/expense có cash thuộc CFI/CFF. Hai phương pháp chỉ khác trình bày CFO, cùng net CFO nếu scope/classification giống nhau; CFI/CFF không đổi. IAS 7 khuyến khích direct; US GAAP khuyến khích direct nhưng cần reconciliation NI→CFO khi dùng direct cho business entities. Sau IFRS 18, IAS 7 indirect bắt đầu operating profit or loss; không tự lấy net income rồi cộng toàn bộ interest. Case trước 2027/US GAAP dưới đây dùng NI và interest paid CFO.|The direct method presents major gross operating receipts and payments. The indirect method reconciles an earnings measure to CFO for noncash items, accrual timing and income/expenses with investing or financing cash effects. Only operating presentation differs; net CFO and investing/financing amounts agree with identical scope/classification. IAS 7 encourages direct; US GAAP encourages direct and requires the NI-to-CFO reconciliation for business entities using it. Once IFRS 18 applies, IAS 7 indirect presentation starts from operating profit or loss; do not mechanically add all interest to net income. The following pre-2027/US GAAP case uses NI and interest paid as CFO."
  },
  {
    "title": "4.5 — Điều chỉnh vốn lưu động|4.5 — Working capital adjustments and sign logic",
    "text": "Δ = closing−opening. Với operating balances thuần cash/accrual: tăng receivable/inventory/prepaid trừ CFO; giảm cộng; tăng payable/accrued expense/contract liability cộng; giảm trừ. Asset tăng vì ghi revenue chưa thu hoặc dùng cash mua tồn kho; liability tăng vì đã ghi expense chưa trả hoặc thu advance chưa ghi revenue. Không dùng toàn bộ current assets−current liabilities: loại cash, nonoperating investments, borrowings, dividend payable và các khoản nonoperating. Nếu AR gross tăng 10 và allowance tăng 3, net AR tăng 7: có thể dùng net ΔAR trong mô hình đơn giản hoặc gross ΔAR + noncash credit expense 3, không double count. Điều chỉnh acquisition, FX, write-offs và reclassification theo notes.|Define Δ=closing−opening. For operating balances reflecting only cash/accrual timing, subtract increases in receivables/inventory/prepayments and add decreases; add increases in payables/accruals/contract liabilities and subtract decreases. Asset increases can represent uncollected revenue or inventory cash use; liability increases can represent unpaid expenses or advances. Exclude cash, nonoperating investments, debt, dividend payables and other nonoperating balances from operating working capital. Gross AR rises 10 and allowance rises three: net AR rises seven; use net change in a simplified model or gross change plus noncash credit expense three, not both. Adjust acquisition, FX, write-offs and reclassification using disclosures."
  },
  {
    "title": "4.6 — Phương pháp trực tiếp: thu khách|4.6 — Direct method: receipts from customers",
    "text": "Trong case đơn giản không VAT, FX, bad-debt writeoffs, acquisition hay other changes: customer receipts = revenue−Δtrade receivables−Δcontract assets+Δcontract liabilities. Ví dụ revenue 200, AR 20→35, contract assets 5→8, contract liabilities 10→14: receipts=200−15−3+4=186. Thu trước làm liability tăng; revenue kỳ này không đồng nghĩa cash. Nếu có gross AR writeoff 4 và không other changes, revenue 200, opening AR 20, closing 35: collections=20+200−4−35=181, không 185. Lập T-account để phân biệt cash với noncash. Các khoản thu hộ bên thứ ba cần scope consistent.|In a simplified case without VAT, FX, write-offs, acquisitions or other movements: customer receipts=revenue−Δtrade receivables−Δcontract assets+Δcontract liabilities. Revenue 200, AR 20→35, contract assets 5→8, contract liabilities 10→14: receipts=186. Advances increase liabilities; revenue is not cash. If gross AR write-offs are four with no other changes, revenue 200, opening AR 20, closing 35: collections=20+200−4−35=181 rather than 185. Use T-accounts to distinguish cash and noncash. Align scope for amounts collected on behalf of third parties."
  },
  {
    "title": "4.7 — Phương pháp trực tiếp: chi nhà cung cấp và nhân viên|4.7 — Direct method: suppliers, employees and taxes",
    "text": "Mô hình trading firm đơn giản: purchases=COGS+Δinventory (không write-down/production noncash); cash paid suppliers=purchases−Δtrade AP. COGS 120, inventory 30→42, AP 25→32: purchases 132, paid 125. Cash paid employees=salary expense−Δsalary payable (không share-based compensation); salary 30, payable 4→6: paid 28. Cash paid other expense=expense+Δprepaid−Δaccrued liability, sau loại noncash. Cash tax paid=current tax expense−Δincome tax payable, điều chỉnh tax receivable/other changes; tổng tax expense có deferred portion không cash. Interest paid=interest expense−Δinterest payable sau điều chỉnh noncash amortization/capitalization và other changes. Không coi các công thức shortcut đúng khi accounts chứa nhiều nature khác nhau.|Simple merchandising case: purchases=COGS+Δinventory absent write-downs/noncash production; supplier payments=purchases−Δtrade AP. COGS 120, inventory 30→42, AP 25→32: purchases 132, paid 125. Employee payments=salary expense−Δsalary payable absent share-based compensation; salary 30, payable 4→6: paid 28. Other expense paid=expense+Δprepaid−Δaccrued liability after removing noncash. Cash taxes=current tax expense−Δtax payable adjusted for tax receivables/other changes; total tax expense may contain deferred amounts. Interest paid=interest expense−Δinterest payable after adjusting noncash amortization, capitalization and other movements. Shortcuts fail if accounts mix different transaction types."
  },
  {
    "title": "4.8 — Phương pháp gián tiếp: khoản phi tiền và ngoài hoạt động|4.8 — Indirect method: noncash and nonoperating items",
    "text": "Từ NI (US GAAP hoặc case pre-IFRS18 phù hợp), cộng depreciation/amortization, impairment và noncash expense nếu chưa phản ánh qua working-capital balances; trừ noncash gains. Lãi bán PPE 6 nằm NI nhưng sale proceeds 26 là CFI: trừ gain 6 khỏi CFO; loss thì cộng. Không cộng proceeds vào CFO. Với equity method earnings 8 không nhận cash, trừ earnings khỏi NI và xử lý dividend cash theo framework. Deferred tax expense 3 cộng lại nếu tax payable adjustment dùng current tax. Stock compensation expense cộng lại nếu không có cash settlement; dilution vẫn là economic cost. Reconcile từng adjustment với line item, tránh double count.|Starting at NI (US GAAP or appropriate pre-IFRS18 case), add depreciation/amortization, impairment and noncash expenses not already captured in working-capital movements; subtract noncash gains. PPE disposal gain six is in NI but proceeds 26 are CFI: remove gain six from CFO; add a loss. Do not include proceeds in CFO. Remove eight equity-method earnings without cash receipt and handle dividends under applicable classification. Add deferred tax expense three when tax-payable adjustments relate to current tax. Add noncash share compensation absent settlement cash; dilution remains an economic cost. Reconcile adjustments to source lines and avoid double counting."
  },
  {
    "title": "4.9 — Dòng tiền đầu tư và bảng biến động PPE|4.9 — Investing cash flows and PPE roll-forward",
    "text": "Net PPE close = open + cash capex + noncash additions + acquired PPE − carrying amount disposed − depreciation − impairment ± FX/revaluation/other. Giả định open 100, close 119, depreciation 12, carrying sold 20, noncash equipment lease addition 15, không other: cash capex=119−100+12+20−15=36. Sale gain 6: proceeds=20+6=26, assuming cash sale. CFI PPE=−36+26=−10. Không lấy ΔPPE làm capex; gross PPE/accumulated depreciation có thể cần roll-forward riêng. Acquiring control cash flows trình bày investing net of acquired cash; disposal similarly net of cash disposed. Acquisition-related cash costs follow applicable rules separately.|Net PPE close=open+cash capex+noncash additions+acquired PPE−carrying amount disposed−depreciation−impairment±FX/revaluation/other. Open 100, close 119, depreciation 12, disposal carrying 20, noncash equipment lease 15, no other: cash capex=36. Disposal gain six gives proceeds 26, assuming cash sale. PPE CFI=−36+26=−10. Do not equate PPE change to capex; gross PPE and accumulated depreciation may require separate roll-forwards. Cash flows obtaining control are investing net of acquired cash; disposal similarly nets disposed cash. Acquisition-related costs follow separate applicable rules."
  },
  {
    "title": "4.10 — Dòng tiền tài trợ, cổ tức và nợ|4.10 — Financing cash flows, dividends and debt roll-forward",
    "text": "Debt close=open+cash borrowing−principal repayment+noncash changes (FX, discount accretion, new lease, conversion, acquisition). Debt 60→74, cash proceeds 30, repayment 20, noncash accretion 4: net borrowing 10, không 14. Dividends declared=opening retained earnings+NI attributable to owners−closing retained earnings nếu không other RE movements. Cash dividends=declared+opening dividend payable−closing payable. RE 50→65, NI 25: declared 10; payable 2→4: cash paid 8. Share issues/repurchases dùng actual cash, không Δshare capital vì APIC, SBC, bonus issue và debt conversion. IAS 7 financing liabilities disclosure giúp reconcile cash/noncash changes.|Debt close=open+cash borrowing−principal repayment+noncash changes (FX, accretion, new leases, conversion, acquisition). Debt 60→74, proceeds 30, repayment 20, noncash accretion four: net borrowing 10, not 14. Declared dividends=opening retained earnings+owner-attributable NI−closing RE absent other movements. Cash dividends=declared+opening dividend payable−closing payable. RE 50→65, NI 25: declared 10; payable 2→4: cash paid eight. Share issues/repurchases use actual cash rather than share capital change because APIC, SBC, bonus issues and debt conversion matter. IAS 7 financing-liability disclosures reconcile cash and noncash changes."
  },
  {
    "title": "4.11 — Case hoàn chỉnh: dữ liệu đầu vào|4.11 — Integrated case: opening and closing balances",
    "text": "Đơn vị triệu, đầu→cuối: cash 30→38; AR 20→35; inventory 30→42; prepaid 5→7; net PPE 100→119; total assets 185→241. AP 25→32; wages payable 4→6; interest payable 2→3; income tax payable 3→5; dividend payable 2→4; borrowing 60→70; lease liability 0→15; share capital/APIC 39→51; retained earnings 50→55; total L+E 185→241. Income: revenue 200; COGS 120; wages 30; other operating expense 10; depreciation 12; disposal gain 6; interest expense 8; tax expense 11 (all current); NI 15. Cash issue shares 12, debt proceeds 30/repayment 20; PPE sale carrying 20 with gain 6; noncash lease 15. No other changes, all ordinary sales and purchases on credit for simplified derivations; interest and tax CFO, dividends CFF.|Millions, opening→closing: cash 30→38; AR 20→35; inventory 30→42; prepaid 5→7; net PPE 100→119; total assets 185→241. AP 25→32; wages payable 4→6; interest payable 2→3; tax payable 3→5; dividend payable 2→4; borrowing 60→70; lease liability 0→15; share capital/APIC 39→51; retained earnings 50→55; total L+E 185→241. Income: revenue 200, COGS 120, wages 30, other operating expense 10, depreciation 12, disposal gain 6, interest expense 8, tax expense 11 (all current), NI 15. Cash share issue 12, debt proceeds 30/repayment 20; PPE disposal carrying 20 with gain 6; noncash lease 15. No other changes; ordinary sales/purchases on credit for simplified derivations; interest/tax CFO, dividends CFF."
  },
  {
    "title": "4.12 — Case hoàn chỉnh: CFO gián tiếp|4.12 — Integrated case: indirect CFO",
    "text": "Từ NI 15: +depreciation 12, −disposal gain 6, −AR increase 15, −inventory increase 12, −prepaid increase 2, +AP increase 7, +wages payable increase 2, +interest payable increase 1, +tax payable increase 2. CFO=4. Dividend payable +2 không vào CFO vì dividend payment financing. Lease liability +15 không phải cash borrowing. Tính CFO trước, không dùng closing cash làm plug. Net income 15 nhưng CFO 4 vì working capital hấp thụ tiền.|From NI 15: add depreciation 12, subtract disposal gain six, subtract AR increase 15, inventory increase 12 and prepaid increase two; add AP increase seven, wage payable increase two, interest payable increase one and tax payable increase two. CFO=4. Dividend payable increase two is excluded from CFO because dividends are financing. Lease liability increase 15 is not a cash borrowing. Calculate CFO independently, not by plugging closing cash. Net income 15 versus CFO four reflects working-capital absorption."
  },
  {
    "title": "4.13 — Case hoàn chỉnh: CFO trực tiếp và chuyển đổi|4.13 — Integrated case: direct CFO and conversion",
    "text": "Customer receipts=200−15=185; supplier purchases=120+12=132, payments=132−7=125; wages paid=30−2=28; other operating payments=10+2=12; interest paid=8−1=7; tax paid=11−2=9. CFO=185−125−28−12−7−9=4. Conversion từ indirect: lấy reported revenue/expense lines, bỏ depreciation/disposal gain, phân bổ adjustments vào đúng receipts/payments. Nếu chỉ có NI và aggregate working capital adjustment, không đủ data để reconstruct gross receipts/payments chính xác; cần detailed income, balances/notes hoặc ledger. Hai CFO phải bằng nhau khi data đầy đủ.|Customer receipts=200−15=185; purchases=120+12=132, supplier payments=132−7=125; wages paid=30−2=28; other operating payments=10+2=12; interest paid=8−1=7; taxes paid=11−2=9. CFO=185−125−28−12−7−9=4. Convert from indirect by starting with revenue/expense lines, excluding depreciation and disposal gain, allocating adjustments to corresponding receipts/payments. NI and aggregate working-capital adjustment alone cannot reconstruct exact gross receipts/payments; detailed income/balance data or ledgers are needed. Both CFOs must agree with complete data."
  },
  {
    "title": "4.14 — Case hoàn chỉnh: CFI, CFF và đối chiếu|4.14 — Integrated case: CFI, CFF and final reconciliation",
    "text": "PPE capex 36, sale receipts 26: CFI −10. Dividends declared=50+15−55=10, cash dividends=10+2−4=8. CFF=share issue 12+borrowing 30−repayment 20−dividends 8=14. Δcash=4−10+14=8, closing=38. Noncash lease 15 disclose riêng, không CFI −15/CFF +15. Balance sheet close assets=38+35+42+7+119=241; L+E=32+6+3+5+4+70+15+51+55=241. CFI/CFF gross lines không net tùy ý; chỉ net khi standard permits. Đây là case pre-IFRS18 interest CFO convention, không rule cho mọi reporting period.|PPE cash capex 36 and sale receipts 26 give CFI −10. Dividends declared=50+15−55=10; cash dividends=10+2−4=8. CFF=shares 12+borrowing 30−repayment 20−dividends eight=14. Cash change=4−10+14=8, closing 38. Disclose noncash lease 15 separately rather than fictitious CFI −15/CFF +15. Closing assets=38+35+42+7+119=241; L+E=32+6+3+5+4+70+15+51+55=241. Gross investing/financing lines are not arbitrarily netted; netting only when permitted. This case assumes pre-IFRS18 interest classified as CFO, not a universal rule."
  },
  {
    "title": "4.15 — So sánh chuẩn mực trước IFRS 18|4.15 — IFRS versus US GAAP before IFRS 18",
    "text": "IAS 7 trước amendment: interest received và dividends received operating hoặc investing; interest paid và dividends paid operating hoặc financing (policy consistent; financial institutions thường interest received/paid và dividends received operating). US GAAP thông thường interest paid/received và dividends received CFO, dividends paid CFF; equity method distributions có guidance phân biệt return on/of investment. Income taxes thường CFO; IFRS có thể CFI/CFF khi specifically identifiable. US GAAP lease principal finance CFF, finance interest CFO, operating lease payments CFO; IFRS lessee principal CFF, interest theo IAS 7 applicable, exempt lease payments CFO. US GAAP capitalized interest paid thường CFO; IFRS kiểm version và treatment. Không coi net income và operating profit là interchangeable.|Before IFRS 18 amendments, IAS 7 allows interest/dividends received as operating or investing and interest/dividends paid as operating or financing, consistently; financial institutions typically use operating for interest and dividends received and interest paid. US GAAP generally puts interest paid/received and dividends received in CFO, dividends paid CFF; equity-method distributions distinguish returns on/of investment under specific guidance. Income taxes generally operating, IFRS allows specifically identifiable investing/financing tax flows. US GAAP finance lease principal CFF, finance interest CFO, operating lease payments CFO; IFRS principal CFF, interest under applicable IAS 7, exempt lease payments CFO. US GAAP capitalized interest generally CFO; IFRS check applicable version and treatment. NI and operating profit are not interchangeable."
  },
  {
    "title": "4.16 — IFRS 18 và cầu nối phân loại|4.16 — IFRS 18 transition and classification bridge",
    "text": "IFRS 18 effective annual periods beginning 1 Jan 2027, early adoption permitted. Amended IAS 7 indirect method starts operating profit or loss. Entities without specified main business activities: interest paid CFF, interest received CFI, dividends received CFI, dividends paid CFF. Entities investing in assets/providing financing as main business: interest paid/received và dividends received dựa trên related P/L category; nếu nhiều category, policy chọn một category cho toàn cash flow item theo requirement; dividends paid CFF. Case trên giả định non-financial entity, disposal gain trong operating profit: operating profit=200−120−30−10−12+6=34; CFO=34+12−6−15−12−2+7+2−9=11; interest paid 7 chuyển CFO→CFF, CFF=7, CFI −10, Δcash 8. Không đổi economics; kiểm comparative restatement và không đồng nhất P/L categories với cash activities.|IFRS 18 applies to annual periods starting 1 Jan 2027, early adoption permitted. Amended IAS 7 indirect presentation starts from operating profit or loss. Without specified main business activities: interest paid CFF, interest/dividends received CFI, dividends paid CFF. Entities investing in assets/providing financing as main business classify interest paid/received and dividends received using related P/L categories; where multiple categories apply, choose one category for the entire cash-flow item under the requirements; dividends paid CFF. In the case assume ordinary nonfinancial entity and disposal gain in operating profit: operating profit=34; CFO=34+12−6−15−12−2+7+2−9=11; interest paid seven moves to CFF, CFF=7, CFI −10, cash change eight. Economics unchanged; check restated comparatives and do not equate P/L categories with cash activities."
  },
  {
    "title": "4.17 — Giao dịch phi tiền và kiểm tra sai lệch|4.17 — Noncash transactions and forensic checks",
    "text": "Debt-to-equity conversion 20, PPE mua bằng shares, initial lease recognition, asset swap và stock dividend không tạo cash flows tại thời điểm giao dịch; disclose material investing/financing noncash activities theo framework. FX translation of cash trình bày riêng, không CFO. Cash flow checks: opening/closing CCE reconciliation; sum CFO/CFI/CFF/FX; direct=indirect; PPE/debt/RE roll-forwards; identify restricted cash, acquisition changes và noncash adjustments; check gross/net policy. CFO tăng nhờ supplier finance, factoring hoặc delayed payables cần xem nature và reversal; không kết luận fraud từ classification khác nhau. Cash flow II sẽ đi sâu FCFF, FCFE và cash-flow ratios.|Debt-to-equity conversion 20, shares issued for PPE, initial lease recognition, asset swaps and stock dividends create no cash flows at transaction time; disclose material noncash investing/financing activities under applicable rules. Cash FX translation is separately reconciled, not CFO. Checks: opening/closing CCE; sum CFO/CFI/CFF/FX; direct=indirect; PPE/debt/RE roll-forwards; restricted cash, acquisitions and noncash adjustments; gross/net policy. CFO gains from supplier finance, factoring or delayed payables require investigation of substance and reversal; classification differences alone do not establish fraud. Cash Flows II will develop FCFF, FCFE and cash-flow ratios."
  }
]);cf1.practice=[...(cf1.practice||[]),...[
  {
    "id": "q2027-fsa4-01",
    "los": 1,
    "question": "Cash đầu 30, CFO 42, CFI −25, CFF −7, FX +2. Cash cuối?|Opening cash 30, CFO 42, CFI −25, CFF −7, FX +2. Closing cash?",
    "options": [
      "40|40",
      "44|44",
      "42|42"
    ],
    "correct": 2,
    "explanation": "30+42−25−7+2=42.|30+42−25−7+2=42."
  },
  {
    "id": "q2027-fsa4-02",
    "los": 1,
    "question": "Vay 20 bằng tiền. Cash flow và revenue?|Borrow 20 in cash. Cash flow and revenue?",
    "options": [
      "CFF +20, revenue unchanged|CFF +20, revenue unchanged",
      "CFO +20, revenue +20|CFO +20, revenue +20",
      "CFI +20, revenue unchanged|CFI +20, revenue unchanged"
    ],
    "correct": 0,
    "explanation": "Borrowing không tạo revenue.|Borrowing does not generate revenue."
  },
  {
    "id": "q2027-fsa4-03",
    "los": 1,
    "question": "Mua PPE bằng cách phát hành cổ phiếu. Cash flow?|Acquire PPE by issuing shares. Cash flow?",
    "options": [
      "CFI −20 và CFF +20|CFI −20 and CFF +20",
      "Không cash flow, disclose riêng|No cash flow, disclose separately",
      "CFO −20|CFO −20"
    ],
    "correct": 1,
    "explanation": "Noncash transaction.|Noncash transaction."
  },
  {
    "id": "q2027-fsa4-04",
    "los": 1,
    "question": "FX translation +2 trên cash ngoại tệ, không thu/chi. Presentation?|FX translation +2 on foreign cash, no receipts/payments. Presentation?",
    "options": [
      "CFO +2|CFO +2",
      "Reconcile FX riêng|Separate FX reconciliation",
      "CFI +2|CFI +2"
    ],
    "correct": 1,
    "explanation": "FX effect không cash flow.|FX effect is not a cash flow."
  },
  {
    "id": "q2027-fsa4-05",
    "los": 1,
    "question": "Transfer cash vào investment đủ CCE. Cash flow?|Transfer cash to qualifying cash equivalent. Cash flow?",
    "options": [
      "CFI outflow|CFI outflow",
      "CFF inflow|CFF inflow",
      "Không|None"
    ],
    "correct": 2,
    "explanation": "Transfers within CCE excluded.|Transfers within CCE excluded."
  },
  {
    "id": "q2027-fsa4-06",
    "los": 1,
    "question": "Net income dương và cash giảm. Mâu thuẫn?|Positive net income and falling cash. Contradiction?",
    "options": [
      "Không; accrual, capex và financing có thể khác|No; accruals, capex and financing may differ",
      "Luôn sai|Always wrong",
      "Luôn fraud|Always fraud"
    ],
    "correct": 0,
    "explanation": "Profit khác cash.|Profit differs from cash."
  },
  {
    "id": "q2027-fsa4-07",
    "los": 1,
    "question": "PPE carrying tăng 19, có noncash lease. Có thể dùng 19 làm capex?|PPE carrying increases 19, with noncash lease. Use 19 as capex?",
    "options": [
      "Có luôn|Yes always",
      "Không; cần roll-forward|No; need roll-forward",
      "Chỉ nếu NI dương|Only if NI positive"
    ],
    "correct": 1,
    "explanation": "Balance movement gồm noncash.|Balance movement includes noncash."
  },
  {
    "id": "q2027-fsa4-08",
    "los": 1,
    "question": "Restricted cash có chắc dùng tự do trả nợ?|Is restricted cash necessarily available for debt service?",
    "options": [
      "Không, kiểm restriction|No, inspect restrictions",
      "Có nếu báo cash|Yes if labeled cash",
      "Có nếu audited|Yes if audited"
    ],
    "correct": 0,
    "explanation": "Reporting classification khác liquidity.|Reporting classification differs from liquidity."
  },
  {
    "id": "q2027-fsa4-09",
    "los": 2,
    "question": "Doanh thu 200, AR +15, contract asset +3, contract liability +4, không thay đổi khác. Tiền thu khách?|Revenue 200, AR +15, contract assets +3, contract liabilities +4, no other changes. Receipts?",
    "options": [
      "178|178",
      "196|196",
      "186|186"
    ],
    "correct": 2,
    "explanation": "200−15−3+4=186.|200−15−3+4=186."
  },
  {
    "id": "q2027-fsa4-10",
    "los": 2,
    "question": "COGS 120, tồn kho +12, AP +7, không thay đổi khác. Tiền trả supplier?|COGS 120, inventory +12, AP +7, no other changes. Supplier payments?",
    "options": [
      "139|139",
      "113|113",
      "125|125"
    ],
    "correct": 2,
    "explanation": "120+12−7=125.|120+12−7=125."
  },
  {
    "id": "q2027-fsa4-11",
    "los": 2,
    "question": "Chi phí lương 30, lương phải trả +2. Tiền trả lương?|Wage expense 30, wages payable +2. Cash paid?",
    "options": [
      "32|32",
      "28|28",
      "30|30"
    ],
    "correct": 1,
    "explanation": "30−2=28.|30−2=28."
  },
  {
    "id": "q2027-fsa4-12",
    "los": 2,
    "question": "Chi phí 10, trả trước +2, không accrual/noncash khác. Tiền trả?|Expense 10, prepaid +2, no other accrual/noncash. Payment?",
    "options": [
      "12|12",
      "8|8",
      "10|10"
    ],
    "correct": 0,
    "explanation": "10+2=12.|10+2=12."
  },
  {
    "id": "q2027-fsa4-13",
    "los": 2,
    "question": "PPE 100→119, khấu hao 12, giá trị sổ tài sản bán 20, tăng phi tiền mặt 15. Cash capex?|PPE 100→119, depreciation 12, disposal carrying 20, noncash addition 15. Cash capex?",
    "options": [
      "51|51",
      "19|19",
      "36|36"
    ],
    "correct": 2,
    "explanation": "119−100+12+20−15=36.|119−100+12+20−15=36."
  },
  {
    "id": "q2027-fsa4-14",
    "los": 2,
    "question": "Tài sản bán có carrying 20, gain 6. Tiền thu?|Disposal carrying 20, gain six, cash sale. Proceeds?",
    "options": [
      "26|26",
      "14|14",
      "6|6"
    ],
    "correct": 0,
    "explanation": "20+6=26.|20+6=26."
  },
  {
    "id": "q2027-fsa4-15",
    "los": 2,
    "question": "RE 50→55, NI 15, cổ tức phải trả 2→4. Cổ tức đã trả?|RE 50→55, NI 15, dividend payable 2→4, no other. Cash dividends?",
    "options": [
      "10|10",
      "8|8",
      "12|12"
    ],
    "correct": 1,
    "explanation": "Declared 10; paid 10+2−4=8.|Declared 10; paid 10+2−4=8."
  },
  {
    "id": "q2027-fsa4-16",
    "los": 2,
    "question": "NI 15, khấu hao 12, gain 6, điều chỉnh WC −15−12−2+7+2+1+2. CFO?|NI 15, depreciation 12, gain six, WC adjustments −15−12−2+7+2+1+2. CFO?",
    "options": [
      "10|10",
      "16|16",
      "4|4"
    ],
    "correct": 2,
    "explanation": "15+12−6−15−12−2+7+2+1+2=4.|15+12−6−15−12−2+7+2+1+2=4."
  },
  {
    "id": "q2027-fsa4-17",
    "los": 3,
    "question": "Thu khách 185; trả supplier 125, lương 28, khác 12, lãi 7, thuế 9. CFO?|Receipts 185; supplier 125, wages 28, other 12, interest seven, tax nine. CFO?",
    "options": [
      "4|4",
      "11|11",
      "−4|−4"
    ],
    "correct": 0,
    "explanation": "185−125−28−12−7−9=4.|185−125−28−12−7−9=4."
  },
  {
    "id": "q2027-fsa4-18",
    "los": 3,
    "question": "Indirect CFO includes gain on disposal 6 in NI. Adjustment?|NI includes disposal gain six. Indirect CFO adjustment?",
    "options": [
      "Cộng 6|Add six",
      "Trừ 6|Subtract six",
      "Cộng proceeds 26|Add proceeds 26"
    ],
    "correct": 1,
    "explanation": "Sale cash belongs CFI.|Sale cash belongs CFI."
  },
  {
    "id": "q2027-fsa4-19",
    "los": 3,
    "question": "AR gross đầu 20, sales 200, write-off 4, cuối 35. Thu khách?|Gross AR opening 20, sales 200, write-off four, closing 35. Collections?",
    "options": [
      "185|185",
      "189|189",
      "181|181"
    ],
    "correct": 2,
    "explanation": "20+200−4−35=181.|20+200−4−35=181."
  },
  {
    "id": "q2027-fsa4-20",
    "los": 3,
    "question": "NI và aggregate WC adjustment là đủ để biết gross customer receipts chính xác?|Are NI and aggregate WC adjustment enough for exact gross receipts?",
    "options": [
      "Có luôn|Always yes",
      "Không; cần detailed lines/balances|No; detailed lines/balances required",
      "Chỉ lấy NI|Just use NI"
    ],
    "correct": 1,
    "explanation": "Gross lines cannot be uniquely reconstructed.|Gross lines cannot be uniquely reconstructed."
  },
  {
    "id": "q2027-fsa4-21",
    "los": 3,
    "question": "Tax expense 14 gồm deferred 3, tax payable +2. Thuế đã trả?|Tax expense 14 includes deferred three; tax payable +2. Cash taxes?",
    "options": [
      "9|9",
      "12|12",
      "16|16"
    ],
    "correct": 0,
    "explanation": "Current tax 11; cash 11−2=9.|Current tax 11; cash 11−2=9."
  },
  {
    "id": "q2027-fsa4-22",
    "los": 3,
    "question": "Interest expense 8, interest payable +1, không thay đổi khác. Lãi đã trả?|Interest expense eight, interest payable +1, no other changes. Cash interest?",
    "options": [
      "7|7",
      "9|9",
      "8|8"
    ],
    "correct": 0,
    "explanation": "8−1=7.|8−1=7."
  },
  {
    "id": "q2027-fsa4-23",
    "los": 3,
    "question": "CFO direct khác indirect dù same scope. Nên?|Direct CFO differs from indirect with same scope. Action?",
    "options": [
      "Luôn chọn số cao|Always choose higher",
      "Bỏ qua|Ignore",
      "Rà missing/double-counted adjustments|Review missing/double-counted adjustments"
    ],
    "correct": 2,
    "explanation": "Net CFO must reconcile.|Net CFO must reconcile."
  },
  {
    "id": "q2027-fsa4-24",
    "los": 3,
    "question": "Contract liability +4 do thu trước, không thay đổi khác. Điều chỉnh thu khách?|Contract liability +4 from advances, no other changes. Receipt adjustment?",
    "options": [
      "−4|−4",
      "+4|+4",
      "0|0"
    ],
    "correct": 1,
    "explanation": "Advance collection exceeds related revenue.|Advance collection exceeds related revenue."
  },
  {
    "id": "q2027-fsa4-25",
    "los": 4,
    "question": "US GAAP thông thường dividends paid thuộc?|US GAAP generally classifies dividends paid as?",
    "options": [
      "CFF|CFF",
      "CFO|CFO",
      "CFI|CFI"
    ],
    "correct": 0,
    "explanation": "Owner distribution financing.|Owner distribution financing."
  },
  {
    "id": "q2027-fsa4-26",
    "los": 4,
    "question": "IAS 7 trước IFRS18, dividends received có thể thuộc?|Pre-IFRS18 IAS 7, dividends received may be?",
    "options": [
      "Chỉ CFF|CFF only",
      "Không báo|Not reported",
      "CFO hoặc CFI|CFO or CFI"
    ],
    "correct": 2,
    "explanation": "Consistent policy applies.|Consistent policy applies."
  },
  {
    "id": "q2027-fsa4-27",
    "los": 4,
    "question": "IFRS 18 áp dụng, indirect CFO bắt đầu từ?|After IFRS 18 applies, indirect CFO starts at?",
    "options": [
      "Net income bắt buộc|Mandatory net income",
      "Operating profit or loss|Operating profit or loss",
      "Revenue|Revenue"
    ],
    "correct": 1,
    "explanation": "Amended IAS 7.|Amended IAS 7."
  },
  {
    "id": "q2027-fsa4-28",
    "los": 4,
    "question": "IFRS18 nonfinancial entity không SMBA: interest paid?|IFRS18 entity without SMBA: interest paid?",
    "options": [
      "CFO|CFO",
      "CFF|CFF",
      "CFI|CFI"
    ],
    "correct": 1,
    "explanation": "Financing under amended IAS 7.|Financing under amended IAS 7."
  },
  {
    "id": "q2027-fsa4-29",
    "los": 4,
    "question": "IFRS18 entity không SMBA: dividends received?|IFRS18 entity without SMBA: dividends received?",
    "options": [
      "CFI|CFI",
      "CFF|CFF",
      "CFO|CFO"
    ],
    "correct": 0,
    "explanation": "Investing under amended IAS 7.|Investing under amended IAS 7."
  },
  {
    "id": "q2027-fsa4-30",
    "los": 4,
    "question": "CFO 4, CFF 14; lãi trả 7 chuyển từ CFO sang CFF. CFO/CFF mới?|CFO four, CFF 14; paid interest seven moves from CFO to CFF. New CFO/CFF?",
    "options": [
      "−3 / 21|−3 / 21",
      "4 / 14|4 / 14",
      "11 / 7|11 / 7"
    ],
    "correct": 2,
    "explanation": "Remove seven outflow from CFO and include in CFF.|Remove seven outflow from CFO and include in CFF."
  },
  {
    "id": "q2027-fsa4-31",
    "los": 4,
    "question": "IFRS overdraft repayable on demand và integral cash management. Có thể CCE?|IFRS overdraft repayable on demand and integral to cash management. Can be CCE?",
    "options": [
      "Có nếu đủ criteria|Yes if criteria met",
      "Không bao giờ|Never",
      "Mọi overdraft đều CCE|All overdrafts are CCE"
    ],
    "correct": 0,
    "explanation": "Narrow IAS 7 exception.|Narrow IAS 7 exception."
  },
  {
    "id": "q2027-fsa4-32",
    "los": 4,
    "question": "IFRS18 bank toàn bộ interest income classified operating P/L. Interest received cash classification?|IFRS18 bank with all interest income operating in P/L. Interest received cash classification?",
    "options": [
      "CFI luôn|Always CFI",
      "CFO|CFO",
      "CFF|CFF"
    ],
    "correct": 1,
    "explanation": "SMBA-specific classification.|SMBA-specific classification."
  }
]];cf1.refs=[...new Set([...(cf1.refs||[]),...["fsaCashI","fsaIAS7","fsaCash18","fsaCashTransition","fsaCashOutline"]])];

  // Batch 15: Cash flow analysis, FCF and ratios.
  Object.assign(sources,{"fsaCashII":["CFA Institute · Cash flows II","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-statements-of-cash-flows-ii"],"fsaFCFVal":["CFA Institute · Free cash flow valuation (Level II extension)","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"],"fsaCashRatio":["IFT · Cash flow ratios (supplemental)","https://ift.world/booklets/fra-understanding-cash-flow-statements-part4/"],"fsaCashErrata":["CFA Institute · 2027 errata","https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf"],"fsaCashIAS7":["IAS 7","https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows.html/"]});
  const cf2=chapters.fsa['cash-quality'];cf2.sections.push(...[
  {
    "title": "5.1 — Nguồn và mục đích sử dụng tiền|5.1 — Sources and uses of cash",
    "text": "Đọc reported cash flows theo ba câu hỏi: business tạo cash từ đâu, reinvest bao nhiêu và financing gap lấp thế nào. CFO dương, CFI âm, CFF âm có thể là firm trưởng thành tái đầu tư và trả vốn; CFO âm, CFI âm, CFF dương có thể là startup đầu tư bằng vốn huy động, nhưng cũng có thể distress. Không kết luận lifecycle từ dấu. Kiểm cash runway, debt maturity, restricted cash, acquisition, industry và seasonality. CFI dương do bán PPE không nhất thiết tốt; CFF dương do vay không phải operating performance.|Read reported flows through sources, reinvestment and funding gaps. Positive CFO with negative CFI/CFF may indicate a mature reinvesting and distributing firm; negative CFO/CFI and positive CFF may indicate a financed startup or distress. Signs alone do not establish lifecycle. Check cash runway, maturities, restricted cash, acquisitions, industry and seasonality. Positive CFI from disposals is not necessarily good; borrowing is not operating performance."
  },
  {
    "title": "5.2 — Chuẩn hóa dòng tiền theo doanh thu|5.2 — Revenue-based common-size cash flows",
    "text": "Chia từng cash flow line cho net revenue cùng kỳ và scope; outflows giữ dấu âm nếu trình bày signed. A sales 300, CFO 60,5, CFI −35, CFF −10: 20,17%, −11,67%, −3,33%; cash change 15,5/300=5,17% nếu không FX. B sales600, CFO90: CFO margin15%, thấp hơn A dù absolute CFO cao hơn. Kiểm gross/net revenue principal-agent, currency, seasonality và interest classification. Revenue zero hoặc rất nhỏ làm base không meaningful; không gán ratio 0.|Divide each cash-flow line by same-period, same-scope revenue; retain signed outflows. A sales300, CFO60.5, CFI−35, CFF−10: 20.17%, −11.67%, −3.33%; cash change 5.17% absent FX. B sales600, CFO90: margin15%, below A despite higher absolute CFO. Check principal-agent revenue presentation, currency, seasonality and interest classification. Zero or tiny revenue makes the base uninformative; do not assign zero."
  },
  {
    "title": "5.3 — Chuẩn hóa tổng thu và tổng chi|5.3 — Gross receipts and payments common-size",
    "text": "Chia mỗi inflow cho total gross inflows, mỗi outflow magnitude cho total gross outflows; mỗi nhóm riêng cộng 100%. Customer receipts280, borrowing25, inflows305: khách91,80%, vay8,20%. Operating payments219,5 gồm lãi/thuế, capex35, principal20, dividends15, outflows289,5: capex12,09%, principal6,91%. Không dùng net categories như gross flows. Cần direct lines hoặc disclosures; thiếu dữ liệu thì ghi limitation. CFA errata 15/04/2026 sửa Exhibit 3 trang161: financing net outflow −2.220 thay −2.120. Case này tự biên soạn.|Divide inflows by gross receipts and outflow magnitudes by gross payments; each group separately sums to 100%. Customer receipts280, borrowing25: 305 total, 91.80% and 8.20%. Operating payments219.5 including interest/taxes, capex35, principal20, dividends15: 289.5 outflows, capex12.09%, principal6.91%. Net categories are not gross flows. Use direct lines or disclosures and flag missing data. The 15 April 2026 CFA erratum corrects Exhibit 3 page161 financing net outflow from −2,120 to −2,220. This case is original."
  },
  {
    "title": "5.4 — Tính bền vững và chuyển đổi tiền|5.4 — Cash sustainability and conversion",
    "text": "CFO năm1 60, năm2 90 gồm AP tăng tạm35: normalized scenario 55 nếu timing reversal, không phải số audited. Cash conversion CFO/NI là analytical variant, khác cash-to-income CFA CFO/operating income. So nhiều kỳ, advances, factoring, supplier finance, tax refunds, stock compensation, working-capital releases. CFO âm do tăng inventory có thể hợp lý nếu demand/collections hỗ trợ. CFO dương nhờ trì hoãn supplier có thể đảo chiều. Đọc notes; không gán fraud từ một tỷ số.|CFO year1 60, year2 90 includes temporary AP increase35: normalized scenario55 if temporary timing, not an audited amount. CFO/NI is an analytical conversion measure, distinct from CFA cash-to-income CFO/operating income. Examine periods, advances, factoring, supplier finance, tax refunds, share compensation and working-capital releases. Negative CFO from inventory growth can be justified by demand/collections; supplier delays may reverse. Read notes rather than inferring fraud from one ratio."
  },
  {
    "title": "5.5 — FCFF và FCFE dành cho ai|5.5 — Capital claims: FCFF and FCFE",
    "text": "FCFF là cash khả dụng cho capital providers sau operating costs, operating taxes và reinvestment, trước debt service và equity distributions. FCFE là cash khả dụng cho common equity sau debt financing và reinvestment; không phải dividends thực trả. FCFF unlevered, FCFE levered. FCFF33, after-tax interest7,5, net borrowing5: FCFE30,5. Nếu net borrowing−15, FCFE10,5, FCFF giữ33 khi business không đổi. Preferred stock, NCI và nonoperating items cần xử lý riêng; case giả định chỉ debt và common equity.|FCFF is cash available to capital providers after operating costs, operating taxes and reinvestment, before debt service and equity distributions. FCFE is available to common equity after debt financing and reinvestment, not dividends paid. FCFF is unlevered, FCFE levered. FCFF33, after-tax interest7.5, net borrowing5: FCFE30.5. If net borrowing−15, FCFE10.5 with unchanged FCFF. Preferred stock, NCI and nonoperating items need separate treatment; example assumes only debt and common equity."
  },
  {
    "title": "5.6 — Đầu tư vốn cố định và lưu động|5.6 — FCInv and WCInv",
    "text": "FCInv là cash investment vào operating long-term assets, thường net relevant disposal proceeds nếu dùng net convention; gross CapEx khác net investment. Capex40, disposal proceeds5 → FCInv35. WCInv là increase noncash operating WC, loại debt, excess cash và financing accounts. AR+8, inventory+7, AP+3 → WCInv12. Positive WCInv trừ FCF, negative release cộng. CFO đã reflect WCInv thì không trừ lần nữa. Loại FX, acquisition, write-down và noncash additions. Không double count sale proceeds.|FCInv is cash invested in operating long-term assets, often net of relevant disposal proceeds under a net convention; gross capex differs. Capex40 less proceeds5 gives FCInv35. WCInv is the increase in noncash operating WC excluding debt, excess cash and financing accounts. AR+8, inventory+7, AP+3 give 12. Positive investment reduces FCF; a release increases it. Do not subtract WCInv again from CFO. Remove FX, acquisitions, write-downs and noncash additions. Do not double count disposal proceeds."
  },
  {
    "title": "5.7 — Tính FCFF và FCFE từ NI|5.7 — FCFF and FCFE from net income",
    "text": "FCFF=NI+NCC+Int×(1−T)−FCInv−WCInv; FCFE=NI+NCC−FCInv−WCInv+net borrowing. NCC là net noncash adjustments thích hợp, không cộng mọi expense. NI common earnings, Int interest expense, T rate áp dụng cho shield. EBIT80, D&A20, interest10, T25%, NI52,5; NCC20, FCInv35, WCInv12, borrowing ròng5. FCFF=52,5+20+7,5−35−12=33; FCFE=52,5+20−35−12+5=30,5. Giả định interest accrued=paid, deductible ngay, tax expense=current cash tax, không preferred/NCI/nonoperating items.|FCFF=NI+NCC+Int×(1−T)−FCInv−WCInv; FCFE=NI+NCC−FCInv−WCInv+net borrowing. NCC is appropriate net noncash adjustments, not every expense. NI common earnings, Int interest expense, T applicable shield rate. EBIT80, D&A20, interest10, T25% give NI52.5; NCC20, FCInv35, WCInv12, net borrowing5. FCFF=52.5+20+7.5−35−12=33; FCFE=52.5+20−35−12+5=30.5. Assume accrued=paid interest, immediate deductibility, current expense=cash tax, no preferred/NCI/nonoperating items."
  },
  {
    "title": "5.8 — Tính từ EBIT và EBITDA|5.8 — FCFF from EBIT and EBITDA",
    "text": "NOPAT=normalized operating EBIT×(1−T). Khi D&A là noncash charge duy nhất, FCFF=EBIT×(1−T)+D&A−FCInv−WCInv. EBITDA route=EBITDA×(1−T)+D&A×T−FCInv−WCInv; cộng D&A×T vì tax tính trên EBIT không phải EBITDA. EBIT80, EBITDA100, D&A20, T25%, FCInv35, WCInv12: 60+20−35−12=33 và 75+5−35−12=33. EBITDA không phải FCF; không cộng full D&A sau EBITDA×(1−T). Nếu tax depreciation khác book, loss carryforward hoặc nondeductibility, lập cash tax model nhất quán.|NOPAT=normalized operating EBIT×(1−T). With D&A the sole noncash charge, FCFF=EBIT×(1−T)+D&A−FCInv−WCInv. EBITDA route=EBITDA×(1−T)+D&A×T−FCInv−WCInv; tax is computed on EBIT, not EBITDA. EBIT80, EBITDA100, D&A20, T25%, FCInv35, WCInv12 give 60+20−35−12=33 and 75+5−35−12=33. EBITDA is not FCF; do not add full D&A after tax-adjusted EBITDA. Use consistent cash-tax modeling for differing tax depreciation, losses or nondeductibility."
  },
  {
    "title": "5.9 — Tính từ CFO và phân loại lãi vay|5.9 — CFO route and interest classification bridge",
    "text": "Case interest paid trong CFO, deductible ngay: CFO=52,5+20−12=60,5; FCFF=60,5+7,5−35=33; FCFE=60,5−35+5=30,5. Nếu interest paid10 chuyển CFF, reported CFO70,5 nhưng cash tax17,5 vẫn chứa shield2,5. FCFF=70,5−2,5−35=33; FCFE=70,5−10−35+5=30,5. Không cộng after-tax interest lần nữa. Normalize CFO về classification nhất quán, remove nonoperating cash và estimate unlevered cash taxes. Actual shield có thể khác Int×T; interest expense khác paid, capitalized interest hoặc tax classification cần bridge chi tiết. Case IFRS18 không specified main business activities.|With interest in CFO and immediately deductible: CFO=52.5+20−12=60.5; FCFF=60.5+7.5−35=33; FCFE=60.5−35+5=30.5. Moving paid interest10 to CFF makes reported CFO70.5 but cash taxes17.5 retain shield2.5. FCFF=70.5−2.5−35=33; FCFE=70.5−10−35+5=30.5. Do not add after-tax interest twice. Normalize classifications, remove nonoperating cash and estimate unlevered taxes. Actual shield may differ from Int×T; expense/payment differences, capitalization or tax classification require detailed adjustments. IFRS18 example assumes no specified main business activities."
  },
  {
    "title": "5.10 — Vay ròng, cổ tức và cơ cấu vốn|5.10 — Net borrowing and distributions",
    "text": "Net borrowing=cash debt proceeds−principal repaid; debt carrying change còn FX/accretion/noncash lease. Borrow25, repay20 →5. Dividends15 và buybacks là uses of FCFE, không trừ khi tính FCFE; share issue không phải cash flow tạo cho common holders. FCFE30,5, dividend15 không đảm bảo phần còn lại có thể trả vì covenants, regulation, legal restrictions. Vay nhiều tăng FCFE hiện tại nhưng tăng risk, financing costs và future debt service, không tự tăng FCFF.|Net borrowing=cash debt proceeds−principal repaid; book debt changes include FX/accretion/noncash leases. Borrow25, repay20 gives five. Dividends15 and repurchases are uses of FCFE, not deductions in FCFE; share issuance is not cash generated for common holders. FCFE30.5 versus dividends15 does not guarantee distribution capacity because of covenants, regulation and restrictions. More debt can raise current FCFE but future risk and service increase; FCFF does not automatically rise."
  },
  {
    "title": "5.11 — CapEx duy trì và mở rộng|5.11 — Maintenance and growth CapEx",
    "text": "Maintenance CapEx duy trì capacity hiện tại, growth CapEx mở rộng capacity hoặc efficiency; statements thường không tách rõ. Depreciation proxy thô vì historical cost, asset age, inflation, technology. CFO60,5, capex35 gồm estimate maintenance20/growth15: CFO−total=25,5; CFO−maintenance=40,5 là scenario trước growth investment, không phải FCFF33. Không bỏ growth CapEx khi forecast growth từ đầu tư đó. Kiểm management disclosures, replacement cycles, unit capacity và sensitivity; align growth, reinvestment, ROIC.|Maintenance CapEx sustains capacity; growth CapEx expands capacity or efficiency; statements rarely split precisely. Depreciation is a rough proxy due to cost, asset age, inflation and technology. CFO60.5, capex35 with estimated maintenance20/growth15: CFO−total=25.5; CFO−maintenance=40.5 is a pre-growth scenario, not FCFF33. Do not omit investment supporting forecast growth. Review disclosures, replacement cycles, capacity and sensitivity; align growth, reinvestment and ROIC."
  },
  {
    "title": "5.12 — Tỷ số hiệu quả: doanh thu, tài sản và vốn|5.12 — Performance ratios: revenue, assets, equity",
    "text": "CFO60,5 sau interest/tax, net revenue300, average assets250, average equity125: cash flow to revenue=20,17%; cash return on assets=24,2%; cash return on equity=48,4%. Không phải accounting ROA/ROE. Dùng opening/closing averages hoặc representative time averages khi material changes; align parent/consolidated scope. Classification có thể tăng cash ratios dù economics không đổi, normalize peers. Negative equity hoặc denominator zero cần flag.|CFO60.5 after interest/tax, revenue300, average assets250, average equity125 give cash flow to revenue20.17%, cash return on assets24.2%, cash return on equity48.4%. Not accounting ROA/ROE. Use beginning/ending or representative time averages and align entity scope. Classification can increase cash ratios without economic change; normalize peers. Flag negative equity or zero denominators."
  },
  {
    "title": "5.13 — Tỷ số tiền trên thu nhập và mỗi cổ phần|5.13 — Cash to income and cash per share",
    "text": "Cash to income CFA=CFO/operating income: 60,5/80=0,75625. CFO/NI=60,5/52,5≈1,1524 là metric khác. Cash flow per share=(CFO−preferred dividends)/common shares outstanding theo convention module, ghi share-count basis; 20 shares không đổi, no preferred →3,025; nếu preferred dividends5 thì2,775 với CFO unchanged. Không phải EPS hay FCFE/share; chưa trừ reinvestment và financing. Operating income không dương làm ratio khó diễn giải.|CFA cash to income=CFO/operating income: 60.5/80=.75625. CFO/NI=60.5/52.5≈1.1524 is different. Cash flow per share=(CFO−preferred dividends)/common shares outstanding under module convention; state share-count basis. Constant20 shares and no preferred give3.025; preferred dividends5 give2.775 with unchanged CFO. Not EPS or FCFE/share; investment and financing remain. Nonpositive operating income complicates interpretation."
  },
  {
    "title": "5.14 — Tỷ số bảo đảm nợ và lãi vay|5.14 — Debt and cash interest coverage",
    "text": "Debt coverage=CFO/total debt: 60,5/100=.605 với interest-bearing debt cuối kỳ100; không phải thời gian trả nợ chắc chắn. Cash interest coverage=(CFO+interest paid+taxes paid)/interest paid nếu cả hai đã trừ CFO: (60,5+10+17,5)/10=8,8. Nếu interest nằm CFF, CFO70,5: (70,5+17,5)/10=8,8; không cộng interest twice. Nếu tax ngoài CFO, không add khoản chưa deduct. Interest paid zero → undefined, không gán 0. EBIT interest coverage80/10=8 là accrual measure khác.|Debt coverage=CFO/total debt: 60.5/100=.605 with ending interest-bearing debt100, not guaranteed repayment time. Cash interest coverage=(CFO+interest paid+taxes paid)/interest paid if both deducted: (60.5+10+17.5)/10=8.8. With interest in CFF, CFO70.5: (70.5+17.5)/10=8.8; no double addback. Do not add taxes outside CFO. Zero paid interest is undefined, not zero. EBIT coverage80/10=8 is a distinct accrual measure."
  },
  {
    "title": "5.15 — Tỷ số chi đầu tư, trả gốc và cổ tức|5.15 — Reinvestment, repayment and dividend coverage",
    "text": "CFO60,5, gross long-term asset purchases35, long-term principal repayment20, dividends15. Reinvestment=60,5/35=1,7286; debt payment=60,5/20=3,025; dividend payment=60,5/15=4,0333; investing and financing coverage=60,5/(35+20+15)=.8643. Không dùng net CFI+CFF −45 thay gross outflows70. Từng coverage >1 không đảm bảo cover đồng thời. Under1 cần nguồn khác/cash reserves, không tự bankruptcy. Kiểm debt maturities, mandatory investment và dividend flexibility.|CFO60.5, gross long-term asset purchases35, long-term principal20, dividends15. Reinvestment=1.7286, debt payment=3.025, dividend payment=4.0333, investing and financing coverage=60.5/70=.8643. Do not use net CFI+CFF −45 rather than gross outflows70. Individual ratios above one do not establish simultaneous coverage. Below one calls for other sources/reserves, not automatic bankruptcy. Review maturity, mandatory investment and distribution flexibility."
  },
  {
    "title": "5.16 — Mở rộng DCF: dòng tiền và suất chiết khấu|5.16 — DCF extension: match cash flow and discount rate",
    "text": "FCFF discount WACC cho operating assets; FCFE discount cost of equity cho common equity. WACC=market equity weight×Ke+market debt weight×Kd×(1−T) khi no preferred. Ví dụ forward FCFF năm1=33, WACC10%, g3%, sustainable perpetual growth/reinvestment: operating value=33/(.10−.03)=471,43. Excess cash20, market debt100, no other claims: equity391,43, 20 shares →19,57/share. Không add operating cash đã valued, trừ NCI/preferred phù hợp; không trừ debt lần nữa từ FCFE valuation. g<WACC hoặc g<Ke tương ứng. WACC11% → operating value412,5. Đây là bridge Level II, không phải full coverage hay stock forecast.|Discount FCFF at WACC for operating assets; FCFE at cost of equity for common equity. WACC uses market equity weight×Ke plus market debt weight×Kd×(1−T), absent preferred. Forward year-one FCFF33, WACC10%, g3%, sustainable perpetual growth/reinvestment: operating value471.43. Excess cash20, market debt100, no other claims: common equity391.43, 20 shares →19.57/share. Do not add already-valued operating cash, adjust NCI/preferred and do not subtract debt again from FCFE valuation. Require g<WACC or g<Ke respectively. WACC11% gives412.5. Level II bridge, not full coverage or stock forecast."
  },
  {
    "title": "5.17 — Case tổng hợp và kiểm tra|5.17 — Integrated case and checks",
    "text": "Revenue300, EBIT80, D&A20, interest10, tax25%, NI52,5, WCInv12, cash capex35, borrow25 repay20 dividends15. CFO60,5, CFI−35, CFF−10, cash change15,5. Direct receipts280/payments219,5 giả định cùng totals. FCFF33, FCFE30,5, CFO−capex25,5; FCFE−dividends15,5=net cash change vì không other flows. Kiểm 4 routes FCFF, FCFE và classification bridge. Không extrapolate cash ratios một kỳ bất thường. Bank/insurer có debt/interest mang tính operating; industrial FCFF/CapEx models thường không phù hợp, dùng sector-specific equity/regulated capital analysis.|Revenue300, EBIT80, D&A20, interest10, tax25%, NI52.5, WCInv12, capex35, borrow25 repay20 dividends15. CFO60.5, CFI−35, CFF−10, cash change15.5. Direct receipts280/payments219.5 assume matching totals. FCFF33, FCFE30.5, CFO−capex25.5; FCFE−dividends15.5 equals cash change absent other flows. Reconcile four FCFF routes, FCFE and classification. Do not extrapolate one unusual period. Banks/insurers have operational debt and interest; conventional industrial FCFF/CapEx models often fail, use sector-specific equity/regulated-capital analysis."
  }
]);cf2.practice=[...(cf2.practice||[]),...[
  {
    "id": "q2027-fsa5-01",
    "los": 1,
    "question": "Sales300, CFO60.5. CFO margin?|Sales300, CFO60.5. CFO margin?",
    "options": [
      "24.2%|24.2%",
      "15%|15%",
      "20.17%|20.17%"
    ],
    "correct": 2,
    "explanation": "60.5/300≈20.17%.|60.5/300≈20.17%."
  },
  {
    "id": "q2027-fsa5-02",
    "los": 1,
    "question": "A sales300 CFO60.5, B sales600 CFO90. Margin cao hơn?|A sales300 CFO60.5, B sales600 CFO90. Higher margin?",
    "options": [
      "A|A",
      "B|B",
      "Bằng nhau|Equal"
    ],
    "correct": 0,
    "explanation": "A20.17%, B15%.|A20.17%, B15%."
  },
  {
    "id": "q2027-fsa5-03",
    "los": 1,
    "question": "CFO60.5, CFI−35, CFF−10, no FX. Cash change?|CFO60.5, CFI−35, CFF−10, no FX. Cash change?",
    "options": [
      "25.5|25.5",
      "15.5|15.5",
      "105.5|105.5"
    ],
    "correct": 1,
    "explanation": "60.5−35−10=15.5.|60.5−35−10=15.5."
  },
  {
    "id": "q2027-fsa5-04",
    "los": 1,
    "question": "Thu khách280, vay25. Tỷ trọng thu khách?|Receipts280, borrowing25. Customer share?",
    "options": [
      "8.20%|8.20%",
      "91.80%|91.80%",
      "93.33%|93.33%"
    ],
    "correct": 1,
    "explanation": "280/305≈91.80%.|280/305≈91.80%."
  },
  {
    "id": "q2027-fsa5-05",
    "los": 1,
    "question": "Gross outflows289.5, capex35. Capex share?|Gross outflows289.5, capex35. Capex share?",
    "options": [
      "11.67%|11.67%",
      "35%|35%",
      "12.09%|12.09%"
    ],
    "correct": 2,
    "explanation": "35/289.5≈12.09%.|35/289.5≈12.09%."
  },
  {
    "id": "q2027-fsa5-06",
    "los": 1,
    "question": "CFO90 gồm AP tăng tạm35. Normalized scenario?|CFO90 includes temporary AP35. Normalized scenario?",
    "options": [
      "55|55",
      "125|125",
      "90|90"
    ],
    "correct": 0,
    "explanation": "90−35=55; chỉ là kịch bản.|90−35=55; a scenario only."
  },
  {
    "id": "q2027-fsa5-07",
    "los": 1,
    "question": "CFO/CFI âm, CFF dương. Kết luận?|Negative CFO/CFI, positive CFF. Conclusion?",
    "options": [
      "Xem funding, lifecycle, risk|Assess funding, lifecycle, risk",
      "Chắc chắn phá sản|Definitely bankrupt",
      "Luôn startup tốt|Always healthy startup"
    ],
    "correct": 0,
    "explanation": "Dấu không đủ.|Signs alone insufficient."
  },
  {
    "id": "q2027-fsa5-08",
    "los": 1,
    "question": "CFI dương do bán PPE. Operating strength?|Positive CFI from PPE sale. Operating strength?",
    "options": [
      "Luôn có|Always",
      "Có nếu CFO âm|Yes if CFO negative",
      "Không tự động|Not necessarily"
    ],
    "correct": 2,
    "explanation": "Sale proceeds không phải recurring CFO.|Sale proceeds are not recurring CFO."
  },
  {
    "id": "q2027-fsa5-09",
    "los": 1,
    "question": "Chỉ net categories, đủ tính gross receipts share?|Only net categories, sufficient for gross receipt share?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Dùng CFI|Use CFI"
    ],
    "correct": 1,
    "explanation": "Cần gross data.|Gross data required."
  },
  {
    "id": "q2027-fsa5-10",
    "los": 1,
    "question": "Transfer nội bộ CCE. Net cash effect?|Transfer within CCE. Net cash effect?",
    "options": [
      "Dương|Positive",
      "Âm|Negative",
      "0|0"
    ],
    "correct": 2,
    "explanation": "Chuyển trong CCE không tạo cash flow.|Transfers within CCE excluded."
  },
  {
    "id": "q2027-fsa5-11",
    "los": 1,
    "question": "CFO tăng nhờ factoring. Analyst làm gì?|CFO rises via factoring. Analyst action?",
    "options": [
      "Kiểm substance/recurrence|Check substance/recurrence",
      "Luôn fraud|Always fraud",
      "Luôn extrapolate|Always extrapolate"
    ],
    "correct": 0,
    "explanation": "Kiểm obligations và timing.|Check obligations and timing."
  },
  {
    "id": "q2027-fsa5-12",
    "los": 1,
    "question": "Revenue zero, CFO/revenue?|Revenue zero, CFO/revenue?",
    "options": [
      "0%|0%",
      "Không xác định|Undefined",
      "100%|100%"
    ],
    "correct": 1,
    "explanation": "Không chia 0.|Do not divide by zero."
  },
  {
    "id": "q2027-fsa5-13",
    "los": 2,
    "question": "NI52.5, NCC20, interest10, T25%, FCInv35, WCInv12. FCFF?|NI52.5, NCC20, interest10, T25%, FCInv35, WCInv12. FCFF?",
    "options": [
      "25.5|25.5",
      "33|33",
      "40.5|40.5"
    ],
    "correct": 1,
    "explanation": "52.5+20+7.5−35−12=33.|52.5+20+7.5−35−12=33."
  },
  {
    "id": "q2027-fsa5-14",
    "los": 2,
    "question": "CFO60.5 after interest, FCInv35, net borrowing5. FCFE?|CFO60.5 after interest, FCInv35, net borrowing5. FCFE?",
    "options": [
      "30.5|30.5",
      "25.5|25.5",
      "33|33"
    ],
    "correct": 0,
    "explanation": "60.5−35+5=30.5.|60.5−35+5=30.5."
  },
  {
    "id": "q2027-fsa5-15",
    "los": 2,
    "question": "EBIT80, T25%, D&A20, FCInv35, WCInv12. FCFF?|EBIT80, T25%, D&A20, FCInv35, WCInv12. FCFF?",
    "options": [
      "45|45",
      "60|60",
      "33|33"
    ],
    "correct": 2,
    "explanation": "60+20−35−12=33.|60+20−35−12=33."
  },
  {
    "id": "q2027-fsa5-16",
    "los": 2,
    "question": "EBITDA100, D&A20, T25%, FCInv35, WCInv12. FCFF?|EBITDA100, D&A20, T25%, FCInv35, WCInv12. FCFF?",
    "options": [
      "33|33",
      "48|48",
      "28|28"
    ],
    "correct": 0,
    "explanation": "75+5−35−12=33.|75+5−35−12=33."
  },
  {
    "id": "q2027-fsa5-17",
    "los": 2,
    "question": "Interest10 chuyển CFF, CFO70.5, tax shield2.5, FCInv35. FCFF?|Interest10 in CFF, CFO70.5, tax shield2.5, FCInv35. FCFF?",
    "options": [
      "43|43",
      "33|33",
      "35.5|35.5"
    ],
    "correct": 1,
    "explanation": "70.5−2.5−35=33.|70.5−2.5−35=33."
  },
  {
    "id": "q2027-fsa5-18",
    "los": 2,
    "question": "CFO70.5 excludes interest10, FCInv35, net borrowing5. FCFE?|CFO70.5 excludes interest10, FCInv35, net borrowing5. FCFE?",
    "options": [
      "40.5|40.5",
      "35.5|35.5",
      "30.5|30.5"
    ],
    "correct": 2,
    "explanation": "70.5−10−35+5=30.5.|70.5−10−35+5=30.5."
  },
  {
    "id": "q2027-fsa5-19",
    "los": 2,
    "question": "AR+8 inventory+7 AP+3, no other changes. WCInv?|AR+8 inventory+7 AP+3, no other changes. WCInv?",
    "options": [
      "18|18",
      "−12|−12",
      "12|12"
    ],
    "correct": 2,
    "explanation": "8+7−3=12.|8+7−3=12."
  },
  {
    "id": "q2027-fsa5-20",
    "los": 2,
    "question": "CFO đã reflect WCInv. Trừ lại khi tính FCFF?|CFO reflects WCInv. Deduct again?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Chỉ positive|Only if positive"
    ],
    "correct": 0,
    "explanation": "Trùng adjustment.|Double counting."
  },
  {
    "id": "q2027-fsa5-21",
    "los": 2,
    "question": "Borrow25 repay20, debt carrying tăng9. Net borrowing?|Borrow25 repay20, book debt rises9. Net borrowing?",
    "options": [
      "9|9",
      "5|5",
      "25|25"
    ],
    "correct": 1,
    "explanation": "25−20=5.|25−20=5."
  },
  {
    "id": "q2027-fsa5-22",
    "los": 2,
    "question": "CFO60.5, avg assets250. Cash ROA?|CFO60.5, avg assets250. Cash ROA?",
    "options": [
      "24.2%|24.2%",
      "20.17%|20.17%",
      "48.4%|48.4%"
    ],
    "correct": 0,
    "explanation": "60.5/250=.242.|60.5/250=.242."
  },
  {
    "id": "q2027-fsa5-23",
    "los": 2,
    "question": "CFO60.5, avg equity125. Cash ROE?|CFO60.5, avg equity125. Cash ROE?",
    "options": [
      "24.2%|24.2%",
      "60.5%|60.5%",
      "48.4%|48.4%"
    ],
    "correct": 2,
    "explanation": "60.5/125=.484.|60.5/125=.484."
  },
  {
    "id": "q2027-fsa5-24",
    "los": 2,
    "question": "CFO60.5, operating income80, NI52.5. Cash to income?|CFO60.5, operating income80, NI52.5. Cash to income?",
    "options": [
      "1.1524|1.1524",
      "0.75625|0.75625",
      "0.875|0.875"
    ],
    "correct": 1,
    "explanation": "60.5/80=.75625.|60.5/80=.75625."
  },
  {
    "id": "q2027-fsa5-25",
    "los": 2,
    "question": "CFO60.5, preferred dividends5, constant shares20. Cash per share?|CFO60.5, preferred dividends5, constant shares20. Cash per share?",
    "options": [
      "3.025|3.025",
      "2.775|2.775",
      "2.625|2.625"
    ],
    "correct": 1,
    "explanation": "(60.5−5)/20=2.775.|(60.5−5)/20=2.775."
  },
  {
    "id": "q2027-fsa5-26",
    "los": 2,
    "question": "CFO60.5, total debt100. Debt coverage?|CFO60.5, total debt100. Debt coverage?",
    "options": [
      "1.653|1.653",
      "6.05|6.05",
      "0.605|0.605"
    ],
    "correct": 2,
    "explanation": "60.5/100=.605.|60.5/100=.605."
  },
  {
    "id": "q2027-fsa5-27",
    "los": 2,
    "question": "CFO60.5 includes interest10 and taxes17.5. Cash interest coverage?|CFO60.5 includes interest10 and taxes17.5. Cash interest coverage?",
    "options": [
      "8.8|8.8",
      "6.05|6.05",
      "8|8"
    ],
    "correct": 0,
    "explanation": "(60.5+10+17.5)/10=8.8.|(60.5+10+17.5)/10=8.8."
  },
  {
    "id": "q2027-fsa5-28",
    "los": 2,
    "question": "CFO70.5 excludes interest10, includes tax17.5. Cash interest coverage?|CFO70.5 excludes interest10, includes tax17.5. Cash interest coverage?",
    "options": [
      "9.8|9.8",
      "7.05|7.05",
      "8.8|8.8"
    ],
    "correct": 2,
    "explanation": "(70.5+17.5)/10=8.8.|(70.5+17.5)/10=8.8."
  },
  {
    "id": "q2027-fsa5-29",
    "los": 2,
    "question": "CFO60.5, gross capex35. Reinvestment?|CFO60.5, gross capex35. Reinvestment?",
    "options": [
      "0.5785|0.5785",
      "1.7286|1.7286",
      "0.425|0.425"
    ],
    "correct": 1,
    "explanation": "60.5/35≈1.7286.|60.5/35≈1.7286."
  },
  {
    "id": "q2027-fsa5-30",
    "los": 2,
    "question": "CFO60.5, principal paid20. Debt payment?|CFO60.5, principal paid20. Debt payment?",
    "options": [
      "3.025|3.025",
      "0.3306|0.3306",
      "0.605|0.605"
    ],
    "correct": 0,
    "explanation": "60.5/20=3.025.|60.5/20=3.025."
  },
  {
    "id": "q2027-fsa5-31",
    "los": 2,
    "question": "CFO60.5, dividends paid15. Dividend payment?|CFO60.5, dividends paid15. Dividend payment?",
    "options": [
      "4.0333|4.0333",
      "0.2479|0.2479",
      "3.025|3.025"
    ],
    "correct": 0,
    "explanation": "60.5/15≈4.0333.|60.5/15≈4.0333."
  },
  {
    "id": "q2027-fsa5-32",
    "los": 2,
    "question": "CFO60.5, gross investing/financing outflows70, net45. Combined coverage?|CFO60.5, gross investing/financing outflows70, net45. Combined coverage?",
    "options": [
      "1.3444|1.3444",
      "1.157|1.157",
      "0.8643|0.8643"
    ],
    "correct": 2,
    "explanation": "60.5/70≈.8643.|60.5/70≈.8643."
  },
  {
    "id": "q2027-fsa5-33",
    "los": 2,
    "question": "Forward FCFF33, WACC10%, g3%. Operating value?|Forward FCFF33, WACC10%, g3%. Operating value?",
    "options": [
      "330|330",
      "471.43|471.43",
      "1100|1100"
    ],
    "correct": 1,
    "explanation": "33/(.10−.03)≈471.43.|33/(.10−.03)≈471.43."
  },
  {
    "id": "q2027-fsa5-34",
    "los": 2,
    "question": "Suất chiết khấu FCFE?|FCFE discount rate?",
    "options": [
      "Cost of equity|Cost of equity",
      "WACC|WACC",
      "Pre-tax cost of debt|Pre-tax cost of debt"
    ],
    "correct": 0,
    "explanation": "Khớp common equity claim.|Match common equity claim."
  },
  {
    "id": "q2027-fsa5-35",
    "los": 2,
    "question": "Forecast growth dựa vào growth CapEx. Bỏ CapEx này khỏi FCF?|Forecast growth depends on growth CapEx. Omit this from FCF?",
    "options": [
      "Luôn có|Always",
      "Nếu depreciation thấp|If depreciation low",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Growth và reinvestment phải consistent.|Growth and reinvestment must align."
  }
]];cf2.refs=[...new Set([...(cf2.refs||[]),...["fsaCashII","fsaFCFVal","fsaCashRatio","fsaCashErrata","fsaCashIAS7"]])];

  // Batch 16: inventory analysis.
  Object.assign(sources,{"fsaInventory":["CFA Institute · Inventories","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analysis-of-inventories"],"fsaIAS2":["IAS 2","https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"],"fsaInventoryGAAP":["KPMG · IFRS vs US GAAP","https://kpmg.com/us/en/articles/2023/inventory-accounting.html"],"fsaInventoryOutline":["CFA Institute · 2027 outline","https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"],"fsaInventoryErrata":["CFA Institute · 2027 errata","https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf"],"fsaInventoryTax":["IRS · Inventory methods","https://www.irs.gov/publications/p538"]});
  const inv=chapters.fsa['assets-debt'];inv.sections.push(...[
  {
    "title": "6.1 — Bản chất và vòng đời tồn kho|6.1 — Inventory lifecycle",
    "text": "Inventory là asset giữ để bán trong ordinary course, đang sản xuất để bán, hoặc materials/supplies sẽ tiêu dùng trong sản xuất hoặc cung cấp dịch vụ. Raw materials (RM) → work in progress (WIP) → finished goods (FG) → cost of goods sold (COGS) khi bán. Merchandising firm mua hàng hoàn chỉnh để resale; manufacturing firm chuyển raw materials, direct labor và allocated production overhead vào WIP/FG. Ví dụ RM đầu20 + mua80 − đưa vào sản xuất70 = RM cuối30; WIP đầu10 + materials70 + labor30 + overhead20 − cost of goods manufactured110 = WIP cuối20; FG đầu15 + COGM110 − COGS95 = FG cuối30. Tổng tồn kho cuối80. Cash timing khác expense timing; bán chịu ghi COGS dù cash chưa thu.|Inventory comprises assets held for ordinary-course sale, in production for sale, or materials/supplies consumed in production or services. Raw materials (RM) → work in progress (WIP) → finished goods (FG) → cost of goods sold (COGS) on sale. Merchandisers buy resale goods; manufacturers assign materials, direct labor and production overhead to WIP/FG. Opening RM20 + purchases80 − materials used70 = closing RM30; opening WIP10 + materials70 + labor30 + overhead20 − cost of goods manufactured110 = WIP20; opening FG15 + COGM110 − COGS95 = FG30. Closing total80. Cash timing differs from expense recognition; credit sales recognize COGS before collection."
  },
  {
    "title": "6.2 — Chi phí nào được vốn hóa?|6.2 — Inventoriable costs and period costs",
    "text": "IAS 2 cost gồm purchase price sau discounts/rebates, import duty và nonrecoverable taxes, transport/handling, conversion costs và other costs để đưa inventory đến location/condition hiện tại. Không gồm recoverable VAT, abnormal waste, storage không cần cho production stage, general admin không đóng góp và selling costs. Ví dụ invoice100, rebate5, freight8, nonrecoverable duty2: inventory105; quảng cáo6 expense riêng. Fixed production overhead phân bổ theo normal capacity: overhead120, normal output1.000, actual low600 do idle → 72 allocated, 48 expense; không tăng unit cost để hấp thụ toàn overhead. Nếu abnormal high production, giảm unit allocation để không ghi cao hơn actual costs. Variable overhead theo actual use. Borrowing costs chỉ vốn hóa qualifying inventory nếu IAS23 áp dụng, lưu ý scope exceptions.|IAS 2 cost includes purchase price net of discounts/rebates, import duties and nonrecoverable taxes, transport/handling, conversion and other costs bringing inventory to its present location/condition. Exclude recoverable VAT, abnormal waste, unnecessary storage, unrelated administration and selling costs. Invoice100, rebate5, freight8, nonrecoverable duty2 yields inventory105; advertising6 is separate expense. Fixed production overhead is allocated using normal capacity: overhead120, normal output1,000, unusually low output600 → allocate72, expense48; do not inflate unit cost to absorb idleness. At abnormally high production reduce unit allocation to avoid exceeding actual costs. Variable overhead uses actual production use. Borrowing costs apply to qualifying inventory only under IAS23 and its scope exceptions."
  },
  {
    "title": "6.3 — Cost flow khác luồng hàng thực|6.3 — Cost flow versus physical flow",
    "text": "Cost flow assumption phân bổ cost giữa sold units và ending inventory, không tự mô tả hàng nào được giao. Goods available for sale=beginning inventory+purchases (hoặc COGM trong finished-goods schedule); COGS=goods available−ending inventory trước các adjustment khác. Specific identification dùng noninterchangeable hoặc segregated projects, ví dụ hai máy riêng giá10 và16, bán máy16 → COGS16, ending10. Không chọn serial number tùy ý để điều khiển profit. IAS2 FIFO hoặc weighted average cho interchangeable inventory; LIFO không được IAS2 cho phép. US GAAP cho phép LIFO nếu phù hợp. Same nature/use cần consistent cost formula theo IAS2.|A cost flow assumption allocates costs to sold units and ending inventory, not necessarily physical shipment. Goods available=beginning inventory+purchases (or COGM in the finished-goods schedule); COGS=available−ending before other adjustments. Specific identification applies to noninterchangeable items or segregated projects: two individually tracked machines cost10 and16; sell the second → COGS16, ending10. Do not select serial numbers to engineer earnings. IAS2 permits FIFO or weighted average for interchangeable items, not LIFO. US GAAP permits LIFO when appropriate. IAS2 requires consistent formulas for similar nature/use."
  },
  {
    "title": "6.4 — FIFO, LIFO và bình quân: case lạm phát|6.4 — FIFO, LIFO and weighted average: rising costs",
    "text": "Giả định beginning100 units×10, purchase100×14, sau đó bán120×20; available200 units cost2.400, revenue2.400. FIFO: COGS100×10+20×14=1.280; ending80×14=1.120; gross profit1.120. LIFO: COGS100×14+20×10=1.600; ending80×10=800; gross profit800. Weighted average unit cost12: COGS1.440; ending960; gross profit960. Mỗi phương pháp COGS+ending=2.400; physical units và cash receipts/purchase payments giống nhau. Under rising costs, FIFO thường assets/profit cao hơn LIFO, không phải rule nếu layer liquidation, cost mix hoặc write-down khác.|Beginning100 units×10, purchase100×14, then sell120×20; available200 units cost2,400, revenue2,400. FIFO COGS1,280, ending1,120, gross profit1,120. LIFO COGS1,600, ending800, gross profit800. Weighted average unit cost12: COGS1,440, ending960, gross profit960. Each method reconciles COGS+ending to2,400; physical quantities and pre-tax customer/supplier cash flows are unchanged. Rising costs generally make FIFO assets/profit higher than LIFO, subject to layer liquidation, mix and write-downs."
  },
  {
    "title": "6.5 — Case giảm phát và giá không đổi|6.5 — Falling and constant costs",
    "text": "Đảo cost: beginning100×14, purchase100×10, bán120×20. FIFO COGS1.600, ending800, GP800; LIFO COGS1.280, ending1.120, GP1.120; weighted average COGS1.440, ending960, GP960. Khi all units cùng cost12, mọi method cho COGS1.440 và ending960. Inflation ở đây là acquisition unit cost của inventory, không nhất thiết CPI; mix và exchange rates có thể đổi cost. FIFO inventory thường gần recent costs; LIFO COGS thường gần recent costs, nhưng không khẳng định replacement cost chính xác nếu prices volatile.|Reverse costs: beginning100×14, purchase100×10, sell120×20. FIFO COGS1,600, ending800, GP800; LIFO COGS1,280, ending1,120, GP1,120; weighted average COGS1,440, ending960, GP960. With all units at12, all methods give COGS1,440 and ending960. Inflation refers to inventory acquisition costs, not necessarily CPI; product mix and FX matter. FIFO ending inventory and LIFO COGS often reflect more recent costs, not exact replacement costs in volatile markets."
  },
  {
    "title": "6.6 — Periodic và perpetual inventory systems|6.6 — Periodic versus perpetual inventory",
    "text": "Periodic cập nhật COGS cuối kỳ từ count; perpetual cập nhật từng giao dịch. FIFO thường giống nhau nếu transactions/cutoff nhất quán; LIFO và weighted average có thể khác. Timeline đầu100×10, bán60, mua100×14, bán60. Periodic LIFO COGS1.600, ending800; perpetual LIFO COGS60×10+60×14=1.440, ending40×10+40×14=960. Periodic average12: COGS1.440, ending960; moving average sau sale1 còn40×10, purchase100×14 → unit cost1.800/140=12,857143; sale2 cost771,4286; total COGS1.371,4286, ending1.028,5714. FIFO cả hai COGS1.280, ending1.120. Round cuối. Perpetual vẫn cần physical count/cycle counting để phát hiện shrinkage.|Periodic records COGS at period-end from counts; perpetual updates each transaction. FIFO normally agrees with consistent timing; LIFO and average may differ. Timeline opening100×10, sell60, buy100×14, sell60. Periodic LIFO COGS1,600, ending800; perpetual LIFO COGS600+840=1,440, ending960. Periodic average12 gives COGS1,440, ending960; moving average after first sale leaves40×10, purchase100×14 → unit cost1,800/140=12.857143; second sale771.4286; total COGS1,371.4286, ending1,028.5714. FIFO both1,280 and1,120. Round at end. Perpetual still needs physical counts/cycle counts for shrinkage."
  },
  {
    "title": "6.7 — Thuế, lợi nhuận và dòng tiền|6.7 — Tax, profit and cash effects",
    "text": "Case lạm phát ở trên, giả định cùng taxable costing method như book, tax25% trả ngay, không other expenses, opening inventory và equity giống nhau: FIFO tax280, NI840; LIFO tax200, NI600; average tax240, NI720. FIFO NI cao hơn LIFO240 nhưng CFO thấp hơn80 do cash tax; purchase/payment/customer cash giống nhau. Nếu all purchases paid1.400 và revenue collected2.400, CFO FIFO720, LIFO800, average760. Opening inventory1.000 đã mua kỳ trước; không trừ opening cost lần nữa khỏi cash. Nếu tax method không đổi giữa hai báo cáo hoặc tax chưa trả, cash tax advantage không tự phát sinh. US LIFO tax election có conformity requirements; đây là case giả định, không tư vấn thuế.|Rising-cost case, assume tax costing equals book costing, tax25% paid immediately, no other expenses and identical opening inventory/equity: FIFO tax280 and NI840; LIFO tax200 and NI600; average tax240 and NI720. FIFO NI exceeds LIFO by240 but CFO is80 lower due to cash tax; purchases/customer receipts unchanged. If all current purchases1,400 paid and revenue2,400 collected, CFO FIFO720, LIFO800, average760. Opening inventory1,000 was bought earlier, not another current cash outflow. If tax costing is unchanged or tax not paid, no automatic cash-tax benefit. US LIFO tax election has conformity requirements; illustrative, not tax advice."
  },
  {
    "title": "6.8 — LIFO reserve và điều chỉnh FIFO|6.8 — LIFO reserve and FIFO conversion",
    "text": "LIFO reserve R=FIFO inventory−LIFO inventory, nếu disclosed alternative là FIFO hoặc consistent approximation; không mặc định mọi reserve disclosure là FIFO. FIFO inventory=reported LIFO+R_end. Từ COGS=begin+purchases−end, COGS_FIFO=COGS_LIFO−(R_end−R_begin). Ví dụ R_begin200, R_end320, LIFO inventory800, LIFO COGS1.600: FIFO inventory1.120, COGS1.480. Tax25%: adjusted NI increase90; cumulative equity adjustment=320×.75=240, hypothetical DTL increase80 nếu tax base LIFO unchanged, no other differences. Đây là analytical restatement, không thay actual tax paid hay CFO. Nếu muốn hypothetical FIFO tax cash, model additional tax riêng; đừng đồng nhất adjustment NI với cash. Reserve âm hoặc falling cần kiểm price declines/liquidation/method scope.|LIFO reserve R=FIFO inventory−LIFO inventory when disclosed alternative is FIFO or consistent approximation; not every reserve uses FIFO. FIFO inventory=reported LIFO+R_end; from inventory identity, COGS_FIFO=COGS_LIFO−(R_end−R_begin). R_begin200, R_end320, LIFO inventory800, COGS1,600 → FIFO inventory1,120 and COGS1,480. At25% tax, adjusted NI increases90; cumulative equity adjustment320×.75=240 and hypothetical DTL80 if LIFO tax basis remains and no other differences. Analytical restatement does not change actual tax payments or CFO. Separately model hypothetical FIFO cash taxes if needed; NI adjustment is not cash. Negative/falling reserve warrants investigation of costs, liquidation and scope."
  },
  {
    "title": "6.9 — LIFO liquidation và lợi nhuận tạm thời|6.9 — LIFO liquidation",
    "text": "Khi sales vượt replenishment, older cost layers có thể vào COGS. Beginning layer100×5, buy60×12, sell100×20: LIFO COGS60×12+40×5=920; ending60×5=300. Nếu 100 units đều được thay thế ở current cost12, benchmark COGS1.200; reported GP1.080 so với benchmark800, excess280, tax25% → after-tax210. Đây là replacement-cost benchmark, không phải audited adjustment. Liquidation có thể do demand, supply constraints hoặc deliberate drawdown; không tự fraud. Reserve giảm có thể do falling prices dù quantity không giảm. Xem unit volumes, inventory layers, disclosed liquidation effect và recurring margin.|Selling more than replenishment may release older LIFO layers. Opening100×5, buy60×12, sell100×20: LIFO COGS60×12+40×5=920; ending60×5=300. At current replacement cost12 for all100 units, benchmark COGS1,200; reported GP1,080 versus benchmark800, excess280, after-tax210 at25%. Replacement-cost benchmark is not an audited adjustment. Liquidation may reflect demand, supply constraints or deliberate drawdown; not automatic fraud. Reserve decline may instead reflect falling prices. Inspect volumes, layers, disclosed liquidation effects and recurring margin."
  },
  {
    "title": "6.10 — Net realizable value và IAS 2|6.10 — Net realizable value and IAS 2",
    "text": "NRV=estimated selling price in ordinary course−estimated completion costs−costs necessary to make sale. Không phải fair value: NRV entity-specific, fair value market-participant measure. Cost100, expected price95, completion8, necessary selling costs7 → NRV80, write-down20; carrying80. IAS2 generally item-by-item, grouping chỉ phù hợp related similar items trong điều kiện nhất định, không offset profitable items tùy ý. Raw materials thường không write-down nếu finished goods dự kiến bán at/above cost; nếu cost finished goods vượt NRV, materials có thể write down, replacement cost có thể best available measure. Certain commodity broker-traders và producers có scope/measurement exceptions; case ordinary inventory.|NRV=estimated ordinary-course selling price−completion costs−costs necessary to sell. It differs from fair value: NRV is entity-specific. Cost100, price95, completion8, selling costs7 gives NRV80, write-down20 and carrying80. IAS2 normally tests item by item, with limited grouping of related similar items, not arbitrary offsetting. Materials are generally not written below cost when finished goods are expected to sell at/above cost; otherwise materials may be written down, replacement cost potentially the best measure. Certain commodity broker-traders and producers have measurement exceptions; this case concerns ordinary inventory."
  },
  {
    "title": "6.11 — US GAAP: lower of cost or market|6.11 — US GAAP: LCNRV and LCM",
    "text": "US GAAP inventory không dùng LIFO hoặc retail inventory method thường lower of cost and NRV. LIFO/retail method vẫn dùng lower of cost or market (LCM); market=replacement cost bounded by ceiling NRV và floor NRV−normal profit margin. Cost100, NRV90, normal profit15, floor75: replacement70 → market75, carrying75; replacement85 → market85; replacement110 → market90. Không dùng raw replacement cost nếu ngoài bounds. IFRS cùng cost100/NRV90 → carrying90. So peer phải kiểm method trước khi áp formula; không nói US GAAP luôn LCM.|US GAAP inventories outside LIFO/retail generally use lower of cost and NRV. LIFO/retail retain lower of cost or market (LCM); market is replacement cost bounded by NRV ceiling and NRV minus normal profit margin floor. Cost100, NRV90, normal profit15 gives floor75: replacement70 → market75, carrying75; replacement85 → market85; replacement110 → market90. Do not use replacement cost outside bounds. IFRS at cost100 and NRV90 gives carrying90. Check methods before comparison; US GAAP is not uniformly LCM."
  },
  {
    "title": "6.12 — Write-down, reversal và tác động báo cáo|6.12 — Write-down, reversal and reporting effects",
    "text": "IAS2 cost100, NRV75 → loss25, asset/equity giảm25 pre-tax, không cash chi mới; kỳ sau NRV90 khi goods còn held → reversal15, carrying90; NRV110 → reversal tối đa10 thêm, carrying100. Reversal giảm inventory expense kỳ đó. US GAAP annual-period write-down thường establishes new cost basis, không reverse khi recovery (interim guidance có nuance riêng). Giả định no tax, current assets150 incl inventory100, CL60: write-down25 làm CA125, current ratio2,5→2,0833; quick ratio (150−100)/60=.8333 unchanged nếu no other items. Indirect CFO: NI giảm25, net inventory decrease25 offset nếu dùng net change đúng; hoặc add loss và adjust inventory change excluding loss. Không add cả hai. Khi tax deductible, actual cash tax effect phụ thuộc tax rules/timing.|IAS2 cost100, NRV75 gives loss25, assets/equity down25 pre-tax, no new cash payment. Next NRV90 while held → reverse15, carrying90; NRV110 → further reversal limited to10, carrying100. Reversal reduces inventory expense. US GAAP annual write-down generally establishes a new cost basis, no recovery reversal (interim rules have nuances). No tax, current assets150 including inventory100, CL60: write-down25 lowers current ratio from2.5 to2.0833; quick ratio .8333 unchanged absent other items. Indirect CFO: NI down25 and net inventory decline25 offset when using net change, or add loss and exclude it from inventory adjustment. Never both. Cash-tax effects depend on deductibility/timing."
  },
  {
    "title": "6.13 — Inventory turnover, DIO và so sánh|6.13 — Inventory turnover and days on hand",
    "text": "Inventory turnover=COGS/average inventory; DIO=days in period/turnover, annual convention365. Case beginning1.000 cùng nhau: FIFO avg1.060, turnover1.280/1.060=1,2075, DIO302,2656; LIFO avg900, turnover1.600/900=1,7778, DIO205,3125. Không kết luận LIFO quản lý tốt hơn vì cùng physical flow. Gross margin FIFO46,67%, LIFO33,33%; average40%. DIO là cost-based proxy, không thời gian thực từng item. High turnover có thể do efficiency, stockouts hoặc write-down; CFA prerequisite errata 01/05/2026 làm rõ high inventory turnover ratio. Write-down có thể làm COGS tăng và average inventory giảm, turnover tăng mechanically tùy presentation. CCC=DIO+DSO−DPO; dùng consistent period và purchase denominator cho DPO nếu data có.|Turnover=COGS/average inventory; DIO=period days/turnover, annual convention365. Common beginning1,000: FIFO average1,060, turnover1.2075, DIO302.2656; LIFO average900, turnover1.7778, DIO205.3125. Do not infer superior operations from identical physical flows. Gross margins FIFO46.67%, LIFO33.33%, average40%. DIO is a cost proxy, not actual item age. High turnover can reflect efficiency, stockouts or write-downs; 1 May 2026 CFA prerequisite erratum clarifies the turnover label. Write-down may raise COGS and lower average inventory, mechanically raising turnover depending on presentation. CCC=DIO+DSO−DPO; align periods and use purchases for DPO when available."
  },
  {
    "title": "6.14 — Thuyết minh, cutoff và quyền kiểm soát|6.14 — Disclosures, cutoff and ownership",
    "text": "Đọc accounting policies, cost formula, carrying amounts theo category, expense recognized, write-down/reversal và reasons, inventory pledged; IAS2 có disclosure riêng cho inventory carried at fair value less costs to sell. US LIFO disclosures có thể cung cấp reserve và material liquidation effect. Consignment: goods gửi đại lý chưa transfer control vẫn có thể thuộc consignor; goods in transit xét contractual transfer terms/control, không chỉ warehouse location; cutoff kiểm goods received/shipped quanh year-end, invoice và returns. Shrinkage, obsolete stock, damaged goods và slow-moving SKUs cần count/aging và valuation. Không coi inventory pledged là unrestricted cash equivalent. Xem external demand, replacement costs, competitor pricing, production/utilization và supplier lead times.|Review policies, cost formulas, carrying amounts by class, expense recognized, write-downs/reversals and reasons, and pledges; IAS2 also addresses inventory at fair value less costs to sell. US LIFO disclosures may provide reserve and material liquidation effects. Consigned goods may remain with consignor economically; goods in transit depend on contractual transfer/control rather than warehouse location. Check year-end receipts, shipments, invoices and returns. Shrinkage, obsolete, damaged and slow-moving goods need counts/aging and valuation. Pledged inventory is not unrestricted cash. Cross-check demand, replacement costs, competitors, capacity utilization and supplier lead times."
  },
  {
    "title": "6.15 — Case phân tích chất lượng tồn kho|6.15 — Inventory quality case",
    "text": "Retailer sales100→110 (+10%), inventory40→60 (+50%), COGS70→77 (+10%). Year2 avg inventory50, turnover1,54, DIO237,01 nếu365 ngày. Growth inventory vượt sales có thể do stocking ahead, demand slowdown, lead times, inflation hoặc acquisition; không tự fraud. Kiểm RM/WIP/FG mix, stock aging, discounting, returns, sell-through và management guidance. Nếu estimated obsolete stock cost12 NRV4, potential IAS2 write-down8; no tax, ending inventory52, gross profit giảm8 nếu cost of sales presentation. Forecast purchases theo COGS+Δinventory trước noncash adjustments; tránh treating write-down as cash purchase. DCF: overstock kéo WCInv lên, giảm FCFF; liquidation có thể release cash một lần, không extrapolate. Phân biệt inventory book value, collateral value và realizable proceeds.|Retailer sales100→110 (+10%), inventory40→60 (+50%), COGS70→77 (+10%). Year2 average50, turnover1.54, DIO237.01 at365 days. Inventory outpacing sales may reflect stocking, demand slowdown, lead times, inflation or acquisitions; not automatic fraud. Review RM/WIP/FG mix, aging, discounts, returns, sell-through and guidance. Obsolete stock cost12 NRV4 implies possible IAS2 write-down8; no tax, ending52 and gross profit down8 if presented in COGS. Forecast purchases using COGS+inventory change before noncash adjustments; do not treat write-down as purchase cash. Excess stock raises WCInv and lowers FCFF; liquidation can release one-time cash. Distinguish carrying value, collateral and realizable proceeds."
  }
]);inv.practice=[...(inv.practice||[]),...[
  {
    "id": "q2027-fsa6-01",
    "los": 1,
    "question": "Invoice100, rebate5, freight8, nonrecoverable duty2. Inventory cost?|Invoice100, rebate5, freight8, nonrecoverable duty2. Inventory cost?",
    "options": [
      "115|115",
      "105|105",
      "95|95"
    ],
    "correct": 1,
    "explanation": "100−5+8+2=105.|100−5+8+2=105."
  },
  {
    "id": "q2027-fsa6-02",
    "los": 1,
    "question": "Fixed overhead120, normal capacity1000, actual600 do idle. Allocation?|Fixed overhead120, normal1000, actual600 due to idleness. Allocation?",
    "options": [
      "72|72",
      "120|120",
      "48|48"
    ],
    "correct": 0,
    "explanation": "120/1000×600=72.|120/1000×600=72."
  },
  {
    "id": "q2027-fsa6-03",
    "los": 1,
    "question": "Cost100, selling95, completion8, selling cost7. NRV?|Cost100, selling95, completion8, selling cost7. NRV?",
    "options": [
      "95|95",
      "87|87",
      "80|80"
    ],
    "correct": 2,
    "explanation": "95−8−7=80.|95−8−7=80."
  },
  {
    "id": "q2027-fsa6-04",
    "los": 1,
    "question": "IAS2 cost100, NRV80. Write-down?|IAS2 cost100, NRV80. Write-down?",
    "options": [
      "20|20",
      "80|80",
      "0|0"
    ],
    "correct": 0,
    "explanation": "100−80=20.|100−80=20."
  },
  {
    "id": "q2027-fsa6-05",
    "los": 1,
    "question": "US GAAP LIFO: cost100, NRV90, profit15, replacement70. Carrying?|US GAAP LIFO: cost100, NRV90, profit15, replacement70. Carrying?",
    "options": [
      "70|70",
      "90|90",
      "75|75"
    ],
    "correct": 2,
    "explanation": "Floor75, ceiling90; market75.|Floor75, ceiling90; market75."
  },
  {
    "id": "q2027-fsa6-06",
    "los": 1,
    "question": "US GAAP LIFO: cost100, NRV90, profit15, replacement110. Carrying?|US GAAP LIFO: cost100, NRV90, profit15, replacement110. Carrying?",
    "options": [
      "100|100",
      "90|90",
      "110|110"
    ],
    "correct": 1,
    "explanation": "Ceiling NRV90.|Ceiling NRV90."
  },
  {
    "id": "q2027-fsa6-07",
    "los": 1,
    "question": "IAS2 prior write-down100→75, new NRV90, goods still held. Reversal?|IAS2 prior write-down100→75, new NRV90, goods still held. Reversal?",
    "options": [
      "25|25",
      "0|0",
      "15|15"
    ],
    "correct": 2,
    "explanation": "90−75=15.|90−75=15."
  },
  {
    "id": "q2027-fsa6-08",
    "los": 1,
    "question": "IAS2 cost100, carrying75, recovered NRV110. Maximum reversal?|IAS2 cost100, carrying75, recovered NRV110. Maximum reversal?",
    "options": [
      "25|25",
      "35|35",
      "10|10"
    ],
    "correct": 0,
    "explanation": "Capped at original cost.|Capped at original cost."
  },
  {
    "id": "q2027-fsa6-09",
    "los": 1,
    "question": "US GAAP annual write-down, NRV hồi phục kỳ sau. Reversal thông thường?|US GAAP annual write-down, NRV recovers next period. General reversal?",
    "options": [
      "Luôn có|Always",
      "Không|No",
      "Tùy CEO|CEO discretion"
    ],
    "correct": 1,
    "explanation": "New cost basis generally applies.|New cost basis generally applies."
  },
  {
    "id": "q2027-fsa6-10",
    "los": 1,
    "question": "Write-down25, CA150, CL60, no tax. Current ratio mới?|Write-down25, CA150, CL60, no tax. New current ratio?",
    "options": [
      "2.5|2.5",
      "2.9167|2.9167",
      "2.0833|2.0833"
    ],
    "correct": 2,
    "explanation": "125/60≈2.0833.|125/60≈2.0833."
  },
  {
    "id": "q2027-fsa6-11",
    "los": 1,
    "question": "Write-down không có cash/tax effect. Indirect CFO dùng net inventory change, add loss riêng nữa?|Noncash write-down with no tax effect. Indirect CFO uses net inventory change; add loss separately?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Chỉ khi NRV thấp|Only if NRV low"
    ],
    "correct": 1,
    "explanation": "Tránh double count.|Avoid double counting."
  },
  {
    "id": "q2027-fsa6-12",
    "los": 2,
    "question": "100×10, mua100×14, bán120. FIFO COGS?|100×10, buy100×14, sell120. FIFO COGS?",
    "options": [
      "1280|1280",
      "1600|1600",
      "1440|1440"
    ],
    "correct": 0,
    "explanation": "100×10+20×14=1280.|100×10+20×14=1280."
  },
  {
    "id": "q2027-fsa6-13",
    "los": 2,
    "question": "Cùng case. LIFO ending inventory?|Same case. LIFO ending inventory?",
    "options": [
      "1120|1120",
      "960|960",
      "800|800"
    ],
    "correct": 2,
    "explanation": "80×10=800.|80×10=800."
  },
  {
    "id": "q2027-fsa6-14",
    "los": 2,
    "question": "Cùng case. Weighted average COGS?|Same case. Weighted average COGS?",
    "options": [
      "1280|1280",
      "1440|1440",
      "1600|1600"
    ],
    "correct": 1,
    "explanation": "120×12=1440.|120×12=1440."
  },
  {
    "id": "q2027-fsa6-15",
    "los": 2,
    "question": "Falling costs opening100×14, buy100×10, sell120. FIFO ending?|Falling costs opening100×14, buy100×10, sell120. FIFO ending?",
    "options": [
      "800|800",
      "1120|1120",
      "960|960"
    ],
    "correct": 0,
    "explanation": "80×10=800.|80×10=800."
  },
  {
    "id": "q2027-fsa6-16",
    "los": 2,
    "question": "Opening100×10, sell60, buy100×14, sell60. Perpetual LIFO COGS?|Opening100×10, sell60, buy100×14, sell60. Perpetual LIFO COGS?",
    "options": [
      "1600|1600",
      "1440|1440",
      "1280|1280"
    ],
    "correct": 1,
    "explanation": "600+840=1440.|600+840=1440."
  },
  {
    "id": "q2027-fsa6-17",
    "los": 2,
    "question": "Same timeline. Moving average COGS?|Same timeline. Moving average COGS?",
    "options": [
      "1440|1440",
      "1600|1600",
      "1371.43|1371.43"
    ],
    "correct": 2,
    "explanation": "600+60×1800/140≈1371.43.|600+60×1800/140≈1371.43."
  },
  {
    "id": "q2027-fsa6-18",
    "los": 2,
    "question": "Rising cost case revenue2400, FIFO COGS1280, tax25%. NI?|Rising cost case revenue2400, FIFO COGS1280, tax25%. NI?",
    "options": [
      "840|840",
      "600|600",
      "1120|1120"
    ],
    "correct": 0,
    "explanation": "(2400−1280)×.75=840.|(2400−1280)×.75=840."
  },
  {
    "id": "q2027-fsa6-19",
    "los": 2,
    "question": "Cùng case LIFO tax200, FIFO tax280, same cash purchases/receipts, taxes paid. CFO LIFO cao hơn?|Same case, LIFO tax200 vs FIFO280. CFO LIFO higher by?",
    "options": [
      "320|320",
      "240|240",
      "80|80"
    ],
    "correct": 2,
    "explanation": "280−200=80.|280−200=80."
  },
  {
    "id": "q2027-fsa6-20",
    "los": 2,
    "question": "LIFO inventory800, ending reserve320. FIFO inventory?|LIFO inventory800, ending reserve320. FIFO inventory?",
    "options": [
      "1120|1120",
      "480|480",
      "800|800"
    ],
    "correct": 0,
    "explanation": "800+320=1120.|800+320=1120."
  },
  {
    "id": "q2027-fsa6-21",
    "los": 2,
    "question": "LIFO COGS1600, reserve200→320. FIFO COGS?|LIFO COGS1600, reserve200→320. FIFO COGS?",
    "options": [
      "1720|1720",
      "1480|1480",
      "1280|1280"
    ],
    "correct": 1,
    "explanation": "1600−120=1480.|1600−120=1480."
  },
  {
    "id": "q2027-fsa6-22",
    "los": 2,
    "question": "Reserve tăng120, tax25%. FIFO-adjusted NI tăng?|Reserve increases120, tax25%. FIFO-adjusted NI increase?",
    "options": [
      "120|120",
      "90|90",
      "30|30"
    ],
    "correct": 1,
    "explanation": "120×.75=90.|120×.75=90."
  },
  {
    "id": "q2027-fsa6-23",
    "los": 2,
    "question": "R_end320, tax25%, tax basis unchanged. Equity adjustment?|R_end320, tax25%, tax basis unchanged. Equity adjustment?",
    "options": [
      "80|80",
      "320|320",
      "240|240"
    ],
    "correct": 2,
    "explanation": "320×.75=240.|320×.75=240."
  },
  {
    "id": "q2027-fsa6-24",
    "los": 2,
    "question": "Opening100×5, buy60×12, sell100. LIFO liquidation COGS?|Opening100×5, buy60×12, sell100. LIFO liquidation COGS?",
    "options": [
      "920|920",
      "1200|1200",
      "500|500"
    ],
    "correct": 0,
    "explanation": "60×12+40×5=920.|60×12+40×5=920."
  },
  {
    "id": "q2027-fsa6-25",
    "los": 2,
    "question": "Case liquidation, replacement cost12, 100 sold. Reported GP uplift vs replacement benchmark?|Case liquidation, replacement cost12, 100 sold. Reported GP uplift vs replacement benchmark?",
    "options": [
      "920|920",
      "40|40",
      "280|280"
    ],
    "correct": 2,
    "explanation": "1200−920=280.|1200−920=280."
  },
  {
    "id": "q2027-fsa6-26",
    "los": 3,
    "question": "RM đầu20, purchases80, consumed70. Closing RM?|RM opening20, purchases80, used70. Closing RM?",
    "options": [
      "10|10",
      "30|30",
      "100|100"
    ],
    "correct": 1,
    "explanation": "20+80−70=30.|20+80−70=30."
  },
  {
    "id": "q2027-fsa6-27",
    "los": 3,
    "question": "WIP đầu10, production costs120, COGM110. Closing WIP?|Opening WIP10, production costs120, COGM110. Closing WIP?",
    "options": [
      "20|20",
      "10|10",
      "130|130"
    ],
    "correct": 0,
    "explanation": "10+120−110=20.|10+120−110=20."
  },
  {
    "id": "q2027-fsa6-28",
    "los": 3,
    "question": "COGS1600, average inventory900. Turnover?|COGS1600, average inventory900. Turnover?",
    "options": [
      "0.5625|0.5625",
      "2|2",
      "1.7778|1.7778"
    ],
    "correct": 2,
    "explanation": "1600/900≈1.7778.|1600/900≈1.7778."
  },
  {
    "id": "q2027-fsa6-29",
    "los": 3,
    "question": "Annual turnover1.54, 365 days. DIO?|Annual turnover1.54, 365 days. DIO?",
    "options": [
      "237.01|237.01",
      "562.10|562.10",
      "1.54|1.54"
    ],
    "correct": 0,
    "explanation": "365/1.54≈237.01.|365/1.54≈237.01."
  },
  {
    "id": "q2027-fsa6-30",
    "los": 3,
    "question": "High turnover sau write-down. Kết luận?|High turnover after write-down. Conclusion?",
    "options": [
      "Chắc chắn hiệu quả hơn|Definitely more efficient",
      "Có thể do accounting, cần kiểm stockouts và aging|May reflect accounting; inspect stockouts and aging",
      "Chắc chắn fraud|Definitely fraud"
    ],
    "correct": 1,
    "explanation": "Cost/denominator effects matter.|Cost/denominator effects matter."
  },
  {
    "id": "q2027-fsa6-31",
    "los": 3,
    "question": "Inventory+50%, sales+10%. Nên?|Inventory +50%, sales +10%. Action?",
    "options": [
      "Tự kết luận fraud|Assume fraud",
      "Kiểm demand, price, mix và aging|Review demand, prices, mix and aging",
      "Bỏ qua|Ignore"
    ],
    "correct": 1,
    "explanation": "Red flag không phải proof.|Red flag is not proof."
  },
  {
    "id": "q2027-fsa6-32",
    "los": 3,
    "question": "Goods consigned chưa transfer control. Ai thường giữ inventory?|Consigned goods before control transfer. Who usually retains inventory?",
    "options": [
      "Consignor|Consignor",
      "Consignee always|Consignee always",
      "Auditor|Auditor"
    ],
    "correct": 0,
    "explanation": "Control determines recognition.|Control determines recognition."
  },
  {
    "id": "q2027-fsa6-33",
    "los": 3,
    "question": "Pledged inventory có tự là unrestricted cash?|Is pledged inventory automatically unrestricted cash?",
    "options": [
      "Có|Yes",
      "Có nếu audited|Yes if audited",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Review collateral and restrictions.|Review collateral and restrictions."
  },
  {
    "id": "q2027-fsa6-34",
    "los": 3,
    "question": "CFA errata high inventory ratio nói rõ metric nào?|CFA erratum clarifies which inventory metric?",
    "options": [
      "Inventory/revenue only|Inventory/revenue only",
      "Inventory turnover|Inventory turnover",
      "Current ratio|Current ratio"
    ],
    "correct": 1,
    "explanation": "Turnover ratio, not generic inventory ratio.|Turnover ratio, not generic inventory ratio."
  },
  {
    "id": "q2027-fsa6-35",
    "los": 3,
    "question": "WCInv tăng do overstock, các yếu tố khác giữ nguyên. FCFF?|WCInv rises due to overstock, all else equal. FCFF?",
    "options": [
      "Giảm|Falls",
      "Tăng|Rises",
      "Không đổi|Unchanged"
    ],
    "correct": 0,
    "explanation": "FCFF subtracts WCInv.|FCFF subtracts WCInv."
  },
  {
    "id": "q2027-fsa6-36",
    "los": 3,
    "question": "LIFO reserve giảm. Có chắc liquidation?|LIFO reserve falls. Is liquidation certain?",
    "options": [
      "Có luôn|Always",
      "Chỉ khi tax0|Only if tax zero",
      "Không; price declines cũng có thể|No; prices may also fall"
    ],
    "correct": 2,
    "explanation": "Inspect layer and price disclosures.|Inspect layer and price disclosures."
  }
]];inv.refs=[...new Set([...(inv.refs||[]),...["fsaInventory","fsaIAS2","fsaInventoryGAAP","fsaInventoryOutline","fsaInventoryErrata","fsaInventoryTax"]])];

  // Batch 17: analysis of long-term assets.
  Object.assign(sources,{"fsaLongAssets":["CFA Institute · Long-term assets","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analysis-of-long-term-assets"],"fsaIAS16":["IAS 16","https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/"],"fsaIAS36":["IAS 36","https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/"],"fsaIAS38":["IAS 38","https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/"],"fsaIFRS5":["IFRS 5","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-5-non-current-assets-held-for-sale-and-discontinued-operations/"],"fsaIFRS3":["IFRS 3","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/"],"fsaLongGAAP":["EY · US GAAP and IFRS comparison","https://www.ey.com/content/dam/ey-unified-site/ey-com/en-us/technical/accountinglink/documents/ey-ifrs29495-261us-01-21-2026.pdf"]});
  const longAssets=chapters.fsa['assets-debt'];longAssets.sections.push(...[
  {
    "title": "7.1 — Ghi nhận PPE và chi phí ban đầu|7.1 — PPE recognition and initial cost",
    "text": "PPE là tài sản hữu hình dùng trong production, supply, rental hoặc administration qua nhiều kỳ. IAS 16 ghi nhận khi probable future benefits và cost đo đáng tin. Ví dụ machine invoice100, discount5, transport4, installation6, present value dismantling obligation10: initial cost115; training3 và advertising2 expense. Restoration obligation +10 là liability, không phải cash capex 10 ngay. Cost dừng capitalize khi asset ở location/condition cần để vận hành theo dự kiến; start depreciation khi available for use, không chờ sản xuất đủ công suất. Chi sửa chữa thường xuyên expense; replacement/major inspection đủ criteria capitalize và derecognize old component. Land và building tách; land thường không depreciate trừ useful life hữu hạn.|PPE is tangible property used for production, supply, rental or administration over multiple periods. IAS 16 recognition requires probable benefits and reliably measurable cost. Machine invoice100, discount5, transport4, installation6, PV dismantling obligation10: initial cost115; training3 and advertising2 are expenses. Restoration liability10 is not immediate cash capex. Capitalization ends when the asset is in the location and condition necessary for intended operation; depreciation begins when available for use, not at full production. Routine servicing is expensed; qualifying replacement/inspection is capitalized and the old component derecognized. Land and buildings are separate; land normally has no depreciation unless its life is limited."
  },
  {
    "title": "7.2 — Ba nguồn hình thành tài sản vô hình|7.2 — Three sources of intangible assets",
    "text": "So ba doanh nghiệp có cùng công nghệ: A mua patent riêng giá100; B research30, development trước đủ criteria20, sau đủ criteria50; C mua business giá150, fair value identifiable technology80, other identifiable net assets50, goodwill20, giả định mua 100%. Theo IFRS A recognize100, B expense50 và capitalize50, C recognize technology80 và goodwill20 riêng. Purchased intangible initial cost; internally developed IAS38 cần chứng minh đủ sáu điều kiện ở lượt 13; business combination nhận identifiable intangible tại acquisition-date fair value theo IFRS3, kể cả chưa recorded bởi target. US GAAP R&D thường expense, software exceptions; acquired in-process R&D trong business combination thường recognized at fair value và indefinite-lived đến completion/abandonment, asset acquisition khác. Không suy firm nhiều intangible recorded có technology tốt hơn.|Three firms with equivalent technology: A buys a patent for100; B spends research30, pre-criteria development20 and qualifying development50; C acquires a business for150 with identifiable technology fair value80, other net identifiable assets50 and goodwill20, assuming 100% acquisition. IFRS A recognizes100; B expenses50 and capitalizes50; C recognizes technology80 separately from goodwill20. Purchased intangibles use cost; internally developed assets require IAS38's six criteria described in batch13; business combinations recognize identifiable intangibles at acquisition-date fair value, even if absent from target books. US GAAP generally expenses R&D with software exceptions; business-combination acquired in-process R&D is generally recognized at fair value and indefinite-lived until completion/abandonment; asset acquisitions differ. Larger recorded intangibles do not prove superior technology."
  },
  {
    "title": "7.3 — Depreciation, amortization và economic wear|7.3 — Depreciation, amortization and economic wear",
    "text": "Depreciable amount=cost−residual value; depreciation là systematic allocation không phải mark-to-market hay cash reserve. Machine cost120, residual20, useful life5, available đầu năm: straight-line expense20 mỗi năm, carrying cuối năm1=100. Useful life là kỳ/production units entity dự kiến sử dụng, khác physical life và legal life. Residual value là ước tính disposal proceeds hiện tại nếu asset đã ở tuổi/condition cuối useful life, net disposal costs. IAS16 review life, residual và method ít nhất mỗi year-end; change từ new information xử lý prospective theo IAS8. Finite intangibles amortize; indefinite intangibles không amortize nhưng annual impairment test, không phải infinite life.|Depreciable amount=cost−residual value; depreciation is systematic allocation rather than market marking or a cash reserve. Machine cost120, residual20, life5, available at year-start: straight-line expense20 annually, first-year carrying100. Useful life is the entity's expected usage period/units, distinct from physical and legal life. Residual value estimates current disposal proceeds at expected end-of-life age/condition, net of disposal costs. IAS16 reviews life, residual and method at least annually; changes from new information are prospective under IAS8. Finite intangibles amortize; indefinite intangibles do not, but are tested annually for impairment."
  },
  {
    "title": "7.4 — So sánh phương pháp khấu hao|7.4 — Depreciation methods",
    "text": "Cùng machine120, residual20, life5: straight-line20/năm. Double declining balance (DDB) rate2/5=40% trên opening carrying: năm1 48, năm2 28,8, năm3 17,28, năm4 5,92 (cap tại residual20), năm5 0 theo convention minh họa không switch. Nếu policy switch to straight-line, schedule có thể khác. Units of production: estimated total50.000 units, year1 production8.000, rate100/50.000=.002 mỗi unit, expense16. Method phải phản ánh consumption pattern; không dùng revenue-based depreciation PPE theo IAS16. Tất cả schedule không vượt depreciable amount100; DDB cap prevents below residual. Accelerated depreciation làm NI thấp hơn sớm nhưng không tự đổi cash nếu tax method unchanged.|Same machine120, residual20, life5: straight-line20 yearly. DDB at2/5=40% of opening carrying: year1 48, year2 28.8, year3 17.28, year4 5.92 capped at residual20, year5 zero under illustrative no-switch convention. A switch-to-straight-line policy can differ. Units of production: expected50,000 units, year1 output8,000, rate100/50,000=.002 per unit, expense16. Match consumption pattern; IAS16 prohibits revenue-based PPE depreciation. Total expense cannot exceed depreciable100; cap DDB at residual. Accelerated depreciation reduces early profit but does not change cash if tax costing remains unchanged."
  },
  {
    "title": "7.5 — Component depreciation và estimate change|7.5 — Component depreciation and estimate changes",
    "text": "Aircraft cost200 gồm engine80 life8 và frame120 life20, residual0: component depreciation10+6=16/year theo IAS16 nếu significant parts có khác useful lives. Không lấy 200/20=10. Machine120 residual20 life5 sau2 năm carrying80; new remaining life4, revised residual8: future depreciation=(80−8)/4=18. Không restate prior depreciation20 nếu estimate cũ hợp lý. Nếu asset idle, depreciation thường tiếp tục (units-of-production có thể zero nếu không production); held for sale theo IFRS5 mới dừng theo criteria. Kiểm life changes có lý do kỹ thuật, không kết luận gian lận chỉ vì giảm depreciation.|Aircraft cost200 comprises engine80 life8 and frame120 life20, zero residual: component depreciation10+6=16 per year under IAS16 for significant parts with different lives, not 200/20=10. Machine120 residual20 life5 has carrying80 after two years; new remaining life4 and residual8 give future depreciation18. Do not restate valid prior estimates. Depreciation generally continues when idle (usage method may yield zero output expense); qualifying held-for-sale classification stops it under IFRS5. Examine technical support for life changes rather than assuming fraud."
  },
  {
    "title": "7.6 — Cost model và revaluation model|7.6 — Cost and revaluation models",
    "text": "Cost model=cost−accumulated depreciation−impairment. IFRS IAS16 permits revaluation for whole asset class if fair value reliably measurable; regular enough to avoid material differences. US GAAP ordinary PPE cost model, no routine upward revaluation. Asset carrying80, fair value110: upward30 normally OCI/revaluation surplus unless reversing prior P/L decrease for same asset. Later fair value65 from carrying110 (assume no intervening depreciation): decrease45, OCI −30 against existing surplus, P/L loss15. Later increase may reverse prior P/L loss first. Tax effects ignored. Revaluation itself no cash, raises asset/equity and subsequent depreciation; surplus may transfer directly to retained earnings as used/disposed, not recycle through P/L. IAS38 revaluation only active market, rare.|Cost model equals cost less accumulated depreciation and impairment. IAS16 permits revaluation of a whole class when fair value is reliably measurable, sufficiently regularly to prevent material differences. Ordinary US GAAP PPE uses cost, without routine upward revaluation. Carrying80, fair value110: increase30 normally OCI/surplus unless reversing prior same-asset P/L decrease. Then fair value65 from110 with no intervening depreciation: decrease45, OCI−30 against surplus, P/L loss15. Later increases may reverse prior P/L losses first. Ignore tax. Revaluation creates no cash but increases assets/equity and future depreciation; surplus may transfer directly to retained earnings as used/disposed, not through P/L. IAS38 revaluation requires an active market."
  },
  {
    "title": "7.7 — IAS 36: dấu hiệu và phép đo impairment|7.7 — IAS 36 indicators and measurement",
    "text": "External indicators: market value decline, technology/regulatory change, rate increases; internal: damage, obsolescence, worse performance or restructuring. Test when indicators exist; goodwill, indefinite-life intangible, intangible not yet available for use annual test plus indicators. Recoverable amount=max(value in use, fair value less costs of disposal). VIU discounted entity-specific cash flows from asset in current condition, excludes financing and income tax in IAS36 model; no double risk in cash flows/rate. FVLCD market-based net disposal costs. Carrying100, VIU78, FVLCD85 → recoverable85, loss15 for cost model, not22. If independent cash inflows not identifiable, use appropriate CGU. Inventory, financial assets and deferred taxes have other standards.|Indicators include falling market values, technology/regulatory changes, higher rates, damage, obsolescence or worse performance. Test on indicators; goodwill, indefinite-life and not-yet-available intangibles also annually. Recoverable amount=max(VIU,FVLCD). VIU discounts entity-specific use/disposal cash flows in current condition, excluding financing and income tax in IAS36 measurement; avoid double-counting risk. FVLCD uses market-based value net of disposal costs. Carrying100, VIU78, FVLCD85 → recoverable85, cost-model loss15, not22. If independent inflows are not identifiable, use the appropriate CGU. Inventory, financial assets and deferred tax follow other standards."
  },
  {
    "title": "7.8 — US GAAP ASC 360: phép thử hai bước|7.8 — US GAAP ASC 360 two-step test",
    "text": "Áp cho held-and-used PPE/finite-life intangibles thuộc scope ASC360, không áp cho mọi asset. Khi indicator: step1 carrying so undiscounted expected cash flows from use/disposition; nếu carrying vượt undiscounted flows thì step2 loss=carrying−fair value. Case A carrying100, undiscounted110, FV88, IFRS VIU78/FVLCD85: IFRS loss15, US GAAP không loss vì pass step1. Case B undiscounted90, FV80, IFRS VIU78/FVLCD77: US loss20; IFRS loss22. Không dùng discounted flows trong US recoverability screen; không lấy undiscounted flows làm write-down target. ASC350 goodwill và indefinite-lived intangibles có tests riêng, không áp ASC360 shortcut.|For held-and-used PPE/finite-life intangibles within ASC360, not all assets: on indicators compare carrying value with undiscounted expected use/disposal cash flows. If carrying exceeds them, measure loss as carrying less fair value. Case A carrying100, undiscounted110, FV88, IFRS VIU78/FVLCD85: IFRS loss15, US no loss because recoverability passes. Case B undiscounted90, FV80, IFRS VIU78/FVLCD77: US loss20, IFRS loss22. Do not discount the US screening flows or use their sum as the write-down target. ASC350 goodwill and indefinite-life intangible tests differ."
  },
  {
    "title": "7.9 — Impairment reversal và khấu hao sau suy giảm|7.9 — Impairment reversal and subsequent depreciation",
    "text": "Cost-model asset carrying100, remaining5 years, residual0, IAS36 recoverable70: loss30; next-year depreciation14, carrying56. Sau năm đó recoverable90; no-impairment carrying hypothetical80. Nếu có change in estimates supporting recovery, reversal=min(90,80)−56=24; carrying80, future depreciation80/4=20. Không reverse lên90. US GAAP held-and-used asset không reverse loss; carrying vẫn56 nếu no further impairment. Goodwill impairment không reverse theo IAS36. Revalued assets apply revaluation treatment as relevant. Reversal không tự tạo cash; update forecasts dựa evidence, không chỉ add-back accounting loss.|Cost-model asset carrying100, remaining five years, zero residual, recoverable70: loss30; following depreciation14, carrying56. Then recoverable90; without impairment carrying would be80. If changed estimates support reversal, min(90,80)−56=24, carrying80, future depreciation80/4=20. Do not restore to90. US held-and-used asset impairment is not reversed; carrying remains56 absent further impairment. IAS36 goodwill impairment is not reversed. Revalued assets follow applicable revaluation treatment. Reversals do not create cash; update forecasts using evidence."
  },
  {
    "title": "7.10 — CGU, goodwill và giới hạn phân bổ|7.10 — CGU allocation and floors",
    "text": "CGU carrying160 gồm goodwill30, machine80, other asset50, recoverable110: loss50. Allocate goodwill30 trước, residual20 pro rata 80:50 → machine loss12,3077, other7,6923, assuming no individual floors. Remaining assets67,6923 và42,3077. IAS36 không giảm individual asset dưới highest of measurable FVLCD, determinable VIU and zero; redistribute residual khi floor binds. Goodwill loss không reverse; other eligible assets có caps. US GAAP reporting unit goodwill khác CGU, test order và measurement khác, không bê nguyên case sang US.|CGU carrying160 comprises goodwill30, machine80 and other50, recoverable110: loss50. Allocate30 to goodwill first, remaining20 pro rata80:50 → losses12.3077 and7.6923 assuming no floors. Remaining67.6923 and42.3077. IAS36 individual assets are not reduced below highest of measurable FVLCD, determinable VIU and zero; redistribute when a floor binds. Goodwill losses are irreversible; other eligible assets have caps. US reporting-unit goodwill testing differs in order and measurement."
  },
  {
    "title": "7.11 — Thanh lý và xóa ghi nhận|7.11 — Disposal and derecognition",
    "text": "Derecognize PPE/intangible khi disposed hoặc không còn future benefits từ use/disposal. Machine cost120, accumulated depreciation70, impairment10 → carrying40. Gross sale cash48, selling costs3, net proceeds45: gain5. Remove gross asset120 và contra balances80, recognize net proceeds45 và gain5. Nếu fully cash and disposal costs paid, net investing cash45 (presentation subject to gross/net rules); indirect CFO subtract gain5 from NI, không subtract proceeds45. Abandonment no proceeds → loss40, noncash. Depreciate through disposal date unless held for sale. Gain thường không revenue từ ordinary business, exceptions for assets routinely sold after rental under IAS16.|Derecognize PPE/intangibles on disposal or when no future use/disposal benefits remain. Cost120, accumulated depreciation70, impairment10 → carrying40. Gross cash proceeds48, selling costs3, net45: gain5. Remove gross asset120 and contra balances80, record net proceeds45 and gain5. If entirely cash, net investing effect45 subject to gross/net presentation rules; indirect CFO removes gain5, not proceeds45. Abandonment with no proceeds produces noncash loss40. Depreciate until disposal unless held for sale. Gain generally not ordinary revenue; IAS16 has exceptions for routine sales of previously rented assets."
  },
  {
    "title": "7.12 — Held for sale và discontinued operations|7.12 — Held for sale and discontinued operations",
    "text": "IFRS5 khi carrying recovered principally through sale, asset available for immediate sale in present condition, sale highly probable, management committed, active marketing at reasonable price và normally expected within one year (exceptions). Measure immediately before classification under existing standards, then lower of carrying and FVLCTS for assets in measurement scope, cease depreciation/amortization, separately present. Carrying80, FV75, costs to sell5 →70, loss10; next recovery FVLCTS76 may recognize gain6 subject to cumulative impairment limits. Held-for-sale asset không tự discontinued operation; latter requires qualifying major component as batch12. Nếu plan no longer meets criteria, reclassify and apply IFRS5 measurement on exit. US ASC360 held-for-sale has separate rules from held-and-used.|IFRS5 applies when recovery is principally through sale, available for immediate sale as is, highly probable sale, management commitment, active marketing at reasonable price and ordinarily completion within a year subject to exceptions. Measure first under existing standards then lower of carrying and FVLCTS for in-scope assets, stop depreciation/amortization and present separately. Carrying80, FV75, selling costs5 →70, loss10; later FVLCTS76 may yield gain6 subject to cumulative impairment caps. Held for sale does not automatically mean discontinued operations; a qualifying major component is required. If criteria cease, reclassify using IFRS5 exit measurement. US ASC360 held-for-sale rules differ from held-and-used."
  },
  {
    "title": "7.13 — Ảnh hưởng lên báo cáo và ratios|7.13 — Statement and ratio effects",
    "text": "Case no tax: opening assets200, equity100, debt80; current-year NI30 before impairment, average assets200 and average equity100 before impairment. Year-end loss20 → closing assets/equity down20, NI10; revised averages190/90 assuming opening unchanged. ROA30/200=15% →10/190=5,26%; ROE30/100=30%→10/90=11,11%. Year-end D/E80/100=.8→80/80=1. Asset turnover sales300/avg assets200=1.5→300/190=1.579; higher turnover not improved operations. Next-year depreciation lower can mechanically boost NI; do not conclude future ROA direction without numerator/denominator. CFO unchanged under noncash/no tax assumption, reconcile loss add-back once; tax basis may create DTA or change cash tax.|No-tax case: opening assets200, equity100, debt80; current NI30 before impairment, average assets200 and equity100 before impairment. Year-end loss20 lowers closing assets/equity by20 and NI to10; revised averages190/90 assuming opening unchanged. ROA15% →5.26%; ROE30% →11.11%. Ending D/E .8 →1. Asset turnover sales300/200=1.5 →300/190=1.579, not improved operations. Lower future depreciation can mechanically increase income; future ROA direction depends on both numerator and denominator. CFO unchanged for noncash/no-tax loss, add back once; tax basis may create deferred or cash-tax effects."
  },
  {
    "title": "7.14 — Đọc thuyết minh và roll-forward|7.14 — Disclosures and roll-forward",
    "text": "Read gross carrying amount, accumulated depreciation/impairment, methods, lives/rates, additions, disposals, acquisitions, FX, revaluations, restrictions/pledges, commitments, impairment events and assumptions. Example opening net PPE100, cash additions30, noncash lease15, acquisition10, disposal carrying12, depreciation20, impairment5, FX−3 → closing115. CapEx cash30 không phải ΔPPE15 hay total additions55. For intangibles separate finite/indefinite, internally generated vs other where required, amortization, R&D expense, significant individual items and commitments. For revalued assets examine date, valuation inputs and surplus. Reconcile notes to balance sheet, income and cash flow; check currency and consolidation scope.|Read gross cost, accumulated depreciation/impairment, methods, lives/rates, additions, disposals, acquisitions, FX, revaluations, restrictions/pledges, commitments, impairment events and assumptions. Opening net PPE100, cash additions30, noncash lease15, acquisition10, disposal carrying12, depreciation20, impairment5, FX−3 → closing115. Cash capex30 is neither PPE change15 nor total additions55. For intangibles examine finite/indefinite, internally generated versus other where required, amortization, R&D expense, significant individual items and commitments. For revaluation inspect date, valuation inputs and surplus. Reconcile notes to statements and align currency/consolidation."
  },
  {
    "title": "7.15 — Tuổi tài sản và nhu cầu thay thế|7.15 — Asset age and replacement analysis",
    "text": "Với depreciable PPE cost500, accumulated depreciation200, annual depreciation50, zero residual và straight-line stable mix: approximate average age=200/50=4 years; total useful life=500/50=10; remaining life=(500−200)/50=6. Nếu residual50, use depreciable base450 và remaining depreciable250, estimates9/5 years. Loại land, construction in progress, goodwill, impairment khỏi base hoặc adjust rõ. Acquisitions, FX, disposals, accelerated methods và inflation làm proxy lệch; annual depreciation có thể không representative. Capex/depreciation30/50=.6 có thể underinvestment hoặc maturity/efficiency; không tự kết luận. Xem capacity utilization, physical age, replacement price và maintenance backlog.|For depreciable PPE cost500, accumulated depreciation200 and annual depreciation50, zero residual, stable straight-line mix: approximate average age=4 years, total useful life=10, remaining=6. With residual50 use depreciable base450 and remaining250: estimates9 and5 years. Exclude land, construction in progress, goodwill and impairment from the base or adjust explicitly. Acquisitions, FX, disposals, accelerated methods and inflation distort these proxies; annual depreciation may be unrepresentative. Capex/depreciation30/50=.6 may reflect underinvestment or maturity/efficiency, not proof. Inspect utilization, physical age, replacement prices and maintenance backlog."
  },
  {
    "title": "7.16 — Case phân tích chất lượng tài sản và DCF|7.16 — Asset quality and DCF case",
    "text": "Hai firms cùng sales300, operating cash flow70, assets identical physical capacity; A fully depreciated machine vẫn dùng, B vừa thay máy và depreciation cao hơn. A book assets thấp làm ROA/turnover cao mechanically; replacement capex có thể sắp đến. Không normalize depreciation tùy ý: estimate replacement cycle, maintenance vs growth, price inflation, operating cost, capacity. If forecast normalized EBIT80, tax25%, D&A20, cash capex45, WCInv5 → FCFF30; nếu analyst nhầm capex=depreciation20 thì FCFF55, overstates25. Revaluation gain và impairment reversal không tự là FCFF; impairment evidence có thể signal lower future flows. Use separate tax depreciation and economic investment assumptions when needed.|Two firms share sales300, CFO70 and physical capacity; A uses fully depreciated machinery, B recently replaced its machine and has higher depreciation. A's low book assets mechanically raise ROA/turnover; replacement capex may be approaching. Estimate replacement cycles, maintenance/growth, inflation, costs and capacity rather than arbitrary depreciation normalization. Forecast normalized EBIT80, tax25%, D&A20, cash capex45, WCInv5 → FCFF30; equating capex with depreciation20 yields55, overstating25. Revaluation gains and impairment reversals are not FCFF; impairment evidence may signal lower future flows. Model tax depreciation and economic investment separately as needed."
  }
]);longAssets.practice=[...(longAssets.practice||[]),...[
  {
    "id": "q2027-fsa7-01",
    "los": 1,
    "question": "Research30, development trước đủ điều kiện20, sau đủ50. Tài sản IAS38?|Research30, development before criteria20, after criteria50. IAS38 asset?",
    "options": [
      "70|70",
      "50|50",
      "100|100"
    ],
    "correct": 1,
    "explanation": "Only qualifying costs from recognition date.|Only qualifying costs from recognition date."
  },
  {
    "id": "q2027-fsa7-02",
    "los": 1,
    "question": "Patent mua riêng100, đủ recognition. Initial value?|Separately acquired patent100, eligible. Initial value?",
    "options": [
      "0|0",
      "50|50",
      "100|100"
    ],
    "correct": 2,
    "explanation": "Eligible purchased cost.|Eligible purchased cost."
  },
  {
    "id": "q2027-fsa7-03",
    "los": 1,
    "question": "Mua business150, technology nhận diện80, tài sản thuần khác50. Goodwill?|Business bought150, identifiable technology80 and other net assets50. Goodwill?",
    "options": [
      "20|20",
      "70|70",
      "150|150"
    ],
    "correct": 0,
    "explanation": "150−80−50=20.|150−80−50=20."
  },
  {
    "id": "q2027-fsa7-04",
    "los": 1,
    "question": "Technology chưa recorded ở target nhưng identifiable trong business combination. Treatment?|Target unrecorded identifiable technology in business combination. Treatment?",
    "options": [
      "Always expense|Always expense",
      "Recognize at acquisition-date fair value|Recognize at acquisition-date fair value",
      "Always goodwill|Always goodwill"
    ],
    "correct": 1,
    "explanation": "Identifiable acquisition asset distinct from goodwill.|Identifiable acquisition asset distinct from goodwill."
  },
  {
    "id": "q2027-fsa7-05",
    "los": 1,
    "question": "R&D nội bộ theo US GAAP, không thuộc ngoại lệ. Xử lý?|US GAAP R&D internally incurred, no exception. Treatment?",
    "options": [
      "Expense|Expense",
      "Capitalize|Capitalize",
      "OCI|OCI"
    ],
    "correct": 0,
    "explanation": "General R&D expensing.|General R&D expensing."
  },
  {
    "id": "q2027-fsa7-06",
    "los": 1,
    "question": "Indefinite-life intangible theo IAS38. Amortize?|Indefinite-life intangible under IAS38. Amortize?",
    "options": [
      "5 years|5 years",
      "Always 10 years|Always 10 years",
      "Không; annual impairment test|No; annual impairment test"
    ],
    "correct": 2,
    "explanation": "Indefinite is not infinite.|Indefinite is not infinite."
  },
  {
    "id": "q2027-fsa7-07",
    "los": 1,
    "question": "IAS38 intangible revaluation cần điều kiện thị trường nào?|IAS38 intangible revaluation requires what market condition?",
    "options": [
      "Any management estimate|Any management estimate",
      "Positive earnings|Positive earnings",
      "Active market|Active market"
    ],
    "correct": 2,
    "explanation": "Active markets are rare for intangibles.|Active markets are rare for intangibles."
  },
  {
    "id": "q2027-fsa7-08",
    "los": 1,
    "question": "So firm tự phát triển với firm mua IP. Book assets khác nhau có chứng minh quality khác nhau?|Different book assets for developed versus acquired IP prove quality difference?",
    "options": [
      "Luôn có|Always",
      "Không|No",
      "Chỉ nếu audited|Only if audited"
    ],
    "correct": 1,
    "explanation": "Recognition origin affects carrying amounts.|Recognition origin affects carrying amounts."
  },
  {
    "id": "q2027-fsa7-09",
    "los": 2,
    "question": "Máy giá100, discount5, vận chuyển4, lắp đặt6, PV tháo dỡ10. Giá gốc?|Machine invoice100, discount5, transport4, installation6, restoration PV10. Cost?",
    "options": [
      "115|115",
      "105|105",
      "120|120"
    ],
    "correct": 0,
    "explanation": "100−5+4+6+10=115.|100−5+4+6+10=115."
  },
  {
    "id": "q2027-fsa7-10",
    "los": 2,
    "question": "PPE120, residual20, life5. Khấu hao đường thẳng mỗi năm?|PPE120, residual20, life5. Straight-line annual depreciation?",
    "options": [
      "24|24",
      "40|40",
      "20|20"
    ],
    "correct": 2,
    "explanation": "(120−20)/5=20.|(120−20)/5=20."
  },
  {
    "id": "q2027-fsa7-11",
    "los": 2,
    "question": "PPE120, DDB40%, năm1. Khấu hao?|PPE120, DDB40%, year1. Depreciation?",
    "options": [
      "40|40",
      "48|48",
      "24|24"
    ],
    "correct": 1,
    "explanation": "120×.4=48.|120×.4=48."
  },
  {
    "id": "q2027-fsa7-12",
    "los": 2,
    "question": "Giá trị phải khấu hao100, dự kiến50000 units, thực tế8000. Khấu hao?|Depreciable100, expected50000 units, actual8000. Units-of-production depreciation?",
    "options": [
      "16|16",
      "20|20",
      "8|8"
    ],
    "correct": 0,
    "explanation": "100×8000/50000=16.|100×8000/50000=16."
  },
  {
    "id": "q2027-fsa7-13",
    "los": 2,
    "question": "Engine80 life8, frame120 life20, residual0. Khấu hao bộ phận?|Engine80 life8, frame120 life20, no residual. Component depreciation?",
    "options": [
      "10|10",
      "16|16",
      "25|25"
    ],
    "correct": 1,
    "explanation": "80/8+120/20=16.|80/8+120/20=16."
  },
  {
    "id": "q2027-fsa7-14",
    "los": 2,
    "question": "Carrying80, life còn4, residual mới8. Khấu hao tương lai?|Carrying80, revised remaining life4, residual8. Prospective depreciation?",
    "options": [
      "18|18",
      "20|20",
      "16|16"
    ],
    "correct": 0,
    "explanation": "(80−8)/4=18.|(80−8)/4=18."
  },
  {
    "id": "q2027-fsa7-15",
    "los": 2,
    "question": "Carrying80, IFRS revaluation110, không lỗ trước đó. OCI?|Carrying80, IFRS revaluation110, no prior loss. OCI?",
    "options": [
      "0|0",
      "−30|−30",
      "30|30"
    ],
    "correct": 2,
    "explanation": "Upward revaluation in OCI in this case.|Upward revaluation in OCI in this case."
  },
  {
    "id": "q2027-fsa7-16",
    "los": 2,
    "question": "Carrying đã đánh giá lại110, surplus30, FV mới65. Lỗ P/L?|Revalued110, surplus30, next revaluation65. P/L loss?",
    "options": [
      "15|15",
      "45|45",
      "30|30"
    ],
    "correct": 0,
    "explanation": "Decrease45 less surplus30.|Decrease45 less surplus30."
  },
  {
    "id": "q2027-fsa7-17",
    "los": 2,
    "question": "IAS36 carrying100, VIU78, FVLCD85. Khoản suy giảm?|IAS36 carrying100, VIU78, FVLCD85. Loss?",
    "options": [
      "22|22",
      "0|0",
      "15|15"
    ],
    "correct": 2,
    "explanation": "100−max(78,85)=15.|100−max(78,85)=15."
  },
  {
    "id": "q2027-fsa7-18",
    "los": 2,
    "question": "ASC360 held-and-used carrying100, dòng tiền chưa chiết khấu110, FV88. Lỗ?|ASC360 held-use carrying100, undiscounted110, FV88. Loss?",
    "options": [
      "12|12",
      "0|0",
      "10|10"
    ],
    "correct": 1,
    "explanation": "Recoverability test passes.|Recoverability test passes."
  },
  {
    "id": "q2027-fsa7-19",
    "los": 2,
    "question": "ASC360 carrying100, dòng tiền chưa chiết khấu90, FV80. Lỗ?|ASC360 carrying100, undiscounted90, FV80. Loss?",
    "options": [
      "20|20",
      "10|10",
      "0|0"
    ],
    "correct": 0,
    "explanation": "Fails screen, measure at fair value.|Fails screen, measure at fair value."
  },
  {
    "id": "q2027-fsa7-20",
    "los": 2,
    "question": "IFRS carrying56, recoverable90, carrying giả định không suy giảm80. Hoàn nhập?|IFRS carrying after impairment56, recoverable90, hypothetical no impairment80. Reversal?",
    "options": [
      "34|34",
      "24|24",
      "14|14"
    ],
    "correct": 1,
    "explanation": "min(90,80)−56=24.|min(90,80)−56=24."
  },
  {
    "id": "q2027-fsa7-21",
    "los": 2,
    "question": "IAS36 goodwill impairment sau đó recovery. Reversal?|IAS36 goodwill impairment later recovery. Reversal?",
    "options": [
      "Có toàn bộ|Yes all",
      "Có đến cost|Yes up to cost",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Goodwill impairment cannot be reversed.|Goodwill impairment cannot be reversed."
  },
  {
    "id": "q2027-fsa7-22",
    "los": 2,
    "question": "CGU loss50, goodwill30. Phần loss còn lại phân bổ tài sản khác?|CGU loss50, goodwill30. Residual loss for other assets before floors?",
    "options": [
      "50|50",
      "30|30",
      "20|20"
    ],
    "correct": 2,
    "explanation": "Goodwill first; residual20.|Goodwill first; residual20."
  },
  {
    "id": "q2027-fsa7-23",
    "los": 2,
    "question": "PPE cost120, khấu hao lũy kế70, impairment10, thu thuần45. Lãi thanh lý?|PPE cost120, accumulated depreciation70, impairment10, net proceeds45. Gain?",
    "options": [
      "5|5",
      "45|45",
      "−5|−5"
    ],
    "correct": 0,
    "explanation": "45−(120−70−10)=5.|45−(120−70−10)=5."
  },
  {
    "id": "q2027-fsa7-24",
    "los": 2,
    "question": "Tài sản giữ để bán đủ điều kiện, carrying80, FV75, chi phí bán5. Giá trị?|Held-for-sale eligible asset carrying80, FV75, selling costs5. Carrying?",
    "options": [
      "75|75",
      "70|70",
      "80|80"
    ],
    "correct": 1,
    "explanation": "min(80,75−5)=70.|min(80,75−5)=70."
  },
  {
    "id": "q2027-fsa7-25",
    "los": 2,
    "question": "Qualifying IFRS5 held for sale, depreciation?|Qualifying IFRS5 held for sale, depreciation?",
    "options": [
      "Tiếp tục|Continues",
      "Dừng|Ceases",
      "Double|Double"
    ],
    "correct": 1,
    "explanation": "Stop depreciation after classification.|Stop depreciation after classification."
  },
  {
    "id": "q2027-fsa7-26",
    "los": 2,
    "question": "Impairment cuối kỳ20, không thuế/tiền mặt. CFO thay đổi sau điều chỉnh?|Year-end impairment20, no tax/cash. CFO effect after correct indirect reconciliation?",
    "options": [
      "−20|−20",
      "20|20",
      "0|0"
    ],
    "correct": 2,
    "explanation": "Noncash loss added back once.|Noncash loss added back once."
  },
  {
    "id": "q2027-fsa7-27",
    "los": 3,
    "question": "Net PPE đầu100, cash additions30, phi tiền15, acquisition10, disposal12, khấu hao20, impairment5, FX−3. Cuối kỳ?|Opening net PPE100, cash adds30, noncash15, acquisition10, disposal12, depreciation20, impairment5, FX−3. Close?",
    "options": [
      "115|115",
      "130|130",
      "145|145"
    ],
    "correct": 0,
    "explanation": "100+30+15+10−12−20−5−3=115.|100+30+15+10−12−20−5−3=115."
  },
  {
    "id": "q2027-fsa7-28",
    "los": 3,
    "question": "Cùng case. Cash capex?|Same case. Cash capex?",
    "options": [
      "55|55",
      "30|30",
      "15|15"
    ],
    "correct": 1,
    "explanation": "Separate acquisition and noncash movements.|Separate acquisition and noncash movements."
  },
  {
    "id": "q2027-fsa7-29",
    "los": 3,
    "question": "PPE phải khấu hao500, lũy kế200, khấu hao năm50. Tuổi bình quân?|Gross depreciable PPE500, accumulated200, annual depreciation50. Approx age?",
    "options": [
      "6|6",
      "10|10",
      "4|4"
    ],
    "correct": 2,
    "explanation": "200/50=4.|200/50=4."
  },
  {
    "id": "q2027-fsa7-30",
    "los": 3,
    "question": "Cùng case residual0. Tổng tuổi hữu ích ước tính?|Same case residual zero. Approx total useful life?",
    "options": [
      "10|10",
      "4|4",
      "6|6"
    ],
    "correct": 0,
    "explanation": "500/50=10.|500/50=10."
  },
  {
    "id": "q2027-fsa7-31",
    "los": 3,
    "question": "Cùng case residual0. Tuổi còn lại?|Same case residual zero. Approx remaining life?",
    "options": [
      "4|4",
      "10|10",
      "6|6"
    ],
    "correct": 2,
    "explanation": "(500−200)/50=6.|(500−200)/50=6."
  },
  {
    "id": "q2027-fsa7-32",
    "los": 3,
    "question": "Cùng case residual50. Tuổi còn lại?|Same case residual50. Approx remaining life?",
    "options": [
      "6|6",
      "5|5",
      "9|9"
    ],
    "correct": 1,
    "explanation": "(500−200−50)/50=5.|(500−200−50)/50=5."
  },
  {
    "id": "q2027-fsa7-33",
    "los": 3,
    "question": "Sales300, tài sản bình quân190 sau impairment. Vòng quay?|Sales300, avg assets190 after impairment. Asset turnover?",
    "options": [
      "1.5789|1.5789",
      "1.5|1.5",
      "0.6333|0.6333"
    ],
    "correct": 0,
    "explanation": "300/190≈1.579.|300/190≈1.579."
  },
  {
    "id": "q2027-fsa7-34",
    "los": 3,
    "question": "Debt80, equity cuối80 sau impairment. Debt/equity?|Debt80, ending equity80 after impairment. Debt/equity?",
    "options": [
      "0.8|0.8",
      "1.25|1.25",
      "1|1"
    ],
    "correct": 2,
    "explanation": "80/80=1.|80/80=1."
  },
  {
    "id": "q2027-fsa7-35",
    "los": 3,
    "question": "Capex30, depreciation50. Does .6 alone prove underinvestment?|Capex30, depreciation50. Does .6 alone prove underinvestment?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Chỉ nếu profitable|Only if profitable"
    ],
    "correct": 1,
    "explanation": "Assess replacement cycle and capacity.|Assess replacement cycle and capacity."
  },
  {
    "id": "q2027-fsa7-36",
    "los": 3,
    "question": "EBIT80, thuế25%, D&A20, capex45, WCInv5. FCFF?|EBIT80, T25%, D&A20, capex45, WCInv5. FCFF?",
    "options": [
      "30|30",
      "55|55",
      "60|60"
    ],
    "correct": 0,
    "explanation": "60+20−45−5=30.|60+20−45−5=30."
  }
]];longAssets.refs=[...new Set([...(longAssets.refs||[]),...["fsaLongAssets","fsaIAS16","fsaIAS36","fsaIAS38","fsaIFRS5","fsaIFRS3","fsaLongGAAP"]])];

  // Batch 18: leases, pensions and equity compensation.
  Object.assign(sources,{"fsaLongLiabilities":["CFA Institute · Long-term liabilities and equity","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/topics-in-long-term-liabilities-and-equity"],"fsaIFRS16":["IFRS 16","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"],"fsaIAS19":["IAS 19","https://www.ifrs.org/issued-standards/list-of-standards/ias-19-employee-benefits/"],"fsaIFRS2":["IFRS 2","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-2-share-based-payment/"],"fsaLeaseComparison":["KPMG · Lease comparison","https://kpmg.com/us/en/articles/2025/lease-accounting-ifrs-standards-us-gaap.html"],"fsaPensionComparison":["KPMG · Pension comparison","https://kpmg.com/us/en/articles/2023/defined-benefit-plans.html"],"fsaSBCGuide":["Grant Thornton · IFRS 2 application","https://gtil01mstr2l7s7sprod.dxcloud.episerver.net/en/insights/articles/ifrs-2-insights/equity-settled-share-based-payment-arrangements-with-employees/"]});
  const longLiabilities=chapters.fsa['assets-debt'];longLiabilities.sections.push(...[
  {
    "title": "8.1 — Bản chất hợp đồng thuê|8.1 — Lease identification and economic substance",
    "text": "Lease trao quyền kiểm soát việc sử dụng identified asset trong một thời kỳ để đổi consideration. Khách phải hưởng substantially all economic benefits và có right to direct use. Supplier có substantive substitution right thì asset có thể không identified. Ví dụ thuê riêng một máy có serial number và quyết định cách dùng khác hợp đồng thuê dịch vụ vận chuyển mà supplier tự chọn xe. Commencement date là lúc lessor làm asset available for use; khác signing date. Lease term gồm non-cancellable period và option extension reasonably certain exercise, hoặc termination option reasonably certain không exercise. IFRS16 có exemptions short-term (không purchase option, tối đa 12 tháng lúc commencement) và low-value assets theo điều kiện; US GAAP có short-term election nhưng không có exemption low-value tương đương. Tách lease/nonlease components hoặc dùng practical expedient đủ điều kiện.|A lease conveys control over use of an identified asset for a period in exchange for consideration. The customer obtains substantially all economic benefits and directs use. A substantive supplier substitution right can prevent identification. A specified machine under customer direction differs from a transport service where the supplier chooses vehicles. Commencement is when the lessor makes the asset available, not signing. Lease term includes the noncancellable period and reasonably certain extension or nontermination options. IFRS16 has qualifying short-term (no purchase option and at most 12 months at commencement) and low-value exemptions; US GAAP has a short-term election but no equivalent low-value exemption. Separate lease/nonlease components unless an applicable practical expedient is elected."
  },
  {
    "title": "8.2 — Đo lease liability và ROU asset|8.2 — Initial measurement of lease liability and ROU asset",
    "text": "Lease liability là PV unpaid lease payments tại commencement. Rate implicit in lease nếu readily determinable, nếu không dùng lessee incremental borrowing rate (IBR) theo IFRS16; IBR phản ánh term, security, amount, economic environment tương tự. Payments gồm fixed/in-substance fixed net incentives, index/rate-linked theo index/rate ban đầu, expected payments under residual guarantees theo IFRS, purchase option reasonably certain và termination penalties nếu lease term phản ánh termination. Pure usage/sales variable payments thường expense khi trigger. Ví dụ PV unpaid payments100, prepaid5, initial direct costs2, restoration provision3, incentives received1 (không included trong PV): ROU=100+5+2+3−1=109. Initial direct costs là incremental costs không phát sinh nếu không obtain lease; không capitalize mọi chi phí negotiation. Initial noncash recognition không phải cash borrowing/capex.|Lease liability is the PV of unpaid lease payments at commencement. Use the implicit rate if readily determinable, otherwise the lessee's incremental borrowing rate reflecting comparable term, security, amount and environment under IFRS16. Payments include fixed/in-substance fixed net incentives, index/rate-linked payments at initial index/rate, expected residual-guarantee payments under IFRS, reasonably certain purchase options and termination penalties reflected in the lease term. Pure usage/sales variable payments generally expense when triggered. PV100, prepayment5, initial direct costs2, restoration provision3, incentives received1 not in PV gives ROU109. Initial direct costs are incremental costs avoided without obtaining the lease, not all negotiation costs. Initial noncash recognition is not cash borrowing or capex."
  },
  {
    "title": "8.3 — Lease amortization schedule: case ba năm|8.3 — Three-year lease amortization schedule",
    "text": "Giả định lessee trả 40 cuối mỗi năm trong 3 năm, rate10%, không initial adjustments, no ownership transfer/purchase option, asset available đầu năm, straight-line ROU. PV=40/1.1+40/1.1²+40/1.1³=99,4741. Năm1 interest9,9474, principal30,0526, closing liability69,4215. Năm2 interest6,9421, principal33,0579, closing36,3636. Năm3 interest3,6364, principal36,3636, closing0. Depreciation=99,4741/3=33,1580/năm; year1 total expense43,1054, year2 40,1002, year3 36,7944. Tổng interest20,5259, total expense120. Round cuối. Nếu payments đầu kỳ, annuity due PV khác; prepaid payment không nằm unpaid liability. Nếu transfer ownership hoặc reasonably certain purchase, ROU depreciate theo useful life; nếu không shorter of useful life and lease term.|Assume 40 paid at each year-end for three years, 10% rate, no initial adjustments, no ownership transfer or purchase option, available at year-start, straight-line ROU. PV=99.4741. Year1 interest9.9474, principal30.0526, closing liability69.4215. Year2 interest6.9421, principal33.0579, closing36.3636. Year3 interest3.6364, principal36.3636, closing zero. Annual depreciation33.1580; total expense43.1054,40.1002,36.7944. Total interest20.5259 and expense120. Round at end. Beginning-period payments use annuity-due timing; prepayment is not in unpaid liability. With ownership transfer or reasonably certain purchase, depreciate over useful life; otherwise shorter of useful life and lease term."
  },
  {
    "title": "8.4 — IFRS 16 và ASC 842: so sánh lessee|8.4 — IFRS 16 versus ASC 842 lessee comparison",
    "text": "IFRS16 lessee thông thường một on-balance-sheet model: ROU depreciation + interest. ASC842 lessee finance lease cũng pattern này; operating lease vẫn recognize ROU/liability, nhưng single lease cost thường straight-line. Finance classification xét transfer ownership, reasonably certain purchase, major part economic life, PV substantially all fair value, specialized asset no alternative use; không coi 75%/90% là mandatory bright lines. Case ba năm trên nếu US operating lease: lease cost40/năm; year1 interest accretion9,9474 nhưng ROU reduction=40−9,9474=30,0526, closing ROU69,4215, bằng liability trong simple case. IFRS closing ROU66,3161; P/L expense năm đầu cao hơn3,1054. Cumulative cost120 cả hai. EBITDA thông thường IFRS/finance cao hơn operating do depreciation/interest nằm ngoài EBITDA, nhưng EBITDA không có định nghĩa GAAP chung. Cash paid40 không đổi.|IFRS16 generally has one lessee on-balance-sheet model with depreciation and interest. ASC842 finance leases use a similar pattern; operating leases also recognize ROU/liability but usually a single straight-line lease cost. Finance criteria include ownership transfer, reasonably certain purchase, major part of economic life, PV substantially all fair value, or specialized asset without alternative use; 75%/90% are not mandatory bright lines. For the three-year US operating case, annual cost40; year1 accretion9.9474 and ROU reduction30.0526, closing ROU69.4215 equals liability in this simple case. IFRS closing ROU66.3161 and year1 expense higher by3.1054. Cumulative cost120 both. Conventional EBITDA is higher under depreciation/interest presentation, but EBITDA is not a uniform GAAP measure. Cash payment40 is unchanged."
  },
  {
    "title": "8.5 — Phân loại cash flow và lease remeasurement|8.5 — Cash flow classification and remeasurement",
    "text": "US GAAP finance lease principal CFF, interest CFO; operating lease cash payments CFO. IFRS principal CFF, interest theo IAS7 version: trước IFRS18 policy CFO/CFF nhất quán; khi IFRS18 áp dụng, ordinary entity không specified main business activities interest paid CFF. Case year1 paid40: US operating CFO−40, finance CFO−9,9474/CFF−30,0526; IFRS18 ordinary entity CFO0/CFF−40 cho payment này. Exempt short-term/low-value và variable payment không included liability thường CFO. Remeasurement khi lease term/option assessment đổi hoặc index/rate-linked cash flows đổi theo rules; thay liability thường adjust ROU, không tự cash; rate update phụ thuộc trigger. Lease modification adding right at commensurate standalone price có thể separate lease. Khi DCF coi leases debt-like, exclude financing principal/interest khỏi operating FCF theo convention và subtract lease debt ở EV bridge; nếu rental operating model thì không double count liability.|US finance principal is CFF and interest CFO; operating lease payments CFO. IFRS principal CFF, interest follows applicable IAS7: pre-IFRS18 consistent CFO/CFF policy; upon IFRS18 application ordinary entities without specified main business activities use CFF. Year1 payment40: US operating CFO−40; finance CFO−9.9474/CFF−30.0526; ordinary IFRS18 entity CFO zero/CFF−40 for this payment. Exempt short-term/low-value and variable payments excluded from liability generally CFO. Remeasure on qualifying term/option or index/rate changes; adjust ROU generally, not cash; discount-rate updates depend on trigger. Adding rights at commensurate standalone price may be a separate lease. Debt-like DCF excludes financing principal/interest from operating FCF consistently and subtracts lease debt in the EV bridge; avoid double counting with rental-based models."
  },
  {
    "title": "8.6 — Lessor accounting: finance và operating|8.6 — Lessor finance and operating accounting",
    "text": "IFRS16 lessor finance lease nếu chuyển substantially all risks/rewards incidental to ownership; operating nếu không. Finance: derecognize underlying asset (subject to applicable specific treatment), recognize net investment in lease gồm discounted lease receivables và unguaranteed residual value; finance income theo constant periodic rate. Case nonmanufacturer carrying/FV99,4741, payments40×3, no residual/direct costs: initial net investment99,4741; year1 finance income9,9474, collection40, closing69,4215. Operating: keep underlying asset, depreciate, recognize rental income straight-line hoặc systematic basis phù hợp; nếu cost99,4741, life3, residual0, annual depreciation33,1580 và rent40 → operating profit6,8420 before other expenses. US GAAP lessor phân sales-type, direct financing, operating; selling profit timing và collectibility criteria khác. Không tự ghi mọi lease income là interest.|IFRS16 lessor finance classification transfers substantially all ownership risks/rewards; otherwise operating. Finance lessor derecognizes underlying asset subject to applicable treatment and recognizes net investment including discounted lease receivables and unguaranteed residual, earning a constant periodic return. Nonmanufacturer case carrying/FV99.4741, payments40×3, no residual/direct costs: initial investment99.4741, year1 income9.9474, collection40, closing69.4215. Operating lessor retains/depreciates the asset and recognizes rental income on straight-line or appropriate systematic basis; cost99.4741, life3, no residual gives annual depreciation33.1580 and rent40, profit6.8420 before other expenses. US lessors distinguish sales-type, direct financing and operating leases with differing selling-profit timing and collectibility criteria."
  },
  {
    "title": "8.7 — Defined contribution và defined benefit|8.7 — Defined contribution versus defined benefit",
    "text": "Defined contribution (DC): employer cam kết fixed contributions vào separate fund, không có further legal/constructive obligation nếu fund thiếu; investment/actuarial risk thường employee. Payroll qualifying100, contribution rate8% → expense8, paid6 → payable2, không ghi pension liability cho future promised benefit ngoài nghĩa vụ unpaid. Defined benefit (DB): employer cam kết benefit formula, risk thường employer; projected unit credit method theo IAS19 ước future benefit earned by service và discount về present. Pension expense khác cash contributions; plan assets dedicated to benefits không phải corporate free cash. Unfunded plan vẫn có obligation dù no plan assets. Hybrid arrangements phân loại theo economic obligation, không chỉ tên plan.|DC plans commit fixed contributions to a separate fund without further legal/constructive obligations if the fund is insufficient; investment/actuarial risk generally rests with employees. Eligible payroll100 at8% gives expense8, paid6 and payable2, not a liability for future benefits beyond the unpaid obligation. DB promises a benefit formula, generally leaving risk with employer. IAS19 projected unit credit estimates benefits earned through service and discounts them. Pension expense differs from contributions; dedicated plan assets are not corporate free cash. Unfunded plans still have obligations. Hybrid classification depends on substantive obligations, not plan names."
  },
  {
    "title": "8.8 — DBO, plan assets và funded status|8.8 — Defined benefit obligation and funded status",
    "text": "DBO là PV benefit obligation attributable to service to date; US GAAP PBO thường includes projected future salary where relevant, ABO excludes future salary growth. IFRS net liability=DBO−fair value plan assets; funded status theo convention assets−obligation (âm là deficit). DBO200, plan assets170 → deficit30, net liability30. Nếu assets230, surplus30 nhưng IFRS recognized net asset bị asset ceiling giới hạn PV economic benefits available as refunds/reduced future contributions; ceiling18 → asset18 (giả định no additional minimum funding effects). US GAAP recognize funded status theo ASC715, asset ceiling IFRS không map trực tiếp. Discount rate giảm thường làm DBO tăng; salary growth, longevity và inflation có thể tăng obligation tùy plan. Không coi toàn DBO là immediately payable.|DBO is the PV of benefits attributed to service to date; US PBO generally includes relevant projected salaries, ABO excludes future salary growth. IFRS net liability=DBO−fair-value plan assets; funded status here=assets−obligation, negative for deficit. DBO200, assets170 → deficit/net liability30. Assets230 gives surplus30, but IFRS net asset is limited to PV available refunds/reduced contributions; ceiling18 gives asset18 absent minimum funding effects. US ASC715 recognizes funded status, not an identical IFRS ceiling. Lower discount rates generally increase DBO; wages, longevity and inflation may increase it depending on terms. DBO is not entirely due immediately."
  },
  {
    "title": "8.9 — IAS 19: bảng biến động đầy đủ|8.9 — IAS 19 integrated pension roll-forward",
    "text": "Case opening DBO200, assets170, discount5%, current service cost12, past service cost4 (amendment giả định cuối kỳ, no interest on it), benefits paid10 from fund at year-end, employer contributions15 at year-end, actuarial loss on obligation8, actual plan return6. Closing DBO=200+12+4+10+8−10=224. Closing assets=170+6+15−10=181. Net liability43. P/L service16 + net interest(200−170)×5%=1,5 → expense17,5. OCI remeasurement loss8+(8,5−6)=10,5 (interest income on assets8,5; actual6). Net liability bridge30+17,5+10,5−15=43. Benefits paid giảm cả DBO và assets, không employer cash mới. No tax/ceiling/settlement; actual return timing simplified. IFRS remeasurement OCI không recycle sang P/L; contributions employer thường CFO, không phải pension expense.|Opening DBO200, assets170, discount5%, current service12, past service4 from assumed year-end amendment, fund benefits10 at year-end, employer contributions15 at year-end, actuarial obligation loss8, actual asset return6. Closing DBO224 and assets181 give net liability43. P/L service16 plus net interest1.5 gives expense17.5. OCI loss8+(8.5−6)=10.5, with asset interest8.5 and actual return6. Bridge30+17.5+10.5−15=43. Benefits from fund reduce both obligation and assets, not new employer cash. No tax/ceiling/settlement; timing simplified. IFRS remeasurement OCI is not recycled into P/L; employer contributions are generally operating cash, not pension expense."
  },
  {
    "title": "8.10 — US GAAP pension reporting và phân tích|8.10 — US pension reporting and analytical adjustments",
    "text": "ASC715 net periodic benefit cost thường service cost + interest cost − expected return on assets + amortization of applicable prior service cost/actuarial items và settlement/curtailment adjustments nếu có. IFRS dùng net interest theo discount rate, past service cost ghi P/L ngay, remeasurements OCI không recycle. US prior service cost thường initial OCI rồi amortize; actuarial gains/losses có policy recognition/amortization rules (corridor method là một approach, không universal). Minh họa riêng opening PBO200, assets170, service12, interest10, expected return rate7% →11,9, giả định no amortization/other: US expense10,1; IFRS service12+net interest1,5=13,5; actual return6 không thay expected return expense ngay trong simple US example. Khi normalize EBITDA, service cost operating, nonservice components xem presentation; không cộng toàn pension expense như debt interest. Adjust enterprise value for net pension deficit nếu model cash flows exclude deficit funding; không subtract đồng thời full DBO và net deficit.|ASC715 periodic cost generally includes service, interest, minus expected asset return, applicable amortization of prior service and actuarial amounts, and settlement/curtailment effects. IFRS uses net interest at discount rate, immediate past service cost and nonrecycled OCI remeasurements. US prior service cost generally enters OCI then amortizes; actuarial recognition policies vary, with corridor amortization one approach. Separate illustration: opening PBO200/assets170, service12, interest10, expected return7%=11.9, no other/amortization → US expense10.1; IFRS service12+net interest1.5=13.5. Actual return6 does not replace expected return immediately in this simple US example. Normalize operating service cost versus nonservice components; do not treat entire pension expense as debt interest. Adjust EV for net deficit only consistently with forecast funding; do not subtract both gross DBO and deficit."
  },
  {
    "title": "8.11 — Stock options, restricted stock và RSUs|8.11 — Equity compensation instruments",
    "text": "Stock option cho quyền mua share tại exercise price trong term; không nghĩa vụ mua. Intrinsic value=max(share price−strike,0), fair value còn time value, volatility, dividend, rate và expected term. Restricted stock là shares issued subject to restrictions/forfeiture; Restricted Stock Unit (RSU) thường promise deliver shares hoặc cash sau vesting, chưa nhất thiết share outstanding/voting rights lúc grant. Performance share/unit gắn vesting với target. Equity-settled theo IFRS2 employee services generally grant-date fair value, recognize over service vesting period, credit equity; cash-settled recognize liability remeasured to fair value each reporting date and settlement. Tax effects riêng IAS12/ASC718. Employee stock purchase plans có rules riêng; không mặc định mọi award có zero expense.|Options give a right, not obligation, to buy shares at a strike over a term. Intrinsic value=max(price−strike,0); fair value also reflects time, volatility, dividends, rates and expected term. Restricted stock is issued shares subject to restrictions/forfeiture; an RSU usually promises later shares or cash, not necessarily outstanding shares/votes at grant. Performance awards depend on targets. IFRS2 employee equity-settled services generally use grant-date fair value over vesting with equity credit; cash-settled awards use a liability remeasured each reporting date and settlement. Tax effects follow separate rules. Employee purchase plans have specific requirements; awards are not inherently expense-free."
  },
  {
    "title": "8.12 — Vesting, forfeiture và expense catch-up|8.12 — Vesting conditions and expense catch-up",
    "text": "IFRS2 equity-settled example 1000 options grant-date FV6, cliff vest3 years service, expected vest year1 900, year2 840, actual year3 810. Cumulative expense year1=900×6/3=1800; year2=840×6×2/3=3360 → period1560; year3=810×6=4860 → period1500. Service/nonmarket performance vesting conditions adjust number expected/actual vested; market condition reflected grant FV, không reverse chỉ vì market target fail nếu other vesting conditions met. Cash-settled simple 100 units vest2 years, FV year1 8, year2 12, all expected vest: liability400 rồi1200, expense400 và800; settlement1200 reduces cash/liability. US GAAP forfeiture policy election for service conditions, graded vesting differences; không dùng blanket IFRS catch-up cho mọi award. Modification/cancellation may create incremental expense or acceleration under rules.|IFRS2 equity-settled example: 1,000 options grant FV6, three-year cliff service vesting, expected vest900 at year1,840 at year2, actual810 at year3. Cumulative expense1,800,3,360,4,860; annual1,800,1,560,1,500. Service/nonmarket performance conditions adjust expected/actual vested quantities; market conditions are reflected in grant fair value, with no reversal solely for market failure if other vesting conditions met. Cash-settled simple 100 units vest two years, FV8 then12, all vest: liabilities400 then1,200, expenses400 and800; settlement reduces cash/liability1,200. US GAAP allows a service-condition forfeiture policy election and differs for graded vesting. Modifications/cancellations can create incremental expense or acceleration."
  },
  {
    "title": "8.13 — Dilution, EPS và economic cost|8.13 — Dilution, EPS and economic cost",
    "text": "Equity-settled compensation expense giảm NI và retained earnings, credit equity (APIC/reserve), total equity net không đổi trong simplified no-tax expense recognition, không cash lúc recognition. Indirect CFO add back noncash expense, nhưng shareholders chịu economic cost dilution. Example NI after SBC100, common shares50, options10 strike6, avg market10, fully vested and no unrecognized compensation: incremental shares4, basic EPS2, diluted100/54=1,8519 nếu dilutive. Unvested awards có assumed proceeds/contingency rules theo IAS33/ASC260; không mặc định full units. Exercise cash60 CFF, shares issued10; treasury method hypothetical repurchase6 không phải actual buyback. FCFF addback SBC cần offset economic cost bằng forecast cash-equivalent compensation hoặc consistent dilution/claim model, tránh double count hoặc ignore ongoing awards. Repurchases để offset SBC dùng cash, không phải free dilution cure.|Equity-settled expense reduces NI/retained earnings and credits equity reserve; total equity is unchanged in simplified no-tax expense recognition, no immediate cash. Indirect CFO adds back noncash expense, but dilution has economic cost. NI100 after SBC, shares50, ten fully vested options strike6, average price10, no unrecognized cost: incremental shares4, basic EPS2, diluted100/54=1.8519 if dilutive. Unvested awards have assumed-proceeds/contingency rules under IAS33/ASC260. Exercise proceeds60 CFF, ten actual shares issued; hypothetical repurchase six is not an actual buyback. Adding back SBC in FCFF requires consistent economic-cost or dilution/claim treatment, without double count or ignoring future awards. Repurchases consume cash."
  },
  {
    "title": "8.14 — Thuyết minh leases và debt|8.14 — Lease and debt disclosures",
    "text": "Xem carrying ROU by class, depreciation, interest, short-term/low-value/variable expense, total cash outflow, additions, maturity analysis lease liabilities và options/risk exposure. US GAAP operating/finance splits, weighted-average remaining term/rate và maturity reconciliation hữu ích. Debt notes: coupon vs effective rate, maturity ladder, security, covenants, current portion, restrictions. Case payments40×3 gross120, PV99,4741; undiscounted less PV=20,5259 finance component, không phải debt ghi nhận thêm. Khi so debt/equity, nếu debt80 equity100 và new lease99,4741, debt/equity từ.8 lên1,7947 under debt-including-lease convention, assets tăng cùng initial ROU; no initial NI impact simple case. Current portion là principal due in next year30,0526 nếu current criteria met, không cả payment40. Không cộng liabilities đã included twice.|Inspect ROU by class, depreciation, interest, exempt/variable expense, total cash outflow, additions, maturity analysis and option/risk exposures. US disclosures split operating/finance and include weighted-average remaining term/rate and maturity reconciliation. Debt notes cover coupon/effective rate, maturities, security, covenants and restrictions. Gross payments120 less PV99.4741 equals financing component20.5259, not additional recognized debt. Debt80 and equity100 with new lease99.4741: D/E increases .8 to1.7947 when leases count as debt, assets rise by initial ROU, no immediate NI effect in simple case. Next-year current principal30.0526 if current criteria met, not full payment40. Avoid double-counting liabilities."
  },
  {
    "title": "8.15 — Thuyết minh pensions và stock compensation|8.15 — Pension and share-compensation disclosures",
    "text": "Pension notes: DBO/assets/net funded reconciliation, contributions, benefit payments, discount/salary/longevity assumptions, asset allocation, maturity/duration, sensitivity và expected contributions. Ví dụ DBO200→210 vì lower rate, assets170 unchanged: deficit30→40, không cash contribution10 ngay; stress plan funding riêng. SBC notes: award types, grant FV and valuation inputs, outstanding/exercisable counts, weighted exercise price, unrecognized compensation cost/remaining period, actual cash settlement and dilution. Case outstanding options open100, granted30, exercised20, forfeited5, expired5 → closing100; exercisable subset không đồng nghĩa all outstanding. Compare SBC/revenue=8/200=4% và SBC/CFO=8/40=20%, not definitive quality threshold. Inspect adjusted earnings excluding recurring SBC and buybacks; check whether per-share growth keeps pace with total profit.|Pension notes include DBO/assets/funded reconciliation, contributions, payments, discount/salary/longevity assumptions, allocation, maturity/duration, sensitivities and expected contributions. DBO200→210 on lower discount rate with assets170 raises deficit30→40, not immediate cash10; stress funding separately. SBC notes cover award types, fair-value inputs, outstanding/exercisable counts, exercise price, unrecognized expense/remaining period, cash settlements and dilution. Opening options100+grants30−exercise20−forfeiture5−expiry5=100 closing; exercisable is a subset. SBC/revenue8/200=4% and SBC/CFO8/40=20% are not universal quality thresholds. Assess adjusted earnings excluding recurring SBC, buybacks and per-share versus total-profit growth."
  },
  {
    "title": "8.16 — Case tổng hợp: nghĩa vụ và giá trị cổ đông|8.16 — Integrated analytical case",
    "text": "Giả định operating asset value500 từ FCF đã xử lý leases debt-like và recurring SBC như economic expense, forecast excludes deficit funding, excess cash20, conventional market debt100, lease debt50 (valuation proxy giả định market equivalent), net pension deficit30, no other claims, existing ordinary shares20, no separately outstanding dilutive award claims. Common equity=500+20−100−50−30=340, value/share17. Nếu analyst bỏ lease/pension thì equity420, share21, overstatement4. Không dùng gross DBO nếu plan assets offset; nếu FCF đã include future deficit contributions, điều chỉnh EV bridge để tránh double count. Phân biệt lease/stock compensation noncash recognition với actual future payments/settlements; kiểm assumptions về market value debt, tax, preferred/NCI. Đây là minh họa cơ chế, không valuation recommendation.|Assume operating value500 from FCF treating leases as debt-like and recurring SBC as economic expense, excluding deficit funding; excess cash20, conventional market debt100, lease debt50 (assumed market-equivalent proxy), pension deficit30, no other claims, ordinary shares20, no separate outstanding dilutive claims. Common equity340, value/share17. Ignoring lease/pension gives420 and21 per share, overstatement4. Do not use gross DBO when assets offset it; if FCF already includes future deficit funding, adjust the EV bridge to avoid double count. Separate initial noncash recognition from future payments/settlements; verify debt value, taxes, preference/NCI. Illustrative mechanics, not a valuation recommendation."
  }
]);longLiabilities.practice=[...(longLiabilities.practice||[]),...[
  {
    "id": "q2027-fsa8-01",
    "los": 1,
    "question": "Hợp đồng chỉ dịch vụ, supplier tự chọn và có quyền thay xe thực chất. Tự là lease?|Service contract with substantive supplier substitution. Automatically a lease?",
    "options": [
      "Có luôn|Always",
      "Không|No",
      "Chỉ nếu 3 năm|Only if three years"
    ],
    "correct": 1,
    "explanation": "Cần identified asset và control.|Identified asset and control required."
  },
  {
    "id": "q2027-fsa8-02",
    "los": 1,
    "question": "PV tiền thuê chưa trả100, trả trước5, direct cost2, nghĩa vụ phục hồi3, ưu đãi nhận1. ROU?|PV unpaid payments100, prepaid5, direct cost2, restoration3, incentives received1. ROU?",
    "options": [
      "100|100",
      "111|111",
      "109|109"
    ],
    "correct": 2,
    "explanation": "100+5+2+3−1=109.|100+5+2+3−1=109."
  },
  {
    "id": "q2027-fsa8-03",
    "los": 1,
    "question": "Ba khoản 40 cuối năm, rate10%. Initial liability?|Three year-end payments40, rate10%. Initial liability?",
    "options": [
      "99.4741|99.4741",
      "120|120",
      "109.4215|109.4215"
    ],
    "correct": 0,
    "explanation": "40/1.1+40/1.1²+40/1.1³≈99.4741.|40/1.1+40/1.1²+40/1.1³≈99.4741."
  },
  {
    "id": "q2027-fsa8-04",
    "los": 1,
    "question": "Opening liability99.4741, rate10%, payment40. Principal kỳ 1?|Opening liability99.4741, rate10%, payment40. Year1 principal?",
    "options": [
      "40|40",
      "9.9474|9.9474",
      "30.0526|30.0526"
    ],
    "correct": 2,
    "explanation": "40−9.9474≈30.0526.|40−9.9474≈30.0526."
  },
  {
    "id": "q2027-fsa8-05",
    "los": 1,
    "question": "ROU99.4741, life3, residual0, khấu hao đường thẳng. Chi phí năm?|Case ROU99.4741, life3, residual0, SL. Annual depreciation?",
    "options": [
      "33.1580|33.1580",
      "40|40",
      "9.9474|9.9474"
    ],
    "correct": 0,
    "explanation": "99.4741/3≈33.1580.|99.4741/3≈33.1580."
  },
  {
    "id": "q2027-fsa8-06",
    "los": 1,
    "question": "ASC842 operating lease thông thường có ghi balance sheet?|ASC842 operating lease generally on balance sheet?",
    "options": [
      "Không ghi gì|Neither",
      "Có ROU và liability|Yes ROU and liability",
      "Chỉ expense trước commencement|Expense only before commencement"
    ],
    "correct": 1,
    "explanation": "Operating lease on balance sheet.|Operating lease on balance sheet."
  },
  {
    "id": "q2027-fsa8-07",
    "los": 1,
    "question": "Case năm1 US operating lease, trả40, single expense40. CFO?|Case year1 US operating lease, payment40, single expense40. CFO?",
    "options": [
      "−40|−40",
      "−9.9474|−9.9474",
      "0|0"
    ],
    "correct": 0,
    "explanation": "Operating lease payment CFO.|Operating lease payment CFO."
  },
  {
    "id": "q2027-fsa8-08",
    "los": 1,
    "question": "Case năm1 IFRS18 bên thuê thông thường, trả cả gốc/lãi. CFF?|Case year1 IFRS18 ordinary lessee, principal và interest paid. CFF?",
    "options": [
      "−30.0526|−30.0526",
      "0|0",
      "−40|−40"
    ],
    "correct": 2,
    "explanation": "Principal + interest financing for stated entity.|Principal + interest financing for stated entity."
  },
  {
    "id": "q2027-fsa8-09",
    "los": 1,
    "question": "IFRS lessor finance lease, investment đầu99.4741, rate10%, thu40. Cuối kỳ?|IFRS lessor finance lease, net investment opening99.4741, rate10%, receipt40. Closing?",
    "options": [
      "59.4741|59.4741",
      "69.4215|69.4215",
      "109.4215|109.4215"
    ],
    "correct": 1,
    "explanation": "99.4741×1.1−40≈69.4215.|99.4741×1.1−40≈69.4215."
  },
  {
    "id": "q2027-fsa8-10",
    "los": 1,
    "question": "IFRS operating lessor. Underlying asset?|IFRS operating lessor. Underlying asset?",
    "options": [
      "Luôn xóa|Always derecognize",
      "Giữ và khấu hao|Retain and depreciate",
      "Chuyển sang equity|Transfer to equity"
    ],
    "correct": 1,
    "explanation": "Operating lessor retains asset.|Operating lessor retains asset."
  },
  {
    "id": "q2027-fsa8-11",
    "los": 2,
    "question": "DC payroll100, rate8%, trả6. Expense/payable?|DC payroll100, rate8%, paid6. Expense/payable?",
    "options": [
      "8 / 2|8 / 2",
      "6 / 8|6 / 8",
      "2 / 6|2 / 6"
    ],
    "correct": 0,
    "explanation": "8 expense, 2 unpaid.|8 expense, 2 unpaid."
  },
  {
    "id": "q2027-fsa8-12",
    "los": 2,
    "question": "DBO200, tài sản quỹ170. Funded status assets−DBO?|DBO200, plan assets170. Funded status assets−DBO?",
    "options": [
      "30|30",
      "370|370",
      "−30|−30"
    ],
    "correct": 2,
    "explanation": "170−200=−30.|170−200=−30."
  },
  {
    "id": "q2027-fsa8-13",
    "los": 2,
    "question": "IFRS surplus30, asset ceiling18, không yếu tố khác. Tài sản thuần?|IFRS surplus30, available benefits ceiling18, no other effects. Net asset?",
    "options": [
      "30|30",
      "0|0",
      "18|18"
    ],
    "correct": 2,
    "explanation": "min(30,18)=18.|min(30,18)=18."
  },
  {
    "id": "q2027-fsa8-14",
    "los": 2,
    "question": "DBO đầu200, service12, past4, lãi10, actuarial loss8, benefit10. Cuối kỳ?|Opening DBO200, service12, past4, interest10, actuarial loss8, benefits10. Closing DBO?",
    "options": [
      "214|214",
      "224|224",
      "234|234"
    ],
    "correct": 1,
    "explanation": "200+12+4+10+8−10=224.|200+12+4+10+8−10=224."
  },
  {
    "id": "q2027-fsa8-15",
    "los": 2,
    "question": "Tài sản quỹ đầu170, lợi suất thực6, đóng15, chi quyền lợi10. Cuối kỳ?|Opening assets170, actual return6, contribution15, benefits10. Closing assets?",
    "options": [
      "181|181",
      "191|191",
      "176|176"
    ],
    "correct": 0,
    "explanation": "170+6+15−10=181.|170+6+15−10=181."
  },
  {
    "id": "q2027-fsa8-16",
    "los": 2,
    "question": "DBO224, tài sản181. Nợ thuần?|DBO224, assets181. Net liability?",
    "options": [
      "−43|−43",
      "43|43",
      "405|405"
    ],
    "correct": 1,
    "explanation": "224−181=43.|224−181=43."
  },
  {
    "id": "q2027-fsa8-17",
    "los": 2,
    "question": "Nợ hưu trí thuần đầu30, rate5%, service16. Chi phí P/L IAS19?|Opening net pension liability30, rate5%, service16. IAS19 P/L expense?",
    "options": [
      "16|16",
      "26|26",
      "17.5|17.5"
    ],
    "correct": 2,
    "explanation": "16+30×.05=17.5.|16+30×.05=17.5."
  },
  {
    "id": "q2027-fsa8-18",
    "los": 2,
    "question": "Actuarial loss8, phần lãi IAS19 tài sản8.5, lợi suất thực6. Lỗ OCI?|Obligation actuarial loss8, expected IAS19 interest on assets8.5, actual return6. OCI loss?",
    "options": [
      "10.5|10.5",
      "8|8",
      "5.5|5.5"
    ],
    "correct": 0,
    "explanation": "8+8.5−6=10.5.|8+8.5−6=10.5."
  },
  {
    "id": "q2027-fsa8-19",
    "los": 2,
    "question": "1000 options vốn FV6, dự kiến vest900, phục vụ3 năm. Chi phí năm1?|1000 equity options FV6, 900 expected vest, service3 years, year1. Expense?",
    "options": [
      "1800|1800",
      "2000|2000",
      "5400|5400"
    ],
    "correct": 0,
    "explanation": "900×6/3=1800.|900×6/3=1800."
  },
  {
    "id": "q2027-fsa8-20",
    "los": 2,
    "question": "Năm2 dự kiến vest840, chi phí trước1800. Chi phí năm2?|Year2 expected vest840 of same grant; prior expense1800. Year2 expense?",
    "options": [
      "3360|3360",
      "1680|1680",
      "1560|1560"
    ],
    "correct": 2,
    "explanation": "840×6×2/3−1800=1560.|840×6×2/3−1800=1560."
  },
  {
    "id": "q2027-fsa8-21",
    "los": 2,
    "question": "100 units trả tiền vest2 năm, FV8 năm1 và12 năm2, tất cả vest. Expense năm2?|100 cash-settled units vest2 years, all vest, FV8 at year1 and12 at year2. Year2 expense?",
    "options": [
      "1200|1200",
      "800|800",
      "400|400"
    ],
    "correct": 1,
    "explanation": "1200−400=800.|1200−400=800."
  },
  {
    "id": "q2027-fsa8-22",
    "los": 2,
    "question": "IFRS equity award market target fails, all other vesting conditions met. Reverse solely for market failure?|IFRS equity award misses market target, other conditions met. Reverse solely for failure?",
    "options": [
      "Có|Yes",
      "Luôn reverse 50%|Always reverse 50%",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Market condition included in grant FV.|Market condition included in grant FV."
  },
  {
    "id": "q2027-fsa8-23",
    "los": 3,
    "question": "Options đầu100, cấp30, exercise20, forfeiture5, hết hạn5. Cuối kỳ?|Opening option count100 + grants30 − exercise20 − forfeiture5 − expiry5. Closing?",
    "options": [
      "100|100",
      "110|110",
      "130|130"
    ],
    "correct": 0,
    "explanation": "100+30−20−5−5=100.|100+30−20−5−5=100."
  },
  {
    "id": "q2027-fsa8-24",
    "los": 3,
    "question": "10 options đã vest, strike6, giá bình quân10, không chi phí chưa ghi. Incremental shares?|Ten vested options strike6, avg price10, no unrecognized compensation. Incremental shares?",
    "options": [
      "10|10",
      "4|4",
      "6|6"
    ],
    "correct": 1,
    "explanation": "10−60/10=4.|10−60/10=4."
  },
  {
    "id": "q2027-fsa8-25",
    "los": 3,
    "question": "NI100, shares50, incremental4 pha loãng. Diluted EPS?|NI100, shares50, incremental shares4 dilutive. Diluted EPS?",
    "options": [
      "2|2",
      "2.16|2.16",
      "1.8519|1.8519"
    ],
    "correct": 2,
    "explanation": "100/54≈1.8519.|100/54≈1.8519."
  },
  {
    "id": "q2027-fsa8-26",
    "los": 3,
    "question": "Debt80, equity100, thêm nợ thuê99.4741. D/E gồm lease?|Debt80, equity100, lease liability99.4741 added, include lease debt. D/E?",
    "options": [
      "0.8|0.8",
      "1.7947|1.7947",
      "0.9947|0.9947"
    ],
    "correct": 1,
    "explanation": "(80+99.4741)/100≈1.7947.|(80+99.4741)/100≈1.7947."
  },
  {
    "id": "q2027-fsa8-27",
    "los": 3,
    "question": "Tổng tiền thuê120, PV99.4741. Chênh lệch?|Lease gross payments120, PV99.4741. Difference?",
    "options": [
      "20.5259|20.5259",
      "99.4741|99.4741",
      "120|120"
    ],
    "correct": 0,
    "explanation": "120−99.4741≈20.5259.|120−99.4741≈20.5259."
  },
  {
    "id": "q2027-fsa8-28",
    "los": 3,
    "question": "DBO200→210, tài sản170. Thiếu hụt tăng bao nhiêu?|DBO rises200→210, assets170. Deficit increase?",
    "options": [
      "10|10",
      "40|40",
      "0|0"
    ],
    "correct": 0,
    "explanation": "Deficit 30→40, no immediate cash implied.|Deficit 30→40, no immediate cash implied."
  },
  {
    "id": "q2027-fsa8-29",
    "los": 3,
    "question": "SBC8, doanh thu200. SBC/revenue?|SBC8, revenue200. SBC/revenue?",
    "options": [
      "20%|20%",
      "4%|4%",
      "25%|25%"
    ],
    "correct": 1,
    "explanation": "8/200=.04.|8/200=.04."
  },
  {
    "id": "q2027-fsa8-30",
    "los": 3,
    "question": "Operating value500, excess cash20, debt100, lease50, pension deficit30, 20 shares, không claims khác. Giá trị/cổ phần?|Operating value500, excess cash20, debt100, lease50, pension deficit30, no other claims, 20 shares. Value/share?",
    "options": [
      "21|21",
      "25|25",
      "17|17"
    ],
    "correct": 2,
    "explanation": "(500+20−100−50−30)/20=17.|(500+20−100−50−30)/20=17."
  }
]];longLiabilities.refs=[...new Set([...(longLiabilities.refs||[]),...["fsaLongLiabilities","fsaIFRS16","fsaIAS19","fsaIFRS2","fsaLeaseComparison","fsaPensionComparison","fsaSBCGuide"]])];

  // Batch 19: income taxes.
  Object.assign(sources,{"fsaIncomeTaxes":["CFA Institute · Income taxes","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analysis-of-income-taxes"],"fsaIAS12":["IAS 12","https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/"],"fsaTaxGAAP":["KPMG · Income taxes comparison","https://kpmg.com/us/en/articles/2025/income-taxes.html"],"fsaTaxUncertainty":["IFRIC · Uncertain tax treatments","https://www.ifrs.org/news-and-events/updates/ifric/2019/ifric-update-june-2019/"]});
  const incomeTaxes=chapters.fsa['revenue-tax'];incomeTaxes.sections.push(...[
  {
    "title": "9.1 — Bốn đại lượng thuế|9.1 — Four tax measures",
    "text": "Accounting profit (PBT) là lợi nhuận trước thuế theo chuẩn kế toán; taxable income theo luật thuế từng jurisdiction. Current tax expense là thuế hiện hành ghi nhận, có thể gồm điều chỉnh kỳ trước; income tax payable là số dư chưa trả tại ngày báo cáo. Income tax expense trong P/L=current tax+deferred tax expense trong P/L. PBT100, taxable80, rate25%: current20, DTL tăng5 qua P/L → expense25, NI75. Payable đầu4 cuối6: cash taxes paid=4+20−6=18 nếu không other changes. Không coi số dư payable là expense.|Accounting profit (PBT) is book pretax profit; taxable income follows applicable tax law. Current tax expense is recognized current tax, possibly including prior-period adjustments; income tax payable is the unpaid balance at reporting date. P/L tax expense=current plus deferred P/L tax. PBT100, taxable80, rate25%: current20, P/L DTL increase5 gives tax25, NI75. Opening payable4, closing6: cash paid18 absent other changes. The payable balance is not expense."
  },
  {
    "title": "9.2 — Temporary và permanent differences|9.2 — Temporary versus permanent differences",
    "text": "Temporary difference là chênh carrying amount và tax base có hậu quả khi recover/settle. Tax depreciation nhanh hơn book tạo deduction sớm rồi đảo chiều. Permanent difference không đảo chiều: fine8 nondeductible và exempt interest12, PBT100 → taxable96, current tax24 tại25%, không deferred vì hai khoản đó. Permanent differences ảnh hưởng ETR; pure timing có thể đổi cash tax từng kỳ nhưng không đổi lifetime nominal tax nếu rate và điều kiện giữ nguyên. Kiểm luật thuế, không suy mọi book-tax gap là temporary.|Temporary differences arise between carrying amount and tax base with recovery/settlement consequences. Accelerated tax depreciation brings deductions forward then reverses. Permanent differences do not reverse: PBT100 including nondeductible fine8 and exempt interest12 gives taxable96, tax24 at25%, no deferred tax on those items. Permanent differences affect ETR; pure timing changes cash tax but not nominal lifetime tax if rates and conditions remain unchanged. Check applicable tax law."
  },
  {
    "title": "9.3 — Tax base của tài sản và nợ|9.3 — Tax bases of assets and liabilities",
    "text": "Asset tax base là future deductible amount against taxable recovery benefits; nếu benefits không taxable thì base bằng carrying. PPE carrying80, future deduction60 → base60. Liability base=carrying−future deductions: warranty liability30 deductible khi trả → base0; loan100 trả gốc không deductible → base100. Revenue received in advance: base=liability−revenue không taxable trong tương lai; advance40 đã taxed khi nhận → base0. Không nhầm tax base entity với giá vốn chứng khoán của nhà đầu tư.|An asset base equals future deductions against taxable recovery; if benefits are nontaxable, base equals carrying. PPE80 with deductions60 has base60. Liability base=carrying less future deductions: warranty30 deductible on payment has base0; loan100 without deduction has base100. Advance revenue base=liability less future nontaxable revenue: advance40 taxed on receipt has base0. Distinguish entity tax base from investor security cost basis."
  },
  {
    "title": "9.4 — Ma trận DTA và DTL|9.4 — DTA/DTL direction matrix",
    "text": "Asset carrying > base tạo taxable difference và DTL; asset carrying < base tạo deductible difference và DTA nếu đủ recognition. Liability carrying > base tạo DTA, liability carrying < base tạo DTL. Rate25%: asset80/base60 DTL5, asset60/base80 DTA5, liability30/base0 DTA7,5, liability20/base40 DTL5 nếu base hợp lệ. DTA không chắc là tiền phải thu, DTL không phải thuế hiện hành. Có recognition exceptions; xét khả năng sử dụng và luật trước khi tính.|Asset carrying above base produces taxable difference/DTL; below base produces deductible difference/DTA subject to recognition. Liability carrying above base produces DTA; below base produces DTL. At25%: asset80/base60 DTL5, asset60/base80 DTA5, liability30/base0 DTA7.5, liability20/base40 DTL5 assuming valid bases. DTA is not assured cash receivable, DTL is not current tax. Recognition exceptions and realizability matter."
  },
  {
    "title": "9.5 — Case DTL ba năm|9.5 — Three-year DTL roll-forward",
    "text": "Machine90, residual0, book depreciation30/năm, tax depreciation60/30/0, profit before depreciation100 mỗi năm, tax25%, current paid ngay. Year1 PBT70, taxable40, current10, carrying60/base30, DTL7,5, deferred expense7,5, total tax17,5, NI52,5. Year2 taxable70, current17,5, carrying30/base0, DTL7,5, deferred0, total17,5. Year3 taxable100, current25, carrying/base0, DTL0, deferred benefit7,5, total17,5. Tổng cash tax52,5 bằng total tax52,5, thời điểm khác. Journal year1 debit tax expense17,5, credit current payable10/DTL7,5. Year3 debit tax expense17,5 và DTL7,5, credit payable25; cash payments riêng. Deduction sớm có time value.|Machine90, zero residual, book depreciation30 annually, tax depreciation60/30/0, pre-depreciation profit100, tax25%, current paid immediately. Y1 PBT70, taxable40, current10, carrying60/base30, DTL7.5, deferred expense7.5, total17.5, NI52.5. Y2 taxable70/current17.5, carrying30/base0, DTL7.5, deferred zero, total17.5. Y3 taxable100/current25, carrying/base zero, DTL zero, deferred benefit7.5, total17.5. Lifetime cash and expense52.5 each, timing differs. Y1 debit expense17.5, credit payable10 and DTL7.5. Y3 debit expense17.5 and DTL7.5, credit payable25; payments separate. Earlier deductions have time value."
  },
  {
    "title": "9.6 — Case DTA hai năm|9.6 — Two-year warranty DTA",
    "text": "Year1 profit trước warranty100, expense20 accrued, tax chỉ deduct khi trả: PBT80, taxable100, current25, liability20/base0, DTA5 giả định recoverable, deferred benefit5, total20, NI60. Year2 profit100, trả20 từ liability, no new expense: taxable80, current20, DTA reverse5, expense25, NI75. Year1 debit DTA5 và tax expense20, credit payable25; year2 debit tax expense25, credit payable20 và DTA5. DTA recognition không tạo cash. Advance revenue taxed trước recognition có thể tạo DTA tương tự.|Y1 profit before warranty100, accrual20 deductible only when paid: PBT80, taxable100, current25, liability20/base0, realizable DTA5, deferred benefit5, total20, NI60. Y2 profit100, pay20 against liability without new expense: taxable80, current20, DTA reverses5, total25, NI75. Y1 debit DTA5 and expense20, credit payable25; Y2 debit expense25, credit payable20 and DTA5. Recognition creates no cash. Advances taxed before book revenue can similarly create DTA."
  },
  {
    "title": "9.7 — Tax loss và valuation allowance|9.7 — Losses and valuation allowance",
    "text": "Unused loss100 rate25% → potential DTA25. Chỉ 60 taxable profit đủ căn cứ sử dụng trước expiry thì IAS12 recognize15; ASC740 generally gross25 less valuation allowance10 nếu phần đó more likely than not không realize. Net15 trong case, presentation khác. Nếu DTA giảm15→10 do forecast yếu: P/L expense5 nếu P/L origin, không cash loss ngay. Xem reversing taxable differences, recent losses, forecast, tax-planning opportunities, expiry, jurisdiction và limits. Loss carryback nếu luật cho phép có thể current receivable, khác DTA. Không tự coi DTA là asset vô giá trị.|Unused loss100 at25% gives potential DTA25. Only60 supportably usable before expiry: IAS12 recognizes15; ASC740 generally gross25 less valuation allowance10 for the portion more likely than not unrealizable. Net15 in this case, presentation differs. DTA falls15→10: expense5 for P/L-origin item, no immediate cash loss. Inspect taxable reversals, recent losses, forecasts, tax-planning opportunities, expiry, jurisdiction and limits. Permitted carryback may give a current receivable rather than DTA. Do not automatically discard DTAs."
  },
  {
    "title": "9.8 — Đo lại theo thuế suất|9.8 — Tax rate remeasurement",
    "text": "IAS12 dùng enacted hoặc substantively enacted laws tại reporting date, rate khi expected recovery/settlement và manner of recovery nếu relevant; deferred tax không discount. US GAAP dùng enacted rate. Difference40, rate25%→30%: DTL10→12, P/L expense2 nếu P/L origin theo case; DTA10→12 benefit2 nếu recoverable. Không dùng ETR thay future statutory rate. IFRS tax effect generally follows P/L/OCI/equity origin; US GAAP rate-change remeasurement generally continuing operations, subject to guidance.|IAS12 uses enacted or substantively enacted laws at reporting date, expected recovery/settlement rates and manner where relevant; no discounting. US GAAP uses enacted rates. Difference40, rate25%→30% gives DTL10→12, expense2 for P/L origin; realizable DTA10→12 gives benefit2. Do not substitute ETR for future statutory rates. IFRS generally follows underlying P/L/OCI/equity; US GAAP rate changes generally enter continuing operations subject to guidance."
  },
  {
    "title": "9.9 — Leases, acquisitions và exceptions|9.9 — Leases, acquisitions and exceptions",
    "text": "IAS12 có ngoại lệ giới hạn như initial goodwill và qualifying initial recognition transactions, certain investments. Initial-recognition exemption đã sửa không áp cho giao dịch tạo equal taxable/deductible differences ban đầu. Lease ROU100, liability100, bases0 theo luật giả định deduction gắn liability: DTL25/DTA25 nếu recognition met; xét offset riêng. Business acquisition identifiable asset FV120/base80, rate25% → DTL10, giảm identifiable net assets và tăng goodwill10 nếu other inputs unchanged. Không tự recognize DTL trên initial goodwill. IAS12 có temporary exception cho Pillar Two deferred taxes.|IAS12 has limited exceptions including initial goodwill, qualifying initial recognition and certain investments. Amended initial-recognition exemption does not cover equal taxable/deductible differences initially arising. Lease ROU100/liability100, both bases zero under assumed law attributing deductions to liability: gross DTL25/DTA25 if recognition criteria met; offset assessed separately. Acquired identifiable asset FV120/base80 at25% gives DTL10, lowering net identifiable assets and raising goodwill10 all else equal. Initial goodwill has its own exception. IAS12 has a temporary Pillar Two deferred tax exception."
  },
  {
    "title": "9.10 — OCI và roll-forward|9.10 — OCI and deferred-tax roll-forward",
    "text": "IFRS revaluation gain40 trong OCI, base không đổi, tax25% → DTL10, net OCI30, không P/L expense10. DTL đầu10 + P/L6 + OCI10 + acquisition4 − FX1 = cuối29; Δ19 nhưng P/L expense6. Deferred expense=ΔDTL−ΔDTA chỉ trong case mọi movement qua P/L; loại OCI/equity/acquisition/FX. Indirect CFO add back noncash P/L deferred expense một lần. Deferred taxes noncurrent trong classified statement. IFRS offset yêu cầu legally enforceable current tax offset right, same authority và qualifying entity/settlement conditions; không tự net giữa quốc gia.|IFRS revaluation40 in OCI with unchanged base at25% gives DTL10/net OCI30, not P/L tax expense10. Opening DTL10 + P/L6 + OCI10 + acquisition4 − FX1 = closing29; change19 but P/L expense6. Deferred expense=ΔDTL−ΔDTA only if all movements are P/L; strip OCI/equity/acquisition/FX. Add back P/L noncash deferred expense once in indirect CFO. Deferred taxes are noncurrent in classified statements. IFRS offset requires enforceable current-tax offset right, same authority and qualifying entity/settlement conditions; no arbitrary cross-country netting."
  },
  {
    "title": "9.11 — Ba thuế suất|9.11 — Statutory, effective and cash tax rates",
    "text": "Statutory rate theo luật; ETR=total P/L tax expense/PBT; cash tax rate=cash income taxes paid/PBT theo convention này; current tax expense/PBT là metric khác. PBT100, current20, deferred5, cash18 → statutory25%, ETR25%, cash18%, current20%. PBT0 hoặc near zero làm ratio undefined/uninformative, negative PBT cần cẩn trọng. Refund có thể negative cash rate. DCF dùng sustainable operating cash tax assumptions, không một kỳ historical rate.|Statutory rate follows law; ETR=total P/L income tax/PBT; cash tax rate=cash income taxes paid/PBT in this convention; current tax expense/PBT is distinct. PBT100, current20, deferred5, cash18 gives statutory25%, ETR25%, cash18%, current20%. Zero or tiny PBT makes ratios undefined/uninformative, negative PBT needs care. Refunds may produce negative cash rates. DCF uses sustainable operating cash-tax assumptions."
  },
  {
    "title": "9.12 — Đối chiếu ETR|9.12 — Effective tax rate reconciliation",
    "text": "PBT200, statutory25% → expected50. Foreign income80 taxed15% thay25%: −8; nondeductible12: +3; exempt20: −5; credit4: −4; DTA valuation reduction qua P/L6: +6. Giả định bases không overlap: total42, ETR21%. Percentage points 25−4+1,5−2,5−2+3=21. Tax credit giảm tax trực tiếp, deduction4 tại25% tiết kiệm1. Geographic mix, incentives, expiry, allowance và rate change ảnh hưởng sustainability. Không suy cash tax từ total42 nếu thiếu current/deferred và payable.|PBT200, statutory25% gives expected50. Foreign income80 at15% instead of25%: −8; nondeductible12: +3; exempt20: −5; credit4: −4; P/L DTA valuation reduction6: +6. Nonoverlapping bases: total42, ETR21%. Percentage-point bridge25−4+1.5−2.5−2+3=21. Credits reduce tax directly; deduction4 at25% saves1. Geography, incentives, expiry, allowances and rates affect sustainability. Total42 alone does not establish cash tax."
  },
  {
    "title": "9.13 — Disclosures và tax uncertainty|9.13 — Disclosures and uncertainty",
    "text": "Đọc current/deferred split, reconciliation, DTA/DTL by origin, unused losses/credits, expiry, valuation allowance, jurisdiction, uncertain tax treatments và cash taxes. IFRIC23 xét probable acceptance; nếu không probable, reflect uncertainty bằng most likely amount hoặc expected value tùy predictive method. ASC740 có model riêng. DTA15 sắp expiry hai năm: đối chiếu forecast taxable profit, DTL reversal, jurisdiction và limitations. Allowance release có thể tăng NI một lần, không tạo operating profit; low ETR không tự chứng minh gian lận thuế.|Inspect current/deferred split, reconciliation, balances by origin, unused losses/credits, expiry, allowances, jurisdictions, uncertainty and cash tax. IFRIC23 assesses probable acceptance; otherwise reflect uncertainty using most likely amount or expected value, whichever better predicts resolution. ASC740 has its own model. DTA15 nearing two-year expiry calls for checking taxable forecasts, reversals, jurisdiction and limits. Allowance release can raise NI once, not operating profit. Low ETR alone does not establish tax fraud."
  },
  {
    "title": "9.14 — DTA/DTL và ratios|9.14 — Analytical treatment and ratio effects",
    "text": "DTL dự kiến reverse sớm có thể debt-like; nếu aggregate DTL được replenished do ongoing investment và không dự kiến reverse trong horizon, sensitivity có thể equity-like, không xóa legal obligation. Timing uncertain có thể separate category. Assets200, liabilities120 gồm DTL20, equity80, financial debt70: reported liabilities/equity1,5; analytical reclassify DTL20 to equity →100/100=1, debt/equity .7 thay .875. Nếu downside remove DTA10, assets190/equity70, D/E1.0. Không phải restatement kế toán. Noncurrent deferred items không trực tiếp đổi current ratio ở case này. DTA đánh giá recoverability/timing, không tự loại hết.|DTL expected to reverse soon may be debt-like; ongoing investment replenishing aggregate DTL with no forecast reversal may support equity-like sensitivity, not legal extinguishment. Uncertain timing may warrant a separate category. Assets200/liabilities120 including DTL20/equity80/debt70: reported liabilities/equity1.5; analytical reclassification gives100/100=1, debt/equity .7 versus .875. Downside removal of DTA10 gives assets190/equity70 and D/E1.0. Not an accounting restatement. Noncurrent deferred items do not directly change current ratio here. Assess DTA realizability/timing."
  },
  {
    "title": "9.15 — DCF và cash-tax forecast|9.15 — DCF and cash-tax forecasting",
    "text": "Forecast unlevered operating cash tax từ taxable operating profit, tax depreciation, deductions, credits, loss utilization và geography; loại financing shield. EBIT80, D&A20, capex35, WCInv12, normalized operating cash tax20 → FCFF33; accelerated depreciation làm tax15 → FCFF38 hôm nay, model reversal sau. Nếu đã forecast reversal, không subtract DTL lại khỏi EV; nếu DTA benefit đã trong forecast, không add DTA lần nữa. WACC after-tax debt cost dùng incremental applicable deductible-interest rate, không mặc định ETR/cash rate. Loss firms có thể delay tax shield. Đây là valuation extension, không tư vấn thuế theo jurisdiction.|Forecast unlevered operating cash taxes from taxable operating profit, tax depreciation, deductions, credits, losses and geography; exclude financing shield. EBIT80, D&A20, capex35, WCInv12, operating tax20 gives FCFF33; accelerated depreciation lowers tax to15 and FCFF rises38 today, model reversal later. Do not subtract DTL again if reversal included in forecast, or add DTA if benefits already included. After-tax debt cost uses applicable incremental deductible-interest rate, not automatically ETR/cash rate. Loss firms may delay shields. Valuation extension, not jurisdiction-specific tax advice."
  }
]);incomeTaxes.practice=[...(incomeTaxes.practice||[]),...[
  {
    "id": "q2027-fsa9-01",
    "los": 1,
    "question": "PBT100, taxable80, tax25%, DTL tăng5 qua P/L. Tổng tax?|PBT100, taxable80, tax25%, DTL rises5 through P/L. Total tax?",
    "options": [
      "20|20",
      "25|25",
      "18|18"
    ],
    "correct": 1,
    "explanation": "20+5=25.|20+5=25."
  },
  {
    "id": "q2027-fsa9-02",
    "los": 1,
    "question": "Payable đầu4, current expense20, cuối6. Cash tax?|Opening payable4, current expense20, closing6. Cash tax?",
    "options": [
      "18|18",
      "20|20",
      "22|22"
    ],
    "correct": 0,
    "explanation": "4+20−6=18.|4+20−6=18."
  },
  {
    "id": "q2027-fsa9-03",
    "los": 1,
    "question": "PBT100 gồm nondeductible fine8 và exempt interest12. Taxable?|PBT100 includes nondeductible fine8 and exempt interest12. Taxable income?",
    "options": [
      "104|104",
      "100|100",
      "96|96"
    ],
    "correct": 2,
    "explanation": "100+8−12=96.|100+8−12=96."
  },
  {
    "id": "q2027-fsa9-04",
    "los": 1,
    "question": "Fine vĩnh viễn không deductible tạo DTA?|Permanently nondeductible fine creates DTA?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Luôn DTL|Always DTL"
    ],
    "correct": 1,
    "explanation": "Permanent difference không tạo deferred tax.|Permanent differences do not create deferred tax."
  },
  {
    "id": "q2027-fsa9-05",
    "los": 1,
    "question": "PPE carrying80, khấu trừ thuế tương lai60. Tax base?|PPE carrying80, future deductions60. Tax base?",
    "options": [
      "80|80",
      "20|20",
      "60|60"
    ],
    "correct": 2,
    "explanation": "Tax base60.|Tax base60."
  },
  {
    "id": "q2027-fsa9-06",
    "los": 1,
    "question": "Warranty liability30, deduction khi trả30. Tax base?|Warranty liability30 deductible on payment. Tax base?",
    "options": [
      "0|0",
      "30|30",
      "60|60"
    ],
    "correct": 0,
    "explanation": "30−30=0.|30−30=0."
  },
  {
    "id": "q2027-fsa9-07",
    "los": 1,
    "question": "Advance liability40 đã taxed khi thu. Tax base?|Advance liability40 taxed on receipt. Tax base?",
    "options": [
      "0|0",
      "40|40",
      "80|80"
    ],
    "correct": 0,
    "explanation": "40−40=0.|40−40=0."
  },
  {
    "id": "q2027-fsa9-08",
    "los": 1,
    "question": "Khoản vay100, trả gốc không được khấu trừ. Tax base?|Loan100, repayment nondeductible. Tax base?",
    "options": [
      "0|0",
      "100|100",
      "25|25"
    ],
    "correct": 1,
    "explanation": "100−0=100.|100−0=100."
  },
  {
    "id": "q2027-fsa9-09",
    "los": 2,
    "question": "Tài sản carrying80/base60, thuế25%. Deferred tax?|Asset carrying80, base60, rate25%. Deferred tax?",
    "options": [
      "DTA5|DTA5",
      "DTL20|DTL20",
      "DTL5|DTL5"
    ],
    "correct": 2,
    "explanation": "(80−60)×.25=5 DTL.|(80−60)×.25=5 DTL."
  },
  {
    "id": "q2027-fsa9-10",
    "los": 2,
    "question": "Nợ30/base0, thuế25%, đủ recoverability. Deferred tax?|Liability30, base0, rate25%, realizable. Deferred tax?",
    "options": [
      "DTA7.5|DTA7.5",
      "DTL7.5|DTL7.5",
      "DTA30|DTA30"
    ],
    "correct": 0,
    "explanation": "30×.25=7.5 DTA.|30×.25=7.5 DTA."
  },
  {
    "id": "q2027-fsa9-11",
    "los": 2,
    "question": "Máy90, book dep30, tax dep60 năm1, rate25%. DTL?|Machine90, book dep30, tax dep60 year1, rate25%. DTL?",
    "options": [
      "15|15",
      "7.5|7.5",
      "0|0"
    ],
    "correct": 1,
    "explanation": "(60−30)×.25=7.5.|(60−30)×.25=7.5."
  },
  {
    "id": "q2027-fsa9-12",
    "los": 2,
    "question": "Cùng case năm3 tax dep0, book dep30, opening DTL7.5. Deferred expense?|Same case year3 tax dep0, book dep30, opening DTL7.5. Deferred expense?",
    "options": [
      "7.5|7.5",
      "0|0",
      "−7.5|−7.5"
    ],
    "correct": 2,
    "explanation": "DTL đảo chiều.|DTL reverses."
  },
  {
    "id": "q2027-fsa9-13",
    "los": 2,
    "question": "Loss100, rate25%, chỉ60 đủ căn cứ sử dụng. IAS12 DTA?|Loss100, rate25%, only60 supportably usable. IAS12 DTA?",
    "options": [
      "25|25",
      "15|15",
      "10|10"
    ],
    "correct": 1,
    "explanation": "60×.25=15.|60×.25=15."
  },
  {
    "id": "q2027-fsa9-14",
    "los": 2,
    "question": "ASC740 gross DTA25, thu hồi15. Allowance?|ASC740 gross DTA25, realizable15. Allowance?",
    "options": [
      "10|10",
      "15|15",
      "25|25"
    ],
    "correct": 0,
    "explanation": "25−15=10.|25−15=10."
  },
  {
    "id": "q2027-fsa9-15",
    "los": 2,
    "question": "Difference40, rate25%→30%, P/L origin. DTL tăng?|Difference40, rate25%→30%, P/L origin. DTL increase?",
    "options": [
      "12|12",
      "10|10",
      "2|2"
    ],
    "correct": 2,
    "explanation": "40×(.30−.25)=2.|40×(.30−.25)=2."
  },
  {
    "id": "q2027-fsa9-16",
    "los": 2,
    "question": "ROU100/nợ thuê100, hai tax base0, thuế25%, đủ tiêu chí. Số dư gộp?|Lease ROU100/liability100, bases0, rate25%, criteria met. Gross balances?",
    "options": [
      "Không ghi nhận|No recognition",
      "DTL50|DTL50",
      "DTA25, DTL25|DTA25, DTL25"
    ],
    "correct": 2,
    "explanation": "Xét offset riêng.|Assess offset separately."
  },
  {
    "id": "q2027-fsa9-17",
    "los": 3,
    "question": "PBT100, tax expense25, cash tax18. ETR?|PBT100, total tax25, cash tax18. ETR?",
    "options": [
      "25%|25%",
      "18%|18%",
      "20%|20%"
    ],
    "correct": 0,
    "explanation": "25/100=.25.|25/100=.25."
  },
  {
    "id": "q2027-fsa9-18",
    "los": 3,
    "question": "Cùng case. Cash tax rate?|Same case. Cash tax rate?",
    "options": [
      "25%|25%",
      "18%|18%",
      "20%|20%"
    ],
    "correct": 1,
    "explanation": "18/100=.18.|18/100=.18."
  },
  {
    "id": "q2027-fsa9-19",
    "los": 3,
    "question": "PBT100, thuế hiện hành20, thuế thực trả18. Current expense/PBT?|PBT100, current20, cash18. Current expense/PBT?",
    "options": [
      "20%|20%",
      "18%|18%",
      "25%|25%"
    ],
    "correct": 0,
    "explanation": "20/100=.20.|20/100=.20."
  },
  {
    "id": "q2027-fsa9-20",
    "los": 3,
    "question": "PBT200, expected tax50, điều chỉnh −8+3−5−4+6. ETR?|PBT200, expected tax50, adjustments −8+3−5−4+6. ETR?",
    "options": [
      "25%|25%",
      "42%|42%",
      "21%|21%"
    ],
    "correct": 2,
    "explanation": "42/200=.21.|42/200=.21."
  },
  {
    "id": "q2027-fsa9-21",
    "los": 3,
    "question": "Khấu trừ taxable income4 tại25%. Tiết kiệm thuế?|Deduction4 at25%. Tax saving?",
    "options": [
      "4|4",
      "1|1",
      "3|3"
    ],
    "correct": 1,
    "explanation": "4×.25=1.|4×.25=1."
  },
  {
    "id": "q2027-fsa9-22",
    "los": 3,
    "question": "PBT0, tax5. ETR?|PBT0, tax5. ETR?",
    "options": [
      "Không xác định|Undefined",
      "5%|5%",
      "0%|0%"
    ],
    "correct": 0,
    "explanation": "Không chia 0.|Cannot divide by zero."
  },
  {
    "id": "q2027-fsa9-23",
    "los": 3,
    "question": "Case accelerated depreciation năm1 PBT70, cash tax10. Cash rate?|Accelerated depreciation case year1 PBT70, cash tax10. Cash rate?",
    "options": [
      "25%|25%",
      "35.71%|35.71%",
      "14.29%|14.29%"
    ],
    "correct": 2,
    "explanation": "10/70≈14.29%.|10/70≈14.29%."
  },
  {
    "id": "q2027-fsa9-24",
    "los": 3,
    "question": "Cùng case năm3 PBT70, cash tax25. Cash rate?|Same case year3 PBT70, cash tax25. Cash rate?",
    "options": [
      "25%|25%",
      "35.71%|35.71%",
      "14.29%|14.29%"
    ],
    "correct": 1,
    "explanation": "25/70≈35.71%.|25/70≈35.71%."
  },
  {
    "id": "q2027-fsa9-25",
    "los": 4,
    "question": "IFRS OCI revaluation40, thuế25%, tax base không đổi. OCI thuần?|IFRS OCI revaluation40, tax25%, base unchanged. Net OCI?",
    "options": [
      "40|40",
      "10|10",
      "30|30"
    ],
    "correct": 2,
    "explanation": "40−10=30.|40−10=30."
  },
  {
    "id": "q2027-fsa9-26",
    "los": 4,
    "question": "DTL đầu10, P/L6, OCI10, acquisition4, FX−1. Cuối kỳ?|DTL opening10, P/L6, OCI10, acquisition4, FX−1. Closing?",
    "options": [
      "19|19",
      "29|29",
      "16|16"
    ],
    "correct": 1,
    "explanation": "10+6+10+4−1=29.|10+6+10+4−1=29."
  },
  {
    "id": "q2027-fsa9-27",
    "los": 4,
    "question": "Cùng case P/L deferred expense?|Same case P/L deferred expense?",
    "options": [
      "6|6",
      "19|19",
      "29|29"
    ],
    "correct": 0,
    "explanation": "Chỉ P/L movement.|Only P/L movement."
  },
  {
    "id": "q2027-fsa9-28",
    "los": 4,
    "question": "Tài sản200, nợ120 gồm DTL20, equity80. Sensitivity chuyển DTL20 sang equity. Liabilities/equity?|Assets200, liabilities120 incl DTL20, equity80. Reclassify DTL20 to equity for sensitivity. Liabilities/equity?",
    "options": [
      "1|1",
      "1.5|1.5",
      "2|2"
    ],
    "correct": 0,
    "explanation": "100/100=1.|100/100=1."
  },
  {
    "id": "q2027-fsa9-29",
    "los": 4,
    "question": "Debt70, equity80, giả định loại DTA10. D/E?|Debt70, equity80; downside DTA removal10. Adjusted debt/equity?",
    "options": [
      "0.875|0.875",
      "0.7|0.7",
      "1|1"
    ],
    "correct": 2,
    "explanation": "70/(80−10)=1.|70/(80−10)=1."
  },
  {
    "id": "q2027-fsa9-30",
    "los": 4,
    "question": "Acquisition asset FV120/base80, thuế25%. DTL?|Acquisition asset FV120/base80, rate25%. DTL?",
    "options": [
      "40|40",
      "10|10",
      "30|30"
    ],
    "correct": 1,
    "explanation": "(120−80)×.25=10.|(120−80)×.25=10."
  },
  {
    "id": "q2027-fsa9-31",
    "los": 4,
    "question": "DCF đã forecast reversal DTL. Trừ DTL lần nữa từ EV?|DCF already forecasts DTL reversal. Subtract DTL again from EV?",
    "options": [
      "Không|No",
      "Có luôn|Always",
      "Nếu DTL lớn|If DTL large"
    ],
    "correct": 0,
    "explanation": "Tránh double count.|Avoid double counting."
  },
  {
    "id": "q2027-fsa9-32",
    "los": 4,
    "question": "EBIT80, thuế operating cash15, D&A20, CapEx35, WCInv12. FCFF?|EBIT80, operating cash tax15, D&A20, CapEx35, WCInv12. FCFF?",
    "options": [
      "33|33",
      "38|38",
      "53|53"
    ],
    "correct": 1,
    "explanation": "80−15+20−35−12=38.|80−15+20−35−12=38."
  }
]];incomeTaxes.refs=[...new Set([...(incomeTaxes.refs||[]),...["fsaIncomeTaxes","fsaIAS12","fsaTaxGAAP","fsaTaxUncertainty"]])];
  // Batch 20: financial reporting quality.
  Object.assign(sources,{"fsaReportingQuality":["CFA Institute · Financial reporting quality","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-reporting-quality"],"fsaSECNonGAAP":["SEC · Non-GAAP measures","https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"],"fsaBeneish":["Beneish · Research extension","https://rpc.cfainstitute.org/research/financial-analysts-journal/1999/the-detection-of-earnings-manipulation"]});
  const reportingQuality=chapters.fsa['cash-quality'];
  reportingQuality.sections.push(...[
  {
    "title": "10.1 — Hai chiều chất lượng|10.1 — Two dimensions of quality",
    "text": "Financial reporting quality xét thông tin có phản ánh trung thực, hữu ích và đầy đủ không; earnings quality xét kết quả có bền vững, tạo tiền và đủ lợi suất trên vốn không. Một cửa hàng lỗ thật, công bố rõ ràng, có thể có báo cáo tốt nhưng kết quả kém. Một doanh nghiệp có lợi nhuận thật cao vẫn có thể công bố thiếu rủi ro. Kiểm tra riêng earnings, cash flows và balance sheet; không dùng một tỷ số thay cho cả ba.|Financial reporting quality concerns faithful, useful and complete disclosure; earnings quality concerns sustainable performance, cash generation and adequate returns on capital. An honestly reported loss can mean good reporting but weak results. Strong genuine profits can coexist with incomplete risk disclosure. Assess earnings, cash flows and the balance sheet separately."
  },
  {
    "title": "10.2 — Thang đánh giá|10.2 — Quality spectrum",
    "text": "Đánh giá từ báo cáo trung lập có kết quả bền vững, báo cáo trung lập có kết quả yếu hoặc không bền, báo cáo có thiên lệch trong phạm vi chuẩn, lựa chọn nhằm quản lý lợi nhuận, sai lệch trọng yếu không tuân thủ, đến số liệu bịa đặt. Đây là khung chẩn đoán chứ không phải điểm số pháp lý. Một ước tính sai do thông tin mới không tự chứng minh gian lận; phân biệt error, bias và intentional misstatement.|Move from neutral reporting of durable results through neutral reporting of weak or transitory results, biased choices within standards, earnings management, material departures and fabricated information. This is a diagnostic continuum, not a legal verdict. An estimate revised with new evidence is not itself fraud; distinguish error, bias and intentional misstatement."
  },
  {
    "title": "10.3 — Aggressive và conservative accounting|10.3 — Direction of accounting bias",
    "text": "Aggressive accounting thường nâng earnings hoặc tài sản hiện tại, giảm nợ hoặc expense; conservative accounting thường ngược lại. Máy giá100, residual0: useful life 5 năm → depreciation20; 10 năm →10; PBT tăng10 nếu không đổi gì khác. Tuổi thọ dài có thể hợp lý nếu có bằng chứng kỹ thuật. Thận trọng không đồng nghĩa cố tình ghi thấp tài sản. So sánh thời điểm reversal, thuế, peers và lý do kinh tế.|Aggressive choices tend to raise current income or assets, lower liabilities or expenses; conservative choices tend in the opposite direction. A machine costing100 with zero residual depreciates20 over five years or10 over ten years; pretax profit differs by10. A longer useful life can be valid if supported. Prudence is not deliberate understatement. Evaluate reversals, taxes, peers and economic evidence."
  },
  {
    "title": "10.4 — Động cơ, cơ hội và áp lực|10.4 — Incentives and opportunity",
    "text": "Thưởng theo EPS, covenant gần vi phạm, huy động vốn và kỳ vọng thị trường có thể tạo pressure. Kiểm soát nội bộ yếu, ước tính phức tạp, related-party transactions thiếu giám sát tạo opportunity; rationalization có thể giúp giải thích hành vi sai. Fraud triangle không chứng minh một cá nhân phạm tội. So KPI, cash bonus, clawback, debt agreements và quyền phê duyệt.|EPS-linked pay, covenant pressure, fundraising and market expectations may create incentives. Weak controls, complex estimates and unmonitored related parties create opportunities; rationalization may explain misconduct. The fraud triangle is not proof of wrongdoing. Examine compensation, clawbacks, debt terms and approval rights."
  },
  {
    "title": "10.5 — Cơ chế kỷ luật và giới hạn|10.5 — Discipline and limitations",
    "text": "Chuẩn kế toán tạo quy tắc, regulator thực thi, board và audit committee giám sát, internal control giảm sai sót, external audit cung cấp reasonable assurance, covenant và nhà đầu tư tạo kỷ luật. Audit opinion không bảo đảm không gian lận hoặc doanh nghiệp còn khả năng tồn tại mãi. Collusion, management override, sampling và judgment giới hạn phát hiện. Đọc auditor changes, qualified/adverse/disclaimer và material weakness theo framework.|Standards, regulators, boards, audit committees, internal controls, external audits, covenants and investors constrain reporting. An audit provides reasonable rather than absolute assurance and does not guarantee future viability. Collusion, management override, sampling and judgment limit detection. Examine auditor changes, modified opinions and material weaknesses under the applicable framework."
  },
  {
    "title": "10.6 — Non-GAAP và adjusted earnings|10.6 — Adjusted performance measures",
    "text": "Non-GAAP measure có thể giúp hiểu hoạt động nhưng phải có định nghĩa và reconciliation phù hợp quy định. NI80 gồm charge thật sự một lần20 sau thuế và gain một lần10 sau thuế: normalized NI=80+20−10=90. Nếu management chỉ cộng charge và giữ gain →100, phân tích thiếu đối xứng. Không loại recurring cash operating expense hoặc stock compensation một cách máy móc; xét dilution. Đối với issuer thuộc SEC, đọc GAAP comparator và reconciliation.|Non-GAAP metrics can aid analysis when properly defined and reconciled. NI80 includes a genuinely one-time after-tax charge20 and gain10: normalized NI=90. Adding only the charge produces100 and asymmetric treatment. Do not automatically remove recurring cash expenses or stock compensation; account for dilution. For SEC registrants, inspect the GAAP comparator and reconciliation."
  },
  {
    "title": "10.7 — Revenue và receivables|10.7 — Revenue and receivables",
    "text": "So revenue growth với average receivables, aging, cash collections, contract assets, returns và credit terms. Sales100→120 (+20%), closing AR20→36 (+80%); closing AR/sales tăng20%→30%, chỉ báo đơn giản chứ không phải DSO dùng average AR. Channel stuffing, bill-and-hold và premature recognition cần kiểm tra transfer of control và quyền trả lại; tăng AR cũng có thể do mùa vụ hoặc khách hàng lớn mới. Đối chiếu invoice, delivery, subsequent collection.|Compare sales growth with receivables, aging, collections, contract assets, returns and credit terms. Sales100→120 (+20%), closing AR20→36 (+80%); closing AR/sales rises from20% to30%, not average-balance DSO. Investigate transfer of control and return rights for channel stuffing or bill-and-hold; seasonality or new customers may also explain receivables. Check delivery and subsequent collection."
  },
  {
    "title": "10.8 — Expense, capitalization và tài sản|10.8 — Expense recognition and assets",
    "text": "Chi tiền30 đầu năm, nếu phải expense ngay thì PBT giảm30; nếu đủ điều kiện capitalized với life 3 năm, straight-line và full-year depreciation10 thì PBT chỉ giảm10, asset cuối20. Nếu khoản chi đủ điều kiện phân loại investing thì CFO cao hơn30, CFI thấp hơn30 so với expensing; total cash không đổi, bỏ qua thuế. Không được capitalized nếu không đạt recognition criteria. Kiểm tra development costs, depreciation, impairment, inventory write-down và DTA recoverability.|Cash spending30 at year start reduces PBT30 when expensed; qualifying capitalization over three years with full-year straight-line depreciation10 reduces PBT10 and leaves asset20. If the cash outflow qualifies as investing, CFO is30 higher and CFI30 lower than expensing; total cash is unchanged before tax. Capitalize only when recognition criteria are met. Review development costs, depreciation, impairments, inventory and DTA recoverability."
  },
  {
    "title": "10.9 — Reserves và earnings smoothing|10.9 — Estimates and persistence",
    "text": "Warranty provision đầu10, chi trả6, expense hợp lý8 → cuối12. Expense ghi4 khiến cuối8, PBT cao hơn4, cash payment không đổi. Xem provision roll-forward và historical claim rates. Cookie jar reserves, big bath và income smoothing là tên mô tả mẫu thiên lệch qua các kỳ; không suy gian lận chỉ từ một khoản impairment lớn. Đối chiếu bằng chứng tại ngày ước tính và các thay đổi sau đó.|Opening warranty provision10, payments6 and supportable expense8 imply closing12. Expense4 instead gives closing8 and PBT4 higher, with cash unchanged. Review roll-forwards and historical claim rates. Cookie jar reserves, big bath and income smoothing describe patterns of bias across periods; a large impairment alone does not prove fraud. Evaluate evidence available at the estimate date and subsequent changes."
  },
  {
    "title": "10.10 — Cash flow quality|10.10 — Operating cash quality",
    "text": "CFO90 gồm payable tăng bất thường40; capex60. Reported CFO−capex30; normalized CFO50 và CFO−capex−10 nếu loại ảnh hưởng tạm thời và giả định khác giữ nguyên. Khi thực trả khoản40, CFO kỳ sau có thể giảm; tránh trừ hai lần trong forecast. Kiểm supplier finance, factoring, cash restricted và classification theo kỳ/chuẩn; cash từ vay hay bán tài sản khác dòng tiền vận hành. Không kết luận mọi tăng DPO là sai.|CFO90 includes unusual payable growth40; capex60. Reported CFO less capex30; normalized CFO50 and CFO less capex−10 if the temporary effect is removed, all else equal. Settlement may depress subsequent CFO; avoid double-counting reversal in forecasts. Review supplier finance, factoring, restricted cash and classification under the period's framework. Borrowing or asset-sale cash is not operating cash."
  },
  {
    "title": "10.11 — Accrual diagnostics|10.11 — Accrual diagnostics",
    "text": "Định nghĩa screening đơn giản: total accrual proxy=NI−CFO; cash conversion=CFO/NI nếu NI dương và có ý nghĩa; accrual ratio=(NI−CFO)/average total assets. NI80, CFO50, average assets300: accrual30, ratio10%, conversion62.5%. Đây không phải mọi mô hình accrual: classification, non-operating income, acquisitions và seasonality có thể làm nhiễu. Kiểm tra nhiều kỳ, không dùng tỷ số như chứng cứ độc lập.|Define a simple screen: accrual proxy=NI−CFO; cash conversion=CFO/NI for meaningful positive NI; accrual ratio=(NI−CFO)/average total assets. NI80, CFO50, average assets300 gives accrual30, ratio10%, conversion62.5%. Other accrual models differ. Classification, non-operating income, acquisitions and seasonality can distort this proxy. Examine multiple periods rather than treating it as proof."
  },
  {
    "title": "10.12 — Balance sheet quality|10.12 — Balance-sheet quality",
    "text": "Xem asset existence, recoverability, measurement và nghĩa vụ chưa phản ánh đủ. Ví dụ reported assets200, liabilities120, equity80; giả định receivable overstatement15, chưa xét thuế: adjusted assets185, equity65, liabilities/equity từ1.5 lên1.846. Đây là sensitivity của analyst, không tự sửa báo cáo pháp định. Kiểm allowance, impairment, goodwill, pension deficit, DTA và related-party balances.|Assess asset existence, recoverability, measurement and completeness of obligations. Reported assets200, liabilities120, equity80; hypothetical receivable overstatement15 ignoring tax implies assets185 and equity65; liabilities/equity rises from1.5 to1.846. This is analyst sensitivity, not a restatement. Review allowances, impairment, goodwill, pension deficits, DTA and related parties."
  },
  {
    "title": "10.13 — Quy trình điều tra của analyst|10.13 — Analyst investigation workflow",
    "text": "Hiểu business model và industry; lập common-size và trend nhiều kỳ; chọn peer cùng chuẩn; so CFO/NI, AR/sales, inventory/COGS, margin và accrual. Đọc policy changes, notes, auditor, compensation, insider disclosures và regulatory filings. Lập alternative explanations, tìm bằng chứng xác nhận/phản bác; đánh giá materiality rồi điều chỉnh forecast theo scenario. Không gọi doanh nghiệp gian lận chỉ vì red flag.|Understand the business and industry, build multi-period common-size and trend analysis, select comparable peers and examine cash conversion, receivables, inventory, margins and accruals. Review policy changes, notes, auditors, pay, insider disclosures and filings. Develop alternative explanations and corroborating or contrary evidence; assess materiality and model scenarios. A red flag is not a fraud verdict."
  },
  {
    "title": "10.14 — Case tổng hợp: định giá|10.14 — Integrated valuation case",
    "text": "NI báo cáo100 chứa gain sau thuế15 và charge thật sự một lần5; normalized NI90. Giá cổ phiếu20 và 10 shares → market cap200, reported P/E2, normalized P/E≈2.22. CFO75 chứa temporary working-capital inflow20 → normalized CFO55; capex40 → proxy cash after capex15. Không coi 15 là FCFF nếu chưa xử lý financing cash flow và tax shield. Lập DCF bằng operating drivers, adjusted taxes, reinvestment và reversal nhất quán; tránh trừ cùng khoản hai lần.|Reported NI100 includes after-tax gain15 and genuinely one-time charge5; normalized NI90. Price20 and 10 shares imply market cap200, reported P/E2, normalized P/E≈2.22. CFO75 includes temporary working-capital inflow20; normalized CFO55 less capex40 gives a15 cash proxy. Do not label this FCFF without financing and tax-shield adjustments. Forecast operating drivers, taxes, reinvestment and reversals consistently; avoid double counting."
  },
  {
    "title": "10.15 — Mở rộng Level II: Beneish M-Score|10.15 — Level II extension: Beneish M-Score",
    "text": "Mô hình 8 biến là screening thống kê, không thuộc 8 LOS Level I một cách riêng biệt. DSRI, GMI, AQI, SGI, DEPI, SGAI, LVGI so sánh hai kỳ; TATA đo accrual trên assets theo định nghĩa mô hình. Điểm cao hơn thường đáng kiểm tra thêm, ngưỡng tùy calibration và chi phí false positive/negative; −2.22 và −1.78 là hai ngưỡng thường gặp. Không thay TATA bằng ratio average assets của mục 10.11; đọc paper và nhất quán phiên bản. Không áp dụng cơ học cho ngân hàng hoặc dữ liệu thiếu.|The eight-variable statistical screen is an extension, not a standalone Level I outcome. DSRI, GMI, AQI, SGI, DEPI, SGAI and LVGI compare two periods; TATA scales accruals by assets as specified by the model. Higher scores generally warrant scrutiny; thresholds depend on calibration and error costs, with −2.22 and −1.78 commonly encountered. Do not substitute the average-asset ratio from 10.11 for model TATA. Check the paper, model version, sector and missing data."
  }
]);
  reportingQuality.practice=[...(reportingQuality.practice||[]),...[
  {
    "id": "q2027-fsa10-01",
    "los": 1,
    "question": "Báo cáo trung thực về lỗ kéo dài cho thấy?|Faithful reporting of persistent losses indicates?",
    "options": [
      "Reporting tốt, results yếu|Good reporting, weak results",
      "Cả hai tốt|Both high",
      "Cả hai sai|Both invalid"
    ],
    "correct": 0,
    "explanation": "Hai chiều riêng biệt.|Separate dimensions."
  },
  {
    "id": "q2027-fsa10-02",
    "los": 1,
    "question": "NI cao từ bán tài sản một lần phản ánh?|High NI from a one-time asset sale suggests?",
    "options": [
      "Lợi nhuận chắc chắn bền|Certainly durable earnings",
      "Cần kiểm tính lặp lại|Assess recurrence",
      "Fraud chắc chắn|Certain fraud"
    ],
    "correct": 1,
    "explanation": "Không đồng nhất profit với persistence.|Profit is not persistence."
  },
  {
    "id": "q2027-fsa10-03",
    "los": 1,
    "question": "CFO tăng do trả supplier chậm cần xét?|CFO rises from delayed supplier payments; assess?",
    "options": [
      "EPS duy nhất|Only EPS",
      "Giá cổ phiếu duy nhất|Only stock price",
      "Timing và reversal|Timing and reversal"
    ],
    "correct": 2,
    "explanation": "Dòng tiền có thể không lặp lại.|Cash may not recur."
  },
  {
    "id": "q2027-fsa10-04",
    "los": 1,
    "question": "Tài sản khó thu hồi thuộc chiều nào?|Unrecoverable assets relate to which dimension?",
    "options": [
      "Balance sheet quality|Balance sheet quality",
      "Stock volatility|Stock volatility",
      "Trading volume|Trading volume"
    ],
    "correct": 0,
    "explanation": "Xét khả năng thu hồi.|Assess recoverability."
  },
  {
    "id": "q2027-fsa10-05",
    "los": 2,
    "question": "Báo cáo tuân thủ nhưng thiên lệch khác gì số liệu bịa?|Biased compliant report versus fabrication?",
    "options": [
      "Giống nhau|Identical",
      "Khác mức độ và bản chất|Different severity and nature",
      "Luôn bịa|Always fabricated"
    ],
    "correct": 1,
    "explanation": "Spectrum không đồng nhất các mức.|The spectrum distinguishes levels."
  },
  {
    "id": "q2027-fsa10-06",
    "los": 2,
    "question": "Estimate thay đổi vì dữ liệu mới chứng minh fraud?|Estimate revised on new evidence proves fraud?",
    "options": [
      "Có|Yes",
      "Nếu EPS giảm|If EPS falls",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Cần phân biệt error, bias, intent.|Distinguish error, bias and intent."
  },
  {
    "id": "q2027-fsa10-07",
    "los": 2,
    "question": "Mức chất lượng cao nhất nhấn mạnh?|Highest reporting quality emphasizes?",
    "options": [
      "Thông tin trung lập, hữu ích|Neutral useful information",
      "EPS tăng mọi năm|EPS grows every year",
      "Không bao giờ lỗ|Never a loss"
    ],
    "correct": 0,
    "explanation": "Chất lượng không phụ thuộc chỉ vào lợi nhuận.|Quality is not just profit."
  },
  {
    "id": "q2027-fsa10-08",
    "los": 2,
    "question": "Sai lệch trọng yếu có thể được đánh giá chỉ bằng ROE?|Can material misstatement be evaluated by ROE alone?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Chỉ với ROE dương|Only if positive"
    ],
    "correct": 1,
    "explanation": "Cần evidence và framework.|Need evidence and framework."
  },
  {
    "id": "q2027-fsa10-09",
    "los": 3,
    "question": "Máy100, residual0, life5→10, straight-line. PBT tăng?|Machine100, residual0, life5→10, straight-line. PBT rise?",
    "options": [
      "5|5",
      "20|20",
      "10|10"
    ],
    "correct": 2,
    "explanation": "20−10=10.|20−10=10."
  },
  {
    "id": "q2027-fsa10-10",
    "los": 3,
    "question": "Useful life dài có bằng chứng kỹ thuật là fraud?|Longer supported useful life is fraud?",
    "options": [
      "Không tự động|Not automatically",
      "Luôn|Always",
      "Chỉ khi profit tăng|Only if profit rises"
    ],
    "correct": 0,
    "explanation": "Xét cơ sở ước tính.|Evaluate estimate basis."
  },
  {
    "id": "q2027-fsa10-11",
    "los": 3,
    "question": "Expense cao hơn hiện tại, khác giữ nguyên, thường?|Higher current expense, all else equal, generally?",
    "options": [
      "Aggressive|Aggressive",
      "Conservative direction|Conservative direction",
      "Không ảnh hưởng PBT|No PBT effect"
    ],
    "correct": 1,
    "explanation": "Expense tăng làm PBT giảm.|Higher expense reduces PBT."
  },
  {
    "id": "q2027-fsa10-12",
    "los": 3,
    "question": "Thận trọng có cho cố ý ghi thấp tài sản?|Does prudence permit deliberate understatement?",
    "options": [
      "Có|Yes",
      "Khi có bonus|With a bonus",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Neutrality vẫn quan trọng.|Neutrality remains important."
  },
  {
    "id": "q2027-fsa10-13",
    "los": 4,
    "question": "Bonus gắn EPS tạo yếu tố nào?|EPS-linked bonus creates which factor?",
    "options": [
      "Incentive|Incentive",
      "Audit opinion|Audit opinion",
      "Tax base|Tax base"
    ],
    "correct": 0,
    "explanation": "Động cơ không chứng minh fraud.|Incentive is not proof."
  },
  {
    "id": "q2027-fsa10-14",
    "los": 4,
    "question": "Control yếu tạo?|Weak controls create?",
    "options": [
      "Tax credit|Tax credit",
      "Opportunity|Opportunity",
      "Liquidity guarantee|Liquidity guarantee"
    ],
    "correct": 1,
    "explanation": "Cơ hội sai lệch tăng.|Opportunity increases."
  },
  {
    "id": "q2027-fsa10-15",
    "los": 4,
    "question": "Fraud triangle chứng minh hành vi phạm tội?|Does the fraud triangle prove wrongdoing?",
    "options": [
      "Có|Yes",
      "Chỉ với công ty lỗ|Only loss-makers",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Chỉ là khung đánh giá rủi ro.|Risk framework only."
  },
  {
    "id": "q2027-fsa10-16",
    "los": 4,
    "question": "Covenant gần vi phạm cần xem?|Near covenant breach; examine?",
    "options": [
      "Debt agreement và headroom|Debt agreement and headroom",
      "Logo|Logo",
      "Số lượt xem website|Website visits"
    ],
    "correct": 0,
    "explanation": "Kiểm áp lực hợp đồng.|Assess contractual pressure."
  },
  {
    "id": "q2027-fsa10-17",
    "los": 5,
    "question": "External audit cung cấp?|External audit provides?",
    "options": [
      "Absolute assurance|Absolute assurance",
      "Reasonable assurance|Reasonable assurance",
      "Bảo đảm lợi nhuận|Profit guarantee"
    ],
    "correct": 1,
    "explanation": "Audit có giới hạn.|Audit has limitations."
  },
  {
    "id": "q2027-fsa10-18",
    "los": 5,
    "question": "Collusion ảnh hưởng?|Collusion affects?",
    "options": [
      "Không ảnh hưởng|No effect",
      "Tăng bảo đảm tuyệt đối|Raises absolute assurance",
      "Khả năng phát hiện sai sót|Detection capability"
    ],
    "correct": 2,
    "explanation": "Có thể làm controls thất bại.|Can defeat controls."
  },
  {
    "id": "q2027-fsa10-19",
    "los": 5,
    "question": "Audit committee chủ yếu?|Audit committee mainly?",
    "options": [
      "Giám sát reporting và audit|Oversees reporting and audit",
      "Bảo đảm giá cổ phiếu|Guarantees share price",
      "Đặt tax rate|Sets tax rate"
    ],
    "correct": 0,
    "explanation": "Cơ chế governance.|Governance mechanism."
  },
  {
    "id": "q2027-fsa10-20",
    "los": 5,
    "question": "Clean opinion có bảo đảm không fraud?|Does clean opinion guarantee no fraud?",
    "options": [
      "Có|Yes",
      "Không|No",
      "Nếu NI dương|If NI positive"
    ],
    "correct": 1,
    "explanation": "Reasonable không absolute.|Reasonable is not absolute."
  },
  {
    "id": "q2027-fsa10-21",
    "los": 6,
    "question": "NI80, charge20 và gain10 thật sự một lần, sau thuế. Normalized NI?|NI80, genuine one-time after-tax charge20 and gain10. Normalized NI?",
    "options": [
      "100|100",
      "70|70",
      "90|90"
    ],
    "correct": 2,
    "explanation": "80+20−10=90.|80+20−10=90."
  },
  {
    "id": "q2027-fsa10-22",
    "los": 6,
    "question": "Chỉ loại charge và giữ gain là?|Remove charges but retain gains?",
    "options": [
      "Điều chỉnh bất đối xứng|Asymmetric adjustment",
      "Bắt buộc|Mandatory",
      "CFO reconciliation|CFO reconciliation"
    ],
    "correct": 0,
    "explanation": "Cần đối xứng.|Apply symmetry."
  },
  {
    "id": "q2027-fsa10-23",
    "los": 6,
    "question": "Recurring expense bị loại khỏi adjusted earnings?|Recurring expense excluded from adjusted earnings?",
    "options": [
      "Luôn tốt|Always useful",
      "Cần thận trọng|Requires skepticism",
      "Không cần định nghĩa|No definition needed"
    ],
    "correct": 1,
    "explanation": "Có thể làm méo performance.|May distort performance."
  },
  {
    "id": "q2027-fsa10-24",
    "los": 6,
    "question": "SEC registrant công bố non-GAAP cần kiểm?|SEC registrant reports non-GAAP; check?",
    "options": [
      "Chỉ ticker|Ticker only",
      "Chỉ EPS|EPS only",
      "GAAP comparator và reconciliation|GAAP comparator and reconciliation"
    ],
    "correct": 2,
    "explanation": "Đọc yêu cầu áp dụng.|Review applicable rules."
  },
  {
    "id": "q2027-fsa10-25",
    "los": 7,
    "question": "Chi30, đủ capitalized life3, full-year dep10; PBT so với expense ngay?|Spend30, qualifying capitalization life3, full-year dep10; PBT vs immediate expense?",
    "options": [
      "Cao hơn20|Higher by20",
      "Thấp hơn20|Lower by20",
      "Không đổi|Unchanged"
    ],
    "correct": 0,
    "explanation": "30−10=20.|30−10=20."
  },
  {
    "id": "q2027-fsa10-26",
    "los": 7,
    "question": "Warranty đầu10, chi6, expense8. Cuối?|Warranty opening10, paid6, expense8. Closing?",
    "options": [
      "8|8",
      "12|12",
      "24|24"
    ],
    "correct": 1,
    "explanation": "10−6+8=12.|10−6+8=12."
  },
  {
    "id": "q2027-fsa10-27",
    "los": 7,
    "question": "CFO90 gồm temporary payable40. Normalized CFO?|CFO90 includes temporary payables40. Normalized CFO?",
    "options": [
      "130|130",
      "90|90",
      "50|50"
    ],
    "correct": 2,
    "explanation": "90−40=50.|90−40=50."
  },
  {
    "id": "q2027-fsa10-28",
    "los": 7,
    "question": "Capitalization thay vì expense (bỏ qua tax) đổi total cash chi30?|Capitalization vs expense ignoring tax changes total cash spent30?",
    "options": [
      "Không|No",
      "Tăng20|Increases20",
      "Giảm30|Decreases30"
    ],
    "correct": 0,
    "explanation": "Classification có thể đổi, total cash không đổi.|Classification may differ, total cash does not."
  },
  {
    "id": "q2027-fsa10-29",
    "los": 8,
    "question": "NI80, CFO50, average assets300. Accrual ratio theo bài?|NI80, CFO50, avg assets300. Lesson accrual ratio?",
    "options": [
      "62.5%|62.5%",
      "10%|10%",
      "26.7%|26.7%"
    ],
    "correct": 1,
    "explanation": "(80−50)/300=10%.|(80−50)/300=10%."
  },
  {
    "id": "q2027-fsa10-30",
    "los": 8,
    "question": "NI80 CFO50. Cash conversion?|NI80 CFO50. Cash conversion?",
    "options": [
      "160%|160%",
      "37.5%|37.5%",
      "62.5%|62.5%"
    ],
    "correct": 2,
    "explanation": "50/80=62.5%.|50/80=62.5%."
  },
  {
    "id": "q2027-fsa10-31",
    "los": 8,
    "question": "Sales100→120, AR20→36. Kết luận thích hợp?|Sales100→120, AR20→36. Appropriate conclusion?",
    "options": [
      "Kiểm aging và collections|Inspect aging and collections",
      "Fraud chắc chắn|Certain fraud",
      "Bỏ qua|Ignore"
    ],
    "correct": 0,
    "explanation": "Red flag cần bằng chứng.|Red flag needs corroboration."
  },
  {
    "id": "q2027-fsa10-32",
    "los": 8,
    "question": "Beneish score vượt threshold chứng minh fraud?|Beneish score exceeds threshold; proves fraud?",
    "options": [
      "Có|Yes",
      "Không, screening|No, screening",
      "Chỉ khi CFO dương|Only if CFO positive"
    ],
    "correct": 1,
    "explanation": "Có false positives và negatives.|False positives and negatives exist."
  }
]];
  reportingQuality.refs=[...new Set([...(reportingQuality.refs||[]),"fsaReportingQuality","fsaSECNonGAAP","fsaBeneish"])];
  // Batch 21: financial analysis techniques.
  sources.fsaAnalysisTechniques=["CFA Institute · Financial analysis techniques","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques"];
  const analysisTechniques=chapters.fsa['forecast'];
  analysisTechniques.sections.push(...[
  {
    "title": "11.1 — Mục tiêu và quy trình|11.1 — Purpose and workflow",
    "text": "Analyst đặt câu hỏi trước khi tính: equity investor quan tâm growth/ROE/FCF, creditor quan tâm liquidity/coverage/maturity. Chuẩn hóa đơn vị, thời kỳ, currency, consolidation và accounting choices; thu thập notes, segment, peer data; tính toán, giải thích driver, dự báo và kiểm lại. Ratio là dấu hiệu, không tự xác định nguyên nhân. So theo thời gian (time-series), peers cùng kỳ (cross-sectional) và benchmark mục tiêu; peer median không phải optimum.|Start with a question: equity investors focus on growth, ROE and FCF; creditors on liquidity, coverage and maturities. Align units, periods, currency, consolidation and accounting policies; collect notes, segment and peer data; calculate, explain, forecast and revisit. A ratio signals an outcome, not its cause. Compare time series, comparable peers and targets; peer median is not an optimum."
  },
  {
    "title": "11.2 — Common-size, trend, regression|11.2 — Common-size, trends and regression",
    "text": "Vertical common-size: income statement thường chia revenue, balance sheet chia total assets cùng kỳ. Horizontal index=X_t/X_base×100; nếu base dương, growth từ base=index−100%. Sales100→120→150 có index100,120,150 nhưng growth năm cuối25%. COGS60→78, gross margin40%→35% dù gross profit tăng40→42. Graph hỗ trợ nhận diện xu hướng; regression có thể ước tính cost relationship, nhưng correlation không chứng minh causality, structural break làm forecast kém. Base zero hoặc âm cần tránh diễn giải tỷ lệ thông thường.|Vertical common-size usually divides income statement items by sales and balance sheet items by same-period assets. Horizontal index=X_t/X_base×100; for a positive base, growth since base is index−100%. Sales100→120→150 gives indices100,120,150 but final-year growth25%. COGS60→78 changes gross margin40%→35% even as gross profit rises40→42. Graphs reveal trends; regression can estimate cost relationships but correlation is not causation and structural breaks impair forecasts. Zero or negative bases require caution."
  },
  {
    "title": "11.3 — Quy ước mẫu số|11.3 — Denominator conventions",
    "text": "Flow/stock ratios dùng average balance cùng kỳ, đơn giản (opening+closing)/2; nếu seasonality/acquisition lớn, dùng monthly weighted average nếu có. Stock/stock liquidity và debt ratios thường tại cùng ngày. Dùng DaysInPeriod 365 hoặc 366 hoặc số ngày kỳ thực tế; annualize flows chỉ khi nêu giả định. Net income và equity phải cùng claim; preferred và NCI cần xử lý tương ứng. Debt là interest-bearing debt theo định nghĩa, không phải toàn bộ liabilities; nêu lease treatment. Không chia0; negative equity/WC có thể khiến tỷ số không có ý nghĩa kinh tế thông thường.|For flow/stock ratios use matched-period average balances, simply (opening+closing)/2 or time-weighted monthly data for material seasonality/acquisitions. Stock/stock liquidity and debt ratios generally share a date. Use actual days in period; annualize only with explicit assumptions. Match net income and equity claims, including preferred and NCI. Define interest-bearing debt and lease treatment; debt is not all liabilities. Zero denominators are undefined; negative equity or WC can undermine ordinary interpretations."
  },
  {
    "title": "11.4 — Activity: inventory, receivables, payables|11.4 — Inventory, receivables and payables",
    "text": "Inventory turnover=COGS/average inventory; DIO=days/turnover. Receivables turnover=revenue/average trade AR (credit sales nếu biết và dùng nhất quán); DSO=days/turnover. Payables turnover=purchases/average trade AP; DPO=days/turnover. Merchandising purchases≈COGS+ending inventory−beginning inventory nếu không có write-down, FX, acquisition hoặc adjustment khác; COGS proxy khi thiếu purchases. Case365 ngày: revenue730, COGS365, purchases400, avg AR73, inv50, AP40 → DSO36.5, DIO50, DPO36.5; turnover10,7.3,10 tương ứng. Tăng DPO có thể do bargaining hoặc stress.|Inventory turnover=COGS/average inventory; DIO=days/turnover. Receivables turnover=revenue/average trade AR (credit sales if known and used consistently); DSO=days/turnover. Payables turnover=purchases/average trade AP; DPO=days/turnover. Merchandising purchases≈COGS+closing inventory−opening inventory absent write-downs, FX, acquisitions or other changes; disclose COGS proxy if purchases unavailable. With365 days, revenue730, COGS365, purchases400, avg AR73, inv50 and AP40: DSO36.5, DIO50, DPO36.5; turnover10,7.3,10 respectively. Rising DPO can reflect bargaining power or stress."
  },
  {
    "title": "11.5 — Activity: vốn lưu động và tài sản|11.5 — Working capital and asset efficiency",
    "text": "Working capital turnover=revenue/average accounting WC (CA−CL) theo convention bài này; operating WC khác và phải ghi rõ nếu dùng. Fixed asset turnover=revenue/average net fixed assets; total asset turnover=revenue/average total assets. Sales600, avg WC60, avg net fixed assets200, avg assets400 →10×,3×,1.5×. Negative WC của retailer có thể do bán tiền mặt và supplier credit; không gọi turnover âm là efficiency thấp một cách máy móc. Asset-light outsourcing hoặc PPE già làm turnover tăng không nhất thiết do năng suất tăng.|Working capital turnover=revenue/average accounting WC (CA−CL) here; explicitly label operating WC alternatives. Fixed asset turnover=revenue/average net fixed assets; total asset turnover=revenue/average assets. Sales600, avg WC60, net fixed assets200, assets400 give10×,3×,1.5×. Negative retailer WC may reflect cash sales and supplier credit; negative turnover does not mechanically imply inefficiency. Asset-light outsourcing or aged PPE can raise turnover without productivity gains."
  },
  {
    "title": "11.6 — Liquidity ratios|11.6 — Short-term liquidity",
    "text": "Current ratio=CA/CL; quick ratio=(cash+short-term marketable securities+trade receivables)/CL; cash ratio=(cash+short-term marketable securities)/CL; không tính restricted cash không sẵn dùng. Defensive interval ratio=quick assets/daily cash expenditures, daily=annual cash operating expenditures/days, loại noncash charges và ghi convention. CA180 gồm cash30, securities10, AR50, inv80, prepaid10; CL100; annual cash expenses365 → current1.8, quick0.9, cash0.4, defensive90 ngày. CA có thể cao do hàng tồn ứ đọng.|Current=CA/CL; quick=(cash+short-term marketable securities+trade receivables)/CL; cash=(cash+short-term marketable securities)/CL; exclude unavailable restricted cash. Defensive interval=quick assets/daily cash expenditures, daily=annual cash operating expenditures/days; exclude noncash charges and state convention. CA180 includes cash30, securities10, AR50, inventory80, prepaid10; CL100; annual cash expenses365 gives current1.8, quick0.9, cash0.4, defensive90 days. High CA may reflect obsolete inventory."
  },
  {
    "title": "11.7 — Cash conversion cycle|11.7 — Cash conversion cycle",
    "text": "CCC=DIO+DSO−DPO. Case11.4: 50+36.5−36.5=50 ngày. DSO giảm10 ngày với sales730/năm → receivable steady-state giảm khoảng20, cash release20 giả định sales đều, các yếu tố khác giữ nguyên. DIO giảm5 ngày tại COGS365 → inv giảm5; DPO tăng5 tại purchases400 → AP tăng khoảng5.48. Negative CCC không phải lỗi, có thể thu trước khi trả supplier; xem seasonality và overdue obligations. CCC là duration không phải amount.|CCC=DIO+DSO−DPO. Case11.4: 50+36.5−36.5=50 days. Cutting DSO by10 days on annual sales730 releases roughly20 of receivables at steady state, assuming uniform sales and all else equal. Cutting DIO5 at COGS365 releases5; increasing DPO5 at purchases400 increases AP by about5.48. Negative CCC can mean cash arrives before supplier payment; inspect seasonality and overdue obligations. CCC measures time, not cash amount."
  },
  {
    "title": "11.8 — Solvency: leverage|11.8 — Debt structure",
    "text": "Debt/assets=D/A; debt/capital=D/(D+E); debt/equity=D/E; financial leverage=average assets/average equity (khác D/E). Assets500, liabilities320 gồm debt200, equity180; debt/assets40%, debt/capital52.63%, D/E1.111×; liabilities/equity1.778× không phải D/E. Nếu average assets500 và equity180, leverage2.778×. Net debt thường gross debt trừ cash đủ điều kiện; không tự trừ restricted cash. Debt maturity, collateral, covenants và lease liabilities quan trọng hơn một snapshot.|Debt/assets=D/A; debt/capital=D/(D+E); debt/equity=D/E; financial leverage=average assets/average equity, not D/E. Assets500, liabilities320 including debt200, equity180 gives40%,52.63%,1.111×; liabilities/equity1.778× is different. Average assets500/equity180 gives leverage2.778×. Net debt commonly deducts eligible cash, not unavailable restricted cash. Maturity, collateral, covenants and lease liabilities matter beyond a snapshot."
  },
  {
    "title": "11.9 — Solvency: coverage|11.9 — Interest and fixed-charge coverage",
    "text": "Interest coverage=EBIT/interest expense theo accrual convention; EBIT60, interest12 →5×. EBITDA/interest là biến thể không trừ D&A; không chứng minh cash available. Fixed charge coverage truyền thống=(EBIT+lease payments already deducted in EBIT)/(interest expense+same lease payments); EBIT60, interest12, operating rent8 đã expense →68/20=3.4×. Với lease accounting hiện đại phải tránh double count depreciation, lease interest/principal và rent; dùng definition covenant. EBIT âm: coverage âm không có nghĩa có khả năng trả lãi âm; kiểm cash, maturity, refinancing. DSCR có nhiều định nghĩa, ghi debt service gồm gì.|Interest coverage=EBIT/interest expense under the accrual convention; EBIT60/interest12=5×. EBITDA/interest omits D&A and is not cash availability. Traditional fixed-charge coverage=(EBIT+lease payments already deducted in EBIT)/(interest expense+same lease payments); EBIT60, interest12, expensed rent8 gives68/20=3.4×. Under modern lease accounting avoid double counting depreciation, lease interest/principal and rent; use covenant definitions. Negative EBIT signals weakness rather than literal negative payment capacity; inspect cash and maturities. DSCR has multiple definitions; specify debt service."
  },
  {
    "title": "11.10 — Profit margins|11.10 — Profit margins",
    "text": "Gross margin=(sales−COGS)/sales; operating margin=operating income/sales; pretax margin=PBT/sales; net margin=NI/sales. Sales600, COGS360, operating expense150, interest20, tax14 → gross240 (40%), EBIT90 (15%), PBT70 (11.67%), NI56 (9.33%), effective tax20%. EBIT dùng operating income trong case không có nonoperating items; thực tế reconciliation có thể cần. Tách price/mix, unit cost, fixed costs, interest, tax; margin tăng do sale of asset không đồng nghĩa operating efficiency.|Gross margin=(sales−COGS)/sales; operating margin=operating income/sales; pretax=PBT/sales; net=NI/sales. Sales600, COGS360, operating costs150, interest20, tax14 gives gross240 (40%), EBIT90 (15%), PBT70 (11.67%), NI56 (9.33%), effective tax20%. EBIT equals operating income in this case with no nonoperating items; reconcile in practice. Separate price/mix, unit costs, fixed costs, interest and tax; a disposal gain is not operating efficiency."
  },
  {
    "title": "11.11 — Returns on investment|11.11 — Returns on investment",
    "text": "Operating ROA=operating income/average total assets; ROA=NI/average total assets; return on total capital=EBIT/average (interest-bearing debt+equity); ROE=NI/average total equity; return on common equity=(NI attributable to parent−preferred dividends)/average parent common equity. Case EBIT90 NI56, avg assets400, debt150, equity160, không NCI/preferred → operating ROA22.5%, ROA14%, return total capital90/310=29.03%, ROE35%. ROIC thường NOPAT/average invested capital (khác pre-tax return on total capital); reconcile excess cash và nonoperating items.|Operating ROA=operating income/average assets; ROA=NI/average assets; return on total capital=EBIT/average (interest-bearing debt+equity); ROE=NI/average total equity; return on common equity=(NI attributable to parent−preferred dividends)/average parent common equity. EBIT90, NI56, avg assets400, debt150, equity160, no NCI/preferred:22.5%,14%,29.03%,35%. ROIC often uses NOPAT/average invested capital, unlike pretax return on total capital; reconcile excess cash and nonoperating items."
  },
  {
    "title": "11.12 — Ratio relationships|11.12 — Integrated ratio relationships",
    "text": "ROA=net margin×asset turnover (matched definitions). 9.333%×1.5=14%. Retailer margin3% và turnover4 → ROA12%; luxury margin15% turnover0.8 →12%; khác business model. Company A ROE35% so B20% chưa nói A tốt hơn nếu leverage cao. Quick ratio yếu + DSO tăng + falling interest coverage là cluster cần kiểm. CFO/NI, cash ratio và maturity ladder bổ sung earnings ratios. Không xếp hạng chỉ bằng ROE hay current ratio.|ROA=net margin×asset turnover using matched definitions. 9.333%×1.5=14%. Retailer margin3% and turnover4 gives ROA12%; luxury margin15% and turnover0.8 also12% despite different models. A's35% ROE versus B's20% is inconclusive without leverage and risk. Weak quick ratio, rising DSO and falling coverage form a cluster to investigate. Cash conversion and maturity ladders complement earnings ratios. Do not rank firms by ROE or current ratio alone."
  },
  {
    "title": "11.13 — DuPont 3 thành phần|11.13 — Three-factor DuPont",
    "text": "ROE=(NI/revenue)×(revenue/avg assets)×(avg assets/avg equity). Case56/600×600/400×400/160=35%. Nếu margin giảm từ10% xuống8%, turnover1.5 không đổi, leverage tăng từ2 lên2.5 → ROE đều30%; risk profile thay đổi. Giữ cùng period/claim và dùng average balances. Negative equity hoặc near-zero làm ROE khó diễn giải.|ROE=(NI/revenue)×(revenue/avg assets)×(avg assets/avg equity). Case56/600×600/400×400/160=35%. Margin falls from10% to8%, turnover stays1.5 and leverage rises2→2.5: ROE remains30% despite different risk. Use consistent periods, claims and average balances. Negative or near-zero equity impairs interpretation."
  },
  {
    "title": "11.14 — DuPont 5 thành phần|11.14 — Five-factor DuPont",
    "text": "ROE=(NI/PBT)×(PBT/EBIT)×(EBIT/revenue)×(revenue/avg assets)×(avg assets/avg equity). Tax burden=56/70=0.8; interest burden=70/90≈0.7778; operating margin0.15; turnover1.5; leverage2.5 →35%. Tax burden không phải tax rate; interest burden có thể >1 khi nonoperating gains. EBIT hoặc PBT0 khiến decomposition không xác định dù ROE có thể xác định. One-at-a-time sensitivity: interest burden0.8→0.6, các yếu tố0.75,0.2,1.5,2 giữ nguyên → ROE36%→27%, giảm9 percentage points; không cộng các thay đổi riêng lẻ khi factors tương tác.|ROE=(NI/PBT)×(PBT/EBIT)×(EBIT/revenue)×(revenue/avg assets)×(avg assets/avg equity). Tax burden56/70=.8; interest burden70/90≈.7778; operating margin.15; turnover1.5; leverage2.5 yields35%. Tax burden is not the tax rate; interest burden can exceed1 with nonoperating gains. Zero EBIT or PBT breaks the decomposition even if ROE exists. One-factor sensitivity: interest burden.8→.6 holding .75 tax burden,.2 margin,1.5 turnover,2 leverage gives36%→27%, down9 percentage points; interactions complicate additive attribution."
  },
  {
    "title": "11.15 — Industry metrics: financials|11.15 — Financial sector metrics",
    "text": "Bank net interest margin=(interest income−interest expense)/average earning assets; NII30, avg earning assets600 →5%. NPL ratio=nonperforming loans/gross loans theo definitions regulator; NPL20/500=4%. CET1 ratio=CET1 capital/risk-weighted assets, 60/500=12%; không so regulatory thresholds giữa jurisdictions tùy tiện. Insurer loss ratio và expense ratio có denominator khác theo báo cáo; combined ratio=loss ratio+expense ratio theo consistent disclosed convention. 65%+30%=95% thường underwriting profit trước investment income; không đồng nghĩa total profitability.|Bank NIM=(interest income−interest expense)/average earning assets; NII30/600=5%. NPL ratio=nonperforming loans/gross loans under regulatory definitions;20/500=4%. CET1 ratio=CET1 capital/risk-weighted assets;60/500=12%; thresholds vary by jurisdiction. Insurer loss and expense ratios may use differing disclosed denominators; combined ratio sums them consistently. 65%+30%=95% generally indicates underwriting profit before investment income, not total profitability."
  },
  {
    "title": "11.16 — Industry metrics: nonfinancials|11.16 — Nonfinancial sector metrics",
    "text": "Retail same-store sales growth so cửa hàng đủ điều kiện cùng kỳ (120/100−1=20%); openings không cùng sample. Hotel occupancy=rooms sold/available room nights; ADR=room revenue/rooms sold; RevPAR=room revenue/available room nights=ADR×occupancy. 80 room nights sold/100 available, ADR125 → RevPAR100. Airline passenger load factor=RPK/ASK (revenue passenger kilometers/available seat kilometers), 800/1000=80%; không đo yield. Telecom ARPU=revenue/average users/period theo disclosed scope; SaaS NRR=(opening recurring revenue−churn−contraction+expansion)/opening recurring revenue, exclude new customers. Chọn metrics theo business model, không dùng universal targets.|Retail same-store growth compares eligible stores over matched periods (120/100−1=20%); new openings are excluded by definition. Hotel occupancy=rooms sold/available room nights; ADR=room revenue/rooms sold; RevPAR=room revenue/available nights=ADR×occupancy. 80 sold/100 available, ADR125 gives RevPAR100. Airline load factor=RPK/ASK (revenue passenger kilometers/available seat kilometers);800/1000=80%, not yield. Telecom ARPU=period revenue/average users for stated scope; SaaS NRR=(opening recurring revenue−churn−contraction+expansion)/opening recurring revenue, excluding new customers. Match metrics to the business."
  },
  {
    "title": "11.17 — Forecast drivers|11.17 — Forecast drivers",
    "text": "Sales600→660, gross margin40%, operating expense ratio25%, interest20, tax20% → gross264, operating expenses165, EBIT99, PBT79, NI63.2. Forecast DSO40, DIO50, DPO35 với 365 ngày và purchases≈COGS396 → target AR72.33, inventory54.25, AP37.97; operating NWC88.60. Đây là steady-state target balances từ days, không tự bằng closing balances nếu dùng average convention; nếu opening AR70 và target average72.33 thì closing≈74.66. Forecast balance sheet phải đóng, model debt/interest feedback, cash và CapEx.|Sales600→660, gross margin40%, operating expense ratio25%, interest20, tax20% gives gross264, expenses165, EBIT99, PBT79, NI63.2. DSO40, DIO50, DPO35 with365 days and purchases≈COGS396 implies target AR72.33, inventory54.25, AP37.97, operating NWC88.60. These are steady-state target balances, not automatically closing balances under an average convention; opening AR70 and target average72.33 implies closing≈74.66. Reconcile balance sheet, debt/interest feedback, cash and CapEx."
  },
  {
    "title": "11.18 — Sensitivity, scenario, simulation|11.18 — Forecast uncertainty",
    "text": "Sensitivity đổi một input giữ các input khác; sales660, EBIT margin15%, interest20, tax20% → NI63.2; margin giảm2 percentage points còn13% → EBIT85.8, NI52.64. Scenario thay nhiều drivers nhất quán: downside sales600, margin12%, interest25, tax20% → NI37.6. Monte Carlo lấy mẫu joint distributions, correlation và constraints, báo percentile/range chứ không xem xác suất model là thực tế chắc chắn. Regression cost=a+b×sales cần validation ngoài mẫu. Liên kết valuation với FCFF/FCFE và terminal reinvestment, không chỉ nhân P/E bất biến.|Sensitivity changes one input: sales660, EBIT margin15%, interest20, tax20% gives NI63.2; margin drops2 percentage points to13% gives EBIT85.8 and NI52.64. Scenarios change several coherent drivers: downside sales600, margin12%, interest25, tax20% gives NI37.6. Monte Carlo samples joint distributions, correlations and constraints; report percentiles and model uncertainty. Cost regression=a+b×sales needs out-of-sample validation. Connect valuation to FCFF/FCFE and terminal reinvestment, not just a constant P/E."
  }
]);
  analysisTechniques.practice=[...(analysisTechniques.practice||[]),...[
  {
    "id": "q2027-fsa11-01",
    "los": 1,
    "question": "Sales100→120→150, năm cuối tăng?|Sales100→120→150, final-year growth?",
    "options": [
      "25%|25%",
      "50%|50%",
      "30%|30%"
    ],
    "correct": 0,
    "explanation": "150/120−1=25%.|150/120−1=25%."
  },
  {
    "id": "q2027-fsa11-02",
    "los": 1,
    "question": "COGS78, sales120. Gross margin?|COGS78, sales120. Gross margin?",
    "options": [
      "40%|40%",
      "35%|35%",
      "65%|65%"
    ],
    "correct": 1,
    "explanation": "(120−78)/120=35%.|(120−78)/120=35%."
  },
  {
    "id": "q2027-fsa11-03",
    "los": 1,
    "question": "Vertical common-size BS dùng?|Vertical common-size balance sheet base?",
    "options": [
      "Revenue|Revenue",
      "Equity|Equity",
      "Total assets|Total assets"
    ],
    "correct": 2,
    "explanation": "Dùng total assets cùng kỳ.|Use same-period total assets."
  },
  {
    "id": "q2027-fsa11-04",
    "los": 1,
    "question": "Base year=0. Horizontal index?|Base year=0. Horizontal index?",
    "options": [
      "Không xác định|Undefined",
      "100|100",
      "0|0"
    ],
    "correct": 0,
    "explanation": "Không chia0.|Cannot divide by zero."
  },
  {
    "id": "q2027-fsa11-05",
    "los": 1,
    "question": "So margin peers cùng kỳ là?|Compare peer margins in same period?",
    "options": [
      "Time series|Time series",
      "Cross-sectional|Cross-sectional",
      "Simulation|Simulation"
    ],
    "correct": 1,
    "explanation": "So chéo doanh nghiệp.|Compare companies cross-sectionally."
  },
  {
    "id": "q2027-fsa11-06",
    "los": 1,
    "question": "Regression correlation chứng minh causality?|Does regression correlation prove causation?",
    "options": [
      "Có|Yes",
      "Nếu R² cao|If R² high",
      "Không|No"
    ],
    "correct": 2,
    "explanation": "Cần kiểm causal mechanism.|Need causal evidence."
  },
  {
    "id": "q2027-fsa11-07",
    "los": 2,
    "question": "COGS365, avg inventory50. Turnover?|COGS365, avg inventory50. Turnover?",
    "options": [
      "7.3×|7.3×",
      "5×|5×",
      "10×|10×"
    ],
    "correct": 0,
    "explanation": "365/50=7.3.|365/50=7.3."
  },
  {
    "id": "q2027-fsa11-08",
    "los": 2,
    "question": "Revenue730, avg AR73, 365 days. DSO?|Revenue730, avg AR73, 365 days. DSO?",
    "options": [
      "73|73",
      "36.5|36.5",
      "50|50"
    ],
    "correct": 1,
    "explanation": "365×73/730=36.5.|365×73/730=36.5."
  },
  {
    "id": "q2027-fsa11-09",
    "los": 2,
    "question": "Purchases400, avg AP40,365 days. DPO?|Purchases400, avg AP40,365 days. DPO?",
    "options": [
      "40|40",
      "50|50",
      "36.5|36.5"
    ],
    "correct": 2,
    "explanation": "365×40/400=36.5.|365×40/400=36.5."
  },
  {
    "id": "q2027-fsa11-10",
    "los": 2,
    "question": "CA180, CL100. Current ratio?|CA180, CL100. Current ratio?",
    "options": [
      "1.8×|1.8×",
      "0.9×|0.9×",
      "0.4×|0.4×"
    ],
    "correct": 0,
    "explanation": "180/100=1.8.|180/100=1.8."
  },
  {
    "id": "q2027-fsa11-11",
    "los": 2,
    "question": "Cash30, securities10, AR50, CL100. Quick ratio?|Cash30, securities10, AR50, CL100. Quick ratio?",
    "options": [
      "1.8×|1.8×",
      "0.9×|0.9×",
      "0.4×|0.4×"
    ],
    "correct": 1,
    "explanation": "(30+10+50)/100=.9.|(30+10+50)/100=.9."
  },
  {
    "id": "q2027-fsa11-12",
    "los": 2,
    "question": "Cash30, securities10, CL100. Cash ratio?|Cash30, securities10, CL100. Cash ratio?",
    "options": [
      "1.8×|1.8×",
      "0.9×|0.9×",
      "0.4×|0.4×"
    ],
    "correct": 2,
    "explanation": "40/100=.4.|40/100=.4."
  },
  {
    "id": "q2027-fsa11-13",
    "los": 2,
    "question": "Quick assets90, daily cash expenses1. DIR?|Quick assets90, daily cash expenses1. DIR?",
    "options": [
      "90 ngày|90 days",
      "1 ngày|1 day",
      "0.9 ngày|0.9 days"
    ],
    "correct": 0,
    "explanation": "90/1=90.|90/1=90."
  },
  {
    "id": "q2027-fsa11-14",
    "los": 2,
    "question": "Debt200, assets500, equity180. Debt/capital?|Debt200, assets500, equity180. Debt/capital?",
    "options": [
      "40%|40%",
      "52.63%|52.63%",
      "111.11%|111.11%"
    ],
    "correct": 1,
    "explanation": "200/(200+180)=52.63%.|200/(200+180)=52.63%."
  },
  {
    "id": "q2027-fsa11-15",
    "los": 2,
    "question": "EBIT60, interest12, expensed rent8. Fixed charge coverage?|EBIT60, interest12, expensed rent8. Fixed charge coverage?",
    "options": [
      "5×|5×",
      "3×|3×",
      "3.4×|3.4×"
    ],
    "correct": 2,
    "explanation": "(60+8)/(12+8)=3.4.|(60+8)/(12+8)=3.4."
  },
  {
    "id": "q2027-fsa11-16",
    "los": 2,
    "question": "EBIT90, avg debt150 and avg equity160. Return total capital?|EBIT90, avg debt150 and avg equity160. Return total capital?",
    "options": [
      "29.03%|29.03%",
      "35%|35%",
      "22.5%|22.5%"
    ],
    "correct": 0,
    "explanation": "90/310≈29.03%.|90/310≈29.03%."
  },
  {
    "id": "q2027-fsa11-17",
    "los": 2,
    "question": "Parent NI56, preferred dividends6, avg common equity125. Return common equity?|Parent NI56, preferred dividends6, avg common equity125. Return common equity?",
    "options": [
      "44.8%|44.8%",
      "40%|40%",
      "35%|35%"
    ],
    "correct": 1,
    "explanation": "(56−6)/125=.4.|(56−6)/125=.4."
  },
  {
    "id": "q2027-fsa11-18",
    "los": 2,
    "question": "Sales600, average net fixed assets200. Fixed asset turnover?|Sales600, average net fixed assets200. Fixed asset turnover?",
    "options": [
      "1.5×|1.5×",
      "10×|10×",
      "3×|3×"
    ],
    "correct": 2,
    "explanation": "600/200=3.|600/200=3."
  },
  {
    "id": "q2027-fsa11-19",
    "los": 3,
    "question": "DIO50, DSO36.5, DPO36.5. CCC?|DIO50, DSO36.5, DPO36.5. CCC?",
    "options": [
      "50|50",
      "123|123",
      "0|0"
    ],
    "correct": 0,
    "explanation": "50+36.5−36.5=50.|50+36.5−36.5=50."
  },
  {
    "id": "q2027-fsa11-20",
    "los": 3,
    "question": "Sales730/năm, DSO giảm10 ngày. AR giảm xấp xỉ?|Sales730/year, DSO falls10 days. Approx AR reduction?",
    "options": [
      "10|10",
      "20|20",
      "73|73"
    ],
    "correct": 1,
    "explanation": "730/365×10=20.|730/365×10=20."
  },
  {
    "id": "q2027-fsa11-21",
    "los": 3,
    "question": "Margin3%, turnover4. ROA?|Margin3%, turnover4. ROA?",
    "options": [
      "3%|3%",
      "4%|4%",
      "12%|12%"
    ],
    "correct": 2,
    "explanation": ".03×4=.12.|.03×4=.12."
  },
  {
    "id": "q2027-fsa11-22",
    "los": 3,
    "question": "Current ratio cao do inventory lỗi thời có bảo đảm thanh khoản?|High current ratio from obsolete inventory assures liquidity?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Nếu D/E thấp|If D/E low"
    ],
    "correct": 0,
    "explanation": "Kiểm recoverability và cash.|Check recoverability and cash."
  },
  {
    "id": "q2027-fsa11-23",
    "los": 3,
    "question": "DPO tăng luôn tốt?|Is rising DPO always good?",
    "options": [
      "Có|Yes",
      "Không, có thể stress|No, may indicate stress",
      "Chỉ nếu NI âm|Only if NI negative"
    ],
    "correct": 1,
    "explanation": "Xem terms và overdue.|Review terms and overdue payments."
  },
  {
    "id": "q2027-fsa11-24",
    "los": 3,
    "question": "Debt200, liabilities320, equity180. D/E theo debt chịu lãi?|Debt200, liabilities320, equity180. Interest-bearing D/E?",
    "options": [
      "1.778×|1.778×",
      "0.4×|0.4×",
      "1.111×|1.111×"
    ],
    "correct": 2,
    "explanation": "200/180≈1.111.|200/180≈1.111."
  },
  {
    "id": "q2027-fsa11-25",
    "los": 4,
    "question": "NI56, sales600, avg assets400, avg equity160. ROE?|NI56, sales600, avg assets400, avg equity160. ROE?",
    "options": [
      "35%|35%",
      "14%|14%",
      "9.33%|9.33%"
    ],
    "correct": 0,
    "explanation": "56/160=.35.|56/160=.35."
  },
  {
    "id": "q2027-fsa11-26",
    "los": 4,
    "question": "Cùng case. Asset turnover?|Same case. Asset turnover?",
    "options": [
      "2.5×|2.5×",
      "1.5×|1.5×",
      "0.667×|0.667×"
    ],
    "correct": 1,
    "explanation": "600/400=1.5.|600/400=1.5."
  },
  {
    "id": "q2027-fsa11-27",
    "los": 4,
    "question": "NI56, PBT70. Tax burden?|NI56, PBT70. Tax burden?",
    "options": [
      "20%|20%",
      "70%|70%",
      "80%|80%"
    ],
    "correct": 2,
    "explanation": "56/70=.8.|56/70=.8."
  },
  {
    "id": "q2027-fsa11-28",
    "los": 4,
    "question": "PBT70, EBIT90. Interest burden?|PBT70, EBIT90. Interest burden?",
    "options": [
      "0.7778|0.7778",
      "0.2222|0.2222",
      "1.2857|1.2857"
    ],
    "correct": 0,
    "explanation": "70/90≈.7778.|70/90≈.7778."
  },
  {
    "id": "q2027-fsa11-29",
    "los": 4,
    "question": "Tax burden.75, interest burden.8, margin.2, turnover1.5, leverage2. ROE?|Tax burden.75, interest burden.8, margin.2, turnover1.5, leverage2. ROE?",
    "options": [
      "27%|27%",
      "36%|36%",
      "45%|45%"
    ],
    "correct": 1,
    "explanation": ".75×.8×.2×1.5×2=.36.|.75×.8×.2×1.5×2=.36."
  },
  {
    "id": "q2027-fsa11-30",
    "los": 4,
    "question": "Margin10%→8%, turnover1.5, leverage2→2.5. ROE cuối?|Margin10%→8%, turnover1.5, leverage2→2.5. Ending ROE?",
    "options": [
      "24%|24%",
      "37.5%|37.5%",
      "30%|30%"
    ],
    "correct": 2,
    "explanation": ".08×1.5×2.5=.30.|.08×1.5×2.5=.30."
  },
  {
    "id": "q2027-fsa11-31",
    "los": 5,
    "question": "NII30, avg earning assets600. NIM?|NII30, avg earning assets600. NIM?",
    "options": [
      "5%|5%",
      "20%|20%",
      "2%|2%"
    ],
    "correct": 0,
    "explanation": "30/600=.05.|30/600=.05."
  },
  {
    "id": "q2027-fsa11-32",
    "los": 5,
    "question": "NPL20, gross loans500. NPL ratio?|NPL20, gross loans500. NPL ratio?",
    "options": [
      "20%|20%",
      "4%|4%",
      "2.5%|2.5%"
    ],
    "correct": 1,
    "explanation": "20/500=.04.|20/500=.04."
  },
  {
    "id": "q2027-fsa11-33",
    "los": 5,
    "question": "CET1 capital60, RWA500. CET1 ratio?|CET1 capital60, RWA500. CET1 ratio?",
    "options": [
      "8%|8%",
      "60%|60%",
      "12%|12%"
    ],
    "correct": 2,
    "explanation": "60/500=.12.|60/500=.12."
  },
  {
    "id": "q2027-fsa11-34",
    "los": 5,
    "question": "Loss ratio65%, expense ratio30%. Combined ratio?|Loss ratio65%, expense ratio30%. Combined ratio?",
    "options": [
      "95%|95%",
      "35%|35%",
      "195%|195%"
    ],
    "correct": 0,
    "explanation": "65%+30%=95%.|65%+30%=95%."
  },
  {
    "id": "q2027-fsa11-35",
    "los": 5,
    "question": "Hotel occupancy80%, ADR125. RevPAR?|Hotel occupancy80%, ADR125. RevPAR?",
    "options": [
      "125|125",
      "100|100",
      "156.25|156.25"
    ],
    "correct": 1,
    "explanation": "125×.8=100.|125×.8=100."
  },
  {
    "id": "q2027-fsa11-36",
    "los": 5,
    "question": "RPK800, ASK1000. Passenger load factor?|RPK800, ASK1000. Passenger load factor?",
    "options": [
      "125%|125%",
      "20%|20%",
      "80%|80%"
    ],
    "correct": 2,
    "explanation": "800/1000=.8.|800/1000=.8."
  },
  {
    "id": "q2027-fsa11-37",
    "los": 6,
    "question": "Sales660, GM40%, operating expense25% sales. EBIT?|Sales660, GM40%, operating expense25% sales. EBIT?",
    "options": [
      "99|99",
      "264|264",
      "165|165"
    ],
    "correct": 0,
    "explanation": "660×(.40−.25)=99.|660×(.40−.25)=99."
  },
  {
    "id": "q2027-fsa11-38",
    "los": 6,
    "question": "EBIT99, interest20, tax20%. NI?|EBIT99, interest20, tax20%. NI?",
    "options": [
      "79|79",
      "63.2|63.2",
      "72|72"
    ],
    "correct": 1,
    "explanation": "(99−20)×.8=63.2.|(99−20)×.8=63.2."
  },
  {
    "id": "q2027-fsa11-39",
    "los": 6,
    "question": "Sales660, DSO40,365 days. Steady-state AR?|Sales660, DSO40,365 days. Steady-state AR?",
    "options": [
      "40|40",
      "66|66",
      "72.33|72.33"
    ],
    "correct": 2,
    "explanation": "660×40/365≈72.33.|660×40/365≈72.33."
  },
  {
    "id": "q2027-fsa11-40",
    "los": 6,
    "question": "Sales660, EBIT margin13%, interest20, tax20%. NI?|Sales660, EBIT margin13%, interest20, tax20%. NI?",
    "options": [
      "52.64|52.64",
      "63.2|63.2",
      "85.8|85.8"
    ],
    "correct": 0,
    "explanation": "(660×.13−20)×.8=52.64.|(660×.13−20)×.8=52.64."
  },
  {
    "id": "q2027-fsa11-41",
    "los": 6,
    "question": "Sales600, margin12%, interest25, tax20%. NI?|Sales600, margin12%, interest25, tax20%. NI?",
    "options": [
      "47|47",
      "37.6|37.6",
      "57.6|57.6"
    ],
    "correct": 1,
    "explanation": "(600×.12−25)×.8=37.6.|(600×.12−25)×.8=37.6."
  },
  {
    "id": "q2027-fsa11-42",
    "los": 6,
    "question": "Đổi nhiều drivers nhất quán gọi là?|Changing several coherent drivers is?",
    "options": [
      "Single-input sensitivity|Single-input sensitivity",
      "Common-size|Common-size",
      "Scenario analysis|Scenario analysis"
    ],
    "correct": 2,
    "explanation": "Scenario thay nhiều assumptions.|Scenario changes several assumptions."
  }
]];
  analysisTechniques.refs=[...new Set([...(analysisTechniques.refs||[]),"fsaAnalysisTechniques"])];
  // Batch 22: introductory financial statement modeling.
  Object.assign(sources,{"fsaModeling":["CFA Institute · Financial statement modeling","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-to-financial-statement-modeling"],"fsaModelingPSM":["CFA Institute · Practical skills module (separate requirement)","https://www.cfainstitute.org/programs/cfa-program/candidate-resources/practical-skills-modules/financial-modelling"]});
  const financialModeling=chapters.fsa['forecast'];
  financialModeling.sections.push(...[
  {
    "title": "12.1 — Mục đích và kiến trúc model|12.1 — Model architecture",
    "text": "Financial statement modeling chuyển hiểu biết về business thành dự báo có thể kiểm tra. Tách historical actuals, assumptions, operating schedules, financing schedules, three statements, checks và valuation. Pro forma ở đây là báo cáo dự phóng, khác adjusted non-GAAP earnings. Chọn mục đích (equity, credit, budget), đơn vị, period, fiscal year, currency và accounting framework; giữ source và version của mỗi giả định. Không hard-code outputs; không dùng cash như số tùy ý để che mất cân đối.|Modeling translates business understanding into testable projections. Separate historical actuals, assumptions, operating schedules, financing schedules, statements, checks and valuation. Pro forma here means projected statements, not adjusted non-GAAP earnings. Define purpose, units, fiscal period, currency and reporting framework; document assumption sources and versions. Do not hard-code outputs or use arbitrary cash to hide an imbalance."
  },
  {
    "title": "12.2 — Revenue drivers: top-down và bottom-up|12.2 — Revenue drivers",
    "text": "Top-down: industry size × market share, hoặc TAM→SAM→SOM dựa vào capacity và competition; market1000 tăng10%, share20%→22% cho sales242 (tăng21% từ200). Bottom-up: Σ price_i×volume_i theo segment, geography, channel hoặc customer cohorts. Subscription: opening subscribers+adds−churn=closing; revenue dựa average active customers và ARPU, không dùng closing count cho cả năm. Kiểm tra top-down với production capacity, distribution và hợp đồng; forecast theo segment rồi aggregate, tránh double count intra-group sales.|Top-down forecasts industry size times share or reachable market constrained by capacity and competition: market1000 grows10%, share20%→22%, sales242 versus200 (+21%). Bottom-up sums price times volume by segment, geography, channel or cohort. Subscription closing users=opening+adds−churn; revenue uses average active users and ARPU rather than year-end users for the full year. Reconcile both approaches with capacity, distribution and contracts; eliminate intragroup sales."
  },
  {
    "title": "12.3 — Price, volume, mix, FX|12.3 — Revenue bridge",
    "text": "Một sản phẩm sales=P×Q; growth=(1+g_price)(1+g_volume)−1. P10→10.5, Q50→55: sales500→577.5, +15.5%, không phải15%; bridge theo base price effect25, base volume effect50, interaction2.5. Mix thay đổi khi nhóm sản phẩm có giá/margin khác nhau; currency translation có thể tăng reported sales mà local demand không tăng. Nếu local sales110 và tỷ giá home/local từ1 xuống0.9, home sales99 thay vì100: local +10%, reported −1%. Tách organic, acquisition, FX, price và volume theo convention.|For one product sales=P×Q; growth=(1+g_price)(1+g_volume)−1. P10→10.5, Q50→55 gives500→577.5 (+15.5%), with price effect25, volume50 and interaction2.5. Mix changes when product prices or margins differ. FX can alter reported sales without demand change: local sales110 and home/local FX1→.9 gives99 versus100, local+10% but reported−1%. Separate organic, acquisition, FX, price and volume effects consistently."
  },
  {
    "title": "12.4 — Cost structure và operating leverage|12.4 — Costs and operating leverage",
    "text": "Variable cost=unit variable cost×volume, fixed cost trong relevant range không đổi; semi-variable và step costs cần schedule. Sales500, variable300, fixed cash100, D&A20 → EBIT80; sales600 nếu variable60% và fixed giữ nguyên → EBIT120 (+50% khi sales+20%). DOL tại base=contribution200/EBIT80=2.5, chỉ local nếu assumptions giữ. Gross margin có thể forecast từ unit cost hoặc %sales, nhưng wage inflation, commodity exposure, capacity expansion làm % đổi. Tách D&A khỏi cash opex nếu có PPE schedule để không trừ hai lần.|Variable cost equals unit cost times volume, fixed costs hold within a relevant range, and semi-variable or step costs need schedules. Sales500, variable300, fixed cash100, D&A20 gives EBIT80; at sales600 with variable60% and unchanged fixed costs, EBIT120 (+50% versus sales+20%). Base DOL=200/80=2.5 under stated assumptions. Wage inflation, commodity exposure and capacity expansion can change cost ratios. Separate depreciation from cash expenses when using a PPE schedule."
  },
  {
    "title": "12.5 — Working capital schedules|12.5 — Working capital schedules",
    "text": "Forecast closing AR=closing-balance convention DSO×sales/days; inventory=DIO×COGS/days; AP=DPO×purchases/days; dùng average convention thì phải giải closing=2×target average−opening (simple average). Có thể dùng %sales hoặc %COGS khi ổn định; kiểm seasonality và cash terms. Operating NWC=noncash operating CA−nondebt operating CL, loại financing cash/debt. ΔNWC>0 là cash investment, CFO giảm. Case opening AR60, inv50, AP40 → NWC70; closing72,60,48 →84; Δ14.|Forecast closing AR=closing-balance DSO times sales/days, inventory=DIO times COGS/days, AP=DPO times purchases/days. If using simple average conventions, closing=2×target average−opening. Percentage drivers may be suitable when stable; inspect seasonality and terms. Operating NWC excludes financing cash and debt. Rising NWC consumes cash. Opening AR60, inventory50, AP40 gives NWC70; closing72,60,48 gives84; investment14."
  },
  {
    "title": "12.6 — PPE, CapEx và depreciation|12.6 — Capital assets schedule",
    "text": "Net PPE_close=PPE_open+CapEx−D&A−carrying amount disposals−impairment+other movements. Tách maintenance CapEx (duy trì năng lực) và growth CapEx (mở rộng); depreciation theo asset vintage, useful life, commissioning date và method. Không giả định CapEx=D&A mọi kỳ; tăng capacity theo step. Opening170, CapEx50, D&A20, không other movements → closing200. Nếu thêm disposal carrying10 và proceeds12, PPE giảm10, CFI thu12, P/L gain2; CFO indirect loại gain2.|Closing net PPE=opening+CapEx−depreciation−carrying amount disposed−impairment+other movements. Separate maintenance and growth CapEx; model asset vintages, useful lives, commissioning and methods. CapEx need not equal depreciation; capacity can expand in steps. Opening170, CapEx50, depreciation20 gives200. Disposal with carrying10 and proceeds12 reduces PPE10, adds12 to investing cash flow and gain2 to earnings; subtract gain2 in indirect CFO."
  },
  {
    "title": "12.7 — Debt, interest, taxes và equity|12.7 — Financing schedules",
    "text": "Debt_close=debt_open+draws−repayments+noncash movements. Interest dựa opening debt nếu draw/repay cuối kỳ; average debt nếu timing đều, có thể tạo circularity khi draw phụ thuộc cash và cash phụ thuộc interest. Dùng opening-balance approximation, algebraic solution hoặc controlled iteration, kiểm convergence; không tắt lỗi mà không hiểu. Current/deferred tax có schedule riêng nếu material; case đơn giản tax expense=cash tax=t×PBT với PBT dương. Equity_close=equity_open+NI−dividends+issuances−buybacks+OCI+other; dividends không phải expense.|Closing debt=opening+draws−repayments+noncash changes. Opening debt interest fits end-period transactions; average balances may create circularity when borrowing depends on cash and cash on interest. Use an opening approximation, algebraic solution or controlled iteration with convergence checks. Model current and deferred taxes separately when material; simple case uses cash and book tax equal to t×positive PBT. Closing equity=opening+NI−dividends+issuances−buybacks+OCI+other. Dividends are not expense."
  },
  {
    "title": "12.8 — Liquidity plug và funding policy|12.8 — Funding policy",
    "text": "Cash_pre=opening cash+CFO+CFI+CFF trước discretionary funding. Draw=max(0,min cash−cash_pre) chỉ nếu facility có đủ headroom và điều kiện; sau draw cash=cash_pre+draw. Nếu thiếu capacity, model phải báo funding shortfall, không ghi cash âm như tài sản khả dụng. Excess cash có thể giữ, trả debt hoặc phân phối tùy policy; không sweep và dividend cùng khoản tiền hai lần. Case cash_pre14, min20, facility headroom30 → draw6. Nếu headroom4, draw4, cash18 và shortfall2. Debt schedule phải nhận draw.|Pre-funding cash=opening cash plus operating, investing and financing cash flows before discretionary funding. Draw=max(0,minimum cash−pre-funding cash) only within facility headroom and conditions. Report a funding shortfall when capacity is insufficient. Excess cash can be held, swept into debt repayment or distributed under policy; avoid double-counting. Pre-cash14, min20, headroom30 gives draw6; headroom4 gives draw4, cash18 and shortfall2. Link draws to debt."
  },
  {
    "title": "12.9 — Case hai năm: assumptions và opening BS|12.9 — Two-year case assumptions",
    "text": "Doanh nghiệp giả định, đơn vị triệu; Y0 sales500, opening Y1 cash20, AR60, inventory50, PPE170 → assets300; AP40, interest debt100, equity160 → claims300. Y1/Y2 sales600/660, COGS60%sales, cash opex20%sales, D&A20/25, CapEx50/45. Closing AR12%sales, inventory10%sales, AP8%sales (closing convention, không phải average days); interest10% opening debt, tax20% positive PBT, dividends24/30, scheduled debt repayment10 mỗi năm, min cash20, sufficient revolver, no excess sweep. Draws cuối kỳ, không OCI, noncash debt, disposal, lease hay DTA/DTL. Interest paid operating, dividends paid financing theo giả định US GAAP case.|Hypothetical company, millions. Y0 sales500; opening Y1 cash20, AR60, inventory50, PPE170 = assets300; AP40, debt100, equity160 = claims300. Y1/Y2 sales600/660, COGS60%, cash opex20%, depreciation20/25, CapEx50/45. Closing AR12%, inventory10%, AP8% of sales, a closing convention. Interest10% of opening debt, tax20% positive PBT, dividends24/30, scheduled debt repayment10 each year, minimum cash20, sufficient revolver, no excess sweep. End-period draws; no OCI, noncash debt, disposal, leases or deferred tax. Interest paid operating and dividends paid financing under this US GAAP illustration."
  },
  {
    "title": "12.10 — Case: income statements|12.10 — Case income statements",
    "text": "Y1: revenue600−COGS360=GP240; cash opex120 và D&A20 → EBIT100; interest10 → PBT90; tax18 → NI72. Y2: revenue660−396=264; cash opex132 và D&A25 → EBIT107; opening debt96×10%=9.6; PBT97.4; tax19.48; NI77.92. EPS chỉ forecast khi share schedule rõ. Tax simplification không dùng cho losses/complex tax tự động; D&A không phải cash payment.|Y1: revenue600−COGS360=GP240; cash opex120 and depreciation20 give EBIT100; interest10, PBT90, tax18, NI72. Y2: revenue660−396=264; cash opex132 and depreciation25 give EBIT107; opening debt96×10%=9.6, PBT97.4, tax19.48, NI77.92. Forecast EPS with a share schedule. Do not automatically extend simplified tax to losses or complex situations; depreciation is noncash."
  },
  {
    "title": "12.11 — Case: cash flow statements|12.11 — Case cash flows",
    "text": "Y1 ΔAR12, Δinv10, ΔAP8 → ΔNWC14. CFO=72+20−14=78; CFI=−50; CFF trước draw=−24−10=−34; cash_pre=20+78−50−34=14; draw6 → CFF−28; closing cash20. Y2 ΔAR7.2, Δinv6, ΔAP4.8 → ΔNWC8.4. CFO=77.92+25−8.4=94.52; CFI−45, CFF−30−10=−40, closing cash29.52, không draw. Direct CFO check Y1 customer receipts588, supplier payments362 (COGS360+Δinv10−ΔAP8), cash opex120, interest10, taxes18 →78. Cả hai methods khớp.|Y1 ΔAR12, Δinventory10, ΔAP8 gives ΔNWC14. CFO=72+20−14=78; CFI−50; pre-draw CFF−24−10=−34; pre-cash14, draw6, final CFF−28, closing cash20. Y2 ΔAR7.2, Δinventory6, ΔAP4.8 gives ΔNWC8.4. CFO=77.92+25−8.4=94.52; CFI−45, CFF−40, closing cash29.52, no draw. Y1 direct CFO: customer receipts588, supplier payments362 (360+10−8), cash opex120, interest10, tax18 gives78. Methods reconcile."
  },
  {
    "title": "12.12 — Case: balance sheets và checks|12.12 — Case balance sheets and checks",
    "text": "Y1 assets cash20+AR72+inv60+PPE200=352. Claims AP48+debt96+equity208=352; equity160+72−24=208; debt100−10+6=96. Y2 assets29.52+79.2+66+220=394.72; claims52.8+86+255.92=394.72; equity208+77.92−30=255.92, debt96−10=86. Checks từng kỳ: A−L−E=0; cash close−open=CFO+CFI+CFF; equity, debt, PPE và NWC schedules reconcile. Float tolerance nhỏ, không round intermediate để che lỗi. Check cash floor, headroom, negative inventory và unexplained other balances.|Y1 assets cash20+AR72+inventory60+PPE200=352. Claims AP48+debt96+equity208=352; equity160+72−24=208, debt100−10+6=96. Y2 assets29.52+79.2+66+220=394.72; claims52.8+86+255.92=394.72; equity208+77.92−30=255.92, debt96−10=86. Check each period: A−L−E=0; change in cash equals CFO+CFI+CFF; equity, debt, PPE and NWC schedules reconcile. Use small floating tolerance and avoid rounding to conceal errors. Check cash floor, headroom and unexplained balances."
  },
  {
    "title": "12.13 — Case: FCF và credit|12.13 — Case free cash flow and credit",
    "text": "Y1 FCFF=100×.8+20−50−14=36; cũng CFO78+interest10×.8−50=36 theo classification case. FCFE=CFO−CapEx+net borrowing=78−50−4=24. Y2 FCFF=107×.8+25−45−8.4=57.2; FCFE=94.52−45−10=39.52. FCFE khác dividends (Y2 dividend30) và cash retained9.52. Interest coverage Y1=10×, Y2≈11.15×; dù coverage mạnh, Y1 vẫn cần draw vì đầu tư và funding policy. Discount FCFF với WACC và FCFE với cost of equity, không mix claims.|Y1 FCFF=100×.8+20−50−14=36, also CFO78+interest10×.8−50=36 with case classification. FCFE=CFO−CapEx+net borrowing=78−50−4=24. Y2 FCFF=107×.8+25−45−8.4=57.2; FCFE=94.52−45−10=39.52. FCFE differs from dividends (Y2 dividend30) and retained cash9.52. Interest coverage Y1=10×, Y2≈11.15×; strong coverage does not prevent Y1 borrowing because of investment and funding policy. Discount FCFF at WACC and FCFE at cost of equity."
  },
  {
    "title": "12.14 — Behavioral biases I|12.14 — Forecast biases I",
    "text": "Overconfidence: confidence interval quá hẹp; mitigation calibration, historical error, scenario range. Illusion of control: tin model phức tạp kiểm soát được outcome; phân biệt input controllable và external shock, stress test. Conservatism bias: cập nhật chậm khi evidence mới; lập review triggers và cập nhật priors. Anchoring: bám guidance hoặc historical number; lập independent forecast trước khi đọc consensus. Ví dụ guidance growth15% nhưng order data hỗ trợ5%: xây base rate và bridge, không chỉ lấy trung bình vô căn cứ.|Overconfidence narrows forecast ranges; calibrate with historical errors and scenarios. Illusion of control confuses model complexity with control; distinguish controllable inputs from external shocks and stress-test. Conservatism underweights new evidence; establish review triggers and update priors. Anchoring fixes on guidance or history; build an independent forecast before reading consensus. Guidance15% versus orders supporting5% calls for a base-rate bridge, not an arbitrary midpoint."
  },
  {
    "title": "12.15 — Behavioral biases II|12.15 — Forecast biases II",
    "text": "Representativeness: extrapolate growth gần đây hoặc bỏ qua base rates; so cohort dài và cycle. Confirmation: tìm dữ liệu ủng hộ thesis; viết falsification criteria, red-team. Availability: tin event nổi bật quá mức; dùng sample đại diện. Herding: đi theo consensus vì career risk; independent assumptions, ghi disagreement. Optimism/management bias và incentives: so prior guidance với actuals, không tự cho guidance sai. Mitigation là quy trình kiểm tra, không bảo đảm hết bias.|Representativeness extrapolates recent outcomes and ignores base rates; use long cohorts and cycles. Confirmation seeks supportive evidence; set falsification criteria and red-team. Availability overweights salient events; use representative samples. Herding follows consensus under career pressure; document independent assumptions and disagreements. Compare management guidance against actuals to assess optimism and incentives without assuming dishonesty. Process safeguards reduce but do not eliminate bias."
  },
  {
    "title": "12.16 — Porter's Five Forces: cấu trúc ngành|12.16 — Five Forces and industry economics",
    "text": "Rivalry: cạnh tranh mạnh thường hạn chế price/margin, tăng marketing. Threat of entrants: barriers (scale, IP, regulation, network) ảnh hưởng khả năng giữ share và excess returns. Substitutes: phương án khác đáp ứng cùng nhu cầu, đặt trần willingness to pay. Buyer power: tập trung khách, low switching cost tạo discount, dài credit terms. Supplier power: input độc quyền, switching khó làm unit cost tăng hoặc prepayment. Five Forces đánh giá cấu trúc ngành, không phải checklist chấm điểm cứng; firm positioning có thể khác ngành.|Rivalry can limit prices and margins and raise marketing costs. Entrant threat depends on scale, IP, regulation and network barriers, influencing share and excess returns. Substitutes constrain willingness to pay. Powerful buyers may demand discounts and longer terms; powerful suppliers may raise input prices or require prepayment. The forces describe industry structure rather than a rigid scorecard; individual firm positioning can differ."
  },
  {
    "title": "12.17 — Chuyển Five Forces thành model inputs|12.17 — Translating forces into forecast drivers",
    "text": "Ví dụ hãng bao bì bán P10, Q60, variable cost6/unit, fixed120 → EBIT120. Buyer yêu cầu discount5%, volume giữ60 → revenue570, EBIT90; supplier tăng cost/unit10% lên6.6, giá vẫn9.5 → EBIT54. Nếu buyer kéo payment terms làm closing AR thêm10, cash giảm10 ngoài profit effects. Countermeasure differentiation/contract indexation có thể tăng pass-through nhưng cần evidence. Link mỗi force với price, quantity, churn, cost, WC, CapEx hoặc terminal ROIC, không gán cùng impact hai lần.|Packaging firm sells at10, volume60, variable cost6/unit and fixed120: EBIT120. Buyer demands5% discount with unchanged volume: revenue570, EBIT90. Supplier also raises unit cost10% to6.6 at price9.5: EBIT54. Longer buyer terms increasing closing AR10 consume another10 cash. Differentiation or indexed contracts can improve pass-through if supported. Map each force to price, volume, churn, cost, WC, investment or terminal ROIC without double-counting."
  },
  {
    "title": "12.18 — Inflation, deflation và real growth|12.18 — Inflation and real growth",
    "text": "Nominal growth=(1+real growth)(1+price inflation)−1; real=(1+nominal)/(1+inflation)−1. Volume+3%, price+5% → sales+8.15%; nominal sales+8.15% với relevant output inflation5% → real+3%. CPI không tự bằng ngành price index; company mix, pricing power, currency và geographic exposure làm khác. Deflation −4% và volume+2% → nominal −2.08%; disinflation là tốc độ inflation giảm nhưng vẫn dương. Historical nominal ratios có thể đổi khi prices và costs khác timing.|Nominal growth=(1+real growth)(1+price inflation)−1; real=(1+nominal)/(1+inflation)−1. Volume+3%, price+5% yields sales+8.15%; deflating by relevant5% gives real+3%. CPI need not equal an industry's output price index; mix, currency and geography matter. Deflation−4% with volume+2% gives nominal−2.08%. Disinflation means a falling inflation rate, potentially still positive. Historical nominal ratios can shift as prices and costs move at different times."
  },
  {
    "title": "12.19 — Cost inflation và pass-through|12.19 — Cost inflation and pass-through",
    "text": "P10, unit cost6, gross profit/unit4 (40%). Cost+10%→6.6; price+4%→10.4; GP/unit3.8, margin36.54%. Full dollar cost pass-through tăng price lên10.6, GP/unit4 nhưng margin37.74%; giữ margin40% cần P=6.6/.6=11 (+10%). Pass-through ratio cần convention: Δprice/Δunit cost = .4/.6=66.67% theo dollar. Forecast lags, contract reset, substitution elasticity, inventory FIFO/LIFO, wage inflation, interest rate, replacement CapEx và working capital; không đồng nhất CPI với mọi cost.|P10, unit cost6, unit gross profit4 (40%). Cost+10% to6.6 and price+4% to10.4 gives gross profit3.8 and margin36.54%. Full dollar cost pass-through raises price to10.6, preserving profit4 but margin37.74%; preserving40% requires price11 (+10%). Dollar pass-through=.4/.6=66.67% under stated convention. Forecast lags, contract resets, substitution, inventory costing, wages, rates, replacement investment and working capital; CPI is not every cost index."
  },
  {
    "title": "12.20 — Explicit horizon và long-term fade|12.20 — Forecast horizon and fade",
    "text": "Horizon đủ để business đạt normalized margins/growth/capital structure, bao gồm cycle, capacity build, patent expiry, contract visibility, restructurings; không có fixed 5 năm bắt buộc. Early years chi tiết theo drivers; later years fade growth/margin/ROIC về sustainable assumptions. Công ty cyclic dùng mid-cycle assumptions; startup cần path đến cash generation và dilution/funding. Không giữ high growth vô hạn nếu vượt long-run economy trong cùng currency. Forecast uncertainty tăng theo thời gian; dùng scenarios, ranges và review.|Choose a horizon long enough to reach normalized growth, margins and financing, considering cycles, capacity, patents, contracts and restructuring; five years is not mandatory. Use detailed drivers early and fade growth, margins and ROIC toward sustainable levels later. Cyclicals need mid-cycle assumptions, startups need a path to cash generation and funding. Perpetual growth cannot indefinitely outrun the economy in the same currency. Use scenarios and ranges as uncertainty increases."
  },
  {
    "title": "12.21 — Terminal value và reinvestment (bổ trợ)|12.21 — Terminal value and reinvestment extension",
    "text": "Gordon TV_n=FCFF_(n+1)/(WACC−g), WACC>g, stable growth, consistent nominal cash/rate/currency. Stable g=ROIC×reinvestment rate dưới giả định steady state; NOPAT_(n+1)100, g3%, incremental ROIC12% → reinvestment rate25%, FCFF75; WACC9% → TV1250. Không dùng NOPAT100 làm FCFF và vẫn giả định growth3%. Nếu ROIC giảm6%, reinvestment50%, FCFF50, TV833.33 tại rates giữ nguyên. Discount TV về t0, không cộng trực tiếp. Exit multiple dùng peer/normalized metrics, có market assumptions; tránh double count. Chi tiết DCF tiếp tục trong Equity.|Gordon TV_n=FCFF_(n+1)/(WACC−g), WACC>g, stable growth and consistent nominal currency. Stable g=ROIC×reinvestment rate under steady-state assumptions. Next-year NOPAT100, g3%, incremental ROIC12% implies reinvestment25%, FCFF75; WACC9% gives TV1250. Do not treat NOPAT100 as FCFF while retaining growth3%. ROIC6% implies reinvestment50%, FCFF50 and TV833.33 at unchanged rates. Discount terminal value to present. Exit multiples embed market assumptions; avoid double-counting. DCF continues in Equity."
  },
  {
    "title": "12.22 — Model audit, scenarios và decision|12.22 — Model audit and decision",
    "text": "Model kiểm balance, cash, schedule continuity, sign, unit, formulas, zero-denominator, missing data; run downside/base/upside consistent assumptions, not arbitrary percentage changes. So actual vs forecast và bridge price/volume/mix/cost/FX. Example probabilities .25/.50/.25 và NI40/72/100 → expected NI71; không tự coi expected NI là base case hay discounted value. Stress combined demand fall/cost inflation, covenant, cash floor và debt headroom. Record model limitations and evidence. Independent official mock exams và PSM là bước riêng; case này không thay thế CFA-required PSM.|Audit balance, cash, schedule continuity, signs, units, formulas, zero denominators and missing data. Run coherent downside/base/upside assumptions. Bridge actual-versus-forecast price, volume, mix, costs and FX. Probabilities .25/.50/.25 with NI40/72/100 give expected NI71, not automatically base-case earnings or discounted value. Stress demand, input inflation, covenants, cash floor and debt headroom. Document limitations and evidence. Official mock exams and the required practical skills module remain separate."
  }
]);
  financialModeling.practice=[...(financialModeling.practice||[]),...[
  {
    "id": "q2027-fsa12-01",
    "los": 1,
    "question": "Market1100, share22%. Sales?|Market1100, share22%. Sales?",
    "options": [
      "242|242",
      "220|220",
      "2200|2200"
    ],
    "correct": 0,
    "explanation": "1100×.22=242.|1100×.22=242."
  },
  {
    "id": "q2027-fsa12-02",
    "los": 1,
    "question": "Price+5%, volume+10%. Sales growth?|Price+5%, volume+10%. Sales growth?",
    "options": [
      "15%|15%",
      "15.5%|15.5%",
      "10.5%|10.5%"
    ],
    "correct": 1,
    "explanation": "1.05×1.1−1=.155.|1.05×1.1−1=.155."
  },
  {
    "id": "q2027-fsa12-03",
    "los": 1,
    "question": "Opening AR60, target simple average72. Closing AR?|Opening AR60, target simple average72. Closing AR?",
    "options": [
      "72|72",
      "78|78",
      "84|84"
    ],
    "correct": 2,
    "explanation": "2×72−60=84.|2×72−60=84."
  },
  {
    "id": "q2027-fsa12-04",
    "los": 1,
    "question": "Opening NWC70, closing84. Cash investment?|Opening NWC70, closing84. Cash investment?",
    "options": [
      "14|14",
      "−14|−14",
      "84|84"
    ],
    "correct": 0,
    "explanation": "84−70=14.|84−70=14."
  },
  {
    "id": "q2027-fsa12-05",
    "los": 1,
    "question": "Opening PPE170, CapEx50, depreciation20. Closing?|Opening PPE170, CapEx50, depreciation20. Closing?",
    "options": [
      "190|190",
      "200|200",
      "240|240"
    ],
    "correct": 1,
    "explanation": "170+50−20=200.|170+50−20=200."
  },
  {
    "id": "q2027-fsa12-06",
    "los": 1,
    "question": "Case Y1 sales600, COGS360, cash opex120, D&A20. EBIT?|Case Y1 sales600, COGS360, cash opex120, D&A20. EBIT?",
    "options": [
      "120|120",
      "240|240",
      "100|100"
    ],
    "correct": 2,
    "explanation": "600−360−120−20=100.|600−360−120−20=100."
  },
  {
    "id": "q2027-fsa12-07",
    "los": 1,
    "question": "Case Y1 EBIT100, interest10, tax20%. NI?|Case Y1 EBIT100, interest10, tax20%. NI?",
    "options": [
      "72|72",
      "90|90",
      "80|80"
    ],
    "correct": 0,
    "explanation": "(100−10)×.8=72.|(100−10)×.8=72."
  },
  {
    "id": "q2027-fsa12-08",
    "los": 1,
    "question": "Case Y1 NI72, D&A20, ΔNWC14. CFO?|Case Y1 NI72, D&A20, ΔNWC14. CFO?",
    "options": [
      "106|106",
      "78|78",
      "58|58"
    ],
    "correct": 1,
    "explanation": "72+20−14=78.|72+20−14=78."
  },
  {
    "id": "q2027-fsa12-09",
    "los": 1,
    "question": "Case Y1 opening cash20, CFO78, CFI−50, dividends24, repayment10. Pre-funding cash?|Case Y1 opening cash20, CFO78, CFI−50, dividends24, repayment10. Pre-funding cash?",
    "options": [
      "24|24",
      "20|20",
      "14|14"
    ],
    "correct": 2,
    "explanation": "20+78−50−24−10=14.|20+78−50−24−10=14."
  },
  {
    "id": "q2027-fsa12-10",
    "los": 1,
    "question": "Min cash20, pre-cash14, facility headroom30. Draw?|Min cash20, pre-cash14, facility headroom30. Draw?",
    "options": [
      "6|6",
      "14|14",
      "20|20"
    ],
    "correct": 0,
    "explanation": "20−14=6.|20−14=6."
  },
  {
    "id": "q2027-fsa12-11",
    "los": 1,
    "question": "Opening debt100, repayment10, draw6. Closing debt?|Opening debt100, repayment10, draw6. Closing debt?",
    "options": [
      "90|90",
      "96|96",
      "106|106"
    ],
    "correct": 1,
    "explanation": "100−10+6=96.|100−10+6=96."
  },
  {
    "id": "q2027-fsa12-12",
    "los": 1,
    "question": "Opening equity160, NI72, dividends24. Closing equity?|Opening equity160, NI72, dividends24. Closing equity?",
    "options": [
      "232|232",
      "184|184",
      "208|208"
    ],
    "correct": 2,
    "explanation": "160+72−24=208.|160+72−24=208."
  },
  {
    "id": "q2027-fsa12-13",
    "los": 1,
    "question": "Case Y2 opening debt96, interest10%. Interest?|Case Y2 opening debt96, interest10%. Interest?",
    "options": [
      "9.6|9.6",
      "10|10",
      "8.6|8.6"
    ],
    "correct": 0,
    "explanation": "96×.1=9.6.|96×.1=9.6."
  },
  {
    "id": "q2027-fsa12-14",
    "los": 1,
    "question": "Case Y2 NI77.92, D&A25, ΔNWC8.4. CFO?|Case Y2 NI77.92, D&A25, ΔNWC8.4. CFO?",
    "options": [
      "86.12|86.12",
      "94.52|94.52",
      "102.92|102.92"
    ],
    "correct": 1,
    "explanation": "77.92+25−8.4=94.52.|77.92+25−8.4=94.52."
  },
  {
    "id": "q2027-fsa12-15",
    "los": 1,
    "question": "Case Y2 closing cash?|Tiền cuối Y2?",
    "options": [
      "20|20",
      "39.52|39.52",
      "29.52|29.52"
    ],
    "correct": 2,
    "explanation": "20+94.52−45−40=29.52.|20+94.52−45−40=29.52."
  },
  {
    "id": "q2027-fsa12-16",
    "los": 1,
    "question": "Case Y1 FCFF with EBIT100, tax20%, DA20, CapEx50, ΔNWC14?|Case Y1 FCFF with EBIT100, tax20%, DA20, CapEx50, ΔNWC14?",
    "options": [
      "36|36",
      "24|24",
      "50|50"
    ],
    "correct": 0,
    "explanation": "100×.8+20−50−14=36.|100×.8+20−50−14=36."
  },
  {
    "id": "q2027-fsa12-17",
    "los": 2,
    "question": "Forecast range quá hẹp do tin độ chính xác của mình?|Excessively narrow forecast range from confidence in precision?",
    "options": [
      "Anchoring|Anchoring",
      "Overconfidence|Overconfidence",
      "Herding|Herding"
    ],
    "correct": 1,
    "explanation": "Calibration và historical errors.|Calibrate using historical errors."
  },
  {
    "id": "q2027-fsa12-18",
    "los": 2,
    "question": "Tin model kiểm soát commodity shocks?|Believing a model controls commodity shocks?",
    "options": [
      "Confirmation|Confirmation",
      "Availability|Availability",
      "Illusion of control|Illusion of control"
    ],
    "correct": 2,
    "explanation": "Stress external inputs.|Stress external inputs."
  },
  {
    "id": "q2027-fsa12-19",
    "los": 2,
    "question": "Bám guidance cũ dù có forecast độc lập?|Fixating on initial guidance?",
    "options": [
      "Anchoring|Anchoring",
      "Herding|Herding",
      "Overconfidence|Overconfidence"
    ],
    "correct": 0,
    "explanation": "Tạo independent estimate.|Build an independent estimate."
  },
  {
    "id": "q2027-fsa12-20",
    "los": 2,
    "question": "Chậm cập nhật khi orders giảm rõ rệt?|Slow update after clear order deterioration?",
    "options": [
      "Availability|Availability",
      "Conservatism bias|Conservatism bias",
      "Representativeness|Representativeness"
    ],
    "correct": 1,
    "explanation": "Review triggers và evidence.|Use review triggers and evidence."
  },
  {
    "id": "q2027-fsa12-21",
    "los": 2,
    "question": "Chỉ đọc dữ liệu ủng hộ thesis?|Only reading evidence supporting a thesis?",
    "options": [
      "Anchoring|Anchoring",
      "Herding|Herding",
      "Confirmation bias|Confirmation bias"
    ],
    "correct": 2,
    "explanation": "Tìm evidence phản bác.|Seek disconfirming evidence."
  },
  {
    "id": "q2027-fsa12-22",
    "los": 2,
    "question": "Extrapolate growth một quý, bỏ base rate?|Extrapolate one quarter while ignoring base rates?",
    "options": [
      "Representativeness|Representativeness",
      "Confirmation|Confirmation",
      "Illusion of control|Illusion of control"
    ],
    "correct": 0,
    "explanation": "So long-cycle data.|Compare long-cycle data."
  },
  {
    "id": "q2027-fsa12-23",
    "los": 2,
    "question": "Theo consensus vì career risk?|Follow consensus because of career risk?",
    "options": [
      "Availability|Availability",
      "Herding|Herding",
      "Conservatism|Conservatism"
    ],
    "correct": 1,
    "explanation": "Document independent assumptions.|Document independent assumptions."
  },
  {
    "id": "q2027-fsa12-24",
    "los": 2,
    "question": "Tin headline nổi bật đại diện mọi rủi ro?|Treating a salient headline as representative of risk?",
    "options": [
      "Anchoring|Anchoring",
      "Confirmation|Confirmation",
      "Availability|Availability"
    ],
    "correct": 2,
    "explanation": "Dùng sample đại diện.|Use representative samples."
  },
  {
    "id": "q2027-fsa12-25",
    "los": 3,
    "question": "Khách hàng tập trung ép discount thuộc lực nào?|Concentrated customers demand discounts: which force?",
    "options": [
      "Buyer power|Buyer power",
      "Supplier power|Supplier power",
      "Entry threat|Entry threat"
    ],
    "correct": 0,
    "explanation": "Buyer bargaining power.|Buyer bargaining power."
  },
  {
    "id": "q2027-fsa12-26",
    "los": 3,
    "question": "Input độc quyền tăng giá thuộc lực nào?|Monopolized inputs raise prices: which force?",
    "options": [
      "Rivalry|Rivalry",
      "Supplier power|Supplier power",
      "Substitution|Substitution"
    ],
    "correct": 1,
    "explanation": "Supplier bargaining power.|Supplier bargaining power."
  },
  {
    "id": "q2027-fsa12-27",
    "los": 3,
    "question": "Video calls giảm nhu cầu đi công tác là?|Video calls reducing business travel are?",
    "options": [
      "Entry barrier|Entry barrier",
      "Buyer power|Buyer power",
      "Substitutes|Substitutes"
    ],
    "correct": 2,
    "explanation": "Cùng nhu cầu khác giải pháp.|Alternative meeting method."
  },
  {
    "id": "q2027-fsa12-28",
    "los": 3,
    "question": "P10, Q60, cost6, fixed120. EBIT after 5% price cut only?|P10, Q60, cost6, fixed120. EBIT after 5% price cut only?",
    "options": [
      "90|90",
      "120|120",
      "54|54"
    ],
    "correct": 0,
    "explanation": "9.5×60−6×60−120=90.|9.5×60−6×60−120=90."
  },
  {
    "id": "q2027-fsa12-29",
    "los": 3,
    "question": "Cùng case, cost lên6.6 và price9.5. EBIT?|Same case, cost6.6 and price9.5. EBIT?",
    "options": [
      "90|90",
      "54|54",
      "36|36"
    ],
    "correct": 1,
    "explanation": "(9.5−6.6)×60−120=54.|(9.5−6.6)×60−120=54."
  },
  {
    "id": "q2027-fsa12-30",
    "los": 3,
    "question": "Customer kéo terms làm AR tăng10. Cash effect ceteris paribus?|Customer terms raise AR10. Cash effect all else equal?",
    "options": [
      "+10|+10",
      "0|0",
      "−10|−10"
    ],
    "correct": 2,
    "explanation": "ΔAR consumes cash.|ΔAR consumes cash."
  },
  {
    "id": "q2027-fsa12-31",
    "los": 4,
    "question": "Price+5%, volume+3%. Nominal growth?|Price+5%, volume+3%. Nominal growth?",
    "options": [
      "8.15%|8.15%",
      "8%|8%",
      "5.3%|5.3%"
    ],
    "correct": 0,
    "explanation": "1.05×1.03−1=.0815.|1.05×1.03−1=.0815."
  },
  {
    "id": "q2027-fsa12-32",
    "los": 4,
    "question": "Nominal growth8.15%, output inflation5%. Real growth?|Nominal growth8.15%, output inflation5%. Real growth?",
    "options": [
      "3.15%|3.15%",
      "3%|3%",
      "13.15%|13.15%"
    ],
    "correct": 1,
    "explanation": "1.0815/1.05−1=.03.|1.0815/1.05−1=.03."
  },
  {
    "id": "q2027-fsa12-33",
    "los": 4,
    "question": "Price−4%, volume+2%. Nominal growth?|Price−4%, volume+2%. Nominal growth?",
    "options": [
      "−2%|−2%",
      "+2.08%|+2.08%",
      "−2.08%|−2.08%"
    ],
    "correct": 2,
    "explanation": ".96×1.02−1=−.0208.|.96×1.02−1=−.0208."
  },
  {
    "id": "q2027-fsa12-34",
    "los": 4,
    "question": "Price10.4, unit cost6.6. Gross margin?|Price10.4, unit cost6.6. Gross margin?",
    "options": [
      "36.54%|36.54%",
      "40%|40%",
      "37.74%|37.74%"
    ],
    "correct": 0,
    "explanation": "(10.4−6.6)/10.4≈36.54%.|(10.4−6.6)/10.4≈36.54%."
  },
  {
    "id": "q2027-fsa12-35",
    "los": 4,
    "question": "Cost6.6, target margin40%. Price?|Cost6.6, target margin40%. Price?",
    "options": [
      "10.6|10.6",
      "11|11",
      "9.24|9.24"
    ],
    "correct": 1,
    "explanation": "6.6/(1−.4)=11.|6.6/(1−.4)=11."
  },
  {
    "id": "q2027-fsa12-36",
    "los": 4,
    "question": "Δprice.4, Δcost.6. Dollar pass-through?|Δprice.4, Δcost.6. Dollar pass-through?",
    "options": [
      "150%|150%",
      "40%|40%",
      "66.67%|66.67%"
    ],
    "correct": 2,
    "explanation": ".4/.6≈66.67%.|.4/.6≈66.67%."
  },
  {
    "id": "q2027-fsa12-37",
    "los": 4,
    "question": "CPI có luôn là output price index doanh nghiệp?|Is CPI always the firm's output price index?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Nếu công ty lớn|If large"
    ],
    "correct": 0,
    "explanation": "Match relevant price exposure.|Match relevant price exposure."
  },
  {
    "id": "q2027-fsa12-38",
    "los": 4,
    "question": "Inflation giảm từ6% xuống3% vẫn dương gọi là?|Inflation falls from6% to3%, still positive?",
    "options": [
      "Deflation|Deflation",
      "Disinflation|Disinflation",
      "Recession|Recession"
    ],
    "correct": 1,
    "explanation": "Price level vẫn tăng.|Price level still rises."
  },
  {
    "id": "q2027-fsa12-39",
    "los": 5,
    "question": "Explicit horizon nên kết thúc khi nào?|When should explicit horizon end?",
    "options": [
      "Luôn 5 năm|Always five years",
      "Ngay khi sales tăng|As soon as sales grow",
      "Khi assumptions đạt trạng thái bền vững có cơ sở|When supported normalized assumptions are reached"
    ],
    "correct": 2,
    "explanation": "Xét business cycle và competitive position.|Consider cycle and competitive position."
  },
  {
    "id": "q2027-fsa12-40",
    "los": 5,
    "question": "Cyclical peak margins nên dùng mãi trong terminal?|Perpetuate cyclical peak margins in terminal?",
    "options": [
      "Không|No",
      "Có|Yes",
      "Nếu EPS cao|If EPS high"
    ],
    "correct": 0,
    "explanation": "Normalize across cycle.|Normalize across cycle."
  },
  {
    "id": "q2027-fsa12-41",
    "los": 5,
    "question": "Stable g3%, incremental ROIC12%. Reinvestment rate?|Stable g3%, incremental ROIC12%. Reinvestment rate?",
    "options": [
      "4%|4%",
      "25%|25%",
      "36%|36%"
    ],
    "correct": 1,
    "explanation": ".03/.12=.25.|.03/.12=.25."
  },
  {
    "id": "q2027-fsa12-42",
    "los": 5,
    "question": "Next NOPAT100, stable reinvestment25%. FCFF?|Next NOPAT100, stable reinvestment25%. FCFF?",
    "options": [
      "100|100",
      "25|25",
      "75|75"
    ],
    "correct": 2,
    "explanation": "100×(1−.25)=75.|100×(1−.25)=75."
  },
  {
    "id": "q2027-fsa12-43",
    "los": 5,
    "question": "Next FCFF75, WACC9%, g3%. Terminal value at horizon?|Next FCFF75, WACC9%, g3%. Terminal value at horizon?",
    "options": [
      "1250|1250",
      "833.33|833.33",
      "750|750"
    ],
    "correct": 0,
    "explanation": "75/(.09−.03)=1250.|75/(.09−.03)=1250."
  },
  {
    "id": "q2027-fsa12-44",
    "los": 5,
    "question": "Gordon formula WACC≤g. Appropriate action?|Gordon formula WACC≤g. Appropriate action?",
    "options": [
      "Use negative TV|Use negative TV",
      "Reassess assumptions|Reassess assumptions",
      "Set TV=0|Set TV=0"
    ],
    "correct": 1,
    "explanation": "Không hội tụ theo Gordon.|Gordon model does not converge."
  },
  {
    "id": "q2027-fsa12-45",
    "los": 5,
    "question": "TV ở cuối horizon khi tính PV t0 phải?|Terminal value at horizon in present valuation?",
    "options": [
      "Add without discount|Add without discount",
      "Multiply by g|Multiply by g",
      "Discount to t0|Discount to t0"
    ],
    "correct": 2,
    "explanation": "Match discount rate and horizon.|Match discount rate and horizon."
  },
  {
    "id": "q2027-fsa12-46",
    "los": 5,
    "question": "NI scenarios40/72/100, weights.25/.5/.25. Expected NI?|NI scenarios40/72/100, weights.25/.5/.25. Expected NI?",
    "options": [
      "71|71",
      "72|72",
      "70|70"
    ],
    "correct": 0,
    "explanation": ".25×40+.5×72+.25×100=71.|.25×40+.5×72+.25×100=71."
  }
]];
  financialModeling.refs=[...new Set([...(financialModeling.refs||[]),"fsaModeling","fsaModelingPSM"])];
  // Batch 23: firm and market structures.
  sources.econFirm=["CFA Institute · Firm and market structures","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/firm-market-structures"];
  const econFirm=chapters.economics['market-structure'];
  econFirm.sections.push(...[
  {
    "title": "1.1 — Nền tảng cầu và cung|1.1 — Demand and supply",
    "text": "Giữ các yếu tố khác không đổi: own-price change gây movement trên đường demand, còn income, preferences, substitute/complement price gây shift. Market demand là tổng horizontal của lượng cầu cá nhân tại mỗi giá. Supply dịch khi input cost, technology hoặc số firms đổi. Với Qd=100−2P, Qs=10+P, equilibrium P30, Q40. Price ceiling20 nếu binding → Qd60, Qs30, shortage30; không tự suy toàn bộ 60 đơn vị được mua.|Holding other factors fixed, an own-price change moves along demand; income, preferences and related prices shift it. Market demand sums individual quantities at each price. Supply shifts with input costs, technology or firm counts. Qd=100−2P and Qs=10+P imply equilibrium P30, Q40. A binding ceiling20 creates demand60, supply30 and shortage30, not 60 completed trades."
  },
  {
    "title": "1.2 — Elasticities|1.2 — Elasticities",
    "text": "Point own-price elasticity Ed=(dQ/dP)×P/Q, thường âm; dùng magnitude để phân loại elastic (>1), unit (=1), inelastic (<1). Midpoint elasticity dùng ΔQ/average Q chia ΔP/average P. P10→12, Q100→80: midpoint Ed=(−20/90)/(2/11)=−1.222. Cross elasticity dQx/dPy×Py/Qx dương thường substitutes, âm complements; income elasticity dQ/dI×I/Q dương normal, âm inferior. Đây là local/arc measures, không đồng nghĩa slope.|Point own-price elasticity Ed=(dQ/dP)×P/Q, usually negative; absolute magnitude classifies elastic (>1), unit (=1), or inelastic (<1). Midpoint elasticity uses changes relative to average values. P10→12 and Q100→80 give (−20/90)/(2/11)=−1.222. Positive cross elasticity generally indicates substitutes and negative complements; positive income elasticity indicates normal goods and negative inferior goods. Elasticity is not slope."
  },
  {
    "title": "1.3 — Revenue, MR và elasticity|1.3 — Revenue and marginal revenue",
    "text": "TR=P(Q)×Q; AR=TR/Q=P cho uniform pricing, MR=dTR/dQ=P+Q×dP/dQ. Nếu inverse demand P=100−2Q, TR=100Q−2Q², MR=100−4Q. MR=P(1+1/Ed) khi demand differentiable và Ed signed khác0. Với Q20, P60, Ed=−1.5, MR20. Elastic demand làm MR dương; unit elastic MR0; inelastic MR âm. Revenue maximization MR0 khác profit maximization MR=MC; discrete quantity kiểm incremental TR và TC.|TR=P(Q)Q; AR=TR/Q=P under uniform pricing; MR=dTR/dQ=P+Q×dP/dQ. P=100−2Q gives TR=100Q−2Q² and MR=100−4Q. MR=P(1+1/Ed) with differentiable demand and nonzero signed Ed. At Q20, P60, Ed=−1.5 and MR20. MR is positive on elastic demand, zero at unit elasticity, negative on inelastic demand. Revenue maximization differs from profit maximization; compare incremental revenue and costs for discrete output."
  },
  {
    "title": "1.4 — Production function|1.4 — Production function",
    "text": "Short run có ít nhất một input cố định; long run mọi input có thể điều chỉnh. Total product TP=Q(L); average product AP=Q/L; marginal product MP=ΔQ/ΔL hoặc derivative. Labor 1,2,3,4 tạo output10,24,36,44 → MP10,14,12,8, AP10,12,12,11. Diminishing marginal returns xuất hiện khi MP giảm với capital cố định, khác diseconomies of scale khi tất cả inputs thay đổi. Nếu wage w cố định và labor là variable input duy nhất, MC=w/MPL khi MPL dương; MP giảm thì MC tăng.|At least one input is fixed in the short run; all inputs can adjust in the long run. TP=Q(L), AP=Q/L and MP=ΔQ/ΔL or derivative. Labor1,2,3,4 produces10,24,36,44: MP10,14,12,8 and AP10,12,12,11. Diminishing marginal returns occur with fixed capital, unlike diseconomies of scale with all inputs adjustable. With constant wage and labor as the only variable input, MC=w/MPL when MPL is positive."
  },
  {
    "title": "1.5 — Cost curves và opportunity cost|1.5 — Cost curves",
    "text": "TC=FC+VC; AFC=FC/Q; AVC=VC/Q; ATC=TC/Q=AFC+AVC; MC=dTC/dQ=dVC/dQ khi FC constant. MC thấp hơn average kéo average xuống, cao hơn kéo lên; giao tại interior minimum differentiable. Economic cost gồm explicit cost và implicit opportunity cost (owner time, capital). TR200, explicit150, implicit30 → accounting profit50 (giả định explicit=accounting expenses), economic profit20. Zero economic profit vẫn trả đủ normal return; sunk cost không ảnh hưởng quyết định incremental.|TC=FC+VC; AFC=FC/Q; AVC=VC/Q; ATC=AFC+AVC; MC=dTC/dQ=dVC/dQ with constant fixed cost. MC below an average pulls it down, above pulls it up; they intersect at a differentiable interior minimum. Economic cost includes explicit and implicit opportunity costs. TR200, explicit150 and implicit30 give accounting profit50 under simplified assumptions and economic profit20. Zero economic profit covers normal return; sunk costs do not affect incremental decisions."
  },
  {
    "title": "1.6 — Quy tắc tối ưu và kiểm nghiệm|1.6 — Profit optimization",
    "text": "π(Q)=TR−TC; interior candidate MR=MC; second-order sufficient condition dMR/dQ−dMC/dQ<0. Không chọn giao điểm sai hướng hoặc giả định nghiệm interior luôn tồn tại: so candidates, capacity boundary và Q=0. Với P=40, TC=100+10Q+Q²: MC=10+2Q, Q*=15, TR600, TC475, profit125. Nếu capacity10, tối ưu Q10, profit100. Với nonconvex costs có thể nhiều local maxima; kiểm global profit.|Profit=TR−TC; an interior candidate satisfies MR=MC, with dMR/dQ−dMC/dQ<0 sufficient for a strict local maximum. Compare candidates, capacity boundaries and Q=0. P40 and TC=100+10Q+Q² give MC=10+2Q, Q*=15, TR600, TC475, profit125. Capacity10 implies Q10 and profit100. Nonconvex costs may have multiple local maxima; compare global profits."
  },
  {
    "title": "1.7 — Breakeven và shutdown cạnh tranh hoàn hảo|1.7 — Competitive breakeven and shutdown",
    "text": "Trong short run fixed cost sunk, firm sản xuất nếu max(TR−VC)≥0, tương đương P≥min AVC cho price taker. Breakeven long-run benchmark của short-run curve là P=min ATC; tại chosen Q, profit0 nếu P=ATC. TC=100+20Q−2Q²+0.1Q³, Q≥0: AVC=20−2Q+.1Q²; min AVC tại Q10, P10; ATC min tại Q≈12.972 (giải .2Q−2−100/Q²=0; khoảng 12.972), P≈18.5922. Tại P10, Q10 và shutdown đều cho loss100. P dưới10 → shutdown. Giữa thresholds có thể operate lỗ nhưng bù một phần sunk FC. Long run exit nếu không thể cover toàn bộ economic cost tại feasible scale.|With sunk fixed costs in the short run, operate if max(TR−VC)≥0, equivalent to P≥min AVC for a price taker. Zero profit at chosen output means P=ATC; min ATC is the break-even price for this cost curve. TC=100+20Q−2Q²+.1Q³ gives AVC=20−2Q+.1Q², minimum at Q10 and P10; ATC minimum occurs near Q12.972 and P18.59 (solve .2Q−2−100/Q²=0). At P10 both Q10 and shutdown lose100. Below10 shut down. Between thresholds production can cover part of sunk FC. Long-run exit depends on covering all economic costs at feasible scale."
  },
  {
    "title": "1.8 — Shutdown trong imperfect competition|1.8 — Shutdown under imperfect competition",
    "text": "Đường cầu downward sloping: chọn Q tối ưu MR=MC rồi so TR với avoidable cost tại các feasible Q; P(Q*)≥AVC(Q*) là check tại output khi FC sunk, không dùng market price exogenous. P=50−Q, VC=10Q, FC500 sunk: Q20, P30, TR600, VC200, profit−100; shutdown loss−500, nên operate. Nếu avoidable fixed cost450 phải trả chỉ khi hoạt động, contribution400 không đủ → shutdown tốt hơn. Long-run entry/exit và contract obligations cần xem riêng.|A downward-sloping demand firm chooses candidate output using MR=MC, then compares revenue with avoidable costs across feasible outputs. P(Q*)≥AVC(Q*) is a check at output when all fixed costs are sunk, not an exogenous-price rule. P=50−Q, VC=10Q, sunk FC500 gives Q20, P30, TR600, VC200, profit−100 versus shutdown−500. If 450 fixed cost is avoidable only by shutting down, contribution400 is insufficient. Assess long-run entry/exit and contractual commitments separately."
  },
  {
    "title": "1.9 — Economies và diseconomies of scale|1.9 — Scale economies",
    "text": "LRAC là minimum unit cost tại mỗi Q khi mọi inputs điều chỉnh; economies of scale nếu LRAC giảm, constant nếu phẳng, diseconomies nếu tăng. Minimum efficient scale (MES) là output thấp nhất đạt minimum LRAC. Specialized labor, fixed setup spread, procurement và technology có thể giảm cost; coordination/bureaucracy có thể tăng. Returns to scale là production concept: scale all inputs theo factor k, so output với k; liên hệ cost khi input prices fixed. Không nhầm learning curve (cumulative experience) hoặc economies of scope (joint production).|LRAC is minimum unit cost at each output with all inputs adjustable. Falling, flat and rising LRAC indicate economies, constant and diseconomies of scale. MES is the smallest output achieving minimum LRAC. Specialization, setup spreading, procurement and technology can reduce costs; coordination can raise them. Returns to scale concerns output when all inputs scale together, related to cost under fixed input prices. Distinguish learning effects and economies of scope."
  },
  {
    "title": "1.10 — Bốn cấu trúc thị trường|1.10 — Four market structures",
    "text": "Perfect competition: nhiều firms nhỏ, homogeneous products, low entry barriers, price taker. Monopolistic competition: nhiều differentiated firms, relatively low entry barriers, downward firm demand. Oligopoly: ít firms đáng kể, strategic interdependence, barriers có thể cao, homogeneous hoặc differentiated. Pure monopoly: một seller trong relevant market, significant entry barriers, no close substitute. Market boundaries quan trọng: một hãng duy nhất trong địa phương chưa chắc monopoly nếu substitutes/imports cạnh tranh. Real markets nằm giữa ideal types.|Perfect competition has many small firms, homogeneous products, low entry barriers and price taking. Monopolistic competition has many differentiated firms, relatively low barriers and downward firm demand. Oligopoly has a few significant interdependent firms and potentially high barriers, with homogeneous or differentiated goods. Pure monopoly has one seller in a relevant market, significant entry barriers and no close substitutes. Market definition matters, including imports and substitutes. Real markets lie between ideal types."
  },
  {
    "title": "1.11 — Perfect competition short và long run|1.11 — Competitive equilibrium",
    "text": "Market supply/demand quyết định P; firm demand horizontal, MR=AR=P. Firm short-run supply là rising MC segment trên min AVC theo convex standard assumptions; market supply cộng ngang. Entry nếu economic profit dương, exit nếu âm; trong long-run competitive equilibrium với identical firms, free entry/exit và constant input prices, P=MR=MC=min LRAC, economic profit0. Accounting profit có thể dương. Không suy market supply always horizontal: industry input costs có thể đổi theo expansion.|Market demand and supply determine P; firm demand is horizontal and MR=AR=P. Under standard convex costs, short-run firm supply is rising MC above minimum AVC; market supply sums quantities. Entry follows positive economic profit and exit negative profit. With identical firms, free entry/exit and constant input prices, long-run equilibrium has P=MR=MC=min LRAC and zero economic profit. Accounting profit can remain positive. Industry supply need not be horizontal if input costs change."
  },
  {
    "title": "1.12 — Monopolistic competition short run|1.12 — Differentiated competition",
    "text": "Firm demand downward do differentiation; MR dưới P. P=80−Q, TC=100+20Q: MR80−2Q, MC20 → Q30, P50, profit=1500−700=800. Không lấy P=MC để maximize private profit. Marketing, service, quality và branding có thể shift demand hoặc giảm elasticity, nhưng tăng expense. Price discrimination chỉ khi ability to segment, prevent resale và lawful; so incremental benefit/cost, không đơn thuần tăng price.|Differentiation gives downward-sloping demand and MR below P. P=80−Q and TC=100+20Q imply MR80−2Q, MC20, Q30, P50 and profit800. P=MC is not the private profit-maximizing rule. Marketing, service and quality may shift demand or reduce elasticity but cost money. Price discrimination requires segmentation, resale constraints and legality; evaluate incremental benefits and costs."
  },
  {
    "title": "1.13 — Monopolistic competition long run|1.13 — Long-run differentiated equilibrium",
    "text": "Entry làm residual demand mỗi firm dịch/đổi elasticity cho tới tangency với ATC trong standard free-entry equilibrium: P=ATC, MR=MC, economic profit0, P>MC và thường Q<minimum ATC output (excess capacity). Ví dụ TC=100+10Q+Q², demand P=50−2Q: Q*=20/3≈6.667, profit≈33.333; entry làm demand intercept giảm tới a=10+2√300≈44.641, Q=√(100/3)≈5.774, P≈33.094=ATC. Tại Q này min ATC ở Q10, nên excess capacity. Đây là stylized model, differentiation và entry barriers thực tế thay đổi kết quả.|Entry shifts residual demand until tangency with ATC in the standard free-entry equilibrium: P=ATC, MR=MC, zero economic profit, P>MC and usually output below minimum ATC (excess capacity). TC=100+10Q+Q² and P=50−2Q give Q*=20/3≈6.667 and profit≈33.333. Entry lowers intercept to 10+2√300≈44.641, Q=√(100/3)≈5.774 and P≈33.094=ATC. Minimum ATC is at Q10, so capacity is underused. This is a stylized model."
  },
  {
    "title": "1.14 — Pure monopoly và welfare|1.14 — Monopoly and welfare",
    "text": "P=100−2Q, MC20 constant, FC0: monopoly MR100−4Q=20 → Q20, P60, profit800. Competitive benchmark P=MC20, Q40. Consumer surplus monopoly=.5×(100−60)×20=400; competitive=.5×80×40=1600; monopoly producer surplus800, deadweight loss400. Monopoly không có unique supply curve độc lập demand. Natural monopoly khi relevant market demand nằm trong falling average cost range; marginal-cost regulation có thể không cover ATC; average-cost pricing và subsidies có trade-offs.|P=100−2Q, constant MC20 and zero FC: monopoly chooses Q20, P60 and profit800. Competitive benchmark P20, Q40. Monopoly consumer surplus400, competitive consumer surplus1600; monopoly producer surplus800 and deadweight loss400. Monopoly has no unique demand-independent supply curve. Natural monopoly can occur where demand lies in the falling average-cost range; marginal-cost regulation may not cover ATC, while average-cost pricing and subsidies involve trade-offs."
  },
  {
    "title": "1.15 — Oligopoly: strategic interdependence|1.15 — Oligopoly strategy",
    "text": "Không có một universal oligopoly supply curve hay optimal price/output; kết quả phụ thuộc assumptions về strategic variables, timing, differentiation và capacity. Cournot quantity simultaneous, Bertrand price simultaneous, Stackelberg quantity leader/follower, kinked demand giải thích price rigidity. Payoff matrix: hai firms cooperate trong một ví dụ lý thuyết nhận (8,8), một firm defect khi kia cooperate (12,2) hoặc (2,12), cả hai defect (4,4). Defect là dominant action, (4,4) Nash equilibrium; joint optimum khác individual equilibrium. Collusion thực tế có thể bất hợp pháp; đây là phân tích kinh tế, không phải hướng dẫn phối hợp giá.|Oligopoly has no universal supply curve or outcome; strategic variables, timing, differentiation and capacity matter. Cournot uses simultaneous quantities, Bertrand simultaneous prices, Stackelberg quantity leadership and kinked demand price rigidity. Illustrative payoffs: mutual cooperation(8,8), unilateral defection(12,2)/(2,12), mutual defection(4,4). Defection dominates and (4,4) is Nash equilibrium, distinct from joint optimum. Actual collusion may be unlawful; this is economic analysis."
  },
  {
    "title": "1.16 — Cournot duopoly|1.16 — Cournot duopoly",
    "text": "Inverse demand P=100−Q, Q=q1+q2, constant MC20, FC0. Firm1 profit=(80−q1−q2)q1; best response q1=(80−q2)/2 nếu positive. Firm2 đối xứng. Nash q1=q2=80/3≈26.667, Q≈53.333, P≈46.667, mỗi profit≈711.111. Monopoly Q40 P60; competitive benchmark Q80 P20. General symmetric n firms, P=a−bQ, MC=c: qi=(a−c)/(b(n+1)), P=(a+nc)/(n+1), nếu a>c và unconstrained. Kết quả chỉ đúng assumptions này.|Inverse demand P=100−Q, Q=q1+q2, constant MC20 and no FC. Firm1 profit=(80−q1−q2)q1, so best response q1=(80−q2)/2 if positive; firm2 symmetric. Nash q1=q2=80/3≈26.667, total≈53.333, P≈46.667 and profit≈711.111 each. Monopoly Q40 P60; competitive Q80 P20. For symmetric n firms, P=a−bQ and MC=c, qi=(a−c)/(b(n+1)), P=(a+nc)/(n+1) if a>c and unconstrained. Results depend on assumptions."
  },
  {
    "title": "1.17 — Bertrand và Stackelberg|1.17 — Price and leadership models",
    "text": "Bertrand homogeneous goods, identical constant MC20, unlimited capacity, one-shot simultaneous prices: standard equilibrium P=20; differentiation, capacity limits, asymmetric costs hoặc repeated games thay đổi. Stackelberg dùng cùng Cournot demand nhưng leader chọn q1 trước, follower phản ứng (80−q1)/2. Leader maximize (40−.5q1)q1 → q1=40, q2=20, P40, profit leader800, follower400. Không dùng kết quả này cho price leadership hay bất kỳ ngành thực tế nếu assumptions không đúng.|Homogeneous Bertrand competition with identical constant MC20, unlimited capacity and simultaneous one-shot pricing yields P20; differentiation, capacity, asymmetric costs or repeated interactions alter results. Stackelberg with the same quantity demand has follower response (80−q1)/2; leader maximizes (40−.5q1)q1, choosing40, follower20, P40, profits800 and400. This is quantity leadership, not a general result for real industries."
  },
  {
    "title": "1.18 — Kinked demand và pricing strategy|1.18 — Kinked demand and pricing",
    "text": "Kinked demand giả định rivals ít match price increases (upper segment elastic) nhưng match cuts (lower segment less elastic); MR discontinuity tại kink, MC đổi trong gap có thể không đổi P,Q. Ví dụ P=60−Q khi Q≤20, P=80−2Q khi Q≥20: kink Q20,P40; MR bên trái20, bên phải0. MC10 hoặc15 nằm gap, tối ưu Q20 trong model; không giải thích initial price và không đảm bảo price rigidity thực tế. Differentiation, capacity, entry, reactions và regulations chi phối pricing; mô hình là conditional.|Kinked demand assumes rivals do not match price rises (more elastic upper segment) but match cuts (less elastic lower segment), producing an MR gap. P=60−Q for Q≤20 and P=80−2Q for Q≥20 creates kink Q20,P40; left MR20, right MR0. MC10 or15 within the gap leaves output20 in this model. It does not determine the initial price or guarantee actual rigidity. Pricing depends on differentiation, capacity, entry, reactions and regulation."
  },
  {
    "title": "1.19 — Concentration measures|1.19 — Concentration metrics",
    "text": "CR_k=sum k largest market shares. HHI=sum all shares squared: percent scale 0–10000; fractional scale 0–1. Shares40,30,20,10% → CR3=90%, HHI=3000 (fraction .30). Merger of 20% and10% changes HHI by 2×20×10=400 to3400 assuming other shares unchanged. Equal n firms HHI=10000/n. HHI nhạy với large firms, CR bỏ phân bố bên ngoài top k. Không tự kết luận monopoly hay legal violation; relevant market, potential entrants, imports, substitution, time, local concentration, capacity và data quality quan trọng. Legal thresholds vary by jurisdiction/time.|CR_k sums the k largest market shares. HHI sums every squared share: percent scale 0–10000 or fractional scale 0–1. Shares40,30,20,10% imply CR3=90% and HHI3000 (.30). Combining 20% and10% raises HHI by400 to3400 holding other shares fixed. Equal n firms give10000/n. HHI emphasizes large firms; CR ignores the distribution outside top k. Neither establishes monopoly or legal violation: market boundaries, entrants, imports, substitution, timing, local concentration and data quality matter."
  },
  {
    "title": "1.20 — Integrated investment case|1.20 — Investment application",
    "text": "Doanh nghiệp packaging P10, Q100, unit VC6, FC250 → profit150. Rival entry làm P giảm5% và Q giảm10%: TR855, VC540, FC250 →65 (−56.67%). Nếu FC là sunk trong short run, contribution315 vẫn dương; long-run phải kiểm reinvestment, economic cost, entry và differentiation. Model valuation không extrapolate peak margins vô hạn; forecast share, price, volume, input cost, scale, CapEx và terminal return. Một firm với HHI ngành cao vẫn có thể chịu buyer power và substitutes. Mọi số liệu giả định; legal pricing/competition rules không được thay bằng screening ratios.|Packaging firm P10, Q100, unit VC6 and FC250 earns150. Rival entry reduces P5% and Q10%: revenue855, VC540 and FC250 give65 (−56.67%). If FC is sunk in the short run, contribution315 remains positive; long-run viability requires reinvestment, economic costs, entry and differentiation analysis. Forecast share, prices, volume, costs, scale, investment and terminal returns rather than perpetuating peak margins. High industry HHI does not eliminate buyer power or substitutes. Figures are hypothetical; legal rules are not replaced by screens."
  }
]);
  econFirm.practice=[...(econFirm.practice||[]),...[
  {
    "id": "q2027-econ1-01",
    "los": 1,
    "question": "Qd=100−2P, Qs=10+P. Equilibrium P?|Qd=100−2P, Qs=10+P. Equilibrium P?",
    "options": [
      "30|30",
      "40|40",
      "20|20"
    ],
    "correct": 0,
    "explanation": "100−2P=10+P.|100−2P=10+P."
  },
  {
    "id": "q2027-econ1-02",
    "los": 1,
    "question": "P10→12, Q100→80. Midpoint Ed?|P10→12, Q100→80. Midpoint Ed?",
    "options": [
      "−1|−1",
      "−1.222|−1.222",
      "−2|−2"
    ],
    "correct": 1,
    "explanation": "(−20/90)/(2/11).|(−20/90)/(2/11)."
  },
  {
    "id": "q2027-econ1-03",
    "los": 1,
    "question": "Labor2 output24, labor3 output36. MP?|Labor2 output24, labor3 output36. MP?",
    "options": [
      "36|36",
      "18|18",
      "12|12"
    ],
    "correct": 2,
    "explanation": "36−24=12.|36−24=12."
  },
  {
    "id": "q2027-econ1-04",
    "los": 1,
    "question": "TR200, explicit150, implicit30. Economic profit?|TR200, explicit150, implicit30. Economic profit?",
    "options": [
      "20|20",
      "50|50",
      "80|80"
    ],
    "correct": 0,
    "explanation": "200−150−30=20.|200−150−30=20."
  },
  {
    "id": "q2027-econ1-05",
    "los": 1,
    "question": "FC100, VC200, Q20. ATC?|FC100, VC200, Q20. ATC?",
    "options": [
      "10|10",
      "15|15",
      "5|5"
    ],
    "correct": 1,
    "explanation": "300/20=15.|300/20=15."
  },
  {
    "id": "q2027-econ1-06",
    "los": 1,
    "question": "P40, TC=100+10Q+Q². Optimal Q unconstrained?|P40, TC=100+10Q+Q². Optimal Q unconstrained?",
    "options": [
      "30|30",
      "10|10",
      "15|15"
    ],
    "correct": 2,
    "explanation": "40=10+2Q.|40=10+2Q."
  },
  {
    "id": "q2027-econ1-07",
    "los": 1,
    "question": "Cùng case, capacity10. Profit?|Same case, capacity10. Profit?",
    "options": [
      "100|100",
      "125|125",
      "0|0"
    ],
    "correct": 0,
    "explanation": "400−(100+100+100)=100.|400−(100+100+100)=100."
  },
  {
    "id": "q2027-econ1-08",
    "los": 1,
    "question": "Sunk FC100, TR60, VC45 at optimal positive Q. Operate or shut down?|Sunk FC100, TR60, VC45 at optimal positive Q. Operate or shut down?",
    "options": [
      "Shutdown|Shutdown",
      "Operate|Operate",
      "Indifferent|Indifferent"
    ],
    "correct": 1,
    "explanation": "Contribution15 reduces loss.|Contribution15 reduces loss."
  },
  {
    "id": "q2027-econ1-09",
    "los": 1,
    "question": "P below minimum AVC for price taker, all FC sunk. Action?|P below minimum AVC for price taker, all FC sunk. Action?",
    "options": [
      "Increase output|Increase output",
      "Exit immediately forever|Exit immediately forever",
      "Short-run shutdown|Short-run shutdown"
    ],
    "correct": 2,
    "explanation": "No output covers variable costs.|No output covers variable costs."
  },
  {
    "id": "q2027-econ1-10",
    "los": 1,
    "question": "P=ATC at chosen positive Q. Economic profit?|P=ATC at chosen positive Q. Economic profit?",
    "options": [
      "0|0",
      "Positive|Positive",
      "Negative|Negative"
    ],
    "correct": 0,
    "explanation": "TR=TC.|TR=TC."
  },
  {
    "id": "q2027-econ1-11",
    "los": 1,
    "question": "LRAC giảm khi Q tăng?|LRAC falls as Q rises?",
    "options": [
      "Diminishing marginal returns|Diminishing marginal returns",
      "Economies of scale|Economies of scale",
      "Diseconomies|Diseconomies"
    ],
    "correct": 1,
    "explanation": "All inputs adjustable.|All inputs adjustable."
  },
  {
    "id": "q2027-econ1-12",
    "los": 1,
    "question": "MP giảm khi labor tăng và capital fixed?|MP declines as labor rises at fixed capital?",
    "options": [
      "Economies of scope|Economies of scope",
      "Increasing returns to scale|Increasing returns to scale",
      "Diminishing marginal returns|Diminishing marginal returns"
    ],
    "correct": 2,
    "explanation": "One input varies.|One input varies."
  },
  {
    "id": "q2027-econ1-13",
    "los": 2,
    "question": "Homogeneous goods, many small firms, low barriers?|Homogeneous goods, many small firms, low barriers?",
    "options": [
      "Perfect competition|Perfect competition",
      "Monopoly|Monopoly",
      "Oligopoly|Oligopoly"
    ],
    "correct": 0,
    "explanation": "Price takers.|Price takers."
  },
  {
    "id": "q2027-econ1-14",
    "los": 2,
    "question": "Many differentiated sellers, low barriers?|Many differentiated sellers, low barriers?",
    "options": [
      "Perfect competition|Perfect competition",
      "Monopolistic competition|Monopolistic competition",
      "Pure monopoly|Pure monopoly"
    ],
    "correct": 1,
    "explanation": "Differentiation plus entry.|Differentiation plus entry."
  },
  {
    "id": "q2027-econ1-15",
    "los": 2,
    "question": "Few strategically interdependent firms?|Few strategically interdependent firms?",
    "options": [
      "Pure monopoly|Pure monopoly",
      "Perfect competition|Perfect competition",
      "Oligopoly|Oligopoly"
    ],
    "correct": 2,
    "explanation": "Rival decisions matter.|Rival decisions matter."
  },
  {
    "id": "q2027-econ1-16",
    "los": 2,
    "question": "Single seller, no close substitute, substantial barriers?|Single seller, no close substitute, substantial barriers?",
    "options": [
      "Pure monopoly|Pure monopoly",
      "Monopolistic competition|Monopolistic competition",
      "Perfect competition|Perfect competition"
    ],
    "correct": 0,
    "explanation": "Within relevant market.|Within relevant market."
  },
  {
    "id": "q2027-econ1-17",
    "los": 2,
    "question": "Price taker: MR equals?|Price taker: MR equals?",
    "options": [
      "ATC always|ATC always",
      "P|P",
      "Zero|Zero"
    ],
    "correct": 1,
    "explanation": "Firm demand horizontal.|Firm demand horizontal."
  },
  {
    "id": "q2027-econ1-18",
    "los": 2,
    "question": "Competitive free entry long-run standard case economic profit?|Competitive free entry long-run standard case economic profit?",
    "options": [
      "Positive always|Positive always",
      "Negative always|Negative always",
      "Zero|Zero"
    ],
    "correct": 2,
    "explanation": "Normal profit included in costs.|Normal profit included in costs."
  },
  {
    "id": "q2027-econ1-19",
    "los": 2,
    "question": "P=100−2Q, MC20. Monopoly output?|P=100−2Q, MC20. Monopoly output?",
    "options": [
      "20|20",
      "40|40",
      "60|60"
    ],
    "correct": 0,
    "explanation": "100−4Q=20.|100−4Q=20."
  },
  {
    "id": "q2027-econ1-20",
    "los": 2,
    "question": "Same case monopoly price?|Same case monopoly price?",
    "options": [
      "20|20",
      "60|60",
      "40|40"
    ],
    "correct": 1,
    "explanation": "100−2×20=60.|100−2×20=60."
  },
  {
    "id": "q2027-econ1-21",
    "los": 3,
    "question": "P=80−Q, TC=100+20Q. MR?|P=80−Q, TC=100+20Q. MR?",
    "options": [
      "80−Q|80−Q",
      "20|20",
      "80−2Q|80−2Q"
    ],
    "correct": 2,
    "explanation": "Differentiate TR.|Differentiate TR."
  },
  {
    "id": "q2027-econ1-22",
    "los": 3,
    "question": "Same differentiated firm optimal Q?|Same differentiated firm optimal Q?",
    "options": [
      "30|30",
      "60|60",
      "20|20"
    ],
    "correct": 0,
    "explanation": "80−2Q=20.|80−2Q=20."
  },
  {
    "id": "q2027-econ1-23",
    "los": 3,
    "question": "Same case price?|Same case price?",
    "options": [
      "30|30",
      "50|50",
      "20|20"
    ],
    "correct": 1,
    "explanation": "80−30=50.|80−30=50."
  },
  {
    "id": "q2027-econ1-24",
    "los": 3,
    "question": "Same case economic profit?|Same case economic profit?",
    "options": [
      "900|900",
      "1500|1500",
      "800|800"
    ],
    "correct": 2,
    "explanation": "1500−700=800.|1500−700=800."
  },
  {
    "id": "q2027-econ1-25",
    "los": 3,
    "question": "Standard long-run monopolistic competition relation?|Standard long-run monopolistic competition relation?",
    "options": [
      "P=ATC>MC|P=ATC>MC",
      "P=MC=ATC always|P=MC=ATC always",
      "P<MC always|P<MC always"
    ],
    "correct": 0,
    "explanation": "Entry eliminates economic profit, markup remains.|Entry eliminates economic profit, markup remains."
  },
  {
    "id": "q2027-econ1-26",
    "los": 3,
    "question": "Excess capacity refers to?|Excess capacity refers to?",
    "options": [
      "Output above min ATC|Output above min ATC",
      "Output below min ATC quantity|Output below min ATC quantity",
      "Zero output|Zero output"
    ],
    "correct": 1,
    "explanation": "Tangency on falling ATC in standard model.|Tangency on falling ATC in standard model."
  },
  {
    "id": "q2027-econ1-27",
    "los": 4,
    "question": "P=100−q1−q2, MC20. Firm1 Cournot reaction?|P=100−q1−q2, MC20. Firm1 Cournot reaction?",
    "options": [
      "q1=80−q2|q1=80−q2",
      "q1=q2|q1=q2",
      "q1=(80−q2)/2|q1=(80−q2)/2"
    ],
    "correct": 2,
    "explanation": "First-order profit condition.|First-order profit condition."
  },
  {
    "id": "q2027-econ1-28",
    "los": 4,
    "question": "Same symmetric duopoly each output?|Same symmetric duopoly each output?",
    "options": [
      "26.667|26.667",
      "40|40",
      "20|20"
    ],
    "correct": 0,
    "explanation": "80/3.|80/3."
  },
  {
    "id": "q2027-econ1-29",
    "los": 4,
    "question": "Same case price?|Same case price?",
    "options": [
      "20|20",
      "46.667|46.667",
      "60|60"
    ],
    "correct": 1,
    "explanation": "100−160/3.|100−160/3."
  },
  {
    "id": "q2027-econ1-30",
    "los": 4,
    "question": "Homogeneous Bertrand identical MC20, unlimited capacity. P?|Homogeneous Bertrand identical MC20, unlimited capacity. P?",
    "options": [
      "60|60",
      "46.667|46.667",
      "20|20"
    ],
    "correct": 2,
    "explanation": "Standard price equilibrium at MC.|Standard price equilibrium at MC."
  },
  {
    "id": "q2027-econ1-31",
    "los": 4,
    "question": "Stackelberg same demand and MC, leader Q?|Stackelberg same demand and MC, leader Q?",
    "options": [
      "40|40",
      "26.667|26.667",
      "20|20"
    ],
    "correct": 0,
    "explanation": "Maximize (40−.5q)q.|Maximize (40−.5q)q."
  },
  {
    "id": "q2027-econ1-32",
    "los": 4,
    "question": "Same Stackelberg follower Q?|Same Stackelberg follower Q?",
    "options": [
      "40|40",
      "20|20",
      "26.667|26.667"
    ],
    "correct": 1,
    "explanation": "(80−40)/2.|(80−40)/2."
  },
  {
    "id": "q2027-econ1-33",
    "los": 4,
    "question": "Kinked demand: MC stays within MR gap. Standard implication?|Kinked demand: MC stays within MR gap. Standard implication?",
    "options": [
      "Price must rise|Price must rise",
      "Output must double|Output must double",
      "Price and output may remain unchanged|Price and output may remain unchanged"
    ],
    "correct": 2,
    "explanation": "Conditional on kink model.|Conditional on kink model."
  },
  {
    "id": "q2027-econ1-34",
    "los": 4,
    "question": "Payoffs (8,8), (12,2)/(2,12), (4,4). Nash in illustrated prisoner's dilemma?|Payoffs (8,8), (12,2)/(2,12), (4,4). Nash in illustrated prisoner's dilemma?",
    "options": [
      "(4,4)|(4,4)",
      "(8,8)|(8,8)",
      "(12,2)|(12,2)"
    ],
    "correct": 0,
    "explanation": "Defection dominant for both.|Defection dominant for both."
  },
  {
    "id": "q2027-econ1-35",
    "los": 5,
    "question": "Shares40,30,20,10%. CR3?|Shares40,30,20,10%. CR3?",
    "options": [
      "70%|70%",
      "90%|90%",
      "100%|100%"
    ],
    "correct": 1,
    "explanation": "40+30+20=90.|40+30+20=90."
  },
  {
    "id": "q2027-econ1-36",
    "los": 5,
    "question": "Same shares. HHI percent scale?|Same shares. HHI percent scale?",
    "options": [
      "0.3|0.3",
      "9000|9000",
      "3000|3000"
    ],
    "correct": 2,
    "explanation": "1600+900+400+100=3000.|1600+900+400+100=3000."
  },
  {
    "id": "q2027-econ1-37",
    "los": 5,
    "question": "Merge20% and10%, other shares fixed. ΔHHI?|Merge20% and10%, other shares fixed. ΔHHI?",
    "options": [
      "400|400",
      "300|300",
      "600|600"
    ],
    "correct": 0,
    "explanation": "2×20×10=400.|2×20×10=400."
  },
  {
    "id": "q2027-econ1-38",
    "los": 5,
    "question": "Four equal firms. HHI percent scale?|Four equal firms. HHI percent scale?",
    "options": [
      "4000|4000",
      "2500|2500",
      "625|625"
    ],
    "correct": 1,
    "explanation": "4×25²=2500.|4×25²=2500."
  },
  {
    "id": "q2027-econ1-39",
    "los": 5,
    "question": "HHI high proves unlawful monopoly?|HHI cao chứng minh độc quyền trái luật?",
    "options": [
      "Yes|Yes",
      "Only with profits|Only with profits",
      "No|No"
    ],
    "correct": 2,
    "explanation": "Market definition and legal framework matter.|Market definition and legal framework matter."
  },
  {
    "id": "q2027-econ1-40",
    "los": 5,
    "question": "CR4 limitation?|Giới hạn CR4?",
    "options": [
      "Ignores distribution outside top four|Ignores distribution outside top four",
      "Uses all squared shares|Uses all squared shares",
      "Always identifies entry barriers|Always identifies entry barriers"
    ],
    "correct": 0,
    "explanation": "It sums top shares only.|It sums top shares only."
  },
  {
    "id": "q2027-econ1-41",
    "los": 5,
    "question": "Market narrowly defined ignoring substitutes may do what?|Market narrowly defined ignoring substitutes may do what?",
    "options": [
      "Always lower HHI|Always lower HHI",
      "Overstate concentration|Overstate concentration",
      "Eliminate barriers|Eliminate barriers"
    ],
    "correct": 1,
    "explanation": "Market boundaries affect shares.|Market boundaries affect shares."
  },
  {
    "id": "q2027-econ1-42",
    "los": 5,
    "question": "Packaging P9.5, Q90, VC/unit6, FC250. Profit?|Packaging P9.5, Q90, VC/unit6, FC250. Profit?",
    "options": [
      "150|150",
      "315|315",
      "65|65"
    ],
    "correct": 2,
    "explanation": "855−540−250=65.|855−540−250=65."
  }
]];
  econFirm.refs=[...new Set([...(econFirm.refs||[]),"econFirm"])];
  // Batch 24: understanding business cycles.
  Object.assign(sources,{"econCycles":["CFA Institute · Understanding business cycles","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/understanding-business-cycles"],"econCyclesErrata":["CFA Institute · 2027 errata (inventory-sales correction)","https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf"]});
  const econCycles=chapters.economics['business-cycle'];
  econCycles.sections.push(...[
  {
    "title": "2.1 — GDP và các loại chu kỳ|2.1 — GDP and cycle types",
    "text": "Classical cycle xét mức real GDP; growth cycle xét gap so trend/potential; growth-rate cycle xét tốc độ tăng. Actual100→103→104, potential100→104→108: output vẫn tăng nhưng tăng trưởng giảm từ3% xuống0.97% và gap xấu đi. Hai quý GDP âm không phải định nghĩa recession phổ quát. Cần xem độ rộng, độ sâu, thời gian và phương pháp dating.|Classical cycles concern real GDP levels, growth cycles deviations from trend/potential, and growth-rate cycles changes in growth. Actual100→103→104 versus potential100→104→108 means rising output, slowing growth from3% to0.97%, and worsening gaps. Two negative quarters are not a universal recession definition; consider breadth, depth, duration and dating methods."
  },
  {
    "title": "2.2 — GDP, deflator, output gap|2.2 — GDP, deflator and output gap",
    "text": "GDP=C+I+G+X−M, I gồm fixed investment và inventory investment, không gồm mua cổ phiếu; G không gồm transfer trực tiếp. C600 I150 G200 X100 M120→930. Deflator=nominal/real GDP×100: (1050/1000)×100=105. Gap=(actual−potential)/potential: (980−1000)/1000=−2%. QoQ1% annualized=1.01^4−1≈4.06%, không phải YoY; chain-volume components có thể không cộng được.|GDP=C+I+G+X−M; I includes fixed and inventory investment rather than security purchases, G excludes direct transfers. C600 I150 G200 X100 M120 gives930. Deflator=nominal/real GDP×100: (1050/1000)×100=105. Gap=(actual−potential)/potential: (980−1000)/1000=−2%. Quarterly1% annualizes to4.06%, not YoY; chain-volume components may not add."
  },
  {
    "title": "2.3 — Bốn giai đoạn kinh tế|2.3 — Four phases",
    "text": "Recovery: slack lớn nhưng activity cải thiện; expansion: output tăng nhanh tương đối và gap có thể dương; slowdown: growth yếu đi, positive gap thu hẹp; contraction: activity suy yếu và gap có thể âm. Peak/trough là turning points, không phải phase có độ dài cố định. Level và gap có thể đạt turning point khác ngày. Nếu potential tăng2%, actual tăng1% thì actual/potential giảm dù GDP vẫn tăng.|Recovery brings improvement from substantial slack; expansion strengthens activity and may move output above potential; slowdown narrows a positive gap; contraction brings weakness and possibly a negative gap. Peaks and troughs are turning points, not fixed-duration phases. Level and gap turning points can differ. If potential grows2% and actual1%, actual/potential declines despite positive GDP growth."
  },
  {
    "title": "2.4 — AD, AS và nguồn gốc shock|2.4 — AD, AS and shocks",
    "text": "AD phản ánh spending, SRAS phụ thuộc input costs, wage, productivity và capacity. Demand shock dương thường nâng output và price level ngắn hạn; adverse supply shock có thể giảm output và nâng price level (stagflation). Long-run potential là estimate dựa labor, capital, productivity. Tightening demand không tự tạo thêm nguồn cung energy; analyst cần tách price shock khỏi volume shock.|AD reflects spending, SRAS depends on costs, wages, productivity and capacity. A positive demand shock often raises short-run output and prices; an adverse supply shock can lower output and raise prices (stagflation). Potential output is estimated from labor, capital and productivity. Demand tightening does not itself increase energy supply; distinguish price from volume shocks."
  },
  {
    "title": "2.5 — Các lý thuyết chu kỳ (bổ trợ)|2.5 — Cycle theories (extension)",
    "text": "Keynesian nhấn mạnh demand và nominal rigidity; monetarist nhấn mạnh money/nominal spending và policy errors; real business cycle nhấn mạnh real productivity shocks; Austrian tradition nhấn mạnh credit distortions; New Keynesian kết hợp optimizing agents và sticky prices. Dùng theories để xây hypotheses, kiểm evidence, không coi một trường phái giải thích mọi cycle.|Keynesian approaches emphasize demand and nominal rigidity; monetarists money and policy errors; real business cycle models productivity shocks; Austrian approaches credit distortions; New Keynesian models optimizing agents and sticky prices. Use these as testable frameworks rather than universal explanations."
  },
  {
    "title": "2.6 — Credit cycle|2.6 — Credit cycle",
    "text": "Income và collateral mạnh có thể hỗ trợ lending standards dễ hơn, risk premium thấp và leverage tăng; khi earnings/asset prices giảm, lenders siết standards, refinancing đắt và defaults tăng, spending giảm tiếp. Credit cycle có thể dài hơn business cycle. Monitor credit growth, standards, spreads, debt-service ratios, maturity và capital buffers; growth cao không tự chứng minh underwriting yếu.|Strong income and collateral may support easier lending, lower risk premiums and rising leverage. Falling earnings or asset values can tighten standards, raise refinancing costs and defaults, further depressing spending. Credit cycles may outlast business cycles. Monitor credit growth, standards, spreads, debt service, maturities and capital buffers; fast growth alone does not prove weak underwriting."
  },
  {
    "title": "2.7 — Financial accelerator|2.7 — Financial accelerator",
    "text": "Collateral100, debt70→LTV70%, equity30. Collateral giảm20% còn80, LTV87.5%, equity10 giảm66.67%. Với covenant LTV≤80%, repayment6 hoặc collateral bổ sung7.5 nếu lender cho phép. Forced sales có thể kéo collateral khác giảm và siết credit tiếp. Debt overhang khiến borrower ưu tiên trả nợ ngay cả khi rates giảm. Phân biệt illiquidity và insolvency.|Collateral100, debt70 gives70% LTV and equity30. A20% collateral decline to80 gives87.5% LTV and equity10, down66.67%. An80% LTV cap requires repayment6 or additional eligible collateral7.5. Forced selling may weaken other collateral and tighten credit further. Debt overhang can encourage repayment despite lower rates. Distinguish illiquidity and insolvency."
  },
  {
    "title": "2.8 — Credit spreads và ngân hàng|2.8 — Credit spreads and banks",
    "text": "Corporate yield6%, comparable benchmark3.5%→250bps. Benchmark giảm100bps nhưng spread tăng150bps, corporate yield tăng50bps lên6.5%. Spread gồm expected loss, risk premium, liquidity và technical factors; không trực tiếp là PD. Bank funding ngắn và assets dài tạo maturity mismatch; deposit stability, provisions, capital và liquidity ảnh hưởng khả năng cho vay. Credit impulse xét thay đổi flow credit so GDP theo convention, khác growth của debt stock.|Corporate yield6% versus comparable benchmark3.5% gives250bps. A100bp benchmark fall with150bp spread widening raises corporate yield50bps to6.5%. Spread includes loss, risk, liquidity and technical components; not direct PD. Short funding and long assets create bank maturity mismatch; deposits, provisions, capital and liquidity affect lending. Credit impulse concerns changes in credit flow relative to GDP, not debt-stock growth."
  },
  {
    "title": "2.9 — Leading, coincident, lagging|2.9 — Indicator timing",
    "text": "New orders và permits thường leading; industrial production, real income/sales và payroll thường coincident; unemployment duration và một số price measures thường lagging. Initial claims có thể dẫn trước unemployment rate. Yield curve có predictive value nhưng không chắc chắn. Composite index kết hợp series standardized; diffusion đo breadth: 6 up,2 unchanged,2 down cho70% nếu half-weight unchanged, 60% nếu chỉ đếm up. Xem methodology, release, revision, seasonality và data vintage.|Orders and permits often lead; production, real income/sales and payroll often coincide; unemployment duration and some prices lag. Initial claims may lead the unemployment rate. Yield curves can be informative but are not certain. Composite indicators combine standardized series; diffusion measures breadth: six up, two flat, two down yields70% with half-weight flat or60% up-only. Check methodology, release dates, revisions, seasonality and data vintages."
  },
  {
    "title": "2.10 — Resource use và capacity|2.10 — Resource use and capacity",
    "text": "Capacity utilization=actual industrial output/estimated capacity. 80/100=80%. Firms thường tăng hours/overtime trước permanent hiring hoặc capex, khi bottleneck xuất hiện wage và marginal cost có thể tăng. Slowdown giảm overtime, temporary jobs; contraction idle capacity. Utilization giảm có thể vì capacity mới tăng chứ không chỉ production giảm. Industrial production không đại diện toàn bộ service economy.|Capacity utilization=actual industrial output/estimated capacity;80/100=80%. Firms may raise hours before hiring or capex; bottlenecks can raise wages and marginal costs. Slowdowns can reduce overtime and temporary jobs; contractions leave idle capacity. Utilization may fall when capacity expands. Industrial production does not cover the entire service economy."
  },
  {
    "title": "2.11 — Labor market|2.11 — Labor market",
    "text": "Population1000, employed600, unemployed40 theo survey actively seeking/available→LF640, UR6.25%, participation64%, employment/pop60%. Nếu20 unemployed ngừng tìm việc, UR20/620=3.23% nhưng không có việc mới. Frictional do search, structural do skill/location mismatch, cyclical do demand yếu. Kiểm payroll, hours, vacancies, wages, underemployment và survey scope, tránh kết luận recovery chỉ từ UR giảm.|Population1000, employed600 and unemployed40 under active-search/availability rules implies LF640, unemployment6.25%, participation64%, employment/pop60%. If20 stop searching, unemployment falls to3.23% without job creation. Frictional unemployment reflects search, structural mismatch, cyclical weak demand. Check payroll, hours, vacancies, wages, underemployment and survey scope rather than relying only on unemployment."
  },
  {
    "title": "2.12 — Inflation và real wages|2.12 — Inflation and real wages",
    "text": "CPI125→130 cho inflation4%; wage nominal+3%→real 1.03/1.04−1≈−0.96%. Core inflation loại một số volatile items theo methodology, PPI khác CPI basket. Disinflation là inflation rate giảm, có thể vẫn dương; deflation là price level giảm. Wage và inflation có thể lag, supply shock tạo inflation cao trong downturn. So MoM, YoY, base effect và seasonal adjustment.|CPI125→130 yields4% inflation; nominal wage growth3% implies real growth1.03/1.04−1≈−0.96%. Core excludes selected volatile items by methodology, PPI differs from CPI. Disinflation means declining inflation, possibly positive; deflation means falling prices. Wages and prices may lag and supply shocks may raise inflation during weakness. Distinguish MoM, YoY, base effects and seasonality."
  },
  {
    "title": "2.13 — Consumer activity|2.13 — Household demand",
    "text": "Consumption phụ thuộc disposable income, confidence, wealth, savings, debt service, credit access. Durables như cars thường cyclical hơn necessities. Retail sales nominal+6%, relevant price+4%→real≈1.92%. Disposable income100, consumption92→saving rate8% trong identity giản lược. Confidence đo kỳ vọng chứ không phải actual spending; kiểm real consumption, labor và credit data.|Consumption depends on disposable income, confidence, wealth, savings, debt service and credit. Durables such as cars are often more cyclical than necessities. Nominal retail sales6% with relevant inflation4% imply real growth1.92%. Income100 and consumption92 gives8% saving rate in a simplified identity. Confidence measures expectations, not actual spending; check consumption, labor and credit."
  },
  {
    "title": "2.14 — Business activity và PMI|2.14 — Business activity and PMI",
    "text": "Orders, backlog, shipments, PMI, utilization, capex intentions hỗ trợ forecast. Book-to-bill120/100=1.2, backlog tăng20 nếu không cancellations/other changes. PMI thường trên50 là cải thiện so tháng trước, dưới50 là suy yếu; không phải GDP growth%. PMI48→49 vẫn dưới neutral. Capex phụ thuộc expected demand, cost of funding và spare capacity; xem survey coverage và components.|Orders, backlog, shipments, PMI, utilization and capex plans inform forecasts. Book-to-bill120/100=1.2 adds20 to backlog absent cancellations or other changes. Conventional PMI above50 indicates improvement versus the prior month, below50 deterioration, not GDP growth. PMI48→49 is still below neutral. Investment depends on expected demand, funding and spare capacity; inspect survey coverage and components."
  },
  {
    "title": "2.15 — Inventory cycle và erratum 2027|2.15 — Inventory cycle and 2027 erratum",
    "text": "Inventory-to-sales=ending stock/period sales cùng basis, monthly ratio đo months of sales, khác DIO dùng COGS và average stock. Áp dụng đính chính 9 Mar 2026: cuối recovery tỷ số thấp do sales tăng nhanh hơn production; expansion restock đưa ratio về normal; slowdown unsold stock làm ratio lên cao; contraction cắt output và giảm stock đưa ratio về normal. Ví dụ 75/100=.75,120/120=1,150/100=1.5,90/90=1. Unplanned accumulation có thể nâng GDP hiện tại dù báo production cuts sau đó.|Inventory-to-sales=ending stock/period sales on consistent bases; monthly ratio measures months of sales, unlike DIO based on average stock and COGS. The 9 Mar 2026 correction describes low late-recovery ratios, expansion restocking toward normal, elevated slowdown ratios and normalization during contraction. Illustrative ratios .75,1,1.5,1 arise from75/100,120/120,150/100,90/90. Unplanned stock accumulation may raise current GDP while signaling later production cuts."
  },
  {
    "title": "2.16 — Housing cycle|2.16 — Housing cycle",
    "text": "Housing demand phụ thuộc price, income, mortgage rates, demographics, credit và expectations. Permits thường trước starts, starts trước completions. Existing-home transfer không trực tiếp là new residential investment, broker services có thể tính GDP. Months of supply600 listings/100 monthly sales=6. Supply lag và financing conditions ảnh hưởng price và volume khác nhau; credit tightening có thể tăng cancellations và giảm starts.|Housing demand depends on prices, income, mortgage rates, demographics, credit and expectations. Permits often precede starts, which precede completions. Existing-home transfers are not new residential investment, though brokerage services may enter GDP. Listings600/monthly sales100 gives six months of supply. Supply lags and financing affect price and quantity differently; tighter credit may increase cancellations and reduce starts."
  },
  {
    "title": "2.17 — Mortgage affordability (bổ trợ)|2.17 — Mortgage affordability (extension)",
    "text": "Fixed-rate amortizing loan payment=principal×r/[1−(1+r)^(-n)], r monthly, n months. Loan200000, 30 năm, nominal annual4%/12→954.83/tháng;7%/12→1330.60, tăng khoảng39.35%, chưa phí, thuế, insurance. Fixed-rate existing borrowers ít chịu payment shock ngay, new/refinancing borrowers và adjustable-rate resets nhạy hơn. Không suy house price phải giảm cùng tỷ lệ.|Fixed amortizing payment=principal×r/[1−(1+r)^(-n)] with monthly r and n payments. A200000,30-year loan costs954.83/month at4% nominal annual and1330.60 at7%, about39.35% more, excluding fees, taxes and insurance. Existing fixed-rate borrowers are less immediately exposed than new/refinancing or resetting adjustable-rate borrowers. House prices need not decline proportionately."
  },
  {
    "title": "2.18 — External trade|2.18 — External trade",
    "text": "Exports phụ thuộc foreign demand, FX, competitiveness, supply; imports phụ thuộc domestic demand và input needs. Expansion có thể làm imports tăng nhanh hơn exports. X100 M120→NX−20; X110 M140→−30, change−10 trong additive constant-price example. Terms of trade=export price index/import price index×100,120/110→109.09, khác trade balance. Depreciation có thể tăng competitiveness theo thời gian nhưng import prices tăng; contracts và elasticity ảnh hưởng J-curve.|Exports depend on foreign demand, FX, competitiveness and supply; imports on domestic demand and inputs. Expansion may raise imports faster. X100 M120 gives−20; X110 M140 gives−30, a decline10 in an additive constant-price example. Terms of trade=export/import price indices×100,120/110 gives109.09, distinct from the trade balance. Depreciation may improve competitiveness over time while raising import costs; contracts and elasticities influence the J-curve."
  },
  {
    "title": "2.19 — Yield curve và financial signals|2.19 — Yield curve and financial signals",
    "text": "10Y4%,2Y4.5%→slope−50bps. Expectations, term premium, safe-haven demand và bond supply có thể đổi slope; inversion không dự báo chắc chắn recession hoặc ngày xảy ra. Equities phản ánh expectations và risk premium; kiểm credit spreads, lending standards, real rates. Real ex ante rate=(1+i)/(1+expected inflation)−1 cùng horizon. Rate cuts do weakness không tự bảo đảm equity gains.|10Y4% versus2Y4.5% gives−50bps. Expectations, term premiums, safe-haven demand and bond supply change slopes; inversion is not a certain or precisely timed recession signal. Equities reflect expectations and risk premiums; inspect spreads, standards and real rates. Ex ante real rate=(1+i)/(1+expected inflation)−1 over matched horizons. Rate cuts responding to weakness do not guarantee equity gains."
  },
  {
    "title": "2.20 — Nowcast và xác định pha|2.20 — Nowcasting and phase diagnosis",
    "text": "Giả định orders PMI47→51, claims giảm, permits tăng, GDP growth−0.5%→+0.2%, unemployment vẫn tăng, inventory-sales giảm. Recovery là hypothesis hợp lý nhưng alternative là stimulus/restocking tạm thời. Kiểm breadth nhiều tháng, credit, real sales, revisions; dùng data vintage tại decision date để tránh look-ahead bias. Nowcast estimate current activity trước official release, không phải official GDP.|Suppose orders PMI47→51, claims decline, permits rise, GDP growth−0.5%→+0.2%, unemployment still rises and inventory-sales falls. Recovery is plausible, but temporary stimulus/restocking is an alternative. Check multi-month breadth, credit, real sales and revisions; use decision-date data vintages to avoid look-ahead bias. Nowcasts estimate current activity before official releases."
  },
  {
    "title": "2.21 — Case: FSA, earnings và credit|2.21 — Case: earnings, valuation and credit",
    "text": "Cyclical manufacturer peak sales600 margin20%→EBIT120; mid-cycle500×12%=60; downturn420×8%=33.6. EV600→peak EV/EBIT5× nhưng normalized10×. Debt200 interest10→coverage12× ở peak,6× mid-cycle; refinance rate8%→interest16 và downturn coverage2.1×. Forecast volumes, margins, inventory, CapEx, financing, covenant và cash; defensive sectors cũng chịu valuation/rate risk.|A cyclical manufacturer earns EBIT120 at peak sales600 and margin20%,60 at mid-cycle500×12%,33.6 at downturn420×8%. EV600 gives peak EV/EBIT5× versus normalized10×. Debt200 and interest10 give coverage12× at peak and6× mid-cycle; refinancing at8% raises interest to16 and downturn coverage falls to2.1×. Model volumes, margins, inventory, CapEx, financing, covenants and cash; defensive sectors still face rate and valuation risks."
  },
  {
    "title": "2.22 — Scenario dashboard|2.22 — Scenario dashboard",
    "text": "Recovery probability.3 EBIT80, expansion.4 EBIT120, contraction.3 EBIT35→expected EBIT82.5. Weights là giả định analyst, không phải automatically inferred probabilities. Cập nhật evidence, so actuals và record reasoning. GDP tốt nhưng dưới expectations có thể đi cùng equity decline. Valuation dùng scenario cash flows và discount assumptions nhất quán, tránh double-count risk. Không xem sector rotation như guarantee.|Recovery probability.3 EBIT80, expansion.4 EBIT120 and contraction.3 EBIT35 imply expected EBIT82.5. Weights are analyst assumptions, not automatically inferred probabilities. Update with evidence and record reasoning. GDP growth below expectations may coincide with equity declines. Use coherent scenario cash flows and discount assumptions without double-counting risk. Sector rotation is not guaranteed."
  }
]);
  econCycles.practice=[...(econCycles.practice||[]),...[
  {
    "id": "q2027-econ2-01",
    "los": 1,
    "question": "Real GDP100→103→104. Tăng trưởng cuối kỳ?|Real GDP100→103→104. Last growth?",
    "options": [
      "0.97%|0.97%",
      "4%|4%",
      "3%|3%"
    ],
    "correct": 0,
    "explanation": "104/103−1≈.9709%.|104/103−1≈.9709%."
  },
  {
    "id": "q2027-econ2-02",
    "los": 1,
    "question": "Actual980, potential1000. Output gap?|Actual980, potential1000. Output gap?",
    "options": [
      "2%|2%",
      "−2%|−2%",
      "−20%|−20%"
    ],
    "correct": 1,
    "explanation": "(980−1000)/1000=−2%.|(980−1000)/1000=−2%."
  },
  {
    "id": "q2027-econ2-03",
    "los": 1,
    "question": "Actual tăng chậm hơn potential. Gap?|Actual grows slower than potential. Gap?",
    "options": [
      "Always positive|Always positive",
      "Unchanged|Unchanged",
      "Less positive or more negative|Less positive or more negative"
    ],
    "correct": 2,
    "explanation": "Actual/potential falls.|Actual/potential falls."
  },
  {
    "id": "q2027-econ2-04",
    "los": 1,
    "question": "Chu kỳ mức real GDP?|Cycle of real GDP levels?",
    "options": [
      "Classical cycle|Classical cycle",
      "Growth rate cycle|Growth rate cycle",
      "Credit spread|Credit spread"
    ],
    "correct": 0,
    "explanation": "Xét level.|Concerns levels."
  },
  {
    "id": "q2027-econ2-05",
    "los": 1,
    "question": "C600 I150 G200 X100 M120. GDP?|C600 I150 G200 X100 M120. GDP?",
    "options": [
      "1170|1170",
      "930|930",
      "950|950"
    ],
    "correct": 1,
    "explanation": "600+150+200+100−120=930.|600+150+200+100−120=930."
  },
  {
    "id": "q2027-econ2-06",
    "los": 1,
    "question": "Nominal1050, real1000. Deflator?|Nominal1050, real1000. Deflator?",
    "options": [
      "95.24|95.24",
      "5|5",
      "105|105"
    ],
    "correct": 2,
    "explanation": "1050/1000×100.|1050/1000×100."
  },
  {
    "id": "q2027-econ2-07",
    "los": 1,
    "question": "QoQ1%. Annualized?|QoQ1%. Annualized?",
    "options": [
      "4.06%|4.06%",
      "1%|1%",
      "12%|12%"
    ],
    "correct": 0,
    "explanation": "1.01^4−1≈.0406.|1.01^4−1≈.0406."
  },
  {
    "id": "q2027-econ2-08",
    "los": 1,
    "question": "Adverse supply shock thường gây?|Adverse supply shock typically causes?",
    "options": [
      "Output↑ price↓|Output↑ price↓",
      "Output↓ price↑|Output↓ price↑",
      "Both↑|Both↑"
    ],
    "correct": 1,
    "explanation": "SRAS shifts inward.|SRAS shifts inward."
  },
  {
    "id": "q2027-econ2-09",
    "los": 1,
    "question": "Hai quý âm là định nghĩa recession phổ quát?|Two negative quarters universally define recession?",
    "options": [
      "Yes|Yes",
      "Only if inflation rises|Only if inflation rises",
      "No|No"
    ],
    "correct": 2,
    "explanation": "Dating methods vary.|Dating methods vary."
  },
  {
    "id": "q2027-econ2-10",
    "los": 1,
    "question": "Positive gap thu hẹp, growth vẫn dương. Pha hợp lý?|Positive gap narrows, growth still positive. Plausible phase?",
    "options": [
      "Slowdown|Slowdown",
      "Only recovery from deep negative gap|Only recovery from deep negative gap",
      "No phase|No phase"
    ],
    "correct": 0,
    "explanation": "Growth below potential growth.|Growth below potential growth."
  },
  {
    "id": "q2027-econ2-11",
    "los": 2,
    "question": "Collateral100 debt70. LTV?|Collateral100 debt70. LTV?",
    "options": [
      "30%|30%",
      "70%|70%",
      "142.86%|142.86%"
    ],
    "correct": 1,
    "explanation": "70/100=.7.|70/100=.7."
  },
  {
    "id": "q2027-econ2-12",
    "los": 2,
    "question": "Collateral80 debt70. LTV?|Collateral80 debt70. LTV?",
    "options": [
      "70%|70%",
      "80%|80%",
      "87.5%|87.5%"
    ],
    "correct": 2,
    "explanation": "70/80=.875.|70/80=.875."
  },
  {
    "id": "q2027-econ2-13",
    "los": 2,
    "question": "Same case LTV cap80%. Repayment?|Same case LTV cap80%. Repayment?",
    "options": [
      "6|6",
      "16|16",
      "10|10"
    ],
    "correct": 0,
    "explanation": "70−.8×80=6.|70−.8×80=6."
  },
  {
    "id": "q2027-econ2-14",
    "los": 2,
    "question": "Equity30→10. Decline?|Equity30→10. Decline?",
    "options": [
      "20%|20%",
      "66.67%|66.67%",
      "87.5%|87.5%"
    ],
    "correct": 1,
    "explanation": "20/30.|20/30."
  },
  {
    "id": "q2027-econ2-15",
    "los": 2,
    "question": "Corporate6%, benchmark3.5%. Spread?|Corporate6%, benchmark3.5%. Spread?",
    "options": [
      "350bps|350bps",
      "60bps|60bps",
      "250bps|250bps"
    ],
    "correct": 2,
    "explanation": "2.5 percentage points.|2.5 percentage points."
  },
  {
    "id": "q2027-econ2-16",
    "los": 2,
    "question": "Benchmark−100bps, spread+150bps. Yield change?|Benchmark−100bps, spread+150bps. Yield change?",
    "options": [
      "+50bps|+50bps",
      "−50bps|−50bps",
      "+250bps|+250bps"
    ],
    "correct": 0,
    "explanation": "−100+150=50.|−100+150=50."
  },
  {
    "id": "q2027-econ2-17",
    "los": 2,
    "question": "Spread trực tiếp bằng PD?|Spread directly equals PD?",
    "options": [
      "Yes|Yes",
      "No|No",
      "Only banks|Only banks"
    ],
    "correct": 1,
    "explanation": "Risk and liquidity also matter.|Risk and liquidity also matter."
  },
  {
    "id": "q2027-econ2-18",
    "los": 2,
    "question": "Collateral↓, credit↓, asset sales kéo prices↓. Mechanism?|Collateral↓, credit↓, asset sales kéo prices↓. Mechanism?",
    "options": [
      "Deflator|Deflator",
      "Frictional unemployment|Frictional unemployment",
      "Financial accelerator|Financial accelerator"
    ],
    "correct": 2,
    "explanation": "Balance-sheet feedback.|Balance-sheet feedback."
  },
  {
    "id": "q2027-econ2-19",
    "los": 2,
    "question": "Credit cycle và business cycle luôn cùng duration?|Must both cycles have same duration?",
    "options": [
      "No|No",
      "Yes|Yes",
      "Only recovery|Only recovery"
    ],
    "correct": 0,
    "explanation": "Credit cycles may last longer.|Credit cycles may last longer."
  },
  {
    "id": "q2027-econ2-20",
    "los": 2,
    "question": "Rate cuts nhưng borrower ưu tiên trả debt. Lý do?|Rate cuts but borrowers prioritize repayments. Reason?",
    "options": [
      "Higher potential necessarily|Higher potential necessarily",
      "Debt overhang|Debt overhang",
      "PMI arithmetic|PMI arithmetic"
    ],
    "correct": 1,
    "explanation": "Debt constrains spending.|Debt constrains spending."
  },
  {
    "id": "q2027-econ2-21",
    "los": 3,
    "question": "6 up,2 flat,2 down. Half-weight diffusion?|6 up,2 flat,2 down. Half-weight diffusion?",
    "options": [
      "60|60",
      "80|80",
      "70|70"
    ],
    "correct": 2,
    "explanation": "(6+.5×2)/10×100.|(6+.5×2)/10×100."
  },
  {
    "id": "q2027-econ2-22",
    "los": 3,
    "question": "New orders thường là?|New orders typically?",
    "options": [
      "Leading|Leading",
      "Lagging|Lagging",
      "Always coincident|Always coincident"
    ],
    "correct": 0,
    "explanation": "Orders may turn before output.|Orders may turn before output."
  },
  {
    "id": "q2027-econ2-23",
    "los": 3,
    "question": "Unemployment rate đổi sau activity. Loại?|Unemployment turns after activity. Type?",
    "options": [
      "Leading|Leading",
      "Lagging|Lagging",
      "Never indicator|Never indicator"
    ],
    "correct": 1,
    "explanation": "Labor adjustment can lag.|Labor adjustment can lag."
  },
  {
    "id": "q2027-econ2-24",
    "los": 3,
    "question": "Output80 capacity100. Utilization?|Output80 capacity100. Utilization?",
    "options": [
      "20%|20%",
      "125%|125%",
      "80%|80%"
    ],
    "correct": 2,
    "explanation": "80/100.|80/100."
  },
  {
    "id": "q2027-econ2-25",
    "los": 3,
    "question": "E600 U40 population1000. UR?|E600 U40 population1000. UR?",
    "options": [
      "6.25%|6.25%",
      "4%|4%",
      "60%|60%"
    ],
    "correct": 0,
    "explanation": "40/640.|40/640."
  },
  {
    "id": "q2027-econ2-26",
    "los": 3,
    "question": "Same data. Participation?|Same data. Participation?",
    "options": [
      "60%|60%",
      "64%|64%",
      "6.25%|6.25%"
    ],
    "correct": 1,
    "explanation": "640/1000.|640/1000."
  },
  {
    "id": "q2027-econ2-27",
    "los": 3,
    "question": "20 unemployed ngừng tìm việc, E giữ nguyên. UR mới?|20 stop searching, employment unchanged. New UR?",
    "options": [
      "2%|2%",
      "6.25%|6.25%",
      "3.23%|3.23%"
    ],
    "correct": 2,
    "explanation": "20/620≈3.23%.|20/620≈3.23%."
  },
  {
    "id": "q2027-econ2-28",
    "los": 3,
    "question": "Skill mismatch after industry change?|Skill mismatch after industry change?",
    "options": [
      "Structural unemployment|Structural unemployment",
      "Frictional only|Frictional only",
      "Cyclical only|Cyclical only"
    ],
    "correct": 0,
    "explanation": "Persistent mismatch.|Persistent mismatch."
  },
  {
    "id": "q2027-econ2-29",
    "los": 3,
    "question": "CPI125→130. Inflation?|CPI125→130. Inflation?",
    "options": [
      "5%|5%",
      "4%|4%",
      "3.85%|3.85%"
    ],
    "correct": 1,
    "explanation": "130/125−1.|130/125−1."
  },
  {
    "id": "q2027-econ2-30",
    "los": 3,
    "question": "Nominal wage+3%, price+4%. Real growth?|Nominal wage+3%, price+4%. Real growth?",
    "options": [
      "+1%|+1%",
      "−4%|−4%",
      "−0.96%|−0.96%"
    ],
    "correct": 2,
    "explanation": "1.03/1.04−1.|1.03/1.04−1."
  },
  {
    "id": "q2027-econ2-31",
    "los": 3,
    "question": "Nominal retail+6%, price+4%. Real growth?|Nominal retail+6%, price+4%. Real growth?",
    "options": [
      "1.92%|1.92%",
      "2.4%|2.4%",
      "10%|10%"
    ],
    "correct": 0,
    "explanation": "1.06/1.04−1.|1.06/1.04−1."
  },
  {
    "id": "q2027-econ2-32",
    "los": 3,
    "question": "Disposable income100 consumption92. Saving rate?|Disposable income100 consumption92. Saving rate?",
    "options": [
      "92%|92%",
      "8%|8%",
      "12%|12%"
    ],
    "correct": 1,
    "explanation": "8/100.|8/100."
  },
  {
    "id": "q2027-econ2-33",
    "los": 3,
    "question": "Orders120 shipments100. Book-to-bill?|Orders120 shipments100. Book-to-bill?",
    "options": [
      "0.833|0.833",
      "20|20",
      "1.2|1.2"
    ],
    "correct": 2,
    "explanation": "120/100.|120/100."
  },
  {
    "id": "q2027-econ2-34",
    "los": 3,
    "question": "PMI48→49. Diễn giải?|PMI48→49. Interpretation?",
    "options": [
      "Still below neutral|Still below neutral",
      "GDP growth49%|GDP growth49%",
      "Guaranteed expansion|Guaranteed expansion"
    ],
    "correct": 0,
    "explanation": "49 below50.|49 below50."
  },
  {
    "id": "q2027-econ2-35",
    "los": 3,
    "question": "Theo erratum 2027, inventory-sales cuối recovery thường?|Per 2027 erratum, late-recovery ratio?",
    "options": [
      "High|High",
      "Low|Low",
      "Always unchanged|Always unchanged"
    ],
    "correct": 1,
    "explanation": "Sales can outpace output.|Sales can outpace output."
  },
  {
    "id": "q2027-econ2-36",
    "los": 3,
    "question": "Expansion restocking đưa ratio về?|Expansion restocking tends to restore ratio to?",
    "options": [
      "Zero|Zero",
      "Infinity|Infinity",
      "Normal|Normal"
    ],
    "correct": 2,
    "explanation": "Firms replenish inventory.|Firms replenish inventory."
  },
  {
    "id": "q2027-econ2-37",
    "los": 3,
    "question": "Stock150 monthly sales100. Ratio?|Stock150 monthly sales100. Ratio?",
    "options": [
      "1.5 months|1.5 months",
      "0.667 months|0.667 months",
      "150 days|150 days"
    ],
    "correct": 0,
    "explanation": "150/100.|150/100."
  },
  {
    "id": "q2027-econ2-38",
    "los": 3,
    "question": "Listings600 monthly sales100. Months supply?|Listings600 monthly sales100. Months supply?",
    "options": [
      "0.167|0.167",
      "6|6",
      "60|60"
    ],
    "correct": 1,
    "explanation": "600/100.|600/100."
  },
  {
    "id": "q2027-econ2-39",
    "los": 3,
    "question": "Housing permits typically precede?|Housing permits typically precede?",
    "options": [
      "All recessions exactly|All recessions exactly",
      "Claims always|Claims always",
      "Housing starts|Housing starts"
    ],
    "correct": 2,
    "explanation": "Permits precede construction.|Permits precede construction."
  },
  {
    "id": "q2027-econ2-40",
    "los": 3,
    "question": "Loan200000, fixed30yr, annual nominal4%, monthly amortization. Payment?|Loan200000, fixed30yr, annual nominal4%, monthly amortization. Payment?",
    "options": [
      "954.83|954.83",
      "666.67|666.67",
      "1330.60|1330.60"
    ],
    "correct": 0,
    "explanation": "Annuity formula.|Annuity formula."
  },
  {
    "id": "q2027-econ2-41",
    "los": 3,
    "question": "X110 M140. NX?|X110 M140. NX?",
    "options": [
      "30|30",
      "−30|−30",
      "250|250"
    ],
    "correct": 1,
    "explanation": "110−140.|110−140."
  },
  {
    "id": "q2027-econ2-42",
    "los": 3,
    "question": "Export price index120 import110. TOT?|Export price index120 import110. TOT?",
    "options": [
      "10|10",
      "91.67|91.67",
      "109.09|109.09"
    ],
    "correct": 2,
    "explanation": "120/110×100.|120/110×100."
  },
  {
    "id": "q2027-econ2-43",
    "los": 3,
    "question": "10Y4%,2Y4.5%. Slope?|10Y4%,2Y4.5%. Slope?",
    "options": [
      "−50bps|−50bps",
      "+50bps|+50bps",
      "−450bps|−450bps"
    ],
    "correct": 0,
    "explanation": "4−4.5 percentage points.|4−4.5 percentage points."
  },
  {
    "id": "q2027-econ2-44",
    "los": 3,
    "question": "EV600 peak EBIT120 normalized60. Normalized EV/EBIT?|EV600 peak EBIT120 normalized60. Normalized EV/EBIT?",
    "options": [
      "5×|5×",
      "10×|10×",
      "12×|12×"
    ],
    "correct": 1,
    "explanation": "600/60.|600/60."
  },
  {
    "id": "q2027-econ2-45",
    "los": 3,
    "question": "EBIT33.6 interest16. Coverage?|EBIT33.6 interest16. Coverage?",
    "options": [
      "12×|12×",
      "6×|6×",
      "2.1×|2.1×"
    ],
    "correct": 2,
    "explanation": "33.6/16.|33.6/16."
  },
  {
    "id": "q2027-econ2-46",
    "los": 3,
    "question": "Probabilities .3,.4,.3; EBIT80,120,35. Expected EBIT?|Probabilities .3,.4,.3; EBIT80,120,35. Expected EBIT?",
    "options": [
      "82.5|82.5",
      "78.33|78.33",
      "120|120"
    ],
    "correct": 0,
    "explanation": ".3×80+.4×120+.3×35.|.3×80+.4×120+.3×35."
  }
]];
  econCycles.refs=[...new Set([...(econCycles.refs||[]),"econCycles","econCyclesErrata"])];
  // businessOwnershipBatch5: preserve existing sections and append six structured readings.
  const ownershipGroups5=[{"title":"Hình thức pháp lý|Legal structures","rows":[["Doanh nghiệp tư nhân|Sole proprietorship","Một cá nhân sở hữu trực tiếp hoạt động; thường không có lá chắn trách nhiệm riêng. Chủ quyết định và hưởng lợi nhuận nhưng tài sản cá nhân có thể chịu nghĩa vụ kinh doanh. Ví dụ nợ 100, tài sản kinh doanh 60: chủ có thể phải trả 40 còn thiếu.","One individual owns the operation directly, generally without a separate liability shield. The owner controls decisions and profits but personal assets may answer for business debts. With debt of 100 and business assets of 60, the owner may owe the remaining 40."],["Hợp danh thông thường|General partnership (GP)","Các thành viên cùng kinh doanh theo thỏa thuận; quyền đại diện và trách nhiệm cá nhân đối với nợ phụ thuộc luật. Một hợp đồng do thành viên có thẩm quyền ký có thể ràng buộc cả hợp danh. Phân chia lợi nhuận không nhất thiết bằng tỷ lệ góp vốn.","Partners operate under an agreement; agency authority and personal liability depend on law. A contract signed by an authorized partner can bind the partnership. Profit allocation need not equal capital contributions."],["Hợp danh hữu hạn|Limited partnership (LP)","General partner thường quản lý và chịu trách nhiệm không giới hạn; limited partner thường góp vốn và có trách nhiệm giới hạn theo luật. Quỹ có thể dùng pháp nhân làm GP để quản lý rủi ro. Kiểm tra quyền biểu quyết, phí và phân phối theo hợp đồng.","A general partner typically manages and bears unlimited liability; limited partners generally contribute capital with statutory liability protection. A fund may use an entity as GP to manage exposure. Inspect voting, fees and distributions in the agreement."],["Hợp danh trách nhiệm hữu hạn|Limited liability partnership (LLP)","LLP có thể bảo vệ thành viên khỏi một số nghĩa vụ của thành viên khác nhưng không mặc nhiên miễn trách nhiệm cho hành vi sai phạm của chính mình. Phạm vi bảo vệ và thuế thay đổi theo nước.","An LLP may shield partners from certain obligations of other partners but does not automatically excuse their own misconduct. Protection and taxation vary by jurisdiction."],["Công ty trách nhiệm hữu hạn|Limited liability company (LLC)","Thành viên sở hữu membership interests; có thể quản lý trực tiếp hoặc thuê manager. Điều lệ quy định chuyển nhượng, phân phối và biểu quyết. Trách nhiệm thường giới hạn nhưng bảo lãnh cá nhân vẫn tạo nghĩa vụ; thuế không đồng nhất giữa các nước.","Members hold membership interests and may manage directly or appoint managers. The operating agreement governs transfers, distributions and voting. Liability is generally limited, but personal guarantees create obligations; tax treatment varies."],["Công ty cổ phần|Corporation","Pháp nhân riêng sở hữu tài sản và ký hợp đồng. Cổ đông sở hữu cổ phần, hội đồng giám sát điều hành. Khả năng phát hành cổ phần hỗ trợ huy động vốn nhưng tăng chi phí quản trị và công bố. Không phải mọi corporation đều niêm yết.","A separate legal entity owns assets and contracts. Shareholders own shares and the board oversees management. Share issuance facilitates fundraising but adds governance and disclosure costs. Not every corporation is publicly listed."]]},{"title":"Cấu trúc tập đoàn|Corporate structures","rows":[["Công ty holding|Holding company","Chủ yếu nắm quyền lợi tại các công ty khác; có thể không trực tiếp sản xuất. Dòng tiền riêng phụ thuộc cổ tức, phí hoặc bán khoản đầu tư; hạn chế chuyển tiền từ công ty con có thể gây rủi ro trả nợ tại holding.","Primarily holds interests in other entities and may not operate directly. Standalone cash depends on dividends, fees or disposals; restrictions on upstream cash can impair holding-company debt service."],["Công ty mẹ|Parent company","Kiểm soát công ty khác thông qua quyền lực, lợi ích biến đổi và khả năng dùng quyền lực tác động lợi ích theo IFRS 10. Không nhất thiết sở hữu trên 50%. Báo cáo hợp nhất loại trừ giao dịch nội bộ.","Controls another entity through power, variable returns and ability to use power to affect returns under IFRS 10. Ownership above 50% is not always necessary. Consolidation eliminates intragroup transactions."],["Công ty con|Subsidiary","Pháp nhân do công ty mẹ kiểm soát; nghĩa vụ pháp lý thường riêng, trừ bảo lãnh hoặc ngoại lệ. Mẹ sở hữu 80% thì hợp nhất toàn bộ tài sản và nợ của con, trình bày lợi ích không kiểm soát 20% theo quy định.","An entity controlled by a parent; legal obligations generally remain separate absent guarantees or exceptions. An 80%-owned controlled subsidiary is fully consolidated, with the 20% non-controlling interest presented under applicable rules."],["Pháp nhân mục đích đặc biệt|Special purpose vehicle (SPV)","Pháp nhân được lập cho mục đích giới hạn như nắm dự án hoặc chứng khoán hóa. Tách tài sản có thể giảm lây lan rủi ro nhưng không đảm bảo ngoài bảng cân đối; phải đánh giá quyền kiểm soát, bảo lãnh và nghĩa vụ hỗ trợ.","An entity created for a limited purpose such as holding a project or securitization. Asset separation may contain risk but does not guarantee off-balance-sheet treatment; assess control, guarantees and support obligations."]]},{"title":"Quyền sở hữu và kiểm soát|Ownership and control","rows":[["Sở hữu kiểm soát|Controlling ownership","Quyền chi phối quyết định liên quan không đồng nhất tỷ lệ lợi ích kinh tế. Người có 40% phiếu có thể kiểm soát thực tế nếu phần còn lại phân tán và các điều kiện kiểm soát được đáp ứng.","Power over relevant decisions is distinct from economic ownership. A 40% voting holder may have de facto control when other holdings are dispersed and control criteria are satisfied."],["Sở hữu thiểu số|Minority ownership","Nắm quyền lợi nhưng không kiểm soát; có thể có quyền phủ quyết bảo vệ, thông tin hoặc đại diện hội đồng. Quyền bảo vệ không tự tạo quyền kiểm soát. Giá trị phụ thuộc phân phối và khả năng thoái vốn.","An interest without control may carry protective vetoes, information rights or board representation. Protective rights alone do not confer control. Value depends on distributions and exit opportunities."],["Sở hữu hưởng lợi|Beneficial ownership","Người hưởng lợi hoặc có quyền kiểm soát trực tiếp hay gián tiếp có thể khác người đứng tên. Ví dụ cổ phiếu do nominee đứng tên cho khách hàng. Tiêu chí xác định và công bố phụ thuộc luật.","The person enjoying benefits or direct or indirect control may differ from the registered holder, such as shares registered to a nominee for a client. Identification and disclosure criteria depend on law."]]},{"title":"Các lớp cổ phần|Share classes","rows":[["Cổ phần phổ thông|Common stock","Thường hưởng phần còn lại sau chủ nợ và cổ phần ưu đãi, có quyền biểu quyết theo điều lệ. Nếu tài sản thanh lý 100, nợ 70 và ưu đãi 20, phổ thông còn 10.","Generally receives residual value after creditors and preferred claims, with voting rights under the charter. If liquidation assets are 100, debt 70 and preferred claims 20, common receives 10."],["Cổ phần ưu đãi|Preferred stock","Có ưu tiên cổ tức hoặc thanh lý theo điều khoản; có thể tích lũy, chuyển đổi hoặc mua lại. Không mặc nhiên là equity kế toán: nghĩa vụ hoàn trả bắt buộc có thể dẫn đến phân loại nợ theo IAS 32.","Has contractual dividend or liquidation preferences and may be cumulative, convertible or redeemable. It is not automatically accounting equity: mandatory redemption may require liability classification under IAS 32."],["Cổ phần hai lớp|Dual-class shares","Các lớp cổ phần có số phiếu khác nhau. Nhà sáng lập giữ 10 cổ phần mỗi cổ phần 10 phiếu, công chúng giữ 90 cổ phần mỗi cổ phần một phiếu: nhà sáng lập có 10% lợi ích nếu quyền kinh tế ngang nhau nhưng 52,63% phiếu.","Classes carry different voting power. A founder holds 10 shares with 10 votes each and the public holds 90 with one vote each: the founder has 10% economic ownership if economic rights are equal, but 52.63% of votes."]]},{"title":"Quyền cổ đông|Shareholder rights","rows":[["Quyền biểu quyết|Voting rights","Cho phép tham gia bầu hội đồng hoặc quyết định theo luật và điều lệ. Phải kiểm tra số phiếu mỗi cổ phần, ngưỡng thông qua, quorum và quyền riêng từng lớp.","Allows participation in board elections or decisions under law and charter. Check votes per share, approval thresholds, quorum and separate class rights."],["Quyền ưu tiên mua|Preemptive rights","Cho cổ đông cơ hội mua cổ phần mới theo tỷ lệ để duy trì sở hữu nếu quyền áp dụng. Người giữ 20/100 mua 5 trong 25 cổ phần mới sẽ giữ 25/125 = 20%. Quyền có thể bị loại trừ theo luật hoặc điều lệ.","Gives holders an opportunity to subscribe proportionately where applicable. A holder of 20/100 buying 5 of 25 new shares retains 25/125 = 20%. Rights may be excluded under law or charter."],["Ưu tiên thanh lý|Liquidation preference","Quy định thứ tự và số tiền ưu tiên khi exit hoặc thanh lý theo hợp đồng. Với 1x non-participating preference, đầu tư 20 và quyền chuyển đổi 25%, exit equity 60 cho nhà đầu tư tối đa 20 hoặc 15, tức 20; exit 120 cho 30.","Contractually determines priority and amount on exit or liquidation. With a 1x non-participating preference, investment of 20 and 25% conversion ownership, equity exit proceeds of 60 give the investor the greater of 20 or 15, namely 20; at 120 the investor receives 30."]]},{"title":"Quản trị doanh nghiệp|Corporate governance","rows":[["Nghĩa vụ tín thác|Fiduciary duty","Người quản trị có nghĩa vụ trung thành và cẩn trọng theo luật áp dụng; đối tượng được bảo vệ tùy hệ thống. Giao dịch với bên liên quan cần quản lý xung đột và quy trình phê duyệt.","Directors owe duties of loyalty and care under applicable law; beneficiaries vary by legal system. Related-party transactions require conflict management and approval procedures."],["Chi phí đại diện|Agency costs","Phát sinh khi người quản lý hoặc cổ đông kiểm soát có động cơ khác nhà cung cấp vốn. Gồm chi phí giám sát, cam kết và tổn thất còn lại; thưởng theo doanh thu có thể khuyến khích tăng trưởng không sinh lời.","Arises when managers or controlling owners have incentives different from capital providers. Includes monitoring, bonding and residual loss; revenue-based bonuses may encourage unprofitable growth."],["Tính độc lập hội đồng|Board independence","Thành viên độc lập cần có khả năng phán đoán không bị chi phối bởi quan hệ trọng yếu. Kiểm tra quan hệ kinh doanh, gia đình, nhiệm kỳ và quyền bổ nhiệm; độc lập hình thức không bảo đảm giám sát hiệu quả.","Independent directors should exercise judgment free from material conflicting relationships. Examine business and family ties, tenure and appointment power; formal independence does not guarantee effective oversight."]]}];
  const ownershipChapter5=chapters['business-foundations']['business-model'];
  for(const group of ownershipGroups5){
    const vi=group.rows.map(([title,body])=>title.split('|')[0]+': '+body).join('\n\n');
    const en=group.rows.map(([title,,body])=>title.split('|')[1]+': '+body).join('\n\n');
    ownershipChapter5.sections.push(B(group.title,vi,en));
  }
  // businessFinancingBatch7
  const financing7=[["business-internal-financing","Tài trợ nội bộ|Internal financing","Dùng dòng tiền hoạt động giữ lại để tài trợ đầu tư, không đồng nghĩa dùng số dư retained earnings như tiền mặt. Không pha loãng nhưng có chi phí cơ hội.","Use retained operating cash flows to fund investment; retained earnings are not a cash balance. Avoids dilution but has an opportunity cost.","CFO 100, capex 70, cổ tức 20: còn 10 trước các dòng tiền khác.|CFO 100, capex 70, dividends 20: 10 remains before other cash flows."],["business-term-loan","Khoản vay kỳ hạn|Term loan","Vay một khoản theo kỳ hạn, trả lãi và gốc theo lịch hoặc cuối kỳ. Covenant và tài sản bảo đảm có thể hạn chế quyết định.","Borrow a fixed amount for a term, with scheduled or bullet principal repayment. Covenants and collateral may constrain decisions.","Vay 100 lãi 8%, trả gốc cuối năm: trả 108 nếu không có phí.|Borrow 100 at 8% with year-end bullet repayment: pay 108 absent fees."],["business-senior-debt","Nợ ưu tiên|Senior debt","Có thứ tự ưu tiên cao hơn nợ thứ cấp theo hợp đồng và luật phá sản. Senior không nhất thiết có tài sản bảo đảm.","Ranks ahead of subordinated debt under contractual and insolvency rules. Senior debt need not be secured.","Tài sản phân phối 70, senior claim 60, junior claim 30: senior nhận 60, junior 10, giả định không có claim ưu tiên khác.|Distributable assets 70, senior claim 60, junior claim 30: senior gets 60, junior 10, assuming no other priority claims."],["business-subordinated-debt","Nợ thứ cấp|Subordinated debt","Chấp nhận thứ tự thanh toán thấp hơn một số chủ nợ khác, thường đòi lợi suất cao hơn. Thứ cấp theo hợp đồng khác thứ cấp do cấu trúc tập đoàn.","Ranks below specified creditors, often requiring higher yield. Contractual subordination differs from structural subordination in a group.","Holding vay 40 nhưng công ty con phải trả nợ riêng trước khi phân phối tiền lên mẹ.|A holding company borrows 40 but subsidiary creditors are paid before cash can be distributed upstream."],["business-mezzanine","Tài trợ mezzanine|Mezzanine financing","Nguồn vốn nằm giữa senior debt và common equity, thường là nợ thứ cấp hoặc ưu đãi kèm quyền hưởng upside. Có thể giảm pha loãng ban đầu nhưng tăng chi phí và rủi ro tái tài trợ.","Financing between senior debt and common equity, often subordinated debt or preferred capital with upside participation. May limit initial dilution but increase cost and refinancing risk.","Khoản 20 có lãi tiền mặt 8% và PIK 4%: năm đầu trả 1,6 tiền mặt và tăng gốc 0,8, giả định đơn giản.|A 20 facility with 8% cash interest and 4% PIK pays 1.6 cash and adds 0.8 principal in year one, under simple assumptions."],["business-pik","Lãi trả bằng vốn hóa|Payment-in-kind interest (PIK)","Lãi được cộng vào dư nợ hoặc trả bằng công cụ thay vì tiền mặt theo điều khoản. Giảm áp lực tiền hiện tại nhưng tăng nghĩa vụ tương lai.","Interest is capitalized into principal or paid in instruments instead of cash under contract. Reduces immediate cash pressure but increases future obligations.","100 với PIK 10% mỗi năm, vốn hóa hàng năm: sau hai năm nợ 121.|100 with 10% annual PIK and annual compounding becomes 121 after two years."],["business-warrant","Chứng quyền mua cổ phần|Equity warrant","Quyền mua cổ phần theo giá và thời hạn quy định; nếu công ty phát hành cổ phần khi thực hiện, có thể nhận tiền và pha loãng cổ đông. Điều khoản quyết định phân loại kế toán.","Right to buy shares at a specified price and term; issuer share issuance upon exercise may raise cash and dilute holders. Terms determine accounting classification.","100 warrants giá thực hiện 5, giá cổ phần 8: giá trị nội tại tổng 300, bỏ qua thời gian và điều khoản khác.|100 warrants at strike 5 with shares at 8 have aggregate intrinsic value 300, ignoring time value and other terms."],["business-venture-debt","Nợ tài trợ startup|Venture debt","Nợ dành cho doanh nghiệp tăng trưởng, thường dựa vào khả năng huy động vốn và runway hơn lợi nhuận hiện tại. Có thể kèm warrant, covenant và rủi ro đáo hạn.","Debt for growth companies often relies on fundraising capacity and runway rather than current profit. May include warrants, covenants and maturity risk.","Startup có 12 tiền, burn 2/tháng, vay thêm 6: runway lý thuyết tăng từ 6 lên 9 tháng trước lãi và trả gốc.|Startup cash 12, monthly burn 2, borrows 6: theoretical runway rises from 6 to 9 months before interest and principal."],["business-debt-covenant","Điều khoản ràng buộc nợ|Debt covenant","Cam kết hợp đồng như giới hạn leverage, yêu cầu thanh khoản hoặc hạn chế cổ tức. Vi phạm có thể dẫn đến waiver, sửa điều khoản hoặc quyền yêu cầu trả nợ tùy hợp đồng.","Contractual undertaking such as leverage limits, liquidity requirements or dividend restrictions. Breach may lead to waiver, amendment or acceleration rights depending on terms.","Giới hạn debt/EBITDA 3x, nợ 90 và EBITDA 25: 3,6x, vượt ngưỡng nếu dùng đúng định nghĩa hợp đồng.|Debt/EBITDA limit 3x, debt 90 and EBITDA 25: 3.6x, above threshold if contractual definitions match."],["business-refinancing-risk","Rủi ro tái tài trợ|Refinancing risk","Nguy cơ không thể thay thế nợ đáo hạn với điều kiện chấp nhận được. Doanh nghiệp có lợi nhuận vẫn có thể thiếu tiền khi thị trường tín dụng đóng.","Risk of being unable to replace maturing debt on acceptable terms. A profitable firm may still face a cash shortfall when credit markets close.","Nợ 100 đáo hạn, tiền 30 và dòng tiền khả dụng 20: thiếu 50 nếu không có nguồn khác.|Debt 100 matures, cash 30 and available cash flow 20: shortfall 50 absent other funding."]];
  const financingChapter7=chapters['business-foundations']['operating-leverage'];
  for(const [id,title,vi,en,example] of financing7){
    const [ev,ee]=example.split('|');
    financingChapter7.sections.push(B(title,vi+' Ví dụ: '+ev,en+' Example: '+ee));
  }
  financingChapter7.sections.push(B('So sánh nguồn vốn và thứ tự thanh toán|Funding choices and claim priority','Vốn góp mới tăng tiền và equity nhưng có thể pha loãng. Vay kỳ hạn tăng tiền và nợ, không tạo doanh thu; hạn mức quay vòng hỗ trợ vốn lưu động, tín dụng thương mại trì hoãn thanh toán nhà cung cấp. Trái phiếu chuyển đổi kết hợp nợ với quyền chuyển đổi theo điều khoản. Khi thanh lý, thứ tự thực tế phụ thuộc tài sản bảo đảm, luật và hợp đồng; giả sử tài sản phân phối 120, senior 70, junior 30, preferred 10 thì common nhận 10.','New equity increases cash and equity but may dilute ownership. Term debt increases cash and liabilities, not revenue; revolving credit supports working capital, and trade credit delays supplier payment. Convertible bonds combine debt with contractual conversion rights. Liquidation priority depends on collateral, law and contracts; assuming distributable assets 120, senior 70, junior 30 and preferred 10, common receives 10.'));
  // businessTransactionsBatch8
  const transactions8=[["business-merger","Sáp nhập doanh nghiệp|Merger","Hai doanh nghiệp kết hợp theo cấu trúc pháp lý đã thỏa thuận; một pháp nhân có thể tồn tại hoặc pháp nhân mới được lập. Hình thức pháp lý không tự quyết định bên mua kế toán. Đánh giá synergy sau chi phí tích hợp.","Two businesses combine under an agreed legal structure; one entity may survive or a new entity may be formed. Legal form alone does not determine the accounting acquirer. Assess synergies net of integration costs.","Synergy hiện giá 30, premium 20, chi phí tích hợp 15: giá trị tăng thêm cho bên mua là −5, giả định các yếu tố khác không đổi.|PV of synergies 30, premium 20, integration costs 15: incremental acquirer value is −5, all else equal."],["business-acquisition","Mua lại doanh nghiệp|Acquisition","Bên mua giành quyền kiểm soát qua mua cổ phần hoặc tài sản. Mua cổ phần thường giữ nguyên pháp nhân mục tiêu; mua tài sản chuyển các tài sản và nghĩa vụ được xác định theo hợp đồng và luật. Nếu là business combination thuộc IFRS 3, áp dụng acquisition method.","An acquirer gains control through a share or asset purchase. Share purchases generally preserve the target entity; asset purchases transfer specified assets and obligations subject to contract and law. Business combinations within IFRS 3 use the acquisition method.","Mua 100% doanh nghiệp giá 120, tài sản thuần nhận diện theo giá trị hợp lý 90: goodwill 30 trong ví dụ đơn giản không có NCI hoặc khoản nắm giữ trước đó.|Buy 100% for 120 with identifiable net assets at fair value of 90: goodwill 30 in a simplified case without NCI or prior holdings."],["business-spin-off","Tách công ty|Spin-off","Công ty mẹ phân phối cổ phần công ty con cho cổ đông hiện hữu, thường theo tỷ lệ. Không nhất thiết nhận tiền; cổ đông có thể sở hữu cả hai doanh nghiệp sau tách. Thuế và điều kiện niêm yết tùy thị trường.","A parent distributes subsidiary shares to existing holders, commonly pro rata. It need not receive cash; holders may own both businesses afterward. Tax and listing conditions vary.","Mỗi 4 cổ phần mẹ nhận 1 cổ phần công ty tách: người giữ 100 nhận 25, không phải mua thêm.|One spin-off share per four parent shares gives a holder of 100 shares 25 without an additional purchase."],["business-split-off","Tách công ty qua hoán đổi|Split-off","Cổ đông chọn đổi cổ phần công ty mẹ lấy cổ phần công ty con. Khác spin-off theo tỷ lệ, người tham gia từ bỏ một phần quyền sở hữu tại mẹ. Không mặc nhiên tạo tiền mới.","Shareholders elect to exchange parent shares for subsidiary shares. Unlike a pro-rata spin-off, participants surrender part of their parent ownership. It does not automatically raise new cash.","Nhà đầu tư đổi 20 cổ phần mẹ lấy 30 cổ phần con theo tỷ lệ chào đổi.|An investor exchanges 20 parent shares for 30 subsidiary shares at the offered ratio."],["business-carve-out","Tách bán cổ phần công ty con|Equity carve-out","Đưa một phần cổ phần công ty con ra thị trường, thường qua IPO, trong khi mẹ có thể giữ kiểm soát. Phân biệt tiền phát hành mới thuộc công ty con với tiền bán cổ phần hiện hữu thuộc mẹ.","A portion of subsidiary equity is offered publicly, often through an IPO, while the parent may retain control. Distinguish primary proceeds received by the subsidiary from secondary proceeds received by the parent.","Mẹ bán 20 trong 100 cổ phần con giá 5: mẹ nhận 100 trước phí; con không nhận vốn mới.|Parent sells 20 of 100 subsidiary shares at 5: parent receives 100 before fees; subsidiary raises no new capital."],["business-divestiture","Thoái vốn|Divestiture","Bán hoặc chuyển nhượng một tài sản, bộ phận hoặc khoản đầu tư để tái phân bổ vốn. Tiền thu không đồng nghĩa lợi nhuận; cần xét giá trị ghi sổ, chi phí, thuế và dòng tiền bị mất.","Disposal of an asset, division or investment to reallocate capital. Proceeds are not profit; consider carrying value, costs, tax and lost future cash flows.","Bán tài sản ghi sổ 60 với giá 80, phí 5: lãi trước thuế 15, giả định không có điều chỉnh khác.|Sell an asset carried at 60 for 80 with fees of 5: pretax gain 15, absent other adjustments."],["business-stock-split","Chia tách cổ phiếu|Stock split","Tăng số cổ phần theo tỷ lệ và giảm giá tham chiếu tương ứng, không tự tạo vốn hay thay đổi tỷ lệ sở hữu. Reverse split làm ngược lại; xử lý cổ phần lẻ có thể khác.","Increases share count proportionately and reduces theoretical price per share without itself creating capital or changing ownership percentages. A reverse split does the opposite; fractional-share treatment may differ.","2-for-1: 100 cổ phần giá 40 thành 200 cổ phần giá lý thuyết 20; tổng giá trị 4.000 không đổi trước phản ứng thị trường.|2-for-1: 100 shares at 40 become 200 at theoretical price 20; total value 4,000 is unchanged before market reaction."],["business-tender-offer","Chào mua công khai|Tender offer","Đề nghị mua cổ phần từ người nắm giữ theo giá, thời hạn và điều kiện xác định. Có thể do bên mua doanh nghiệp hoặc chính công ty phát hành thực hiện. Quy định công bố và chấp thuận tùy luật.","An offer to buy shares from holders at specified price, duration and conditions. It may be made by an acquirer or the issuer itself. Disclosure and approval rules vary.","Chào mua tối đa 10 triệu cổ phần giá 12: chi phí tối đa 120 triệu trước phí nếu mua đủ.|Offer to buy up to 10 million shares at 12: maximum consideration 120 million before fees if fully purchased."],["business-recapitalization","Tái cấu trúc vốn|Recapitalization","Thay đổi tỷ trọng hoặc điều khoản nợ và vốn chủ, ví dụ phát hành nợ để mua lại cổ phần hoặc đổi nợ thành equity. Có thể giảm pha loãng hoặc giảm áp lực nợ tùy phương án nhưng không tự tạo giá trị.","Changes the mix or terms of debt and equity, such as borrowing to repurchase shares or exchanging debt for equity. May reduce dilution or debt pressure depending on the transaction, but does not automatically create value.","Vay 40 rồi mua lại cổ phần 40: nợ tăng 40, equity giảm 40, tiền ròng không đổi trước phí.|Borrow 40 then repurchase shares for 40: debt rises 40, equity falls 40, net cash unchanged before fees."]];
  const transactionChapter8=chapters['business-foundations']['industry-moat'];
  const transactionGroups8=[['Mua bán và sáp nhập|Mergers and acquisitions',0,2],['Tách và thoái vốn|Separations and divestitures',2,6],['Hành động liên quan đến cổ phần|Shareholder corporate actions',6,9]];
  for(const [title,start,end] of transactionGroups8){
    const group=transactions8.slice(start,end);
    transactionChapter8.sections.push(B(title,group.map(([id,t,vi,en,e])=>t.split('|')[0]+': '+vi+' Ví dụ: '+e.split('|')[0]).join('\n\n'),group.map(([id,t,vi,en,e])=>t.split('|')[1]+': '+en+' Example: '+e.split('|')[1]).join('\n\n')));
  }
  transactionChapter8.sections.push(B('Mua lại cổ phần và EPS|Share repurchase and EPS','Mua lại cổ phần dùng tiền hoặc nguồn vay, thường làm giảm equity và số cổ phần lưu hành. EPS có thể tăng cơ học nếu lợi nhuận không đổi, nhưng chi phí lãi và thu nhập tiền mặt bị mất có thể làm lợi nhuận giảm. Giả sử lợi nhuận 100, số cổ phần bình quân 50 giảm còn 40: EPS tăng từ 2 lên 2,5 nếu lợi nhuận không đổi; không chứng minh giá trị nội tại tăng.','Repurchases use cash or borrowed funds and generally reduce equity and outstanding shares. EPS may rise mechanically if earnings stay constant, but interest expense and lost cash income can reduce earnings. Assuming earnings 100 and weighted-average shares falling from 50 to 40, EPS rises from 2 to 2.5 if earnings are unchanged; this does not establish higher intrinsic value.'));
  window.CFA_TEXTBOOK={chapters,sources,formulas,formatEquation};
})();
