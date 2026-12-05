# Club Stats Tracker

A sideline stat tracker for a friends' football club. One person logs what each player does during the match from their phone (goals, assists, shots, passes, dribbles, tackles, interceptions, fouls, cards, possession), and everyone else sees live individual and team stats.

- **Live**: match clock, scoreboard, possession clock, squad grid and event pad. Tap a player, then what he did.
- **Players**: sortable season or single-match table (totals or per match), leaders, and a profile for each player.
- **Matches**: win/draw/loss record, team averages, and a report for every match.
- **Stat guide**: what counts as each stat, how the derived figures are worked out, and (for the admin) who may log stats.

It is a single static page (`index.html`) hosted on GitHub Pages, with data stored in Firebase Firestore. Anyone with the link can view; only signed-in stat-keepers can log.

## How it fits together

| Part | Where it lives | What it does |
|---|---|---|
| The page | `index.html` on GitHub Pages | Everything you see and tap |
| Connection settings | `config.js` | Tells the page which Firebase project to use (not secret) |
| Database | Firebase Firestore | Players, matches, match logs, club name |
| Sign-in | Firebase Authentication (Google) | Identifies stat-keepers |
| Permissions | `firestore.rules`, published in Firebase | Anyone reads; only listed accounts write |

The values in `config.js` are visible to anyone who opens the page, and that is fine: they only identify the project. Protection comes from the security rules, which run on Google's servers. Editing the page in a browser cannot get around them.

Live site: <https://davidradulescu.github.io/club-stats/> (Firebase project `club-stats`, admin `elefantelul123@gmail.com`). If `config.js` is ever emptied, the page falls back to demo mode with sample data and saves nothing.

## Setting up Firebase (already done for this repo; here for reference)

1. Go to <https://console.firebase.google.com>, click **Create a project**, and give it a name (e.g. `club-stats`). Google Analytics is not needed.
2. **Add a web app**: on the project overview, click the `</>` (Web) icon, give it a nickname, skip Firebase Hosting, and click **Register app**. Copy the `firebaseConfig` values into `config.js`.
3. **Create the database**: *Build -> Firestore Database -> Create database*. Pick a location near you (e.g. `eur3 (europe-west)`) and start in **production mode**.
4. **Publish the rules**: open the **Rules** tab, paste the contents of `firestore.rules`, replace `ADMIN_EMAIL_HERE` with the admin's Google email in lower case, and click **Publish**.
5. **Turn on Google sign-in**: *Build -> Authentication -> Get started -> Sign-in method -> Google -> Enable*, choose a support email, and save.
6. **Allow the site's address**: *Authentication -> Settings -> Authorized domains -> Add domain*, and add `<your-github-username>.github.io`.

## First use

1. Open the site and tap **Stat-keeper sign-in** with the admin's Google account. The first sign-in by the admin sets up the stat-keeper list.
2. Add your squad under **Players**. The demo season disappears as soon as the first real player is saved.
3. Go to **Stat guide -> Club access** and add the Google email of everyone who will keep stats. They sign in with that account from their phone.
4. Share the site link with the rest of the squad. They can view without signing in.

## Costs

Firebase's free Spark plan needs no card. Its Firestore allowance (tens of thousands of reads and writes per day) is far beyond what a club uses: one match is a few hundred writes.

## Data layout (Firestore)

- `players/{id}`: `name`, `num`, `pos`, `arch` (removed from active squad)
- `matches/{id}`: `opp`, `date`, `lu` (line-up player ids), `fin` (full time)
- `logs/{matchId}_{deviceId}`: every event one device logged in one match (`ev` list: `k` type, `p` player, `m` minute, `t` timestamp), plus the possession clock. One document per device per match means two phones can log at once without overwriting each other.
- `club/info`: club name
- `config/access`: `owner` (admin email) and `keepers` (emails allowed to log)
