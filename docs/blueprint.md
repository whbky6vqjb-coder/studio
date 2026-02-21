# **App Name**: repo-lens.ai

## Core Features:

- Secure Repository Ingestion: Enable users to securely submit GitHub repository URLs or upload ZIP files for analysis, incorporating safeguards such as size limits and timeout mechanisms to prevent abuse and ensure efficient processing.
- Intelligent AI Code Analysis Engine: Utilize AWS Bedrock with Claude Opus 4.6 as a core tool, implementing a structured workflow including static code analysis, intelligent file chunking, and contextual feeding to the LLM to extract comprehensive insights and patterns from the codebase.
- Comprehensive Analysis Reporting: Generate detailed, professional-grade reports from AI outputs, covering executive summaries, architectural patterns, security vulnerabilities, code quality metrics, test coverage estimations, performance bottlenecks, and consolidated scores across key technical dimensions (Maintainability, Security, Scalability, Production Readiness).
- Actionable Recommendation Engine: Provide concrete, prioritized, and actionable suggestions derived from the AI analysis, designed to guide senior developers, CTOs, and technical investors in improving and optimizing their codebases.
- User Authentication & Personalized Dashboard: Implement robust user authentication (via Clerk or Cognito) and a premium SaaS dashboard for users to register, log in, view their analysis history, manage submitted projects, and access their reports securely.
- Credit-Based Billing System: Integrate a credit system where each analysis consumes a specified number of credits, including a limited free tier and seamless Stripe integration for users to purchase additional credits and manage their billing history.
- Ephemeral Secure File Processing: Store uploaded repository files temporarily and securely in an AWS S3 sandboxed environment for analysis, ensuring automatic and auditable deletion post-processing to maintain data privacy and security.

## Style Guidelines:

- Primary Color: Dark Grey (#333333). Provides a sophisticated look.
- Background Color: Light Grey (#D3D3D3). Offers a clean and modern backdrop, enhancing readability.
- Accent Color: White (#FFFFFF). Highlights important interactive elements and text.
- Headline and Body Font: 'Roboto' (sans-serif). A clean, modern typeface ensuring readability and aligns with a tech-focused aesthetic.
- Minimalist icons reflecting code and analysis themes. Crisp, vector-based design to integrate seamlessly with the dark theme.
- Clean layout with clear data visualization, card-based modules, and streamlined navigation for a premium SaaS experience.
- Subtle animations for state changes and interactive elements, enhancing user experience without distraction.