import { ImageResponse } from 'next/og';

export function GET() {
  return new ImageResponse(
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 76px',
      background: '#f2f1ed',
      color: '#171717',
      fontFamily: 'Arial, sans-serif',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, letterSpacing: '0.18em' }}>
        <span>GRIDVELLO STUDIO</span>
        <span>FRAMER / TEMPLATES</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 116, fontWeight: 700, letterSpacing: '-0.075em', lineHeight: 0.95 }}>GRIDVELLO</div>
        <div style={{ fontSize: 30, letterSpacing: '-0.025em' }}>Framer templates for ambitious brands.</div>
      </div>
      <div style={{ display: 'flex', width: '100%', height: 1, background: '#171717' }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
