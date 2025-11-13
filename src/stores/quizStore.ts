import { create } from 'zustand';
import { quizQuestions, Question } from '@/data/questions';
type QuizStatus = 'menu' | 'active' | 'finished';
type QuizStage = 'basic' | 'advanced' | 'case-study';
type Difficulty = 'Sulit' | 'Sedang' | 'Mudah';
interface AnswerState {
  questionId: number;
  answerIndex: number;
  isCorrect: boolean;
  difficulty?: Difficulty;
}
interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: AnswerState[];
  score: number;
  quizStatus: QuizStatus;
  quizStage: QuizStage;
  selectedAnswerIndex: number | null;
  isAnswerSubmitted: boolean;
}
interface QuizActions {
  startQuiz: () => void;
  startAdvancedQuiz: () => void;
  startCaseStudyQuiz: () => void;
  selectAnswer: (answerIndex: number) => void;
  submitAnswer: () => void;
  nextQuestion: (difficulty: Difficulty) => void;
  restartQuiz: () => void;
}
const shuffleQuestions = (questions: Question[]) => {
  return [...questions].sort(() => Math.random() - 0.5);
};
const initialState: QuizState = {
  questions: [],
  currentQuestionIndex: 0,
  userAnswers: [],
  score: 0,
  quizStatus: 'menu',
  quizStage: 'basic',
  selectedAnswerIndex: null,
  isAnswerSubmitted: false,
};
export const useQuizStore = create<QuizState & QuizActions>((set, get) => ({
  ...initialState,
  startQuiz: () => {
    const basicQuestions = quizQuestions.filter(q => q.stage === 'basic');
    set({
      ...initialState,
      questions: shuffleQuestions(basicQuestions),
      quizStatus: 'active',
      quizStage: 'basic',
    });
  },
  startAdvancedQuiz: () => {
    const advancedQuestions = quizQuestions.filter(q => q.stage === 'advanced');
    set({
      ...initialState,
      questions: shuffleQuestions(advancedQuestions),
      quizStatus: 'active',
      quizStage: 'advanced',
    });
  },
  startCaseStudyQuiz: () => {
    const caseStudyQuestions = quizQuestions.filter(q => q.stage === 'case-study');
    set({
      ...initialState,
      questions: shuffleQuestions(caseStudyQuestions),
      quizStatus: 'active',
      quizStage: 'case-study',
    });
  },
  selectAnswer: (answerIndex: number) => {
    if (!get().isAnswerSubmitted) {
      set({ selectedAnswerIndex: answerIndex });
    }
  },
  submitAnswer: () => {
    const { questions, currentQuestionIndex, selectedAnswerIndex } = get();
    if (selectedAnswerIndex === null) return;
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswerIndex === currentQuestion.correctAnswerIndex;
    set((state) => ({
      isAnswerSubmitted: true,
      score: isCorrect ? state.score + 1 : state.score,
      userAnswers: [
        ...state.userAnswers,
        {
          questionId: currentQuestion.id,
          answerIndex: selectedAnswerIndex,
          isCorrect,
        },
      ],
    }));
  },
  nextQuestion: (difficulty: Difficulty) => {
    const { questions, currentQuestionIndex, userAnswers } = get();
    // Update difficulty for the last answer
    const updatedUserAnswers = [...userAnswers];
    if (updatedUserAnswers.length > 0) {
        updatedUserAnswers[updatedUserAnswers.length - 1].difficulty = difficulty;
    }
    if (currentQuestionIndex < questions.length - 1) {
      set({
        currentQuestionIndex: currentQuestionIndex + 1,
        selectedAnswerIndex: null,
        isAnswerSubmitted: false,
        userAnswers: updatedUserAnswers,
      });
    } else {
      set({
        quizStatus: 'finished',
        userAnswers: updatedUserAnswers,
      });
    }
  },
  restartQuiz: () => {
    set({ ...initialState });
  },
}));