# HireSense testing checklist

## Setup
- [ ] `npm install` completes successfully on Node.js 18+.
- [ ] `npm run dev` starts Vite and the Express API.
- [ ] `/api/health` returns `status: ok`.

## Analyzer
- [ ] Analyze with the sample data; a score, matched skills, missing skills and suggestions appear.
- [ ] Submit empty or too-short fields; the form blocks submission or shows validation feedback.
- [ ] Edit either text area and rerun analysis; results update.
- [ ] Reset clears text, file label, errors and results.
- [ ] Try a resume with no detected role skills; empty states display cleanly.

## File upload
- [ ] Upload a text-based PDF and confirm extracted text appears.
- [ ] Upload a DOCX and confirm extracted text appears.
- [ ] Upload a TXT file and confirm its contents appear.
- [ ] Try an unsupported file type and a file larger than 5 MB; a helpful error appears.
- [ ] Try a scanned/image-only PDF; the app explains that readable text is required.

## Accessibility and responsive UI
- [ ] Navigate links, fields and buttons using Tab and Shift+Tab.
- [ ] Focus indicators remain visible.
- [ ] Mobile navigation opens and closes on a narrow viewport.
- [ ] Layout works at 375px, 768px and desktop widths.
- [ ] Reduced-motion preference disables nonessential animation.

## Optional AI mode
- [ ] With a valid server-side `GEMINI_API_KEY`, AI feedback is returned.
- [ ] With no key or a provider error, the app falls back to demo analysis.
- [ ] Confirm `.env` is ignored by Git and no key appears in browser source or commits.
