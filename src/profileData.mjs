export const profile = {
  name: "Om Bhartiya",
  headline: "Data & Reporting Analyst",
  heroPrimary: "Data & Reporting Analyst",
  heroStack: "Power BI · Operations Reporting · Microsoft Fabric",
  heroTagline: "From operational complexity to decision-ready data.",
  location: "Poznań, Poland",
  email: "ombhartiya16@gmail.com",
  phoneDisplay: "+48 516 901 712",
  phoneHref: "+48516901712",
  linkedin: "https://www.linkedin.com/in/om-bhartiya-b22279185/",
  github: "https://github.com/OMBHARTIYA?tab=repositories",
  portfolio: "https://ombhartiya.github.io/om-bhartiya-portfolio/",
  cvAsset: "assets/om-bhartiya-reporting-analyst-cv.pdf?v=20261206",
  availability: "Poznań-based · open to relocation and on-site, hybrid or remote opportunities",
  targetRoles: "reporting, data and operations analyst roles in Poland, where better reporting supports better decisions.",
  footerSkills: "Power BI · Operations Reporting · Oracle ERP",
  summary:
    "I have over 4 years in operations reporting and KPI tracking, including over a year building Power BI dashboards and data models. At DEFOR SA I built the company’s first Power BI reporting as its only analyst: 6 project dashboards, 99% data accuracy and reporting about 25% faster. When full refreshes overloaded the backend, I moved the data flow to Microsoft Fabric, built through AI-assisted coding. Before that, I spent 3 years on shift reporting and Oracle ERP checks at Flex Films Europa (UFlex Group). I hold a B.Eng. in Engineering & Industrial Management from Poznań University of Technology. My SQL is at a basic level and I am strengthening it through practice."
};

export const verifiedScope = [
  { value: "Over 4 years", label: "operations and reporting experience" },
  { value: "15", label: "stakeholders using the reports" },
  { value: "About 25%", label: "faster management reporting" },
  { value: "99%", label: "data accuracy in the unified view" }
];

export const coreSkills = [
  "Power BI (DAX, Power Query)",
  "Power BI Service",
  "KPI dashboards",
  "Star schema",
  "Excel & VBA macros",
  "Oracle ERP",
  "Power Automate",
  "Microsoft Fabric",
  "SQL (basic)"
];

export const caseStudies = [
  {
    number: "01",
    title: "Construction Progress BI",
    category: "Power BI · Operational analytics",
    summary:
      "The company had no single view of project progress. I built its first Power BI reporting, bringing progress, issue and 3D building-model data into one decision-ready model.",
    contribution:
      "As the only analyst, I gathered requirements from site and production managers, agreed KPIs with the CEO and department managers, and joined 4 sources (Xano REST API, Autodesk Construction Cloud, Speckle, CSV) into a star-schema model with DAX and Power Query, rolled out as 6 project dashboards.",
    engineering:
      "The 3D building model sits beside project statistics with linked filters. Issues from production, site and warehouse can be filtered by category, department, floor and unit, each with its photo, date, status and who resolved it, and a timeline chart shows how long each unit spent in each stage. A Power Automate button lets users refresh the report. When the Autodesk connector could not refresh online I switched to Speckle, and when full reloads overloaded the shared backend I moved the data flow to Microsoft Fabric (case 03).",
    outcome:
      "Reporting about 25% faster for 15 stakeholders across 10 production stages, with 99% data accuracy checked against the in-house statistics app. Managers used it to spot delayed stages and off-target KPIs.",
    evidenceNote:
      "Professional delivery is described at system level. The linked repository uses independently created demonstration data; production reports, model files and client data remain private.",
    tags: ["Power BI", "DAX", "Power Query", "Star schema", "Power BI Service"],
    visual: "dashboard",
    links: [
      {
        label: "Open case repository",
        href: "https://github.com/OMBHARTIYA/construction-progress-dashboard"
      },
      {
        label: "Review KPI documentation",
        href: "https://github.com/OMBHARTIYA/construction-progress-dashboard/blob/main/docs/kpi-proof-summary.md"
      }
    ]
  },
  {
    number: "02",
    title: "Oracle ERP Reconciliation",
    category: "Manufacturing · Data quality",
    summary:
      "Checking ERP records against what the production lines actually produced, before the numbers reached management.",
    contribution:
      "Before each management report, I checked the batch records in Oracle ERP (batch opening and closing, input and output, inventory) against what the lines actually produced, and filled in and improved the shared Excel MIS file for day and night shifts.",
    engineering:
      "While tracking downtime, efficiency and quality on 2 lines per shift, I looked for gaps between system records and the shop floor and raised what I found, such as material overconsumption.",
    outcome:
      "98% inventory-record accuracy, and I helped raise material yield by 8% after flagging the overconsumption.",
    evidenceNote:
      "This case is supported by documented professional experience. ERP records, production figures and employer documents are not reproduced publicly.",
    tags: ["Oracle ERP", "Excel MIS", "Reconciliation", "Shift reporting", "Root cause analysis"],
    visual: "reconciliation",
    links: [
      { label: "View résumé context", href: profile.cvAsset },
      { label: "Discuss the workflow", href: `mailto:${profile.email}` }
    ]
  },
  {
    number: "03",
    title: "API Ingestion Pipeline",
    category: "Microsoft Fabric · Data pipeline",
    summary:
      "Getting project data into Microsoft Fabric without the full reloads that overloaded a shared backend.",
    contribution:
      "Full reloads pulled all history and crashed other apps on the shared backend, and Power BI incremental refresh needed query folding, which the backend did not support. I designed a Microsoft Fabric flow and built it through AI-assisted coding.",
    engineering:
      "Paginated API loads into a Lakehouse, PySpark notebooks into a Warehouse, watermark loads of 2,000–5,000 new rows a day and email alerts on every run. I also proposed backend indexing and date-range filters, which a colleague added. The linked repository shows the pattern on generated data.",
    outcome:
      "Refresh time down from 5–15 minutes to 1–2 minutes, with no more full reloads.",
    evidenceNote:
      "The linked repository is a public reference using generated data, not a copy of employer code, endpoints or data.",
    tags: ["Microsoft Fabric", "Lakehouse", "PySpark", "Watermark loads", "REST API"],
    visual: "pipeline",
    links: [
      {
        label: "Open pipeline repository",
        href: "https://github.com/OMBHARTIYA/Api-ingestion-pipeline"
      },
      {
        label: "Review synthetic pipeline validation",
        href: "https://github.com/OMBHARTIYA/Api-ingestion-pipeline/blob/main/docs/validation-report.md"
      }
    ]
  }
];

export const additionalWork = [
  {
    title: "stageflow: the report and the 3D model on one screen",
    text:
      "My own concept: what a report tool like Power BI and a design tool like Revit could do together. Pick a stage and its panels light up on the building; click a panel to see its dates; press Play to watch the building go up. I set the idea, the features and the look, and tried it out as it grew; the Rust code was written through AI-assisted coding with Claude Code and is checked by 166 automatic tests. All data is synthetic.",
    tags: ["AI-assisted coding", "Rust", "WebAssembly", "IFC / glTF", "Synthetic data"],
    image: "assets/stageflow-model.jpg",
    imageAlt: "stageflow: a synthetic 3D office building, each panel coloured by how far it is",
    imagePosition: "center",
    links: [
      { label: "View live demo", href: "https://om-stageflow.vercel.app" },
      { label: "Open repository", href: "https://github.com/OMBHARTIYA/stageflow" }
    ]
  },
  {
    title: "Warehouse OS (live full-stack app)",
    text:
      "My own project: a Next.js, TypeScript and Express app built through AI-assisted coding, with JWT login, user roles, stock movements and dashboard statistics. It runs on synthetic data, live on Vercel and Render.",
    tags: ["Next.js", "TypeScript", "Express", "Synthetic data"],
    image: "assets/warehouse-os-stock.jpg",
    imageAlt: "Warehouse OS stock screen with synthetic demonstration data",
    links: [
      { label: "View live application", href: "https://warehouse-os-app.vercel.app/" },
      { label: "Open repository", href: "https://github.com/OMBHARTIYA/Warehouse-Frontend" }
    ]
  },
  {
    title: "3D Model Viewer Work & Public IFC Viewer",
    text:
      "At work I took over an unfinished 3D viewer prototype that ran slowly with large IFC and GLB building models. Working with Codex, I reworked its rendering (instanced meshes, That Open Fragments, Draco/meshopt GLB compression, clipping and level filters) and added the features managers asked for, such as 2D/3D plan sync and status colouring. The linked repository is a separate public IFC viewer made with Codex, not the employer code.",
    tags: ["JavaScript", "Three.js", "That Open Components", "IFC / GLB"],
    links: [
      { label: "Open public IFC viewer", href: "https://github.com/OMBHARTIYA/open-ifc-viewer" },
      {
        label: "Review public verification notes",
        href: "https://github.com/OMBHARTIYA/open-ifc-viewer/blob/main/docs/verification.md"
      }
    ]
  }
];

export const experience = [
  {
    period: "May 2025 – Jul 2026",
    role: "Operations & Reporting Analytics (Junior Programmer)",
    company: "DEFOR SA · Śrem, Poland",
    bullets: [
      "Reporting about 25% faster for 15 stakeholders across 10 production stages: the company had no single view of project progress, so as its only analyst I built its first Power BI reporting, showing the 3D building model beside project statistics with linked filters, in 6 project dashboards.",
      "99% data accuracy, checked against the in-house statistics app: I joined 4 sources (Xano REST API, Autodesk Construction Cloud, Speckle, CSV) into a star-schema model with DAX and Power Query.",
      "Production, site and warehouse issues caught early: I added issues data by category, department, floor and unit (click an issue for its photo, date, status and who resolved it) and a timeline chart of how long each unit spent in each stage.",
      "Refresh time down from 5–15 minutes to 1–2 minutes: full reloads crashed other apps on the shared backend, and incremental refresh needed query folding, which the backend did not support. I designed a Microsoft Fabric flow and built it through AI-assisted coding: paginated API loads into a Lakehouse, PySpark notebooks into a Warehouse, watermark loads of 2,000–5,000 new rows a day and email alerts on every run.",
      "Managers saw delays and off-target KPIs early: I agreed KPIs with the CEO and department managers, refined reports from site and production feedback, and proposed backend indexing and date-range filters, which a colleague added.",
      "Smoother 3D viewing of large IFC and GLB building models: working with Codex, I reworked the slow viewer prototype’s rendering (instanced meshes, That Open Fragments, Draco/meshopt compression, clipping and level filters) and added 2D/3D plan sync and Xano status colouring (JavaScript, Three.js).",
      "Repetitive CAD exports automated for the design team: I fixed and extended Autodesk Inventor iLogic (VB.NET) rules and Excel VBA macros for STEP/BOM exports and batch renaming, drafting them with AI help and testing each until the output was right."
    ]
  },
  {
    period: "2022 – Feb 2026",
    role: "B.Eng. Engineering & Industrial Management (full-time studies)",
    company: "Poznan University of Technology",
    bullets: [
      "Awarded February 2026, approx. 4.5/5.",
      "Thesis (co-authored): used AI tools to build a project management application that brought a company’s project data out of spreadsheets, email and WhatsApp into one place; user satisfaction rose from 3.0 to 4.5 out of 5.",
      "Coursework: Project, Production and Quality Management; Statistics; Warehouse Management; Management Information Systems.",
      "Erasmus Blended Intensive Programme at Babeș-Bolyai University, Romania (2024)."
    ]
  },
  {
    period: "Oct 2019 – Sep 2022",
    role: "Process Control & Reporting Engineer",
    company: "Flex Films Europa (UFlex Group) · Września, Poland",
    bullets: [
      "98% inventory-record accuracy: before each management report, I checked the batch records in Oracle ERP (batch opening and closing, input and output, inventory) against what the lines actually produced.",
      "Helped raise material yield by 8%: while tracking downtime, efficiency and quality on 2 lines per shift, I spotted material overconsumption and raised it so it could be fixed.",
      "Management had a daily picture of the plant: I filled in and improved the shared Excel MIS file for day and night shifts, recording output, material used, downtime and its causes, and batch details.",
      "Same checks on every shift: I ran process controls, fixed line faults and kept SOPs, maintenance checklists and training documents up to date."
    ]
  },
  {
    period: "Aug 2018 – Apr 2019",
    role: "Intern Trainee",
    company: "Honda Cars India Ltd · Greater Noida, India",
    bullets: [
      "Internship in the assembly frame department and HR operations: production documentation, quality checks and shop-floor coordination in automotive manufacturing."
    ]
  }
];

export const capabilityGroups = [
  {
    iconKey: "analytics",
    title: "Power BI & Reporting",
    items: ["DAX and Power Query", "KPI definition with management", "Incremental and scheduled refresh", "Publishing, workspaces and apps in Power BI Service", "Power Automate report refresh button"],
    evidence: "Professional reporting experience; the public repository uses demonstration data"
  },
  {
    iconKey: "modelling",
    title: "Data Modeling & SQL",
    items: ["Star-schema design", "Models joining 4 data sources", "Checking figures against the source", "SQL (basic): SELECT, WHERE, JOIN, GROUP BY"],
    evidence: "Data models and reconciliation from reporting work; SQL is being strengthened through practice"
  },
  {
    iconKey: "pipelines",
    title: "Fabric & API Ingestion",
    items: ["Paginated REST API loads", "Lakehouse, PySpark notebooks and Warehouse", "Watermark loads of 2,000–5,000 new rows a day", "Email alerts on every run"],
    evidence: "Designed by me and built through AI-assisted coding; the public reference uses generated data"
  },
  {
    iconKey: "automation",
    title: "Operations & Automation",
    items: ["Root cause analysis", "Oracle ERP checks", "Shift production reporting", "Inventor iLogic and Excel VBA macros"],
    evidence: "From Flex Films and DEFOR; macros and apps were drafted with AI help and tested before use"
  }
];

export const learning = [
  "SQL for Data Science, UC Davis (Coursera)",
  "Python for Data Science, AI & Development, IBM",
  "Extract, Transform and Load Data in Power BI, Microsoft",
  "Data Analyst with Excel, Microsoft",
  "Project Management, Microsoft",
  "Business Analysis Foundations, LinkedIn Learning",
  "PL-300 and DP-600 prep courses, LinkedIn Learning"
];

export const education = [
  {
    school: "Poznan University of Technology",
    detail: "B.Eng. in Engineering & Industrial Management · approx. 4.5/5",
    period: "2022 – 2026 · Awarded February 2026"
  },
  {
    school: "Babes-Bolyai University",
    detail: "Erasmus Blended Intensive Programme, Romania",
    period: "2024"
  }
];

export const languages = ["English — Fluent (C1)", "Polish — A1, learning"];
