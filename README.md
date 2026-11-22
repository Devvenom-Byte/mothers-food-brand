# Mother's Food Brand Website

Frontend scaffold using Next.js (App Router) + Tailwind CSS.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Run Locally

1. Install Node.js 20+.
2. Install dependencies:

```bash
npm install
```

3. Start dev server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000).

## Show it on another PC (step by step)

The site runs on that PC only; nothing goes online. Allow about 15 minutes the first time.

1. **Install two free programs** (accept the default options):
   - Git: https://git-scm.com/downloads
   - Node.js, the "LTS" version: https://nodejs.org
2. **Open a terminal.** On Windows, press the Start key, type `Terminal`, press Enter.
3. **Download the project.** Type this and press Enter (the repository is private, so a GitHub sign-in window opens the first time; sign in with your account):

   ```bash
   git clone <repository link from GitHub>
   ```

4. **Go into the project folder** (it has the same name as the repository):

   ```bash
   cd <repository name>
   ```

5. **Install what the site needs.** First time only; it takes a few minutes:

   ```bash
   npm install
   ```

6. **Start the site:**

   ```bash
   npm run dev
   ```

7. **Open http://localhost:3000** in the browser.
8. **To stop it**, click in the terminal and press `Ctrl + C`.

**Getting the latest version later:** open a terminal in the project folder and run `git pull`, then `npm install`, then `npm run dev`.

## Key Folders

- `app/` - App Router pages and layout
- `components/` - reusable UI components
- `data/` - product/menu data
- `lib/` - helper utilities
