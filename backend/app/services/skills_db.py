"""
Comprehensive taxonomy of skills, action power words, weak phrases, and learning roadmaps.
"""

SKILL_TAXONOMY = {
    "Languages": [
        "python", "javascript", "typescript", "java", "c++", "c#", "go", "golang",
        "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "sql", "html", "css", "bash", "shell"
    ],
    "Frontend": [
        "react", "react.js", "next.js", "vue", "vue.js", "angular", "svelte", "tailwind",
        "tailwind css", "bootstrap", "redux", "zustand", "webpack", "vite", "sass", "css3", "html5"
    ],
    "Backend & APIs": [
        "fastapi", "flask", "django", "node.js", "express", "express.js", "spring boot",
        "dotnet", ".net", "asp.net", "graphql", "rest api", "restful", "grpc", "microservices"
    ],
    "Databases & Caching": [
        "postgresql", "postgres", "mysql", "sqlite", "mongodb", "redis", "elasticsearch",
        "dynamodb", "cassandra", "oracle", "sql server", "prisma", "sqlalchemy"
    ],
    "Cloud & DevOps": [
        "aws", "amazon web services", "azure", "gcp", "google cloud", "docker", "kubernetes",
        "k8s", "terraform", "ansible", "jenkins", "github actions", "gitlab ci", "ci/cd", "nginx", "linux"
    ],
    "Data & AI / ML": [
        "machine learning", "deep learning", "nlp", "natural language processing", "spacy",
        "scikit-learn", "tensorflow", "pytorch", "pandas", "numpy", "opencv", "llm", "langchain",
        "spark", "hadoop", "airflow", "tableau", "power bi"
    ],
    "Software Practices & Tools": [
        "git", "github", "gitlab", "jira", "confluence", "agile", "scrum", "unit testing",
        "pytest", "jest", "cypress", "system design", "design patterns", "oop"
    ]
}

# Flattened set for fast lookup
ALL_SKILLS = {skill.lower() for cat in SKILL_TAXONOMY.values() for skill in cat}

# Power Verbs (Action Words)
POWER_VERBS = [
    "developed", "engineered", "architected", "designed", "built", "implemented",
    "optimized", "automated", "spearheaded", "orchestrated", "refactored", "scaled",
    "deployed", "integrated", "streamlined", "accelerated", "pioneered", "mentored",
    "authored", "established", "launched", "maximized", "transformed", "overhauled",
    "reduced", "increased", "boosted", "eliminated", "delivered", "executed"
]

# Weak / Passive Words & Phrases
WEAK_PHRASES = [
    "worked on", "responsible for", "helped with", "involved in", "assisted in",
    "tasked with", "handled", "participated in", "did", "made", "attempted",
    "tried to", "supported", "contributed to", "used"
]

# Skill Gap Path Generator dictionary
SKILL_LEARNING_PATHS = {
    "docker": {
        "category": "Cloud & DevOps",
        "suggested_learning": "Containerize full-stack apps with Dockerfiles and Multi-stage builds.",
        "portfolio_project": "Containerize a microservice stack using Docker Compose and deploy to ECS or Render."
    },
    "kubernetes": {
        "category": "Cloud & DevOps",
        "suggested_learning": "Learn K8s Deployments, Services, Ingress Controllers, and Helm charts.",
        "portfolio_project": "Deploy a multi-tier resilient app on Minikube with auto-scaling and zero-downtime rollouts."
    },
    "aws": {
        "category": "Cloud Platforms",
        "suggested_learning": "Master AWS core services: EC2, S3, Lambda, DynamoDB, and IAM security policies.",
        "portfolio_project": "Build a serverless image processing API with AWS Lambda, S3 triggers, and DynamoDB."
    },
    "ci/cd": {
        "category": "DevOps",
        "suggested_learning": "Configure automated build, test, and release pipelines in GitHub Actions or GitLab CI.",
        "portfolio_project": "Implement an automated CI/CD pipeline with linters, unit tests, and auto-deployment."
    },
    "redis": {
        "category": "Databases & Caching",
        "suggested_learning": "Study Redis caching patterns, pub/sub messaging, and rate-limiting strategies.",
        "portfolio_project": "Add Redis caching and token bucket rate-limiting to an API to handle 10x traffic spikes."
    },
    "typescript": {
        "category": "Languages",
        "suggested_learning": "Master strict static typing, generics, interfaces, and async handling in TypeScript.",
        "portfolio_project": "Migrate a JavaScript project to TypeScript with strict type checking and zero 'any' types."
    },
    "fastapi": {
        "category": "Backend",
        "suggested_learning": "Learn async Python endpoints, Pydantic validation, dependency injection, and OAuth2.",
        "portfolio_project": "Build a high-performance REST API with FastAPI, SQLAlchemy async, and JWT authentication."
    },
    "graphql": {
        "category": "Backend & APIs",
        "suggested_learning": "Understand GraphQL schemas, queries, mutations, resolvers, and N+1 query optimization.",
        "portfolio_project": "Build a GraphQL API layer aggregating third-party microservices into a unified query interface."
    },
    "pytorch": {
        "category": "Data & AI",
        "suggested_learning": "Learn PyTorch tensors, autograd, neural networks, transfer learning, and model evaluation.",
        "portfolio_project": "Fine-tune a pretrained vision or text transformer model and serve it via an API endpoint."
    },
    "postgresql": {
        "category": "Databases",
        "suggested_learning": "Master complex SQL joins, index strategies, query plan analysis (EXPLAIN ANALYZE), and transactions.",
        "portfolio_project": "Optimize a slow database schema with indexing, partitioning, and complex multi-table analytical views."
    }
}

DEFAULT_GAP_TEMPLATE = {
    "category": "Core Engineering",
    "suggested_learning": "Study official documentation, architecture best practices, and hands-on tutorials.",
    "portfolio_project": "Build a target mini-project integrating this skill with measurable unit test coverage."
}
