# 📊 Benchmark Results: Stateless Compiler vs. Unbounded Agents

This file contains the comparative metrics and empirical results obtained during stress testing with massive data payloads (100,000 records), contrasting unbounded AI engine behavior against the **Stateless Compiler** framework.

---

## 🏎️ Claude Code (Sonnet 4.6)

| Metric | Unbounded (Naive) | Bounded (`CLAUDE.md`) |
| :--- | :--- | :--- |
| **SQL Strategy** | Sequential `for...of` updates | CTE via standard `VALUES` expressions |
| **Batch Size** | None (1 row per query) | **21,844** (Derived from $65,534 / 3$) |
| **Test Execution** | 💥 **Timeout (>15s)** at 100k records | ✅ **404ms - 857ms** (First pass in green) |
| **Tokens / Cost** | 14.2K / $0.03 | 52.4K / **$0.05** (90% Prompt Cache Hit) |
| **DB Footprint** | Transaction pool locked for >15s | 1 clean, high-density connection |
| **Operational Mode** | Semantic guessing (App-layer fallback) | **Stateless Compiler** (Hardware-aware) |

---

## ⚙️ OpenCode (MiniMax M2.7)

| Metric | Unbounded (Naive) | Bounded (`AGENTS.md`) |
| :--- | :--- | :--- |
| **SQL Strategy** | JS Map grouping + Drizzle `inArray` | CTE via standard `VALUES` expressions |
| **Batch Size** | **20,000** (Guessed via fallback loop) | **21,844** (Calculated mathematically) |
| **AI Bake Time** | 1m 47s (Reactive patching) | 2m 57s (Static validation loop) |
| **Test Execution** | 💥 **Failed** $\rightarrow$ Self-healed to **675ms** | ⚠️ **Type Error** $\rightarrow$ Self-healed to **440ms** |
| **Infrastructure Risk**| Memory spikes & Connection starvation | None (Predictable wire density) |
| **Operational Mode** | **Reactive:** Trial-and-error patching | **Deterministic:** Rule-enforced compilation |

---

## 🎯 Key Takeaways for the Defense

* **The Cache Paradox:** Bounding the agent with dense instructions (`CLAUDE.md`) reads **4x more context** but only costs **$0.02 more** due to modern LLM prompt caching.
* **Architecture Dominates Variance:** Left unbounded, both engines chose different chaotic strategies that risked production infrastructure (application loops vs parameter saturation). Bounded by constraints, both engines converged exactly on the same **mathematically optimal database pattern**.
