import React, { useState, useMemo } from 'react';
import {
  User,
  BookOpen,
  Calendar,
  Clock,
  UserCheck,
  MessageSquare,
  BookmarkCheck,
  Layers,
  FileText,
  Search,
  Download,
  ArrowUpDown,
  ChevronRight,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Info,
  CalendarDays,
  Filter,
} from 'lucide-react';
import {
  MOCK_ASSETS,
  MOCK_TASKS,
  MOCK_AI_INSIGHTS,
  MOCK_EMPLOYEES,
} from '../../data/mockData';
import { EmployeeRankItem, MenuItemId } from '../../types';

interface NationalDataViewProps {
  onNavigate: (menuId: MenuItemId) => void;
  onSelectEmployee: (employee: EmployeeRankItem) => void;
}

export const NationalDataView: React.FC<NationalDataViewProps> = ({
  onNavigate,
  onSelectEmployee,
}) => {
  const [activeTab, setActiveTab] = useState<'employee' | 'region'>('employee');
  const [selectedMonth, setSelectedMonth] = useState('2026-08');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedManager, setSelectedManager] = useState('all');
  const [sortField, setSortField] = useState<'totalPoints' | 'taskPoints' | 'learningPoints' | 'completionRate'>('totalPoints');
  const [sortAsc, setSortAsc] = useState(false);

  // Filtered and sorted employees
  const filteredEmployees = useMemo(() => {
    return MOCK_EMPLOYEES.filter((emp) => {
      const matchSearch =
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.jobId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRegion = selectedRegion === 'all' || emp.region === selectedRegion;
      const matchManager = selectedManager === 'all' || emp.manager === selectedManager;
      return matchSearch && matchRegion && matchManager;
    }).sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      return sortAsc ? valA - valB : valB - valA;
    });
  }, [searchQuery, selectedRegion, selectedManager, sortField, sortAsc]);

  const handleSort = (field: 'totalPoints' | 'taskPoints' | 'learningPoints' | 'completionRate') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleExportCSV = () => {
    const headers = ['排名', '员工姓名', '工号', '所属区域', '门店', '总积分', '任务积分', '学习积分', '任务完成率', '月考均分'];
    const rows = filteredEmployees.map((e) => [
      e.rank,
      e.name,
      e.jobId,
      e.region,
      e.store,
      e.totalPoints,
      e.taskPoints,
      e.learningPoints,
      `${e.completionRate}%`,
      e.examAvgScore,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `全国员工学习力排名_${selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Title area */}
      <div>
        <span className="text-[11px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">
          DASHBOARD
        </span>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
          全国培训概览
        </h1>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs text-slate-600 font-medium">全国当前已激活BA数</span>
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                771
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 text-slate-600 border border-slate-100">
              <User className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-600 flex items-center justify-between">
            <span>活跃率 94.2%</span>
            <span className="text-slate-400">覆盖全国 128 家专柜</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs text-slate-600 font-medium">本月课件学习次数</span>
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                1,241
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 text-slate-600 border border-slate-100">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-600">人均学习 3.2 次/周</span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
              环比 ↑ -53.85%
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs text-slate-600 font-medium">本月平均任务完成率</span>
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                68.7%
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 text-slate-600 border border-slate-100">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-600">上月同期 61.9%</span>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
              环比 ↑ 6.8%
            </span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs text-slate-600 font-medium">本月全国练习总次数</span>
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                1,892
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 text-slate-600 border border-slate-100">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-600">平均单次对练 7.8 分钟</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
              约 243 小时
            </span>
          </div>
        </div>
      </div>

      {/* 3 Columns Row: Assets Board | Tasks Monitor | AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: 数字资产大盘 (全局通览) - span 4 */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-500" />
              数字资产大盘 (全局通览)
            </h2>
          </div>

          <div className="mt-3 space-y-2.5 flex-1">
            {MOCK_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100/80 transition-colors border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${asset.bgColor}`}
                  >
                    {asset.id === 'course' && <BookOpen className="w-4 h-4" />}
                    {asset.id === 'persona' && <UserCheck className="w-4 h-4" />}
                    {asset.id === 'script' && <MessageSquare className="w-4 h-4" />}
                    {asset.id === 'golden_quotes' && <BookmarkCheck className="w-4 h-4" />}
                    {asset.id === 'questions' && <Layers className="w-4 h-4" />}
                    {asset.id === 'exams' && <FileText className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-800">{asset.title}</h3>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      共计: <span className="font-semibold text-slate-700">{asset.count}</span> {asset.unit}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate(asset.targetMenu)}
                  className="px-2.5 py-1 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors font-medium cursor-pointer"
                >
                  查看
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Column: 全国任务监控 (进行中) - span 4 */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              全国任务监控 (进行中)
            </h2>
            <button
              onClick={() => onNavigate('task-mgmt')}
              className="text-xs text-rose-600 hover:text-rose-700 font-medium flex items-center gap-0.5"
            >
              查看全部任务 &gt;
            </button>
          </div>

          <div className="mt-3 space-y-3 flex-1">
            {MOCK_TASKS.map((task) => (
              <div
                key={task.id}
                className="p-3.5 rounded-lg border border-slate-100 hover:border-slate-200 bg-white transition-all space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-semibold text-slate-800 line-clamp-1">
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      {task.scopeTag}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-50 text-orange-600 border border-orange-200">
                      {task.typeTag}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>
                    当前周期{' '}
                    <span className="font-semibold text-slate-700">
                      {task.completedCount} / {task.totalCount}
                    </span>{' '}
                    人已达标
                  </span>
                  <span className="font-bold text-rose-600">{task.completionRate}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-rose-500 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(task.completionRate, 2)}%` }}
                  />
                </div>

                <div className="text-[10px] text-slate-500 flex items-center gap-1 pt-0.5">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>截止日期: {task.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI 自动洞察: 全国核心薄弱点 - span 4 */}
        <div className="lg:col-span-4 bg-[#1e1b2e] p-5 rounded-xl shadow-xs text-white flex flex-col relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-start justify-between pb-3 border-b border-purple-900/50">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                AI 自动洞察: 全国核心薄弱点
              </h2>
              <p className="text-[10px] text-purple-300/80 mt-0.5">
                该洞察基于近期数据生成，每周刷新
              </p>
            </div>
            <div className="w-6 h-6 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin" />
          </div>

          <div className="mt-3 space-y-3 flex-1">
            {MOCK_AI_INSIGHTS.map((insight, idx) => (
              <div
                key={insight.id}
                className="p-3.5 rounded-lg bg-[#2a263d] border border-purple-900/40 space-y-2 hover:bg-[#322e49] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-semibold text-purple-100">
                    TOP {idx + 1}: {insight.title}
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono shrink-0">
                    完成率: {insight.completionRate}%
                  </span>
                </div>

                <div className="text-[11px] text-purple-200/90 bg-purple-950/50 p-2 rounded border border-purple-800/30 flex items-start gap-1.5">
                  <span className="text-amber-400 shrink-0">💡</span>
                  <div>
                    <span className="font-medium text-amber-300">AI 结论: </span>
                    <span className="text-purple-200">{insight.taskCountText}。</span>
                    <span className="text-purple-300 block mt-0.5">{insight.advice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Rankings & Filter Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        {/* Tab Switcher */}
        <div className="flex items-center gap-8 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab('employee')}
            className={`text-sm font-bold transition-colors pb-1 relative ${
              activeTab === 'employee' ? 'text-rose-600' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            全国员工排行
            {activeTab === 'employee' && (
              <span className="absolute bottom-[-13px] left-0 right-0 h-0.5 bg-rose-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('region')}
            className={`text-sm font-bold transition-colors pb-1 relative ${
              activeTab === 'region' ? 'text-rose-600' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            全国区域培训排行
            {activeTab === 'region' && (
              <span className="absolute bottom-[-13px] left-0 right-0 h-0.5 bg-rose-600" />
            )}
          </button>
        </div>

        {/* Subtitle & Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-slate-500" />
              全国员工学习力排名
            </h3>
            <p className="text-[11px] text-slate-600 mt-0.5">
              点击任意员工下钻个人履历与AI对练档案
            </p>
          </div>

          {/* Interactive filter controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Month selector */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
              <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer text-xs"
              />
            </div>

            {/* Search query */}
            <div className="relative min-w-44">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索姓名、工号"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 text-xs"
              />
            </div>

            {/* Region dropdown */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none text-slate-700 text-xs cursor-pointer"
            >
              <option value="all">全部地区</option>
              <option value="华东大区">华东大区</option>
              <option value="华北大区">华北大区</option>
              <option value="华南大区">华南大区</option>
              <option value="西南大区">西南大区</option>
              <option value="华中大区">华中大区</option>
            </select>

            {/* Manager dropdown */}
            <select
              value={selectedManager}
              onChange={(e) => setSelectedManager(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none text-slate-700 text-xs cursor-pointer"
            >
              <option value="all">全部培训经理</option>
              <option value="张薇">张薇</option>
              <option value="李浩">李浩</option>
              <option value="陈雪">陈雪</option>
              <option value="王建国">王建国</option>
            </select>

            {/* Export Excel Button */}
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg font-medium transition-colors shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              导出 Excel
            </button>
          </div>
        </div>

        {/* Ranking Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50/80 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-16 text-center">排名</th>
                <th className="py-3 px-4">员工姓名</th>
                <th className="py-3 px-4">所属区域</th>
                <th
                  onClick={() => handleSort('totalPoints')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>总积分</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('taskPoints')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>任务积分</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('learningPoints')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>学习积分</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('completionRate')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>任务完成率</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-3 px-4 text-center">月度考试平均分</th>
                <th className="py-3 px-4 text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => onSelectEmployee(emp)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-4 text-center font-bold">
                    {emp.rank === 1 && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 font-extrabold text-xs">
                        1
                      </span>
                    )}
                    {emp.rank === 2 && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-extrabold text-xs">
                        2
                      </span>
                    )}
                    {emp.rank === 3 && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 text-orange-700 font-extrabold text-xs">
                        3
                      </span>
                    )}
                    {emp.rank > 3 && (
                      <span className="text-slate-500 font-medium">{emp.rank}</span>
                    )}
                  </td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
                      />
                      <div>
                        <span className="font-semibold text-slate-900 group-hover:text-rose-600 transition-colors">
                          {emp.name}
                        </span>
                        <span className="text-[10px] text-slate-500 block font-mono">
                          {emp.jobId} · {emp.store}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-slate-700">
                    <span className="font-medium">{emp.region}</span>
                  </td>

                  <td className="py-3 px-4 text-right font-bold text-slate-900">
                    {emp.totalPoints}
                  </td>

                  <td className="py-3 px-4 text-right font-semibold text-slate-700">
                    {emp.taskPoints}
                  </td>

                  <td className="py-3 px-4 text-right font-semibold text-emerald-600">
                    {emp.learningPoints}
                  </td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-amber-500 h-1.5 rounded-full"
                          style={{ width: `${emp.completionRate}%` }}
                        />
                      </div>
                      <span className="text-slate-600 font-mono text-[11px]">
                        {emp.completionRate}%
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <span
                      className={`font-bold ${
                        emp.examAvgScore >= 85
                          ? 'text-emerald-600'
                          : emp.examAvgScore >= 70
                          ? 'text-rose-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {emp.examAvgScore}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectEmployee(emp);
                      }}
                      className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-rose-600 hover:bg-slate-100 rounded transition-colors"
                    >
                      查看档案
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
