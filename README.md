# WordWise

**Play. Learn. Spell.**

WordWise is a mobile-friendly spelling and vocabulary game. It combines a clean learning dashboard with game mechanics that make daily spelling practice more engaging.

## Learning modes

- **Spelling Arena** — choose the correctly spelled word.
- **Word Scramble** — unscramble mixed-up letters.
- **Missing Letters** — complete words with missing letters.
- **Listen & Spell** — listen to a spoken word and type it.
- **Word Academy** — explore meanings, spelling tips, and example sentences.
- **Daily Quests** — complete daily goals for bonus rewards.
- **My Weak Words** — revisit words you miss in games.
- **Writing Checker** — check sentences and paragraphs with LanguageTool.

## Game features

- XP, coins, levels, and daily streaks
- Achievements and progress tracking
- Responsive layout for phones, tablets, and desktop
- Progress saved locally in the browser with localStorage

## Spelling engine\n\nThe local-first spelling engine uses a downloadable English word list, edit-distance typo matching, a small set of common sound-based corrections, and cautious context hints for selected real-word mix-ups. It does not silently change names, all-caps tokens, or words on your personal leave-alone list. The word list is loaded from the upstream project when online; a smaller built-in set remains available if it cannot be reached. This is an early engine and should not be treated as a complete dictionary or as guaranteed correction.\n\nThird-party word-list attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).\n\n## Run locally

Open `index.html` in a modern browser. The game modes work without a backend. The Writing Checker uses the public LanguageTool API and requires an internet connection.

## Publish with GitHub Pages

1. Open the repository **Settings**.
2. Select **Pages** in the left menu.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

For the free GitHub Pages option, make the repository public if your account does not support Pages for private repositories.

## Privacy and storage

Game progress is stored in the current browser on the current device. It is not synced between devices. When you use Writing Checker, the text you submit is sent to the public LanguageTool service for checking. Avoid submitting passwords or sensitive information.

## Project status

This is a static front-end project. It does not require Railway, a server, or a database.
