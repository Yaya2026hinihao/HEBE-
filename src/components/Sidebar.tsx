import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  Users,
  Settings,
  Boxes,
  PackageCheck,
  FolderTree,
  BookMarked,
  CalendarRange,
  BookOpen,
  FileCheck2,
  Bot,
  Coins,
  Sparkles,
  MonitorPlay,
  Server,
  ChevronDown,
  ChevronRight,
  Sparkle,
  ChevronsLeft,
  ChevronsRight,
  Store,
  Link2,
  Wand2,
  ClipboardCheck,
  Headphones,
  BarChart3,
  CalendarDays,
  FileBarChart2,
  SlidersHorizontal,
  UserCog,
  Globe2,
  Map,
  Briefcase,
  GitBranch,
  Layers,
  ListTree,
  ShieldCheck,
  Contact,
  Tags,
  Cpu,
  Smartphone,
  GraduationCap,
  Dumbbell,
  ClipboardList,
  Video,
  Award,
  Target,
  BellRing,
  Send,
  CheckSquare,
  FilePlus2,
  FolderKanban,
  Film,
  UserCheck,
  MessageSquareQuote,
  Quote,
  Star,
  Tag,
  FilePlus,
  Database,
  FileQuestion,
  Files,
  FileCheck,
  Sliders,
  MessageCircle,
  LifeBuoy,
  ShieldAlert,
  MessageSquareWarning,
  FileSearch,
  Images,
  ScanText,
  Terminal,
  BookText,
  AudioLines,
  Languages,
  BrainCircuit,
  Code2,
  FileCode2,
  HardDrive,
  FormInput,
  Webhook,
  ScrollText,
  Radio,
  FolderOpen,
  Timer,
  Wrench,
  Activity,
  FileUp,
} from 'lucide-react';
import { MenuItemId, NavItem } from '../types';
import { NAV_ITEMS } from '../data/mockData';

interface SidebarProps {
  currentMenu: MenuItemId;
  onSelectMenu: (id: MenuItemId) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-4 h-4" />,
  MapPin: <MapPin className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Settings: <Settings className="w-4 h-4" />,
  Boxes: <Boxes className="w-4 h-4" />,
  PackageCheck: <PackageCheck className="w-3.5 h-3.5" />,
  Link2: <Link2 className="w-3.5 h-3.5" />,
  FolderTree: <FolderTree className="w-3.5 h-3.5" />,
  BookMarked: <BookMarked className="w-3.5 h-3.5" />,
  CalendarRange: <CalendarRange className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
  FileCheck2: <FileCheck2 className="w-4 h-4" />,
  Bot: <Bot className="w-4 h-4" />,
  Wand2: <Wand2 className="w-4 h-4" />,
  ClipboardCheck: <ClipboardCheck className="w-4 h-4" />,
  Headphones: <Headphones className="w-4 h-4" />,
  Coins: <Coins className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  MonitorPlay: <MonitorPlay className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-3.5 h-3.5" />,
  CalendarDays: <CalendarDays className="w-3.5 h-3.5" />,
  FileBarChart2: <FileBarChart2 className="w-3.5 h-3.5" />,
  SlidersHorizontal: <SlidersHorizontal className="w-3.5 h-3.5" />,
  UserCog: <UserCog className="w-3.5 h-3.5" />,
  Globe2: <Globe2 className="w-3.5 h-3.5" />,
  Map: <Map className="w-3.5 h-3.5" />,
  Briefcase: <Briefcase className="w-3.5 h-3.5" />,
  GitBranch: <GitBranch className="w-3.5 h-3.5" />,
  Layers: <Layers className="w-3.5 h-3.5" />,
  ListTree: <ListTree className="w-3.5 h-3.5" />,
  ShieldCheck: <ShieldCheck className="w-3.5 h-3.5" />,
  Contact: <Contact className="w-3.5 h-3.5" />,
  Tags: <Tags className="w-3.5 h-3.5" />,
  Cpu: <Cpu className="w-3.5 h-3.5" />,
  Smartphone: <Smartphone className="w-3.5 h-3.5" />,
  GraduationCap: <GraduationCap className="w-3.5 h-3.5" />,
  Dumbbell: <Dumbbell className="w-3.5 h-3.5" />,
  ClipboardList: <ClipboardList className="w-3.5 h-3.5" />,
  Video: <Video className="w-3.5 h-3.5" />,
  Award: <Award className="w-3.5 h-3.5" />,
  Target: <Target className="w-3.5 h-3.5" />,
  BellRing: <BellRing className="w-3.5 h-3.5" />,
  Send: <Send className="w-3.5 h-3.5" />,
  CheckSquare: <CheckSquare className="w-3.5 h-3.5" />,
  FilePlus2: <FilePlus2 className="w-3.5 h-3.5" />,
  FolderKanban: <FolderKanban className="w-3.5 h-3.5" />,
  Film: <Film className="w-3.5 h-3.5" />,
  UserCheck: <UserCheck className="w-3.5 h-3.5" />,
  MessageSquareQuote: <MessageSquareQuote className="w-3.5 h-3.5" />,
  Quote: <Quote className="w-3.5 h-3.5" />,
  Star: <Star className="w-3.5 h-3.5" />,
  Tag: <Tag className="w-3.5 h-3.5" />,
  FilePlus: <FilePlus className="w-3.5 h-3.5" />,
  Database: <Database className="w-3.5 h-3.5" />,
  FileQuestion: <FileQuestion className="w-3.5 h-3.5" />,
  Files: <Files className="w-3.5 h-3.5" />,
  FileCheck: <FileCheck className="w-3.5 h-3.5" />,
  Sliders: <Sliders className="w-3.5 h-3.5" />,
  MessageCircle: <MessageCircle className="w-3.5 h-3.5" />,
  LifeBuoy: <LifeBuoy className="w-3.5 h-3.5" />,
  ShieldAlert: <ShieldAlert className="w-3.5 h-3.5" />,
  MessageSquareWarning: <MessageSquareWarning className="w-3.5 h-3.5" />,
  FileSearch: <FileSearch className="w-3.5 h-3.5" />,
  Images: <Images className="w-3.5 h-3.5" />,
  ScanText: <ScanText className="w-3.5 h-3.5" />,
  Terminal: <Terminal className="w-3.5 h-3.5" />,
  BookText: <BookText className="w-3.5 h-3.5" />,
  AudioLines: <AudioLines className="w-3.5 h-3.5" />,
  Languages: <Languages className="w-3.5 h-3.5" />,
  BrainCircuit: <BrainCircuit className="w-3.5 h-3.5" />,
  Code2: <Code2 className="w-3.5 h-3.5" />,
  FileCode2: <FileCode2 className="w-3.5 h-3.5" />,
  HardDrive: <HardDrive className="w-3.5 h-3.5" />,
  FormInput: <FormInput className="w-3.5 h-3.5" />,
  Webhook: <Webhook className="w-3.5 h-3.5" />,
  ScrollText: <ScrollText className="w-3.5 h-3.5" />,
  Radio: <Radio className="w-3.5 h-3.5" />,
  FolderOpen: <FolderOpen className="w-3.5 h-3.5" />,
  Timer: <Timer className="w-3.5 h-3.5" />,
  Wrench: <Wrench className="w-3.5 h-3.5" />,
  Activity: <Activity className="w-3.5 h-3.5" />,
  FileUp: <FileUp className="w-3.5 h-3.5" />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentMenu,
  onSelectMenu,
  isCollapsed,
  onToggleCollapse,
  selectedBrand,
  onBrandChange,
}) => {
  // Store expanded state for items with dropdowns
  const [expandedItems, setExpandedItems] = React.useState<Record<string, boolean>>({
    'product-category': false,
    'ba-analysis': false,
    'system-mgmt': false,
    'task-mgmt': false,
    'online-courseware': false,
    'ai-sparring': false,
    'questions-exams': false,
    'approval-center': false,
    'customer-service': false,
    'ai-resources': false,
    'infrastructure': false,
  });

  // Auto-expand the parent menu if a child route is selected (e.g. via QuickSearch)
  React.useEffect(() => {
    const parentPrefix = currentMenu.split('/')[0];
    if (currentMenu.includes('/') && parentPrefix) {
      setExpandedItems((prev) => (prev[parentPrefix] ? prev : { ...prev, [parentPrefix]: true }));
    }
  }, [currentMenu]);

  const toggleDropdown = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const isItemActive = (item: NavItem) => {
    if (currentMenu === item.id) return true;
    if (item.children?.some((child) => child.id === currentMenu)) return true;
    return false;
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-30 h-screen bg-[#18191f] text-slate-300 flex flex-col transition-all duration-300 border-r border-[#262833] ${
        isCollapsed ? 'w-18' : 'w-64'
      }`}
    >
      {/* Brand Logo & Name */}
      <div className="h-16 flex items-center px-4 border-b border-[#262833] justify-between">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#ea580c] via-[#f97316] to-[#fb923c] flex items-center justify-center text-white shadow-md shadow-orange-950/40 shrink-0">
            <Sparkle className="w-4 h-4 fill-white" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-semibold text-[15px] tracking-wide text-white leading-none">
                SalesBoost AI
              </span>
              <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Training & Sparring
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Customer Selector */}
      {!isCollapsed ? (
        <div className="px-3 pt-3 pb-2">
          <div className="bg-[#21232d] hover:bg-[#272a37] transition-colors rounded-lg p-2 border border-[#2d3142]">
            <div className="text-[11px] text-slate-400 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Store className="w-3 h-3 text-orange-400" />
                服务客户
              </span>
              <span className="text-[9px] px-1 py-0.5 bg-orange-950/60 text-orange-300 rounded font-mono">
                PRO
              </span>
            </div>
            <select
              value={selectedBrand}
              onChange={(e) => onBrandChange(e.target.value)}
              className="w-full bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer truncate"
            >
              <option value="欧莱雅中国集团 (L'OREAL)" className="bg-[#21232d] text-white">
                欧莱雅中国集团 (L'OREAL)
              </option>
              <option value="雅诗兰黛集团 (Estée Lauder)" className="bg-[#21232d] text-white">
                雅诗兰黛集团 (Estée Lauder)
              </option>
              <option value="娇韵诗高端美妆 (Clarins)" className="bg-[#21232d] text-white">
                娇韵诗高端美妆 (Clarins)
              </option>
              <option value="资生堂中国 (Shiseido)" className="bg-[#21232d] text-white">
                资生堂中国 (Shiseido)
              </option>
            </select>
          </div>
        </div>
      ) : (
        <div className="px-2 pt-3 pb-1 flex justify-center">
          <div
            title={`服务客户: ${selectedBrand}`}
            className="w-10 h-10 rounded-lg bg-[#21232d] flex items-center justify-center text-orange-400 cursor-pointer"
          >
            <Store className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Navigation List strictly in requested order */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5 custom-scrollbar">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item);
          const isExpanded = expandedItems[item.id];
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => {
                  if (hasChildren && !isCollapsed) {
                    setExpandedItems((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }));
                  }
                  onSelectMenu(item.id);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  active
                    ? 'bg-[#292c3a] text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-[#21232d]'
                } ${isCollapsed ? 'justify-center px-0' : ''}`}
                title={isCollapsed ? item.title : undefined}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`shrink-0 transition-colors ${
                      active ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {ICON_MAP[item.iconName] || <LayoutDashboard className="w-4 h-4" />}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.title}</span>}
                </div>

                {!isCollapsed && (item.hasDropdown || hasChildren) && (
                  <span
                    onClick={(e) => toggleDropdown(item.id, e)}
                    className="p-1 text-slate-400 hover:text-white transition-colors"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                )}
              </button>

              {/* Submenu for items with children (like 产品和类目) */}
              {!isCollapsed && hasChildren && isExpanded && (
                <div className="mt-0.5 ml-4 pl-3 border-l border-[#2e3243] space-y-0.5 py-1">
                  {item.children?.map((child) => {
                    const childActive = currentMenu === child.id;
                    return (
                      <button
                        key={child.id}
                        onClick={() => onSelectMenu(child.id)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[11px] transition-colors text-left ${
                          childActive
                            ? 'text-orange-400 bg-[#262836] font-medium'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-[#20222d]'
                        }`}
                      >
                        <span className="shrink-0 text-slate-400">
                          {child.iconName && ICON_MAP[child.iconName] ? (
                            ICON_MAP[child.iconName]
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                          )}
                        </span>
                        <span className="truncate">{child.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Collapse / Expand Footer Bar */}
      <div className="p-3 border-t border-[#262833] flex items-center justify-between text-xs text-slate-400">
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400">SalesBoost v2.8.4</span>
            <span className="text-[9px] text-slate-400">企业标准版 · 状态良好</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1.5 hover:bg-[#222430] hover:text-white rounded-md transition-colors ml-auto text-slate-400"
          title={isCollapsed ? '展开菜单' : '收起菜单'}
        >
          {isCollapsed ? (
            <ChevronsRight className="w-4 h-4" />
          ) : (
            <ChevronsLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </aside>
  );
};
