# Deploying fashion-hub: GitHub, MongoDB Atlas and Vercel

Quick steps I prepared for you. I will create an SSH key and attempt to push, but you must add the public key to GitHub (Settings → SSH and GPG keys) before push will succeed.

1) Add SSH key (I will generate and show it in terminal). Add it to GitHub.

2) Create a MongoDB Atlas free cluster:
   - Go to https://www.mongodb.com/cloud/atlas and create a free cluster.
   - Create database user and whitelist your IP (or allow access from anywhere for dev).
   - Copy connection string and put it in `.env` as `MONGO_URI`.

3) Vercel deploy:
   - Install Vercel CLI: `npm i -g vercel` (optional) and `vercel login`.
   - From repository root run `vercel` and follow prompts, or from the Vercel dashboard import the GitHub repo.
   - In Vercel dashboard set environment variables: `MONGO_URI`, `NEXT_PUBLIC_API_URL` (and any others needed).

4) After you add the SSH key to GitHub, I will push the repo and create a preview/deployment.
