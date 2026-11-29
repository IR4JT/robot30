import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Bookmark, Building2, BriefcaseBusiness, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, DollarSign, Download, Expand, ExternalLink, FileText, GraduationCap, HeartPulse, House, Keyboard, Lightbulb, MapPin, MessageCircle, Mic, Minimize, Plus, Repeat, RotateCcw, Settings2, Sparkles, Users, X } from 'lucide-react';
import { alumni, ALUMNI_LINK, bankCategories, calendarLink, eventFilters, events, fields, jobLink, jobs, matchQuestions, questionBank, questions, resumeTips, topics, voicePrompts } from './data.js';
import QRCode from './QRCode.jsx';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import { Confetti, FloatingIcons, Illustration } from './Cute.jsx';
import './styles.css';

const screens = ['home', 'jobs', 'compare', 'help', 'mock', 'interview', 'resume', 'alumni', 'resources', 'calendar', 'campus', 'saved'];
const MOCK_SECONDS = 60;
const MOCK_LENGTH = 3;
const CAL_YEAR = 2026, CAL_MONTH = 11; // December 2026 (months are 0-based)
// Robot voice (text-to-speech). Off for the silent prototype; set to true when the robot has sound.
const SOUND_ON = false;
// After this many seconds with no taps, the robot asks "Still there?", then resets for the next person.
const IDLE_SECONDS = 60;
const IDLE_GRACE = 15;

// Discord-style availability, shown so people walking by know if the robot is free.
const STATUS = {
  available: { label: 'Available', note: 'Come say hi!' },
  busy: { label: 'Helping a student', note: 'Back soon' },
  idle: { label: 'Still there?', note: 'Resetting soon' },
  away: { label: 'Be right back', note: 'Charging up' },
};
function StatusPill({ status, large = false }) {
  return <span className={`status-pill status-${status} ${large ? 'large' : ''}`} role="status"><span className="status-dot" aria-hidden="true" /><span><strong>{STATUS[status].label}</strong>{large && <small>{STATUS[status].note}</small>}</span></span>;
}

function robotLine(screen, field) {
  return {
    home: 'Hi there! 👋 How can I help you today?',
    jobs: field ? 'Ooh, good pick! Here are a few options. ✨' : 'What kind of internship sounds fun to you?',
    compare: 'Here they are side by side. Which one feels right? 🤔',
    help: 'Let’s get your application looking great! 📝',
    mock: 'Let’s warm up! 💪 Pick a topic to start.',
    interview: 'Let’s practice! Pick a practice type.',
    resume: 'Let’s start your resume! Fill in a few details.',
    alumni: 'Answer three quick questions and I’ll find Spartans like you! 🎓',
    resources: 'Here’s where to get career help at MSU. 💚',
    calendar: 'Here’s what’s coming up this month! 📅',
    campus: 'Here’s what’s happening around campus! 🎉',
    saved: 'Here are the events you saved. ⭐',
  }[screen] || '';
}

function shuffle(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const initials = name => name.split(' ').map(p => p[0]).join('');
const fieldLabel = id => fields.find(f => f.id === id)?.label || '';
function FieldIcon({ id, size = 30 }) { const F = fields.find(f => f.id === id)?.Icon || BriefcaseBusiness; return <F size={size} strokeWidth={1.6} />; }

// Sound-wave bars that move while the robot is speaking (only shown when SOUND_ON).
function VoiceWave({ active }) {
  return <div className={`voice-wave ${active ? 'on' : ''}`} aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <span key={i} />)}</div>;
}

function RobotSays({ text, as: Tag = 'p' }) {
  const [typing, setTyping] = useState(true);
  useEffect(() => { setTyping(true); const t = setTimeout(() => setTyping(false), 650); return () => clearTimeout(t); }, [text]);
  return <div className="robot-says"><Tag className={`speech-bubble ${typing ? 'is-typing' : ''}`} aria-live="polite">{typing ? <span className="typing-dots" aria-label="Typing"><i /><i /><i /></span> : <span className="bubble-text">{text}</span>}</Tag></div>;
}

function PageTop({ title, line, onBack, backLabel = 'Back to home' }) {
  return <><button className="back-button" onClick={onBack}><ArrowLeft size={22} strokeWidth={2.2} />{backLabel}</button><h1 className="page-title">{title}</h1><RobotSays text={line} /></>;
}

function LaunchCard({ Icon, title, text, onClick }) {
  return <button className="launch-card" onClick={onClick}><span className="topic-icon"><Icon size={28} strokeWidth={1.7} /></span><span><strong>{title}</strong><small>{text}</small></span><ChevronRight size={22} /></button>;
}

function App() {
  const params = new URLSearchParams(location.search);
  const [screen, setScreen] = useState(screens.includes(params.get('screen')) ? params.get('screen') : 'welcome');
  const [field, setField] = useState(fields.some(f => f.id === params.get('field')) ? params.get('field') : null);
  const [compareIds, setCompareIds] = useState(() => (params.get('compare') || '').split(',').filter(id => jobs.some(j => j.id === id)).slice(0, 3));
  const [helpTab, setHelpTab] = useState(params.get('tab') === 'interview' ? 'interview' : 'resume');
  const [bankCat, setBankCat] = useState('about');
  const [flipped, setFlipped] = useState([]);
  const [job, setJob] = useState(null);
  const [event, setEvent] = useState(null);
  const [person, setPerson] = useState(null);
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('milo-saved-events') || '[]'); } catch { return []; } });
  const [eventFilter, setEventFilter] = useState('All events');
  const [calDay, setCalDay] = useState('2026-12-02');
  const [interviewMode, setInterviewMode] = useState('Getting started');
  const [interviewStep, setInterviewStep] = useState(-1);
  const [answer, setAnswer] = useState('');
  const [answered, setAnswered] = useState(false);
  const [resume, setResume] = useState({ name: '', email: '', role: '', experience: '', skills: '' });
  const [resumeReady, setResumeReady] = useState(false);
  const [mockCat, setMockCat] = useState(null);
  const [mockQs, setMockQs] = useState([]);
  const [mockStep, setMockStep] = useState(0);
  const [mockPhase, setMockPhase] = useState('answer');
  const [timeLeft, setTimeLeft] = useState(MOCK_SECONDS);
  const [alumniTab, setAlumniTab] = useState('match');
  const [matchStep, setMatchStep] = useState(0);
  const [matchAnswers, setMatchAnswers] = useState({});
  const [alumniFilter, setAlumniFilter] = useState('all');
  const [demoOpen, setDemoOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [idleLeft, setIdleLeft] = useState(null);
  const lastTap = useRef(Date.now());
  const [listening, setListening] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef();
  const [talking, setTalking] = useState(false);
  const talkTimer = useRef();
  const talkToken = useRef(0);
  const lastField = useRef(null);
  const dialogRef = useRef();
  const dialogTrigger = useRef();

  useEffect(() => { try { localStorage.setItem('milo-saved-events', JSON.stringify(saved)); } catch {} }, [saved]);
  useEffect(() => {
    const touch = () => { lastTap.current = Date.now(); setIdleLeft(null); };
    window.addEventListener('pointerdown', touch); window.addEventListener('keydown', touch);
    return () => { window.removeEventListener('pointerdown', touch); window.removeEventListener('keydown', touch); };
  }, []);
  useEffect(() => {
    const tick = setInterval(() => {
      const answering = screen === 'mock' && mockCat && mockPhase === 'answer';
      if (screen === 'welcome' || answering) { lastTap.current = Date.now(); setIdleLeft(null); return; }
      const quiet = (Date.now() - lastTap.current) / 1000;
      if (quiet >= IDLE_SECONDS + IDLE_GRACE) { setIdleLeft(null); go('welcome'); }
      else if (quiet >= IDLE_SECONDS) setIdleLeft(Math.ceil(IDLE_SECONDS + IDLE_GRACE - quiet));
    }, 1000);
    return () => clearInterval(tick);
  });
  useEffect(() => { const change = () => setFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange', change); return () => document.removeEventListener('fullscreenchange', change); }, []);
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') { setJob(null); setEvent(null); setPerson(null); setListening(false); setDemoOpen(false); } };
    document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close);
  }, []);
  useEffect(() => {
    if (!(job || event || person || listening || demoOpen)) return;
    dialogTrigger.current = document.activeElement;
    const frame = requestAnimationFrame(() => dialogRef.current?.querySelector('button, a[href]')?.focus());
    const trap = e => {
      if (e.key !== 'Tab') return;
      const nodes = dialogRef.current?.querySelectorAll('button:not(:disabled), a[href]');
      if (!nodes?.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('keydown', trap); dialogTrigger.current?.focus(); };
  }, [job, event, person, listening, demoOpen]);

  // Interview practice countdown. It pauses while the robot is talking.
  useEffect(() => {
    if (screen !== 'mock' || !mockCat || mockPhase !== 'answer' || talking) return;
    if (timeLeft <= 0) { finishAnswer(true); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [screen, mockCat, mockPhase, talking, timeLeft]);

  function notify(message) { setToast(message); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(''), 3500); }
  // Speaks a line out loud when SOUND_ON is true; does nothing otherwise.
  function speak(text) {
    if (!SOUND_ON || !text || !('speechSynthesis' in window)) return;
    const token = ++talkToken.current;
    const done = () => { if (talkToken.current === token) { clearTimeout(talkTimer.current); setTalking(false); } };
    setTalking(true);
    clearTimeout(talkTimer.current);
    talkTimer.current = setTimeout(done, 1500 + text.length * 75); // fallback if the browser never reports the end
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.rate = 0.95; u.onend = done; u.onerror = done;
    window.speechSynthesis.speak(u);
  }
  function stopTalking() { talkToken.current++; clearTimeout(talkTimer.current); setTalking(false); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }

  function go(to, { field: nextField = null, tab = 'resume' } = {}) {
    if (screen === 'jobs') lastField.current = field;
    stopTalking();
    setScreen(to); setField(nextField); setHelpTab(tab); setFlipped([]); setEventFilter('All events');
    setJob(null); setEvent(null); setPerson(null); setListening(false); setDemoOpen(false);
    if (to === 'welcome') { setCompareIds([]); setResume({ name: '', email: '', role: '', experience: '', skills: '' }); setResumeReady(false); setAnswer(''); setAnswered(false); setMockCat(null); }
    if (to === 'interview') { setInterviewStep(-1); setAnswered(false); setAnswer(''); }
    if (to === 'mock') { setMockCat(null); setMockPhase('answer'); }
    if (to === 'alumni') { setAlumniTab('match'); setMatchStep(0); setMatchAnswers({}); setAlumniFilter('all'); }
    window.scrollTo({ top: 0, behavior: 'instant' });
    speak(robotLine(to, nextField));
  }
  function chooseField(id) { setField(id); speak(robotLine('jobs', id)); }
  async function toggleFullscreen() { try { if (document.fullscreenElement) await document.exitFullscreen(); else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); else notify('Use your browser’s full-screen option to fill the tablet.'); } catch { notify('Use your browser’s full-screen option to fill the tablet.'); } }
  function toggleSave(id) { setSaved(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]); }
  function toggleCompare(id) {
    if (compareIds.includes(id)) setCompareIds(compareIds.filter(x => x !== id));
    else if (compareIds.length >= 3) notify('You can compare up to 3 internships.');
    else setCompareIds([...compareIds, id]);
  }
  function startInterview() { setInterviewStep(0); setAnswered(false); setAnswer(''); speak(questions[0].question); }
  function nextQuestion() { const next = interviewStep + 1; setInterviewStep(next); setAnswered(false); setAnswer(''); if (next < questions.length) speak(questions[next].question); }
  function updateResume(key, value) { setResume(old => ({ ...old, [key]: value })); setResumeReady(false); }
  function resumeText() { return `${resume.name || 'Your name'}\n${resume.email || 'Your email'}\n\nTARGET ROLE\n${resume.role || 'Target role'}\n\nEXPERIENCE & PROJECTS\n${resume.experience || 'Add work experience, projects, or volunteering.'}\n\nSKILLS\n${resume.skills || 'Add the skills you want to highlight.'}`; }
  function downloadResume() { const blob = new Blob([resumeText()], { type: 'text/plain' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `${resume.name.trim().replace(/\s+/g, '-').toLowerCase() || 'my'}-resume.txt`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); notify('Resume draft downloaded.'); }

  // Robot interviewer flow.
  function startMock(cat) {
    const qs = shuffle(questionBank.filter(q => q.cat === cat)).slice(0, MOCK_LENGTH);
    setMockCat(cat); setMockQs(qs); setMockStep(0); setMockPhase('answer'); setTimeLeft(MOCK_SECONDS);
    speak(`Great, let’s begin. ${qs[0].q}`);
  }
  function finishAnswer(timeUp = false) { setMockPhase('tip'); speak(`${timeUp ? 'Time’s up!' : 'Nice work!'} Here’s a tip. ${mockQs[mockStep].tip}`); }
  function nextMock() {
    const next = mockStep + 1;
    if (next < mockQs.length) { setMockStep(next); setMockPhase('answer'); setTimeLeft(MOCK_SECONDS); speak(mockQs[next].q); }
    else { setMockPhase('done'); speak('Great job! You finished the practice interview.'); }
  }

  // Alumni matching: simple rules that score shared field, interests, and starting point.
  function matchResults() {
    const stageReason = { internship: 'Also started with an internship', research: 'Also started with research', job: 'Went straight into a job', explore: 'Also took time to explore' };
    const enjoyLabel = matchQuestions[1].options.find(o => o.id === matchAnswers.enjoys)?.label.toLowerCase();
    return alumni.map(a => {
      const reasons = []; let score = 0;
      if (a.field === matchAnswers.field) { score += 3; reasons.push(`Works in ${fieldLabel(a.field).toLowerCase()}`); }
      if (a.enjoys.includes(matchAnswers.enjoys)) { score += 2; reasons.push(`Also enjoys ${enjoyLabel}`); }
      if (a.startedWith === matchAnswers.stage) { score += 1; reasons.push(stageReason[a.startedWith]); }
      return { ...a, score, reasons };
    }).filter(a => a.score > 0).sort((a, b) => b.score - a.score || b.year - a.year).slice(0, 3);
  }
  function answerMatch(key, value) {
    setMatchAnswers(old => ({ ...old, [key]: value }));
    const next = matchStep + 1; setMatchStep(next);
    if (next === matchQuestions.length) speak('I found some alumni with paths like yours!');
  }

  const isWelcome = screen === 'welcome';
  const mockLive = screen === 'mock' && mockCat;
  const status = away ? 'away' : screen === 'welcome' ? 'available' : idleLeft !== null ? 'idle' : 'busy';
  const currentField = fields.find(f => f.id === field);
  const eventKind = screen === 'resources' ? 'career' : screen;
  const visibleEvents = events.filter(item => (screen === 'saved' ? saved.includes(item.id) : item.kind === eventKind) && (eventFilter === 'All events' || item.type === eventFilter || item.kind === eventFilter.toLowerCase()));
  const interviewQuestion = step => interviewMode === 'My next internship' && step === questions.length - 1 ? 'What do you hope to learn in your next internship?' : questions[step].question;
  const compareJobs = compareIds.map(id => jobs.find(j => j.id === id));

  function eventCard(item) {
    const isSaved = saved.includes(item.id);
    return <article key={item.id} className="event-card"><div className={`event-date ${item.color}`}><span>{item.month}</span><strong>{item.day}</strong></div><div className="event-info"><span className="event-kind">{item.label}</span><h3>{item.title}</h3><p>{item.subtitle}</p><div className="event-meta"><span><MapPin size={14} />{item.location}</span><span><Clock3 size={14} />{item.time}</span></div></div><div className="event-actions"><button className={`icon-button save-button ${isSaved ? 'is-saved' : ''}`} onClick={() => toggleSave(item.id)} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${item.title}`}><Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} /></button><button className="text-button" onClick={() => setEvent(item)}>Details <Plus size={16} /></button></div></article>;
  }

  function eventSection(title) {
    return <>
      <div className="events-toolbar">{title && <h2 className="section-title">{title}</h2>}<div className="filter-tabs">{eventFilters[screen].map(filter => <button key={filter} className={eventFilter === filter ? 'active' : ''} onClick={() => setEventFilter(filter)}>{filter}</button>)}</div><span className="sample-label"><MapPin size={15} /> Real MSU locations · Sample events</span></div>
      <div className="events-list">{visibleEvents.map(eventCard)}{visibleEvents.length === 0 && (screen === 'saved' && saved.length === 0
        ? <div className="empty-state"><Illustration name="backpack" /><h2>Nothing saved yet</h2><p>Tap the bookmark on any event and it’ll show up here.</p><button className="primary-button" onClick={() => go('campus')}>Explore campus events</button></div>
        : <div className="empty-state"><Illustration name="calendar" /><h2>Hmm, nothing here yet</h2><p>Try another category!</p><button className="primary-button" onClick={() => setEventFilter('All events')}>Show all events</button></div>)}</div>
    </>;
  }

  function alumniCard(a) {
    return <button key={a.id} className="alumni-card" onClick={() => setPerson(a)}>
      <span className="avatar">{initials(a.name)}</span>
      <span className="alumni-copy"><strong>{a.name}</strong><small>Class of {a.year} · {a.major}</small><span className="alumni-role">{a.role}</span><span className="alumni-org">{a.org}</span>
        {a.reasons && <span className="match-reasons">{a.reasons.map(r => <span key={r}><Check size={13} />{r}</span>)}</span>}</span>
      <ChevronRight size={20} />
    </button>;
  }

  function calendarGrid() {
    const first = new Date(CAL_YEAR, CAL_MONTH, 1);
    const daysInMonth = new Date(CAL_YEAR, CAL_MONTH + 1, 0).getDate();
    const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
    const career = events.filter(e => e.kind === 'career');
    return <div className="calendar" role="grid" aria-label={first.toLocaleString('en-US', { month: 'long', year: 'numeric' })}>
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d} className="cal-head">{d}</span>)}
      {cells.map((day, i) => {
        if (!day) return <span key={`blank-${i}`} className="cal-cell blank" />;
        const iso = `${CAL_YEAR}-${String(CAL_MONTH + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEvents = career.filter(e => e.date === iso);
        return dayEvents.length
          ? <button key={iso} className={`cal-cell has-events ${calDay === iso ? 'selected' : ''}`} aria-pressed={calDay === iso} onClick={() => setCalDay(iso)}><span className="cal-num">{day}</span>{dayEvents.map(e => <span key={e.id} className={`cal-chip ${e.color}`}>{e.title}</span>)}</button>
          : <span key={iso} className="cal-cell"><span className="cal-num">{day}</span></span>;
      })}
    </div>;
  }

  const mockQ = mockQs[mockStep];
  const mockCatLabel = bankCategories.find(c => c.id === mockCat)?.label;

  return <div className={`app screen-${screen} ${mockLive ? 'screen-mock-live' : ''}`}>
    <header className="site-header">
      <button className="brand" aria-label="Back to start screen" onClick={() => go('welcome')}><span className="university-name">MICHIGAN STATE<span>UNIVERSITY</span></span></button>
      {!isWelcome && <StatusPill status={status} />}
      <div className="header-actions">{!isWelcome && screen !== 'home' && !mockLive && <button className="home-button" onClick={() => go('home')}><House size={20} /><span>Home</span></button>}{!isWelcome && !mockLive && <button className="saved-button" onClick={() => go('saved')}><Bookmark size={18} /><span>My plans</span>{saved.length > 0 && <b>{saved.length}</b>}</button>}<button className="icon-button fullscreen-button" aria-label={fullscreen ? 'Exit full screen' : 'Enter full screen'} title={fullscreen ? 'Exit full screen' : 'Enter full screen'} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={21} /> : <Expand size={21} />}</button></div>
    </header>

    {isWelcome && <main className="welcome-main">
      <FloatingIcons />
      {away
        ? <div className="face-screen away-screen"><StatusPill status="away" large /><span className="welcome-title">Be right back! 🔋</span><span className="welcome-sub">I’m recharging. Career Services in the Student Services Building, Room 113 can help in the meantime.</span></div>
        : <button className="face-screen" onClick={() => go('home')}><StatusPill status="available" large /><span className="welcome-eyebrow">MSU CAREER ASSISTANT</span><span className="welcome-title">Hi there! 👋<br />Need help with internships or interviews?</span><span className="welcome-cta">Tap anywhere to start</span></button>}
    </main>}

    {screen === 'home' && <main className="home-main page-enter">
      <section className="home-intro"><RobotSays as="h1" text={robotLine('home')} /></section>
      <section className="topic-grid three" aria-label="Help options">{topics.map(({ id, title, description, Icon, tone }) => <button key={id} className={`topic-card tone-${tone}`} onClick={() => go(id)}><span className="topic-icon"><Icon size={30} strokeWidth={2} /></span><span className="topic-copy"><h2>{title}</h2><p>{description}</p></span></button>)}</section>
      <button className="primary-button talk-button" onClick={() => setListening(true)}><Mic size={21} />Tap to talk</button>
    </main>}

    {screen === 'jobs' && <main className={`detail-main page-enter ${compareIds.length ? 'has-compare-bar' : ''}`}>
      <PageTop title="Find internships" line={robotLine('jobs', field)} onBack={() => go('home')} />
      <div className="field-chips" role="group" aria-label="Choose a field">{fields.map(({ id, label, Icon }) => <button key={id} className={field === id ? 'active' : ''} aria-pressed={field === id} onClick={() => chooseField(id)}><Icon size={20} />{label}</button>)}</div>
      {currentField ? <>
        <div className="events-toolbar"><h2 className="section-title">{currentField.label} internship recommendations</h2><span className="sample-label">Tap “Compare” on 2 or 3 internships to see them side by side · Sample listings</span></div>
        <div className="events-list">{jobs.filter(j => j.field === field).map(j => { const on = compareIds.includes(j.id); return <article key={j.id} className={`event-card ${on ? 'is-comparing' : ''}`}>
          <div className="event-date job-icon"><FieldIcon id={j.field} /></div>
          <div className="event-info"><span className="event-kind">{j.pay}</span><h3>{j.title}</h3><p>{j.org}</p><div className="event-meta"><span><MapPin size={14} />{j.location}</span><span><Clock3 size={14} />{j.schedule}</span></div></div>
          <div className="event-actions"><button className={`compare-toggle ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggleCompare(j.id)}><span className="check-box">{on && <Check size={14} />}</span>Compare</button><button className="text-button" onClick={() => setJob(j)}>Details <Plus size={16} /></button></div>
        </article>; })}</div>
        <p className="small-note list-note">To apply, search for roles like these on Handshake or visit Career Services.</p>
      </> : <div className="pick-hint"><Illustration name="search" size={104} /><p>Tap a field above to see internships!</p></div>}
      {compareIds.length > 0 && <div className="compare-bar" role="region" aria-label="Compare internships"><span><strong>{compareIds.length}</strong> of 3 selected</span><button className="secondary-button" onClick={() => setCompareIds([])}>Clear</button><button className="primary-button" disabled={compareIds.length < 2} onClick={() => go('compare')}>{compareIds.length < 2 ? 'Pick one more' : `Compare ${compareIds.length}`}</button></div>}
    </main>}

    {screen === 'compare' && <main className="detail-main page-enter">
      <PageTop title="Compare internships" line={compareJobs.length >= 2 ? robotLine('compare') : 'Pick at least two internships to compare.'} onBack={() => go('jobs', { field: lastField.current })} backLabel="Back to internships" />
      {compareJobs.length >= 2 ? <div className="compare-wrap"><table className="compare-table">
        <thead><tr><th scope="col"><span className="visually-hidden">Detail</span></th>{compareJobs.map(j => <th key={j.id} scope="col"><span className="event-date job-icon small"><FieldIcon id={j.field} size={22} /></span><strong>{j.title}</strong><span>{j.org}</span><button className="text-button remove-compare" onClick={() => setCompareIds(compareIds.filter(x => x !== j.id))}><X size={14} />Remove</button></th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Field</th>{compareJobs.map(j => <td key={j.id}>{fieldLabel(j.field)}</td>)}</tr>
          <tr><th scope="row">Location</th>{compareJobs.map(j => <td key={j.id}>{j.location}</td>)}</tr>
          <tr><th scope="row">Schedule</th>{compareJobs.map(j => <td key={j.id}>{j.schedule}</td>)}</tr>
          <tr><th scope="row">Pay</th>{compareJobs.map(j => <td key={j.id}><span className={`pay-tag ${j.pay === 'Paid' ? 'paid' : ''}`}>{j.pay}</span></td>)}</tr>
          <tr><th scope="row">What you’d do</th>{compareJobs.map(j => <td key={j.id}><ul>{j.tasks.map(t => <li key={t}>{t}</li>)}</ul></td>)}</tr>
          <tr><th scope="row">Helpful skills</th>{compareJobs.map(j => <td key={j.id}><div className="skill-chips">{j.skills.map(s => <span key={s}>{s}</span>)}</div></td>)}</tr>
        </tbody>
      </table></div> : <div className="empty-state"><Illustration name="search" /><h2>Pick one more!</h2><p>Go back and tap “Compare” on at least two internships.</p><button className="primary-button" onClick={() => go('jobs', { field: lastField.current })}>Back to internships</button></div>}
      <p className="small-note list-note">Sample listings. To apply, search for roles like these on Handshake.</p>
    </main>}

    {screen === 'help' && <main className="detail-main page-enter">
      <PageTop title="Application help" line={robotLine('help')} onBack={() => go('home')} />
      <div className="filter-tabs help-tabs" role="tablist">{[['resume', 'Resume'], ['interview', 'Interview']].map(([id, label]) => <button key={id} role="tab" aria-selected={helpTab === id} className={helpTab === id ? 'active' : ''} onClick={() => { setHelpTab(id); setFlipped([]); }}>{label}</button>)}</div>
      {helpTab === 'resume' ? <>
        <LaunchCard Icon={FileText} title="Build a resume draft" text="Add your details and download a simple first draft." onClick={() => go('resume')} />
        <div className="tips-grid">{resumeTips.map((tip, i) => <article key={tip.title} className="tip-card"><span className="tip-number">{i + 1}</span><h3>{tip.title}</h3><p>{tip.text}</p>{tip.before && <div className="before-after"><div><small>Before</small>{tip.before}</div><div className="after"><small>After</small>{tip.after}</div></div>}</article>)}</div>
      </> : <>
        <div className="launch-row">
          <LaunchCard Icon={MessageCircle} title="Practice with the robot" text="Answer questions out loud with a 60-second timer." onClick={() => go('mock')} />
          <LaunchCard Icon={Keyboard} title="Type your answers" text={`Answer ${questions.length} questions and get feedback.`} onClick={() => go('interview')} />
        </div>
        <h2 className="section-title bank-title">Question bank</h2>
        <div className="field-chips" role="group" aria-label="Question category">{bankCategories.map(c => <button key={c.id} className={bankCat === c.id ? 'active' : ''} aria-pressed={bankCat === c.id} onClick={() => { setBankCat(c.id); setFlipped([]); }}>{c.label}</button>)}</div>
        <div className="tips-grid">{questionBank.filter(q => q.cat === bankCat).map(q => { const open = flipped.includes(q.q); const cat = bankCategories.find(c => c.id === q.cat); return <button key={q.q} className={`bank-card ${open ? 'open' : ''}`} aria-expanded={open} onClick={() => setFlipped(open ? flipped.filter(x => x !== q.q) : [...flipped, q.q])}>
          <h3>{q.q}</h3>
          {open ? <><p className="question-tip"><Lightbulb size={16} />{q.tip}</p><span className="bank-sample"><small>{cat.sampleLabel || 'Sample answer'}</small>{q.sample}</span></> : <span className="bank-hint">Tap to see a tip and {cat.sampleLabel ? 'why it works' : 'a sample answer'} <ChevronDown size={16} /></span>}
        </button>; })}</div>
      </>}
    </main>}

    {screen === 'mock' && !mockCat && <main className="detail-main page-enter">
      <PageTop title="Practice with the robot" line={robotLine('mock')} onBack={() => go('home')} />
      <section className="setup-card mock-setup"><h2>Pick a topic</h2><p className="small-note">You’ll get {MOCK_LENGTH} questions. Answer each one out loud, like a real interview, within {MOCK_SECONDS} seconds.</p>
        <div className="mock-topics">{bankCategories.filter(c => !c.noMock).map(c => <button key={c.id} className="interview-option" onClick={() => startMock(c.id)}><span>{['healthcare', 'business', 'tech'].includes(c.id) ? <FieldIcon id={c.id} size={22} /> : c.id === 'about' ? <Users size={22} /> : <MessageCircle size={22} />}</span><strong>{c.label}</strong><ChevronRight size={18} className="push-right" /></button>)}</div>
      </section>
    </main>}

    {mockLive && <main className={`mock-main phase-${mockPhase}`}>
      <div className="mock-top"><span>{mockPhase === 'done' ? `${mockCatLabel} · Complete` : `${mockCatLabel} · Question ${mockStep + 1} of ${mockQs.length}`}</span><button className="mock-exit" onClick={() => go('home')}><X size={16} />End practice</button></div>
      {SOUND_ON && <div className="mock-speaking"><VoiceWave active={talking} /><span>{talking ? 'Speaking…' : mockPhase === 'answer' ? 'Your turn to answer' : ''}</span></div>}
      {mockPhase === 'answer' && <>
        <p className="mock-caption" aria-live="polite">{mockQ.q}</p>
        <div className="mock-timer"><div className="mock-timer-track"><span style={{ width: `${(timeLeft / MOCK_SECONDS) * 100}%` }} /></div><span>{talking ? 'Listen to the question…' : <>Answer out loud · {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</>}</span></div>
        <div className="mock-buttons">{SOUND_ON ? <button className="mock-secondary" onClick={() => speak(mockQ.q)}><Repeat size={18} />Repeat question</button> : <button className="mock-secondary" onClick={() => setTimeLeft(MOCK_SECONDS)}><RotateCcw size={18} />Restart timer</button>}<button className="mock-primary" onClick={() => finishAnswer()}><Check size={18} />I’m done</button></div>
      </>}
      {mockPhase === 'tip' && <section className="mock-card"><span className="eyebrow">TIP</span><p className="mock-tip">{mockQ.tip}</p><details><summary>See a sample answer</summary><p>{mockQ.sample}</p></details><button className="primary-button" onClick={nextMock}>{mockStep === mockQs.length - 1 ? 'Finish practice' : 'Next question'} <ChevronRight size={18} /></button></section>}
      {mockPhase === 'done' && <section className="mock-card done"><Confetti /><Illustration name="cap" size={104} /><h2>Great job! 🎉</h2><p>You answered {mockQs.length} interview questions out loud. For real feedback, book a mock interview with Career Services.</p><div className="button-row"><button className="secondary-button" onClick={() => startMock(mockCat)}><RotateCcw size={16} />Practice again</button><button className="secondary-button" onClick={() => go('mock')}>New topic</button><button className="primary-button" onClick={() => go('home')}>Back to home</button></div></section>}
    </main>}

    {screen === 'interview' && <main className="detail-main page-enter">
      <PageTop title="Interview practice" line={interviewStep >= 0 && interviewStep < questions.length ? interviewQuestion(interviewStep) : interviewStep >= questions.length ? 'Great job! You finished your practice.' : robotLine('interview')} onBack={() => go('help', { tab: 'interview' })} backLabel="Back to application help" />
      {interviewStep === -1 ? <div className="interview-start"><section className="setup-card"><h2>Choose a practice type</h2><div className="interview-options">{['Getting started', 'Behavioral questions', 'My next internship'].map((mode, i) => <button key={mode} className={`interview-option ${interviewMode === mode ? 'selected' : ''}`} onClick={() => setInterviewMode(mode)}><span>{i === 0 ? <MessageCircle size={22} /> : i === 1 ? <Users size={22} /> : <BriefcaseBusiness size={22} />}</span><strong>{mode}</strong><span className="selection-circle">{interviewMode === mode && <Check size={13} />}</span></button>)}</div><button className="primary-button" onClick={startInterview}>Start practice</button><p className="small-note">{questions.length} questions per session</p></section></div>
      : interviewStep < questions.length ? <section className="practice-card"><div className="practice-progress"><span>{interviewMode}</span><span>Question {interviewStep + 1} of {questions.length}</span></div><div className="progress-track"><span style={{ width: `${((interviewStep + 1) / questions.length) * 100}%` }} /></div><h2>{interviewQuestion(interviewStep)}</h2><p className="question-tip">{questions[interviewStep].tip}</p>
        {!answered ? <><label className="input-label" htmlFor="answer">Your answer</label><textarea id="answer" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer here." rows={4} /><div className="practice-buttons"><button className="secondary-button" onClick={() => { setAnswer(questions[interviewStep].sample); notify('Sample answer added. You can edit it or get feedback.'); }}>Use a sample answer</button><button className="primary-button" disabled={!answer.trim()} onClick={() => setAnswered(true)}>Review answer</button></div></>
        : <><blockquote className="answer-quote">{answer}</blockquote><div className="feedback"><div><strong>{answer === questions[interviewStep].sample ? 'Sample answer notes' : 'Review checklist'}</strong><p>{answer === questions[interviewStep].sample ? questions[interviewStep].feedback : 'Check that your answer includes a specific example, what you did, and the result. Aim for 60–90 seconds when speaking.'}</p><small>Practice notes · General guidance</small></div></div><div className="practice-buttons"><button className="secondary-button" onClick={() => setAnswered(false)}>Edit answer</button><button className="primary-button" onClick={nextQuestion}>{interviewStep === questions.length - 1 ? 'Finish practice' : 'Next question'}</button></div></>}</section>
      : <section className="complete-card"><Confetti /><Illustration name="cap" size={104} /><h2>Practice complete! 🎉</h2><p>You completed {questions.length} questions. You can practice again or return to the home screen.</p><div className="button-row"><button className="secondary-button" onClick={startInterview}>Practice again <RotateCcw size={16} /></button><button className="primary-button" onClick={() => go('home')}>Back to home</button></div></section>}
    </main>}

    {screen === 'resume' && <main className="detail-main page-enter">
      <PageTop title="Resume builder" line={robotLine('resume')} onBack={() => go('help')} backLabel="Back to application help" />
      <div className="resume-layout"><form className="resume-form" onSubmit={e => { e.preventDefault(); setResumeReady(true); notify('Draft ready to download.'); }}><div className="form-heading"><h2>Your details</h2></div><div className="form-row"><label>Your name<input required value={resume.name} onChange={e => updateResume('name', e.target.value)} placeholder="e.g. Alex Morgan" autoComplete="name" /></label><label>Email address<input type="email" required value={resume.email} onChange={e => updateResume('email', e.target.value)} placeholder="you@university.edu" autoComplete="email" /></label></div><label>Target role<input required value={resume.role} onChange={e => updateResume('role', e.target.value)} placeholder="e.g. Marketing internship" /></label><label>Experience, projects, or volunteering<textarea required rows={4} value={resume.experience} onChange={e => updateResume('experience', e.target.value)} placeholder="List your work, class projects, or volunteer experience." /></label><label>Skills<input required value={resume.skills} onChange={e => updateResume('skills', e.target.value)} placeholder="e.g. Research, teamwork, Excel, design" /></label><button className="primary-button" type="submit">Create draft</button><p className="small-note">Your details stay in this tab.</p></form>
        <aside className="resume-preview"><div className="preview-label"><span>{resumeReady ? 'Draft ready' : 'Preview'}</span><FileText size={16} /></div><div className="resume-paper"><h2>{resume.name || 'Your name'}</h2><p className="resume-email">{resume.email || 'you@university.edu'}</p><div className="paper-rule" /><h3>{resume.role || 'Target role'}</h3><h4>EXPERIENCE & PROJECTS</h4><p className={!resume.experience ? 'placeholder-copy' : ''}>{resume.experience || 'Your work, projects, and volunteer experience.'}</p><h4>SKILLS</h4><p className={!resume.skills ? 'placeholder-copy' : ''}>{resume.skills || 'Your skills.'}</p></div><button className="secondary-button download-button" disabled={!resumeReady} onClick={downloadResume}><Download size={17} /> Download draft (.txt)</button></aside></div>
    </main>}

    {screen === 'alumni' && <main className="detail-main page-enter">
      <PageTop title="Alumni finder" line={alumniTab === 'browse' ? 'Tap a field to meet Spartans working in it. 👋' : matchStep === matchQuestions.length ? 'I found Spartans with paths like yours! 🎉' : robotLine('alumni')} onBack={() => go('home')} />
      <div className="filter-tabs help-tabs" role="tablist">{[['match', 'Match me'], ['browse', 'Browse all']].map(([id, label]) => <button key={id} role="tab" aria-selected={alumniTab === id} className={alumniTab === id ? 'active' : ''} onClick={() => setAlumniTab(id)}>{id === 'match' && <Sparkles size={16} />}{label}</button>)}</div>
      {alumniTab === 'match' ? (matchStep < matchQuestions.length
        ? <section className="setup-card match-card"><div className="practice-progress"><span>Question {matchStep + 1} of {matchQuestions.length}</span>{matchStep > 0 && <button className="text-button" onClick={() => setMatchStep(matchStep - 1)}><ChevronLeft size={16} />Previous</button>}</div><div className="progress-track"><span style={{ width: `${((matchStep + 1) / matchQuestions.length) * 100}%` }} /></div><h2>{matchQuestions[matchStep].prompt}</h2>
            <div className="match-options">{matchQuestions[matchStep].options.map(o => <button key={o.id} className={`interview-option ${matchAnswers[matchQuestions[matchStep].key] === o.id ? 'selected' : ''}`} onClick={() => answerMatch(matchQuestions[matchStep].key, o.id)}><strong>{o.label}</strong><ChevronRight size={18} className="push-right" /></button>)}</div></section>
        : <><div className="alumni-grid">{matchResults().map(alumniCard)}</div><div className="button-row match-again"><button className="secondary-button" onClick={() => { setMatchStep(0); setMatchAnswers({}); }}><RotateCcw size={16} />Start over</button><button className="secondary-button" onClick={() => setAlumniTab('browse')}>Browse all alumni</button></div></>)
      : <><div className="field-chips" role="group" aria-label="Filter by field">{[{ id: 'all', label: 'All fields' }, ...fields].map(f => <button key={f.id} className={alumniFilter === f.id ? 'active' : ''} aria-pressed={alumniFilter === f.id} onClick={() => setAlumniFilter(f.id)}>{f.label}</button>)}</div>
        <div className="alumni-grid">{alumni.filter(a => alumniFilter === 'all' || a.field === alumniFilter).map(alumniCard)}</div></>}
      <p className="small-note list-note">Sample profiles for this prototype. These are not real alumni.</p>
    </main>}

    {screen === 'resources' && <main className="detail-main page-enter">
      <PageTop title="Career resources" line={robotLine('resources')} onBack={() => go('home')} />
      <LaunchCard Icon={CalendarDays} title="Career events calendar" text="See this month’s events and add them to your phone." onClick={() => go('calendar')} />
      <div className="tips-grid">
        <article className="tip-card"><span className="tip-number"><Building2 size={18} /></span><h3>Career Services Network</h3><p>Free resume reviews, mock interviews, and career advising for MSU students.</p><p className="resource-place"><MapPin size={15} />Student Services Building, Room 113 · 556 E. Circle Drive</p><a className="location-link" href="https://careernetwork.msu.edu/our-services/" target="_blank" rel="noopener noreferrer">careernetwork.msu.edu <ExternalLink size={14} /></a></article>
        <article className="tip-card"><span className="tip-number"><BriefcaseBusiness size={18} /></span><h3>Handshake</h3><p>MSU’s job and internship board. Sign in with your MSU account to search postings and apply.</p><a className="location-link" href="https://msu.joinhandshake.com" target="_blank" rel="noopener noreferrer">msu.joinhandshake.com <ExternalLink size={14} /></a></article>
      </div>
      {eventSection('Career events')}
    </main>}

    {screen === 'calendar' && <main className="detail-main page-enter">
      <PageTop title="Career events calendar" line={robotLine('calendar')} onBack={() => go('resources')} backLabel="Back to career resources" />
      <div className="events-toolbar"><h2 className="section-title">{new Date(CAL_YEAR, CAL_MONTH, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' })}</h2><span className="sample-label">Tap a highlighted day · Sample dates at real MSU locations</span></div>
      {calendarGrid()}
      <h2 className="section-title cal-day-title">{new Date(`${calDay}T12:00`).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
      <div className="events-list">{events.filter(e => e.kind === 'career' && e.date === calDay).map(eventCard)}</div>
      <p className="small-note list-note">Open an event’s details and scan the QR code to add it to your phone’s calendar.</p>
    </main>}

    {screen === 'campus' && <main className="detail-main page-enter">
      <PageTop title="Campus events" line={robotLine('campus')} onBack={() => go('home')} />
      {eventSection()}
    </main>}

    {screen === 'saved' && <main className="detail-main page-enter">
      <PageTop title="My plans" line={saved.length ? robotLine('saved') : 'Nothing saved yet. Tap the bookmark on any event! ⭐'} onBack={() => go('home')} />
      {eventSection()}
    </main>}

    {!mockLive && <footer className="site-footer"><button className={`demo-button ${demoOpen ? 'active' : ''}`} onClick={() => { setListening(false); setJob(null); setEvent(null); setPerson(null); setDemoOpen(!demoOpen); }}><Settings2 size={16} /> Test controls</button></footer>}

    {listening && <div className="modal-backdrop" onClick={() => setListening(false)}><section className="voice-dialog" role="dialog" aria-modal="true" aria-labelledby="voice-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close" onClick={() => setListening(false)}><X size={21} /></button><h2 id="voice-title">What would you like to ask?</h2><p>Select a phrase to continue.</p><div className="voice-prompts">{voicePrompts.map(p => <button key={p.text} onClick={() => go(p.to, p)}><MessageCircle size={16} />{p.text}<Plus size={15} /></button>)}</div><span className="small-note">Prototype mode · Tap a prompt to simulate speaking</span></section></div>}

    {job && <div className="modal-backdrop" onClick={() => setJob(null)}><section className="event-dialog" role="dialog" aria-modal="true" aria-labelledby="job-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close internship details" onClick={() => setJob(null)}><X size={21} /></button><div className="event-date job-icon"><FieldIcon id={job.field} /></div><span className="eyebrow">{fieldLabel(job.field).toUpperCase()} INTERNSHIP</span><h2 id="job-title">{job.title}</h2><p className="event-dialog-subtitle">{job.org}</p><div className="event-dialog-meta"><span><MapPin size={18} />{job.location}</span><span><Clock3 size={18} />{job.schedule}</span><span><DollarSign size={18} />{job.pay}</span></div><p>{job.summary}</p><h3 className="dialog-subhead">What you’d do</h3><ul className="dialog-list">{job.tasks.map(t => <li key={t}><Check size={15} />{t}</li>)}</ul><h3 className="dialog-subhead">Helpful skills</h3><div className="skill-chips">{job.skills.map(s => <span key={s}>{s}</span>)}</div><button className={`secondary-button dialog-compare ${compareIds.includes(job.id) ? 'on' : ''}`} onClick={() => toggleCompare(job.id)}>{compareIds.includes(job.id) ? <><Check size={17} />Added to compare</> : <><Plus size={17} />Add to compare</>}</button><div className="qr-block"><QRCode value={jobLink(job)} label={`QR code to find the ${job.title} posting`} /><div><strong>Find this posting on your phone</strong><p>{job.postingUrl ? 'Scan to open the job posting and apply.' : 'Scan to search for this role on Handshake. Sign in with your MSU account to apply.'}</p></div></div><div className="apply-note"><strong>Need help applying?</strong><p>Career Services in the Student Services Building, Room 113 can review your resume and application.</p></div><span className="small-note">Sample listing for this prototype.</span></section></div>}

    {event && <div className="modal-backdrop" onClick={() => setEvent(null)}><section className="event-dialog" role="dialog" aria-modal="true" aria-labelledby="event-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close event details" onClick={() => setEvent(null)}><X size={21} /></button><div className={`event-date ${event.color}`}><span>{event.month}</span><strong>{event.day}</strong></div><span className="eyebrow">{event.label.toUpperCase()}</span><h2 id="event-title">{event.title}</h2><p className="event-dialog-subtitle">{event.subtitle}</p><div className="event-dialog-meta"><span><MapPin size={18} />{event.location}</span><span className="event-address">{event.address}, East Lansing</span><span><Clock3 size={18} />{event.time}</span><a className="location-link" href={event.locationUrl} target="_blank" rel="noopener noreferrer">Location information</a></div><p>{event.description}</p>
      <div className="qr-block"><QRCode value={calendarLink(event)} label={`QR code to add ${event.title} to your calendar`} /><div><strong>Add it to your phone</strong><p>Scan with your phone’s camera to add this event to your calendar.</p></div></div>
      <button className="primary-button" onClick={() => toggleSave(event.id)}>{saved.includes(event.id) ? <Check size={18} /> : <Bookmark size={18} />}{saved.includes(event.id) ? 'Saved to my plans' : 'Save to my plans'}</button><span className="small-note">Example event at a real MSU location. Dates and times are for testing. Saving does not register you.</span></section></div>}

    {person && <div className="modal-backdrop" onClick={() => setPerson(null)}><section className="event-dialog" role="dialog" aria-modal="true" aria-labelledby="person-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close alumni profile" onClick={() => setPerson(null)}><X size={21} /></button><span className="avatar large">{initials(person.name)}</span><span className="eyebrow">CLASS OF {person.year} · {person.major.toUpperCase()}</span><h2 id="person-title">{person.name}</h2><p className="event-dialog-subtitle">{person.role} · {person.org}</p><div className="event-dialog-meta"><span><MapPin size={18} />{person.location}</span><span><FieldIcon id={person.field} size={18} />{fieldLabel(person.field)}</span></div>
      <h3 className="dialog-subhead">Career path</h3><ol className="career-path">{person.path.map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol>
      <h3 className="dialog-subhead">Advice for students</h3><blockquote className="answer-quote">“{person.advice}”</blockquote>
      <div className="qr-block"><QRCode value={ALUMNI_LINK} label="QR code to find MSU alumni on LinkedIn" /><div><strong>Find real MSU alumni</strong><p>Scan to search MSU alumni on LinkedIn by field, company, or major.</p></div></div>
      <span className="small-note">Sample profile for this prototype. Not a real person.</span></section></div>}

    {demoOpen && <div className="modal-backdrop demo-backdrop" onClick={() => setDemoOpen(false)}><section className="demo-panel" role="dialog" aria-modal="true" aria-labelledby="demo-title" ref={dialogRef} onClick={e => e.stopPropagation()}><div className="demo-heading"><h2 id="demo-title">Test controls</h2><button className="icon-button" aria-label="Close test controls" onClick={() => setDemoOpen(false)}><X size={20} /></button></div><p>Simulate a visitor or a spoken request.</p><button className="demo-action" onClick={() => go('welcome')}><Users size={19} /><span>Someone walks up<small>Show the start screen</small></span><ChevronRight size={16} /></button><button className="demo-action" onClick={() => go('home')}><MessageCircle size={19} /><span>“Hello”<small>Start the conversation</small></span><ChevronRight size={16} /></button><div className="demo-shortcuts"><button onClick={() => go('jobs', { field: 'healthcare' })}><HeartPulse size={17} />Healthcare jobs</button><button onClick={() => go('mock')}><Mic size={17} />Interview practice</button><button onClick={() => go('help', { tab: 'interview' })}><Lightbulb size={17} />Question bank</button><button onClick={() => go('resume')}><FileText size={17} />Resume</button><button onClick={() => go('alumni')}><GraduationCap size={17} />Alumni</button><button onClick={() => go('calendar')}><CalendarDays size={17} />Calendar</button></div><div className="demo-settings"><button onClick={() => { setAway(!away); go('welcome'); }}><span className={`status-dot status-${away ? 'available' : 'away'}`} aria-hidden="true" />{away ? 'Set status to Available' : 'Set status to Be right back'}</button><button onClick={() => { go('welcome'); setInterviewStep(-1); notify('Demo restarted.'); }}><RotateCcw size={17} />Restart demo</button></div><span className="small-note">No microphone needed. All conversations are simulated. Robot voice is off (SOUND_ON in src/main.jsx).</span></section></div>}
    {idleLeft !== null && <div className="modal-backdrop idle-backdrop"><section className="voice-dialog idle-dialog" role="alertdialog" aria-modal="true" aria-labelledby="idle-title"><h2 id="idle-title">Still there? 👀</h2><p>I’ll reset for the next person in <strong>{idleLeft}</strong> seconds.</p><button className="primary-button" autoFocus onClick={() => { lastTap.current = Date.now(); setIdleLeft(null); }}>I’m still here!</button></section></div>}
    {toast && <div className="toast" role="status"><Check size={17} />{toast}</div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
