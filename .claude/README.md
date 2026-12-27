# Claude Code scaffold

This directory contains project customization for Claude Code.

- `skills/`: reusable, on-demand workflows.
- `agents/`: specialized agent definitions.
- `commands/`: reserved for custom slash command definitions.
- `hooks/`: documentation or hook scripts; enabled hooks belong in `settings.json`.
- `settings.json`: project hook and Claude Code settings.

The root `CLAUDE.md` file contains always-on project instructions.

The root `.mcp.json` file configures project MCP servers. MCP is project-level configuration and therefore is intentionally outside `.claude/`.

Plugins are distributable packages and normally live in a separate `.claude-plugin/` structure when this repository publishes one.
