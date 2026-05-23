/* ==========================================
   PORTFOLIO CENTRAL STATE (LOCAL STORAGE SYNC)
   ========================================== */
const defaultPortfolioData = {
  profile: {
    name: "Souvik Dhara",
    title: "Enterprise Data & DevOps Engineer",
    experience: "3+ years",
    bio: "I am a specialized <strong>Data Engineer</strong> with 3+ years of experience bridging the gap between heavy enterprise data loads and scalable Operations. I build metadata-driven batch ETL/ELT pipelines using PySpark and Azure Databricks, orchestrate cloud workflows with Azure Data Factory, and manage robust AWS/Azure containerized infrastructure.",
    email: "souvikdhara6296@gmail.com",
    linkedin: "https://www.linkedin.com/in/souvik-dhara-b2148023b",
    github: "https://github.com/Arya7474",
    avatar: "profile.jpg"
  },
  skills: [
    {
      category: "Azure & Data Engineering",
      icon: "azure",
      items: [
        { name: "Azure Databricks (PySpark)", level: 95 },
        { name: "Azure Data Factory (ADF)", level: 92 },
        { name: "Delta Lake & Unity Catalog", level: 88 },
        { name: "Logic Apps & Azure Key Vault", level: 85 },
        { name: "Azure Synapse SQL DW / Azure SQL", level: 85 },
        { name: "Metadata-Driven batch ETL", level: 95 }
      ]
    },
    {
      category: "AWS & DevOps / DataOps",
      icon: "aws",
      items: [
        { name: "AWS (EC2, S3, IAM, VPC)", level: 85 },
        { name: "Kubernetes (EKS) & Docker", level: 82 },
        { name: "Terraform (Infrastructure as Code)", level: 88 },
        { name: "CI/CD (Jenkins, Azure DevOps)", level: 90 },
        { name: "Cost Automation & Optimization", level: 88 }
      ]
    },
    {
      category: "Observability & Integrations",
      icon: "powerbi",
      items: [
        { name: "Power BI Desktop & Service", level: 85 },
        { name: "Observability (Alerting scripts)", level: 90 },
        { name: "API & Email Ingestion", level: 92 },
        { name: "Databases (MongoDB, MySQL, SQL)", level: 88 },
        { name: "SharePoint & CSV Ingestion", level: 90 }
      ]
    }
  ],
  projects: [
    {
      id: "project-1",
      title: "POS Data Pipeline",
      description: "End-to-end batch processing pipeline for retail point-of-sale data. Engineered in PySpark on Azure Databricks with Delta Lake tables to ensure scalability, schema enforcement, and rapid historical re-runs.",
      tags: ["Azure Databricks", "PySpark", "Delta Lake", "Retail Analytics"],
      iconType: "pos"
    },
    {
      id: "project-2",
      title: "Executive Dashboard",
      description: "Enterprise business intelligence solution using Power BI semantic models and optimized SQL queries to deliver distribution, pricing, and sales performance indicators to corporate leadership.",
      tags: ["Power BI", "Semantic Modeling", "Advanced SQL", "BI Reporting"],
      iconType: "dash"
    },
    {
      id: "project-3",
      title: "API Ingestion Pipeline",
      description: "Metadata-driven API ingestion framework designed to scale onboarding of retailer feeds. Features parameter-driven Azure Data Factory pipelines and robust automated CI/CD deployments.",
      tags: ["Azure Data Factory", "REST API Ingestion", "Azure DevOps", "CI/CD"],
      iconType: "api"
    },
    {
      id: "project-4",
      title: "4Ps Pipeline",
      description: "Analytics-driven pipeline mapping Product, Price, Place, and Promotion metrics. Integrates heterogeneous retail datasets into consolidated Star-schema models to power predictive brand-performance dashboards.",
      tags: ["Data Modeling", "PySpark", "Star Schema", "Brand Performance"],
      iconType: "4ps"
    }
  ],
  journey: [
    {
      id: "milestone-1",
      role: "Data Engineer",
      company: "Sigmoid (Haleon Client)",
      period: "Oct 2023 - Present",
      description: "Engaged in data platform engineering for major consumer healthcare client (Haleon). Developed robust, reusable spark patterns and orchestrated metadata-driven API feeds.",
      points: [
        "Optimized POS Data Pipeline using PySpark and Delta Lake tables.",
        "Built metadata-driven API Ingestion Pipeline with environment-agnostic CI/CD.",
        "Structured 4Ps retail analytics and Power BI reporting from scratch."
      ],
      tags: ["Azure Databricks", "PySpark", "Delta Lake", "CI/CD", "Power BI"]
    },
    {
      id: "milestone-2",
      role: "DataOps / DevOps Engineer",
      company: "Sigmoid (Product Infrastructure)",
      period: "May 2022 - Oct 2023",
      description: "Automated containerized operations and cloud configurations for ad-tech publisher products, managing resources for Mobilefuse, DNB, Kayzen, and OpenX.",
      points: [
        "Achieved 20% reduction in cloud infrastructure costs using cost automation scripts.",
        "Standardized deployments using Jenkins pipelines and Kubernetes Helm charts.",
        "Managed Mobilefuse, DNB, Kayzen, and OpenX platform infrastructure."
      ],
      tags: ["AWS", "Kubernetes", "Docker", "Terraform", "Jenkins", "Helm"]
    }
  ],
  achievements: [
    {
      title: "Certifications",
      icon: "cert",
      items: [
        { name: "Microsoft Certified: Azure Data Engineer Associate (DP-203)", description: "Demonstrated expertise in Azure data platform design and PySpark implementation." },
        { name: "Databricks Certified Associate Developer for Apache Spark", description: "Validated proficiency in Spark SQL, DataFrame API, and cluster configurations." }
      ]
    },
    {
      title: "Awards & Achievements",
      icon: "award",
      items: [
        { name: "Spot Award for Client Delivery excellence", description: "Awarded by Sigmoid for outstanding contributions to the Haleon retail pipeline." },
        { name: "Cost Optimization Champion", description: "Recognized for driving 20% infrastructure cost savings across AWS/Azure tenants." }
      ]
    }
  ]
};

const firebaseConfig = {
  apiKey: "AIzaSyAuG1lELIRYwKXjvMG4rxhWMXOcNxiJNgo",
  authDomain: "souvikportfolio-c48f0.firebaseapp.com",
  projectId: "souvikportfolio-c48f0",
  storageBucket: "souvikportfolio-c48f0.firebasestorage.app",
  messagingSenderId: "523860951943",
  appId: "1:523860951943:web:7926d607d5b32ea1f20922"
};

let db = null;
let auth = null;
let useFirebase = false;

try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    useFirebase = true;
    console.log("Firebase initialized successfully.");
  } else {
    console.warn("Firebase SDK not loaded, using localStorage fallback.");
  }
} catch (e) {
  console.error("Firebase initialization failed, using localStorage fallback:", e);
}

function getPortfolioData() {
  const stored = localStorage.getItem("portfolio_data");
  if (!stored) {
    localStorage.setItem("portfolio_data", JSON.stringify(defaultPortfolioData));
    return defaultPortfolioData;
  }
  try {
    const parsed = JSON.parse(stored);
    // Ensure new fields exist by merging with defaults
    if (!parsed.journey) parsed.journey = defaultPortfolioData.journey;
    if (!parsed.achievements) parsed.achievements = defaultPortfolioData.achievements;
    return parsed;
  } catch (e) {
    console.error("Failed to parse portfolio data, restoring defaults", e);
    return defaultPortfolioData;
  }
}

function savePortfolioData(data) {
  localStorage.setItem("portfolio_data", JSON.stringify(data));
}

/* ==========================================
   SVG ICON RENDER HELPERS
   ========================================== */
function getCategoryIconSvg(type) {
  if (type === "azure") {
    return `<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
      <path fill="#0078D4" d="M22.379 23.343a1.62 1.62 0 0 0 1.536-2.14v.002L17.35 1.76A1.62 1.62 0 0 0 15.816.657H8.184A1.62 1.62 0 0 0 6.65 1.76L.086 21.204a1.62 1.62 0 0 0 1.536 2.139h4.741a1.62 1.62 0 0 0 1.535-1.103l.977-2.892 4.947 3.675c.28.208.618.32.966.32m-3.084-12.531 3.624 10.739a.54.54 0 0 1-.51.713v-.001h-.03a.54.54 0 0 1-.322-.106l-9.287-6.9h4.853m6.313 7.006c.116-.326.13-.694.007-1.058L9.79 1.76a1.722 1.722 0 0 0-.007-.02h6.034a.54.54 0 0 1 .512.366l6.562 19.445a.54.54 0 0 1-.338.684"/>
    </svg>`;
  } else if (type === "aws") {
    return `<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="#FF9900">
      <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"/>
    </svg>`;
  } else if (type === "powerbi") {
    return `<svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="3" y="13" width="5" height="8" rx="1" fill="#F2C811"/>
      <rect x="9.5" y="7" width="5" height="14" rx="1" fill="#F2B211"/>
      <rect x="16" y="2" width="5" height="19" rx="1" fill="#E29211"/>
    </svg>`;
  } else {
    return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="7" height="9" rx="1"/>
      <rect x="14" y="3" width="7" height="5" rx="1"/>
      <rect x="14" y="12" width="7" height="9" rx="1"/>
      <rect x="3" y="16" width="7" height="5" rx="1"/>
    </svg>`;
  }
}

function getProjectIconSvg(type, title) {
  if (type === "pos") {
    return `<svg class="project-svg" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-pos" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" stroke-width="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pos)" />
      <path d="M 50 90 L 140 90" stroke="var(--primary)" stroke-width="2" stroke-dasharray="6 4" class="pulse-line" />
      <path d="M 190 90 L 290 90" stroke="var(--secondary)" stroke-width="2" stroke-dasharray="6 4" class="pulse-line" />
      <circle cx="50" cy="90" r="16" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
      <path d="M 44 90 h 12 M 50 84 v 12" stroke="var(--primary)" stroke-width="2" />
      <text x="50" y="125" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="'JetBrains Mono', monospace">RAW POS</text>
      <rect x="140" y="65" width="50" height="50" rx="8" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" class="glow" />
      <circle cx="165" cy="82" r="4" fill="var(--primary)" />
      <circle cx="155" cy="95" r="4" fill="var(--secondary)" />
      <circle cx="175" cy="95" r="4" fill="var(--secondary)" />
      <line x1="165" y1="82" x2="155" y2="95" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="165" y1="82" x2="175" y2="95" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="155" y1="95" x2="175" y2="95" stroke="var(--text-muted)" stroke-width="1" />
      <text x="165" y="135" text-anchor="middle" fill="var(--primary)" font-size="9" font-family="'JetBrains Mono', monospace" font-weight="bold">SPARK</text>
      <rect x="290" y="55" width="65" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />
      <text x="322.5" y="68" text-anchor="middle" fill="var(--text-muted)" font-size="8" font-family="'JetBrains Mono', monospace">BRONZE</text>
      <rect x="295" y="80" width="65" height="20" rx="4" fill="var(--surface)" stroke="var(--secondary)" stroke-width="1.5" />
      <text x="327.5" y="93" text-anchor="middle" fill="var(--secondary)" font-size="8" font-family="'JetBrains Mono', monospace">SILVER</text>
      <rect x="300" y="105" width="65" height="20" rx="4" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
      <text x="332.5" y="118" text-anchor="middle" fill="var(--primary)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">GOLD</text>
    </svg>`;
  } else if (type === "dash") {
    return `<svg class="project-svg" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-dash" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" stroke-width="0.5" opacity="0.3"/>
        </pattern>
        <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-dash)" />
      <line x1="40" y1="30" x2="40" y2="140" stroke="var(--border)" stroke-width="1.5" />
      <line x1="40" y1="140" x2="240" y2="140" stroke="var(--border)" stroke-width="1.5" />
      <rect x="60" y="80" width="16" height="60" rx="2" fill="var(--border)" stroke="var(--text-muted)" stroke-width="1" opacity="0.7" />
      <rect x="90" y="60" width="16" height="80" rx="2" fill="var(--border)" stroke="var(--text-muted)" stroke-width="1" opacity="0.7" />
      <rect x="120" y="45" width="16" height="95" rx="2" fill="var(--surface)" stroke="var(--secondary)" stroke-width="1.5" />
      <path d="M 40 130 Q 90 90 140 100 T 240 45" stroke="var(--primary)" stroke-width="3" fill="none" class="glow" />
      <path d="M 40 130 Q 90 90 140 100 T 240 45 L 240 140 L 40 140 Z" fill="url(#chart-glow)" />
      <circle cx="240" cy="45" r="4" fill="var(--primary)" />
      <circle cx="320" cy="85" r="35" fill="none" stroke="var(--border)" stroke-width="6" />
      <circle cx="320" cy="85" r="35" fill="none" stroke="var(--primary)" stroke-width="6" stroke-dasharray="220" stroke-dashoffset="35" stroke-linecap="round" class="glow" transform="rotate(-90 320 85)" />
      <text x="320" y="90" text-anchor="middle" fill="var(--text)" font-size="11" font-family="'JetBrains Mono', monospace" font-weight="bold">98.5%</text>
      <text x="320" y="140" text-anchor="middle" fill="var(--text-muted)" font-size="9" font-family="'JetBrains Mono', monospace">SLA TARGET</text>
    </svg>`;
  } else if (type === "api") {
    return `<svg class="project-svg" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-api" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" stroke-width="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-api)" />
      <rect x="40" y="50" width="80" height="30" rx="15" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
      <text x="80" y="69" text-anchor="middle" fill="var(--primary)" font-size="11" font-family="'JetBrains Mono', monospace" font-weight="bold">POST /feed</text>
      <path d="M 120 65 L 240 65" stroke="var(--border)" stroke-width="2" stroke-dasharray="5 5" class="pulse-line" />
      <path d="M 120 65 Q 180 65 180 115 L 240 115" stroke="var(--border)" stroke-width="2" stroke-dasharray="5 5" />
      <rect x="240" y="35" width="120" height="110" rx="8" fill="var(--surface)" stroke="var(--secondary)" stroke-width="2" class="glow" />
      <rect x="240" y="35" width="120" height="20" rx="8" fill="var(--border)" opacity="0.3" />
      <circle cx="255" cy="45" r="3" fill="#ff5f56" />
      <circle cx="265" cy="45" r="3" fill="#ffbd2e" />
      <circle cx="275" cy="45" r="3" fill="#27c93f" />
      <text x="252" y="75" fill="var(--primary)" font-size="8" font-family="'JetBrains Mono', monospace">{</text>
      <text x="262" y="90" fill="var(--text-muted)" font-size="8" font-family="'JetBrains Mono', monospace">"status": 200,</text>
      <text x="262" y="105" fill="var(--success)" font-size="8" font-family="'JetBrains Mono', monospace">"valid": true</text>
      <text x="252" y="120" fill="var(--primary)" font-size="8" font-family="'JetBrains Mono', monospace">}</text>
      <circle cx="180" cy="115" r="14" fill="var(--surface)" stroke="var(--success)" stroke-width="2" />
      <path d="M 174 115 l 4 4 l 6 -7" stroke="var(--success)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <text x="180" y="148" text-anchor="middle" fill="var(--success)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">SECURED (SSL)</text>
    </svg>`;
  } else if (type === "4ps") {
    return `<svg class="project-svg" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-4ps" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" stroke-width="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-4ps)" />
      <rect x="30" y="20" width="60" height="22" rx="4" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.5" />
      <text x="60" y="34" text-anchor="middle" fill="var(--primary)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">PRODUCT</text>
      <path d="M 90 31 L 180 31 Q 200 31 200 55" stroke="var(--primary)" stroke-width="1.5" opacity="0.8" />
      <rect x="30" y="55" width="60" height="22" rx="4" fill="var(--surface)" stroke="var(--secondary)" stroke-width="1.5" />
      <text x="60" y="69" text-anchor="middle" fill="var(--secondary)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">PRICE</text>
      <path d="M 90 66 L 160 66 Q 200 66 200 80" stroke="var(--secondary)" stroke-width="1.5" opacity="0.8" />
      <rect x="30" y="90" width="60" height="22" rx="4" fill="var(--surface)" stroke="var(--secondary)" stroke-width="1.5" />
      <text x="60" y="104" text-anchor="middle" fill="var(--secondary)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">PLACE</text>
      <path d="M 90 101 L 160 101 Q 200 101 200 105" stroke="var(--secondary)" stroke-width="1.5" opacity="0.8" />
      <rect x="30" y="125" width="60" height="22" rx="4" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.5" />
      <text x="60" y="139" text-anchor="middle" fill="var(--primary)" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="bold">PROMOTION</text>
      <path d="M 90 136 L 180 136 Q 200 136 200 130" stroke="var(--primary)" stroke-width="1.5" opacity="0.8" />
      <path d="M 200 90 L 280 90" stroke="var(--text)" stroke-width="2.5" class="pulse-line" />
      <g transform="translate(280, 50)" class="glow">
        <ellipse cx="30" cy="15" rx="30" ry="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
        <path d="M 0 15 v 50 a 30 10 0 0 0 60 0 v -50" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
        <path d="M 0 31 a 30 10 0 0 0 60 0" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="2 2" />
        <path d="M 0 47 a 30 10 0 0 0 60 0" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="2 2" />
        <text x="30" y="45" text-anchor="middle" fill="var(--text)" font-size="9" font-family="'JetBrains Mono', monospace" font-weight="bold">DM_4P</text>
      </g>
    </svg>`;
  } else {
    // Generate beautiful generic SVG with project title
    const shortTitle = title ? title.toUpperCase().substring(0, 8) : "DATA";
    return `<svg class="project-svg" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid-gen" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" stroke-width="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-gen)" />
      
      <!-- Nodes flow -->
      <circle cx="80" cy="90" r="16" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
      <path d="M 96 90 L 160 90" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4 4" class="pulse-line" />
      
      <rect x="160" y="65" width="80" height="50" rx="8" fill="var(--surface)" stroke="var(--secondary)" stroke-width="2" class="glow" />
      <text x="200" y="95" text-anchor="middle" fill="var(--text)" font-size="9" font-family="'JetBrains Mono', monospace" font-weight="bold">${shortTitle}</text>
      
      <path d="M 240 90 L 304 90" stroke="var(--secondary)" stroke-width="2" stroke-dasharray="4 4" class="pulse-line" />
      <circle cx="320" cy="90" r="16" fill="var(--surface)" stroke="var(--success)" stroke-width="2" />
      <path d="M 314 90 h 12 M 320 84 v 12" stroke="var(--success)" stroke-width="2" transform="rotate(45 320 90)" />
      
      <!-- Floating data packets -->
      <circle cx="120" cy="90" r="3" fill="var(--primary)" />
      <circle cx="270" cy="90" r="3" fill="var(--secondary)" />
    </svg>`;
  }
}

/* ==========================================
   DYNAMIC PAGE RENDERING
   ========================================== */
function renderPortfolio(data) {
  // 1. Profile Section
  const avatar = document.getElementById("dynamic-avatar");
  const badge = document.getElementById("dynamic-badge");
  const name = document.getElementById("dynamic-name");
  const subtitle = document.getElementById("dynamic-subtitle");
  const lead = document.getElementById("dynamic-lead");
  
  if (avatar) avatar.src = data.profile.avatar;
  if (badge) badge.innerText = data.profile.title;
  if (name) name.innerText = data.profile.name;
  if (subtitle) subtitle.innerText = data.profile.subtitle;
  if (lead) lead.innerHTML = data.profile.bio;
  
  // Contact info forms & footer
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.action = "https://formsubmit.co/ajax/" + data.profile.email;
  }
  
  const footerLinkedin = document.getElementById("footer-linkedin");
  const footerGithub = document.getElementById("footer-github");
  const footerEmail = document.getElementById("footer-email");
  
  // Format URLs correctly
  let linkedinUrl = data.profile.linkedin;
  if (linkedinUrl && !linkedinUrl.startsWith("http://") && !linkedinUrl.startsWith("https://")) {
    linkedinUrl = "https://" + linkedinUrl;
  }
  let githubUrl = data.profile.github;
  if (githubUrl && !githubUrl.startsWith("http://") && !githubUrl.startsWith("https://")) {
    githubUrl = "https://" + githubUrl;
  }
  
  if (footerLinkedin) footerLinkedin.href = linkedinUrl;
  if (footerGithub) footerGithub.href = githubUrl;
  if (footerEmail) footerEmail.href = "mailto:" + data.profile.email;

  // 2. Skills Grid
  const skillsGrid = document.querySelector(".skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = "";
    data.skills.forEach(category => {
      const categoryCard = document.createElement("div");
      categoryCard.className = "skill-category";
      
      let skillItemsHtml = "";
      category.items.forEach(skill => {
        skillItemsHtml += `<li><span>${skill.name}</span> <div class="bar"><div class="fill" style="width: ${skill.level}%;"></div></div></li>`;
      });
      
      categoryCard.innerHTML = `
        <div class="category-icon">
          ${getCategoryIconSvg(category.icon)}
        </div>
        <h3>${category.category}</h3>
        <ul class="skill-list">
          ${skillItemsHtml}
        </ul>
      `;
      skillsGrid.appendChild(categoryCard);
    });
  }

  // 3. Projects Grid
  const projectsGrid = document.querySelector(".projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = "";
    data.projects.forEach(project => {
      const projectCard = document.createElement("div");
      projectCard.className = "project-card card";
      
      let tagsHtml = "";
      if (project.tags) {
        project.tags.forEach(tag => {
          tagsHtml += `<span class="tag">${tag}</span>`;
        });
      }
      
      projectCard.innerHTML = `
        <div class="project-image-placeholder">
          ${getProjectIconSvg(project.iconType, project.title)}
        </div>
        <div class="project-content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${tagsHtml}
          </div>
        </div>
      `;
      projectsGrid.appendChild(projectCard);
    });
  }

  // 4. Journey Timeline Section
  const timelineContainer = document.getElementById("dynamic-timeline");
  if (timelineContainer && data.journey) {
    timelineContainer.innerHTML = "";
    data.journey.forEach(milestone => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      
      let tagsHtml = "";
      if (milestone.tags) {
        milestone.tags.forEach(tag => {
          tagsHtml += `<span class="tag">${tag}</span>`;
        });
      }

      let pointsHtml = "";
      if (milestone.points && milestone.points.length > 0) {
        pointsHtml += "<ul style='padding-left: 1.2rem; margin-top: 0.5rem; margin-bottom: 1rem; font-size: 0.95rem; display: flex; flex-direction: column; gap: 0.4rem; color: var(--text-muted); list-style-type: disc;'>";
        milestone.points.forEach(pt => {
          pointsHtml += `<li>${pt}</li>`;
        });
        pointsHtml += "</ul>";
      }
      
      item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content card">
          <span class="timeline-date">${milestone.period}</span>
          <h3>${milestone.role}</h3>
          <div class="company">${milestone.company}</div>
          <p>${milestone.description}</p>
          ${pointsHtml}
          <div class="timeline-tags">
            ${tagsHtml}
          </div>
        </div>
      `;
      timelineContainer.appendChild(item);
    });
  }

  // 5. Certifications & Achievements Section
  const certGrid = document.getElementById("dynamic-certifications-grid");
  if (certGrid && data.achievements) {
    certGrid.innerHTML = "";
    data.achievements.forEach(category => {
      const catCard = document.createElement("div");
      catCard.className = "skill-category";
      
      let itemsHtml = "";
      category.items.forEach(item => {
        itemsHtml += `
          <li style="display: flex; flex-direction: column; gap: 0.3rem;">
            <strong style="font-size: 0.95rem; font-weight: 600; color: var(--text);">${item.name}</strong>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0; line-height: 1.4;">${item.description}</p>
          </li>
        `;
      });
      
      let iconSvg = "";
      if (category.icon === "award") {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>`;
      } else if (category.icon === "cert") {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>`;
      } else {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>`;
      }
      
      catCard.innerHTML = `
        <div class="category-icon">
          ${iconSvg}
        </div>
        <h3>${category.title}</h3>
        <ul class="skill-list" style="gap: 1.2rem;">
          ${itemsHtml}
        </ul>
      `;
      certGrid.appendChild(catCard);
    });
  }
}

/* ==========================================
   THEME SWITCHER / TOGGLE
   ========================================== */
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    metaColorScheme.content = newTheme;
    localStorage.setItem("color-scheme", newTheme);
  });
}

/* ==========================================
   BACKGROUND CANVAS (DATA NODES ANIMATION)
   ========================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  
  let particles = [];
  let particleCount = 100;
  
  const mouse = {
    x: null,
    y: null,
    radius: 180
  };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Adjust particle count depending on window width
    if (window.innerWidth < 768) {
      particleCount = 40;
    } else {
      particleCount = 100;
    }
    
    // Re-initialize particles to fit the new size
    initParticles();
  }
  
  window.addEventListener("resize", resizeCanvas);

  // Track mouse coordinates
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 2.2 + 1.2; // dot size
      
      // Natural slow drift velocities
      this.driftX = (Math.random() - 0.5) * 0.4;
      this.driftY = (Math.random() - 0.5) * 0.4;
      
      // Active velocities
      this.vx = this.driftX;
      this.vy = this.driftY;
      
      // Opacity multiplier for particle
      this.opacity = Math.random() * 0.5 + 0.3;
    }
    
    update() {
      // Repulsion force from mouse
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius; // 0 to 1
          const dirX = dx / (distance || 1);
          const dirY = dy / (distance || 1);
          
          // Repel force: push away
          const pushStrength = 3.5;
          this.vx -= dirX * force * pushStrength * 0.08;
          this.vy -= dirY * force * pushStrength * 0.08;
        }
      }
      
      // Apply friction/drag to slow down particle to natural drift speed
      this.vx *= 0.95;
      this.vy *= 0.95;
      this.vx += (this.driftX - this.vx) * 0.04;
      this.vy += (this.driftY - this.vy) * 0.04;

      this.x += this.vx;
      this.y += this.vy;
      
      // Wrap around edges smoothly
      if (this.x < -10) this.x = canvas.width + 10;
      else if (this.x > canvas.width + 10) this.x = -10;
      
      if (this.y < -10) this.y = canvas.height + 10;
      else if (this.y > canvas.height + 10) this.y = -10;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      ctx.fillStyle = isDark 
        ? `rgba(56, 189, 248, ${this.opacity})` 
        : `rgba(26, 115, 232, ${this.opacity * 0.85})`;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  // Draw lines connecting particles that are close
  function drawLines() {
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    const lineColor = isDark ? '56, 189, 248' : '26, 115, 232';
    
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          const opacity = (1 - dist / 120) * 0.15;
          ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
      
      // Optional: Draw line from mouse to particle if close
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius - 20) {
          const opacity = (1 - dist / (mouse.radius - 20)) * 0.15;
          ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }
    }
  }

  // Call resize initially to start
  resizeCanvas();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    drawLines();
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ==========================================
   DEVOPS INTERACTIVE TERMINAL (WITH PASSWORD STATE)
   ========================================== */
function initTerminal() {
  const terminalInput = document.getElementById("terminal-input");
  const terminalBody = document.getElementById("terminal-body");
  
  let terminalState = {
    mode: 'normal', // 'normal' | 'password'
    attempts: 0
  };

  const commands = {
    help: () => `
Available commands:
  <span class="terminal-highlight">about</span>        - Get general profile information.
  <span class="terminal-highlight">skills</span>       - List professional skillset and tools.
  <span class="terminal-highlight">experience</span>   - Fetch professional project milestones.
  <span class="terminal-highlight">achievements</span> - List certifications and awards.
  <span class="terminal-highlight">pipeline</span>     - Display live simulator stats.
  <span class="terminal-highlight">contact</span>      - Show contact links and form details.
  <span class="terminal-highlight">clear</span>        - Clear the screen.
  <span class="terminal-highlight">sudo</span>         - Administrative login prompt.
`,
    about: () => {
      const data = getPortfolioData();
      return `
<strong class="terminal-highlight">Profile: ${data.profile.name}</strong>
----------------------------------------
- Title: ${data.profile.title}
- Experience: ${data.profile.experience}
- Biography: ${data.profile.bio.replace(/<[^>]*>/g, '')}
`;
    },
    skills: () => {
      const data = getPortfolioData();
      let output = `<strong class="terminal-highlight">Technical Capabilities Matrix:</strong>\n----------------------------------------`;
      data.skills.forEach(cat => {
        const skillList = cat.items.map(s => s.name).join(", ");
        output += `\n- <span class="terminal-highlight">${cat.category}:</span> ${skillList}`;
      });
      return output + "\n";
    },
    experience: () => {
      const data = getPortfolioData();
      let output = `<strong class="terminal-highlight">Professional Milestones (Sigmoid Analytics):</strong>\n----------------------------------------`;
      data.journey.forEach(milestone => {
        output += `\n- [${milestone.role} - ${milestone.company}] (${milestone.period})`;
        if (milestone.points && milestone.points.length > 0) {
          milestone.points.forEach(pt => {
            output += `\n  - ${pt}`;
          });
        }
      });
      return output + "\n";
    },
    achievements: () => {
      const data = getPortfolioData();
      let output = `<strong class="terminal-highlight">Certifications & Achievements:</strong>\n----------------------------------------`;
      data.achievements.forEach(cat => {
        output += `\n- <span class="terminal-highlight">${cat.title}:</span>`;
        cat.items.forEach(item => {
          output += `\n  - ${item.name} (${item.description})`;
        });
      });
      return output + "\n";
    },
    pipeline: () => {
      const isRunning = window.pipelineState ? window.pipelineState.running : true;
      const throughput = window.pipelineState ? window.pipelineState.throughput : 500;
      const partitions = window.pipelineState ? window.pipelineState.partitions : 4;
      return `
<strong class="terminal-highlight">Enterprise Batch Pipeline Metrics:</strong>
----------------------------------------
- Pipeline Status: ${isRunning ? '<span style="color:#27c93f;">RUNNING BATCH</span>' : '<span style="color:#ff5f56;">PAUSED</span>'}
- Current Workload Volume: ${throughput}k rows
- Active Databricks Nodes: ${partitions} Workers
- Data Quality Checks: <span style="color:#27c93f;">100% SLA COMPLIANT (UNITY CATALOG)</span>
`;
    },
    contact: () => {
      const data = getPortfolioData();
      return `
<strong class="terminal-highlight">Connect with ${data.profile.name}:</strong>
----------------------------------------
- Email: ${data.profile.email}
- LinkedIn: ${data.profile.linkedin}
- GitHub: ${data.profile.github}
- Portal: Fill out the form in the Contact section!
`;
    },
    clear: () => {
      const inputLine = terminalBody.querySelector(".terminal-input-line");
      const children = Array.from(terminalBody.children);
      children.forEach(child => {
        if (child !== inputLine) {
          child.remove();
        }
      });
      setTimeout(() => {
        terminalInput.focus();
      }, 0);
      return "";
    },
    sudo: (args) => {
      if (args && args.includes("rm")) {
        // Keep the sike easter egg
        setTimeout(() => {
          printResponse("<span style='color:#ff5f56;'>Terminating active Databricks worker pools...</span>");
        }, 300);
        setTimeout(() => {
          printResponse("<span style='color:#ff5f56;'>Purging ADLS staging file systems...</span>");
        }, 900);
        setTimeout(() => {
          printResponse("<span style='color:#ff5f56; font-weight:bold;'>WARNING: DATA LOSS PREVENTED. Access Denied. Sike!</span>");
        }, 1800);
        return "Initiating administrative shutdown sequence...";
      }
      return null; // Will trigger password mode transition instead
    }
  };

  function printResponse(text) {
    if (!text) return;
    const outputDiv = document.createElement("div");
    outputDiv.className = "terminal-output-block";
    outputDiv.innerHTML = text.trim().replace(/\n/g, "<br>");
    
    // Insert before the input line
    const inputLine = terminalBody.querySelector(".terminal-input-line");
    terminalBody.insertBefore(outputDiv, inputLine);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const inputVal = terminalInput.value;
      terminalInput.value = "";
      
      const promptSpan = terminalBody.querySelector(".terminal-input-line .prompt");
      
      if (terminalState.mode === 'password') {
        // Echo masked entry block visually
        const echoLine = document.createElement("div");
        echoLine.innerHTML = `<span class="prompt">Password:</span> <span class="terminal-cmd-echo">********</span>`;
        const inputLine = terminalBody.querySelector(".terminal-input-line");
        terminalBody.insertBefore(echoLine, inputLine);
        
        const pwd = inputVal.trim();
        if (useFirebase && auth) {
          printResponse("Connecting to Firebase Authentication...");
          terminalInput.disabled = true;
          
          auth.signInWithEmailAndPassword('souvikdhara6296@gmail.com', pwd)
            .then(() => {
              terminalInput.disabled = false;
              terminalState.mode = 'normal';
              terminalInput.type = 'text';
              if (promptSpan) promptSpan.textContent = "guest@souvik.dev:~$";
              
              printResponse("<span style='color:#27c93f; font-weight:bold;'>[OK] Firebase Authentication successful. Access granted. Opening Administrative Dashboard...</span>");
              setTimeout(() => {
                openAdminPanel();
              }, 800);
            })
            .catch(error => {
              terminalInput.disabled = false;
              console.error("Firebase auth error:", error);
              terminalState.attempts++;
              
              if (terminalState.attempts >= 3) {
                terminalState.mode = 'normal';
                terminalInput.type = 'text';
                if (promptSpan) promptSpan.textContent = "guest@souvik.dev:~$";
                printResponse("<span class='terminal-error'>sudo: 3 incorrect password attempts; authentication closed.</span>");
                printResponse("<span class='terminal-error'>Permission Denied. User guest is not authorized in this tenant. This incident has been logged.</span>");
              } else {
                printResponse("<span class='terminal-error'>Sorry, try again.</span>");
                if (promptSpan) promptSpan.textContent = "Password: ";
                terminalInput.type = 'password';
                terminalInput.focus();
              }
            });
        } else {
          // Local fallback auth
          if (pwd === "admin") {
            terminalState.mode = 'normal';
            terminalInput.type = 'text';
            if (promptSpan) promptSpan.textContent = "guest@souvik.dev:~$";
            
            printResponse("<span style='color:#27c93f; font-weight:bold;'>[OK] Local authentication successful. Opening Administrative Dashboard...</span>");
            setTimeout(() => {
              openAdminPanel();
            }, 800);
          } else {
            terminalState.attempts++;
            if (terminalState.attempts >= 3) {
              terminalState.mode = 'normal';
              terminalInput.type = 'text';
              if (promptSpan) promptSpan.textContent = "guest@souvik.dev:~$";
              printResponse("<span class='terminal-error'>sudo: 3 incorrect password attempts; authentication closed.</span>");
              printResponse("<span class='terminal-error'>Permission Denied. User guest is not authorized in this tenant. This incident has been logged.</span>");
            } else {
              printResponse("<span class='terminal-error'>Sorry, try again.</span>");
              if (promptSpan) promptSpan.textContent = "Password: ";
              terminalInput.type = 'password';
            }
          }
        }
        terminalBody.scrollTop = terminalBody.scrollHeight;
        return;
      }
      
      const trimmedVal = inputVal.trim();
      if (!trimmedVal) return;
      
      // Echo the command
      const echoLine = document.createElement("div");
      echoLine.innerHTML = `<span class="prompt">guest@souvik.dev:~$</span> <span class="terminal-cmd-echo">${trimmedVal}</span>`;
      const inputLine = terminalBody.querySelector(".terminal-input-line");
      terminalBody.insertBefore(echoLine, inputLine);
      
      const tokens = trimmedVal.split(" ");
      const cmd = tokens[0].toLowerCase();
      const args = tokens.slice(1);
      
      if (cmd === "sudo") {
        const specialResponse = commands.sudo(args);
        if (specialResponse) {
          printResponse(specialResponse);
        } else {
          // Enter password state
          terminalState.mode = 'password';
          terminalState.attempts = 0;
          if (promptSpan) promptSpan.textContent = "Password: ";
          terminalInput.type = 'password';
        }
      } else if (commands[cmd]) {
        const response = commands[cmd](args);
        printResponse(response);
      } else {
        printResponse(`<span class="terminal-error">command not found: ${cmd}. Type 'help' to see list of valid endpoints.</span>`);
      }
      
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  });

  // Keep terminal scrolled to bottom when focused
  terminalBody.addEventListener("click", () => {
    terminalInput.focus();
  });
}

/* ==========================================
   LIVE PIPELINE SIMULATOR
   ========================================== */
function initPipelineSimulator() {
  const toggleBtn = document.getElementById("pipeline-toggle");
  const statusText = document.getElementById("pipeline-status-text");
  const pulseDot = document.querySelector(".pulse-dot");
  
  const throughputSlider = document.getElementById("throughput-slider");
  const throughputVal = document.getElementById("throughput-val");
  
  const nodeCountSlider = document.getElementById("node-count-slider");
  const nodesVal = document.getElementById("nodes-val");

  // Global-ish state accessible by terminal
  window.pipelineState = {
    running: true,
    throughput: 500,
    partitions: 4
  };

  // Node statistic elements
  const statApi = document.getElementById("stat-api");
  const statDb = document.getElementById("stat-db");
  const statKafka = document.getElementById("stat-kafka");
  const statSpark = document.getElementById("stat-spark");
  const statDbt = document.getElementById("stat-dbt");
  const statDw = document.getElementById("stat-dw");

  // Metrics elements
  const metricVolume = document.getElementById("metric-volume");
  const metricLatency = document.getElementById("metric-latency");
  const metricCpu = document.getElementById("metric-cpu");

  // SVG drawing for connection lines
  const svg = document.getElementById("pipeline-svg");
  
  let currentVolume = 1.2;
  let flowInterval = null;

  function updateVisualStats() {
    if (!window.pipelineState.running) {
      if (statApi) statApi.textContent = "0 APIs fetched";
      if (statDb) statDb.textContent = "0 files ingested";
      if (statKafka) statKafka.textContent = "Idle";
      if (statSpark) statSpark.textContent = "Idle";
      if (statDbt) {
        statDbt.textContent = "Idle";
        statDbt.style.color = "var(--text-muted)";
      }
      if (statDw) statDw.textContent = "Gold Cleared";
      if (metricCpu) metricCpu.textContent = "1%";
      if (metricLatency) metricLatency.textContent = "-- min";
      if (pulseDot) pulseDot.classList.add("paused");
      return;
    }
    
    if (pulseDot) pulseDot.classList.remove("paused");
    
    const baseVal = window.pipelineState.throughput;
    
    // Simulate source traffic files count
    const apiFiles = Math.round(baseVal / 120 + (Math.random() * 2 - 1));
    const dbFiles = Math.round(baseVal / 180 + (Math.random() * 2 - 1));
    
    if (statApi) statApi.textContent = `${Math.max(1, apiFiles)} APIs fetched`;
    if (statDb) statDb.textContent = `${Math.max(1, dbFiles)} files ingested`;
    
    // ADF status updates
    const adfStatusList = ["Metadata checked", "Trigger executing", "Pipeline active", "Jobs dispatched"];
    const adfStatus = adfStatusList[Math.floor(Math.random() * adfStatusList.length)];
    if (statKafka) statKafka.textContent = adfStatus;
    
    // Databricks transforms
    if (statSpark) statSpark.textContent = `${baseVal}k rows processed`;
    
    // Unity Catalog QA checks
    const ucChecks = ["Validating SLA", "Schema checked", "Unity logs OK", "Audit clear"];
    const ucCheck = ucChecks[Math.floor(Math.random() * ucChecks.length)];
    if (statDbt) {
      statDbt.textContent = ucCheck;
      statDbt.style.color = "var(--primary)";
    }
    
    // Power BI / Synapse loader
    if (statDw) statDw.textContent = "BI Model Synced";

    // Metrics updates
    currentVolume += (baseVal * 50) / 1e6; // simulated volume increment
    if (metricVolume) metricVolume.textContent = `${currentVolume.toFixed(2)} TB`;
    
    // Latency scales with throughput, scales down with more VM nodes
    const workerEffect = 30 / (window.pipelineState.partitions || 4);
    const simulatedLatency = Math.round((baseVal / 100) * 3.5 + workerEffect + (Math.random() * 2 - 1));
    if (metricLatency) metricLatency.textContent = `${Math.max(5, simulatedLatency)} min`;
    
    // CPU load scales with throughput and cluster nodes
    const simulatedCpu = Math.min(99, Math.round((baseVal / 1000) * 45 + (16 / (window.pipelineState.partitions || 4)) * 10));
    if (metricCpu) metricCpu.textContent = `${simulatedCpu}%`;
  }

  // Toggle pipeline running state
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      window.pipelineState.running = !window.pipelineState.running;
      if (window.pipelineState.running) {
        toggleBtn.textContent = "Pause Batch Run";
        if (statusText) {
          statusText.textContent = "RUNNING";
          statusText.style.color = "var(--success)";
        }
        drawFlowDots();
      } else {
        toggleBtn.textContent = "Resume Batch Run";
        if (statusText) {
          statusText.textContent = "PAUSED";
          statusText.style.color = "#ff5f56";
        }
        clearFlowDots();
      }
      updateVisualStats();
    });
  }

  // Slider actions
  if (throughputSlider) {
    throughputSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      window.pipelineState.throughput = val;
      if (throughputVal) throughputVal.textContent = val;
      updateVisualStats();
    });
  }

  if (nodeCountSlider) {
    nodeCountSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      window.pipelineState.partitions = val;
      if (nodesVal) nodesVal.textContent = val;
      updateVisualStats();
    });
  }

  // Connect node elements on desktop
  function drawConnectionPaths() {
    if (!svg) return;
    svg.innerHTML = "";
    const isMobile = window.innerWidth <= 992;
    if (isMobile) return;

    const connections = [
      { from: "node-api", to: "node-kafka" },
      { from: "node-db", to: "node-kafka" },
      { from: "node-kafka", to: "node-spark" },
      { from: "node-spark", to: "node-dbt" },
      { from: "node-dbt", to: "node-dw" }
    ];

    const svgRect = svg.getBoundingClientRect();

    connections.forEach((conn, index) => {
      const fromEl = document.getElementById(conn.from);
      const toEl = document.getElementById(conn.to);
      if (!fromEl || !toEl) return;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      // Find relative midpoints
      const startX = (fromRect.left + fromRect.width) - svgRect.left;
      const startY = (fromRect.top + fromRect.height / 2) - svgRect.top;

      const endX = toRect.left - svgRect.left;
      const endY = (toRect.top + toRect.height / 2) - svgRect.top;

      // Draw beautiful S-bezier path
      const controlX1 = startX + (endX - startX) * 0.5;
      const controlY1 = startY;
      const controlX2 = startX + (endX - startX) * 0.5;
      const controlY2 = endY;

      const pathData = `M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathData);
      path.setAttribute("class", "pipeline-path active");
      path.setAttribute("id", `path-${index}`);
      svg.appendChild(path);

      // Create flowing pulse dots inside path
      if (window.pipelineState.running) {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("class", "flow-dot");
        
        const animateMotion = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
        animateMotion.setAttribute("dur", `${2 + index * 0.5}s`);
        animateMotion.setAttribute("repeatCount", "indefinite");
        animateMotion.setAttribute("path", pathData);
        
        dot.appendChild(animateMotion);
        svg.appendChild(dot);
      }
    });
  }

  function drawFlowDots() {
    drawConnectionPaths();
  }

  function clearFlowDots() {
    if (!svg) return;
    // Keep paths, remove flow-dots
    const dots = svg.querySelectorAll(".flow-dot");
    dots.forEach(dot => dot.remove());
  }

  // Handle resizing connections
  window.addEventListener("resize", drawConnectionPaths);

  // Initialize intervals
  flowInterval = setInterval(updateVisualStats, 1500);
  
  // Timeout execution to ensure HTML coordinates are fully computed before drawing
  setTimeout(() => {
    drawConnectionPaths();
    updateVisualStats();
  }, 100);
}

/* ==========================================
   FORM HANDLER / VALIDATION
   ========================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Basic validation trigger
    let isValid = true;
    const inputs = form.querySelectorAll("input[required], textarea[required]");
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add("invalid");
      } else {
        input.classList.remove("invalid");
      }
    });

    if (!isValid) {
      if (formStatus) {
        formStatus.textContent = "Please fill out all required fields.";
        formStatus.className = "form-status error";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = "Sending pipeline signal...";
      formStatus.className = "form-status";
    }

    // Build Formsubmit.co payload
    const formData = {
      name: document.getElementById("form-name").value.trim(),
      email: document.getElementById("form-email").value.trim(),
      message: document.getElementById("form-message").value.trim()
    };

    const activeData = getPortfolioData();
    fetch("https://formsubmit.co/ajax/" + activeData.profile.email, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      if (formStatus) {
        if (data.success === "true" || data.success === true) {
          formStatus.textContent = "Data payload successfully ingested! Message dispatched to destination.";
          formStatus.className = "form-status success";
          form.reset();
        } else {
          formStatus.textContent = "Pipeline signal interrupted: " + (data.message || "Unknown error");
          formStatus.className = "form-status error";
        }
      }
    })
    .catch(error => {
      if (formStatus) {
        formStatus.textContent = "Failed to dispatch pipeline signal. Check network logs.";
        formStatus.className = "form-status error";
      }
      console.error("Submission error:", error);
    });
  });
}

/* ==========================================
   SCROLL REVEAL TIMELINE FALLBACK
   ========================================== */
function initScrollReveal() {
  // If CSS View Timelines aren't supported, run IntersectionObserver fallback
  if (!CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
          
          // Trigger skills bar reveal
          if (entry.target.id === "skills") {
            document.querySelectorAll(".fill").forEach(bar => {
              bar.classList.add("reveal-bar");
            });
          }
        }
      });
    }, {
      threshold: 0.15
    });

    // Set initial styles for elements
    document.querySelectorAll(".scroll-reveal").forEach(el => {
      el.style.opacity = 0;
      el.style.transform = "translateY(40px)";
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      observer.observe(el);
    });
  } else {
    // If native CSS scroll animation is active, we still want to reveal the skills bar on enter.
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".fill").forEach(bar => {
            bar.classList.add("reveal-bar");
          });
        }
      });
    }, { threshold: 0.15 });
    
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsObserver.observe(skillsSection);
    }
  }
}

/* ==========================================
   MOBILE NAVIGATION MENU
   ========================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.querySelector("header nav");
  const navLinks = document.querySelectorAll("header nav a");
  const themeToggle = document.getElementById("theme-toggle");

  if (!menuToggle || !nav) return;

  // Toggle active class on menu click
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    nav.classList.toggle("active");
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("active") && !nav.contains(e.target) && e.target !== menuToggle) {
      nav.classList.remove("active");
    }
  });

  // Close menu when any nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });

  // Close menu when theme is toggled
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  }
}

/* ==========================================
   ADMIN PANEL ACTIONS & LOGIC
   ========================================== */
let adminTempData = null;

function openAdminPanel() {
  const adminPanel = document.getElementById("admin-panel");
  if (!adminPanel) return;

  // Load latest state into temporary workspace
  adminTempData = getPortfolioData();

  // Populate basic profile values
  document.getElementById("admin-preview-img").src = adminTempData.profile.avatar;
  document.getElementById("admin-name").value = adminTempData.profile.name;
  document.getElementById("admin-badge").value = adminTempData.profile.title;
  document.getElementById("admin-subtitle").value = adminTempData.profile.subtitle;
  document.getElementById("admin-bio").value = adminTempData.profile.bio.replace(/<br>/g, "\n");
  document.getElementById("admin-email").value = adminTempData.profile.email;
  document.getElementById("admin-linkedin").value = adminTempData.profile.linkedin;
  document.getElementById("admin-github").value = adminTempData.profile.github;
  document.getElementById("admin-experience").value = adminTempData.profile.experience;

  // Render list editors
  renderAdminSkillsList();
  renderAdminProjectsList();
  renderAdminJourneyList();
  renderAdminAchievementsList();

  // Display overlay modal
  adminPanel.style.display = "flex";
}

function closeAdminPanel() {
  const adminPanel = document.getElementById("admin-panel");
  if (adminPanel) adminPanel.style.display = "none";
}

// 1. Sidebar tab switching
function initAdminTabs() {
  const sidebar = document.querySelector(".admin-sidebar");
  if (!sidebar) return;

  sidebar.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".tab-btn");
    if (!tabBtn) return;

    // Remove active state
    sidebar.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".admin-content .tab-content").forEach(content => content.classList.remove("active"));

    // Add active state
    tabBtn.classList.add("active");
    const targetTabId = tabBtn.getAttribute("data-tab");
    const contentPanel = document.getElementById(targetTabId);
    if (contentPanel) contentPanel.classList.add("active");
  });
}

// 2. Avatar Base64 Image Processing
function initAdminAvatarUploader() {
  const trigger = document.getElementById("admin-upload-trigger");
  const fileInput = document.getElementById("admin-avatar-file");
  const preview = document.getElementById("admin-preview-img");

  if (!trigger || !fileInput || !preview) return;

  trigger.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    // Check size limit (1MB)
    if (file.size > 1024 * 1024) {
      alert("Image exceeds 1MB limit. Please compress your picture.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      preview.src = dataUrl;
      adminTempData.profile.avatar = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

// 3. Render Admin Lists (Skills Grid Editor)
function renderAdminSkillsList() {
  const container = document.getElementById("admin-skills-container");
  if (!container) return;
  container.innerHTML = "";

  adminTempData.skills.forEach((categoryObj, catIdx) => {
    const catCard = document.createElement("div");
    catCard.className = "admin-item-card";

    // Build skill items inside category html
    let skillRowsHtml = "";
    categoryObj.items.forEach((skill, skillIdx) => {
      skillRowsHtml += `
        <div class="skill-row" data-skill-idx="${skillIdx}" style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem; align-items: center;">
          <input type="text" class="admin-skill-name-input" value="${skill.name}" placeholder="Skill Name" style="flex-grow: 1;">
          <input type="number" class="admin-skill-level-input" value="${skill.level}" min="0" max="100" placeholder="%" style="width: 70px;">
          <button type="button" class="btn-remove remove-skill-btn" data-cat-idx="${catIdx}" data-skill-idx="${skillIdx}">&times;</button>
        </div>
      `;
    });

    catCard.innerHTML = `
      <div class="admin-item-header">
        <span class="admin-item-title">Category #${catIdx + 1}</span>
        <button type="button" class="btn-remove remove-category-btn" data-cat-idx="${catIdx}">Delete Category</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Category Title</label>
          <input type="text" class="category-title-input" value="${categoryObj.category}" placeholder="Category Name">
        </div>
        <div class="form-group">
          <label>Icon Style</label>
          <select class="category-icon-select">
            <option value="azure" ${categoryObj.icon === "azure" ? "selected" : ""}>Azure Logo</option>
            <option value="aws" ${categoryObj.icon === "aws" ? "selected" : ""}>AWS Logo</option>
            <option value="powerbi" ${categoryObj.icon === "powerbi" ? "selected" : ""}>Power BI Logo</option>
            <option value="default" ${categoryObj.icon === "default" ? "selected" : ""}>Default Generic</option>
          </select>
        </div>
      </div>
      <div class="form-group full">
        <label>Skills Details</label>
        <div class="skill-list-editor">
          ${skillRowsHtml}
        </div>
        <button type="button" class="btn secondary small add-skill-btn" data-cat-idx="${catIdx}" style="margin-top: 0.5rem; align-self: flex-start;">+ Add Skill</button>
      </div>
    `;

    container.appendChild(catCard);
  });

  // Bind skills click listeners
  container.querySelectorAll(".remove-category-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-cat-idx"));
      adminTempData.skills.splice(idx, 1);
      renderAdminSkillsList();
    });
  });

  container.querySelectorAll(".add-skill-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-cat-idx"));
      adminTempData.skills[idx].items.push({ name: "", level: 80 });
      renderAdminSkillsList();
    });
  });

  container.querySelectorAll(".remove-skill-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const catIdx = parseInt(e.target.getAttribute("data-cat-idx"));
      const skillIdx = parseInt(e.target.getAttribute("data-skill-idx"));
      adminTempData.skills[catIdx].items.splice(skillIdx, 1);
      renderAdminSkillsList();
    });
  });
}

// 4. Render Admin Lists (Projects Grid Editor)
function renderAdminProjectsList() {
  const container = document.getElementById("admin-projects-container");
  if (!container) return;
  container.innerHTML = "";

  adminTempData.projects.forEach((proj, idx) => {
    const card = document.createElement("div");
    card.className = "admin-item-card";

    const tagsStr = proj.tags ? proj.tags.join(", ") : "";

    card.innerHTML = `
      <div class="admin-item-header">
        <span class="admin-item-title">Project #${idx + 1}: ${proj.title || 'Untitled'}</span>
        <button type="button" class="btn-remove remove-project-btn" data-proj-idx="${idx}">Remove Project</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Project Title</label>
          <input type="text" class="proj-title-input" value="${proj.title}" placeholder="POS Pipeline">
        </div>
        <div class="form-group">
          <label>Mockup Visual Schema</label>
          <select class="proj-icon-select">
            <option value="pos" ${proj.iconType === "pos" ? "selected" : ""}>POS Flow Scheme</option>
            <option value="dash" ${proj.iconType === "dash" ? "selected" : ""}>Dashboard Graph</option>
            <option value="api" ${proj.iconType === "api" ? "selected" : ""}>API Request Block</option>
            <option value="4ps" ${proj.iconType === "4ps" ? "selected" : ""}>4Ps Funnel flow</option>
            <option value="default" ${proj.iconType === "default" ? "selected" : ""}>Generic Network Node</option>
          </select>
        </div>
        <div class="form-group full">
          <label>Description</label>
          <textarea rows="3" class="proj-desc-input" placeholder="Project details...">${proj.description}</textarea>
        </div>
        <div class="form-group full">
          <label>Tags (Comma separated)</label>
          <input type="text" class="proj-tags-input" value="${tagsStr}" placeholder="Spark, Python, AWS">
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  // Bind projects click listeners
  container.querySelectorAll(".remove-project-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-proj-idx"));
      adminTempData.projects.splice(idx, 1);
      renderAdminProjectsList();
    });
  });
}

// 5. Render Admin Lists (Journey Editor)
function renderAdminJourneyList() {
  const container = document.getElementById("admin-journey-container");
  if (!container) return;
  container.innerHTML = "";

  if (!adminTempData.journey) {
    adminTempData.journey = [];
  }

  adminTempData.journey.forEach((milestone, idx) => {
    const card = document.createElement("div");
    card.className = "admin-item-card";

    const tagsStr = milestone.tags ? milestone.tags.join(", ") : "";

    let pointsHtml = "";
    if (milestone.points) {
      milestone.points.forEach((pt, ptIdx) => {
        pointsHtml += `
          <div class="point-row" data-point-idx="${ptIdx}" style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem; align-items: center;">
            <input type="text" class="admin-point-input" value="${pt}" placeholder="Key contribution detail" style="flex-grow: 1;">
            <button type="button" class="btn-remove remove-point-btn" data-milestone-idx="${idx}" data-point-idx="${ptIdx}">&times;</button>
          </div>
        `;
      });
    }

    card.innerHTML = `
      <div class="admin-item-header">
        <span class="admin-item-title">Milestone #${idx + 1}: ${milestone.role || 'Untitled Role'}</span>
        <button type="button" class="btn-remove remove-journey-btn" data-milestone-idx="${idx}">Remove Milestone</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Role Title</label>
          <input type="text" class="journey-role-input" value="${milestone.role || ''}" placeholder="Data Engineer">
        </div>
        <div class="form-group">
          <label>Company / Project Group</label>
          <input type="text" class="journey-company-input" value="${milestone.company || ''}" placeholder="Sigmoid (Haleon Client)">
        </div>
        <div class="form-group full">
          <label>Date Period</label>
          <input type="text" class="journey-period-input" value="${milestone.period || ''}" placeholder="Oct 2023 - Present">
        </div>
        <div class="form-group full">
          <label>Brief Overview Description</label>
          <textarea rows="2" class="journey-desc-input" placeholder="Role achievements overview...">${milestone.description || ''}</textarea>
        </div>
        <div class="form-group full">
          <label>Key Contributions (Bullet points)</label>
          <div class="points-list-editor">
            ${pointsHtml}
          </div>
          <button type="button" class="btn secondary small add-point-btn" data-milestone-idx="${idx}" style="margin-top: 0.5rem;">+ Add Bullet Point</button>
        </div>
        <div class="form-group full">
          <label>Tags (Comma separated)</label>
          <input type="text" class="journey-tags-input" value="${tagsStr}" placeholder="PySpark, Delta Lake, AWS">
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  // Bind click listeners
  container.querySelectorAll(".remove-journey-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-milestone-idx"));
      adminTempData.journey.splice(idx, 1);
      renderAdminJourneyList();
    });
  });

  container.querySelectorAll(".add-point-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-milestone-idx"));
      if (!adminTempData.journey[idx].points) adminTempData.journey[idx].points = [];
      adminTempData.journey[idx].points.push("");
      renderAdminJourneyList();
    });
  });

  container.querySelectorAll(".remove-point-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const milestoneIdx = parseInt(e.target.getAttribute("data-milestone-idx"));
      const pointIdx = parseInt(e.target.getAttribute("data-point-idx"));
      adminTempData.journey[milestoneIdx].points.splice(pointIdx, 1);
      renderAdminJourneyList();
    });
  });
}

// 6. Render Admin Lists (Achievements & Certifications Editor)
function renderAdminAchievementsList() {
  const container = document.getElementById("admin-achievements-container");
  if (!container) return;
  container.innerHTML = "";

  if (!adminTempData.achievements) {
    adminTempData.achievements = [];
  }

  adminTempData.achievements.forEach((catObj, catIdx) => {
    const catCard = document.createElement("div");
    catCard.className = "admin-item-card";

    let itemRowsHtml = "";
    catObj.items.forEach((item, itemIdx) => {
      itemRowsHtml += `
        <div class="achievement-item-row" data-item-idx="${itemIdx}" style="display: flex; flex-direction: column; gap: 0.5rem; padding: 0.75rem; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 0.75rem; background: rgba(255, 255, 255, 0.01);">
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <input type="text" class="admin-ach-item-name" value="${item.name}" placeholder="Credential Name" style="flex-grow: 1;">
            <button type="button" class="btn-remove remove-ach-item-btn" data-cat-idx="${catIdx}" data-item-idx="${itemIdx}">&times;</button>
          </div>
          <input type="text" class="admin-ach-item-desc" value="${item.description || ''}" placeholder="Short detail / ID / score">
        </div>
      `;
    });

    catCard.innerHTML = `
      <div class="admin-item-header">
        <span class="admin-item-title">Category #${catIdx + 1}</span>
        <button type="button" class="btn-remove remove-ach-cat-btn" data-cat-idx="${catIdx}">Delete Category</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Category Title</label>
          <input type="text" class="ach-cat-title-input" value="${catObj.title}" placeholder="Certifications">
        </div>
        <div class="form-group">
          <label>Icon Style</label>
          <select class="ach-cat-icon-select">
            <option value="cert" ${catObj.icon === "cert" ? "selected" : ""}>Certificate Badge</option>
            <option value="award" ${catObj.icon === "award" ? "selected" : ""}>Trophy Cup</option>
            <option value="default" ${catObj.icon === "default" ? "selected" : ""}>Generic Business</option>
          </select>
        </div>
      </div>
      <div class="form-group full" style="margin-top: 1rem;">
        <label>Category Items</label>
        <div class="ach-item-list-editor">
          ${itemRowsHtml}
        </div>
        <button type="button" class="btn secondary small add-ach-item-btn" data-cat-idx="${catIdx}" style="margin-top: 0.5rem; align-self: flex-start;">+ Add Item</button>
      </div>
    `;

    container.appendChild(catCard);
  });

  // Bind click listeners
  container.querySelectorAll(".remove-ach-cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-cat-idx"));
      adminTempData.achievements.splice(idx, 1);
      renderAdminAchievementsList();
    });
  });

  container.querySelectorAll(".add-ach-item-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-cat-idx"));
      adminTempData.achievements[idx].items.push({ name: "", description: "" });
      renderAdminAchievementsList();
    });
  });

  container.querySelectorAll(".remove-ach-item-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const catIdx = parseInt(e.target.getAttribute("data-cat-idx"));
      const itemIdx = parseInt(e.target.getAttribute("data-item-idx"));
      adminTempData.achievements[catIdx].items.splice(itemIdx, 1);
      renderAdminAchievementsList();
    });
  });
}

// 7. Save form states to temporary workspace prior to persistence
function syncAdminInputsToTemp() {
  if (!adminTempData) return;

  adminTempData.profile.name = document.getElementById("admin-name").value.trim();
  adminTempData.profile.title = document.getElementById("admin-badge").value.trim();
  adminTempData.profile.subtitle = document.getElementById("admin-subtitle").value.trim();
  adminTempData.profile.bio = document.getElementById("admin-bio").value.trim().replace(/\n/g, "<br>");
  adminTempData.profile.email = document.getElementById("admin-email").value.trim();
  adminTempData.profile.linkedin = document.getElementById("admin-linkedin").value.trim();
  adminTempData.profile.github = document.getElementById("admin-github").value.trim();
  adminTempData.profile.experience = document.getElementById("admin-experience").value.trim();

  // Sync Skills
  const skillCards = document.querySelectorAll("#admin-skills-container .admin-item-card");
  skillCards.forEach((card, catIdx) => {
    const titleVal = card.querySelector(".category-title-input").value.trim();
    const iconVal = card.querySelector(".category-icon-select").value;
    
    adminTempData.skills[catIdx].category = titleVal;
    adminTempData.skills[catIdx].icon = iconVal;

    const rows = card.querySelectorAll(".skill-row");
    rows.forEach((row, skillIdx) => {
      const skillName = row.querySelector(".admin-skill-name-input").value.trim();
      const skillLevel = parseInt(row.querySelector(".admin-skill-level-input").value) || 80;
      
      adminTempData.skills[catIdx].items[skillIdx] = { name: skillName, level: skillLevel };
    });
  });

  // Sync Projects
  const projCards = document.querySelectorAll("#admin-projects-container .admin-item-card");
  projCards.forEach((card, idx) => {
    const titleVal = card.querySelector(".proj-title-input").value.trim();
    const typeVal = card.querySelector(".proj-icon-select").value;
    const descVal = card.querySelector(".proj-desc-input").value.trim();
    const tagsVal = card.querySelector(".proj-tags-input").value.trim();

    const tagsArray = tagsVal ? tagsVal.split(",").map(t => t.trim()).filter(t => t) : [];

    adminTempData.projects[idx] = {
      id: `project-${idx + 1}`,
      title: titleVal,
      description: descVal,
      tags: tagsArray,
      iconType: typeVal
    };
  });

  // Sync Journey
  const journeyCards = document.querySelectorAll("#admin-journey-container .admin-item-card");
  journeyCards.forEach((card, idx) => {
    const roleVal = card.querySelector(".journey-role-input").value.trim();
    const companyVal = card.querySelector(".journey-company-input").value.trim();
    const periodVal = card.querySelector(".journey-period-input").value.trim();
    const descVal = card.querySelector(".journey-desc-input").value.trim();
    const tagsVal = card.querySelector(".journey-tags-input").value.trim();
    
    const pointInputs = card.querySelectorAll(".admin-point-input");
    const pointsArray = [];
    pointInputs.forEach(input => {
      if (input.value.trim()) {
        pointsArray.push(input.value.trim());
      }
    });

    const tagsArray = tagsVal ? tagsVal.split(",").map(t => t.trim()).filter(t => t) : [];

    adminTempData.journey[idx] = {
      id: `milestone-${idx + 1}`,
      role: roleVal,
      company: companyVal,
      period: periodVal,
      description: descVal,
      points: pointsArray,
      tags: tagsArray
    };
  });

  // Sync Achievements
  const achievementsCards = document.querySelectorAll("#admin-achievements-container .admin-item-card");
  achievementsCards.forEach((card, catIdx) => {
    const titleVal = card.querySelector(".ach-cat-title-input").value.trim();
    const iconVal = card.querySelector(".ach-cat-icon-select").value;
    
    adminTempData.achievements[catIdx].title = titleVal;
    adminTempData.achievements[catIdx].icon = iconVal;

    const rows = card.querySelectorAll(".achievement-item-row");
    rows.forEach((row, itemIdx) => {
      const itemName = row.querySelector(".admin-ach-item-name").value.trim();
      const itemDesc = row.querySelector(".admin-ach-item-desc").value.trim();
      
      adminTempData.achievements[catIdx].items[itemIdx] = { name: itemName, description: itemDesc };
    });
  });
}

function initAdminControls() {
  initAdminTabs();
  initAdminAvatarUploader();

  // Skills adding
  const addSkillCategoryBtn = document.getElementById("admin-add-skill-category");
  if (addSkillCategoryBtn) {
    addSkillCategoryBtn.addEventListener("click", () => {
      syncAdminInputsToTemp();
      adminTempData.skills.push({
        category: "",
        icon: "default",
        items: []
      });
      renderAdminSkillsList();
    });
  }

  // Projects adding
  const addProjectBtn = document.getElementById("admin-add-project");
  if (addProjectBtn) {
    addProjectBtn.addEventListener("click", () => {
      syncAdminInputsToTemp();
      adminTempData.projects.push({
        id: `project-${adminTempData.projects.length + 1}`,
        title: "",
        description: "",
        tags: [],
        iconType: "default"
      });
      renderAdminProjectsList();
    });
  }

  // Journey adding
  const addJourneyBtn = document.getElementById("admin-add-journey");
  if (addJourneyBtn) {
    addJourneyBtn.addEventListener("click", () => {
      syncAdminInputsToTemp();
      if (!adminTempData.journey) adminTempData.journey = [];
      adminTempData.journey.push({
        id: `milestone-${adminTempData.journey.length + 1}`,
        role: "",
        company: "",
        period: "",
        description: "",
        points: [],
        tags: []
      });
      renderAdminJourneyList();
    });
  }

  // Achievements category adding
  const addAchievementCategoryBtn = document.getElementById("admin-add-achievement-category");
  if (addAchievementCategoryBtn) {
    addAchievementCategoryBtn.addEventListener("click", () => {
      syncAdminInputsToTemp();
      if (!adminTempData.achievements) adminTempData.achievements = [];
      adminTempData.achievements.push({
        title: "",
        icon: "default",
        items: []
      });
      renderAdminAchievementsList();
    });
  }

  // Footer Actions
  const saveBtn = document.getElementById("admin-save-btn");
  const saveAllBtn = document.getElementById("admin-save-all");
  const closeBtn = document.getElementById("admin-close-btn");
  const closeTopBtn = document.getElementById("admin-close-top");
  const resetBtn = document.getElementById("admin-reset-all");

  const saveAction = () => {
    syncAdminInputsToTemp();
    savePortfolioData(adminTempData);
    renderPortfolio(adminTempData);
    
    if (useFirebase && db) {
      const user = auth.currentUser;
      if (user && user.email === 'souvikdhara6296@gmail.com') {
        db.collection("portfolio").doc("data").set(adminTempData)
          .then(() => {
            closeAdminPanel();
            alert("Configuration successfully saved to Cloud Database.");
          })
          .catch(err => {
            console.error("Cloud database write failed:", err);
            alert("Saved locally, but failed to write to Cloud Database: " + err.message);
          });
      } else {
        alert("Session expired or unauthorized. Please re-authenticate via the console 'sudo' command.");
      }
    } else {
      closeAdminPanel();
      alert("Configuration successfully saved to local browser storage.");
    }
  };

  if (saveBtn) saveBtn.addEventListener("click", saveAction);
  if (saveAllBtn) saveAllBtn.addEventListener("click", saveAction);

  if (closeBtn) closeBtn.addEventListener("click", closeAdminPanel);
  if (closeTopBtn) closeTopBtn.addEventListener("click", closeAdminPanel);

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (confirm("WARNING: Proceeding will erase all edits. Do you want to restore defaults?")) {
        localStorage.removeItem("portfolio_data");
        
        if (useFirebase && db && auth.currentUser) {
          db.collection("portfolio").doc("data").set(defaultPortfolioData)
            .then(() => {
              alert("Cloud database and local storage successfully reset to default settings.");
              location.reload();
            })
            .catch(err => {
              alert("Local storage reset, but failed to reset Cloud Database: " + err.message);
              location.reload();
            });
        } else {
          location.reload();
        }
      }
    });
  }
}

function initPortfolioSync() {
  const cachedData = getPortfolioData();
  renderPortfolio(cachedData);
  
  if (useFirebase && db) {
    db.collection("portfolio").doc("data").get()
      .then(doc => {
        if (doc.exists) {
          const cloudData = doc.data();
          console.log("Firestore data successfully fetched.");
          
          if (JSON.stringify(cloudData) !== JSON.stringify(cachedData)) {
            savePortfolioData(cloudData);
            renderPortfolio(cloudData);
            console.log("UI updated with Firestore data.");
          }
        } else {
          console.log("No Firestore document found, writing defaults.");
          db.collection("portfolio").doc("data").set(cachedData)
            .catch(err => console.error("Failed to seed database:", err));
        }
      })
      .catch(err => {
        console.error("Firestore read error (using local cache):", err);
      });
  }
}

/* ==========================================
   PAGE INITIALIZATION
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Sync page default light theme load request
  const savedScheme = localStorage.getItem("color-scheme");
  if (savedScheme) {
    document.documentElement.setAttribute("data-theme", savedScheme);
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) metaColorScheme.content = savedScheme;
  } else {
    // Default system start with light mode
    document.documentElement.setAttribute("data-theme", "light");
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) metaColorScheme.content = "light";
  }

  // Load portfolio state and dynamically render elements
  initPortfolioSync();

  // Initialize page interactions
  initTheme();
  initBackgroundCanvas();
  initMobileMenu();
  initTerminal();
  initPipelineSimulator();
  initContactForm();
  initScrollReveal();

  // Initialize Admin Panel components
  initAdminControls();
});
