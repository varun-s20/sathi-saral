import React from 'react';

export interface TabItem {
  label: string;
  value: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex gap-[8px] items-start" role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.value)}
            className={`flex flex-col h-[36px] items-center justify-between shrink-0 cursor-pointer ${isActive ? '' : ''}`}
            type="button"
          >
            <div className="flex items-center justify-center px-[8px] py-[4px] rounded-[4px]">
              <span
                className={`font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-[14px] leading-[1.4] text-center whitespace-nowrap ${
                  isActive ? 'text-[#c530c5]' : 'text-[#616161] hover:text-[#303030]'
                }`}
              >
                {tab.label}
              </span>
            </div>
            {isActive && (
              <div className="h-0 w-full relative">
                <div className="absolute inset-[-2.5px_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83 2.5">
                    <line stroke="#C530C5" strokeLinecap="round" strokeWidth="2.5" x1="1.25" x2="81.75" y1="1.25" y2="1.25" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
