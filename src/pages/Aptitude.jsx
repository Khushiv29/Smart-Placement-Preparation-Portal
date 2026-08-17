import { useEffect, useState } from "react";

function Aptitude() {
  const allQuestions = [
    {
      q: "A train travels 120 km in 2 hours. What is its speed?",
      answer: "60",
      solution: "Speed = Distance ÷ Time = 120 ÷ 2 = 60 km/h"
    },
    {
      q: "If the cost price is ₹800 and selling price is ₹1000, find profit percentage.",
      answer: "25",
      solution: "Profit = 200, Profit% = (200/800) × 100 = 25%"
    },
    {
      q: "A sum becomes ₹1200 in 2 years at simple interest of 10% per annum. Find principal.",
      answer: "1000",
      solution: "SI = 200, Principal = ₹1000"
    },
    {
      q: "What is 25% of 640?",
      answer: "160",
      solution: "25% of 640 = (25/100) × 640 = 160"
    },
    {
      q: "A can do a work in 12 days and B in 18 days. How many days together?",
      answer: "7.2",
      solution: "1/(1/12 + 1/18) = 7.2 days"
    },
    {
      q: "Ratio of boys to girls is 3:2. If there are 60 boys, how many girls?",
      answer: "40",
      solution: "60 × 2 ÷ 3 = 40"
    },
    {
      q: "A shopkeeper gives a 10% discount on ₹500. Final price?",
      answer: "450",
      solution: "Discount = 50, Final Price = 450"
    },
    {
      q: "Find the next number: 2, 4, 8, 16, ___",
      answer: "32",
      solution: "Each number is multiplied by 2"
    },
    {
      q: "Find the odd one out: Apple, Mango, Banana, Carrot.",
      answer: "Carrot",
      solution: "Carrot is a vegetable."
    },
    {
      q: "If CAT = 24, DOG = ?",
      answer: "26",
      solution: "Reasoning based coding pattern."
    },
    {
      q: "Complete the series: A, C, E, G, ___",
      answer: "I",
      solution: "Letters increase by 2 positions."
    },
    {
      q: "If South becomes North, then East becomes?",
      answer: "West",
      solution: "Directions are reversed."
    },
    {
      q: "Rahul is taller than Amit, Amit is taller than Mohit. Who is tallest?",
      answer: "Rahul",
      solution: "Rahul > Amit > Mohit"
    },
    {
      q: "Find the missing number: 3, 6, 12, 24, ___",
      answer: "48",
      solution: "Multiply by 2."
    },
    {
      q: "Choose the correct synonym of Rapid.",
      answer: "Fast",
      solution: "Rapid means Fast."
    },
    {
      q: "Choose the correct antonym of Success.",
      answer: "Failure",
      solution: "Opposite of Success is Failure."
    },
    {
      q: "Fill in the blank: She ___ to school every day.",
      answer: "goes",
      solution: "Singular subject takes goes."
    },
    {
      q: 'Spot the error: "He do not play cricket."',
      answer: "does",
      solution: "He uses does."
    },
    {
      q: 'Choose the meaning of "Once in a blue moon".',
      answer: "Rarely",
      solution: "Something that happens very rarely."
    },
    {
      q: "Select the correctly spelled word.",
      answer: "Environment",
      solution: "Correct spelling is Environment."
    }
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
  const [ans, setAns] = useState({});
  const [score, setScore] = useState(null);
  const [time, setTime] = useState(30);

  useEffect(() => {
    if (score !== null) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev === 1) {
          nextQuestion();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [current, score]);

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setTime(30);
    } else {
      submitTest();
    }
  };

  const previousQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setTime(30);
    }
  };

  const submitTest = () => {
    let marks = 0;

    questions.forEach((q, i) => {
      if (
        ans[i] &&
        ans[i].trim().toLowerCase() ===
          q.answer.trim().toLowerCase()
      ) {
        marks += 5;
      }
    });

    setScore(marks);
    localStorage.setItem("aptitudeScore", marks);
  };

  const retakeTest = () => {
    setQuestions(getRandomQuestions());
    setCurrent(0);
    setAns({});
    setScore(null);
    setTime(30);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#667eea,#764ba2)",
        padding: "30px"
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
            "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >
        <h1 className="text-center mb-4">
          🧠 Aptitude Test
        </h1>

        {score === null ? (
          <>
            <div className="progress mb-4">
              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                style={{
                  width: `${((current + 1) / 10) * 100}%`
                }}
              >
                {current + 1}/10
              </div>
            </div>

            <h4 className="text-center text-danger">
              ⏱ {time} sec
            </h4>

            <div className="card p-4 shadow">
              <h5 className="text-primary">
                Question {current + 1} of 10
              </h5>

              <h4 className="my-3">
                {current + 1}. {questions[current].q}
              </h4>

              <input
                type="text"
                className="form-control"
                placeholder="Enter your answer..."
                value={ans[current] || ""}
                onChange={(e) =>
                  setAns({
                    ...ans,
                    [current]: e.target.value
                  })
                }
              />

              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-secondary"
                  disabled={current === 0}
                  onClick={previousQuestion}
                >
                  ← Previous
                </button>

                {current < 9 ? (
                  <button
                    className="btn btn-primary"
                    onClick={nextQuestion}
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
          <>
            <h1 className="text-success text-center">
              🎉 Test Completed
            </h1>

            <h2 className="text-center mb-4">
              Score: {score}/50
            </h2>

            {questions.map((q, i) => (
              <div
                key={i}
                className="card mb-3 shadow"
              >
                <div className="card-body">
                  <h5>
                    Q{i + 1}. {q.q}
                  </h5>

                  <p>
                    <strong>Your Answer:</strong>{" "}
                    {ans[i] || "Not Attempted"}
                  </p>

                  <p className="text-success">
                    <strong>Correct Answer:</strong>{" "}
                    {q.answer}
                  </p>

                  <p className="text-primary">
                    <strong>Solution:</strong>{" "}
                    {q.solution}
                  </p>
                </div>
              </div>
            ))}

            <div className="text-center mt-4">
              <button
                className="btn btn-primary btn-lg"
                onClick={retakeTest}
              >
                🔄 Retake Test
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Aptitude;