import React, { useState } from 'react';
import { Coins, Award, Gift, ArrowUpRight, Plus, Sliders } from 'lucide-react';

export const PointsManagementView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'mall' | 'records'>('rules');

  const rules = [
    { name: '完成日常AI陪练通关 (评分≥80)', points: '+15 积分/次', cap: '每日上限 45 积分', type: '对练激励' },
    { name: '学习在线微课视频并达标', points: '+20 积分/课', cap: '每门限领 1 次', type: '课件学习' },
    { name: '月度理论与情景考试满分', points: '+100 积分', cap: '月度结算', type: '考试考核' },
    { name: '专柜月度连带促单话术获评优秀案例', points: '+200 积分', cap: '督导评选', type: '实战荣誉' },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            POINTS & REWARDS
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            积分管理与成长激励机制
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            通过量化积分驱动BA自主对练、微课精进与高难度客诉挑战
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm">
          <Plus className="w-4 h-4" />
          调整积分发放规则
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Coins className="w-4 h-4 text-amber-500" />
          现行积分获取规则体系
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {rules.map((rule) => (
            <div key={rule.name} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">{rule.name}</span>
                <span className="font-bold text-amber-600 font-mono text-sm">{rule.points}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-[11px]">
                <span>{rule.type}</span>
                <span>{rule.cap}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
