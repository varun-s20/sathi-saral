import React from 'react';
import { imgGridLines } from '../../assets/gridMask';

const GRID_STROKE = '#FBCFFB';
const GRID_STROKE_WIDTH = 1.2607;
const LINE_COUNT = 20;
const LINE_SPACING = 80.685;
const LINE_HEIGHT = 1511.58;

/** Generate evenly spaced vertical lines for the grid */
const generateLines = (startX: number, count: number) =>
  Array.from({ length: count }, (_, i) => ({
    x: startX + i * LINE_SPACING,
    key: `line-${i}`,
  }));

const HoriLines: React.FC = () => {
  const lines = generateLines(30.89, LINE_COUNT);
  return (
    <div className="h-[1775.06px] relative w-[1533.01px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1564.53 1775.06">
        <g opacity="0.7">
          {lines.map((l) => (
            <line key={l.key} stroke={GRID_STROKE} strokeWidth={GRID_STROKE_WIDTH} x1={l.x} x2={l.x} y1="0" y2={LINE_HEIGHT} />
          ))}
        </g>
      </svg>
    </div>
  );
};

const VertiLines: React.FC = () => {
  const lines = generateLines(0.63, LINE_COUNT);
  return (
    <div className="absolute h-[1167.41px] left-[98.63px] top-[189.12px] w-[1533.01px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1534.27 1167.41">
        <g opacity="0.7">
          {lines.map((l) => (
            <line key={l.key} stroke={GRID_STROKE} strokeWidth={GRID_STROKE_WIDTH} x1={l.x} x2={l.x} y1="0" y2="1167.41" />
          ))}
        </g>
      </svg>
    </div>
  );
};

const GRID_BLOCKS = [
  { color: '#f68df6', x: 852.53,  y: 818.35, w: 80.226, h: 80.226, opacity: 1    }, 
  { color: '#e156e1', x: 449.11,  y: 818.35, w: 80.226, h: 80.226, opacity: 1    }, 
  { color: '#9f269f', x: 1336.73, y: 254.47, w: 80.226, h: 79.08,  opacity: 0.13 }, 
  { color: '#f9bef9', x: 450.33,  y: 173.24, w: 80.226, h: 79.08,  opacity: 0.2  }, 
  { color: '#791a79', x: 1256.36, y: 334.7,  w: 80.226, h: 79.08,  opacity: 0.2  }, 
  { color: '#e156e1', x: 368.96,  y: 253.47, w: 80.226, h: 79.08,  opacity: 0.1  }, 
  { color: '#f8b1f8', x: 1256.36, y: 254.47, w: 80.226, h: 79.08,  opacity: 0.3  },
  { color: '#c530c5', x: 368.96,  y: 173.24, w: 80.226, h: 79.08,  opacity: 0.2  }, 
  { color: '#e156e1', x: 368.88,  y: 818.35, w: 80.226, h: 80.226, opacity: 1    }, 
  { color: '#e156e1', x: 368.88,  y: 898.57, w: 80.226, h: 81.372, opacity: 1    }, 
  { color: '#e156e1', x: 207.28,  y: 738.12, w: 80.226, h: 80.226, opacity: 1    }, 
] as const;

const GridBlocks: React.FC = () => (
  <div
    className="absolute h-[1003.783px] left-[-130.65px] opacity-70 top-[-47.49px] w-[1462.338px]"
    style={{
      maskImage: `url('${imgGridLines}')`,
      WebkitMaskImage: `url('${imgGridLines}')`,
      maskPosition: '-425.769px -444.562px',
      maskSize: '2066.317px 1761.949px',
      WebkitMaskPosition: '-425.769px -444.562px',
      WebkitMaskSize: '2066.317px 1761.949px',
    }}
  >
    {GRID_BLOCKS.map((block, i) => (
      <div
        key={i}
        className="absolute"
        style={{
          backgroundColor: block.color,
          left: `${block.x}px`,
          top: `${block.y}px`,
          width: `${block.w}px`,
          height: `${block.h}px`,
          opacity: block.opacity,
        }}
      />
    ))}
    <div className="absolute h-[171.913px] left-[933.9px] opacity-30 top-[1.18px] w-[160.452px]">
      <div className="absolute bg-[#f68df6] left-[80.226px] opacity-50 size-[80.226px] top-[91.69px]" />
      <div className="absolute bg-[#f68df6] left-0 size-[80.226px] top-0" />
      <div className="absolute bg-[#f68df6] bottom-0 h-[81.372px] left-[-0.88px] w-[80.226px]" />
    </div>
    <div className="absolute h-[171.913px] left-[120.18px] top-[85.99px] w-[160.452px]">
      <div className="absolute bg-[#fdeffd] h-[82.518px] left-[87.1px] top-[85.96px] w-[81.372px]" />
      <div className="absolute bg-[#fdeffd] h-[80.226px] left-[5.73px] top-[5.73px] w-[81.372px]" />
      <div className="absolute bg-[#fdeffd] h-[80.226px] left-[-74.5px] top-[6.88px] w-[81.372px]" />
      <div className="absolute bg-[#fdeffd] h-[82.518px] left-[5.73px] top-[85.96px] w-[81.372px]" />
      <div className="absolute bg-[#f8b1f8] h-[80.226px] left-[328.93px] top-[-74.5px] w-[81.372px]" />
      <div className="absolute bg-[#fdeffd] h-[81.372px] left-[87.1px] top-[247.55px] w-[80.226px]" />
      <div className="absolute bg-[#f8b1f8] left-[1055.55px] size-[80.226px] top-[652.13px]" />
      <div className="absolute bg-[#f8b1f8] left-[1135.77px] size-[80.226px] top-[732.35px]" />
    </div>
  </div>
);

const GridBackground: React.FC = () => (
  <div className="absolute h-[1024px] left-[-326.18px] overflow-clip top-[-81.68px] w-[1440px] pointer-events-none z-0">
    <div
      className="absolute h-[1572.20px] left-[-184.28px] top-[-253.41px] w-[2011.43px]"
      style={{
        maskImage: `url('${imgGridLines}')`,
        WebkitMaskImage: `url('${imgGridLines}')`,
        maskPosition: '-372.13px -238.63px',
        maskSize: '2066.32px 1761.95px',
        WebkitMaskPosition: '-372.13px -238.63px',
        WebkitMaskSize: '2066.32px 1761.95px',
      }}
    >
      <div className="absolute flex h-[1533.01px] items-center justify-center left-[51.99px] top-[6.32px] w-[1775.06px]">
        <div className="-rotate-90 flex-none opacity-40">
          <HoriLines />
        </div>
      </div>
      <VertiLines />
    </div>
    <GridBlocks />
  </div>
);

export default GridBackground;
