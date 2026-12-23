import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Brain,
  Target,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

export const BAAnalysisView: React.FC = () => {
  const [activeDimension, setActiveDimension] = useState<'skills' | 'behavior' | 'conversion'>('skills');

  const skillMetrics = [
    { title: '破冰与顾客画像识别', score: 88, status: '良好', trend: '+4.2%' },
    { title: '高端抗老线成分解析', score: 62, status: '薄弱需专训', trend: '-2.1%' },
    { title: '异议处理与价格异见化解', score: 58, status: '薄弱需专训', trend: '+1.5%' },
    { title: '试色体验与情境代入', score: 84, status: '良好', trend: '+6.8%' },
    { title: '连带高客单与会员邀约', score: 71, status: '达标', trend: '+3.0%' },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            BA OPERATIONS INSIGHT
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            BA 培训实效与运营能力分析
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            基于AI对练对话语音大模型与考试结果，全景呈现BA专业能力长短板
          </p>
        </div>
      </div>

      {/* 3 tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveDimension('skills')}
          className={`px-4 py-2 border-b-2 -mb-px transition-colors ${
            activeDimension === 'skills'
              ? 'border-rose-600 text-rose-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          核心五维能力雷达
        </button>
        <button
          onClick={() => setActiveDimension('behavior')}
          className={`px-4 py-2 border-b-2 -mb-px transition-colors ${
            activeDimension === 'behavior'
              ? 'border-rose-600 text-rose-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          话术断层与高频卡壳场景
        </button>
        <button
          onClick={() => setActiveDimension('conversion')}
          className={`px-4 py-2 border-b-2 -mb-px transition-colors ${
            activeDimension === 'conversion'
              ? 'border-rose-600 text-rose-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          培训达标与专柜客单转化
        </button>
      </div>

      {/* Dimension Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <Target className="w-4 h-4 text-rose-600" />
            全国BA各能力项评分与环比走势
          </h3>

          <div className="space-y-3">
            {skillMetrics.map((item) => (
              <div key={item.title} className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">{item.title}</span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] ${
                      item.score >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {item.status}
                    </span>
                    <span className="font-bold text-slate-900">{item.score}分</span>
                  </div>
                </div>

                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full ${item.score >= 80 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              AI 运营策略建议
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              基于近7天 1,892 次对练质检大数据提炼
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-lg text-purple-900 space-y-1">
                <span className="font-bold text-purple-800">1. 重点攻克抗老线客诉断层</span>
                <p className="text-purple-700 leading-relaxed">
                  建议下周发布专项通关微任务《玻色因与视黄醇耐受期指导》，要求每位BA与数字人白领至少完成3次实战。
                </p>
              </div>

              <div className="p-3 bg-amber-50/70 border border-amber-100 rounded-lg text-amber-900 space-y-1">
                <span className="font-bold text-amber-800">2. 华北区域彩妆连带话术需督导介入</span>
                <p className="text-amber-700 leading-relaxed">
                  华北专柜客单价略低，建议在早班会前播放《底妆搭配定妆喷雾连带话术》实战音频金句。
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-right">
            <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold">
              一键生成下月全员专训计划
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
