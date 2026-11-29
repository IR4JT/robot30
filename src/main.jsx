import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bookmark, BriefcaseBusiness, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Download, Expand, FileText, MapPin, MessageCircle, Mic, Minimize, Plus, RotateCcw, Settings2, Users, Volume2, VolumeX, X } from 'lucide-react';
import './styles.css';

const topics = [
  { id: 'interview', title: 'Interview practice', description: 'Get ready for your next interview.', Icon: MessageCircle },
  { id: 'resume', title: 'Resume builder', description: 'Add your experience and download a draft.', Icon: FileText },
  { id: 'career', title: 'Career events', description: 'Find career fairs and workshops.', Icon: BriefcaseBusiness },
  { id: 'campus', title: 'Campus events', description: 'See events and activities at MSU.', Icon: CalendarDays },
];

// Venues and addresses are real MSU locations. Event schedules are demo content.
const events = [
  {
    id: 'career-1', kind: 'career', type: 'Career fairs', day: '02', month: 'DEC',
    title: 'Winter career fair', subtitle: 'Internships and entry-level opportunities',
    location: 'Breslin Student Events Center', address: '534 Birch Road',
    locationUrl: 'https://urca.msu.edu/files/resources/208/document/Breslin%20Center%20Parking%20Map%20and%20Entrance.pdf',
    time: '12:00–3:00 PM', label: 'Career fair', color: 'green',
    description: 'Sample career fair at the Breslin Center. Meet employers from several industries and learn about internships and entry-level roles.'
  },
  {
    id: 'career-2', kind: 'career', type: 'Workshops', day: '03', month: 'DEC',
    title: 'Resume workshop', subtitle: 'Resume writing and review',
    location: 'Student Services Building · Room 113', address: '556 E. Circle Drive',
    locationUrl: 'https://careernetwork.msu.edu/our-services/',
    time: '2:00–3:00 PM', label: 'Workshop', color: 'blue',
    description: 'Sample resume workshop at the Career Exploration Center in the Student Services Building. Practice writing bullet points and organizing your experience.'
  },
  {
    id: 'career-3', kind: 'career', type: 'Workshops', day: '04', month: 'DEC',
    title: 'Alumni career meetup', subtitle: 'Career conversations with MSU alumni',
    location: 'MSU Union · Tower Room', address: '49 Abbot Road',
    locationUrl: 'https://union.msu.edu/venues/msu-union-tower-room',
    time: '10:00–11:30 AM', label: 'Alumni event', color: 'purple',
    description: 'Sample alumni meetup in the MSU Union Tower Room. Ask about career paths, internships, and the transition from college to work.'
  },
  {
    id: 'campus-1', kind: 'campus', type: 'Social', day: '01', month: 'DEC',
    title: 'Campus coffee hour', subtitle: 'Meet up at the Main Library',
    location: 'Main Library · Starbucks', address: '366 W. Circle Drive',
    locationUrl: 'https://eatatstate.msu.edu/campus-dining/starbucks',
    time: '4:00–6:00 PM', label: 'Social', color: 'peach',
    description: 'Sample student meetup at the Starbucks in the MSU Main Library. Take a study break and meet other students.'
  },
  {
    id: 'campus-2', kind: 'campus', type: 'Wellness', day: '02', month: 'DEC',
    title: 'Morning yoga', subtitle: 'Indoor yoga at IM East',
    location: 'IM East · Multipurpose room', address: '804 E. Shaw Lane',
    locationUrl: 'https://recsports.msu.edu/facilities/im-east',
    time: '9:00–10:00 AM', label: 'Wellness', color: 'green',
    description: 'Sample yoga session in the IM East multipurpose room. IM East requires a recreation membership and an MSU ID or Rec Sports access card.'
  },
  {
    id: 'campus-3', kind: 'campus', type: 'Clubs', day: '04', month: 'DEC',
    title: 'Art club meetup', subtitle: 'Sketching and student art',
    location: 'Kresge Art Center', address: '600 Auditorium Road',
    locationUrl: 'https://art.msu.edu/galleries/kresge-art-center-gallery/',
    time: '3:00–5:00 PM', label: 'Student club', color: 'purple',
    description: 'Sample art club meetup at Kresge Art Center. Bring a sketchbook to draw and discuss student artwork.'
  },
];

const questions = [
  { question: 'Tell me a little about yourself.', tip: 'Start with where you are now, share a relevant experience, and end with what you’re excited to do next.', sample: 'I’m a student who enjoys solving problems and working with people. In a recent class project, I organized our team and helped us deliver ahead of schedule. I’m looking for an opportunity where I can keep learning and make a useful contribution.', feedback: 'That’s a clear, friendly introduction. To make it even stronger, name one specific skill and connect it to the role you want.' },
  { question: 'Tell me about a challenge you worked through.', tip: 'Try the STAR approach: situation, task, action, and result. Focus on what you did.', sample: 'Our team was behind on a project, so I helped break the remaining work into smaller tasks and set up short check-ins. We finished on time, and I learned how much clear communication can help a team.', feedback: 'You explained your own actions well. Add a concrete result—like time saved or feedback received—to make your impact more memorable.' },
  { question: 'Why are you interested in this opportunity?', tip: 'Connect something you like about the organization with a skill or interest you can bring to the team.', sample: 'I’m interested because the team’s work connects with my interest in making useful things for people. I’d love to bring my project experience, curiosity, and willingness to learn to a team doing that work.', feedback: 'Your enthusiasm comes through. Mention a specific project, value, or part of the organization’s work to make the answer feel personal.' },
];

function Robot({ size = 'large', mood = 'happy', className = '' }) {
  return <div className={`robot robot-${size} robot-${mood} ${className}`} aria-label="Robot face with round blinking eyes" role="img">
    <div className="robot-eyes"><span className="round-eye"><i /></span><span className="round-eye"><i /></span></div>
    <div className="robot-cheeks"><span /><span /></div>
    <svg className="robot-smile" viewBox="0 0 180 85" fill="none" aria-hidden="true"><path d="M20 18C45 75 135 75 160 18" stroke="currentColor" strokeWidth="12" strokeLinecap="round" /></svg>
  </div>;
}

function App() {
  const [screen, setScreen] = useState(new URLSearchParams(location.search).get('screen') === 'home' ? 'home' : 'welcome');
  const [demoOpen, setDemoOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [sound, setSound] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [toast, setToast] = useState('');
  const [event, setEvent] = useState(null);
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('milo-saved-events') || '[]'); } catch { return []; } });
  const [eventFilter, setEventFilter] = useState('All events');
  const [interviewMode, setInterviewMode] = useState('Getting started');
  const [interviewStep, setInterviewStep] = useState(-1);
  const [answer, setAnswer] = useState('');
  const [answered, setAnswered] = useState(false);
  const [resume, setResume] = useState({ name: '', email: '', role: '', experience: '', skills: '' });
  const [resumeReady, setResumeReady] = useState(false);
  const toastTimer = useRef();
  const dialogRef = useRef();
  const dialogTrigger = useRef();

  useEffect(() => { localStorage.setItem('milo-saved-events', JSON.stringify(saved)); }, [saved]);
  useEffect(() => { const change = () => setFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange', change); return () => document.removeEventListener('fullscreenchange', change); }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); setDemoOpen(false); setListening(false); setEventFilter('All events'); }, [screen]);
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') { setEvent(null); setListening(false); setDemoOpen(false); } };
    document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close);
  }, []);
  useEffect(() => {
    if (!(event || listening || demoOpen)) return;
    dialogTrigger.current = document.activeElement;
    const frame = requestAnimationFrame(() => dialogRef.current?.querySelector('button, a[href], input, textarea')?.focus());
    const trap = e => {
      if (e.key !== 'Tab') return;
      const nodes = dialogRef.current?.querySelectorAll('button:not(:disabled), a[href], input, textarea, [tabindex="0"]');
      if (!nodes?.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('keydown', trap); dialogTrigger.current?.focus(); };
  }, [event, listening, demoOpen]);

  function notify(message) { setToast(message); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(''), 3500); }
  function speak(text) { if (sound && 'speechSynthesis' in window) { window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 0.95; window.speechSynthesis.speak(utterance); } }
  function navigate(id) { setScreen(id); if (id === 'interview') { setInterviewStep(-1); setAnswered(false); setAnswer(''); } }
  function sayHello() { navigate('home'); speak('Hello. What do you need help with?'); }
  function simulate(id) { setListening(false); setDemoOpen(false); if (id === 'home') sayHello(); else { navigate(id); speak(id === 'interview' ? 'Choose an interview practice type.' : id === 'resume' ? 'Add your details to start your resume.' : 'Here are some sample events.'); } }
  async function toggleFullscreen() { try { if (document.fullscreenElement) await document.exitFullscreen(); else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); else notify('Use your browser’s full-screen option to fill the tablet.'); } catch { notify('Use your browser’s full-screen option to fill the tablet.'); } }
  function toggleSave(id) { setSaved(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]); }
  function startInterview() { setInterviewStep(0); setAnswered(false); setAnswer(''); speak(questions[0].question); }
  function nextQuestion() { const next = interviewStep + 1; setInterviewStep(next); setAnswered(false); setAnswer(''); if (next < questions.length) speak(questions[next].question); }
  function resumeText() { return `${resume.name || 'Your name'}\n${resume.email || 'Your email'}\n\nTARGET ROLE\n${resume.role || 'Target role'}\n\nEXPERIENCE & PROJECTS\n${resume.experience || 'Add work experience, projects, or volunteering.'}\n\nSKILLS\n${resume.skills || 'Add the skills you want to highlight.'}`; }
  function downloadResume() { const blob = new Blob([resumeText()], { type: 'text/plain' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `${resume.name.trim().replace(/\s+/g, '-').toLowerCase() || 'my'}-resume.txt`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); notify('Resume draft downloaded.'); }
  const isWelcome = screen === 'welcome';

  function EventCard({ item }) { return <article className="event-card"><div className={`event-date ${item.color}`}><span>{item.month}</span><strong>{item.day}</strong></div><div className="event-info"><span className="event-kind">{item.label}</span><h3>{item.title}</h3><p>{item.subtitle}</p><div className="event-meta"><span><MapPin size={14} />{item.location}</span><span><Clock3 size={14} />{item.time}</span></div></div><div className="event-actions"><button className={`icon-button save-button ${saved.includes(item.id) ? 'is-saved' : ''}`} onClick={() => toggleSave(item.id)} aria-label={`${saved.includes(item.id) ? 'Unsave' : 'Save'} ${item.title}`}><Bookmark size={20} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button><button className="text-button" onClick={() => setEvent(item)}>Details <Plus size={16} /></button></div></article>; }

  return <div className={`app screen-${screen}`}>
    <header className="site-header">
      <button className="brand" aria-label="Show robot face" onClick={() => navigate('welcome')}><span className="university-name">MICHIGAN STATE<span>UNIVERSITY</span></span></button>
      <div className="header-actions">{!isWelcome && <button className="saved-button" onClick={() => navigate('saved')}><Bookmark size={18} /><span>My plans</span>{saved.length > 0 && <b>{saved.length}</b>}</button>}<button className="icon-button fullscreen-button" aria-label={fullscreen ? 'Exit full screen' : 'Enter full screen'} title={fullscreen ? 'Exit full screen' : 'Enter full screen'} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={21} /> : <Expand size={21} />}</button></div>
    </header>

    {isWelcome ? <main className="welcome-main">
      <button className="face-screen" onClick={sayHello} aria-label="Tap to start and open the home page"><Robot /><span className="tap-hint">Tap to start</span></button>
    </main> : screen === 'home' ? <main className="home-main page-enter">
      <section className="home-intro"><h1>What do you need help with?</h1></section>
      <section className="topic-grid" aria-label="Student support options">{topics.map(({id, title, description, Icon}) => <button key={id} className="topic-card" onClick={() => navigate(id)}><span className="topic-icon"><Icon size={28} strokeWidth={1.7} /></span><span className="topic-copy"><h2>{title}</h2><p>{description}</p></span></button>)}</section>
      <button className="primary-button talk-button" onClick={() => setListening(true)}><Mic size={21} />Tap to talk</button>
    </main> : screen === 'interview' ? <main className="detail-main page-enter"><BackButton onClick={() => navigate('home')} /><div className="detail-heading"><div><h1>Interview practice</h1><p>Practice a few questions at your own pace.</p></div><span className="detail-heading-icon green"><MessageCircle size={40} strokeWidth={1.5} /></span></div>
      {interviewStep === -1 ? <div className="interview-start"><section className="setup-card"><h2>Choose a practice type</h2><div className="interview-options">{['Getting started', 'Behavioral questions', 'My next internship'].map((mode, i) => <button key={mode} className={`interview-option ${interviewMode === mode ? 'selected' : ''}`} onClick={() => setInterviewMode(mode)}><span>{i === 0 ? <MessageCircle size={22} /> : i === 1 ? <Users size={22} /> : <BriefcaseBusiness size={22} />}</span><strong>{mode}</strong><span className="selection-circle">{interviewMode === mode && <Check size={13} />}</span></button>)}</div><button className="primary-button" onClick={startInterview}>Start practice</button><p className="small-note">3 questions per session</p></section></div> : interviewStep < questions.length ? <section className="practice-card"><div className="practice-progress"><span>{interviewMode}</span><span>Question {interviewStep + 1} of {questions.length}</span></div><div className="progress-track"><span style={{width: `${((interviewStep + 1) / questions.length) * 100}%`}} /></div><h2>{interviewMode === 'My next internship' && interviewStep === 2 ? 'What do you hope to learn in your next internship?' : questions[interviewStep].question}</h2><p className="question-tip">{questions[interviewStep].tip}</p>{!answered ? <><label className="input-label" htmlFor="answer">Your answer</label><textarea id="answer" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer here." rows={4} /><div className="practice-buttons"><button className="secondary-button" onClick={() => {setAnswer(questions[interviewStep].sample); notify('Sample answer added. You can edit it or get feedback.');}}>Use a sample answer</button><button className="primary-button" disabled={!answer.trim()} onClick={() => setAnswered(true)}>Review answer</button></div></> : <><blockquote className="answer-quote">{answer}</blockquote><div className="feedback"><div><strong>{answer === questions[interviewStep].sample ? 'Sample answer notes' : 'Review checklist'}</strong><p>{answer === questions[interviewStep].sample ? questions[interviewStep].feedback : 'Check that your answer includes a specific example, what you did, and the result. Aim for 60–90 seconds when speaking.'}</p><small>Practice notes · General guidance</small></div></div><div className="practice-buttons"><button className="secondary-button" onClick={() => setAnswered(false)}>Edit answer</button><button className="primary-button" onClick={nextQuestion}>{interviewStep === 2 ? 'Finish practice' : 'Next question'}</button></div></>}</section> : <section className="complete-card"><span className="complete-icon"><Check size={35} /></span><h2>Practice complete</h2><p>You completed 3 questions. You can practice again or return to the home screen.</p><div className="button-row"><button className="secondary-button" onClick={startInterview}>Practice again <RotateCcw size={16} /></button><button className="primary-button" onClick={() => navigate('home')}>Back to home</button></div></section>}
    </main> : screen === 'resume' ? <main className="detail-main page-enter"><BackButton onClick={() => navigate('home')} /><div className="detail-heading"><div><h1>Resume builder</h1><p>Add your details to create a simple first draft.</p></div><span className="detail-heading-icon blue"><FileText size={40} strokeWidth={1.5} /></span></div><div className="resume-layout"><form className="resume-form" onSubmit={e => {e.preventDefault(); setResumeReady(true); notify('Draft ready to download.');}}><div className="form-heading"><h2>Your details</h2></div><div className="form-row"><label>Your name<input required value={resume.name} onChange={e => {setResume({...resume, name:e.target.value});setResumeReady(false);}} placeholder="e.g. Alex Morgan" autoComplete="name" /></label><label>Email address<input type="email" required value={resume.email} onChange={e => {setResume({...resume, email:e.target.value});setResumeReady(false);}} placeholder="you@university.edu" autoComplete="email" /></label></div><label>Target role<input required value={resume.role} onChange={e => {setResume({...resume, role:e.target.value});setResumeReady(false);}} placeholder="e.g. Marketing internship" /></label><label>Experience, projects, or volunteering<textarea required rows={4} value={resume.experience} onChange={e => {setResume({...resume, experience:e.target.value});setResumeReady(false);}} placeholder="List your work, class projects, or volunteer experience." /></label><label>Skills<input required value={resume.skills} onChange={e => {setResume({...resume, skills:e.target.value});setResumeReady(false);}} placeholder="e.g. Research, teamwork, Excel, design" /></label><button className="primary-button" type="submit">Create draft</button><p className="small-note">Your details stay in this tab.</p></form><aside className="resume-preview"><div className="preview-label"><span>{resumeReady ? 'Draft ready' : 'Preview'}</span><FileText size={16} /></div><div className="resume-paper"><h2>{resume.name || 'Your name'}</h2><p className="resume-email">{resume.email || 'you@university.edu'}</p><div className="paper-rule" /><h3>{resume.role || 'Target role'}</h3><h4>EXPERIENCE & PROJECTS</h4><p className={!resume.experience ? 'placeholder-copy' : ''}>{resume.experience || 'Your work, projects, and volunteer experience.'}</p><h4>SKILLS</h4><p className={!resume.skills ? 'placeholder-copy' : ''}>{resume.skills || 'Your skills.'}</p></div><button className="secondary-button download-button" disabled={!resumeReady} onClick={downloadResume}><Download size={17} /> Download draft (.txt)</button></aside></div></main> : ['career', 'campus', 'saved'].includes(screen) ? <main className="detail-main events-main page-enter"><BackButton onClick={() => navigate('home')} /><div className="detail-heading"><div><h1>{screen === 'career' ? 'Career events' : screen === 'campus' ? 'Around campus' : 'My plans'}</h1><p>{screen === 'career' ? 'Career fairs, workshops, and employer events.' : screen === 'campus' ? 'Activities and events around MSU.' : 'Events you’ve saved for later.'}</p></div><span className={`detail-heading-icon ${screen === 'campus' ? 'peach' : 'purple'}`}>{screen === 'saved' ? <Bookmark size={38} /> : <CalendarDays size={38} strokeWidth={1.5} />}</span></div><div className="events-toolbar"><div className="filter-tabs">{(screen === 'career' ? ['All events', 'Career fairs', 'Workshops'] : screen === 'campus' ? ['All events', 'Social', 'Wellness', 'Clubs'] : ['All events', 'Career', 'Campus']).map(filter => <button key={filter} className={eventFilter === filter ? 'active' : ''} onClick={() => setEventFilter(filter)}>{filter}</button>)}</div><span className="sample-label"><MapPin size={15} /> Real MSU locations · Sample events</span></div><div className="events-list">{events.filter(item => screen === 'saved' ? saved.includes(item.id) : item.kind === screen).filter(item => eventFilter === 'All events' || item.type === eventFilter || item.kind === eventFilter.toLowerCase()).map(item => <EventCard key={item.id} item={item} />)}{events.filter(item => (screen === 'saved' ? saved.includes(item.id) : item.kind === screen) && (eventFilter === 'All events' || item.type === eventFilter || item.kind === eventFilter.toLowerCase())).length === 0 && <div className="empty-state"><Bookmark size={32} /><h2>No saved events</h2><p>Use the bookmark on an event to save it here.</p><button className="primary-button" onClick={() => navigate('campus')}>Explore campus events</button></div>}</div></main> : null}

    <footer className="site-footer"><button className={`demo-button ${demoOpen ? 'active' : ''}`} onClick={() => {setListening(false);setEvent(null);setDemoOpen(!demoOpen);}}><Settings2 size={16} /> Test controls</button></footer>

    {listening && <div className="modal-backdrop" onClick={() => setListening(false)}><section className="voice-dialog" role="dialog" aria-modal="true" aria-labelledby="voice-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close conversation" onClick={() => setListening(false)}><X size={21} /></button><h2 id="voice-title">Test a spoken request</h2><p>Select a phrase to continue.</p><div className="voice-prompts">{[{text:'“I have an interview coming up”',id:'interview'},{text:'“Can you help with my resume?”',id:'resume'},{text:'“I want to explore careers”',id:'career'},{text:'“What’s happening on campus?”',id:'campus'}].map(prompt => <button key={prompt.id} onClick={() => simulate(prompt.id)}><MessageCircle size={16} />{prompt.text}<Plus size={15} /></button>)}</div><span className="small-note">Prototype mode · Tap a prompt to simulate speaking</span></section></div>}
    {event && <div className="modal-backdrop" onClick={() => setEvent(null)}><section className="event-dialog" role="dialog" aria-modal="true" aria-labelledby="event-title" ref={dialogRef} onClick={e => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close event details" onClick={() => setEvent(null)}><X size={21} /></button><div className={`event-date ${event.color}`}><span>{event.month}</span><strong>{event.day}</strong></div><span className="eyebrow">{event.label}</span><h2 id="event-title">{event.title}</h2><p className="event-dialog-subtitle">{event.subtitle}</p><div className="event-dialog-meta"><span><MapPin size={18} />{event.location}</span><span className="event-address">{event.address}, East Lansing</span><span><Clock3 size={18} />{event.time}</span><a className="location-link" href={event.locationUrl} target="_blank" rel="noopener noreferrer" aria-label={`Location information for ${event.location} (opens in a new tab)`}>Location information</a></div><p>{event.description}</p><button className="primary-button" onClick={() => toggleSave(event.id)}>{saved.includes(event.id) ? <Check size={18} /> : <Bookmark size={18} />}{saved.includes(event.id) ? 'Saved to my plans' : 'Save to my plans'}</button><span className="small-note">Example event at a real MSU location. Dates and times are for testing. Saving does not register you.</span></section></div>}
    {demoOpen && <div className="modal-backdrop demo-backdrop" onClick={() => setDemoOpen(false)}><section className="demo-panel" role="dialog" aria-modal="true" aria-labelledby="demo-title" ref={dialogRef} onClick={e => e.stopPropagation()}><div className="demo-heading"><div><h2 id="demo-title">Test controls</h2></div><button className="icon-button" aria-label="Close test controls" onClick={() => setDemoOpen(false)}><X size={20} /></button></div><p>Simulate a visitor or a spoken request.</p><button className="demo-action" onClick={() => {setScreen('welcome');setDemoOpen(false);notify('Welcome screen ready. Tap to start.');}}><Users size={19} /><span>Someone enters the room<small>Show the robot face</small></span><ChevronRight size={16} /></button><button className="demo-action" onClick={() => simulate('home')}><MessageCircle size={19} /><span>“Hello”<small>Start the conversation</small></span><ChevronRight size={16} /></button><div className="demo-shortcuts"><button onClick={() => simulate('interview')}><Mic size={17} />Interview</button><button onClick={() => simulate('resume')}><FileText size={17} />Resume</button><button onClick={() => simulate('career')}><BriefcaseBusiness size={17} />Careers</button><button onClick={() => simulate('campus')}><Users size={17} />Campus</button></div><div className="demo-settings"><button onClick={() => {setSound(!sound);if(sound && 'speechSynthesis' in window) window.speechSynthesis.cancel();}}>{sound ? <Volume2 size={18} /> : <VolumeX size={18} />} Spoken responses <span className={`toggle ${sound ? 'on' : ''}`} role="switch" aria-checked={sound} aria-label="Spoken responses"><i /></span></button><button onClick={() => {navigate('welcome');setEvent(null);setInterviewStep(-1);setDemoOpen(false);notify('Demo restarted.');}}><RotateCcw size={17} />Restart demo</button></div><span className="small-note">No microphone needed. All conversations are simulated.</span></section></div>}
    {toast && <div className="toast" role="status"><Check size={17} />{toast}</div>}
  </div>;
}

function BackButton({ onClick }) { return <button className="back-button" onClick={onClick}><ChevronLeft size={18} />Back to home</button>; }

createRoot(document.getElementById('root')).render(<App />);
