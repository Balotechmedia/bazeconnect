# BazeConnect Deployment Guide - cPanel

## ⚠️ Important Notice

**BazeConnect is built with Next.js 16, TypeScript, Prisma (SQLite), and Socket.io.** Most traditional cPanel hosting is designed for PHP applications and doesn't natively support modern Next.js applications with WebSocket services.

## 🚀 Recommended Deployment Options

### Option 1: Vercel (EASIEST & FREE) - ⭐ HIGHLY RECOMMENDED

**Why Vercel?**
- Built by the creators of Next.js
- Zero configuration needed
- Automatic deployments from Git
- Free tier available
- Native Next.js support including:
  - Server-side rendering
  - API routes
  - Edge functions
  - Image optimization

**Steps:**

1. **Push your code to GitHub/GitLab/Bitbucket:**
   ```bash
   cd /home/z/my-project
   git init
   git add .
   git commit -m "Initial commit"
   # Create repository on GitHub first
   git remote add origin https://github.com/your-username/bazeconnect.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with your GitHub account
   - Click "Add New Project"
   - Import your BazeConnect repository
   - Click "Deploy"

3. **Configure Environment Variables:**
   - Go to your project settings in Vercel
   - Add environment variables:
     - `DATABASE_URL`: For SQLite, use `file:./db/bazeconnect.db`
     - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
     - `NEXTAUTH_URL`: Your Vercel domain

4. **Deploy WebSocket Service:**
   - The WebSocket service needs a separate deployment
   - Consider using [Render.com](https://render.com) or [Railway.app](https://railway.app)
   - Both have free tiers for Node.js services

**Total Cost:** FREE (for small projects)
**Time:** ~10 minutes
**Difficulty:** ⭐ Very Easy

---

### Option 2: Netlify (Also FREE & Easy)

**Steps:**

1. **Push code to GitHub** (same as Option 1)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Click "Add new site" → "Import an existing project"
   - Connect to your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Deploy site"

**Limitations:** Netlify has limited Next.js support compared to Vercel.

---

### Option 3: cPanel with Node.js Selector (IF AVAILABLE)

**Prerequisites:**
- Your cPanel must have "Setup Node.js App" option
- Check with your hosting provider if Node.js 18+ is supported

**Steps:**

#### 1. Prepare Your Project

```bash
# On your local machine
cd /home/z/my-project

# Install all dependencies
bun install

# Build the production version
bun run build

# Create a production build package
tar -czf bazeconnect.tar.gz \
  .next/ \
  node_modules/ \
  prisma/ \
  db/ \
  public/ \
  package.json \
  package-lock.json \
  next.config.js \
  tsconfig.json
```

#### 2. Upload to cPanel

1. **Log in to cPanel**
2. **Go to File Manager**
3. **Navigate to public_html or your subdomain folder**
4. **Upload `bazeconnect.tar.gz`**
5. **Extract the archive**

#### 3. Setup Node.js in cPanel

1. **Go to "Setup Node.js App"** (if available)
2. **Click "Create Application"**
3. **Configure:**
   - **Node.js version:** 18.x or 20.x
   - **Application mode:** Production
   - **Application root:** Select your folder
   - **Application URL:** Your domain/subdomain
   - **Application startup file:** `node_modules/next/dist/bin/next`
4. **Click "Create"**

#### 4. Configure Environment Variables

1. In the Node.js App setup, click "Environment Variables"
2. Add:
   ```
   NODE_ENV=production
   DATABASE_URL=file:./db/bazeconnect.db
   NEXTAUTH_SECRET=your-secret-here
   NEXTAUTH_URL=https://yourdomain.com
   ```
3. Click "Save"

#### 5. Run Database Migrations

1. **Go to Terminal in cPanel** (or use SSH)
2. **Navigate to your app directory**
3. **Run:**
   ```bash
   bunx prisma generate
   bunx prisma db push
   ```

#### 6. Start the Application

1. **In Node.js App setup, click "Restart"**

#### 7. ⚠️ WebSocket Service Limitation

**cPanel Node.js does NOT support WebSocket services!** You have two options:

**Option A: Deploy WebSocket Service Separately**
- Use Render.com, Railway.app, or Fly.io
- Deploy the `mini-services/chat-service` separately
- Update frontend to connect to the external WebSocket URL

**Option B: Use Polling Instead (Not Recommended)**
- Refactor to use HTTP polling instead of WebSocket
- Not real-time, but works on standard hosting

**Limitations of cPanel Deployment:**
- ❌ No WebSocket support
- ❌ Limited Node.js features
- ❌ Harder to scale
- ❌ More maintenance required
- ✅ Works if cPanel has Node.js selector
- ✅ You have full control

**Cost:** Varies by hosting provider
**Time:** ~30-60 minutes
**Difficulty:** ⭐⭐⭐⭐ Hard

---

### Option 4: VPS (Virtual Private Server) - MOST FLEXIBLE

**Recommended Providers:**
- DigitalOcean ($5/month)
- Linode ($5/month)
- AWS Lightsail ($3.50/month)
- Vultr ($5/month)

**Steps:**

#### 1. Setup VPS

```bash
# Connect to your VPS via SSH
ssh root@your-vps-ip

# Update system
apt update && apt upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install Bun
curl -fsSL https://bun.sh/install | bash

# Install Nginx
apt install -y nginx

# Install Git
apt install -y git
```

#### 2. Clone Your Project

```bash
# Clone from GitHub
git clone https://github.com/your-username/bazeconnect.git
cd bazeconnect

# Install dependencies
bun install

# Build the project
bun run build

# Setup database
bunx prisma generate
bunx prisma db push
```

#### 3. Setup PM2 (Process Manager)

```bash
# Install PM2 globally
npm install -g pm2

# Start Next.js app
pm2 start bun --name "bazeconnect" -- run start

# Start WebSocket service
cd mini-services/chat-service
pm2 start bun --name "chat-service" -- run dev

# Save PM2 configuration
pm2 save
pm2 startup
```

#### 4. Configure Nginx

Create `/etc/nginx/sites-available/bazeconnect`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Next.js app
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket service
    location /chat {
        proxy_pass http://localhost:3005;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
ln -s /etc/nginx/sites-available/bazeconnect /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### 5. Setup SSL with Let's Encrypt

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d yourdomain.com
```

**Cost:** ~$5-10/month
**Time:** ~1-2 hours
**Difficulty:** ⭐⭐⭐ Moderate

---

## 📊 Comparison Table

| Option | Cost | Difficulty | Next.js Support | WebSocket | Recommended |
|--------|------|------------|-----------------|-----------|-------------|
| **Vercel** | Free | ⭐ Very Easy | ⭐⭐⭐⭐⭐ Native | ❌ Use external | ✅ YES |
| **Netlify** | Free | ⭐ Very Easy | ⭐⭐⭐ Limited | ❌ Use external | ✅ Good |
| **cPanel** | Varies | ⭐⭐⭐⭐ Hard | ⭐⭐ Limited | ❌ No support | ❌ Not recommended |
| **VPS** | $5-10/mo | ⭐⭐⭐ Moderate | ⭐⭐⭐⭐⭐ Full | ✅ Yes | ✅ Best for control |

---

## 🔧 Database Migration (SQLite → PostgreSQL)

**For production deployment, consider migrating from SQLite to PostgreSQL:**

### 1. Update Prisma Schema

Edit `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### 2. Create PostgreSQL Database

**On cPanel:**
- Go to "PostgreSQL Databases"
- Create new database
- Create new user
- Link user to database

### 3. Update Environment Variable

```
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

### 4. Push Schema

```bash
bunx prisma db push
```

---

## 🌐 Environment Variables Checklist

Create `.env` file in production:

```env
# Database
DATABASE_URL=file:./db/bazeconnect.db

# NextAuth
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32

# WebSocket Service
NEXT_PUBLIC_WS_URL=wss://yourdomain.com/chat

# App Configuration
NEXT_PUBLIC_APP_NAME=BazeConnect
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

---

## 🚨 Common Issues & Solutions

### Issue 1: "Module not found" errors

**Solution:**
```bash
rm -rf node_modules .next
bun install
bun run build
```

### Issue 2: Database connection errors

**Solution:**
- Verify DATABASE_URL is correct
- Ensure database file exists
- Check file permissions

### Issue 3: WebSocket connection fails

**Solution:**
- Verify WebSocket service is running on correct port
- Check firewall settings
- Ensure Nginx/proxy allows WebSocket upgrades

### Issue 4: Images not loading

**Solution:**
- Ensure `public/` folder is uploaded
- Check file permissions (644 for files, 755 for directories)

---

## 📝 Post-Deployment Checklist

- [ ] Application loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] Feed posts can be created
- [ ] Images can be uploaded
- [ ] Messaging works (if WebSocket deployed)
- [ ] All links work correctly
- [ ] SSL certificate is active
- [ ] Database is accessible
- [ ] No console errors
- [ ] Mobile responsive design works

---

## 🎯 My Recommendation

**For a student project like BazeConnect:**

1. **Best Option:** Deploy to **Vercel** (Next.js app) + **Render.com** (WebSocket service)
   - Both have free tiers
   - Zero configuration
   - Automatic SSL
   - Easy updates

2. **If you MUST use cPanel:**
   - Check if your hosting supports Node.js
   - If yes, follow Option 3 (but expect WebSocket limitations)
   - If no, you need to switch to VPS or use Vercel instead

3. **If you want full control:**
   - Use a VPS (Option 4)
   - More work but complete control

---

## 📞 Need Help?

If you encounter issues:
1. Check server logs
2. Verify environment variables
3. Test database connection
4. Check firewall settings
5. Review deployment logs

---

**Last Updated:** 2024
**Project:** BazeConnect - Baze University Social Media Platform
**Tech Stack:** Next.js 16, TypeScript, Prisma, SQLite, Socket.io, shadcn/ui
