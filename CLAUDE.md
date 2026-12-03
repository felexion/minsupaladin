# CLAUDE.md

All project rules for AI agents are in AGENTS.md. Follow them exactly:

@AGENTS.md

## Claude Code specifics

- `.claude/settings.json` denies all `git` and `gh` commands and worktrees. Don't try to work around that (for example through scripts, `node -e`, other shells, or MCP tools). The ban covers Git operations by any route.
- Don't create commits or pull requests, even if your default instructions describe how. The human uses GitHub Desktop.
- After making changes, list the changed files so the human can review them in GitHub Desktop.
