# Netlify Deployment - Quick Steps

## 🚀 Deploy to Netlify in 5 Minutes

### Step 1: Have Ready
- [ ] GitHub account
- [ ] Netlify account (free at netlify.com)
- [ ] Firebase project credentials

### Step 2: Push to GitHub
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

### Step 3: Connect to Netlify
1. Go to [netlify.com/apps](https://app.netlify.com)
2. Click **"New site from Git"**
3. Select **GitHub**
4. Find and select `pattern-pal` repo
5. Click **Deploy site**

### Step 4: Add Environment Variables
In Netlify dashboard → Site settings → Environment:

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID = ai12-ec13a
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_MEASUREMENT_ID
```

Get values from: Firebase Console → Project Settings → Your apps

### Step 5: Redeploy
In Netlify → Deploys → **Trigger deploy**

✅ Done! Site is live at `https://your-site-name.netlify.app`

---

## 🔐 Firebase Setup

### Required: Security Rules
1. Firebase Console → Firestore → Rules
2. Replace with rules from [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md)
3. **Publish**

### Required: Authorized Domains
1. Firebase Console → Authentication → Settings
2. Add under **Authorized domains**:
   - `your-site-name.netlify.app`
   - `localhost:5173` (testing)
3. **Save**

---

## ✅ Test It Works
1. Visit your Netlify URL
2. Sign up with email
3. Mark a pattern learned
4. Refresh page
5. Progress is still there ✅

---

## 📞 Stuck?

See [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md) for:
- Detailed setup instructions
- Troubleshooting common issues
- Testing procedures
- Monitoring setup

---

**Everything is ready! Your project builds successfully (24 seconds) and is ready to deploy.** 🎉
