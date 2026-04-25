import { useState } from 'react';
import { quizData } from '../data/questions';
import Result from './Result';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (selectedOption) => {
    if (selectedOption === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) return <Result score={score} total={quizData.length} restart={restartQuiz} />;

  return (
    <div className="quiz-card">
      <h2>Question {currentQuestion + 1} of {quizData.length}</h2>
      <p className="question-text">{quizData[currentQuestion].question}</p>
      <div className="options-container">
        {quizData[currentQuestion].options.map((option, index) => (
          <button 
            key={index} 
            className="option-btn"
            onClick={() => handleAnswerClick(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;