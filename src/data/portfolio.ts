export type SectionId =
  | "about"
  | "resume"
  | "projects"
  | "internships"
  | "research"
  | "certifications";

export interface SkillGroup {
  title: string;
  bg: string;
  tags: string[];
}

export interface EducationItem {
  year: string;
  degree: string;
  school: string;
  detail: string;
}

export interface AchievementItem {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  category: "healthcare" | "analytics" | "genai" | "ux" | string;
  image: string;
  link: string;
  linkLabel: string;
  tags: string[];
  title: string;
  desc: string;
  metrics: string[];
}

export interface InternshipItem {
  id: string;
  image: string;
  role: string;
  org: string;
  period: string;
  location: string;
  bullets: string[];
  pills: string[];
}

export interface ResearchItem {
  id: string;
  journal: string;
  date: string;
  title: string;
  abstract: string;
  link: string;
  linkLabel: string;
  domains: string[];
}

export interface ProCertItem {
  issuer: string;
  name: string;
  sub: string;
  detail: string;
  link: string;
}

export interface CertGroup {
  label: string;
  image: string;
  items: {
    name: string;
    link: string;
    badge: string;
  }[];
}

export const PROFILE = {
  name: "Ganapathi Kakarla",
  monogram: "GK",
  title: "Ganapathi Kakarla",
  subtitle: "PGDM in AI & Data Science in Healthcare · Cardiovascular Technology",
  email: "kakarlagana18@gmail.com",
  phone: "+91-6303961797",
  location: "Bangalore, India",
  photo: "/assets/images/profile_portrait_matched.png",
  orcidUrl: "https://orcid.org/0009-0001-9222-6620",
  credlyUrl: "https://credly.com/users/ganapathi-kakarla",
  bio: "Currently pursuing a PGDM in AI & Data Science in Healthcare with a foundation in cardiovascular technology. Looking for relevant roles in Health Informatics, Data, AI, Product Management, Business Development, and related domains.",
  badges: ["9 Live Deployments", "40+ Certifications", "ORCID Researcher"],
};

export const CAREER_HIGHLIGHTS = [
  { number: "4", label: "Peer-Reviewed Publications" },
  { number: "9+", label: "Live Deployed Projects" },
  { number: "40+", label: "Certifications Earned" },
  { number: "15K+", label: "RLHF Annotation Tasks" },
  { number: "1,000+", label: "Echocardiograms Assisted" },
  { number: "180K+", label: "Supply Chain Records Analyzed" },
];

export const SKILLS: SkillGroup[] = [
  {
    "title": "Cardiac Care & Cardiovascular Diagnostics",
    "bg": "/assets/images/unique/skill_cardiac_care.jpg",
    "tags": [
      "ECG",
      "Echocardiography",
      "TMT",
      "Holter Monitoring",
      "Cath Lab",
      "Cardiac ICU (CICU)",
      "Hemodynamic Monitoring"
    ]
  },
  {
    "title": "Healthcare AI & Informatics",
    "bg": "/assets/images/unique/skill_healthcare_ai.jpg",
    "tags": [
      "EMR",
      "EHR",
      "RIS",
      "PACS",
      "DICOM",
      "HL7",
      "FHIR",
      "CDA",
      "ICD-10",
      "SNOMED CT",
      "LOINC",
      "Clinical Analytics",
      "Medical ML",
      "Survival Analysis",
      "Segmentation",
      "Validation"
    ]
  },
  {
    "title": "Programming & Data",
    "bg": "/assets/images/unique/skill_programming.jpg",
    "tags": [
      "Python",
      "R",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "Cassandra",
      "Excel",
      "HTML",
      "CSS"
    ]
  },
  {
    "title": "ML & Deep Learning",
    "bg": "/assets/images/unique/skill_ml_dl.jpg",
    "tags": [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Regression",
      "Classification",
      "Clustering",
      "Time Series",
      "Survival Analysis"
    ]
  },
  {
    "title": "GenAI & Agentic AI",
    "bg": "/assets/images/unique/skill_genai_agentic.jpg",
    "tags": [
      "RAG",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "AutoGen",
      "BeeAI",
      "LlamaIndex",
      "MCP",
      "Vector Databases",
      "Pinecone",
      "Hugging Face",
      "RLHF"
    ]
  },
  {
    "title": "MLOps & Deployment",
    "bg": "/assets/images/unique/skill_mlops.jpg",
    "tags": [
      "Docker",
      "FastAPI",
      "Flask",
      "ONNX",
      "GitHub CI/CD",
      "Prometheus",
      "Grafana",
      "W&B",
      "Streamlit",
      "Gradio",
      "AWS Basics",
      "GCP Basics",
      "Azure Basics"
    ]
  },
  {
    "title": "Visualization & BI",
    "bg": "/assets/images/unique/skill_viz_bi.jpg",
    "tags": [
      "Power BI",
      "Tableau",
      "Plotly",
      "Figma",
      "Canva"
    ]
  },
  {
    "title": "UX & Product Analytics",
    "bg": "/assets/images/unique/skill_ux_product.jpg",
    "tags": [
      "UX Research",
      "Figma",
      "Journey Mapping",
      "A/B Testing",
      "Usability"
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    "year": "2025 – 2027",
    "degree": "",
    "school": "IIHMR University, Bangalore",
    "detail": ""
  },
  {
    "year": "2021 – 2025",
    "degree": "",
    "school": "Dr. NTR University of Health Sciences",
    "detail": ""
  },
  {
    "year": "2016 – 2018",
    "degree": "",
    "school": "Sri Chaitanya Junior Co-Ed College, Vijayawada",
    "detail": ""
  },
  {
    "year": "2016",
    "degree": "",
    "school": "Andhra Pradesh Residential School",
    "detail": ""
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    "icon": "🏛",
    "title": "21st International Conference",
    "subtitle": "Telemedicine Society of India, Bangalore — Nov 2025"
  },
  {
    "icon": "🔬",
    "title": "Digital Health Exemplars Seminar",
    "subtitle": "IIHMR Bangalore, Student Volunteer — Dec 2025"
  },
  {
    "icon": "⚡",
    "title": "Bengaluru Tech Summit 2025",
    "subtitle": "Attended alongside Futuristic Leadership Summit 2025"
  },
  {
    "icon": "🏆",
    "title": "NPTEL Deep Learning — Top 5%",
    "subtitle": "IIT Ropar — Score: 24.16/25 — Jul–Oct 2025"
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    "id": "proj-dfu",
    "category": "healthcare",
    "image": "/assets/images/unique/proj_dfu.jpg",
    "link": "https://image-segmentation-h4pz.onrender.com/",
    "linkLabel": "Live App →",
    "tags": [
      "Healthcare AI",
      "Deep Learning",
      "ONNX"
    ],
    "title": "",
    "desc": "PyTorch ResNet-34 U-Net converted to ONNX Runtime — 90% model size reduction (300MB→30MB), deployed via Flask REST API for CPU inference.",
    "metrics": []
  },
  {
    "id": "proj-burnout",
    "category": "genai",
    "image": "/assets/images/unique/proj_burnout.jpg",
    "link": "https://burnout-frontend-yhs7.onrender.com/",
    "linkLabel": "Live App →",
    "tags": [
      "ML Engineering",
      "FastAPI",
      "Docker"
    ],
    "title": "",
    "desc": "End-to-end Random Forest model with FastAPI backend, Docker containerization, automated GitHub Actions CI/CD pipeline. Production-grade deployment.",
    "metrics": []
  },
  {
    "id": "proj-dtuning",
    "category": "genai",
    "image": "/assets/images/unique/proj_dtuning.jpg",
    "link": "https://research-ai-app.onrender.com/",
    "linkLabel": "Live App →",
    "tags": [
      "GenAI",
      "LangGraph",
      "RAG"
    ],
    "title": "",
    "desc": "Autonomous research agent parsing 8 file formats (PDF, DOCX, XLSX), generating 4–6 dynamic charts per query with zero missing citations via LangGraph + ChromaDB + Tavily.",
    "metrics": []
  },
  {
    "id": "proj-uac",
    "category": "healthcare",
    "image": "/assets/images/unique/proj_uac.jpg",
    "link": "https://8i5vyrreizmflm8xuo3prg.streamlit.app/",
    "linkLabel": "Live App →",
    "tags": [
      "Healthcare",
      "Streamlit",
      "Python"
    ],
    "title": "",
    "desc": "Strategic analysis of UAC care transition bottlenecks from 720 days of data — 30 novel efficiency KPIs engineered, interactive Streamlit dashboard. Projected 30% stay reduction.",
    "metrics": []
  },
  {
    "id": "proj-vap",
    "category": "healthcare",
    "image": "/assets/images/unique/proj_vap.jpg",
    "link": "mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: Chlorhexidine VAP Prevention",
    "linkLabel": "Request Live Link →",
    "tags": [
      "Clinical Research",
      "Survival Analysis",
      "Plotly"
    ],
    "title": "",
    "desc": "Evaluated 0.20% vs 0.12% chlorhexidine efficacy for VAP prevention in 106 ICU patients. Kaplan-Meier curves, hazard ratios for 8 VAP events via Python & lifelines.",
    "metrics": []
  },
  {
    "id": "proj-ecb",
    "category": "analytics",
    "image": "/assets/images/unique/proj_ecb.jpg",
    "link": "https://ecbretentionstrategy-jkrax3dudprjzsdounkqlj.streamlit.app/",
    "linkLabel": "Live App →",
    "tags": [
      "Banking Analytics",
      "Python",
      "Pandas"
    ],
    "title": "",
    "desc": "Predictive retention framework across 10,000 European banking records. 59-feature pipeline, custom Relationship Strength Index (RSI) metric — 30.5% churn risk identified.",
    "metrics": []
  },
  {
    "id": "proj-apl",
    "category": "analytics",
    "image": "/assets/images/unique/proj_apl.jpg",
    "link": "https://apllogistics-j9ddnumcoteq47whr93vrs.streamlit.app/",
    "linkLabel": "Live App →",
    "tags": [
      "Supply Chain",
      "Streamlit",
      "Python"
    ],
    "title": "",
    "desc": "Full-stack dashboard processing 180,519 supply chain records into a 79-column analytical dataset — automated transformation pipeline with Streamlit visualization layer.",
    "metrics": []
  },
  {
    "id": "proj-coffee",
    "category": "analytics",
    "image": "/assets/images/unique/proj_coffee.jpg",
    "link": "https://appuctoptimization-revenuecontributionanalysis-nhqbqraqwc2vsug.streamlit.app/",
    "linkLabel": "Live App →",
    "tags": [
      "Retail Analytics",
      "Pareto Analysis",
      "Python"
    ],
    "title": "",
    "desc": "Pareto classification & efficiency scoring uncovering 79% of revenue driven by 42 top-performing SKUs across multi-store transactional data.",
    "metrics": []
  },
  {
    "id": "proj-stock",
    "category": "genai",
    "image": "/assets/images/unique/proj_stock.jpg",
    "link": "mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: NSE Stock Forecasting",
    "linkLabel": "Request Live Link →",
    "tags": [
      "Time Series",
      "Prophet",
      "Yahoo Finance"
    ],
    "title": "",
    "desc": "End-to-end forecasting web app — 5+ years of live data for 50+ NSE stocks, Facebook Prophet integration, sub-2-second processing latency with live Yahoo Finance API.",
    "metrics": []
  },
  {
    "id": "proj-echolens",
    "category": "ux",
    "image": "/assets/images/unique/proj_echolens.jpg",
    "link": "https://lnkd.in/p/grQSmDPZ",
    "linkLabel": "UX Project ?",
    "tags": [
      "UX Research",
      "Figma",
      "Healthcare AI"
    ],
    "title": "",
    "desc": "Capstone UX research + high-fidelity Figma prototype targeting 50% reduction in echo reporting time. 6-step persona-driven design with ASE-standard AI validation.",
    "metrics": []
  },
  {
    "id": "proj-powerbi",
    "category": "ux",
    "image": "/assets/images/unique/proj_powerbi.jpg",
    "link": "mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: Elective Hip Replacement Dashboard",
    "linkLabel": "Request Live Link →",
    "tags": [
      "Power BI",
      "Healthcare Analytics",
      "BI Dashboard"
    ],
    "title": "",
    "desc": "Power BI dashboard enabling comparative analysis of 27,000 discharges across 151 hospitals — $20.99K avg cost per stay, key influencers of LOS and financial variance visualized.",
    "metrics": []
  }
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    "id": "intern-unified",
    "image": "/assets/images/unique/intern_unified.jpg",
    "role": "Data Science Intern",
    "org": "Unified Mentor  ·  Remote",
    "period": "Jan 2026 – Jun 2026  ·  6 months",
    "location": "",
    "bullets": [],
    "pills": []
  },
  {
    "id": "intern-ethara",
    "image": "/assets/images/unique/intern_ethara.jpg",
    "role": "LLM Post-Training Intern (RLHF)",
    "org": "Ethara.AI  ·  Gurugram, Remote",
    "period": "Feb 2026 – May 2026  ·  4 months",
    "location": "",
    "bullets": [],
    "pills": []
  },
  {
    "id": "intern-kims",
    "image": "/assets/images/unique/intern_kims.jpg",
    "role": "Cardiovascular Technical Intern",
    "org": "KIMS Hospitals  ·  Srikakulam",
    "period": "Apr 2024 – Apr 2025  ·  12 months",
    "location": "",
    "bullets": [],
    "pills": []
  },
  {
    "id": "intern-kims-sunshine",
    "image": "/assets/images/unique/intern_kims_sunshine.jpg",
    "role": "Cardiovascular Technical Trainee",
    "org": "KIMS-Sunshine Hospitals  ·  Hyderabad, India",
    "period": "Oct 2023 · Dec 2023",
    "location": "",
    "bullets": [],
    "pills": []
  }
];

export const RESEARCH_PAPERS: ResearchItem[] = [
  {
    "id": "paper-uac",
    "journal": "RS Publication / Zenodo",
    "date": "February 2026",
    "title": "Quantifying Operational Flow and Placement Bottlenecks in a Multi-Stage Child Welfare Program: Analytical Evidence from 1,084 Days of Daily Census Records",
    "abstract": "Rigorous operational analysis of child welfare program placement bottlenecks using 1,084 days of daily census records — quantifying flow inefficiencies and identifying intervention points to improve discharge rates.",
    "link": "https://doi.org/10.5281/ZENODO.18723845",
    "linkLabel": "DOI: 10.5281/ZENODO.18723845",
    "domains": [
      "Healthcare Operations",
      "Child Welfare",
      "Time Series"
    ]
  },
  {
    "id": "paper-apl",
    "journal": "Indian Journal of Computer Science and Technology",
    "date": "April 2026",
    "title": "Customer, Product, and Profitability Performance Analysis in Supply Chain Operations: An Exploratory Data Analytics Framework for APL Logistics",
    "abstract": "Exploratory data analytics framework processing 180,519 supply chain records into a comprehensive 79-column dataset revealing profitability patterns across customers, products, and geographic segments.",
    "link": "https://doi.org/10.59256/indjcst.20260501056",
    "linkLabel": "DOI: 10.59256/indjcst.20260501056",
    "domains": [
      "Supply Chain",
      "Profitability Analysis",
      "EDA"
    ]
  },
  {
    "id": "paper-coffee",
    "journal": "Journal of Universal Applied Research",
    "date": "April 2026",
    "title": "Product Optimization and Revenue Contribution Analysis: A Data-Driven Framework for the Specialty Coffee Retail Industry — Afficionado Coffee Roasters Multi-Store Product Portfolio Study",
    "abstract": "Applied Pareto classification and efficiency scoring methodology to multi-store transactional data revealing concentration of 79% of revenue in 42 SKUs, providing a replicable retail analytics framework.",
    "link": "https://universalappliedresearch.com/index.php/JUAR/article/view/5",
    "linkLabel": "View Publication",
    "domains": [
      "Retail Analytics",
      "Pareto Analysis",
      "Product Portfolio"
    ]
  },
  {
    "id": "paper-ecb",
    "journal": "Indian Journal of Computer Science and Technology",
    "date": "July 2026",
    "title": "Customer Engagement, Product Utilization, and Retention Analytics in European Banking: A Multi-Dimensional Churn Intelligence Framework",
    "abstract": "Developed a comprehensive churn intelligence framework across 10,000 European banking records. Key innovation: the Relationship Strength Index (RSI) — a custom metric quantifying churn risk up to 30.5% with a 59-feature data pipeline.",
    "link": "https://doi.org/10.59256/indjcst.20260502090",
    "linkLabel": "DOI: 10.59256/indjcst.20260502090",
    "domains": [
      "Banking Analytics",
      "Churn Prediction",
      "Feature Engineering"
    ]
  }
];

export const PRO_CERTS: ProCertItem[] = [
  {
    "issuer": "Google",
    "name": "Advanced Data Analytics",
    "sub": "Professional Certificate",
    "detail": "7 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera 0NOON7UPCO2Z.pdf"
  },
  {
    "issuer": "IBM",
    "name": "AI Engineering",
    "sub": "Professional Certificate",
    "detail": "13 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera JMLKU4VK5VT0.pdf"
  },
  {
    "issuer": "IBM",
    "name": "Generative AI Engineering",
    "sub": "Professional Certificate",
    "detail": "7 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera DYNZ1CYS68UY.pdf"
  },
  {
    "issuer": "IBM",
    "name": "Deep Learning",
    "sub": "Professional Certificate",
    "detail": "5 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera WCZFI3NHBGQ7.pdf"
  },
  {
    "issuer": "Google",
    "name": "Project Management",
    "sub": "Professional Certificate",
    "detail": "7 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera L7R9W4YRTMM1.pdf"
  },
  {
    "issuer": "Johns Hopkins",
    "name": "Health Informatics",
    "sub": "Specialization",
    "detail": "5 courses · Coursera",
    "link": "/Certifications/Professional_certifications/Coursera T9V7VWAYNUSL.pdf"
  }
];

export const CERT_GROUPS: CertGroup[] = [
  {
    "label": "GenAI & LLMs",
    "image": "/assets/images/unique/cert_genai_llms.jpg",
    "items": [
      {
        "name": "Generative AI Advanced Fine-Tuning for LLMs",
        "link": "/Certifications/Coursera 0GHGXYLK3HZL.pdf",
        "badge": ""
      },
      {
        "name": "Gen AI Foundational Models for NLP & Language Understanding",
        "link": "/Certifications/Coursera YFQIH9OSM4II.pdf",
        "badge": ""
      },
      {
        "name": "Generative AI and LLMs: Architecture and Data Preparation",
        "link": "/Certifications/Coursera GOFPR1I1R6ZW.pdf",
        "badge": ""
      },
      {
        "name": "Generative AI Engineering and Fine-Tuning Transformers",
        "link": "/Certifications/Coursera HYFEJLJ8I3XE.pdf",
        "badge": ""
      },
      {
        "name": "Build Multimodal Generative AI Applications",
        "link": "/Certifications/Coursera G4J3SUN7ECES.pdf",
        "badge": ""
      },
      {
        "name": "Develop Generative AI Applications: Get Started",
        "link": "/Certifications/Coursera 76Y1AFNVN7EE.pdf",
        "badge": ""
      }
    ]
  },
  {
    "label": "Agentic AI & RAG",
    "image": "/assets/images/unique/cert_agentic_rag.jpg",
    "items": [
      {
        "name": "Agentic AI with LangChain and LangGraph",
        "link": "/Certifications/Coursera SS5EYLC4P9AW.pdf",
        "badge": ""
      },
      {
        "name": "Advanced RAG with Vector Databases and Retrievers",
        "link": "/Certifications/Coursera JFN4834HGEME.pdf",
        "badge": ""
      },
      {
        "name": "Project: Generative AI Applications with RAG and LangChain",
        "link": "/Certifications/Coursera 60DGSV96BHFF.pdf",
        "badge": ""
      },
      {
        "name": "Fundamentals of AI Agents Using RAG and LangChain",
        "link": "/Certifications/Coursera VSCFEXTYCOYC.pdf",
        "badge": ""
      },
      {
        "name": "Fundamentals of Building AI Agents",
        "link": "/Certifications/Coursera VT73VCCDQP3D.pdf",
        "badge": ""
      },
      {
        "name": "Vector Databases for RAG: An Introduction",
        "link": "/Certifications/Coursera HM4V08LBPVAA.pdf",
        "badge": ""
      }
    ]
  },
  {
    "label": "Deep Learning",
    "image": "/assets/images/unique/cert_deep_learning.jpg",
    "items": [
      {
        "name": "AI Capstone Project with Deep Learning",
        "link": "/Certifications/Coursera LK01HKSJIE5O.pdf",
        "badge": ""
      },
      {
        "name": "Deep Learning with PyTorch",
        "link": "/Certifications/Coursera THHN9I6HOVJ2.pdf",
        "badge": ""
      },
      {
        "name": "Introduction to Neural Networks and PyTorch",
        "link": "/Certifications/Coursera PGCI9PJVGMIM.pdf",
        "badge": ""
      },
      {
        "name": "Introduction to Deep Learning & Neural Networks with Keras",
        "link": "/Certifications/Coursera T9VJNCSNIFCL.pdf",
        "badge": ""
      }
    ]
  },
  {
    "label": "Machine Learning & Data",
    "image": "/assets/images/unique/cert_ml_data.jpg",
    "items": [
      {
        "name": "Machine Learning with Python",
        "link": "/Certifications/Coursera PD3G6I7K8UZC.pdf",
        "badge": ""
      },
      {
        "name": "The Nuts and Bolts of Machine Learning",
        "link": "/Certifications/Coursera TS46CRSCBSS5.pdf",
        "badge": ""
      },
      {
        "name": "The Power of Statistics",
        "link": "/Certifications/Coursera 73HQ6HMV4NCF.pdf",
        "badge": ""
      },
      {
        "name": "Regression Analysis: Simplify Complex Data Relationships",
        "link": "/Certifications/Coursera T793C9M8PBPU.pdf",
        "badge": ""
      },
      {
        "name": "Foundations of Data Science",
        "link": "/Certifications/Coursera PXUSXZG8R6UL.pdf",
        "badge": ""
      },
      {
        "name": "Go Beyond the Numbers: Translate Data into Insights",
        "link": "/Certifications/Coursera KMC71MXXUEW4.pdf",
        "badge": ""
      },
      {
        "name": "Google Advanced Data Analytics Capstone",
        "link": "/Certifications/Coursera TW7CD1YU63MH.pdf",
        "badge": ""
      },
      {
        "name": "Introduction to AI",
        "link": "/Certifications/Coursera IQGZLL0TAA2V.pdf",
        "badge": ""
      },
      {
        "name": "Maximize Productivity With AI Tools",
        "link": "/Certifications/Coursera 87H67GU20TIX.pdf",
        "badge": ""
      },
      {
        "name": "Getting Started with AWS Generative AI for Developers",
        "link": "/Certifications/Coursera Y1KAC8I1TJA5.pdf",
        "badge": ""
      },
      {
        "name": "Accelerate Your Job Search with AI",
        "link": "/Certifications/Coursera TMN1P3XPY3SB.pdf",
        "badge": ""
      }
    ]
  },
  {
    "label": "Other Certifications",
    "image": "/assets/images/unique/cert_other.jpg",
    "items": [
      {
        "name": "Deep Learning — IIT Ropar (NPTEL, Top 5%)",
        "link": "",
        "badge": "Top 5%"
      },
      {
        "name": "ADiRA — AI for Digital Readiness (Google.org)",
        "link": "",
        "badge": "Google.org"
      },
      {
        "name": "Resilience & Stress Management Certificate",
        "link": "",
        "badge": ""
      }
    ]
  }
];
