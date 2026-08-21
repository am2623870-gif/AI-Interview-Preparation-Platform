# AI Interview Preparation Platform

**AI Interview Preparation Platform by Aman Mishra**

A modern full-stack interview preparation platform designed to help candidates practice technical, behavioral, and mixed interview scenarios through an interactive web application.

The platform provides interview configuration, question-based mock interviews, answer submission, performance scoring, interview history, and progress tracking through a React frontend and Flask backend.

---

## 🚀 Project Overview

The **AI Interview Preparation Platform** is a full-stack web application developed to simulate an interview preparation environment.

Users can:

* Create an account and log in
* Access a personalized dashboard
* Configure mock interviews
* Select an interview role
* Select interview difficulty
* Select interview type
* Choose the number of questions
* Answer interview questions
* Receive answer evaluation
* Complete mock interview sessions
* Review interview performance
* Track interview history and progress

The application is designed with a clean, responsive interface and a modular frontend/backend architecture.

---

## ✨ Features

### 🔐 Authentication

* User registration
* User login
* Token-based authentication
* Persistent user information
* Logout functionality

### 🎯 Interview Setup

Users can configure an interview session based on:

* Target role
* Difficulty level
* Interview type
* Number of questions

Supported interview types include:

* Technical
* Behavioral
* Mixed

### 🎤 Mock Interview

The mock interview system provides:

* Question-by-question interview flow
* Answer input
* Character counter
* Answer submission
* Feedback display
* Question progression
* Final interview results

The current implementation includes a local evaluation mechanism for demonstration purposes.

### 📊 Dashboard

The dashboard provides an overview of interview activity, including:

* Interviews completed
* Average score
* Performance improvement
* Skills practiced

### 📈 Progress Tracking

The progress section is designed to help users monitor their interview preparation and identify areas that require additional practice.

### 💾 Local Interview History

Completed interview information is stored locally in the browser and used to populate dashboard statistics and progress information.

---

## 🛠️ Technology Stack

### Frontend

* React
* Vite
* JavaScript
* HTML5
* CSS3
* Local Storage API

### Backend

* Python
* Flask
* Flask-CORS
* Flask-JWT-Extended
* SQLAlchemy
* SQLite

### Development Tools

* Visual Studio Code
* Git
* GitHub
* npm
* Python virtual environment

---

## 📁 Project Structure

```text
AI-Interview-Preparation-Platform/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── extensions.py
│   ├── requirements.txt
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── interview.py
│   │
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   └── interview.py
│   │
│   └── interview_platform.db
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── InterviewSetup.jsx
│   │   │   └── MockInterview.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── database/
├── docs/
├── .gitignore
└── README.md
```

> The repository may also contain legacy/backup source files from earlier development iterations. These should be reviewed before the final repository cleanup.

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/AI-Interview-Preparation-Platform.git
cd AI-Interview-Preparation-Platform
```

---

## 🐍 Backend Setup

Move into the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python3 -m venv venv
```

Activate the environment:

### macOS / Linux

```bash
source venv/bin/activate
```

### Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask backend:

```bash
python app.py
```

The backend will normally run on:

```text
http://127.0.0.1:5000
```

---

## ⚛️ Frontend Setup

Open a new terminal and move into the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The Vite development server will normally be available at:

```text
http://localhost:5173
```

---

## 🔄 Running the Complete Application

Run the backend:

```bash
cd backend
source venv/bin/activate
python app.py
```

Then open another terminal and run:

```bash
cd frontend
npm run dev
```

Open the frontend URL provided by Vite in your browser.

---

## 🧭 Application Flow

```text
Registration
     ↓
Login
     ↓
Dashboard
     ↓
Interview Setup
     ↓
Choose Role / Difficulty / Type
     ↓
Select Question Count
     ↓
Mock Interview
     ↓
Submit Answers
     ↓
Receive Evaluation
     ↓
Complete Interview
     ↓
Review Progress
```

---

## 🧠 Interview Types

### Technical

Focuses on programming and computer science concepts such as:

* Data structures
* Algorithms
* Databases
* APIs
* Object-oriented programming
* Software development concepts

### Behavioral

Focuses on common HR and behavioral interview scenarios such as:

* Self-introduction
* Teamwork
* Problem solving
* Strengths
* Challenges
* Career goals

### Mixed

Combines technical and behavioral interview questions to provide a broader mock interview experience.

---

## 📊 Performance Tracking

The dashboard calculates statistics from completed interview history.

Current tracked metrics include:

* Total completed interviews
* Average interview score
* Performance improvement
* Interview types practiced

The progress page provides additional guidance for continued interview practice.

---

## 🔒 Security and Configuration

Before publishing the repository:

* Do not commit API keys or secret credentials.
* Do not commit production passwords.
* Do not commit private authentication tokens.
* Do not commit unnecessary virtual environments.
* Do not commit `node_modules`.
* Do not commit generated build files unless specifically required.
* Review the SQLite database before publishing it.

Environment-specific secrets should be stored using environment variables rather than hard-coded in source files.

---

## 🧪 Testing

Before pushing the project to GitHub, verify:

### Frontend

```bash
npm install
npm run dev
```

Check:

* Registration
* Login
* Dashboard
* Interview setup
* Mock interview
* Answer submission
* Interview completion
* Progress page
* Logout

### Backend

Start Flask and verify:

* Authentication endpoints
* Registration endpoint
* Login endpoint
* Interview endpoints
* Database connectivity

---

## 📌 Current Implementation Status

| Component                | Status                  |
| ------------------------ | ----------------------- |
| React frontend           | ✅ Implemented           |
| Vite setup               | ✅ Implemented           |
| Flask backend            | ✅ Implemented           |
| User registration        | ✅ Implemented           |
| User login               | ✅ Implemented           |
| Dashboard                | ✅ Implemented           |
| Interview setup          | ✅ Implemented           |
| Technical interviews     | ✅ Implemented           |
| Behavioral interviews    | ✅ Implemented           |
| Mixed interviews         | ✅ Implemented           |
| Mock interview flow      | ✅ Implemented           |
| Answer evaluation        | ✅ Local/demo evaluation |
| Interview history        | ✅ Implemented           |
| Progress dashboard       | ✅ Implemented           |
| Production AI evaluation | 🔄 Future enhancement   |

---

## 🔮 Future Improvements

Potential future enhancements include:

* Integration with a production AI evaluation API
* More advanced answer evaluation
* Speech-to-text interview responses
* Voice-based mock interviews
* Resume-based interview questions
* Personalized interview recommendations
* More detailed skill-level analytics
* Interview history database synchronization
* Deployment to a cloud platform
* Automated testing
* Production-grade authentication and security

---

## 👨‍💻 Author

**Aman Mishra**

Computer Science & Engineering Student
ITER, Siksha 'O' Anusandhan

**Project:** AI Interview Preparation Platform

---

## 📄 License

This project is intended for educational and portfolio purposes.

---

## ⭐ Project Goal

The goal of this project is to build a practical interview preparation platform that combines full-stack web development with intelligent interview practice and performance tracking.

**Practice smarter. Interview better.**
