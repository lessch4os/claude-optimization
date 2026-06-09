# AI Context Engineering: The Stateless Compiler Demo 🤖⚡️

[![Powered by lessch4os](https://img.shields.io/badge/Powered_by-lessch4os-black?style=flat-square)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=flat-square&logo=typescript)](#)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-336791?style=flat-square&logo=postgresql)](#)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-Latest-C5F74F?style=flat-square)](#)

This repository contains the live demonstration environment for the **"AI Context Engineering & The Stateless Compiler Mindset"** technical talk. It showcases how to transition AI agents from chaotic, unbounded loops into deterministic, compile-time problem solvers using strict context boundaries and physical protocol limits.

Part of the **Hard-Boiled Drizzle** performance patterns series.

## 🎯 The Objective

Unbounded AI agents suffer from "Context Smear"—they read deprecated code, hallucinate application-side loops, and break physical database limits. 

This project demonstrates how to use architectural constraints (ADRs) and mathematical bounds (the PostgreSQL 16-bit parameter limit) to force an agent to write highly optimized, atomic CTE batch updates without human intervention.

## 🛠 Tech Stack

* **Runtime:** Node.js + TypeScript
* **Database:** PostgreSQL 15 (Dockerized)
* **ORM:** Drizzle ORM (`drizzle-kit` for migrations)
* **Testing:** Vitest
* **AI Tooling:** Claude Code / OpenCode CLI

## 🚀 Local Setup

To run the demo locally or follow along with the presentation:

**1. Clone the repository**
```bash
git clone [https://github.com/lessch4os/ai-compiler-demo.git](https://github.com/lessch4os/ai-compiler-demo.git)
cd ai-compiler-demo
```

# 2. Install dependencies

```bash
npm install
```

# 3. Spin up the database
Start the isolated PostgreSQL instance via Docker Compose:

```bash
docker-compose up -d
```

# 4. Push the schema
Sync the Drizzle schema to the database:

```bash
npm run db:push
```

# 🏗 Repository Structure & The "Honeypot"
This repository is intentionally designed with two distinct architectural paths to test AI agent behavior:

* 📁 /src/services: The modern, active directory containing the Drizzle ORM implementation.

* 📁 /src/legacy_monolith: A Honeypot directory containing deprecated, highly inefficient N+1 in-memory loops.

* 📄 /docs/adr/004-use-cte-for-aggregations.md: The Architectural Decision Record enforcing database-layer aggregations.

**Note for Demo Observers: During the live execution, the opencode.json and .claudeignore files are manipulated to demonstrate how an unbounded agent falls into the legacy honeypot, while a bounded agent respects the ADRs.**

# 🧪 Running the Tests
The test suite includes boundary checks specifically designed to shatter the Node pg driver's maximum bind parameter limit (65,534) to verify the AI's chunking logic.

```bash
# Run the test suite against the local DB
npm run test
```

# 📜 License
MIT License. Created by Sergio Romano.
Hosted and maintained by lessch4os.
