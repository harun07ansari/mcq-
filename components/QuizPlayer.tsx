
import React from 'react';
import type { MotionProps } from 'framer-motion';
import { motion, AnimatePresence } from 'framer-motion';
import type { QuizQuestion } from '../types';

interface QuizPlayerProps {
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  onAnswer: (answer: string) => void;
}

const containerVariants: MotionProps['variants'] = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.3, ease: 'easeIn' } },
};

const questionVariants: MotionProps['variants'] = {
  enter: { opacity: 0, x: 100 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
};

const QuizPlayer: React.FC<QuizPlayerProps> = ({ questions, currentQuestionIndex, onAnswer }) => {
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-2xl"
    >
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/30 text-white">
        {/* Progress Bar and Counter */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold">Question {currentQuestionIndex + 1} of {questions.length}</h2>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2.5">
            <motion.div
              className="bg-green-400 h-2.5 rounded-full"
              initial={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
              animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
        
        {/* Question Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            variants={questionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <p className="text-xl md:text-2xl font-medium mb-8 text-center min-h-[100px]">
              {currentQuestion.question}
            </p>
          </motion.div>
        </AnimatePresence>
        
        {/* Answer Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => onAnswer(option)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 border-2 border-white/30 p-4 rounded-lg text-left text-lg hover:bg-white/30 transition-colors duration-200"
            >
              {option}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default QuizPlayer;
