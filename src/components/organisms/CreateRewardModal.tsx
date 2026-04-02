import React, { useState, useRef, useEffect, useCallback } from "react";
import { useAppSelector, useAppDispatch } from "../../app/store";
import {
  closeRewardModal,
  createRewardSuccess,
} from "../../features/gamification/gamificationSlice";

type RewardEvent = "cross_sales" | "post_times" | "is_onboarded" | null;
type RewardWith = "flat_bonus" | "upgrade_tier" | null;
type PostPeriod = "14days" | "1month" | "2months" | "3months" | "1year" | null;
type ModalStep = "main" | "upgrade_tier";

const POST_PERIOD_LABELS: Record<NonNullable<PostPeriod>, string> = {
  "14days": "14 days",
  "1month": "1 month",
  "2months": "2 months",
  "3months": "3 months",
  "1year": "1 year",
};

// Placeholder names for commission tier
const TIER_OPTIONS = [
  "Tier Name Here",
  "Tier Name Here",
  "Tier Name Here",
  "Tier Name Here",
  "Tier Name Here",
];


const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    className={`w-[13.5px] h-[7.5px] transition-transform duration-150 shrink-0 ${
      open ? "rotate-180" : ""
    }`}
    fill="none"
    viewBox="0 0 13.5 7.5"
  >
    <path
      d="M0.75 0.75L6.75 6.75L12.75 0.75"
      stroke="#4A4A4A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg
    width="17"
    height="12"
    viewBox="0 0 17 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.75 5.75L5.75 10.75L15.75 0.75"
      stroke="#C530C5"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const EditPenIcon: React.FC = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.75 16.0784H4.75L15.25 5.57843C15.7804 5.04799 16.0784 4.32857 16.0784 3.57843C16.0784 2.82828 15.7804 2.10886 15.25 1.57843C14.7196 1.04799 14.0001 0.75 13.25 0.75C12.4999 0.75 11.7804 1.04799 11.25 1.57843L0.75 12.0784V16.0784Z"
      stroke="#8A8A8A"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.25 2.57812L14.25 6.57812"
      stroke="#8A8A8A"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ToggleSwitch: React.FC<{ checked: boolean; onToggle: () => void }> = ({
  checked,
  onToggle,
}) => (
  <button
    onClick={onToggle}
    className="relative w-[26.324px] h-[16.001px] cursor-pointer shrink-0 transition-opacity hover:opacity-90"
    type="button"
    role="switch"
    aria-checked={checked}
  >
    <svg
      width="27"
      height="17"
      viewBox="0 0 30 23"
      fill="none"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Background */}
      <path
        d="M20.9211 1.59709C20.023 1.54547 19.1259 1.5496 18.2278 1.5496C18.2216 1.5496 13.6769 1.5496 13.6769 1.5496C12.7612 1.5496 11.8642 1.54547 10.9666 1.59709C10.1505 1.64354 9.35566 1.74264 8.56439 1.96407C6.89876 2.42965 5.44424 3.40208 4.39283 4.78073C3.34762 6.1506 2.78191 7.82759 2.78191 9.54948C2.78191 11.2734 3.34762 12.9494 4.39283 14.3193C5.44424 15.6974 6.89876 16.6704 8.56439 17.1359C9.35566 17.3574 10.1505 17.4559 10.9666 17.5029C11.8642 17.5545 12.7612 17.5499 13.6594 17.5499C13.6655 17.5499 18.2113 17.5504 18.2113 17.5504C19.1259 17.5499 20.023 17.5545 20.9211 17.5029C21.7367 17.4559 22.5315 17.3574 23.3228 17.1359C24.9884 16.6704 26.443 15.6974 27.4944 14.3193C28.5396 12.9494 29.1058 11.2734 29.1058 9.55C29.1058 7.82759 28.5396 6.1506 27.4944 4.78073C26.443 3.40208 24.9884 2.42965 23.3228 1.96407C22.5315 1.74264 21.7367 1.64354 20.9211 1.59709Z"
        fill={checked ? "#C530C5" : "#CCCCCC"}
        className="transition-colors duration-200"
      />
      {/* Knob with filters */}
      <g filter="url(#switch-knob-shadow)">
        <circle
          cx={checked ? "20.5" : "11.1"}
          cy="9.5"
          r="6.9"
          fill="white"
          className="transition-all duration-200 ease-in-out"
        />
      </g>
      <defs>
        <filter
          id="switch-knob-shadow"
          x="0"
          y="0"
          width="32"
          height="32"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1.54" />
          <feGaussianBlur stdDeviation="0.25" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1.54" />
          <feGaussianBlur stdDeviation="2.06" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow"
            result="effect2_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  </button>
);

const Tooltip: React.FC<{ text: string; visible: boolean }> = ({
  text,
  visible,
}) => (
  <div
    className={`absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 bg-[#303030] text-white text-[12px] font-sans leading-[1.4] px-[10px] py-[7px] rounded-[7px] whitespace-nowrap pointer-events-none transition-opacity duration-150 z-999 ${
      visible ? "opacity-100" : "opacity-0"
    }`}
  >
    {text}
    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#303030]" />
  </div>
);

const ActionRow: React.FC<{
  onCancel: () => void;
  onSave: () => void;
  saveOk: boolean;
  saveTip?: string;
  cancelLabel?: string;
  saveLabel?: string;
}> = ({
  onCancel,
  onSave,
  saveOk,
  saveTip,
  cancelLabel = "Cancel",
  saveLabel = "Save",
}) => {
  const [tipVisible, setTipVisible] = useState(false);
  return (
    <div className="flex gap-[16px] items-center w-full px-[16px] py-[12px]">
      <button
        type="button"
        onClick={onCancel}
        className="flex-1 h-[40px] rounded-[10px] border border-[#e3e3e3] bg-white text-[#303030] font-sans font-normal text-[16px] cursor-pointer hover:bg-gray-50 transition-colors"
      >
        {cancelLabel}
      </button>
      <div className="relative flex-1">
        <button
          type="button"
          onClick={() => {
            if (saveOk) onSave();
          }}
          onMouseEnter={() => setTipVisible(true)}
          onMouseLeave={() => setTipVisible(false)}
          className={`w-full h-[40px] rounded-[10px] font-sans font-medium text-[16px] text-white transition-colors ${
            saveOk
              ? "bg-[#C530C5] hover:opacity-90 cursor-pointer"
              : "bg-[#F68DF6] cursor-not-allowed"
          }`}
        >
          {saveLabel}
        </button>
        {!saveOk && saveTip && <Tooltip text={saveTip} visible={tipVisible} />}
      </div>
    </div>
  );
};

const DollarInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}> = ({ value, onChange, placeholder = "e.g. 100", autoFocus }) => (
  <div className="flex items-center gap-[4px] border border-[#e3e3e3] focus-within:border-[#C530C5] rounded-[8px] px-[10px] h-[40px] w-full transition-colors">
    <span className="font-sans text-[#303030] text-[16px]">$</span>
    <input
      type="number"
      min={0}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoFocus={autoFocus}
      className="flex-1 bg-transparent outline-none font-sans text-[16px] text-[#303030] placeholder-[#b5b5b5] min-w-0"
    />
  </div>
);

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MiniCalendar: React.FC<{
  selected: Date | null;
  onSelect: (d: Date) => void;
}> = ({ selected, onSelect }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const [viewYear, setViewYear] = useState(tomorrow.getFullYear());
  const [viewMonth, setViewMonth] = useState(tomorrow.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white border border-[#e3e3e3] rounded-[10px] p-[12px] shadow-[0px_8px_24px_rgba(0,0,0,0.1)] w-[260px]">
      <div className="flex items-center justify-between mb-[8px]">
        <button
          type="button"
          onClick={prevMonth}
          className="p-[4px] hover:bg-gray-100 rounded cursor-pointer"
        >
          <svg className="w-[12px] h-[12px]" fill="none" viewBox="0 0 12 12">
            <path
              d="M8 2L4 6L8 10"
              stroke="#303030"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="font-semibold text-[13px] text-[#303030] font-sans">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="p-[4px] hover:bg-gray-100 rounded cursor-pointer"
        >
          <svg className="w-[12px] h-[12px]" fill="none" viewBox="0 0 12 12">
            <path
              d="M4 2L8 6L4 10"
              stroke="#303030"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="grid grid-cols-7 mb-[4px]">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-['Inter',sans-serif] text-[#b5b5b5] py-[2px]"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-[2px]">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`e-${idx}`} />;
          const date = new Date(viewYear, viewMonth, day);
          const isPast = date < tomorrow;
          const isSelected = selected
            ? selected.getFullYear() === viewYear &&
              selected.getMonth() === viewMonth &&
              selected.getDate() === day
            : false;
          return (
            <button
              key={`d-${day}`}
              type="button"
              disabled={isPast}
              onClick={() => onSelect(date)}
              className={`text-center text-[12px] font-['Inter',sans-serif] rounded-[4px] py-[3px] transition-colors
                ${
                  isPast
                    ? "text-[#cccccc] cursor-not-allowed"
                    : "hover:bg-[#fdeffd] cursor-pointer"
                }
                ${
                  isSelected
                    ? "bg-[#c530c5] text-white hover:bg-[#c530c5]"
                    : "text-[#303030]"
                }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
  subContent?: React.ReactNode;
  hoverIcon?: React.ReactNode;
}

const DropdownField: React.FC<{
  label: string;
  required?: boolean;
  placeholder: string;
  displayValue: string;
  isOpen: boolean;
  onToggle: () => void;
  options: DropdownOption[];
  selectedValue: string | null;
  onSelect: (value: string) => void;
  footerContent?: React.ReactNode;
}> = ({
  label,
  required,
  placeholder,
  displayValue,
  isOpen,
  onToggle,
  options,
  selectedValue,
  onSelect,
  footerContent,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-[8px] w-full">
      <div className="flex gap-[2px] items-center text-[14px] leading-[1.4]">
        <span className="font-sans font-normal text-[#616161]">{label}</span>
        {required && <span className="font-normal text-[#e51c00]">*</span>}
      </div>

      <div className="relative w-full">
        <button
          type="button"
          onClick={onToggle}
          className={`cursor-pointer h-[44px] rounded-[10px] w-full border transition-colors ${
            isOpen ? "border-[#C530C5] border-[1.5px]" : "border-[#e3e3e3]"
          }`}
        >
          <div className="flex items-center justify-between px-[10px] h-full">
            <span
              className={`font-sans text-[16px] leading-[1.4] text-left truncate ${
                displayValue ? "text-[#303030]" : "text-[#b5b5b5]"
              }`}
            >
              {displayValue || placeholder}
            </span>
            <ChevronIcon open={isOpen} />
          </div>
        </button>

        {isOpen && (
          <div className="absolute top-[calc(100%+4px)] left-0 w-full z-100 border border-[#e3e3e3] rounded-[10px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.12)] overflow-visible">
            {options.map((opt, idx) => {
              const isSelected = selectedValue === opt.value;
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={`${opt.value}-${idx}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <button
                    type="button"
                    disabled={opt.disabled}
                    onClick={() => !opt.disabled && onSelect(opt.value)}
                    className={`w-full flex items-center justify-between px-[16px] py-[12px] text-left transition-colors
                      ${
                        opt.disabled
                          ? "opacity-40 cursor-not-allowed"
                          : "cursor-pointer hover:bg-[#fdeffd]"
                      }
                      ${isSelected ? "bg-[#fdeffd]" : ""}`}
                  >
                    <span
                      className={`font-sans text-[14px] leading-[1.4] ${
                        isSelected
                          ? "text-[#C530C5] font-medium"
                          : opt.disabled
                          ? "text-[#b5b5b5]"
                          : "text-[#303030]"
                      }`}
                    >
                      {opt.label}
                    </span>
                    {isSelected && (
                      <div className="shrink-0 flex items-center justify-center">
                        {isHovered && opt.hoverIcon ? (
                          opt.hoverIcon
                        ) : (
                          <CheckIcon />
                        )}
                      </div>
                    )}
                  </button>
                  {isSelected && opt.subContent && (
                    <div className="px-[12px] pb-[8px]">{opt.subContent}</div>
                  )}
                </div>
              );
            })}
            {selectedValue && footerContent && (
              <div className="rounded-b-[8px] overflow-visible">
                {footerContent}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Main modal

const CreateRewardModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.gamification.isRewardModalOpen);

  const [step, setStep] = useState<ModalStep>("main");

  // Reward event
  const [eventOpen, setEventOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<RewardEvent>(null);
  const [salesTarget, setSalesTarget] = useState("");
  const [postX, setPostX] = useState("");
  const [postPeriodOpen, setPostPeriodOpen] = useState(false);
  const [postPeriod, setPostPeriod] = useState<PostPeriod>(null);

  // Reward with
  const [rewardWithOpen, setRewardWithOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState<RewardWith>(null);
  const [bonusAmount, setBonusAmount] = useState("");

  // Upgrade tier 
  const [tierDropOpen, setTierDropOpen] = useState(false);
  const [selectedTierIdx, setSelectedTierIdx] = useState<number | null>(null);
  const [savedTierIdx, setSavedTierIdx] = useState<number | null>(null);

  // Time bound
  const [isTimeBound, setIsTimeBound] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [createTipVisible, setCreateTipVisible] = useState(false);

  const calendarRef = useRef<HTMLDivElement>(null);

  // Reset on modal close
  useEffect(() => {
    if (!isOpen) {
      setStep("main");
      setEventOpen(false);
      setSelectedEvent(null);
      setSalesTarget("");
      setPostX("");
      setPostPeriodOpen(false);
      setPostPeriod(null);
      setRewardWithOpen(false);
      setSelectedReward(null);
      setBonusAmount("");
      setTierDropOpen(false);
      setSelectedTierIdx(null);
      setSavedTierIdx(null);
      setIsTimeBound(false);
      setCalendarOpen(false);
      setEndDate(null);
      setCreateTipVisible(false);
    }
  }, [isOpen]);

  // Close calendar on outside click
  useEffect(() => {
    if (!calendarOpen) return;
    const handler = (e: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node)
      ) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [calendarOpen]);

  const handleClose = useCallback(
    () => dispatch(closeRewardModal()),
    [dispatch],
  );

  const eventDisplayValue = (() => {
    if (!selectedEvent) return "";
    if (selectedEvent === "cross_sales") {
      return salesTarget
        ? `Cross $${salesTarget} in sales`
        : "Cross $X in sales";
    }
    if (selectedEvent === "post_times") {
      if (!eventOpen && postX && postPeriod) {
        return `Posts ${postX} times every ${POST_PERIOD_LABELS[postPeriod]}`;
      }
      return postX
        ? `Brings more than ${postX} orders`
        : "Brings more than #Y orders";
    }
    if (selectedEvent === "is_onboarded") return "Is Onboarded";
    return "";
  })();

  const tierLabel =
    savedTierIdx !== null
      ? `Upgrade to {${TIER_OPTIONS[savedTierIdx]}}`
      : "Upgrade Commission Tier";

  const rewardDisplayValue = (() => {
    if (!selectedReward) return "";
    if (selectedReward === "flat_bonus") {
      return bonusAmount ? `Flat $${bonusAmount} bonus` : "Flat $X bonus";
    }
    if (selectedReward === "upgrade_tier") return tierLabel;
    return "";
  })();

  const canUpgradeTier = selectedEvent === "cross_sales";

  const postSubContent = (
    <div className="flex gap-[8px] items-start pt-[4px]">
      {/* X: number of posts */}
      <input
        type="number"
        min={1}
        value={postX}
        onChange={(e) => setPostX(e.target.value)}
        placeholder="e.g. 4"
        onClick={(e) => e.stopPropagation()}
        className="flex-1 h-[36px] border border-[#e3e3e3] focus:border-[#c530c5] focus:outline-none rounded-[8px] px-[10px] font-['Inter',sans-serif] text-[14px] text-[#303030] placeholder-[#b5b5b5] min-w-0"
      />
      {/* Y: period dropdown */}
      <div className="flex-1 relative">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPostPeriodOpen((o) => !o);
          }}
          className={`w-full h-[36px] border rounded-[8px] px-[10px] flex items-center justify-between text-[14px] font-['Inter',sans-serif] transition-colors gap-2 ${
            postPeriodOpen
              ? "border-[#c530c5] border-[1.5px]"
              : "border-[#e3e3e3]"
          } ${postPeriod ? "text-[#303030]" : "text-[#b5b5b5]"}`}
        >
          <span className="truncate">
            {postPeriod ? POST_PERIOD_LABELS[postPeriod] : "Select duration"}
          </span>
          <ChevronIcon open={postPeriodOpen} />
        </button>
        {postPeriodOpen && (
          <div className="absolute top-full left-0 right-0 mt-[2px] z-50 bg-white border border-[#e3e3e3] rounded-[8px] shadow-[0px_4px_16px_rgba(0,0,0,0.1)] overflow-hidden">
            {(
              [
                "14days",
                "1month",
                "2months",
                "3months",
                "1year",
              ] as PostPeriod[]
            ).map((p) => (
              <button
                key={p!}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPostPeriod(p);
                  setPostPeriodOpen(false);
                }}
                className={`w-full flex items-center justify-between px-[12px] py-[10px] cursor-pointer hover:bg-[#fdeffd] transition-colors ${
                  postPeriod === p ? "bg-[#fdeffd]" : ""
                }`}
              >
                <span
                  className={`font-sans text-[13px] ${
                    postPeriod === p
                      ? "text-[#c530c5] font-medium"
                      : "text-[#303030]"
                  }`}
                >
                  {POST_PERIOD_LABELS[p!]}
                </span>
                {postPeriod === p && <CheckIcon />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const eventOptions: DropdownOption[] = [
    {
      value: "cross_sales",
      label: "Cross $X in sales",
      subContent: <DollarInput value={salesTarget} onChange={setSalesTarget} />,
    },
    {
      value: "post_times",
      label: "Posts X times every Y period",
      subContent: postSubContent,
    },
    {
      value: "is_onboarded",
      label: "Is Onboarded",
    },
  ];

  const rewardWithOptions: DropdownOption[] = [
    {
      value: "flat_bonus",
      label: "Flat $X bonus",
      subContent: <DollarInput value={bonusAmount} onChange={setBonusAmount} />,
    },
    {
      value: "upgrade_tier",
      label: tierLabel,
      disabled: !canUpgradeTier,
      hoverIcon: <EditPenIcon />,
    },
  ];

  // Handlers 
  const handleSelectEvent = (val: string) => {
    const ev = val as RewardEvent;
    if (ev !== selectedEvent) {
      setSelectedReward(null);
      setBonusAmount("");
      setSavedTierIdx(null);
      setSelectedTierIdx(null);
      if (ev !== "post_times") {
        setPostX("");
        setPostPeriod(null);
      }
    }
    setSelectedEvent(ev);
  };

  const handleSelectReward = (val: string) => {
    const rw = val as RewardWith;
    if (rw === "upgrade_tier") {
      setSelectedReward(rw);
      setRewardWithOpen(false);
      setStep("upgrade_tier");
      setSelectedTierIdx(savedTierIdx); // pre-select previously saved tier
      return;
    }
    setSelectedReward(rw);
    setBonusAmount("");
  };

  const canSaveEvent = (): { ok: boolean; tip: string } => {
    if (!selectedEvent) return { ok: false, tip: "" };
    if (selectedEvent === "cross_sales" && !salesTarget) {
      return { ok: false, tip: "Enter the sales target amount to continue" };
    }
    if (selectedEvent === "post_times" && (!postX || !postPeriod)) {
      return { ok: false, tip: "Enter post count and period to continue" };
    }
    return { ok: true, tip: "" };
  };

  const canSaveReward = (): { ok: boolean; tip: string } => {
    if (!selectedReward) return { ok: false, tip: "" };
    if (selectedReward === "flat_bonus" && !bonusAmount) {
      return { ok: false, tip: "Enter the bonus amount to continue" };
    }
    return { ok: true, tip: "" };
  };

  const canCreate = (): boolean => {
    if (!selectedEvent || !selectedReward) return false;
    if (isTimeBound && !endDate) return false;
    return true;
  };

  const getCreateTip = (): string => {
    if (!selectedEvent || !selectedReward)
      return "Choose a reward trigger and a reward to continue";
    if (isTimeBound && !endDate) return "Choose reward end date to continue";
    return "Reward created!";
  };

  const handleCreate = () => {
    if (canCreate()) dispatch(createRewardSuccess());
  };

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  if (!isOpen) return null;

  if (step === "upgrade_tier") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-start justify-center"
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0 backdrop-blur-[5px] bg-[rgba(0,0,0,0.17)]"
          onClick={handleClose}
          aria-hidden="true"
        />
        <div className="relative bg-white flex flex-col gap-[24px] p-[24px] rounded-[12px] shadow-[0px_16px_32px_0px_rgba(48,48,48,0.1),0px_4px_2px_0px_rgba(48,48,48,0.04)] mt-[166px] w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-medium text-[#303030] text-[20px] leading-[1.4]">
              Select a Commission Tier
            </h3>
            <button
              onClick={handleClose}
              type="button"
              aria-label="Close"
              className="size-[24px] flex items-center justify-center hover:opacity-70 cursor-pointer"
            >
              <svg
                width="13.5"
                height="13.5"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.75 0.75L0.75 12.75"
                  stroke="#4A4A4A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M0.75 0.75L12.75 12.75"
                  stroke="#4A4A4A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Tier dropdown */}
          <div className="flex flex-col gap-[8px] w-full">
            <div className="flex gap-[2px] items-center text-[14px] leading-[1.4]">
              <span className="font-sans font-normal text-[#616161]">
                Upgrade to
              </span>
              <span className="text-[#e51c00]">*</span>
            </div>
            {/* Upgrade to dropdown */}
            <div className="relative w-full">
              <button
                type="button"
                onClick={() => setTierDropOpen((o) => !o)}
                className={`w-full h-[40px] rounded-[8px] border transition-colors flex items-center justify-between px-[10px] ${
                  tierDropOpen
                    ? "border-[#C530C5] border-[1.5px]"
                    : "border-[#e3e3e3]"
                }`}
              >
                <span
                  className={`font-sans text-[16px] truncate ${
                    selectedTierIdx !== null
                      ? "text-[#303030]"
                      : "text-[#b5b5b5]"
                  }`}
                >
                  {selectedTierIdx !== null
                    ? TIER_OPTIONS[selectedTierIdx]
                    : "Select tier"}
                </span>
                <ChevronIcon open={tierDropOpen} />
              </button>
              {tierDropOpen && (
                <div className="absolute top-[calc(100%+4px)] left-0 w-full z-100 border border-[#e3e3e3] rounded-[10px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.12)] overflow-visible">
                  {TIER_OPTIONS.map((name, idx) => {
                    const isSel = selectedTierIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedTierIdx(idx);
                          setTierDropOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-[16px] py-[12px] cursor-pointer hover:bg-[#fdeffd] transition-colors text-left ${
                          isSel ? "bg-[#fdeffd]" : ""
                        }`}
                      >
                        <span
                          className={`font-sans text-[14px] ${
                            isSel
                              ? "text-[#c530c5] font-medium"
                              : "text-[#303030]"
                          }`}
                        >
                          {name}
                        </span>
                        {isSel && <CheckIcon />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-[16px] items-center">
            <button
              type="button"
              onClick={() => {
                setStep("main");
                setSelectedReward(null);
                setSelectedTierIdx(null);
              }}
              className="flex-1 h-[40px] rounded-[10px] border border-[#e3e3e3] bg-white text-[#303030] font-['Inter',sans-serif] text-[16px] cursor-pointer hover:bg-gray-50 transition-colors"
            >
              Go back
            </button>
            <button
              type="button"
              disabled={selectedTierIdx === null}
              onClick={() => {
                if (selectedTierIdx !== null) {
                  setSavedTierIdx(selectedTierIdx);
                  setSelectedReward("upgrade_tier");
                  setStep("main");
                }
              }}
              className={`flex-1 h-[40px] rounded-[10px] font-['Inter',sans-serif] text-[16px] text-white transition-colors ${
                selectedTierIdx !== null
                  ? "bg-[#C530C5] hover:opacity-90 cursor-pointer"
                  : "bg-[#F68DF6] cursor-not-allowed"
              }`}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  const eventSave = canSaveEvent();
  const rewardSave = canSaveReward();
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 backdrop-blur-[5px] bg-[rgba(0,0,0,0.17)]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative bg-white flex flex-col gap-[24px] p-[24px] rounded-[12px] shadow-[0px_16px_32px_0px_rgba(48,48,48,0.1),0px_4px_2px_0px_rgba(48,48,48,0.04)] mt-[166px] w-[400px] ">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-medium text-[#303030] text-[20px] leading-[1.4]">
            Create your reward system
          </h3>
          <button
            onClick={handleClose}
            type="button"
            aria-label="Close"
            className="size-[24px] flex items-center justify-center hover:opacity-70 cursor-pointer"
          >
            <svg
              width="13.5"
              height="13.5"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.75 0.75L0.75 12.75"
                stroke="#4A4A4A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M0.75 0.75L12.75 12.75"
                stroke="#4A4A4A"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-[16px]">
          <DropdownField
            label="Reward event"
            required
            placeholder="Select an event"
            displayValue={eventDisplayValue}
            isOpen={eventOpen}
            onToggle={() => {
              setEventOpen((o) => !o);
              setRewardWithOpen(false);
            }}
            options={eventOptions}
            selectedValue={selectedEvent}
            onSelect={handleSelectEvent}
            footerContent={
              <ActionRow
                onCancel={() => {
                  setSelectedEvent(null);
                  setSalesTarget("");
                  setPostX("");
                  setPostPeriod(null);
                  setEventOpen(false);
                }}
                onSave={() => setEventOpen(false)}
                saveOk={eventSave.ok}
                saveTip={eventSave.tip}
              />
            }
          />

          <DropdownField
            label="Reward with"
            required
            placeholder="Select a reward"
            displayValue={rewardDisplayValue}
            isOpen={rewardWithOpen}
            onToggle={() => {
              setRewardWithOpen((o) => !o);
              setEventOpen(false);
            }}
            options={rewardWithOptions}
            selectedValue={selectedReward}
            onSelect={handleSelectReward}
            footerContent={
              <ActionRow
                onCancel={() => {
                  setSelectedReward(null);
                  setBonusAmount("");
                  setRewardWithOpen(false);
                }}
                onSave={() => setRewardWithOpen(false)}
                saveOk={rewardSave.ok}
                saveTip={rewardSave.tip}
              />
            }
          />

          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center justify-between">
              <p className="font-sans text-[#303030] text-[12px] leading-normal font-medium">
                Make the reward time bound
              </p>
              <ToggleSwitch
                checked={isTimeBound}
                onToggle={() => {
                  setIsTimeBound((t) => !t);
                  if (isTimeBound) {
                    setEndDate(null);
                    setCalendarOpen(false);
                  }
                }}
              />
            </div>
            <p className="font-['Inter',sans-serif] text-[#616161] text-[12px] leading-[1.5]">
              Choose an end date to stop this reward automatically.
            </p>

            {isTimeBound && (
              <div className="relative mt-[4px]" ref={calendarRef}>
                <button
                  type="button"
                  onClick={() => setCalendarOpen((o) => !o)}
                  className={`w-full h-[40px] border rounded-[8px] px-[10px] flex items-center gap-[8px] font-['Inter',sans-serif] text-[16px] transition-colors font-light ${
                    calendarOpen
                      ? "border-[#c530c5] border-[1.5px]"
                      : "border-[#e3e3e3]"
                  } ${endDate ? "text-[#303030]" : "text-[#b5b5b5]"}`}
                >
                  <svg
                    width="25"
                    height="24"
                    viewBox="0 0 25 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_1440_2116)">
                      <path
                        d="M4.16699 7C4.16699 6.46957 4.38649 5.96086 4.77719 5.58579C5.16789 5.21071 5.69779 5 6.25033 5H18.7503C19.3029 5 19.8328 5.21071 20.2235 5.58579C20.6142 5.96086 20.8337 6.46957 20.8337 7V19C20.8337 19.5304 20.6142 20.0391 20.2235 20.4142C19.8328 20.7893 19.3029 21 18.7503 21H6.25033C5.69779 21 5.16789 20.7893 4.77719 20.4142C4.38649 20.0391 4.16699 19.5304 4.16699 19V7Z"
                        stroke="#4A4A4A"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M16.667 3V7"
                        stroke="#4A4A4A"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8.33301 3V7"
                        stroke="#4A4A4A"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M4.16699 11H20.8337"
                        stroke="#4A4A4A"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1440_2116">
                        <rect width="25" height="24" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>

                  {endDate ? formatDate(endDate) : "Select End Date"}
                </button>
                {calendarOpen && (
                  <div className="absolute top-[calc(100%+4px)] left-0 z-20">
                    <MiniCalendar
                      selected={endDate}
                      onSelect={(d) => {
                        setEndDate(d);
                        setCalendarOpen(false);
                      }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-[16px] items-center">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 h-[40px] rounded-[10px] border border-[#e3e3e3] bg-white text-[#303030] font-['Inter',sans-serif] text-[16px] cursor-pointer hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>

          <div className="flex-1 relative">
            <button
              type="button"
              onClick={handleCreate}
              onMouseEnter={() => setCreateTipVisible(true)}
              onMouseLeave={() => setCreateTipVisible(false)}
              className={`w-full h-[40px] rounded-[10px] font-['Inter',sans-serif] text-[16px] text-white transition-colors font-light ${
                canCreate()
                  ? "bg-[#C530C5] hover:opacity-90 cursor-pointer"
                  : "bg-[#F68DF6] cursor-not-allowed"
              }`}
            >
              Create Reward
            </button>
            <Tooltip text={getCreateTip()} visible={createTipVisible} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRewardModal;
