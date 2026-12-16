export const CAREER_ROLES_PART_2 = [
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    category: 'Applied AI & GenAI',
    shortSummary: 'Builds intelligent applications using LLMs, RAG pipelines, AI agents, embeddings, and multimodal APIs.',
    overview:
      'An AI Engineer builds user-facing AI products by combining foundation models, retrieval-augmented generation (RAG), tool-calling agents, prompt/eval engineering, and reliable backend orchestration.',
    jobDescription:
      'AI Engineers integrate LLM APIs or open-weight models, build vector search pipelines over enterprise documents, design structured tool-calling workflows, implement guardrails and evaluation suites, and ship streaming AI interfaces.',
    responsibilities: [
      'Architect RAG pipelines (chunking, embeddings, hybrid retrieval, reranking).',
      'Build reliable agentic workflows with structured outputs and tool execution.',
      'Create automated evaluation datasets to measure accuracy, hallucinations, and latency.',
      'Optimize token costs, caching, and streaming UX for production AI apps.',
    ],
    technicalSkills: [
      {
        name: 'LLM Integration & Prompt / Context Engineering',
        why: 'Determines reliability, structured JSON compliance, and reasoning quality.',
        whereUsed: 'AI copilots, document analyzers, coding assistants, and support bots.',
      },
      {
        name: 'Vector Databases & Semantic Search',
        why: 'Connects LLMs to private, up-to-date knowledge without expensive retraining.',
        whereUsed: 'Enterprise Q&A, academic search hubs, and knowledge assistants.',
      },
      {
        name: 'Full-Stack Streaming APIs (Python FastAPI / TypeScript AI SDK)',
        why: 'Streaming tokens and tool-state updates keeps AI UX responsive.',
        whereUsed: 'Chat interfaces, multi-step workflows, and real-time voice/text apps.',
      },
    ],
    coreConcepts: [
      'Transformers, Tokenization, Context Windows & Embeddings',
      'Retrieval-Augmented Generation (Chunking, Hybrid Search, Reranking)',
      'Tool Calling, Structured Outputs & Agentic Loops',
      'LLM Evaluation (Faithfulness, Relevance, Regression Suites)',
      'Prompt Injection Defense, PII Redaction & Guardrails',
    ],
    technologies: [
      { name: 'Vercel AI SDK / LangGraph', purpose: 'Orchestrating streaming chat, tools, and stateful agents.', whyMatters: 'Standardizes provider switching, streaming UI, and error-safe tool calls.' },
      { name: 'pgvector / Qdrant / Pinecone', purpose: 'Vector similarity and metadata filtering.', whyMatters: 'Enables sub-second semantic retrieval across millions of chunks.' },
      { name: 'OpenAI / Gemini / Ollama', purpose: 'Hosted and local foundation model inference.', whyMatters: 'Lets engineers balance capability, privacy, and cost per request.' },
      { name: 'FastAPI / Next.js', purpose: 'Server streaming and interactive AI UI.', whyMatters: 'Handles Server-Sent Events (SSE) and async orchestration cleanly.' },
    ],
    roadmap: [
      { id: 'ai-1', level: 'Beginner', title: 'Python/TypeScript APIs & Foundation Model Basics', detail: 'Understand tokens, temperature, structured outputs, and streaming.' },
      { id: 'ai-2', level: 'Intermediate', title: 'Embeddings, Vector Search & RAG Architecture', detail: 'Build PDF/docs Q&A with citations and hybrid keyword+vector search.' },
      { id: 'ai-3', level: 'Intermediate', title: 'Tool-Calling Agents & Guardrails', detail: 'Connect LLMs safely to database queries and external APIs.' },
      { id: 'ai-4', level: 'Advanced', title: 'Automated Evals, Cost Optimization & Observability', detail: 'Build golden test sets to catch prompt regressions before deploy.' },
      { id: 'ai-5', level: 'Advanced', title: 'Fine-Tuning (LoRA) & Multimodal Systems', detail: 'Adapt smaller models for domain-specific low-latency tasks.' },
    ],
    projectsToBuild: [
      'Citation-Backed Academic Paper & Notes RAG Assistant with Hybrid Search',
      'SQL & Analytics Copilot with Read-Only Query Validation and Chart Generation',
      'Automated Eval Harness Comparing RAG Chunking & Reranking Strategies',
    ],
    interviewPrep: {
      technicalTopics: ['How RAG reduces hallucinations', 'Cosine similarity vs dot product', 'Structured output reliability', 'Agent failure modes'],
      programmingQuestions: ['Build a document chunker with overlap and metadata preservation.', 'Implement an async retry + fallback router across two model providers.'],
      frequentlyAskedConcepts: ['RAG vs Fine-Tuning', 'Semantic vs Lexical (BM25) search', 'Prompt injection mitigation'],
      hrPreparation: ['Discuss how you measure whether an AI feature actually improved user outcomes vs adding novelty.'],
      practicalCoding: 'Be ready to debug a RAG pipeline live (poor retrieval, bad chunk boundaries, or missing citations).',
    },
    careerOpportunities: {
      relatedTitles: ['AI Engineer', 'GenAI Application Engineer', 'LLM Engineer', 'Applied AI Developer'],
      growthPath: 'AI Developer → AI Engineer → Senior AI Architect → Principal AI Systems Engineer',
      outlook: 'Explosive demand across startups and enterprise software teams building AI-native workflows.',
    },
  },
  {
    slug: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Cloud Infrastructure',
    shortSummary: 'Designs, provisions, secures, and optimizes scalable cloud infrastructure on AWS, Azure, or GCP.',
    overview:
      'A Cloud Engineer manages the virtual networks, compute clusters, storage, IAM permissions, and serverless resources that keep modern apps running globally. Your Cloud Computing Lab directly supports this career track.',
    jobDescription:
      'Cloud Engineers migrate workloads to the cloud, define infrastructure as code (IaC), configure VPC networking and IAM least-privilege policies, monitor cloud spend, and ensure high availability across regions.',
    responsibilities: [
      'Provision cloud compute, storage, managed databases, and load balancers.',
      'Write Infrastructure as Code (Terraform / CloudFormation) for repeatable environments.',
      'Configure VPCs, subnets, security groups, DNS, and TLS certificates.',
      'Monitor cloud costs, latency, and fault tolerance across availability zones.',
    ],
    technicalSkills: [
      {
        name: 'Cloud Platforms (AWS / Azure / GCP)',
        why: 'Modern applications run on managed cloud primitives rather than bare-metal servers.',
        whereUsed: 'Compute (EC2/ECS/Lambda), storage (S3), and managed DBs (RDS).',
      },
      {
        name: 'Linux & Networking Fundamentals',
        why: 'Every cloud VM, container, and firewall relies on Linux and TCP/IP routing.',
        whereUsed: 'VPC peering, SSH troubleshooting, reverse proxies, and DNS routing.',
      },
      {
        name: 'Infrastructure as Code (Terraform)',
        why: 'Manual console clicks cause drift and outages; IaC makes infrastructure version-controlled.',
        whereUsed: 'Spinning up identical staging and production cloud environments.',
      },
    ],
    coreConcepts: [
      'IaaS, PaaS, SaaS & Serverless Computing Models',
      'IAM (Users, Roles, Policies, Least Privilege)',
      'VPC Networking (CIDR, Subnets, NAT Gateway, Security Groups)',
      'Auto-Scaling, Load Balancing & Multi-AZ High Availability',
      'Cloud FinOps & Cost Optimization',
    ],
    technologies: [
      { name: 'AWS (EC2, S3, IAM, VPC, Lambda)', purpose: 'Core public cloud infrastructure services.', whyMatters: 'AWS holds the largest market share; concepts transfer directly to Azure/GCP.' },
      { name: 'Terraform', purpose: 'Declarative multi-cloud Infrastructure as Code.', whyMatters: 'Lets teams review, plan, and reproduce entire cloud topologies via Git.' },
      { name: 'Docker & Managed Kubernetes (EKS)', purpose: 'Containerized workload orchestration.', whyMatters: 'Standardizes scaling and zero-downtime rollouts across cloud nodes.' },
      { name: 'CloudWatch / Prometheus', purpose: 'Infrastructure metrics, logs, and alarms.', whyMatters: 'Detects CPU spikes, disk exhaustion, and 5xx surges immediately.' },
    ],
    roadmap: [
      { id: 'ce-1', level: 'Beginner', title: 'Linux CLI, Networking (DNS/HTTP/Subnets) & Git', detail: 'Comfortably navigate servers, ports, permissions, and logs.' },
      { id: 'ce-2', level: 'Beginner', title: 'Core Cloud Services (Compute, Object Storage, IAM, Managed DB)', detail: 'Deploy a full-stack app onto cloud compute + managed storage.' },
      { id: 'ce-3', level: 'Intermediate', title: 'VPC Architecture, Load Balancers, Auto-Scaling & Serverless', detail: 'Separate public/private subnets securely.' },
      { id: 'ce-4', level: 'Intermediate', title: 'Terraform IaC & Docker Containerization', detail: 'Provision cloud resources purely via code.' },
      { id: 'ce-5', level: 'Advanced', title: 'Multi-Region Resilience, Cloud Security & Certification Prep', detail: 'Prepare for AWS Solutions Architect Associate or Azure Administrator.' },
    ],
    projectsToBuild: [
      'Highly Available Multi-Tier Web Architecture Provisioned with Terraform',
      'Serverless Image/PDF Processing Pipeline Using Object Storage Events',
      'Private VPC Backend with Bastion/SSM Access and Automated Backups',
    ],
    interviewPrep: {
      technicalTopics: ['Public vs Private subnets & NAT', 'IAM Roles vs Users', 'S3 storage classes & presigned URLs', 'Vertical vs Horizontal scaling'],
      programmingQuestions: ['Write a Python (boto3) or Bash script to clean up unused snapshots or audit open security groups.'],
      frequentlyAskedConcepts: ['Shared Responsibility Model', 'ALB vs NLB', 'RTO vs RPO in disaster recovery'],
      hrPreparation: ['Share how you diagnosed a deployment or networking permission failure methodically.'],
      practicalCoding: 'Practice sketching a secure 3-tier VPC architecture from scratch and explaining every arrow.',
    },
    careerOpportunities: {
      relatedTitles: ['Cloud Engineer', 'Cloud Infrastructure Engineer', 'Cloud Support Associate', 'Solutions Architect'],
      growthPath: 'Cloud Associate → Cloud Engineer → Senior Cloud Engineer → Cloud Solutions Architect',
      outlook: 'Strong enterprise and product-company demand as cloud-native and AI workloads expand.',
    },
  },
  {
    slug: 'devops-engineer',
    title: 'DevOps Engineer',
    category: 'Automation & Reliability',
    shortSummary: 'Automates build, test, deployment, container orchestration, and observability to ship software reliably.',
    overview:
      'A DevOps Engineer removes friction between writing code and running it safely in production by building automated CI/CD pipelines, containerized platforms, and proactive monitoring.',
    jobDescription:
      'DevOps engineers design GitHub Actions/Jenkins pipelines, manage Docker & Kubernetes clusters, automate infrastructure provisioning, track DORA metrics, and streamline incident response.',
    responsibilities: [
      'Build fast, reliable CI/CD pipelines for automated testing and zero-downtime deploys.',
      'Manage container builds, registries, and Kubernetes deployments.',
      'Automate environment provisioning with Terraform and Ansible.',
      'Implement centralized logging, metrics, alerting, and SLO dashboards.',
    ],
    technicalSkills: [
      {
        name: 'CI/CD Automation (GitHub Actions / Jenkins / GitLab CI)',
        why: 'Manual deployments cause human error and slow release cycles.',
        whereUsed: 'Every commit PR check, test run, Docker build, and production rollout.',
      },
      {
        name: 'Containers & Kubernetes (Docker, Helm, K8s)',
        why: 'Automates service discovery, self-healing, rolling updates, and scaling.',
        whereUsed: 'Microservice production clusters across cloud providers.',
      },
      {
        name: 'Scripting & Linux Internals (Bash, Python, systemd)',
        why: 'Diagnosing failing builds and automating ops tasks requires deep OS fluency.',
        whereUsed: 'Build runners, health probes, and incident remediation.',
      },
    ],
    coreConcepts: [
      'Continuous Integration, Continuous Delivery & GitOps',
      'Blue-Green, Canary & Rolling Deployment Strategies',
      'Observability Pillars (Logs, Metrics, Distributed Traces)',
      'Container Security, Image Scanning & Secrets Management',
      'SLIs, SLOs, SLAs & Blameless Postmortems',
    ],
    technologies: [
      { name: 'GitHub Actions', purpose: 'Workflow automation inside Git repositories.', whyMatters: 'Runs lint, unit tests, builds, and deploys automatically on every push.' },
      { name: 'Docker & Kubernetes', purpose: 'Container packaging and cluster orchestration.', whyMatters: 'Maintains desired state and zero-downtime rollouts.' },
      { name: 'Terraform & Ansible', purpose: 'Infrastructure provisioning and configuration management.', whyMatters: 'Eliminates manual server setup.' },
      { name: 'Prometheus & Grafana', purpose: 'Time-series monitoring and alerting dashboards.', whyMatters: 'Gives real-time visibility into CPU, memory, and API error rates.' },
    ],
    roadmap: [
      { id: 'do-1', level: 'Beginner', title: 'Git Workflows, Linux Shell Scripting & Networking', detail: 'Master processes, ports, Nginx reverse proxies, and SSH.' },
      { id: 'do-2', level: 'Intermediate', title: 'Dockerfiles, Multi-Stage Builds & Docker Compose', detail: 'Containerize frontend + backend + database stacks cleanly.' },
      { id: 'do-3', level: 'Intermediate', title: 'CI/CD Pipelines with GitHub Actions & Automated Tests', detail: 'Enforce build/test gates before deployment.' },
      { id: 'do-4', level: 'Advanced', title: 'Kubernetes Core (Pods, Services, Ingress, ConfigMaps) & Terraform', detail: 'Deploy resilient workloads with readiness/liveness probes.' },
      { id: 'do-5', level: 'Advanced', title: 'Observability (Prometheus/Grafana) & DevSecOps Scanning', detail: 'Add secret scanning, container vulnerability checks, and alerts.' },
    ],
    projectsToBuild: [
      'End-to-End CI/CD Pipeline with Automated Testing, Docker Build & Canary Rollout',
      'Self-Healing Kubernetes Cluster Stack with Prometheus + Grafana Alerts',
      'Automated Infrastructure Provisioner Using Terraform + GitHub Actions',
    ],
    interviewPrep: {
      technicalTopics: ['Docker image layering & multi-stage builds', 'Kubernetes Pod lifecycle & CrashLoopBackOff debugging', 'Blue-green vs Canary deploys', 'Reverse proxy vs Load balancer'],
      programmingQuestions: ['Write a Python/Bash script to parse Nginx logs and alert on 5xx spikes.'],
      frequentlyAskedConcepts: ['CI vs CD', 'Immutable infrastructure', 'Secrets management vs env files'],
      hrPreparation: ['Describe an outage or failed deployment and how you prevented it from recurring.'],
      practicalCoding: 'Be prepared to debug a broken Dockerfile or failing CI YAML step live.',
    },
    careerOpportunities: {
      relatedTitles: ['DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Platform Engineer', 'Release Engineer'],
      growthPath: 'Junior DevOps → DevOps / SRE → Senior SRE → Principal Platform Architect',
      outlook: 'High, steady demand because every engineering team needs reliable automated delivery.',
    },
  },
  {
    slug: 'database-developer',
    title: 'Database Developer',
    category: 'Data & Storage Systems',
    shortSummary: 'Designs high-integrity schemas, writes optimized queries and procedures, and tunes database performance.',
    overview:
      'A Database Developer ensures an organization’s core data is accurately modeled, fast to query, safely migrated, and protected against corruption across relational and NoSQL engines.',
    jobDescription:
      'Database developers craft normalized schemas, write complex SQL/PL-SQL procedures, analyze query execution plans, build indexing strategies, and manage ETL/migration scripts.',
    responsibilities: [
      'Design relational schemas (3NF/BCNF) and NoSQL document structures.',
      'Write optimized SQL queries, views, stored procedures, and triggers.',
      'Analyze EXPLAIN plans to eliminate full-table scans and lock bottlenecks.',
      'Plan zero-downtime schema migrations, partitioning, and backup verification.',
    ],
    technicalSkills: [
      {
        name: 'Advanced SQL & Query Tuning',
        why: 'Poorly written queries can bring down an entire application server.',
        whereUsed: 'Financial reporting, billing pipelines, and enterprise OLTP systems.',
      },
      {
        name: 'Data Modeling & Normalization',
        why: 'Clean relationships prevent redundant, contradictory, or orphaned data.',
        whereUsed: 'ERP systems, university portals, banking ledgers.',
      },
      {
        name: 'NoSQL Modeling (MongoDB Aggregation & Indexing)',
        why: 'Modern applications mix relational data with flexible JSON schemas.',
        whereUsed: 'Catalogs, activity logs, and user profile stores.',
      },
    ],
    coreConcepts: [
      'ER Modeling & Normalization (1NF, 2NF, 3NF, BCNF)',
      'B-Tree, Composite & Covering Indexes',
      'ACID Properties & Transaction Isolation Levels',
      'Deadlocks, Locking & MVCC (Multi-Version Concurrency Control)',
      'Sharding, Replication & Table Partitioning',
    ],
    technologies: [
      { name: 'PostgreSQL / MySQL', purpose: 'Open-source relational database systems.', whyMatters: 'Powers most transactional web and enterprise systems.' },
      { name: 'MongoDB', purpose: 'Document-oriented NoSQL database.', whyMatters: 'Ideal for nested documents, GridFS files, and rapid schema evolution.' },
      { name: 'EXPLAIN ANALYZE', purpose: 'Query execution plan profiler.', whyMatters: 'Shows exact index usage, row estimates, and join costs.' },
      { name: 'Flyway / Prisma / Alembic', purpose: 'Version-controlled schema migrations.', whyMatters: 'Keeps schema changes auditable across dev, staging, and production.' },
    ],
    roadmap: [
      { id: 'db-1', level: 'Beginner', title: 'Relational Algebra, ER Diagrams & Core SQL', detail: 'Design clean tables with foreign keys and constraints.' },
      { id: 'db-2', level: 'Intermediate', title: 'Window Functions, CTEs, Views & Stored Procedures', detail: 'Solve multi-step reporting queries cleanly.' },
      { id: 'db-3', level: 'Intermediate', title: 'Indexing Internals, EXPLAIN Plans & Transactions', detail: 'Learn composite index column ordering and isolation levels.' },
      { id: 'db-4', level: 'Advanced', title: 'MongoDB Aggregation, Partitioning & Read Replicas', detail: 'Scale high-volume read/write workloads.' },
      { id: 'db-5', level: 'Advanced', title: 'Zero-Downtime Migrations & Backup/Recovery Drills', detail: 'Design safe schema rollouts for live systems.' },
    ],
    projectsToBuild: [
      'University Academic & Exam Management Schema with Audit Triggers and Views',
      'Query Performance Benchmark Suite Comparing Indexed vs Partitioned Tables',
      'MongoDB + PostgreSQL Hybrid Analytics Sync Pipeline',
    ],
    interviewPrep: {
      technicalTopics: ['Clustered vs Non-clustered index', 'Normalization vs Denormalization', 'Isolation anomalies (Dirty/Phantom reads)', 'Deadlock resolution'],
      programmingQuestions: ['Find employees earning above their department average using CTEs/Window functions.', 'Optimize a slow multi-join query given an EXPLAIN plan.'],
      frequentlyAskedConcepts: ['DELETE vs TRUNCATE vs DROP', 'Cardinality & selectivity of indexes', 'CAP theorem'],
      hrPreparation: ['Explain a time you protected data integrity or caught a subtle data edge case.'],
      practicalCoding: 'Expect live SQL query writing and ER schema design on a whiteboard.',
    },
    careerOpportunities: {
      relatedTitles: ['Database Developer', 'SQL Developer', 'Data Warehouse Engineer', 'Database Administrator (DBA)'],
      growthPath: 'Junior Database Developer → Senior DB Engineer → Data Architect',
      outlook: 'Steady demand in banking, healthcare, SaaS, and large enterprise IT.',
    },
  },
  {
    slug: 'business-intelligence-developer',
    title: 'Business Intelligence Developer',
    category: 'BI & Decision Support',
    shortSummary: 'Builds semantic data models, ETL pipelines, and executive dashboards for data-driven decisions.',
    overview:
      'A Business Intelligence (BI) Developer sits at the intersection of data engineering and analytics—building trusted star-schema data marts and interactive enterprise dashboards.',
    jobDescription:
      'BI Developers integrate data from multiple operational databases, design dimensional models, write DAX/SQL measures, automate refresh schedules, and build self-service reporting portals.',
    responsibilities: [
      'Design star and snowflake dimensional schemas (fact & dimension tables).',
      'Build ETL/ELT workflows to cleanse and standardize business metrics.',
      'Create interactive Power BI / Tableau dashboards with row-level security.',
      'Partner with finance, sales, and product leads to define single-source-of-truth KPIs.',
    ],
    technicalSkills: [
      {
        name: 'BI Platforms (Power BI / DAX, Tableau, Looker)',
        why: 'Turns complex multi-table datasets into interactive executive decision tools.',
        whereUsed: 'Revenue tracking, inventory planning, and leadership scorecards.',
      },
      {
        name: 'SQL & Dimensional Modeling (Kimball Star Schema)',
        why: 'Well-structured fact and dimension tables make dashboards fast and consistent.',
        whereUsed: 'Data marts and enterprise reporting warehouses.',
      },
      {
        name: 'ETL / ELT (Python, dbt, Power Query)',
        why: 'Raw operational data must be standardized before visualization.',
        whereUsed: 'Nightly warehouse refreshes and multi-source reconciliation.',
      },
    ],
    coreConcepts: [
      'OLTP vs OLAP Systems',
      'Star Schema vs Snowflake Schema (Fact & Dimension Tables)',
      'Slowly Changing Dimensions (SCD Type 1 & Type 2)',
      'DAX / Calculated Measures & Row-Level Security (RLS)',
      'Dashboard UX & Executive Data Storytelling',
    ],
    technologies: [
      { name: 'Power BI & DAX', purpose: 'Enterprise BI modeling and interactive reporting.', whyMatters: 'Widely adopted across organizations for semantic modeling and Microsoft integration.' },
      { name: 'Tableau', purpose: 'Visual analytics and exploratory dashboards.', whyMatters: 'Excels at rich interactive visual storytelling.' },
      { name: 'dbt (data build tool)', purpose: 'SQL-based modular warehouse transformations.', whyMatters: 'Brings software testing and version control to BI data models.' },
      { name: 'Snowflake / BigQuery', purpose: 'Cloud analytical warehouses.', whyMatters: 'Handles massive analytical aggregations in seconds.' },
    ],
    roadmap: [
      { id: 'bi-1', level: 'Beginner', title: 'SQL Aggregations, Joins & Excel Pivot Modeling', detail: 'Understand business metrics like YoY growth, margin, and retention.' },
      { id: 'bi-2', level: 'Intermediate', title: 'Dimensional Modeling (Fact/Dimension Tables & Star Schema)', detail: 'Avoid flat mega-tables by designing clean star schemas.' },
      { id: 'bi-3', level: 'Intermediate', title: 'Power BI (Power Query + DAX) or Tableau Mastery', detail: 'Build multi-page drill-through dashboards with RLS.' },
      { id: 'bi-4', level: 'Advanced', title: 'ETL Automation with Python / dbt & Cloud Warehouses', detail: 'Add data quality tests on transformed tables.' },
    ],
    projectsToBuild: [
      'Star-Schema Retail Sales & Inventory BI Suite in Power BI',
      'Automated Multi-Source KPI Warehouse Using dbt + SQL',
      'Hospital Operations & Resource Utilization Executive Dashboard',
    ],
    interviewPrep: {
      technicalTopics: ['Fact vs Dimension tables', 'SCD Type 2 implementation', 'DAX CALCULATE & filter context', 'Import vs DirectQuery mode'],
      programmingQuestions: ['Write a SQL query to calculate Month-over-Month revenue growth and running totals.'],
      frequentlyAskedConcepts: ['OLTP vs OLAP', 'Granularity in fact tables', 'Handling many-to-many relationships in BI'],
      hrPreparation: ['Describe how you reconciled conflicting metric definitions between two teams.'],
      practicalCoding: 'Be ready to critique a cluttered dashboard and redesign it around 3 clear business questions.',
    },
    careerOpportunities: {
      relatedTitles: ['BI Developer', 'BI Engineer', 'Analytics Engineer', 'Reporting Analyst'],
      growthPath: 'BI Developer → Senior BI / Analytics Engineer → BI Architect / Head of Analytics',
      outlook: 'Consistent hiring across enterprise IT, consulting, finance, and retail.',
    },
  },
  {
    slug: 'qa-test-engineer',
    title: 'QA / Software Test Engineer',
    category: 'Quality & Test Automation',
    shortSummary: 'Ensures software correctness, reliability, and performance via structured test plans and automation frameworks.',
    overview:
      'A QA / Software Test Engineer (SDET) safeguards user trust by catching functional regressions, API contract breaks, security flaws, and performance bottlenecks before code reaches users.',
    jobDescription:
      'QA/SDET engineers design test strategies, write automated UI and API test suites, integrate regression checks into CI/CD pipelines, perform load testing, and partner with developers to prevent defects early.',
    responsibilities: [
      'Design comprehensive test plans covering functional, edge-case, and negative scenarios.',
      'Build automated end-to-end UI tests (Playwright/Selenium) and API test suites.',
      'Run performance/load tests and report reproducible bug diagnostics.',
      'Integrate automated smoke and regression suites into CI pipelines.',
    ],
    technicalSkills: [
      {
        name: 'Test Automation (Playwright / Selenium / Cypress)',
        why: 'Manual regression testing cannot keep pace with daily deployments.',
        whereUsed: 'Cross-browser checkout flows, auth gates, and critical user journeys.',
      },
      {
        name: 'API & Backend Testing (Postman / Supertest / Pytest)',
        why: 'API tests run 10x faster than UI tests and pinpoint backend failures directly.',
        whereUsed: 'REST schema validation, auth boundaries, and error code checks.',
      },
      {
        name: 'Programming & Debugging (JavaScript / Python / Java)',
        why: 'Modern SDET roles write maintainable Page Object automation frameworks.',
        whereUsed: 'Reusable test harnesses and CI test reporters.',
      },
    ],
    coreConcepts: [
      'Testing Pyramid (Unit, Integration, API, E2E)',
      'Black-Box vs White-Box Testing & Boundary Value Analysis',
      'Page Object Model (POM) & Flaky Test Prevention',
      'Regression, Smoke, Sanity & Load/Stress Testing',
      'Bug Lifecycle & Clear Reproducible Defect Reporting',
    ],
    technologies: [
      { name: 'Playwright / Cypress', purpose: 'Modern cross-browser E2E test automation.', whyMatters: 'Auto-waiting and trace viewers dramatically reduce flaky tests.' },
      { name: 'Postman / Newman', purpose: 'API contract testing and CI collection runs.', whyMatters: 'Verifies status codes, payloads, and auth headers automatically.' },
      { name: 'k6 / JMeter', purpose: 'Load and stress performance testing.', whyMatters: 'Identifies how many concurrent users an API can handle before degrading.' },
      { name: 'GitHub Actions', purpose: 'Running test suites on every pull request.', whyMatters: 'Prevents broken commits from merging into main.' },
    ],
    roadmap: [
      { id: 'qa-1', level: 'Beginner', title: 'SDLC, STLC, Test Case Design & Bug Reporting', detail: 'Practice equivalence partitioning and boundary value test cases.' },
      { id: 'qa-2', level: 'Intermediate', title: 'API Testing with Postman & SQL Data Verification', detail: 'Verify backend APIs write accurate records to the database.' },
      { id: 'qa-3', level: 'Intermediate', title: 'UI Automation with Playwright or Selenium (POM Pattern)', detail: 'Automate login, CRUD forms, and error handling flows.' },
      { id: 'qa-4', level: 'Advanced', title: 'CI/CD Test Integration & k6 Performance Testing', detail: 'Generate HTML trace reports and load-test API endpoints.' },
    ],
    projectsToBuild: [
      'Playwright E2E + API Regression Suite for a Full-Stack Web App',
      'Automated REST API Contract Validator Running in GitHub Actions',
      'k6 Load Testing Benchmark Report for an Express + MongoDB Backend',
    ],
    interviewPrep: {
      technicalTopics: ['Testing pyramid', 'Severity vs Priority of a bug', 'Handling dynamic elements/waits in UI automation', 'API status code validation'],
      programmingQuestions: ['Write a test script verifying file upload validation and CRUD persistence.', 'Design test cases for a login + OTP + rate-limit flow.'],
      frequentlyAskedConcepts: ['Smoke vs Sanity testing', 'Mocking vs Stubbing', 'Flaky test root causes'],
      hrPreparation: ['Describe a critical edge-case bug you caught that saved a release.'],
      practicalCoding: 'Be ready to write 10+ edge-case test scenarios for an everyday feature like an ATM or search bar.',
    },
    careerOpportunities: {
      relatedTitles: ['QA Engineer', 'SDET (Software Development Engineer in Test)', 'Automation Test Engineer', 'Quality Lead'],
      growthPath: 'Junior QA → SDET → Senior SDET → QA Architect / Engineering Quality Manager',
      outlook: 'Consistent placement opportunities across product companies and service/enterprise QA teams.',
    },
  },
  {
    slug: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Security & Defense',
    shortSummary: 'Protects systems, networks, and applications by monitoring threats, assessing vulnerabilities, and enforcing security controls.',
    overview:
      'A Cybersecurity Analyst defends organizations against unauthorized access, data breaches, and software vulnerabilities—combining network analysis, secure coding awareness, and incident response.',
    jobDescription:
      'Cybersecurity Analysts monitor SIEM alerts, conduct vulnerability assessments, investigate phishing or anomalous network traffic, audit cloud/IAM permissions, and coordinate incident containment.',
    responsibilities: [
      'Monitor security logs and SIEM alerts to detect suspicious activity.',
      'Perform vulnerability scans, triage CVEs, and track remediation.',
      'Analyze web application risks (OWASP Top 10) and IAM misconfigurations.',
      'Document incidents, preserve forensic timelines, and strengthen defenses.',
    ],
    technicalSkills: [
      {
        name: 'Networking & Protocol Analysis (TCP/IP, DNS, TLS, Wireshark)',
        why: 'Most intrusions leave traces in network traffic, DNS lookups, and ports.',
        whereUsed: 'SOC monitoring, packet inspection, and firewall rule tuning.',
      },
      {
        name: 'Web & Application Security (OWASP Top 10)',
        why: 'Web apps and APIs are primary external attack surfaces.',
        whereUsed: 'Vulnerability testing, secure code reviews, and WAF rules.',
      },
      {
        name: 'Linux, Logs & Scripting (Python / Bash)',
        why: 'Automating log parsing and triage saves critical minutes during incidents.',
        whereUsed: 'SIEM correlation rules, indicator extraction, and server hardening.',
      },
    ],
    coreConcepts: [
      'CIA Triad (Confidentiality, Integrity, Availability) & Zero Trust',
      'OWASP Top 10 (Broken Access Control, Injection, XSS, SSRF)',
      'Symmetric vs Asymmetric Encryption, Hashing & TLS Handshake',
      'IAM, Least Privilege & Multi-Factor Authentication',
      'Incident Response Lifecycle (Prepare, Detect, Contain, Eradicate, Recover)',
    ],
    technologies: [
      { name: 'Wireshark & Nmap', purpose: 'Packet capture analysis and network discovery.', whyMatters: 'Helps inspect open ports, anomalous connections, and unencrypted traffic.' },
      { name: 'Burp Suite', purpose: 'Web request interception and security testing.', whyMatters: 'Reveals broken authorization, insecure headers, and injection flaws.' },
      { name: 'Splunk / Wazuh / ELK SIEM', purpose: 'Centralized log aggregation and threat alerting.', whyMatters: 'Correlates auth failures, firewall drops, and endpoint events in real time.' },
      { name: 'Python', purpose: 'Security automation and log parsing.', whyMatters: 'Automates threat feed lookups and IOC extraction.' },
    ],
    roadmap: [
      { id: 'cs-1', level: 'Beginner', title: 'Networking (OSI/TCP-IP, DNS, HTTP/TLS) & Linux Administration', detail: 'Understand how packets, ports, and OS permissions work.' },
      { id: 'cs-2', level: 'Intermediate', title: 'Cryptography Basics & OWASP Top 10 Web Vulnerabilities', detail: 'Practice authorized labs on TryHackMe or PortSwigger Web Security Academy.' },
      { id: 'cs-3', level: 'Intermediate', title: 'SOC Monitoring, Wireshark Packet Analysis & SIEM Logs', detail: 'Investigate simulated brute-force, phishing, and scanning alerts.' },
      { id: 'cs-4', level: 'Advanced', title: 'Cloud Security (IAM/VPC) & Security+ / Blue Team Certification', detail: 'Learn defensive hardening and incident response playbooks.' },
    ],
    projectsToBuild: [
      'Python Log Analyzer Detecting Brute-Force & Anomalous IP Patterns',
      'OWASP Security Audit Checklist & Hardening Demo for Express/React Apps',
      'Home SOC Lab with Wazuh SIEM Detecting Port Scans & Failed Logins',
    ],
    interviewPrep: {
      technicalTopics: ['CIA Triad', 'How HTTPS/TLS works', 'XSS vs CSRF vs SQLi', 'Symmetric vs Asymmetric encryption'],
      programmingQuestions: ['Write a Python script parsing auth logs to flag IPs with >5 failed attempts in 1 minute.'],
      frequentlyAskedConcepts: ['Encoding vs Encryption vs Hashing', 'IDS vs IPS', 'Least Privilege & Defense in Depth'],
      hrPreparation: ['Discuss ethical responsibility, confidentiality, and staying calm during high-pressure alerts.'],
      practicalCoding: 'Expect scenario questions: "A user reports a suspicious email or unexpected 401/500 spike—what steps do you take first?"',
    },
    careerOpportunities: {
      relatedTitles: ['Cybersecurity Analyst', 'SOC Analyst (Tier 1/2)', 'Application Security Analyst', 'Cloud Security Associate'],
      growthPath: 'SOC / Security Analyst → Senior Security Engineer → Security Architect / Incident Response Lead',
      outlook: 'Strong long-term demand across banking, cloud providers, healthcare, and enterprise IT.',
    },
  },
];
