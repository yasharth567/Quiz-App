import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Quiz from './components/Quiz';
import Results from './components/Results';
import questions from './questions.json';

function App() {
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  const handleFinish = (finalScore, answers) => {
    setScore(finalScore);
    setUserAnswers(answers);
  };

  const restartQuiz = () => {
    setScore(0);
    setUserAnswers([]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/quiz" replace />} />
        <Route path="/quiz" element={<Quiz questions={questions} onFinish={handleFinish} />} />
        <Route path="/results" element={<Results score={score} total={questions.length} answers={userAnswers} onRestart={restartQuiz} />} />
      </Routes>
    </Router>
  );
}

export default App;
