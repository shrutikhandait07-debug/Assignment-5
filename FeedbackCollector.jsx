import React, { useState } from "react";

function FeedbackCollector() {
  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(0);

  const handleFeedback = (type) => {
    setFeedback(type);
    setCount(count + 1);
  };

  return (
    <div className="container">
      <h2>Feedback Collector</h2>

      <div className="buttons">
        <button onClick={() => handleFeedback("Good")}>😊 Good</button>
        <button onClick={() => handleFeedback("Average")}>😐 Average</button>
        <button onClick={() => handleFeedback("Poor")}>😞 Poor</button>
      </div>

      <div className="card">
        <h3>Selected Feedback: {feedback}</h3>
        <h3>Total Feedback Given: {count}</h3>

        {feedback === "Good" && (
          <p>😊 Thank you for your positive feedback!</p>
        )}

        {feedback === "Average" && (
          <p>😐 We'll try to improve.</p>
        )}

        {feedback === "Poor" && (
          <p>😞 Sorry for the inconvenience.</p>
        )}
      </div>
    </div>
  );
}

export default FeedbackCollector;