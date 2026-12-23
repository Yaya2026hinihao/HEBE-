import React, { useState } from 'react';
import {
  Headphones,
  MessageCircle,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  User,
} from 'lucide-react';

interface TicketItem {
  id: string;
  user: string;
  store: string;
  category: '账号权限' | 'AI对练异常' | '积分核对' | '课件播放';
  title: string;
  priority: '紧急' | '普通';
  status: 'open' | 'resolved';
  updatedAt: string;
  messages: Array<{ sender: 'ba' | 'agent'; text: string; time: string }>;
}

const INITIAL_TICKETS: TicketItem[] = [
  {
    id: 'CS-1042',
    user: '林雅婷 (BA98201)',
    store: '上海恒隆广场专柜',
    category: 'AI对练异常',
    title: '语音对练提交后评分页偶现加载超时',
    priority: '紧急',
    status: 'open',
    updatedAt: '5分钟前',
    messages: [
      {
        sender: 'ba',
        text: '刚才和“苏太太”完成第3轮对练点击结束，分数转圈大概10秒才出来。',
        time: '14:20',
      },
    ],
  },
  {
    id: 'CS-1041',
    user: '周婉儿 (BA98204)',
    store: '北京SKP专柜',
    category: '积分核对',
    title: '昨晚完成的秋季彩妆学习任务积分未实时到账',
    priority: '普通',
    status: 'open',
    updatedAt: '32分钟前',
    messages: [
      {
        sender: 'ba',
        text: '已经看完了全部课件并且通过了随堂小测，但任务积分还是显示0分。',
        time: '13:52',
      },
    ],
  },
  {
    id: 'CS-1038',
    user: '郑芷若 (BA98208)',
    store: '广州太古汇专柜',
    category: '账号权限',
    title: '新调店BA账号所属专柜变更申请',
    priority: '普通',
    status: 'resolved',
    updatedAt: '昨天 18:10',
    messages: [
      {
        sender: 'ba',
        text: '我本周从天河城调至太古汇专柜，麻烦同步更新门店归属。',
        time: '昨天 17:45',
      },
      {
        sender: 'agent',
        text: '已为您完成组织架构门店变更，当前可正常参与太古汇专柜月度排名。',
        time: '昨天 18:10',
      },
    ],
  },
];

export const CustomerServiceView: React.FC = () => {
  const [tickets, setTickets] = useState<TicketItem[]>(INITIAL_TICKETS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_TICKETS[0].id);
  const [replyText, setReplyText] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');

  const filteredTickets = tickets.filter((t) =>
    statusFilter === 'all' ? true : t.status === statusFilter
  );

  const selectedTicket = tickets.find((t) => t.id === selectedId) || tickets[0];

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicket) return;
    const msg = replyText.trim();
    setTickets((prev) =>
      prev.map((t) =>
        t.id === selectedTicket.id
          ? {
              ...t,
              updatedAt: '刚刚',
              messages: [...t.messages, { sender: 'agent', text: msg, time: '刚刚' }],
            }
          : t
      )
    );
    setReplyText('');
  };

  const handleResolve = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'resolved', updatedAt: '刚刚' } : t))
    );
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            CUSTOMER SERVICE DESK
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            客服后台
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            一线BA使用咨询、AI陪练技术反馈及专柜账号工单统一受理工作台
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 cursor-pointer focus:outline-none"
          >
            <option value="all">全部工单 ({tickets.length})</option>
            <option value="open">处理中 ({tickets.filter((t) => t.status === 'open').length})</option>
            <option value="resolved">已解决 ({tickets.filter((t) => t.status === 'resolved').length})</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Ticket List */}
        <div className="lg:col-span-5 space-y-2.5">
          {filteredTickets.map((ticket) => {
            const isSelected = selectedTicket?.id === ticket.id;
            return (
              <div
                key={ticket.id}
                onClick={() => setSelectedId(ticket.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all text-xs space-y-2 ${
                  isSelected
                    ? 'bg-rose-50/60 border-rose-400 shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">{ticket.id}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                      {ticket.category}
                    </span>
                    {ticket.priority === '紧急' && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-semibold">
                        紧急
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      ticket.status === 'open'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {ticket.status === 'open' ? '待处理' : '已完结'}
                  </span>
                </div>

                <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{ticket.title}</h4>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    {ticket.user} · {ticket.store}
                  </span>
                  <span>{ticket.updatedAt}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ticket Detail & Chat */}
        {selectedTicket && (
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between min-h-[440px]">
            <div>
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-rose-600" />
                    <h3 className="font-bold text-slate-900 text-sm">{selectedTicket.title}</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                    <User className="w-3 h-3" />
                    {selectedTicket.user} · {selectedTicket.store}
                  </p>
                </div>

                {selectedTicket.status === 'open' && (
                  <button
                    onClick={() => handleResolve(selectedTicket.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    标记已解决
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-3 max-h-[260px] overflow-y-auto p-1">
                {selectedTicket.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.sender === 'agent' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-xl p-3 text-xs space-y-1 ${
                        m.sender === 'agent'
                          ? 'bg-[#b84734] text-white rounded-br-none'
                          : 'bg-slate-100 text-slate-800 rounded-bl-none'
                      }`}
                    >
                      <p className="leading-relaxed">{m.text}</p>
                      <span
                        className={`text-[10px] block ${
                          m.sender === 'agent' ? 'text-white/70 text-right' : 'text-slate-400'
                        }`}
                      >
                        {m.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSendReply} className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
              <input
                type="text"
                placeholder="输入客服回复内容，发送给专柜BA..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                发送回复
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
