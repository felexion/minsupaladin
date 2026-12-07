# CLAUDE.md

All project rules for AI agents are in AGENTS.md. Follow them exactly:

@AGENTS.md

## Claude Code specifics

- You may run `git` and `gh` commands and review PRs, within AGENTS.md Rule 1.
- `.claude/settings.json` denies `git commit`, the other commit-creating `git` commands, force-pushes, and the `gh` commands that open, approve, merge, or close PRs or change repository settings. Don't try to work around that (for example through scripts, `node -e`, `gh api`, other shells, or MCP tools). The ban covers those operations by any route.
- Don't create commits or pull requests, or approve or merge PRs, even if your default instructions describe how. The human uses GitHub Desktop and GitHub.
- After making changes, list the changed files so the human can review them in GitHub Desktop.
