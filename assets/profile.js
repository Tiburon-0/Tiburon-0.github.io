// Single source of truth for the site, the résumé page and the "Ask my résumé" chatbot.
// The chat worker downloads this file and gives it to the model as its only context,
// so anything you change here changes what the bot knows.
window.SITE = {
  // Paste your deployed Cloudflare Worker URL here to switch the chat on (see chat-worker/README.md).
  chatUrl: ""
};

window.PROFILE = {
  name: "Terry Lee Harris III",
  location: "Colorado Springs, CO (open to relocation)",
  clearance: "Secret Clearance",
  links: {
    linkedin: "https://www.linkedin.com/in/terry-h-4521b4168/",
    github: "https://github.com/Tiburon-0",
    email: "terryhrrs@gmail.com"
  },

  education: [
    { school: "University of Denver", degree: "M.S. Applied Data Science & Artificial Intelligence", dates: "Sep 2025 – Mar 2027 (expected)",
      points: ["GPA 4.0",
        "Coursework: Software Programming; Probability & Statistics; Machine Learning; Data Visualization; Machine Learning Operations; Database Organization & Management (Advanced SQL); Deep Learning: Model Design and Application; Large Language Models"] },
    { school: "University of Colorado Colorado Springs", degree: "B.S. Criminal Justice · B.A. Psychology", dates: "Aug 2020 – May 2023",
      points: ["Dual degrees, Summa Cum Laude. GPA 4.0 (Psychology); 3.96 (Criminal Justice)",
        "Senior capstone: empirical analysis of money laundering networks, criminal organization structure, and institutional ethics"] }
  ],

  certs: [
    { name: "Scoping Use Cases in Foundry & AIP", org: "Palantir", date: "Jul 2026", skills: "Project planning, stakeholder engagement" },
    { name: "Foundry & AIP Builder Foundations", org: "Palantir", date: "Jul 2026", skills: "EDA, retrieval-augmented generation, vector databases, data visualization" },
    { name: "Introduction to Model Context Protocol; Building with the Claude API", org: "Anthropic", date: "May 2026", skills: "MCP, RAG, APIs, large language models, prompt engineering" },
    { name: "Open Source Intelligence Analysis", org: "Department of Homeland Security", date: "May 2024", skills: "Geospatial & image analysis, social media analysis, privacy & legal compliance" }
  ],

  experience: [
    { role: "Graduate Researcher", org: "Purdue University", dates: "Summer 2026 – Present",
      points: ["Contributing to the “Safe Cyber Range for DEL 6 Operators” project, a virtualized digital-twin environment where Space Force cyber squadrons rehearse defensive operations against automated adversary workflows without risk to live networks",
        "Researching and designing countermeasures for common satellite and space-system vulnerabilities; evaluating open-source large language models for the range’s on-premises AI capabilities",
        "Authoring operator training documentation and reporting findings to USSF sponsors and senior leadership in an Agile, multi-stakeholder program with Space Delta 6 and academic partners"] },
    { role: "Investigative Analyst / Adjudicator", org: "Department of Homeland Security", dates: "Jun 2023 – Aug 2025",
      points: ["Performed entity resolution and risk classification across four federal data systems, producing determinations on ~100K cases annually within a program processing ~30M records; reconciled conflicting identity data from inconsistent multi-source inputs under strict data-governance controls",
        "Operated against defined throughput and accuracy KPIs; produced auditable, reproducible decision documentation and communicated findings to operational teams and executive stakeholders",
        "Acted as analytics liaison to software engineering; gathered and prioritized requirements from 20 analysts on internal data tooling, turning user needs into shipped feature improvements across nationally deployed database systems"] },
    { role: "Data Science / Intelligence Analyst", org: "4th Judicial District Attorney", dates: "Jun 2022 – May 2023",
      points: ["Built and analyzed a decade-spanning dataset of 180+ case records, standardizing inconsistent source documents into a queryable analytic dataset",
        "Applied geospatial clustering and spatial analysis to surface incident patterns, informing data-driven resource allocation",
        "Supported the county’s first seven-year longitudinal study, parsing and cleaning case data that fed BI dashboards and findings presented to the District Attorney and executive leadership"] },
    { role: "Security Forces Airman / Data Analyst", org: "United States Air Force", dates: "Sep 2016 – Mar 2019",
      points: ["Secured ~$80B in aerospace, missile-warning, and space-operations assets in support of the NORAD/USNORTHCOM mission",
        "Applied structured risk-scoring logic to assess criminal and terrorism signal indicators",
        "Distinguished Graduate (top of a 50-student cohort); Airman of the Quarter (2017); recognized by the NORAD/USNORTHCOM Senior Enlisted Leader and an Air Force Space Command Brigadier General"] }
  ],

  // Projects shown as cards. metric/label is the headline number, taken from each project's own write-up.
  projects: [
    { id: "fraud", track: "ml", kind: "Fraud detection", title: "Bank Account Fraud Signals", metric: "0.894", label: "test ROC-AUC, tuned XGBoost",
      text: "End-to-end pipeline on 1,000,000 synthetic bank account applications at 89:1 class imbalance. Four models compared under 5-fold CV, missingness indicators engineered from sentinel values, and thresholds set from precision-recall curves for analyst review.",
      stack: ["XGBoost", "scikit-learn", "Dash", "Plotly"], url: "https://github.com/Tiburon-0/Bank-Account-Fraud-Signal-Analysis" },
    { id: "interprete", track: "ml", kind: "Neural machine translation", title: "Interprete", metric: "75.6", label: "BLEU, beating pretrained MarianMT’s 73.1 (p < 0.05)",
      text: "Italian→English Transformer trained from scratch in Keras on 403K Tatoeba sentence pairs, with a grouped split that kept test sentences out of training. Found a Keras 3 padding-mask bug that sent 32% of cross-attention to padding.",
      stack: ["Keras", "PyTorch", "Hugging Face", "sacreBLEU", "CUDA"], url: "https://github.com/Tiburon-0/Interprete" },
    { id: "dl", track: "ml", kind: "Deep learning", title: "From One Neuron to YOLO", metric: "29/30", label: "unseen penguin photos given the right species",
      text: "Five notebooks: backpropagation by hand in NumPy, regularization studies on IMDB (0.891 validation accuracy), and a YOLO11n detector fine-tuned for three penguin species.",
      stack: ["TensorFlow", "NumPy", "Ultralytics", "scikit-learn"], url: "https://github.com/Tiburon-0/dl-projects" },
    { id: "sentiment", track: "ml", kind: "MLOps", title: "Sentiment: Model → API → Monitoring", metric: "3", label: "Dockerized stages of one model’s lifecycle",
      text: "A movie-review classifier taken from Streamlit prototype to FastAPI service to a two-container system that logs every prediction and tracks data drift, target drift and live accuracy.",
      stack: ["FastAPI", "Streamlit", "Docker", "scikit-learn"], url: "https://github.com/Tiburon-0/Sentiment-Analysis-Model" },
    { id: "books", track: "ml", kind: "Cloud ML", title: "Content-Based Book Recommender", metric: "2 hosts", label: "three services on EC2, sharing state only through DynamoDB",
      text: "Web app, recommendation API and monitoring dashboard as separate containers across two EC2 instances, so the app and the monitoring never talk to each other directly.",
      stack: ["AWS EC2", "DynamoDB", "Docker", "Streamlit"], url: "https://github.com/Tiburon-0/content-based-book-recommender" },
    { id: "classic", track: "ml", kind: "Supervised learning", title: "Classical ML Pipelines", metric: "3", label: "end-to-end pipelines, each with a tuned champion",
      text: "Diamond prices, Titanic survival and hourly bike-share demand, each taken from EDA through leakage checks, baselines and tuning to a champion (decision tree, SVC, random forest) with permutation importance.",
      stack: ["scikit-learn", "pandas", "seaborn"], url: "https://github.com/Tiburon-0/ml-projects" },
    { id: "diritti", track: "ai", kind: "RAG · LLM app", title: "Diritti", metric: "EN · IT", label: "questions in either language, answers cited to the article",
      text: "Retrieval-augmented assistant over three official Italian rights texts. Article-level chunks with overlap in Chroma, a safety check before retrieval, conversation memory, sources on screen, and a 3-D Plotly map of the embedding space.",
      stack: ["Chroma", "OpenAI embeddings", "Gradio", "Plotly"], url: "https://github.com/Tiburon-0/diritti" },
    { id: "lora", track: "ai", kind: "Parameter-efficient fine-tuning", title: "ELECTRA + LoRA on Banking77", metric: "0.828", label: "test F1 on 77 intents, training under 1% of weights",
      text: "Fine-tuned ELECTRA with LoRA adapters on attention projections to route online-banking support queries into 77 intents. Every run tracked in Weights & Biases, with one-variable ablations on learning rate and rank. With Zach Baca.",
      stack: ["Hugging Face", "PEFT", "W&B", "PyTorch"], url: "https://tiburon-0.github.io/#ai" },
    { id: "copilot", track: "ai", kind: "Capstone, in progress", title: "Tiburón FinCrime Copilot", metric: "Mar 2027", label: "target finish, at graduation",
      text: "My capstone: machine learning for financial crime, built in the open, with a learning log for every session.",
      stack: ["Python", "ML", "LLMs"], url: "https://github.com/Tiburon-0/tiburon-fincrime-copilot" }
  ],

  // How I build models: each step points at the project where I did it.
  ml: [
    { step: "Frame", what: "Turn the question into a target and a cost of being wrong", proof: "Fraud: flag the top 1% for analyst review, so precision at that cut is what matters" },
    { step: "Explore", what: "Find leakage, imbalance and broken values before modeling", proof: "Bike share: leakage analysis; fraud: 89:1 imbalance, sentinel-coded missing values" },
    { step: "Engineer", what: "Keep the signal that cleaning would throw away", proof: "Fraud: missingness indicators built before imputation" },
    { step: "Validate", what: "Split so the test set stays honest", proof: "Interprete: grouped split kept 5,904 test pairs out of training; fraud: 5-fold CV, 0.8957 CV vs 0.8938 test" },
    { step: "Tune", what: "Search, compare and pick a champion on held-out data", proof: "GridSearchCV across four model families; tuned SVC, random forest and XGBoost champions" },
    { step: "Ship", what: "Serve it, then watch it in production", proof: "FastAPI + Docker serving, EC2 + DynamoDB, drift and live-accuracy monitoring" }
  ],

  // Where I'm growing: LLM work, each entry a real project or credential.
  llm: [
    { verb: "Retrieve", what: "Built Diritti, a bilingual RAG app: structure-based chunking, Chroma vector search, answers restricted to retrieved context, and a safety gate before retrieval." },
    { verb: "Adapt", what: "Fine-tuned ELECTRA with LoRA on Banking77: 0.828 test F1 across 77 intents while training 0.99% of the model’s parameters." },
    { verb: "Compare", what: "Benchmarked a 3.4B small language model against statistical text classifiers, weighing accuracy against inference cost on a T4 GPU." },
    { verb: "Audit", what: "Measured where an LLM-driven data-cleaning pass missed problems that a programmatic audit caught, row by row, on a messy health dataset." },
    { verb: "Evaluate", what: "Evaluating open-source LLMs for on-premises AI on a Space Force cyber range, where nothing can leave the network." },
    { verb: "Ship", what: "Certified by Anthropic in the Claude API and Model Context Protocol, and by Palantir in Foundry & AIP. This site’s chatbot runs on the profile you’re reading." }
  ],

  skills: {
    "Languages & frameworks": "SQL, R, Python, JSON, object-oriented programming, NetworkX, NumPy, pandas, scikit-learn, Matplotlib, Seaborn, XGBoost, TensorFlow, Keras, Hugging Face Transformers, Dash, Streamlit, FastAPI, Palantir AIP Foundry. Currently developing: AWS (EC2, Lambda, S3), PyTorch, JAX",
    "ML & AI": "Natural language processing, neural machine translation, Transformers & attention, sentiment analysis, spectral analysis, predictive analytics, network theory, time series, classification, cross-validation, hyperparameter tuning, graph theory, eigenvalue analysis, imbalanced data, demand forecasting, feature engineering, model containerization, CI/CD, data governance, large language models, retrieval-augmented generation, prompt engineering, generative AI",
    "Research & analytics": "Multi-source data fusion, database management (MySQL & MongoDB), identity verification, fraud detection, fraud analytics, statistical modeling, executive reporting, stakeholder communication, Agile methodology",
    "Tools": "VS Code, Jupyter, Git, Linux (WSL), Docker, MySQL Workbench, Esri ArcGIS, Analyst’s Notebook"
  }
};
