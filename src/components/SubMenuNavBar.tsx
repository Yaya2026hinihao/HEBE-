import React from 'react';
import { MenuItemId } from '../types';
import { NAV_ITEMS } from '../data/mockData';

interface SubMenuNavBarProps {
  currentMenu: MenuItemId;
  onSelectMenu: (id: MenuItemId) => void;
}

export const SubMenuNavBar: React.FC<SubMenuNavBarProps> = ({
  currentMenu,
  onSelectMenu,
}) => {
  const parentId = currentMenu.split('/')[0];
  // ProductCategoryView already renders its own dedicated 4-tab switcher
  if (parentId === 'product-category') return null;

  const parentItem = NAV_ITEMS.find((item) => item.id === parentId);
  if (!parentItem?.children || parentItem.children.length === 0) return null;

  return (
    <div className="mb-4 bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
      <span className="text-[11px] font-semibold text-slate-400 shrink-0 mr-1">
        {parentItem.title}
      </span>
      <span className="text-slate-200 shrink-0">|</span>
      <div className="flex items-center gap-1.5">
        {parentItem.children.map((child) => {
          const isActive = currentMenu === child.id;
          return (
            <button
              key={child.id}
              onClick={() => onSelectMenu(child.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#b84734] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {child.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};
