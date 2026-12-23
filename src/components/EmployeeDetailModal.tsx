import React from 'react';
import {
  X,
  Award,
  BookOpen,
  Bot,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Store,
} from 'lucide-react';
import { EmployeeRankItem } from '../types';

interface EmployeeDetailModalProps {
  employee: EmployeeRankItem | null;
  onClose: () => void;
  onOpenSparring: (name: string) => void;
}

export const EmployeeDetailModal: React.FC<EmployeeDetailModalProps> = ({
  employee,
  onClose,
  onOpenSparring,
}) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 to-[#1e1b2e] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={employee.avatar}
              alt={employee.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-400"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">{employee.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 font-mono">
                  {employee.jobId}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-white font-medium">
                  第 {employee.rank} 名
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-2">
                <Store className="w-3 h-3" />
                {employee.region} · {employee.store} · 督导经理：{employee.manager}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Key Metrics grid */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-orange-50/70 p-3 rounded-lg border border-orange-100">
              <span className="text-[11px] text-orange-700 block">总积分</span>
              <span className="text-xl font-bold text-orange-600">{employee.totalPoints}</span>
              <span className="text-[10px] text-orange-600/80 block mt-0.5">全国排名前 2%</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[11px] text-slate-500 block">任务完成率</span>
              <span className="text-xl font-bold text-slate-800">{employee.completionRate}%</span>
              <span className="text-[10px] text-emerald-600 block mt-0.5">达标周期 4天已超额</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[11px] text-slate-500 block">月考平均分</span>
              <span className={`text-xl font-bold ${employee.examAvgScore >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {employee.examAvgScore} 分
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">近3次考试均分</span>
            </div>
            <div className="bg-purple-50/70 p-3 rounded-lg border border-purple-100">
              <span className="text-[11px] text-purple-700 block">AI对练次数</span>
              <span className="text-xl font-bold text-purple-600">{employee.sparringCount} 次</span>
              <span className="text-[10px] text-purple-600/80 block mt-0.5">对练时长约 6.2小时</span>
            </div>
          </div>

          {/* AI Skill Diagnosis */}
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              AI 学习画像与实战能力诊断
            </h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block mb-1 font-medium">优势项 (实战演练表现优异)</span>
                <ul className="space-y-1 text-slate-700">
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle className="w-3.5 h-3.5" />
                    亲和力破冰与开放式提问准确率 96%
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle className="w-3.5 h-3.5" />
                    黑钻精华成分讲解通俗生动，顾客信任度高
                  </li>
                </ul>
              </div>

              <div>
                <span className="text-slate-500 block mb-1 font-medium">待强化薄弱点 (建议专训)</span>
                <div className="flex flex-wrap gap-1.5">
                  {employee.weakTopics.map((topic, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-700 text-[11px] flex items-center gap-1"
                    >
                      <AlertTriangle className="w-3 h-3" />
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recent AI Sparring Log */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>近期 AI 陪练记录 (数字人顾客实战)</span>
              <button
                onClick={() => {
                  onClose();
                  onOpenSparring(employee.name);
                }}
                className="text-orange-600 hover:text-orange-700 text-xs font-medium"
              >
                发起定向陪练测试 &gt;
              </button>
            </h4>
            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-xs">
              <div className="p-3 flex items-center justify-between bg-white">
                <div>
                  <span className="font-semibold text-slate-800">对练角色：苏太太 (高净值贵妇)</span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    场景：面霜抗衰效果质疑与要求无理由赠送小样
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-600 text-sm">88 分</span>
                  <span className="text-[10px] text-slate-400 block">昨天 16:32</span>
                </div>
              </div>
              <div className="p-3 flex items-center justify-between bg-white">
                <div>
                  <span className="font-semibold text-slate-800">对练角色：林薇 (成分党白领)</span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    场景：对玻色因与胜肽协同抗老成分科学论据刨根问底
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-amber-600 text-sm">74 分</span>
                  <span className="text-[10px] text-slate-400 block">3天前 11:15</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
          >
            关闭
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenSparring(employee.name);
            }}
            className="px-4 py-2 text-xs font-medium bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg transition-colors shadow-sm"
          >
            配置定向提分任务
          </button>
        </div>
      </div>
    </div>
  );
};
