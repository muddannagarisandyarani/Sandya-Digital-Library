export const CAREER_ROLES_PART_1 = [
  {
    slug: 'software-development-engineer',
    title: 'Software Development Engineer (SDE)',
    category: 'Software Engineering',
    shortSummary: 'Designs, builds, tests, and scales reliable software systems using algorithms, clean architecture, and production engineering.',
    overview:
      'A Software Development Engineer (SDE) solves complex technical problems by turning product requirements into maintainable, high-performance software. For a B.Tech CSE (Data Science) student, SDE is one of the highest-impact campus placement tracks because it builds the core engineering foundation behind web platforms, AI services, and distributed systems.',
    jobDescription:
      'SDEs write production code, design modular APIs and services, review peer code, debug distributed issues, and collaborate with product managers, designers, and QA engineers to ship reliable software releases.',
    responsibilities: [
      'Design and implement scalable algorithms, backend services, or user-facing modules.',
      'Write clean, testable, well-documented code with unit and integration tests.',
      'Participate in system architecture reviews, code reviews, and sprint planning.',
      'Optimize latency, memory usage, and database query performance in production.',
      'Investigate production bugs, analyze logs, and deploy resilient fixes.',
    ],
    technicalSkills: [
      {
        name: 'Data Structures & Algorithms (DSA)',
        why: 'Determines how fast and memory-efficient your code runs as user data scales from hundreds to millions of records.',
        whereUsed: 'Core coding interviews, search/ranking engines, caching layers, and real-time recommendation pipelines.',
      },
      {
        name: 'Object-Oriented & Functional Programming (Java / C++ / Python / JS)',
        why: 'Keeps large multi-developer codebases modular, extensible, and safe to refactor without breaking existing features.',
        whereUsed: 'Enterprise microservices, SDKs, backend APIs, and cross-team application platforms.',
      },
      {
        name: 'Database Design & SQL / NoSQL',
        why: 'Most applications bottleneck at data reads/writes; understanding indexing and transactions prevents slow queries and corrupt state.',
        whereUsed: 'User authentication, financial ledgers, e-commerce catalogs, and analytics storage.',
      },
    ],
    coreConcepts: [
      'Time & Space Complexity (Big-O Analysis)',
      'Object-Oriented Design Principles (SOLID, Design Patterns)',
      'Operating Systems (Concurrency, Threads, Deadlocks, Memory Management)',
      'Computer Networks (HTTP/HTTPS, TCP/IP, DNS, REST)',
      'System Design Basics (Caching, Load Balancing, Horizontal Scaling)',
    ],
    technologies: [
      {
        name: 'Git & GitHub',
        purpose: 'Distributed version control, branching, pull requests, and code review.',
        whyMatters: 'Every software team collaborates through Git; clean commit history and PR workflows are mandatory in industry.',
      },
      {
        name: 'Node.js / Spring Boot / Django',
        purpose: 'Server-side frameworks for building REST APIs and business logic.',
        whyMatters: 'Standardizes routing, middleware, authentication, and database integration so teams ship faster and safer.',
      },
      {
        name: 'PostgreSQL / MongoDB',
        purpose: 'Persistent relational and document databases.',
        whyMatters: 'Stores structured transactional records and flexible JSON documents reliably at scale.',
      },
      {
        name: 'Docker',
        purpose: 'Packages applications and dependencies into portable containers.',
        whyMatters: 'Eliminates "works on my machine" failures across development, testing, and production.',
      },
    ],
    roadmap: [
      { id: 'sde-1', level: 'Beginner', title: 'Master one primary language (Java/C++/Python) & Git basics', detail: 'Build strong syntax fluency, recursion, and clean GitHub workflows.' },
      { id: 'sde-2', level: 'Beginner', title: 'Core DSA (Arrays, Strings, Linked Lists, Stacks, Queues, Trees)', detail: 'Solve 150+ structured problems focusing on patterns rather than memorization.' },
      { id: 'sde-3', level: 'Intermediate', title: 'Graphs, Dynamic Programming, OOP & DBMS/OS/CN fundamentals', detail: 'Prepare core CS subjects heavily tested in campus placement interviews.' },
      { id: 'sde-4', level: 'Intermediate', title: 'Build 2 full-featured backend or full-stack projects with tests', detail: 'Include authentication, database indexing, error handling, and deployment.' },
      { id: 'sde-5', level: 'Advanced', title: 'Low-Level & High-Level System Design + Mock Interviews', detail: 'Design URL shorteners, rate limiters, notification systems, and practice timed coding.' },
    ],
    projectsToBuild: [
      'Rate-Limited API Gateway & URL Shortener with Redis Caching and Analytics',
      'Real-Time Collaborative Issue Tracker with Role-Based Access Control',
      'Distributed Task Queue & Background Job Scheduler with Retry Policies',
    ],
    interviewPrep: {
      technicalTopics: ['Arrays & Two Pointers', 'Trees, BST & Graphs (BFS/DFS)', 'Dynamic Programming', 'ACID Transactions & Indexing', 'Concurrency & Multithreading'],
      programmingQuestions: [
        'Implement an LRU Cache in O(1) time complexity.',
        'Detect a cycle in a directed graph and perform topological sort.',
        'Merge K sorted intervals/lists efficiently using a min-heap.',
      ],
      frequentlyAskedConcepts: ['Process vs Thread', 'HashMap internal collision handling', 'REST idempotency', 'Database B-Tree indexing vs Hash indexing'],
      hrPreparation: ['Walk through a challenging bug you debugged using STAR format.', 'Explain how you handle tight deadlines and team disagreements.'],
      practicalCoding: 'Practice writing bug-free, readable code on LeetCode/CodeStudio without autocomplete, explaining time/space trade-offs aloud.',
    },
    careerOpportunities: {
      relatedTitles: ['SDE-1 / Junior Software Engineer', 'Associate Software Developer', 'Platform Engineer', 'Systems Engineer'],
      growthPath: 'SDE-1 → SDE-2 → Senior SDE → Staff / Principal Engineer or Engineering Manager',
      outlook: 'Strong demand across product companies, SaaS startups, fintech, and global R&D centers.',
    },
  },
  {
    slug: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Web & Product Engineering',
    shortSummary: 'Builds complete end-to-end web applications covering interactive UIs, backend APIs, databases, and cloud deployment.',
    overview:
      'A Full Stack Developer bridges user experience and server architecture, owning features from database schema all the way to browser rendering. This aligns naturally with building end-to-end academic hubs and SaaS products.',
    jobDescription:
      'Full stack engineers design responsive frontends, create REST/GraphQL APIs, manage authentication and file uploads, connect databases, and deploy both client and server tiers reliably.',
    responsibilities: [
      'Build accessible, responsive UI components with state management and routing.',
      'Implement secure REST/GraphQL endpoints with validation and authentication.',
      'Design database schemas, manage migrations/indexes, and optimize API payloads.',
      'Integrate third-party APIs, cloud storage, and CI/CD deployment pipelines.',
    ],
    technicalSkills: [
      {
        name: 'React / Modern Frontend Engineering',
        why: 'Creates fast, stateful, component-driven interfaces without full page reloads.',
        whereUsed: 'Dashboards, portals, SaaS apps, and interactive analytics tools.',
      },
      {
        name: 'Node.js & Express / Next.js Backend',
        why: 'Lets you share TypeScript/JavaScript skills across frontend and backend with high I/O concurrency.',
        whereUsed: 'API servers, BFF (Backend for Frontend) layers, and real-time apps.',
      },
      {
        name: 'MongoDB & SQL Databases',
        why: 'Choosing between document flexibility and relational integrity is essential for real products.',
        whereUsed: 'User profiles, CMS content, order systems, and activity feeds.',
      },
    ],
    coreConcepts: [
      'Client-Server Lifecycle, CORS, Cookies, JWT & Session Auth',
      'State Management, Asynchronous Data Fetching & Caching',
      'RESTful API Design, Pagination, Filtering & Validation',
      'Responsive CSS Layouts (Flexbox, Grid) & Web Accessibility',
      'Web Security Basics (XSS, CSRF, Input Sanitization, Env Secrets)',
    ],
    technologies: [
      { name: 'React & Tailwind CSS', purpose: 'Component UI library and utility-first styling.', whyMatters: 'Speeds up consistent, responsive UI delivery across desktop and mobile.' },
      { name: 'Express.js', purpose: 'Minimalist Node.js web framework.', whyMatters: 'Powers clean middleware pipelines, file uploads, and modular REST routing.' },
      { name: 'MongoDB Atlas / PostgreSQL', purpose: 'Managed cloud databases.', whyMatters: 'Provides reliable persistent storage with replication and automated backups.' },
      { name: 'Vercel / Render / GitHub Actions', purpose: 'Cloud hosting and automated deployment.', whyMatters: 'Automates builds and keeps production deployments reproducible.' },
    ],
    roadmap: [
      { id: 'fs-1', level: 'Beginner', title: 'HTML5, Modern CSS (Flexbox/Grid), JavaScript (ES6+, Async/Await)', detail: 'Understand DOM, closures, promises, and fetch API deeply.' },
      { id: 'fs-2', level: 'Beginner', title: 'React Components, Hooks, Routing & Responsive Tailwind UI', detail: 'Build interactive multi-page apps with form validation.' },
      { id: 'fs-3', level: 'Intermediate', title: 'Node.js, Express REST APIs, MongoDB/Mongoose & File Uploads', detail: 'Implement full CRUD, error middleware, and persistent storage.' },
      { id: 'fs-4', level: 'Intermediate', title: 'Authentication (JWT/OAuth), Security & Environment Management', detail: 'Protect APIs against XSS/CORS/injection issues.' },
      { id: 'fs-5', level: 'Advanced', title: 'TypeScript, Automated Testing, Docker & Production Deployment', detail: 'Deploy full-stack projects with monitoring and CI/CD.' },
    ],
    projectsToBuild: [
      'Academic Digital Library Hub with File Vault & Progress Analytics',
      'Full Stack E-Learning Platform with Quizzes and Instructor Dashboard',
      'Real-Time Kanban Team Workspace with WebSockets',
    ],
    interviewPrep: {
      technicalTopics: ['React Virtual DOM & Hooks lifecycle', 'Event Loop & Promises in JS', 'CORS, JWT vs Sessions', 'MongoDB Aggregation & Indexing'],
      programmingQuestions: [
        'Implement a custom debounce/throttle hook in React.',
        'Build a paginated, searchable REST endpoint with proper HTTP status codes.',
      ],
      frequentlyAskedConcepts: ['SSR vs CSR', 'useEffect dependency pitfalls', 'Optimistic UI updates', 'N+1 query problem'],
      hrPreparation: ['Explain an end-to-end project you built solo or in a team, highlighting architectural trade-offs.'],
      practicalCoding: 'Practice building a small React + Express CRUD feature within 45–60 minutes cleanly.',
    },
    careerOpportunities: {
      relatedTitles: ['Full Stack Engineer', 'MERN Stack Developer', 'Product Engineer', 'Web Application Developer'],
      growthPath: 'Junior Full Stack → Full Stack Engineer → Senior Full Stack → Tech Lead / Solutions Architect',
      outlook: 'Consistently high hiring volume at startups, mid-size SaaS companies, and digital product consultancies.',
    },
  },
  {
    slug: 'backend-developer',
    title: 'Backend Developer',
    category: 'Server & Distributed Systems',
    shortSummary: 'Architects server logic, APIs, authentication, databases, background jobs, and scalable microservices.',
    overview:
      'A Backend Developer builds the engine behind every application—handling business rules, data integrity, security, third-party integrations, and high-throughput request processing.',
    jobDescription:
      'Backend engineers design REST/gRPC APIs, optimize database schemas, manage caching and queues, enforce security controls, and ensure high uptime under traffic spikes.',
    responsibilities: [
      'Develop reliable, low-latency APIs and microservices.',
      'Design normalized/indexed database models and write efficient queries.',
      'Implement authentication, role-based authorization, and rate limiting.',
      'Build asynchronous workers for emails, file processing, and scheduled jobs.',
    ],
    technicalSkills: [
      {
        name: 'Server Runtimes (Node.js / Python FastAPI / Java Spring)',
        why: 'Determines concurrency model, ecosystem libraries, and runtime latency.',
        whereUsed: 'Microservices, payment backends, ML inference APIs, and enterprise platforms.',
      },
      {
        name: 'Database Internals & Query Optimization',
        why: 'Unindexed scans and lock contention are the #1 cause of backend outages.',
        whereUsed: 'High-traffic feeds, reporting engines, and transactional workflows.',
      },
      {
        name: 'Caching & Message Queues (Redis, RabbitMQ, Kafka)',
        why: 'Decouples slow tasks from user requests and absorbs traffic bursts gracefully.',
        whereUsed: 'Session stores, leaderboards, notification pipelines, and event streaming.',
      },
    ],
    coreConcepts: [
      'REST, GraphQL & gRPC API Contracts',
      'ACID Transactions, Isolation Levels & Locking',
      'Caching Strategies (Cache-Aside, Write-Through, TTL)',
      'Rate Limiting, Idempotency Keys & Graceful Degradation',
      'Authentication (OAuth 2.0, JWT, Hashing with bcrypt/Argon2)',
    ],
    technologies: [
      { name: 'Express / FastAPI', purpose: 'Web API frameworks.', whyMatters: 'Provide fast routing, schema validation, and OpenAPI documentation.' },
      { name: 'Redis', purpose: 'In-memory key-value store.', whyMatters: 'Reduces database load by serving hot data in sub-millisecond latency.' },
      { name: 'PostgreSQL / MongoDB', purpose: 'Primary data persistence.', whyMatters: 'Supports complex joins, transactions, or high-speed JSON storage.' },
      { name: 'Swagger / Postman', purpose: 'API documentation and testing.', whyMatters: 'Aligns frontend, mobile, and QA teams on exact request/response schemas.' },
    ],
    roadmap: [
      { id: 'be-1', level: 'Beginner', title: 'HTTP fundamentals, JSON, Node.js or Python basics', detail: 'Understand status codes, headers, methods, and middleware.' },
      { id: 'be-2', level: 'Beginner', title: 'Build CRUD APIs with validation and error handling', detail: 'Connect Express/FastAPI with MongoDB or PostgreSQL.' },
      { id: 'be-3', level: 'Intermediate', title: 'Auth (JWT/RBAC), File Storage (GridFS/S3) & Indexing', detail: 'Secure endpoints and profile slow queries.' },
      { id: 'be-4', level: 'Intermediate', title: 'Redis Caching, Background Queues & Automated API Tests', detail: 'Use Supertest/Pytest to verify edge cases.' },
      { id: 'be-5', level: 'Advanced', title: 'Microservices, Rate Limiting, Observability & Docker', detail: 'Add structured logging, metrics, and health checks.' },
    ],
    projectsToBuild: [
      'Multi-Tenant File Vault API with GridFS, Signed URLs, and Quota Enforcement',
      'E-Commerce Order & Inventory Engine with Idempotent Checkout',
      'Webhook Delivery & Retry Service with Dead-Letter Queue',
    ],
    interviewPrep: {
      technicalTopics: ['Database normalization & indexes', 'JWT refresh token rotation', 'Connection pooling', 'CAP theorem basics'],
      programmingQuestions: ['Design a sliding-window rate limiter.', 'Write a thread-safe or async worker pool with concurrency limit.'],
      frequentlyAskedConcepts: ['PUT vs PATCH', 'Horizontal vs Vertical scaling', 'SQL injection prevention', 'Deadlocks & how to avoid them'],
      hrPreparation: ['Describe how you debugged a subtle API failure or data inconsistency.'],
      practicalCoding: 'Practice designing clean database schemas and writing REST endpoints with proper validation and error codes.',
    },
    careerOpportunities: {
      relatedTitles: ['Backend Software Engineer', 'API Developer', 'Platform Backend Engineer', 'Python/Node Backend Developer'],
      growthPath: 'Junior Backend → Backend Engineer → Senior Backend → Distributed Systems Architect',
      outlook: 'Core role in every tech organization, especially alongside AI/ML APIs and cloud-native platforms.',
    },
  },
  {
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'UI & Web Engineering',
    shortSummary: 'Crafts responsive, accessible, fast, and interactive user interfaces in the browser.',
    overview:
      'A Frontend Developer translates product ideas and design systems into responsive browser applications that feel instantaneous, accessible, and intuitive across phones, tablets, and desktops.',
    jobDescription:
      'Frontend engineers build reusable component libraries, manage client state, optimize Core Web Vitals, integrate REST/GraphQL APIs, and ensure cross-browser accessibility.',
    responsibilities: [
      'Translate wireframes and specs into pixel-accurate, responsive interfaces.',
      'Build reusable UI components with clean state and form handling.',
      'Optimize bundle size, rendering performance, and image loading.',
      'Ensure keyboard accessibility (ARIA) and cross-browser compatibility.',
    ],
    technicalSkills: [
      {
        name: 'JavaScript (ES6+) & TypeScript',
        why: 'Type safety and deep JS knowledge prevent runtime UI crashes and state bugs.',
        whereUsed: 'Interactive web apps, component libraries, and browser visualizations.',
      },
      {
        name: 'React / Next.js',
        why: 'Industry-leading ecosystem for declarative UI, hooks, and server-assisted rendering.',
        whereUsed: 'Dashboards, consumer portals, and enterprise web platforms.',
      },
      {
        name: 'Modern CSS & Tailwind',
        why: 'Controls layout precision, dark/light theming, animations, and responsive breakpoints.',
        whereUsed: 'Every customer-facing web interface.',
      },
    ],
    coreConcepts: [
      'DOM, Event Bubbling/Delegation & Browser Rendering Pipeline',
      'React Reconciliation, Memoization & Custom Hooks',
      'Semantic HTML & WCAG Accessibility (Keyboard Nav, Contrast, ARIA)',
      'Core Web Vitals (LCP, INP, CLS) & Code Splitting',
      'Client Routing, Form Validation & Optimistic State',
    ],
    technologies: [
      { name: 'React & React Router', purpose: 'Declarative UI and client-side SPA routing.', whyMatters: 'Enables modular views and instant navigation transitions.' },
      { name: 'Tailwind CSS', purpose: 'Utility-first styling and design tokens.', whyMatters: 'Keeps spacing, dark/light themes, and responsive rules consistent.' },
      { name: 'Vite', purpose: 'Lightning-fast frontend bundler and dev server.', whyMatters: 'Provides instant HMR during development and tree-shaken production builds.' },
      { name: 'Chart.js / Recharts', purpose: 'Interactive browser data visualization.', whyMatters: 'Crucial for dashboards, learning analytics, and Data Science portals.' },
    ],
    roadmap: [
      { id: 'fe-1', level: 'Beginner', title: 'Semantic HTML, CSS Flexbox/Grid & Responsive Design', detail: 'Build clean multi-device layouts without frameworks first.' },
      { id: 'fe-2', level: 'Beginner', title: 'JavaScript DOM, Fetch API, Closures & Event Loop', detail: 'Master async UI updates and error states.' },
      { id: 'fe-3', level: 'Intermediate', title: 'React, Hooks, Context, Router & Tailwind CSS', detail: 'Build reusable modals, dropdowns, tables, and themes.' },
      { id: 'fe-4', level: 'Intermediate', title: 'TypeScript, Form Libraries & API State Caching', detail: 'Eliminate prop/API contract bugs early.' },
      { id: 'fe-5', level: 'Advanced', title: 'Performance Optimization, Testing (Vitest/Playwright) & Next.js', detail: 'Audit Lighthouse scores and write end-to-end UI tests.' },
    ],
    projectsToBuild: [
      'Accessible Component Library with Light/Dark Theme Tokens',
      'Interactive Data Visualization Dashboard with Filters & CSV Export',
      'Markdown Knowledge Hub with Keyboard Shortcuts & Instant Search',
    ],
    interviewPrep: {
      technicalTopics: ['CSS specificity & stacking context', 'Closures & `this` binding', 'React re-render optimization', 'Browser storage (localStorage vs cookies vs IndexedDB)'],
      programmingQuestions: ['Build a searchable autocomplete dropdown with keyboard navigation.', 'Implement `Promise.all` polyfill in JavaScript.'],
      frequentlyAskedConcepts: ['Reflow vs Repaint', 'Controlled vs Uncontrolled components', 'Lazy loading & Suspense'],
      hrPreparation: ['Walk through a UI usability issue you spotted and improved with user feedback.'],
      practicalCoding: 'Practice live machine-coding rounds building tabs, modals, or paginated tables in React.',
    },
    careerOpportunities: {
      relatedTitles: ['Frontend Engineer', 'UI Engineer', 'React Developer', 'Design Systems Engineer'],
      growthPath: 'Junior Frontend → Frontend Engineer → Senior UI Engineer → Staff Frontend / UI Architect',
      outlook: 'High demand across consumer web apps, SaaS dashboards, and AI product interfaces.',
    },
  },
  {
    slug: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & Analytics',
    shortSummary: 'Transforms raw datasets into actionable business insights using SQL, Python, statistics, and clear visualizations.',
    overview:
      'A Data Analyst answers critical business and product questions using clean data pipelines, exploratory analysis, statistical testing, and compelling dashboards. For a Data Science undergraduate, this is one of the most accessible and practical entry roles.',
    jobDescription:
      'Data Analysts extract data via SQL, clean messy spreadsheets and logs in Python/Excel, run cohort and funnel analyses, build interactive BI dashboards, and present recommendations to stakeholders.',
    responsibilities: [
      'Write complex SQL queries to extract, join, and aggregate business metrics.',
      'Clean, validate, and audit datasets for missing values, duplicates, and anomalies.',
      'Design KPI dashboards and recurring reports for product and operations teams.',
      'Conduct A/B test evaluations and root-cause analyses on metric drops.',
    ],
    technicalSkills: [
      {
        name: 'SQL (Window Functions, CTEs, Joins)',
        why: '90% of analyst workflows begin by querying structured warehouses directly.',
        whereUsed: 'Revenue reporting, retention cohorts, funnel drop-off analysis.',
      },
      {
        name: 'Python (Pandas, NumPy, Matplotlib/Seaborn)',
        why: 'Automates cleaning and statistical exploration beyond spreadsheet row limits.',
        whereUsed: 'Ad-hoc EDA notebooks, anomaly detection, automated reporting scripts.',
      },
      {
        name: 'Excel / BI Visualization (Power BI / Tableau)',
        why: 'Decision-makers consume visual stories and interactive filters, not raw CSVs.',
        whereUsed: 'Executive weekly reviews, sales tracking, and operations monitoring.',
      },
    ],
    coreConcepts: [
      'Descriptive & Inferential Statistics (Mean, Median, IQR, Confidence Intervals)',
      'Hypothesis Testing & A/B Testing (p-value, Statistical Significance)',
      'Data Cleaning, Deduplication & Handling Missing Data',
      'KPI Design, Cohort Analysis & Funnel Metrics',
      'Visual Storytelling & Choosing Appropriate Chart Types',
    ],
    technologies: [
      { name: 'SQL (PostgreSQL / BigQuery)', purpose: 'Querying relational and analytical data warehouses.', whyMatters: 'Enables repeatable, auditable metric calculations directly on production data.' },
      { name: 'Pandas & Jupyter', purpose: 'Programmatic data manipulation and EDA.', whyMatters: 'Makes complex multi-step data cleaning reproducible.' },
      { name: 'Power BI / Tableau', purpose: 'Interactive self-serve dashboards.', whyMatters: 'Empowers non-technical teams to slice KPIs without writing code.' },
      { name: 'Excel (Pivot Tables, XLOOKUP)', purpose: 'Quick modeling and stakeholder sharing.', whyMatters: 'Remains universal across finance, operations, and consulting teams.' },
    ],
    roadmap: [
      { id: 'da-1', level: 'Beginner', title: 'Excel Formulas, Pivot Tables & Data Cleaning Principles', detail: 'Learn structured tabular thinking and basic business KPIs.' },
      { id: 'da-2', level: 'Beginner', title: 'SQL Mastery (SELECT, GROUP BY, JOINs, CTEs, Window Functions)', detail: 'Practice analytical SQL queries on real multi-table datasets.' },
      { id: 'da-3', level: 'Intermediate', title: 'Python Pandas, NumPy & Matplotlib/Seaborn EDA', detail: 'Clean messy real-world CSVs and uncover patterns visually.' },
      { id: 'da-4', level: 'Intermediate', title: 'Statistics, A/B Testing & Power BI / Tableau Dashboards', detail: 'Build interactive executive dashboards with clear narratives.' },
      { id: 'da-5', level: 'Advanced', title: 'Case Studies, Product Metrics & Domain Storytelling', detail: 'Complete 3 end-to-end portfolio analyses with business recommendations.' },
    ],
    projectsToBuild: [
      'E-Commerce Customer Retention & RFM Segmentation Dashboard',
      'SaaS User Funnel & Churn Root-Cause Analysis in SQL + Python',
      'Supply Chain Delivery Delay Tracker in Power BI',
    ],
    interviewPrep: {
      technicalTopics: ['SQL Window functions (RANK, DENSE_RANK, LAG/LEAD)', 'LEFT vs INNER JOIN edge cases', 'Handling skewed distributions', 'A/B test pitfalls'],
      programmingQuestions: ['Write a SQL query to find the top 3 products per category by monthly revenue.', 'Compute 7-day rolling active users using Pandas/SQL.'],
      frequentlyAskedConcepts: ['Correlation vs Causation', 'Mean vs Median on skewed salaries', 'Type I vs Type II errors'],
      hrPreparation: ['Present one data analysis project as a 3-minute business story: Problem -> Insight -> Action.'],
      practicalCoding: 'Practice live SQL case studies (StrataScratch/DataLemur) and product sense guesstimates.',
    },
    careerOpportunities: {
      relatedTitles: ['Data Analyst', 'Product Analyst', 'Business Analyst', 'Operations Analyst'],
      growthPath: 'Junior Data Analyst → Senior Data Analyst → Analytics Lead / Data Scientist / Product Manager',
      outlook: 'Broad opportunities across e-commerce, fintech, healthcare, edtech, and consulting.',
    },
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data Science & ML',
    shortSummary: 'Combines statistics, machine learning, and domain reasoning to build predictive models and solve open-ended problems.',
    overview:
      'A Data Scientist directly aligns with your B.Tech specialization in Data Science—bridging statistical thinking, feature engineering, predictive modeling, and experimentation to turn complex data into measurable decisions.',
    jobDescription:
      'Data Scientists formulate mathematical problems from ambiguous business goals, engineer predictive features, train and validate statistical/ML models, design experiments, and communicate model trade-offs clearly.',
    responsibilities: [
      'Frame business challenges as supervised, unsupervised, or causal problems.',
      'Perform deep EDA, feature selection, and dimensionality reduction.',
      'Train, tune, and evaluate models (regression, trees, ensembles, time series).',
      'Design online experiments and monitor model drift or bias.',
    ],
    technicalSkills: [
      {
        name: 'Python Data Stack (NumPy, Pandas, Scikit-Learn, SciPy)',
        why: 'Forms the core toolkit for rapid modeling, cross-validation, and statistical testing.',
        whereUsed: 'Churn prediction, credit scoring, demand forecasting, and clustering.',
      },
      {
        name: 'Probability, Statistics & Linear Algebra',
        why: 'Prevents treating ML as a blind black box; helps diagnose overfitting and leakage.',
        whereUsed: 'Model selection, Bayesian inference, hypothesis testing, and PCA.',
      },
      {
        name: 'SQL & Experimentation Design',
        why: 'You must source clean training datasets without future data leakage.',
        whereUsed: 'Feature pipelines and A/B testing platforms.',
      },
    ],
    coreConcepts: [
      'Bias-Variance Tradeoff, Regularization (L1/L2) & Cross-Validation',
      'Decision Trees, Random Forests, XGBoost & Gradient Boosting',
      'Evaluation Metrics (ROC-AUC, PR-AUC, F1, RMSE, MAPE)',
      'Clustering (K-Means, DBSCAN) & Dimensionality Reduction (PCA)',
      'Time Series Forecasting & Feature Leakage Prevention',
    ],
    technologies: [
      { name: 'Scikit-Learn & XGBoost', purpose: 'Classical ML & tabular gradient boosting.', whyMatters: 'Tabular data dominates industry DS problems; tree ensembles remain top performers.' },
      { name: 'Statsmodels / SciPy', purpose: 'Statistical tests, regressions, and time-series models.', whyMatters: 'Provides rigorous p-values, confidence intervals, and ARIMA/ETS diagnostics.' },
      { name: 'Jupyter & MLflow', purpose: 'Experimentation and tracking model runs.', whyMatters: 'Keeps hyperparameters, metrics, and dataset versions reproducible.' },
      { name: 'Matplotlib / Seaborn / Plotly', purpose: 'Diagnostic plots and communication.', whyMatters: 'Reveals residuals, calibration, and feature importance visually.' },
    ],
    roadmap: [
      { id: 'ds-1', level: 'Beginner', title: 'Python, NumPy, Pandas, Matplotlib & Core Statistics', detail: 'Build strong data wrangling and visual intuition.' },
      { id: 'ds-2', level: 'Beginner', title: 'Supervised Learning (Linear/Logistic Regression, Trees, Metrics)', detail: 'Understand loss functions and train/val/test splits.' },
      { id: 'ds-3', level: 'Intermediate', title: 'Ensembles (Random Forest, XGBoost), Feature Engineering & SQL', detail: 'Handle imbalanced datasets and prevent target leakage.' },
      { id: 'ds-4', level: 'Intermediate', title: 'Unsupervised Learning, Time Series & A/B Experimentation', detail: 'Apply clustering, PCA, and forecasting on real datasets.' },
      { id: 'ds-5', level: 'Advanced', title: 'End-to-End Modeling Projects + Model Explainability (SHAP)', detail: 'Deploy a live inference demo and explain business ROI.' },
    ],
    projectsToBuild: [
      'Customer Churn Prediction Pipeline with SHAP Explainability & Threshold Tuning',
      'Retail Demand Time-Series Forecaster with Seasonal Decomposition',
      'Fraud Detection Classifier on Highly Imbalanced Transactions',
    ],
    interviewPrep: {
      technicalTopics: ['Bias vs Variance', 'Precision vs Recall vs ROC-AUC', 'How Gradient Boosting works', 'Data leakage scenarios'],
      programmingQuestions: ['Implement Linear Regression from scratch using NumPy gradient descent.', 'Write SQL + Pandas code to compute precision@k.'],
      frequentlyAskedConcepts: ['L1 vs L2 regularization geometry', 'Handling class imbalance (SMOTE vs class weights)', 'p-hacking & multiple testing'],
      hrPreparation: ['Explain a complex ML model simply to a non-technical stakeholder.'],
      practicalCoding: 'Practice clean end-to-end modeling notebooks with rigorous validation splits.',
    },
    careerOpportunities: {
      relatedTitles: ['Data Scientist', 'Applied Scientist', 'Decision Scientist', 'Quantitative Analyst'],
      growthPath: 'Junior Data Scientist → Data Scientist → Senior Data Scientist → Principal / Head of Data Science',
      outlook: 'High demand in fintech, healthtech, e-commerce, mobility, and enterprise AI teams.',
    },
  },
  {
    slug: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    category: 'ML Systems & MLOps',
    shortSummary: 'Productionizes ML models into scalable, low-latency, monitored software pipelines and inference services.',
    overview:
      'While Data Scientists focus heavily on experimentation and statistical insights, Machine Learning Engineers bridge ML and software engineering—turning notebooks into reliable, automated production systems.',
    jobDescription:
      'ML Engineers build training pipelines, optimize inference latency, containerize models, manage feature stores and registries, and automate retraining when data drifts.',
    responsibilities: [
      'Refactor research notebooks into modular, tested Python training/inference code.',
      'Serve ML/DL models behind low-latency REST/gRPC APIs.',
      'Build automated CI/CD/CT (continuous training) pipelines and monitor drift.',
      'Optimize model size and throughput via quantization, batching, or ONNX.',
    ],
    technicalSkills: [
      {
        name: 'Software Engineering + Python (FastAPI, Pytest, Clean Packaging)',
        why: 'Production ML fails from bad engineering more often than bad math.',
        whereUsed: 'Model serving microservices and automated feature pipelines.',
      },
      {
        name: 'Deep Learning Frameworks (PyTorch / TensorFlow)',
        why: 'Essential for NLP, computer vision, embeddings, and custom neural architectures.',
        whereUsed: 'Image classification, semantic search, recommender systems.',
      },
      {
        name: 'MLOps & Containerization (Docker, MLflow, Cloud)',
        why: 'Ensures models run reproducibly across training GPUs and production servers.',
        whereUsed: 'Automated model deployment, A/B shadow rollouts, and monitoring.',
      },
    ],
    coreConcepts: [
      'Neural Networks, Backpropagation, CNNs & Transformers',
      'Training-Serving Skew & Feature Consistency',
      'Model Serialization (ONNX, TorchScript) & Latency Profiling',
      'Data Drift, Concept Drift & Shadow Deployments',
      'Distributed Training & Vector Embeddings',
    ],
    technologies: [
      { name: 'PyTorch', purpose: 'Deep learning training and research-to-prod framework.', whyMatters: 'Dominates modern ML/DL and integrates smoothly with Hugging Face and TorchServe.' },
      { name: 'FastAPI + Docker', purpose: 'High-performance async model serving containers.', whyMatters: 'Validates inputs with Pydantic and deploys consistently to cloud clusters.' },
      { name: 'MLflow / Weights & Biases', purpose: 'Experiment tracking and model registry.', whyMatters: 'Traces exactly which code and data produced each deployed model version.' },
      { name: 'ONNX Runtime', purpose: 'Cross-platform optimized inference engine.', whyMatters: 'Significantly speeds up CPU/GPU inference latency in production.' },
    ],
    roadmap: [
      { id: 'mle-1', level: 'Beginner', title: 'Strong Python, DSA & Scikit-Learn Foundations', detail: 'Write modular Python packages with type hints and unit tests.' },
      { id: 'mle-2', level: 'Intermediate', title: 'PyTorch Deep Learning (CNNs, Embeddings, Fine-Tuning)', detail: 'Train models cleanly with validation loops and checkpoints.' },
      { id: 'mle-3', level: 'Intermediate', title: 'Model Serving with FastAPI, Docker & Experiment Tracking', detail: 'Serve a trained model behind a validated API endpoint.' },
      { id: 'mle-4', level: 'Advanced', title: 'CI/CD for ML, Feature Pipelines & Drift Monitoring', detail: 'Automate model evaluation gates before deployment.' },
      { id: 'mle-5', level: 'Advanced', title: 'ML System Design (Recommenders, Search, Ranking)', detail: 'Design multi-stage candidate generation and ranking systems.' },
    ],
    projectsToBuild: [
      'Containerized Real-Time Model Serving API with MLflow Registry & Drift Alerts',
      'Two-Stage Recommendation Engine (Vector Retrieval + Gradient Boosted Ranker)',
      'Automated Image Defect Classifier Exported to ONNX Runtime',
    ],
    interviewPrep: {
      technicalTopics: ['DSA in Python/C++', 'Backpropagation & Vanishing Gradients', 'Training-serving skew', 'Batch vs Real-time inference trade-offs'],
      programmingQuestions: ['Implement K-Nearest Neighbors or Mini-batch SGD cleanly in Python.', 'Design a movie recommendation system for 10M users.'],
      frequentlyAskedConcepts: ['BatchNorm vs LayerNorm', 'Quantization & Pruning', 'Precision-recall trade-offs in production'],
      hrPreparation: ['Describe how you turned a messy prototype into a reliable, testable system.'],
      practicalCoding: 'Expect both standard SDE DSA coding rounds and ML system design discussions.',
    },
    careerOpportunities: {
      relatedTitles: ['Machine Learning Engineer', 'MLOps Engineer', 'Applied ML Engineer', 'Computer Vision / NLP Engineer'],
      growthPath: 'Junior MLE → ML Engineer → Senior MLE → Staff ML Systems Architect',
      outlook: 'One of the fastest-growing engineering roles as companies move AI prototypes into production.',
    },
  },
];
