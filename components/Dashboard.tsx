import React, { useState } from 'react';
import { TOPICS } from '../constants';
import { GradeLevel, Topic } from '../types';
import { BookOpen, Trophy, Star, Monitor, Smartphone, Code, Globe, Database, Cpu } from 'lucide-react';

interface DashboardProps {
  onSelectTopic: (topicId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelectTopic }) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(GradeLevel.GRADE_6);

  const filteredTopics = TOPICS.filter(t => t.grade === selectedGrade);

  const tabs = [
    { label: 'Lớp 6', value: GradeLevel.GRADE_6 },
    { label: 'Lớp 7', value: GradeLevel.GRADE_7 },
    { label: 'Lớp 8', value: GradeLevel.GRADE_8 },
    { label: 'Lớp 9', value: GradeLevel.GRADE_9 },
  ];

  const getThemeIcon = (iconChar: string) => {
    switch (iconChar) {
      case 'A': return <Monitor />;
      case 'B': return <Globe />;
      case 'C': return <Database />;
      case 'D': return <Smartphone />;
      case 'E': return <BookOpen />;
      case 'F': return <Code />;
      default: return <Cpu />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10 fade-in">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Luyện thi <span className="text-indigo-600">Tin học THCS</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Hệ thống ôn tập bám sát sách giáo khoa <strong>Kết nối tri thức</strong> với công nghệ chấm điểm AI.
        </p>
      </div>

      {/* Grade Selection Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 fade-in">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setSelectedGrade(tab.value)}
            className={`px-6 py-2 rounded-full font-bold transition-all duration-200 ${
              selectedGrade === tab.value
                ? 'bg-indigo-600 text-white shadow-lg scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Topics Grid */}
      <div className="grid md:grid-cols-2 gap-6 fade-in">
        {filteredTopics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => onSelectTopic(topic.id)}
            className="group relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 text-left flex items-start gap-4 hover:-translate-y-1"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300 ${
              selectedGrade === GradeLevel.GRADE_6 ? 'bg-green-100 text-green-600' :
              selectedGrade === GradeLevel.GRADE_7 ? 'bg-blue-100 text-blue-600' :
              selectedGrade === GradeLevel.GRADE_8 ? 'bg-orange-100 text-orange-600' :
              'bg-purple-100 text-purple-600'
            }`}>
              {getThemeIcon(topic.icon)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                  {topic.title}
                </h3>
                {topic.theme && (
                  <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded-md uppercase tracking-wide">
                    {topic.theme}
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                {topic.description}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Vào ôn tập</span>
                <span>→</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">Chương trình chuẩn</h4>
          <p className="text-slate-500 text-sm">Nội dung biên soạn theo SGK Kết nối tri thức mới nhất.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">AI Trợ giảng</h4>
          <p className="text-slate-500 text-sm">Chấm điểm tự luận chi tiết, giải thích trắc nghiệm thông minh.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">Đánh giá năng lực</h4>
          <p className="text-slate-500 text-sm">Phản hồi tức thì giúp học sinh nắm vững kiến thức.</p>
        </div>
      </div>
    </div>
  );
};