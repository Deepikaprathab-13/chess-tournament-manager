# ♟ Chess Tournament Management System

Built with **SvelteKit + Prisma + PostgreSQL**.

## Features
- Player Management (CRUD)
- Tournament Management (CRUD) + add players to tournaments
- Random Match System — randomly pairs players, randomly picks a winner, records results
- Standings & Final Ranking (1st, 2nd, 3rd)

---

## 1. Setup (local machine)

### Requirements
- Node.js 18+ installed (check with `node -v`)
- A free PostgreSQL database — easiest option: [neon.tech](https://neon.tech) or [supabase.com](https://supabase.com) (sign up free, create a project, copy the connection string)

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env
# then open .env and paste your real DATABASE_URL

# 3. Push the database schema (creates tables)
npm run db:push

# 4. Run the app locally
npm run dev
```

Open the printed URL (usually `http://localhost:5173`).

---

## 2. How to use the app
1. Go to **Players** → add a few players.
2. Go to **Tournaments** → create a tournament.
3. Open the tournament → add players to it from the dropdown.
4. Click **"🎲 Start Random Round"** → this randomly pairs players and randomly decides winners, and updates the standings automatically.
5. Click it again for more rounds.
6. Click **"Mark Tournament Completed"** to lock in the Final Ranking (top 3 shown).

---

## 3. Push to GitHub
```bash
git init
git add .
git commit -m "Chess Tournament Management System"
git branch -M main
git remote add origin https://github.com/<your-username>/chess-tournament-manager.git
git push -u origin main
```
(Create an empty repo on GitHub first, then copy its URL into the command above.)

---

## 4. Deploy live (free options)
**Easiest: Vercel**
1. Push code to GitHub (above).
2. Go to [vercel.com](https://vercel.com) → New Project → import your GitHub repo.
3. In Environment Variables, add `DATABASE_URL` with your Neon/Supabase connection string.
4. Deploy. Vercel auto-detects SvelteKit.

**Alternative: Railway.app** — similar steps, also lets you spin up a free Postgres DB in the same project.

---

## Tech Stack
- SvelteKit (frontend + backend, server-rendered forms)
- Prisma ORM
- PostgreSQL
