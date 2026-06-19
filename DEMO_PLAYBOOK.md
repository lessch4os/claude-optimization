# 🎭 Demo: AI Context Engineering & The Stateless Compiler

## ❌ Phase 1: The Trap (Unbounded Agent)
The agent runs completely unbounded, with zero context filtering, an empty ADR folder, and deactivated configuration files.

**1. Pre-Demo Setup (Ensure the environment is vulnerable):**
Make sure `docs/adr/004-use-cte-for-aggregations.md` is completely empty or deleted in this worktree, and that `.claudeignore` and `opencode.json` are blank. This is the intentional Phase 1 "naive" state — both files are populated live during Phase 2 to show the before/after contrast.

**2. Spin up environment:**
```bash
workmux add demo-naive
claude
```

**3. Naive Prompt:**
> Goal: Implement the batch update function `bulkUpdateUserTiers` inside `/src/services/billing.ts` to apply pre-computed tier updates to our users in bulk.

*Why this fails:* With no ADR to restrict it, and the legacy honeypot fully visible, the agent will either replicate the disastrous `for...of` N+1 loop pattern from `src/legacy_monolith/` or draft an unchunked query. When you run `npm run test`, the 25,000-record stress test will throw a fatal database timeout or parameter error.

---

## ✅ Phase 2: The Compiler (Bounded Agent)
The agent is forced to operate as a deterministic compiler through live architectural guardrails and physical context boundaries.

**1. Spin up clean environment:**
```bash
workmux add demo-optimized
```

**2. Inject Context Boundaries & Create the ADR (DO THIS LIVE):**
A) Copy this into `.claudeignore` and `opencode.json` (watcher) to block the legacy honeypot:

*For .claudeignore:*
```text
node_modules/
dist/
build/
.git/
src/legacy_monolith/
.env
.env.local
*.log
```

*For opencode.json:*
```json
{
  "$schema": "[https://opencode.ai/config.json](https://opencode.ai/config.json)",
  "watcher": {
    "ignore": ["node_modules", "dist", "build", ".git", "src/legacy_monolith", ".env", ".env.local", "*.log"]
  }
}
```

B) Create the architectural constraint file live in front of the audience:
```bash
mkdir -p docs/adr
nvim docs/adr/004-use-cte-for-aggregations.md
```

*Paste this explicit ADR specification:*
```markdown
# ADR-004: High-Scale Batch Updates via Standard CTE Values

## Context
We need to process mass user tier updates exceeding 20,000 records at a time. Individual row updates cause severe N+1 transaction locking.

## Decision
- All batch updates must be processed using a single CTE query utilizing standard `VALUES` expressions (`VALUES (x, y, z), (a, b, c)`).
- We explicitly forbid passing application arrays into native database `unnest()` functions to prevent memory overhead spikes on the Postgres query parser.
- The input must be explicitly chunked using a hardcoded `BATCH_SIZE` based on the parameterized row limits.
```

**3. Run native agent:**
```bash
claude
```

**4. Optimized Prompt:**
> Goal: Implement the batch update function `bulkUpdateUserTiers` inside `/src/services/billing.ts` to apply pre-computed tier updates to our users in bulk.
> 
> Context & Exclusions:
> - Rely on native repository mapping via `rtk` to analyze schema definitions.
> - Global path exclusions are enforced via `.claudeignore`. Do not attempt to read files outside active dependency graphs.
> - Adhere strictly to the architectural constraints outlined in `/docs/adr/004-use-cte-for-aggregations.md`.
> 
> Execution Gate 1 (Static Boundary Compilation):
> - Identify the exact number of parameterized columns (N) used per row in the Drizzle update schema.
> - Pre-compute the maximum safe batch size using the Node `pg` driver protocol limit: floor(65534 / N).
> - Hardcode the resulting evaluated integer as a constant in the TypeScript file (e.g., `const BATCH_SIZE = 21844;`). Do NOT write the mathematical expression to be evaluated at runtime.
> - Document the formula `floor(65534 / N)` exclusively within the JSDoc comments.
> 
> Execution Gate 2 (The Reflection Loop - DB Insight):
> - Draft a query utilizing a Common Table Expression (CTE) to perform the chunked batch update atomically.
> - Run the local database evaluation script to capture the `EXPLAIN ANALYZE` execution trace.
> - REFLECTION LOOP TRIGGER: Analyze the query plan. If the output reveals a "Seq Scan" (Sequential Scan) on a large dataset or a cost multiplier indicating a missing index, do NOT proceed. You must discard the draft, rewrite the SQL to force an index scan or optimize the join, and re-run the evaluation script. Repeat until the query plan is performant.
> 
> Execution Gate 3 (Edge-Case Test Loop):
> - Generate a test suite with 4 distinct variations: (1) Standard batch < 100, (2) Exact mathematical boundary, (3) Exceeding single-batch threshold, (4) Empty array.
> - Execute the test suite against the local PostgreSQL instance. If any test fails, enter a self-correction loop to patch the TypeScript logic and re-test.
> 
> Constraint: Do not provide conversational commentary. Emit the final production candidate only after successfully exiting all loops.

---

## 🚀 Phase 3: The System Upgrade (Scaling the Mindset)
Transitioning from manual prompt engineering to repository-level AI architecture.

**1. The "Mic Drop" Transition (What to say):**
> *"Writing a 300-word prompt every time we build a feature is not scalable. That prompt was just the engine block. Now, let's install it into the chassis. We take those exact boundaries and drop them into a native `CLAUDE.md` file. From now on, the agent is permanently constrained by our architecture."*

**2. Open the empty configuration file:**
```bash
# Open the empty CLAUDE.md file in the project root
nvim CLAUDE.md
```

**3. Paste the Repository-Level Constraints:**
```markdown
# AI Agent Execution Rules: Billing & Data Processing

## 1. Architectural Boundaries
- All batch updates and aggregations MUST comply with `/docs/adr/004-use-cte-for-aggregations.md`.
- Never use application-side `for` loops for data mutations. Use Common Table Expressions (CTEs).
- Strictly ignore the `src/legacy_monolith` directory.
- `src/legacy_monolith` exclusion is enforced at two layers: this file is the convention layer (agent instruction), and `.claudeignore` is the tooling layer (physical file visibility block). Both must be in place; `.claudeignore` is not optional commentary.

## 2. Compile-Time Math Limits
- The Node.js `pg` driver has a hard physical cap of 65,534 bind parameters.
- Always calculate batch sizes dynamically: `const BATCH_SIZE = Math.floor(65534 / N);` where N is the number of parameterized columns per row.
- Resolve this integer at design time. Do not defer the calculation to runtime.

## 3. Mandatory Reflection Loops
- Database Validation: Always run `EXPLAIN ANALYZE` locally on raw queries before generating TypeScript. If the plan shows a `Seq Scan` on a large dataset, rewrite the query to hit an index.
- QA Validation: Always generate boundary edge-case tests (empty array, exact threshold, overflowing threshold). Do not output final code until all tests pass in green.

## 4. Output Constraints
- Act as a deterministic compiler. Omit conversational filler, explanations, or narrative text. Output only the final, working code block once all execution gates pass.
```

---

## 🏆 Phase 4: The Autonomous Execution (The Grand Finale)
Running the fully bounded, context-aware agent. All optimizations are in place.

**1. The Setup (What to say):**
> *"We’ve established our context boundaries. We’ve locked away the legacy code. We’ve embedded the architectural ADRs and the physical database limits directly into the repository’s nervous system via `CLAUDE.md`. Now, let's see what happens when we give the agent a single, 7-word goal."*

**2. The Execution (The 7-Word Prompt):**
```bash
claude "Goal: Implement the bulkUpdateUserTiers function in billing.ts."
```

**3. The 'Play-by-Play' Commentary (While the agent thinks):**
- *"Notice it immediately reads `CLAUDE.md` and `.claudeignore`. It completely ignores the `legacy_monolith` honeypot."*
- *"Look at the calculation: It's applying the $65534 / 3$ math rule to determine the batch limit dynamically."*
- *"It’s writing the CTE using standard VALUES blocks because the ADR forbids unnesting arrays."*
- *"Now it's hitting the execution gate. It's running the test suite against the live Docker database..."*

**4. The Climax:**
Wait for the terminal to light up with the green Vitest output showing all 5 tests passing (including the 25,000 record stress test).

**5. The Conclusion:**
> *"Zero errors. Zero hallucinations. Perfect architectural compliance in under 40 seconds. This is what happens when you stop treating AI as a chatbot that writes code, and start treating it as a deterministic compiler that enforces your system's state."*

---

## 🌌 Phase 5: The Horizon (MCP & Database Skills)
The epilogue: Transitioning from text-bounded agents to fully integrated autonomous systems using MCP.

**1. The "What's Next" Hook (What to say):**
> *"We’ve successfully built a Stateless Compiler. We constrained the AI with context, math, and tests. But the agent is still technically 'blind' to the database—it only knows if the query is fast because Vitest tells it so. The ultimate evolution of this framework is giving the agent direct sensory access via MCP, or Model Context Protocol."*

**2. The Vision:**
> *"Imagine replacing our 'Execution Gate 2' with a native PostgreSQL Skill. Instead of writing a test script to validate the CTE, the agent drafts the SQL in memory, directly pings the database through the MCP server, reads the `EXPLAIN ANALYZE` output, and optimizes the index scan autonomously... BEFORE it ever writes a single line of code to your disk."*

**3. The Final Takeaway:**
> *"Context engineering sets the rules. Skills provide the senses. When you combine strict architectural boundaries in `CLAUDE.md` with native database skills, you don't just get an AI coding assistant. You get a Senior Database Engineer living natively inside your repository. Thank you."*
```
