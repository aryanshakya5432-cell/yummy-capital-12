# 🚀 How to Deploy Yummy Capital (Free)
## Vercel (Frontend) + Render (Backend)

---

## PART 1 — Put Your Code on GitHub (5 minutes)

GitHub is a free website that stores your code online. Both Vercel and Render will read from it.

### Step 1.1 — Create a GitHub account
1. Go to https://github.com
2. Click **Sign up** (top right)
3. Enter your email, create a password, choose a username
4. Verify your email

### Step 1.2 — Create a new repository
1. After logging in, click the **+** icon (top right) → **New repository**
2. Name it: `yummy-capital`
3. Keep it **Public**
4. Click **Create repository** (don't tick any checkboxes)

### Step 1.3 — Upload your files
1. On the next page, click **uploading an existing file**
2. Drag and drop your entire `yummy-capital` folder into the browser window
3. Wait for all files to upload (you'll see a list appear)
4. Scroll down, click **Commit changes**

✅ Your code is now on GitHub!

---

## PART 2 — Deploy the Backend on Render (10 minutes)

Render will run your Node.js server for free.

### Step 2.1 — Create a Render account
1. Go to https://render.com
2. Click **Get Started for Free**
3. Sign up with your GitHub account (easiest — click "Continue with GitHub")

### Step 2.2 — Create a Web Service
1. On the Render dashboard, click **New +** → **Web Service**
2. Click **Connect** next to your `yummy-capital` repository
3. Fill in these settings:

   | Setting | Value |
   |---|---|
   | Name | `yummy-capital-api` |
   | Region | Choose closest to you |
   | Branch | `main` |
   | Runtime | `Node` |
   | Build Command | `npm install` |
   | Start Command | `node server/index.js` |

4. Scroll down to **Instance Type** → select **Free**
5. Click **Create Web Service**

### Step 2.3 — Wait for it to deploy
- Render will show logs as it builds. Wait until you see:
  ```
  🍔 Yummy Capital server running on port 10000
  ```
- Your backend URL will appear at the top of the page, like:
  ```
  https://yummy-capital-api.onrender.com
  ```

⚠️ **Copy this URL — you'll need it in the next step!**

> 💡 Note: Free Render services "sleep" after 15 minutes of inactivity. The first request after sleeping takes ~30 seconds. This is normal on the free plan.

---

## PART 3 — Deploy the Frontend on Vercel (5 minutes)

Vercel hosts your React app for free.

### Step 3.1 — Create a Vercel account
1. Go to https://vercel.com
2. Click **Sign Up**
3. Click **Continue with GitHub**
4. Authorize Vercel to access your GitHub

### Step 3.2 — Import your project
1. On the Vercel dashboard, click **Add New... → Project**
2. Find `yummy-capital` in the list → click **Import**
3. On the configuration page, change **Root Directory** to: `client`
   - Click the pencil icon next to Root Directory
   - Type `client`
   - Click **Continue**

### Step 3.3 — Add the environment variable
This tells your frontend where the backend lives.

1. Scroll down to **Environment Variables**
2. Add this:
   - **Name:** `VITE_API_URL`
   - **Value:** paste your Render URL from Part 2 (e.g. `https://yummy-capital-api.onrender.com`)
3. Click **Add**

### Step 3.4 — Deploy!
1. Click **Deploy**
2. Wait ~2 minutes for the build to finish
3. You'll see a preview of your site + a URL like:
   ```
   https://yummy-capital.vercel.app
   ```

✅ **Your site is live!**

---

## PART 4 — Connect Backend to Frontend (1 minute)

To allow your Vercel site to talk to Render, add one setting in Render:

1. Go back to https://render.com → your `yummy-capital-api` service
2. Click **Environment** in the left sidebar
3. Click **Add Environment Variable**:
   - **Key:** `ALLOWED_ORIGIN`
   - **Value:** your Vercel URL (e.g. `https://yummy-capital.vercel.app`)
4. Click **Save Changes**
5. Render will automatically redeploy

---

## 🎉 Done! Your URLs

| What | URL |
|---|---|
| 🌐 Your website | `https://yummy-capital.vercel.app` |
| ⚙️ Your backend API | `https://yummy-capital-api.onrender.com` |

---

## Troubleshooting

**Site loads but no food items appear?**
- Check that your `VITE_API_URL` in Vercel matches your Render URL exactly (no trailing slash)
- Render free tier takes 30s to wake up — wait and refresh

**"Page not found" on refresh?**
- The `vercel.json` file handles this. Make sure it was uploaded to GitHub.

**Want a custom domain like `yummycapital.com`?**
- Buy a domain on Namecheap (~$10/year)
- In Vercel: Settings → Domains → Add your domain
- Follow Vercel's instructions to point the domain to your site
