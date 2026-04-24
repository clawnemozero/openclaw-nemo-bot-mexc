# GitHub Lite Reference

## Safe command patterns

### Local repo inspection
```bash
git remote -v
git branch --show-current
git status --short
git log --oneline -n 10
```

### GitHub read-only queries
```bash
gh repo view
gh issue list --limit 10
gh pr list --limit 10
```

### Useful summaries
- Current branch
- Clean/dirty working tree
- Upstream remote
- Recent commits
- Open issues / open PRs

## Approval boundary
Require user approval before:
- `git push`
- `gh pr merge`
- `gh issue close`
- `gh release create`
- any command that changes remote state
