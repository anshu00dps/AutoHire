# JobFlow AI

## Vision

JobFlow AI is an AI-powered career assistant that helps users discover
relevant jobs, evaluate opportunities, tailor application documents,
automate repetitive tasks, and manage the complete job application
lifecycle using local Large Language Models (LLMs).

The platform is built around **AI Agents**, **LangGraph workflows**, and
**Ollama** for local model inference. It is designed as a
production-grade AI system rather than a simple automation script.

------------------------------------------------------------------------

# Goals

-   Build a modular multi-agent AI platform.
-   Run all LLM inference locally using Ollama.
-   Keep users in control by requiring approval before final submission.
-   Create a reusable architecture that can be extended with additional
    agents.
-   Showcase production AI engineering practices.

------------------------------------------------------------------------

# Core Features

## Job Discovery

-   Search jobs from multiple supported career portals.
-   Normalize and deduplicate listings.
-   Filter by role, experience, location, salary, and skills.

## Job Matching

-   Compare each Job Description (JD) with the user's resume.
-   Calculate a compatibility score.
-   Identify strengths and missing skills.

## Resume Tailoring

-   Generate ATS-friendly resume variants.
-   Reorder existing experience.
-   Highlight relevant projects.
-   Never fabricate experience.

## Cover Letter Generation

-   Create personalized cover letters.
-   Customize tone and content based on the company and role.

## Browser Automation

-   Automatically fill application forms.
-   Upload resumes and cover letters.
-   Generate answers for application questions.
-   Pause for user approval before submission.

## Application Tracking

-   Track applications, interviews, offers, and rejections.
-   Store tailored resumes and application history.

## Analytics

-   Dashboard for applications.
-   Match scores.
-   Missing skills.
-   Interview conversion.
-   Application trends.

------------------------------------------------------------------------

# Technology Stack

## AI

-   Ollama
-   LangGraph
-   LangChain
-   Instructor (Structured Outputs)

## Models

-   Qwen3:8B
-   nomic-embed-text
-   Qwen2.5-VL (Future)

## Backend

-   Python 3.12+
-   FastAPI
-   SQLAlchemy
-   Alembic

## Database

-   PostgreSQL
-   Redis

## Browser Automation

-   Playwright

## Parsing

-   PyMuPDF
-   pdfplumber
-   BeautifulSoup
-   lxml

## Deployment

-   Docker
-   Docker Compose

------------------------------------------------------------------------

# High Level Architecture (HLD)

``` text
                        User
                          │
                Web / Mobile Dashboard
                          │
                    FastAPI Backend
                          │
                 LangGraph Orchestrator
                          │
      ┌───────────┬───────────┬────────────┐
      │           │           │            │
 Search Agent  Match Agent Resume Agent Apply Agent
      │           │           │            │
      └───────────┴───────────┴────────────┘
                          │
                     Ollama Server
                          │
                 Local LLM + Embeddings
                          │
                PostgreSQL + Redis
```

------------------------------------------------------------------------

# Agent Architecture

-   Planner Agent
-   Job Search Agent
-   Job Matching Agent
-   Resume Agent
-   Cover Letter Agent
-   Browser Automation Agent
-   Application Tracker Agent
-   Analytics Agent

Each agent has: - Goal - Tools - Memory - Structured outputs -
Independent prompts

------------------------------------------------------------------------

# Backend Architecture

``` text
app/
├── api/
├── agents/
├── workflows/
├── browser/
├── llm/
├── prompts/
├── parsers/
├── services/
├── tools/
├── database/
├── memory/
├── models/
├── utils/
└── config.py
```

------------------------------------------------------------------------

# Workflow

1.  User enters preferences.
2.  Search Agent collects jobs.
3.  Match Agent scores opportunities.
4.  Resume Agent generates tailored resume.
5.  Cover Letter Agent creates application letter.
6.  Browser Agent fills forms.
7.  User approves submission.
8.  Tracker Agent records the application.
9.  Analytics updates dashboard.

------------------------------------------------------------------------

# Frontend Design

## Pages

### Dashboard

-   Application summary
-   AI insights
-   Recent activity
-   Match statistics

### Job Explorer

-   Search jobs
-   Filter jobs
-   AI compatibility score
-   Save opportunities

### Job Details

-   Job description
-   Match analysis
-   Missing skills
-   Tailored resume preview
-   Cover letter preview

### Resume Manager

-   Upload resumes
-   Generate variants
-   Compare versions

### Applications

-   Applied jobs
-   Status timeline
-   Notes
-   Interview reminders

### Analytics

-   Match score trends
-   Application conversion
-   Skills gap analysis
-   Company insights

### Settings

-   Ollama configuration
-   Model selection
-   Prompt settings
-   User profile

------------------------------------------------------------------------

# Database

## Jobs

-   id
-   company
-   role
-   location
-   salary
-   source
-   description
-   score
-   status

## Applications

-   id
-   job_id
-   resume_version
-   applied_at
-   status
-   notes

## Resume Versions

-   id
-   name
-   created_at
-   file_path

------------------------------------------------------------------------

# Future Roadmap

-   Multi-user support
-   Email integration
-   Recruiter outreach
-   Semantic search using embeddings
-   Interview preparation
-   AI coaching
-   Plugin architecture
-   Model benchmarking
-   Voice assistant
-   Mobile application

------------------------------------------------------------------------

# Success Criteria

-   Modular and maintainable architecture.
-   Production-grade AI workflows.
-   Local LLM execution through Ollama.
-   Human-in-the-loop safety for submissions.
-   Strong portfolio project demonstrating AI Engineering, backend
    development, browser automation, and agent orchestration.
