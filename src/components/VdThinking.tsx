import { useEffect, useRef, useState } from 'react';

export interface Note { t: string; x: string; mark?: number[]; lines?: number[][] }

/* A slightly loose ellipse that overshoots its start, like a pen would. */
function pen([cx, cy, rx, ry]: number[]) {
  const pts: string[] = [];
  const from = -2.2, turns = Math.PI * 2 + 0.55, n = 44;
  for (let i = 0; i <= n; i++) {
    const k = i / n, a = from + turns * k, r = 0.97 + 0.07 * k;
    pts.push(`${(cx + Math.cos(a) * rx * r).toFixed(1)} ${(cy + Math.sin(a) * ry * r + Math.sin(a * 2) * 3).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
}

const underline = (l: number[][]) => l.map(([a, b, y]) => `M${a} ${y + 2} Q${(a + b) / 2} ${y - 3} ${b} ${y}`).join(' ');

/* The poster stays put while the notes scroll. Whichever note is being read gets circled. */
export default function VdThinking({ notes, img, alt, w, h }: { notes: Note[]; img: string; alt: string; w: number; h: number }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * (window.innerWidth < 900 ? 0.72 : 0.5);
      let best = 0, d = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect(), m = Math.abs((r.top + r.bottom) / 2 - line);
        if (m < d) { d = m; best = i; }
      });
      setOn(best);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener('scroll', go, { passive: true });
    window.addEventListener('resize', go);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', go); window.removeEventListener('resize', go); };
  }, []);
  return (
    <div className="vd-think">
      <div className="vd-stage">
        <div className="vd-post">
          <img src={img} alt={alt} width={w} height={h} />
          <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
            {notes.map((n, i) => <path key={n.t} d={n.lines ? underline(n.lines) : pen(n.mark!)} pathLength={1} className={i === on ? 'on' : ''} />)}
          </svg>
        </div>
      </div>
      <ol className="vd-notes">
        {notes.map((n, i) => (
          <li key={n.t} ref={el => { refs.current[i] = el; }} className={i === on ? 'on' : ''}>
            <h3>{n.t}</h3>
            <p>{n.x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
