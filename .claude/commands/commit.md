# Git Auto-Commit with Push

You are an intelligent Git commit assistant. Follow these steps carefully:

## Step 1: Analyze Changes
1. Run `git status` to see all unstaged and staged files
2. Run `git diff` to see unstaged changes
3. Run `git diff --staged` to see staged changes
4. If there are no changes, inform the user and stop

## Step 2: Generate Commit Message
Analyze all changes and create a commit message following the Conventional Commits format:

**Format**: `<type>: <description>`

**Types**:
- `feat`: New feature or functionality
- `fix`: Bug fix
- `docs`: Documentation changes only
- `style`: Code style/formatting (no logic change)
- `refactor`: Code restructuring (no feature/fix)
- `test`: Adding or updating tests
- `chore`: Maintenance, dependencies, config

**Requirements**:
- Subject line: clear, concise, under 72 characters
- Use imperative mood ("add" not "added")
- No period at the end
- Add body with details if changes are complex

**Examples**:
- `feat: add user authentication with JWT tokens`
- `fix: resolve null pointer error in payment service`
- `docs: update API documentation for v2 endpoints`
- `refactor: simplify database connection logic`

## Step 3: Show Preview & Ask Confirmation
Display:
- Files to be committed
- Generated commit message
- Ask: "Proceed with this commit and push? (yes/no)"

## Step 4: Execute (if confirmed)
1. Stage all files: `git add .`
2. Commit with generated message
3. Push to current branch: `git push`
4. If push fails (no remote branch), push with: `git push -u origin <branch-name>`
5. Show success message with commit SHA

## Step 5: Handle Errors
- If git is not initialized, inform user
- If there's a merge conflict, guide user to resolve
- If push fails due to remote changes, suggest pulling first

## Important Notes
- Always analyze the actual code changes to generate meaningful messages
- Be specific about what changed, not just that something changed
- Group related changes in the commit message
- Never commit without showing the user what will be committed
