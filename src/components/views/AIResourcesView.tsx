import React, { useState } from 'react';
import { Sparkles, BookmarkCheck, MessageSquare, BookOpen, Plus, Copy, Check } from 'lucide-react';

export const AIResourcesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quotes' | 'scripts'>('quotes');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const goldenQuotes = [
    {
      id: 'g1',
      product: '臻金蕴能紧致赋活面霜',
      quote: '“姐，您看这触肤即融的丝绒质感，它不是浮在表面假润，而是专研微脂囊包裹活性成分直达肌底，睡醒皮肤像喝饱水一样透亮。”',
      category: '质地体验与破冰',
      hitCount: 382,
    },
    {
      id: 'g2',
      product: '黑钻极光焕白双效精华液',
      quote: '“很多美白精华只顾淡斑容易拔干，我们这瓶是水油双相微滴，一边温和代谢黑色素，一边深层锁水，敏感肌在换季也能安心白一个度。”',
      category: '功效与成分对比',
      hitCount: 520,
    },
    {
      id: 'g3',
      product: '轻透凝时哑光持妆粉底液',
      quote: '“现在很多柜员都推荐纯哑光，但容易显细纹。咱们这款是‘微光绒雾感’，刚上妆服帖，带妆6小时后出一点自然油脂反而更显贵气。”',
      category: '试色与促单技巧',
      hitCount: 418,
    },
  ];

  const scripts = [
    { id: 's1', name: '高净值熟龄肌：高端面霜与精华连带套组促单剧本', steps: 6, difficulty: '高' },
    { id: 's2', name: '年轻敏感肌：换季屏障修护与温和无添加话术攻坚', steps: 4, difficulty: '中' },
    { id: 's3', name: '男士送礼客群：快速挖掘收礼人偏好与礼盒高客单促成', steps: 5, difficulty: '中' },
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            AI CORPUS & SCRIPTS
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            AI 资源管理 (话术金句与剧本)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            包含 22 句官方背书产品金句与 8 个专柜全流程实战对练剧本
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm">
          <Plus className="w-4 h-4" />
          录入金句/剧本
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveTab('quotes')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'quotes' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookmarkCheck className="w-4 h-4" />
          产品金句库 (22)
        </button>
        <button
          onClick={() => setActiveTab('scripts')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 -mb-px ${
            activeTab === 'scripts' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          场景剧本 (8)
        </button>
      </div>

      {activeTab === 'quotes' && (
        <div className="grid grid-cols-1 gap-3">
          {goldenQuotes.map((g) => (
            <div
              key={g.id}
              className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 hover:border-slate-300 transition-all text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                  {g.product}
                </span>
                <span className="text-slate-400">调用 {g.hitCount} 次</span>
              </div>
              <p className="text-slate-800 font-medium leading-relaxed">{g.quote}</p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-400">
                <span>分类：{g.category}</span>
                <button
                  onClick={() => handleCopy(g.id, g.quote)}
                  className="flex items-center gap-1 text-slate-600 hover:text-rose-600 transition-colors font-medium"
                >
                  {copiedId === g.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">已复制金句</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>复制金句</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'scripts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scripts.map((s) => (
            <div key={s.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h4 className="font-bold text-slate-800 text-sm">{s.name}</h4>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>对练环节：{s.steps} 轮交互</span>
                <span className="px-2 py-0.5 bg-orange-50 text-orange-600 rounded">难度：{s.difficulty}</span>
              </div>
              <button className="w-full mt-2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors">
                编辑剧本节点树
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
