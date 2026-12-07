# Branching and GitHub Desktop Rules

**Everyone uses [GitHub Desktop](https://desktop.github.com/) for all Git work.** That covers cloning, switching branches, committing, pushing, pulling, and merging `develop` into your branch. Don't use Git on the command line or the Git panel in your editor for it. One tool means everyone sees the same screens, and the lead developer can help anyone quickly.

AI coding agents may run Git and `gh` commands and review PRs, but must never make commits, open PRs, or approve or merge them. See [AI coding agent rules](ai-agents.md).

## The rules

1. **Never work directly on `main` or `develop`.** `main` is for releases. `develop` collects finished work. Both only change through pull requests.
2. **One branch per task.** A task is one thing you could describe in a sentence: "add hints to the Decree Analyzer", "write the 1903 scene". Start a new branch when you start a new task.
3. **No personal branches.** Branches like `rizza`, `clark-dev`, or `my-work` aren't allowed. A branch is named after the work, not the person.
4. **Never reuse a branch after it's merged.** Once a PR is merged, that branch is finished. Delete it, and create a fresh branch from the latest `develop` for your next task.
5. **Always start from the latest `develop`.** Fetch and pull `develop` first, then create your branch from it.
6. **Keep branches short-lived.** Aim to open a PR within a few days and merge within a week. If a task is bigger, split it into smaller PRs.
7. **One person per branch**, unless you agree otherwise with the other person and the Lead Developer.
8. **Keep your branch up to date.** If `develop` has moved on while you work, merge `develop` into your branch (steps below) before opening your PR.
9. **Every PR targets `develop`**, never `main`.

## Branch names

Format: `<type>/<short-description>`. Use lowercase, with hyphens between words. You can optionally add the issue number.

| Type | Use for | Examples |
| --- | --- | --- |
| `feature/` | New code, mechanics, UI features | `feature/decree-analyzer-hints`, `feature/14-map-zoom` |
| `fix/` | Bug fixes | `fix/save-button-mobile` |
| `content/` | Ink scenes and narrative | `content/era1-1903-scene` |
| `research/` | Dossiers, sources, research notes | `research/verify-act-926` |
| `docs/` | Documentation | `docs/map-layer-structure` |

Bad names: `rizza`, `update`, `new-branch`, `test2`, `Feature/Stuff`, `fix-everything`.

## Daily workflow in GitHub Desktop

### First time only: clone the repository

1. **File → Clone repository → GitHub.com** → choose `felexion/minsupaladin` → **Clone**.
2. Open **Current Branch** (top bar) and select `develop`.

### 1. Start a task

1. **Current Branch** → select `develop`.
2. Click **Fetch origin**. If it changes to **Pull origin**, click that as well. You now have the latest `develop`.
3. **Current Branch** → **New Branch**.
4. Type the name, for example `feature/decree-analyzer-hints`.
5. If Desktop asks which branch to base it on, choose **`develop`**.
6. Click **Create Branch**, then **Publish branch**.

### 2. Work and commit

1. Edit files in your editor. Changed files appear in the **Changes** tab on the left.
2. **Untick any file that doesn't belong to this task.** Click each file to review its changes; you're responsible for every line.
3. Write a **Summary** (required) as an instruction under 70 characters, for example `Add hint button to Decree Analyzer`. Add a **Description** if it helps.
4. Click **Commit to feature/decree-analyzer-hints**. Check that the button shows your branch name, not `develop` or `main`.
5. Click **Push origin**.

Commit often, in small steps, with clear messages.

### 3. Keep your branch up to date

If teammates have merged into `develop` since you started:

1. **Fetch origin**.
2. **Branch → Merge into current branch…** → select **`develop`** → **Create a merge commit**.
3. If there are **conflicts**, Desktop lists the files. Open each one in VS Code and choose which changes to keep. Then go back to Desktop and **Continue merge**. If you're unsure, stop and ask the Lead Developer. Don't guess.
4. **Push origin**.

### 4. Open a pull request

1. Click **Create Pull Request** (or **Branch → Create Pull Request**). GitHub opens in your browser.
2. **Check the base branch says `develop`.** If it says `main`, change it to `develop`.
3. Fill in the PR template and click **Create pull request**.
4. Wait for CI, which shows a green check or a red ✗, and for review. To change something after review, commit and push to the **same branch**, and the PR updates itself.

### 5. After your PR is merged

1. **Current Branch** → `develop` → **Fetch origin** → **Pull origin**.
2. Delete the finished branch: **Branch → Delete…**, and tick **Yes, delete this branch on the remote**. Or use the **Delete branch** button on the merged PR on GitHub.
3. For your next task, go back to **step 1** and create a new branch.

## Common situations

| Situation | What to do |
| --- | --- |
| You changed files on `develop` by mistake | **Don't commit.** Click **Current Branch → New Branch**. When Desktop asks, choose **Bring my changes to the new branch**. |
| You committed to `develop` by mistake (not pushed) | Ask the Lead Developer before doing anything else. |
| Switching branches with unfinished work | Desktop asks what to do with your changes. Choose **Leave my changes on this branch** (Desktop stashes them). Switch back later to find them again. |
| You started a second task on the same branch | Stop. Commit or untick the unrelated changes, then create a new branch from `develop` for the second task. |
| Your branch is very old | Create a fresh branch from the latest `develop` and copy over only the changes you still need. |
| Desktop shows something you don't understand | Stop and ask in the team chat. Don't click "Discard" or "Force push" to make it go away. |

## Never do these

- Commit or push directly to `main` or `develop`.
- **Force push** (Desktop offers it in some situations; don't use it unless the Lead Developer tells you to).
- **Discard changes** you haven't reviewed. You can't undo a discard.
- Merge your own PR.
- Commit secrets (`.env` files, passwords, API keys), or large files such as raw audio or video. Ask the Lead Developer where those go.
