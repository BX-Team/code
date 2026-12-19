export type AgentKind = 'riven' | 'cli' | 'phone' | 'computer' | 'unknown';

/** What a session's User-Agent says; versions are left out, so an updated browser is the same device. */
export interface Agent {
  kind: AgentKind;
  browser: string | null;
  os: string | null;
}

/** Riven Launcher sends its own name, everything else is a browser or a command-line tool. */
export function parseAgent(userAgent: string | null | undefined): Agent {
  const agent = userAgent ?? '';
  if (!agent) return { kind: 'unknown', browser: null, os: null };
  if (/riven/i.test(agent)) return { kind: 'riven', browser: null, os: null };
  if (/curl|wget|httpie/i.test(agent)) return { kind: 'cli', browser: null, os: null };
  const browser = /Edg\//.test(agent)
    ? 'Edge'
    : /OPR\//.test(agent)
      ? 'Opera'
      : /Firefox\//.test(agent)
        ? 'Firefox'
        : /Chrome\//.test(agent)
          ? 'Chrome'
          : /Safari\//.test(agent)
            ? 'Safari'
            : null;
  const os = /Android/.test(agent)
    ? 'Android'
    : /iPhone|iPad/.test(agent)
      ? 'iOS'
      : /Windows/.test(agent)
        ? 'Windows'
        : /Mac OS X/.test(agent)
          ? 'macOS'
          : /Linux/.test(agent)
            ? 'Linux'
            : null;
  return { kind: /Android|iPhone|iPad|Mobile/.test(agent) ? 'phone' : 'computer', browser, os };
}
