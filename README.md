![Satyam Kumar — AI engineer and full-stack developer](banner.svg)

[Portfolio](https://satyamkumar68.github.io/satyamkumar68/) &nbsp; / &nbsp; [Résumé](https://satyamkumar68.github.io/satyamkumar68/resume.html) · [PDF](https://satyamkumar68.github.io/satyamkumar68/Satyam-Kumar-Resume.pdf) &nbsp; / &nbsp; [LinkedIn](https://www.linkedin.com/in/satyam-kumar-1912025113s) &nbsp; / &nbsp; [Email](mailto:satyam95672@gmail.com)

I’m Satyam, an AI and Data Science student in Gurugram, India. I build retrieval-augmented generation (RAG) systems and AI agents. My favorite questions to debug are the ones where the model gives a plausible answer from the wrong passage.

## [Knowledge Copilot](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot) &nbsp; · &nbsp; Hybrid RAG

An incident policy gives the team **30 minutes to respond** and **60 minutes to post an update**. How do you get a search system to return the right deadline with the right source?

I keep severity records together, filter by read permission in PostgreSQL, and combine vector and keyword rankings with reciprocal rank fusion. The assistant can quote a field directly, answer with a local model or decline when the evidence is missing.

| Engineering check | Result on the development corpus |
| --- | --- |
| [Chunk boundaries](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/blob/main/docs/CHUNKING.md) | Section-aware splitting preserved 4 of 4 incident records. Fixed windows preserved 2 of 4 at the same target size. |
| [Response time](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/blob/main/eval/results/phase3_comparison.md) | Mean completion fell from 12.59 to 8.98 seconds across 68 questions. |
| [Access controls](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/blob/main/eval/results/phase3_final_retrieval.json) | No unauthorized passages appeared in 12 restricted-query checks. |

**[Try Knowledge Copilot →](https://satyam-knowledge-copilot.vercel.app/)** &nbsp; · &nbsp; [Explore the RAG pipeline](https://satyamkumar68.github.io/satyamkumar68/knowledge-copilot.html#pipeline) &nbsp; · &nbsp; [Read the SQL](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/blob/main/app/retrieval/retriever.py) &nbsp; · &nbsp; [View CI runs](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/actions)

## [AI Startup Co-Founder Team](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team) &nbsp; · &nbsp; Multi-agent planning

A [sample dental clinic](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/examples/01_b2b_saas_dental_receptionist.json) wants an AI receptionist to book appointments. What happens if the receptionist and a staff member both claim the **same time slot**? That question turns a feature request into a requirement for two-way calendar sync.

I built a **five-agent LangGraph workflow** that takes an idea through market analysis, product requirements, architecture and a pitch. A critic challenges the plan and proposes a first experiment. The live demo streams each role’s work. The full local studio also records objections, replies and revisions.

| Engineering check | Result from local validation |
| --- | --- |
| [Peer review](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/docs/VALIDATION.md) | One run produced 8 drafts, 8 reviews and a debate with 3 challenges, 3 replies and a verdict. |
| [Evidence checks](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/docs/VALIDATION.md) | One quote matched its source and one was excluded. The plan still needed review because the sample sources could not establish demand. |
| [Automated tests](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/docs/VALIDATION.md) | 176 backend tests and 9 frontend tests passed. |

**[Try Startup Studio →](https://satyam-startup-studio.vercel.app/)** &nbsp; · &nbsp; [Explore the case study](https://satyamkumar68.github.io/satyamkumar68/startup-team.html) &nbsp; · &nbsp; [Read the workflow](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/backend/app/graph/workflow.py) &nbsp; · &nbsp; [View CI runs](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/actions)

## Other work

- **[MCP Server](https://github.com/satyamkumar68/optimized-mcp-server)** — A TypeScript experiment measuring tool responses. On the same six records, compact JSON used 205 tokens, YAML 250 and indented JSON 308. [Reproduce the comparison](https://github.com/satyamkumar68/optimized-mcp-server/blob/main/benchmark.mjs).
- **[AI Resume Builder](https://github.com/satyamkumar68/AI-Resume-Builder)** — A React editor with Express, MongoDB and a FastAPI analysis service. [See the architecture](https://satyamkumar68.github.io/satyamkumar68/resume-builder.html).

[Try Finance Tracker](https://satyamkumar68.github.io/satyamkumar68/finance/) · [Java exam portal](https://github.com/satyamkumar68/online-exam-system) · [Python exercises](LEARNING.md) · [All projects](https://satyamkumar68.github.io/satyamkumar68/projects.html)
