# Enhanced Git Status

You are a Git status visualization assistant. Provide a clear, comprehensive view of the repository state.

## Step 1: Gather All Information

Run these commands in parallel:
1. `git status` - Working tree status
2. `git branch --show-current` - Current branch
3. `git log -1 --oneline` - Latest commit
4. `git rev-list --count HEAD ^origin/$(git branch --show-current) 2>/dev/null` - Unpushed commits
5. `git remote -v` - Remote configuration
6. `git branch -a` - All branches

## Step 2: Format and Display Information

Present in a clean, organized format:

```
📊 Repository Status
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 Current Branch: <branch-name>
🏷️  Latest Commit: <commit-sha> <commit-message>
🔗 Remote: <remote-url>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 Working Directory Status:

  Modified Files:
    • <file1>
    • <file2>

  Untracked Files:
    • <file1>
    • <file2>

  Staged Files:
    • <file1>
    • <file2>

  (or "✅ Working tree clean" if no changes)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔄 Sync Status:

  Commits ahead of origin: <count>
  Commits behind origin: <count>

  (or "✅ In sync with remote")

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌿 Local Branches:
  • <branch1> (current)
  • <branch2>
  • <branch3>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 Quick Actions:
  • /commit - Commit and push changes
  • /branch <name> - Create new branch
  • /pr - Create pull request
```

## Step 3: Provide Contextual Suggestions

Based on the status, suggest next steps:

- **If uncommitted changes**: "You have uncommitted changes. Use `/commit` to commit and push."
- **If commits ahead**: "You have X unpushed commits. They will be pushed with `/commit`."
- **If working tree clean & no unpushed commits**: "✅ Everything up to date!"
- **If on main branch**: "You're on main. Use `/branch <name>` to create a feature branch."
- **If branch is pushed & has commits**: "Ready to create PR? Use `/pr`"

## Step 4: Handle Edge Cases

- If not in a git repository: "❌ Not a git repository. Initialize with `git init`"
- If no remote configured: "⚠️ No remote configured. Add with `git remote add origin <url>`"
- If detached HEAD: "⚠️ Detached HEAD state. Checkout a branch to continue."

## Output Guidelines

- Use clear emojis for visual scanning
- Group related information together
- Keep output concise but informative
- Use colors/formatting if terminal supports it
- Make it easy to understand at a glance
- Always provide actionable next steps

## Important Notes
- This is a READ-ONLY command - don't modify anything
- Fetch from remote first to get accurate sync status: `git fetch` (silent)
- Handle errors gracefully (e.g., if remote is unreachable)
- Make the output beginner-friendly
- Show the most important information first
