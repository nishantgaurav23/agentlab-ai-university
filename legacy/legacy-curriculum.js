window.CURRICULUM = [
  {
    "id": 1,
    "name": "Agent landscape and VLMs",
    "objective": "Understand multimodal architecture and grounding",
    "deliverable": "Implement attention, patch embeddings; evaluate 20 screenshots; Write project specification, AGENTS.md and a minimal agent loop.",
    "videos": [
      {
        "title": "Stanford CS336",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "CMU Multimodal ML",
        "url": "https://cmu-mmml.github.io/fall2022/schedule/"
      },
      {
        "title": "MIT Deep Learning",
        "url": "https://introtodeeplearning.com/"
      },
      {
        "title": "CMU 11-768 — Lecture 1: What are agents? (video)",
        "url": "https://www.youtube.com/watch?v=w05Mk2tjl_U"
      },
      {
        "title": "Stanford CS329Z — Foundations; LLMs for Builders",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "Stanford CS146S — AI-native development and specifications",
        "url": "https://themodernsoftware.dev/"
      }
    ],
    "papers": [
      {
        "title": "Transformer",
        "url": "https://arxiv.org/abs/1706.03762"
      },
      {
        "title": "ViT",
        "url": "https://arxiv.org/abs/2010.11929"
      },
      {
        "title": "CLIP",
        "url": "https://arxiv.org/abs/2103.00020"
      },
      {
        "title": "LLaVA",
        "url": "https://arxiv.org/abs/2304.08485"
      },
      {
        "title": "Qwen2.5-VL",
        "url": "https://arxiv.org/abs/2502.13923"
      }
    ],
    "references": [
      {
        "title": "Understanding Deep Learning",
        "url": "https://udlbook.github.io/udlbook/"
      }
    ],
    "days": [
      {
        "id": "1-1",
        "date": "2026-11-30",
        "title": "Attention, masks, positional embeddings",
        "hours": 2
      },
      {
        "id": "1-2",
        "date": "2026-12-01",
        "title": "Vision encoder and patch embeddings",
        "hours": 2
      },
      {
        "id": "1-3",
        "date": "2026-12-02",
        "title": "Contrastive learning and CLIP",
        "hours": 2
      },
      {
        "id": "1-4",
        "date": "2026-12-03",
        "title": "Visual instruction tuning",
        "hours": 2
      },
      {
        "id": "1-5",
        "date": "2026-12-04",
        "title": "VLM inference and coordinate grounding",
        "hours": 2
      },
      {
        "id": "1-6",
        "date": "2026-12-05",
        "title": "Screenshot grounding evaluation",
        "hours": 5
      },
      {
        "id": "1-7",
        "date": "2026-12-06",
        "title": "Review and technical note",
        "hours": 5
      }
    ],
    "engineering_lab": "Write project specification, AGENTS.md and a minimal agent loop."
  },
  {
    "id": 2,
    "name": "RL foundations and agent loops",
    "objective": "Derive Bellman equations and learn sequential decision-making",
    "deliverable": "GridWorld: value iteration, policy iteration, Monte Carlo and Q-learning; Map GridWorld to a partially observed tool-use loop.",
    "videos": [
      {
        "title": "Stanford CS234",
        "url": "https://web.stanford.edu/class/cs234/"
      },
      {
        "title": "David Silver RL",
        "url": "https://www.davidsilver.uk/teaching/"
      },
      {
        "title": "Harvard CS50 AI",
        "url": "https://cs50.harvard.edu/ai/"
      },
      {
        "title": "CMU 11-768 — Agent foundations and training",
        "url": "https://www.cmu-agents.com/"
      },
      {
        "title": "Berkeley LLM Agents — foundations",
        "url": "https://agenticai-learning.org/f24"
      }
    ],
    "papers": [],
    "references": [
      {
        "title": "Sutton & Barto chapters 3–6",
        "url": "http://incompleteideas.net/book/the-book-2nd.html"
      }
    ],
    "days": [
      {
        "id": "2-1",
        "date": "2026-12-07",
        "title": "MDPs and POMDPs",
        "hours": 2
      },
      {
        "id": "2-2",
        "date": "2026-12-08",
        "title": "Bellman equations",
        "hours": 2
      },
      {
        "id": "2-3",
        "date": "2026-12-09",
        "title": "Value and policy iteration",
        "hours": 2
      },
      {
        "id": "2-4",
        "date": "2026-12-10",
        "title": "Monte Carlo returns",
        "hours": 2
      },
      {
        "id": "2-5",
        "date": "2026-12-11",
        "title": "TD and Q-learning",
        "hours": 2
      },
      {
        "id": "2-6",
        "date": "2026-12-12",
        "title": "Implement and compare GridWorld policies",
        "hours": 5
      },
      {
        "id": "2-7",
        "date": "2026-12-13",
        "title": "Review and explain convergence",
        "hours": 5
      }
    ],
    "engineering_lab": "Map GridWorld to a partially observed tool-use loop."
  },
  {
    "id": 3,
    "name": "Policy gradients, tools and GUI actions",
    "objective": "Understand neural policies and screenshot-based actions",
    "deliverable": "REINFORCE, actor-critic and basic Playwright agent; Add typed tool schemas, one MCP server, action validation and timeout tests.",
    "videos": [
      {
        "title": "Stanford CS224R",
        "url": "https://cs224r.stanford.edu/spring_2025/"
      },
      {
        "title": "Berkeley CS285",
        "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa22/"
      },
      {
        "title": "Stanford CS329Z — Tool Use & Function Calling",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "CMU 24-880 — AI Agents for Engineers",
        "url": "https://cmuagents.github.io/"
      },
      {
        "title": "CMU 06-763 — Lecture 19: harnesses and tools",
        "url": "https://kitchingroup.cheme.cmu.edu/f26-06763/lectures/l19/notes.html"
      }
    ],
    "papers": [
      {
        "title": "GAE",
        "url": "https://arxiv.org/abs/1506.02438"
      },
      {
        "title": "PPO",
        "url": "https://arxiv.org/abs/1707.06347"
      },
      {
        "title": "SeeClick",
        "url": "https://arxiv.org/abs/2401.10935"
      },
      {
        "title": "UI-TARS",
        "url": "https://arxiv.org/abs/2501.12326"
      }
    ],
    "references": [
      {
        "title": "Spinning Up",
        "url": "https://spinningup.openai.com/en/latest/"
      },
      {
        "title": "Sutton & Barto chapter 13",
        "url": "http://incompleteideas.net/book/the-book-2nd.html"
      }
    ],
    "days": [
      {
        "id": "3-1",
        "date": "2026-12-14",
        "title": "Imitation learning",
        "hours": 2
      },
      {
        "id": "3-2",
        "date": "2026-12-15",
        "title": "Derive REINFORCE",
        "hours": 2
      },
      {
        "id": "3-3",
        "date": "2026-12-16",
        "title": "Implement CartPole REINFORCE",
        "hours": 2
      },
      {
        "id": "3-4",
        "date": "2026-12-17",
        "title": "Actor-critic and GAE",
        "hours": 2
      },
      {
        "id": "3-5",
        "date": "2026-12-18",
        "title": "GUI grounding and action schema",
        "hours": 2
      },
      {
        "id": "3-6",
        "date": "2026-12-19",
        "title": "Build screenshot action loop",
        "hours": 5
      },
      {
        "id": "3-7",
        "date": "2026-12-20",
        "title": "Evaluate and write failure notes",
        "hours": 5
      }
    ],
    "engineering_lab": "Add typed tool schemas, one MCP server, action validation and timeout tests."
  },
  {
    "id": 4,
    "name": "Sandbox, evaluation and software quality",
    "objective": "Build reproducible interactive environments",
    "deliverable": "20–30 browser tasks, reset tests, state verifiers and baseline; Add CI, reset regression tests, least-privilege tools and trace replay.",
    "videos": [
      {
        "title": "MIT Distributed Systems",
        "url": "https://pdos.csail.mit.edu/6.824/schedule.html"
      },
      {
        "title": "Stanford CS146S — testing and code review",
        "url": "https://themodernsoftware.dev/"
      },
      {
        "title": "CMU AI Engineering — testing and reliability",
        "url": "https://mlip-cmu.github.io/s2026/"
      },
      {
        "title": "Stanford CS329Z — Terminal-Bench guest lecture",
        "url": "https://cs329z.stanford.edu/"
      }
    ],
    "papers": [
      {
        "title": "OSWorld",
        "url": "https://arxiv.org/abs/2404.07972"
      },
      {
        "title": "WebArena",
        "url": "https://arxiv.org/abs/2307.13854"
      }
    ],
    "references": [
      {
        "title": "Playwright",
        "url": "https://playwright.dev/python/"
      },
      {
        "title": "BrowserGym",
        "url": "https://github.com/ServiceNow/BrowserGym"
      },
      {
        "title": "OSWorld code",
        "url": "https://github.com/xlang-ai/OSWorld"
      },
      {
        "title": "AndroidWorld",
        "url": "https://github.com/google-research/android_world"
      },
      {
        "title": "WindowsAgentArena",
        "url": "https://github.com/microsoft/WindowsAgentArena"
      }
    ],
    "days": [
      {
        "id": "4-1",
        "date": "2026-12-21",
        "title": "Read benchmark architecture",
        "hours": 2
      },
      {
        "id": "4-2",
        "date": "2026-12-22",
        "title": "Define task schema and environment interface",
        "hours": 2
      },
      {
        "id": "4-3",
        "date": "2026-12-23",
        "title": "Build isolated browser reset",
        "hours": 2
      },
      {
        "id": "4-4",
        "date": "2026-12-24",
        "title": "Implement state verifiers and negative tests",
        "hours": 2
      },
      {
        "id": "4-5",
        "date": "2026-12-25",
        "title": "Record trajectories and diagnostics",
        "hours": 2
      },
      {
        "id": "4-6",
        "date": "2026-12-26",
        "title": "Run baseline on 20–30 task instances",
        "hours": 5
      },
      {
        "id": "4-7",
        "date": "2026-12-27",
        "title": "Audit reset reproducibility",
        "hours": 5
      }
    ],
    "engineering_lab": "Add CI, reset regression tests, least-privilege tools and trace replay."
  },
  {
    "id": 5,
    "name": "SFT, trajectories and agent data",
    "objective": "Train a small VLM on verified demonstrations",
    "deliverable": "Generate expert trajectories and train a LoRA checkpoint; Version datasets and separate optimization from evaluation traces.",
    "videos": [
      {
        "title": "Stanford CS336 alignment and data lectures",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "Stanford CS224R imitation learning",
        "url": "https://cs224r.stanford.edu/spring_2025/"
      },
      {
        "title": "Nathan Lambert course",
        "url": "https://rlhfbook.com/course"
      },
      {
        "title": "Stanford CS329Z — Data for Agentic Systems",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "CMU 11-768 — agent training",
        "url": "https://www.cmu-agents.com/"
      }
    ],
    "papers": [
      {
        "title": "InstructGPT",
        "url": "https://arxiv.org/abs/2203.02155"
      },
      {
        "title": "LoRA",
        "url": "https://arxiv.org/abs/2106.09685"
      },
      {
        "title": "QLoRA",
        "url": "https://arxiv.org/abs/2305.14314"
      },
      {
        "title": "DAgger",
        "url": "https://arxiv.org/abs/1011.0686"
      }
    ],
    "references": [
      {
        "title": "TRL SFT",
        "url": "https://huggingface.co/docs/trl/sft_trainer"
      },
      {
        "title": "RLHF Book",
        "url": "https://rlhfbook.com/"
      }
    ],
    "days": [
      {
        "id": "5-1",
        "date": "2026-12-28",
        "title": "Teacher forcing and loss masking",
        "hours": 2
      },
      {
        "id": "5-2",
        "date": "2026-12-29",
        "title": "LoRA and QLoRA",
        "hours": 2
      },
      {
        "id": "5-3",
        "date": "2026-12-30",
        "title": "Define trajectory data schema",
        "hours": 2
      },
      {
        "id": "5-4",
        "date": "2026-12-31",
        "title": "Generate scripted teacher demonstrations",
        "hours": 2
      },
      {
        "id": "5-5",
        "date": "2027-01-01",
        "title": "Filter and split data by task family",
        "hours": 2
      },
      {
        "id": "5-6",
        "date": "2027-01-02",
        "title": "Train small VLM adapter",
        "hours": 5
      },
      {
        "id": "5-7",
        "date": "2027-01-03",
        "title": "Compare baseline and SFT",
        "hours": 5
      }
    ],
    "engineering_lab": "Version datasets and separate optimization from evaluation traces."
  },
  {
    "id": 6,
    "name": "Distillation, rewards and optimization",
    "objective": "Study teacher-student training and reliable rewards",
    "deliverable": "Compare verified teacher data and define terminal/process rewards; Compare prompt optimization against SFT using held-out tasks.",
    "videos": [
      {
        "title": "Stanford CS336 alignment",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "Nathan Lambert post-training",
        "url": "https://rlhfbook.com/course"
      },
      {
        "title": "Stanford CS329Z — Optimization",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "Stanford CS224V — agent verification research",
        "url": "https://web.stanford.edu/class/cs224v/"
      }
    ],
    "papers": [
      {
        "title": "Knowledge Distillation",
        "url": "https://arxiv.org/abs/1503.02531"
      },
      {
        "title": "DPO",
        "url": "https://arxiv.org/abs/2305.18290"
      },
      {
        "title": "Let’s Verify Step by Step",
        "url": "https://arxiv.org/abs/2305.20050"
      },
      {
        "title": "DeepSeek-R1",
        "url": "https://arxiv.org/abs/2501.12948"
      },
      {
        "title": "Tülu 3",
        "url": "https://arxiv.org/abs/2411.15124"
      }
    ],
    "references": [
      {
        "title": "RLHF Book",
        "url": "https://rlhfbook.com/"
      },
      {
        "title": "TRL",
        "url": "https://huggingface.co/docs/trl/index"
      }
    ],
    "days": [
      {
        "id": "6-1",
        "date": "2027-01-04",
        "title": "Soft targets and sequence distillation",
        "hours": 2
      },
      {
        "id": "6-2",
        "date": "2027-01-05",
        "title": "Reward modeling and preference learning",
        "hours": 2
      },
      {
        "id": "6-3",
        "date": "2027-01-06",
        "title": "Teacher trajectory generation",
        "hours": 2
      },
      {
        "id": "6-4",
        "date": "2027-01-07",
        "title": "Verifier filtering and data audit",
        "hours": 2
      },
      {
        "id": "6-5",
        "date": "2027-01-08",
        "title": "Design terminal and subgoal rewards",
        "hours": 2
      },
      {
        "id": "6-6",
        "date": "2027-01-09",
        "title": "Compare SFT and distillation variants",
        "hours": 5
      },
      {
        "id": "6-7",
        "date": "2027-01-10",
        "title": "Review reward hacking cases",
        "hours": 5
      }
    ],
    "engineering_lab": "Compare prompt optimization against SFT using held-out tasks."
  },
  {
    "id": 7,
    "name": "PPO, GRPO and long-horizon learning",
    "objective": "Derive and test policy optimization objectives",
    "deliverable": "Unit-tested losses and small static VLM GRPO experiment; Document credit assignment assumptions and test reward hacking.",
    "videos": [
      {
        "title": "Stanford CS336 RL lectures",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "Berkeley CS285",
        "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa22/"
      },
      {
        "title": "Nathan Lambert course",
        "url": "https://rlhfbook.com/course"
      },
      {
        "title": "CMU 11-768 — agent training and credit assignment",
        "url": "https://www.cmu-agents.com/"
      },
      {
        "title": "Berkeley RDI — Advanced LLM Agents course index",
        "url": "https://rdi.berkeley.edu/education"
      }
    ],
    "papers": [
      {
        "title": "PPO",
        "url": "https://arxiv.org/abs/1707.06347"
      },
      {
        "title": "DeepSeekMath",
        "url": "https://arxiv.org/abs/2402.03300"
      },
      {
        "title": "DeepSeek-R1",
        "url": "https://arxiv.org/abs/2501.12948"
      },
      {
        "title": "DAPO",
        "url": "https://arxiv.org/abs/2503.14476"
      },
      {
        "title": "Dr. GRPO",
        "url": "https://arxiv.org/abs/2503.20783"
      },
      {
        "title": "UI-TARS-2",
        "url": "https://arxiv.org/abs/2509.02544"
      }
    ],
    "references": [
      {
        "title": "TRL GRPO",
        "url": "https://huggingface.co/docs/trl/grpo_trainer"
      },
      {
        "title": "Spinning Up",
        "url": "https://spinningup.openai.com/en/latest/"
      }
    ],
    "days": [
      {
        "id": "7-1",
        "date": "2027-01-11",
        "title": "Importance sampling and KL",
        "hours": 2
      },
      {
        "id": "7-2",
        "date": "2027-01-12",
        "title": "Derive PPO clipping",
        "hours": 2
      },
      {
        "id": "7-3",
        "date": "2027-01-13",
        "title": "Implement PPO loss tests",
        "hours": 2
      },
      {
        "id": "7-4",
        "date": "2027-01-14",
        "title": "Derive group-relative advantage",
        "hours": 2
      },
      {
        "id": "7-5",
        "date": "2027-01-15",
        "title": "Implement GRPO loss tests",
        "hours": 2
      },
      {
        "id": "7-6",
        "date": "2027-01-16",
        "title": "Run grounding RL pilot if compute permits",
        "hours": 5
      },
      {
        "id": "7-7",
        "date": "2027-01-17",
        "title": "Analyze sparse rewards and credit assignment",
        "hours": 5
      }
    ],
    "engineering_lab": "Document credit assignment assumptions and test reward hacking."
  },
  {
    "id": 8,
    "name": "Distributed rollouts and production engineering",
    "objective": "Understand worker scheduling and policy synchronization",
    "deliverable": "Parallel rollout benchmark; interactive RL pilot if feasible; Add worker retries, idempotency, trace IDs and throughput measurements.",
    "videos": [
      {
        "title": "Stanford CS336 systems lectures",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "MIT 6.5840",
        "url": "https://pdos.csail.mit.edu/6.824/schedule.html"
      },
      {
        "title": "CMU 15-418",
        "url": "https://www.cs.cmu.edu/~418/schedule.html"
      },
      {
        "title": "CMU AI Engineering — deployment and monitoring",
        "url": "https://mlip-cmu.github.io/s2026/"
      },
      {
        "title": "Stanford CS329Z — Frameworks & Orchestration",
        "url": "https://cs329z.stanford.edu/"
      }
    ],
    "papers": [
      {
        "title": "HybridFlow",
        "url": "https://arxiv.org/abs/2409.19256"
      },
      {
        "title": "PagedAttention",
        "url": "https://arxiv.org/abs/2309.06180"
      },
      {
        "title": "IMPALA",
        "url": "https://arxiv.org/abs/1802.01561"
      },
      {
        "title": "UI-TARS-2",
        "url": "https://arxiv.org/abs/2509.02544"
      }
    ],
    "references": [
      {
        "title": "Ray",
        "url": "https://docs.ray.io/en/latest/"
      },
      {
        "title": "verl",
        "url": "https://github.com/verl-project/verl"
      },
      {
        "title": "vLLM",
        "url": "https://docs.vllm.ai/"
      }
    ],
    "days": [
      {
        "id": "8-1",
        "date": "2027-01-18",
        "title": "Study batching and GPU memory",
        "hours": 2
      },
      {
        "id": "8-2",
        "date": "2027-01-19",
        "title": "Design rollout coordinator",
        "hours": 2
      },
      {
        "id": "8-3",
        "date": "2027-01-20",
        "title": "Implement 1–2 workers",
        "hours": 2
      },
      {
        "id": "8-4",
        "date": "2027-01-21",
        "title": "Scale to 4–8 workers",
        "hours": 2
      },
      {
        "id": "8-5",
        "date": "2027-01-22",
        "title": "Log policy version and failures",
        "hours": 2
      },
      {
        "id": "8-6",
        "date": "2027-01-23",
        "title": "Benchmark throughput and interactive RL feasibility",
        "hours": 5
      },
      {
        "id": "8-7",
        "date": "2027-01-24",
        "title": "Analyze bottlenecks and compatibility",
        "hours": 5
      }
    ],
    "engineering_lab": "Add worker retries, idempotency, trace IDs and throughput measurements."
  },
  {
    "id": 9,
    "name": "Agent harnesses and multi-model orchestration",
    "objective": "Compare modular agent architectures",
    "deliverable": "Planner, grounder, executor, critic and memory interfaces; Compare raw agent loop with LangGraph or DSPy; test checkpoint/resume and context compaction.",
    "videos": [
      {
        "title": "Stanford CS25",
        "url": "https://web.stanford.edu/class/cs25/recordings/"
      },
      {
        "title": "Harvard CS50 AI search",
        "url": "https://cs50.harvard.edu/ai/"
      },
      {
        "title": "Berkeley CS285",
        "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa22/"
      },
      {
        "title": "Stanford CS329Z — Frameworks & Orchestration; Agent Design Patterns & Scaffolds",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "Stanford CS329Z — Multi-Agent Systems",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "Stanford CS146S — skills, loop engineering and software factories",
        "url": "https://themodernsoftware.dev/"
      }
    ],
    "papers": [
      {
        "title": "ReAct",
        "url": "https://arxiv.org/abs/2210.03629"
      },
      {
        "title": "Reflexion",
        "url": "https://arxiv.org/abs/2303.11366"
      },
      {
        "title": "Tree of Thoughts",
        "url": "https://arxiv.org/abs/2305.10601"
      },
      {
        "title": "Agent S",
        "url": "https://arxiv.org/abs/2410.08164"
      },
      {
        "title": "Agent S2",
        "url": "https://arxiv.org/abs/2504.00906"
      }
    ],
    "references": [
      {
        "title": "Agent-S code",
        "url": "https://github.com/simular-ai/Agent-S"
      }
    ],
    "days": [
      {
        "id": "9-1",
        "date": "2027-01-25",
        "title": "Study ReAct and hierarchical planning",
        "hours": 2
      },
      {
        "id": "9-2",
        "date": "2027-01-26",
        "title": "Implement baseline runtime",
        "hours": 2
      },
      {
        "id": "9-3",
        "date": "2027-01-27",
        "title": "Separate planner and grounder",
        "hours": 2
      },
      {
        "id": "9-4",
        "date": "2027-01-28",
        "title": "Add critic and recovery",
        "hours": 2
      },
      {
        "id": "9-5",
        "date": "2027-01-29",
        "title": "Add memory interface",
        "hours": 2
      },
      {
        "id": "9-6",
        "date": "2027-01-30",
        "title": "Compare architecture costs and success",
        "hours": 5
      },
      {
        "id": "9-7",
        "date": "2027-01-31",
        "title": "Document architectural tradeoffs",
        "hours": 5
      }
    ],
    "engineering_lab": "Compare raw agent loop with LangGraph or DSPy; test checkpoint/resume and context compaction."
  },
  {
    "id": 10,
    "name": "Memory, context and adaptation",
    "objective": "Evaluate generalization under UI changes",
    "deliverable": "Held-out layout comparison and experience retrieval; Compare retrieval, skill reuse and context compaction on unseen layouts.",
    "videos": [
      {
        "title": "Berkeley CS285 transfer and meta-learning",
        "url": "https://rail.eecs.berkeley.edu/deeprlcourse-fa20/"
      },
      {
        "title": "CMU Multimodal ML",
        "url": "https://cmu-mmml.github.io/fall2022/schedule/"
      },
      {
        "title": "Stanford CS329Z — Agent Memory Architectures",
        "url": "https://cs329z.stanford.edu/"
      },
      {
        "title": "Stanford CS224V — long-horizon agents",
        "url": "https://web.stanford.edu/class/cs224v/"
      },
      {
        "title": "Berkeley RDI — Agentic AI MOOC index",
        "url": "https://rdi.berkeley.edu/education"
      }
    ],
    "papers": [
      {
        "title": "Voyager",
        "url": "https://arxiv.org/abs/2305.16291"
      },
      {
        "title": "Test-Time Training",
        "url": "https://arxiv.org/abs/1909.13231"
      },
      {
        "title": "TENT",
        "url": "https://arxiv.org/abs/2006.10726"
      },
      {
        "title": "EWC",
        "url": "https://arxiv.org/abs/1612.00796"
      },
      {
        "title": "Test-Time Compute",
        "url": "https://arxiv.org/abs/2408.03314"
      }
    ],
    "references": [
      {
        "title": "RLHF Book",
        "url": "https://rlhfbook.com/"
      }
    ],
    "days": [
      {
        "id": "10-1",
        "date": "2027-02-01",
        "title": "Design held-out UI variants",
        "hours": 2
      },
      {
        "id": "10-2",
        "date": "2027-02-02",
        "title": "Implement experience retrieval",
        "hours": 2
      },
      {
        "id": "10-3",
        "date": "2027-02-03",
        "title": "Extract reusable skills",
        "hours": 2
      },
      {
        "id": "10-4",
        "date": "2027-02-04",
        "title": "Add reflection and replanning",
        "hours": 2
      },
      {
        "id": "10-5",
        "date": "2027-02-05",
        "title": "Test on unseen layouts",
        "hours": 2
      },
      {
        "id": "10-6",
        "date": "2027-02-06",
        "title": "Compare adaptation and no-adaptation",
        "hours": 5
      },
      {
        "id": "10-7",
        "date": "2027-02-07",
        "title": "Check leakage and forgetting",
        "hours": 5
      }
    ],
    "engineering_lab": "Compare retrieval, skill reuse and context compaction on unseen layouts."
  },
  {
    "id": 11,
    "name": "Research, safety and agent evaluation",
    "objective": "Test one hypothesis about reward or verifier reliability",
    "deliverable": "Reproducible ablation report with uncertainty and failure cases; Add adversarial UI content, permission and verifier false-positive tests.",
    "videos": [
      {
        "title": "Stanford CS336 evaluation",
        "url": "https://cs336.stanford.edu/spring2025/"
      },
      {
        "title": "Stanford CS224V — research methodologies",
        "url": "https://web.stanford.edu/class/cs224v/"
      },
      {
        "title": "CMU AI Engineering — safety and assurance",
        "url": "https://mlip-cmu.github.io/s2026/"
      }
    ],
    "papers": [
      {
        "title": "UI-TARS-2",
        "url": "https://arxiv.org/abs/2509.02544"
      },
      {
        "title": "Let’s Verify Step by Step",
        "url": "https://arxiv.org/abs/2305.20050"
      },
      {
        "title": "DeepSeekMath",
        "url": "https://arxiv.org/abs/2402.03300"
      }
    ],
    "references": [
      {
        "title": "Potential-based reward shaping",
        "url": "https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf"
      },
      {
        "title": "NeurIPS checklist",
        "url": "https://neurips.cc/public/guides/PaperChecklist"
      }
    ],
    "days": [
      {
        "id": "11-1",
        "date": "2027-02-08",
        "title": "Choose hypothesis and related work",
        "hours": 2
      },
      {
        "id": "11-2",
        "date": "2027-02-09",
        "title": "Freeze splits, baselines and budgets",
        "hours": 2
      },
      {
        "id": "11-3",
        "date": "2027-02-10",
        "title": "Run terminal reward baseline",
        "hours": 2
      },
      {
        "id": "11-4",
        "date": "2027-02-11",
        "title": "Run subgoal reward variant",
        "hours": 2
      },
      {
        "id": "11-5",
        "date": "2027-02-12",
        "title": "Run failure-aware variant or verifier study",
        "hours": 2
      },
      {
        "id": "11-6",
        "date": "2027-02-13",
        "title": "Analyze confidence intervals and failures",
        "hours": 5
      },
      {
        "id": "11-7",
        "date": "2027-02-14",
        "title": "Draft results and limitations",
        "hours": 5
      }
    ],
    "engineering_lab": "Add adversarial UI content, permission and verifier false-positive tests."
  },
  {
    "id": 12,
    "name": "Modern software delivery and open source",
    "objective": "Release a reproducible research artifact",
    "deliverable": "Public repository, report and upstream PR attempt; Ship a tested release with CI, architecture decisions, security notes and PR review.",
    "videos": [
      {
        "title": "Stanford CS146S — spec-driven development and software factory",
        "url": "https://themodernsoftware.dev/"
      },
      {
        "title": "CMU AI Engineering — production lifecycle",
        "url": "https://mlip-cmu.github.io/s2026/"
      }
    ],
    "papers": [],
    "references": [
      {
        "title": "Google Technical Writing",
        "url": "https://developers.google.com/tech-writing"
      },
      {
        "title": "Open Source Guides",
        "url": "https://opensource.guide/"
      },
      {
        "title": "NeurIPS checklist",
        "url": "https://neurips.cc/public/guides/PaperChecklist"
      }
    ],
    "days": [
      {
        "id": "12-1",
        "date": "2027-02-15",
        "title": "Audit repository and licenses",
        "hours": 2
      },
      {
        "id": "12-2",
        "date": "2027-02-16",
        "title": "Write installation instructions",
        "hours": 2
      },
      {
        "id": "12-3",
        "date": "2027-02-17",
        "title": "Document architecture and task format",
        "hours": 2
      },
      {
        "id": "12-4",
        "date": "2027-02-18",
        "title": "Publish experiment configs and results",
        "hours": 2
      },
      {
        "id": "12-5",
        "date": "2027-02-19",
        "title": "Write technical report",
        "hours": 2
      },
      {
        "id": "12-6",
        "date": "2027-02-20",
        "title": "Prepare upstream contribution",
        "hours": 5
      },
      {
        "id": "12-7",
        "date": "2027-02-21",
        "title": "Release version and record individual contributions",
        "hours": 5
      }
    ],
    "engineering_lab": "Ship a tested release with CI, architecture decisions, security notes and PR review."
  },
  {
    "id": 13,
    "name": "Consolidation and engineering portfolio",
    "objective": "Finish outstanding experiments and validate reproducibility",
    "deliverable": "Final release and portfolio evidence; Review specification, code, evals and reproducibility evidence.",
    "videos": [
      {
        "title": "MIT — Enterprise Software Development with AI Agents (paid syllabus reference)",
        "url": "https://professional.mit.edu/course-catalog/enterprise-software-development-ai-agents"
      }
    ],
    "papers": [],
    "references": [
      {
        "title": "ACM artifact review",
        "url": "https://www.acm.org/publications/policies/artifact-review-and-badging-current"
      }
    ],
    "days": [
      {
        "id": "13-1",
        "date": "2027-02-22",
        "title": "Rerun key baseline",
        "hours": 2
      },
      {
        "id": "13-2",
        "date": "2027-02-23",
        "title": "Rerun best variant",
        "hours": 2
      },
      {
        "id": "13-3",
        "date": "2027-02-24",
        "title": "Verify results from clean setup",
        "hours": 2
      },
      {
        "id": "13-4",
        "date": "2027-02-25",
        "title": "Review limitations",
        "hours": 2
      },
      {
        "id": "13-5",
        "date": "2027-02-26",
        "title": "Prepare demo and interview evidence",
        "hours": 2
      },
      {
        "id": "13-6",
        "date": "2027-02-27",
        "title": "Finalize documentation",
        "hours": 5
      },
      {
        "id": "13-7",
        "date": "2027-02-28",
        "title": "Retrospective and next research plan",
        "hours": 5
      }
    ],
    "engineering_lab": "Review specification, code, evals and reproducibility evidence."
  }
];
