import React from "react";
import { useLocation } from "react-router-dom";
import { useAppSelector } from "../../app/store";
import Breadcrumb from "../ui/Breadcrumb";
import { ImageWithFallback } from "../ui/ImageWithFallback";

const ROUTE_LABELS: Record<string, string> = {
  campaigns: "Campaigns",
  settings: "Campaign Settings",
  gamification: "Gamification",
  insights: "Insights",
  applications: "Applications",
  payments: "Payments",
};

const CAMPAIGNS_BREADCRUMB = [
  { label: "Campaigns" },
  { label: "Campaign Name" },
  { label: "Campaign Settings" },
];

const TopNav: React.FC = () => {
  const location = useLocation();
  const notificationCount = useAppSelector(
    (state) => state.ui.notificationCount,
  );

  const isCampaignsPage = location.pathname.startsWith("/campaigns");
  const segments = location.pathname.split("/").filter(Boolean);
  const routeBreadcrumb =
    segments.length === 0
      ? [{ label: "Home" }]
      : segments.map((seg) => ({
          label:
            ROUTE_LABELS[seg] || seg.charAt(0).toUpperCase() + seg.slice(1),
        }));

  const breadcrumbItems = isCampaignsPage
    ? CAMPAIGNS_BREADCRUMB
    : routeBreadcrumb;

  return (
    <header
      className="bg-white flex items-center justify-between left-[188px] max-w-[1252px] px-[146px] py-[16px] shrink-0"
      data-name="Nav Bar"
    >
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center gap-[16px]">
        {/* Notification Bell */}
        <button
          className="relative rounded-[10px] shrink-0 size-[32px] cursor-pointer hover:bg-gray-50 flex items-center justify-center transition-colors"
          aria-label={`Notifications: ${notificationCount} unread`}
          type="button"
        >
          <div className="relative size-[24px]">
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1440_974)">
                <path
                  d="M10.6666 5.33328C10.6666 4.76749 10.8914 4.22487 11.2914 3.82479C11.6915 3.42471 12.2341 3.19995 12.7999 3.19995C13.3657 3.19995 13.9084 3.42471 14.3084 3.82479C14.7085 4.22487 14.9333 4.76749 14.9333 5.33328C16.1582 5.91251 17.2025 6.81417 17.9541 7.9416C18.7057 9.06904 19.1364 10.3798 19.1999 11.7333V14.9333C19.2802 15.5964 19.5151 16.2315 19.8856 16.7873C20.2561 17.3431 20.752 17.8041 21.3333 18.1333H4.2666C4.84787 17.8041 5.34373 17.3431 5.71427 16.7873C6.0848 16.2315 6.31966 15.5964 6.39994 14.9333V11.7333C6.46347 10.3798 6.89412 9.06904 7.64575 7.9416C8.39737 6.81417 9.44163 5.91251 10.6666 5.33328Z"
                  stroke="#4A4A4A"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M9.59961 18.1333V19.2C9.59961 20.0487 9.93675 20.8626 10.5369 21.4627C11.137 22.0628 11.9509 22.4 12.7996 22.4C13.6483 22.4 14.4622 22.0628 15.0624 21.4627C15.6625 20.8626 15.9996 20.0487 15.9996 19.2V18.1333"
                  stroke="#4A4A4A"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1440_974">
                  <rect width="25.6" height="25.6" fill="white" />
                </clipPath>
              </defs>
            </svg>

            {notificationCount > 0 && (
              <div className="absolute top-[-3px] right-[-4px] bg-[#e51c00] flex items-center justify-center min-w-[16px] px-[4.8px] py-[1.6px] rounded-full h-[16px]">
                <span className="font-['Inter',sans-serif] font-medium text-[#fffbfb] text-[11.43px] leading-[1.4] whitespace-nowrap">
                  {notificationCount}
                </span>
              </div>
            )}
          </div>
        </button>

        {/* User Avatar */}
        <button
          className="overflow-clip relative rounded-full shrink-0 size-[32px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="User profile"
          type="button"
        >
          <ImageWithFallback
            src="/imageholder.png"
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  );
};

export default TopNav;
