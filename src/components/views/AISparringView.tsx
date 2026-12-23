import React, { useState } from 'react';
import {
  Bot,
  UserCheck,
  Sparkles,
  Play,
  Volume2,
  Sliders,
  CheckCircle2,
  MessageSquare,
  Award,
} from 'lucide-react';
import { MOCK_DIGITAL_PERSONAS } from '../../data/mockData';

interface AISparringViewProps {
  initialTarget?: string;
}

export const AISparringView: React.FC<AISparringViewProps> = ({ initialTarget }) => {
  const [selectedPersona, setSelectedPersona] = useState(MOCK_DIGITAL_PERSONAS[0]);
  const [simulating, setSimulating] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    {
      sender: 'ai',
      text: '（走近专柜）你们这个黑钻精华，我小姐妹说用起来搓泥，而且味道香精味重，你们专柜价格还卖这么贵，到底好不好用啊？',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: '原来是因为没有在手心温热乳化呀！那如果我是敏感干皮，换季容易刺痛，用你们这个也能修护吗？',
        },
      ]);
    }, 1000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            AI SPARRING & DIGITAL PERSONAS
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            AI 陪练管理与数字人顾客实训
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            共计 13 位各具性格偏好的AI数字人顾客，提供毫秒级多轮语音对练与实时打分
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Personas List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            数字人顾客角色库 (13位)
          </h3>
          {MOCK_DIGITAL_PERSONAS.map((p) => {
            const isSelected = selectedPersona.id === p.id;
            return (
              <div
                key={p.id}
                onClick={() => setSelectedPersona(p)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-rose-50/70 border-rose-400 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-rose-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-800 text-xs">{p.name}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-medium">
                        {p.difficulty}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{p.role}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>配置场景: {p.scenarios} 个</span>
                  <span className="text-emerald-600 font-medium">全国均分 {p.avgScore}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Sparring Sandbox */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-2xs min-h-[480px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-rose-600" />
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">
                    对练沙箱：{selectedPersona.name}
                  </h3>
                  <span className="text-[10px] text-slate-400">
                    性格偏好: {selectedPersona.role}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] px-2 py-1 bg-emerald-50 text-emerald-700 rounded font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  大模型就绪 (延迟 320ms)
                </span>
              </div>
            </div>

            {/* Chat Transcript */}
            <div className="mt-4 space-y-3 max-h-[300px] overflow-y-auto p-2">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#b84734] text-white rounded-br-none shadow-xs'
                        : 'bg-slate-100 text-slate-800 rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              placeholder="以BA身份输入你的应对话术（例如：姐您别担心，黑钻精华需要先在手心温热...）"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-rose-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg text-xs font-semibold"
            >
              模拟发送
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
