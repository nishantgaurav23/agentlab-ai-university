# Conversation coverage index

This curriculum consolidates the main requirements developed throughout the conversation. Earlier 90-day, six-month, nine-month and twelve-month plans are superseded by this 78-week roadmap, not additional assignments. Earlier versions remain in the archive. Resource entries not mapped directly to weekly study remain in the supplementary library. No claim is made that every external link, course offering or preprint has been revalidated.

## Original four questions

| Requirement | Core weeks | Projects / evidence |
|---|---|---|
| VLM post-training, SFT/distillation/PPO/GRPO, rewards, verifiers, long-horizon credit and distributed rollouts | 9–17 | E03–E05, B02; actual checkpoints, held-out outcomes, scaling |
| Sandboxes and GUI trajectories, deterministic reset, verification, diagnosis | 7–8, 13–17 | E04/E05, B02; BrowserGym, WorkArena, OSWorld; desktop/mobile extension W46 |
| Runtime orchestration, memory, planning, cross-device, unseen-UI adaptation | 5–8, 24 | E02, B02/B06; W38, W45–47 for depth |
| Open-source, efficient local AI, benchmarks, publications, individual contributions | 26, 48, 62, 78 | Dedicated original-question tracker and publication studio |

## Uploaded PDF: How to Break Into AI Engineering, 2026 edition

The guide's core five tracks (pp. 9–18) and data-scientist roadmap (pp. 30–33) are incorporated: model fundamentals and prompting (W1), retrieval from scratch and production RAG (W2–3,18), tool use and MCP (W5–8), vLLM and GPU economics (W14–17,21,39–42), RAGAS/DeepEval/security/red teaming (W22–23), early FastAPI/Docker and deployment (W1,19–20,25). The PDF's suggested resources (Raschka, Labonne, RAG Techniques, Anthropic courses, HF agents, smolagents, LangChain Academy, vLLM, mini-sglang, LeetCUDA, llm-compressor, RAGAS, DeepEval, PyRIT, DeepTeam, Langfuse, MLOps Zoomcamp and AI Engineering) are included. Checkpoints and project-first practice are retained. Unlike the guide's application-engineering scope, this curriculum intentionally keeps multimodal post-training and interactive RL as P0 because of the original research questions.

## ByteByteGo public syllabi: free alternative map

| Paid syllabus | Target weeks | Free/public learning sources in resource library |
|---|---|---|
| Production AI Systems | 1–3, 14–25 | CMU ML in Production; FSDL; Cosmic Python; Docker; MLflow; Google Rules of ML; SRE canarying; AWS Builders' Library; model cards; row-level security |
| AI Engineering Fundamentals | 1–12, 18,24 | Stanford CS336, CS329Z; CMU AI Agents; HF; ReAct/Reflexion/ReWOO; decoding; GraphRAG/RAFT; GRPO and reasoning |
| AI Cost Optimization | 6,17,21,47 | vLLM, LiteLLM, Langfuse, FrugalGPT, RouteLLM, Chroma context rot, LLMLingua, provider pricing and cache documentation |
| Build with Claude Code | 7,25,45 | Anthropic public courses; CS146S; AGENTS.md; skills, hooks, permissions, subagents; git worktree; Spec Kit; Mini-SWE-Agent and OpenHands |
| AI Evals in Practice | 3,8,22–23,25 | Hamel/Shreya; Anthropic agent evals; RAGAS, DeepEval, Inspect AI; LLM judge agreement, kappa, McNemar, paired bootstrap, multiple comparisons, Promptfoo, Hypothesis |
| Human Practices Behind Trustworthy Software | 1,25,69,77 | CS190 and CS146S; Cosmic Python; Google Engineering Practices; TDD; ADR; Kent Beck; SRE; DORA/SPACE |
| Rebuild YouTube with AI | 2–4,8,27–29,56–57 | pgvector, CMU DB and multimodal lectures, CLIP, Playwright, Midscene, Full Stack Open, Next.js, FFmpeg; apply to research product, not compulsory clone |

## Curriculum topics retained

- LLMs, attention/tokenization/decoding, prompt/context/harness/loop/graph/tool/skills/memory engineering; explicit state, bounded feedback, tool permissions, specification and testing; MCP, A2A, DSPy, durable execution.
- Information retrieval, sparse/dense/hybrid retrieval, reranking, RAG fusion, knowledge representation, GraphRAG, RDF/OWL/SPARQL, entity linking, temporal graphs, GNNs and NLQ-to-SQL.
- CNN/ViT/CLIP/DINO, VLM grounding, OCR/doc intelligence, object detection and segmentation, industrial anomalies, 3D vision, temporal sign recognition and diffusion; speech signal processing, ASR, CTC/Conformer/Whisper, code-switching, streaming, VAD/diarization/TTS, audio-visual and bioacoustic learning.
- Data ingestion, data contracts/lineage, contamination, Auto QC, expert trajectories, data flywheels; MDP/POMDP, PPO/GRPO, distillation, DPO, reward shaping, online RL, credit assignment, continual adaptation.
- AI high/low-level design, interfaces, model routing, caching, databases, queues, RPC, concurrency, fault tolerance; CUDA/GPU, parallelism, DDP/FSDP/ZeRO/NCCL, vLLM/SGLang, local/edge AI, Kubernetes, Terraform, GCP and AWS, IAM and FinOps.
- Evaluation, human-judge calibration, golden datasets, regression and release gates, observability, security/privacy/fairness, human oversight, cost/quality/latency and product impact.
- Scientific thinking throughout: first principles, falsifiable hypotheses, baselines, controlled comparisons, confidence intervals, uncertainty, failure analysis, negative results and reproducibility. Broader mathematics, causal inference, ML theory, forecasting, recommendations, optimization, HCI and leadership in P1/P2.

## Research and business projects

E01–E07 retain knowledge engine, harness, VLM post-training, sandboxes, inference, cloud gateway and evaluation projects. B01–B03 are financial reconciliation, enterprise computer-use and autonomous data scientist. B04–B09 add industrial vision, multilingual speech, adaptive agents, risk-aware cost engineering, supply chain and electives. All are proposed research prototypes, not completed systems. The research library preserves ten candidate paper topics and recent conference starting points, including NeurIPS MLR/MLRC-Bench, ICML VinePPO/QLASS/Agent Workflow Memory, CVPR visual grounding, MVTec AD 2 and Indic speech. Kaggle resources include Google Universal Image Embedding, ASL, Speech Commands, landmark recognition, M5, Severstal, BirdCLEF, Image Matching, RNA 3D Folding and math reasoning. Historical competition and dataset access varies. Follow official proceedings and run a fresh novelty search before publication.

## Certification verification snapshot (27 Nov 2026)

- Google Professional Agentic Architect: https://cloud.google.com/learn/certification/agentic-architect — $200 exam plus tax, two-part assessment, 1-year validity, recommended experience is not a formal prerequisite.
- Claude Architect Foundations: https://anthropic-partners.skilljar.com/page/faq-certifications — $125, partner eligibility; Professional $175, separate exam. Public Claude courses are not the formal architect credential.
- AWS GenAI Developer Professional: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ — $300, recommended production and GenAI experience.
- NVIDIA: https://www.nvidia.com/en-us/learn/certification/ — catalog lists professional LLM and agentic exams ($200), associate multimodal ($125); verify registration availability.
- Google ML Engineer: https://cloud.google.com/learn/certification/machine-learning-engineer — check recommended experience, guide and exam readiness.

The other credential paths are elective references; verify current availability, fees and access with providers before registration. No certification is required to complete the learning roadmap, and course completion does not equal professional certification.
