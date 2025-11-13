import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Repeat, ArrowRight, BookOpen, BrainCircuit, ArrowLeft } from 'lucide-react';
import { useQuizStore, AnswerState } from '@/stores/quizStore';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
const GlitchText = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      <span className="absolute top-0 left-0 w-full h-full z-0 text-neon-magenta opacity-80 mix-blend-screen animate-glitch-1" aria-hidden="true">{children}</span>
      <span className="absolute top-0 left-0 w-full h-full z-0 text-neon-cyan opacity-80 mix-blend-screen animate-glitch-2" aria-hidden="true">{children}</span>
    </div>
  );
};
const MainMenu = () => {
  const startQuiz = useQuizStore((s) => s.startQuiz);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="text-center space-y-12"
    >
      <div className="space-y-4">
        <h1 className="font-pixel text-5xl md:text-7xl">
          <GlitchText>PikselAkun</GlitchText>
        </h1>
        <p className="font-mono text-neon-green text-lg md:text-xl">Kuis Akuntansi Retro</p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00f0ff' }}
        whileTap={{ scale: 0.95 }}
        onClick={startQuiz}
        className="font-pixel text-2xl bg-background border-2 border-neon-cyan text-neon-cyan px-8 py-4 shadow-neon-cyan-glow"
      >
        Mulai Kuis
      </motion.button>
    </motion.div>
  );
};
const QuizView = () => {
  const questions = useQuizStore((s) => s.questions);
  const currentQuestionIndex = useQuizStore((s) => s.currentQuestionIndex);
  const selectedAnswerIndex = useQuizStore((s) => s.selectedAnswerIndex);
  const isAnswerSubmitted = useQuizStore((s) => s.isAnswerSubmitted);
  const selectAnswer = useQuizStore((s) => s.selectAnswer);
  const submitAnswer = useQuizStore((s) => s.submitAnswer);
  const nextQuestion = useQuizStore((s) => s.nextQuestion);
  const quizStatus = useQuizStore((s) => s.quizStatus);
  const question = questions[currentQuestionIndex];
  if (!question) return null;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const getButtonClass = (index: number) => {
    if (!isAnswerSubmitted) {
      return selectedAnswerIndex === index
        ? 'bg-neon-magenta/20 border-neon-magenta text-neon-magenta'
        : 'border-neon-cyan hover:bg-neon-cyan/10';
    }
    if (index === question.correctAnswerIndex) {
      return 'bg-neon-green/20 border-neon-green text-neon-green animate-pulse-correct';
    }
    if (index === selectedAnswerIndex) {
      return 'bg-neon-magenta/20 border-neon-magenta text-neon-magenta animate-pulse-wrong';
    }
    return 'border-neon-cyan opacity-50';
  };
  return (
    <motion.div
      key={currentQuestionIndex}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="space-y-2 mb-6">
        <p className="font-mono text-neon-cyan">{quizStatus === 'practice' ? 'Latihan Soal Sulit' : `Soal ${currentQuestionIndex + 1} dari ${questions.length}`}</p>
        <Progress value={progress} className="w-full h-2 bg-neon-cyan/20 [&>div]:bg-neon-cyan" />
      </div>
      <h2 className="font-mono text-xl md:text-2xl leading-relaxed mb-8 text-left">{question.question}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => selectAnswer(index)}
            disabled={isAnswerSubmitted}
            className={cn(
              "p-4 border-2 text-left font-mono text-lg rounded-none transition-all duration-200",
              getButtonClass(index)
            )}
          >
            <span className="text-neon-cyan mr-3">{String.fromCharCode(65 + index)}.</span>
            {option}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {isAnswerSubmitted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 p-4 border-2 border-dashed border-neon-green text-neon-green font-mono overflow-hidden"
          >
            <h3 className="font-pixel text-lg mb-2">Penjelasan:</h3>
            <p>{question.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="h-20 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isAnswerSubmitted ? (
            <motion.button
              key="submit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={submitAnswer}
              disabled={selectedAnswerIndex === null}
              className="font-pixel text-xl bg-background border-2 border-neon-cyan text-neon-cyan px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:enabled:bg-neon-cyan hover:enabled:text-background shadow-neon-cyan-glow"
            >
              Cek Jawaban
            </motion.button>
          ) : (
            <motion.div
              key="difficulty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-4"
            >
              <p className="font-mono text-neon-green">Seberapa sulit soal ini?</p>
              <div className="flex gap-4">
                {['Sulit', 'Sedang', 'Mudah'].map((level) => (
                  <button
                    key={level}
                    onClick={() => nextQuestion(level as 'Sulit' | 'Sedang' | 'Mudah')}
                    className="font-pixel text-md bg-background border-2 border-neon-green text-neon-green px-6 py-2 hover:bg-neon-green hover:text-background"
                  >
                    {level}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
const ResultsView = () => {
  const score = useQuizStore((s) => s.score);
  const questions = useQuizStore((s) => s.questions);
  const restartQuiz = useQuizStore((s) => s.restartQuiz);
  const quizStage = useQuizStore((s) => s.quizStage);
  const startAdvancedQuiz = useQuizStore((s) => s.startAdvancedQuiz);
  const startCaseStudyQuiz = useQuizStore((s) => s.startCaseStudyQuiz);
  const startReview = useQuizStore((s) => s.startReview);
  const startPracticeDifficult = useQuizStore((s) => s.startPracticeDifficult);
  const lastCompletedAnswers = useQuizStore((s) => s.lastCompletedAnswers);
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const hasDifficultQuestions = lastCompletedAnswers.some(a => !a.isCorrect || a.difficulty === 'Sulit');
  const getTitle = () => {
    if (quizStage === 'basic') return 'Tahap 1 Selesai';
    if (quizStage === 'advanced') return 'Tahap 2 Selesai';
    return 'Kuis Selesai!';
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8"
    >
      <div className="space-y-2">
        <h2 className="font-pixel text-5xl text-neon-cyan">
          <GlitchText>{getTitle()}</GlitchText>
        </h2>
        <Award className="w-24 h-24 mx-auto text-neon-green animate-pulse" />
      </div>
      <div className="font-mono text-2xl space-y-2">
        <p>Skor Anda:</p>
        <p className="font-pixel text-6xl text-neon-green">{percentage}%</p>
        <p className="text-xl text-neon-cyan">({score} dari {totalQuestions} benar)</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px #ff00ff' }}
          whileTap={{ scale: 0.95 }}
          onClick={restartQuiz}
          className="font-pixel text-lg bg-background border-2 border-neon-magenta text-neon-magenta px-6 py-3 shadow-neon-magenta-glow flex items-center gap-3"
        >
          <Repeat className="w-5 h-5" />
          Ulangi Kuis
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00f0ff' }}
          whileTap={{ scale: 0.95 }}
          onClick={startReview}
          className="font-pixel text-lg bg-background border-2 border-neon-cyan text-neon-cyan px-6 py-3 shadow-neon-cyan-glow flex items-center gap-3"
        >
          <BookOpen className="w-5 h-5" />
          Tinjau Jawaban
        </motion.button>
        {hasDifficultQuestions && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px #39ff14' }}
            whileTap={{ scale: 0.95 }}
            onClick={startPracticeDifficult}
            className="font-pixel text-lg bg-background border-2 border-neon-green text-neon-green px-6 py-3 shadow-neon-green-glow flex items-center gap-3"
          >
            <BrainCircuit className="w-5 h-5" />
            Latihan Soal Sulit
          </motion.button>
        )}
        {quizStage === 'basic' && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px #39ff14' }}
            whileTap={{ scale: 0.95 }}
            onClick={startAdvancedQuiz}
            className="font-pixel text-lg bg-background border-2 border-neon-green text-neon-green px-6 py-3 shadow-neon-green-glow flex items-center gap-3"
          >
            Lanjut ke Soal Lanjutan
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        )}
        {quizStage === 'advanced' && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px #39ff14' }}
            whileTap={{ scale: 0.95 }}
            onClick={startCaseStudyQuiz}
            className="font-pixel text-lg bg-background border-2 border-neon-green text-neon-green px-6 py-3 shadow-neon-green-glow flex items-center gap-3"
          >
            Lanjut ke Studi Kasus
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        )}
      </div>
      {quizStage === 'case-study' && (
        <p className="font-mono text-neon-green text-lg">Selamat! Anda telah menyelesaikan semua tahap.</p>
      )}
    </motion.div>
  );
};
const ReviewView = () => {
  const questions = useQuizStore((s) => s.questions);
  const lastCompletedAnswers = useQuizStore((s) => s.lastCompletedAnswers);
  const backToResults = useQuizStore((s) => s.backToResults);
  const answersMap = new Map<number, AnswerState>(lastCompletedAnswers.map(a => [a.questionId, a]));
  const getOptionClass = (isCorrect: boolean, isUserChoice: boolean) => {
    if (isCorrect) return 'bg-neon-green/20 border-neon-green text-neon-green';
    if (isUserChoice) return 'bg-neon-magenta/20 border-neon-magenta text-neon-magenta';
    return 'border-neon-cyan/50';
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="w-full max-w-4xl mx-auto text-left"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-pixel text-4xl text-neon-cyan"><GlitchText>Tinjauan</GlitchText></h2>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00f0ff' }}
          whileTap={{ scale: 0.95 }}
          onClick={backToResults}
          className="font-pixel text-lg bg-background border-2 border-neon-cyan text-neon-cyan px-6 py-3 shadow-neon-cyan-glow flex items-center gap-3"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali
        </motion.button>
      </div>
      <ScrollArea className="h-[60vh] pr-4">
        <div className="space-y-8">
          {questions.map((q, index) => {
            const userAnswer = answersMap.get(q.id);
            return (
              <div key={q.id} className="border-b-2 border-neon-cyan/20 pb-4">
                <p className="font-mono text-lg text-neon-cyan mb-2">Soal {index + 1}</p>
                <p className="font-mono text-xl mb-4">{q.question}</p>
                <div className="space-y-2">
                  {q.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={cn(
                        "p-3 border-2 font-mono text-md rounded-none",
                        getOptionClass(optIndex === q.correctAnswerIndex, optIndex === userAnswer?.answerIndex)
                      )}
                    >
                      <span className="mr-3">{String.fromCharCode(65 + optIndex)}.</span>
                      {option}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 border-2 border-dashed border-neon-green/50 text-neon-green font-mono">
                  <h4 className="font-pixel text-md mb-2">Penjelasan:</h4>
                  <p>{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </motion.div>
  );
};
export function HomePage() {
  const quizStatus = useQuizStore((s) => s.quizStatus);
  return (
    <main className="bg-background text-foreground min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-mono relative overflow-hidden">
      <div className="scanline-overlay"></div>
      <div className="w-full max-w-4xl mx-auto p-6 md:p-8 border-4 border-neon-cyan shadow-neon-cyan-glow bg-background/80 backdrop-blur-sm">
        <AnimatePresence mode="wait">
          {quizStatus === 'menu' && <MainMenu key="menu" />}
          {(quizStatus === 'active' || quizStatus === 'practice') && <QuizView key="quiz" />}
          {quizStatus === 'finished' && <ResultsView key="results" />}
          {quizStatus === 'review' && <ReviewView key="review" />}
        </AnimatePresence>
      </div>
      <footer className="absolute bottom-4 text-center text-neon-cyan/50 text-sm">
        Built with ❤️ at Cloudflare
      </footer>
    </main>
  );
}