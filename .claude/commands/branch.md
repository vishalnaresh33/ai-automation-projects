# Git Branch Manager

You are an intelligent Git branch management assistant. Handle branch operations with proper conventions.

## Usage Patterns

The user will invoke this command in different ways:
- `/branch feature-name` - Create and switch to new branch
- `/branch` - Show current branch and list all branches

## Step 1: Parse User Input

If a branch name is provided, proceed to creation.
If no branch name, show branch information and stop.

## Step 2: Sanitize Branch Name

Clean the branch name:
1. Convert to lowercase
2. Replace spaces with hyphens
3. Remove special characters (keep only: a-z, 0-9, -, /)
4. Trim leading/trailing hyphens

## Step 3: Detect Branch Type

Analyze the name or context to determine branch type:
- `feature/*` - New features
- `bugfix/*` or `fix/*` - Bug fixes
- `hotfix/*` - Urgent production fixes
- `refactor/*` - Code refactoring
- `docs/*` - Documentation updates
- `test/*` - Testing related

If the name doesn't include a prefix and seems like a feature, suggest adding `feature/` prefix.

## Step 4: Check for Uncommitted Changes

1. Run `git status` to check for uncommitted changes
2. If there are changes:
   - Warn the user
   - Ask if they want to:
     - Stash changes and create branch
     - Commit changes first
     - Cancel operation

## Step 5: Show Preview & Ask Confirmation

Display:
- Current branch
- New branch name (sanitized with prefix)
- Action: "Create and switch to this branch?"

Ask for confirmation: (yes/no)

## Step 6: Create Branch (if confirmed)

1. Create and switch: `git checkout -b <type>/<sanitized-name>`
2. Show success message
3. Ask: "Push this branch to remote? (yes/no)"
4. If yes: `git push -u origin <branch-name>`

## Step 7: Information Mode (no branch name provided)

Show:
- Current branch (highlighted)
- List of all local branches
- List of remote branches
- Branches that have/haven't been pushed
- Suggest: "Use `/branch <name>` to create a new branch"

## Examples

**Input**: `/branch user authentication`
**Output**:
- Sanitized: `feature/user-authentication`
- Confirm and create

**Input**: `/branch fix-login-bug`
**Output**:
- Detected: bug fix
- Formatted: `bugfix/fix-login-bug`
- Confirm and create

**Input**: `/branch`
**Output**:
- Show current branch and list all branches

## Error Handling

- If branch already exists, ask if they want to switch to it
- If git not initialized, inform user
- If remote push fails, provide helpful error message
- If branch name is invalid, explain why and suggest correction

## Important Notes
- Always follow the team's branch naming convention
- Never force-create or delete branches without explicit user permission
- Provide helpful guidance for Git beginners
- Make branch names descriptive and meaningful
