import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BriefcaseBusiness, Check, ChevronRight, CircleHelp, FileText, Gauge, Github, Linkedin, LoaderCircle, LockKeyhole, Menu, Radar, Sparkles, Target, UploadCloud, X } from 'lucide-react';
import './style.css';

const examples = {
  resume: \`Rashi Dolekar
Computer Science Engineering Student | AI & Machine Learning

SUMMARY
Computer Science student interested in frontend development and practical AI applications. Enjoy building clean, responsive web experiences and learning modern development tools.

SKILLS
HTML, CSS, JavaScript, React, Python, C, Git, GitHub, SQL

PROJECTS
Catpucchino — Cat Café Website
Built a responsive multi-section website using HTML, CSS and JavaScript. Added mobile navigation, menu filtering and a demo reservation interaction.

StudyOS — Student Productivity Dashboard
Developed a responsive dashboard with task planning, subject progress, focus timer and browser-based local storage.

EDUCATION
B.Tech Computer Science Engineering — AI & Machine Learning\`,
  job: \`Frontend Developer Intern
We are looking for a curious developer to help build responsive web applications.

Requirements:
- Strong understanding of HTML, CSS and JavaScript
- Hands-on experience with React and TypeScript
- Familiarity with Git and GitHub workflows
- Understanding of REST APIs and responsive design
- Basic knowledge of testing and accessibility
- Good communication and problem solving skills

Nice to have: Node.js, Tailwind CSS, Vite and experience working in an Agile team.\`
};

function App() {
  const [resume, setResume] = useState('');
  const [job, setJob] = useState('');
  const [fileName, setFileName] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [health, setHealth] = useState(null);
  React.useEffect(() => { fetch('/api/health').then(r => r.json()).then(setHealth).catch(() => setHealth({status:'offline'})); }, []);

  async function uploadFile(file) {
    if (!file) return;
    setError(''); setFileName(file.name);
    const form = new FormData(); form.append('resume', file);
    try {
      const response = await fetch('/api/extract', { method: 'POST', body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Upload failed.');
      setResume(data.text);
    } catch (e) { setError(e.message); setFileName(''); }
  }
  async function analyze(e) {
    e.preventDefault(); setError(''); setResult(null); setBusy(true);
    try {
      const response = await fetch('/api/analyze', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({resume,jobDescription:job}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Analysis failed.');
      setResult(data); setTimeout(() => document.getElementById('results')?.scrollIntoView({behavior:'smooth',block:'start'}), 80);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  const loadExample = () => { setResume(examples.resume); setJob(examples.job); setFileName('Sample resume loaded'); setResult(null); setError(''); };
  const reset = () => { setResume(''); setJob(''); setFileName(''); setResult(null); setError(''); };

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><Radar size={19}/></span>hire<span>sense</span><i>.</i></a><nav className={mobileOpen?'nav open':'nav'}><a href="#how">How it works</a><a href="#analyzer">Analyzer</a><a href="#about">About</a><a className="nav-cta" href="#analyzer">Try it free <ArrowUpRight size={15}/></a></nav><button className="menu-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen?<X/>:<Menu/>}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot"/> YOUR NEXT MOVE, WITH CLARITY</div><h1>Make your resume<br/>work <em>smarter.</em></h1><p className="hero-text">Know where you stand before you apply. Get a clear, practical view of how your resume aligns with the role you want.</p><div className="hero-actions"><a className="primary-btn" href="#analyzer">Analyze my resume <ArrowUpRight size={17}/></a><a className="text-link" href="#how">See how it works <ChevronRight size={16}/></a></div><div className="trust-row"><div className="avatar-stack"><span>R</span><span>J</span><span>A</span></div><p><strong>Built for thoughtful applications</strong><br/>Private by design · No account needed</p></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="scan-card"><div className="scan-top"><span><Sparkles size={14}/> MATCH OVERVIEW</span><span className="live-tag">LIVE PREVIEW</span></div><div className="score-wrap"><div className="score-ring"><div><strong>82</strong><small>/100</small></div></div><div className="score-copy"><b>Strong potential</b><span>Role alignment</span><small>Example score</small></div></div><div className="mini-line"/><div className="skill-preview"><div><span>React</span><b>Matched</b></div><div><span>JavaScript</span><b>Matched</b></div><div><span>TypeScript</span><i>To build</i></div></div><div className="scan-footer"><Sparkles size={14}/> Your next step starts here</div></div><div className="floating-chip chip-top"><span className="chip-icon"><Target size={15}/></span><div><b>Skill clarity</b><small>See what’s missing</small></div></div><div className="floating-chip chip-bottom"><span className="chip-icon violet"><FileText size={15}/></span><div><b>Actionable feedback</b><small>Not vague advice</small></div></div><div className="hero-star star-a">✳</div><div className="hero-star star-b">✦</div></div></section>
      <section className="metrics"><div><strong>01</strong><span>Understand your match</span></div><div><strong>02</strong><span>Spot skill gaps</span></div><div><strong>03</strong><span>Plan your next step</span></div><div className="metrics-note"><LockKeyhole size={14}/> Your text is processed by this app's server and is not saved to a database.</div></section>
      <section className="analyzer-section" id="analyzer"><div className="section-heading"><div><div className="eyebrow">THE RESUME CHECK</div><h2>Bring the role.<br/><em>We’ll bring the clarity.</em></h2></div><p>Paste your resume and the job description. We’ll compare the skills, highlight gaps and give you a useful starting point.</p></div>
        <form className="analyzer-grid" onSubmit={analyze}><div className="input-panel"><div className="panel-heading"><div className="panel-icon"><FileText size={18}/></div><div><h3>Your resume</h3><p>Paste text or upload a document</p></div><span className="step-number">01</span></div><label className="upload-zone" htmlFor="resume-file"><UploadCloud size={22}/><strong>Drop your resume here</strong><span>or <u>browse files</u> · PDF, DOCX, TXT · max 5 MB</span><input id="resume-file" type="file" accept=".pdf,.docx,.txt,application/pdf" onChange={e=>uploadFile(e.target.files?.[0])}/></label>{fileName&&<div className="file-status"><Check size={14}/>{fileName}</div>}<label className="field-label" htmlFor="resume-text">Resume text</label><textarea id="resume-text" value={resume} onChange={e=>setResume(e.target.value)} placeholder="Paste your resume here — include your summary, skills, projects and experience..." required minLength={80}/><div className="text-count">{resume.length.toLocaleString()} characters</div></div>
        <div className="input-panel"><div className="panel-heading"><div className="panel-icon violet-bg"><BriefcaseBusiness size={18}/></div><div><h3>Target job</h3><p>Paste the job description</p></div><span className="step-number">02</span></div><div className="job-callout"><Sparkles size={16}/><span>Tip: Include the responsibilities and requirements for a more useful comparison.</span></div><label className="field-label" htmlFor="job-text">Job description</label><textarea id="job-text" className="job-textarea" value={job} onChange={e=>setJob(e.target.value)} placeholder="Paste the job description here — responsibilities, required skills and qualifications..." required minLength={50}/><div className="text-count">{job.length.toLocaleString()} characters</div><div className="privacy-note"><LockKeyhole size={14}/> Your resume is not stored in a database.</div></div>
        <div className="form-actions"><button className="sample-btn" type="button" onClick={loadExample}>Load sample data</button><button className="analyze-btn" type="submit" disabled={busy||resume.trim().length<80||job.trim().length<50}>{busy?<><LoaderCircle className="spin" size={17}/> Analyzing...</>:<>Analyze my match <ArrowUpRight size={17}/></>}</button><button className="reset-btn" type="button" onClick={reset}>Reset</button></div>
        {error&&<div className="error-message" role="alert"><CircleHelp size={16}/>{error}</div>}
        </form>
      </section>
      {result&&<section className="results-section" id="results"><div className="results-heading"><div><div className="eyebrow">YOUR ANALYSIS</div><h2>A clearer picture<br/><em>starts here.</em></h2></div><span className="mode-pill">{result.mode==='ai'?'✦ AI-assisted analysis':'● Demo analysis'}</span></div><div className="results-grid"><div className="result-score"><span className="result-label">ROLE ALIGNMENT SCORE</span><div className="big-score">{result.score}<small>/100</small></div><div className="score-bar"><span style={{width:\`\${result.score}%\`}}/></div><p>{result.summary}</p><small className="disclaimer">An indicative keyword and structure estimate, not a prediction of hiring outcomes.</small></div><div className="result-skills"><div className="skill-column"><h3><Check size={16}/> Skills found</h3>{(result.matchedSkills||[]).length?result.matchedSkills.map(s=><span className="skill-tag matched" key={s}>{s}</span>):<p className="empty-state">No overlapping keywords detected yet.</p>}</div><div className="skill-column"><h3><Target size={16}/> Skills to address</h3>{(result.missingSkills||[]).length?result.missingSkills.map(s=><span className="skill-tag missing" key={s}>{s}</span>):<p className="empty-state">No missing role keywords detected.</p>}</div></div><div className="suggestions-card"><h3><Sparkles size={17}/> Your next best moves</h3><ol>{(result.suggestions||[]).map((s,i)=><li key={i}><span>{String(i+1).padStart(2,'0')}</span>{s}</li>)}</ol>{result.strengths?.length>0&&<><h3 className="extra-heading">What already stands out</h3><ul>{result.strengths.map((s,i)=><li key={i}>{s}</li>)}</ul></>}{result.interviewTopics?.length>0&&<><h3 className="extra-heading">Topics to prepare</h3><ul>{result.interviewTopics.map((s,i)=><li key={i}>{s}</li>)}</ul></>}</div></div><div className="results-footnote">{result.aiNote||'Demo mode uses local keyword matching. Add a Gemini API key on your own server for AI-generated coaching.'}</div></section>}
      <section className="how-section" id="how"><div className="eyebrow">A SIMPLE PROCESS</div><h2>Less guessing.<br/><em>More direction.</em></h2><div className="how-grid"><article><span>01</span><div className="how-icon"><FileText/></div><h3>Bring your resume</h3><p>Paste your resume or upload a PDF, DOCX or TXT file.</p></article><article><span>02</span><div className="how-icon"><Target/></div><h3>Choose a role</h3><p>Add the job description you’re preparing to apply for.</p></article><article><span>03</span><div className="how-icon"><Gauge/></div><h3>Get your direction</h3><p>Review matched skills, missing keywords and practical next steps.</p></article></div></section>
      <section className="closing" id="about"><div className="closing-orb">✳</div><div><div className="eyebrow">YOUR CAREER, YOUR NEXT CHAPTER</div><h2>Apply with<br/><em>more intention.</em></h2><p>Good applications start with knowing what to improve. Make your next move count.</p><a className="primary-btn" href="#analyzer">Start your analysis <ArrowUpRight size={17}/></a></div></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-mark"><Radar size={18}/></span>hire<span>sense</span><i>.</i></a><p>Built to make career preparation feel a little clearer.</p><div className="footer-links"><a href="https://github.com" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="#top">Back to top ↑</a></div><small>© 2026 HireSense. An independent portfolio project.</small></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
