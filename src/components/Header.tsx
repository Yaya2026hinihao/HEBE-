import React, { useState } from 'react';
import {
  Menu,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Maximize2,
  Minimize2,
  Bell,
  Globe,
  X,
  User,
  SlidersHorizontal,
  CheckCircle2,
} from 'lucide-react';
import { MenuItemId } from '../types';
import { MENU_META_MAP } from '../data/mockData';

interface HeaderProps {
  currentMenu: MenuItemId;
  onSelectMenu: (id: MenuItemId) => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMenu,
  onSelectMenu,
  isSidebarCollapsed,
  onToggleSidebar,
  onOpenSearch,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [tabs, setTabs] = useState<MenuItemId[]>(['national-data']);
  const [notificationList, setNotificationList] = useState([
    {
      id: 'n1',
      title: '华东大区全国练习完成率提醒',
      time: '10分钟前',
      unread: true,
      desc: '上海恒隆广场专柜BA已全员完成“新品美妆知识”考核',
    },
    {
      id: 'n2',
      title: 'AI陪练数字人模型微调完成',
      time: '1小时前',
      unread: true,
      desc: '“苏太太（高净值贵妇）”应对逻辑升级完毕，胜率考核更严谨',
    },
  ]);

  // Keep tabs synced with current menu
  React.useEffect(() => {
    if (!tabs.includes(currentMenu)) {
      setTabs((prev) => [...prev, currentMenu]);
    }
  }, [currentMenu, tabs]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const closeTab = (id: MenuItemId, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const newTabs = tabs.filter((t) => t !== id);
    setTabs(newTabs);
    if (currentMenu === id) {
      onSelectMenu(newTabs[newTabs.length - 1]);
    }
  };

  const currentMeta = MENU_META_MAP[currentMenu];

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      {/* Top action bar */}
      <div className="h-13 px-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
            title={isSidebarCollapsed ? '展开侧边栏' : '折叠侧边栏'}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb title */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="text-slate-400">/</span>
            {currentMeta?.parentTitle && (
              <>
                <button
                  onClick={() => currentMeta.parentId && onSelectMenu(currentMeta.parentId as MenuItemId)}
                  className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  {currentMeta.parentTitle}
                </button>
                <span className="text-slate-400">/</span>
              </>
            )}
            <span className="font-medium text-slate-800">
              {currentMeta?.title || '控制台'}
            </span>
          </div>
        </div>

        {/* Right Tools */}
        <div className="flex items-center gap-2">
          {/* Quick Search trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 py-1 text-xs text-slate-500 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">搜索功能、课件或BA...</span>
            <kbd className="hidden sm:inline text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
            title={isFullscreen ? '退出全屏' : '全屏显示'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Language */}
          <button
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors text-xs font-medium flex items-center gap-1"
            title="切换语言"
          >
            <Globe className="w-4 h-4" />
            <span className="text-[11px] font-sans">文/A</span>
          </button>

          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors relative"
              title="系统消息"
            >
              <Bell className="w-4 h-4" />
              {notificationList.some((n) => n.unread) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-200 py-2 z-50 text-xs">
                <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">运营通知 (2)</span>
                  <button
                    onClick={() =>
                      setNotificationList((prev) => prev.map((item) => ({ ...item, unread: false })))
                    }
                    className="text-[11px] text-orange-600 hover:underline"
                  >
                    全部已读
                  </button>
                </div>
                <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  {notificationList.map((item) => (
                    <div key={item.id} className="p-3 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between font-medium text-slate-800">
                        <span>{item.title}</span>
                        <span className="text-[10px] text-slate-400">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="h-4 w-px bg-slate-200 mx-1" />

          {/* User Profile */}
          <div className="flex items-center gap-2 pl-1 cursor-pointer hover:opacity-90">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
              alt="杨萌"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
            />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 leading-none">杨萌</span>
              <span className="text-[10px] text-slate-400 mt-0.5">HQ 培训总监</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation row (as seen in screenshot) */}
      <div className="h-10 px-3 bg-[#fafafa] flex items-center justify-between border-t border-slate-100">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <button
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded"
            title="向左滚动"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {tabs.map((tabId) => {
            const isActive = currentMenu === tabId;
            return (
              <div
                key={tabId}
                onClick={() => onSelectMenu(tabId)}
                className={`flex items-center gap-2 px-3 py-1 text-xs rounded transition-all cursor-pointer select-none ${
                  isActive
                    ? 'bg-[#b84734] text-white shadow-sm font-medium'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{MENU_META_MAP[tabId]?.title || tabId}</span>
                {tabs.length > 1 && (
                  <button
                    onClick={(e) => closeTab(tabId, e)}
                    className={`hover:bg-black/10 rounded-full p-0.5 ${
                      isActive ? 'text-white/80 hover:text-white' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          <button
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded"
            title="向右滚动"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => window.location.reload()}
            className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded transition-colors"
            title="刷新当前视图"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
