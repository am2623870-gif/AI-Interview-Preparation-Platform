import { useEffect, useState } from "react";

const questionBank = {
  Technical: [
    "Explain the difference between an array and a linked list.",
    "What is the time complexity of binary search?",
    "Explain the concept of object-oriented programming.",
    "What is the difference between SQL and NoSQL databases?",
    "Explain what an API is and how REST APIs work.",
    "What is the difference between a process and a thread?",
    "Explain the purpose of Git in software development.",
    "What is normalization in databases?",
    "Explain the difference between stack and queue.",
    "What is machine learning and how is it different from traditional programming?",
  ],

  Behavioral: [
    "Tell me about yourself.",
    "Why do you want to work in this role?",
    "Tell me about a challenging project you worked on.",
    "Describe a time when you had to solve a difficult problem.",
    "Tell me about a time you worked as part of a team.",
    "Describe a situation where you made a mistake and what you learned from it.",
    "How do you handle pressure or tight deadlines?",
    "What are your greatest strengths?",
    "What is an area you are currently trying to improve?",
    "Where do you see yourself in the next few years?",
  ],

  Mixed: [
    "Tell me about yourself and your technical background.",
    "Explain the difference between an array and a linked list.",
    "Tell me about a challenging project you worked on.",
    "What is the time complexity of binary search?",
    "How do you handle a disagreement with a teammate?",
    "Explain what an API is.",
    "Why are you interested in this position?",
    "What is object-oriented programming?",
    "Describe a technical problem you solved.",
    "What are your greatest strengths?",
  ],
};

function calculateAnswerScore(answerText) {
  const answerLength = answerText.trim().length;

  return Math.min(
    95,
    Math.max(
      55,
      60 + Math.floor(answerLength / 20)
    )
  );
}

function calculateFinalScore(answerList) {
  if (!answerList.length) {
    return 0;
  }

  const total = answerList.reduce(
    (sum, item) => sum + Number(item.score || 0),
    0
  );

  return Math.round(total / answerList.length);
}

function MockInterview() {
  const [config, setConfig] = useState(null);

  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answer, setAnswer] = useState("");

  const [answers, setAnswers] = useState([]);

  const [showFeedback, setShowFeedback] = useState(false);

  const [score, setScore] = useState(null);

  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const savedConfig =
      localStorage.getItem("interviewConfig");

    if (!savedConfig) {
      return;
    }

    try {
      const parsedConfig = JSON.parse(savedConfig);

      setConfig(parsedConfig);

      const bank =
        questionBank[parsedConfig.type] ||
        questionBank.Mixed;

      const questionCount =
        Number(parsedConfig.questionCount) || 5;

      const selectedQuestions = bank.slice(
        0,
        questionCount
      );

      setQuestions(selectedQuestions);
    } catch (error) {
      console.error(
        "Could not load interview configuration",
        error
      );
    }
  }, []);

  const handleSubmitAnswer = () => {
    const trimmedAnswer = answer.trim();

    if (!trimmedAnswer) {
      alert(
        "Please enter an answer before continuing."
      );
      return;
    }

    const calculatedScore =
      calculateAnswerScore(trimmedAnswer);

    const newAnswer = {
      question: questions[currentQuestion],
      answer: trimmedAnswer,
      score: calculatedScore,
    };

    const updatedAnswers = [
      ...answers,
      newAnswer,
    ];

    setAnswers(updatedAnswers);
    setScore(calculatedScore);
    setShowFeedback(true);
  };

  const saveCompletedInterview = (answerList) => {
    const finalScore =
      calculateFinalScore(answerList);

    const completedInterview = {
      id: Date.now(),
      role: config?.role || "Unknown",
      type: config?.type || "Mixed",
      difficulty:
        config?.difficulty || "Medium",
      score: finalScore,
      questionsAnswered: answerList.length,
      completedAt: new Date().toISOString(),
    };

    let history = [];

    try {
      const savedHistory =
        localStorage.getItem("interviewHistory");

      if (savedHistory) {
        const parsedHistory =
          JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
          history = parsedHistory;
        }
      }
    } catch (error) {
      console.error(
        "Could not read interview history",
        error
      );
    }

    history.push(completedInterview);

    localStorage.setItem(
      "interviewHistory",
      JSON.stringify(history)
    );

    return finalScore;
  };

  const handleNextQuestion = () => {
    const isLastQuestion =
      currentQuestion + 1 >= questions.length;

    if (isLastQuestion) {
      saveCompletedInterview(answers);
      setCompleted(true);
      return;
    }

    setCurrentQuestion(
      (previous) => previous + 1
    );

    setAnswer("");

    setScore(null);

    setShowFeedback(false);
  };

  /*
    Exit the current interview and return
    directly to the dashboard.

    We intentionally do NOT save an interview
    when the user exits early.
  */
  const handleExitInterview = () => {
    window.location.hash = "dashboard";
    window.location.reload();
  };

  const handleInterviewSetup = () => {
    window.location.hash = "interview";
    window.location.reload();
  };

  const handleDashboard = () => {
    window.location.hash = "dashboard";
    window.location.reload();
  };

  const handlePracticeAgain = () => {
    window.location.hash = "interview";
    window.location.reload();
  };

  if (!config || questions.length === 0) {
    return (
      <div className="interview-page">
        <div className="interview-container">
          <div className="setup-card">

            <h2>
              No interview session found
            </h2>

            <p>
              Please configure an interview before
              starting a session.
            </p>

            <button
              className="start-interview-btn"
              onClick={handleInterviewSetup}
            >
              Configure Interview
            </button>

          </div>
        </div>
      </div>
    );
  }

  if (completed) {
    const finalScore =
      calculateFinalScore(answers);

    return (
      <div className="interview-page">
        <div className="interview-container">

          <div className="completion-card">

            <div className="completion-icon">
              🎉
            </div>

            <div className="section-label">
              INTERVIEW COMPLETE
            </div>

            <h1>
              Great job!
            </h1>

            <p>
              You completed your{" "}
              <strong>
                {config.type}
              </strong>{" "}
              interview for the{" "}
              <strong>
                {config.role}
              </strong>{" "}
              role.
            </p>

            <div className="final-score">
              <span>
                {finalScore}%
              </span>

              <small>
                Overall Score
              </small>
            </div>

            <div className="completion-stats">

              <div>
                <strong>
                  {answers.length}
                </strong>

                <span>
                  Questions
                </span>
              </div>

              <div>
                <strong>
                  {config.difficulty}
                </strong>

                <span>
                  Difficulty
                </span>
              </div>

              <div>
                <strong>
                  {config.type}
                </strong>

                <span>
                  Interview Type
                </span>
              </div>

            </div>

            <div className="completion-actions">

              <button
                className="primary-btn"
                onClick={handlePracticeAgain}
              >
                Practice Again
              </button>

              <button
                className="secondary-btn"
                onClick={handleDashboard}
              >
                Back to Dashboard
              </button>

            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="interview-page">

      <div className="interview-container">

        <button
          className="back-button"
          onClick={handleExitInterview}
        >
          ← Exit Interview
        </button>

        <div className="mock-header">

          <div>

            <div className="section-label">
              {config.type.toUpperCase()} INTERVIEW
            </div>

            <h1>
              {config.role}
            </h1>

          </div>

          <div className="question-counter">
            Question{" "}
            <strong>
              {currentQuestion + 1}
            </strong>{" "}
            of{" "}
            <strong>
              {questions.length}
            </strong>
          </div>

        </div>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${
                ((currentQuestion + 1) /
                  questions.length) *
                100
              }%`,
            }}
          />

        </div>

        <div className="mock-card">

          <div className="question-tag">
            AI INTERVIEW QUESTION
          </div>

          <h2>
            {questions[currentQuestion]}
          </h2>

          <div className="answer-area">

            <label htmlFor="answer">
              Your Answer
            </label>

            <textarea
              id="answer"
              value={answer}
              onChange={(event) =>
                setAnswer(event.target.value)
              }
              placeholder="Type your answer here..."
              disabled={showFeedback}
            />

            <div className="answer-info">

              <span>
                {answer.length} characters
              </span>

              <span>
                Take your time and answer clearly.
              </span>

            </div>

          </div>

          {!showFeedback && (
            <button
              className="start-interview-btn"
              onClick={handleSubmitAnswer}
            >
              Submit Answer →
            </button>
          )}

          {showFeedback && (
            <div className="feedback-panel">

              <div className="feedback-header">

                <div>

                  <div className="section-label">
                    AI FEEDBACK
                  </div>

                  <h3>
                    Answer Evaluation
                  </h3>

                </div>

                <div className="feedback-score">
                  {score}%
                </div>

              </div>

              <div className="feedback-item">

                <strong>
                  ✓ Clarity
                </strong>

                <p>
                  Your answer provides a reasonable
                  response. Try to organize your ideas
                  into a clear structure.
                </p>

              </div>

              <div className="feedback-item">

                <strong>
                  ✓ Relevance
                </strong>

                <p>
                  Make sure your answer directly
                  addresses the question and includes
                  relevant examples.
                </p>

              </div>

              <div className="feedback-item">

                <strong>
                  💡 Improvement Tip
                </strong>

                <p>
                  For behavioral questions, consider
                  using the STAR method: Situation,
                  Task, Action, and Result.
                </p>

              </div>

              <button
                className="start-interview-btn"
                onClick={handleNextQuestion}
              >
                {currentQuestion + 1 ===
                questions.length
                  ? "View Final Results →"
                  : "Next Question →"}
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default MockInterview;