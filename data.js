window.AGENTLAB={
 "weeks": [
  {
   "id": "W01",
   "week": 1,
   "phase": "P0",
   "domain": "LLM",
   "topic": "LLM architecture, QKV, tokenization, decoding, structured outputs; AI HLD/LLD and math diagnostic",
   "refs": [
    "cs336",
    "raschka",
    "transformer",
    "fastapi",
    "cs190",
    "cs146"
   ],
   "lab": "Typed model adapter, Docker API, tests, architecture decision record; financial evidence workload",
   "gate": "Derive attention; demonstrate schema validation, timeout and reproducible API call",
   "hours": 20,
   "prereq": "Python, ML diagnostic",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "A364",
    "L350",
    "A385",
    "A387",
    "A419",
    "X020",
    "A420",
    "A421",
    "A432",
    "X000",
    "X001",
    "X002",
    "X003",
    "X005",
    "X034",
    "X037",
    "UDC004"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W02",
   "week": 2,
   "phase": "P0",
   "domain": "Data",
   "topic": "Data engineering, parsing, chunking, ETL, lineage, deduplication and contamination",
   "refs": [
    "dcai",
    "zoom",
    "datacards",
    "ragtech",
    "pgvector"
   ],
   "lab": "Build incremental financial document ingestion with source provenance and versioned splits",
   "gate": "Reindex modified documents; show no leakage and trace a chunk to source",
   "hours": 20,
   "prereq": "W01",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A380",
    "A382",
    "A383",
    "A411",
    "X008",
    "UDC011"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W03",
   "week": 3,
   "phase": "P0",
   "domain": "RAG",
   "topic": "BM25, dense retrieval, HNSW, RRF, reranking, RAGAS, citation evaluation",
   "refs": [
    "cs276",
    "ir",
    "beir",
    "rag",
    "dpr",
    "hnsw",
    "colbert",
    "ragas"
   ],
   "lab": "Benchmark financial evidence retrieval on held-out multi-document questions",
   "gate": "Report recall@k, MRR, nDCG, faithfulness and paired uncertainty",
   "hours": 20,
   "prereq": "W02",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "A412",
    "A433",
    "X007",
    "X040",
    "X063",
    "X064",
    "X071",
    "UDC004"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W04",
   "week": 4,
   "phase": "P0",
   "domain": "Vision",
   "topic": "CNN, ResNet, ViT, CLIP, VLM, OCR, visual grounding",
   "refs": [
    "cs231n",
    "cmumm",
    "vit",
    "clip",
    "llava",
    "qwen",
    "resnet"
   ],
   "lab": "Train or fine-tune image classifier; compare visual retrieval and screenshot grounding",
   "gate": "Held-out error analysis with confusion matrix and localization metric",
   "hours": 20,
   "prereq": "W03",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A367",
    "A429",
    "A430",
    "X013",
    "X077",
    "X078",
    "X079",
    "UDC004",
    "UDC007"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W05",
   "week": 5,
   "phase": "P0",
   "domain": "Agents",
   "topic": "Tool calls, MCP, ReAct, planning, structured contracts, permissions",
   "refs": [
    "cs329",
    "cmuagent",
    "mcp",
    "react",
    "tools",
    "hfagents"
   ],
   "lab": "Create read-only SQL and retrieval tools for financial and research agents",
   "gate": "Validate arguments, permission denial and recovery from tool timeout",
   "hours": 20,
   "prereq": "W04",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "L351",
    "A385",
    "A415",
    "A417",
    "X004",
    "X014",
    "X015",
    "X032",
    "X033",
    "X036",
    "UDC001",
    "UDC002",
    "UDC005"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W06",
   "week": 6,
   "phase": "P0",
   "domain": "Context",
   "topic": "Context assembly, isolation, compaction, caching, episodic and semantic memory",
   "refs": [
    "context",
    "lost",
    "chroma",
    "memgpt",
    "reflexion"
   ],
   "lab": "Implement context manager with retrieval and token budgets",
   "gate": "Compare full versus selective context at fixed model and task budget",
   "hours": 20,
   "prereq": "W05",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "X045",
    "A393",
    "A394",
    "UDC001",
    "UDC002",
    "UDC005"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W07",
   "week": 7,
   "phase": "P0",
   "domain": "Harness",
   "topic": "Harness, loop engineering, skills, hooks, specs, bounded retries, stop conditions",
   "refs": [
    "harness",
    "longharness",
    "loop",
    "skills",
    "agentsmd",
    "smol",
    "cs146"
   ],
   "lab": "Build resumable agent harness with watchdog and independent verification",
   "gate": "Inject stalled loop and process crash; demonstrate safe termination and resume",
   "hours": 20,
   "prereq": "W06",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "A373",
    "A374",
    "A376",
    "A403",
    "X016",
    "X025",
    "X028",
    "X029",
    "X030",
    "X031",
    "UDC001",
    "UDC005"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W08",
   "week": 8,
   "phase": "P0",
   "domain": "Sandbox",
   "topic": "State graphs, DAGs, fan-out/fan-in, Playwright, deterministic resets, verifiers",
   "refs": [
    "langgraph",
    "temporal",
    "browsergym",
    "workarena",
    "osworld",
    "playwright"
   ],
   "lab": "Build enterprise procurement exception sandbox and trajectory recorder",
   "gate": "Replay seeded states; verifier distinguishes correct and corrupted states",
   "hours": 20,
   "prereq": "W07",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A366",
    "A372",
    "A383",
    "A399",
    "A423",
    "A426",
    "X058",
    "X059",
    "X062",
    "X068",
    "X069",
    "X086",
    "L355",
    "UDC005",
    "UDC006"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W09",
   "week": 9,
   "phase": "P0",
   "domain": "RL",
   "topic": "MDP/POMDP, Bellman equations, Monte Carlo, TD and Q learning",
   "refs": [
    "cs234",
    "sutton",
    "silver",
    "spinning"
   ],
   "lab": "Implement tabular RL and partial-observation toy diagnostic before business environment",
   "gate": "Derive Bellman updates; compare learning curves across seeds",
   "hours": 20,
   "prereq": "W08",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L352",
    "A415",
    "UDC010"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W10",
   "week": 10,
   "phase": "P0",
   "domain": "RL",
   "topic": "REINFORCE, actor critic, GAE, PPO, policy gradients and KL",
   "refs": [
    "cs224r",
    "cs285",
    "ppo",
    "gae",
    "reinforce"
   ],
   "lab": "Train PPO on a controlled sequential decision task",
   "gate": "Unit-test objective; report returns and seed variation",
   "hours": 20,
   "prereq": "W09",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L352",
    "UDC010"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W11",
   "week": 11,
   "phase": "P0",
   "domain": "Training",
   "topic": "Synthetic GUI trajectories, Auto QC, SFT, LoRA, QLoRA, data cards",
   "refs": [
    "uitars",
    "seeclick",
    "lora",
    "qlora",
    "peft",
    "trl"
   ],
   "lab": "Generate verified demonstrations and fine-tune small VLM",
   "gate": "Release adapter, held-out evaluation and split manifest",
   "hours": 20,
   "prereq": "W10",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L350",
    "L356",
    "A380",
    "A410",
    "X085",
    "X090",
    "X091",
    "UDC004"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W12",
   "week": 12,
   "phase": "P0",
   "domain": "Training",
   "topic": "Distillation, DPO, GRPO, reward normalization, process versus terminal reward",
   "refs": [
    "rlhf",
    "deepmath",
    "deepseek",
    "dpo",
    "kd",
    "trl"
   ],
   "lab": "Run small multimodal GRPO or supported grounding RL experiment; compare SFT",
   "gate": "Show actual policy updates, reward and held-out results; distinguish static from interactive RL",
   "hours": 20,
   "prereq": "W11",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A364",
    "L350",
    "L356",
    "A416",
    "X006",
    "X087",
    "X088",
    "X089",
    "X093",
    "UDC004"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W13",
   "week": 13,
   "phase": "P0",
   "domain": "RL",
   "topic": "Interactive online RL, credit assignment, reward hacking and reversible actions",
   "refs": [
    "uitars2",
    "shaping",
    "vine",
    "qlass"
   ],
   "lab": "Connect policy to procurement sandbox; terminal reward baseline",
   "gate": "Record real environment rollouts and reward checks; if GPU unavailable mark blocked",
   "hours": 20,
   "prereq": "W12",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "UDC010"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W14",
   "week": 14,
   "phase": "P0",
   "domain": "Distributed",
   "topic": "RPC, queues, concurrency, idempotency, heartbeats and scheduling",
   "refs": [
    "mitdist",
    "ray",
    "awsbuild"
   ],
   "lab": "Parallel sandbox workers with failure injection and task replay",
   "gate": "Benchmark 1/2/4/8 workers, errors and throughput",
   "hours": 20,
   "prereq": "W13",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A382",
    "A384",
    "X017",
    "X019",
    "X021",
    "X092",
    "UDC003"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W15",
   "week": 15,
   "phase": "P0",
   "domain": "GPU",
   "topic": "GPU memory, CUDA fundamentals, profiling, precision, parallel algorithms",
   "refs": [
    "cs149",
    "cmuparallel",
    "cs336",
    "flash"
   ],
   "lab": "Profile a small model and attention workload",
   "gate": "Explain bottleneck using measured memory and timing",
   "hours": 20,
   "prereq": "W14",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L350",
    "A409"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W16",
   "week": 16,
   "phase": "P0",
   "domain": "Distributed",
   "topic": "DDP/FSDP, ZeRO, NCCL, policy synchronization and distributed checkpoints",
   "refs": [
    "pytorchdist",
    "zero",
    "megatron",
    "verl",
    "hybridflow"
   ],
   "lab": "CPU multi-process DDP then GPU if available; test checkpoint resume",
   "gate": "Separate simulated/CPU evidence from actual multi-GPU evidence",
   "hours": 20,
   "prereq": "W15",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L350",
    "A408",
    "UDC009",
    "UDC003"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W17",
   "week": 17,
   "phase": "P0",
   "domain": "Inference",
   "topic": "vLLM, prefill/decode, KV cache, continuous batching, quantization",
   "refs": [
    "vllm",
    "paged",
    "orca",
    "mini",
    "compress"
   ],
   "lab": "Serve model and benchmark concurrent requests",
   "gate": "Report TTFT, TPOT, P95, tokens/s and memory; document hardware",
   "hours": 20,
   "prereq": "W16",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L350",
    "A409",
    "A418",
    "X011",
    "UDC003"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W18",
   "week": 18,
   "phase": "P0",
   "domain": "Knowledge",
   "topic": "Knowledge graphs, ontology, entity resolution, provenance, Cypher, GraphRAG, NLQ-SQL",
   "refs": [
    "cs520",
    "kg",
    "neo",
    "graphrag",
    "graphragpaper",
    "w3c"
   ],
   "lab": "Financial evidence graph and executable reconciliation constraints",
   "gate": "Compare vector, graph and tool baselines on same queries",
   "hours": 20,
   "prereq": "W17",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "X065",
    "A399",
    "A401",
    "X066",
    "X067"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W19",
   "week": 19,
   "phase": "P0",
   "domain": "Cloud",
   "topic": "GCP Vertex AI, ADK, Cloud Run, IAM, storage, monitoring",
   "refs": [
    "gcp",
    "adk",
    "gcpnotebooks",
    "gcert"
   ],
   "lab": "Deploy authenticated financial or research service on GCP",
   "gate": "Working endpoint, least privilege, telemetry, spending controls and teardown",
   "hours": 20,
   "prereq": "W18",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A368",
    "A371",
    "A406",
    "UDC002",
    "UDC003"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W20",
   "week": 20,
   "phase": "P0",
   "domain": "Cloud",
   "topic": "AWS Bedrock, AgentCore, SageMaker, ECS, S3 and IAM",
   "refs": [
    "aws",
    "awssamples",
    "strands",
    "awslens",
    "awscert"
   ],
   "lab": "Small AWS integration and comparative architecture",
   "gate": "Verify real model call; document equivalent architecture and costs",
   "hours": 20,
   "prereq": "W19",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A368",
    "A369",
    "A370",
    "A407",
    "UDC008",
    "UDC011"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W21",
   "week": 21,
   "phase": "P0",
   "domain": "Systems",
   "topic": "AI HLD/LLD, gateway routing, caching, FinOps, SLOs, rate limits",
   "refs": [
    "mlip",
    "fsdl",
    "litellm",
    "frugal",
    "route",
    "langfuse"
   ],
   "lab": "Cost-aware model gateway reused by three business workloads",
   "gate": "Compare quality/cost/latency at fixed quality threshold; tenant isolation tests",
   "hours": 20,
   "prereq": "W20",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A365",
    "A371",
    "awslens",
    "A381",
    "A384",
    "X045",
    "A387",
    "A414",
    "X038",
    "X042",
    "X043",
    "X044",
    "X046",
    "X047",
    "X048",
    "X049"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W22",
   "week": 22,
   "phase": "P0",
   "domain": "Evaluation",
   "topic": "Golden datasets, human-judge agreement, Cohen kappa, paired bootstrap, causal controls",
   "refs": [
    "hamel",
    "agenteval",
    "inspect",
    "deepeval",
    "mtbench",
    "scipy",
    "causal"
   ],
   "lab": "Calibrate judges and autonomous scientist validity checks",
   "gate": "Report false passes, false fails, paired confidence intervals and failure taxonomy",
   "hours": 20,
   "prereq": "W21",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "A378",
    "A379",
    "A384",
    "A390",
    "A412",
    "A413",
    "mlr",
    "mlrc",
    "A425",
    "A426",
    "X012",
    "X050",
    "X051",
    "X052",
    "X053",
    "X054",
    "X056",
    "X057",
    "X070",
    "UDC001",
    "UDC003",
    "UDC009"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W23",
   "week": 23,
   "phase": "P0",
   "domain": "Security",
   "topic": "OWASP, prompt injection, tool safety, PII, fairness, uncertainty and abstention",
   "refs": [
    "owasp",
    "agentdojo",
    "promptfoo",
    "calibration",
    "nist"
   ],
   "lab": "Threat model and adversarial tests on owned sandbox",
   "gate": "Document tested controls, residual risks and safe failure behavior",
   "hours": 20,
   "prereq": "W22",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A392",
    "X009",
    "X010",
    "L343",
    "L344"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W24",
   "week": 24,
   "phase": "P0",
   "domain": "Agents",
   "topic": "Test-time adaptation, specialist orchestration, skills, unseen UIs",
   "refs": [
    "agents2",
    "voyager",
    "awm",
    "graphiti"
   ],
   "lab": "Compare frozen agent, experience retrieval and skill validation",
   "gate": "Held-out interface variants; no test contamination; equal budgets",
   "hours": 20,
   "prereq": "W23",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A373",
    "A393",
    "UDC006"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W25",
   "week": 25,
   "phase": "P0",
   "domain": "Software",
   "topic": "TDD, coding agents, AGENTS.md, Git worktrees, CI/CD, canary, rollback",
   "refs": [
    "cs146",
    "claudecode",
    "cosmic",
    "pytest",
    "googleeng",
    "sre",
    "actions"
   ],
   "lab": "Release pipeline with eval gates, code review and rollback",
   "gate": "Demonstrate regression blocks release; restore previous version",
   "hours": 20,
   "prereq": "W24",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision. Use a versioned golden set and avoid treating a judge score as ground truth.",
   "supplemental": [
    "L363",
    "A372",
    "A375",
    "A376",
    "A377",
    "A379",
    "A381",
    "A386",
    "A387",
    "A388",
    "A389",
    "A424",
    "X022",
    "X023",
    "X024",
    "X026",
    "X027",
    "X041",
    "X055",
    "X060",
    "X061",
    "X099",
    "UDC001",
    "UDC003",
    "UDC009"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W26",
   "week": 26,
   "phase": "P0",
   "domain": "Research",
   "topic": "Integration, ablations, research writing, reproducibility and original four questions",
   "refs": [
    "neuripscheck",
    "openreview",
    "writing",
    "acm"
   ],
   "lab": "Release three business vertical slices and shared components; draft R01",
   "gate": "Evidence matrix for Q1–Q4; clean reproduction; note unmet compute requirements",
   "hours": 20,
   "prereq": "W25",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A400",
    "A404",
    "A405",
    "mlr",
    "mlrc",
    "A425",
    "A431"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W27",
   "week": 27,
   "phase": "P1",
   "domain": "Vision",
   "topic": "Detection, YOLO, Faster R-CNN, DETR and evaluation",
   "refs": [
    "cs231n",
    "detr",
    "faster",
    "hfcv"
   ],
   "lab": "Train detector on selected public inspection data",
   "gate": "mAP and error slices with reproducible split",
   "hours": 20,
   "prereq": "W26",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A367",
    "A429",
    "A430",
    "A433",
    "X074",
    "X078",
    "X079",
    "UDC007"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W28",
   "week": 28,
   "phase": "P1",
   "domain": "Vision",
   "topic": "Segmentation, U-Net, SAM, masks and domain adaptation",
   "refs": [
    "unet",
    "sam",
    "severstal"
   ],
   "lab": "Defect segmentation with conventional and foundation-model baselines",
   "gate": "IoU/Dice, defect recall and failure examples",
   "hours": 20,
   "prereq": "W27",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A367",
    "UDC007"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W29",
   "week": 29,
   "phase": "P1",
   "domain": "Vision",
   "topic": "Self-supervised embeddings, DINOv2, CLIP, cross-domain retrieval",
   "refs": [
    "dino",
    "googleembed",
    "clip"
   ],
   "lab": "Google Universal Image Embedding reproduction subset",
   "gate": "Recall@k by unseen category; document benchmark restrictions",
   "hours": 20,
   "prereq": "W28",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A367",
    "UDC007"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W30",
   "week": 30,
   "phase": "P1",
   "domain": "Vision",
   "topic": "Industrial anomaly detection, calibration, illumination shift",
   "refs": [
    "mvtec",
    "calibration",
    "patchcore"
   ],
   "lab": "Compare anomaly baselines and selective escalation",
   "gate": "AUROC, AU-PRO, recall at fixed false positives; R06 feasibility",
   "hours": 20,
   "prereq": "W29",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A397",
    "A430",
    "UDC007"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W31",
   "week": 31,
   "phase": "P1",
   "domain": "Speech",
   "topic": "Sampling, FFT, STFT, Mel, MFCC, augmentation",
   "refs": [
    "mit signals",
    "hfaudio",
    "cmuspeech"
   ],
   "lab": "Build audio preprocessing pipeline and inspect spectrograms",
   "gate": "Demonstrate sampling and augmentation effects",
   "hours": 20,
   "prereq": "W30",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A396",
    "A433",
    "X073"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W32",
   "week": 32,
   "phase": "P1",
   "domain": "Speech",
   "topic": "CTC, Conformer, wav2vec2, HuBERT, Whisper",
   "refs": [
    "ctc",
    "conformer",
    "wav2vec",
    "hubert",
    "whisper"
   ],
   "lab": "Fine-tune small ASR on licensed subset",
   "gate": "WER/CER across speakers and noise conditions",
   "hours": 20,
   "prereq": "W31",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A395",
    "A396",
    "isca",
    "A410"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W33",
   "week": 33,
   "phase": "P1",
   "domain": "Speech",
   "topic": "Indic ASR, code switching, entity errors, low-resource adaptation",
   "refs": [
    "indic",
    "indicvoices",
    "commonvoice",
    "owls"
   ],
   "lab": "Hindi-English domain ASR; add critical entity verification",
   "gate": "Compare WER and entity error; speaker-disjoint split",
   "hours": 20,
   "prereq": "W32",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "isca"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W34",
   "week": 34,
   "phase": "P1",
   "domain": "Speech",
   "topic": "Streaming ASR, VAD, diarization, TTS, interruption handling",
   "refs": [
    "espnet",
    "speechbrain",
    "nemo",
    "hfaudio"
   ],
   "lab": "Voice agent on synthetic support workflow with confirmation",
   "gate": "Measure end-to-end latency, incorrect action and clarification rates",
   "hours": 20,
   "prereq": "W33",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A402",
    "isca"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W35",
   "week": 35,
   "phase": "P1",
   "domain": "RL",
   "topic": "Advanced multi-turn GRPO, DAPO, process rewards",
   "refs": [
    "dapo",
    "drgrpo",
    "uitars2",
    "verl"
   ],
   "lab": "Reproduce outcome vs process reward baselines",
   "gate": "Equal rollout budget and held-out task results",
   "hours": 20,
   "prereq": "W34",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L356",
    "A427",
    "UDC010"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W36",
   "week": 36,
   "phase": "P1",
   "domain": "RL",
   "topic": "Selective counterfactual replay and credit estimation",
   "refs": [
    "vine",
    "qlass",
    "trace",
    "vict"
   ],
   "lab": "Pilot checkpoint replay selection on procurement workflow",
   "gate": "Compare random and uncertainty selection under equal replay cost",
   "hours": 20,
   "prereq": "W35",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A427"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W37",
   "week": 37,
   "phase": "P1",
   "domain": "Training",
   "topic": "On-policy distillation, DAgger, offline RL and data curriculum",
   "refs": [
    "dagger",
    "cs285",
    "cs330",
    "kd"
   ],
   "lab": "Compare student data generation and filtering",
   "gate": "Matched sample/compute budgets; report negative results",
   "hours": 20,
   "prereq": "W36",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "L352",
    "A428",
    "UDC010"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W38",
   "week": 38,
   "phase": "P1",
   "domain": "Agents",
   "topic": "Test-time training, continual learning, memory invalidation",
   "refs": [
    "ttt",
    "ewc",
    "tent",
    "awm"
   ],
   "lab": "Stale skill detection after interface change",
   "gate": "Adaptation/forgetting curve; no leakage",
   "hours": 20,
   "prereq": "W37",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A398"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W39",
   "week": 39,
   "phase": "P1",
   "domain": "GPU",
   "topic": "CUDA/Triton, tensor cores, attention kernels",
   "refs": [
    "leet",
    "triton",
    "flash",
    "cs149"
   ],
   "lab": "Implement and profile a small kernel",
   "gate": "Verify numerical equivalence and latency",
   "hours": 20,
   "prereq": "W38",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W40",
   "week": 40,
   "phase": "P1",
   "domain": "Inference",
   "topic": "SGLang, speculative decoding, disaggregated serving, compression",
   "refs": [
    "sglang",
    "mini",
    "distserve",
    "specdecode",
    "compress"
   ],
   "lab": "Benchmark alternative inference strategy",
   "gate": "Quality/throughput/memory tradeoff at matched workload",
   "hours": 20,
   "prereq": "W39",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A368"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W41",
   "week": 41,
   "phase": "P1",
   "domain": "Distributed",
   "topic": "Multi-GPU FSDP and RL scheduling; Kubernetes GPU",
   "refs": [
    "pytorchdist",
    "verl",
    "kserve",
    "k8s"
   ],
   "lab": "Scale selected workload if resources permit",
   "gate": "Real hardware report or explicitly blocked experiment",
   "hours": 20,
   "prereq": "W40",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "UDC008"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W42",
   "week": 42,
   "phase": "P1",
   "domain": "Cloud",
   "topic": "Terraform, autoscaling, advanced network isolation, disaster recovery",
   "refs": [
    "terraform",
    "k8s",
    "sre",
    "gcp",
    "aws"
   ],
   "lab": "Provision reproducible staging environment and recovery test",
   "gate": "IaC plan, cost estimate, teardown and incident report",
   "hours": 20,
   "prereq": "W41",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A370",
    "UDC008",
    "UDC009",
    "UDC014"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W43",
   "week": 43,
   "phase": "P1",
   "domain": "Knowledge",
   "topic": "Advanced GraphRAG, Self-RAG, RAFT, LightRAG, HippoRAG",
   "refs": [
    "selfrag",
    "raft",
    "lightrag",
    "hippo"
   ],
   "lab": "Financial multi-hop retrieval ablation",
   "gate": "Compare graph variants with provenance and indexing cost",
   "hours": 20,
   "prereq": "W42",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A401"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W44",
   "week": 44,
   "phase": "P1",
   "domain": "Graph",
   "topic": "GNN, GraphSAGE, GAT, temporal graph and entity linking",
   "refs": [
    "cs224w",
    "graphsage",
    "gat",
    "graphiti"
   ],
   "lab": "Train graph link predictor on public graph; temporal memory extension",
   "gate": "Time-disjoint evaluation; compare non-GNN baseline",
   "hours": 20,
   "prereq": "W43",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W45",
   "week": 45,
   "phase": "P1",
   "domain": "Agents",
   "topic": "DSPy, A2A, multi-agent coordination, durable execution",
   "refs": [
    "dspy",
    "a2a",
    "temporal",
    "cs224v"
   ],
   "lab": "Multi-agent research workload with controlled handoffs",
   "gate": "Compare single agent at equivalent compute",
   "hours": 20,
   "prereq": "W44",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A377",
    "UDC002",
    "UDC006",
    "UDC012"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W46",
   "week": 46,
   "phase": "P1",
   "domain": "Sandbox",
   "topic": "Desktop/mobile OSWorld, AndroidWorld, WindowsAgentArena, cross-device",
   "refs": [
    "osworld",
    "android",
    "windows"
   ],
   "lab": "Port selected enterprise tasks to second environment",
   "gate": "Reset reliability and cross-environment success",
   "hours": 20,
   "prereq": "W45",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A398"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W47",
   "week": 47,
   "phase": "P1",
   "domain": "Cost",
   "topic": "Risk-aware allocation of inference and verification, routing research",
   "refs": [
    "route",
    "frugal",
    "llmlingua",
    "context"
   ],
   "lab": "Adaptive budget scheduler across workloads",
   "gate": "Compare fixed routing and verification budget; R08 decision",
   "hours": 20,
   "prereq": "W46",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A394"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W48",
   "week": 48,
   "phase": "P1",
   "domain": "Research",
   "topic": "P1 synthesis, baseline reproduction and manuscript R02",
   "refs": [
    "icml",
    "neurips",
    "openreview",
    "neuripscheck"
   ],
   "lab": "Complete selected RL research or lower-compute R09 alternative",
   "gate": "Reproducible result, limitations and draft; no guaranteed acceptance",
   "hours": 20,
   "prereq": "W47",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A400",
    "writing",
    "A431"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W49",
   "week": 49,
   "phase": "P1",
   "domain": "Math",
   "topic": "Linear algebra, matrix calculus, numerical stability, SVD",
   "refs": [
    "mitla",
    "mml",
    "udl"
   ],
   "lab": "Derive gradients and test numerical stability in attention",
   "gate": "Explain and verify derivatives numerically",
   "hours": 20,
   "prereq": "W48",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A432"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W50",
   "week": 50,
   "phase": "P1",
   "domain": "Statistics",
   "topic": "Probability, Bayesian inference, entropy, KL, calibration",
   "refs": [
    "stat110",
    "cs109",
    "isl"
   ],
   "lab": "Uncertainty estimates for model selection",
   "gate": "Reliability plot and calibrated evaluation",
   "hours": 20,
   "prereq": "W49",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W51",
   "week": 51,
   "phase": "P1",
   "domain": "Optimization",
   "topic": "Convex optimization, constrained decisions, numerical methods",
   "refs": [
    "ee364",
    "cs229"
   ],
   "lab": "Optimize model routing or inventory decisions",
   "gate": "Compare optimizer against rules under constraints",
   "hours": 20,
   "prereq": "W50",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W52",
   "week": 52,
   "phase": "P1",
   "domain": "Causal",
   "topic": "Causal DAGs, confounding, randomized experiments, power, multiple testing",
   "refs": [
    "causal",
    "dowhy",
    "experiment"
   ],
   "lab": "Design controlled agent experiment",
   "gate": "Pre-register hypothesis, power assumptions and analysis",
   "hours": 20,
   "prereq": "W51",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A390",
    "A391"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W53",
   "week": 53,
   "phase": "P2",
   "domain": "ML",
   "topic": "Statistical learning, generalization, graphical models, leakage",
   "refs": [
    "cs229",
    "cs228",
    "isl"
   ],
   "lab": "Autonomous scientist audits model validation",
   "gate": "Demonstrate invalid versus valid splits and claims",
   "hours": 20,
   "prereq": "W52",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W54",
   "week": 54,
   "phase": "P2",
   "domain": "ML",
   "topic": "Forecasting, hierarchical series, recommendation and contextual bandits",
   "refs": [
    "m5",
    "m5u",
    "fpp",
    "recs"
   ],
   "lab": "Retail demand and simulated replenishment decisions",
   "gate": "Compare business cost and forecast uncertainty; state simulator assumptions",
   "hours": 20,
   "prereq": "W53",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A433",
    "X072"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W55",
   "week": 55,
   "phase": "P2",
   "domain": "Vision",
   "topic": "Diffusion, flow matching and generative vision",
   "refs": [
    "cs236",
    "mitdl",
    "ddpm"
   ],
   "lab": "Train small diffusion model or fine-tune accessible model",
   "gate": "Compare samples and quantitative measures; document compute",
   "hours": 20,
   "prereq": "W54",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W56",
   "week": 56,
   "phase": "P2",
   "domain": "Vision",
   "topic": "3D geometry, matching and sign recognition",
   "refs": [
    "cs231a",
    "imc",
    "asl"
   ],
   "lab": "Select one benchmark extension",
   "gate": "Report held-out scenes/signers and efficiency",
   "hours": 20,
   "prereq": "W55",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W57",
   "week": 57,
   "phase": "P2",
   "domain": "Speech",
   "topic": "Speech-to-speech, codecs, audio-visual fusion and bioacoustics",
   "refs": [
    "hfaudio",
    "cmumm",
    "birdclef"
   ],
   "lab": "Choose advanced audio task; BirdCLEF shift analysis",
   "gate": "Measure unseen-location or streaming robustness",
   "hours": 20,
   "prereq": "W56",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A422"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W58",
   "week": 58,
   "phase": "P2",
   "domain": "Safety",
   "topic": "Mechanistic interpretability, conformal prediction, fairness",
   "refs": [
    "lens",
    "conformal",
    "fairlearn"
   ],
   "lab": "Analyze failure slices and abstention",
   "gate": "Coverage/error and explanation limitations",
   "hours": 20,
   "prereq": "W57",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A392"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W59",
   "week": 59,
   "phase": "P2",
   "domain": "Product",
   "topic": "Human-centered AI, usability, oversight and product metrics",
   "refs": [
    "pair",
    "hax",
    "fsdl"
   ],
   "lab": "Evaluate user-facing financial or voice workflow with consent or simulated tasks",
   "gate": "Document usability limitations and escalation criteria",
   "hours": 20,
   "prereq": "W58",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W60",
   "week": 60,
   "phase": "P2",
   "domain": "Reasoning",
   "topic": "Neuro-symbolic AI, formal reasoning, constraints, verifiable math",
   "refs": [
    "cs224v",
    "harvardai",
    "aime",
    "arc"
   ],
   "lab": "Integrate constraint solver in a reasoning workload",
   "gate": "Compare symbolic baseline and hybrid method",
   "hours": 20,
   "prereq": "W59",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W61",
   "week": 61,
   "phase": "P2",
   "domain": "Research",
   "topic": "Independent investigation: choose R04/R06/R07 or alternate",
   "refs": [
    "openreview",
    "scholar",
    "cvf",
    "isca"
   ],
   "lab": "Focused literature review, pilot and preregistration",
   "gate": "Go/no-go novelty and feasibility assessment",
   "hours": 20,
   "prereq": "W60",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W62",
   "week": 62,
   "phase": "P2",
   "domain": "Research",
   "topic": "Annual synthesis, third manuscript stretch, portfolio and technical leadership",
   "refs": [
    "writing",
    "acm",
    "neuripscheck"
   ],
   "lab": "Release selected research artifacts and architecture/postmortem portfolio",
   "gate": "Independent reproduction and clear individual contribution",
   "hours": 20,
   "prereq": "W61",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W63",
   "week": 63,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 1: ML theory and optimization depth",
   "refs": [
    "cs229",
    "ee364",
    "cs228"
   ],
   "lab": "Reproduce one mathematical method relevant to selected AI research",
   "gate": "Derivation plus testable implementation",
   "hours": 20,
   "prereq": "W62",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W64",
   "week": 64,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 2: data-centric learning and active learning",
   "refs": [
    "dcai",
    "cleanlab",
    "datacards"
   ],
   "lab": "Compare data selection policies",
   "gate": "Matched compute and documented splits",
   "hours": 20,
   "prereq": "W63",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "UDC011"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W65",
   "week": 65,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 3: retrieval science and semantic web",
   "refs": [
    "ir",
    "w3c",
    "kg"
   ],
   "lab": "Extend ontology and provenance validation",
   "gate": "Measure correctness under conflicting facts",
   "hours": 20,
   "prereq": "W64",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W66",
   "week": 66,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 4: local AI and edge deployment",
   "refs": [
    "compress",
    "sglang",
    "nvidia"
   ],
   "lab": "Deploy quantized local model with resource limits",
   "gate": "Measure quality, memory, latency and power if available",
   "hours": 20,
   "prereq": "W65",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W67",
   "week": 67,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 5: embodied AI and vision-language-action",
   "refs": [
    "corl",
    "cvf",
    "cs330"
   ],
   "lab": "Study simulator-based policy with safe action constraints",
   "gate": "Report simulation-only results and transfer limitations",
   "hours": 20,
   "prereq": "W66",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W68",
   "week": 68,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 6: speech generation and multilingual evaluation",
   "refs": [
    "hfaudio",
    "espnet",
    "isca"
   ],
   "lab": "Compare TTS or speech-to-speech architectures",
   "gate": "Consented data, intelligibility and latency report",
   "hours": 20,
   "prereq": "W67",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W69",
   "week": 69,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 7: architecture and incident management",
   "refs": [
    "sre",
    "awsbuild",
    "googleeng"
   ],
   "lab": "Fault injection across integrated platform",
   "gate": "Postmortem and revised SLOs",
   "hours": 20,
   "prereq": "W68",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "UDC014"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W70",
   "week": 70,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 8: cloud and infrastructure certification readiness",
   "refs": [
    "gcert",
    "awscert",
    "mlcert"
   ],
   "lab": "Practice official objectives and cloud labs",
   "gate": "Readiness assessment; schedule only if eligible",
   "hours": 20,
   "prereq": "W69",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "UDC012",
    "UDC013",
    "UDC014"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W71",
   "week": 71,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 9: research replication and peer review",
   "refs": [
    "openreview",
    "icml",
    "neurips"
   ],
   "lab": "Reproduce one recent result; critique methodology",
   "gate": "Report deviations and limitations",
   "hours": 20,
   "prereq": "W70",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W72",
   "week": 72,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 10: business deployment and impact",
   "refs": [
    "pair",
    "mlip",
    "fsdl"
   ],
   "lab": "Pilot with consenting users or benchmark proxy",
   "gate": "Distinguish actual business outcomes from simulated metrics",
   "hours": 20,
   "prereq": "W71",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A388",
    "A389"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W73",
   "week": 73,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 11: autonomous science and provenance follow-up; Advanced study elective 12: publication revision and upstream contribution",
   "refs": [
    "mlr",
    "mlrc",
    "mle",
    "acm",
    "writing",
    "openreview"
   ],
   "lab": "Extend R01 to unseen tasks; optional extension: Respond to reviewer or self-review, submit tested PR",
   "gate": "Evaluate contamination and claim-level evidence",
   "hours": 20,
   "prereq": "W72",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W74",
   "week": 74,
   "phase": "P2",
   "domain": "Research",
   "topic": "Advanced study elective 13: final evidence audit and next-year roadmap",
   "refs": [
    "neuripscheck",
    "scholar"
   ],
   "lab": "Re-run critical experiments; update original four answers",
   "gate": "Public artifacts, measured impact and unresolved questions",
   "hours": 20,
   "prereq": "W73",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W75",
   "week": 75,
   "phase": "P2",
   "domain": "Research",
   "topic": "Long-term depth: advanced forecasting and decision science; Long-term depth: graph learning and knowledge discovery",
   "refs": [
    "fpp",
    "m5u",
    "causal",
    "cs224w",
    "kg",
    "graphrag"
   ],
   "lab": "Stress-test inventory policy under shifted demand; optional extension: Compare graph representation methods on held-out relations",
   "gate": "Report decision loss and uncertainty",
   "hours": 20,
   "prereq": "W74",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W76",
   "week": 76,
   "phase": "P2",
   "domain": "Research",
   "topic": "Long-term depth: model architecture and efficient reasoning",
   "refs": [
    "cs336",
    "deepseek",
    "flash"
   ],
   "lab": "Compare inference-time scaling at equal budget",
   "gate": "Report accuracy-cost curves",
   "hours": 20,
   "prereq": "W75",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W77",
   "week": 77,
   "phase": "P2",
   "domain": "Research",
   "topic": "Long-term depth: responsible AI and governance; Long-term depth: software architecture and technical leadership",
   "refs": [
    "nist",
    "owasp",
    "fairlearn",
    "cs190",
    "googleeng",
    "cosmic"
   ],
   "lab": "Produce model/data cards and risk register; optional extension: Review HLD/LLD and architecture decisions with alternative designs",
   "gate": "Review residual risks and human controls",
   "hours": 20,
   "prereq": "W76",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  },
  {
   "id": "W78",
   "week": 78,
   "phase": "P2",
   "domain": "Research",
   "topic": "Long-term depth: independent project extension; Final consolidation, publication artifacts and career evidence",
   "refs": [
    "scholar",
    "openreview",
    "cvf",
    "acm",
    "writing",
    "neuripscheck"
   ],
   "lab": "Choose one unresolved issue from portfolio and test a new hypothesis; optional extension: Publish final release and answer Q1–Q4 with exact contributions",
   "gate": "Report evidence including negative results",
   "hours": 20,
   "prereq": "W77",
   "research": "Record hypothesis, simpler baseline, controlled variables, results with uncertainty, failure cases and next decision.",
   "supplemental": [
    "A431"
   ],
   "daily": [
    "Mon (2h): first principles and selected lecture",
    "Tue (2h): derive or explain key concepts; read selected material",
    "Wed (2h): paper reading and hypothesis/baseline",
    "Thu (2h): implement core interface or algorithm",
    "Fri (2h): implement tests and design decisions",
    "Sat (5h): project milestone and experiments",
    "Sun (5h): evaluate, document, review and schedule next work"
   ]
  }
 ],
 "resources": {
  "cs336": {
   "title": "Stanford CS336 Language Modeling from Scratch",
   "url": "https://cs336.stanford.edu/",
   "kind": "Course / lectures",
   "weeks": [
    1,
    15,
    76
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "raschka": {
   "title": "Raschka LLMs from Scratch",
   "url": "https://github.com/rasbt/LLMs-from-scratch",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "transformer": {
   "title": "Attention Is All You Need",
   "url": "https://arxiv.org/abs/1706.03762",
   "kind": "Paper",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "fastapi": {
   "title": "FastAPI",
   "url": "https://fastapi.tiangolo.com/",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs190": {
   "title": "Stanford CS190 Software Design Studio",
   "url": "https://web.stanford.edu/class/cs190/",
   "kind": "Course / lectures",
   "weeks": [
    1,
    77
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs146": {
   "title": "Stanford CS146S Modern Software Developer",
   "url": "https://themodernsoftware.dev/",
   "kind": "Course / lectures",
   "weeks": [
    1,
    7,
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dcai": {
   "title": "MIT Data-Centric AI",
   "url": "https://dcai.csail.mit.edu/",
   "kind": "Course / lectures",
   "weeks": [
    2,
    64
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "zoom": {
   "title": "Data Engineering Zoomcamp",
   "url": "https://github.com/DataTalksClub/data-engineering-zoomcamp",
   "kind": "Course / lectures",
   "weeks": [
    2
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "datacards": {
   "title": "Datasheets for Datasets",
   "url": "https://arxiv.org/abs/1803.09010",
   "kind": "Paper",
   "weeks": [
    2,
    64
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ragtech": {
   "title": "RAG Techniques notebooks",
   "url": "https://github.com/NirDiamant/RAG_Techniques",
   "kind": "Reference / implementation",
   "weeks": [
    2
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "pgvector": {
   "title": "pgvector",
   "url": "https://github.com/pgvector/pgvector",
   "kind": "Reference / implementation",
   "weeks": [
    2
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs276": {
   "title": "Stanford CS276 Information Retrieval",
   "url": "https://web.stanford.edu/class/cs276/",
   "kind": "Course / lectures",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ir": {
   "title": "Introduction to Information Retrieval",
   "url": "https://nlp.stanford.edu/IR-book/",
   "kind": "Reference / implementation",
   "weeks": [
    3,
    65
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "beir": {
   "title": "BEIR benchmark",
   "url": "https://github.com/beir-cellar/beir",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "rag": {
   "title": "Retrieval Augmented Generation",
   "url": "https://arxiv.org/abs/2005.11401",
   "kind": "Paper",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dpr": {
   "title": "Dense Passage Retrieval",
   "url": "https://arxiv.org/abs/2004.04906",
   "kind": "Paper",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hnsw": {
   "title": "HNSW",
   "url": "https://arxiv.org/abs/1603.09320",
   "kind": "Paper",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "colbert": {
   "title": "ColBERT",
   "url": "https://arxiv.org/abs/2004.12832",
   "kind": "Paper",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ragas": {
   "title": "RAGAS",
   "url": "https://docs.ragas.io/",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs231n": {
   "title": "Stanford CS231n Computer Vision",
   "url": "https://cs231n.stanford.edu/",
   "kind": "Course / lectures",
   "weeks": [
    4,
    27
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cmumm": {
   "title": "CMU Multimodal ML public lectures",
   "url": "https://cmu-mmml.github.io/fall2022/schedule/",
   "kind": "Course / lectures",
   "weeks": [
    4,
    57
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "vit": {
   "title": "Vision Transformer",
   "url": "https://arxiv.org/abs/2010.11929",
   "kind": "Paper",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "clip": {
   "title": "CLIP",
   "url": "https://arxiv.org/abs/2103.00020",
   "kind": "Paper",
   "weeks": [
    4,
    29
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "llava": {
   "title": "LLaVA",
   "url": "https://arxiv.org/abs/2304.08485",
   "kind": "Paper",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "qwen": {
   "title": "Qwen2.5-VL",
   "url": "https://arxiv.org/abs/2502.13923",
   "kind": "Paper",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "resnet": {
   "title": "ResNet",
   "url": "https://arxiv.org/abs/1512.03385",
   "kind": "Paper",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs329": {
   "title": "Stanford CS329Z Engineering AI Agents",
   "url": "https://cs329z.stanford.edu/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cmuagent": {
   "title": "CMU AI Agents",
   "url": "https://www.cmu-agents.com/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mcp": {
   "title": "Model Context Protocol",
   "url": "https://modelcontextprotocol.io/",
   "kind": "Reference / implementation",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "react": {
   "title": "ReAct",
   "url": "https://arxiv.org/abs/2210.03629",
   "kind": "Paper",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "tools": {
   "title": "Anthropic Writing Tools for Agents",
   "url": "https://www.anthropic.com/research/writing-tools-for-agents",
   "kind": "Reference / implementation",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hfagents": {
   "title": "Hugging Face Agents Course",
   "url": "https://huggingface.co/learn/agents-course/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "context": {
   "title": "Anthropic Effective Context Engineering",
   "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
   "kind": "Reference / implementation",
   "weeks": [
    6,
    47
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "lost": {
   "title": "Lost in the Middle",
   "url": "https://arxiv.org/abs/2307.03172",
   "kind": "Paper",
   "weeks": [
    6
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "chroma": {
   "title": "Context Rot",
   "url": "https://research.trychroma.com/context-rot",
   "kind": "Reference / implementation",
   "weeks": [
    6
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "memgpt": {
   "title": "MemGPT",
   "url": "https://arxiv.org/abs/2310.08560",
   "kind": "Paper",
   "weeks": [
    6
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "reflexion": {
   "title": "Reflexion",
   "url": "https://arxiv.org/abs/2303.11366",
   "kind": "Paper",
   "weeks": [
    6
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "harness": {
   "title": "OpenAI Harness Engineering",
   "url": "https://openai.com/index/harness-engineering/",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "longharness": {
   "title": "Anthropic Effective Harnesses",
   "url": "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "loop": {
   "title": "IBM Loop Engineering",
   "url": "https://www.ibm.com/think/topics/loop-engineering",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "skills": {
   "title": "Agent Skills",
   "url": "https://agentskills.io/",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "agentsmd": {
   "title": "AGENTS.md",
   "url": "https://agents.md/",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "smol": {
   "title": "smolagents source",
   "url": "https://github.com/huggingface/smolagents",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "langgraph": {
   "title": "LangGraph Academy",
   "url": "https://academy.langchain.com/",
   "kind": "Course / lectures",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "temporal": {
   "title": "Temporal durable execution",
   "url": "https://docs.temporal.io/",
   "kind": "Reference / implementation",
   "weeks": [
    8,
    45
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "browsergym": {
   "title": "BrowserGym",
   "url": "https://github.com/ServiceNow/BrowserGym",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "workarena": {
   "title": "WorkArena++",
   "url": "https://github.com/ServiceNow/WorkArena",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "osworld": {
   "title": "OSWorld",
   "url": "https://github.com/xlang-ai/OSWorld",
   "kind": "Reference / implementation",
   "weeks": [
    8,
    46
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "playwright": {
   "title": "Playwright",
   "url": "https://playwright.dev/python/",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs234": {
   "title": "Stanford CS234 RL",
   "url": "https://web.stanford.edu/class/cs234/",
   "kind": "Course / lectures",
   "weeks": [
    9
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "sutton": {
   "title": "Sutton and Barto RL textbook",
   "url": "http://incompleteideas.net/book/the-book-2nd.html",
   "kind": "Reference / implementation",
   "weeks": [
    9
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "silver": {
   "title": "David Silver RL lectures",
   "url": "https://www.davidsilver.uk/teaching/",
   "kind": "Course / lectures",
   "weeks": [
    9
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "spinning": {
   "title": "Spinning Up",
   "url": "https://spinningup.openai.com/",
   "kind": "Reference / implementation",
   "weeks": [
    9
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs224r": {
   "title": "Stanford CS224R Deep RL",
   "url": "https://cs224r.stanford.edu/spring_2025/",
   "kind": "Course / lectures",
   "weeks": [
    10
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs285": {
   "title": "Berkeley CS285 Deep RL",
   "url": "https://rail.eecs.berkeley.edu/deeprlcourse/",
   "kind": "Course / lectures",
   "weeks": [
    10,
    37
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ppo": {
   "title": "PPO",
   "url": "https://arxiv.org/abs/1707.06347",
   "kind": "Paper",
   "weeks": [
    10
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "gae": {
   "title": "GAE",
   "url": "https://arxiv.org/abs/1506.02438",
   "kind": "Paper",
   "weeks": [
    10
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "reinforce": {
   "title": "REINFORCE",
   "url": "https://doi.org/10.1007/BF00992696",
   "kind": "Paper",
   "weeks": [
    10
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "uitars": {
   "title": "UI-TARS",
   "url": "https://arxiv.org/abs/2501.12326",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "seeclick": {
   "title": "SeeClick",
   "url": "https://arxiv.org/abs/2401.10935",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "lora": {
   "title": "LoRA",
   "url": "https://arxiv.org/abs/2106.09685",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "qlora": {
   "title": "QLoRA",
   "url": "https://arxiv.org/abs/2305.14314",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "peft": {
   "title": "PEFT",
   "url": "https://huggingface.co/docs/peft/",
   "kind": "Reference / implementation",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "trl": {
   "title": "TRL",
   "url": "https://huggingface.co/docs/trl/",
   "kind": "Reference / implementation",
   "weeks": [
    11,
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "rlhf": {
   "title": "Nathan Lambert RLHF book",
   "url": "https://rlhfbook.com/",
   "kind": "Reference / implementation",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "deepmath": {
   "title": "DeepSeekMath GRPO",
   "url": "https://arxiv.org/abs/2402.03300",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "deepseek": {
   "title": "DeepSeek-R1",
   "url": "https://arxiv.org/abs/2501.12948",
   "kind": "Paper",
   "weeks": [
    12,
    76
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dpo": {
   "title": "DPO",
   "url": "https://arxiv.org/abs/2305.18290",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "kd": {
   "title": "Knowledge Distillation",
   "url": "https://arxiv.org/abs/1503.02531",
   "kind": "Paper",
   "weeks": [
    12,
    37
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "uitars2": {
   "title": "UI-TARS-2",
   "url": "https://arxiv.org/abs/2509.02544",
   "kind": "Paper",
   "weeks": [
    13,
    35
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "shaping": {
   "title": "Policy Invariance under Reward Shaping",
   "url": "https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf",
   "kind": "Reference / implementation",
   "weeks": [
    13
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "vine": {
   "title": "VinePPO ICML 2025",
   "url": "https://proceedings.mlr.press/v267/kazemnejad25a.html",
   "kind": "Paper",
   "weeks": [
    13,
    36
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "qlass": {
   "title": "QLASS ICML 2025",
   "url": "https://proceedings.mlr.press/v267/lin25l.html",
   "kind": "Paper",
   "weeks": [
    13,
    36
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mitdist": {
   "title": "MIT 6.5840 Distributed Systems",
   "url": "https://pdos.csail.mit.edu/6.824/",
   "kind": "Course / lectures",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ray": {
   "title": "Ray",
   "url": "https://docs.ray.io/en/latest/",
   "kind": "Reference / implementation",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "awsbuild": {
   "title": "AWS Builders Library",
   "url": "https://aws.amazon.com/builders-library/",
   "kind": "Reference / implementation",
   "weeks": [
    14,
    69
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs149": {
   "title": "Stanford CS149 Parallel Computing",
   "url": "https://cs149.stanford.edu/",
   "kind": "Course / lectures",
   "weeks": [
    15,
    39
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cmuparallel": {
   "title": "CMU 15-418",
   "url": "https://www.cs.cmu.edu/~418/",
   "kind": "Course / lectures",
   "weeks": [
    15
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "flash": {
   "title": "FlashAttention",
   "url": "https://arxiv.org/abs/2205.14135",
   "kind": "Paper",
   "weeks": [
    15,
    39,
    76
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "pytorchdist": {
   "title": "PyTorch Distributed Tutorials",
   "url": "https://pytorch.org/tutorials/distributed/home.html",
   "kind": "Reference / implementation",
   "weeks": [
    16,
    41
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "zero": {
   "title": "ZeRO",
   "url": "https://arxiv.org/abs/1910.02054",
   "kind": "Paper",
   "weeks": [
    16
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "megatron": {
   "title": "Megatron-LM",
   "url": "https://arxiv.org/abs/1909.08053",
   "kind": "Paper",
   "weeks": [
    16
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "verl": {
   "title": "verl",
   "url": "https://github.com/verl-project/verl",
   "kind": "Reference / implementation",
   "weeks": [
    16,
    35,
    41
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hybridflow": {
   "title": "HybridFlow",
   "url": "https://arxiv.org/abs/2409.19256",
   "kind": "Paper",
   "weeks": [
    16
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "vllm": {
   "title": "vLLM",
   "url": "https://docs.vllm.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    17
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "paged": {
   "title": "PagedAttention",
   "url": "https://arxiv.org/abs/2309.06180",
   "kind": "Paper",
   "weeks": [
    17
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "orca": {
   "title": "Orca OSDI",
   "url": "https://www.usenix.org/conference/osdi22/presentation/yu",
   "kind": "Reference / implementation",
   "weeks": [
    17
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mini": {
   "title": "mini-sglang",
   "url": "https://github.com/sgl-project/mini-sglang",
   "kind": "Reference / implementation",
   "weeks": [
    17,
    40
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "compress": {
   "title": "LLM Compressor",
   "url": "https://github.com/vllm-project/llm-compressor",
   "kind": "Reference / implementation",
   "weeks": [
    17,
    40,
    66
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs520": {
   "title": "Stanford CS520 Knowledge Graphs",
   "url": "https://web.stanford.edu/class/cs520/",
   "kind": "Course / lectures",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "kg": {
   "title": "Knowledge Graphs survey",
   "url": "https://arxiv.org/abs/2003.02320",
   "kind": "Paper",
   "weeks": [
    18,
    65,
    75
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "neo": {
   "title": "Neo4j GraphAcademy",
   "url": "https://graphacademy.neo4j.com/",
   "kind": "Course / lectures",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "graphrag": {
   "title": "Microsoft GraphRAG",
   "url": "https://github.com/microsoft/graphrag",
   "kind": "Reference / implementation",
   "weeks": [
    18,
    75
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "graphragpaper": {
   "title": "From Local to Global",
   "url": "https://arxiv.org/abs/2404.16130",
   "kind": "Paper",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "w3c": {
   "title": "W3C Semantic Web",
   "url": "https://www.w3.org/standards/semanticweb/",
   "kind": "Reference / implementation",
   "weeks": [
    18,
    65
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "gcp": {
   "title": "Vertex AI docs",
   "url": "https://cloud.google.com/vertex-ai/docs",
   "kind": "Reference / implementation",
   "weeks": [
    19,
    42
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "adk": {
   "title": "Google ADK",
   "url": "https://google.github.io/adk-docs/",
   "kind": "Reference / implementation",
   "weeks": [
    19
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "gcpnotebooks": {
   "title": "Google GenAI notebooks",
   "url": "https://github.com/GoogleCloudPlatform/generative-ai",
   "kind": "Reference / implementation",
   "weeks": [
    19
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "gcert": {
   "title": "Google Professional Agentic Architect",
   "url": "https://cloud.google.com/learn/certification/agentic-architect",
   "kind": "Reference / implementation",
   "weeks": [
    19,
    70
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "aws": {
   "title": "Bedrock documentation",
   "url": "https://docs.aws.amazon.com/bedrock/",
   "kind": "Reference / implementation",
   "weeks": [
    20,
    42
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "awssamples": {
   "title": "Bedrock samples",
   "url": "https://github.com/aws-samples/amazon-bedrock-samples",
   "kind": "Reference / implementation",
   "weeks": [
    20
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "strands": {
   "title": "Strands Agents",
   "url": "https://strandsagents.com/",
   "kind": "Reference / implementation",
   "weeks": [
    20
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "awslens": {
   "title": "AWS ML Lens",
   "url": "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/welcome.html",
   "kind": "Reference / implementation",
   "weeks": [
    20,
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "awscert": {
   "title": "AWS GenAI Developer Professional",
   "url": "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
   "kind": "Reference / implementation",
   "weeks": [
    20,
    70
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mlip": {
   "title": "CMU Machine Learning in Production",
   "url": "https://mlip-cmu.github.io/",
   "kind": "Course / lectures",
   "weeks": [
    21,
    72
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "fsdl": {
   "title": "Full Stack Deep Learning LLM Bootcamp",
   "url": "https://fullstackdeeplearning.com/llm-bootcamp/",
   "kind": "Reference / implementation",
   "weeks": [
    21,
    59,
    72
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "litellm": {
   "title": "LiteLLM",
   "url": "https://docs.litellm.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "frugal": {
   "title": "FrugalGPT",
   "url": "https://arxiv.org/abs/2305.05176",
   "kind": "Paper",
   "weeks": [
    21,
    47
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "route": {
   "title": "RouteLLM",
   "url": "https://github.com/lm-sys/RouteLLM",
   "kind": "Reference / implementation",
   "weeks": [
    21,
    47
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "langfuse": {
   "title": "Langfuse",
   "url": "https://langfuse.com/docs",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hamel": {
   "title": "Hamel and Shreya AI Evals",
   "url": "https://hamel.dev/evals-faq/",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "agenteval": {
   "title": "Anthropic Agent Evals",
   "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "inspect": {
   "title": "Inspect AI",
   "url": "https://inspect.aisi.org.uk/",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "deepeval": {
   "title": "DeepEval",
   "url": "https://deepeval.com/docs/getting-started",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mtbench": {
   "title": "MT-Bench LLM Judge",
   "url": "https://arxiv.org/abs/2306.05685",
   "kind": "Paper",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "scipy": {
   "title": "SciPy bootstrap",
   "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "causal": {
   "title": "Causal Inference What If",
   "url": "https://miguelhernan.org/whatifbook",
   "kind": "Reference / implementation",
   "weeks": [
    22,
    52,
    75
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "owasp": {
   "title": "OWASP GenAI",
   "url": "https://genai.owasp.org/",
   "kind": "Reference / implementation",
   "weeks": [
    23,
    77
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "agentdojo": {
   "title": "AgentDojo",
   "url": "https://arxiv.org/abs/2406.13352",
   "kind": "Paper",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "promptfoo": {
   "title": "Promptfoo",
   "url": "https://www.promptfoo.dev/docs/",
   "kind": "Reference / implementation",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "calibration": {
   "title": "On Calibration of Modern Neural Networks",
   "url": "https://arxiv.org/abs/1706.04599",
   "kind": "Paper",
   "weeks": [
    23,
    30
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "nist": {
   "title": "NIST AI RMF",
   "url": "https://www.nist.gov/itl/ai-risk-management-framework",
   "kind": "Reference / implementation",
   "weeks": [
    23,
    77
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "agents2": {
   "title": "Agent S2",
   "url": "https://arxiv.org/abs/2504.00906",
   "kind": "Paper",
   "weeks": [
    24
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "voyager": {
   "title": "Voyager",
   "url": "https://arxiv.org/abs/2305.16291",
   "kind": "Paper",
   "weeks": [
    24
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "awm": {
   "title": "Agent Workflow Memory ICML 2025",
   "url": "https://proceedings.mlr.press/v267/wang25bx.html",
   "kind": "Paper",
   "weeks": [
    24,
    38
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "graphiti": {
   "title": "Graphiti temporal memory",
   "url": "https://github.com/getzep/graphiti",
   "kind": "Reference / implementation",
   "weeks": [
    24,
    44
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "claudecode": {
   "title": "Claude Code in Action",
   "url": "https://anthropic.skilljar.com/claude-code-in-action",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cosmic": {
   "title": "Architecture Patterns with Python",
   "url": "https://www.cosmicpython.com/",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    77
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "pytest": {
   "title": "pytest",
   "url": "https://docs.pytest.org/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "googleeng": {
   "title": "Google Engineering Practices",
   "url": "https://google.github.io/eng-practices/",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    69,
    77
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "sre": {
   "title": "Google SRE books",
   "url": "https://sre.google/books/",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    42,
    69
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "actions": {
   "title": "GitHub Actions",
   "url": "https://docs.github.com/en/actions",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "neuripscheck": {
   "title": "NeurIPS paper checklist",
   "url": "https://neurips.cc/public/guides/PaperChecklist",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    48,
    62,
    74,
    78
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "openreview": {
   "title": "OpenReview",
   "url": "https://openreview.net/",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    48,
    61,
    71,
    73,
    78
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "writing": {
   "title": "Google Technical Writing",
   "url": "https://developers.google.com/tech-writing",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    62,
    73,
    78,
    48
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "acm": {
   "title": "ACM Artifact Review",
   "url": "https://www.acm.org/publications/policies/artifact-review-and-badging-current",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    62,
    73,
    78
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "detr": {
   "title": "DETR",
   "url": "https://arxiv.org/abs/2005.12872",
   "kind": "Paper",
   "weeks": [
    27
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "faster": {
   "title": "Faster R-CNN",
   "url": "https://arxiv.org/abs/1506.01497",
   "kind": "Paper",
   "weeks": [
    27
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hfcv": {
   "title": "Hugging Face Computer Vision Course",
   "url": "https://huggingface.co/learn/computer-vision-course/",
   "kind": "Course / lectures",
   "weeks": [
    27
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "unet": {
   "title": "U-Net",
   "url": "https://arxiv.org/abs/1505.04597",
   "kind": "Paper",
   "weeks": [
    28
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "sam": {
   "title": "Segment Anything",
   "url": "https://arxiv.org/abs/2304.02643",
   "kind": "Paper",
   "weeks": [
    28
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "severstal": {
   "title": "Kaggle Severstal Steel Defects",
   "url": "https://www.kaggle.com/competitions/severstal-steel-defect-detection",
   "kind": "Competition / dataset",
   "weeks": [
    28
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dino": {
   "title": "DINOv2",
   "url": "https://arxiv.org/abs/2304.07193",
   "kind": "Paper",
   "weeks": [
    29
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "googleembed": {
   "title": "Google Universal Image Embedding Kaggle",
   "url": "https://www.kaggle.com/competitions/google-universal-image-embedding",
   "kind": "Competition / dataset",
   "weeks": [
    29
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mvtec": {
   "title": "MVTec AD 2 noncommercial research dataset",
   "url": "https://www.mvtec.com/research-teaching/datasets/mvtec-ad-2",
   "kind": "Competition / dataset",
   "weeks": [
    30
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "patchcore": {
   "title": "PatchCore",
   "url": "https://arxiv.org/abs/2106.08265",
   "kind": "Paper",
   "weeks": [
    30
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mit signals": {
   "title": "MIT 6.003 Signals and Systems",
   "url": "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/",
   "kind": "Course / lectures",
   "weeks": [
    31
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hfaudio": {
   "title": "Hugging Face Audio Course",
   "url": "https://huggingface.co/learn/audio-course/",
   "kind": "Course / lectures",
   "weeks": [
    31,
    34,
    57,
    68
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cmuspeech": {
   "title": "CMU Speech Recognition and Understanding",
   "url": "https://popcornell.github.io/sru-f26.html",
   "kind": "Course / lectures",
   "weeks": [
    31
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ctc": {
   "title": "Connectionist Temporal Classification",
   "url": "https://www.cs.toronto.edu/~graves/icml_2006.pdf",
   "kind": "Reference / implementation",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "conformer": {
   "title": "Conformer",
   "url": "https://arxiv.org/abs/2005.08100",
   "kind": "Paper",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "wav2vec": {
   "title": "wav2vec 2.0",
   "url": "https://arxiv.org/abs/2006.11477",
   "kind": "Paper",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hubert": {
   "title": "HuBERT",
   "url": "https://arxiv.org/abs/2106.07447",
   "kind": "Paper",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "whisper": {
   "title": "Whisper",
   "url": "https://arxiv.org/abs/2212.04356",
   "kind": "Paper",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "indic": {
   "title": "IndicSUPERB",
   "url": "https://github.com/AI4Bharat/indicSUPERB",
   "kind": "Reference / implementation",
   "weeks": [
    33
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "indicvoices": {
   "title": "IndicVoices",
   "url": "https://huggingface.co/datasets/ai4bharat/IndicVoices",
   "kind": "Competition / dataset",
   "weeks": [
    33
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "commonvoice": {
   "title": "Common Voice",
   "url": "https://commonvoice.mozilla.org/",
   "kind": "Reference / implementation",
   "weeks": [
    33
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "owls": {
   "title": "OWLS ICML 2025",
   "url": "https://proceedings.mlr.press/v267/chen25bj.html",
   "kind": "Paper",
   "weeks": [
    33
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "espnet": {
   "title": "ESPnet",
   "url": "https://github.com/espnet/espnet",
   "kind": "Reference / implementation",
   "weeks": [
    34,
    68
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "speechbrain": {
   "title": "SpeechBrain",
   "url": "https://speechbrain.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    34
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "nemo": {
   "title": "NVIDIA NeMo",
   "url": "https://github.com/NVIDIA-NeMo/NeMo",
   "kind": "Reference / implementation",
   "weeks": [
    34
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dapo": {
   "title": "DAPO",
   "url": "https://arxiv.org/abs/2503.14476",
   "kind": "Paper",
   "weeks": [
    35
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "drgrpo": {
   "title": "Dr GRPO",
   "url": "https://arxiv.org/abs/2503.20783",
   "kind": "Paper",
   "weeks": [
    35
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "trace": {
   "title": "TRACE preprint; verify before use",
   "url": "https://arxiv.org/abs/2607.13988",
   "kind": "Paper",
   "weeks": [
    36
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "vict": {
   "title": "VICT preprint; verify before use",
   "url": "https://arxiv.org/abs/2608.28128",
   "kind": "Paper",
   "weeks": [
    36
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dagger": {
   "title": "DAgger",
   "url": "https://arxiv.org/abs/1011.0686",
   "kind": "Paper",
   "weeks": [
    37
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs330": {
   "title": "Stanford CS330",
   "url": "https://cs330.stanford.edu/",
   "kind": "Course / lectures",
   "weeks": [
    37,
    67
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ttt": {
   "title": "Test Time Training",
   "url": "https://arxiv.org/abs/1909.13231",
   "kind": "Paper",
   "weeks": [
    38
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ewc": {
   "title": "Elastic Weight Consolidation",
   "url": "https://arxiv.org/abs/1612.00796",
   "kind": "Paper",
   "weeks": [
    38
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "tent": {
   "title": "TENT",
   "url": "https://arxiv.org/abs/2006.10726",
   "kind": "Paper",
   "weeks": [
    38
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "leet": {
   "title": "LeetCUDA",
   "url": "https://github.com/xlite-dev/LeetCUDA",
   "kind": "Reference / implementation",
   "weeks": [
    39
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "triton": {
   "title": "Triton tutorials",
   "url": "https://triton-lang.org/main/getting-started/tutorials/index.html",
   "kind": "Reference / implementation",
   "weeks": [
    39
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "sglang": {
   "title": "SGLang",
   "url": "https://github.com/sgl-project/sglang",
   "kind": "Reference / implementation",
   "weeks": [
    40,
    66
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "distserve": {
   "title": "DistServe",
   "url": "https://arxiv.org/abs/2401.09670",
   "kind": "Paper",
   "weeks": [
    40
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "specdecode": {
   "title": "Speculative Decoding",
   "url": "https://arxiv.org/abs/2211.17192",
   "kind": "Paper",
   "weeks": [
    40
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "kserve": {
   "title": "KServe",
   "url": "https://kserve.github.io/website/",
   "kind": "Reference / implementation",
   "weeks": [
    41
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "k8s": {
   "title": "Kubernetes Basics",
   "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
   "kind": "Reference / implementation",
   "weeks": [
    41,
    42
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "terraform": {
   "title": "Terraform tutorials",
   "url": "https://developer.hashicorp.com/terraform/tutorials",
   "kind": "Reference / implementation",
   "weeks": [
    42
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "selfrag": {
   "title": "Self-RAG",
   "url": "https://arxiv.org/abs/2310.11511",
   "kind": "Paper",
   "weeks": [
    43
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "raft": {
   "title": "RAFT",
   "url": "https://arxiv.org/abs/2403.10131",
   "kind": "Paper",
   "weeks": [
    43
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "lightrag": {
   "title": "LightRAG",
   "url": "https://arxiv.org/abs/2410.05779",
   "kind": "Paper",
   "weeks": [
    43
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hippo": {
   "title": "HippoRAG",
   "url": "https://arxiv.org/abs/2405.14831",
   "kind": "Paper",
   "weeks": [
    43
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs224w": {
   "title": "Stanford CS224W public materials",
   "url": "https://snap.stanford.edu/class/cs224w-2024/",
   "kind": "Course / lectures",
   "weeks": [
    44,
    75
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "graphsage": {
   "title": "GraphSAGE",
   "url": "https://arxiv.org/abs/1706.02216",
   "kind": "Paper",
   "weeks": [
    44
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "gat": {
   "title": "Graph Attention Networks",
   "url": "https://arxiv.org/abs/1710.10903",
   "kind": "Paper",
   "weeks": [
    44
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dspy": {
   "title": "DSPy",
   "url": "https://dspy.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    45
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "a2a": {
   "title": "A2A protocol",
   "url": "https://a2a-protocol.org/",
   "kind": "Reference / implementation",
   "weeks": [
    45
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs224v": {
   "title": "Stanford CS224V Agentic AI",
   "url": "https://web.stanford.edu/class/cs224v/",
   "kind": "Course / lectures",
   "weeks": [
    45,
    60
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "android": {
   "title": "AndroidWorld",
   "url": "https://github.com/google-research/android_world",
   "kind": "Reference / implementation",
   "weeks": [
    46
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "windows": {
   "title": "WindowsAgentArena",
   "url": "https://github.com/microsoft/WindowsAgentArena",
   "kind": "Reference / implementation",
   "weeks": [
    46
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "llmlingua": {
   "title": "LLMLingua",
   "url": "https://github.com/microsoft/LLMLingua",
   "kind": "Reference / implementation",
   "weeks": [
    47
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "icml": {
   "title": "ICML proceedings",
   "url": "https://proceedings.mlr.press/",
   "kind": "Reference / implementation",
   "weeks": [
    48,
    71
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "neurips": {
   "title": "NeurIPS proceedings",
   "url": "https://proceedings.neurips.cc/",
   "kind": "Reference / implementation",
   "weeks": [
    48,
    71
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mitla": {
   "title": "MIT Linear Algebra",
   "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
   "kind": "Course / lectures",
   "weeks": [
    49
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mml": {
   "title": "Mathematics for Machine Learning",
   "url": "https://mml-book.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    49
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "udl": {
   "title": "Understanding Deep Learning",
   "url": "https://udlbook.github.io/udlbook/",
   "kind": "Reference / implementation",
   "weeks": [
    49
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "stat110": {
   "title": "Harvard Stat 110",
   "url": "https://stat110.hsites.harvard.edu/",
   "kind": "Course / lectures",
   "weeks": [
    50
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs109": {
   "title": "Stanford CS109",
   "url": "https://web.stanford.edu/class/cs109/",
   "kind": "Course / lectures",
   "weeks": [
    50
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "isl": {
   "title": "Introduction to Statistical Learning",
   "url": "https://www.statlearning.com/",
   "kind": "Reference / implementation",
   "weeks": [
    50,
    53
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ee364": {
   "title": "Stanford EE364A Convex Optimization",
   "url": "https://web.stanford.edu/class/ee364a/",
   "kind": "Course / lectures",
   "weeks": [
    51,
    63
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs229": {
   "title": "Stanford CS229",
   "url": "https://see.stanford.edu/Course/CS229",
   "kind": "Course / lectures",
   "weeks": [
    51,
    53,
    63
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs228": {
   "title": "Stanford CS228 notes",
   "url": "https://ermongroup.github.io/cs228-notes/",
   "kind": "Course / lectures",
   "weeks": [
    53,
    63
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "dowhy": {
   "title": "DoWhy",
   "url": "https://github.com/py-why/dowhy",
   "kind": "Reference / implementation",
   "weeks": [
    52
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "experiment": {
   "title": "Trustworthy Online Controlled Experiments",
   "url": "https://experimentguide.com/",
   "kind": "Reference / implementation",
   "weeks": [
    52
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "m5": {
   "title": "Kaggle M5 Accuracy",
   "url": "https://www.kaggle.com/competitions/m5-forecasting-accuracy/",
   "kind": "Competition / dataset",
   "weeks": [
    54
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "m5u": {
   "title": "Kaggle M5 Uncertainty",
   "url": "https://www.kaggle.com/competitions/m5-forecasting-uncertainty/",
   "kind": "Competition / dataset",
   "weeks": [
    54,
    75
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "fpp": {
   "title": "Forecasting Principles and Practice",
   "url": "https://otexts.com/fpp3/",
   "kind": "Reference / implementation",
   "weeks": [
    54,
    75
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "recs": {
   "title": "Google Recommendation Systems",
   "url": "https://developers.google.com/machine-learning/recommendation",
   "kind": "Reference / implementation",
   "weeks": [
    54
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs236": {
   "title": "Stanford CS236",
   "url": "https://deepgenerativemodels.github.io/",
   "kind": "Course / lectures",
   "weeks": [
    55
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mitdl": {
   "title": "MIT 6.S191",
   "url": "https://introtodeeplearning.com/",
   "kind": "Course / lectures",
   "weeks": [
    55
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "ddpm": {
   "title": "Denoising Diffusion Probabilistic Models",
   "url": "https://arxiv.org/abs/2006.11239",
   "kind": "Paper",
   "weeks": [
    55
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cs231a": {
   "title": "Stanford CS231A",
   "url": "https://web.stanford.edu/class/cs231a/",
   "kind": "Course / lectures",
   "weeks": [
    56
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "imc": {
   "title": "Kaggle Image Matching Challenge",
   "url": "https://www.kaggle.com/competitions/image-matching-challenge-2025",
   "kind": "Competition / dataset",
   "weeks": [
    56
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "asl": {
   "title": "Google ASL Fingerspelling Kaggle",
   "url": "https://www.kaggle.com/competitions/asl-fingerspelling",
   "kind": "Competition / dataset",
   "weeks": [
    56
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "birdclef": {
   "title": "BirdCLEF case study",
   "url": "https://www.kaggle.com/competition-case-study-birdclef",
   "kind": "Competition / dataset",
   "weeks": [
    57
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "lens": {
   "title": "TransformerLens",
   "url": "https://github.com/TransformerLensOrg/TransformerLens",
   "kind": "Reference / implementation",
   "weeks": [
    58
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "conformal": {
   "title": "Conformal Prediction introduction",
   "url": "https://arxiv.org/abs/2107.07511",
   "kind": "Paper",
   "weeks": [
    58
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "fairlearn": {
   "title": "Fairlearn",
   "url": "https://fairlearn.org/",
   "kind": "Reference / implementation",
   "weeks": [
    58,
    77
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "pair": {
   "title": "Google People + AI Guidebook",
   "url": "https://pair.withgoogle.com/guidebook-v2/",
   "kind": "Reference / implementation",
   "weeks": [
    59,
    72
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "hax": {
   "title": "Microsoft HAX",
   "url": "https://www.microsoft.com/en-us/haxtoolkit/",
   "kind": "Reference / implementation",
   "weeks": [
    59
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "harvardai": {
   "title": "Harvard CS50 AI",
   "url": "https://cs50.harvard.edu/ai/",
   "kind": "Course / lectures",
   "weeks": [
    60
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "aime": {
   "title": "AI Mathematical Olympiad Kaggle",
   "url": "https://www.kaggle.com/competitions/ai-mathematical-olympiad-progress-prize-2",
   "kind": "Competition / dataset",
   "weeks": [
    60
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "arc": {
   "title": "ARC Prize",
   "url": "https://arcprize.org/",
   "kind": "Reference / implementation",
   "weeks": [
    60
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "scholar": {
   "title": "Google Scholar",
   "url": "https://scholar.google.com/",
   "kind": "Reference / implementation",
   "weeks": [
    61,
    74,
    78
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cvf": {
   "title": "CVF Open Access",
   "url": "https://openaccess.thecvf.com/",
   "kind": "Reference / implementation",
   "weeks": [
    61,
    67,
    78
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "isca": {
   "title": "ISCA Archive",
   "url": "https://www.isca-archive.org/",
   "kind": "Reference / implementation",
   "weeks": [
    61,
    68,
    32,
    33,
    34
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "cleanlab": {
   "title": "Cleanlab",
   "url": "https://docs.cleanlab.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    64
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "nvidia": {
   "title": "NVIDIA certifications",
   "url": "https://www.nvidia.com/en-us/learn/certification/",
   "kind": "Reference / implementation",
   "weeks": [
    66
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "corl": {
   "title": "CoRL",
   "url": "https://www.corl.org/",
   "kind": "Reference / implementation",
   "weeks": [
    67
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mlcert": {
   "title": "Google ML Engineer certification",
   "url": "https://cloud.google.com/learn/certification/machine-learning-engineer",
   "kind": "Reference / implementation",
   "weeks": [
    70
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mlr": {
   "title": "MLR-Bench NeurIPS 2025",
   "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/ab8dd000d6f87f40061a73f8bca7fae4-Abstract-Datasets_and_Benchmarks_Track.html",
   "kind": "Paper",
   "weeks": [
    73,
    22,
    26
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mlrc": {
   "title": "MLRC-Bench NeurIPS 2025",
   "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/82c96f3c90741ef2c9b248e65d9b5db0-Abstract-Datasets_and_Benchmarks_Track.html",
   "kind": "Paper",
   "weeks": [
    73,
    22,
    26
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "mle": {
   "title": "MLE-bench",
   "url": "https://github.com/openai/mle-bench",
   "kind": "Reference / implementation",
   "weeks": [
    73
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X000": {
   "title": "AI Engineering Chip Huyen",
   "url": "https://github.com/chiphuyen/aie-book",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X001": {
   "title": "Hands-On Large Language Models",
   "url": "https://github.com/HandsOnLLM/Hands-On-Large-Language-Models",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X002": {
   "title": "DAIR Prompt Engineering Guide",
   "url": "https://www.promptingguide.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X003": {
   "title": "OpenAI Cookbook",
   "url": "https://github.com/openai/openai-cookbook",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X004": {
   "title": "Anthropic courses",
   "url": "https://github.com/anthropics/courses",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X005": {
   "title": "Maxime Labonne LLM course",
   "url": "https://github.com/mlabonne/llm-course",
   "kind": "Course / lectures",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X006": {
   "title": "Reasoning from scratch",
   "url": "https://github.com/rasbt/reasoning-from-scratch",
   "kind": "Reference / implementation",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X007": {
   "title": "Production agentic RAG public repository (video course may be paid)",
   "url": "https://github.com/jamwithai/production-agentic-rag-course",
   "kind": "Course / lectures",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Paid material or public syllabus/repository only"
  },
  "X008": {
   "title": "MLOps Zoomcamp",
   "url": "https://github.com/DataTalksClub/mlops-zoomcamp",
   "kind": "Course / lectures",
   "weeks": [
    2
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X009": {
   "title": "PyRIT",
   "url": "https://github.com/Azure/PyRIT",
   "kind": "Reference / implementation",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X010": {
   "title": "DeepTeam",
   "url": "https://github.com/confident-ai/deepteam",
   "kind": "Reference / implementation",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X011": {
   "title": "Awesome LLM Inference",
   "url": "https://github.com/xlite-dev/Awesome-LLM-Inference",
   "kind": "Reference / implementation",
   "weeks": [
    17
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X012": {
   "title": "Braintrust",
   "url": "https://www.braintrust.dev/",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X013": {
   "title": "Stanford CS25 recordings",
   "url": "https://web.stanford.edu/class/cs25/recordings/",
   "kind": "Course / lectures",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X014": {
   "title": "Berkeley Agentic AI MOOC",
   "url": "https://agenticai-learning.org/f24",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X015": {
   "title": "CMU AI Agents for Engineers",
   "url": "https://cmuagents.github.io/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X016": {
   "title": "CMU Systems and Toolchains lecture 19",
   "url": "https://kitchingroup.cheme.cmu.edu/f26-06763/lectures/l19/notes.html",
   "kind": "Course / lectures",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X017": {
   "title": "MIT computer systems",
   "url": "https://web.mit.edu/6.1800/www/",
   "kind": "Course / lectures",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X018": {
   "title": "CMU database systems",
   "url": "https://15445.courses.cs.cmu.edu/",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X019": {
   "title": "Berkeley OS",
   "url": "https://cs162.org/",
   "kind": "Course / lectures",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X020": {
   "title": "Harvard Annotated Transformer",
   "url": "https://nlp.seas.harvard.edu/annotated-transformer/",
   "kind": "Course / lectures",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X021": {
   "title": "Designing Data Intensive Applications (book may be paid)",
   "url": "https://dataintensive.net/",
   "kind": "Reference / implementation",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Paid material or public syllabus/repository only"
  },
  "X022": {
   "title": "Software Engineering at Google",
   "url": "https://abseil.io/resources/swe-book",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X023": {
   "title": "Kent Beck articles / Tidy First",
   "url": "https://tidyfirst.substack.com/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X024": {
   "title": "Git worktree",
   "url": "https://git-scm.com/docs/git-worktree",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X025": {
   "title": "Spec Kit",
   "url": "https://github.com/github/spec-kit",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X026": {
   "title": "Claude Code docs",
   "url": "https://code.claude.com/docs/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X027": {
   "title": "Claude Code 101",
   "url": "https://anthropic.skilljar.com/claude-code-101",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X028": {
   "title": "OpenHands",
   "url": "https://github.com/All-Hands-AI/OpenHands",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X029": {
   "title": "Mini SWE Agent",
   "url": "https://github.com/SWE-agent/mini-swe-agent",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X030": {
   "title": "SWE-bench",
   "url": "https://www.swebench.com/",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X031": {
   "title": "Terminal-Bench",
   "url": "https://www.tbench.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X032": {
   "title": "Anthropic Building Effective Agents",
   "url": "https://www.anthropic.com/research/building-effective-agents",
   "kind": "Reference / implementation",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X033": {
   "title": "Hugging Face MCP course",
   "url": "https://huggingface.co/learn/mcp-course/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X034": {
   "title": "Hugging Face LLM course",
   "url": "https://huggingface.co/learn/llm-course/",
   "kind": "Course / lectures",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X035": {
   "title": "Hugging Face Deep RL course",
   "url": "https://huggingface.co/learn/deep-rl-course/unit0/introduction",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X036": {
   "title": "Compound AI Systems Berkeley",
   "url": "https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X037": {
   "title": "Docker workshop",
   "url": "https://docs.docker.com/get-started/workshop/",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X038": {
   "title": "MLflow",
   "url": "https://mlflow.org/docs/latest/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X039": {
   "title": "Google Rules of ML",
   "url": "https://developers.google.com/machine-learning/guides/rules-of-ml",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X040": {
   "title": "PostgreSQL Row Level Security",
   "url": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X041": {
   "title": "Google SRE Canarying Releases",
   "url": "https://sre.google/workbook/canarying-releases/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X042": {
   "title": "Model Cards",
   "url": "https://arxiv.org/abs/1810.03993",
   "kind": "Paper",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X043": {
   "title": "OpenTelemetry GenAI",
   "url": "https://opentelemetry.io/docs/specs/semconv/gen-ai/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X044": {
   "title": "FinOps framework",
   "url": "https://www.finops.org/framework/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X045": {
   "title": "Redis AI docs",
   "url": "https://redis.io/docs/latest/develop/ai/",
   "kind": "Reference / implementation",
   "weeks": [
    6,
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X046": {
   "title": "OpenAI prompt caching",
   "url": "https://platform.openai.com/docs/guides/prompt-caching",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X047": {
   "title": "Vertex AI pricing",
   "url": "https://cloud.google.com/vertex-ai/generative-ai/pricing",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X048": {
   "title": "Bedrock pricing",
   "url": "https://aws.amazon.com/bedrock/pricing/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X049": {
   "title": "OpenAI pricing",
   "url": "https://openai.com/api/pricing/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X050": {
   "title": "G-Eval",
   "url": "https://arxiv.org/abs/2303.16634",
   "kind": "Paper",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X051": {
   "title": "Prometheus 2",
   "url": "https://arxiv.org/abs/2405.01535",
   "kind": "Paper",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X052": {
   "title": "Cohen kappa",
   "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X053": {
   "title": "McNemar",
   "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X054": {
   "title": "Multiple testing",
   "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X055": {
   "title": "Hypothesis property testing",
   "url": "https://hypothesis.readthedocs.io/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X056": {
   "title": "DVC",
   "url": "https://dvc.org/doc",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X057": {
   "title": "LangSmith",
   "url": "https://docs.langchain.com/langsmith/home",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X058": {
   "title": "Tau benchmark",
   "url": "https://arxiv.org/abs/2406.12045",
   "kind": "Paper",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X059": {
   "title": "BFCL",
   "url": "https://gorilla.cs.berkeley.edu/leaderboard.html",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X060": {
   "title": "Full Stack Open Helsinki",
   "url": "https://fullstackopen.com/en/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X061": {
   "title": "Next.js Learn",
   "url": "https://nextjs.org/learn",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X062": {
   "title": "Midscene",
   "url": "https://midscenejs.com/",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X063": {
   "title": "FAISS",
   "url": "https://github.com/facebookresearch/faiss",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X064": {
   "title": "Sentence Transformers",
   "url": "https://www.sbert.net/",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X065": {
   "title": "FinAuditing candidate benchmark",
   "url": "https://arxiv.org/abs/2510.08886",
   "kind": "Paper",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X066": {
   "title": "SEC EDGAR APIs",
   "url": "https://www.sec.gov/search-filings/edgar-application-programming-interfaces",
   "kind": "Reference / implementation",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X067": {
   "title": "FinQA",
   "url": "https://arxiv.org/abs/2109.00122",
   "kind": "Paper",
   "weeks": [
    18
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X068": {
   "title": "SpreadsheetBench",
   "url": "https://spreadsheetbench.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X069": {
   "title": "GDPval",
   "url": "https://openai.com/index/gdpval/",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X070": {
   "title": "DSBench",
   "url": "https://arxiv.org/abs/2409.07703",
   "kind": "Paper",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X071": {
   "title": "HotpotQA",
   "url": "https://hotpotqa.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    3
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X072": {
   "title": "Rossmann sales Kaggle",
   "url": "https://www.kaggle.com/competitions/rossmann-store-sales",
   "kind": "Competition / dataset",
   "weeks": [
    54
   ],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X073": {
   "title": "Google speech commands Kaggle",
   "url": "https://www.kaggle.com/competitions/tensorflow-speech-recognition-challenge",
   "kind": "Competition / dataset",
   "weeks": [
    31
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X074": {
   "title": "Google landmark recognition",
   "url": "https://www.kaggle.com/competitions/landmark-recognition-2021",
   "kind": "Competition / dataset",
   "weeks": [
    27
   ],
   "priority": "P1",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X075": {
   "title": "RSNA breast cancer detection",
   "url": "https://www.kaggle.com/competitions/rsna-breast-cancer-detection",
   "kind": "Competition / dataset",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X076": {
   "title": "Stanford RNA 3D folding",
   "url": "https://www.kaggle.com/competitions/stanford-rna-3d-folding",
   "kind": "Competition / dataset",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X077": {
   "title": "GroundingME",
   "url": "https://groundingme.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    4
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X078": {
   "title": "CVPR 2026 ARM-Thinker",
   "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Ding_ARM-Thinker_Reinforcing_Multimodal_Generative_Reward_Models_with_Agentic_Tool_Use_CVPR_2026_paper.html",
   "kind": "Paper",
   "weeks": [
    4,
    27
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X079": {
   "title": "CVPR 2026 CaptionQA",
   "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Yang_CaptionQA_Is_Your_Caption_as_Useful_as_the_Image_Itself_CVPR_2026_paper.html",
   "kind": "Paper",
   "weeks": [
    4,
    27
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X080": {
   "title": "ACL Anthology",
   "url": "https://aclanthology.org/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X081": {
   "title": "MLSys",
   "url": "https://mlsys.org/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X082": {
   "title": "KDD",
   "url": "https://www.kdd.org/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X083": {
   "title": "Semantic Scholar",
   "url": "https://www.semanticscholar.org/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X084": {
   "title": "NeurIPS competition proceedings",
   "url": "https://proceedings.mlr.press/v276/",
   "kind": "Paper",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X085": {
   "title": "InfiGUI-R1",
   "url": "https://github.com/InfiXAI/InfiGUI-R1",
   "kind": "Reference / implementation",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X086": {
   "title": "WebArena",
   "url": "https://github.com/web-arena-x/webarena",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X087": {
   "title": "STaR",
   "url": "https://arxiv.org/abs/2203.14465",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X088": {
   "title": "ReWOO",
   "url": "https://arxiv.org/abs/2305.18323",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X089": {
   "title": "Let's Verify Step by Step",
   "url": "https://arxiv.org/abs/2305.20050",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X090": {
   "title": "Tulu 3",
   "url": "https://arxiv.org/abs/2411.15124",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X091": {
   "title": "InstructGPT",
   "url": "https://arxiv.org/abs/2203.02155",
   "kind": "Paper",
   "weeks": [
    11
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X092": {
   "title": "IMPALA",
   "url": "https://arxiv.org/abs/1802.01561",
   "kind": "Paper",
   "weeks": [
    14
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X093": {
   "title": "Tree of Thoughts",
   "url": "https://arxiv.org/abs/2305.10601",
   "kind": "Paper",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X094": {
   "title": "Test-time compute scaling",
   "url": "https://arxiv.org/abs/2408.03314",
   "kind": "Paper",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X095": {
   "title": "Agent S",
   "url": "https://github.com/simular-ai/Agent-S",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "X096": {
   "title": "ByteByteGo production AI syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/production-ai",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "X097": {
   "title": "ByteByteGo AI engineering syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/ai-engineering",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "X098": {
   "title": "ByteByteGo AI cost syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/ai-cost",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "X099": {
   "title": "ByteByteGo Claude Code syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/claude-code",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Paid material or public syllabus/repository only"
  },
  "X100": {
   "title": "ByteByteGo AI evals syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/ai-evals",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "X101": {
   "title": "ByteByteGo trust and code syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/trust-and-code",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "X102": {
   "title": "ByteByteGo YouTube AI syllabus (paid)",
   "url": "https://live.bytebytego.com/courses/youtube-ai",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Paid material or public syllabus/repository only"
  },
  "L336": {
   "title": "Reranking and semantic chunking; Qdrant/HNSW",
   "url": "https://qdrant.tech/documentation/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L337": {
   "title": "CMU 11-777; OSWorld; BrowserGym",
   "url": "https://arxiv.org/abs/2404.07972",
   "kind": "Paper",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L338": {
   "title": "DeepSeekMath; PPO; RLHF book; TRL",
   "url": "https://huggingface.co/docs/trl/grpo_trainer",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L339": {
   "title": "Stanford CS336 systems; MIT 6.5840; vLLM",
   "url": "https://github.com/vllm-project/vllm",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L340": {
   "title": "Stanford CS336 systems; MIT 6.5840; vLLM",
   "url": "https://docs.ray.io/",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L341": {
   "title": "GraphRAG, DSPy and skill retrieval",
   "url": "https://github.com/stanfordnlp/dspy",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L342": {
   "title": "GKE/EKS GPU autoscaling and private networking",
   "url": "https://developer.hashicorp.com/terraform",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L343": {
   "title": "OWASP GenAI; RAGAS; DeepEval; Langfuse",
   "url": "https://github.com/explodinggradients/ragas",
   "kind": "Reference / implementation",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L344": {
   "title": "OWASP GenAI; RAGAS; DeepEval; Langfuse",
   "url": "https://github.com/confident-ai/deepeval",
   "kind": "Reference / implementation",
   "weeks": [
    23
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L345": {
   "title": "NeurIPS checklist; Stanford CS146S; CMU ML in Production",
   "url": "https://mlip-cmu.github.io/s2026/",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L346": {
   "title": "Submit upstream PR; paired bootstrap confidence intervals",
   "url": "https://opensource.guide/",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L347": {
   "title": "Paper submission after novelty review",
   "url": "https://arxiv.org/",
   "kind": "Paper",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L348": {
   "title": "AI Engineering book; personal experiment notes",
   "url": "https://github.com/alexeygrigorev/ai-engineering-field-guide",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L349": {
   "title": "Review alternate architecture and cost tradeoffs",
   "url": "https://fullstackdeeplearning.com/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L350": {
   "title": "Stanford CS336",
   "url": "https://cs336.stanford.edu/spring2025/",
   "kind": "Course / lectures",
   "weeks": [
    1,
    11,
    12,
    15,
    16,
    17
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L351": {
   "title": "CMU 11-768 — Lecture 1: What are agents? (video)",
   "url": "https://www.youtube.com/watch?v=w05Mk2tjl_U",
   "kind": "Course / lectures",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L352": {
   "title": "Berkeley CS285",
   "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa22/",
   "kind": "Course / lectures",
   "weeks": [
    9,
    10,
    37
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L353": {
   "title": "Spinning Up",
   "url": "https://spinningup.openai.com/en/latest/",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L354": {
   "title": "MIT Distributed Systems",
   "url": "https://pdos.csail.mit.edu/6.824/schedule.html",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L355": {
   "title": "WebArena",
   "url": "https://arxiv.org/abs/2307.13854",
   "kind": "Paper",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L356": {
   "title": "Nathan Lambert course",
   "url": "https://rlhfbook.com/course",
   "kind": "Course / lectures",
   "weeks": [
    11,
    12,
    35
   ],
   "priority": "P0",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L357": {
   "title": "TRL SFT",
   "url": "https://huggingface.co/docs/trl/sft_trainer",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L358": {
   "title": "TRL",
   "url": "https://huggingface.co/docs/trl/index",
   "kind": "Reference / implementation",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L359": {
   "title": "Berkeley RDI — Advanced LLM Agents course index",
   "url": "https://rdi.berkeley.edu/education",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L360": {
   "title": "CMU 15-418",
   "url": "https://www.cs.cmu.edu/~418/schedule.html",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L361": {
   "title": "Agent S",
   "url": "https://arxiv.org/abs/2410.08164",
   "kind": "Paper",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L362": {
   "title": "Berkeley CS285 transfer and meta-learning",
   "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa20/",
   "kind": "Course / lectures",
   "weeks": [],
   "priority": "P2",
   "access": "Public resource or syllabus; check current access and license"
  },
  "L363": {
   "title": "MIT — Enterprise Software Development with AI Agents (paid syllabus reference)",
   "url": "https://professional.mit.edu/course-catalog/enterprise-software-development-ai-agents",
   "kind": "Course / lectures",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Paid material or public syllabus/repository only"
  },
  "A364": {
   "title": "Stanford CS224N NLP",
   "url": "https://web.stanford.edu/class/cs224n/",
   "kind": "Course / lectures",
   "weeks": [
    1,
    12
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A365": {
   "title": "Stanford CS329S ML Systems Design",
   "url": "https://bulletin-new.stanford.edu/courses/cs-329s",
   "kind": "Course / lectures",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A366": {
   "title": "Stanford CS161 algorithms",
   "url": "https://web.stanford.edu/class/cs161/",
   "kind": "Course / lectures",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A367": {
   "title": "Stanford CS231n 2026 public lecture schedule (videos may be restricted)",
   "url": "https://cs231n.stanford.edu/2026/schedule.html",
   "kind": "Course / lectures",
   "weeks": [
    4,
    27,
    28,
    29
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A368": {
   "title": "Google Agentic Architect exam learning path",
   "url": "https://www.skills.google/paths/4525",
   "kind": "Reference / implementation",
   "weeks": [
    19,
    20,
    40
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A369": {
   "title": "AWS AgentCore samples",
   "url": "https://github.com/awslabs/amazon-bedrock-agentcore-samples",
   "kind": "Reference / implementation",
   "weeks": [
    20
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A370": {
   "title": "AWS Skill Builder",
   "url": "https://skillbuilder.aws/",
   "kind": "Reference / implementation",
   "weeks": [
    20,
    42
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A371": {
   "title": "Google Cloud Architecture Center",
   "url": "https://cloud.google.com/architecture",
   "kind": "Reference / implementation",
   "weeks": [
    19,
    21
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A372": {
   "title": "Anthropic partner certification FAQ",
   "url": "https://anthropic-partners.skilljar.com/page/faq-certifications",
   "kind": "Reference / implementation",
   "weeks": [
    8,
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A373": {
   "title": "Anthropic Skills and progressive disclosure",
   "url": "https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills",
   "kind": "Reference / implementation",
   "weeks": [
    7,
    24
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A374": {
   "title": "Anthropic Harness Design for Long-running Apps",
   "url": "https://www.anthropic.com/research/harness-design-long-running-apps",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A375": {
   "title": "Anthropic Claude Code hooks",
   "url": "https://code.claude.com/docs/en/hooks-guide",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A376": {
   "title": "Claude Code permissions",
   "url": "https://code.claude.com/docs/en/permissions",
   "kind": "Reference / implementation",
   "weeks": [
    7,
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A377": {
   "title": "Claude Code subagents",
   "url": "https://code.claude.com/docs/en/sub-agents",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    45
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A378": {
   "title": "OpenAI evaluation best practices",
   "url": "https://platform.openai.com/docs/guides/evaluation-best-practices",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A379": {
   "title": "Google ML Test Score",
   "url": "https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/",
   "kind": "Reference / implementation",
   "weeks": [
    22,
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A380": {
   "title": "Google Data Cards Playbook",
   "url": "https://sites.research.google/datacardsplaybook/",
   "kind": "Reference / implementation",
   "weeks": [
    2,
    11
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A381": {
   "title": "Hidden Technical Debt in ML Systems",
   "url": "https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems",
   "kind": "Reference / implementation",
   "weeks": [
    21,
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A382": {
   "title": "Apache Arrow",
   "url": "https://arrow.apache.org/docs/",
   "kind": "Reference / implementation",
   "weeks": [
    2,
    14
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A383": {
   "title": "Apache Airflow",
   "url": "https://airflow.apache.org/docs/",
   "kind": "Reference / implementation",
   "weeks": [
    2,
    8
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A384": {
   "title": "OpenTelemetry",
   "url": "https://opentelemetry.io/",
   "kind": "Reference / implementation",
   "weeks": [
    14,
    21,
    22
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A385": {
   "title": "Pydantic",
   "url": "https://docs.pydantic.dev/",
   "kind": "Reference / implementation",
   "weeks": [
    1,
    5
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A386": {
   "title": "Pact contract tests",
   "url": "https://docs.pact.io/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A387": {
   "title": "Architecture decision records",
   "url": "https://adr.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    1,
    21,
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A388": {
   "title": "DORA research",
   "url": "https://dora.dev/research/",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    72
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A389": {
   "title": "SPACE developer productivity",
   "url": "https://queue.acm.org/detail.cfm?id=3454124",
   "kind": "Reference / implementation",
   "weeks": [
    25,
    72
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A390": {
   "title": "Causal Inference for the Brave and True",
   "url": "https://matheusfacure.github.io/python-causality-handbook/",
   "kind": "Reference / implementation",
   "weeks": [
    22,
    52
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A391": {
   "title": "EconML",
   "url": "https://github.com/py-why/EconML",
   "kind": "Reference / implementation",
   "weeks": [
    52
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A392": {
   "title": "SHAP",
   "url": "https://shap.readthedocs.io/",
   "kind": "Reference / implementation",
   "weeks": [
    23,
    58
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A393": {
   "title": "Generative Agents",
   "url": "https://arxiv.org/abs/2304.03442",
   "kind": "Paper",
   "weeks": [
    6,
    24
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A394": {
   "title": "LongLLMLingua",
   "url": "https://arxiv.org/abs/2310.06839",
   "kind": "Paper",
   "weeks": [
    6,
    47
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A395": {
   "title": "Deep Speech 2",
   "url": "https://arxiv.org/abs/1512.02595",
   "kind": "Paper",
   "weeks": [
    32
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A396": {
   "title": "Google Speech Commands dataset",
   "url": "https://www.tensorflow.org/datasets/catalog/speech_commands",
   "kind": "Competition / dataset",
   "weeks": [
    31,
    32
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A397": {
   "title": "EfficientAD paper",
   "url": "https://arxiv.org/abs/2303.14535",
   "kind": "Paper",
   "weeks": [
    30
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A398": {
   "title": "MemGUI-Bench",
   "url": "https://lgy0404.github.io/MemGUI-Bench/",
   "kind": "Reference / implementation",
   "weeks": [
    38,
    46
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A399": {
   "title": "Kaggle Automated Billing Agent (verify availability)",
   "url": "https://www.kaggle.com/competitions/automated-billing-agent/overview",
   "kind": "Competition / dataset",
   "weeks": [
    8,
    18
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A400": {
   "title": "ICLR conference",
   "url": "https://iclr.cc/",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    48
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A401": {
   "title": "SIGIR conference",
   "url": "https://sigir.org/",
   "kind": "Reference / implementation",
   "weeks": [
    18,
    43
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A402": {
   "title": "ICASSP",
   "url": "https://2027.ieeeicassp.org/",
   "kind": "Reference / implementation",
   "weeks": [
    34
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A403": {
   "title": "Anthropic Engineering blog",
   "url": "https://www.anthropic.com/engineering",
   "kind": "Reference / implementation",
   "weeks": [
    7
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A404": {
   "title": "OpenAI Research",
   "url": "https://openai.com/research/",
   "kind": "Reference / implementation",
   "weeks": [
    26
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A405": {
   "title": "Google DeepMind blog",
   "url": "https://deepmind.google/discover/blog/",
   "kind": "Reference / implementation",
   "weeks": [
    26
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A406": {
   "title": "Google Cloud AI blog",
   "url": "https://cloud.google.com/blog/products/ai-machine-learning",
   "kind": "Reference / implementation",
   "weeks": [
    19
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A407": {
   "title": "AWS ML blog",
   "url": "https://aws.amazon.com/blogs/machine-learning/",
   "kind": "Reference / implementation",
   "weeks": [
    20
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A408": {
   "title": "Meta Engineering",
   "url": "https://engineering.fb.com/",
   "kind": "Reference / implementation",
   "weeks": [
    16
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A409": {
   "title": "NVIDIA technical blog",
   "url": "https://developer.nvidia.com/blog/",
   "kind": "Reference / implementation",
   "weeks": [
    15,
    17
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A410": {
   "title": "Hugging Face blog",
   "url": "https://huggingface.co/blog",
   "kind": "Reference / implementation",
   "weeks": [
    11,
    32
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A411": {
   "title": "Databricks blog",
   "url": "https://www.databricks.com/blog",
   "kind": "Reference / implementation",
   "weeks": [
    2
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A412": {
   "title": "Eugene Yan",
   "url": "https://eugeneyan.com/",
   "kind": "Reference / implementation",
   "weeks": [
    3,
    22
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A413": {
   "title": "Hamel Husain",
   "url": "https://hamel.dev/",
   "kind": "Reference / implementation",
   "weeks": [
    22
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A414": {
   "title": "Chip Huyen blog",
   "url": "https://huyenchip.com/blog/",
   "kind": "Reference / implementation",
   "weeks": [
    21
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A415": {
   "title": "Lilian Weng",
   "url": "https://lilianweng.github.io/",
   "kind": "Reference / implementation",
   "weeks": [
    5,
    9
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A416": {
   "title": "Interconnects AI",
   "url": "https://www.interconnects.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    12
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A417": {
   "title": "BAIR blog",
   "url": "https://bair.berkeley.edu/blog/",
   "kind": "Reference / implementation",
   "weeks": [
    5
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A418": {
   "title": "vLLM blog",
   "url": "https://blog.vllm.ai/",
   "kind": "Reference / implementation",
   "weeks": [
    17
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A419": {
   "title": "Illustrated Transformer",
   "url": "https://jalammar.github.io/illustrated-transformer/",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A420": {
   "title": "Karpathy Zero to Hero",
   "url": "https://karpathy.ai/zero-to-hero.html",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A421": {
   "title": "Hugging Face text generation guide",
   "url": "https://huggingface.co/blog/how-to-generate",
   "kind": "Reference / implementation",
   "weeks": [
    1
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A422": {
   "title": "FFmpeg documentation",
   "url": "https://ffmpeg.org/documentation.html",
   "kind": "Reference / implementation",
   "weeks": [
    57
   ],
   "priority": "P2",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A423": {
   "title": "Faker synthetic test data",
   "url": "https://faker.readthedocs.io/",
   "kind": "Reference / implementation",
   "weeks": [
    8
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A424": {
   "title": "Made With ML",
   "url": "https://madewithml.com/",
   "kind": "Reference / implementation",
   "weeks": [
    25
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A425": {
   "title": "AI Research Agents for ML: Search Exploration Generalization NeurIPS 2025",
   "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/328b81881da145412f2bc56c998dfb6a-Abstract-Conference.html",
   "kind": "Paper",
   "weeks": [
    22,
    26
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A426": {
   "title": "Rigorous Agentic Benchmarks NeurIPS 2025",
   "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/f316275b44ee2de533102913828a8107-Abstract-Datasets_and_Benchmarks_Track.html",
   "kind": "Paper",
   "weeks": [
    8,
    22
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A427": {
   "title": "Adaptive reward modeling ICML 2025",
   "url": "https://proceedings.mlr.press/v267/su25f.html",
   "kind": "Paper",
   "weeks": [
    35,
    36
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A428": {
   "title": "Learning Progress Driven Multi-Agent Curriculum ICML 2025",
   "url": "https://proceedings.mlr.press/v267/zhao25o.html",
   "kind": "Paper",
   "weeks": [
    37
   ],
   "priority": "P1",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A429": {
   "title": "M3Grounder CVPR 2026",
   "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Venna_M3Grounder_Mask-Based_Multi-Span_and_Multi-Granular_Grounding_for_Document_QA_CVPR_2026_paper.html",
   "kind": "Paper",
   "weeks": [
    4,
    27
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A430": {
   "title": "CVPR 2026 papers (GroundingME, VisRes, MACT, ARM-Thinker; search titles)",
   "url": "https://openaccess.thecvf.com/CVPR2026",
   "kind": "Reference / implementation",
   "weeks": [
    4,
    27,
    30
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A431": {
   "title": "arXiv recent ML papers",
   "url": "https://arxiv.org/list/cs.LG/recent",
   "kind": "Reference / implementation",
   "weeks": [
    26,
    48,
    78
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A432": {
   "title": "Google DeepMind AI research foundations (catalog)",
   "url": "https://deepmind.google/",
   "kind": "Reference / implementation",
   "weeks": [
    1,
    49
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "A433": {
   "title": "Kaggle competition directory",
   "url": "https://www.kaggle.com/competitions",
   "kind": "Competition / dataset",
   "weeks": [
    3,
    27,
    31,
    54
   ],
   "priority": "P0",
   "access": "Supplementary public reference; verify access, version and license"
  },
  "UDC001": {
   "title": "AI Engineering with Claude",
   "url": "https://www.udacity.com/course/ai-engineering-with-claude--nd7426",
   "kind": "Supplementary commercial course",
   "weeks": [5, 6, 7, 22, 25],
   "priority": "P0",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC002": {
   "title": "Google Agentic AI Engineer",
   "url": "https://www.udacity.com/course/google-agentic-ai-engineer--nd906",
   "kind": "Supplementary commercial course",
   "weeks": [5, 6, 19, 45],
   "priority": "P0",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC003": {
   "title": "AI Ops Engineer",
   "url": "https://www.udacity.com/course/ai-ops-engineer-nanodegree--nd907",
   "kind": "Supplementary commercial course",
   "weeks": [14, 16, 17, 19, 22, 25],
   "priority": "P0",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC004": {
   "title": "Generative AI",
   "url": "https://www.udacity.com/course/generative-ai--nd608",
   "kind": "Supplementary commercial course",
   "weeks": [1, 3, 4, 11, 12],
   "priority": "P0",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC005": {
   "title": "Agentic AI Nanodegree",
   "url": "https://www.udacity.com/course/agentic-ai--nd900",
   "kind": "Supplementary commercial course",
   "weeks": [5, 6, 7, 8],
   "priority": "P0",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC006": {
   "title": "Agentic AI Engineer with LangChain and LangGraph",
   "url": "https://www.udacity.com/course/agentic-ai-engineer-with-langchain-and-langgraph--nd901",
   "kind": "Supplementary commercial course",
   "weeks": [8, 24, 45],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC007": {
   "title": "Computer Vision",
   "url": "https://www.udacity.com/course/computer-vision-nanodegree--nd891",
   "kind": "Supplementary commercial course",
   "weeks": [4, 27, 28, 29, 30],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC008": {
   "title": "AWS Machine Learning Engineer",
   "url": "https://www.udacity.com/course/aws-machine-learning-engineer-nanodegree--nd189",
   "kind": "Supplementary commercial course",
   "weeks": [20, 41, 42],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC009": {
   "title": "Machine Learning DevOps Engineer",
   "url": "https://www.udacity.com/course/machine-learning-dev-ops-engineer-nanodegree--nd0821",
   "kind": "Supplementary commercial course",
   "weeks": [16, 22, 25, 42],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC010": {
   "title": "Deep Reinforcement Learning",
   "url": "https://www.udacity.com/course-collection/machine-learning-and-deployment",
   "kind": "Supplementary commercial course",
   "weeks": [9, 10, 13, 35, 37],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC011": {
   "title": "Data Engineering with AWS",
   "url": "https://www.udacity.com/catalog",
   "kind": "Supplementary commercial course",
   "weeks": [2, 20, 64],
   "priority": "P1",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC012": {
   "title": "Microsoft Agentic AI",
   "url": "https://www.udacity.com/course/microsoft-agentic-ai--nd904",
   "kind": "Supplementary commercial course",
   "weeks": [45, 70],
   "priority": "P2",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC013": {
   "title": "Azure Generative AI Engineer",
   "url": "https://www.udacity.com/course/azure-generative-ai-engineer--nd444",
   "kind": "Supplementary commercial course",
   "weeks": [70],
   "priority": "P2",
   "access": "Commercial course; purchasing is not mandatory"
  },
  "UDC014": {
   "title": "Cloud DevOps Engineer",
   "url": "https://www.udacity.com/course/cloud-dev-ops-nanodegree--nd9991",
   "kind": "Supplementary commercial course",
   "weeks": [42, 69, 70],
   "priority": "P2",
   "access": "Commercial course; purchasing is not mandatory"
  }
 },
 "projects": [
  {
   "id": "E01",
   "phase": "P0",
   "window": "1–4,18",
   "title": "Knowledge engine",
   "problem": "Build reusable hybrid RAG, GraphRAG, read-only SQL, incremental ingestion and permissions; finance workload",
   "steps": [
    "Ingestion/versioning",
    "BM25+dense",
    "rerank",
    "graph and SQL",
    "authorization",
    "benchmark",
    "Test cross-document and multi-hop questions; distinguish retrieval from generation errors"
   ],
   "metrics": "Recall@k, nDCG, citation accuracy, latency",
   "refs": [
    "beir",
    "ragtech",
    "neo",
    "pgvector"
   ]
  },
  {
   "id": "E02",
   "phase": "P0",
   "window": "5–8,24",
   "title": "Generalized agent harness",
   "problem": "Reusable context, memory, tools, MCP, bounded loop, state graph, skills, recovery",
   "steps": [
    "Model and tool contracts",
    "context engine",
    "durable state",
    "browser adapter",
    "fault tests"
   ],
   "metrics": "Success, invalid actions, recovery, token cost",
   "refs": [
    "cs329",
    "harness",
    "langgraph",
    "workarena"
   ]
  },
  {
   "id": "E03",
   "phase": "P0",
   "window": "9–13",
   "title": "Multimodal post-training",
   "problem": "Train actual VLM on verified trajectories; PPO and GRPO, distillation, outcome rewards",
   "steps": [
    "Frozen baseline",
    "dataset QC",
    "SFT adapter",
    "GRPO update",
    "interactive rollout",
    "held-out report"
   ],
   "metrics": "Grounding, horizon-stratified success, reward curves, compute",
   "refs": [
    "uitars",
    "trl",
    "peft",
    "deepmath"
   ]
  },
  {
   "id": "E04",
   "phase": "P0",
   "window": "7–14",
   "title": "Interactive sandbox and trajectory platform",
   "problem": "Seeded enterprise apps, snapshots, replays, state verification, synthetic data",
   "steps": [
    "Business task specs",
    "deterministic resets",
    "expert actions",
    "negative verifiers",
    "replay artifacts"
   ],
   "metrics": "Reset reliability, verifier precision/recall, rollouts/hour",
   "refs": [
    "browsergym",
    "workarena",
    "osworld"
   ]
  },
  {
   "id": "E05",
   "phase": "P0",
   "window": "14–17",
   "title": "Distributed rollout and inference platform",
   "problem": "Scheduler, Ray workers, failure recovery and shared model serving",
   "steps": [
    "Queue/idempotency",
    "worker heartbeats",
    "vLLM",
    "1/2/4/8 scaling",
    "DDP"
   ],
   "metrics": "TTFT, TPOT, P95, throughput, GPU memory, cost",
   "refs": [
    "ray",
    "vllm",
    "pytorchdist",
    "verl"
   ]
  },
  {
   "id": "E06",
   "phase": "P0",
   "window": "19–21",
   "title": "Cloud AI gateway and FinOps",
   "problem": "GCP deployment, AWS integration, routing, caching, budgets, IAM",
   "steps": [
    "Provider adapters",
    "rate limits",
    "cache isolation",
    "deployment",
    "cost dashboard"
   ],
   "metrics": "Cost per verified task, quality, P95",
   "refs": [
    "gcp",
    "aws",
    "litellm",
    "frugal"
   ]
  },
  {
   "id": "E07",
   "phase": "P0",
   "window": "1–26",
   "title": "Continuous evaluation and security",
   "problem": "Versioned gold tasks, calibrated judges, deterministic verifiers, security gates",
   "steps": [
    "Golden set",
    "human labels",
    "kappa",
    "bootstrap",
    "threat tests",
    "canary/rollback",
    "Implement property-based tool argument tests, drift sampling and quality-cost-security release gates"
   ],
   "metrics": "False passes, false fails, regression rate, recovery",
   "refs": [
    "hamel",
    "inspect",
    "owasp",
    "ragas"
   ]
  },
  {
   "id": "B01",
   "phase": "P0",
   "window": "1–6,18–26",
   "title": "Financial reconciliation and audit assistance",
   "problem": "Public filings, spreadsheet constraints and evidence graph; not certified audit Use public financial reports, spreadsheets and explicit accounting identities; do not claim professional audit certification.",
   "steps": [
    "SEC/FinQA corpus",
    "retrieval baseline",
    "graph constraints",
    "discrepancy localization",
    "review report",
    "Build versioned corpus and ~200 proposed evaluation questions (start smaller); classify factual, multi-hop, contradictory and unanswerable cases",
    "Evaluate graph dependency and discrepancy localization against dense/tool baselines; document access controls and human review"
   ],
   "metrics": "Precision/recall, numerical accuracy, unsupported claims, review effort",
   "refs": [
    "kg",
    "graphrag",
    "beir",
    "X066",
    "X067",
    "X068",
    "X065"
   ]
  },
  {
   "id": "B02",
   "phase": "P0",
   "window": "5–26",
   "title": "Adaptive enterprise operations agent",
   "problem": "Procurement exception, invoice and approval workflows with held-out UI changes",
   "steps": [
    "50 proposed task instances",
    "resets",
    "teacher traces",
    "VLM SFT/RL",
    "recovery",
    "unseen layouts",
    "Document reversible actions, partial state and approval boundary; test on unseen UI changes"
   ],
   "metrics": "Task success, safety, horizon, replay and training cost",
   "refs": [
    "workarena",
    "uitars2",
    "browsergym"
   ]
  },
  {
   "id": "B03",
   "phase": "P0",
   "window": "3–26",
   "title": "Autonomous data scientist",
   "problem": "Kaggle/MLE-bench subset; claim-level experimental provenance and validity governance",
   "steps": [
    "M5 baseline",
    "leakage checks",
    "experiment graph",
    "equal-budget agent comparison",
    "R01 draft",
    "Choose M5 + two additional task types if feasible; use temporal holdout and avoid leaderboard/test-set tuning",
    "Track claims to code/data/config/results; compare ordinary agent vs governance harness; freeze compute and judge protocol"
   ],
   "metrics": "Reproducibility, invalid claims, predictive quality, decision cost",
   "refs": [
    "m5",
    "mle",
    "mlr",
    "mlrc",
    "X070",
    "X072"
   ]
  },
  {
   "id": "B04",
   "phase": "P1",
   "window": "27–30",
   "title": "Industrial visual inspection",
   "problem": "MVTec AD 2 and Severstal; shift-aware anomaly detection with escalation",
   "steps": [
    "Classification",
    "detection",
    "segmentation",
    "PatchCore/DINO",
    "illumination shift",
    "calibration"
   ],
   "metrics": "AUROC, AU-PRO, IoU, recall at fixed FPR, latency",
   "refs": [
    "mvtec",
    "severstal",
    "dino",
    "patchcore"
   ]
  },
  {
   "id": "B05",
   "phase": "P1",
   "window": "31–34",
   "title": "Multilingual speech and voice agent",
   "problem": "Hindi-English code-switching; entity-aware verification in synthetic support tasks",
   "steps": [
    "Audio preprocessing",
    "ASR fine-tune",
    "entity checks",
    "streaming",
    "clarification tests"
   ],
   "metrics": "WER/CER, critical entity error, incorrect tool actions, latency",
   "refs": [
    "indic",
    "indicvoices",
    "whisper",
    "hfaudio"
   ]
  },
  {
   "id": "B06",
   "phase": "P1",
   "window": "35–52",
   "title": "Self-improving multimodal agent",
   "problem": "Selective checkpoint replay, stale skills and adaptation on unseen enterprise tasks",
   "steps": [
    "Closest baseline",
    "replay selection pilot",
    "matched budgets",
    "adaptation and forgetting",
    "manuscript"
   ],
   "metrics": "Success, generalization, sample efficiency, replay cost",
   "refs": [
    "vine",
    "qlass",
    "awm",
    "verl"
   ]
  },
  {
   "id": "B07",
   "phase": "P1",
   "window": "39–52",
   "title": "Risk-aware economical runtime",
   "problem": "Adaptive model/context/verification budget for long workflows",
   "steps": [
    "Fixed model baseline",
    "routing",
    "verification allocation",
    "stress test"
   ],
   "metrics": "Quality-cost-latency frontier, false executions",
   "refs": [
    "route",
    "frugal",
    "llmlingua"
   ]
  },
  {
   "id": "B08",
   "phase": "P2",
   "window": "54,75",
   "title": "Supply chain decision intelligence",
   "problem": "M5 probabilistic forecasting plus inventory simulator; costs/lead times explicitly assumed",
   "steps": [
    "Forecast baseline",
    "uncertainty",
    "optimization",
    "agent exceptions",
    "sensitivity analysis"
   ],
   "metrics": "Stockout, service level, holding cost, decision regret",
   "refs": [
    "m5",
    "m5u",
    "fpp"
   ]
  },
  {
   "id": "B09",
   "phase": "P2",
   "window": "60–78",
   "title": "Independent AI research and Kaggle electives",
   "problem": "Select sign language, bioacoustics, 3D reconstruction, math reasoning, local AI, medical imaging or RNA folding; not all",
   "steps": [
    "Literature gap",
    "licensed data",
    "baseline",
    "controlled experiment",
    "report"
   ],
   "metrics": "Domain metric and limitations",
   "refs": [
    "asl",
    "birdclef",
    "imc",
    "aime",
    "arc"
   ]
  }
 ],
 "papers": [
  {
   "id": "R01",
   "phase": "P0",
   "week": 26,
   "title": "Claim-level experimental provenance for trustworthy autonomous ML research",
   "base": "MLR-Bench / MLRC-Bench / MLE-bench",
   "hypothesis": "Executable provenance vs conventional agent under equal budgets; leakage, unsupported claims, predictive quality",
   "venue": "NeurIPS / AutoML / TMLR",
   "compute": "Low–moderate",
   "refs": [
    "mlr",
    "mlrc",
    "mle"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R02",
   "phase": "P1",
   "week": 48,
   "title": "Budget-constrained counterfactual replay for GUI credit assignment",
   "base": "VinePPO, QLASS, WorkArena",
   "hypothesis": "Random vs uncertainty/dependency replay at matched compute; compare outcome and process rewards",
   "venue": "ICML / ICLR / NeurIPS / CoRL",
   "compute": "High",
   "refs": [
    "vine",
    "qlass",
    "workarena",
    "uitars2"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R03",
   "phase": "P1",
   "week": 45,
   "title": "Stale agent skill detection and repair under interface shifts",
   "base": "Agent Workflow Memory",
   "hypothesis": "Append-only memory vs validated invalidation; measure adaptation and forgetting",
   "venue": "ACL / ICML",
   "compute": "Moderate",
   "refs": [
    "awm",
    "graphiti"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R04",
   "phase": "P1",
   "week": 51,
   "title": "Constraint-aware evidence graphs for financial reconciliation",
   "base": "FinAuditing, FinQA, GraphRAG",
   "hypothesis": "Compare graph, dense, tools and explicit constraint verifier; localization and false alerts",
   "venue": "SIGIR / KDD / ICAIF",
   "compute": "Moderate",
   "refs": [
    "kg",
    "graphragpaper"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R05",
   "phase": "P1",
   "week": 39,
   "title": "Uncertainty-aware visual grounding for GUI agents",
   "base": "GroundingME, SeeClick",
   "hypothesis": "Coordinate baseline vs crop/reject/clarify policy at equal budget",
   "venue": "CVPR / ECCV / ICCV",
   "compute": "Moderate–high",
   "refs": [
    "seeclick",
    "uitars"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R06",
   "phase": "P1",
   "week": 44,
   "title": "Selective adaptation for industrial anomaly detection",
   "base": "MVTec AD 2, PatchCore",
   "hypothesis": "Frozen vs calibrated adaptation under lighting shift; avoid normalizing defects",
   "venue": "CVPR workshops / WACV / IJCV",
   "compute": "Moderate",
   "refs": [
    "mvtec",
    "patchcore",
    "calibration"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R07",
   "phase": "P1",
   "week": 46,
   "title": "Beyond WER: task-aware speech verification for multilingual agents",
   "base": "IndicSUPERB, Whisper",
   "hypothesis": "ASR-only vs entity validation and selective clarification; downstream action accuracy",
   "venue": "Interspeech / ICASSP",
   "compute": "Moderate",
   "refs": [
    "indic",
    "whisper",
    "owls"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R08",
   "phase": "P1",
   "week": 47,
   "title": "Risk-aware allocation of inference and verification budgets",
   "base": "FrugalGPT, RouteLLM",
   "hypothesis": "Fixed vs adaptive model/context/verification budgets; Pareto frontier",
   "venue": "MLSys / ICML",
   "compute": "Moderate",
   "refs": [
    "frugal",
    "route"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R09",
   "phase": "P1",
   "week": 48,
   "title": "Data-efficient curriculum selection for multimodal post-training",
   "base": "UI-TARS, NeurIPS data curation challenge",
   "hypothesis": "Difficulty, diversity and grounding quality at fixed compute",
   "venue": "NeurIPS / ICML",
   "compute": "Moderate–high",
   "refs": [
    "uitars",
    "neurips"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  },
  {
   "id": "R10",
   "phase": "P2",
   "week": 72,
   "title": "Uncertainty-aware agentic inventory decisions",
   "base": "M5, optimization baselines",
   "hypothesis": "Point vs probabilistic forecasts and constrained policies; simulator sensitivity",
   "venue": "KDD / applied AI",
   "compute": "Low–moderate",
   "refs": [
    "m5",
    "m5u",
    "fpp"
   ],
   "steps": [
    "Literature review and novelty check",
    "Reproduce closest baseline",
    "Pilot and go/no-go",
    "Freeze protocol and splits",
    "Run controlled experiments",
    "Ablations and uncertainty",
    "Write and self-review",
    "Release artifact / submit if ready"
   ]
  }
 ],
 "certs": [
  {
   "id": "C01",
   "phase": "P0",
   "week": 20,
   "title": "Google Professional Agentic Architect — preparation",
   "type": "Professional exam + hands-on lab",
   "notes": "$200 exam (plus tax), two-stage assessment; no formal prerequisite; recommends 3+ years cloud and 1+ year GCP agentic experience. Verified 27 Nov 2026; recheck before booking.",
   "url": "https://cloud.google.com/learn/certification/agentic-architect",
   "prep": "https://www.skills.google/paths/4525",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C02",
   "phase": "P1",
   "week": 40,
   "title": "Google Professional Agentic Architect — exam attempt",
   "type": "Professional certification",
   "notes": "Only attempt when ready; validity 1 year; budget and eligibility check",
   "url": "https://cloud.google.com/learn/certification/agentic-architect",
   "prep": "https://www.skills.google/paths/4525",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C03",
   "phase": "P0",
   "week": 8,
   "title": "Anthropic Claude Code in Action",
   "type": "Public course, not architect certification",
   "notes": "Free course material; tool usage may cost",
   "url": "https://anthropic.skilljar.com/claude-code-in-action",
   "prep": "https://code.claude.com/docs/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C04",
   "phase": "P0",
   "week": 12,
   "title": "Claude Certified Architect Foundations — prep",
   "type": "Partner professional exam conditional",
   "notes": "$125; partner-only formal exam, personal access not assured",
   "url": "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification",
   "prep": "https://anthropic-partners.skilljar.com/page/faq-certifications",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C05",
   "phase": "P1",
   "week": 42,
   "title": "AWS Certified Generative AI Developer Professional",
   "type": "Professional certification",
   "notes": "$300 exam (plus applicable taxes); 180 min, 75 questions; recommends 2+ years production applications and 1+ year GenAI experience. Verified 27 Nov 2026.",
   "url": "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
   "prep": "https://skillbuilder.aws/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C06",
   "phase": "P1",
   "week": 46,
   "title": "Google Professional ML Engineer",
   "type": "Professional certification",
   "notes": "Select as alternative or complement to AWS; verify fees and readiness",
   "url": "https://cloud.google.com/learn/certification/machine-learning-engineer",
   "prep": "https://www.skills.google/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C07",
   "phase": "P1",
   "week": 44,
   "title": "NVIDIA Generative AI LLM Professional",
   "type": "Professional certification",
   "notes": "$200 listed in NVIDIA catalog; confirm exam registration availability before booking.",
   "url": "https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-professional/",
   "prep": "https://www.nvidia.com/en-us/training/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C08",
   "phase": "P1",
   "week": 45,
   "title": "NVIDIA Agentic AI Professional",
   "type": "Professional certification",
   "notes": "$200 listed in NVIDIA catalog; confirm exam registration availability before booking.",
   "url": "https://www.nvidia.com/en-us/learn/certification/agentic-ai-professional/",
   "prep": "https://www.nvidia.com/en-us/training/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C09",
   "phase": "P1",
   "week": 34,
   "title": "NVIDIA Generative AI Multimodal Associate",
   "type": "Associate certification",
   "notes": "$125, associate level, 2-year validity per official page; optional after vision/audio labs.",
   "url": "https://www.nvidia.com/en-us/learn/certification/generative-ai-multimodal-associate/",
   "prep": "https://www.nvidia.com/en-us/training/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C10",
   "phase": "P2",
   "week": 65,
   "title": "Claude Certified Architect Professional",
   "type": "Partner certification conditional",
   "notes": "$175; partner eligibility; separate exam from foundations",
   "url": "https://anthropic-partners.skilljar.com/page/faq-certifications",
   "prep": "https://anthropic-partners.skilljar.com/page/partner-certifications",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C11",
   "phase": "P2",
   "week": 66,
   "title": "Google Professional Cloud Architect",
   "type": "Professional certification",
   "notes": "Optional cloud depth",
   "url": "https://cloud.google.com/learn/certification/cloud-architect",
   "prep": "https://www.skills.google/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C12",
   "phase": "P2",
   "week": 67,
   "title": "AWS Solutions Architect Associate / ML Engineer Associate",
   "type": "Associate certifications",
   "notes": "Choose one only if useful",
   "url": "https://aws.amazon.com/certification/",
   "prep": "https://skillbuilder.aws/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C13",
   "phase": "P2",
   "week": 68,
   "title": "Microsoft Azure AI Apps and Agents Developer AI-103",
   "type": "Role certification",
   "notes": "Check current status; Azure is optional",
   "url": "https://learn.microsoft.com/en-us/credentials/certifications/",
   "prep": "https://learn.microsoft.com/en-us/training/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C14",
   "phase": "P2",
   "week": 69,
   "title": "CKAD or NVIDIA AI infrastructure",
   "type": "Infrastructure certification",
   "notes": "Optional; select one",
   "url": "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/",
   "prep": "https://www.nvidia.com/en-us/learn/certification/",
   "steps": [
    "Read official objectives",
    "Complete selected labs",
    "Assess readiness and eligibility",
    "Complete course or exam if applicable",
    "Record credential or reason deferred"
   ]
  },
  {
   "id": "C15",
   "phase": "P0",
   "week": 19,
   "title": "Google Cloud skill badges / Gemini Agent Ready labs",
   "type": "Course / skills credential; not a professional exam",
   "notes": "Optional evidence of practical learning; verify badge or completion availability, cost and access.",
   "url": "https://www.skills.google/paths/4525",
   "prep": "https://www.skills.google/",
   "steps": [
    "Review learning objectives",
    "Complete selected practical labs",
    "Record course completion or evidence"
   ]
  },
  {
   "id": "C16",
   "phase": "P0",
   "week": 20,
   "title": "AWS Agentic AI Demonstrated (hands-on microcredential)",
   "type": "Course / skills credential; not a professional exam",
   "notes": "Optional evidence of practical learning; verify badge or completion availability, cost and access.",
   "url": "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
   "prep": "https://skillbuilder.aws/",
   "steps": [
    "Review learning objectives",
    "Complete selected practical labs",
    "Record course completion or evidence"
   ]
  },
  {
   "id": "C17",
   "phase": "P0",
   "week": 7,
   "title": "Anthropic public Claude and MCP learning",
   "type": "Course / skills credential; not a professional exam",
   "notes": "Optional evidence of practical learning; verify badge or completion availability, cost and access.",
   "url": "https://anthropic.skilljar.com/",
   "prep": "https://huggingface.co/learn/mcp-course/",
   "steps": [
    "Review learning objectives",
    "Complete selected practical labs",
    "Record course completion or evidence"
   ]
  },
  {
   "id": "C18",
   "phase": "P0",
   "week": 18,
   "title": "Neo4j GraphAcademy course certificates",
   "type": "Course / skills credential; not a professional exam",
   "notes": "Optional evidence of practical learning; verify badge or completion availability, cost and access.",
   "url": "https://graphacademy.neo4j.com/",
   "prep": "https://graphacademy.neo4j.com/",
   "steps": [
    "Review learning objectives",
    "Complete selected practical labs",
    "Record course completion or evidence"
   ]
  }
 ],
 "questions": [
  {
   "id": "Q1",
   "title": "Hands-on multimodal post-training for agentic/multi-step tasks",
   "question": "Describe your hands-on experience post-training multimodal or vision-language models for agentic or multi-step tasks (e.g., SFT, distillation, or online RL such as GRPO/PPO). How did you approach reward design, verifiers, long-horizon credit assignment, or distributed rollout scaling, and what measurable gains did you achieve?",
   "weeks": "9–17,35–48",
   "projects": "E03, E04, E05, B02, B06",
   "steps": [
    "Actual trained adapter and config",
    "Verified trajectory data and splits",
    "PPO/GRPO mathematical implementation and actual policy update",
    "Interactive reward and credit-assignment results",
    "Measured rollout scaling and held-out performance"
   ]
  },
  {
   "id": "Q2",
   "title": "Interactive sandboxes and GUI trajectory/grounding pipelines",
   "question": "Describe your experience building or scaling interactive sandbox environments (desktop OS, web browser, or mobile VMs/containers/emulators), synthetic GUI trajectory/grounding pipelines, or agentic evaluation suites (e.g., OSWorld, AndroidWorld, WindowsAgentArena). How did you handle deterministic resets, automated state verification, and failure diagnostics?",
   "weeks": "7–8,13–17,46",
   "projects": "E04, E05, B02",
   "steps": [
    "Seeded reset and replay tests",
    "Synthetic trajectory and grounding dataset",
    "Deterministic outcome verifier and corrupted-state tests",
    "Failure taxonomy and logs",
    "Benchmark or upstream contribution"
   ]
  },
  {
   "id": "Q3",
   "title": "Agentic runtime and test-time adaptation",
   "question": "Describe your experience with one or more of the following: (a) architecting agentic runtime harnesses (multi-model orchestration, memory, planning, or cross-device execution), or (b) test-time adaptation / continual learning for unseen applications and dynamic user interfaces. Include concrete architectural tradeoffs and outcomes.",
   "weeks": "5–8,24,38,45–47",
   "projects": "E02, B02, B06, B07",
   "steps": [
    "HLD/LLD and model/tool abstractions",
    "Persistent state and recovery",
    "Memory and planning comparisons",
    "Held-out UI adaptation experiment",
    "Cost, latency and quality tradeoffs"
   ]
  },
  {
   "id": "Q4",
   "title": "Open-source and publications",
   "question": "Provide links to relevant open-source contributions, agentic systems, benchmarks, or publications you have built related to multimodal agents, RL/sandbox infrastructure, or efficient local AI. Clearly highlight your specific individual contributions and measurable impact.",
   "weeks": "26,48,62,78",
   "projects": "All",
   "steps": [
    "Public repo and reproducible instructions",
    "Benchmark/data or model artifacts with licenses",
    "Technical report or preprint",
    "Upstream PR attempt and exact status",
    "Personal contribution and measured outcomes"
   ]
  }
 ]
};
