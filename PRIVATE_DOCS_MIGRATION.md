# Moving private files out of this public repo

**Done on December 1, 2026.** `docs/` (launch checklist, story notes, research notes, brand guide, Studio guide, photo release) and `archive/` (family photos, Facebook post text, old flyers) now live in the private repo [avemath/BcofADAM-private](https://github.com/avemath/BcofADAM-private), with their history. They were removed from every commit in this repo, along with four old flyers (`cornhole.jpg`, `cornhole-1.jpg`, `dadisr.jpg`, `dadisr-1.jpg`), and the repo was force-pushed. The website doesn't use any of them.

## Still to do, in this order

1. **Scrub nine unused photos from history.** The `cleanup-2026-12` pull request deletes them from the site, but they stay in old commits. Merge that pull request first, make sure nobody is saving in the Studio, then run this in a fresh clone (install [git-filter-repo](https://github.com/newren/git-filter-repo#how-do-i-install-it) first):

   ```bash
   git clone https://github.com/avemath/BcofADAM.git bcofadam-clean
   cd bcofadam-clean

   git filter-repo --invert-paths \
     --path public/images/uploads/200_club_benefit.jpg \
     --path public/images/uploads/adams_bayou_benefit.jpg \
     --path public/images/uploads/adams_hope_pamphlet.jpg \
     --path public/images/uploads/fr12.jpg \
     --path public/images/uploads/kailee_rock.jpg \
     --path public/images/uploads/newspaper-article.jpg \
     --path public/images/uploads/mom.jpg \
     --path public/images/uploads/right_after.jpg \
     --path public/images/uploads/small_hospital_couch.jpg

   git remote add origin https://github.com/avemath/BcofADAM.git
   git push --force --all origin
   git push --force --tags origin
   ```

   Then check: `git log --all --oneline -- public/images/uploads/mom.jpg public/images/uploads/right_after.jpg` should print nothing. Afterward, make sure the "Deploy site" action runs green and becauseofadam.org still loads.

2. **Ask GitHub to clear its cached copies.** Closed pull requests and old commit links can still show the removed files. Use https://support.github.com/request and choose "Remove sensitive data". Name the repo, `docs/`, `archive/`, the four flyers and the nine photos above. GitHub's guide: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository

3. **Re-clone every old copy.** Every commit ID changed. Anyone with this repo on a computer should delete that copy and clone it again. Pulling into an old copy brings the old history back. There are no forks to worry about.

4. **Invite the family to the private repo.** The README's links to the launch checklist, Studio guide and other docs only work for people invited to `avemath/BcofADAM-private` (Settings → Collaborators). Send them the Studio guide's new link.

5. **Optional: reword four commit messages.** These still mention the old PayPal link, the old Gmail address or Adam's brain scan: `868d989`, `7e50a5b`, `b93437d` and `c4c4307`. Step 1 changes those IDs, so find them again with `git log --all --oneline -i -E --grep='[old fundraising account]|[old email address]|SPECT scan'`. If you want them reworded, add `git filter-repo --replace-message messages.txt` to step 1, with one `old words==>new words` line per change in `messages.txt`.
