# Playback MCP for Claude Code

Control YouTube in your real browser tab from Claude Code. Ask Claude to pause, seek, change
speed, loop a section several times with a speed ramp (for example 0.5× → 0.75× → 1×), play a
list of clips back to back, save named timestamps, and search the video's transcript to jump
to a topic. It is built for practicing music, studying lectures, and reviewing talks.

## Requirements

- **The Playback MCP Chrome extension.** The plugin only starts the MCP server; the extension
  is what drives the YouTube tab. Install it from the
  [Chrome Web Store](https://chromewebstore.google.com/detail/playback-mcp/nggfclklnclpmoclihggncjhccbecbed).
- **Node.js ≥ 23.4** (Node 24 LTS recommended), because the server uses the built-in `node:sqlite`.
- Chrome, or another Chromium browser that runs Chrome Web Store extensions.

## Install

```text
/plugin marketplace add BlaiseMoses01/playback-mcp
/plugin install playback-mcp@playback-mcp
```

Then open a YouTube video and ask, for example: _"loop 1:10 to 1:25 four times, starting at
half speed"_ or _"find where they talk about hooks."_

## What it runs

The plugin starts one local stdio MCP server with `npx -y playback-mcp@<version>`, pinned to
the exact npm release that matches this plugin version. That server talks to the extension
over a WebSocket on `127.0.0.1:8765` only, and only the extension's own origin and local Node
clients may connect. Saved videos and timestamps are kept in a local SQLite file on your
machine.

It also includes one skill, `youtube-practice`, which tells Claude how to combine transcript
search, loops with speed ramps, and saved timestamps for practice and study sessions.

## What it sends over the network

- `npx` downloads the `playback-mcp` package from the npm registry the first time it runs.
- When you use `get_transcript` or `search_transcript`, the server fetches that video's
  captions from YouTube (`www.youtube.com`).

Nothing else leaves your machine: no accounts, no API keys, no analytics. See the
[privacy policy](https://blaisemoses01.github.io/playback-mcp/privacy/).

## Links

- Project and full docs: https://github.com/BlaiseMoses01/playback-mcp
- Website: https://blaisemoses01.github.io/playback-mcp/
- Issues: https://github.com/BlaiseMoses01/playback-mcp/issues

MIT licensed.
