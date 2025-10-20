
import React from 'react';
import type { MotionProps } from 'framer-motion';
import { motion } from 'framer-motion';
import type { QuizQuestion } from '../types';
import { RotateCcwIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface QuizResultsProps {
  questions: QuizQuestion[];
  userAnswers: string[];
  onRestart: () => void;
}

const containerVariants: MotionProps['variants'] = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      duration: 0.5, 
      ease: 'backOut',
      staggerChildren: 0.1
    } 
  },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3, ease: 'easeIn' } },
};

const itemVariants: MotionProps['variants'] = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const QuizResults: React.FC<QuizResultsProps> = ({ questions, userAnswers, onRestart }) => {
  const score = questions.reduce((acc, question, index) => {
    return acc + (question.correctAnswer === userAnswers[index] ? 1 : 0);
  }, 0);

  const scorePercentage = Math.round((score / questions.length) * 100);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-2xl"
    >
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/30 text-white">
        <motion.h1 variants={itemVariants} className="text-3xl font-bold text-center mb-2">Quiz Complete!</motion.h1>
        <motion.p variants={itemVariants} className="text-xl text-center mb-6">Your Score: {score} / {questions.length} ({scorePercentage}%)</motion.p>
        
        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
          {questions.map((q, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = q.correctAnswer === userAnswer;
            return (
              <motion.div
                variants={itemVariants}
                key={index}
                className={`p-4 rounded-lg ${isCorrect ? 'bg-green-500/30' : 'bg-red-500/30'}`}
              >
                <p className="font-semibold mb-2">{index + 1}. {q.question}</p>
                <div className="text-sm">
                  {isCorrect ? (
                    <p className="flex items-center"><CheckCircleIcon /> Your answer: {userAnswer}</p>
                  ) : (
                    <>
                      <p className="flex items-center"><XCircleIcon /> Your answer: {userAnswer}</p>
                      <p className="flex items-center mt-1"><CheckCircleIcon /> Correct answer: {q.correctAnswer}</p>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.button
          variants={itemVariants}
          onClick={onRestart}
          className="mt-8 w-full bg-white text-purple-700 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
        >
          <RotateCcwIcon /> Play Again
        </motion.button>
      </div>
    </motion.div>
  );
};

export default QuizResults;
