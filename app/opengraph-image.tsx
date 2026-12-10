import { ImageResponse } from 'next/og';
import { SITE_TITLE } from '@/content/site';
import { COLORS } from '@/lib/theme';

const GRID_LINE = `${COLORS.fg}14`;

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: COLORS.bg,
        backgroundImage: `linear-gradient(to right, ${GRID_LINE} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_LINE} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        color: COLORS.fg,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignSelf: 'flex-start',
          fontSize: 32,
          padding: '8px 20px',
          background: COLORS.accent,
          color: COLORS.bg,
        }}
      >
        Software Engineer
      </div>
      <div style={{ fontSize: 140, fontWeight: 900, marginTop: 24, lineHeight: 1 }}>NIHAD</div>
      <div style={{ fontSize: 140, fontWeight: 900, lineHeight: 1, color: COLORS.accent }}>
        KERIĆ
      </div>
      <div style={{ fontSize: 34, marginTop: 28, color: `${COLORS.fg}a3` }}>
        Software Engineering · UX · Architecture — Zurich
      </div>
    </div>,
    size,
  );
}
