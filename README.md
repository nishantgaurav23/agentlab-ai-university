# AgentLab — Personal AI University, 18 months

A local-first interactive curriculum covering 78 weeks, with 26 weeks each in P0 (mandatory AI core), P1 (advanced AI), and P2 (elective scientific and technical depth). At 20 hours/week, the planning budget is 1,560 hours. The default start date is 30 November 2026; change it in Coverage & settings. The 78-week default ends 28 May 2028. This is a weekly planning approximation, not a rigid calendar-month schedule.

## Start studying

1. Extract the ZIP. Open `index.html` in your browser, keeping `data.js` and `app.js` in the same directory. If your browser restricts local file storage, serve the directory locally with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Click **Open module** on the dashboard. The roadmap defaults to P0. Start with W01, use the resource links selectively, and record the practical deliverable and exit test. Expand the supplementary reading and daily checklist as needed.
3. Change each module's status, check the milestones, record actual hours, notes, understanding, revision date and implementation evidence. The project, research, certification and original-question workspaces have separate checklists and evidence fields.
4. Reserve a weekly block for research discovery and scientific reflection inside the existing 20-hour budget. Use the research studio to prioritize R01 and R02 (or a lower-compute alternative). Do not pursue all paper ideas simultaneously.
5. Export JSON backups regularly in **Coverage & settings**. Restore a backup on another device or domain. Export CSV to inspect the weekly roadmap in a spreadsheet.

## Host on GitHub Pages (free static hosting)

Create a repository, for example `agentlab-ai-university`. Upload the **contents** of this directory (`index.html`, `app.js`, `data.js`, `README.md`, `COVERAGE.md`, `legacy/`). In repository Settings → Pages, choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save. GitHub will show your site URL. Keep all source files together; no npm, database, API key or build step is needed.

The website source is public if hosted in a public repository. Your progress is stored locally in the browser, not in GitHub. Do not commit your private exported JSON, credentials, confidential data, or personal notes to a public repository. Local storage is not encrypted storage and can be cleared by the browser. Use backups for portability. There is no account-based synchronization or GitHub writeback. A hosted URL and an opened local file use different storage origins. Legacy V3 and V2 are retained under `legacy/`; progress is not automatically migrated to the new data schema.

## Scope and priorities

- P0: six months, 520 planned hours. Core AI technologies, implementation and evidence for the four original questions. Three business workloads reuse seven shared engineering components. Build working vertical slices, not ten unrelated enterprise systems.
- P1: six additional months, 520 planned hours. Modern computer vision and speech, advanced reinforcement learning, efficient inference and graph/agent research. Select a research specialization rather than expanding every prototype to production scale.
- P2: six additional months, 520 planned hours. Elective scientific foundations, advanced AI, decision science, independent investigations and portfolio refinement.
- Exams are separate from competence. Complete the official learning objectives and relevant labs; book paid exams only when ready and eligible. Google Professional Agentic Architect is a high-priority target, AWS GenAI Developer Professional or Google ML Engineer a second target, NVIDIA an optional third. Anthropic formal certification is partner-restricted as of 27 November 2026; public courses can be studied independently. Provider rules and fees can change.
- Two defensible manuscripts are the target by month 12, with one stretch manuscript by month 18. Novelty, submission deadlines and acceptance must be independently checked. The research ideas are not validated novel contributions.
- GPU, hosted model, and cloud usage may incur costs; CPU/small-model alternatives are suggested. Mark GPU-dependent tasks blocked when necessary, and never represent simulation as measured multi-GPU training. Review licenses and Kaggle terms before using or redistributing data. Use public or consented data; avoid actual financial transactions and real enterprise actions in experiments.
- Course links often lead to schedules, slides, repositories or documentation, rather than direct videos. Some courses, books, certificates or labs have restricted or paid access. Resources were consolidated from earlier discussion and selected fresh official checks, not exhaustively link-tested. Use supplementary reading only as required.

## Files

`index.html`: interface and styles. `data.js`: all modules, resource links, projects, papers, credentials and original-question mappings. `app.js`: tracking, filters, backup, journal and progress logic. `COVERAGE.md`: curriculum audit and source crosswalk. `legacy/`: prior V3 and V2 trackers and content, kept for reference. The uploaded PDF is not republished; refer to your original copy.
