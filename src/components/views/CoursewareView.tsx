import React, { useState } from 'react';
import { BookOpen, Play, FileText, Clock, Users, Plus, Search, Tag } from 'lucide-react';

export const CoursewareView: React.FC = () => {
  const [search, setSearch] = useState('');

  const courses = [
    {
      id: 'c1',
      title: '高奢护肤核心成分与细胞抗衰机制解密',
      category: '成分精讲',
      duration: '18 分钟',
      learnCount: 684,
      score: 9.8,
      type: '视频+互动卡',
      updated: '2026-09-20',
    },
    {
      id: 'c2',
      title: '专柜试色全套手法与面部骨相修饰法',
      category: '彩妆实操',
      duration: '24 分钟',
      learnCount: 512,
      score: 9.6,
      type: '实景示范',
      updated: '2026-09-18',
    },
    {
      id: 'c3',
      title: '从客诉到高客单：高净值顾客心理情绪破译',
      category: '服务破局',
      duration: '15 分钟',
      learnCount: 710,
      score: 9.9,
      type: '案例研讨',
      updated: '2026-09-15',
    },
    {
      id: 'c4',
      title: '秋季换季敏感肌修护配方搭配连带话术',
      category: '销售话术',
      duration: '12 分钟',
      learnCount: 420,
      score: 9.4,
      type: '金句拆解',
      updated: '2026-09-10',
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            COURSEWARE LIBRARY
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            在线课件与学习资源
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            总计 25 份精编数字课件，沉淀品牌美妆专柜核心实操视频与专业背书知识
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm">
          <Plus className="w-4 h-4" />
          上传新课件
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-medium">
                  {course.category}
                </span>
                <span className="text-slate-400">{course.type}</span>
              </div>

              <h3 className="font-bold text-slate-800 text-sm mt-2">{course.title}</h3>

              <div className="flex items-center gap-4 text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {course.learnCount} 人次学过
                </span>
                <span className="text-amber-600 font-semibold">评分 {course.score}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">更新于 {course.updated}</span>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium transition-colors">
                <Play className="w-3 h-3 text-rose-600 fill-rose-600" />
                预览学习
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
