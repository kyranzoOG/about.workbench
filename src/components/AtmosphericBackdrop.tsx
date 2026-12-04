/**
 * Static background with large pistachio-green glows and
 * irregularly spaced horizontal & vertical lines entering from varied directions
 * (clustered close together in some areas, wide apart in others — never a grid).
 */

interface BackdropLine {
  id: string;
  orientation: 'h' | 'v';
  direction: 'ltr' | 'rtl' | 'ttb' | 'btt';
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  length: string;
  opacity: number;
}

const scatteredLines: BackdropLine[] = [
  // Horizontal lines from left edge (irregular gaps: close clusters & wide gaps)
  { id: 'h-l1', orientation: 'h', direction: 'ltr', top: '4.5%', left: '0%', length: '34vw', opacity: 0.56 },
  { id: 'h-l2', orientation: 'h', direction: 'ltr', top: '7.2%', left: '0%', length: '14vw', opacity: 0.44 },
  { id: 'h-l3', orientation: 'h', direction: 'ltr', top: '21.8%', left: '0%', length: '27vw', opacity: 0.5 },
  { id: 'h-l4', orientation: 'h', direction: 'ltr', top: '24.1%', left: '0%', length: '9vw', opacity: 0.38 },
  { id: 'h-l5', orientation: 'h', direction: 'ltr', top: '43.6%', left: '0%', length: '39vw', opacity: 0.54 },
  { id: 'h-l6', orientation: 'h', direction: 'ltr', top: '61.3%', left: '0%', length: '21vw', opacity: 0.46 },
  { id: 'h-l7', orientation: 'h', direction: 'ltr', top: '64.0%', left: '0%', length: '44vw', opacity: 0.52 },
  { id: 'h-l8', orientation: 'h', direction: 'ltr', top: '85.7%', left: '0%', length: '19vw', opacity: 0.42 },

  // Horizontal lines from right edge (asymmetric heights)
  { id: 'h-r1', orientation: 'h', direction: 'rtl', top: '11.4%', right: '0%', length: '41vw', opacity: 0.54 },
  { id: 'h-r2', orientation: 'h', direction: 'rtl', top: '13.9%', right: '0%', length: '17vw', opacity: 0.4 },
  { id: 'h-r3', orientation: 'h', direction: 'rtl', top: '31.7%', right: '0%', length: '29vw', opacity: 0.48 },
  { id: 'h-r4', orientation: 'h', direction: 'rtl', top: '49.2%', right: '0%', length: '12vw', opacity: 0.42 },
  { id: 'h-r5', orientation: 'h', direction: 'rtl', top: '51.8%', right: '0%', length: '36vw', opacity: 0.52 },
  { id: 'h-r6', orientation: 'h', direction: 'rtl', top: '72.6%', right: '0%', length: '25vw', opacity: 0.46 },
  { id: 'h-r7', orientation: 'h', direction: 'rtl', top: '91.4%', right: '0%', length: '32vw', opacity: 0.5 },
  { id: 'h-r8', orientation: 'h', direction: 'rtl', top: '94.1%', right: '0%', length: '13vw', opacity: 0.36 },

  // Floating mid-field horizontal strokes (random offsets)
  { id: 'h-m1', orientation: 'h', direction: 'ltr', top: '17.6%', left: '26%', length: '18vw', opacity: 0.4 },
  { id: 'h-m2', orientation: 'h', direction: 'rtl', top: '28.9%', left: '47%', length: '11vw', opacity: 0.36 },
  { id: 'h-m3', orientation: 'h', direction: 'ltr', top: '38.4%', left: '19%', length: '23vw', opacity: 0.42 },
  { id: 'h-m4', orientation: 'h', direction: 'rtl', top: '57.1%', left: '54%', length: '20vw', opacity: 0.4 },
  { id: 'h-m5', orientation: 'h', direction: 'ltr', top: '77.8%', left: '33%', length: '24vw', opacity: 0.43 },
  { id: 'h-m6', orientation: 'h', direction: 'rtl', top: '80.4%', left: '12%', length: '15vw', opacity: 0.35 },

  // Vertical lines from top edge (tight pairs + wide spaces)
  { id: 'v-t1', orientation: 'v', direction: 'ttb', top: '0%', left: '6.4%', length: '36vh', opacity: 0.52 },
  { id: 'v-t2', orientation: 'v', direction: 'ttb', top: '0%', left: '9.1%', length: '15vh', opacity: 0.4 },
  { id: 'v-t3', orientation: 'v', direction: 'ttb', top: '0%', left: '24.8%', length: '28vh', opacity: 0.46 },
  { id: 'v-t4', orientation: 'v', direction: 'ttb', top: '0%', left: '42.3%', length: '19vh', opacity: 0.42 },
  { id: 'v-t5', orientation: 'v', direction: 'ttb', top: '0%', left: '63.7%', length: '33vh', opacity: 0.5 },
  { id: 'v-t6', orientation: 'v', direction: 'ttb', top: '0%', left: '66.2%', length: '12vh', opacity: 0.38 },
  { id: 'v-t7', orientation: 'v', direction: 'ttb', top: '0%', left: '83.5%', length: '41vh', opacity: 0.54 },
  { id: 'v-t8', orientation: 'v', direction: 'ttb', top: '0%', left: '95.2%', length: '23vh', opacity: 0.44 },

  // Vertical lines from bottom edge
  { id: 'v-b1', orientation: 'v', direction: 'btt', bottom: '0%', left: '4.1%', length: '29vh', opacity: 0.46 },
  { id: 'v-b2', orientation: 'v', direction: 'btt', bottom: '0%', left: '16.9%', length: '40vh', opacity: 0.54 },
  { id: 'v-b3', orientation: 'v', direction: 'btt', bottom: '0%', left: '19.5%', length: '17vh', opacity: 0.39 },
  { id: 'v-b4', orientation: 'v', direction: 'btt', bottom: '0%', left: '37.4%', length: '25vh', opacity: 0.44 },
  { id: 'v-b5', orientation: 'v', direction: 'btt', bottom: '0%', left: '54.8%', length: '34vh', opacity: 0.49 },
  { id: 'v-b6', orientation: 'v', direction: 'btt', bottom: '0%', left: '74.1%', length: '16vh', opacity: 0.39 },
  { id: 'v-b7', orientation: 'v', direction: 'btt', bottom: '0%', left: '88.6%', length: '38vh', opacity: 0.52 },
  { id: 'v-b8', orientation: 'v', direction: 'btt', bottom: '0%', left: '91.4%', length: '21vh', opacity: 0.41 },

  // Floating mid-field vertical strokes
  { id: 'v-m1', orientation: 'v', direction: 'ttb', top: '27%', left: '13.2%', length: '24vh', opacity: 0.4 },
  { id: 'v-m2', orientation: 'v', direction: 'btt', top: '34%', left: '31.7%', length: '18vh', opacity: 0.36 },
  { id: 'v-m3', orientation: 'v', direction: 'ttb', top: '42%', left: '51.4%', length: '27vh', opacity: 0.41 },
  { id: 'v-m4', orientation: 'v', direction: 'btt', top: '22%', left: '77.9%', length: '22vh', opacity: 0.38 },
  { id: 'v-m5', orientation: 'v', direction: 'ttb', top: '59%', left: '69.3%', length: '25vh', opacity: 0.4 },
];

function getLineGradient(direction: BackdropLine['direction'], isDark: boolean): string {
  const color = isDark ? '190,242,100' : '101,163,13';
  const alpha = isDark ? 0.95 : 0.72;
  switch (direction) {
    case 'ltr':
      return `linear-gradient(90deg, rgba(${color},${alpha}) 0%, rgba(${color},0) 100%)`;
    case 'rtl':
      return `linear-gradient(270deg, rgba(${color},${alpha}) 0%, rgba(${color},0) 100%)`;
    case 'ttb':
      return `linear-gradient(180deg, rgba(${color},${alpha}) 0%, rgba(${color},0) 100%)`;
    case 'btt':
      return `linear-gradient(0deg, rgba(${color},${alpha}) 0%, rgba(${color},0) 100%)`;
  }
}

interface AtmosphericBackdropProps {
  isDark: boolean;
}

export function AtmosphericBackdrop({ isDark }: AtmosphericBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAFBF8] transition-colors duration-300 dark:bg-black"
    >
      {/* Big soft pistachio-green background glows */}
      <div
        className="absolute -top-56 left-[-12%] h-[46rem] w-[46rem] rounded-full opacity-30 blur-[150px] dark:opacity-25"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(190,242,100,0.45) 0%, rgba(190,242,100,0.08) 45%, rgba(0,0,0,0) 75%)'
            : 'radial-gradient(circle, rgba(190,242,100,0.55) 0%, rgba(190,242,100,0.14) 45%, rgba(250,251,248,0) 75%)',
        }}
      />
      <div
        className="absolute top-[38%] right-[-14%] h-[48rem] w-[48rem] rounded-full opacity-25 blur-[160px] dark:opacity-20"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(190,242,100,0.4) 0%, rgba(190,242,100,0.07) 48%, rgba(0,0,0,0) 76%)'
            : 'radial-gradient(circle, rgba(190,242,100,0.5) 0%, rgba(190,242,100,0.12) 48%, rgba(250,251,248,0) 76%)',
        }}
      />
      <div
        className="absolute -bottom-52 left-[22%] h-[44rem] w-[52rem] rounded-full opacity-25 blur-[165px] dark:opacity-22"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(190,242,100,0.38) 0%, rgba(190,242,100,0.06) 46%, rgba(0,0,0,0) 75%)'
            : 'radial-gradient(circle, rgba(190,242,100,0.48) 0%, rgba(190,242,100,0.1) 46%, rgba(250,251,248,0) 75%)',
        }}
      />

      {/* Static irregularly spaced horizontal & vertical lines (not a grid) */}
      {scatteredLines.map((line) => (
        <div
          key={line.id}
          className="absolute"
          style={{
            top: line.top,
            bottom: line.bottom,
            left: line.left,
            right: line.right,
            width: line.orientation === 'h' ? line.length : '1px',
            height: line.orientation === 'v' ? line.length : '1px',
            opacity: line.opacity,
            background: getLineGradient(line.direction, isDark),
          }}
        />
      ))}
    </div>
  );
}
