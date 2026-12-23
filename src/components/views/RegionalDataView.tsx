import React, { useState } from 'react';
import {
  MapPin,
  TrendingUp,
  Award,
  Users,
  Building,
  CheckCircle2,
  Calendar,
  Filter,
} from 'lucide-react';

export const RegionalDataView: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('2026-08');

  const regions = [
    {
      name: '华东大区',
      stores: 42,
      baCount: 268,
      completionRate: 74.2,
      avgScore: 84.5,
      sparringHours: 890,
      leader: '张薇',
      topStore: '上海恒隆广场专柜',
    },
    {
      name: '华南大区',
      stores: 31,
      baCount: 195,
      completionRate: 71.8,
      avgScore: 82.0,
      sparringHours: 640,
      leader: '李浩',
      topStore: '深圳万象城旗舰店',
    },
    {
      name: '华北大区',
      stores: 26,
      baCount: 152,
      completionRate: 65.4,
      avgScore: 78.6,
      sparringHours: 510,
      leader: '陈雪',
      topStore: '北京SKP专柜',
    },
    {
      name: '西南大区',
      stores: 18,
      baCount: 104,
      completionRate: 61.2,
      avgScore: 76.8,
      sparringHours: 320,
      leader: '王建国',
      topStore: '成都IFS国金中心',
    },
    {
      name: '华中大区',
      stores: 11,
      baCount: 52,
      completionRate: 59.0,
      avgScore: 75.1,
      sparringHours: 180,
      leader: '林峰',
      topStore: '武汉武商MALL',
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            REGIONAL PERFORMANCE
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            全国区域培训与对练数据
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            横向对比各大区BA覆盖深度、任务达标率与AI陪练通关表现
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <input
            type="month"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 shadow-2xs font-medium cursor-pointer"
          />
        </div>
      </div>

      {/* Regional Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {regions.map((reg, idx) => (
          <div
            key={reg.name}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">
                  0{idx + 1}
                </span>
                <h3 className="font-bold text-slate-800 text-sm">{reg.name}</h3>
              </div>
              <span className="text-[11px] text-slate-500">负责人: {reg.leader}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="text-[11px] text-slate-400 block">在职活跃BA</span>
                <span className="text-lg font-bold text-slate-800">{reg.baCount} 人</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{reg.stores} 家专柜</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="text-[11px] text-slate-400 block">任务达标率</span>
                <span className="text-lg font-bold text-emerald-600">{reg.completionRate}%</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">月考均分 {reg.avgScore}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs flex items-center justify-between text-slate-600">
              <span>标杆门店: <strong className="text-slate-800">{reg.topStore}</strong></span>
              <span className="text-orange-600 font-medium">累计对练 {reg.sparringHours}h</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
