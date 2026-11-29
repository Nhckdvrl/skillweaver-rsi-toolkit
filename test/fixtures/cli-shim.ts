/**
 * The PenguinHarness server's `penguin` launcher scripts, copied from
 * `packages/server/src/services/cli-shim.ts` of Prism-Shadow/penguin-harness at
 * 4c3bf737b7cb9f5562594115dd1f2adddea0b0f8 (Apache-2.0). The API runtime reads the Windows
 * one, so the tests build real launchers to read rather than hand-written look-alikes.
 */

/** What a launcher runs, and for which data root. */
export interface ShimLaunch {
  /** The data root the CLI targets unless its caller set `PENGUIN_HOME`. */
  root: string;
  /** The server's database path when it is not `<root>/web.db` (PENGUIN_WEB_DB). */
  databasePath?: string | null;
  execPath: string;
  execArgs?: readonly string[];
  entry: string;
  electron: boolean;
}

export function posixShimScript(launch: ShimLaunch): string {
  const argv = [launch.execPath, ...(launch.execArgs ?? []), launch.entry].map(posixQuote);
  const databasePath = launch.databasePath ?? null;
  return [
    "#!/bin/sh",
    "# penguin CLI shim, rewritten by the PenguinHarness server at every start.",
    "# Runs the CLI of the harness that serves this data root, on that server's own runtime,",
    "# against this data root unless the caller set PENGUIN_HOME (or passes --root / --server).",
    'if [ -z "${PENGUIN_HOME-}" ]; then',
    `  PENGUIN_HOME=${posixQuote(launch.root)}; export PENGUIN_HOME`,
    ...(databasePath !== null
      ? [`  PENGUIN_WEB_DB=${posixQuote(databasePath)}; export PENGUIN_WEB_DB`]
      : []),
    "fi",
    ...(launch.electron ? ["export ELECTRON_RUN_AS_NODE=1"] : []),
    `exec ${argv.join(" ")} "$@"`,
    "",
  ].join("\n");
}

export function windowsShimScript(launch: ShimLaunch): string {
  const argv = [launch.execPath, ...(launch.execArgs ?? []), launch.entry].map(
    (part) => `"${cmdLiteral(part)}"`,
  );
  const databasePath = launch.databasePath ?? null;
  return [
    "@echo off",
    "rem penguin CLI shim, rewritten by the PenguinHarness server at every start.",
    "rem Runs the CLI of the harness that serves this data root, on that server's own runtime,",
    "rem against this data root unless the caller set PENGUIN_HOME (or passes --root / --server).",
    "setlocal",
    // The database first: once PENGUIN_HOME is set, the condition no longer holds.
    ...(databasePath !== null
      ? [`if not defined PENGUIN_HOME set "PENGUIN_WEB_DB=${cmdLiteral(databasePath)}"`]
      : []),
    `if not defined PENGUIN_HOME set "PENGUIN_HOME=${cmdLiteral(launch.root)}"`,
    ...(launch.electron ? ['set "ELECTRON_RUN_AS_NODE=1"'] : []),
    `${argv.join(" ")} %*`,
    "exit /b %errorlevel%",
    "",
  ].join("\r\n");
}

function posixQuote(value: string): string {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}

function cmdLiteral(value: string): string {
  return value.replaceAll("%", "%%");
}
