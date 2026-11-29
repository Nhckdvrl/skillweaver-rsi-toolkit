# SkillWeaver RSI Toolkit

A [PenguinHarness](https://github.com/Prism-Shadow/penguin-harness) plugin that runs SkillWeaver ([Zheng et al., 2025, arXiv 2504.07079](https://arxiv.org/abs/2504.07079); upstream [OSU-NLP-Group/SkillWeaver](https://github.com/OSU-NLP-Group/SkillWeaver)) on an agent.

The agent explores a website on its own and proposes skills worth having. It practises each one. The successful attempts are honed into tested, reusable API scripts. These go into a skill library that the agent reads on later web tasks. With a published Benchmark of tasks on the same site, the toolkit measures the empty library and the final library on it.

The plugin carries one Skill, `skillweaver-rsi-toolkit`, and no server code. The method was read against upstream at `f2a63d65d0f6ff46ac30e817cede8797f8f25b97`. `skills/skillweaver-rsi-toolkit/references/source-notes.md` maps each upstream function to its counterpart here and lists every declared adaptation.

## Requirements

- PenguinHarness 0.2.19 or later.
- The agent browser: the desktop app, or the paired Chrome extension. The Skill stops when `penguin browser status` reports it unavailable.
- The Skill uses `run_subagent`, so it runs in a top-level Session.

## Install

From the plugin index, once listed, install `skillweaver-rsi-toolkit` from the Plugins page.

From the release tarball, on the server's machine:

```bash
penguin plugin install https://github.com/Nhckdvrl/skillweaver-rsi-toolkit/releases/download/v0.1.0/skillweaver-rsi-toolkit-0.1.0.tgz
```

Then install it on an agent (Plugins page, Install on Agent) and start it with the card's quick-start prompt.

## What it does on your machine

Read this before you run it.

- **It drives a browser.** Every practice and measurement cell uses the agent browser through `penguin browser` to open, read and act on the website you name. The API scripts it learns are Node modules that call `penguin browser` as well.
- **It starts subprocesses.** It runs `penguin run` for every Target cell, `node` for its controller tool and for the learned API scripts, and `tar` for State snapshots. The API scripts run with the same rights as the Target's own shell. The code check applied to them is a quality gate, not a sandbox.
- **It writes inside the Project:**
  - the Target agent's State (its skill library Skill, one fixed line in its `AGENTS.md`, version bumps);
  - snapshots beside the State;
  - Workspaces for each cell;
  - the Benchmark's `scoreboard.yaml`;
  - its own records in the running Session's scratchpad.
- **It reaches the network** only through the website you name and the harness's model calls. On a public website (`live_site: true`, the default), proposals that would create accounts, publish, reserve, contact support or otherwise affect other users are discarded. That rule is an instruction to the agents, not an enforced block.
- **What is enforced and what is an instruction** is listed in the Skill's report section. In short:
  - Checked at run time: the library fingerprint, State fingerprints around every cell, the Trace audit of every cell, the runtime check and the code check.
  - Instructions only: role scope, the Target's read-only duty, the network and live-site rules, and the 10-action limit.

## Verification

The toolkit was measured on a self-hosted WebArena Shopping site:
- 30 tasks × 3 runs;
- the empty library against the library learned in 40 practice iterations;
- the same Target, model and site reset for both measurements.

The two scored the same: 62.22 and 62.22 (56/90 each). The learned APIs were mostly cart and checkout operations, while the tasks mostly read information.

The review discussion is in [Prism-Shadow/penguin-harness#1690](https://github.com/Prism-Shadow/penguin-harness/pull/1690). It also covers the contamination audit that led to the per-cell State and Trace checks. The evidence is at [Nhckdvrl/penguin-harness@94a2fd3](https://github.com/Nhckdvrl/penguin-harness/tree/94a2fd3ee21d35da8f71bbc500628c05b59a9860/experiments/skillweaver-webarena).

## Development

```bash
npm install
npm run build   # writes ifaces.json from src/index.ts
npm test
```

`npm pack` runs the build first.

## License

Apache-2.0, see [LICENSE](LICENSE). The role instructions and API rules adapt upstream SkillWeaver's prompt templates under the MIT license. Its text is reproduced in `skills/skillweaver-rsi-toolkit/references/source-notes.md`. `references/evaluation.md` is the common evaluation reference of the PenguinHarness RSI toolkits (Apache-2.0).
