import React, { useState, useMemo } from 'react';
import { Dashboard } from './components/Dashboard';
import { QuizQuestion } from './components/QuizQuestion';
import { MOCK_QUESTIONS, TOPICS } from './constants';
import { Question, QuestionType, EssayFeedback } from './types';
import { gradeEssayAnswer } from './services/geminiService';
import { ArrowLeft, CheckCircle2, Award, Home } from 'lucide-react';

// Updated helper to filter questions strictly by topicId
const getQuestionsForTopic = (topicId: string) => {
  return MOCK_QUESTIONS.filter(q => q.topicId === topicId);
};

export default function App() {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false); // Used for MC checking state per question
  const [essayFeedbacks, setEssayFeedbacks] = useState<Record<string, EssayFeedback>>({});
  const [isGradingEssay, setIsGradingEssay] = useState(false);

  // Derived state
  const currentQuestion = questions[currentQIndex];
  const isLastQuestion = currentQIndex === questions.length - 1;
  
  const activeTopic = useMemo(() => 
    TOPICS.find(t => t.id === activeTopicId), 
  [activeTopicId]);

  const handleSelectTopic = (topicId: string) => {
    const qs = getQuestionsForTopic(topicId);
    setQuestions(qs);
    setActiveTopicId(topicId);
    setCurrentQIndex(0);
    setAnswers({});
    setIsSubmitted(false);
    setEssayFeedbacks({});
  };

  const handleAnswerChange = (val: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: val }));
  };

  const handleNext = () => {
    setIsSubmitted(false);
    if (!isLastQuestion) {
      setCurrentQIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(prev => prev - 1);
      // If going back to a previously answered MC, show the result state
      const prevQ = questions[currentQIndex - 1];
      const hasAnswer = !!answers[prevQ.id];
      // For MC, if we have an answer, assume it was checked or at least we want to show it.
      // However, strictly "isSubmitted" usually means "Checked". 
      // Simplified logic: If it's MC and has answer, show result state if we want persistence, 
      // but here we keep it simple: manual check required unless we store 'submitted' state per question.
      // Let's reset submission state for simplicity to allow re-checking or keep it clean.
      setIsSubmitted(prevQ.type === QuestionType.MULTIPLE_CHOICE && hasAnswer); 
    }
  };

  const handleCheckMC = () => {
    setIsSubmitted(true);
  };

  const handleGradeEssay = async () => {
    const answer = answers[currentQuestion.id];
    if (!answer) return;

    setIsGradingEssay(true);
    const feedback = await gradeEssayAnswer(currentQuestion, answer);
    setEssayFeedbacks(prev => ({ ...prev, [currentQuestion.id]: feedback }));
    setIsGradingEssay(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setActiveTopicId(null);
    setQuestions([]);
    setAnswers({});
    setEssayFeedbacks({});
    setIsSubmitted(false);
  };

  // Render Dashboard
  if (!activeTopicId) {
    return <Dashboard onSelectTopic={handleSelectTopic} />;
  }

  // Render Quiz Interface
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            <span className="hidden sm:inline">Trang chủ</span>
          </button>
          
          <div className="flex flex-col items-center">
            <h2 className="font-bold text-slate-800 text-sm sm:text-base text-center px-2">{activeTopic?.title}</h2>
            <div className="flex gap-1 mt-1">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === currentQIndex ? 'bg-indigo-600' : 
                    idx < currentQIndex ? 'bg-indigo-200' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="w-20 text-right text-sm font-medium text-slate-500">
            Câu {currentQIndex + 1}/{questions.length}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        {questions.length > 0 ? (
          <QuizQuestion
            question={currentQuestion}
            currentAnswer={answers[currentQuestion.id] || ''}
            onAnswerChange={handleAnswerChange}
            isSubmitted={
              // Logic to determine if current question view should be locked/shown result
              currentQuestion.type === QuestionType.MULTIPLE_CHOICE 
                ? isSubmitted // Managed by Check button for MC
                : !!essayFeedbacks[currentQuestion.id] // Managed by feedback existence for Essay
            }
            essayFeedback={essayFeedbacks[currentQuestion.id]}
            onGradeEssay={handleGradeEssay}
            isGrading={isGradingEssay}
          />
        ) : (
          <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 mb-4">Chủ đề này đang được cập nhật câu hỏi.</p>
            <button onClick={handleReset} className="text-indigo-600 font-medium hover:underline">
              Quay lại danh sách chủ đề
            </button>
          </div>
        )}
      </main>

      {/* Footer Controls */}
      <footer className="bg-white border-t border-slate-200 p-4 sticky bottom-0">
        <div className="max-w-3xl mx-auto flex justify-between items-center gap-4">
          <button
            onClick={handlePrev}
            disabled={currentQIndex === 0}
            className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Quay lại</span>
          </button>

          {/* Action Button Area */}
          <div className="flex-1 flex justify-center">
            {questions.length > 0 && currentQuestion.type === QuestionType.MULTIPLE_CHOICE && !isSubmitted && (
               <button
                onClick={handleCheckMC}
                disabled={!answers[currentQuestion.id]}
                className="px-6 py-2 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 flex items-center gap-2"
               >
                 <CheckCircle2 className="w-5 h-5" /> Kiểm tra
               </button>
            )}
            
            {(isSubmitted || (questions.length > 0 && !!essayFeedbacks[currentQuestion.id])) && (
              <div className="text-sm font-medium text-slate-500 flex items-center bg-slate-100 px-4 py-2 rounded-full">
                {currentQuestion.type === QuestionType.MULTIPLE_CHOICE 
                  ? (answers[currentQuestion.id] === currentQuestion.correctAnswer ? "🎉 Chính xác!" : "💡 Chưa đúng") 
                  : "✅ Đã chấm"}
              </div>
            )}
          </div>

          {isLastQuestion ? (
             <button
               onClick={handleReset}
               className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
             >
               <Award className="w-4 h-4" /> <span className="hidden sm:inline">Hoàn thành</span>
             </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-slate-800 text-white rounded-lg font-medium hover:bg-slate-900 transition-colors flex items-center gap-2"
            >
              <span className="hidden sm:inline">Tiếp theo</span> <ArrowLeft className="w-4 h-4 rotate-180" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}