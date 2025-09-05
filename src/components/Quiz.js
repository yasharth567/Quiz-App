import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    const isCorrect = selected === questions[current].correct;
    if (isCorrect) setScore(score + 1);

    const updatedAnswers = [
      ...answers,
      {
        question: questions[current].question,
        selected,
        correct: questions[current].correct,
      },
    ];

    setAnswers(updatedAnswers);
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      onFinish(score + (isCorrect ? 1 : 0), updatedAnswers);
      navigate('/results');
    }
  };

  return (
    <div className="quiz-card">
      <h2>Quiz Challenge</h2>
      <p>Question {current + 1} of {questions.length}</p>
      <progress value={current + 1} max={questions.length}></progress>

      <h3>{questions[current].question}</h3>
      <ul>
        {questions[current].options.map((opt, idx) => (
          <li key={idx}>
            <label>
              <input 
                type="radio" 
                name="answer" 
                value={opt} 
                checked={selected === opt} 
                onChange={() => setSelected(opt)} 
              />
              {opt}
            </label>
          </li>
        ))}
      </ul>

      <button onClick={handleNext} disabled={selected === null}>
        {current + 1 < questions.length ? 'Next' : 'Finish'}
      </button>
    </div>
  );
}

export default Quiz;
