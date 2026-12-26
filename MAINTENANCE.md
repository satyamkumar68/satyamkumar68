# Portfolio maintenance

GitHub Pages serves `main/docs`. The role of the profile repository is to host a static portfolio. It does not connect to a database or use API keys.

- [Knowledge Copilot](https://github.com/satyamkumar68/Enterprise-Knowledge-Compliance-Copilot/tree/main/eval) examples pair golden questions and recorded answers by ID (1, 3 and 36). Update answers, timings and model labels together.
- [MCP comparison](https://github.com/satyamkumar68/optimized-mcp-server/blob/main/benchmark.mjs) uses the six-record fixture and the GPT-4o tokenizer. Re-run before changing chart values.
- [Startup walkthrough](https://github.com/satyamkumar68/AI-Startup-Co-Founder-Team/blob/main/examples/01_b2b_saas_dental_receptionist.json) summarizes the supplied sample.
- [Finance Tracker](https://github.com/satyamkumar68/Finance-Tracker) is a static build snapshot. To refresh it, run `npm ci`, `node --test finance.test.mjs` and `npm run build` there. Copy the built JS and CSS from `dist/assets` to `docs/finance/app.js` and `docs/finance/style.css` respectively. If the build splits into multiple chunks, preserve filenames and adjust the relative paths in the demo HTML instead. Test Dashboard and Analytics before publishing.

Keep test data fictional and build artifacts free of credentials.
