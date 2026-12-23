import React, { useState } from 'react';
import { FileCheck2, Layers, FileText, Plus, Search, CheckCircle } from 'lucide-react';

export const ExamManagementView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'questions' | 'papers'>('questions');

  const questions = [
    {
      id: 'q-1',
      question: '当顾客询问“这款面霜价格比专柜同类高出30%，凭什么？”时，最佳应答结构是？',
      type: '实战情境单选题',
      category: '抗老系列',
      difficulty: '高难度',
      correctRate: '42.8%',
    },
    {
      id: 'q-2',
      question: '关于玻色因与视黄醇成分联合使用的耐受期建立，以下哪些指导步骤是正确的？',
      type: '多选题',
      category: '成分知识',
      difficulty: '中难度',
      correctRate: '68.5%',
    },
    {
      id: 'q-3',
      question: '彩妆试色时，对于冷黄皮顾客推荐底妆色号应遵循的首要对比参照基准是？',
      type: '单选题',
      category: '底妆彩妆',
      difficulty: '基础',
      correctRate: '89.2%',
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            EXAMS & QUESTION BANK
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            题目与考试管理
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            题库题目总计 833 题，试卷总数 100 份，覆盖全国统一月考与区域抽测
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm">
          <Plus className="w-4 h-4" />
          录入新试题
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveTab('questions')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'questions' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          题库题目 (833)
        </button>
        <button
          onClick={() => setActiveTab('papers')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'papers' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          考核试卷 (100)
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        {questions.map((q) => (
          <div
            key={q.id}
            className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 space-y-2 text-xs transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-medium">
                  {q.type}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{q.category}</span>
              </div>
              <span className="font-semibold text-rose-600">全员正确率：{q.correctRate}</span>
            </div>

            <p className="font-bold text-slate-800 text-sm">{q.question}</p>

            <div className="pt-2 flex items-center justify-between text-slate-400 text-[11px]">
              <span>难度：{q.difficulty}</span>
              <button className="text-rose-600 hover:underline">查看解析与选项</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
