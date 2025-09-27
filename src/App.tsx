import { useState } from 'react';
import QuestionCard from './components/QuestionCard';
import { fetchQuizQuestions } from './API';
import type { QuestionsState } from './API';
export type AnswerObject = {
  question: string;
  answer: string;
  correct: boolean;
  correctAnswer: string;
};

const App = () => {
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuestionsState[]>([]);
  const [number, setNumber] = useState(0);
  const [userAnswers, setUserAnswers] = useState<any[]>([]);
  const [gameOver, setGameOver] = useState(true);

  const nextQuestion = () => {
    const nextQ = number + 1;
    if (nextQ === questions.length) {
      setGameOver(true);
    } else {
      setNumber(nextQ);
    }
  };

  const checkAnswer = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!gameOver) {
      const answer = e.currentTarget.value;
      const correct = questions[number].correct_answer === answer;

      if (correct) setScore((prev) => prev + 1);

      const answerObject = {
        question: questions[number].question,
        answer,
        correct,
        correctAnswer: questions[number].correct_answer,
      };
      setUserAnswers((prev) => [...prev, answerObject]);
    }
  };

  const startTrivia = async () => {
    setLoading(true);
    setGameOver(false);

    const newQuestions = await fetchQuizQuestions(10, 'easy');
    setQuestions(newQuestions);
    setScore(0);
    setUserAnswers([]);
    setNumber(0);
    setLoading(false);
  };

  if (loading) return <p>Loading Questions...</p>;

  return (
    <>
      <h1>React start quiz</h1>

      {(gameOver || userAnswers.length === 10) && (
        <button className='start' onClick={startTrivia}>
          Start Quiz
        </button>
      )}

      {!gameOver && <p className='score'>Score: {score}</p>}

      {!gameOver && questions.length > 0 && (
        <>
          <QuestionCard
            questionNumber={number + 1}
            totalquestions={questions.length}
            question={questions[number].question}
            answers={questions[number].answers}
            userAnswer={userAnswers ? userAnswers[number] : undefined}
            callback={checkAnswer}
          />
          <button className='next' onClick={nextQuestion}>
            Next Question
          </button>
        </>
      )}
    </>
  );
};

export default App;
