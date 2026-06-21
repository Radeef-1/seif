// ==========================================================================
// TRANSLATIONS DICTIONARY (STATIC LABELS ONLY)
// ==========================================================================
const translations = {
    en: {
        logo_first: "SEIF",
        logo_second: "EL-DEN",
        logo_sub: "GROWTH ARCHITECT",
        nav_mandate: "Mandate",
        nav_focus: "Focus Areas",
        nav_lab: "Growth Lab",
        nav_exp: "Experience",
        nav_cert: "Certifications",
        nav_contact: "Contact",
        btn_consultation: "Consultation",
        btn_simulator: "Open Growth Lab",
        btn_resume: "Download Resume",
        stat_1_suffix: "M+ SAR",
        stat_1_label: "Portfolio Revenue Led",
        stat_2_label: "Operational Scaling",
        stat_3_label: "Multi-location Branches",
        stat_4_suffix: "x+",
        stat_4_label: "Peak ROAS Achieved",
        brands_tag: "Brand Footprint",
        brands_title: "Advised & Directed Portfolio",
        brands_description: "C-Suite mandates, growth operations, and advisory launches led across diversified MENA industries.",
        focus_tag: "Capabilities",
        focus_title: "Strategic Growth Focus",
        focus_description: "A systematic, design-driven approach to solving commercial bottlenecks and engineering sustainable scale.",
        focus_card_1_title: "Revenue Architecture",
        focus_card_1_desc: "Sustainable commercial infrastructure targeting channel optimization, unit economics, customer lifetime value, and margin health.",
        focus_card_2_title: "Scaling Architecture",
        focus_card_2_desc: "Multi-location replication frameworks. Building organizational leverage and expanding unit footprint while preserving profitability metrics.",
        focus_card_3_title: "Market Entry",
        focus_card_3_desc: "Geographic expansion, brand portfolio sequencing, and structural market mapping tailored to institutional constraints and risk modeling.",
        focus_card_4_title: "Commercial Systems",
        focus_card_4_desc: "Infrastructure modernization: CRM, enterprise BI setups, governance structures, and analytical engines enabling board decisions.",
        method_title: "Bridges Strategy™ Framework",
        method_badge: "Proprietary Model",
        method_desc: "A capital allocation framework explicitly linking board-level strategy to commercial line-level execution. Incorporates structured channel mechanics, ROI thresholds, and capacity-constraint mapping to de-risk high-velocity expansion cycles.",
        doctrine_title: "Revenue Architecture: The Doctrine",
        doctrine_badge: "Featured Publication",
        doctrine_desc: "A structured framework on how organizations engineer sustainable growth through financial design, strategic capital allocation, and unit economics—shifting from ad-hoc marketing to an engineered commercial system.",
        btn_read_doctrine: "Read on LinkedIn",
        sim_tag: "Simulator",
        sim_title: "Growth Architecture Lab",
        sim_description: "Simulate how strategic parameters impact attributable revenue, efficiency, and scale under the Bridges Strategy™ framework.",
        sim_ctrl_title: "Model Parameters",
        sim_ctrl_desc: "Drag the parameters below to see the dynamic output values on the right dashboard.",
        sim_param_capital: "Annual Capital Allocation",
        sim_bound_cap_min: "1.0M SAR",
        sim_bound_cap_max: "15.0M SAR",
        sim_param_cac: "CAC Optimization Rate",
        sim_bound_cac_min: "0% (No Optim.)",
        sim_bound_cac_max: "60% (Max Optim.)",
        sim_param_branches: "Scale Footprint (Branches)",
        sim_bound_branches_min: "3 Branches",
        sim_bound_branches_max: "50 Branches",
        sim_param_channel: "Channel Digital Mix",
        sim_bound_channel_min: "10% Offline",
        sim_bound_channel_max: "95% Digital Dominant",
        sim_out_title: "Performance Projections",
        sim_out_revenue: "Attributable Portfolio Revenue",
        sim_out_roi: "Average Investment ROI Multiplier",
        sim_out_breakeven: "Est. Break-Even Speed (Months)",
        sim_out_leverage: "Organizational Leverage Index",
        sim_disclaimer: "<strong>Note:</strong> Projections are calculated based on mathematical modeling of previous portfolio performance, utilizing typical benchmarks derived from Seif El-Den's advisory experience across diversified hospitality, retail, and B2B sectors.",
        exp_tag: "Timeline",
        exp_title: "Operating & Advisory Experience",
        exp_description: "Proven execution track record spanning C-suite mandates and corporate recovery.",
        badge_advisory: "Advisory",
        badge_scaling_lead: "10x Scale Lead",
        cert_tag: "Credentials",
        cert_title: "Licenses & Certifications",
        cert_description: "Professional credentials and advanced executive education from top international institutions.",
        cert_filter_all: "All Credentials",
        cert_filter_growth: "Growth & Marketing",
        cert_filter_management: "Management & PM",
        gov_tag: "Governance & C-Suite",
        gov_title: "Boardroom Alignment & Capital Advisory",
        gov_desc: "I operate at the intersection of boardroom strategy and operational reality. I enable boards and C-suite teams to visualize scale constraints and execute risk-hedged growth paths.",
        gov_list_title: "Selected Advisory Engagements",
        contact_tag: "Get in Touch",
        contact_lbl_email: "Email Address",
        contact_lbl_phone: "Phone Number",
        contact_lbl_loc: "Location Focus",
        contact_panel_title: "Mandate Focus",
        nav_projects: "Advisory Projects",
        proj_tag: "Case Studies",
        proj_title: "Selected Advisory Projects",
        proj_description: "Key entrepreneurial, scaling, and GTM launches led or advised by Seif El-Den.",
        badge_contract: "Contract",
        badge_cro: "Chief Revenue Officer",
        gov_feat_1_title: "Capital Sequencing:",
        gov_feat_1_desc: "De-risking capital injection points to fit organizational bandwidth.",
        gov_feat_2_title: "Risk Modeling:",
        gov_feat_2_desc: "Multi-brand portfolio correlation analyses and contingency mitigation.",
        gov_feat_3_title: "Operational Capacity:",
        gov_feat_3_desc: "Mapping infrastructure thresholds to avoid scaling failure.",
        sim_tab_bridges: "Bridges Strategy™ Simulator",
        sim_tab_ltvcac: "LTV:CAC Economics",
        sim_tab_payback: "CAC Payback & Break-Even",
        sim_tab_roas: "Marketing ROI & ROAS",
        ltv_ctrl_title: "LTV & CAC Variables",
        ltv_ctrl_desc: "Adjust variables below to calculate your unit economics and scale potential.",
        ltv_param_aov: "Average Order Value (AOV)",
        ltv_bound_aov_min: "10 SAR",
        ltv_bound_aov_max: "1,000 SAR",
        ltv_param_freq: "Purchase Frequency (Yearly)",
        ltv_bound_freq_min: "1 time",
        ltv_bound_freq_max: "24 times",
        ltv_param_margin: "Gross Margin %",
        ltv_bound_margin_min: "10%",
        ltv_bound_margin_max: "95%",
        ltv_param_lifespan: "Customer Lifespan (Years)",
        ltv_bound_lifespan_min: "0.5 Yr",
        ltv_bound_lifespan_max: "5.0 Yrs",
        ltv_param_cac: "Customer Acquisition Cost (CAC)",
        ltv_bound_cac_min: "10 SAR",
        ltv_bound_cac_max: "500 SAR",
        ltv_out_title: "Unit Economics Analysis",
        ltv_out_ltv: "Calculated Customer LTV",
        ltv_out_ltv_margin: "Margin-Adjusted LTV",
        ltv_out_ratio: "LTV : CAC Ratio",
        ltv_out_health: "Economics Health Status",
        ltv_disclaimer: "<strong>LTV:CAC Benchmarks:</strong> Less than 1.0x is critical (losing money on every acquired customer). 1.0x-3.0x is average. 3.0x-5.0x is excellent. Above 5.0x means underinvesting in customer acquisition.",
        pay_ctrl_title: "Payback & Fixed Variables",
        pay_ctrl_desc: "Configure client margins and fixed overhead parameters to map break-even thresholds.",
        pay_param_profit: "Avg Profit / Customer / Month",
        pay_bound_profit_min: "5 SAR",
        pay_bound_profit_max: "500 SAR",
        pay_param_cac: "Customer Acquisition Cost (CAC)",
        pay_bound_cac_min: "10 SAR",
        pay_bound_cac_max: "500 SAR",
        pay_param_fixed: "Monthly Fixed Overhead",
        pay_bound_fixed_min: "2K SAR",
        pay_bound_fixed_max: "150K SAR",
        pay_param_margin: "Gross Margin %",
        pay_bound_margin_min: "10%",
        pay_bound_margin_max: "95%",
        pay_out_title: "Payback & Overhead Insights",
        pay_out_payback: "CAC Payback Speed",
        pay_out_breakeven: "Monthly Break-Even Rev.",
        pay_out_customers: "Active Customers for Break-Even",
        pay_disclaimer: "<strong>Note:</strong> Fast CAC payback periods (typically < 12 months for B2C, < 18 months for B2B) are critical to de-risk rapid scaling cycles and manage cash flow burn rates.",
        roas_ctrl_title: "Campaign Parameters",
        roas_ctrl_desc: "Set campaign budget and projected sales output to monitor attribution and ROAS limits.",
        roas_param_budget: "Marketing Campaign Budget",
        roas_bound_budget_min: "1K SAR",
        roas_bound_budget_max: "100K SAR",
        roas_param_revenue: "Attributable Sales Revenue",
        roas_bound_rev_min: "2K SAR",
        roas_bound_rev_max: "500K SAR",
        roas_param_margin: "Product Gross Margin %",
        roas_bound_margin_min: "10%",
        roas_bound_margin_max: "95%",
        roas_out_title: "Campaign Attribution Dashboard",
        roas_out_roas: "Attained ROAS",
        roas_out_profit: "Net Campaign Profit",
        roas_disclaimer: "<strong>Note:</strong> ROAS measures gross marketing efficiency, but Margin-adjusted Campaign ROI provides the true picture of profitability. A campaign can have a high ROAS but be unprofitable if margins are thin.",
        sim_tab_diagnostic: "Scale Readiness Index",
        dl_tag: "Thought Leadership",
        dl_title: "C-Suite Publications & Playbooks",
        dl_description: "Download executive guides and playbook models formulated under the Bridges Strategy™ framework.",
        pub_1_title: "Revenue Architecture: The Doctrine",
        pub_1_desc: "A diagnostic guide detailing capital allocation models, CAC payback limits, and digital margin protection for enterprise CEOs.",
        pub_btn_download: "Download Playbook",
        pub_2_title: "The Saudi Scale Playbook",
        pub_2_desc: "A detailed framework mapping branch expansion, capacity limit modeling, and local market entries in the GCC region.",
        diag_ctrl_title: "Scale Readiness Index Assessment",
        diag_ctrl_desc: "Answer the diagnostic questions below to evaluate commercial and operational readiness.",
        diag_btn_prev: "Previous Question",
        diag_btn_next: "Next Question",
        diag_out_title: "Diagnostic Audit Report",
        diag_active_title: "Complete the diagnostic on the left.",
        diag_active_desc: "Your dynamic C-suite readiness rating and custom strategic recommendations will generate here in real-time.",
        diag_out_score: "Readiness Score",
        diag_out_status: "Readiness Rating",
        diag_rec_title: "Strategic C-Suite Mandates:",
        diag_btn_cta: "Request C-Suite Audit Session",
        contact_placeholder_name: "Name",
        contact_placeholder_email: "Email Address",
        contact_placeholder_msg: "Your Message / Mandate Details",
        contact_btn_send: "Send Message",
        contact_success_msg: "Opening email client to send your message..."
    },
    ar: {
        logo_first: "سيف",
        logo_second: "الدين",
        logo_sub: "مهندس نمو مؤسسي",
        nav_mandate: "الميثاق",
        nav_focus: "مجالات التركيز",
        nav_lab: "مختبر النمو",
        nav_exp: "الخبرة",
        nav_cert: "الشهادات",
        nav_contact: "التواصل",
        btn_consultation: "استشارة",
        btn_simulator: "افتح مختبر النمو",
        btn_resume: "تحميل السيرة الذاتية",
        stat_1_suffix: "مليون ريال",
        stat_1_label: "عوائد المحفظة المدارة",
        stat_2_label: "التسويق والتوسع",
        stat_3_label: "فروع متعددة المواقع",
        stat_4_suffix: "ضعف",
        stat_4_label: "أعلى عائد محقق على الإعلانات (ROAS)",
        brands_tag: "سجل العلامات التجارية",
        brands_title: "المحفظة الاستشارية والتنفيذية",
        brands_description: "إدارات تنفيذية، وعمليات نمو، وإطلاقات استشارية في مختلف القطاعات التجارية بمنطقة الشرق الأوسط.",
        focus_tag: "القدرات الاستراتيجية",
        focus_title: "التركيز الاستراتيجي للنمو",
        focus_description: "منهجية منظمة وموجهة بالتصميم لحل عقبات العمليات التجارية وهندسة التوسع المستدام.",
        focus_card_1_title: "هندسة الإيرادات",
        focus_card_1_desc: "بنية تحتية تجارية مستدامة تستهدف تحسين القنوات، واقتصاديات الوحدة، والقيمة الحياتية للعميل، وسلامة هوامش الأرباح.",
        focus_card_2_title: "هندسة التوسع",
        focus_card_2_desc: "أطر عمل لتكرار الفروع متعددة المواقع. بناء الرافعة التنظيمية وتوسيع انتشار الوحدات مع الحفاظ على مقاييس الربحية التشغيلية.",
        focus_card_3_title: "دخول الأسواق",
        focus_card_3_desc: "التوسع الجغرافي، تسلسل محفظة العلامات التجارية، وتخطيط الأسواق الهيكلي بما يتناسب مع القيود المؤسسية ونمذجة المخاطر.",
        focus_card_4_title: "الأنظمة التجارية",
        focus_card_4_desc: "تحديث البنية التحتية: أنظمة CRM، إعداد ذكاء الأعمال للمؤسسات، هياكل الحوكمة، والمحركات التحليلية لتمكين قرارات مجلس الإدارة.",
        method_title: "إطار عمل Bridges Strategy™",
        method_badge: "نموذج ملكية فكرية خاصة",
        method_desc: "إطار عمل لتخصيص رأس المال يربط بوضوح بين استراتيجية مجلس الإدارة والتنفيذ التجاري على مستويات التشغيل. يدمج آليات القنوات المنظمة، عتبات العائد على الاستثمار، ورسم قيود السعة لتقليل مخاطر دورات التوسع عالية السرعة.",
        doctrine_title: "عقيدة هندسة الإيرادات",
        doctrine_badge: "مقال منشور",
        doctrine_desc: "منهجية منظمة تشرح كيف تبني المؤسسات نمواً مستداماً عبر تصميم الهيكل المالي وتوزيع رأس المال وإدارة اقتصاديات الوحدة بدقة، بدلاً من الاعتماد على التكتيكات التسويقية العشوائية.",
        btn_read_doctrine: "اقرأ المقال على LinkedIn",
        sim_tag: "المحاكي التفاعلي",
        sim_title: "مختبر هندسة النمو",
        sim_description: "محاكاة كيفية تأثير المعايير الاستراتيجية على الإيرادات المنسوبة والكفاءة والتوسع تحت إطار عمل Bridges Strategy™.",
        sim_ctrl_title: "معايير النموذج",
        sim_ctrl_desc: "اسحب المؤشرات أدناه لرؤية قيم النتائج الديناميكية في لوحة التحكم على اليمين.",
        sim_param_capital: "تخصيص رأس المال السنوي",
        sim_bound_cap_min: "1.0 مليون ريال",
        sim_bound_cap_max: "15.0 مليون ريال",
        sim_param_branches: "نطاق التوسع (الفروع)",
        sim_bound_branches_min: "3 فروع",
        sim_bound_branches_max: "50 فرعاً",
        sim_param_channel: "مزيج القنوات الرقمية",
        sim_bound_channel_min: "10% أوفلاين",
        sim_bound_channel_max: "95% رقمي بالكامل",
        sim_out_title: "توقعات الأداء المالي",
        sim_out_revenue: "الإيرادات المحققة المنسوبة",
        sim_out_roi: "مضاعف العائد على الاستثمار (ROI)",
        sim_out_breakeven: "المدة المتوقعة لنقطة التعادل",
        sim_out_leverage: "مؤشر الرافعة التنظيمية",
        sim_disclaimer: "<strong>ملاحظة:</strong> تُحسب التوقعات بناءً على نمذجة رياضية لأداء المحافظ السابقة، باستخدام معايير مرجعية مستمدة من الخبرة الاستشارية لسيف الدين في قطاعات الضيافة والتجزئة و B2B المتنوعة.",
        exp_tag: "الخط الزمني للخبرات",
        exp_title: "الخبرة التشغيلية والاستشارية",
        exp_description: "سجل حافل بالتنفيذ الفعلي يشمل مهام الإدارة العليا وإعادة هيكلة الشركات.",
        badge_advisory: "استشاري",
        badge_scaling_lead: "قائد توسع 10 أضعاف",
        cert_tag: "الاعتمادات المهنية",
        cert_title: "التراخيص والشهادات المهنية",
        cert_description: "الشهادات والاعتمادات المهنية والبرامج التنفيذية المتقدمة من كبرى المؤسسات الدولية والمحلية.",
        cert_filter_all: "كل الشهادات",
        cert_filter_growth: "النمو والتسويق",
        cert_filter_management: "الإدارة والمشاريع",
        gov_tag: "الحوكمة والإدارة التنفيذية",
        gov_title: "مواءمة مجلس الإدارة واستشارات رأس المال",
        gov_desc: "أعمل عند نقطة الالتقاء بين استراتيجيات مجلس الإدارة والواقع التشغيلي. أُمكّن مجالس الإدارة والفرق التنفيذية العليا من استشراف قيود التوسع وتنفيذ مسارات نمو محمية من المخاطر.",
        gov_list_title: "مشاركات استشارية مختارة",
        contact_tag: "تواصل معي",
        contact_lbl_email: "البريد الإلكتروني",
        contact_lbl_phone: "رقم الهاتف",
        contact_lbl_loc: "نطاق التركيز الجغرافي",
        contact_panel_title: "الميثاق وتركيز المهام",
        nav_projects: "المشاريع الاستشارية",
        proj_tag: "دراسات الحالة",
        proj_title: "مشاريع استشارية مختارة",
        proj_description: "مبادرات ريادية وتوسعية استراتيجية وإطلاق منتجات في الأسواق أشرف عليها أو قدم الاستشارات بشأنها سيف الدين.",
        badge_contract: "تعاقد استشاري",
        badge_cro: "رئيس قطاع الإيرادات",
        gov_feat_1_title: "تسلسل رأس المال:",
        gov_feat_1_desc: "تقليل مخاطر نقاط ضخ رأس المال لتناسب القدرة الاستيعابية للمؤسسة.",
        gov_feat_2_title: "نمذجة المخاطر:",
        gov_feat_2_desc: "تحليلات الارتباط لمحفظة العلامات التجارية المتعددة وتخفيف آثار الطوارئ.",
        gov_feat_3_title: "السعة التشغيلية:",
        gov_feat_3_desc: "رسم عتبات البنية التحتية لتجنب الفشل التشغيلي الناتج عن سرعة التوسع.",
        sim_bound_cac_max: "60% (تحسين كامل)",
        sim_tab_bridges: "محاكي استراتيجية Bridges™",
        sim_tab_ltvcac: "اقتصاديات الوحدة LTV:CAC",
        sim_tab_payback: "نقطة التعادل واسترداد التكاليف",
        sim_tab_roas: "العائد الإعلاني والتسويقي ROAS",
        ltv_ctrl_title: "متغيرات LTV و CAC",
        ltv_ctrl_desc: "اضبط المتغيرات أدناه لحساب ربحية العميل وقدرتك على التوسع.",
        ltv_param_aov: "متوسط قيمة الطلب (AOV)",
        ltv_bound_aov_min: "10 ريال",
        ltv_bound_aov_max: "1,000 ريال",
        ltv_param_freq: "مرات الشراء (سنوياً)",
        ltv_bound_freq_min: "مرة واحدة",
        ltv_bound_freq_max: "24 مرة",
        ltv_param_margin: "هامش الربح الإجمالي %",
        ltv_bound_margin_min: "10%",
        ltv_bound_margin_max: "95%",
        ltv_param_lifespan: "متوسط بقاء العميل (بالسنوات)",
        ltv_bound_lifespan_min: "0.5 سنة",
        ltv_bound_lifespan_max: "5.0 سنوات",
        ltv_param_cac: "تكلفة الاستحواذ على العميل (CAC)",
        ltv_bound_cac_min: "10 ريال",
        ltv_bound_cac_max: "500 ريال",
        ltv_out_title: "تحليل اقتصاديات الوحدة",
        ltv_out_ltv: "القيمة الحياتية للعميل (LTV)",
        ltv_out_ltv_margin: "قيمة LTV المعدلة بالهامش",
        ltv_out_ratio: "نسبة LTV إلى CAC",
        ltv_out_health: "حالة صحة اقتصاديات الوحدة",
        ltv_disclaimer: "<strong>مؤشرات LTV:CAC:</strong> أقل من 1.0x يعتبر حرجاً (خسارة على كل عميل). 1.0x-3.0x متوسط. 3.0x-5.0x ممتاز للنمو. أعلى من 5.0x يعني استثماراً ضعيفاً في الاستحواذ.",
        pay_ctrl_title: "معايير الاسترداد والتكاليف الثابتة",
        pay_ctrl_desc: "اضبط هوامش ربح العميل والمصاريف الثابتة لتحديد عتبات نقطة التعادل للمشروع.",
        pay_param_profit: "متوسط ربح العميل شهرياً",
        pay_bound_profit_min: "5 ريال",
        pay_bound_profit_max: "500 ريال",
        pay_param_cac: "تكلفة الاستحواذ على العميل (CAC)",
        pay_bound_cac_min: "10 ريال",
        pay_bound_cac_max: "500 ريال",
        pay_param_fixed: "التكاليف التشغيلية الثابتة شهرياً",
        pay_bound_fixed_min: "2 ألف ريال",
        pay_bound_fixed_max: "150 ألف ريال",
        pay_param_margin: "هامش الربح الإجمالي %",
        pay_bound_margin_min: "10%",
        pay_bound_margin_max: "95%",
        pay_out_title: "مؤشرات التعادل وفترة الاسترداد",
        pay_out_payback: "سرعة استرداد تكلفة الاستحواذ",
        pay_out_breakeven: "إيرادات التعادل الشهرية المطلوبة",
        pay_out_customers: "العملاء الفعالون المطلوبون للتعادل",
        pay_disclaimer: "<strong>ملاحظة:</strong> فترات الاسترداد السريعة (عادةً أقل من 12 شهراً للتجزئة و 18 شهراً للـ B2B) بالغة الأهمية لتقليل مخاطر التوسع وحماية التدفق النقدي.",
        roas_ctrl_title: "معايير الحملة التسويقية",
        roas_ctrl_desc: "اضبط ميزانية الحملة والإيرادات المنسوبة لحساب كفاءة الصرف والعائد الحقيقي.",
        roas_param_budget: "ميزانية الحملة التسويقية",
        roas_bound_budget_min: "1 ألف ريال",
        roas_bound_budget_max: "100 ألف ريال",
        roas_param_revenue: "المبيعات المنسوبة للحملة",
        roas_bound_rev_min: "2 ألف ريال",
        roas_bound_rev_max: "500 ألف ريال",
        roas_param_margin: "هامش الربح الإجمالي للمنتج %",
        roas_bound_margin_min: "10%",
        roas_bound_margin_max: "95%",
        roas_out_title: "لوحة عوائد وأثر الحملة الإعلانية",
        roas_out_roas: "العائد المحقق على الإعلانات (ROAS)",
        roas_out_profit: "صافي ربح الحملة (بعد التكلفة)",
        roas_disclaimer: "<strong>ملاحظة:</strong> يقيس ROAS الكفاءة الإجمالية للحملة، بينما يعطيك العائد على الاستثمار (ROI) المعدل بالهوامش الصورة الحقيقية للربحية، فقد تكون الحملة ذات ROAS مرتفع ولكنها خاسرة إذا كانت الهوامش ضئيلة.",
        sim_tab_diagnostic: "مؤشر جاهزية التوسع",
        dl_tag: "الفكر القيادي",
        dl_title: "إصدارات وأدلة الإدارة التنفيذية",
        dl_description: "حمل الأدلة التنفيذية والنماذج المصممة تحت إطار عمل Bridges Strategy™.",
        pub_1_title: "عقيدة هندسة الإيرادات",
        pub_1_desc: "دليل تشخيصي يوضح نماذج تخصيص رأس المال، وحدود استرداد تكلفة الاستحواذ، وحماية هوامش الربح الرقمية للرؤساء التنفيذيين.",
        pub_btn_download: "تحميل الدليل العملي",
        pub_2_title: "دليل التوسع السعودي",
        pub_2_desc: "إطار عمل مفصل لرسم خرائط توسيع الفروع ونمذجة حدود السعة ودخول الأسواق المحلية في منطقة الخليج العربي.",
        diag_ctrl_title: "مؤشر جاهزية التوسع",
        diag_ctrl_desc: "أجب عن الأسئلة التشخيصية أدناه لتقييم الجاهزية التجارية والتشغيلية.",
        diag_btn_prev: "السؤال السابق",
        diag_btn_next: "السؤال التالي",
        diag_out_title: "تقرير التدقيق التشخيصي",
        diag_active_title: "أكمل التقييم التشخيصي على اليسار.",
        diag_active_desc: "سيتولد هنا تقييم جاهزية الإدارة التنفيذية الديناميكي والتوصيات الاستراتيجية المخصصة في الوقت الفعلي.",
        diag_out_score: "مؤشر الجاهزية",
        diag_out_status: "تقييم الجاهزية",
        diag_rec_title: "التوصيات الاستراتيجية للإدارة العليا:",
        diag_btn_cta: "طلب جلسة تدقيق استشارية",
        contact_placeholder_name: "الاسم",
        contact_placeholder_email: "البريد الإلكتروني",
        contact_placeholder_msg: "رسالتك / تفاصيل المشروع أو الاستشارة",
        contact_btn_send: "إرسال الرسالة",
        contact_success_msg: "جاري فتح تطبيق البريد لإرسال رسالتك..."
    }
};

// ==========================================================================
// DEFAULT PORTFOLIO DATABASE SCHEMA
// ==========================================================================
const defaultPortfolioData = {
    general: {
        en: {
            hero_badge: "C-Suite Growth Advisor",
            hero_title: "Architecting Institutional Growth.",
            hero_subtitle: "I advise executive leadership and boards on commercial strategy, capital allocation, and scaling architecture. Combining systems design with execution credibility—proven across <strong>530M+ SAR</strong> in portfolio revenue.",
            contact_title: "Let's Architect Your Next Scale Stage",
            contact_desc: "Available for board-level advisory mandates, commercial architecture consulting, and growth infrastructure optimization.",
            contact_val_loc: "Riyadh, Saudi Arabia | MENA",
            contact_panel_title: "Mandate Focus",
            contact_panel_quote: "\"Sustainable execution beats theoretical design. Build systems that scale.\"",
            footer_copy: "&copy; 2026 Seif El-Den. All rights reserved. Designed for Premium Growth Architecture.",
            footer_loc: "Riyadh, Saudi Arabia",
            footer_langs: "English & Arabic (Native)",
            resume_url: "seif_cv.pdf"
        },
        ar: {
            hero_badge: "مستشار نمو الإدارة التنفيذية",
            hero_title: "هندسة النمو المؤسسي.",
            hero_subtitle: "أقدم الاستشارات للإدارة التنفيذية ومجالس الإدارات في الاستراتيجية التجارية، وتخصيص رأس المال، وهندسة التوسع. أجمع بين تصميم الأنظمة ومصداقية التنفيذ — مع إنجازات مثبتة تجاوزت <strong>530 مليون ريال</strong> في عوائد المحافظ الاستثمارية.",
            contact_title: "لنصمم معاً مرحلة نموك التالية",
            contact_desc: "متاح للمشاركات الاستشارية على مستوى مجلس الإدارة، واستشارات الأنظمة التجارية، وتحسين البنية التشغيلية للمؤسسات.",
            contact_val_loc: "الرياض، المملكة العربية السعودية | الشرق الأوسط",
            contact_panel_title: "الميثاق وتركيز المهام",
            contact_panel_quote: "\"التنفيذ المستدام يتفوق على التصميم النظري. ابنِ أنظمة قابلة للتوسع.\"",
            footer_copy: "&copy; 2026 سيف الدين. جميع الحقوق محفوظة. صُمم لهندسة النمو المؤسسي الفاخر.",
            footer_loc: "الرياض، المملكة العربية السعودية",
            footer_langs: "العربية والإنجليزية",
            resume_url: "seif_cv.pdf"
        },
        email: "m.seif.m@outlook.com",
        phone: "+966 549 040 268"
    },
    stats: [
        {
            target: 530,
            suffix: { en: "M+ SAR", ar: "مليون ريال" },
            label: { en: "Portfolio Revenue Led", ar: "عوائد المحفظة المدارة" }
        },
        {
            target: 10,
            suffix: { en: "x", ar: "ضعف" },
            label: { en: "Operational Scaling", ar: "التسويق والتوسع" }
        },
        {
            target: 33,
            suffix: { en: "+", ar: "+" },
            label: { en: "Multi-location Branches", ar: "فروع متعددة المواقع" }
        },
        {
            target: 15,
            suffix: { en: "x+", ar: "ضعف" },
            label: { en: "Peak ROAS Achieved", ar: "أعلى عائد محقق على الإعلانات (ROAS)" }
        }
    ],
    brands: [
        { name: "Alanood United", logo: "logo/مصنع العنود.jpeg", title: "Alanood United Co." },
        { name: "Alhabib Factory", logo: "logo/مصنع الحبيب للزجاج و الالومنيوم.png", title: "Alhabib Factory" },
        { name: "Riyal Albarakah", logo: "logo/ريال البركة.png", title: "Riyal Albarakah" },
        { name: "Teller", logo: "logo/تيلر كوفي.png", title: "Teller" },
        { name: "Sultan Tissue", logo: "logo/مناديل سلطان.png", title: "Sultan Tissue" },
        { name: "Advan", logo: "logo/ادفان للاثاث.png", title: "Advan" },
        { name: "Broast Zone", logo: "logo/بروست زون.png", title: "Broast Zone" },
        { name: "ÉCLAIRYSÉES", logo: "logo/اكليريزيه.png", title: "Éclairysées" },
        { name: "Hines Cafe", logo: "logo/هاينس كافيه.png", title: "Hines Cafe" },
        { name: "Medhyaf", logo: "logo/مطاعم مضياف.jpg", title: "Medhyaf" },
        { name: "Anan United", logo: "logo/عنان العقارية.png", title: "Anan United" },
        { name: "Al-Abeery Group", logo: "logo/فنادق العييري.jpeg", title: "Al-Abeery" },
        { name: "Dar Al-Zabarj", logo: "logo/دار الزبرج.png", title: "Dar Al-Zabarj" },
        { name: "Al-Maali Kitchen", logo: "logo/مطبخ المعالي.jpeg", title: "Al-Maali Kitchen" },
        { name: "Sidal", logo: "logo/مناديل سيدال.png", title: "Sidal" },
        { name: "Milaf Pro", logo: "logo/مناديل ميلاف.png", title: "Milaf Pro" },
        { name: "Karma", logo: "logo/مناديل كارما.png", title: "Karma" },
        { name: "Saba", logo: "logo/مناديل صبا.png", title: "Saba" },
        { name: "DONE", logo: "logo/دون كيتشن.png", title: "DONE" },
        { name: "Mazboot", logo: "logo/مزبوط.png", title: "Mazboot" },
        { name: "Qadmah", logo: "logo/قضمة مطبخ سحابي.png", title: "Qadmah" },
        { name: "Tots Cafe", logo: "logo/توتس.png", title: "Tots Cafe" },
        { name: "Dasta", logo: "logo/دستة.png", title: "Dasta" },
        { name: "FLEXpro", logo: "logo/فليكس برو للاستشارات المهنية.jpeg", title: "FLEXpro" },
        { name: "Sultan Wholesale", logo: "logo/جملة سلطان.png", title: "Sultan Wholesale" },
        { name: "Sarz", logo: "logo/سارز.png", title: "Sarz" },
        { name: "Marmar", logo: "logo/مناديل مرمر.png", title: "Marmar" }
    ],
    experience: [
        {
            company: "Steer & Partners",
            logo: "",
            location: { en: "Riyadh, SA", ar: "الرياض، السعودية" },
            date: { en: "Jan 2026 – Present", ar: "يناير 2026 – الحاضر" },
            role: { en: "Chief Revenue Officer", ar: "رئيس قطاع الإيرادات" },
            badge: { en: "Chief Revenue Officer", ar: "رئيس قطاع الإيرادات" },
            isHighlight: true,
            desc: {
                en: "Advising board and executive leadership on revenue strategy, capital allocation, and commercial architecture for a diversified institutional portfolio.",
                ar: "تقديم الاستشارات لمجلس الإدارة والإدارة التنفيذية بشأن استراتيجية الإيرادات، وتخصيص رأس المال، والهيكل التجاري للمحفظة المؤسسية المتنوعة."
            },
            bullets: {
                en: ["Structuring investment risk frameworks.", "Formulating portfolio-level synergy strategies."],
                ar: ["هيكلة أطر مخاطر الاستثمار في الأنشطة المختلفة.", "صياغة استراتيجيات التكامل والتآزر على مستوى المحفظة."]
            }
        },
        {
            company: "Alanood United Co.",
            logo: "logo/مصنع العنود.jpeg",
            location: { en: "Riyadh, SA", ar: "الرياض، السعودية" },
            date: { en: "May 2025 – Dec 2025", ar: "مايو 2025 – ديسمبر 2025" },
            role: { en: "Chief Revenue Officer (CRO)", ar: "رئيس قطاع الإيرادات (CRO)" },
            badge: { en: "Contract", ar: "تعاقد استشاري" },
            isHighlight: false,
            desc: {
                en: "Led commercial systems alignment, revenue capture models, and GTM architecture audit for the group.",
                ar: "قيادة مواءمة الأنظمة التجارية، ونماذج تحقيق الإيرادات، ومراجعة هيكل استراتيجيات دخول السوق للمجموعة."
            },
            bullets: { en: [], ar: [] }
        },
        {
            company: "Steer Agency",
            logo: "",
            location: { en: "Riyadh - USA - Egypt", ar: "الرياض - أمريكا - مصر" },
            date: { en: "Aug 2024 – Sep 2025", ar: "أغسطس 2024 – سبتمبر 2025" },
            role: { en: "Chief Revenue Officer", ar: "رئيس قطاع الإيرادات" },
            badge: { en: "", ar: "" },
            isHighlight: false,
            desc: {
                en: "Designed cross-border acquisition architecture and commercial systems for international expansion.",
                ar: "تصميم هيكل الاستحواذ العابر للحدود والأنظمة التجارية للتوسع الدولي."
            },
            bullets: {
                en: [
                    "Established analytical governance frameworks spanning Retail, SaaS, and Food & Beverage.",
                    "Engineered scalable performance metrics across multiple geographical markets."
                ],
                ar: [
                    "تأسيس أطر حوكمة الأداء والتحليلات لقطاعات التجزئة، البرمجيات كخدمة (SaaS)، والأغذية والمشروبات.",
                    "هندسة مقاييس أداء قابلة للتوسع عبر أسواق جغرافية متعددة."
                ]
            }
        },
        {
            company: "Riyal Albarakah",
            logo: "logo/ريال البركة.png",
            location: { en: "Riyadh, SA", ar: "الرياض، السعودية" },
            date: { en: "Jul 2020 – Sep 2025", ar: "يوليو 2020 – سبتمبر 2025" },
            role: { en: "Commercial Strategy Director", ar: "مدير الهيكل التجاري والتوسع" },
            badge: { en: "", ar: "" },
            isHighlight: false,
            desc: {
                en: "Progressed from Marketing Manager to Commercial Strategy Director. Directed revenue strategy with direct capital allocation accountability across retail, F&B, and e-commerce portfolio.",
                ar: "تدرج وظيفي: أخصائي أول ← مدير استراتيجي ← مدير الهيكل التجاري والتوسع. قيادة الإيرادات والاستراتيجية التجارية مع مسؤولية مباشرة عن تخصيص رأس المال لمحفظة التجزئة، الأغذية والمشروبات، والتجارة الإلكترونية."
            },
            stats: [
                { num: "530M+", label: { en: "SAR Portfolio Rev.", ar: "إيرادات المحفظة" } },
                { num: "10x", label: { en: "Operational Scaling", ar: "توسع تشغيلي" } },
                { num: "33", label: { en: "Branches (3→33)", ar: "فروع (من 3 إلى 33)" } }
            ],
            bullets: {
                en: [
                    "<strong>Portfolio Launches:</strong> Launched 6+ concurrent brands, achieving breakeven in 11 months vs. 18-month industry standard.",
                    "<strong>Capital Optimization:</strong> Restructured 5.8M+ SAR allocation, yielding an average 11.7x ROI return.",
                    "<strong>Systems Architecture:</strong> Integrated unified e-commerce & CRM infrastructure generating 140M+ SAR in incremental digital sales.",
                    "<strong>Team Leadership:</strong> Built, led, and governed 18+ direct reports across marketing, operations, and commerce."
                ],
                ar: [
                    "<strong>إطلاق محافظ العلامات التجارية:</strong> إطلاق 6+ علامات تجارية بالتزامن وتحقيق نقطة التعادل في 11 شهراً مقارنة بمتوسط صناعي يبلغ 18 شهراً.",
                    "<strong>تحسين رأس المال:</strong> إعادة هيكلة تخصيص 5.8M+ ريال محققاً متوسط عائد 11.7 ضعفاً.",
                    "<strong>أنظمة البنية التحتية:</strong> دمج أنظمة التجارة الإلكترونية ونظام إدارة علاقات العملاء (CRM) محققاً 140M+ ريال كإيرادات رقمية إضافية.",
                    "<strong>قيادة الفرق:</strong> بناء وقيادة فريق يضم 18 مرؤوساً مباشراً في قطاعات التجارة والتسويق والعمليات."
                ]
            }
        },
        {
            company: "Alhabib Factory",
            logo: "logo/مصنع الحبيب للزجاج و الالومنيوم.png",
            location: { en: "Al-Qassim, SA", ar: "القصيم، السعودية" },
            date: { en: "Dec 2019 – Dec 2020", ar: "ديسمبر 2019 – ديسمبر 2020" },
            role: { en: "Marketing Manager", ar: "مدير التسويق" },
            badge: { en: "", ar: "" },
            isHighlight: false,
            desc: {
                en: "Developed and executed marketing strategies, managed client relationships, and oversaw the execution of multi-channel campaigns.",
                ar: "تطوير وتنفيذ استراتيجيات التسويق، وإدارة علاقات العملاء، والإشراف على حملات التسويق متعددة القنوات."
            },
            bullets: { en: [], ar: [] }
        }
    ],
    projects: [
        {
            title: { en: "Sadidleee (سددلي)", ar: "سددلي (Sadidleee)" },
            duration: { en: "2025 - Present", ar: "2025 - الحاضر" },
            logo: "",
            placeholder: "S",
            category: { en: "FinTech & Telecom", ar: "التقنية المالية والاتصالات" },
            desc: {
                en: "Sadidleee is a secure, automated platform for purchasing Yemeni telecom bundles online. It offers seamless global access, multiple card payments, and instant processing.",
                ar: "سددلي هي منصة دفع آمنة ومؤتمتة لشراء باقات الاتصالات اليمنية عبر الإنترنت. وتوفر وصولاً عالمياً سلساً، ودفعاً بالبطاقات المتعددة، ومعالجة فورية للعمليات."
            },
            skills: {
                en: ["New Market Expansion", "Revenue Optimization"],
                ar: ["التوسع في أسواق جديدة", "تحسين وتنمية الإيرادات"]
            }
        },
        {
            title: { en: "Teller (تيلر)", ar: "تيلر (Teller)" },
            duration: { en: "2024 - Present", ar: "2024 - الحاضر" },
            logo: "logo/تيلر كوفي.png",
            placeholder: "",
            category: { en: "F&B Retail", ar: "الأغذية والمشروبات والتجزئة" },
            desc: {
                en: "Developed and executed Teller's GTM strategy across Riyadh, scaling from launch to 25 branches in under 12 months. Delivered sustainable pricing and premium CX model.",
                ar: "تطوير وتنفيذ استراتيجية دخول السوق لعلامة (تيلر) في الرياض، والتوسع من نقطة الانطلاق إلى 25 فرعاً في أقل من 12 شهراً. وتقديم نموذج تسعير مستدام وتجربة عملاء مميزة."
            },
            skills: {
                en: ["GTM Strategy", "10x Scale Model", "+40% YoY Growth"],
                ar: ["استراتيجية دخول الأسواق", "نموذج توسع 10 أضعاف", "نمو سنوي +40%"]
            }
        },
        {
            title: { en: "Sultan Tissue", ar: "سلطان للمناديل الورقية" },
            duration: { en: "2022 - Present", ar: "2022 - الحاضر" },
            logo: "logo/مناديل سلطان.png",
            placeholder: "",
            category: { en: "Manufacturing", ar: "القطاع الصناعي" },
            desc: {
                en: "Led digital transformation and sales ops strategy for a prominent tissue manufacturer. Engineered CRM + e-commerce distribution model to capture Central KSA market share.",
                ar: "قيادة التحول الرقمي واستراتيجية عمليات المبيعات لمصنع مناديل ورقية رائد. وتصميم نموذج توزيع يعتمد على التجارة الإلكترونية وأنظمة إدارة العملاء للاستحواذ على حصة سوقية في المنطقة الوسطى."
            },
            skills: {
                en: ["CRM Integration", "+35% B2B Leads"],
                ar: ["ربط ودمج أنظمة العملاء", "زيادة عملاء B2B بنسبة +35%"]
            }
        },
        {
            title: { en: "Advan (أدفان)", ar: "أدفان (Advan)" },
            duration: { en: "2022 - Present", ar: "2022 - الحاضر" },
            logo: "logo/ادفان للاثاث.png",
            placeholder: "",
            category: { en: "Automotive / Workshop", ar: "قطاع السيارات والصيانة" },
            desc: {
                en: "Led the full digital transformation of Advan workshop. Developed responsive e-commerce web platform, automated social media lead capture, and trained CRM operations.",
                ar: "قيادة التحول الرقمي الشامل لمركز (أدفان) لصيانة السيارات. وتطوير منصة ويب متجاوبة للتجارة الإلكترونية، وأتمتة جذب العملاء من منصات التواصل، وتدريب فريق التشغيل على نظام CRM."
            },
            skills: {
                en: ["+45% Qualified Leads", "-30% Manual Effort"],
                ar: ["نمو العملاء المؤهلين +45%", "تقليل الجهد اليدوي بمعدل 30%"]
            }
        },
        {
            title: { en: "Broast Zone", ar: "بروست زون" },
            duration: { en: "2022 - Present", ar: "2022 - الحاضر" },
            logo: "logo/بروست زون.png",
            placeholder: "",
            category: { en: "F&B Hospitality", ar: "الأغذية والمشروبات والتجزئة" },
            desc: {
                en: "Conducted F&B market research and designed a full-funnel strategy for a fried chicken brand. Launched targeted campaigns that boosted footfall and delivery sales.",
                ar: "إجراء أبحاث السوق لقطاع الأغذية والمشروبات وتصميم استراتيجية قنوات بيع كاملة لعلامة تجارية متخصصة في الدجاج المقلي. وإطلاق حملات تسويقية مستهدفة عززت زيارات الفروع ومبيعات التوصيل."
            },
            skills: {
                en: ["+22% Footfall", "Full-Funnel GTM"],
                ar: ["زيادة زيارات الفروع +22%", "بناء قمع البيع المتكامل"]
            }
        },
        {
            title: { en: "ÉCLAIRYSÉES", ar: "إيكليـريزيه (ÉCLAIRYSÉES)" },
            duration: { en: "2023 - Present", ar: "2023 - الحاضر" },
            logo: "logo/اكليريزيه.png",
            placeholder: "",
            category: { en: "F&B Patisserie", ar: "الأغذية والمشروبات والتجزئة" },
            desc: {
                en: "Built brand identity and go-to-market for a niche eclair concept in KSA. Delivered content-driven campaigns that boosted awareness and positioned the brand premiumly.",
                ar: "بناء الهوية البصرية واستراتيجية دخول السوق لعلامة إكلير متخصصة في السعودية. وتقديم حملات تسويقية تعتمد على المحتوى لتعزيز الوعي بالعلامة وترسيخ مكانتها الراقية."
            },
            skills: {
                en: ["30% Repeat Rate", "Brand Identity GTM"],
                ar: ["معدل تكرار الشراء 30%", "هوية العلامة وإطلاقها بالسوق"]
            }
        }
    ],
    secondaryProjects: [
        {
            title: { en: "MUMKIN (ممكن)", ar: "منصة ممكن (MUMKIN)" },
            meta: { en: "Marketing Consultant | 2022 - 2023", ar: "مستشار تسويق | 2022 - 2023" },
            desc: {
                en: "Provided marketing advisory, customer segmentation, and strategic consulting for the platform.",
                ar: "تقديم الاستشارات التسويقية، تقسيم شرائح العملاء، والاستشارات الاستراتيجية للمنصة."
            }
        },
        {
            title: { en: "Party Station", ar: "بارتي ستيشن (Party Station)" },
            meta: { en: "Growth Consultant | 2023 - 2024", ar: "مستشار نمو وتوسع | 2023 - 2024" },
            desc: {
                en: "Consulted on digital transformation, increasing revenue from 150K to 400K SAR/month in 4 months.",
                ar: "تقديم استشارات التحول الرقمي، مما ساهم في زيادة الإيرادات من 150 ألف إلى 400 ألف ريال شهرياً خلال 4 أشهر."
            }
        },
        {
            title: { en: "Hines Cafe (هاينس)", ar: "هاينس كافيه (Hines Cafe)" },
            meta: { en: "Brand Marketing | 2022 - Present", ar: "التسويق وبناء العلامة | 2022 - الحاضر" },
            desc: {
                en: "Simple analysis of target customer base and executed campaigns promoting the cafe brand.",
                ar: "تحليل قاعدة العملاء المستهدفة وتنفيذ حملات ترويجية للعلامة التجارية للكافيه."
            }
        }
    ],
    certifications: [
        {
            title: { en: "Project Management Professional (PMP)", ar: "محترف إدارة المشاريع (PMP®)" },
            issuer: { en: "Project Management Institute", ar: "معهد إدارة المشاريع المهنية" },
            issuerBadge: "PMI",
            date: { en: "2025 - 2034", ar: "2025 - 2034" },
            category: "management",
            skills: {
                en: ["Project Management", "Project Planning"],
                ar: ["إدارة المشاريع", "تخطيط المشاريع"]
            }
        },
        {
            title: { en: "Advanced Digital Marketing and Growth Strategies", ar: "البرنامج المتقدم للتسويق الرقمي واستراتيجيات النمو" },
            issuer: { en: "The Wharton School", ar: "كلية وارتون للأعمال - جامعة بنسلفانيا" },
            issuerBadge: "Wharton",
            date: { en: "2024", ar: "2024" },
            category: "growth",
            skills: {
                en: ["Revenue Enhancement", "Revenue & Profit Growth"],
                ar: ["تعظيم الإيرادات", "نمو الأرباح"]
            }
        },
        {
            title: { en: "Google Digital Marketing & E-Commerce", ar: "الشهادة الاحترافية للتسويق الرقمي والتجارة الإلكترونية" },
            issuer: { en: "Google / Coursera Professional Certificate", ar: "شهادة معتمدة من Google" },
            issuerBadge: "Google",
            date: { en: "2023", ar: "2023" },
            category: "growth",
            skills: {
                en: ["Revenue Enhancement", "Revenue & Profit Growth"],
                ar: ["تعظيم الإيرادات", "نمو الأرباح"]
            }
        },
        {
            title: { en: "MasterClasses Startup Leadership Program", ar: "برنامج القيادة والنمو للمشاريع الناشئة (ماستر كلاس)" },
            issuer: { en: "Misk Entrepreneurship (Saudi Arabia)", ar: "مؤسسة محمد بن سلمان (مسك ريادة الأعمال)" },
            issuerBadge: "Misk",
            date: { en: "2024", ar: "2024" },
            category: "management",
            skills: {
                en: ["Innovation Strategy", "Project Planning"],
                ar: ["استراتيجيات الابتكار", "تخطيط المشاريع"]
            }
        },
        {
            title: { en: "Destination Marketing", ar: "تسويق الوجهات السياحية" },
            issuer: { en: "IE University", ar: "جامعة IE للأعمال" },
            issuerBadge: "IE University",
            date: { en: "2023", ar: "2023" },
            category: "growth",
            skills: {
                en: ["Customer Acquisition", "Customer Retention"],
                ar: ["الاستحواذ على العملاء", "الاحتفاظ بالعملاء"]
            }
        },
        {
            title: { en: "Project Management Essentials", ar: "أساسيات إدارة المشاريع المهنية" },
            issuer: { en: "Microsoft & LinkedIn", ar: "مايكروسوفت بالتعاون مع لينكد إن" },
            issuerBadge: "Microsoft",
            date: { en: "2026", ar: "2026" },
            category: "management",
            skills: {
                en: ["Budget Development", "Project Management"],
                ar: ["إعداد الميزانيات", "إدارة المشاريع"]
            }
        },
        {
            title: { en: "Google Analytics 360", ar: "Google Analytics 360" },
            issuer: { en: "Google Analytics for Business", ar: "تحليلات جوجل المتقدمة للأعمال" },
            issuerBadge: "Google",
            date: { en: "2023 - 2026", ar: "2023 - 2026" },
            category: "growth",
            skills: {
                en: ["Web Analytics", "Strategic Thinking"],
                ar: ["تحليلات الويب", "التفكير الاستراتيجي"]
            }
        },
        {
            title: { en: "Project Management Foundations", ar: "أساسيات إدارة المشاريع المعتمدة" },
            issuer: { en: "National Association of State Boards of Accountancy", ar: "الجمعية الوطنية لمجالس المحاسبة الحكومية (NASBA)" },
            issuerBadge: "NASBA",
            date: { en: "2025", ar: "2025" },
            category: "management",
            skills: {
                en: ["Project Management", "Methodologies"],
                ar: ["إدارة المشاريع", "منهجيات العمل"]
            }
        },
        {
            title: { en: "CASF™ (Revenue & Profit Growth)", ar: "CASF™ (نمو الأرباح والإيرادات)" },
            issuer: { en: "SkillFront", ar: "منصة سكيل فرونت الدولية" },
            issuerBadge: "SkillFront",
            date: { en: "2023 - 2033", ar: "2023 - 2033" },
            category: "growth",
            skills: {
                en: ["Revenue Enhancement", "Profit Growth"],
                ar: ["تعظيم الإيرادات", "نمو الأرباح"]
            }
        },
        {
            title: { en: "Apple Search Ads Certification", ar: "شهادة إعلانات شبكة البحث من Apple" },
            issuer: { en: "Apple", ar: "شركة Apple الدولية" },
            issuerBadge: "Apple",
            date: { en: "2023", ar: "2023" },
            category: "growth",
            skills: {
                en: ["Media Buying", "Revenue Enhancement"],
                ar: ["شراء الوسائط الإعلانية", "تعظيم الإيرادات"]
            }
        },
        {
            title: { en: "Customer Segmentation and Prospecting", ar: "تقسيم العملاء واستهداف الفئات المحتملة" },
            issuer: { en: "Northwestern University - Kellogg School of Management", ar: "كلية كيلوج للإدارة - جامعة نورث وسترن" },
            issuerBadge: "Kellogg",
            date: { en: "2021", ar: "2021" },
            category: "growth",
            skills: {
                en: ["CRM Solutions", "Strategic Thinking"],
                ar: ["أنظمة إدارة العملاء", "التفكير الاستراتيجي"]
            }
        },
        {
            title: { en: "Digital Marketing Certification", ar: "شهادة التسويق الرقمي الشاملة" },
            issuer: { en: "HubSpot Academy", ar: "أكاديمية هابسبوت التعليمية" },
            issuerBadge: "HubSpot",
            date: { en: "2022 - 2023", ar: "2022 - 2023" },
            category: "growth",
            skills: {
                en: ["Digital Marketing", "Strategic Thinking"],
                ar: ["التسويق الرقمي", "التفكير الاستراتيجي"]
            }
        }
    ],
    governance: [
        { name: "Party Station", stat: { en: "+160% Revenue growth (4 mos)", ar: "نمو الإيرادات +160% (خلال 4 أشهر)" } },
        { name: "Sultan Tissue", stat: { en: "B2B Distribution build (+35% rev)", ar: "بناء قنوات توزيع B2B (نمو الإيرادات +35%)" } },
        { name: "Advan", stat: { en: "Redesigned systems (15x+ ROAS)", ar: "إعادة تصميم الأنظمة التجارية (عائد إعلاني 15 ضعف+)" } },
        { name: "Broast Zone", stat: { en: "+22% Net margin improvement", ar: "تحسين صافي الهامش بمعدل +22%" } },
        { name: "ÉCLAIRYSÉES & Mumkin", stat: { en: "Market entry & Rev. optimization", ar: "استراتيجية دخول السوق وتحسين الإيرادات" } }
    ]
};

// Global variables for active language & data models
let currentLang = localStorage.getItem("preferredLanguage") || "en";

// Initialize theme as early as possible to prevent flash of default theme
const savedTheme = localStorage.getItem("preferredTheme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

// Logo migration map & helper
const logoPathMigrationMap = {
    "logo/WhatsApp Image 2026-03-02 at 12.04.03 AM.jpeg": "logo/مصنع العنود.jpeg",
    "logo/logo-red.Cjcrj7_b.png": "logo/مصنع الحبيب للزجاج و الالومنيوم.png",
    "logo/1-05.png": "logo/ريال البركة.png",
    "logo/1-08.png": "logo/تيلر كوفي.png",
    "logo/1-02.png": "logo/مناديل سلطان.png",
    "logo/1-04.png": "logo/ادفان للاثاث.png",
    "logo/1-13.png": "logo/بروست زون.png",
    "logo/1-12.png": "logo/اكليريزيه.png",
    "logo/1-03.png": "logo/هاينس كافيه.png",
    "logo/oyQg1RwB.jpg": "logo/مطاعم مضياف.jpg",
    "logo/Screenshot 2026-04-29 233701.png": "logo/عنان العقارية.png",
    "logo/logo2.jpeg": "logo/فنادق العييري.jpeg",
    "logo/1778337773919.png": "logo/دار الزبرج.png",
    "logo/1-14.png": "logo/مطبخ المعالي.jpeg",
    "logo/1-17.png": "logo/مناديل سيدال.png",
    "logo/1-19.png": "logo/مناديل ميلاف.png",
    "logo/1-20.png": "logo/مناديل كارما.png",
    "logo/1-16.png": "logo/مناديل صبا.png",
    "logo/1-15.png": "logo/دون كيتشن.png",
    "logo/1-11.png": "logo/مزبوط.png",
    "logo/1-10.png": "logo/قضمة مطبخ سحابي.png",
    "logo/1-07.png": "logo/توتس.png",
    "logo/1-09.png": "logo/دستة.png",
    "logo/WhatsApp Image 2026-03-15 at 11.14.36 AM.jpeg": "logo/فليكس برو للاستشارات المهنية.jpeg",
    "logo/1-01.png": "logo/جملة سلطان.png",
    "logo/1-06.png": "logo/سارز.png",
    "logo/1-18.png": "logo/مناديل مرمر.png"
};

function migratePortfolioData(data) {
    if (!data) return data;
    let modified = false;
    const updatePath = (item) => {
        if (item && item.logo && logoPathMigrationMap[item.logo]) {
            item.logo = logoPathMigrationMap[item.logo];
            modified = true;
        }
    };
    if (data.brands && Array.isArray(data.brands)) {
        data.brands.forEach(brand => {
            if (brand.name === "Frikken") {
                brand.name = "Al-Maali Kitchen";
                brand.title = "Al-Maali Kitchen";
                modified = true;
            }
            updatePath(brand);
        });
    }
    if (data.experience && Array.isArray(data.experience)) {
        data.experience.forEach(exp => {
            updatePath(exp);
        });
    }
    if (data.projects && Array.isArray(data.projects)) {
        data.projects.forEach(proj => {
            updatePath(proj);
        });
    }
    if (modified) {
        try {
            localStorage.setItem("seif_portfolio_data", JSON.stringify(data));
        } catch (e) {
            console.error("Failed to store migrated portfolio data", e);
        }
    }
    return data;
}

let portfolioData = JSON.parse(localStorage.getItem("seif_portfolio_data"));
if (!portfolioData) {
    portfolioData = JSON.parse(JSON.stringify(defaultPortfolioData));
} else {
    portfolioData = migratePortfolioData(portfolioData);
}

// Global scope placeholders for dynamic editor indices
let activeBrandEditIdx = -1;
let activeExpEditIdx = -1;
let activeProjEditIdx = -1;
let activeSecProjEditIdx = -1;
let activeCertEditIdx = -1;
let activeGovEditIdx = -1;

// Reveal Observer & variables defined in DOM scope
let revealObserver = null;
let statsObserver = null;
let statsSection = null;
let animatedStats = false;
let updateSimulator = () => {};
let updateLtvCalculator = () => {};
let updatePaybackCalculator = () => {};
let updateRoasCalculator = () => {};
let updateDiagnosticQuiz = () => {};

document.addEventListener("DOMContentLoaded", () => {
    // Sync General Info custom attributes to static dictionary keys
    const syncDynamicTranslations = () => {
        const langs = ['en', 'ar'];
        langs.forEach(lang => {
            if (portfolioData.general && portfolioData.general[lang]) {
                Object.keys(portfolioData.general[lang]).forEach(key => {
                    if (!translations[lang]) translations[lang] = {};
                    translations[lang][key] = portfolioData.general[lang][key];
                });
            }
        });
    };

    // ==========================================================================
    // MULTILINGUAL (i18n) ARCHITECTURE
    // ==========================================================================
    const setLanguage = (lang) => {
        currentLang = lang;
        document.documentElement.setAttribute("lang", lang);
        document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        
        // Update all data-i18n elements
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Update all data-i18n-placeholder elements
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute("placeholder", translations[lang][key]);
            }
        });

        // Toggle language button label
        const langToggle = document.getElementById("lang-toggle");
        if (langToggle) {
            langToggle.innerText = lang === "en" ? "العربية" : "English";
        }

        // Save selection
        localStorage.setItem("preferredLanguage", lang);
        
        // Dynamic re-render lists inside page
        renderStats();
        renderBrands();
        renderTimeline();
        renderProjects();
        renderCerts();
        renderGovernance();
        renderGeneral();

        // Refresh simulator and calculators
        updateSimulator();
        updateLtvCalculator();
        updatePaybackCalculator();
        updateRoasCalculator();
        updateDiagnosticQuiz();
    };

    // Attach Language Toggle Click Listener
    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
        langToggle.addEventListener("click", () => {
            const nextLang = currentLang === "en" ? "ar" : "en";
            setLanguage(nextLang);
        });
    }

    // Attach Theme Toggle Click Listener
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", nextTheme);
            localStorage.setItem("preferredTheme", nextTheme);
        });
    }

    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    const mobileToggle = document.querySelector(".mobile-toggle");
    const navLinksContainer = document.querySelector(".nav-links");
    
    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener("click", () => {
            navLinksContainer.classList.toggle("active");
            mobileToggle.classList.toggle("open");
            // Toggle hamburger icon rotation
            const bars = mobileToggle.querySelectorAll(".bar");
            if (mobileToggle.classList.contains("open")) {
                bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
                bars[1].style.opacity = "0";
                bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
            } else {
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            }
        });

        // Close mobile nav when clicking a link
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navLinksContainer.classList.remove("active");
                mobileToggle.classList.remove("open");
                const bars = mobileToggle.querySelectorAll(".bar");
                bars.forEach(bar => bar.style.transform = "none");
                bars[1].style.opacity = "1";
            });
        });
    }

    // ==========================================================================
    // NAVBAR SCROLL & ACTIVE LINK STATE
    // ==========================================================================
    const navbar = document.querySelector(".navbar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        // Navbar size/blur reduction on scroll
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }

        // Detect active section scroll trigger
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for nav
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // ==========================================================================
    // SCROLL REVEAL / FADE IN ANIMATIONS
    // ==========================================================================
    revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const reobserveRevealElements = () => {
        if (!revealObserver) return;
        const fadeElements = document.querySelectorAll(
            ".fade-in, .focus-card, .timeline-item, .gov-content, .gov-card-box, " +
            ".contact-details, .contact-image-panel, .cert-card, .project-card, .sec-proj-card"
        );
        fadeElements.forEach(el => {
            if (!el.classList.contains("fade-in")) {
                el.classList.add("fade-in");
            }
            revealObserver.observe(el);
        });
    };

    // ==========================================================================
    // STATS COUNT-UP ANIMATION
    // ==========================================================================
    statsSection = document.querySelector(".stats-section");
    
    const animateCounters = () => {
        const statNumbers = document.querySelectorAll(".stat-number");
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute("data-target"), 10) || 0;
            let count = 0;
            const duration = 2000; // 2 seconds
            const speed = target / (duration / 16); // ~60fps
            
            const updateCount = () => {
                count += speed;
                if (count < target) {
                    stat.innerText = Math.floor(count);
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = target;
                }
            };
            
            updateCount();
        });
    };

    statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animateCounters();
                animatedStats = true;
            }
        });
    }, {
        threshold: 0.2
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ==========================================================================
    // LICENSES & CERTIFICATIONS FILTER INTERACTION
    // ==========================================================================
    const bindCertFilters = () => {
        const certFilterBtns = document.querySelectorAll(".cert-filter-btn");
        const certCards = document.querySelectorAll(".cert-card");

        // Sync visibility to active filter button state
        const activeBtn = document.querySelector(".cert-filter-btn.active");
        const activeFilter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";

        certCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");
            if (activeFilter === "all" || cardCategory === activeFilter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    };

    // Cert filter button click handlers
    const certFilterBtns = document.querySelectorAll(".cert-filter-btn");
    if (certFilterBtns.length > 0) {
        certFilterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                certFilterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                bindCertFilters();
            });
        });
    }

    // ==========================================================================
    // INTERACTIVE GROWTH LAB SIMULATOR
    // ==========================================================================
    const paramCapital = document.getElementById("param-capital");
    const paramCac = document.getElementById("param-cac");
    const paramBranches = document.getElementById("param-branches");
    const paramChannel = document.getElementById("param-channel");

    const valCapital = document.getElementById("val-capital");
    const valCac = document.getElementById("val-cac");
    const valBranches = document.getElementById("val-branches");
    const valChannel = document.getElementById("val-channel");

    const outRevenue = document.getElementById("out-revenue");
    const outRoi = document.getElementById("out-roi");
    const outBreakeven = document.getElementById("out-breakeven");
    const outBreakevenNote = document.getElementById("out-breakeven-note");
    const outLeverage = document.getElementById("out-leverage");

    const fillRevenue = document.getElementById("fill-revenue");
    const fillRoi = document.getElementById("fill-roi");
    const fillLeverage = document.getElementById("fill-leverage");

    // LTV:CAC Calculator Elements
    const paramLtvAov = document.getElementById("param-ltv-aov");
    const paramLtvFreq = document.getElementById("param-ltv-freq");
    const paramLtvMargin = document.getElementById("param-ltv-margin");
    const paramLtvLifespan = document.getElementById("param-ltv-lifespan");
    const paramLtvCac = document.getElementById("param-ltv-cac");

    const valLtvAov = document.getElementById("val-ltv-aov");
    const valLtvFreq = document.getElementById("val-ltv-freq");
    const valLtvMargin = document.getElementById("val-ltv-margin");
    const valLtvLifespan = document.getElementById("val-ltv-lifespan");
    const valLtvCac = document.getElementById("val-ltv-cac");

    const outLtvVal = document.getElementById("out-ltv-val");
    const outLtvMarginVal = document.getElementById("out-ltv-margin-val");
    const outLtvRatioVal = document.getElementById("out-ltv-ratio-val");
    const outLtvHealthVal = document.getElementById("out-ltv-health-val");
    const outLtvHealthNote = document.getElementById("out-ltv-health-note");
    const fillLtvRatio = document.getElementById("fill-ltv-ratio");
    const ltvHealthCard = document.getElementById("ltv-health-card");

    // CAC Payback & Break-Even Elements
    const paramPayProfit = document.getElementById("param-pay-profit");
    const paramPayCac = document.getElementById("param-pay-cac");
    const paramPayFixed = document.getElementById("param-pay-fixed");
    const paramPayMargin = document.getElementById("param-pay-margin");

    const valPayProfit = document.getElementById("val-pay-profit");
    const valPayCac = document.getElementById("val-pay-cac");
    const valPayFixed = document.getElementById("val-pay-fixed");
    const valPayMargin = document.getElementById("val-pay-margin");

    const outPayPaybackVal = document.getElementById("out-pay-payback-val");
    const outPayPaybackNote = document.getElementById("out-pay-payback-note");
    const outPayBreakevenVal = document.getElementById("out-pay-breakeven-val");
    const outPayCustomersVal = document.getElementById("out-pay-customers-val");

    // Marketing ROI & ROAS Elements
    const paramRoasBudget = document.getElementById("param-roas-budget");
    const paramRoasRevenue = document.getElementById("param-roas-revenue");
    const paramRoasMargin = document.getElementById("param-roas-margin");

    const valRoasBudget = document.getElementById("val-roas-budget");
    const valRoasRevenue = document.getElementById("val-roas-revenue");
    const valRoasMargin = document.getElementById("val-roas-margin");

    const outRoasVal = document.getElementById("out-roas-val");
    const outRoasProfitVal = document.getElementById("out-roas-profit-val");
    const outRoasRoiVal = document.getElementById("out-roas-roi-val");
    const fillRoas = document.getElementById("fill-roas");

    updateSimulator = () => {
        if (!paramCapital) return;

        const capital = parseFloat(paramCapital.value);
        const cac = parseInt(paramCac.value, 10);
        const branches = parseInt(paramBranches.value, 10);
        const channel = parseInt(paramChannel.value, 10);

        if (currentLang === "ar") {
            valCapital.innerText = `${capital.toFixed(1)} مليون ريال`;
            valCac.innerText = `${cac}%`;
            valBranches.innerText = `${branches} فرع`;
            valChannel.innerText = `${channel}% رقمي`;
        } else {
            valCapital.innerText = `${capital.toFixed(1)}M SAR`;
            valCac.innerText = `${cac}%`;
            valBranches.innerText = `${branches} Branches`;
            valChannel.innerText = `${channel}% Digital`;
        }

        const baseMult = 24.13;
        const branchScalingFactor = Math.pow(branches / 33, 0.85); 
        const cacEfficiencyMultiplier = 1 + ((cac - 40) / 200); 
        const channelEfficiencyMultiplier = 1 + ((channel - 75) / 500); 

        let calculatedRevenue = capital * baseMult * branchScalingFactor * cacEfficiencyMultiplier * channelEfficiencyMultiplier;
        
        const baseRoi = 11.7;
        const scaleOverheadFactor = Math.pow(33 / branches, 0.15); 
        const cacRoiBonus = 1 + ((cac - 40) / 100); 
        const channelRoiBonus = 1 + ((channel - 75) / 300);
        
        let calculatedRoi = baseRoi * scaleOverheadFactor * cacRoiBonus * channelRoiBonus;
        
        const baseBreakeven = 11;
        const cacBreakevenFactor = Math.pow(40 / Math.max(cac, 5), 0.35); 
        const digitalBreakevenFactor = Math.pow(75 / channel, 0.25);
        const branchBreakevenFactor = Math.pow(branches / 33, 0.15);
        
        let calculatedBreakeven = baseBreakeven * cacBreakevenFactor * digitalBreakevenFactor * branchBreakevenFactor;
        calculatedBreakeven = Math.max(Math.min(calculatedBreakeven, 24), 6); 

        let calculatedLeverage = 88 + (channel - 75) * 0.18 + (cac - 40) * 0.08 - (branches - 33) * 0.05;
        calculatedLeverage = Math.max(Math.min(calculatedLeverage, 98), 45); 

        if (currentLang === "ar") {
            outRevenue.innerText = `${calculatedRevenue.toFixed(1)} مليون ريال`;
            outRoi.innerText = `${calculatedRoi.toFixed(1)} ضعف`;
            outBreakeven.innerText = `${calculatedBreakeven.toFixed(0)} أشهر`;
            
            if (calculatedBreakeven < 11.5) {
                outBreakevenNote.innerText = "🚀 أسرع من متوسط السوق (18 شهر)";
                outBreakevenNote.style.color = "var(--color-emerald-light)";
            } else if (calculatedBreakeven > 15) {
                outBreakevenNote.innerText = "⚠️ تكاليف تشغيلية عالية - تعادل متأخر";
                outBreakevenNote.style.color = "var(--color-text-muted)";
            } else {
                outBreakevenNote.innerText = "⏱️ جدول زمني مؤسسي ممتاز";
                outBreakevenNote.style.color = "var(--color-text-secondary)";
            }
        } else {
            outRevenue.innerText = `${calculatedRevenue.toFixed(1)}M SAR`;
            outRoi.innerText = `${calculatedRoi.toFixed(1)}x`;
            outBreakeven.innerText = `${calculatedBreakeven.toFixed(0)} Months`;
            
            if (calculatedBreakeven < 11.5) {
                outBreakevenNote.innerText = "🚀 Faster than market average (18 mos)";
                outBreakevenNote.style.color = "var(--color-emerald-light)";
            } else if (calculatedBreakeven > 15) {
                outBreakevenNote.innerText = "⚠️ High overhead - delayed break-even";
                outBreakevenNote.style.color = "var(--color-text-muted)";
            } else {
                outBreakevenNote.innerText = "⏱️ Healthy institutional timeline";
                outBreakevenNote.style.color = "var(--color-text-secondary)";
            }
        }
        
        outLeverage.innerText = `${calculatedLeverage.toFixed(0)}%`;

        const revFillPercent = Math.min((calculatedRevenue / 500) * 100, 100);
        if (fillRevenue) fillRevenue.style.width = `${revFillPercent}%`;

        const roiFillPercent = Math.min((calculatedRoi / 30) * 100, 100);
        if (fillRoi) fillRoi.style.width = `${roiFillPercent}%`;

        if (fillLeverage) fillLeverage.style.width = `${calculatedLeverage}%`;
    };

    // LTV:CAC Unit Economics Calculator Logic
    updateLtvCalculator = () => {
        if (!paramLtvAov) return;

        const aov = parseFloat(paramLtvAov.value);
        const freq = parseFloat(paramLtvFreq.value);
        const margin = parseFloat(paramLtvMargin.value);
        const lifespan = parseFloat(paramLtvLifespan.value);
        const cac = parseFloat(paramLtvCac.value);

        if (currentLang === "ar") {
            valLtvAov.innerText = `${aov.toLocaleString()} ريال`;
            valLtvFreq.innerText = `${freq} مرات`;
            valLtvMargin.innerText = `${margin}%`;
            valLtvLifespan.innerText = `${lifespan} سنوات`;
            valLtvCac.innerText = `${cac.toLocaleString()} ريال`;
        } else {
            valLtvAov.innerText = `${aov.toLocaleString()} SAR`;
            valLtvFreq.innerText = `${freq} times`;
            valLtvMargin.innerText = `${margin}%`;
            valLtvLifespan.innerText = `${lifespan} Years`;
            valLtvCac.innerText = `${cac.toLocaleString()} SAR`;
        }

        const ltv = aov * freq * lifespan;
        const marginLtv = ltv * (margin / 100);
        const ratio = marginLtv / (cac || 1);

        if (currentLang === "ar") {
            outLtvVal.innerText = `${ltv.toFixed(0)} ريال`;
            outLtvMarginVal.innerText = `${marginLtv.toFixed(0)} ريال`;
            outLtvRatioVal.innerText = `${ratio.toFixed(1)} ضعف`;
        } else {
            outLtvVal.innerText = `${ltv.toFixed(0)} SAR`;
            outLtvMarginVal.innerText = `${marginLtv.toFixed(0)} SAR`;
            outLtvRatioVal.innerText = `${ratio.toFixed(1)}x`;
        }

        const ratioFill = Math.min((ratio / 5) * 100, 100);
        if (fillLtvRatio) fillLtvRatio.style.width = `${ratioFill}%`;

        // Update health status and classes
        if (ltvHealthCard) {
            ltvHealthCard.className = "output-card alert-card";
            if (ratio < 1.0) {
                ltvHealthCard.classList.add("critical");
                if (currentLang === "ar") {
                    outLtvHealthVal.innerText = "خسارة وحدة حرجة";
                    outLtvHealthNote.innerText = "تخسر المال عند كل عميل يتم الاستحواذ عليه. حسّن الأسعار أو قلل تكلفة الاستحواذ.";
                } else {
                    outLtvHealthVal.innerText = "Critical Unit Loss";
                    outLtvHealthNote.innerText = "You are losing money on every acquired customer. Optimize pricing or CAC.";
                }
            } else if (ratio < 3.0) {
                ltvHealthCard.classList.add("warning");
                if (currentLang === "ar") {
                    outLtvHealthVal.innerText = "مرحلة الحذر وتحسين الأداء";
                    outLtvHealthNote.innerText = "هوامش ربح مقبولة، لكنها غير كافية للتوسع السريع. حسّن الاحتفاظ بالعملاء.";
                } else {
                    outLtvHealthVal.innerText = "Caution / Optimize Stage";
                    outLtvHealthNote.innerText = "Standard margins, but not enough buffer to scale aggressively. Improve retention.";
                }
            } else if (ratio <= 5.0) {
                ltvHealthCard.classList.add("healthy");
                if (currentLang === "ar") {
                    outLtvHealthVal.innerText = "مرحلة توسع ممتازة";
                    outLtvHealthNote.innerText = "قيمة العميل أعلى بكثير من كلفة الاستحواذ. فرصة ممتازة لضخ رأس المال والتوسع.";
                } else {
                    outLtvHealthVal.innerText = "Excellent Scale Stage";
                    outLtvHealthNote.innerText = "LTV is well above acquisition costs. High potential for capital injection.";
                }
            } else {
                ltvHealthCard.classList.add("excellent");
                if (currentLang === "ar") {
                    outLtvHealthVal.innerText = "هامش مرتفع جداً / استثمار ضعيف";
                    outLtvHealthNote.innerText = "مربح للغاية، ولكن يمكنك زيادة ميزانية الاستحواذ للاستحواذ على حصة سوقية أكبر.";
                } else {
                    outLtvHealthVal.innerText = "Underinvested / High Margin";
                    outLtvHealthNote.innerText = "Very profitable but you can afford to spend more to capture market share.";
                }
            }
        }
    };

    // CAC Payback & Break-Even Calculator Logic
    updatePaybackCalculator = () => {
        if (!paramPayProfit) return;

        const profit = parseFloat(paramPayProfit.value);
        const cac = parseFloat(paramPayCac.value);
        const fixed = parseFloat(paramPayFixed.value);
        const margin = parseFloat(paramPayMargin.value);

        if (currentLang === "ar") {
            valPayProfit.innerText = `${profit} ريال`;
            valPayCac.innerText = `${cac} ريال`;
            valPayFixed.innerText = `${(fixed / 1000).toFixed(0)} ألف ريال`;
            valPayMargin.innerText = `${margin}%`;
        } else {
            valPayProfit.innerText = `${profit} SAR`;
            valPayCac.innerText = `${cac} SAR`;
            valPayFixed.innerText = `${(fixed / 1000).toFixed(0)}K SAR`;
            valPayMargin.innerText = `${margin}%`;
        }

        const payback = cac / (profit || 1);
        const breakevenRev = fixed / (margin / 100);
        const customersNeeded = fixed / (profit || 1);

        if (currentLang === "ar") {
            outPayPaybackVal.innerText = `${payback.toFixed(1)} أشهر`;
            outPayBreakevenVal.innerText = `${Math.round(breakevenRev).toLocaleString()} ريال`;
            outPayCustomersVal.innerText = `${Math.round(customersNeeded).toLocaleString()} عميل`;

            if (payback < 6.0) {
                outPayPaybackNote.innerText = "⚡ سرعة استرداد ممتازة وفائقة السرعة.";
            } else if (payback < 12.0) {
                outPayPaybackNote.innerText = "✅ سرعة استرداد صحية ومناسبة للنمو.";
            } else {
                outPayPaybackNote.innerText = "⚠️ فترة استرداد طويلة - قد تضغط على التدفق النقدي.";
            }
        } else {
            outPayPaybackVal.innerText = `${payback.toFixed(1)} Months`;
            outPayBreakevenVal.innerText = `${Math.round(breakevenRev).toLocaleString()} SAR`;
            outPayCustomersVal.innerText = `${Math.round(customersNeeded).toLocaleString()} Customers`;

            if (payback < 6.0) {
                outPayPaybackNote.innerText = "⚡ Rapid payback speed. Highly optimized cash cycles.";
            } else if (payback < 12.0) {
                outPayPaybackNote.innerText = "✅ Healthy payback period for general scaling.";
            } else {
                outPayPaybackNote.innerText = "⚠️ High CAC recovery time. May strain cash runway.";
            }
        }
    };

    // Marketing ROI & ROAS Calculator Logic
    updateRoasCalculator = () => {
        if (!paramRoasBudget) return;

        const budget = parseFloat(paramRoasBudget.value);
        const revenue = parseFloat(paramRoasRevenue.value);
        const margin = parseFloat(paramRoasMargin.value);

        if (currentLang === "ar") {
            valRoasBudget.innerText = `${budget.toLocaleString()} ريال`;
            valRoasRevenue.innerText = `${revenue.toLocaleString()} ريال`;
            valRoasMargin.innerText = `${margin}%`;
        } else {
            valRoasBudget.innerText = `${budget.toLocaleString()} SAR`;
            valRoasRevenue.innerText = `${revenue.toLocaleString()} SAR`;
            valRoasMargin.innerText = `${margin}%`;
        }

        const roas = revenue / (budget || 1);
        const netProfit = (revenue * (margin / 100)) - budget;
        const roi = (netProfit / (budget || 1)) * 100;

        if (currentLang === "ar") {
            outRoasVal.innerText = `${roas.toFixed(1)} ضعف`;
            outRoasProfitVal.innerText = `${Math.round(netProfit).toLocaleString()} ريال`;
            outRoasRoiVal.innerText = `${Math.round(roi)}%`;
        } else {
            outRoasVal.innerText = `${roas.toFixed(1)}x`;
            outRoasProfitVal.innerText = `${Math.round(netProfit).toLocaleString()} SAR`;
            outRoasRoiVal.innerText = `${Math.round(roi)}%`;
        }

        const roasFill = Math.min((roas / 8) * 100, 100);
        if (fillRoas) fillRoas.style.width = `${roasFill}%`;

        const outRoasProfitNote = document.getElementById("out-roas-profit-note");
        const outRoasRoiNote = document.getElementById("out-roas-roi-note");

        if (netProfit < 0) {
            if (outRoasProfitVal) outRoasProfitVal.style.color = "#ff453a";
            if (outRoasRoiVal) outRoasRoiVal.style.color = "#ff453a";
            if (currentLang === "ar") {
                if (outRoasProfitNote) outRoasProfitNote.innerText = "❌ حملة خاسرة بسبب تكلفة البضاعة أو ضعف الاستحواذ.";
                if (outRoasRoiNote) outRoasRoiNote.innerText = "عائد سلبي على الاستثمار التسويقي.";
            } else {
                if (outRoasProfitNote) outRoasProfitNote.innerText = "❌ Unprofitable campaign after COGS subtraction.";
                if (outRoasRoiNote) outRoasRoiNote.innerText = "Negative return on marketing spend.";
            }
        } else {
            if (outRoasProfitVal) outRoasProfitVal.style.color = "var(--color-emerald)";
            if (outRoasRoiVal) outRoasRoiVal.style.color = "var(--color-emerald)";
            if (currentLang === "ar") {
                if (outRoasProfitNote) outRoasProfitNote.innerText = "💰 مساهمة أرباح إيجابية للمؤسسة.";
                if (outRoasRoiNote) outRoasRoiNote.innerText = "عائد إيجابي على الاستثمار الإعلاني.";
            } else {
                if (outRoasProfitNote) outRoasProfitNote.innerText = "💰 Net positive cash addition to business.";
                if (outRoasRoiNote) outRoasRoiNote.innerText = "Positive yield on ad dollars invested.";
            }
        }
    };

    // Tab switcher logic
    const bindSimulatorTabs = () => {
        const tabBtns = document.querySelectorAll(".sim-tab-btn");
        const tabPanels = document.querySelectorAll(".sim-tab-panel");

        tabBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const targetTab = btn.getAttribute("data-tab");

                tabBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                tabPanels.forEach(panel => {
                    if (panel.id === `sim-panel-${targetTab}`) {
                        panel.classList.remove("hidden");
                    } else {
                        panel.classList.add("hidden");
                    }
                });

                // Trigger calculation update for selected panel
                if (targetTab === "bridges") updateSimulator();
                else if (targetTab === "ltvcac") updateLtvCalculator();
                else if (targetTab === "payback") updatePaybackCalculator();
                else if (targetTab === "roas") updateRoasCalculator();
                else if (targetTab === "diagnostic") updateDiagnosticQuiz();
            });
        });
    };

    // Register listeners for all calculator range sliders
    if (paramCapital && paramCac && paramBranches && paramChannel) {
        [paramCapital, paramCac, paramBranches, paramChannel].forEach(slider => {
            slider.addEventListener("input", updateSimulator);
        });
    }

    const sliders = [
        "param-ltv-aov", "param-ltv-freq", "param-ltv-margin", "param-ltv-lifespan", "param-ltv-cac",
        "param-pay-profit", "param-pay-cac", "param-pay-fixed", "param-pay-margin",
        "param-roas-budget", "param-roas-revenue", "param-roas-margin"
    ];
    sliders.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener("input", () => {
                if (id.startsWith("param-ltv")) updateLtvCalculator();
                else if (id.startsWith("param-pay")) updatePaybackCalculator();
                else if (id.startsWith("param-roas")) updateRoasCalculator();
            });
        }
    });

    // ==========================================================================
    // SCALE READINESS INDEX ASSESSMENT (DIAGNOSTIC STATE ENGINE)
    // ==========================================================================
    const diagnosticQuestions = [
        {
            id: 1,
            question: {
                en: "How resilient are your gross margins to scaling overhead?",
                ar: "ما مدى مرونة هوامش ربحك الإجمالية مع زيادة مصاريف التوسع؟"
            },
            options: [
                {
                    text: {
                        en: "Critically thin (< 15%), scaling will cause losses.",
                        ar: "ضئيلة وحرجة للغاية (أقل من 15%)، التوسع قد يسبب خسائر."
                    },
                    points: 0
                },
                {
                    text: {
                        en: "Unstable (15-30%), margins fluctuate with volume.",
                        ar: "غير مستقرة (15-30%)، تتقلب الهوامش مع حجم المبيعات."
                    },
                    points: 10
                },
                {
                    text: {
                        en: "Healthy (30-50%), protected by cost controls.",
                        ar: "صحية ومستقرة (30-50%)، محمية بنظام ضبط التكاليف."
                    },
                    points: 20
                },
                {
                    text: {
                        en: "Elite (> 50%), highly optimized unit economics.",
                        ar: "ممتازة ونخبوية (أكثر من 50%)، اقتصاديات وحدة محسنة للغاية."
                    },
                    points: 25
                }
            ]
        },
        {
            id: 2,
            question: {
                en: "How predictable is your Customer Acquisition Cost (CAC) payback speed?",
                ar: "ما مدى إمكانية التنبؤ بفترة استرداد تكلفة الاستحواذ على العميل (CAC)؟"
            },
            options: [
                {
                    text: {
                        en: "Untracked or critical (> 18 months payback).",
                        ar: "غير متتبع أو حرج (فترة استرداد تزيد عن 18 شهراً)."
                    },
                    points: 0
                },
                {
                    text: {
                        en: "High payback period (12-18 months), strains cash runway.",
                        ar: "فترة استرداد طويلة (12-18 شهراً)، تضغط على سيولة التدفق النقدي."
                    },
                    points: 10
                },
                {
                    text: {
                        en: "Moderate payback period (6-12 months), stable scaling.",
                        ar: "فترة استرداد متوسطة (6-12 شهراً)، تدعم نمواً مستقراً."
                    },
                    points: 20
                },
                {
                    text: {
                        en: "Rapid payback (< 6 months), highly optimized ad spend.",
                        ar: "فترة استرداد سريعة (أقل من 6 أشهر)، كفاءة صرف إعلاني عالية."
                    },
                    points: 25
                }
            ]
        },
        {
            id: 3,
            question: {
                en: "What is the state of your commercial database and BI systems?",
                ar: "ما هي حالة قواعد البيانات التجارية وأنظمة ذكاء الأعمال (BI) لديك؟"
            },
            options: [
                {
                    text: {
                        en: "No centralized CRM/BI, heavily reliant on manual sheets.",
                        ar: "لا يوجد نظام CRM أو BI موحد، نعتمد كلياً على الجداول اليدوية."
                    },
                    points: 0
                },
                {
                    text: {
                        en: "CRM installed but team adoption and attribution are weak.",
                        ar: "نظام CRM مفعل ولكن تبني الفريق ضعيف ولا توجد دقة تتبع."
                    },
                    points: 10
                },
                {
                    text: {
                        en: "Centralized CRM/BI tracks core metrics with good adoption.",
                        ar: "نظام CRM/BI مركزي يتتبع المقاييس الأساسية بتبني جيد من الفريق."
                    },
                    points: 20
                },
                {
                    text: {
                        en: "Elite data architecture with real-time dashboards for board decisions.",
                        ar: "بنية بيانات متقدمة ولوحات تحكم فورية تدعم قرارات مجلس الإدارة."
                    },
                    points: 25
                }
            ]
        },
        {
            id: 4,
            question: {
                en: "How prepared is your operational infrastructure for 10x capacity expansion?",
                ar: "ما مدى استعداد بنيتك التحتية التشغيلية للتعامل مع زيادة السعة بـ 10 أضعاف؟"
            },
            options: [
                {
                    text: {
                        en: "Already at capacity limits, scaling will cause service breakdown.",
                        ar: "نعمل حالياً بأقصى سعة، أي توسع سيؤدي لخطورة انهيار الجودة."
                    },
                    points: 0
                },
                {
                    text: {
                        en: "Can handle 2x capacity with overtime, but operations are fragile.",
                        ar: "يمكننا تحمل ضعف السعة عبر العمل الإضافي، ولكن العمليات هشة."
                    },
                    points: 10
                },
                {
                    text: {
                        en: "Structured capacity mapping allows 5x growth with planned hiring.",
                        ar: "تخطيط سعة هيكلي يسمح بنمو 5 أضعاف مع توظيف مبرمج ومجدول."
                    },
                    points: 20
                },
                {
                    text: {
                        en: "Fully modular architecture, ready for immediate replication/franchising.",
                        ar: "بنية تشغيلية معيارية بالكامل، جاهزة للتكرار الفوري ونظام الامتياز."
                    },
                    points: 25
                }
            ]
        },
        {
            id: 5,
            question: {
                en: "How diversified and attributable are your customer acquisition channels?",
                ar: "ما مدى تنوع قنوات الاستحواذ على العملاء وإمكانية تتبع عائدها؟"
            },
            options: [
                {
                    text: {
                        en: "Single channel dependency, high risk of sudden CAC spikes.",
                        ar: "الاعتماد على قناة وحيدة، خطورة عالية من قفزات مفاجئة لـ CAC."
                    },
                    points: 0
                },
                {
                    text: {
                        en: "2-3 channels but attribution is blurry and ROI is volatile.",
                        ar: "2-3 قنوات ولكن التتبع غير دقيق وعائد الاستثمار متذبذب."
                    },
                    points: 10
                },
                {
                    text: {
                        en: "Multiple channels with structured attribution and stable ROI.",
                        ar: "قنوات متعددة مع تتبع دقيق وعائد استثماري مستقر."
                    },
                    points: 20
                },
                {
                    text: {
                        en: "Omnichannel dominance under Bridges Strategy™ de-risking framework.",
                        ar: "هيمنة قنوات متعددة تحت إطار حماية وتخفيف المخاطر لـ Bridges Strategy™."
                    },
                    points: 25
                }
            ]
        }
    ];

    let currentDiagIndex = 0;
    const diagAnswers = [null, null, null, null, null];

    const diagQuestionTitle = document.getElementById("diag-question-title");
    const diagOptionsList = document.getElementById("diag-options-list");
    const diagStepNum = document.getElementById("diag-step-num");
    const diagProgressBar = document.getElementById("diag-progress-bar");
    const diagPrevBtn = document.getElementById("diag-prev-btn");
    const diagNextBtn = document.getElementById("diag-next-btn");
    const diagActiveState = document.getElementById("diag-active-state");
    const diagResultsState = document.getElementById("diag-results-state");
    const outDiagScoreVal = document.getElementById("out-diag-score-val");
    const fillDiagScore = document.getElementById("fill-diag-score");
    const diagHealthCard = document.getElementById("diag-health-card");
    const outDiagStatusVal = document.getElementById("out-diag-status-val");
    const outDiagStatusNote = document.getElementById("out-diag-status-note");
    const diagRecList = document.getElementById("diag-rec-list");
    const diagCtaBtn = document.getElementById("diag-cta-btn");

    const renderDiagQuestion = () => {
        if (!diagQuestionTitle || !diagOptionsList) return;

        const q = diagnosticQuestions[currentDiagIndex];
        diagQuestionTitle.innerText = q.question[currentLang];
        
        // Render step counter
        if (currentLang === "ar") {
            diagStepNum.innerText = `السؤال ${q.id} من 5`;
            diagNextBtn.innerText = q.id === 5 ? "عرض النتيجة" : "السؤال التالي";
            diagPrevBtn.innerText = "السؤال السابق";
        } else {
            diagStepNum.innerText = `Step ${q.id} of 5`;
            diagNextBtn.innerText = q.id === 5 ? "Show Results" : "Next Question";
            diagPrevBtn.innerText = "Previous";
        }

        // Render progress bar width
        const progressPercent = ((currentDiagIndex) / 5) * 100;
        if (diagProgressBar) diagProgressBar.style.width = `${progressPercent}%`;

        // Render previous button visibility
        if (currentDiagIndex === 0) {
            if (diagPrevBtn) diagPrevBtn.classList.add("hidden");
        } else {
            if (diagPrevBtn) diagPrevBtn.classList.remove("hidden");
        }

        // Render options list
        diagOptionsList.innerHTML = "";
        q.options.forEach((opt) => {
            const btn = document.createElement("button");
            btn.className = "diag-option";
            if (diagAnswers[currentDiagIndex] === opt.points) {
                btn.classList.add("selected");
            }
            btn.innerText = opt.text[currentLang];
            btn.addEventListener("click", () => {
                // Select option
                diagAnswers[currentDiagIndex] = opt.points;
                
                // Redraw to show selected highlight
                document.querySelectorAll(".diag-option").forEach(el => el.classList.remove("selected"));
                btn.classList.add("selected");

                // Update progress bar to include active completed selection
                const completedPercent = ((currentDiagIndex + 1) / 5) * 100;
                if (diagProgressBar) diagProgressBar.style.width = `${completedPercent}%`;

                // Auto-advance after a small delay for better UX
                setTimeout(() => {
                    if (currentDiagIndex < 4) {
                        currentDiagIndex++;
                        renderDiagQuestion();
                    }
                }, 300);
            });
            diagOptionsList.appendChild(btn);
        });
    };

    const calculateDiagResults = () => {
        let totalPoints = 0;
        diagAnswers.forEach((ans) => {
            if (ans !== null) {
                totalPoints += ans;
            }
        });

        const scorePercent = Math.round((totalPoints / 125) * 100);

        // Show completed state
        if (diagActiveState) diagActiveState.classList.add("hidden");
        if (diagResultsState) diagResultsState.classList.remove("hidden");

        // Set score text and indicator
        if (outDiagScoreVal) outDiagScoreVal.innerText = `${scorePercent}%`;
        if (fillDiagScore) fillDiagScore.style.width = `${scorePercent}%`;

        // Build recommendations
        if (diagRecList) {
            diagRecList.innerHTML = "";
            if (diagHealthCard) diagHealthCard.className = "output-card alert-card";

            const subjectEN = "Scale Readiness Index Audit Request";
            const subjectAR = "طلب جلسة تدقيق لمؤشر جاهزية التوسع";

            let bodyText = "";
            let mailtoHref = "";

            if (scorePercent < 45) {
                if (diagHealthCard) diagHealthCard.classList.add("critical");
                if (currentLang === "ar") {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "جاهزية إعادة الهيكلة الحرجة";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "هيكل أعمالك يعاني من نقاط ضعف قد تمنع التوسع. ركز على حماية الهوامش وبناء قواعد البيانات.";
                    const recs = [
                        "إعادة هيكلة تسعير هوامش الربح الإجمالية لامتصاص تكاليف التوسع.",
                        "تدقيق مقاييس قنوات الاستحواذ الرقمية لوقف نزيف تكلفة CAC.",
                        "تأسيس نظام تتبع أساسي للعملاء (CRM) قبل البدء بضخ أي رأس مال."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `مرحباً سيف،\n\nلقد أكملت تقييم مؤشر جاهزية التوسع على موقعك وحصلت على نتيجة ${scorePercent}% (مرحلة إعادة الهيكلة الحرجة).\n\nأرغب في حجز جلسة تدقيق استشارية لمناقشة سبل تحسين جاهزية المؤسسة للتوسع.\n\nمع التحية،\n`;
                } else {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "Critical Restructuring Stage";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "Your business model contains critical bottlenecks that block scaling. Focus on margin protection and database basics.";
                    const recs = [
                        "Restructure gross margin pricing to absorb scaling overhead.",
                        "Audit digital acquisition channel metrics to halt CAC bleed.",
                        "Establish basic database tracking (CRM) before capital injection."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `Hi Seif,\n\nI completed the Scale Readiness Index on your website and got a score of ${scorePercent}% (Critical Restructuring Stage).\n\nI would like to request a detailed C-suite audit session to discuss improvements.\n\nBest regards,\n`;
                }
            } else if (scorePercent <= 75) {
                if (diagHealthCard) diagHealthCard.classList.add("warning");
                if (currentLang === "ar") {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "جاهزية متوسطة / مرحلة التحسين";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "أعمالك مستقرة نسبياً ولكن التوسع السريع قد يسبب تذبذب هوامش الربح وانهيار جودة التشغيل.";
                    const recs = [
                        "تنويع قنوات الاستحواذ لتقليل مخاطر الاعتماد على مصدر وحيد للعملاء.",
                        "تحسين تبني نظام CRM/BI وتوحيد لوحات القياس للفرق التجارية.",
                        "تحديد وتحليل اختناقات السعة التشغيلية قبل إطلاق فروع أو علامات جديدة."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `مرحباً سيف،\n\nلقد أكملت تقييم مؤشر جاهزية التوسع على موقعك وحصلت على نتيجة ${scorePercent}% (جاهزية متوسطة).\n\nأرغب في حجز جلسة تدقيق استشارية لمناقشة فرص التحسين والتحضير للتوسع.\n\nمع التحية،\n`;
                } else {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "Growth Optimization Phase";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "Your model is stable but rapid scaling might cause margin volatility and capacity strain.";
                    const recs = [
                        "Diversify acquisition channels to de-risk volume dependency.",
                        "Improve CRM/BI database adoption across frontline commercial teams.",
                        "Map operational capacity bottlenecks before launching new branches."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `Hi Seif,\n\nI completed the Scale Readiness Index on your website and got a score of ${scorePercent}% (Growth Optimization Phase).\n\nI would like to request an audit session to map out optimization steps.\n\nBest regards,\n`;
                }
            } else {
                if (diagHealthCard) diagHealthCard.classList.add("excellent");
                if (currentLang === "ar") {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "جاهزية نخبوية للتوسع الفوري";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "اقتصاديات وحدتك ممتازة وهيكل بياناتك قوي. أعمالك جاهزة للتوسع السريع ودخول الأسواق الإقليمية.";
                    const recs = [
                        "تطبيق إطار عمل Bridges Strategy™ لتخصيص رأس المال التوسعي عالي السرعة.",
                        "البدء الفوري في عمليات الامتياز التجاري والتوسع الجغرافي الإقليمي.",
                        "بناء لوحات تحكم قيادية متكاملة لمجلس الإدارة لدعم اتخاذ القرار التلقائي."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `مرحباً سيف،\n\nلقد أكملت تقييم مؤشر جاهزية التوسع على موقعك وحصلت على نتيجة ${scorePercent}% (جاهزية نخبوية للتوسع الفوري).\n\nأرغب في حجز جلسة استشارية متقدمة لتطبيق إطار Bridges Strategy™ وتوسيع نطاق الأعمال.\n\nمع التحية،\n`;
                } else {
                    if (outDiagStatusVal) outDiagStatusVal.innerText = "Elite Scale Readiness";
                    if (outDiagStatusNote) outDiagStatusNote.innerText = "Excellent unit economics and robust database structure. Your business is ready for rapid replication and regional expansion.";
                    const recs = [
                        "Deploy Bridges Strategy™ framework for high-velocity capital allocation.",
                        "Initiate franchise or multi-location regional expansion.",
                        "Build enterprise-grade board dashboards for automated decision engines."
                    ];
                    recs.forEach(rec => {
                        const li = document.createElement("li");
                        li.innerText = rec;
                        diagRecList.appendChild(li);
                    });
                    bodyText = `Hi Seif,\n\nI completed the Scale Readiness Index on your website and got a score of ${scorePercent}% (Elite Scale Readiness).\n\nI would like to request an advanced consultation to plan our expansion using the Bridges Strategy™ framework.\n\nBest regards,\n`;
                }
            }

            const subject = currentLang === "ar" ? subjectAR : subjectEN;
            mailtoHref = `mailto:m.seif.m@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
            
            if (diagCtaBtn) {
                diagCtaBtn.onclick = (e) => {
                    e.preventDefault();
                    
                    const msgTextarea = document.getElementById("contact-message");
                    if (msgTextarea) {
                        msgTextarea.value = bodyText;
                        msgTextarea.style.borderColor = "var(--color-emerald)";
                        msgTextarea.style.boxShadow = "0 0 10px var(--color-emerald-glow)";
                        setTimeout(() => {
                            msgTextarea.style.borderColor = "";
                            msgTextarea.style.boxShadow = "";
                        }, 2500);
                    }
                    
                    const contactSection = document.getElementById("contact");
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: "smooth" });
                    }
                };
            }
        }
    };

    updateDiagnosticQuiz = () => {
        if (!diagResultsState) return;
        if (diagResultsState.classList.contains("hidden")) {
            renderDiagQuestion();
        } else {
            calculateDiagResults();
        }
    };

    if (diagPrevBtn && diagNextBtn) {
        diagPrevBtn.addEventListener("click", () => {
            if (currentDiagIndex > 0) {
                currentDiagIndex--;
                renderDiagQuestion();
            }
        });

        diagNextBtn.addEventListener("click", () => {
            if (diagAnswers[currentDiagIndex] === null) {
                const options = document.querySelectorAll(".diag-option");
                options.forEach(opt => {
                    opt.style.borderColor = "#ff453a";
                    setTimeout(() => { opt.style.borderColor = ""; }, 1000);
                });
                return;
            }

            if (currentDiagIndex < 4) {
                currentDiagIndex++;
                renderDiagQuestion();
            } else {
                calculateDiagResults();
            }
        });
    }

    // ==========================================================================
    // CONTACT FORM HANDLER
    // ==========================================================================
    const contactForm = document.getElementById("contact-form");
    const contactFormStatus = document.getElementById("contact-form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const message = document.getElementById("contact-message").value.trim();
            
            if (contactFormStatus) {
                contactFormStatus.innerText = translations[currentLang].contact_success_msg;
                contactFormStatus.className = "cms-status success";
                
                setTimeout(() => {
                    contactFormStatus.innerText = "";
                    contactFormStatus.className = "cms-status";
                }, 4000);
            }
            
            const emailSubject = currentLang === "ar" ? "رسالة جديدة من الموقع: " + name : "New Portfolio Message from: " + name;
            const emailBody = `${message}\n\n---\nSender Details:\nName: ${name}\nEmail: ${email}`;
            const mailtoUrl = `mailto:m.seif.m@outlook.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            
            window.location.href = mailtoUrl;
        });
    }

    // Initial Diagnostic Setup
    renderDiagQuestion();

    // Initialize tabs switcher
    bindSimulatorTabs();

    // Initial load updates
    updateSimulator();
    updateLtvCalculator();
    updatePaybackCalculator();
    updateRoasCalculator();

    // ==========================================================================
    // PAGE DYNAMIC RENDER FUNCTIONS
    // ==========================================================================
    const renderStats = () => {
        const container = document.getElementById("stats-container");
        if (!container) return;
        container.innerHTML = portfolioData.stats.map(stat => `
            <div class="stat-card">
                <div>
                    <span class="stat-number" data-target="${stat.target}">0</span>
                    <span class="stat-suffix">${stat.suffix[currentLang] || ''}</span>
                </div>
                <p class="stat-label">${stat.label[currentLang] || ''}</p>
            </div>
        `).join('');
        
        animatedStats = false;
        if (statsObserver && statsSection) {
            statsObserver.unobserve(statsSection);
            statsObserver.observe(statsSection);
        }
    };

    const renderBrands = () => {
        const container = document.getElementById("brands-container");
        if (!container) return;
        container.innerHTML = portfolioData.brands.map(brand => `
            <div class="brand-item" title="${brand.title || brand.name}">
                <div class="brand-logo-container">
                    <img src="${brand.logo}" alt="${brand.name}" class="brand-logo">
                </div>
                <span class="brand-name">${brand.name}</span>
            </div>
        `).join('');
    };

    const renderTimeline = () => {
        const container = document.getElementById("timeline-container");
        if (!container) return;
        
        container.innerHTML = portfolioData.experience.map(exp => {
            const badgeHtml = exp.badge && exp.badge[currentLang] ? 
                `<span class="card-badge ${exp.isHighlight ? 'gold-badge' : ''}">${exp.badge[currentLang]}</span>` : '';
            
            const logoHtml = exp.logo ? 
                `<img src="${exp.logo}" alt="${exp.company}" class="card-logo">` : '';
                
            const statsHtml = exp.stats && exp.stats.length > 0 ? `
                <div class="highlight-stats">
                    ${exp.stats.map(s => `
                        <div class="hl-stat">
                           <div class="hl-num">${s.num}</div>
                           <div class="hl-lbl">${s.label[currentLang]}</div>
                        </div>
                    `).join('')}
                </div>
            ` : '';
            
            const bulletsHtml = exp.bullets && exp.bullets[currentLang] && exp.bullets[currentLang].length > 0 ? `
                <ul class="timeline-bullet-list">
                    ${exp.bullets[currentLang].map(bullet => `<li>${bullet}</li>`).join('')}
                </ul>
            ` : '';
            
            return `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">${exp.date[currentLang] || ''}</div>
                    <div class="timeline-card ${exp.isHighlight ? 'highlight-card' : ''}">
                        <div class="timeline-header">
                            ${exp.logo ? `
                            <div class="timeline-brand-row">
                                ${logoHtml}
                                <div class="role-group">
                                    <h3>${exp.role[currentLang] || ''}</h3>
                                    <span class="company-name">${exp.company}</span>
                                </div>
                            </div>
                            ` : `
                            <div class="role-group">
                                <h3>${exp.role[currentLang] || ''}</h3>
                                <span class="company-name">${exp.company}</span>
                            </div>
                            `}
                            <span class="loc-tag">${exp.location[currentLang] || ''}</span>
                        </div>
                        ${badgeHtml}
                        <p class="timeline-desc">${exp.desc[currentLang] || ''}</p>
                        ${statsHtml}
                        ${bulletsHtml}
                    </div>
                </div>
            `;
        }).join('');
        
        reobserveRevealElements();
    };

    const renderProjects = () => {
        const primContainer = document.getElementById("projects-container");
        if (primContainer) {
            primContainer.innerHTML = portfolioData.projects.map(proj => {
                const logoHtml = proj.logo ? 
                    `<img src="${proj.logo}" alt="${proj.title[currentLang]}" class="project-card-logo">` :
                    `<div class="project-card-logo-placeholder">${proj.placeholder || 'P'}</div>`;
                
                const skillsHtml = proj.skills && proj.skills[currentLang] ? 
                    proj.skills[currentLang].map(skill => `<span>${skill}</span>`).join('') : '';
                    
                return `
                    <div class="project-card">
                        <div class="project-card-header">
                            ${logoHtml}
                            <div class="project-badge">${proj.category[currentLang] || ''}</div>
                        </div>
                        <div class="project-title-row">
                            <h3>${proj.title[currentLang] || ''}</h3>
                            <span class="project-duration">${proj.duration[currentLang] || ''}</span>
                        </div>
                        <p class="project-desc">${proj.desc[currentLang] || ''}</p>
                        <div class="project-skills-list">
                            ${skillsHtml}
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        const secContainer = document.getElementById("secondary-projects-container");
        if (secContainer) {
            secContainer.innerHTML = portfolioData.secondaryProjects.map(proj => `
                <div class="sec-proj-card">
                    <h4>${proj.title[currentLang] || ''}</h4>
                    <span class="sec-proj-meta">${proj.meta[currentLang] || ''}</span>
                    <p>${proj.desc[currentLang] || ''}</p>
                </div>
            `).join('');
        }
        
        reobserveRevealElements();
    };

    const renderCerts = () => {
        const container = document.getElementById("certs-container");
        if (!container) return;
        
        container.innerHTML = portfolioData.certifications.map(cert => {
            const skillsHtml = cert.skills && cert.skills[currentLang] ? 
                cert.skills[currentLang].map(skill => `<span>${skill}</span>`).join('') : '';
                
            return `
                <div class="cert-card" data-category="${cert.category}">
                    <div class="cert-card-header">
                        <span class="cert-issuer-badge">${cert.issuerBadge}</span>
                        <span class="cert-date-val">${cert.date[currentLang] || cert.date.en || ''}</span>
                    </div>
                    <h3>${cert.title[currentLang] || ''}</h3>
                    <p class="cert-sub">${cert.issuer[currentLang] || ''}</p>
                    <div class="cert-skills">
                        ${skillsHtml}
                    </div>
                </div>
            `;
        }).join('');
        
        bindCertFilters();
        reobserveRevealElements();
    };

    const renderGovernance = () => {
        const container = document.getElementById("governance-container");
        if (!container) return;
        
        container.innerHTML = portfolioData.governance.map(gov => `
            <li>
                <span class="adv-name">${gov.name}</span>
                <span class="adv-stat">${gov.stat[currentLang] || ''}</span>
            </li>
        `).join('');
    };

    const renderGeneral = () => {
        const resumeLink = document.getElementById("hero-resume-link");
        if (resumeLink) {
            resumeLink.setAttribute("href", portfolioData.general.resume_url || "seif_cv.docx");
        }
        
        const emailLink = document.getElementById("contact-email-link");
        const emailText = document.getElementById("contact-email-text");
        if (emailLink && emailText) {
            emailLink.setAttribute("href", `mailto:${portfolioData.general.email}`);
            emailText.innerText = portfolioData.general.email;
        }
        
        const phoneLink = document.getElementById("contact-phone-link");
        const phoneText = document.getElementById("contact-phone-text");
        if (phoneLink && phoneText) {
            phoneLink.setAttribute("href", `tel:${portfolioData.general.phone.replace(/\s+/g, '')}`);
            phoneText.innerText = portfolioData.general.phone;
        }
    };

    // ==========================================================================
    // PORTFOLIO CMS LOGIC
    // ==========================================================================
    const cmsTrigger = document.getElementById("cms-trigger");
    const loginOverlay = document.getElementById("cms-login-overlay");
    const passcodeInput = document.getElementById("cms-passcode-input");
    const loginBtn = document.getElementById("cms-login-btn");
    const loginCancel = document.getElementById("cms-login-cancel");
    const loginError = document.getElementById("cms-login-error");
    
    const dashboard = document.getElementById("cms-dashboard");
    const closeBtn = document.getElementById("cms-close-btn");
    
    const tabs = document.querySelectorAll(".cms-tab-btn");
    const panels = document.querySelectorAll(".cms-tab-panel");
    const tabTitle = document.getElementById("cms-tab-title");

    // Open/Close triggers
    if (cmsTrigger) {
        cmsTrigger.addEventListener("click", () => {
            const authorized = sessionStorage.getItem("cms_authorized") === "true";
            if (authorized) {
                openCMSDashboard();
            } else {
                loginOverlay.classList.remove("hidden");
                passcodeInput.value = "";
                loginError.classList.add("hidden");
                passcodeInput.focus();
            }
        });
    }

    if (loginCancel) {
        loginCancel.addEventListener("click", () => {
            loginOverlay.classList.add("hidden");
        });
    }

    const sha256 = async (message) => {
        const msgBuffer = new TextEncoder().encode(message);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const checkPasscode = async () => {
        const code = passcodeInput.value.trim();
        const hashed = await sha256(code);
        if (hashed === "a4f298dc299cf2851dc49347f465d54faa09e9a49ebd898a8419e72cc9bf754e" || 
            hashed === "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918") {
            sessionStorage.setItem("cms_authorized", "true");
            loginOverlay.classList.add("hidden");
            openCMSDashboard();
        } else {
            loginError.classList.remove("hidden");
            passcodeInput.focus();
        }
    };

    if (loginBtn) {
        loginBtn.addEventListener("click", checkPasscode);
    }
    if (passcodeInput) {
        passcodeInput.addEventListener("keypress", async (e) => {
            if (e.key === "Enter") await checkPasscode();
        });
    }

    const openCMSDashboard = () => {
        dashboard.classList.remove("hidden");
        populateCMSForms();
    };

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            dashboard.classList.add("hidden");
        });
    }

    // Sidebar panel tab navigation logic
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const targetTab = tab.getAttribute("data-tab");
            tabTitle.innerText = tab.innerText;
            
            panels.forEach(p => {
                p.classList.remove("active");
                if (p.getAttribute("id") === `panel-${targetTab}`) {
                    p.classList.add("active");
                }
            });
        });
    });

    // Populate editor input controls
    const populateCMSForms = () => {
        document.getElementById("gen-email").value = portfolioData.general.email || "";
        document.getElementById("gen-phone").value = portfolioData.general.phone || "";
        document.getElementById("gen-resume").value = portfolioData.general.resume_url || "";
        
        document.getElementById("gen-badge-en").value = portfolioData.general.en.hero_badge || "";
        document.getElementById("gen-badge-ar").value = portfolioData.general.ar.hero_badge || "";
        document.getElementById("gen-title-en").value = portfolioData.general.en.hero_title || "";
        document.getElementById("gen-title-ar").value = portfolioData.general.ar.hero_title || "";
        document.getElementById("gen-subtitle-en").value = portfolioData.general.en.hero_subtitle || "";
        document.getElementById("gen-subtitle-ar").value = portfolioData.general.ar.hero_subtitle || "";
        
        document.getElementById("gen-contact-title-en").value = portfolioData.general.en.contact_title || "";
        document.getElementById("gen-contact-title-ar").value = portfolioData.general.ar.contact_title || "";
        document.getElementById("gen-contact-desc-en").value = portfolioData.general.en.contact_desc || "";
        document.getElementById("gen-contact-desc-ar").value = portfolioData.general.ar.contact_desc || "";
        document.getElementById("gen-loc-en").value = portfolioData.general.en.contact_val_loc || "";
        document.getElementById("gen-loc-ar").value = portfolioData.general.ar.contact_val_loc || "";
        document.getElementById("gen-quote-title-en").value = portfolioData.general.en.contact_panel_title || "";
        document.getElementById("gen-quote-title-ar").value = portfolioData.general.ar.contact_panel_title || "";
        document.getElementById("gen-quote-en").value = portfolioData.general.en.contact_panel_quote || "";
        document.getElementById("gen-quote-ar").value = portfolioData.general.ar.contact_panel_quote || "";
        
        document.getElementById("gen-footer-copy-en").value = portfolioData.general.en.footer_copy || "";
        document.getElementById("gen-footer-copy-ar").value = portfolioData.general.ar.footer_copy || "";

        renderCMSStatsList();
        renderCMSBrandsList();
        renderCMSExperienceList();
        renderCMSProjectsList();
        renderCMSCertificationsList();
        renderCMSGovernanceList();
    };

    const renderCMSStatsList = () => {
        const listDiv = document.getElementById("cms-stats-list");
        if (!listDiv) return;
        listDiv.innerHTML = portfolioData.stats.map((stat, idx) => `
            <div class="cms-edit-panel" style="border: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 15px;">
                <h4 style="margin-bottom: 10px; color: var(--color-emerald-light);">Stat ${idx + 1}</h4>
                <div class="cms-form-row">
                    <div class="cms-form-col">
                        <label>Target Number</label>
                        <input type="number" class="cms-input stat-target-input" data-idx="${idx}" value="${stat.target}">
                    </div>
                </div>
                <div class="cms-form-row">
                    <div class="cms-form-col">
                        <label>Label (EN)</label>
                        <input type="text" class="cms-input stat-label-en-input" data-idx="${idx}" value="${stat.label.en}">
                    </div>
                    <div class="cms-form-col">
                        <label>Label (AR)</label>
                        <input type="text" class="cms-input stat-label-ar-input" data-idx="${idx}" value="${stat.label.ar}">
                    </div>
                </div>
                <div class="cms-form-row">
                    <div class="cms-form-col">
                        <label>Suffix (EN)</label>
                        <input type="text" class="cms-input stat-suffix-en-input" data-idx="${idx}" value="${stat.suffix.en}">
                    </div>
                    <div class="cms-form-col">
                        <label>Suffix (AR)</label>
                        <input type="text" class="cms-input stat-suffix-ar-input" data-idx="${idx}" value="${stat.suffix.ar}">
                    </div>
                </div>
            </div>
        `).join('');
    };

    // CMS dynamic render callbacks attached to global window for simplicity
    window.editBrand = (idx) => { activeBrandEditIdx = idx; renderCMSBrandsList(); };
    window.cancelBrandEdit = () => { activeBrandEditIdx = -1; renderCMSBrandsList(); };
    window.saveBrandEdit = (idx) => {
        portfolioData.brands[idx] = {
            name: document.getElementById("brand-edit-name").value,
            logo: document.getElementById("brand-edit-logo").value,
            title: document.getElementById("brand-edit-title").value
        };
        activeBrandEditIdx = -1;
        renderCMSBrandsList();
    };
    window.deleteBrand = (idx) => {
        portfolioData.brands.splice(idx, 1);
        renderCMSBrandsList();
    };
    window.moveBrand = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.brands.length) {
            const temp = portfolioData.brands[idx];
            portfolioData.brands[idx] = portfolioData.brands[dest];
            portfolioData.brands[dest] = temp;
            renderCMSBrandsList();
        }
    };

    const renderCMSBrandsList = () => {
        const listDiv = document.getElementById("cms-brands-list");
        if (!listDiv) return;
        listDiv.innerHTML = portfolioData.brands.map((brand, idx) => {
            if (activeBrandEditIdx === idx) {
                return `
                    <div class="cms-edit-panel">
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Brand Name</label>
                                <input type="text" id="brand-edit-name" class="cms-input" value="${brand.name}">
                            </div>
                            <div class="cms-form-col">
                                <label>Image Logo Path</label>
                                <input type="text" id="brand-edit-logo" class="cms-input" value="${brand.logo}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Hover Tooltip Title</label>
                                <input type="text" id="brand-edit-title" class="cms-input" value="${brand.title || ''}">
                            </div>
                        </div>
                        <div class="cms-panel-actions">
                            <button class="cms-mini-btn" onclick="cancelBrandEdit()">Cancel</button>
                            <button class="cms-mini-btn btn-primary" onclick="saveBrandEdit(${idx})">Done</button>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cms-item-card">
                    <div class="cms-item-info">
                        <div class="cms-item-title">${brand.name}</div>
                        <div class="cms-item-subtitle">${brand.logo}</div>
                    </div>
                    <div class="cms-item-actions">
                        <button class="cms-mini-btn" onclick="moveBrand(${idx}, -1)">▲</button>
                        <button class="cms-mini-btn" onclick="moveBrand(${idx}, 1)">▼</button>
                        <button class="cms-mini-btn" onclick="editBrand(${idx})">Edit</button>
                        <button class="cms-mini-btn danger-btn" onclick="deleteBrand(${idx})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    };

    const addBrandBtn = document.getElementById("cms-add-brand-btn");
    if (addBrandBtn) {
        addBrandBtn.addEventListener("click", () => {
            portfolioData.brands.push({ name: "New Brand", logo: "logo/1-01.png", title: "New Brand Title" });
            activeBrandEditIdx = portfolioData.brands.length - 1;
            renderCMSBrandsList();
        });
    }

    // Experience Global Methods
    window.editExp = (idx) => { activeExpEditIdx = idx; renderCMSExperienceList(); };
    window.cancelExpEdit = () => { activeExpEditIdx = -1; renderCMSExperienceList(); };
    window.saveExpEdit = (idx) => {
        const bulletTextEn = document.getElementById("exp-edit-bullets-en").value;
        const bulletTextAr = document.getElementById("exp-edit-bullets-ar").value;
        const statsText = document.getElementById("exp-edit-stats").value;
        
        portfolioData.experience[idx] = {
            company: document.getElementById("exp-edit-company").value,
            logo: document.getElementById("exp-edit-logo").value,
            location: {
                en: document.getElementById("exp-edit-loc-en").value,
                ar: document.getElementById("exp-edit-loc-ar").value
            },
            date: {
                en: document.getElementById("exp-edit-date-en").value,
                ar: document.getElementById("exp-edit-date-ar").value
            },
            role: {
                en: document.getElementById("exp-edit-role-en").value,
                ar: document.getElementById("exp-edit-role-ar").value
            },
            badge: {
                en: document.getElementById("exp-edit-badge-en").value,
                ar: document.getElementById("exp-edit-badge-ar").value
            },
            isHighlight: document.getElementById("exp-edit-highlight").checked,
            desc: {
                en: document.getElementById("exp-edit-desc-en").value,
                ar: document.getElementById("exp-edit-desc-ar").value
            },
            bullets: {
                en: bulletTextEn.split('\n').map(x => x.trim()).filter(x => x.length > 0),
                ar: bulletTextAr.split('\n').map(x => x.trim()).filter(x => x.length > 0)
            },
            stats: statsText.split('\n').map(line => {
                const parts = line.split('|');
                if (parts.length >= 2) {
                    return {
                        num: parts[0].trim(),
                        label: {
                            en: parts[1].trim(),
                            ar: (parts[2] || parts[1]).trim()
                        }
                    };
                }
                return null;
            }).filter(x => x !== null)
        };
        activeExpEditIdx = -1;
        renderCMSExperienceList();
    };
    window.deleteExp = (idx) => {
        portfolioData.experience.splice(idx, 1);
        renderCMSExperienceList();
    };
    window.moveExp = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.experience.length) {
            const temp = portfolioData.experience[idx];
            portfolioData.experience[idx] = portfolioData.experience[dest];
            portfolioData.experience[dest] = temp;
            renderCMSExperienceList();
        }
    };

    const renderCMSExperienceList = () => {
        const listDiv = document.getElementById("cms-exp-list");
        if (!listDiv) return;
        listDiv.innerHTML = portfolioData.experience.map((exp, idx) => {
            if (activeExpEditIdx === idx) {
                const bulletsEn = (exp.bullets.en || []).join('\n');
                const bulletsAr = (exp.bullets.ar || []).join('\n');
                const statsLines = (exp.stats || []).map(s => `${s.num}|${s.label.en}|${s.label.ar}`).join('\n');
                
                return `
                    <div class="cms-edit-panel">
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Company Name</label>
                                <input type="text" id="exp-edit-company" class="cms-input" value="${exp.company}">
                            </div>
                            <div class="cms-form-col">
                                <label>Logo Image Path</label>
                                <input type="text" id="exp-edit-logo" class="cms-input" value="${exp.logo || ''}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Date / Duration EN</label>
                                <input type="text" id="exp-edit-date-en" class="cms-input" value="${exp.date.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Date / Duration AR</label>
                                <input type="text" id="exp-edit-date-ar" class="cms-input" value="${exp.date.ar}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Job Role EN</label>
                                <input type="text" id="exp-edit-role-en" class="cms-input" value="${exp.role.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Job Role AR</label>
                                <input type="text" id="exp-edit-role-ar" class="cms-input" value="${exp.role.ar}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Location EN</label>
                                <input type="text" id="exp-edit-loc-en" class="cms-input" value="${exp.location.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Location AR</label>
                                <input type="text" id="exp-edit-loc-ar" class="cms-input" value="${exp.location.ar}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Badge Text EN (e.g. Contract)</label>
                                <input type="text" id="exp-edit-badge-en" class="cms-input" value="${exp.badge ? (exp.badge.en || '') : ''}">
                            </div>
                            <div class="cms-form-col">
                                <label>Badge Text AR</label>
                                <input type="text" id="exp-edit-badge-ar" class="cms-input" value="${exp.badge ? (exp.badge.ar || '') : ''}">
                            </div>
                        </div>
                        <div class="cms-checkbox-row">
                            <input type="checkbox" id="exp-edit-highlight" ${exp.isHighlight ? 'checked' : ''}>
                            <label for="exp-edit-highlight">Highlight Card (Gold Border)</label>
                        </div>
                        
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Description EN</label>
                                <textarea id="exp-edit-desc-en" rows="3" class="cms-textarea">${exp.desc.en}</textarea>
                            </div>
                            <div class="cms-form-col">
                                <label>Description AR</label>
                                <textarea id="exp-edit-desc-ar" rows="3" class="cms-textarea">${exp.desc.ar}</textarea>
                            </div>
                        </div>

                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Bullet Points EN (One per line)</label>
                                <textarea id="exp-edit-bullets-en" rows="4" class="cms-textarea" placeholder="Bullet 1&#10;Bullet 2">${bulletsEn}</textarea>
                            </div>
                            <div class="cms-form-col">
                                <label>Bullet Points AR (One per line)</label>
                                <textarea id="exp-edit-bullets-ar" rows="4" class="cms-textarea" placeholder="رصاصة 1&#10;رصاصة 2">${bulletsAr}</textarea>
                            </div>
                        </div>

                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Highlight Stats (Format: Value|Label EN|Label AR - one per line)</label>
                                <textarea id="exp-edit-stats" rows="3" class="cms-textarea" placeholder="530M+|SAR Portfolio Rev.|إيرادات المحفظة">${statsLines}</textarea>
                            </div>
                        </div>

                        <div class="cms-panel-actions">
                            <button class="cms-mini-btn" onclick="cancelExpEdit()">Cancel</button>
                            <button class="cms-mini-btn btn-primary" onclick="saveExpEdit(${idx})">Done</button>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cms-item-card">
                    <div class="cms-item-info">
                        <div class="cms-item-title">${exp.role.en} at ${exp.company}</div>
                        <div class="cms-item-subtitle">${exp.date.en} | ${exp.location.en}</div>
                    </div>
                    <div class="cms-item-actions">
                        <button class="cms-mini-btn" onclick="moveExp(${idx}, -1)">▲</button>
                        <button class="cms-mini-btn" onclick="moveExp(${idx}, 1)">▼</button>
                        <button class="cms-mini-btn" onclick="editExp(${idx})">Edit</button>
                        <button class="cms-mini-btn danger-btn" onclick="deleteExp(${idx})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    };

    const addExpBtn = document.getElementById("cms-add-exp-btn");
    if (addExpBtn) {
        addExpBtn.addEventListener("click", () => {
            portfolioData.experience.push({
                company: "New Company",
                location: { en: "Riyadh, SA", ar: "الرياض، السعودية" },
                date: { en: "2026", ar: "2026" },
                role: { en: "Role", ar: "الدور الوظيفي" },
                badge: { en: "", ar: "" },
                isHighlight: false,
                desc: { en: "Description", ar: "الوصف الوظيفي" },
                bullets: { en: [], ar: [] },
                stats: []
            });
            activeExpEditIdx = portfolioData.experience.length - 1;
            renderCMSExperienceList();
        });
    }

    // Projects Global Methods
    window.editProj = (idx) => { activeProjEditIdx = idx; renderCMSProjectsList(); };
    window.cancelProjEdit = () => { activeProjEditIdx = -1; renderCMSProjectsList(); };
    window.saveProjEdit = (idx) => {
        const skillsTextEn = document.getElementById("proj-edit-skills-en").value;
        const skillsTextAr = document.getElementById("proj-edit-skills-ar").value;
        portfolioData.projects[idx] = {
            title: {
                en: document.getElementById("proj-edit-title-en").value,
                ar: document.getElementById("proj-edit-title-ar").value
            },
            duration: {
                en: document.getElementById("proj-edit-dur-en").value,
                ar: document.getElementById("proj-edit-dur-ar").value
            },
            logo: document.getElementById("proj-edit-logo").value,
            placeholder: document.getElementById("proj-edit-placeholder").value,
            category: {
                en: document.getElementById("proj-edit-cat-en").value,
                ar: document.getElementById("proj-edit-cat-ar").value
            },
            desc: {
                en: document.getElementById("proj-edit-desc-en").value,
                ar: document.getElementById("proj-edit-desc-ar").value
            },
            skills: {
                en: skillsTextEn.split(',').map(x => x.trim()).filter(x => x.length > 0),
                ar: skillsTextAr.split(',').map(x => x.trim()).filter(x => x.length > 0)
            }
        };
        activeProjEditIdx = -1;
        renderCMSProjectsList();
    };
    window.deleteProj = (idx) => {
        portfolioData.projects.splice(idx, 1);
        renderCMSProjectsList();
    };
    window.moveProj = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.projects.length) {
            const temp = portfolioData.projects[idx];
            portfolioData.projects[idx] = portfolioData.projects[dest];
            portfolioData.projects[dest] = temp;
            renderCMSProjectsList();
        }
    };

    window.editSecProj = (idx) => { activeSecProjEditIdx = idx; renderCMSProjectsList(); };
    window.cancelSecProjEdit = () => { activeSecProjEditIdx = -1; renderCMSProjectsList(); };
    window.saveSecProjEdit = (idx) => {
        portfolioData.secondaryProjects[idx] = {
            title: {
                en: document.getElementById("sec-proj-edit-title-en").value,
                ar: document.getElementById("sec-proj-edit-title-ar").value
            },
            meta: {
                en: document.getElementById("sec-proj-edit-meta-en").value,
                ar: document.getElementById("sec-proj-edit-meta-ar").value
            },
            desc: {
                en: document.getElementById("sec-proj-edit-desc-en").value,
                ar: document.getElementById("sec-proj-edit-desc-ar").value
            }
        };
        activeSecProjEditIdx = -1;
        renderCMSProjectsList();
    };
    window.deleteSecProj = (idx) => {
        portfolioData.secondaryProjects.splice(idx, 1);
        renderCMSProjectsList();
    };
    window.moveSecProj = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.secondaryProjects.length) {
            const temp = portfolioData.secondaryProjects[idx];
            portfolioData.secondaryProjects[idx] = portfolioData.secondaryProjects[dest];
            portfolioData.secondaryProjects[dest] = temp;
            renderCMSProjectsList();
        }
    };

    const renderCMSProjectsList = () => {
        const listDiv = document.getElementById("cms-proj-list");
        if (listDiv) {
            listDiv.innerHTML = portfolioData.projects.map((proj, idx) => {
                if (activeProjEditIdx === idx) {
                    const skillsEn = (proj.skills.en || []).join(', ');
                    const skillsAr = (proj.skills.ar || []).join(', ');
                    return `
                        <div class="cms-edit-panel">
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Project Title EN</label>
                                    <input type="text" id="proj-edit-title-en" class="cms-input" value="${proj.title.en}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Project Title AR</label>
                                    <input type="text" id="proj-edit-title-ar" class="cms-input" value="${proj.title.ar}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Duration/Year EN</label>
                                    <input type="text" id="proj-edit-dur-en" class="cms-input" value="${proj.duration.en}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Duration/Year AR</label>
                                    <input type="text" id="proj-edit-dur-ar" class="cms-input" value="${proj.duration.ar}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Category/Badge EN</label>
                                    <input type="text" id="proj-edit-cat-en" class="cms-input" value="${proj.category.en}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Category/Badge AR</label>
                                    <input type="text" id="proj-edit-cat-ar" class="cms-input" value="${proj.category.ar}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Logo Image Path (e.g. logo/تيلر كوفي.png)</label>
                                    <input type="text" id="proj-edit-logo" class="cms-input" value="${proj.logo || ''}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Placeholder Letter (if no logo, e.g. S)</label>
                                    <input type="text" id="proj-edit-placeholder" class="cms-input" value="${proj.placeholder || ''}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Description EN</label>
                                    <textarea id="proj-edit-desc-en" rows="3" class="cms-textarea">${proj.desc.en}</textarea>
                                </div>
                                <div class="cms-form-col">
                                    <label>Description AR</label>
                                    <textarea id="proj-edit-desc-ar" rows="3" class="cms-textarea">${proj.desc.ar}</textarea>
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Skills EN (Comma-separated)</label>
                                    <input type="text" id="proj-edit-skills-en" class="cms-input" value="${skillsEn}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Skills AR (Comma-separated)</label>
                                    <input type="text" id="proj-edit-skills-ar" class="cms-input" value="${skillsAr}">
                                </div>
                            </div>
                            <div class="cms-panel-actions">
                                <button class="cms-mini-btn" onclick="cancelProjEdit()">Cancel</button>
                                <button class="cms-mini-btn btn-primary" onclick="saveProjEdit(${idx})">Done</button>
                            </div>
                        </div>
                    `;
                }
                return `
                    <div class="cms-item-card">
                        <div class="cms-item-info">
                            <div class="cms-item-title">${proj.title.en}</div>
                            <div class="cms-item-subtitle">${proj.category.en} | ${proj.duration.en}</div>
                        </div>
                        <div class="cms-item-actions">
                            <button class="cms-mini-btn" onclick="moveProj(${idx}, -1)">▲</button>
                            <button class="cms-mini-btn" onclick="moveProj(${idx}, 1)">▼</button>
                            <button class="cms-mini-btn" onclick="editProj(${idx})">Edit</button>
                            <button class="cms-mini-btn danger-btn" onclick="deleteProj(${idx})">Delete</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        const secListDiv = document.getElementById("cms-sec-proj-list");
        if (secListDiv) {
            secListDiv.innerHTML = portfolioData.secondaryProjects.map((proj, idx) => {
                if (activeSecProjEditIdx === idx) {
                    return `
                        <div class="cms-edit-panel">
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Title EN</label>
                                    <input type="text" id="sec-proj-edit-title-en" class="cms-input" value="${proj.title.en}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Title AR</label>
                                    <input type="text" id="sec-proj-edit-title-ar" class="cms-input" value="${proj.title.ar}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Metadata EN (e.g. Growth Consultant | 2023 - 2024)</label>
                                    <input type="text" id="sec-proj-edit-meta-en" class="cms-input" value="${proj.meta.en}">
                                </div>
                                <div class="cms-form-col">
                                    <label>Metadata AR</label>
                                    <input type="text" id="sec-proj-edit-meta-ar" class="cms-input" value="${proj.meta.ar}">
                                </div>
                            </div>
                            <div class="cms-form-row">
                                <div class="cms-form-col">
                                    <label>Description EN</label>
                                    <textarea id="sec-proj-edit-desc-en" rows="3" class="cms-textarea">${proj.desc.en}</textarea>
                                </div>
                                <div class="cms-form-col">
                                    <label>Description AR</label>
                                    <textarea id="sec-proj-edit-desc-ar" rows="3" class="cms-textarea">${proj.desc.ar}</textarea>
                                </div>
                            </div>
                            <div class="cms-panel-actions">
                                <button class="cms-mini-btn" onclick="cancelSecProjEdit()">Cancel</button>
                                <button class="cms-mini-btn btn-primary" onclick="saveSecProjEdit(${idx})">Done</button>
                            </div>
                        </div>
                    `;
                }
                return `
                    <div class="cms-item-card">
                        <div class="cms-item-info">
                            <div class="cms-item-title">${proj.title.en}</div>
                            <div class="cms-item-subtitle">${proj.meta.en}</div>
                        </div>
                        <div class="cms-item-actions">
                            <button class="cms-mini-btn" onclick="moveSecProj(${idx}, -1)">▲</button>
                            <button class="cms-mini-btn" onclick="moveSecProj(${idx}, 1)">▼</button>
                            <button class="cms-mini-btn" onclick="editSecProj(${idx})">Edit</button>
                            <button class="cms-mini-btn danger-btn" onclick="deleteSecProj(${idx})">Delete</button>
                        </div>
                    </div>
                `;
            }).join('');
        }
    };

    const addProjBtn = document.getElementById("cms-add-proj-btn");
    if (addProjBtn) {
        addProjBtn.addEventListener("click", () => {
            portfolioData.projects.push({
                title: { en: "Project Title", ar: "عنوان المشروع" },
                duration: { en: "2026", ar: "2026" },
                category: { en: "Consulting", ar: "الاستشارات" },
                desc: { en: "Description", ar: "الوصف" },
                skills: { en: [], ar: [] }
            });
            activeProjEditIdx = portfolioData.projects.length - 1;
            renderCMSProjectsList();
        });
    }

    const addSecProjBtn = document.getElementById("cms-add-sec-proj-btn");
    if (addSecProjBtn) {
        addSecProjBtn.addEventListener("click", () => {
            portfolioData.secondaryProjects.push({
                title: { en: "Secondary Project", ar: "مشروع جانبي" },
                meta: { en: "Consultant | 2026", ar: "مستشار | 2026" },
                desc: { en: "Description", ar: "الوصف" }
            });
            activeSecProjEditIdx = portfolioData.secondaryProjects.length - 1;
            renderCMSProjectsList();
        });
    }

    // Certifications Global Methods
    window.editCert = (idx) => { activeCertEditIdx = idx; renderCMSCertificationsList(); };
    window.cancelCertEdit = () => { activeCertEditIdx = -1; renderCMSCertificationsList(); };
    window.saveCertEdit = (idx) => {
        const skillsTextEn = document.getElementById("cert-edit-skills-en").value;
        const skillsTextAr = document.getElementById("cert-edit-skills-ar").value;
        portfolioData.certifications[idx] = {
            title: {
                en: document.getElementById("cert-edit-title-en").value,
                ar: document.getElementById("cert-edit-title-ar").value
            },
            issuer: {
                en: document.getElementById("cert-edit-issuer-en").value,
                ar: document.getElementById("cert-edit-issuer-ar").value
            },
            issuerBadge: document.getElementById("cert-edit-badge").value,
            date: {
                en: document.getElementById("cert-edit-date").value,
                ar: document.getElementById("cert-edit-date").value
            },
            category: document.getElementById("cert-edit-category").value,
            skills: {
                en: skillsTextEn.split(',').map(x => x.trim()).filter(x => x.length > 0),
                ar: skillsTextAr.split(',').map(x => x.trim()).filter(x => x.length > 0)
            }
        };
        activeCertEditIdx = -1;
        renderCMSCertificationsList();
    };
    window.deleteCert = (idx) => {
        portfolioData.certifications.splice(idx, 1);
        renderCMSCertificationsList();
    };
    window.moveCert = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.certifications.length) {
            const temp = portfolioData.certifications[idx];
            portfolioData.certifications[idx] = portfolioData.certifications[dest];
            portfolioData.certifications[dest] = temp;
            renderCMSCertificationsList();
        }
    };

    const renderCMSCertificationsList = () => {
        const listDiv = document.getElementById("cms-cert-list");
        if (!listDiv) return;
        listDiv.innerHTML = portfolioData.certifications.map((cert, idx) => {
            if (activeCertEditIdx === idx) {
                const skillsEn = (cert.skills.en || []).join(', ');
                const skillsAr = (cert.skills.ar || []).join(', ');
                return `
                    <div class="cms-edit-panel">
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Cert Title EN</label>
                                <input type="text" id="cert-edit-title-en" class="cms-input" value="${cert.title.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Cert Title AR</label>
                                <input type="text" id="cert-edit-title-ar" class="cms-input" value="${cert.title.ar}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Issuer EN</label>
                                <input type="text" id="cert-edit-issuer-en" class="cms-input" value="${cert.issuer.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Issuer AR</label>
                                <input type="text" id="cert-edit-issuer-ar" class="cms-input" value="${cert.issuer.ar}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Issuer Short Badge (e.g. Google, PMI)</label>
                                <input type="text" id="cert-edit-badge" class="cms-input" value="${cert.issuerBadge}">
                            </div>
                            <div class="cms-form-col">
                                <label>Year / Duration EN</label>
                                <input type="text" id="cert-edit-date" class="cms-input" value="${cert.date.en}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Category</label>
                                <select id="cert-edit-category" class="cms-select">
                                    <option value="growth" ${cert.category === 'growth' ? 'selected' : ''}>Growth & Marketing</option>
                                    <option value="management" ${cert.category === 'management' ? 'selected' : ''}>Management & PM</option>
                                </select>
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Skills EN (Comma-separated)</label>
                                <input type="text" id="cert-edit-skills-en" class="cms-input" value="${skillsEn}">
                            </div>
                            <div class="cms-form-col">
                                <label>Skills AR (Comma-separated)</label>
                                <input type="text" id="cert-edit-skills-ar" class="cms-input" value="${skillsAr}">
                            </div>
                        </div>
                        <div class="cms-panel-actions">
                            <button class="cms-mini-btn" onclick="cancelCertEdit()">Cancel</button>
                            <button class="cms-mini-btn btn-primary" onclick="saveCertEdit(${idx})">Done</button>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cms-item-card">
                    <div class="cms-item-info">
                        <div class="cms-item-title">${cert.title.en}</div>
                        <div class="cms-item-subtitle">${cert.issuerBadge} | ${cert.category === 'growth' ? 'Growth' : 'Management'}</div>
                    </div>
                    <div class="cms-item-actions">
                        <button class="cms-mini-btn" onclick="moveCert(${idx}, -1)">▲</button>
                        <button class="cms-mini-btn" onclick="moveCert(${idx}, 1)">▼</button>
                        <button class="cms-mini-btn" onclick="editCert(${idx})">Edit</button>
                        <button class="cms-mini-btn danger-btn" onclick="deleteCert(${idx})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    };

    const addCertBtn = document.getElementById("cms-add-cert-btn");
    if (addCertBtn) {
        addCertBtn.addEventListener("click", () => {
            portfolioData.certifications.push({
                title: { en: "Certification Name", ar: "اسم الشهادة" },
                issuer: { en: "Issuer Institute", ar: "الجهة المانحة" },
                issuerBadge: "Issuer",
                date: { en: "2026", ar: "2026" },
                category: "growth",
                skills: { en: [], ar: [] }
            });
            activeCertEditIdx = portfolioData.certifications.length - 1;
            renderCMSCertificationsList();
        });
    }

    // Governance Global Methods
    window.editGov = (idx) => { activeGovEditIdx = idx; renderCMSGovernanceList(); };
    window.cancelGovEdit = () => { activeGovEditIdx = -1; renderCMSGovernanceList(); };
    window.saveGovEdit = (idx) => {
        portfolioData.governance[idx] = {
            name: document.getElementById("gov-edit-name").value,
            stat: {
                en: document.getElementById("gov-edit-stat-en").value,
                ar: document.getElementById("gov-edit-stat-ar").value
            }
        };
        activeGovEditIdx = -1;
        renderCMSGovernanceList();
    };
    window.deleteGov = (idx) => {
        portfolioData.governance.splice(idx, 1);
        renderCMSGovernanceList();
    };
    window.moveGov = (idx, dir) => {
        const dest = idx + dir;
        if (dest >= 0 && dest < portfolioData.governance.length) {
            const temp = portfolioData.governance[idx];
            portfolioData.governance[idx] = portfolioData.governance[dest];
            portfolioData.governance[dest] = temp;
            renderCMSGovernanceList();
        }
    };

    const renderCMSGovernanceList = () => {
        const listDiv = document.getElementById("cms-gov-list");
        if (!listDiv) return;
        listDiv.innerHTML = portfolioData.governance.map((gov, idx) => {
            if (activeGovEditIdx === idx) {
                return `
                    <div class="cms-edit-panel">
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Company / Client Name</label>
                                <input type="text" id="gov-edit-name" class="cms-input" value="${gov.name}">
                            </div>
                        </div>
                        <div class="cms-form-row">
                            <div class="cms-form-col">
                                <label>Impact Stat / Outcome EN</label>
                                <input type="text" id="gov-edit-stat-en" class="cms-input" value="${gov.stat.en}">
                            </div>
                            <div class="cms-form-col">
                                <label>Impact Stat / Outcome AR</label>
                                <input type="text" id="gov-edit-stat-ar" class="cms-input" value="${gov.stat.ar}">
                            </div>
                        </div>
                        <div class="cms-panel-actions">
                            <button class="cms-mini-btn" onclick="cancelGovEdit()">Cancel</button>
                            <button class="cms-mini-btn btn-primary" onclick="saveGovEdit(${idx})">Done</button>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="cms-item-card">
                    <div class="cms-item-info">
                        <div class="cms-item-title">${gov.name}</div>
                        <div class="cms-item-subtitle">${gov.stat.en}</div>
                    </div>
                    <div class="cms-item-actions">
                        <button class="cms-mini-btn" onclick="moveGov(${idx}, -1)">▲</button>
                        <button class="cms-mini-btn" onclick="moveGov(${idx}, 1)">▼</button>
                        <button class="cms-mini-btn" onclick="editGov(${idx})">Edit</button>
                        <button class="cms-mini-btn danger-btn" onclick="deleteGov(${idx})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    };

    const addGovBtn = document.getElementById("cms-add-gov-btn");
    if (addGovBtn) {
        addGovBtn.addEventListener("click", () => {
            portfolioData.governance.push({
                name: "New Engagement",
                stat: { en: "Impact result EN", ar: "تفاصيل الأثر بالعربية" }
            });
            activeGovEditIdx = portfolioData.governance.length - 1;
            renderCMSGovernanceList();
        });
    }

    // Save and Discard global clicks
    const saveChangesBtn = document.getElementById("cms-save-changes");
    if (saveChangesBtn) {
        saveChangesBtn.addEventListener("click", () => {
            portfolioData.general.email = document.getElementById("gen-email").value;
            portfolioData.general.phone = document.getElementById("gen-phone").value;
            portfolioData.general.resume_url = document.getElementById("gen-resume").value;
            
            portfolioData.general.en.hero_badge = document.getElementById("gen-badge-en").value;
            portfolioData.general.ar.hero_badge = document.getElementById("gen-badge-ar").value;
            portfolioData.general.en.hero_title = document.getElementById("gen-title-en").value;
            portfolioData.general.ar.hero_title = document.getElementById("gen-title-ar").value;
            portfolioData.general.en.hero_subtitle = document.getElementById("gen-subtitle-en").value;
            portfolioData.general.ar.hero_subtitle = document.getElementById("gen-subtitle-ar").value;
            
            portfolioData.general.en.contact_title = document.getElementById("gen-contact-title-en").value;
            portfolioData.general.ar.contact_title = document.getElementById("gen-contact-title-ar").value;
            portfolioData.general.en.contact_desc = document.getElementById("gen-contact-desc-en").value;
            portfolioData.general.ar.contact_desc = document.getElementById("gen-contact-desc-ar").value;
            portfolioData.general.en.contact_val_loc = document.getElementById("gen-loc-en").value;
            portfolioData.general.ar.contact_val_loc = document.getElementById("gen-loc-ar").value;
            portfolioData.general.en.contact_panel_title = document.getElementById("gen-quote-title-en").value;
            portfolioData.general.ar.contact_panel_title = document.getElementById("gen-quote-title-ar").value;
            portfolioData.general.en.contact_panel_quote = document.getElementById("gen-quote-en").value;
            portfolioData.general.ar.contact_panel_quote = document.getElementById("gen-quote-ar").value;
            
            portfolioData.general.en.footer_copy = document.getElementById("gen-footer-copy-en").value;
            portfolioData.general.ar.footer_copy = document.getElementById("gen-footer-copy-ar").value;

            // Gather Stats
            const statTargets = document.querySelectorAll(".stat-target-input");
            const statLabelsEn = document.querySelectorAll(".stat-label-en-input");
            const statLabelsAr = document.querySelectorAll(".stat-label-ar-input");
            const statSuffixesEn = document.querySelectorAll(".stat-suffix-en-input");
            const statSuffixesAr = document.querySelectorAll(".stat-suffix-ar-input");

            statTargets.forEach(input => {
                const idx = parseInt(input.getAttribute("data-idx"), 10);
                portfolioData.stats[idx].target = parseInt(input.value, 10) || 0;
                portfolioData.stats[idx].label.en = statLabelsEn[idx].value;
                portfolioData.stats[idx].label.ar = statLabelsAr[idx].value;
                portfolioData.stats[idx].suffix.en = statSuffixesEn[idx].value;
                portfolioData.stats[idx].suffix.ar = statSuffixesAr[idx].value;
            });

            localStorage.setItem("seif_portfolio_data", JSON.stringify(portfolioData));
            
            syncDynamicTranslations();
            setLanguage(currentLang);

            const statusSpan = document.getElementById("cms-save-status");
            statusSpan.innerText = "Changes saved successfully!";
            statusSpan.className = "cms-status success";
            setTimeout(() => { statusSpan.innerText = ""; }, 3000);
        });
    }

    const discardChangesBtn = document.getElementById("cms-discard-changes");
    if (discardChangesBtn) {
        discardChangesBtn.addEventListener("click", () => {
            const savedData = localStorage.getItem("seif_portfolio_data");
            if (savedData) {
                portfolioData = JSON.parse(savedData);
            } else {
                portfolioData = JSON.parse(JSON.stringify(defaultPortfolioData));
            }
            
            populateCMSForms();

            const statusSpan = document.getElementById("cms-save-status");
            statusSpan.innerText = "Changes discarded.";
            statusSpan.className = "cms-status error";
            setTimeout(() => { statusSpan.innerText = ""; }, 3000);
        });
    }

    // Export/Import database features
    const exportBtn = document.getElementById("cms-export-btn");
    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(portfolioData, null, 4));
            const dlAnchorElem = document.createElement('a');
            dlAnchorElem.setAttribute("href", dataStr);
            dlAnchorElem.setAttribute("download", "seif_portfolio_backup.json");
            dlAnchorElem.click();
        });
    }

    const importBtn = document.getElementById("cms-import-btn");
    const importModal = document.getElementById("cms-import-modal");
    if (importBtn) {
        importBtn.addEventListener("click", () => {
            document.getElementById("cms-import-textarea").value = "";
            document.getElementById("cms-import-error").classList.add("hidden");
            importModal.classList.remove("hidden");
        });
    }

    const importCancel = document.getElementById("cms-import-cancel");
    if (importCancel) {
        importCancel.addEventListener("click", () => {
            importModal.classList.add("hidden");
        });
    }

    const importSubmit = document.getElementById("cms-import-submit");
    if (importSubmit) {
        importSubmit.addEventListener("click", () => {
            const jsonText = document.getElementById("cms-import-textarea").value;
            try {
                const parsed = JSON.parse(jsonText);
                
                if (!parsed.general || !parsed.stats || !parsed.brands || !parsed.experience || !parsed.projects || !parsed.certifications || !parsed.governance) {
                    throw new Error("Invalid schema");
                }
                
                portfolioData = parsed;
                localStorage.setItem("seif_portfolio_data", JSON.stringify(portfolioData));
                
                populateCMSForms();
                syncDynamicTranslations();
                setLanguage(currentLang);
                
                importModal.classList.add("hidden");
                
                const statusSpan = document.getElementById("cms-save-status");
                statusSpan.innerText = "Data imported successfully!";
                statusSpan.className = "cms-status success";
                setTimeout(() => { statusSpan.innerText = ""; }, 3000);
            } catch (err) {
                document.getElementById("cms-import-error").classList.remove("hidden");
            }
        });
    }

    // ==========================================================================
    // INITIALIZATION RUNTIME ENTRY POINT
    // ==========================================================================
    syncDynamicTranslations();
    setLanguage(currentLang);
});
