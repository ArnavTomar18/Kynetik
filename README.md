# Kynetik – public website
React + Vite + Framer Motion + React Three Fiber. Dark and light mode, 3D phone, screenshot explorer, docs and legal centre.

    npm install
    npm run dev      # local
    npm run build    # output in dist/

## Deploy free on Vercel
1. Push this folder to GitHub (Kynetik-Public).
2. vercel.com > Add New Project > import the repo. Framework: Vite (auto-detected). Deploy.

Edit text in `src/data.js`, legal text in `src/legal/`. When a store listing goes live, replace that card in `STORES` and `Stores()` with the real link and its official badge.
git remote add origin https://github.com/ArnavTomar18/Kynetik
git branch -M main
git pull origin main --allow-unrelated-histories
git add .
git commit -m "Update Kynetik repository"
git push -u origin main
