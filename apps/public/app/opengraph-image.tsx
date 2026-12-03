import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Akra AI — AI WhatsApp Assistant for Home Services & Trades';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0b0b0c',
          color: '#ffffff',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#2dd4bf',
          }}
        >
          Akra AI
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
            Never miss another job call.
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: '#a1a1aa' }}>
            AI WhatsApp assistant for plumbers, electricians, HVAC &amp; home services.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 26, color: '#a1a1aa' }}>
          <span>One-time setup</span>
          <span>·</span>
          <span>Same-day live</span>
          <span>·</span>
          <span>Works on your number</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
