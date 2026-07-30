import './index.css';
import './oracle.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { POSITIONS } from './cards';
import { useOracle, type Draw } from './hooks/useOracle';

const ICONS = ['»', '◆', '▲', '◇', '●'];

function buildReading(drawn: Draw[]): string {
  const [start, ...rest] = drawn;
  const end = rest[3];
  const middle = rest.slice(0, 3);
  if (!start || !end || middle.length < 3) return '';

  let text = `» BOOT — you start ${start.isOn ? 'ON' : 'OFF'}: ${start.card.keyword.toLowerCase()}. `;
  text += `${start.isOn ? 'Your starting strength: ' : 'Your starting challenge: '}${(start.isOn ? start.card.on : start.card.off).split(',')[0]?.toLowerCase()}.\n\n`;

  text += '◆ THE PATH — ';
  const onCount = middle.filter((c) => c.isOn).length;
  text +=
    onCount === 3
      ? 'all ON, clean build'
      : onCount === 0
        ? 'all OFF, three in a row, brace yourself'
        : 'mixed signal, ON and OFF';
  text += '. ';
  middle.forEach((c, i) => {
    text += `${POSITIONS[i + 1]?.label}: ${c.card.keyword.toLowerCase()} (${c.isOn ? 'ON' : 'OFF'}). `;
  });

  text += `\n\n● RELEASE — you ship ${end.isOn ? 'ON' : 'OFF'}: ${end.card.keyword.toLowerCase()}. `;
  text += `${(end.isOn ? end.card.on : end.card.off).split(',')[0]?.toLowerCase()}.\n\n`;
  text += `> FINAL ADVICE: ${end.card.advice}`;
  return text;
}

const DrawnCard = ({ draw, position }: { draw: Draw; position: number }) => {
  const state = draw.isOn ? 'on' : 'off';
  const text = draw.isOn ? draw.card.on : draw.card.off;
  const pos = POSITIONS[position];
  return (
    <div className={`do-drawn ${state}`}>
      <div className="ch">
        <span className="cp">
          {ICONS[position]} {pos?.label}
        </span>
        <span className="cn">
          {draw.number > 0 ? '+' : ''}
          {draw.number}
        </span>
      </div>
      <div className="cb2">
        <div className="ck">{draw.card.keyword}</div>
        <div className="ct">{draw.isOn ? 'ON' : 'OFF'}</div>
      </div>
      <div className="cq">
        <p>{text}</p>
      </div>
      <div className="ca">
        <p>&gt; {draw.card.advice}</p>
      </div>
    </div>
  );
};

const EmptySlot = ({ position }: { position: number }) => {
  const pos = POSITIONS[position];
  return (
    <div className="do-slot">
      <span className="si">{ICONS[position]}</span>
      <span className="sl">{pos?.label}</span>
      <span className="ss">{pos?.sub}</span>
    </div>
  );
};

export const App = () => {
  const { drawn, draw, reset } = useOracle();
  const done = drawn.length === 5;

  return (
    <div className="debug-oracle">
      <div className="do-nebula" />
      <div className="do-wrap">
        <h1 className="do-title">THE DEBUG ORACLE</h1>
        <p className="do-sub">144 CARDS · 72 ON · 72 OFF</p>

        <div className="do-deck-row">
          {Array.from({ length: 5 }).map((_, i) =>
            i < drawn.length ? (
              <div key={i} className="do-card-back used" />
            ) : (
              <div key={i} className="do-card-back" onClick={draw}>
                &gt;_
              </div>
            )
          )}
        </div>
        <p className={`do-hint ${done ? '' : 'pulse'}`}>
          {drawn.length === 0
            ? 'Tap the deck to draw'
            : done
              ? '✦ Reading complete ✦'
              : `Card ${drawn.length}/5 — tap to draw`}
        </p>

        <div className="do-cards">
          {Array.from({ length: 5 }).map((_, i) =>
            i < drawn.length ? (
              <DrawnCard key={i} draw={drawn[i] as Draw} position={i} />
            ) : (
              <EmptySlot key={i} position={i} />
            )
          )}
        </div>

        {done && (
          <div className="do-rbox">
            <div className="rt">— READING —</div>
            <div className="rx">{buildReading(drawn)}</div>
          </div>
        )}

        {drawn.length > 0 && (
          <button className="do-btn-reset" onClick={reset}>
            NEW READING
          </button>
        )}

        <div className="do-footer">CAPITAN AI</div>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
