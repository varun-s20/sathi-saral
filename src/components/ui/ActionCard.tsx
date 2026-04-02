import React from 'react';
import { blobPaths } from '../../assets/svgPaths';

// Card background graphic
const BLOB_PATHS_LIST = [
  blobPaths.blob0,
  blobPaths.blob15,
  blobPaths.blob30,
  blobPaths.blob45,
  blobPaths.blob60,
  blobPaths.blob75,
  blobPaths.blob90,
  blobPaths.blob105,
];

const CardBackgroundGraphic: React.FC = () => (
  <div className="absolute h-[211px] left-[-30px] opacity-40 overflow-clip top-[-58px] w-[545px]">
    <div className="absolute flex h-[927.05px] items-center justify-center left-[-170px] top-[-166px] w-[884.65px]">
      <div className="flex-none rotate-[143.65deg]">
        <div className="h-[747.53px] relative w-[548.29px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 548.79 748.03">
            <g opacity="0.5">
              {BLOB_PATHS_LIST.map((d, i) => (
                <path key={i} clipRule="evenodd" d={d} fillRule="evenodd" opacity="0.5" stroke="#C530C5" strokeWidth="0.5" />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </div>
  </div>
);

export interface ActionCardProps {
  title: string;
  description: string;
  iconPaths: string | string[];
  iconViewBox?: string;
}

const ActionCard: React.FC<ActionCardProps> = ({
  title,
  description,
  iconPaths,
  iconViewBox = '0 0 25.006 25.006',
}) => {
  const paths = Array.isArray(iconPaths) ? iconPaths : [iconPaths];

  return (
    <div className="bg-white h-[200px] relative rounded-[8px] shrink-0 w-[292px] group cursor-pointer transition-transform hover:-translate-y-1">
      <div className="overflow-clip relative rounded-[inherit] size-full">
       
        <CardBackgroundGraphic />

        <div className="absolute left-[111px] top-[24px]">
          <div className="absolute bg-[#fbcffb] rounded-[13.13px] size-[70px]" />
          <div className="absolute bg-white left-[9.34px] flex items-center justify-center overflow-clip rounded-[8.75px] size-[51.33px] top-[9.34px] shadow-sm">
            <div className="relative size-[25px]">
              <svg fill="none" viewBox={iconViewBox} className="size-full">
                {paths.map((p, i) => (
                  <path key={i} d={p} fill="#791A79" clipRule="evenodd" fillRule="evenodd" />
                ))}
              </svg>
            </div>
          </div>
        </div>

        <div className="absolute flex flex-col gap-[8px] items-center left-[16px] text-center top-[110px] w-[260px]">
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-medium leading-[1.4] text-[#303030] text-[16px] w-full">
            {title}
          </p>
          <p className="font-['Inter',sans-serif] font-normal leading-[1.4] text-[#616161] text-[14px] w-full">
            {description}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute border border-[#fee7fe] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_7px_10px_0px_rgba(0,0,0,0.05)] group-hover:border-[#c530c5] transition-colors"
      />
    </div>
  );
};

export default ActionCard;
