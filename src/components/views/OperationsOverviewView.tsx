import React from 'react';
import { MonitorPlay, Activity, Cpu, ShieldCheck, Wifi, Clock } from 'lucide-react';

export const OperationsOverviewView: React.FC = () => {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
          SYSTEM OPERATIONS
        </span>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
          系统运行概览与服务健康监控
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          全网BA并发实训并发数、大模型推理延迟、音频流合成质量与节点负载
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-500">当前实时在线BA</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">142 人</div>
          <span className="text-[10px] text-emerald-600 mt-1 block">高峰期无拥堵</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-500">大模型首字延迟</span>
          <div className="text-2xl font-bold text-emerald-600 mt-1">280 ms</div>
          <span className="text-[10px] text-slate-400 mt-1 block">优于行业基线 450ms</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-500">语音合成吞吐量 (TTS)</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">99.98%</div>
          <span className="text-[10px] text-emerald-600 mt-1 block">零丢包/失真</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-500">知识库向量检索准确率</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">96.4%</div>
          <span className="text-[10px] text-slate-400 mt-1 block">Top-3 召回率</span>
        </div>
      </div>
    </div>
  );
};
