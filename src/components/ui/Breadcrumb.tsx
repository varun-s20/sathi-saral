import React from 'react';
import { uiPaths } from '../../assets/svgPaths';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex gap-[4px] items-center" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <React.Fragment key={item.label}>
          {index > 0 && (
            <div className="flex items-center justify-center shrink-0 size-[20px] -rotate-90">
              <svg fill="none" viewBox="0 0 11.25 6.25" className="size-[10px]">
                <path
                  d={uiPaths.chevronDownSmall}
                  stroke="#CCCCCC"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.25"
                />
              </svg>
            </div>
          )}
          <span
            className={`font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-[18px] leading-[1.4] whitespace-nowrap ${
              index === 0 ? 'text-[#303030]' : 'text-[#303030]'
            }`}
          >
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
