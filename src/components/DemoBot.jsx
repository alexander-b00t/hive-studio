// DemoBot island — порт с site/site.js §4 (демо бота запису: 6 бульбашок, hint, bub--intro, RM).
// Монтується на #demoBotRoot (Hero.astro) з client:visible. Тексти — t('demo.*', lang) зі
// словників src/i18n (імпортом як JS-об'єкти, НЕ fetch — працює і під file://).
import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '../i18n';

// reduced-motion читаємо один раз (як RM у site.js); тільки на клієнті — SSR без matchMedia.
const RM = typeof window !== 'undefined' && typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const dur = (ms) => (RM ? 0 : ms);

// {svc}/{time} → текстові вузли + <b> (React екранує значення, innerHTML не потрібен).
function interpolate(str, vars) {
  const out = [str];
  Object.keys(vars).forEach((key, depth) => {
    for (let i = 0; i < out.length; i++) {
      if (typeof out[i] !== 'string') continue;
      const repl = [];
      out[i].split('{' + key + '}').forEach((part, j) => {
        if (j) repl.push(<b key={`v${depth}-${key}-${i}-${j}`}>{vars[key]}</b>);
        if (part) repl.push(part);
      });
      out.splice(i, 1, ...repl);
    }
  });
  return out;
}

// --- compound-частини (варіанти через props-дані, без boolean-розростання) ---

function Bubble({ side = 'bot', extra = '', children }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setShown(true), 40); // як revealLater у site.js
    return () => clearTimeout(id);
  }, []);
  const cls = `bub ${side === 'you' ? 'bub-you' : 'bub-bot'}${extra ? ' ' + extra : ''}${shown ? ' show' : ''}`;
  return <div className={cls}>{children}</div>;
}

function QReplies({ step, labels, active, onPick }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!active) { setShown(false); return undefined; }
    const id = setTimeout(() => setShown(true), 40);
    return () => clearTimeout(id);
  }, [active]);
  return (
    <div className={shown ? 'qreplies show' : 'qreplies'} data-step={step} hidden={!active}>
      {labels.map((label) => (
        <button key={label} className="qr" type="button" onClick={() => onPick(label)}>{label}</button>
      ))}
    </div>
  );
}

export default function DemoBot({ lang = 'en' }) {
  const [msgs, setMsgs] = useState([]);
  const [step, setStep] = useState(0); // 0 = до вибору, 1 = q1 (послуги), 2 = q2 (слоти)
  const chatRef = useRef(null);
  const timers = useRef([]);
  const seq = useRef(0);
  const picked = useRef({ svc: '', time: '' });

  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, dur(ms)));
  }, []);

  const addMsg = useCallback((side, content, extra) => {
    seq.current += 1;
    setMsgs((m) => [...m, { id: seq.current, side, content, extra: extra || '' }]);
  }, []);

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    picked.current = { svc: '', time: '' };
    setMsgs([]);
    setStep(0);
    later(() => {
      addMsg('bot', t('demo.greet', lang), 'bub--intro');
      later(() => setStep(1), 500);
    }, 500);
  }, [addMsg, lang, later]);

  // демо стартує після гідратації (client:visible) — як boot у site.js
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { start(); }, [start]);

  // авто-скрол чату вниз при нових бульбашках — у rAF-кадрі після paint, щоб синхронний
  // scrollTop+scrollHeight не робив примусовий reflow у тому ж таску (LH TBT на моб. CPU)
  useEffect(() => {
    const id = requestAnimationFrame(function () {
      const c = chatRef.current;
      if (c) { c.scrollTop = c.scrollHeight - c.clientHeight; }
    });
    return () => cancelAnimationFrame(id);
  }, [msgs, step]);

  const onPickSvc = useCallback((label) => {
    picked.current.svc = label;
    setStep(0);
    addMsg('you', label);
    later(() => {
      addMsg('bot', t('demo.time', lang));
      later(() => setStep(2), 500);
    }, 550);
  }, [addMsg, lang, later]);

  const onPickSlot = useCallback((label) => {
    picked.current.time = label;
    setStep(0);
    addMsg('you', label);
    later(() => {
      addMsg('bot', interpolate(t('demo.booked', lang), {
        svc: picked.current.svc,
        time: label,
      }));
      later(() => addMsg('bot', t('demo.reminder', lang)), 600);
    }, 550);
  }, [addMsg, lang, later]);

  return (
    <>
      <div className="phone" role="group" aria-label={t('demo.aria', lang)}>
        <div className="phone-notch" />
        <div className="screen">
          <div className="chat-head">
            <span className="chat-avatar">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <rect x="5" y="7" width="14" height="12" rx="3" />
                <path d="M12 4v3M9.5 12h.01M14.5 12h.01M9.5 15.5h5" />
              </svg>
            </span>
            <span>
              <span className="chat-name">{t('demo.name', lang)}</span><br />
              <span className="chat-status">{t('demo.status', lang)}</span>
            </span>
          </div>
          <div className="chat" id="demoChat" aria-live="polite" ref={chatRef}>
            {/* hint видимий поки немає .bub-you (CSS .chat:has(.bub-you) .chat-hint) */}
            <p className="chat-hint" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v13M6 13l6 6 6-6" />
              </svg>
              <span>{t('demo.hint', lang)}</span>
            </p>
            {msgs.map((m) => (
              <Bubble key={m.id} side={m.side} extra={m.extra}>{m.content}</Bubble>
            ))}
            <QReplies step={1} active={step === 1} onPick={onPickSvc}
              labels={[t('demo.svc1', lang), t('demo.svc2', lang), t('demo.svc3', lang)]} />
            <QReplies step={2} active={step === 2} onPick={onPickSlot}
              labels={[t('demo.slot1', lang), t('demo.slot2', lang), t('demo.slot3', lang)]} />
          </div>
          <div className="composer" aria-hidden="true">
            <span>{t('demo.composer', lang)}</span>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 4 3 11l5 2 2 6 3-4 5 4 3-15Z" />
            </svg>
          </div>
          <button className="chat-retry" id="demoRetry" type="button" onClick={start}>
            {t('demo.retry', lang)}
          </button>
        </div>
      </div>
      <p className="phone-cap">{t('demo.cap', lang)}</p>
    </>
  );
}
