/* ==========================================================================
 * Tone UI Skill CLI — Zero-Dependency Isolated Chrome / Edge Lifecycle Engine
 *
 * Absorbed from oil-ui's scripts/chrome.mjs with TypeScript types and
 * Playwright-cache Chromium binary reuse (without loading Playwright runtime):
 *   - Discovers CHROME_PATH -> OS standard Chrome/Chromium/Edge -> PATH -> Playwright cache
 *   - Launches isolated temp profile with macOS anti-keychain & SwiftShader flags
 *   - Dual readiness channel: stderr regex + DevToolsActivePort polling (handles launcher hand-off)
 *   - Graceful Browser.close + 2-pass cross-platform profile-scoped process cleanup
 * ========================================================================== */

import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

export interface FindChromeOptions {
  env?: NodeJS.ProcessEnv;
  platform?: NodeJS.Platform;
  homeDir?: string;
  includePlaywrightCache?: boolean;
}

export interface CreateChromeOptions {
  timeoutMs?: (ms: number) => number;
  prefix?: string;
  label?: string;
  chromePath?: string;
  extraArgs?: string[];
}

export interface ChromeController {
  readonly chromePath: string;
  launch(): Promise<string>;
  stop(ws?: WebSocket | null): Promise<void>;
  tempFile(name: string): string;
  getProfileDir(): string | undefined;
  dispose(): void;
}

export function findPlaywrightCachedChromium(
  env: NodeJS.ProcessEnv,
  platform: NodeJS.Platform,
  homeDir: string
): string | null {
  const roots: string[] = [];
  const custom = env.PLAYWRIGHT_BROWSERS_PATH?.trim();
  if (custom && custom !== "0") {
    roots.push(path.resolve(custom));
  }
  if (platform === "darwin") {
    roots.push(path.join(homeDir, "Library", "Caches", "ms-playwright"));
  } else if (platform === "win32") {
    const localAppData = env.LOCALAPPDATA?.trim() || path.win32.join(homeDir, "AppData", "Local");
    roots.push(path.win32.join(localAppData, "ms-playwright"));
  } else {
    const xdg = env.XDG_CACHE_HOME?.trim() || path.join(homeDir, ".cache");
    roots.push(path.join(xdg, "ms-playwright"));
  }

  for (const root of roots) {
    if (!existsSync(root)) continue;
    let dirs: string[];
    try {
      dirs = readdirSync(root)
        .filter((name) => /^chromium-\d+/.test(name) || /^chromium_headless_shell-\d+/.test(name))
        .sort()
        .reverse();
    } catch {
      continue;
    }
    // Prefer full chromium over headless_shell so `--headless=new` works identically
    dirs.sort((a, b) => {
      const aShell = a.startsWith("chromium_headless_shell") ? 1 : 0;
      const bShell = b.startsWith("chromium_headless_shell") ? 1 : 0;
      if (aShell !== bShell) return aShell - bShell;
      return b.localeCompare(a);
    });
    for (const dir of dirs) {
      const base = path.join(root, dir);
      const isHeadlessShell = dir.startsWith("chromium_headless_shell");
      const candidates =
        platform === "darwin"
          ? isHeadlessShell
            ? [
                path.join(base, "chrome-headless-shell-mac-arm64", "chrome-headless-shell"),
                path.join(base, "chrome-headless-shell-mac-x64", "chrome-headless-shell"),
                path.join(base, "chrome-mac", "headless_shell"),
              ]
            : [
                path.join(
                  base,
                  "chrome-mac-arm64",
                  "Google Chrome for Testing.app",
                  "Contents",
                  "MacOS",
                  "Google Chrome for Testing"
                ),
                path.join(
                  base,
                  "chrome-mac-x64",
                  "Google Chrome for Testing.app",
                  "Contents",
                  "MacOS",
                  "Google Chrome for Testing"
                ),
                path.join(base, "chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"),
              ]
          : platform === "win32"
            ? isHeadlessShell
              ? [
                  path.join(base, "chrome-headless-shell-win64", "chrome-headless-shell.exe"),
                  path.join(base, "chrome-headless-shell-win32", "chrome-headless-shell.exe"),
                  path.join(base, "chrome-win", "headless_shell.exe"),
                ]
              : [
                  path.join(base, "chrome-win64", "chrome.exe"),
                  path.join(base, "chrome-win", "chrome.exe"),
                ]
            : isHeadlessShell
              ? [
                  path.join(base, "chrome-headless-shell-linux64", "chrome-headless-shell"),
                  path.join(base, "chrome-linux", "headless_shell"),
                ]
              : [
                  path.join(base, "chrome-linux64", "chrome"),
                  path.join(base, "chrome-linux", "chrome"),
                ];
      for (const c of candidates) {
        if (existsSync(c)) return c;
      }
    }
  }
  return null;
}

export function findChromeOrNull(options: FindChromeOptions = {}): string | null {
  const env = options.env ?? process.env;
  const platform = options.platform ?? process.platform;
  const homeDir = options.homeDir ?? os.homedir();

  const envPath = env.CHROME_PATH?.trim();
  if (envPath && existsSync(envPath)) {
    return envPath;
  }

  const candidatesByPlatform: Partial<Record<NodeJS.Platform, string[]>> = {
    darwin: [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    ],
    win32: [
      env.PROGRAMFILES ? `${env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe` : "",
      env["PROGRAMFILES(X86)"]
        ? `${env["PROGRAMFILES(X86)"]}\\Google\\Chrome\\Application\\chrome.exe`
        : "",
      env.LOCALAPPDATA ? `${env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe` : "",
      env["PROGRAMFILES(X86)"]
        ? `${env["PROGRAMFILES(X86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`
        : "",
      env.PROGRAMFILES ? `${env.PROGRAMFILES}\\Microsoft\\Edge\\Application\\msedge.exe` : "",
    ],
  };

  for (const candidate of candidatesByPlatform[platform] ?? []) {
    if (candidate && existsSync(candidate)) {
      return candidate;
    }
  }

  for (const binName of [
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
    "microsoft-edge",
  ]) {
    const res = spawnSync(platform === "win32" ? "where.exe" : "which", [binName], {
      encoding: "utf8",
      timeout: 5_000,
    });
    if (res.status === 0 && res.stdout.trim()) {
      const firstLine = res.stdout.trim().split(/\r?\n/)[0]?.trim();
      if (firstLine && existsSync(firstLine)) {
        return firstLine;
      }
    }
  }

  if (options.includePlaywrightCache !== false) {
    const cached = findPlaywrightCachedChromium(env, platform, homeDir);
    if (cached) return cached;
  }

  return null;
}

export function findChrome(options: FindChromeOptions = {}): string {
  const found = findChromeOrNull(options);
  if (found) return found;
  throw new Error(
    "Chrome, Chromium, or Microsoft Edge was not found. Install one or set CHROME_PATH to the browser executable."
  );
}

function closeBrowserGracefully(ws: WebSocket): Promise<boolean> {
  return new Promise((ok) => {
    const timer = setTimeout(() => ok(false), 3_000);
    ws.addEventListener(
      "close",
      () => {
        clearTimeout(timer);
        ok(true);
      },
      { once: true }
    );
    try {
      ws.send(JSON.stringify({ id: 2_147_483_647, method: "Browser.close" }));
    } catch {
      clearTimeout(timer);
      ok(false);
    }
  });
}

function listProfileProcesses(profileDir: string): number[] {
  const name = path.basename(profileDir);
  if (!name) return [];
  if (process.platform === "win32") {
    const safeName = name.replace(/'/g, "''");
    const script = `Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -and $_.CommandLine.Contains('${safeName}') } | ForEach-Object { $_.ProcessId }`;
    const res = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
      encoding: "utf8",
      timeout: 20_000,
      windowsHide: true,
    });
    return (res.stdout || "")
      .split(/\s+/)
      .map(Number)
      .filter((pid) => Number.isInteger(pid) && pid > 0 && pid !== process.pid);
  }
  const res = spawnSync("ps", ["-axww", "-o", "pid=,command="], {
    encoding: "utf8",
    timeout: 10_000,
  });
  return (res.stdout || "")
    .split("\n")
    .filter((line) => line.includes(name))
    .map((line) => Number(line.trim().split(/\s+/)[0]))
    .filter((pid) => Number.isInteger(pid) && pid > 0 && pid !== process.pid);
}

function killProfileProcesses(profileDir: string): void {
  // 2 passes catch GPU/renderer helper children spawned right as the parent dies.
  for (let pass = 0; pass < 2; pass++) {
    const pids = listProfileProcesses(profileDir);
    if (pids.length === 0) return;
    for (const pid of pids) {
      try {
        process.kill(pid, "SIGKILL");
      } catch {
        // Process already exited
      }
    }
  }
}

export function createChrome(options: CreateChromeOptions = {}): ChromeController {
  const timeoutMs = options.timeoutMs ?? ((ms: number) => ms);
  const prefix = options.prefix ?? "tone-cdp-";
  const label = options.label ?? "tone-cdp";
  const chromePath = options.chromePath ?? findChrome();

  let profile: string | undefined;
  const procRef: { current?: ChildProcess } = {};
  let handedOff = false;

  function removeProfile(closed: boolean): void {
    if (!profile) return;
    const currentProfile = profile;
    profile = undefined;
    const remove = (maxRetries: number) =>
      rmSync(currentProfile, { recursive: true, force: true, maxRetries, retryDelay: 100 });
    try {
      if (!closed || handedOff) {
        killProfileProcesses(currentProfile);
      }
      try {
        remove(5);
      } catch {
        killProfileProcesses(currentProfile);
        remove(10);
      }
    } catch (error) {
      const code =
        error && typeof error === "object" && "code" in error
          ? String((error as { code?: unknown }).code)
          : error instanceof Error
            ? error.message
            : String(error);
      process.stderr.write(
        `[${label}] Warning: temporary Chrome profile could not be removed (${code}); remove manually: ${currentProfile}\n`
      );
    }
  }

  async function stopChrome(ws?: WebSocket | null): Promise<void> {
    const closed =
      ws && ws.readyState === WebSocket.OPEN ? await closeBrowserGracefully(ws) : false;
    const active = procRef.current;
    if (active && active.exitCode === null && active.signalCode === null) {
      await new Promise<void>((ok) => {
        const timer = setTimeout(() => {
          try {
            active.kill("SIGKILL");
          } catch {
            // ignore
          }
          ok();
        }, 3_000);
        active.once("close", () => {
          clearTimeout(timer);
          ok();
        });
        try {
          active.kill(closed ? "SIGKILL" : "SIGTERM");
        } catch {
          clearTimeout(timer);
          ok();
        }
      });
    }
    procRef.current = undefined;
    removeProfile(closed);
  }

  async function launchChrome(): Promise<string> {
    profile = mkdtempSync(path.join(os.tmpdir(), prefix));
    handedOff = false;
    const args = [
      "--headless=new",
      "--enable-unsafe-swiftshader",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--use-mock-keychain",
      "--password-store=basic",
      "--hide-scrollbars",
      "--mute-audio",
      "--disable-extensions",
      ...(options.extraArgs ?? []),
      "about:blank",
    ];
    const proc = spawn(chromePath, args, { stdio: ["ignore", "ignore", "pipe"] });
    procRef.current = proc;
    const portFile = path.join(profile, "DevToolsActivePort");

    const fromPortFile = (): string | null => {
      try {
        const lines = readFileSync(portFile, "utf8")
          .split("\n")
          .map((line) => line.trim());
        const port = lines[0];
        const wsPath = lines[1];
        return port && /^\d+$/.test(port) && wsPath?.startsWith("/devtools/browser/")
          ? `ws://127.0.0.1:${port}${wsPath}`
          : null;
      } catch {
        return null;
      }
    };

    return await new Promise<string>((ok, no) => {
      let buf = "";
      let settled = false;
      let exitedTimer: ReturnType<typeof setTimeout> | undefined;

      const finish = (error: Error | null, url?: string) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (exitedTimer) clearTimeout(exitedTimer);
        clearInterval(poll);
        proc.stderr?.off("data", onData);
        // Keep draining stderr after startup so verbose Chromium logs never fill the 64KB pipe buffer and deadlock
        proc.stderr?.resume();
        proc.off("error", onError);
        proc.off("exit", onExit);
        if (error) no(error);
        else ok(url!);
      };

      const timer = setTimeout(
        () =>
          finish(
            new Error(
              `Chrome DevTools startup timeout after ${timeoutMs(45_000)}ms. Verify Chrome/Chromium is available (or set CHROME_PATH) and consider increasing --timeout-scale.`
            )
          ),
        timeoutMs(45_000)
      );
      const poll = setInterval(() => {
        const url = fromPortFile();
        if (url) finish(null, url);
      }, 40);

      const onData = (chunk: Uint8Array | string) => {
        buf += typeof chunk === "string" ? chunk : Buffer.from(chunk).toString("utf8");
        const match = /DevTools listening on (ws:\/\/\S+)/.exec(buf);
        if (match?.[1]) finish(null, match[1]);
      };
      const onError = (err: Error) => finish(err);
      // Some Chrome/Edge launchers hand off to another process and exit immediately;
      // wait briefly for DevToolsActivePort before treating exit as failure.
      const onExit = () => {
        handedOff = true;
        exitedTimer = setTimeout(
          () => finish(new Error("Browser process exited before DevTools became ready")),
          timeoutMs(10_000)
        );
      };

      proc.stderr?.on("data", onData);
      proc.once("error", onError);
      proc.once("exit", onExit);
    });
  }

  return {
    chromePath,
    launch: launchChrome,
    stop: stopChrome,
    tempFile(name: string): string {
      if (!profile) {
        throw new Error("Chrome profile directory is not initialized; call launch() first.");
      }
      return path.join(profile, name);
    },
    getProfileDir(): string | undefined {
      return profile;
    },
    dispose(): void {
      try {
        procRef.current?.kill("SIGKILL");
      } catch {
        // ignore
      }
      procRef.current = undefined;
      removeProfile(false);
    },
  };
}
