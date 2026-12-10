import { ImageResponse } from 'next/og';

export const alt = 'Nihad Kerić - Software Engineer in Zurich';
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
        background: '#1a130e',
        backgroundImage:
          'linear-gradient(to right, #1f1633 1px, transparent 1px), linear-gradient(to bottom, #1f1633 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        color: '#e4d5c5',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignSelf: 'flex-start',
          fontSize: 32,
          padding: '8px 20px',
          background: '#c38f6e',
          color: '#1a130e',
        }}
      >
        Software Engineer
      </div>
      <div style={{ fontSize: 140, fontWeight: 900, marginTop: 24, lineHeight: 1 }}>NIHAD</div>
      <div style={{ fontSize: 140, fontWeight: 900, lineHeight: 1, color: '#c38f6e' }}>
        KERIĆ
      </div>
      <div style={{ fontSize: 34, marginTop: 28, color: '#e4d5c5a3' }}>
        Software Engineering · UX · Architecture — Zurich
      </div>
    </div>,
    size,
  );
}
