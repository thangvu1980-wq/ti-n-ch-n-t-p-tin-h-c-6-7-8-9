import React, { useState } from 'react';
import { Question, QuestionType, EssayFeedback } from '../types';
import { CheckCircle, XCircle, Lightbulb, Send, Loader2, Sparkles, HelpCircle } from 'lucide-react';
import { getHintForQuestion, getSampleEssayAnswer } from '../services/geminiService';

interface QuizQuestionProps {
  question: Question;
  currentAnswer: string;
  onAnswerChange: (answer: string) => void;
  isSubmitted: boolean;
  essayFeedback?: EssayFeedback;
  onGradeEssay?: () => void;
  isGrading?: boolean;
}

export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  currentAnswer,
  onAnswerChange,
  isSubmitted,
  essayFeedback,
  onGradeEssay,
  isGrading
}) => {
  const [hint, setHint] = useState<string | null>(null);
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  
  // State for Essay Sample Answer
  const [sampleAnswer, setSampleAnswer] = useState<string | null>(null);
  const [isLoadingSample, setIsLoadingSample] = useState(false);

  // Reset local state when question changes
  React.useEffect(() => {
    setHint(null);
    setSampleAnswer(null);
  }, [question.id]);

  const handleGetHint = async () => {
    setIsLoadingHint(true);
    const hintText = await getHintForQuestion(question);
    setHint(hintText);
    setIsLoadingHint(false);
  };

  const handleGetSampleAnswer = async () => {
    setIsLoadingSample(true);
    const answer = await getSampleEssayAnswer(question);
    setSampleAnswer(answer);
    setIsLoadingSample(false);
  };

  if (question.type === QuestionType.MULTIPLE_CHOICE) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 fade-in">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-slate-800 leading-relaxed">
            {question.text}
          </h3>
          {!isSubmitted && (
            <button
              onClick={handleGetHint}
              className="text-amber-500 hover:text-amber-600 transition-colors p-2 rounded-full hover:bg-amber-50"
              title="Nhận gợi ý"
            >
              {isLoadingHint ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
            </button>
          )}
        </div>

        {hint && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800 flex gap-2">
            <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p>{hint}</p>
          </div>
        )}

        <div className="space-y-3">
          {question.options?.map((option, index) => {
            const isSelected = currentAnswer === option;
            const isCorrect = question.correctAnswer === option;
            // If submitted, highlight correct answer green, and if selected was wrong, red.
            let optionClass = "border-slate-200 hover:bg-slate-50 cursor-pointer";
            
            if (isSubmitted) {
              if (isCorrect) optionClass = "border-green-500 bg-green-50 text-green-800";
              else if (isSelected && !isCorrect) optionClass = "border-red-500 bg-red-50 text-red-800";
              else optionClass = "border-slate-200 opacity-60";
            } else if (isSelected) {
              optionClass = "border-indigo-500 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500";
            }

            return (
              <div
                key={index}
                onClick={() => !isSubmitted && onAnswerChange(option)}
                className={`flex items-center p-4 border rounded-lg transition-all duration-200 ${optionClass}`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${isSelected || (isSubmitted && isCorrect) ? 'border-current' : 'border-slate-300'}`}>
                  {(isSelected || (isSubmitted && isCorrect)) && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                </div>
                <span className="font-medium">{option}</span>
                {isSubmitted && isCorrect && <CheckCircle className="w-5 h-5 ml-auto text-green-600" />}
                {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 ml-auto text-red-600" />}
              </div>
            );
          })}
        </div>
        
        {isSubmitted && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100 text-blue-800 animate-pulse-once">
            <span className="font-bold">Giải thích: </span>
            {question.explanation}
          </div>
        )}
      </div>
    );
  }

  // Essay Question UI
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 fade-in">
      <div className="mb-4">
        <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full">
          Tự luận - AI Chấm
        </span>
        <h3 className="text-lg font-semibold text-slate-800 leading-relaxed">
          {question.text}
        </h3>
      </div>

      <textarea
        className="w-full p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-[150px] resize-y text-slate-700 mb-4 disabled:bg-slate-100 disabled:text-slate-500"
        placeholder="Nhập câu trả lời của em tại đây..."
        value={currentAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        disabled={isSubmitted || isGrading}
      />

      {isGrading && (
        <div className="flex items-center justify-center p-6 text-indigo-600">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          <span className="font-medium">AI đang đọc và chấm bài của em...</span>
        </div>
      )}

      {/* Control Buttons Area */}
      <div className="flex flex-wrap items-center gap-3">
        {!isSubmitted && !isGrading && currentAnswer.trim().length > 0 && (
           <button
              onClick={onGradeEssay}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
           >
             <Send className="w-4 h-4" /> Nộp bài & Chấm điểm
           </button>
        )}

        {!isSubmitted && !isGrading && !sampleAnswer && (
          <button
            onClick={handleGetSampleAnswer}
            disabled={isLoadingSample}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium text-sm"
          >
            {isLoadingSample ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Bí quá? Xem đáp án mẫu AI
          </button>
        )}
      </div>

      {/* AI Sample Answer Display */}
      {sampleAnswer && (
        <div className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-100 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2 mb-2 text-purple-700 font-bold">
            <Sparkles className="w-5 h-5" />
            <h4>Gợi ý đáp án từ AI:</h4>
          </div>
          <p className="text-slate-700 leading-relaxed bg-white/50 p-3 rounded-lg">
            {sampleAnswer}
          </p>
        </div>
      )}

      {/* Feedback Display */}
      {essayFeedback && (
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-md ${essayFeedback.score >= 8 ? 'bg-green-500' : essayFeedback.score >= 5 ? 'bg-yellow-500' : 'bg-red-500'}`}>
              {essayFeedback.score}
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Kết quả đánh giá</h4>
              <p className="text-sm text-slate-500">Chấm bởi Gemini AI</p>
            </div>
          </div>
          
          <div className="grid gap-3">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-semibold text-slate-700 block mb-1">Nhận xét:</span>
              <p className="text-slate-600">{essayFeedback.feedback}</p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-100">
              <span className="font-semibold text-indigo-800 block mb-1">Gợi ý cải thiện:</span>
              <p className="text-indigo-700">{essayFeedback.suggestion}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};