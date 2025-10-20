
import React from 'react';
import type { MotionProps } from 'framer-motion';
import { motion } from 'framer-motion';
import { SparklesIcon, FileTextIcon, LoaderIcon } from './icons';

interface QuizInputProps {
  onGenerate: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

const containerVariants: MotionProps['variants'] = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.3, ease: 'easeIn' } },
};

const QuizInput: React.FC<QuizInputProps> = ({ onGenerate, isLoading, error }) => {
  const [text, setText] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length > 50) {
      onGenerate(text);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-2xl text-center"
    >
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/30">
        <div className="flex items-center justify-center mb-4">
          <FileTextIcon />
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Quiz Generator</h1>
        </div>
        <p className="text-white/80 mb-6">
          Paste any paragraph, story, or article text below to automatically generate a multiple-choice quiz.
        </p>
        <form onSubmit={handleSubmit}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here... (minimum 50 characters)"
            className="w-full h-48 p-4 bg-white/10 text-white rounded-lg border-2 border-transparent focus:border-white/50 focus:outline-none focus:ring-0 transition-colors placeholder:text-white/50 resize-none"
            disabled={isLoading}
          />
          {error && <p className="text-red-300 mt-2 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={isLoading || text.trim().length < 50}
            className="mt-6 w-full flex items-center justify-center bg-white text-purple-700 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-200 disabled:bg-white/50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
            {isLoading ? (
              <>
                <LoaderIcon /> <span className="ml-2">Generating...</span>
              </>
            ) : (
              <>
                <SparklesIcon /> Generate Quiz
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default QuizInput;
