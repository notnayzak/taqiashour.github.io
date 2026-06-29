# Taqi Al-Masri — Personal Website

A full-stack personal portfolio and blog. Built with Node.js + Express backend, vanilla JS SPA frontend, and a JSON file-based database (no external DB server needed).

---

## Features

- **Resume page** — full CV with education, internships, projects, skills, certifications
- **Blog** — markdown-powered posts with tags and excerpts
- **Contact page** — contact form with info
- **Admin panel** — protected dashboard to create, edit, publish, and delete posts
- **Mobile responsive** — works on all screen sizes

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Seed sample blog posts (optional but recommended)
node seed.js

# 3. Start the server
npm start
```

Open http://localhost:3000

**Default admin credentials:**
- Username: `taqi`
- Password: `admin123`

> ⚠️ Change the password before deploying! See "Changing the Admin Password" below.

---

## Project Structure

```
taqi-site/
├── server.js           # Express app entry point
├── package.json
├── seed.js             # Run once to add sample posts
├── db/
│   ├── database.js     # All DB logic (lowdb)
│   └── db.json         # Auto-created on first run (your data lives here)
├── middleware/
│   └── auth.js         # Session auth middleware
├── routes/
│   ├── blog.js         # Blog CRUD API
│   └── auth.js         # Login/logout API
└── public/             # Static frontend (SPA)
    ├── index.html
    ├── css/style.css
    └── js/app.js
```

---

## Changing the Admin Password

Open `db/database.js`, find `initDB()`, and it will hash `admin123` by default. To set a new password:

```bash
node -e "
const bcrypt = require('bcryptjs');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const db = low(new FileSync('./db/db.json'));
db.set('admin.password', bcrypt.hashSync('YOUR_NEW_PASSWORD', 10)).write();
console.log('Password updated.');
"
```

---

## Deploy to a VPS (Ubuntu/Debian)

```bash
# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Clone or upload your project
cd /var/www
# scp -r taqi-site/ user@your-server:/var/www/taqi-site
cd taqi-site
npm install --production

# Install PM2 (keeps server running)
sudo npm install -g pm2
pm2 start server.js --name taqi-site
pm2 save
pm2 startup

# Optionally: set SESSION_SECRET env var
pm2 start server.js --name taqi-site --env production \
  -- --SESSION_SECRET=your-very-secret-key
```

### Nginx reverse proxy (optional but recommended)

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Then get SSL with Certbot:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Deploy to Railway (Easiest)

1. Push to a GitHub repo
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Set env var: `SESSION_SECRET=your-secret-here`
4. Done — Railway auto-detects Node.js and runs `npm start`

---

## Deploy to Render

1. Push to GitHub
2. New Web Service → connect repo
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env var: `SESSION_SECRET=your-secret`

> **Note:** On Render's free tier, the filesystem resets on redeploy (your db.json will be wiped). Use a paid plan or swap lowdb for a hosted DB like Supabase/PlanetScale for persistence.

---

## Customizing Your Info

All personal content is in `public/js/app.js`:
- `renderHome()` — hero text, bio
- `renderResume()` — all CV content
- `renderContact()` — contact details

Update those functions with your real info, then redeploy.

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/blog` | — | List published posts |
| GET | `/api/blog/:slug` | — | Get single post |
| POST | `/api/blog` | ✅ | Create post |
| PUT | `/api/blog/:id` | ✅ | Update post |
| DELETE | `/api/blog/:id` | ✅ | Delete post |
| GET | `/api/blog/admin/all` | ✅ | All posts (incl. drafts) |
| POST | `/api/auth/login` | — | Login |
| POST | `/api/auth/logout` | ✅ | Logout |
| GET | `/api/auth/me` | — | Session check |
