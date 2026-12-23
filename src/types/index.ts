export type MenuItemId =
  | 'national-data'
  | 'regional-data'
  | 'ba-analysis'
  | 'ba-analysis/training-ops'
  | 'ba-analysis/daily'
  | 'ba-analysis/weekly'
  | 'ba-analysis/report-settings'
  | 'system-mgmt'
  | 'system-mgmt/users'
  | 'system-mgmt/regions'
  | 'system-mgmt/jurisdictions'
  | 'system-mgmt/positions'
  | 'system-mgmt/training-relations'
  | 'system-mgmt/business-lines'
  | 'system-mgmt/menus'
  | 'system-mgmt/roles'
  | 'system-mgmt/feishu-contacts'
  | 'product-category'
  | 'product-category/products'
  | 'product-category/cross-selling'
  | 'product-category/categories'
  | 'product-category/library'
  | 'task-mgmt'
  | 'task-mgmt/learning'
  | 'task-mgmt/practice'
  | 'task-mgmt/exam'
  | 'task-mgmt/video'
  | 'task-mgmt/best-practices'
  | 'task-mgmt/audience'
  | 'task-mgmt/push'
  | 'task-mgmt/feishu-notify'
  | 'task-mgmt/ba-checkin'
  | 'online-courseware'
  | 'online-courseware/create'
  | 'online-courseware/manage'
  | 'online-courseware/videos'
  | 'ai-sparring'
  | 'ai-sparring/digital-humans'
  | 'ai-sparring/scenarios'
  | 'ai-sparring/golden-quotes'
  | 'ai-sparring/best-cases'
  | 'ai-sparring/tag-system'
  | 'questions-exams'
  | 'questions-exams/generate'
  | 'questions-exams/question-bank'
  | 'questions-exams/bonus-questions'
  | 'questions-exams/exam-papers'
  | 'ai-work-assistant'
  | 'approval-center'
  | 'approval-center/my-requests'
  | 'approval-center/settings'
  | 'customer-service'
  | 'customer-service/settings'
  | 'customer-service/sessions'
  | 'customer-service/business-support'
  | 'customer-service/system-support'
  | 'customer-service/feedback'
  | 'points-mgmt'
  | 'ai-resources'
  | 'ai-resources/kb-upload'
  | 'ai-resources/file-parsing'
  | 'ai-resources/gallery'
  | 'ai-resources/pronunciation'
  | 'ai-resources/voices'
  | 'ai-resources/knowledge-base'
  | 'ai-resources/product-extraction'
  | 'ai-resources/base-prompts'
  | 'ai-resources/llm-config'
  | 'operations-overview'
  | 'infrastructure'
  | 'infrastructure/content-categories'
  | 'infrastructure/files'
  | 'infrastructure/code-gen'
  | 'infrastructure/code-gen-examples'
  | 'infrastructure/datasource'
  | 'infrastructure/form-builder'
  | 'infrastructure/api-docs'
  | 'infrastructure/api-logs'
  | 'infrastructure/websocket'
  | 'infrastructure/scheduler'
  | 'infrastructure/config'
  | 'infrastructure/clusters'
  | 'infrastructure/app-versions'
  | 'infrastructure/monitor';

export interface NavItem {
  id: MenuItemId;
  title: string;
  iconName: string;
  hasDropdown?: boolean;
  children?: {
    id: MenuItemId;
    title: string;
    iconName?: string;
  }[];
}

export interface EmployeeRankItem {
  id: string;
  rank: number;
  name: string;
  jobId: string;
  avatar: string;
  region: string;
  store: string;
  totalPoints: number;
  taskPoints: number;
  learningPoints: number;
  completionRate: number; // percentage
  examAvgScore: number;
  manager: string;
  sparringCount: number;
  weakTopics: string[];
}

export interface TaskMonitorItem {
  id: string;
  title: string;
  scopeTag: '全国' | '区域';
  typeTag: '练习任务' | '学习任务';
  completedCount: number;
  totalCount: number;
  completionRate: number;
  deadline: string;
  status: 'active' | 'pending' | 'finished';
}

export interface AssetSummaryItem {
  id: string;
  title: string;
  count: number;
  unit: string;
  icon: string;
  bgColor: string;
  textColor: string;
  targetMenu: MenuItemId;
}

export interface AIInsightItem {
  id: string;
  title: string;
  completionRate: number;
  taskCountText: string;
  advice: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  spec: string;
  status: 'active' | 'draft' | 'archived';
  scriptCount: number;
  courseCount: number;
  updatedAt: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  code: string;
  productCount: number;
  description: string;
  level: number;
  parentName?: string;
}
