import './index.css';
import './oracle.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export const Splash = () => {
  return (
    <div className="debug-oracle">
      <div className="do-nebula" />
      <div className="do-wrap" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 className="do-title">THE DEBUG ORACLE</h1>
        <p className="do-sub">144 CARDS · 72 ON · 72 OFF</p>
        <p
          style={{
            textAlign: 'center',
            fontSize: '12px',
            opacity: 0.6,
            marginBottom: '24px',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {context.username ? `Hey ${context.username} — ` : ''}
          draw 5 cards. Every one is ON or OFF.
        </p>
        <button
          className="do-btn-reset"
          style={{ borderColor: 'var(--do-on)', color: 'var(--do-on)' }}
          onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
        >
          DRAW YOUR STACK TRACE
        </button>
        <div className="do-footer" style={{ marginTop: '20px' }}>
          CAPITAN AI
        </div>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
