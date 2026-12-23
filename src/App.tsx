/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NationalDataView } from './components/views/NationalDataView';
import { RegionalDataView } from './components/views/RegionalDataView';
import { BAAnalysisView } from './components/views/BAAnalysisView';
import { SystemManagementView } from './components/views/SystemManagementView';
import { ProductCategoryView } from './components/views/ProductCategoryView';
import { TaskManagementView } from './components/views/TaskManagementView';
import { CoursewareView } from './components/views/CoursewareView';
import { ExamManagementView } from './components/views/ExamManagementView';
import { AISparringView } from './components/views/AISparringView';
import { AIWorkAssistantView } from './components/views/AIWorkAssistantView';
import { ApprovalCenterView } from './components/views/ApprovalCenterView';
import { CustomerServiceView } from './components/views/CustomerServiceView';
import { PointsManagementView } from './components/views/PointsManagementView';
import { AIResourcesView } from './components/views/AIResourcesView';
import { OperationsOverviewView } from './components/views/OperationsOverviewView';
import { InfrastructureView } from './components/views/InfrastructureView';
import { EmployeeDetailModal } from './components/EmployeeDetailModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { SubMenuNavBar } from './components/SubMenuNavBar';
import { MenuItemId, EmployeeRankItem } from './types';

export default function App() {
  const [currentMenu, setCurrentMenu] = useState<MenuItemId>('national-data');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("欧莱雅中国集团 (L'OREAL)");
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeRankItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [sparringInitialTarget, setSparringInitialTarget] = useState<string | undefined>(undefined);

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigateToSparring = (targetName: string) => {
    setSparringInitialTarget(targetName);
    setCurrentMenu('ai-sparring');
  };

  const renderCurrentView = () => {
    const baseMenu = currentMenu.split('/')[0];
    switch (baseMenu) {
      case 'national-data':
        return (
          <NationalDataView
            onNavigate={(id) => setCurrentMenu(id)}
            onSelectEmployee={(emp) => setSelectedEmployee(emp)}
          />
        );
      case 'regional-data':
        return <RegionalDataView />;
      case 'ba-analysis':
        return <BAAnalysisView />;
      case 'system-mgmt':
        return <SystemManagementView />;
      case 'product-category':
        return (
          <ProductCategoryView
            currentSubMenu={currentMenu}
            onNavigateToSparring={handleNavigateToSparring}
          />
        );
      case 'task-mgmt':
        return <TaskManagementView />;
      case 'online-courseware':
        return <CoursewareView />;
      case 'ai-sparring':
        return <AISparringView initialTarget={sparringInitialTarget} />;
      case 'questions-exams':
        return <ExamManagementView />;
      case 'ai-work-assistant':
        return <AIWorkAssistantView />;
      case 'approval-center':
        return <ApprovalCenterView />;
      case 'customer-service':
        return <CustomerServiceView />;
      case 'points-mgmt':
        return <PointsManagementView />;
      case 'ai-resources':
        return <AIResourcesView />;
      case 'operations-overview':
        return <OperationsOverviewView />;
      case 'infrastructure':
        return <InfrastructureView />;
      default:
        return (
          <NationalDataView
            onNavigate={(id) => setCurrentMenu(id)}
            onSelectEmployee={(emp) => setSelectedEmployee(emp)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#1e2022] flex flex-col font-sans">
      {/* Sidebar with strictly ordered menu items */}
      <Sidebar
        currentMenu={currentMenu}
        onSelectMenu={(id) => setCurrentMenu(id)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        selectedBrand={selectedBrand}
        onBrandChange={(b) => setSelectedBrand(b)}
      />

      {/* Main layout container adjusted for sidebar width */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 min-h-screen ${
          isSidebarCollapsed ? 'ml-18' : 'ml-64'
        }`}
      >
        {/* Top Header with tabs and toolbars */}
        <Header
          currentMenu={currentMenu}
          onSelectMenu={(id) => setCurrentMenu(id)}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-5 md:p-6 max-w-[1600px] w-full mx-auto">
          <SubMenuNavBar
            currentMenu={currentMenu}
            onSelectMenu={(id) => setCurrentMenu(id)}
          />
          {renderCurrentView()}
        </main>
      </div>

      {/* Employee Drill-Down Modal */}
      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        onOpenSparring={handleNavigateToSparring}
      />

      {/* Quick Search Palette */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(id) => setCurrentMenu(id)}
      />
    </div>
  );
}
