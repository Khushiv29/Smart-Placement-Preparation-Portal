import { useEffect, useState } from "react";

function Coding() {
  const allCodingQuestions = [
    {
      title: "Online Shopping Discount",
      question:
        "Take the bill amount as input. If bill > ₹5000, give 10% discount otherwise no discount. Print final amount.",
      solution:
        "if(bill > 5000) finalAmount = bill * 0.9; else finalAmount = bill;"
    },
    {
      title: "Password Validation",
      question:
        "Take a password as input. Print Valid if length is at least 8 characters otherwise Invalid.",
      solution:
        "if(password.length >= 8) print('Valid'); else print('Invalid');"
    },
    {
      title: "Attendance Checker",
      question:
        "Take attendance percentage as input. If attendance ≥ 75 print Eligible for Exam otherwise Not Eligible.",
      solution:
        "if(attendance >= 75) print('Eligible for Exam'); else print('Not Eligible');"
    },
    {
      title: "Electricity Bill",
      question:
        "Take units consumed as input. ₹5 per unit for first 100 units and ₹7 per unit for remaining units. Print total bill.",
      solution:
        "if(units <= 100) bill = units * 5; else bill = (100*5) + ((units-100)*7);"
    }
  ];
  const getRandomQuestions = () => {
  return [...allCodingQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
};

  const [lang, setLang] = useState("");
  const [start, setStart] = useState(false);
  const [current, setCurrent] = useState(0);
  const [ans, setAns] = useState({});
  const [score, setScore] = useState(null);
  const [time, setTime] = useState(600);

  const [questions, setQuestions] = useState(
  getRandomQuestions()
);
  

  useEffect(() => {
    if (!start || score !== null) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          submit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [start, score]);

  const submit = () => {
    let marks = 0;

    questions.forEach((q, i) => {
      if (ans[i] && ans[i].trim().length > 20) {
        marks += 25;
      }
    });

    setScore(marks);
    localStorage.setItem("codingScore", marks);
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const previousQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const retakeTest = () => {
    setQuestions(getRandomQuestions()); 
    setCurrent(0);
    setAns({});
    setScore(null);
    setTime(600);
    setStart(false);
  };

  if (!start) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#667eea,#764ba2)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div className="card p-4 shadow" style={{ width: "400px" }}>
          <h2 className="text-center mb-3">💻 Coding Round</h2>

          <select
            className="form-select mb-3"
            onChange={(e) => setLang(e.target.value)}
          >
            <option>Select Language</option>
            <option>Java</option>
            <option>C++</option>
            <option>Python</option>
            <option>JavaScript</option>
          </select>

          <button
            className="btn btn-primary"
            onClick={() => setStart(true)}
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        padding: "30px"
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "900px",
          background: "#fff",
          borderRadius: "20px",
          padding: "30px"
        }}
      >
        <h2 className="text-center mb-3">
          💻 Coding Round ({lang})
        </h2>

        {score === null ? (
          <>
          

            <h4 className="text-center text-danger">
              ⏱ {Math.floor(time / 60)}:
              {String(time % 60).padStart(2, "0")}
            </h4>

            <div className="card p-4 shadow">
              <h4>{questions[current].title}</h4>

              <p>{questions[current].question}</p>

              <textarea
                rows="12"
                className="form-control"
                placeholder="Write your code here..."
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
                  Previous
                </button>

                {current < questions.length - 1 ? (
                  <button
                    className="btn btn-primary"
                    onClick={nextQuestion}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    className="btn btn-success"
                    onClick={submit}
                  >
                    Submit Test
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-center text-success">
              🎉 Coding Round Completed
            </h1>

            <h2 className="text-center mb-4">
              Score: {score}/100
            </h2>

            {questions.map((q, i) => (
              <div
                key={i}
                className="card mb-3 shadow"
              >
                <div className="card-body">
                  <h4>{q.title}</h4>

                  <p>
                    <strong>Question:</strong>{" "}
                    {q.question}
                  </p>

                  <p>
                    <strong>Your Code:</strong>
                  </p>

                  <pre>
                    {ans[i] || "Not Attempted"}
                  </pre>

                  <p className="text-success">
                    <strong>Solution:</strong>{" "}
                    {q.solution}
                  </p>
                </div>
              </div>
            ))}

            <div className="text-center">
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

export default Coding;