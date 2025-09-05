import React from 'react';
import { useNavigate } from 'react-router-dom';

function Results({ score, total, answers, onRestart }) {
  const navigate = useNavigate();

  const handleRestart = () => {
    onRestart();
    navigate('/quiz');
  };

  return (
    <div className="results-card">
      <h2>Results</h2>
      <p>You scored {score} out of {total}</p>

      <ul>
        {answers.map((ans, idx) => (
          <li key={idx}>
            <strong>{ans.question}</strong><br />
            Your Answer: {ans.selected}<br />
            Correct Answer: {ans.correct}
          </li>
        ))}
      </ul>

      <button onClick={handleRestart}>Restart Quiz</button>
    </div>
  );
}

export default Results;
