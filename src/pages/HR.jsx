import { useState } from "react";

function HR() {
  const allQuestions = [
    "Tell me about yourself.",
    "Why should we hire you?",
    "What are your strengths?",
    "What is your biggest weakness?",
    "Why did you choose Computer Science Engineering?",
    "Where do you see yourself in 5 years?",
    "Why do you want to join our company?",
    "Describe a challenge you faced and how you solved it.",
    "What motivates you to work hard?",
    "Are you comfortable working in a team?",
    "What is Object-Oriented Programming (OOP)?",
    "Explain Encapsulation with an example.",
    "What is Inheritance?",
    "Difference between Overloading and Overriding.",
    "What is a Constructor?",
    "What is Recursion?",
    "Difference between C++ and Java.",
    "What is Exception Handling?",
    "Difference between Array and Linked List.",
    "What is Binary Search?"
  ];

  const getRandomQuestions = () => {
    return [...allQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
  };

  const [questions, setQuestions] = useState(
    getRandomQuestions()
  );

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleChange = (e) => {
    setAnswers({
      ...answers,
      [current]: e.target.value,
    });
  };

  const submitTest = () => {
    let marks = 0;

    questions.forEach((q, i) => {
      if (
        answers[i] &&
        answers[i].trim().length > 15
      ) {
        marks += 10;
      }
    });

    setScore(marks);

    localStorage.setItem("hrScore", marks);
  };

  const retakeTest = () => {
    setQuestions(getRandomQuestions());
    setAnswers({});
    setCurrent(0);
    setScore(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#667eea,#764ba2)",
        padding: "30px",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "900px",
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1 className="text-center mb-4">
          🎤 HR Interview Test
        </h1>

        {score === null ? (
          <>
            {/* Progress */}
            <div className="progress mb-4">
              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                style={{
                  width: `${
                    ((current + 1) /
                      questions.length) *
                    100
                  }%`,
                }}
              >
                {current + 1}/{questions.length}
              </div>
            </div>

            {/* Question */}
            <div className="card shadow p-4">
              <h5>
                Question {current + 1} of{" "}
                {questions.length}
              </h5>

              <h4 className="my-3">
                {questions[current]}
              </h4>

              <textarea
                className="form-control"
                rows="6"
                placeholder="Write your answer..."
                value={
                  answers[current] || ""
                }
                onChange={handleChange}
              />

              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-secondary"
                  disabled={current === 0}
                  onClick={() =>
                    setCurrent(current - 1)
                  }
                >
                  ← Previous
                </button>

                {current <
                questions.length - 1 ? (
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      setCurrent(current + 1)
                    }
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    className="btn btn-success"
                    onClick={submitTest}
                  >
                    Submit Test
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center">
            <h1 className="text-success">
              🎉 Test Completed
            </h1>

            <h2 className="my-3">
              Score: {score}/100
            </h2>

            <button
              className="btn btn-primary btn-lg"
              onClick={retakeTest}
            >
              🔄 Retake Test
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default HR;