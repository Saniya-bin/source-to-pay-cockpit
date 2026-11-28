export type Category = "Spend Analytics & Category Management" | "Sourcing & Contracting" | "Supplier Management";

export interface UseCase {
  id: number;
  title: string;
  category: Category;
  description: string;
  businessValue: string[];
}

export const USE_CASES: UseCase[] = [
  {
    id: 1,
    title: "Automated Spend Classification",
    category: "Spend Analytics & Category Management",
    description: "This use case applies natural language processing (NLP) and machine learning algorithms to automatically classify procurement transactions into appropriate spend categories. It continuously learns from user corrections and adapts to new vendor/item descriptions, improving classification accuracy over time.",
    businessValue: [
      "Eliminates manual categorization to provide timely, consistent visibility into spend.",
      "Enhances reporting accuracy, accelerates analysis and aligns sourcing with real-time category insights."
    ]
  },
  {
    id: 2,
    title: "Predictive Spend Forecasting",
    category: "Spend Analytics & Category Management",
    description: "Uses historical spend data, seasonal patterns, market trends, and internal business inputs (e.g., headcount, production volume) to forecast future spend at category, region, or supplier level. The model adjusts dynamically to business events and outliers.",
    businessValue: [
      "Helps procurement plan sourcing activities in advance, mitigate supplier risk, and align with financial goals.",
      "Enables more accurate budgeting and proactive demand management.",
      "Reduces last-minute buying and contributes to stronger supplier relationships through visibility."
    ]
  },
  {
    id: 3,
    title: "Spend Anomaly Detection",
    category: "Spend Analytics & Category Management",
    description: "Applies AI-based pattern recognition to detect anomalies in procurement transactions, such as unexpected spikes, duplicate payments, or off-contract purchases. The system learns normal behavior across categories and business units to flag exceptions in real time.",
    businessValue: [
      "Reduces the risk of fraud, overpayment, or policy violations.",
      "Enables internal controls to intervene quickly and prevent budget leakage.",
      "Strengthens trust in spend data and supports audit compliance."
    ]
  },
  {
    id: 4,
    title: "Category Opportunity Identification",
    category: "Spend Analytics & Category Management",
    description: "Leverages machine learning to analyze fragmented or long-tail spend across suppliers, geographies, and departments. Surfaces categories where bundling, volume consolidation, or competitive sourcing could yield savings or efficiency.",
    businessValue: [
      "Accelerates the identification of savings opportunities often missed in manual reviews.",
      "Enables category managers to prioritize high-impact sourcing initiatives.",
      "Supports data-backed business cases for change with stakeholders."
    ]
  },
  {
    id: 5,
    title: "Market Price Benchmarking",
    category: "Spend Analytics & Category Management",
    description: "Integrates external benchmark data, historical purchases, and peer insights to assess whether the organization is paying above or below market average for goods or services. The engine updates automatically as new price points are detected.",
    businessValue: [
      "Equips buyers with strong data during negotiations, improving cost competitiveness.",
      "Highlights outlier pricing that needs review.",
      "Encourages suppliers to maintain pricing discipline and transparency."
    ]
  },
  {
    id: 6,
    title: "Tail Spend Clustering",
    category: "Spend Analytics & Category Management",
    description: "Clusters fragmented low-value purchases using unsupervised learning techniques, grouping them by product type, department usage, or supplier similarity. Identifies patterns and consolidation potential.",
    businessValue: [
      "Brings structure to unmanaged tail spend.",
      "Enables sourcing teams to launch targeted initiatives like catalogs, contracts, or punchout arrangements.",
      "Reduces administrative workload and increases control over long-tail risk."
    ]
  },
  {
    id: 7,
    title: "Contract Utilization Analytics",
    category: "Spend Analytics & Category Management",
    description: "Matches actual spend and transaction volume against contractual terms to evaluate how fully negotiated agreements are being used. Highlights underused contracts or off-contract purchases with contracted vendors.",
    businessValue: [
      "Ensures that negotiated pricing and service levels are being leveraged.",
      "Encourages internal policy compliance.",
      "Informs renegotiation strategies and supports supplier performance evaluations."
    ]
  },
  {
    id: 8,
    title: "Budget vs. Spend Variance Analysis",
    category: "Spend Analytics & Category Management",
    description: "AI monitors real-time spend against department-level or category-level budgets and flags major variances with contextual explanations (e.g., volume increases, price hikes).",
    businessValue: [
      "Improves budget adherence by providing early alerts.",
      "Helps finance and procurement investigate causes and adjust plans.",
      "Builds accountability across budget owners and stakeholders."
    ]
  },
  {
    id: 9,
    title: "Supplier Consolidation Opportunities",
    category: "Spend Analytics & Category Management",
    description: "Analyzes supplier overlaps across locations or departments and identifies potential to consolidate vendors offering similar goods or services.",
    businessValue: [
      "Supports cost savings through volume leverage.",
      "Reduces supplier management overhead and increases procurement efficiency.",
      "Strengthens supplier partnerships by channeling spend more strategically."
    ]
  },
  {
    id: 10,
    title: "Maverick Spend Detection",
    category: "Spend Analytics & Category Management",
    description: "AI identifies transactions that deviate from approved contracts, suppliers, or workflows—indicating non-compliant or “maverick” purchasing behavior.",
    businessValue: [
      "Improves policy enforcement and reduces risk exposure.",
      "Reinforces use of preferred suppliers and negotiated pricing.",
      "Creates a closed-loop feedback mechanism to address root causes of off-contract buying."
    ]
  },
  {
    id: 11,
    title: "Automated Supplier Discovery",
    category: "Sourcing & Contracting",
    description: "Leverages AI to search across internal databases, public sources, third-party platforms, and past RFx responses to identify suppliers that meet defined criteria such as category, location, certifications, and performance. Filters suppliers by capability, diversity credentials, and risk profile.",
    businessValue: [
      "Expands sourcing reach and ensures broader supplier inclusion, including diverse and local vendors.",
      "Reduces manual effort identifying new suppliers.",
      "Improves competitive leverage by increasing the number of qualified bidders."
    ]
  },
  {
    id: 12,
    title: "Smart RFx Generation",
    category: "Sourcing & Contracting",
    description: "Uses templates, historical sourcing data, and AI-based prompts to auto-generate RFIs, RFPs, and RFQs tailored to the product or service category. Suggests evaluation criteria, timelines, and key requirements based on previous events.",
    businessValue: [
      "Saves sourcing teams significant time in event preparation.",
      "Ensures consistent and comprehensive documentation.",
      "Increases the quality of supplier responses by providing clearer, more structured guidance."
    ]
  },
  {
    id: 13,
    title: "Supplier Bid Evaluation",
    category: "Sourcing & Contracting",
    description: "AI models analyze supplier bids based on pricing, delivery, compliance, and weighted scoring criteria. The engine provides ranked recommendations and highlights outliers or anomalies.",
    businessValue: [
      "Reduces bias and increases transparency in supplier selection.",
      "Speeds up evaluation while maintaining rigor.",
      "Ensures alignment between scoring and business priorities."
    ]
  },
  {
    id: 14,
    title: "Contract Clause Extraction",
    category: "Sourcing & Contracting",
    description: "Uses NLP to extract key terms, obligations, expiration dates, and performance clauses from supplier contracts. Classifies clauses by type and identifies deviations from standard templates.",
    businessValue: [
      "Accelerates contract review cycles and improves legal risk oversight.",
      "Enables procurement to assess commonalities and risks across agreements.",
      "Enhances contract searchability and audit readiness."
    ]
  },
  {
    id: 15,
    title: "Negotiation Intelligence Support",
    category: "Sourcing & Contracting",
    description: "Provides real-time recommendations during negotiations using historical deal data, market rates, supplier behavior, and alternative scenarios. Suggests leverage points and preferred outcomes.",
    businessValue: [
      "Empowers procurement teams to negotiate with confidence and data.",
      "Improves consistency in negotiation strategy.",
      "Leads to more favorable commercial outcomes and reduced concessions."
    ]
  },
  {
    id: 16,
    title: "Award Scenario Simulation",
    category: "Sourcing & Contracting",
    description: "Simulates multiple award options based on factors such as total cost of ownership, lead time, supplier risk, and contractual commitments. Optimizes trade-offs across qualitative and quantitative dimensions.",
    businessValue: [
      "Supports data-driven decision-making in complex sourcing events.",
      "Balances cost, quality, and risk more effectively.",
      "Helps communicate rationale to stakeholders."
    ]
  },
  {
    id: 17,
    title: "Auto-Ranking of Supplier Responses",
    category: "Sourcing & Contracting",
    description: "AI models analyze and rank supplier responses based on weighted evaluation criteria and sourcing objectives. Adjusts rankings as priorities shift.",
    businessValue: [
      "Accelerates decision cycles and standardizes bid evaluations.",
      "Ensures scoring reflects true business needs.",
      "Enhances auditability of supplier selection."
    ]
  },
  {
    id: 18,
    title: "Contract Authoring Assistant",
    category: "Sourcing & Contracting",
    description: "Suggests contract clauses based on deal context, category, and negotiation goals. Assembles full contracts using pre-approved clause libraries and past agreements.",
    businessValue: [
      "Reduces drafting effort and legal review time.",
      "Ensures contracts are consistent with risk and compliance policies.",
      "Accelerates time-to-signature."
    ]
  },
  {
    id: 19,
    title: "Sourcing Pipeline Optimization",
    category: "Sourcing & Contracting",
    description: "Analyzes sourcing project backlog and recommends prioritization based on urgency, savings potential, and supplier risk. Highlights resource bottlenecks.",
    businessValue: [
      "Maximizes impact of sourcing team effort.",
      "Ensures alignment with strategic goals and internal demand.",
      "Improves workload distribution across the team."
    ]
  },
  {
    id: 20,
    title: "Supplier Contract Renewal Prediction",
    category: "Sourcing & Contracting",
    description: "Predicts which contracts may need early renegotiation based on performance trends, pricing anomalies, or usage patterns. Flags upcoming renewals with low compliance or poor utilization.",
    businessValue: [
      "Helps avoid automatic renewals of suboptimal contracts.",
      "Prepares teams for strategic re-sourcing.",
      "Drives more intentional supplier relationship management."
    ]
  },
  {
    id: 21,
    title: "Supplier Risk Monitoring",
    category: "Supplier Management",
    description: "Continuously monitors suppliers using internal performance data, third-party risk sources, financial indicators, and external news feeds. Applies AI to detect risk signals such as late payments, credit downgrades, or ESG violations.",
    businessValue: [
      "Enables early identification of supplier disruptions.",
      "Supports proactive risk mitigation strategies like dual sourcing or inventory buffering.",
      "Increases confidence in supplier selection and contract decisions."
    ]
  },
  {
    id: 22,
    title: "Supplier Performance Scoring",
    category: "Supplier Management",
    description: "Aggregates delivery, quality, service levels, responsiveness, and stakeholder feedback to create dynamic supplier scorecards. Scores can be tailored by category or geography.",
    businessValue: [
      "Improves transparency in supplier relationships.",
      "Supports performance-based decisions around contract renewals or exits.",
      "Encourages continuous improvement through measurable KPIs."
    ]
  },
  {
    id: 23,
    title: "Onboarding Document Validation",
    category: "Supplier Management",
    description: "Automatically reviews submitted supplier documents (e.g., tax forms, insurance certificates, codes of conduct) for completeness, format, and expiration status using AI models trained on document types.",
    businessValue: [
      "Accelerates onboarding and reduces errors.",
      "Improves supplier data integrity.",
      "Ensures suppliers meet regulatory and compliance requirements from day one."
    ]
  }
];
