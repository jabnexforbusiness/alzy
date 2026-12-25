import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DATA } from './screens';
import { ASSETS } from './assets';
import { CSS } from './styles';

type Screen = { id: string; title: string; scope: string; html: string };
const screens = DATA.screens as unknown as Screen[];
const nav = DATA.nav as unknown as Record<string, Record<string, string>>;
const isPhone = (DATA.kind as string) === 'phone';

// Swap asset paths for embedded copies, keeping the original path in data-src
// so the motion styles (which look for "alzy-mind") still apply.
function withAssets(html: string) {
  return html.replace(/src="([^"]+)"/g, (m, p) => (ASSETS[p] ? `src="${ASSETS[p]}" data-src="${p}"` : m));
}
const css = CSS.replace(/\[src\*=/g, '[data-src*=');

const CLICKABLE = 'button, a, nav > div, .tile, .chip, .li, .otp, [role="button"], .side a, .side div, .nav a, .card';

function startScreen() {
  const h = decodeURIComponent(location.hash.slice(1));
  return screens.find(s => s.id === h)?.id ?? screens[0].id;
}

export default function App() {
  const [cur, setCur] = useState(startScreen);
  const [hints, setHints] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const idx = screens.findIndex(s => s.id === cur);
  const screen = screens[idx];
  const html = useMemo(() => withAssets(screen.html), [screen]);

  const go = (id: string) => {
    if (!screens.some(s => s.id === id) || id === cur) return;
    setHistory(h => [...h, cur]);
    setCur(id);
  };
  const back = () => setHistory(h => { if (!h.length) return h; setCur(h[h.length - 1]); return h.slice(0, -1); });

  useEffect(() => { history.length >= 0 && (location.hash = cur); }, [cur]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && idx < screens.length - 1) go(screens[idx + 1].id);
      if (e.key === 'ArrowLeft' && idx > 0) go(screens[idx - 1].id);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  });
  useEffect(() => {
    const fit = () => {
      const el = stageRef.current; if (!el) return;
      const w = el.clientWidth - 48, h = el.clientHeight - 48;
      setScale(isPhone ? Math.min(1, h / 860, w / 410) : Math.min(1, w / 1440));
    };
    fit(); addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);

  // Tap navigation: find the tapped control, match its label to the flow map.
  const onTap = (e: React.MouseEvent) => {
    const el = (e.target as HTMLElement).closest(CLICKABLE) as HTMLElement | null;
    if (!el) return;
    e.preventDefault();
    const label = (el.innerText || el.getAttribute('aria-label') || '').trim().toLowerCase();
    const map = nav[cur] || {};
    const hit = Object.keys(map).find(k => k !== '*' && label.startsWith(k.toLowerCase()))
      ?? Object.keys(map).find(k => k !== '*' && label.includes(k.toLowerCase()));
    const target = hit ? map[hit] : map['*'];
    if (target) go(target);
  };

  return (
    <div className="shell">
      <style>{css}</style>
      <style>{SHELL_CSS}</style>
      <aside className="list">
        <div className="brand"><img src={ASSETS['alzy-mind-live.svg']} alt="" /> <b>alzy</b><span>{DATA.app}</span></div>
        <ol>
          {screens.map(s => (
            <li key={s.id}><button className={s.id === cur ? 'cur' : ''} onClick={() => go(s.id)}>
              <code>{s.id}</code>{s.title}</button></li>
          ))}
        </ol>
      </aside>
      <main>
        <header>
          <button onClick={back} disabled={!history.length}>← Back</button>
          <div className="t"><code>{screen.id}</code> {screen.title} <small>{idx + 1} of {screens.length}</small></div>
          <label><input type="checkbox" checked={hints} onChange={e => setHints(e.target.checked)} /> Show tap areas</label>
          <button onClick={() => idx > 0 && go(screens[idx - 1].id)} disabled={idx === 0}>Prev</button>
          <button onClick={() => idx < screens.length - 1 && go(screens[idx + 1].id)} disabled={idx === screens.length - 1}>Next</button>
        </header>
        <div className={'stage' + (isPhone ? ' phone' : ' web') + (hints ? ' hints' : '')} ref={stageRef}>
          <div style={{ width: (isPhone ? 390 : 1440) * scale, flex: 'none' }}>
          <div className="fit" style={{ transform: `scale(${scale})`, width: isPhone ? 390 : 1440 }}>
            <div key={screen.id} className={'al ' + screen.scope} onClick={onTap}
              dangerouslySetInnerHTML={{ __html: html }} />
          </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const SHELL_CSS = `
html,body,#root{height:100%;margin:0}
.shell{display:flex;height:100%;background:#EEEAF6;font-family:'Plus Jakarta Sans',sans-serif;color:#1E1A2E}
.list{width:270px;flex:none;background:#1E1536;color:#ECE8FF;overflow:auto;padding:18px 12px}
.brand{display:flex;align-items:center;gap:8px;padding:0 8px 14px;font:700 22px Manrope,sans-serif}
.brand img{width:34px;height:34px}.brand span{font:600 12px 'Plus Jakarta Sans';color:#B9A9FF;margin-left:auto}
.list ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.list button{all:unset;cursor:pointer;display:flex;gap:10px;width:calc(100% - 20px);padding:8px 10px;border-radius:10px;font-size:13px;line-height:18px}
.list button:hover{background:#2B2050}.list button.cur{background:#6B4EE6;color:#fff}
.list code{font:700 11px Manrope,sans-serif;color:#F6A623;min-width:30px}.list .cur code{color:#FFE2A8}
main{flex:1;display:flex;flex-direction:column;min-width:0}
header{display:flex;align-items:center;gap:10px;padding:10px 16px;background:#fff;border-bottom:1px solid #E7E3F0}
header .t{flex:1;font:700 16px Manrope,sans-serif}header small{font:500 12px 'Plus Jakarta Sans';color:#6E6888;margin-left:8px}
header code{color:#6B4EE6}
header button{font:600 13px 'Plus Jakarta Sans';border:1px solid #E7E3F0;background:#fff;border-radius:10px;padding:8px 12px;cursor:pointer}
header button:disabled{opacity:.4;cursor:default}header label{font-size:13px;display:flex;gap:6px;align-items:center}
.stage{flex:1;overflow:auto;padding:24px;display:flex;justify-content:center;align-items:flex-start}
.stage.phone{align-items:center}
.fit{transform-origin:top left;flex:none}
.stage.phone .fit{transform-origin:center}
.stage .al button,.stage .al a,.stage .al nav>div,.stage .al .tile,.stage .al .chip,.stage .al .li,.stage .al .card{cursor:pointer}
.stage.hints .al button,.stage.hints .al a,.stage.hints .al nav>div,.stage.hints .al .tile,.stage.hints .al .chip,.stage.hints .al .li{outline:2px dashed #F6A623;outline-offset:2px}
@media (max-width:800px){.list{display:none}}
`;
