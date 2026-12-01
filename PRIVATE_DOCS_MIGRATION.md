# Moving `docs/` and `archive/` out of this public repo

This repo is public, and two folders in it hold private family material:

- **`docs/`**: the launch checklist (IRS, tax and money notes), story notes, questions for Mom and Dad, the research notes, the brand guide, the Studio guide and the photo release template.
- **`archive/`** (about 39 MB): family photos that aren't on the website, including hospital photos, two camera-roll folders, `facebook-posts.txt` (the text of Mom's Facebook posts), a Word document of Facebook photos, and old flyers with personal phone numbers.

Anyone can read them today, and they stay in the git history even after they're deleted. This guide copies both folders to a private repo, `avemath/BcofADAM-private`, and then removes them from this repo's history.

**Nothing here has been done yet. Do it in this order:**

1. **Merge the `audit-2026-12` pull request first.** It points the README's doc links at the private repo and confirms the website doesn't use `docs/` or `archive/`. Rewriting history changes every commit ID, so it would break any pull request that's still open.
2. **Step 1** below: copy `docs/` and `archive/` (with their history) into the private repo.
3. **Step 2** below: remove both folders from this repo's history and force-push.

## Step 1: Copy `docs/` and `archive/` into a new private repo (keeps their history)

1. On GitHub, create a new **private** repo named `avemath/BcofADAM-private`. Leave it empty (no README).
2. On your computer:

   ```bash
   # A throwaway copy just for the private repo
   git clone https://github.com/avemath/BcofADAM.git bcofadam-private
   cd bcofadam-private

   # Install git-filter-repo once: https://github.com/newren/git-filter-repo#how-do-i-install-it
   # (on a Mac: brew install git-filter-repo; with Python: pip install git-filter-repo)

   # Keep only docs/ and archive/, with their history
   git filter-repo --path docs/ --path archive/

   git remote add origin https://github.com/avemath/BcofADAM-private.git
   git push -u origin main
   ```

3. Open the private repo on GitHub and confirm it has the eight files in `docs/` and the whole `archive/` folder (40 files, including the `Ave_CameraRoll` and `Bc_of_ADAM_pics` folders).

## Step 2: Remove `docs/` and `archive/` from this repo's history

1. Make sure nobody (including the Studio) is saving changes while you do this, and that the `audit-2026-12` pull request is merged.
2. Start from a **fresh clone** (git-filter-repo refuses to run on a working copy with other remotes or changes):

   ```bash
   git clone https://github.com/avemath/BcofADAM.git bcofadam-clean
   cd bcofadam-clean

   # Remove docs/ and archive/ from every commit, plus the full cornhole flyers (they show
   # personal phone numbers, a Venmo, a PayPal link and the old email) and the
   # Little Explorer Swim ad. The site already stopped using all of these.
   git filter-repo --invert-paths \
     --path docs/ \
     --path archive/ \
     --path public/images/uploads/cornhole.jpg \
     --path public/images/uploads/cornhole-1.jpg \
     --path public/images/uploads/dadisr.jpg \
     --path public/images/uploads/dadisr-1.jpg

   # Optional: also rewrite commit messages that mention private details (list below)
   # Put one replacement per line in a file, e.g. messages.txt:
   #   [old fundraising account] PayPal==>personal fundraising link
   #   [old email address]==>old email address
   #   SPECT scan==>brain scan
   # then run:
   # git filter-repo --replace-message messages.txt

   git remote add origin https://github.com/avemath/BcofADAM.git
   git push --force --all origin
   git push --force --tags origin
   ```

3. Check that `docs/` and `archive/` are gone: `git log --all --oneline -- docs archive` should print nothing.

## What will break, and what to check afterward

- **Every commit ID changes.** Anyone with a local copy must re-clone (don't pull into an old copy, or the old history comes back).
- **README links** already point to `avemath/BcofADAM-private` (done in the `audit-2026-12` pull request). They only work for people who have access to the private repo, so invite the family there, and share the Studio guide's new private link with them.
- **`src/data/layers.ts`** has a code comment pointing to the research notes. It already points to the private repo.
- **The website itself does not use `docs/` or `archive/`.** The build, the Studio (`.pages.yml`) and the deploy and link-check workflows don't read anything in them; a test build with both folders deleted produced the same site. After the force push, check that the "Deploy site" action runs green and becauseofadam.org still loads.
- **The repo gets about 39 MB smaller** once `archive/` is out of the history, so clones are faster.
- **Old copies are still cached on GitHub.** Closed pull requests (#1 and #2, and any others opened before the rewrite) and anyone who already knows an old commit link can still see the old files. Ask GitHub Support to remove cached views and pull request references: https://support.github.com/request (choose "Remove sensitive data"). GitHub's guide: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
- **Forks:** check the repo's Insights → Forks page. Forks keep their own copy of the old history.
- **Photos:** family photos in `public/images/uploads/` are public on purpose because they're on the website. Anything uploaded there but never used on a page is still public; delete unused uploads in the Studio.

## Commit messages that mention private details

These messages would stay visible even after `docs/` and `archive/` are removed, unless you also rewrite them with `--replace-message`:

| Commit | Message | Mentions |
|---|---|---|
| `c34f2d7` | Add the 2021 Community Days cornhole tournament | the [old fundraising account] PayPal, a CPA question, Dad's business sponsoring events |
| `c6a99fb` | Add the 2020 cornhole details, our 2021 booth, and where photos go | the [old fundraising account] PayPal, "ISR scholarships", a CPA question |
| `d2dfb8c` | Domains bought; plan hello@becauseofadam.org instead of a new Gmail | the old [old email address] address |
| `6fdc99e` | Safer logo for now, and the story behind the heart | Adam's 2017 SPECT scan |
| `6d392af`, `35bedcc` | Finish ISR finder and events; note IRS status | IRS status notes |
| `4c1f2e5`, `c3df060`, `ebfc191`, `e84b88b`, `328d157`, `f12e0c6` | Various | point to the private launch checklist or story notes (no private details in the message itself) |

Studio commits named after photo files (for example "Add picu.jpg", "Add mom.jpg") only name files that are already public on the website.
