import { BriefcaseBusiness, CalendarDays, FileText, FlaskConical, GraduationCap, HeartPulse, Laptop, Megaphone, MessageCircle, Search } from 'lucide-react';

export const topics = [
  { id: 'jobs', title: 'Find an internship', description: 'Tap a field and I’ll show you some options.', Icon: Search, tone: 'kelly' },
  { id: 'mock', title: 'Practice interviewing', description: 'Warm up with real questions and a timer.', Icon: MessageCircle, tone: 'excellence' },
  { id: 'help', title: 'Resume & interview tips', description: 'Polish your resume and prep your answers.', Icon: FileText, tone: 'lime' },
  { id: 'alumni', title: 'Meet alumni', description: 'See how Spartans like you got started.', Icon: GraduationCap, tone: 'refresh' },
  { id: 'resources', title: 'Get career help', description: 'Career Services, events, and a calendar.', Icon: BriefcaseBusiness, tone: 'kelly' },
  { id: 'campus', title: 'Fun on campus', description: 'Clubs, wellness, and things to do at MSU.', Icon: CalendarDays, tone: 'excellence' },
];

export const fields = [
  { id: 'healthcare', label: 'Healthcare', Icon: HeartPulse },
  { id: 'business', label: 'Business', Icon: BriefcaseBusiness },
  { id: 'tech', label: 'Engineering & tech', Icon: Laptop },
  { id: 'research', label: 'Research', Icon: FlaskConical },
  { id: 'communications', label: 'Communications', Icon: Megaphone },
];

// Sample listings for the prototype. Employers are described generically on purpose.
export const jobs = [
  { id: 'h1', posting: { status: 'open', checked: '2 hours ago' }, field: 'healthcare', title: 'Healthcare Intern', org: 'Lansing-area hospital', location: 'Lansing, MI', schedule: 'Summer · 30 hrs/week', pay: 'Paid', summary: 'Get hands-on experience in a hospital setting while supporting patient services and care teams.', tasks: ['Help with patient check-in and scheduling', 'Shadow nurses and care coordinators', 'Support a small quality-improvement project'], skills: ['Communication', 'Attention to detail', 'Interest in patient care'] },
  { id: 'h2', posting: { status: 'closing', checked: '1 hour ago', deadline: 'Dec 12' }, field: 'healthcare', title: 'Research Intern', org: 'MSU clinical research lab', location: 'East Lansing, MI', schedule: 'Fall semester · 10–15 hrs/week', pay: 'Paid', summary: 'Assist a campus research team running health studies with student and community participants.', tasks: ['Enter and check study data', 'Help schedule participant visits', 'Read and summarize research articles'], skills: ['Organization', 'Excel', 'Curiosity'] },
  { id: 'h3', posting: { status: 'unverified', checked: '3 hours ago' }, field: 'healthcare', title: 'Community Health Intern', org: 'Local public health nonprofit', location: 'Lansing, MI', schedule: 'Summer · 20 hrs/week', pay: 'For credit', summary: 'Help plan health outreach events and share resources with the community.', tasks: ['Staff outreach tables at community events', 'Create flyers and social posts', 'Track event attendance'], skills: ['Public speaking', 'Teamwork', 'Canva or design tools'] },
  { id: 'b1', posting: { status: 'open', checked: '30 minutes ago' }, field: 'business', title: 'Marketing Intern', org: 'Local marketing agency', location: 'Lansing, MI', schedule: 'Summer · full time', pay: 'Paid', summary: 'Support client campaigns across social media, email, and events.', tasks: ['Draft social media posts', 'Pull simple campaign reports', 'Help with client presentations'], skills: ['Writing', 'Social media', 'Creativity'] },
  { id: 'b2', posting: { status: 'filled', checked: '1 day ago' }, field: 'business', title: 'Finance Intern', org: 'Regional bank', location: 'Grand Rapids, MI', schedule: 'Summer · full time', pay: 'Paid', summary: 'Learn how a bank works while helping a finance team with analysis and reporting.', tasks: ['Update spreadsheets and reports', 'Research industry trends', 'Sit in on team meetings'], skills: ['Excel', 'Math', 'Attention to detail'] },
  { id: 't1', posting: { status: 'open', checked: '1 hour ago' }, field: 'tech', title: 'Software Engineering Intern', org: 'Tech startup', location: 'Detroit, MI · hybrid', schedule: 'Summer · full time', pay: 'Paid', summary: 'Build features for a web app alongside a small engineering team.', tasks: ['Fix bugs and write small features', 'Write tests', 'Join daily team check-ins'], skills: ['JavaScript or Python', 'Problem solving', 'Teamwork'] },
  { id: 't2', posting: { status: 'closing', checked: '2 hours ago', deadline: 'Dec 5' }, field: 'tech', title: 'IT Help Desk Assistant', org: 'Campus IT office', location: 'East Lansing, MI', schedule: 'Part time · during the semester', pay: 'Paid', summary: 'Help students and staff with computer, Wi-Fi, and account questions.', tasks: ['Answer help requests', 'Set up computers and printers', 'Write simple how-to guides'], skills: ['Patience', 'Troubleshooting', 'Customer service'] },
  { id: 'r1', posting: { status: 'open', checked: '4 hours ago' }, field: 'research', title: 'Research Intern', org: 'MSU plant science lab', location: 'East Lansing, MI', schedule: 'Part time · during the semester', pay: 'Paid', summary: 'Work in a campus lab helping graduate students with experiments.', tasks: ['Prepare lab materials', 'Record measurements', 'Keep the lab organized'], skills: ['Following procedures', 'Note taking', 'Reliability'] },
  { id: 'r2', posting: { status: 'unverified', checked: '5 hours ago' }, field: 'research', title: 'Data Collection Intern', org: 'MSU social science research center', location: 'East Lansing, MI', schedule: 'Part time · during the semester', pay: 'For credit', summary: 'Help run surveys and organize data for a social science research project.', tasks: ['Help run surveys', 'Clean and organize data', 'Summarize findings'], skills: ['Excel', 'Communication', 'Organization'] },
  { id: 'c1', posting: { status: 'open', checked: '45 minutes ago' }, field: 'communications', title: 'Social Media Intern', org: 'Arts nonprofit', location: 'Lansing, MI', schedule: 'Part time · 10 hrs/week', pay: 'Paid', summary: 'Share stories about local artists and events on social media.', tasks: ['Plan and post content', 'Take photos at events', 'Track what posts do well'], skills: ['Writing', 'Photography', 'Social media'] },
  { id: 'c2', posting: { status: 'filled', checked: '2 days ago' }, field: 'communications', title: 'Writing Intern', org: 'Local news outlet', location: 'Lansing, MI', schedule: 'Summer · 25 hrs/week', pay: 'Paid', summary: 'Research and write short stories about the Lansing community.', tasks: ['Write short news stories', 'Interview community members', 'Fact-check articles'], skills: ['Writing', 'Interviewing', 'Meeting deadlines'] },
];

export const resumeTips = [
  { title: 'Start with the basics', text: 'Put your name, email, and phone at the top. Then list your school, major, and expected graduation date.' },
  { title: 'Lead with action verbs', text: 'Start each bullet with a strong verb like “led,” “built,” or “organized.”', before: 'Responsible for club social media', after: 'Grew club Instagram followers by 40% by posting weekly event recaps' },
  { title: 'Show results', text: 'Add numbers when you can: how many people, how much time saved, or how much money raised.', before: 'Helped with a fundraiser', after: 'Raised $1,200 for a local food bank by planning a campus bake sale' },
  { title: 'Match the posting', text: 'Read the job description and use the same skills and keywords that fit your experience.' },
  { title: 'Keep it to one page', text: 'Most students only need one page. Keep the most relevant experience near the top.' },
  { title: 'Get a second look', text: 'Career Services offers free resume reviews in the Student Services Building, Room 113.' },
];

// Interview question bank, grouped by category. Used by the bank and the robot interviewer.
export const bankCategories = [
  { id: 'about', label: 'About you' },
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'business', label: 'Business' },
  { id: 'tech', label: 'Tech' },
  { id: 'ask', label: 'Questions to ask them', sampleLabel: 'Why it works', noMock: true },
];

export const questionBank = [
  { cat: 'about', q: 'Tell me a little about yourself.', tip: 'Start with where you are now, share a relevant experience, and end with what you’re excited to do next.', sample: 'I’m a student who enjoys solving problems and working with people. In a recent class project, I organized our team and helped us deliver ahead of schedule. I’m looking for an opportunity where I can keep learning and make a useful contribution.' },
  { cat: 'about', q: 'What are your greatest strengths?', tip: 'Pick two strengths that matter for the role, and back each one up with a quick example.', sample: 'I’m organized and a clear communicator. As treasurer of my student org, I built a simple budget tracker that helped us finish the year under budget, and I presented updates at every meeting.' },
  { cat: 'about', q: 'What is one area you’re working to improve?', tip: 'Choose something real but not critical for the job, and explain the steps you’re taking.', sample: 'I used to wait too long to ask for help. Now if I’m stuck for more than 30 minutes, I check in with a teammate. It’s made me faster and more collaborative.' },
  { cat: 'about', q: 'Where do you see yourself in five years?', tip: 'Show that you want to grow in this field. You don’t need an exact job title.', sample: 'I hope to be leading small projects that make a real difference for the people we serve. This internship is a great first step to learn how a team works day to day.' },
  { cat: 'behavioral', q: 'Tell me about a challenge you worked through.', tip: 'Use the STAR approach: situation, task, action, and result. Focus on what you did.', sample: 'Our team was behind on a project, so I broke the remaining work into smaller tasks and set up short check-ins. We finished on time, and I learned how much clear communication helps a team.' },
  { cat: 'behavioral', q: 'Tell me about a time you worked on a team.', tip: 'Name your role, how you contributed, and how it turned out.', sample: 'In my biology lab group, I set up a shared document and split the report by each person’s strengths. We turned it in early and earned an A, and my teammates asked me to organize the next project too.' },
  { cat: 'behavioral', q: 'Tell me about a time you made a mistake.', tip: 'Own it briefly, then spend most of your answer on how you fixed it and what you learned.', sample: 'At my campus job, I double-booked a study room. I apologized, found an open room nearby, and started using a shared calendar so it wouldn’t happen again.' },
  { cat: 'behavioral', q: 'Describe a time you showed leadership.', tip: 'Leadership doesn’t need a title. Talk about a time you noticed a problem and helped move things forward.', sample: 'When attendance at our club meetings dropped, I suggested a quick member survey. We moved meetings to a better time, and attendance went up by about half.' },
  { cat: 'healthcare', q: 'Why do you want to work in healthcare?', tip: 'Share a personal reason, then connect it to what you want to learn in this role.', sample: 'When my grandmother was in the hospital, I saw how much a kind care team mattered to our family. I want to learn how hospitals support patients so I can be part of that.' },
  { cat: 'healthcare', q: 'How would you help a patient who is stressed or upset?', tip: 'Stay calm, listen, show empathy, and know when to bring in someone else.', sample: 'I’d stay calm, listen without interrupting, and repeat back what I heard so they feel understood. If it’s something I can’t solve, I’d get the right person to help right away.' },
  { cat: 'healthcare', q: 'How do you protect patient privacy?', tip: 'Mention HIPAA and only sharing information with people who need it for care.', sample: 'I’d follow HIPAA and the hospital’s rules, only look at the information I need for my task, and never talk about patients in public spaces or on social media.' },
  { cat: 'business', q: 'Why are you interested in our company?', tip: 'Do your research. Mention a specific product, value, or project and why it matters to you.', sample: 'I like that your team focuses on small local businesses. I grew up helping at my family’s shop, so I know how much good marketing can help a small business grow.' },
  { cat: 'business', q: 'Tell me about a time you used data to make a decision.', tip: 'Explain what data you looked at, what you decided, and what happened.', sample: 'For a class project, I compared survey results from 80 students and found most wanted evening events. We switched our event time and doubled attendance.' },
  { cat: 'business', q: 'How do you prioritize when you have several deadlines?', tip: 'Share your system, like a to-do list or calendar, and give an example of it working.', sample: 'I list everything with its due date and how long it will take, then block time on my calendar. During finals week this helped me finish three projects without pulling an all-nighter.' },
  { cat: 'tech', q: 'Tell me about a project you built.', tip: 'Cover the problem, your role, the tools you used, and the result.', sample: 'I built a small web app that helps my dorm floor split grocery costs. I used JavaScript and a simple database, and about 20 people used it during the semester.' },
  { cat: 'tech', q: 'How do you approach a problem you’ve never seen before?', tip: 'Walk through your steps: understand the problem, break it down, research, test, and ask for help.', sample: 'I start by restating the problem in my own words, then break it into smaller pieces. I look for similar examples, try a simple version first, and ask a teammate if I’m stuck.' },
  { cat: 'tech', q: 'How do you keep learning new skills?', tip: 'Give real examples, like a course, a side project, or a club.', sample: 'I take on small side projects to try new tools. This semester I learned Python by automating a spreadsheet task for my campus job.' },
  { cat: 'ask', q: 'What does a typical week look like for an intern?', tip: 'This helps you picture the job and shows you’re seriously thinking about the role.', sample: 'It shows you care about the day-to-day work, not just the title, and you’ll learn if the role is a good fit.' },
  { cat: 'ask', q: 'What do you enjoy most about working here?', tip: 'People like talking about their own experience, and you’ll learn about the culture.', sample: 'It builds a friendly connection with the interviewer and gives you an honest look at what the team values.' },
  { cat: 'ask', q: 'What would success look like in the first month?', tip: 'This shows you’re already thinking about doing a good job.', sample: 'It tells you what they expect, and it shows you’re motivated to make an impact quickly.' },
  { cat: 'ask', q: 'What are the next steps in the hiring process?', tip: 'A great last question so you know when to follow up.', sample: 'It keeps things clear and professional, and helps you plan your thank-you email and follow-up.' },
];

// Typed interview practice (the original practice flow).
export const questions = [
  { question: 'Tell me a little about yourself.', tip: 'Start with where you are now, share a relevant experience, and end with what you’re excited to do next.', sample: 'I’m a student who enjoys solving problems and working with people. In a recent class project, I organized our team and helped us deliver ahead of schedule. I’m looking for an opportunity where I can keep learning and make a useful contribution.', feedback: 'That’s a clear, friendly introduction. To make it even stronger, name one specific skill and connect it to the role you want.' },
  { question: 'Tell me about a challenge you worked through.', tip: 'Try the STAR approach: situation, task, action, and result. Focus on what you did.', sample: 'Our team was behind on a project, so I helped break the remaining work into smaller tasks and set up short check-ins. We finished on time, and I learned how much clear communication can help a team.', feedback: 'You explained your own actions well. Add a concrete result—like time saved or feedback received—to make your impact more memorable.' },
  { question: 'Why are you interested in this opportunity?', tip: 'Connect something you like about the organization with a skill or interest you can bring to the team.', sample: 'I’m interested because the team’s work connects with my interest in making useful things for people. I’d love to bring my project experience, curiosity, and willingness to learn to a team doing that work.', feedback: 'Your enthusiasm comes through. Mention a specific project, value, or part of the organization’s work to make the answer feel personal.' },
];

// Made-up alumni for the prototype. Not real people.
export const alumni = [
  { id: 'a1', name: 'Jordan Lee', year: 2019, major: 'Human Biology', field: 'healthcare', role: 'Clinical Research Coordinator', org: 'University hospital research team', location: 'Detroit, MI', enjoys: ['research', 'data'], startedWith: 'research', path: ['Undergraduate research assistant in an MSU lab', 'Summer intern in a hospital research office', 'Clinical Research Coordinator'], advice: 'Say yes to research early, even if it starts with data entry. It opens doors.' },
  { id: 'a2', name: 'Priya Patel', year: 2021, major: 'Nursing', field: 'healthcare', role: 'Registered Nurse', org: 'Regional children’s hospital', location: 'Grand Rapids, MI', enjoys: ['helping', 'people'], startedWith: 'internship', path: ['Patient care tech internship', 'Nursing clinicals in pediatrics', 'Registered Nurse, pediatric unit'], advice: 'Talk to the nurses on every rotation. Most of my job leads came from those conversations.' },
  { id: 'a3', name: 'Grace Wilson', year: 2016, major: 'Psychology', field: 'healthcare', role: 'Public Health Program Manager', org: 'County health department', location: 'Lansing, MI', enjoys: ['helping', 'research'], startedWith: 'explore', path: ['Volunteered at a community health fair', 'AmeriCorps public health service year', 'Program Manager'], advice: 'It’s okay not to know your exact path. Try things and notice what energizes you.' },
  { id: 'a4', name: 'Marcus Johnson', year: 2018, major: 'Marketing', field: 'business', role: 'Brand Manager', org: 'Consumer goods company', location: 'Chicago, IL', enjoys: ['creative', 'people'], startedWith: 'internship', path: ['Marketing intern at a local agency', 'Associate brand manager', 'Brand Manager'], advice: 'Join a student org and run its social media. It’s real experience you can talk about.' },
  { id: 'a5', name: 'Emily Chen', year: 2020, major: 'Finance', field: 'business', role: 'Financial Analyst', org: 'Regional bank', location: 'Lansing, MI', enjoys: ['data'], startedWith: 'job', path: ['Part-time teller during college', 'Rotational analyst program', 'Financial Analyst'], advice: 'Get really good at Excel. It shows up in almost every business job.' },
  { id: 'a6', name: 'Sam Rivera', year: 2022, major: 'Computer Science', field: 'tech', role: 'Software Engineer', org: 'Health tech startup', location: 'Ann Arbor, MI', enjoys: ['creative', 'data'], startedWith: 'internship', path: ['Campus IT help desk', 'Software engineering intern', 'Software Engineer'], advice: 'Build small projects you care about. They’re the best thing to talk about in interviews.' },
  { id: 'a7', name: 'Aisha Thompson', year: 2017, major: 'Mechanical Engineering', field: 'tech', role: 'Product Design Engineer', org: 'Automotive supplier', location: 'Detroit area, MI', enjoys: ['creative', 'research'], startedWith: 'internship', path: ['Engineering co-op', 'Junior design engineer', 'Product Design Engineer'], advice: 'Co-ops are worth it. You learn more in one semester on the job than you expect.' },
  { id: 'a8', name: 'Daniel Kim', year: 2019, major: 'Plant Biology', field: 'research', role: 'PhD Researcher', org: 'Agricultural research institute', location: 'St. Louis, MO', enjoys: ['research', 'data'], startedWith: 'research', path: ['Undergraduate lab assistant', 'Summer research program', 'PhD Researcher'], advice: 'Email professors about their research. Many are happy to take on curious students.' },
  { id: 'a9', name: 'Olivia Brooks', year: 2021, major: 'Journalism', field: 'communications', role: 'Communications Specialist', org: 'Health nonprofit', location: 'Lansing, MI', enjoys: ['creative', 'helping'], startedWith: 'explore', path: ['Wrote for a student publication', 'Freelance writing', 'Communications Specialist'], advice: 'Keep a simple online portfolio of your best writing. Employers ask for it.' },
  { id: 'a10', name: 'Noah Garcia', year: 2020, major: 'Advertising', field: 'communications', role: 'Social Media Manager', org: 'Professional sports team', location: 'Detroit, MI', enjoys: ['creative', 'people'], startedWith: 'internship', path: ['Social media intern at a nonprofit', 'Content coordinator', 'Social Media Manager'], advice: 'Show results: followers gained, views, or engagement. Numbers make your work stand out.' },
];

export const matchQuestions = [
  { key: 'field', prompt: 'Which field interests you most?', options: fields.map(f => ({ id: f.id, label: f.label })) },
  { key: 'enjoys', prompt: 'What do you enjoy most?', options: [{ id: 'people', label: 'Working with people' }, { id: 'data', label: 'Working with data' }, { id: 'creative', label: 'Creating things' }, { id: 'research', label: 'Research and discovery' }, { id: 'helping', label: 'Helping others' }] },
  { key: 'stage', prompt: 'What are you looking for right now?', options: [{ id: 'internship', label: 'My first internship' }, { id: 'research', label: 'Research experience' }, { id: 'job', label: 'A job after graduation' }, { id: 'explore', label: 'Still exploring' }] },
];

// Venues and addresses are real MSU locations. Event dates and times are demo content.
export const events = [
  { id: 'career-1', kind: 'career', type: 'Career fairs', date: '2026-12-02', start: '1200', end: '1500', title: 'Winter career fair', subtitle: 'Internships and entry-level opportunities', location: 'Breslin Student Events Center', address: '534 Birch Road', locationUrl: 'https://urca.msu.edu/files/resources/208/document/Breslin%20Center%20Parking%20Map%20and%20Entrance.pdf', time: '12:00–3:00 PM', label: 'Career fair', color: 'green', description: 'Sample career fair at the Breslin Center. Meet employers from several industries and learn about internships and entry-level roles.' },
  { id: 'career-2', kind: 'career', type: 'Workshops', date: '2026-12-03', start: '1400', end: '1500', title: 'Resume workshop', subtitle: 'Resume writing and review', location: 'Student Services Building · Room 113', address: '556 E. Circle Drive', locationUrl: 'https://careernetwork.msu.edu/our-services/', time: '2:00–3:00 PM', label: 'Workshop', color: 'blue', description: 'Sample resume workshop at the Career Exploration Center in the Student Services Building. Practice writing bullet points and organizing your experience.' },
  { id: 'career-3', kind: 'career', type: 'Workshops', date: '2026-12-04', start: '1000', end: '1130', title: 'Alumni career meetup', subtitle: 'Career conversations with MSU alumni', location: 'MSU Union · Tower Room', address: '49 Abbot Road', locationUrl: 'https://union.msu.edu/venues/msu-union-tower-room', time: '10:00–11:30 AM', label: 'Alumni event', color: 'purple', description: 'Sample alumni meetup in the MSU Union Tower Room. Ask about career paths, internships, and the transition from college to work.' },
  { id: 'career-4', kind: 'career', type: 'Workshops', date: '2026-12-08', start: '1300', end: '1600', title: 'Mock interview day', subtitle: 'Practice with career advisors', location: 'Student Services Building · Room 113', address: '556 E. Circle Drive', locationUrl: 'https://careernetwork.msu.edu/our-services/', time: '1:00–4:00 PM', label: 'Workshop', color: 'blue', description: 'Sample drop-in mock interviews with career advisors. Bring a job posting and practice answering real questions.' },
  { id: 'career-5', kind: 'career', type: 'Workshops', date: '2026-12-10', start: '1100', end: '1300', title: 'LinkedIn profile lab', subtitle: 'Headshots and profile tips', location: 'MSU Union · Tower Room', address: '49 Abbot Road', locationUrl: 'https://union.msu.edu/venues/msu-union-tower-room', time: '11:00 AM–1:00 PM', label: 'Workshop', color: 'blue', description: 'Sample workshop to update your LinkedIn profile, write a headline, and get a free headshot.' },
  { id: 'career-6', kind: 'career', type: 'Career fairs', date: '2026-12-15', start: '1700', end: '1830', title: 'Healthcare careers panel', subtitle: 'Hear from people working in healthcare', location: 'MSU Union · Tower Room', address: '49 Abbot Road', locationUrl: 'https://union.msu.edu/venues/msu-union-tower-room', time: '5:00–6:30 PM', label: 'Panel', color: 'green', description: 'Sample panel with professionals in nursing, research, and public health sharing how they got started.' },
  { id: 'campus-1', kind: 'campus', type: 'Social', date: '2026-12-01', start: '1600', end: '1800', title: 'Campus coffee hour', subtitle: 'Meet up at the Main Library', location: 'Main Library · Starbucks', address: '366 W. Circle Drive', locationUrl: 'https://eatatstate.msu.edu/campus-dining/starbucks', time: '4:00–6:00 PM', label: 'Social', color: 'peach', description: 'Sample student meetup at the Starbucks in the MSU Main Library. Take a study break and meet other students.' },
  { id: 'campus-2', kind: 'campus', type: 'Wellness', date: '2026-12-02', start: '0900', end: '1000', title: 'Morning yoga', subtitle: 'Indoor yoga at IM East', location: 'IM East · Multipurpose room', address: '804 E. Shaw Lane', locationUrl: 'https://recsports.msu.edu/facilities/im-east', time: '9:00–10:00 AM', label: 'Wellness', color: 'green', description: 'Sample yoga session in the IM East multipurpose room. IM East requires a recreation membership and an MSU ID or Rec Sports access card.' },
  { id: 'campus-3', kind: 'campus', type: 'Clubs', date: '2026-12-04', start: '1500', end: '1700', title: 'Art club meetup', subtitle: 'Sketching and student art', location: 'Kresge Art Center', address: '600 Auditorium Road', locationUrl: 'https://art.msu.edu/galleries/kresge-art-center-gallery/', time: '3:00–5:00 PM', label: 'Student club', color: 'purple', description: 'Sample art club meetup at Kresge Art Center. Bring a sketchbook to draw and discuss student artwork.' },
].map(e => ({ ...e, day: e.date.slice(8), month: new Date(`${e.date}T12:00`).toLocaleString('en-US', { month: 'short' }).toUpperCase() }));

export const eventFilters = { resources: ['All events', 'Career fairs', 'Workshops'], campus: ['All events', 'Social', 'Wellness', 'Clubs'], saved: ['All events', 'Career', 'Campus'] };

export function calendarLink(e) {
  const d = e.date.replaceAll('-', '');
  const params = new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates: `${d}T${e.start}00/${d}T${e.end}00`, ctz: 'America/Detroit', location: `${e.location}, ${e.address}, East Lansing, MI`, details: 'Sample event from the MSU Career Assistant prototype.' });
  return `https://calendar.google.com/calendar/render?${params}`;
}

// Posting status: is the job real and still open? (Helps students avoid ghost and fake postings.)
// In the real invention this would be checked automatically against each company's careers page.
// These results are sample data for the prototype.
export const postingStatus = {
  open: { label: 'Actively hiring', detail: j => `Verified open on the company’s careers page ${j.posting.checked}.` },
  closing: { label: 'Closing soon', detail: j => `Still open, but applications close ${j.posting.deadline}. Checked ${j.posting.checked}.` },
  filled: { label: 'Position closed', detail: j => `Confirmed closed: the company’s careers page shows this job is no longer accepting applications (checked ${j.posting.checked}). Don’t apply to this one.` },
  unverified: { label: 'Can’t verify', detail: j => `We couldn’t find this job on the company’s own website (checked ${j.posting.checked}). It might be a ghost or fake posting. Ask Career Services before applying.` },
};

// Where an internship's QR code points. Add a real posting link to a job as `postingUrl`;
// until then, the QR code searches MSU's Handshake for that role title.
export function jobLink(job) {
  return job.postingUrl || `https://msu.joinhandshake.com/stu/postings?query=${encodeURIComponent(job.title)}`;
}

export const ALUMNI_LINK = 'https://www.linkedin.com/school/michigan-state-university/people/';

export const voicePrompts = [
  { text: '“Can you find internships in healthcare?”', to: 'jobs', field: 'healthcare' },
  { text: '“Can I practice for an interview?”', to: 'mock' },
  { text: '“Can you help with my resume?”', to: 'resume' },
  { text: '“Find alumni in my field”', to: 'alumni' },
  { text: '“When are the career events?”', to: 'calendar' },
  { text: '“What’s happening on campus?”', to: 'campus' },
];
