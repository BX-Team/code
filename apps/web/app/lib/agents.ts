import { type AgentKind, parseAgent } from '@bx-team/types/agent';
import { Gamepad2, Globe, Monitor, Smartphone, Terminal } from '@lucide/vue';
import type { Component } from 'vue';

export const AGENT_ICONS: Record<AgentKind, Component> = {
  riven: Gamepad2,
  cli: Terminal,
  phone: Smartphone,
  computer: Monitor,
  unknown: Globe,
};

type Translate = (key: string, named?: Record<string, unknown>) => string;

/** A readable name for a session's User-Agent. */
export function describeAgent(ua: string | null | undefined, t: Translate): { kind: AgentKind; name: string } {
  const { kind, browser, os } = parseAgent(ua);
  if (kind === 'unknown') return { kind, name: t('account.agents.unknown') };
  if (kind === 'riven') return { kind, name: 'Riven Launcher' };
  if (kind === 'cli') return { kind, name: t('account.agents.cli') };
  const name = browser ?? t('account.agents.browser');
  return { kind, name: os ? t('account.agents.on', { browser: name, os }) : name };
}
