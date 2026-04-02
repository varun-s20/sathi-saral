import React from "react";
import { NavLink, useLocation } from "react-router-dom";

interface MenuItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const SidebarIcon: React.FC<{ stroke: string; children: React.ReactNode }> = ({
  stroke,
  children,
}) => (
  <svg fill="none" viewBox="0 0 20 20" className="size-full">
    {React.Children.map(children, (child) =>
      React.isValidElement<React.SVGProps<SVGPathElement>>(child)
        ? React.cloneElement(child, { stroke })
        : child,
    )}
  </svg>
);

const createMenuItems = (): MenuItem[] => [
  {
    label: "Home",
    to: "/",
    icon: (
      <SidebarIcon stroke="#616161">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1440_541)">
            <path
              d="M4.16667 10H2.5L10 2.5L17.5 10H15.8333"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4.16797 10V15.8333C4.16797 16.2754 4.34356 16.6993 4.65612 17.0118C4.96868 17.3244 5.39261 17.5 5.83464 17.5H14.168C14.61 17.5 15.0339 17.3244 15.3465 17.0118C15.659 16.6993 15.8346 16.2754 15.8346 15.8333V10"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 17.5026V12.5026C7.5 12.0606 7.6756 11.6367 7.98816 11.3241C8.30072 11.0115 8.72464 10.8359 9.16667 10.8359H10.8333C11.2754 10.8359 11.6993 11.0115 12.0118 11.3241C12.3244 11.6367 12.5 12.0606 12.5 12.5026V17.5026"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1440_541">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </SidebarIcon>
    ),
  },
  {
    label: "Insights",
    to: "/insights",
    icon: (
      <SidebarIcon stroke="#616161">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1440_550)">
            <path
              d="M12.9167 10.8333C12.1431 10.8333 11.4013 11.1405 10.8543 11.6875C10.3073 12.2345 10 12.9764 10 13.7499V14.5833C10 15.3568 10.3073 16.0987 10.8543 16.6456C11.4013 17.1926 12.1431 17.4999 12.9167 17.4999C13.6902 17.4999 14.4321 17.1926 14.9791 16.6456C15.526 16.0987 15.8333 15.3568 15.8333 14.5833V13.0833"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.08366 10.8333C7.85721 10.8333 8.59907 11.1405 9.14605 11.6875C9.69303 12.2345 10.0003 12.9764 10.0003 13.7499V14.5833C10.0003 15.3568 9.69303 16.0987 9.14605 16.6456C8.59907 17.1926 7.85721 17.4999 7.08366 17.4999C6.31011 17.4999 5.56825 17.1926 5.02126 16.6456C4.47428 16.0987 4.16699 15.3568 4.16699 14.5833V13.0833"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.5837 13.3333C15.3572 13.3333 16.0991 13.026 16.6461 12.4791C17.193 11.9321 17.5003 11.1902 17.5003 10.4167C17.5003 9.64312 17.193 8.90125 16.6461 8.35427C16.0991 7.80729 15.3572 7.5 14.5837 7.5H14.167"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.8333 7.75V5.41667C15.8333 4.64312 15.526 3.90125 14.9791 3.35427C14.4321 2.80729 13.6902 2.5 12.9167 2.5C12.1431 2.5 11.4013 2.80729 10.8543 3.35427C10.3073 3.90125 10 4.64312 10 5.41667"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5.41667 13.3333C4.64312 13.3333 3.90125 13.026 3.35427 12.4791C2.80729 11.9321 2.5 11.1902 2.5 10.4167C2.5 9.64312 2.80729 8.90125 3.35427 8.35427C3.90125 7.80729 4.64312 7.5 5.41667 7.5H5.83333"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4.16699 7.75V5.41667C4.16699 4.64312 4.47428 3.90125 5.02126 3.35427C5.56825 2.80729 6.31011 2.5 7.08366 2.5C7.85721 2.5 8.59907 2.80729 9.14605 3.35427C9.69303 3.90125 10.0003 4.64312 10.0003 5.41667V13.75"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1440_550">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </SidebarIcon>
    ),
  },
  {
    label: "Gamification",
    to: "/campaigns",
    icon: (
      <SidebarIcon stroke="#616161">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1440_562)">
            <path
              d="M2.5 7.49992C2.5 7.05789 2.67559 6.63397 2.98816 6.32141C3.30072 6.00885 3.72464 5.83325 4.16667 5.83325H15.8333C16.2754 5.83325 16.6993 6.00885 17.0118 6.32141C17.3244 6.63397 17.5 7.05789 17.5 7.49992V14.9999C17.5 15.4419 17.3244 15.8659 17.0118 16.1784C16.6993 16.491 16.2754 16.6666 15.8333 16.6666H4.16667C3.72464 16.6666 3.30072 16.491 2.98816 16.1784C2.67559 15.8659 2.5 15.4419 2.5 14.9999V7.49992Z"
              stroke="#C530C5"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.66699 5.83333V4.16667C6.66699 3.72464 6.84259 3.30072 7.15515 2.98816C7.46771 2.67559 7.89163 2.5 8.33366 2.5H11.667C12.109 2.5 12.5329 2.67559 12.8455 2.98816C13.1581 3.30072 13.3337 3.72464 13.3337 4.16667V5.83333"
              stroke="#C530C5"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.5 10.8333C4.82632 12.0055 7.39502 12.6161 10 12.6161C12.605 12.6161 15.1737 12.0055 17.5 10.8333"
              stroke="#616161"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1440_562">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </SidebarIcon>
    ),
  },
  {
    label: "Applications",
    to: "/applications",
    icon: (
      <SidebarIcon stroke="#616161">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1440_571)">
            <path
              d="M7.5013 4.16406H5.83464C5.39261 4.16406 4.96868 4.33966 4.65612 4.65222C4.34356 4.96478 4.16797 5.3887 4.16797 5.83073V15.8307C4.16797 16.2728 4.34356 16.6967 4.65612 17.0092C4.96868 17.3218 5.39261 17.4974 5.83464 17.4974H14.168C14.61 17.4974 15.0339 17.3218 15.3465 17.0092C15.659 16.6967 15.8346 16.2728 15.8346 15.8307V5.83073C15.8346 5.3887 15.659 4.96478 15.3465 4.65222C15.0339 4.33966 14.61 4.16406 14.168 4.16406H12.5013"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 4.16667C7.5 3.72464 7.6756 3.30072 7.98816 2.98816C8.30072 2.67559 8.72464 2.5 9.16667 2.5H10.8333C11.2754 2.5 11.6993 2.67559 12.0118 2.98816C12.3244 3.30072 12.5 3.72464 12.5 4.16667C12.5 4.60869 12.3244 5.03262 12.0118 5.34518C11.6993 5.65774 11.2754 5.83333 10.8333 5.83333H9.16667C8.72464 5.83333 8.30072 5.65774 7.98816 5.34518C7.6756 5.03262 7.5 4.60869 7.5 4.16667Z"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 10H12.5"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 13.332H12.5"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1440_571">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </SidebarIcon>
    ),
  },
  {
    label: "Payments",
    to: "/payments",
    icon: (
      <SidebarIcon stroke="#616161">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1440_581)">
            <path
              d="M14.1673 6.66927V4.16927C14.1673 3.94826 14.0795 3.7363 13.9232 3.58002C13.767 3.42374 13.555 3.33594 13.334 3.33594H5.00065C4.55862 3.33594 4.1347 3.51153 3.82214 3.82409C3.50958 4.13665 3.33398 4.56058 3.33398 5.0026M3.33398 5.0026C3.33398 5.44463 3.50958 5.86855 3.82214 6.18112C4.1347 6.49368 4.55862 6.66927 5.00065 6.66927H15.0007C15.2217 6.66927 15.4336 6.75707 15.5899 6.91335C15.7462 7.06963 15.834 7.28159 15.834 7.5026V10.0026M3.33398 5.0026V15.0026C3.33398 15.4446 3.50958 15.8686 3.82214 16.1811C4.1347 16.4937 4.55862 16.6693 5.00065 16.6693H15.0007C15.2217 16.6693 15.4336 16.5815 15.5899 16.4252C15.7462 16.2689 15.834 16.057 15.834 15.8359V13.3359"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16.666 10V13.3333H13.3327C12.8907 13.3333 12.4667 13.1577 12.1542 12.8452C11.8416 12.5326 11.666 12.1087 11.666 11.6667C11.666 11.2246 11.8416 10.8007 12.1542 10.4882C12.4667 10.1756 12.8907 10 13.3327 10H16.666Z"
              stroke="#616161"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1440_581">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </SidebarIcon>
    ),
  },
];

const settingsItem: MenuItem = {
  label: "Settings",
  to: "/settings",
  icon: (
    <SidebarIcon stroke="#616161">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_1440_590)">
          <path
            d="M6.66602 5.83333C6.66602 6.71739 7.0172 7.56524 7.64233 8.19036C8.26745 8.81548 9.11529 9.16667 9.99935 9.16667C10.8834 9.16667 11.7313 8.81548 12.3564 8.19036C12.9815 7.56524 13.3327 6.71739 13.3327 5.83333C13.3327 4.94928 12.9815 4.10143 12.3564 3.47631C11.7313 2.85119 10.8834 2.5 9.99935 2.5C9.11529 2.5 8.26745 2.85119 7.64233 3.47631C7.0172 4.10143 6.66602 4.94928 6.66602 5.83333Z"
            stroke="#616161"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M5 17.5V15.8333C5 14.9493 5.35119 14.1014 5.97631 13.4763C6.60143 12.8512 7.44928 12.5 8.33333 12.5H11.6667C12.5507 12.5 13.3986 12.8512 14.0237 13.4763C14.6488 14.1014 15 14.9493 15 15.8333V17.5"
            stroke="#616161"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1440_590">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </SidebarIcon>
  ),
};
const NavItem: React.FC<{ item: MenuItem; isActive: boolean }> = ({
  item,
  isActive,
}) => (
  <NavLink
    to={item.to}
    className={`flex items-center gap-[8px] p-[8px] rounded-[10px] w-full min-w-[156px] transition-colors ${
      isActive ? "bg-[#fffdff]" : "hover:bg-white/50"
    }`}
  >
    <div className="shrink-0 size-[20px]">{item.icon}</div>
    <span
      className={`font-['Plus_Jakarta_Sans',sans-serif] font-medium text-[14px] leading-[1.3] truncate ${
        isActive ? "text-[#c530c5]" : "text-[#616161]"
      }`}
    >
      {item.label}
    </span>
  </NavLink>
);

const Sidebar: React.FC = () => {
  const location = useLocation();
  const menuItems = createMenuItems();

  const isItemActive = (item: MenuItem) => {
    if (item.to === "/") return location.pathname === "/";
    return location.pathname.startsWith(item.to);
  };

  return (
    <aside
      className="bg-[#fdeffd] flex flex-col items-start justify-between w-[188px] shrink-0 p-[16px] h-full"
      data-name="Sidebar"
    >
      {/* Top: Logo + Menu */}
      <div className="flex flex-col gap-[24px] w-full">
        {/* Logo */}
        <div className="flex items-center gap-[8px] pl-[8px]">
          <div className="relative shrink-0 size-[32px]">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1440_531)">
                <path
                  d="M27.4642 7.09949L12.513 14.6041L12.5999 22.0218L3.55957 17.5886V10.2288L18.337 2.66626L27.2904 7.04154"
                  fill="#C530C5"
                />
                <path
                  d="M5.15332 25.8175L20.0756 18.2839L20.0177 10.8662L29.029 15.2994V22.6592L14.2516 30.2217L5.2982 25.8754"
                  fill="#C530C5"
                />
              </g>
              <defs>
                <clipPath id="clip0_1440_531">
                  <rect
                    width="25.4693"
                    height="27.5556"
                    fill="white"
                    transform="translate(3.55566 2.66675)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>
          <span className="font-['Syne',sans-serif] font-bold text-[#340634] text-[28.24px] tracking-[0.42px] uppercase leading-normal">
            SaTHI
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-[4px] w-full">
          {menuItems.map((item) => (
            <NavItem key={item.to} item={item} isActive={isItemActive(item)} />
          ))}
        </nav>
      </div>

      {/* Bottom: Settings */}
      <div className="w-full">
        <NavItem item={settingsItem} isActive={isItemActive(settingsItem)} />
      </div>
    </aside>
  );
};

export default Sidebar;
