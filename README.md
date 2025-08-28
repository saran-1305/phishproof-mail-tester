# PhishProof — Mail Tester (MVP)

A small training tool to **send simulated phishing emails** and **track opens/clicks** for awareness.

## Features
- Create & send campaigns (SMTP: smtp4dev/Mailtrap)
- Per-recipient tracking (opens & clicks)
- Landing page for safe education
- Clean React UI + Express/Mongo backend

## Tech
React + Vite • Express • MongoDB • Nodemailer • smtp4dev/Mailtrap

## Quick start (Windows)
1. Install Node 22+, MongoDB Community, and **smtp4dev** (port 2525).
2. Clone repo, then:
   \\\pwsh
   cd server && npm i
   cd ../client && npm i
   \\\
3. Copy \.env.example\ → \server/.env\. (Leave SMTP_USER/PASS empty for smtp4dev.)
4. Run:
   \\\pwsh
   # terminal 1
   cd server
   npm run dev
   # terminal 2
   cd client
   npm run dev
   \\\
5. UI: http://localhost:5173 • API: http://localhost:4000

> **Ethics:** Use only on mailboxes you own or with explicit permission. This is a training tool.

## License
MIT
<img width="1860" height="786" alt="Screenshot 2025-08-28 203015" src="https://github.com/user-attachments/assets/41883ec2-6d9e-4ff3-8953-bfcea716829c" />
<img width="1882" height="885" alt="Screenshot 2025-08-28 203032" src="https://github.com/user-attachments/assets/91d5e647-0ec9-40e1-8ed1-600f1feac302" />
<img width="1887" height="920" alt="Screenshot 2025-08-28 203048" src="https://github.com/user-attachments/assets/0664bdd5-4f72-443b-886f-cf858344a4cb" />


