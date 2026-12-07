# Hostinger + GitHub Deployment Guide

This Next.js application supports **both** **Hostinger MySQL (phpMyAdmin)** and **Turso (`@libsql/client`)** automatically.

---

## 1. Push to GitHub
Run in your local terminal:
```bash
git push -u origin main
```
Repository: `https://github.com/HamzaShah1212/Marketing.git`

---

## 2. Connect GitHub to Hostinger (Node.js Hosting)
1. In **Hostinger hPanel**, go to **Websites → Add Website** (or open your Node.js Web App).
2. Choose **Import from GitHub** and select `HamzaShah1212/Marketing` (`main` branch).
3. Set build & start commands:
   - **Build command**: `npm install && npm run build`
   - **Start command**: `npm start`
   - Use **Node.js 22 or later** for the Gemini SDK.
4. Uploads are stored in folders inside the app root, matching the original
   `Marketing-main` setup:
   - `uploads/tasks`
   - `uploads/chat`
   - `uploads/projects`
   - `uploads/client-reports`
5. Before deploying, back up the currently active `uploads` directory (for
   example, `hbuilds/current/nodejs/uploads`) and restore it into the same
   location after deployment. Redeployments may replace app-root files.

---

## 3. Connect Database (Choose Option A or Option B)

### Option A: Hostinger MySQL (phpMyAdmin)
1. In **Hostinger hPanel → Databases → Management**, create a new MySQL database and user (visible in **phpMyAdmin**).
2. In Hostinger **Environment Variables**, add:
   - `MYSQL_HOST=127.0.0.1` (or the MySQL host shown in hPanel)
   - `MYSQL_PORT=3306`
   - `MYSQL_USER=your_mysql_username`
   - `MYSQL_PASSWORD=your_mysql_password`
   - `MYSQL_DATABASE=your_mysql_database_name`
   - `JWT_SECRET=your-long-random-secret`
   - `FORCE_HTTPS_COOKIE=true` (when using HTTPS on your custom domain)
3. On first request, the app **automatically creates all required MySQL tables** in your phpMyAdmin database and seeds the **Super Admin** (`superadmin@taskflow.com` / `super123`) and default organization (`CrawlBytes` / `admin@safecity.com` / `admin123`).

### Option B: Turso Cloud
If `MYSQL_HOST` is not set, the app automatically connects to Turso using:
- `TURSO_DATABASE_URL=libsql://...`
- `TURSO_AUTH_TOKEN=...`
- `JWT_SECRET=your-long-random-secret`
- `FORCE_HTTPS_COOKIE=true`

## 4. Configure the Gemini Work Assistant
Add these server-side environment variables in Hostinger (and locally in `.env.local`):
- `GEMINI_API_KEY=your-google-ai-studio-key`
- `GEMINI_MODEL=gemini-3.8-flash` (optional; this is the default)
- `GEMINI_FALLBACK_MODEL=gemini-2.5-flash` (optional; used if the primary model returns a temporary 503)

Keep the API key in environment variables only; never add it to client-side code or commit it to Git. Restart or redeploy the app after setting the variables.
