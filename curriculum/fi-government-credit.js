/* Original bilingual instruction and fictional cases. CFA2027 LevelI. */
(function(){window.CFA_MODULE_REGISTRY.register({
  "course": "fixed-income",
  "id": "fi-government-credit",
  "batch": 64,
  "pdfPage": 21,
  "moduleTitle": "Credit Analysis for Government Issuers",
  "title": "Phân tích tín dụng chính phủ và chính quyền địa phương|Credit Analysis for Government Issuers",
  "lead": "Sovereign credit cần cả khả năng và ý chí trả nợ. Nợ/GDP là điểm bắt đầu,không thay nguồn thu,nghĩa vụ đáo hạn,khả năng tiếp cận ngoại tệ và quyền pháp lý của từng claim.|Sovereign credit needs both ability and willingness to pay. Debt/GDP is a starting point,not a substitute for revenues,maturities,usable FX and each claim’s legal rights.",
  "refs": [
    [
      "CFA · 2026 conceptual background; 2027 scope checked separately",
      "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/credit-analysis-for-government-issuers"
    ],
    [
      "CFA · 2027 Level I outline",
      "https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf"
    ],
    [
      "CFA · December 2026 errata",
      "https://www.cfainstitute.org/sites/default/files/2027-cfa-program-level-1-errata-notice.pdf"
    ]
  ],
  "outcomes": [
    "Phân tích các điểm đặc thù khi đánh giá sovereign và non-sovereign government debt.|Analyze special considerations for sovereign and non-sovereign government credit."
  ],
  "losLinks": [
    [
      [
        "fi15-sovereign",
        "fi15-ability",
        "fi15-willingness",
        "fi15-currency",
        "fi15-fiscal",
        "fi15-refinance",
        "fi15-reserves",
        "fi15-local",
        "fi15-revenue",
        "fi15-contingent"
      ],
      [
        "fi15-debt-gdp",
        "fi15-interest-revenue",
        "fi15-funding",
        "fi15-dscr",
        "fi15-fx-debt"
      ]
    ]
  ],
  "sections": [
    {
      "los": [
        1
      ],
      "id": "fi15-framework",
      "title": "1. Đúng issuer,đúng claim,đúng nguồn trả|1. Correct issuer,claim and payment source",
      "text": "Sovereign là cấp chính phủ có chủ quyền;subnational có thể là tỉnh,bang,thành phố;agency/quasi-government là legal entities phải đọc separately. Sovereign thu thuế/fees để phục vụ nghĩa vụ công,khác corporate dựa business cash flows,và enforcement không đơn giản như bankruptcy/liquidation doanh nghiệp. Không giả creditor có thể ép bán mọi tài sản công. Ghi obligor,denomination,governing law,guarantee,pledged revenues và dates;country name hoặc state ownership không thay documents.|Sovereigns differ from provinces,states,municipalities and separate agencies/quasi-government entities. Public revenues fund public obligations rather than a corporate business model,and enforcement differs from corporate bankruptcy/liquidation. Do not assume creditors can force sale of every public asset. Record obligor,currency,law,guarantees,pledged revenues and dates;country names/state ownership do not replace documents."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-ability-section",
      "title": "2. Ability:khả năng huy động resources đúng lúc|2. Ability:resources available at the right time",
      "text": "Phân tích economic size,income/diversification,growth,productivity,tax base và revenue collection capacity. Revenue concentration vào commodity hoặc một ngành tạo cyclical exposure;informal economy lớn có thể làm GDP cao mà tax collections yếu. Institutional capacity và credible data giúp forecast;political instability hoặc disaster có thể làm cash mismatch nhanh. Assets như land có economic value nhưng chưa chắc bán/chuyển thành cash đúng maturity. So nghĩa vụ bằng currency nào với receipts/access cùng currency,không chỉ aggregate wealth.|Assess economic size,income/diversification,growth,productivity,tax base and collection capacity. Commodity/sector concentration creates cyclical exposure;large informal GDP can coexist with weak collections. Institutions and reliable data support forecasts;instability/disasters can create fast cash gaps. Valuable land need not be liquid before maturity. Match obligations with receipts/access in the payment currency rather than aggregate wealth."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-willingness-section",
      "title": "3. Willingness:chính trị,institutions và incentives|3. Willingness:politics,institutions and incentives",
      "text": "Có resources chưa chắc muốn phân bổ cho bond service khi budget trade-offs lớn. Xem track record,rule of law,policy credibility,budget process,transparency và political incentives. Debt restructuring có thể được lựa chọn khi trả nợ đầy đủ gây chi phí chính trị/kinh tế lớn;không suy mọi missed payment chỉ do hết tiền. Ability/willingness tương tác:policy mất credibility có thể làm market access tắt,biến preference problem thành liquidity problem. Không gán định kiến về một quốc gia thay evidence và dated institutional analysis.|Resources do not guarantee allocation to bond service under fiscal trade-offs. Examine payment history,law,credibility,budget processes,transparency and incentives. Restructuring may be chosen amid political/economic costs of full payment;nonpayment is not always exhaustion of cash. Willingness and ability interact:lost credibility can close markets and create liquidity problems. Use dated evidence rather than country stereotypes."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-currency-section",
      "title": "4. Local currency khác foreign currency và local law|4. Local currency,foreign currency and local law differ",
      "text": "Local-currency denomination không đồng nghĩa local-law issuance;foreign holders có thể mua domestic-currency debt. Sovereign có own currency/central-bank arrangements khác monetary-union member hoặc fixed-rate regime. Money creation không là unconditional debt guarantee:legal/political independence,inflation,FX và confidence constraints quan trọng. Foreign-currency debt cần FX cash hoặc conversion access;reserve-currency status và deep capital markets có thể hỗ trợ nhưng không bảo đảm every sovereign claim. Kiểm tra share FX debt,index-linked obligations và maturity profile.|Local-currency denomination differs from local governing law;foreign investors can own domestic-currency debt. Own-currency states differ from monetary-union members/fixed-rate regimes. Money creation is not an unconditional guarantee:legal/political independence,inflation,FX and confidence constraints matter. FX debt needs FX cash or conversion access;reserve-currency status/deep markets can help without guaranteeing all claims. Inspect FX shares,indexation and maturities."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-fiscal-section",
      "title": "5. Tách debt stock,deficit và service burden|5. Separate debt stocks,deficits and service burdens",
      "text": "Debt/GDP so stock với annual nominal GDP phải cùng currency,government perimeter,date và gross/net definition. Deficit là flow theo accounting/cash convention;interest/revenue đo phần receipts bị hấp thụ bởi lãi. Tổng debt service còn principal maturity;gross funding thêm overall deficit và cash-buffer needs. Không dùng GDP như cash có thể trực tiếp thu. Net debt phụ thuộc liquidity/valuation của tài sản trừ đi;không net illiquid assets như cash mà không giải thích. Một low debt/GDP với narrow tax base hoặc short FX maturities vẫn có thể fragile. Trong cash-budget cases ở đây,overall deficit gồm interest và loại principal repayments vì chúng được thêm riêng khi tính GFN.|Debt/GDP compares stock with annual nominal GDP under consistent currency,perimeter,date and gross/net definition. Deficits are flows under defined accounting/cash conventions;interest/revenue measures the revenue share absorbed by interest. Service also includes principal;gross funding adds overall deficits/cash buffers. GDP is not immediately collectible cash. Net debt depends on assets’ liquidity/valuation;do not silently net illiquid assets like cash. Low debt/GDP can coexist with narrow revenues or short FX maturities. In these cash-budget cases,overall deficits include interest and exclude principal repayments,which enter GFN separately."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-rollover",
      "title": "6. Liquidity khác sustainable solvency|6. Liquidity versus sustainable solvency",
      "text": "Dated maturity ladder cho biết khi nào cần refinance,không chỉ average maturity. Investor base đa dạng,domestic savings,bank demand,market access,cash buffers và contingent facilities ảnh hưởng rollover. Một domestic banking system giữ nhiều sovereign debt có thể tạo bank-sovereign feedback:bank stress gây fiscal support needs,còn sovereign stress làm bank assets yếu. Stress test rates,revenue,FX,rollover và rescue obligations cùng nhau;không giả có market access vô hạn ở bất kỳ coupon nào.|A dated maturity ladder shows refinancing timing beyond average maturity. Investor diversity,domestic savings,banks,market access,buffers and conditional facilities affect rollover. Bank-sovereign feedback matters:banks may require fiscal support while sovereign stress weakens their assets. Stress rates,revenues,FX,rollovers and rescue obligations together;do not assume unlimited market access at any coupon."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-external",
      "title": "7. External position và reserves usable|7. External positions and usable reserves",
      "text": "Đánh giá foreign-currency receipts,exports/current-account structure,external debt maturity,reserve accessibility và constraints. Gross reserves không chắc tất cả available cho fiscal debt service:có encumbrance,liquidity/currency mismatch hoặc institutional limits. Sovereign revenue bằng local currency không tự trả USD nếu FX market đóng. Currency depreciation làm local value của FX debt tăng,nhưng tác động debt/GDP còn phụ thuộc nominal GDP,inflation và valuation. Report both currency cash gap và translated stock;không trộn national external debt với sovereign external debt khi perimeter khác.|Assess FX receipts,exports/current-account structure,external maturities,reserve access and constraints. Gross reserves need not all be available for fiscal service due to encumbrance,liquidity/currency mismatch or institutional limits. Local revenues cannot automatically repay USD if conversion closes. Depreciation raises local FX-debt value,but debt/GDP also depends on nominal GDP/inflation/valuation. Separate currency cash gaps from translated stocks and national external from sovereign external debt."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-subnational",
      "title": "8. General obligation của địa phương cần scope rõ|8. Subnational general obligations need scope",
      "text": "Subnational tax-backed obligations dựa vào authority và pledged resources theo law;không mọi municipality được tự tăng mọi tax hoặc phát hành own currency. Xem local economy/revenue base,budget flexibility,transfers từ cấp trên,pension liabilities và legal borrowing limits. Transfer dependence tạo risk khi central budget stress;central support expectations không tự enforceable guarantee. Một general-obligation label cần đọc actual pledge,priority và remedies,không copy sovereign powers vào municipality.|Tax-backed subnational debt relies on legal authority/pledged resources;municipalities do not universally control all taxes or issue their own currency. Assess economy/revenues,budget flexibility,transfers,pensions and legal borrowing limits. Transfer dependence can transmit central stress;expected support is not an enforceable guarantee. Read pledges,priority and remedies rather than copy sovereign powers onto municipalities."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-project",
      "title": "9. Revenue bond:đi từ project cash tới debt service|9. Revenue bonds:project cash to service",
      "text": "Revenue/project-backed bonds cần phân tích demand,tariff authority,collection,operating costs,maintenance capex,reserve accounts và waterfall. DSCR dùng eligible net cash available for debt service chia scheduled principal+interest trong cùng kỳ,theo definitions đã nêu. Không dùng gross revenue/interest thay DSCR. Toll-road volume giảm 20% có thể làm net cash giảm lớn hơn 20% khi costs fixed. Covenant minimums,cash trapping và support obligations theo contract,không coi DSCR dưới 1 tự động legal default nếu có buffers/other remedies.|Project-backed bonds require demand,tariffs,collections,costs,maintenance capex,reserves and waterfalls. DSCR is defined eligible net cash over scheduled principal plus interest in the same period,not gross revenue over interest. With fixed costs,a 20% volume decline can reduce net cash by more than 20%. Covenant floors,traps and support depend on contracts;DSCR below 1 is not automatically a legal default if buffers/remedies exist."
    },
    {
      "los": [
        1
      ],
      "id": "fi15-contingent",
      "title": "10. Kết luận có stress,claim và evidence gaps|10. Conclude with stress,claims and evidence gaps",
      "text": "Tổng hợp ability/willingness,base/stress budgets,maturity/FX gaps và legal claim. Thêm contingent liabilities từ guarantees,state firms,banks,pensions,public-private projects hoặc disasters;không double count khoản đã nằm consolidated debt. Explicit guarantee cần đọc provider,scope,currency và conditions;state ownership không thay guarantee. Trình dữ liệu yếu,assumptions và signposts làm thay credit view. Ratio dashboard là công cụ đặt câu hỏi,không score tự động cho rating hoặc recommendation.|Synthesize ability/willingness,budgets,maturity/FX gaps and legal claims. Include contingent guarantees,state firms,banks,pensions,projects/disasters without double-counting consolidated debt. Inspect explicit guarantee provider,scope,currency and conditions;ownership is not a guarantee. State weak data,assumptions and review triggers. Ratios guide questions rather than automatically assign ratings or recommendations."
    }
  ],
  "concepts": [
    {
      "id": "fi15-sovereign",
      "title": "Sovereign credit|Sovereign credit",
      "preview": "Khả năng và ý chí thực hiện claim.|Ability and willingness to honor claims.",
      "text": "Tax/revenues,policy và legal context cùng quan trọng. Không corporate liquidation assumptions.|Revenues,policy and law matter together. Do not apply corporate liquidation assumptions.",
      "example": "Cùng debt/GDP chưa cùng risk.|Equal debt/GDP is not equal risk.",
      "aliases": [
        "sovereign credit"
      ],
      "related": []
    },
    {
      "id": "fi15-ability",
      "title": "Ability to pay|Ability to pay",
      "preview": "Nguồn lực đúng currency và thời điểm.|Resources in the required currency and time.",
      "text": "GDP khác taxable cash. Không chỉ một ratio.|GDP differs from tax cash. Not one ratio.",
      "example": "Land value chưa chắc refinance maturity.|Land value need not refinance a maturity.",
      "aliases": [
        "ability to pay"
      ],
      "related": []
    },
    {
      "id": "fi15-willingness",
      "title": "Willingness to pay|Willingness to pay",
      "preview": "Ưu tiên chính sách và institutions.|Policy priorities and institutions.",
      "text": "Có resources vẫn có political trade-offs. Không suy chỉ từ stereotypes.|Resources coexist with political trade-offs. Do not infer from stereotypes.",
      "example": "Credibility ảnh hưởng access.|Credibility affects access.",
      "aliases": [
        "willingness to pay"
      ],
      "related": []
    },
    {
      "id": "fi15-currency",
      "title": "Currency và luật áp dụng|Currency and governing law",
      "preview": "Denomination khác jurisdiction.|Denomination differs from jurisdiction.",
      "text": "Local-currency không tự local-law hoặc risk-free. Money creation có constraints.|Local-currency need not mean local-law or risk-free. Money creation has constraints.",
      "example": "USD service cần USD cash/access.|USD service needs USD cash/access.",
      "aliases": [
        "local-currency",
        "foreign-currency"
      ],
      "related": []
    },
    {
      "id": "fi15-fiscal",
      "title": "Fiscal capacity|Fiscal capacity",
      "preview": "Stocks,flows và revenue burden.|Stocks,flows and revenue burdens.",
      "text": "Match scope/date/currency. Debt/GDP không là DSCR.|Match scope,date and currency. Debt/GDP is not DSCR.",
      "example": "Interest 30/revenue 150=20%.|Interest 30/revenue 150=20%.",
      "aliases": [
        "debt/GDP",
        "interest/revenue"
      ],
      "related": []
    },
    {
      "id": "fi15-refinance",
      "title": "Gross financing need|Gross financing need",
      "preview": "Funding deficit và principal maturities.|Funding deficits and principal maturities.",
      "text": "Cash buffer changes cũng cần tài trợ. Gross issue khác net debt increase.|Cash-buffer changes also need funding. Gross issuance differs from net debt growth.",
      "example": "Deficit 20+maturities 150=170.|Deficit 20+maturities 150=170.",
      "aliases": [
        "gross financing need",
        "maturity ladder"
      ],
      "related": []
    },
    {
      "id": "fi15-reserves",
      "title": "Usable FX reserves|Usable FX reserves",
      "preview": "FX resources thực sự accessible.|Actually accessible FX resources.",
      "text": "Gross reserves có thể encumbered/illiquid. Perimeter sovereign/external phải khớp.|Gross reserves can be encumbered/illiquid. Match sovereign/external scope.",
      "example": "Usable 30 USD so service 40 USD có gap 10 USD.|Usable 30 USD against 40 USD service leaves 10 USD gap.",
      "aliases": [
        "usable reserves",
        "usable FX"
      ],
      "related": []
    },
    {
      "id": "fi15-local",
      "title": "Subnational tax pledge|Subnational tax pledge",
      "preview": "Tax authority và claim scope theo law.|Tax authority and claim scope follow law.",
      "text": "Transfers/constraints ảnh hưởng ability. Không copy monetary powers sovereign.|Transfers/constraints affect ability. Do not copy sovereign monetary powers.",
      "example": "GO label không tự central guarantee.|A GO label is not central guarantee.",
      "aliases": [
        "general-obligation",
        "tax-backed"
      ],
      "related": []
    },
    {
      "id": "fi15-revenue",
      "title": "Project DSCR|Project DSCR",
      "preview": "Net available cash trên scheduled service.|Net available cash over scheduled service.",
      "text": "Interest+principal,cùng kỳ và definitions. Không gross revenue/interest.|Interest plus principal,same period and definitions. Not gross revenue over interest.",
      "example": "(200−80)/100=1,2.|(200−80)/100=1.2.",
      "aliases": [
        "DSCR",
        "revenue bond"
      ],
      "related": []
    },
    {
      "id": "fi15-contingent",
      "title": "Contingent liabilities|Contingent liabilities",
      "preview": "Nghĩa vụ có thể phát sinh từ events.|Obligations that may arise from events.",
      "text": "Support/guarantees có scope riêng. Tránh double count consolidated debt.|Support/guarantees have their own scope. Avoid double-counting consolidated debt.",
      "example": "Bank rescue có thể tạo fiscal need.|Bank rescues may create fiscal needs.",
      "aliases": [
        "contingent liabilities"
      ],
      "related": []
    }
  ],
  "formulas": [
    {
      "id": "fi15-debt-gdp",
      "name": "Debt-to-GDP cùng phạm vi|Consistent-scope debt/GDP",
      "eq": "d=frac(D;GDP)",
      "vars": "D: debt stock theo gross/net/government perimeter đã ghi;GDP:annual nominal GDP cùng currency/date convention;d:decimal ratio.|D:debt stock under stated gross/net/government scope;GDP:annual nominal GDP in matching currency/date convention;d:decimal ratio.",
      "example": "600/1000=60%.|600/1000=60%.",
      "trap": "Không thay cash debt service bằng GDP.|GDP is not cash debt service."
    },
    {
      "id": "fi15-interest-revenue",
      "name": "Interest burden|Interest burden",
      "eq": "b=frac(I;Rev)",
      "vars": "I:interest service trong kỳ;Rev:government revenue cùng kỳ/perimeter/currency;b:decimal burden.|I:period interest service;Rev:matching-period/perimeter/currency revenue;b:decimal burden.",
      "example": "30/150=20%.|30/150=20%.",
      "trap": "Principal maturity chưa gồm trong I.|I excludes principal maturities."
    },
    {
      "id": "fi15-funding",
      "name": "Simple gross financing need|Simple gross financing need",
      "eq": "GFN=Deficit+Maturing+(Cash₁−Cash₀)",
      "vars": "Deficit:cash spending đã gồm interest nhưng không principal repayments,trừ cash revenue;Maturing:principal trả trong kỳ;Cash₀/Cash₁:opening/target buffers;GFN:currency funding. Không asset sales/other flows.|Deficit:cash outlays including interest but excluding principal repayments,less cash revenue;Maturing:principal repayments;Cash₀/Cash₁:opening/target buffers;GFN:currency funding,no asset sales/other flows.",
      "example": "20+150+(10−10)=170.|20+150+(10−10)=170.",
      "trap": "Không cộng interest lần nữa vào overall deficit.|Do not add interest again to an overall deficit."
    },
    {
      "id": "fi15-dscr",
      "name": "Defined project DSCR|Defined project DSCR",
      "eq": "DSCR=frac(CFADS;Interest+Principal)",
      "vars": "CFADS:eligible net cash available for debt service sau costs theo case;Interest/Principal:scheduled same-period debt service;DSCR:times. Không extra sources trừ khi được nêu.|CFADS:eligible net cash after stated costs;Interest/Principal:scheduled same-period service;DSCR:times;no extra sources unless stated.",
      "example": "Revenue 200,cost 80,service 100 →1,2.|Revenue 200,cost 80,service 100 →1.2.",
      "trap": "Đọc treatment maintenance capex/reserve theo contract.|Read maintenance-capex/reserve treatment under the contract."
    },
    {
      "id": "fi15-fx-debt",
      "name": "Translate FX debt stock|Translate FX debt stock",
      "eq": "D_local=D_FX×e",
      "vars": "D_FX:foreign-currency debt amount;e:local units per 1 FX;D_local:translated local stock;không hedges/valuation khác trong case.|D_FX:foreign-currency debt;e:local units per 1 FX;D_local:translated stock;no hedges/other adjustments in the case.",
      "example": "100 USD×25 local/USD=2500 local.|100 USD×25 local/USD=2500 local.",
      "trap": "Cash FX service và stock translation khác việc.|FX service cash and stock translation differ."
    }
  ],
  "examples": [
    {
      "id": "fi15-case-ratios",
      "los": [
        1
      ],
      "title": "Hai governments cùng debt/GDP 60%|Two governments with 60% debt/GDP",
      "facts": "Fictional A/B:debt 600,annual nominalGDP 1000,matching scope/currency. A revenue 200,interest 20,maturities 30,overall deficit 10. B revenue 100,interest 30,maturities 150,overall deficit 20. Cash buffers unchanged,no other flows.|Fictional A/B:debt 600,annual nominalGDP 1000,matching scope/currency. A revenue 200,interest 20,maturities 30,overall deficit 10. B revenue 100,interest 30,maturities 150,overall deficit 20. Cash buffers unchanged,no other flows.",
      "answer": "Cả hai 60% debt/GDP;interest/revenue A 10%,B 30%;GFN A 40,B 170. B có measured near-term funding/revenue burden cao hơn trong inputs,nhưng chưa đủ để assign rating chỉ từ ba ratios;market access,institutions,currency và assets còn thiếu.|Both 60% debt/GDP;interest/revenue A 10%,B 30%;GFN A 40,B 170. B has greater measured near-term funding/revenue burdens,but ratios alone cannot assign ratings;market access,institutions,currency and assets are missing."
    },
    {
      "id": "fi15-case-fx",
      "los": [
        1
      ],
      "title": "FX stock tăng trong local accounts|FX stocks rise in local accounts",
      "facts": "Government debt 100 USD,exchange quote từ 20 lên 25 local/USD. Nominal GDP local 10000 không đổi để isolate translation;no hedges. Usable fiscal FX resources 30 USD,near-term FX service 40 USD,no extra inflows in cash-gap test.|Debt 100 USD,exchange quote rises 20 to 25 local/USD;nominal localGDP 10000 held fixed to isolate translation;no hedges. Usable fiscal FX 30 USD,near-term FX service 40 USD,no extra cash inflows.",
      "answer": "Translated debt 2000→2500 local;ratio 20%→25% dưới fixed GDP assumption. FX cash gap 10 USD không biến mất vì local GDP lớn. Quote tăng 25% không nghĩa local currency mất 25% theo reciprocal-value calculation;ở đây chỉ ghi đúng quote direction.|Translated debt 2000→2500 local;ratio 20%→25% at fixed GDP. FX cash gap 10 USD remains despite large GDP. A 25% rise in this quote is not a 25% fall in reciprocal local-currency value;record the quote direction accurately."
    },
    {
      "id": "fi15-case-project",
      "los": [
        1
      ],
      "title": "Revenue shock có leverage lên DSCR|A revenue shock leverages DSCR",
      "facts": "Toll project revenues 200,cash costs 80,eligible CFADS=revenues−costs,scheduled interest+principal 100. Stress revenue−20%,cost fixed 80. No reserves,extra support or other cash sources in this cash-gap calculation.|Toll revenues 200,cash costs 80,CFADS=revenues−costs,scheduled interest+principal 100. Stress revenue−20%,cost fixed 80;no reserves,support or other sources in the cash-gap calculation.",
      "answer": "Base CFADS 120,DSCR 1,2;stress revenue 160,CFADS 80,DSCR 0,8,cash gap 20. Không lấy 1,2×80%=0,96 vì fixed cost không giảm. Legal event/default vẫn theo contract/grace/remedies,chứ ratio một mình không quyết định.|Base CFADS 120,DSCR 1.2;stress revenues 160,CFADS 80,DSCR 0.8,cash gap 20. Multiplying 1.2 by 80% wrongly assumes costs fall. Legal default events depend on contracts/grace/remedies,not the ratio alone."
    },
    {
      "id": "fi15-case-guarantee",
      "los": [
        1
      ],
      "title": "Agency có logo government nhưng claim riêng|An agency has a government logo but a separate claim",
      "facts": "State-owned infrastructure entity phát hành bằng legal entity riêng;documents không có explicit central guarantee. Dự án dựa user fees và support expectations;chưa đủ facts về support agreements hoặc insolvency rules.|A state-owned infrastructure entity issues through a separate legal entity;documents lack an explicit central guarantee. Repayment relies on fees/support expectations;support agreements and insolvency rules are not fully known.",
      "answer": "Phân tích project cash,claim priority,legal authority và support evidence;không chuyển bond thành sovereign claim chỉ vì ownership/logo. Nêu evidence gaps và conditions khiến support enforceable nếu có. Không invent sovereign rating cho issue.|Analyze project cash,priority,authority and support evidence;ownership/logo does not turn it into a sovereign claim. State evidence gaps and any conditions for enforceable support. Do not invent a sovereign issue rating."
    }
  ],
  "questions": [
    {
      "los": 1,
      "id": "fi15-q01",
      "question": "Sovereign credit cần cả yếu tố nào?|Which two dimensions matter for sovereign credit?",
      "options": [
        "Ability và willingness to pay|Ability and willingness to pay",
        "Chỉ GDP lớn|Only large GDP",
        "Chỉ coupon cao|Only high coupons"
      ],
      "correct": 0,
      "explanation": "Resources và incentives/institutions cùng quan trọng.|Resources and incentives/institutions matter.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q02",
      "question": "Local-currency debt có tự risk-free/local-law?|Is local-currency debt automatically risk-free/local-law?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu foreign holders mua|Yes if foreigners buy it"
      ],
      "correct": 0,
      "explanation": "Currency,law và credit là thuộc tính khác.|Currency,law and credit differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q03",
      "question": "Ứng dụng:interest 30,revenue 150,cùng kỳ/scope. Interest burden %?|Enrichment:interest 30,revenue 150,same period/scope. Interest burden %?",
      "options": [
        "20%|20%",
        "5%|5%",
        "30%|30%"
      ],
      "correct": 0,
      "explanation": "30/150.|30/150.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi15-q04",
      "question": "Ứng dụng:debt 600,annual nominalGDP 1000,cùng scope/currency. Debt/GDP?|Enrichment:debt 600,annual nominalGDP 1000,matching scope/currency. Debt/GDP?",
      "options": [
        "60%|60%",
        "40%|40%",
        "166,67%|166.67%"
      ],
      "correct": 0,
      "explanation": "600/1000.|600/1000.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi15-q05",
      "question": "Ứng dụng:overall cash deficit 20 đã gồm interest,principal maturity 150,cash buffer unchanged,no other flows. GFN?|Enrichment:overall cash deficit 20 includes interest,principal maturity 150,cash unchanged,no other flows. GFN?",
      "options": [
        "170|170",
        "150|150",
        "20|20"
      ],
      "correct": 0,
      "explanation": "Deficit+principal maturities,không double count interest.|Deficit plus maturities,do not double-count interest.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi15-q06",
      "question": "Large gross reserves có tự available toàn bộ cho fiscal FX service?|Are all large gross reserves automatically available for fiscal FX service?",
      "options": [
        "Không;accessibility/encumbrance/currency cần xét|No;check access,encumbrance and currency",
        "Có|Yes",
        "Có nếu debt thấp|Yes if debt is low"
      ],
      "correct": 0,
      "explanation": "Usable resources khác headline stock.|Usable resources differ from headline stocks.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q07",
      "question": "General-obligation municipal label có tự central sovereign guarantee?|Does a municipal general-obligation label automatically imply a central sovereign guarantee?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu có tax receipts|Yes with taxes"
      ],
      "correct": 0,
      "explanation": "Đọc pledge/authority/guarantee.|Read pledges,authority and guarantees.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q08",
      "question": "Creditors có thể mặc định liquidate sovereign như corporation?|Can creditors assume corporate-style sovereign liquidation?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu foreign currency|Yes for foreign currency"
      ],
      "correct": 0,
      "explanation": "Enforcement frameworks khác.|Enforcement frameworks differ.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q09",
      "question": "Ứng dụng:project revenue 200,cost 80,CFADS=revenue−cost,service 100. Revenue−20%,cost fixed. Stress DSCR?|Enrichment:project revenue 200,cost 80,CFADS=revenue−cost,service 100. Revenue−20%,cost fixed. Stress DSCR?",
      "options": [
        "0,8|0.8",
        "0,96|0.96",
        "1,2|1.2"
      ],
      "correct": 0,
      "explanation": "(160−80)/100.|(160−80)/100.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi15-q10",
      "question": "Ứng dụng:FX debt 100 USD,quote 25 local/USD,no hedges. Local stock?|Enrichment:FX debt 100 USD,quote 25 local/USD,no hedges. Local stock?",
      "options": [
        "2.500|2,500",
        "4|4",
        "100|100"
      ],
      "correct": 0,
      "explanation": "Multiply FX amount by local/FX quote.|Multiply FX amount by local/FX quote.",
      "type": "numerical"
    },
    {
      "los": 1,
      "id": "fi15-q11",
      "question": "State ownership có thay explicit guarantee?|Does state ownership replace an explicit guarantee?",
      "options": [
        "Không|No",
        "Có|Yes",
        "Có nếu entity lớn|Yes for large entities"
      ],
      "correct": 0,
      "explanation": "Ownership khác enforceable payment obligation.|Ownership differs from enforceable payment obligations.",
      "type": "application"
    },
    {
      "los": 1,
      "id": "fi15-q12",
      "question": "Debt/GDP một mình có đủ kết luận rating?|Is debt/GDP alone enough to assign a rating?",
      "options": [
        "Không;cash schedule,currency,institutions và willingness còn cần|No;cash timing,currency,institutions and willingness still matter",
        "Có|Yes",
        "Có nếu ratio dưới 60%|Yes below 60%"
      ],
      "correct": 0,
      "explanation": "Không có universal threshold trong bài.|No universal threshold is given.",
      "type": "application"
    }
  ],
  "recall": "Bạn cần hỏi gì ngoài debt/GDP trước khi tin một public debt claim?|What should be asked beyond debt/GDP before relying on a public debt claim?",
  "recallAnswer": "Ai nợ,theo luật/currency nào,nguồn cash/FX usable,khi nào maturity,ability/willingness và scope guarantee/pledge;stress và data gaps.|Who owes,under which law/currency,usable cash/FX,maturities,ability/willingness and guarantee/pledge scope;stress and data gaps."
});})();
