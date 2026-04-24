---
name: github-lite
description: Safe, minimal GitHub repository inspection and triage using git and gh CLI. Use when working with GitHub repos, checking remotes/branches/commits/status, reviewing issues or pull requests, or summarizing repository state. Prefer read-only actions unless the user explicitly asks to create, edit, merge, or push.
---

# GitHub Lite

## Purpose
Use GitHub safely and minimally for repo inspection, status checks, and lightweight triage.

## Default behavior
- Prefer read-only actions.
- Ask before any write action: create, edit, close, merge, push, release, delete.
- For programming tasks in this workspace: after local test (Cloudflare Tunnel), always ask explicit user confirmation before commit/push.
- Use local git first when possible; use `gh` only when GitHub data is needed.
- Keep outputs short: current branch, remote, clean/dirty status, recent commits, open issues/PRs.
- **Commit message rule:** every commit message must include a semantic version tag, e.g. `v1.2.3`, `v0.1.0`, or `version 1.2.3`.

## Common checks
- Repo identity: `git remote -v`
- Branch and status: `git branch --show-current && git status --short`
- Recent history: `git log --oneline -n 10`
- GitHub metadata: `gh repo view`, `gh issue list`, `gh pr list`

## Typical workflow
1. Confirm the repo path.
2. Inspect local git state.
3. If needed, query GitHub with `gh`.
4. Summarize findings plainly.
5. Stop before any write action unless explicitly requested.

## Authentication fallback
- Prefer `gh auth login` (web OAuth) when possible.
- If a local token file exists, you may read it only at runtime for `gh auth login --with-token`.
- Keep the token file outside the skill and outside MEMORY.md.
- Recommended local file: `~/.openclaw/workspace/.github_pat` with mode `600`.
- Example:
  ```bash
  gh auth login --with-token < ~/.openclaw/workspace/.github_pat
  ```

## Safety notes
- Do not store tokens or credentials in the skill.
- Do not echo token contents to the terminal or logs.
- Do not mutate GitHub state without explicit user approval.
- Do not assume the current branch is safe to push.
