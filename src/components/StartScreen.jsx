import React from "react";

function StartScreen({ numberOfQuestions , dispatchEvent }) {
  return (
    <div className="start">
      <h2>Welcome to The React Quiz</h2>
      <h3>{numberOfQuestions} questions to test your React knowledge!</h3>
      <button className="btn btn-ui" onClick={() => dispatchEvent({ type: "startQuiz" })}>
        Let's Start
      </button>
    </div>
  );
}

export default StartScreen;
