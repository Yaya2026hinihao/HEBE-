import React, { useState } from 'react';
import {
  CalendarRange,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
} from 'lucide-react';
import { MOCK_TASKS } from '../../data/mockData';
import { TaskMonitorItem } from '../../types';

export const TaskManagementView: React.FC = () => {
  const [tasks, setTasks] = useState<TaskMonitorItem[]>(MOCK_TASKS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newScope, setNewScope] = useState<'全国' | '区域'>('全国');
  const [newType, setNewType] = useState<'练习任务' | '学习任务'>('练习任务');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: TaskMonitorItem = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      scopeTag: newScope,
      typeTag: newType,
      completedCount: 0,
      totalCount: 771,
      completionRate: 0,
      deadline: '7天后截止',
      status: 'active',
    };
    setTasks([newTask, ...tasks]);
    setShowCreateModal(false);
    setNewTaskTitle('');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            TASK OPERATION
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            周期任务与考核
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            发布全国新品通关练兵、每日必修微课与区域定制督导学习任务
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm"
        >
          <Plus className="w-4 h-4" />
          发布新培训任务
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-all space-y-3 bg-white"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-800 text-sm">{task.title}</h3>
                <div className="flex gap-1">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                    {task.scopeTag}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-orange-50 text-orange-600 font-medium">
                    {task.typeTag}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  当前进度: {task.completedCount} / {task.totalCount || 771} 人已达标
                </span>
                <span className="font-bold text-rose-600">{task.completionRate}%</span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-rose-500 h-2 rounded-full transition-all"
                  style={{ width: `${Math.max(task.completionRate, 3)}%` }}
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {task.deadline}
                </span>
                <button className="text-rose-600 hover:underline font-medium">查看达标明细</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">发布全国/区域新任务</h3>
            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">任务名称</label>
                <input
                  type="text"
                  required
                  placeholder="例如：2026年国庆新品奢宠专柜实战通关"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">覆盖范围</label>
                  <select
                    value={newScope}
                    onChange={(e) => setNewScope(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                  >
                    <option value="全国">全国</option>
                    <option value="区域">区域</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">任务类别</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                  >
                    <option value="练习任务">练习任务 (AI对练)</option>
                    <option value="学习任务">学习任务 (课件与试卷)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg font-semibold"
                >
                  立即下发
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
