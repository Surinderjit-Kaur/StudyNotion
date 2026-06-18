# StudyNotion — Complete Setup Guide

## Project Structure
```
studynotion-fixed/
├── src/                  ← React frontend
├── server/               ← Node/Express backend
├── .env                  ← Frontend env (REACT_APP_BASE_URL)
├── server/.env           ← Backend env (DB, mail, cloudinary, etc.)
└── SETUP.md              ← This file
```

---

## Step 1 — Fill in your .env files

### Backend → `server/.env`
Open `server/.env` and fill in:

| Variable | Where to get it |
|---|---|
| `MONGODB_URL` | [MongoDB Atlas](https://cloud.mongodb.com) → Connect → Drivers |
| `JWT_SECRET` | Any random string (e.g. `mysecretkey123abc`) |
| `MAIL_HOST` | `smtp.gmail.com` (for Gmail) |
| `MAIL_PORT` | `587` |
| `MAIL_USER` | Your Gmail address |
| `MAIL_PASS` | **App Password** from [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) — NOT your Gmail login password. Requires 2FA enabled. |
| `CLOUD_NAME` | [Cloudinary Dashboard](https://cloudinary.com) |
| `API_KEY` | Cloudinary Dashboard |
| `API_SECRET` | Cloudinary Dashboard |

### Frontend → `.env` (root folder)
Already set to `http://localhost:4000/api/v1` — only change if your server runs on a different port.

---

## Step 2 — Install dependencies

Open **two terminals**:

### Terminal 1 — Backend
```bash
cd server
npm install
npm run dev
```
You should see: `App is listening at 4000` and `DB Connection Success`

### Terminal 2 — Frontend
```bash
# In the root folder (not server/)
npm install
npm start
```
Opens at http://localhost:3000

---

## Step 3 — Test the OTP flow

1. Go to http://localhost:3000/signup
2. Fill in your details and click **Create Account**
3. Check your email inbox (and spam folder) for the OTP
4. Enter the OTP on the verify page → account created!

---

## Common Issues & Fixes

### "Could Not Send OTP"
- Check `server/.env` — `MAIL_USER` and `MAIL_PASS` must be correct
- `MAIL_PASS` must be a **Gmail App Password** (16 chars), not your normal password
- Enable 2-Step Verification first, then generate App Password at: https://myaccount.google.com/apppasswords

### "DB Connection Failed"  
- Check your `MONGODB_URL` in `server/.env`
- Make sure your IP is whitelisted in MongoDB Atlas → Network Access → Add IP Address → Allow from Anywhere (0.0.0.0/0)

### "Network Error" / API calls failing
- Make sure the backend server is running on port 4000
- Check that `REACT_APP_BASE_URL=http://localhost:4000/api/v1` is in the root `.env`
- Restart the React dev server after changing `.env`

### OTP received but "OTP is not valid"
- OTP expires in 5 minutes — request a fresh one if it expired
- Make sure you're entering the exact 6-digit code from the email

---

## What was fixed from the original project

| File | Bug | Fix |
|---|---|---|
| `server/controllers/Auth.js` | Infinite loop in OTP uniqueness check (`while(result)` never re-queried DB) | Changed to `do-while` with DB check each iteration |
| `server/controllers/Auth.js` | `approved` logic always evaluated to `true` regardless of account type | Fixed: `const approved = accountType === "Instructor" ? false : true` |
| `server/models/OTP.js` | Pre-save hook errors were swallowed — Mongoose hung forever | Added `return next(error)` in catch block |
| `server/utils/mailSender.js` | `return error.message` returned a string instead of throwing — errors hidden | Changed to `throw error` so failures propagate properly |
| `server/utils/mailSender.js` | Missing `port` config — SMTP connections failed silently | Added `port: 587` (configurable via `MAIL_PORT` env var) |
| `server/config/database.js` | Deprecated Mongoose 7 options (`useNewUrlParser`, `useUnifiedTopology`) caused warnings | Removed deprecated options |
| `src/services/operations/authAPI.js` | `navigate("/verify-email")` crashed when called from Resend button (no navigate passed) | Added `if (navigate)` guard |
