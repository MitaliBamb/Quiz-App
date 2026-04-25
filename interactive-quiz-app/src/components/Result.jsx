const Result = ({ score, total, restart }) => {
  const percentage = Math.round((score / total) * 100);
  
  return (
    <div className="quiz-card result-card">
      <h1>{percentage}%</h1>
      <p className="score-text">You scored {score} out of {total} questions correctly!</p>
      <button className="restart-btn" onClick={restart}>Try Again</button>
    </div>
  );
};

export default Result;