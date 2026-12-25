import type {
  Certification,
  Education,
  Experience,
  Leadership,
  NavItem,
  Project,
  SkillGroup,
} from '@/types';

/**
 * ─────────────────────────────────────────────────────────────────────
 * SOURCE OF TRUTH — content comes from Akshat's résumé, plus additions he
 * has supplied directly (marked inline where they differ from the PDF).
 *
 * Nothing here may be invented by anyone else. No fabricated metrics, dates,
 * employers, links, or outcomes. If neither the résumé nor Akshat states it,
 * it does not appear on the site.
 * ─────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Akshat Verma',
  title: 'Data Science Undergraduate',
  location: 'Davis, CA',
  phone: '+1 (530) 564-9941',
  /** Unformatted, for the tel: href. */
  phoneRaw: '+15305649941',
  email: 'akshat.verma3005@gmail.com',
  /**
   * `summary`     → <meta> description / Open Graph (full résumé summary)
   * `summaryLead` → hero introduction
   * `about`       → About section paragraphs
   */
  summary:
    'Motivated Data Science undergraduate with a strong foundation in statistical modelling, data analysis, and visualisation. Experienced in leadership and cross-functional communication, with a proven ability to leverage technical skills for impactful results.',
  summaryLead:
    'Motivated Data Science undergraduate with a strong foundation in statistical modelling, data analysis, and visualisation.',
  /** About section copy, supplied by Akshat verbatim. Rendered as paragraphs. */
  about: [
    'I’m a Data Science undergraduate at the University of California, Davis, driven by curiosity and a desire to build technology that solves meaningful, real-world problems. My work spans data analytics, machine learning, and product development, with a particular interest in transforming complex information into intelligent, practical solutions.',
    'From building FinSavoir, a financial intelligence platform covering over 8,000 companies, to developing operational software for a multi-store retail business, I’ve learned that the most impactful technology goes beyond algorithms and accuracy. It requires understanding people, identifying business challenges, and engineering solutions that deliver measurable value.',
    'My experiences across industry internships, technical projects, and leadership roles have shaped me into someone who approaches problems with both analytical depth and an entrepreneurial mindset. I thrive at the intersection of data, technology, and business strategy, where curiosity becomes innovation and insights become impact.',
  ],
  /**
   * Phrases lifted out of `about` with a lighter weight and brighter ink.
   * Each must appear in the copy exactly as written here.
   */
  aboutEmphasis: [
    'FinSavoir',
    'over 8,000 companies',
    'the intersection of data, technology, and business strategy',
  ],
  /** Résumé PDF in /public — replace the file to update the download. */
  resumeUrl: '/Akshat_Verma_Resume.pdf',
  /** Hero metadata strip. */
  metadata: ['AKSHAT VERMA', 'DATA SCIENCE', 'UC DAVIS'],
} as const;

export const navItems: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'leadership', label: 'Leadership', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'skills', label: 'Skills', index: '05' },
  { id: 'certifications', label: 'Certifications', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

export const education: Education = {
  school: 'University of California, Davis',
  degree: 'B.S. in Data Science',
  period: '2023 – 2027',
};

/** Discipline labels animated into place in the About section. */
export const disciplines = [
  'DATA SCIENCE',
  'STATISTICAL MODELLING',
  'DATA ANALYSIS',
  'VISUALIZATION',
];

export const experiences: Experience[] = [
  {
    company: 'Nutzy Foods Private Limited (Nutvique)',
    role: 'Data Software Developer Intern',
    period: '10/2026 – 12/2026',
    points: [],
    // Verbatim bullets from the résumé, grouped as the résumé groups them.
    builds: [
      {
        name: 'Retail Billing & Inventory App',
        stack: 'Apps Script, JavaScript, Sheets, PWA',
        points: [
          'Deployed a GST billing PWA used daily across 3 stores and a warehouse (85+ SKUs), with barcode and UPI QR.',
          'Built a 100+ endpoint backend with 24 role permissions; automated stock transfers and daily reconciliation.',
        ],
      },
      {
        name: 'Staff Rota & Attendance App',
        stack: 'Apps Script, JavaScript, Geolocation API, PWA',
        points: [
          'Built an attendance PWA for 3 stores with GPS-geofenced clock-ins, selfie checks, and device binding.',
          'Automated rota planning, coverage checks, payroll hours, late-grace rules, and travel claims.',
        ],
      },
    ],
  },
  {
    company: 'Biocipher Technologies Private Limited',
    role: 'Data Scientist Intern',
    // Dates as stated on the completion certificate (June 25 – August 31, 2026).
    period: '06/2026 – 08/2026',
    points: [
      'Engineered data extraction, cleaning, and modeling of corporate datasets to identify operational trends and generate actionable business intelligence.',
      'Built automated workflows and contributed visualizations to research reports used in executive decision-making.',
    ],
    certificate: '/certificates/biocipher-internship.jpg',
  },
  {
    company: 'Wealth Clinic',
    // Title as stated on the Wealth Clinic internship certificate.
    role: 'Research and Financial Data Analyst Intern',
    // Dates as stated on Akshat's résumé. Note: the internship certificate
    // linked below states 15 Jan 2023 – 16 June 2023.
    period: '03/2023 – 07/2023',
    // Supplied directly by Akshat (not present in the PDF résumé).
    points: [
      'Developed Python and SQL workflows to query and clean Tally ERP 9 ledgers, transforming raw financial data into structured datasets for analysis.',
      'Designed statistical scripts to detect transaction anomalies and discrepancies across balance sheets, improving auditing accuracy and data integrity.',
    ],
    certificate: '/certificates/wealth-clinic-internship.jpg',
    recommendation: '/certificates/wealth-clinic-lor.jpg',
  },
];

export const leadership: Leadership[] = [
  {
    organization: 'Machine Learning Student Network',
    position: 'Marketing Director',
    period: '12/2024 – 06/2026',
    // Description and skills supplied directly by Akshat.
    points: [
      'Served as Marketing Director for the Machine Learning Student Network, directing end-to-end social media outreach, professional branding, and recruitment campaigns across Instagram, Discord, and LinkedIn.',
      'Designed digital visual assets and structured targeted promo strategy in coordination with cross-functional club teams.',
      'Streamlined multi-channel campaign execution to expand club visibility, drive member acquisition, and elevate organizational presence across professional networks.',
    ],
    skills: [
      'Social Media Strategy & Brand Management (Instagram, Discord, LinkedIn)',
      'Digital Campaign & Recruitment Planning',
      'Visual Asset Design & Content Creation',
      'Cross-Functional Team Leadership',
      'Community Engagement & Outreach',
    ],
  },
  {
    organization: 'Davis Data Science Club',
    position: 'Project Lead',
    period: '01/2026 – 03/2026',
    // Description and skills supplied directly by Akshat.
    points: [
      'Led an end-to-end financial analytics project for the Davis Data Science Club, managing a team through the ingestion, cleaning, and standardization of 15–20 years of multi-statement financial data using the Alpha Vantage API.',
      'Engineered key metrics like gross margins, net margins, and Return on Equity (ROE) across major tech firms by consolidating disparate income statements, balance sheets, and cash flow reports into clean timeline datasets.',
      'Performed exploratory data analysis and applied regression models to uncover profitability drivers, evaluate risk, and synthesize quantitative trends into actionable business insights and visual reports.',
    ],
    skills: [
      'Python (Pandas, NumPy)',
      'REST APIs (Alpha Vantage API)',
      'Data Cleaning & Standardization',
      'Feature Engineering & Financial Ratio Calculation',
      'Exploratory Data Analysis (EDA)',
      'Linear & Logistic Regression',
      'Data Visualisation & Reporting',
      'Technical Project Leadership',
    ],
  },
];

export const projects: Project[] = [
  {
    number: '01',
    title: 'FinSavoir',
    period: '08/2026 – 12/2026',
    demo: 'https://finsavoir.com',
    // Written from Akshat's architecture document and résumé. Every figure
    // below is his own; nothing is estimated or added.
    repo: 'https://github.com/akshatve/FinSavoir',
    points: [
      'FinSavoir is a full-stack financial research platform that turns raw regulatory disclosure into something a person can actually compare. It normalises more than 151,000 facts drawn from over 77,000 SEC filings across more than 8,000 companies, so figures that each company reports in its own format and its own wording become directly comparable from one business to the next.',
      'That normalisation is the hard part of the work. Filings vary in structure, label the same line item differently, restate past periods and change presentation between years, so the pipeline has to resolve all of that into one consistent set of facts before any analysis can be trusted. Every number the platform shows stays traceable back to the filing it came from, which means a figure can be checked at its source rather than taken on faith.',
      'Around that core it integrates the SEC, Massive and Treasury APIs with TradingView charts, bringing statements, live prices and macroeconomic data into a single view. Company financials sit next to market movement and the wider rate and macro backdrop, instead of being spread across separate tools that have to be reconciled by hand.',
      'On top of that data sit the analysis tools: peer benchmarking to measure a company against comparable businesses, scenario analysis to test how outcomes shift when assumptions change, forecasting, valuation and risk tooling. Each of them resolves back to the source filings, so an output can be followed all the way down to the disclosure it rests on.',
      'The frontend is built with Next.js and React, using server-side rendering and static generation for fast page loads and search visibility, with React hooks and the Context API holding user state and recently viewed companies. Dynamic routing builds a full profile for any ticker on request, with separate views for charts, financials, news and summaries, alongside login, register and profile pages and a SwiftUI companion client.',
      'The backend is a Python FastAPI service that handles requests asynchronously, which matters when live market data is being fetched. PostgreSQL stores users, company profiles and financial records through SQLAlchemy, hosted on Supabase, with Pydantic schemas validating data before it reaches the database, Alembic managing migrations, caching layers in front of the stock and news lookups, Docker keeping environments consistent, and Railway running the deployment.',
      'Market and news data is gathered with yfinance, feedparser and BeautifulSoup, then processed with pandas and numpy. OpenAI and Groq models generate the financial summaries and power the chat endpoints, and authentication is handled with hashed passwords and JWT tokens.',
    ],
    skills: [
      'Python',
      'Next.js',
      'React',
      'SwiftUI',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
      'SQLAlchemy',
      'Railway',
      'Docker',
      'SEC Filings Data',
      'TradingView Charts',
      'pandas & numpy',
      'OpenAI / Groq',
      'JWT Authentication',
    ],
    visual: 'architecture',
  },
  {
    number: '02',
    title: 'Credit Card Default Predictor',
    period: '12/2026',
    // GitHub is not routing vermakshat.com/Credit-Card-Default-Predictor/ to
    // the project's own Pages site at the moment; the github.io address
    // serves it directly and redirects here if that routing returns.
    demo: 'https://akshatve.github.io/Credit-Card-Default-Predictor/',
    demoLabel: 'Live Dashboard',
    // Written from Akshat's own README and full report in the repository.
    // Every figure below is his; none are estimated or added.
    repo: 'https://github.com/akshatve/Credit-Card-Default-Predictor',
    points: [
      'Almost half of the people who default on a credit card were not late the month before. This project goes looking for them, asks how much a model can really know about them, and works out when acting on that knowledge is worth the cost. It runs on the UCI Default of Credit Card Clients data — Taiwanese cardholders recorded during the 2005 card debt crisis — with 5,993 customers locked away and scored exactly once: ROC-AUC 0.778 (95% interval 0.762 to 0.792), PR-AUC 0.560, average predicted risk 22.0% against an actual 22.1%.',
      'A headline score flatters a model, because customers who are already late are easy to spot. Restricted to customers who are not late, test AUC drops from 0.778 to 0.680. A specialist model trained only on that group did no better — 0.696 against 0.698 in cross-validation — which points to the data as the limit rather than the algorithm. What does give them away is memory: the typical high-risk customer in that group was late about three months ago and has since caught up, and flagging the riskiest 20% of them catches 37% of the hidden defaults.',
      'How much payment history is worth keeping was measured rather than assumed. Each month up to the fourth adds a small, reliable gain and then the signal stops: one to three months adds 0.014 AUC (0.009 to 0.020), while three to six adds 0.003, an interval that includes zero. Fifteen engineered behaviour features — months since last late, the share of each bill paid, implied new spending — added 0.005 AUC in cross-validation but only 0.002 on the test set, again with zero inside the interval, and are reported as promising rather than proven.',
      'The comparison that mattered most was inputs against algorithms. Treating repayment status as categories and taking logs of the money amounts lifts logistic regression from 0.725 to 0.777 AUC, which closes most of the distance to XGBoost at 0.786. The learning curve is flattening too, so more customers of the same kind would add little; new kinds of data, such as income, would likely add more than a more powerful model would.',
      'A risk score is not a decision, so the project carries the work through to the action. A bank should call when risk × balance × the share of the balance saved exceeds the cost of calling. Under assumed figures of NT$500 a call and 10% of a defaulter\u2019s balance recovered, calling everyone above 50% risk earns less than calling everyone, because a pure risk threshold ignores how much money is at stake. A simple rule using late-or-not and balance earns NT$816 per customer; the model earns NT$843, NT$28 more with a 95% interval of 17 to 38. The costs are assumptions rather than bank data, so the result is published as a grid showing how the answer moves — the model is worth most when calls are expensive.',
      'Two findings run against common practice. Class weighting, the standard reflex for imbalanced data, left AUC unchanged here but pushed the average prediction to 41% when the true rate is 22% — useless for a decision rule that needs honest probabilities — so the final model uses no weights. And the data itself turned out to be irregular: "one month late" appears 3,667 times in September against 34 times across the other five months combined, 991 customers jump from not late to two months late in a single step, and 1,154 are marked late with no bill owed the month before. Two repayment codes absent from the official documentation were decoded from payment behaviour instead.',
      'Fairness was tested rather than asserted. Dropping sex, age, education and marital status costs about 0.0015 AUC, so the final model does without them — but the report is explicit that this does not close the gaps. Reliable payers whose highest education is high school are still wrongly flagged 14% of the time against 8% for graduate school, because columns like credit limit can carry the same information. Alongside that sit the method and the limits: 35 duplicate customers removed so none could appear in both splits, modelling choices made by cross-validation on the 80% that was not locked away, fold-by-fold comparisons with Nadeau-Bengio corrected intervals, and a plain statement that one bank, one country and one month of outcomes cannot say how the model would hold up over time.',
      'The findings are published as a browser demo that runs with no frameworks and no tracking: change a customer and watch their risk move with each input\u2019s exact contribution, play a round of ten real customers against the model, or explore every test customer as a square and decide how many to call. Over 100,000 simulated deals of five defaulters and five others, the model identified 3.6 of the 5 on average — 3.2 when nobody is currently late — against 2.5 for guessing. The predictor on the page is a deliberately smaller model whose trees split once each, so a prediction is a sum of one curve per input and every contribution can be shown exactly; it scores 0.779 in cross-validation against 0.791 for the full model.',
    ],
    skills: [
      'Python',
      'pandas',
      'scikit-learn',
      'XGBoost',
      'SHAP',
      'Feature Engineering',
      'Model Calibration',
      'Cost-Benefit Modelling',
      'Fairness Auditing',
      'Cross-Validation',
      'JavaScript',
    ],
    visual: 'credit',
  },
  {
    number: '03',
    title: 'Fake News Classifier',
    period: '05/2026 – 06/2026',
    // Description and skills supplied directly by Akshat; the explanatory
    // passages expand on his bullets without adding new results.
    repo: 'https://github.com/akshatve/Fake-News-Detector-Project',
    points: [
      'An end-to-end NLP credibility pipeline built on a corpus of roughly 44,000 real-world news articles, designed to judge how trustworthy a piece of writing looks rather than to stamp it true or false.',
      'Two approaches were built and benchmarked against each other. The first is a classical lexical model, TF-IDF weighting feeding a logistic regression, which judges an article by the words it leans on and the terms that make it unusual against the rest of the corpus. The second is a fine-tuned contextual transformer, DistilBERT, which reads a sentence in order and in context, so meaning that depends on word order and surrounding phrasing is available to it. Both reached 99% accuracy on held-out test data.',
      'Running them side by side is the point rather than a formality. When a light, fully interpretable model matches a far heavier one, that is worth knowing: the simple model is cheaper to run, easier to inspect and easier to defend, and the comparison shows how much of the signal is carried by vocabulary alone before any contextual understanding is added.',
      'The output was deliberately designed not to be a verdict. Token attribution highlights the words that pushed a decision, so a reader can see which parts of the text drove the result, and confidence scoring is calibrated so that a stated probability reflects how often the model is actually right at that level. A piece of writing the model is unsure about is shown as uncertain rather than rounded into a confident answer.',
      'That framing is an ethical choice as much as a technical one. Automated credibility judgments carry real weight, and a system that hides its uncertainty behind a binary label invites more trust than it has earned, so this one reports what it does not know.',
    ],
    skills: [
      'Python',
      'TF-IDF + Logistic Regression',
      'DistilBERT (Transformers)',
      'Model Benchmarking',
      'Token Attribution',
      'Confidence Calibration',
    ],
    visual: 'fakenews',
  },
  {
    number: '04',
    title: 'GoodsFlow — Inventory & Shortage Analytics Platform',
    period: '04/2026',
    // Akshat's résumé bullets, with explanatory passages that expand on them
    // without adding figures the résumé does not state.
    points: [
      'A predictive logistics pipeline written in Python that estimates where stock is about to run short, rather than reporting the shortage after it has already cost a sale.',
      'The pipeline is seeded with deliberately awkward data so the edge cases are exercised before production does it first: locations with almost no sales history, sudden one-off spikes, and the sparse, irregular patterns that break naive forecasting. Logistics data is messy in exactly these ways, and a model tuned only on well-behaved history tends to fail precisely where the cost of failing is highest.',
      'A localised shortage scorer rates each location on its own terms instead of against a single network-wide threshold. Demand differs between sites, so what counts as a dangerously low shelf in one place is comfortable cover in another, and scoring locally keeps the warnings meaningful rather than drowning the high-volume sites in alerts.',
      'Running alongside it, a demand trend analyser separates a genuine shift in demand from ordinary week-to-week noise, which is what decides whether a dip deserves a restock or should simply be left alone.',
      'The results are emitted as JSON datasets for downstream dashboards rather than rendered in place, which keeps the analytics layer independent of whatever reads it. The scoring can be rerun, extended or replaced without touching the presentation layer, and any dashboard that can read JSON can consume the output.',
    ],
    skills: ['Python', 'JSON', 'Predictive Analytics', 'Demand Forecasting', 'Edge-Case Seeding'],
    visual: 'flow',
  },
  {
    number: '05',
    title: 'Fake Review Detection Pipeline',
    period: '05/2026 – 06/2026',
    // Résumé bullets verbatim in substance, with the measured results Akshat
    // reports on his résumé. No figures added.
    repo: 'https://github.com/akshatve/fake-review-detection',
    points: [
      'A co-authored detection pipeline that benchmarks seven detectors on a dataset of 40,432 reviews, testing which signals actually separate fabricated reviews from genuine ones.',
      'The strongest model, a fine-tuned RoBERTa transformer, reached 95.8% accuracy with a 0.996 AUC. AUC matters more than accuracy here because it measures how well the model ranks a genuine review above a fake one across every possible threshold, rather than how it performs at one arbitrary cut-off.',
      'The classical side of the pipeline reads reviews in two complementary ways: TF-IDF weighting captures what a review says through the terms it relies on, while 15 stylometric features capture how it is written — sentence construction, punctuation habits, word-length patterns and the other fingerprints of authorship that survive a change of topic. Adding those features lifted TF-IDF logistic regression to 95.2%, statistically tied with RoBERTa under a McNemar test at p = 0.12.',
      'That tie is the most useful result in the project. A difference of 0.6 points sounds like a win for the transformer, but the McNemar test asks whether the two models disagree in a way that could be chance, and at p = 0.12 it cannot be ruled out. A linear model that runs in milliseconds, can be inspected feature by feature and costs almost nothing to serve is holding its own against a fine-tuned transformer.',
      'The difference that does hold up is in what each model costs when it is wrong. Held at 95% recall, RoBERTa falsely flagged 1.4% of genuine reviews, against 20% for Naive Bayes. On a real platform that gap is the whole product: a detector that wrongly flags one honest review in five punishes legitimate customers at a rate no business would accept, however good its headline accuracy looks.',
      'A TextAttack framework measures classifier degradation under adversarial attack, generating deliberately perturbed versions of reviews to expose robustness gaps. Rather than stopping at performance on clean data, it shows how far each detector falls when its inputs are manipulated — surfacing where a model that looks strong under normal conditions can be evaded by someone who knows it is there.',
    ],
    skills: [
      'Python',
      'scikit-learn',
      'PyTorch',
      'Hugging Face (RoBERTa)',
      'TF-IDF',
      'Stylometric Features',
      'TextAttack',
      'McNemar Significance Testing',
      'ROC AUC Evaluation',
    ],
    visual: 'adversarial',
  },
  {
    number: '06',
    title: 'Applied Financial Analytics',
    period: '01/2026 – 03/2026',
    // Interactive dashboard, published as a static page from
    // public/demos/finlens/index.html.
    demo: '/demos/finlens/',
    demoLabel: 'Live Dashboard',
    // Akshat's résumé bullets, expanded with the dashboard description he
    // supplied earlier. No figures added.
    repo: 'https://github.com/akshatve/Applied-Financial-Analytics',
    points: [
      'An interactive Python dashboard that merges 20 years of financial statements for six technology firms — Apple, NVIDIA, Meta, Alphabet, TSMC and Keysight — into one comparable dataset, then runs automated quantitative evaluation and linear predictive modelling across it.',
      'Merging two decades of filings for six companies is the groundwork the analysis depends on. Income statements, balance sheets and cash flow statements have to line up across years and across businesses before any cross-company comparison means anything, and from that combined dataset the platform evaluates revenue streams, net margins, return on assets, return on equity and EBITDA.',
      'Growth is modelled with regression and validated rather than asserted. R² reports how much of the movement the model actually explains, t-tests establish whether the relationships found are strong enough to take seriously or could be noise, and forecasts are published with 90% prediction intervals — a stated range with a stated confidence level, instead of a single number implying precision the data does not support.',
      'Alongside the preloaded company analytics, a flexible data ingestion module lets a user upload their own multi-statement CSV files through an interactive workspace, with parsing, feature extraction and regression running on the uploaded data inside the application. The same analysis can be pointed at any company whose statements the user can supply, rather than being limited to the six built in.',
    ],
    skills: [
      'Python',
      'R',
      'Alpha Vantage API',
      'Linear Regression',
      'Statistical Inference (R², t-tests)',
      'Prediction Intervals',
      'Financial Statement Analysis',
      'CSV Data Ingestion',
      'Data Visualisation',
    ],
    visual: 'finance',
  },
];

/** Titles/issuers from the résumé; `description` written by Akshat. */
export const certifications: Certification[] = [
  {
    title: 'AI Professional Skills',
    detail: 'AI for real-world projects',
    issuer: 'OpenAI',
    badge: '/certificates/openai.png',
    description:
      'I applied OpenAI frameworks to solve complex challenges by building and evaluating scalable, intelligent AI solutions.',
  },
  {
    title: 'Data Analysis',
    detail: 'Excel-based recommendations',
    issuer: 'GRAMMY Awards',
    badge: '/certificates/grammy.png',
    description:
      'I performed quantitative analysis on GRAMMY Awards media datasets using advanced Excel modeling to deliver strategic recommendations.',
  },
  {
    title: 'Data Visualization',
    detail: 'Tableau dashboards',
    issuer: 'Intel',
    badge: '/certificates/intel.png',
    description:
      'I designed interactive Tableau dashboards using Intel corporate datasets to transform multi-variable data into executive-ready visual insights.',
  },
  {
    title: 'Intercultural Skills',
    detail: 'Global team collaboration',
    issuer: 'UNESCO',
    badge: '/certificates/unesco.png',
    description:
      'I developed cross-cultural communication strategies and emotional intelligence frameworks to collaborate effectively across international teams.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: 'Programming & Tools',
    items: ['Python', 'R', 'SQL', 'SQLite', 'Excel', 'Tableau', 'Tally ERP 9', 'Jupyter', 'Git'],
  },
  {
    label: 'ML & NLP',
    items: [
      'scikit-learn',
      'Logistic / Linear Regression',
      'Random Forest',
      'RoBERTa',
      'TF-IDF',
      'TextAttack',
    ],
  },
  {
    label: 'Data & Analytics',
    items: [
      'Statistical Modelling',
      'Data Visualization',
      'Predictive Analytics',
      'GIS Analysis',
    ],
  },
];
