import { useState } from "react";

function InterviewSetup({ onBack }) {
  const [role, setRole] = useState("Software Engineer");
  const [difficulty, setDifficulty] = useState("Medium");
  const [type, setType] = useState("Mixed");
  const [questionCount, setQuestionCount] = useState("5");
  const [isStarting, setIsStarting] = useState(false);

  const roles = [
    "Software Engineer",
    "Data Scientist",
    "Frontend Developer",
    "Backend Developer",
    "AI / ML Engineer",
    "Cloud Engineer",
  ];

  const difficulties = [
    {
      name: "Easy",
      description: "Good for beginners",
      icon: "🌱",
    },
    {
      name: "Medium",
      description: "Realistic interview level",
      icon: "⚡",
    },
    {
      name: "Hard",
      description: "Challenging questions",
      icon: "🔥",
    },
  ];

  const interviewTypes = [
    {
      name: "Technical",
      description: "Technical and coding questions",
      icon: "💻",
    },
    {
      name: "Behavioral",
      description: "HR and behavioral questions",
      icon: "🧠",
    },
    {
      name: "Mixed",
      description: "Technical + behavioral",
      icon: "🚀",
    },
  ];

  const handleStart = () => {
    setIsStarting(true);

    const interviewConfig = {
      role,
      difficulty,
      type,
      questionCount: Number(questionCount),
      startedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "interviewConfig",
      JSON.stringify(interviewConfig)
    );

    // Reset previous interview data
    localStorage.removeItem("interviewAnswers");
    localStorage.removeItem("interviewResult");

    // Navigate to mock interview
    window.location.hash = "mock-interview";

    // Reload so App.jsx detects the new route
    window.location.reload();
  };

  return (
    <div className="interview-page">

      <div className="interview-container">

        {/* Back Button */}

        <button
          className="back-button"
          onClick={onBack}
          type="button"
        >
          ← Back to Dashboard
        </button>


        {/* Header */}

        <div className="interview-header">

          <div className="section-label">
            MOCK INTERVIEW
          </div>

          <h1>
            Set up your interview
          </h1>

          <p>
            Customize your interview session before
            you begin practicing with InterviewAI.
          </p>

        </div>


        {/* Main Setup Card */}

        <div className="setup-card">

          {/* Target Role */}

          <div className="setup-group">

            <label>
              Target Role
            </label>

            <p className="setup-description">
              What role are you preparing for?
            </p>

            <div className="option-grid role-grid">

              {roles.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`option ${
                    role === item ? "active" : ""
                  }`}
                  onClick={() => setRole(item)}
                >
                  {item}

                  {role === item && (
                    <span className="option-check">
                      ✓
                    </span>
                  )}
                </button>
              ))}

            </div>

          </div>


          {/* Difficulty */}

          <div className="setup-group">

            <label>
              Difficulty
            </label>

            <p className="setup-description">
              Choose how challenging you want the interview
              to be.
            </p>

            <div className="option-grid">

              {difficulties.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`option option-with-icon ${
                    difficulty === item.name ? "active" : ""
                  }`}
                  onClick={() => setDifficulty(item.name)}
                >
                  <span className="option-icon">
                    {item.icon}
                  </span>

                  <span className="option-content">
                    <strong>
                      {item.name}
                    </strong>

                    <small>
                      {item.description}
                    </small>
                  </span>

                  {difficulty === item.name && (
                    <span className="option-check">
                      ✓
                    </span>
                  )}
                </button>
              ))}

            </div>

          </div>


          {/* Interview Type */}

          <div className="setup-group">

            <label>
              Interview Type
            </label>

            <p className="setup-description">
              Select the type of questions you want to
              practice.
            </p>

            <div className="option-grid">

              {interviewTypes.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`option option-with-icon ${
                    type === item.name ? "active" : ""
                  }`}
                  onClick={() => setType(item.name)}
                >
                  <span className="option-icon">
                    {item.icon}
                  </span>

                  <span className="option-content">
                    <strong>
                      {item.name}
                    </strong>

                    <small>
                      {item.description}
                    </small>
                  </span>

                  {type === item.name && (
                    <span className="option-check">
                      ✓
                    </span>
                  )}
                </button>
              ))}

            </div>

          </div>


          {/* Question Count */}

          <div className="setup-group">

            <label htmlFor="questionCount">
              Number of Questions
            </label>

            <p className="setup-description">
              Choose how many questions you want to answer.
            </p>

            <select
              id="questionCount"
              value={questionCount}
              onChange={(e) =>
                setQuestionCount(e.target.value)
              }
              className="question-select"
            >
              <option value="3">
                3 Questions
              </option>

              <option value="5">
                5 Questions
              </option>

              <option value="10">
                10 Questions
              </option>
            </select>

          </div>


          {/* Interview Summary */}

          <div className="setup-summary">

            <div className="summary-header">

              <div>
                <span className="summary-label">
                  YOUR INTERVIEW
                </span>

                <h3>
                  Interview Summary
                </h3>
              </div>

              <div className="summary-icon">
                🎯
              </div>

            </div>


            <div className="summary-grid">

              <div className="summary-item">

                <span>
                  Target Role
                </span>

                <strong>
                  {role}
                </strong>

              </div>


              <div className="summary-item">

                <span>
                  Difficulty
                </span>

                <strong>
                  {difficulty}
                </strong>

              </div>


              <div className="summary-item">

                <span>
                  Interview Type
                </span>

                <strong>
                  {type}
                </strong>

              </div>


              <div className="summary-item">

                <span>
                  Questions
                </span>

                <strong>
                  {questionCount}
                </strong>

              </div>

            </div>

          </div>


          {/* Start Interview */}

          <button
            className="start-interview-btn"
            onClick={handleStart}
            disabled={isStarting}
            type="button"
          >
            {isStarting
              ? "Starting Interview..."
              : "Start Interview →"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default InterviewSetup;