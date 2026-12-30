****# AI Resume Analyzer — Smart Career Engine

An AI-powered resume analysis platform built using the MERN stack that helps job seekers evaluate their resumes against job descriptions, identify skill gaps, and prepare for interviews with personalized recommendations.

## 🌐 Live Demo

- **Frontend:** https://ai-resume-analyzer-app-five.vercel.app/
- **Backend:** https://ai-build-project-backend.onrender.com/

## ✨ Features

### 👤 User Features

- 📄 **Resume Upload:** Upload your resume in PDF format.
- 🤖 **AI-Powered Analysis:** Analyze resume content against a job description.
- 📊 **Resume Match Score:** Get a match score to understand how well your profile aligns with a target role.
- 🧠 **Skill Gap Analysis:** Identify missing or underrepresented skills.
- 💻 **Technical Interview Questions:** Generate role-relevant technical questions.
- 🎯 **Behavioral Interview Questions:** Practice behavioral interview questions.
- 📅 **7-Day Preparation Plan:** Get a structured plan to improve your interview readiness.
- 🔐 **Authentication:** Secure authentication using HTTP-only cookies.
- 👤 **Profile Management:** Manage your personal profile and profile image.
- 📋 **Analysis History:** Access previously generated resume analysis reports.

### 🛡️ Admin Panel

- 📊 **Admin Dashboard:** View important platform statistics.
- 👥 **User Management:** View and manage registered users.
- 🚫 **Block / Unblock Users:** Control user access to the application.
- 📈 **Average Resume Match Score:** Calculate the average match score across generated reports.
- 📄 **Total Resume Analysis:** Track the total number of generated analysis reports.
- 📊 **Platform Activity:** Monitor total users, total analyses, and blocked users.

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Context API
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- MVC Architecture

### AI & Integrations
- Google Gemini API
- Zod for validation
- Multer for PDF uploads
- Cloudinary for profile image storage
- Resend for email integration

## ⚙️ How It Works

1. Register or log in to your account.
2. Upload your resume in PDF format.
3. Enter the target job description and relevant details.
4. The backend extracts resume content and sends the relevant information for AI analysis.
5. Review your resume match score, skill gaps, technical and behavioral interview questions.
6. Follow your personalized 7-day preparation plan.
7. Access your previous analysis reports through your dashboard.

## 🛡️ Admin Panel Workflow

1. Admin logs in using an authorized admin account.
2. Admin accesses the protected dashboard.
3. View total registered users and resume analysis statistics.
4. Manage registered users.
5. Block or unblock user accounts.
6. Monitor the average resume match score across reports.

## 🚀 Getting Started

### Prerequisites

- Node.js
- MongoDB database
- Google Gemini API key

### Installation

Clone the repository:

```bash
git clone https://github.com/Gyanaranjansahu/Ai-built-project.git
cd Ai-built-project
```

Install dependencies in the frontend and backend directories:

```bash
npm install
```

Run `npm install` inside each directory that contains its own `package.json`.

### Environment Variables

Configure your backend environment variables in a `.env` file.

Add the required values for:

- MongoDB connection
- Google Gemini API
- JWT authentication
- Frontend URL
- Cloudinary credentials
- Email service configuration

### Run the Application

## 🎯 Project Objective

The goal of this project is to make resume improvement and interview preparation more accessible by combining AI-powered resume analysis with practical, personalized career guidance.

The platform also provides an admin interface to manage users and monitor application activity.

## 👨‍💻 Author

**Gyanaranjan Sahu**

- GitHub: https://github.com/Gyanaranjansahu

---

⭐ If you find this project interesting, consider giving the repository a star!****
