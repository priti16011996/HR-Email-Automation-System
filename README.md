# AI-Powered HR Outreach Automation Platform

An intelligent HR outreach automation platform built using the **MERN stack** that automates recruiter contact extraction, personalized email generation, and bulk email campaign management using AI.

The platform enables users to upload documents containing HR/recruiter information, manage multiple professional profiles and resumes, generate context-aware personalized emails using AI, and schedule outreach campaigns through Gmail API with reliable background job processing.

## Key Features

### 1. Automated HR Contact Extraction
- Upload PDF, DOCX, and other supported documents.
- Extract recruiter names, email addresses, company names, and relevant contact information.
- Parse and validate extracted email addresses.
- Store extracted contacts in MongoDB.
- Avoid duplicate contacts through validation and deduplication.

### 2. AI-Powered Email Personalization
- Generate personalized recruiter emails using OpenAI and Gemini APIs.
- Create role-specific emails based on job profiles and candidate information.
- Customize email content using uploaded resumes and professional experience.
- Generate different email variations for Backend, Frontend, and MERN Stack Developer roles.
- Support AI provider fallback for improved reliability.

### 3. Multi-Profile Resume Management
- Upload and manage multiple resumes.
- Maintain different professional profiles for different job roles.
- Associate resumes with specific outreach campaigns.
- Dynamically select candidate information while generating personalized emails.

### 4. Gmail Integration
- Integrate Gmail API for sending emails.
- Implement OAuth 2.0 authentication for secure Google account authorization.
- Manage Gmail permissions through access and refresh tokens.
- Send personalized emails through authenticated Gmail accounts.
- Track email delivery and sending status.

### 5. Background Job Processing with Redis
- Use Redis and BullMQ for asynchronous email processing.
- Process large email campaigns without blocking API requests.
- Schedule email delivery.
- Implement retry mechanisms for temporary failures.
- Handle failed jobs and maintain job execution status.
- Support controlled email concurrency and rate limiting.

### 6. Campaign Management
- Create and manage multiple outreach campaigns.
- Select target recruiters and professional profiles.
- Preview and approve AI-generated emails before sending.
- Schedule campaigns for future delivery.
- Track pending, processing, sent, and failed emails.
- Maintain campaign execution history.

### 7. Fault-Tolerant Email Delivery
- Implement retry strategies for temporary failures.
- Handle Gmail API errors and rate limits.
- Use AI provider fallback mechanisms.
- Maintain reliable background job execution.
- Prevent duplicate processing using job-level safeguards.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | OpenAI API, Google Gemini API |
| Authentication | JWT, OAuth 2.0 |
| Email Service | Gmail API |
| Background Jobs | Redis, BullMQ |
| Document Processing | PDF/DOCX Parsing |
| API Communication | REST APIs |
| Development Tools | Git, GitHub, Postman |

## System Architecture

```text
                 React Frontend
                       |
                       |
                Express API Server
                       |
          +------------+------------+
          |            |            |
      Authentication  Contacts   Campaigns
          |            |            |
          +------------+------------+
                       |
                    MongoDB
                       |
          +------------+------------+
          |                         |
    Document Parser            AI Services
          |                  OpenAI / Gemini
          |                         |
          +------------+------------+
                       |
              Personalized Emails
                       |
                User Approval
                       |
                 BullMQ Queue
                       |
                     Redis
                       |
               Background Worker
                       |
                   Gmail API
                       |
              Email Status Tracking
```

## Application Workflow

1. **Upload Documents:** Upload documents containing recruiter and HR contact information.
2. **Extract Contacts:** Parse documents and automatically extract recruiter details.
3. **Manage Profiles:** Upload resumes and configure multiple professional profiles.
4. **Generate Emails:** Use AI to generate personalized emails based on the selected resume, job role, and recruiter information.
5. **Review and Approve:** Preview generated emails and approve them before sending.
6. **Create Campaign:** Select contacts, configure campaign settings, and schedule email delivery.
7. **Queue Processing:** Add approved emails to Redis-backed BullMQ queues.
8. **Send Emails:** Background workers process jobs and send emails through Gmail API.
9. **Track Status:** Monitor email delivery status, failures, retries, and campaign progress.

## Project Structure

```text
ai-hr-outreach/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── context/
│       ├── services/
│       ├── utils/
│       └── App.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   │   ├── ai/
│   │   │   ├── gmail/
│   │   │   └── document/
│   │   ├── queues/
│   │   ├── workers/
│   │   ├── utils/
│   │   └── app.js
│   └── server.js
│
├── .gitignore
├── package.json
└── README.md
```

## Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Google OAuth 2.0
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key

# Frontend
CLIENT_URL=http://localhost:5173
```

Never commit `.env` files, OAuth credentials, API keys, or refresh tokens to GitHub.

## Installation and Setup

### Prerequisites

- Node.js (LTS)
- MongoDB
- Redis
- Google Cloud project with Gmail API enabled
- OpenAI and/or Gemini API credentials

### 1. Clone Repository

```bash
git clone https://github.com/your-username/ai-hr-outreach.git

cd ai-hr-outreach
```

### 2. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Configure Environment

Create the `.env` file and configure MongoDB, Redis, Google OAuth, and AI provider credentials.

### 4. Start Redis

Make sure your Redis server is running.

### 5. Run Backend

```bash
cd server
npm run dev
```

### 6. Run Frontend

```bash
cd client
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## Security Considerations

- JWT-based authentication and protected API routes.
- OAuth 2.0 for Gmail account authorization.
- Secure storage of OAuth tokens.
- Environment-based API credentials.
- Input validation and email address verification.
- Rate limiting to protect API endpoints.
- User approval before sending outreach emails.
- Controlled background job processing to avoid excessive email requests.

## Future Enhancements

- AI-powered recruiter and company matching.
- LinkedIn profile and job description analysis.
- Automated follow-up email generation.
- Email response detection and conversation tracking.
- Advanced campaign analytics and reporting.
- Multi-user workspace and role-based access control.
- AI-based outreach performance optimization.

## Project Objective

The primary objective is to simplify and automate the job application outreach process by combining AI-powered personalization, document intelligence, email automation, and asynchronous processing into a single platform.

**Built to make recruiter outreach smarter, faster, and more efficient.**
