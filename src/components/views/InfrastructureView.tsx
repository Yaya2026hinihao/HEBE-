import React from 'react';
import { Server, Database, Cloud, Shield, CheckCircle2, HardDrive } from 'lucide-react';

export const InfrastructureView: React.FC = () => {
  const nodes = [
    { name: '上海主节点 (East-Cluster-01)', role: '高并发模型网关 & 向量检索', status: '正常运行', cpu: '34%', mem: '58%' },
    { name: '北京集群 (North-Cluster-02)', role: '数字人音视频渲染与流式传输', status: '正常运行', cpu: '42%', mem: '64%' },
    { name: '深圳专线节点 (South-Cluster-03)', role: '专柜离线题库同步与审计存证', status: '正常运行', cpu: '21%', mem: '40%' },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
          CLOUD INFRASTRUCTURE
        </span>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
          基础设施与计算集群
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          私有化大模型推理卡池、专柜知识库向量数据库与容灾冷备节点
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Server className="w-4 h-4 text-slate-600" />
          多区域集群节点状态
        </h3>

        <div className="space-y-3">
          {nodes.map((node) => (
            <div key={node.name} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="font-bold text-slate-800">{node.name}</span>
                </div>
                <p className="text-slate-500 mt-1">{node.role}</p>
              </div>

              <div className="flex items-center gap-6 text-slate-600">
                <span>CPU负载: <strong className="text-slate-800">{node.cpu}</strong></span>
                <span>内存占用: <strong className="text-slate-800">{node.mem}</strong></span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
                  {node.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
