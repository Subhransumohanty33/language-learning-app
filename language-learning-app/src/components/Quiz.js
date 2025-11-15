// src/components/Quiz.js
import React, { useState } from 'react';
import './Quiz.css';

const Quiz = () => {
  const questions = [
    {
      question: 'What is the capital of France?',
      options: ['Paris', 'London', 'Berlin', 'Madrid'],
      correctAnswer: 'Paris',
    },
    {
      question: 'Which language is spoken in Brazil?',
      options: ['Spanish', 'Portuguese', 'English', 'French'],
      correctAnswer: 'Portuguese',
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelection = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
    setIsAnswered(true);
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setIsAnswered(false);
    } else {
      alert(`Quiz Finished! Your score is: ${score}`);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz-container">
      <h2>{currentQuestion.question}</h2>
      <div className="options">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelection(option)}
            className={selectedAnswer === option ? 'selected' : ''}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div>
          {selectedAnswer === currentQuestion.correctAnswer ? (
            <p className="correct">Correct!</p>
          ) : (
            <p className="incorrect">Incorrect. Correct answer is {currentQuestion.correctAnswer}.</p>
          )}
        </div>
      )}
      <button onClick={isAnswered ? goToNextQuestion : handleSubmitAnswer}>
        {isAnswered ? 'Next Question' : 'Submit Answer'}
      </button>
    </div>
  );
};

export default Quiz;
