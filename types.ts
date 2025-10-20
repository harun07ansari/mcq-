
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export enum AppState {
  INPUT,
  LOADING,
  PLAYING,
  RESULTS,
}
