import { useEffect, useMemo, useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import InterviewSetup from "./pages/InterviewSetup";
import MockInterview from "./pages/MockInterview";

import "./App.css";

const APP_NAME = "InterviewAI";
const PLATFORM_NAME = "AI Interview Preparation Platform";
const OWNER_NAME = "Aman Mishra";

/* =========================================================
   HELPERS
   ========================================================= */

function getStoredUser() {
  try {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return null;
    }

    return JSON.parse(savedUser);
  } catch (error) {
    console.error("Unable to read stored user:", error);
    return null;
  }
}

function getInterviewHistory() {
  try {
    const history = localStorage.getItem("interviewHistory");

    if (!history) {
      return [];
    }

    const parsedHistory = JSON.parse(history);

    return Array.isArray(parsedHistory) ? parsedHistory : [];
  } catch (error) {
    console.error("Unable to read interview history:", error);
    return [];
  }
}

function getInitialPage() {
  const hash = window.location.hash.replace("#", "");

  const validPages = [
    "login",
    "register",
    "dashboard",
    "progress",
    "interview-setup",
    "mock-interview",
  ];

  if (validPages.includes(hash)) {
    return hash;
  }

  const token = localStorage.getItem("access_token");

  return token ? "dashboard" : "login";
}

/* =========================================================
   APP
   ========================================================= */

function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [user, setUser] = useState(getStoredUser);
  const [interviewHistory, setInterviewHistory] = useState(
    getInterviewHistory
  );

  /* =======================================================
     NAVIGATION
     ======================================================= */

  const navigate = (page) => {
    setCurrentPage(page);
    window.location.hash = page;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const page = getInitialPage();
      setCurrentPage(page);
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  /* =======================================================
     REFRESH HISTORY
     ======================================================= */

  useEffect(() => {
    const refreshHistory = () => {
      setInterviewHistory(getInterviewHistory());
    };

    window.addEventListener("storage", refreshHistory);
    window.addEventListener("focus", refreshHistory);

    return () => {
      window.removeEventListener("storage", refreshHistory);
      window.removeEventListener("focus", refreshHistory);
    };
  }, []);

  /* =======================================================
     AUTHENTICATION
     ======================================================= */

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    navigate("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    setUser(null);
    setInterviewHistory([]);

    navigate("login");
  };

  /* =======================================================
     INTERVIEW COMPLETION
     ======================================================= */

  const handleInterviewComplete = () => {
    setInterviewHistory(getInterviewHistory());
  };

  /* =======================================================
     STATISTICS
     ======================================================= */

  const statistics = useMemo(() => {
    const history = interviewHistory;

    const completed = history.length;

    let averageScore = 0;

    if (completed > 0) {
      const scores = history
        .map((item) => {
          const score =
            Number(item.score) ||
            Number(item.percentage) ||
            Number(item.totalScore) ||
            0;

          return score;
        })
        .filter((score) => Number.isFinite(score));

      if (scores.length > 0) {
        averageScore =
          scores.reduce((total, score) => total + score, 0) /
          scores.length;
      }
    }

    const skills = new Set();

    history.forEach((item) => {
      if (item.role) {
        skills.add(item.role);
      }

      if (item.type) {
        skills.add(item.type);
      }

      if (Array.isArray(item.skills)) {
        item.skills.forEach((skill) => {
          if (skill) {
            skills.add(skill);
          }
        });
      }
    });

    return {
      completed,
      averageScore: Math.round(averageScore),
      skillsPracticed: skills.size,
    };
  }, [interviewHistory]);

  /* =========================================================
     AUTH PAGES
     ========================================================= */

  if (currentPage === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => navigate("register")}
      />
    );
  }

  if (currentPage === "register") {
    return (
      <Register
        onRegister={(registeredUser) => {
          if (registeredUser) {
            setUser(registeredUser);
          }

          navigate("login");
        }}
        onSwitchToLogin={() => navigate("login")}
      />
    );
  }

  /* =========================================================
     INTERVIEW SETUP
     ========================================================= */

  if (currentPage === "interview-setup") {
    return (
      <InterviewSetup
        onBack={() => navigate("dashboard")}
        onStartInterview={() => navigate("mock-interview")}
      />
    );
  }

  /* =========================================================
     MOCK INTERVIEW
     ========================================================= */

  if (currentPage === "mock-interview") {
    return (
      <MockInterview
        onExit={() => {
          handleInterviewComplete();
          navigate("dashboard");
        }}
        onComplete={() => {
          handleInterviewComplete();
          navigate("dashboard");
        }}
      />
    );
  }

  /* =========================================================
     COMMON NAVBAR
     ========================================================= */

  const Navbar = ({ activePage }) => {
    return (
      <header className="app-header">
        <div className="navbar">
          {/* LEFT - BRAND */}
          <button
            type="button"
            className="nav-brand"
            onClick={() => navigate("dashboard")}
            aria-label="Go to dashboard"
          >
            <div className="logo-mark">AI</div>

            <div className="logo-text">
              {APP_NAME}
            </div>
          </button>

          {/* CENTER - NAVIGATION */}
          <nav className="nav-links">
            <button
              type="button"
              className={
                activePage === "dashboard"
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => navigate("dashboard")}
            >
              Dashboard
            </button>

            <button
              type="button"
              className={
                activePage === "progress"
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => navigate("progress")}
            >
              Progress
            </button>

            <button
              type="button"
              className={
                activePage === "interview-setup"
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => navigate("interview-setup")}
            >
              Practice
            </button>
          </nav>

          {/* RIGHT - USER */}
          <div className="nav-user">
            <div className="avatar">
              {user?.name
                ? user.name.charAt(0).toUpperCase()
                : "A"}
            </div>

            <span className="user-name">
              {user?.name || OWNER_NAME}
            </span>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </header>
    );
  };

  /* =========================================================
     PROGRESS PAGE
     ========================================================= */

  if (currentPage === "progress") {
    return (
      <div className="app">
        <Navbar activePage="progress" />

        <main className="progress-page">
          <div className="progress-container">

            <div className="progress-header">
              <div className="section-label">
                YOUR PERFORMANCE
              </div>

              <h1 className="section-title">
                Track your interview progress
              </h1>

              <p className="section-subtitle">
                Review your practice activity and keep
                improving your interview skills.
              </p>
            </div>

            {/* PROGRESS STATS */}
            <div className="progress-stats">

              <div className="progress-panel">
                <div className="progress-panel-label">
                  INTERVIEWS
                </div>

                <strong className="stat-value">
                  {statistics.completed}
                </strong>

                <div className="stat-label">
                  Interviews Completed
                </div>
              </div>

              <div className="progress-panel">
                <div className="progress-panel-label">
                  PERFORMANCE
                </div>

                <strong className="stat-value">
                  {statistics.averageScore}%
                </strong>

                <div className="stat-label">
                  Average Score
                </div>
              </div>

              <div className="progress-panel">
                <div className="progress-panel-label">
                  SKILLS
                </div>

                <strong className="stat-value">
                  {statistics.skillsPracticed}
                </strong>

                <div className="stat-label">
                  Skills Practiced
                </div>
              </div>

              <div className="progress-panel">
                <div className="progress-panel-label">
                  STATUS
                </div>

                <strong className="stat-value">
                  {statistics.completed > 0
                    ? "Active"
                    : "Start"}
                </strong>

                <div className="stat-label">
                  Practice Status
                </div>
              </div>

            </div>

            {/* PROGRESS CONTENT */}
            <div className="progress-content">

              <div className="progress-panel">
                <div className="progress-panel-label">
                  PERFORMANCE
                </div>

                <h2>Interview activity</h2>

                {statistics.completed === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">
                      🎤
                    </div>

                    <h3>No interviews yet</h3>

                    <p>
                      Complete your first mock interview
                      to start building your progress.
                    </p>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() =>
                        navigate("interview-setup")
                      }
                    >
                      Start Your First Interview
                    </button>
                  </div>
                ) : (
                  <div className="activity-list">
                    {interviewHistory
                      .slice()
                      .reverse()
                      .slice(0, 8)
                      .map((item, index) => (
                        <div
                          className="activity-item"
                          key={
                            item.id ||
                            item.timestamp ||
                            index
                          }
                        >
                          <div>
                            <strong>
                              {item.role ||
                                "Mock Interview"}
                            </strong>

                            <span>
                              {item.difficulty ||
                                item.type ||
                                "Interview Practice"}
                            </span>
                          </div>

                          <strong>
                            {Number(item.score) ||
                              Number(item.percentage) ||
                              0}
                            %
                          </strong>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className="progress-panel">
                <div className="progress-panel-label">
                  NEXT STEPS
                </div>

                <h2>Keep improving</h2>

                <div className="recommendation">
                  <h3>
                    Practice consistently
                  </h3>

                  <p>
                    Regular mock interviews help you
                    become more confident.
                  </p>
                </div>

                <div className="recommendation">
                  <h3>
                    Improve your answers
                  </h3>

                  <p>
                    Focus on clear, structured and
                    concise responses.
                  </p>
                </div>

                <div className="recommendation">
                  <h3>
                    Challenge yourself
                  </h3>

                  <p>
                    Gradually increase the difficulty
                    of your practice sessions.
                  </p>
                </div>
              </div>

            </div>

            {/* ACTION */}
            <div style={{ marginTop: "30px" }}>
              <button
                type="button"
                className="primary-button"
                onClick={() =>
                  navigate("interview-setup")
                }
              >
                Start New Interview
              </button>
            </div>

          </div>
        </main>

        <footer className="app-footer">
          <strong>{APP_NAME}</strong>
          {" — "}
          {PLATFORM_NAME} by {OWNER_NAME}
        </footer>
      </div>
    );
  }

  /* =========================================================
     DASHBOARD
     ========================================================= */

  return (
    <div className="app">
      <Navbar activePage="dashboard" />

      <main className="dashboard-page">
        <div className="dashboard-container">

          {/* HERO */}
          <section className="dashboard-hero">

            <div className="dashboard-hero-content">

              <div className="dashboard-welcome">
                {PLATFORM_NAME}
              </div>

              <h1 className="dashboard-title">
                Prepare smarter.
                <span>
                  Interview better.
                </span>
              </h1>

              <p className="dashboard-description">
                Welcome back,{" "}
                <strong>
                  {user?.name || OWNER_NAME}
                </strong>
                . Practice realistic interview questions,
                improve your answers and build confidence
                with AI-powered interview preparation.
              </p>

              <div className="dashboard-actions">

                <button
                  type="button"
                  className="primary-button"
                  onClick={() =>
                    navigate("interview-setup")
                  }
                >
                  Start Mock Interview
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    navigate("progress")
                  }
                >
                  View Progress
                </button>

              </div>

            </div>

            {/* AI COACH CARD */}
            <div className="hero-card">
              <div className="ai-coach-card">

                <div className="ai-icon-large">
                  AI
                </div>

                <div className="ai-coach-content">
                  <div className="section-label">
                    AI INTERVIEW COACH
                  </div>

                  <h2>
                    Ready for your next challenge?
                  </h2>

                  <p>
                    Simulate an interview and practice
                    answering questions like a real
                    candidate.
                  </p>
                </div>

                <div className="ai-ready">
                  <span className="ai-ready-dot"></span>
                  AI Coach Ready
                </div>

              </div>
            </div>

          </section>

          {/* STATS */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">
                🎯
              </div>

              <p className="stat-value">
                {statistics.completed}
              </p>

              <span className="stat-label">
                Interviews Completed
              </span>

              <p className="stat-description">
                Completed practice sessions
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                ⭐
              </div>

              <p className="stat-value">
                {statistics.averageScore}%
              </p>

              <span className="stat-label">
                Average Score
              </span>

              <p className="stat-description">
                Based on your completed sessions
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                🧠
              </div>

              <p className="stat-value">
                {statistics.skillsPracticed}
              </p>

              <span className="stat-label">
                Skills Practiced
              </span>

              <p className="stat-description">
                Roles and interview types explored
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                🚀
              </div>

              <p className="stat-value">
                {statistics.completed > 0
                  ? "Active"
                  : "Ready"}
              </p>

              <span className="stat-label">
                Practice Status
              </span>

              <p className="stat-description">
                {statistics.completed > 0
                  ? "Keep building your momentum"
                  : "Start your first interview"}
              </p>
            </div>

          </section>

          {/* PRACTICE */}
          <section className="section">

            <div className="section-heading">
              <div>
                <div className="section-label">
                  PRACTICE
                </div>

                <h2 className="section-title">
                  Build interview confidence
                </h2>

                <p className="section-subtitle">
                  Choose how you want to prepare today.
                </p>
              </div>
            </div>

            <div className="practice-grid">

              <button
                type="button"
                className="practice-card"
                onClick={() =>
                  navigate("interview-setup")
                }
              >
                <div className="practice-icon">
                  🎤
                </div>

                <h3>
                  Mock Interview
                </h3>

                <p>
                  Take a realistic interview based on
                  your selected role and difficulty.
                </p>

                <span>
                  Start Practice →
                </span>
              </button>

              <button
                type="button"
                className="practice-card"
                onClick={() =>
                  navigate("progress")
                }
              >
                <div className="practice-icon">
                  📊
                </div>

                <h3>
                  Track Progress
                </h3>

                <p>
                  Review your completed interviews and
                  monitor your improvement.
                </p>

                <span>
                  View Progress →
                </span>
              </button>

              <button
                type="button"
                className="practice-card"
                onClick={() =>
                  navigate("interview-setup")
                }
              >
                <div className="practice-icon">
                  🧩
                </div>

                <h3>
                  Customize Practice
                </h3>

                <p>
                  Select your role, difficulty, interview
                  type and number of questions.
                </p>

                <span>
                  Customize →
                </span>
              </button>

            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="section">

            <div className="section-heading">
              <div>
                <div className="section-label">
                  HOW IT WORKS
                </div>

                <h2 className="section-title">
                  Your interview preparation,
                  simplified
                </h2>
              </div>
            </div>

            <div className="steps-grid">

              <div className="step-card">
                <div className="step-number">
                  01
                </div>

                <h3>
                  Choose your interview
                </h3>

                <p>
                  Select the role, difficulty and
                  interview format you want to practice.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">
                  02
                </div>

                <h3>
                  Answer questions
                </h3>

                <p>
                  Respond to realistic interview
                  questions in a focused environment.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">
                  03
                </div>

                <h3>
                  Review performance
                </h3>

                <p>
                  Use your practice history to understand
                  your progress.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">
                  04
                </div>

                <h3>
                  Improve and repeat
                </h3>

                <p>
                  Practice regularly and build
                  confidence with every session.
                </p>
              </div>

            </div>
          </section>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="app-footer">
        <strong>{APP_NAME}</strong>
        {" — "}
        {PLATFORM_NAME} by {OWNER_NAME}
      </footer>
    </div>
  );
}

export default App;