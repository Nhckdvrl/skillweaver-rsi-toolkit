# Changelog

## 0.1.0 — 2026-11-30

First standalone release. The plugin was reviewed as `plugins/skillweaver-rsi-toolkit` in [Prism-Shadow/penguin-harness#1690](https://github.com/Prism-Shadow/penguin-harness/pull/1690) and moved here after the RSI toolkits left that repository.

- Packaged on its own: unscoped name, `penguin-gen-ifaces` from `@prismshadow/penguin-core` for `ifaces.json`, a self-contained `tsconfig.json`, and tests that no longer import from the harness checkout.
- The Benchmark's folder follows the PenguinHarness 0.2.19+ convention. It is the `BENCHMARK_DIR` the request names, by default `PROJECT_DIR/agents/default_agent/app/data/benchmark/<benchmark_id>`. `penguin run` is launched without `PENGUIN_HOME`. `references/evaluation.md` is the common copy the RSI platform's toolkits now ship.
