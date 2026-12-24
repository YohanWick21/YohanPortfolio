import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Channel } from '../data/hype';

const COLS = ['#C8FF00', '#FF3D00', '#F2EDE4'];

/* Pick a channel, see the format filled in against its own limits. */
export default function HypeBoard({ channels, label }: { channels: Channel[]; label: string }) {
  const [on, setOn] = useState(0);
  const still = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (on + d + channels.length) % channels.length;
    setOn(n); tabs.current[n]?.focus();
  };
  return (
    <div className="hb">
      <div className="hb-tabs" role="tablist" aria-label="Channels" onKeyDown={key}>
        {channels.map((c, i) => (
          <button key={c.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`t-${c.id}`} aria-controls={`p-${c.id}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} className="display">{c.name}</button>
        ))}
      </div>
      {channels.map((c, i) => (
        <div key={c.id} role="tabpanel" id={`p-${c.id}`} aria-labelledby={`t-${c.id}`} hidden={i !== on} className="hb-panel" style={{ ['--c' as any]: COLS[i % 3] }}>
          <div className={`hb-mock ${c.look}`}>
            <p className="mono hb-label">{label}</p>
            {c.fields.map(f => {
              const p = f.max ? Math.min(1, f.v.length / f.max) : 0;
              return (
                <div className="hb-f" key={f.l}>
                  <div className="mono hb-k"><span>{f.l}</span>{f.max && <span>{f.v.length} / {f.max}</span>}</div>
                  <p className="hb-v">{f.v}</p>
                  {f.max && <div className="hb-bar" aria-hidden="true"><motion.i key={`${on}`} initial={still || i !== on ? false : { scaleX: 0 }} animate={{ scaleX: p }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }} /></div>}
                </div>
              );
            })}
          </div>
          <div className="hb-say">
            <h3>What I wrote</h3><p>{c.did}</p>
            <h3>The question I ask</h3><p className="hb-q">{c.ask}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
