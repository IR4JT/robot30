import React, { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, CalendarDays, FileText, GraduationCap, MessageCircle, Sparkles, Star } from 'lucide-react';

const c = name => ({ fill: `var(--${name})` });

// Small flat illustrations in MSU colors, used on empty and celebration screens.
export function Illustration({ name, size = 120 }) {
  const art = {
    cap: <>
      <circle cx="60" cy="60" r="56" style={c('kelly-100')} />
      <path d="M36 58v17c0 11 48 11 48 0V58L60 69z" style={c('green-700')} />
      <path d="M60 32l42 18-42 18-42-18z" style={c('spartan')} />
      <path d="M96 52v22" stroke="var(--lime)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="96" cy="79" r="6" style={c('lime')} />
    </>,
    backpack: <>
      <circle cx="60" cy="60" r="56" style={c('excellence-100')} />
      <path d="M46 36c0-10 28-10 28 0" fill="none" stroke="var(--spartan)" strokeWidth="5" strokeLinecap="round" />
      <rect x="30" y="34" width="60" height="64" rx="18" style={c('excellence')} />
      <rect x="40" y="66" width="40" height="24" rx="9" style={c('spartan')} opacity=".22" />
      <path d="M78 42l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" style={c('lime')} />
    </>,
    calendar: <>
      <circle cx="60" cy="60" r="56" style={c('lime-100')} />
      <rect x="24" y="32" width="72" height="62" rx="14" style={c('white')} stroke="var(--spartan)" strokeWidth="3" />
      <path d="M24 46a14 14 0 0114-14h44a14 14 0 0114 14v6H24z" style={c('kelly')} />
      <rect x="40" y="25" width="6" height="14" rx="3" style={c('spartan')} />
      <rect x="74" y="25" width="6" height="14" rx="3" style={c('spartan')} />
      {[0, 1, 2, 3].map(i => [0, 1].map(j => <circle key={`${i}${j}`} cx={38 + i * 15} cy={66 + j * 14} r="4" style={c(i === 2 && j === 0 ? 'lime' : 'green-200')} />))}
    </>,
    search: <>
      <circle cx="60" cy="60" r="56" style={c('refresh-100')} />
      <path d="M70 70l20 20" stroke="var(--spartan)" strokeWidth="10" strokeLinecap="round" />
      <circle cx="52" cy="52" r="22" style={c('white')} stroke="var(--spartan)" strokeWidth="7" />
      <path d="M44 46a10 10 0 018-6" fill="none" stroke="var(--excellence)" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 28l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" style={c('lime')} />
    </>,
  }[name];
  return <svg className="illustration" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">{art}</svg>;
}

// A short burst of confetti in MSU colors. Removes itself after it falls.
export function Confetti() {
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), 4200); return () => clearTimeout(t); }, []);
  const pieces = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 2.2 + Math.random() * 1.6,
    color: ['spartan', 'kelly', 'lime', 'excellence', 'refresh'][i % 5],
    size: 7 + Math.random() * 7,
    round: i % 3 === 0,
  })), []);
  if (!on) return null;
  return <div className="confetti" aria-hidden="true">{pieces.map((p, i) => <span key={i} style={{ left: `${p.left}%`, width: p.size, height: p.round ? p.size : p.size * 0.5, borderRadius: p.round ? '50%' : 2, background: `var(--${p.color})`, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` }} />)}</div>;
}

// Gently floating icons behind the start screen text.
const floaters = [
  { Icon: BriefcaseBusiness, top: 14, left: 10, size: 54, delay: 0 },
  { Icon: GraduationCap, top: 20, left: 82, size: 64, delay: 1.2 },
  { Icon: CalendarDays, top: 70, left: 8, size: 50, delay: 2.1 },
  { Icon: FileText, top: 74, left: 86, size: 48, delay: 0.6 },
  { Icon: MessageCircle, top: 42, left: 4, size: 40, delay: 1.7 },
  { Icon: Star, top: 46, left: 92, size: 36, delay: 2.6 },
  { Icon: Sparkles, top: 84, left: 50, size: 38, delay: 1 },
];
export function FloatingIcons() {
  return <div className="floaters" aria-hidden="true">{floaters.map(({ Icon, top, left, size, delay }, i) => <span key={i} style={{ top: `${top}%`, left: `${left}%`, animationDelay: `${delay}s` }}><Icon size={size} strokeWidth={1.5} /></span>)}</div>;
}
