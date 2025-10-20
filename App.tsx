
import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppState } from './types';
import type { QuizQuestion } from './types';
import { generateQuiz } from './services/geminiService';

import QuizInput from './components/QuizInput';
import QuizPlayer from './components/QuizPlayer';
import QuizResults from './components/QuizResults';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuiz = useCallback(async (text: string) => {
    setAppState(AppState.LOADING);
    setError(null);
    try {
      const questions = await generateQuiz(text);
      if (questions.length > 0) {
        setQuizQuestions(questions);
        setUserAnswers([]);
        setCurrentQuestionIndex(0);
        setAppState(AppState.PLAYING);
      } else {
          throw new Error("The AI could not generate a quiz from the provided text. Please try again with a different text.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
      setAppState(AppState.INPUT);
    }
  }, []);

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setAppState(AppState.RESULTS);
    }
  };

  const handleRestart = () => {
    setAppState(AppState.INPUT);
    setQuizQuestions([]);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.INPUT:
      case AppState.LOADING:
        return (
          <QuizInput
            onGenerate={handleGenerateQuiz}
            isLoading={appState === AppState.LOADING}
            error={error}
          />
        );
      case AppState.PLAYING:
        return (
          <QuizPlayer
            questions={quizQuestions}
            currentQuestionIndex={currentQuestionIndex}
            onAnswer={handleAnswerSelect}
          />
        );
      case AppState.RESULTS:
        return (
          <QuizResults
            questions={quizQuestions}
            userAnswers={userAnswers}
            onRestart={handleRestart}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 to-pink-500 flex flex-col items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
    </div>
  );
};

export default App;
