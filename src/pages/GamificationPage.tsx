import React, { useState } from "react";
import GridBackground from "../components/ui/GridBackground";
import ActionCard from "../components/ui/ActionCard";
import Tabs from "../components/ui/Tabs";
import { cardIconPaths } from "../assets/svgPaths";
import { useAppDispatch, useAppSelector } from "../app/store";
import {
  enableGamificationAndOpenModal,
  dismissRewardCreated,
} from "../features/gamification/gamificationSlice";
import { useEffect } from "react";

/* Tab configuration */
const CAMPAIGN_TABS = [
  { label: "General", value: "general" },
  { label: "Preferences", value: "preferences" },
  { label: "Gamification", value: "gamification" },
] as const;

/* Card configuration */
const ACTION_CARDS = [
  {
    title: "Reward Your Ambassadors",
    description:
      "Boost campaign performance by setting up rewards for ambassadors",
    iconPaths: cardIconPaths.gift,
    iconViewBox: "0 0 25.006 25.006",
  },
  {
    title: "Set Milestones",
    description:
      "Set up custom goals for sales, posts, or time-based achievements",
    iconPaths: cardIconPaths.crown,
    iconViewBox: "0 0 25.006 25.006",
  },
  {
    title: "Customise Incentives",
    description:
      "Create custom incentives like flat fees, free products, or special commissions.",
    iconPaths: cardIconPaths.ticket,
    iconViewBox: "0 0 25.006 20.005",
  },
] as const;

const GamificationPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const rewardCreated = useAppSelector(
    (state) => state.gamification.rewardCreated,
  );
  const [activeTab, setActiveTab] = useState<string>("gamification");

  useEffect(() => {
    if (rewardCreated) {
      const timer = setTimeout(() => {
        dispatch(dismissRewardCreated());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [rewardCreated, dispatch]);

  const renderDecorativeGrid = () => (
    <div className="absolute top-0 w-full flex justify-center z-0">
      <div className="relative border-[#e3e3e3] border-[0.676px] border-solid h-[322px] opacity-60 overflow-clip rounded-[16px] w-full max-w-[960px]">
        <GridBackground />
        <div className="absolute bg-[#f9bef9] h-[79.08px] left-[235.51px] opacity-20 top-[45.08px] w-[80.226px]" />
        <div className="absolute bg-[#f9bef9] h-[79.08px] left-[154.14px] opacity-10 top-[125.31px] w-[80.226px]" />
        <div className="absolute bg-[#fbcffb] h-[79.08px] left-[154.14px] opacity-50 top-[45.08px] w-[80.226px]" />
      </div>
    </div>
  );

  const renderGamificationContent = () => (
    <>
      {renderDecorativeGrid()}

      <div className="relative z-10 flex flex-col items-center w-full pt-[60px]">
        <div className="flex flex-col gap-[24px] items-center w-[354px]">
          <div className="flex flex-col gap-[8px] items-center justify-center text-center w-full">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-semibold leading-[1.4] text-[#561056] text-[28px] whitespace-nowrap">
              Gamify your Campaign
            </h2>
            <p className="font-['Inter',sans-serif] text-[#616161] text-[16px] leading-[1.4]">
              Enable gamification to start crafting your custom reward system.
            </p>
          </div>

          <button
            onClick={() => dispatch(enableGamificationAndOpenModal())}
            className="bg-[#c530c5] hover:bg-[#a628a6] active:scale-[0.98] transition-all flex gap-[8px] h-[40px] items-center justify-center px-[16px] py-[8px] rounded-[10px] w-full max-w-[310px] cursor-pointer"
            type="button"
          >
            <span className="font-['Inter',sans-serif] leading-[1.4] text-[16px] text-white whitespace-nowrap">
              Enable Gamification
            </span>
          </button>
        </div>

        {/* Action Cards */}
        <div className="mt-[41px] flex flex-wrap justify-center gap-[24px] items-center pb-[40px]">
          {ACTION_CARDS.map((card) => (
            <ActionCard
              key={card.title}
              title={card.title}
              description={card.description}
              iconPaths={card.iconPaths as unknown as string[]}
              iconViewBox={card.iconViewBox}
            />
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1 relative flex flex-col items-center w-full">
      <div className="w-full flex justify-center shrink-0 pt-[16px]">
        <div className="w-full max-w-[960px]">
          <Tabs
            tabs={[...CAMPAIGN_TABS]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>

      <div className="flex-1 relative flex flex-col items-center pt-[16px] w-full">
        <div className="relative w-full max-w-[960px] flex flex-col items-center">
          {activeTab === "gamification" && renderGamificationContent()}

          {activeTab === "general" && (
            <div className="flex-1 flex items-center justify-center text-[#616161] font-['Inter',sans-serif] text-[16px] z-10 w-full pt-[60px]">
              General settings coming soon
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="flex-1 flex items-center justify-center text-[#616161] font-['Inter',sans-serif] text-[16px] z-10 w-full pt-[60px]">
              Preference settings coming soon
            </div>
          )}
        </div>
      </div>

      {/* Reward Created Toast */}
      {rewardCreated && (
        <div className="fixed bottom-[40px] left-1/2 -translate-x-1/2 z-1000 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#303030] shadow-[0px_4px_2px_rgba(48, 48, 48, 0.16)] rounded-[16px] px-[10px] py-[8px] flex items-center gap-[10px]">
            <div className="size-[32px] rounded-full bg-[#2ED389] flex items-center justify-center shrink-0">
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 6L5.5 10.5L15 1"
                  stroke="#303030"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-[#FCFDFF] font-sans font-medium text-[16px] whitespace-nowrap">
              Reward Created!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamificationPage;
