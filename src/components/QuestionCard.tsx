import React from 'react';
import { ButtonWrapper } from './QuestionCardStyle';
import type { AnswerObject } from '../App';

type Props = {
  question: string;
  answers: string[];
  callback: (e: React.MouseEvent<HTMLButtonElement>) => void;
  userAnswer: AnswerObject | undefined;
  questionNumber: number;
  totalquestions: number;
};

const QuestionCard: React.FC<Props> = ({
  question,
  answers,
  callback,
  userAnswer,
  questionNumber,
  totalquestions,
}) => {
  return (
    <div>
      <p className="number">
        Question: {questionNumber}/{totalquestions}
      </p>
      <div dangerouslySetInnerHTML={{ __html: question }} />
      <div>
        {answers.map((answer, index) => (
          <ButtonWrapper
            key={index}
            $correct={userAnswer?.correctAnswer === answer}
            $userClicked={userAnswer?.answer === answer}
          >
            <button
              value={answer}
              disabled={!!userAnswer}
              onClick={callback}
            >
              <span dangerouslySetInnerHTML={{ __html: answer }} />
            </button>
          </ButtonWrapper>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
