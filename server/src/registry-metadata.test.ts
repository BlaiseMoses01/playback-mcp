import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// Guards the MCP Registry metadata (repo-root server.json) against drifting from the
// npm package. The registry rejects a publish whose versions don't match the npm
// release, or whose name doesn't match the package's `mcpName`.
const readJson = (rel: string) =>
  JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8')) as Record<string, unknown>;

const pkg = readJson('../package.json') as { name: string; version: string; mcpName?: string };
const server = readJson('../../server.json') as {
  name: string;
  version: string;
  description: string;
  packages: { registryType: string; identifier: string; version: string }[];
};

describe('server.json (MCP Registry metadata)', () => {
  it('uses the same name as the npm package mcpName', () => {
    expect(pkg.mcpName).toBeDefined();
    expect(server.name).toBe(pkg.mcpName);
  });

  it('keeps every version in sync with server/package.json', () => {
    expect(server.version).toBe(pkg.version);
    for (const p of server.packages) expect(p.version).toBe(pkg.version);
  });

  it('points its npm package at playback-mcp', () => {
    const npm = server.packages.filter((p) => p.registryType === 'npm');
    expect(npm).toHaveLength(1);
    expect(npm[0].identifier).toBe(pkg.name);
  });

  it('keeps the description within the registry limit', () => {
    expect(server.description.length).toBeGreaterThan(0);
    expect(server.description.length).toBeLessThanOrEqual(100);
  });
});

// Guards the Claude Code plugin (plugin/) the same way. The plugin pins the exact npm
// version it runs, because Anthropic's directory rejects an unpinned `npx` server.
const plugin = readJson('../../plugin/.claude-plugin/plugin.json') as {
  name: string;
  version: string;
};
const pluginMcp = readJson('../../plugin/.mcp.json') as {
  mcpServers: Record<string, { command: string; args: string[] }>;
};
const marketplace = readJson('../../.claude-plugin/marketplace.json') as {
  plugins: { name: string; source: string }[];
};

describe('Claude Code plugin', () => {
  it('has the same version as server/package.json', () => {
    expect(plugin.version).toBe(pkg.version);
  });

  it('runs the exact npm release with npx', () => {
    const server = pluginMcp.mcpServers['playback-mcp'];
    expect(server).toBeDefined();
    expect(server.command).toBe('npx');
    expect(server.args).toContain(`${pkg.name}@${pkg.version}`);
  });

  it('is listed in the repo marketplace under the same name', () => {
    const entry = marketplace.plugins.find((p) => p.name === plugin.name);
    expect(entry?.source).toBe('./plugin');
  });
});
