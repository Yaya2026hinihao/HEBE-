import React, { useState, useEffect } from 'react';
import { Search, X, ChevronRight, Hash } from 'lucide-react';
import { MenuItemId } from '../types';
import { NAV_ITEMS } from '../data/mockData';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (id: MenuItemId) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or listener
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Flattened searchable items
  const allSearchItems: Array<{ id: MenuItemId; title: string; category: string }> = [];
  NAV_ITEMS.forEach((item) => {
    allSearchItems.push({ id: item.id, title: item.title, category: '功能菜单' });
    if (item.children) {
      item.children.forEach((c) => {
        allSearchItems.push({ id: c.id, title: `${item.title} > ${c.title}`, category: '子模块' });
      });
    }
  });

  const filtered = allSearchItems.filter((i) =>
    i.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden">
        <div className="p-3 border-b border-slate-100 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="跳转到菜单模块或搜索（输入拼音或中文）..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-xs text-slate-800 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 divide-y divide-slate-50 text-xs">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-slate-400">无匹配模块</div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className="p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center justify-between text-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Hash className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-medium text-slate-800">{item.title}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <span>{item.category}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 flex justify-between">
          <span>按 ESC 关闭</span>
          <span>按 ↑ ↓ 切换 · 回车选择</span>
        </div>
      </div>
    </div>
  );
};
