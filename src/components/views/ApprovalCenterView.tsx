import React, { useState } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  User,
} from 'lucide-react';

interface ApprovalRecord {
  id: string;
  title: string;
  type: '任务发布' | '金句入库' | '积分兑换' | '门店特训';
  applicant: string;
  region: string;
  submittedAt: string;
  detail: string;
  status: 'pending' | 'approved' | 'rejected';
}

const INITIAL_APPROVALS: ApprovalRecord[] = [
  {
    id: 'AP-2026091',
    title: '华东大区国庆新品专柜突击对练任务下发申请',
    type: '任务发布',
    applicant: '张薇 (华东大区培训经理)',
    region: '华东大区',
    submittedAt: '今天 10:25',
    detail: '拟面向华东 42 家专柜 268 名BA下发 3 轮新品抗老面霜AI对练任务，周期 5 天。',
    status: 'pending',
  },
  {
    id: 'AP-2026092',
    title: '新增 4 条“高定丝绒唇膏试色”官方产品金句入库',
    type: '金句入库',
    applicant: '李浩 (华南大区培训经理)',
    region: '华南大区',
    submittedAt: '今天 09:10',
    detail: '已通过合规违禁词初审，申请纳入全国产品金句库与AI陪练加分点。',
    status: 'pending',
  },
  {
    id: 'AP-2026093',
    title: 'BA 季度高积分兑换“品牌高奢礼盒”核销审批',
    type: '积分兑换',
    applicant: '林雅婷 (上海恒隆广场专柜)',
    region: '华东大区',
    submittedAt: '昨天 17:40',
    detail: '申请消耗 500 学习积分兑换 Q3 优秀BA纪念礼盒 1 套。',
    status: 'pending',
  },
  {
    id: 'AP-2026089',
    title: '北京SKP专柜新入职BA专项通关考试白名单',
    type: '门店特训',
    applicant: '陈雪 (华北大区培训经理)',
    region: '华北大区',
    submittedAt: '2天前',
    detail: '为 6 名新入职专柜美容顾问开通 14 天新手保护期与基础课件免考通道。',
    status: 'approved',
  },
];

export const ApprovalCenterView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'processed' | 'all'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [approvals, setApprovals] = useState<ApprovalRecord[]>(INITIAL_APPROVALS);

  const handleDecision = (id: string, decision: 'approved' | 'rejected') => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: decision } : item))
    );
  };

  const filtered = approvals.filter((item) => {
    const matchTab =
      activeTab === 'all'
        ? true
        : activeTab === 'pending'
        ? item.status === 'pending'
        : item.status !== 'pending';
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const pendingCount = approvals.filter((a) => a.status === 'pending').length;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            APPROVAL CENTER
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            审批中心
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            集中处理培训任务下发、话术金句入库、积分兑换与专柜特训审批流程
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-semibold">
            待我审批：{pendingCount} 项
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2.5 border-b-2 -mb-px transition-colors ${
              activeTab === 'pending'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            待处理 ({pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('processed')}
            className={`px-4 py-2.5 border-b-2 -mb-px transition-colors ${
              activeTab === 'processed'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            已审批 ({approvals.length - pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2.5 border-b-2 -mb-px transition-colors ${
              activeTab === 'all'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            全部申请
          </button>
        </div>

        <div className="relative pb-2 w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="搜索单号、标题、发起人..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-rose-500"
          />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-xs text-slate-400">
            暂无符合条件的审批单据
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-4 hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400">{item.id}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                    {item.type}
                  </span>
                  <h3 className="font-bold text-slate-800 text-sm">{item.title}</h3>
                </div>
                <p className="text-slate-600">{item.detail}</p>
                <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    发起人：{item.applicant}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    提交时间：{item.submittedAt}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.status === 'pending' ? (
                  <>
                    <button
                      onClick={() => handleDecision(item.id, 'rejected')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-lg font-medium transition-colors cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      驳回
                    </button>
                    <button
                      onClick={() => handleDecision(item.id, 'approved')}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg font-semibold shadow-2xs transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      同意通过
                    </button>
                  </>
                ) : (
                  <span
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      item.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {item.status === 'approved' ? '已同意' : '已驳回'}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
