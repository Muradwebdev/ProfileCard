import { useEffect, useState } from "react";
import "./App.css";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
  "Invest your new income 🤑",
  "Apply for jobs 💼",
];

const App = () => {
  return (
    <div>
      <Steps />
      <Steps />
    </div>
  );
};
export default App;

const Steps = () => {
  let savedSteps = localStorage.getItem("steps")
    ? JSON.parse(localStorage.getItem("steps"))
    : 1;

  const [steps, setSteps] = useState(savedSteps);
  const [isOpen, setIsOpen] = useState(true);
  useEffect(() => {
    localStorage.setItem("steps", JSON.stringify(steps));
  }, [steps]);

  const handelerPrevious = () => {
    if (steps <= 1) return;
    setSteps(steps - 1);
  };
  const handelerNext = () => {
    if (steps >= messages.length) return;
    setSteps(steps + 1);
  };

  return (
    <div>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={steps >= 1 ? "active" : ""}>1</div>
            <div className={steps >= 2 ? "active" : ""}>2</div>
            <div className={steps >= 3 ? "active" : ""}>3</div>
            <div className={steps >= 4 ? "active" : ""}>4</div>
            <div className={steps >= 5 ? "active" : ""}>5</div>
          </div>
          <p className="message">
            {steps}-{messages[steps - 1]}
          </p>
          <div className="buttons">
            <button
              onClick={handelerPrevious}
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
            >
              Prewious
            </button>
            <button
              onClick={handelerNext}
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
