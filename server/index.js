import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const skillBank = [
  'javascript','typescript','react','node.js','express','python','java','c++','sql','postgresql','mongodb','html','css','tailwind','git','github','rest api','graphql','docker','aws','azure','machine learning','deep learning','data analysis','pandas','numpy','scikit-learn','tensorflow','pytorch','figma','agile','communication','problem solving','leadership','excel','power bi','tableau','linux','testing','jest','vite','next.js'
];
const normalize = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
const extractSkills = (text) => skillBank.filter(skill => new RegExp(`(^|[^a-z0-9+#.])${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9+#.]|$)`, 'i').test(text));
function localAnalysis(resume, job) {
  const resumeSkills = extractSkills(resume);
  const jobSkills = extractSkills(job);
  const matched = jobSkills.filter(s => resumeSkills.includes(s));
  const missing = jobSkills.filter(s => !resumeSkills.includes(s));
  const coverage = jobSkills.length ? Math.round(matched.length / jobSkills.length * 100) : 0;
  const structureTerms = ['experience','education','project','skills'];
  const structureCount = structureTerms.filter(t => normalize(resume).includes(t)).length;
  const score = Math.min(98, Math.round(coverage * 0.78 + structureCount * 4 + Math.min(10, Math.floor(resume.length / 700))));
  const suggestions = [];
  if (!normalize(resume).includes('impact') && !/\b(increased|reduced|improved|built|developed|created)\b/i.test(resume)) suggestions.push('Add measurable outcomes to project and experience bullets. Start with a strong action verb and include the result.');
  if (!normalize(resume).includes('project')) suggestions.push('Add a Projects section with 2–3 relevant projects, your role, tools used and what you built.');
  if (!normalize(resume).includes('github') && /developer|engineer|software|frontend|backend/i.test(job)) suggestions.push('Include a GitHub or portfolio link so reviewers can inspect your work.');
  if (resume.length < 900) suggestions.push('Your resume text looks brief. Add relevant coursework, projects, internships or technical details where appropriate.');
  if (missing.length) suggestions.push(`Prioritise evidence for ${missing.slice(0, 4).join(', ')}. Build a small project or add a truthful example demonstrating each skill.`);
  if (!suggestions.length) suggestions.push('Your resume covers many of the role keywords. Improve clarity by quantifying outcomes and tailoring the top summary to this role.');
  return { score, matchedSkills: matched, missingSkills: missing, resumeSkills, jobSkills, suggestions, summary: `Your resume matches ${matched.length} of ${jobSkills.length} detected role skills. This is a keyword-based estimate, not a hiring prediction.`, mode: 'demo' };
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok', aiEnabled: Boolean(process.env.GEMINI_API_KEY) }));
app.post('/api/extract', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Choose a PDF, DOCX or TXT resume first.' });
    const name = req.file.originalname.toLowerCase();
    let text = '';
    if (name.endsWith('.pdf')) text = (await pdfParse(req.file.buffer)).text;
    else if (name.endsWith('.docx')) text = (await mammoth.extractRawText({ buffer: req.file.buffer })).value;
    else if (name.endsWith('.txt')) text = req.file.buffer.toString('utf8');
    else return res.status(415).json({ error: 'Unsupported file. Please upload PDF, DOCX or TXT.' });
    if (!text.trim()) return res.status(422).json({ error: 'No readable text found. Try a text-based PDF or paste your resume instead.' });
    res.json({ text: text.slice(0, 18000), filename: req.file.originalname });
  } catch (error) { res.status(400).json({ error: 'Could not read this file. Try another file or paste your resume text.' }); }
});
app.post('/api/analyze', async (req, res) => {
  const { resume, jobDescription } = req.body || {};
  if (typeof resume !== 'string' || typeof jobDescription !== 'string' || resume.trim().length < 80 || jobDescription.trim().length < 50) {
    return res.status(400).json({ error: 'Add a resume (at least 80 characters) and a job description (at least 50 characters).' });
  }
  const result = localAnalysis(resume.slice(0, 18000), jobDescription.slice(0, 12000));
  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `You are a careful career coach. Compare this resume to this job description. Return valid JSON only with keys: summary (2 sentences), strengths (array of 3 concise strings), suggestions (array of 4 actionable strings), interviewTopics (array of 3 strings). Do not invent experience or claim the candidate is guaranteed to be hired.
RESUME:
${resume.slice(0, 12000)}
JOB DESCRIPTION:
${jobDescription.slice(0, 8000)}`;
      const response = await model.generateContent(prompt);
      const raw = response.response.text().replace(/^```json\s*/i, '').replace(/```$/, '').trim();
      const ai = JSON.parse(raw);
      return res.json({ ...result, ...ai, mode: 'ai' });
    } catch (error) {
      return res.json({ ...result, aiNote: 'AI feedback was unavailable, so the built-in analysis was used.' });
    }
  }
  res.json(result);
});

app.use(express.static(path.join(__dirname, '../dist')));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`HireSense API running at http://localhost:${port}`));
