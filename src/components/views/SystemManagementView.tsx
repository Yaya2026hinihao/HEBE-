import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  UserCog,
  FileSpreadsheet,
  Key,
  Plus,
  Search,
} from 'lucide-react';

export const SystemManagementView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'logs'>('users');

  const users = [
    { name: '杨萌', email: 'yangmeng@salesboost.ai', role: '超级管理员 (HQ总监)', status: '正常', lastLogin: '今天 18:40' },
    { name: '张薇', email: 'zhangwei@salesboost.ai', role: '华东大区培训经理', status: '正常', lastLogin: '今天 16:12' },
    { name: '李浩', email: 'lihao@salesboost.ai', role: '华南大区培训经理', status: '正常', lastLogin: '昨天 09:30' },
    { name: '陈雪', email: 'chenxue@salesboost.ai', role: '华北大区培训经理', status: '正常', lastLogin: '3天前' },
    { name: '王建国', email: 'wangjg@salesboost.ai', role: '西南大区培训经理', status: '正常', lastLogin: '昨天 14:22' },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            SYSTEM ADMINISTRATION
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            系统管理与权限审计
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            企业组织架构、总部督导角色、各区域门店账号及操作安全日志
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm">
          <Plus className="w-4 h-4" />
          邀请管理员
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'users' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          用户账号列表
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'roles' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          角色与数据权限
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'logs' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          操作审计日志
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <div className="relative max-w-sm w-full">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索姓名、邮箱、角色..."
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">管理员姓名</th>
                  <th className="py-3 px-4">邮箱账号</th>
                  <th className="py-3 px-4">管理角色</th>
                  <th className="py-3 px-4">状态</th>
                  <th className="py-3 px-4">最近登录时间</th>
                  <th className="py-3 px-4 text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.email} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">{u.name}</td>
                    <td className="py-3 px-4 text-slate-500 font-mono">{u.email}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{u.role}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 font-medium">
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">{u.lastLogin}</td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-rose-600 hover:underline">编辑权限</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
