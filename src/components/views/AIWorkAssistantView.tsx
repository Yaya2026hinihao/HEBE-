import React, { useState } from 'react';
import {
  Wand2,
  Sparkles,
  FileText,
  MessageSquare,
  CalendarCheck,
  Send,
  Copy,
  Check,
  Clock,
} from 'lucide-react';

interface AssistantTool {
  id: string;
  title: string;
  desc: string;
  tag: string;
  samplePrompt: string;
  sampleOutput: string;
}

const ASSISTANT_TOOLS: AssistantTool[] = [
  {
    id: 'briefing',
    title: '专柜早晚班会纪要生成',
    desc: '输入当日重点SKU与昨日对练薄弱项，一键生成5分钟晨会宣导脚本',
    tag: '门店管理',
    samplePrompt: '今天主推黑钻精华，重点纠正昨天BA对“敏感肌耐受”回答不规范的问题。',
    sampleOutput:
      '【专柜晨会 5 分钟宣导稿】\n1. 今日核心目标：主推黑钻极光焕白双效精华液，配合特护霜做敏感肌维稳连带。\n2. 昨日AI陪练复盘：部分伙伴在回答“敏感肌能否使用”时直接承诺零刺激，规范话术应先引导手腕耳后皮试，再强调水油双相温和配比。\n3. 实战演练：早班会后两两分组完成 1 轮异议应答抽查。',
  },
  {
    id: 'polish',
    title: 'BA 实战话术一键润色',
    desc: '将口语化卖点描述转化为更具高奢感与信任感的专柜标准话术',
    tag: '话术共创',
    samplePrompt: '这个面霜很润，适合干皮用，擦了不会卡粉，还能抗老。',
    sampleOutput:
      '“姐，这款面霜采用了微脂囊锁水科技，上脸是触肤即融的丝绒质感。秋冬季节用它打底，后续上粉底非常服帖不卡纹，同时里面的多肽精粹能帮助皮肤保持紧致弹性。”',
  },
  {
    id: 'weekly',
    title: '区域培训周报智能汇总',
    desc: '自动汇总本周考试均分、任务达标率及各门店高频失分点',
    tag: '数据总结',
    samplePrompt: '汇总华东大区本周任务完成率74.2%及薄弱知识点。',
    sampleOutput:
      '【华东大区本周培训运营周报】\n• 整体进度：周度任务完成率 74.2%（环比 +4.1%），平均考试分数 84.5 分。\n• 标杆门店：上海恒隆广场专柜全员通关率 100%。\n• 下周动作：针对“高客单礼盒促单”薄弱项下发专项 3 分钟微课任务。',
  },
];

export const AIWorkAssistantView: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<AssistantTool>(ASSISTANT_TOOLS[0]);
  const [inputValue, setInputValue] = useState(ASSISTANT_TOOLS[0].samplePrompt);
  const [outputValue, setOutputValue] = useState(ASSISTANT_TOOLS[0].sampleOutput);
  const [copied, setCopied] = useState(false);

  const handleSelectTool = (tool: AssistantTool) => {
    setSelectedTool(tool);
    setInputValue(tool.samplePrompt);
    setOutputValue(tool.sampleOutput);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setOutputValue(
      `【${selectedTool.title} · 已生成】\n基于您的输入：“${inputValue.trim()}”\n\n建议执行方案：\n1. 核心卖点提炼：突出专柜专业背书与肌肤实际体验感，避免生硬推销。\n2. 标准化跟进：同步下发至对应门店BA学习清单，并在本周AI陪练中设为必考场景。`
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            AI WORK ASSISTANT
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            AI 工作助手
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            面向培训督导与门店店长的日常提效工具箱，支持晨会纪要、话术润色与周报自动撰写
          </p>
        </div>
      </div>

      {/* Tool Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ASSISTANT_TOOLS.map((tool) => {
          const active = selectedTool.id === tool.id;
          return (
            <div
              key={tool.id}
              onClick={() => handleSelectTool(tool)}
              className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                active
                  ? 'bg-rose-50/70 border-rose-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                  <Wand2 className="w-4 h-4" />
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                  {tool.tag}
                </span>
              </div>
              <h3 className="font-bold text-slate-800 text-sm">{tool.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{tool.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-rose-600" />
              输入需求要点 ({selectedTool.title})
            </h3>
            <textarea
              rows={7}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="请输入产品名称、门店情况或需要润色的原始话术..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-rose-500 leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              平均耗时 1.2 秒
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              立即生成内容
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                助手生成结果预览
              </h3>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs text-slate-600 hover:text-rose-600 font-medium cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制正文</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-3 p-4 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed min-h-[190px]">
              {outputValue}
            </pre>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>内容已匹配品牌合规词库校验</span>
            <span className="flex items-center gap-1 text-emerald-600 font-medium">
              <CalendarCheck className="w-3.5 h-3.5" />
              可直接同步到门店任务
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
