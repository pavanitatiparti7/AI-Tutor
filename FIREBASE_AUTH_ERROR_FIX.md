# Firebase auth/unauthorized-domain - Complete Solution

## 🚨 The Problem

When you deployed to Netlify and try to **Sign In or Sign Up**, you see:

```
Firebase: Error (auth/unauthorized-domain)
```

This is **normal** and **easy to fix**! ✅

---

## ✨ The Solution (3 Steps, 5 Minutes)

### Step 1: Find Your Netlify Domain
1. Open your Netlify dashboard: https://app.netlify.com
2. Click on your site (Pattern Pal)
3. Look at the top of the page
4. You'll see something like: `pattern-pal-xyz123.netlify.app`
5. **Copy this domain** (you'll need it next)

### Step 2: Add Domain to Firebase
1. Open Firebase Console: https://console.firebase.google.com
2. Click on your project: **ai12-ec13a**
3. Click **Authentication** (in left sidebar)
4. Click the **Settings** tab (gear icon on the right side)
5. Scroll down to find **Authorized domains** section
6. Click **Add domain** button
7. Paste your Netlify domain you copied in Step 1
8. Click **Add**

### Step 3: Test It Works
1. Wait **5 minutes** (Firebase needs time to sync)
2. Go back to your Netlify site
3. Hard refresh the page:
   - **Windows/Linux**: Press `Ctrl + Shift + R`
   - **Mac**: Press `Cmd + Shift + R`
4. Click **Sign In** or **Sign Up**
5. It should work now! ✅

---

## 📸 Visual Guide

### Finding Your Netlify Domain
```
Netlify Dashboard
├─ Your sites list
├─ Click "pattern-pal" (your site)
├─ Top section shows:
│  └─ "your-site-name.netlify.app" ← Copy this
```

### Adding to Firebase Authorized Domains
```
Firebase Console
├─ Select "ai12-ec13a" project
├─ Click "Authentication" (left menu)
├─ Click "Settings" (gear icon, top right)
├─ Scroll to "Authorized domains"
├─ Click "Add domain"
├─ Paste: your-site-name.netlify.app
├─ Click "Add"
└─ Wait 5 minutes
```

---

## 🔍 Why This Happens

Firebase has a security feature:
- **Only authorized domains** can use your authentication
- When you deploy to Netlify, your app gets a new domain
- That domain is **not** automatically authorized
- You must **manually whitelist it** in Firebase Console
- This prevents bad actors from stealing your auth

**This is good security!** 🔐

---

## ✅ What to Add

### Essential Domains
- [ ] `your-site-name.netlify.app` - **This fixes your current issue**
- [ ] `localhost:5173` - Already added for local development

### Optional Domains (Add Later)
- [ ] `yourdomain.com` - If you have a custom domain
- [ ] `www.yourdomain.com` - If using www prefix

---

## 🧪 Testing After Fix

Once domain is added:

**Test Sign Up**
```
1. Go to your site
2. Click "Sign Up" button
3. Enter email and password
4. Click "Sign Up"
✓ Should work (no auth/unauthorized-domain error)
✓ Should redirect to home page
```

**Test Sign In**
```
1. Go to your site
2. Click "Sign In" button
3. Enter email and password
4. Click "Sign In"
✓ Should work
✓ Should show user name in header
```

**Test Google OAuth**
```
1. Go to sign in page
2. Click "Google" button
3. Sign in with Google account
✓ Should work
```

---

## ⏱️ Timeline

| Step | Time | What's Happening |
|------|------|------------------|
| You add domain | 0 min | Submitted to Firebase |
| Firebase syncs | 1-5 min | Changes propagating |
| You test | 5+ min | Should work now! |

---

## 🆘 Troubleshooting

### Still Getting Error After 5 Minutes?

**Step 1: Hard Refresh**
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`
- Clears browser cache of old Firebase config

**Step 2: Verify Domain Added**
- Firebase Console → Authentication → Settings
- Scroll to "Authorized domains"
- Check your domain appears in the list
- Check spelling is exact match

**Step 3: Rebuild Site**
- Netlify Dashboard → Deploys
- Click "Trigger deploy"
- Wait for build to complete (~2 minutes)
- Test again

**Step 4: Check Environment Variables**
- Netlify Dashboard → Site settings → Environment
- Verify these 7 variables are present:
  - VITE_FIREBASE_API_KEY
  - VITE_FIREBASE_AUTH_DOMAIN
  - VITE_FIREBASE_PROJECT_ID
  - VITE_FIREBASE_STORAGE_BUCKET
  - VITE_FIREBASE_MESSAGING_SENDER_ID
  - VITE_FIREBASE_APP_ID
  - VITE_FIREBASE_MEASUREMENT_ID (optional)

---

## 🎯 Quick Reference

| Need | Action |
|------|--------|
| Find your domain | Netlify dashboard → Your site name (top) |
| Add domain to Firebase | Firebase → Auth → Settings → Add domain |
| Hard refresh | Ctrl+Shift+R (Win) or Cmd+Shift+R (Mac) |
| Check domain added | Firebase → Auth → Settings → Authorized domains |
| Test sign in | Go to your site and click "Sign In" |

---

## ✨ Success Indicators

You've fixed it when:
- ✅ No more "auth/unauthorized-domain" error
- ✅ Can sign up with email
- ✅ Can sign in with email
- ✅ Can sign in with Google
- ✅ See your name in header when logged in
- ✅ Can view patterns (protected route works)
- ✅ Can save code snippets

---

## 🚀 Next Steps

After fixing auth:
1. **Test all features** - Sign in, learn patterns, save snippets
2. **Check data sync** - Learn a pattern, refresh page, see it saved
3. **Test on mobile** - Use your phone/tablet
4. **Invite friends** - Have them sign up and test

---

## 📚 Related Documentation

| Document | Use When |
|----------|----------|
| [FIX_UNAUTHORIZED_DOMAIN.md](FIX_UNAUTHORIZED_DOMAIN.md) | Detailed step-by-step fix |
| [POST_DEPLOYMENT.md](POST_DEPLOYMENT.md) | Complete post-deployment checklist |
| [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md) | Full deployment guide |
| [NETLIFY_QUICK_START.md](NETLIFY_QUICK_START.md) | Initial deployment setup |

---

## 💡 Key Takeaway

**The error happens because:**
- Your app deployed to a new Netlify domain
- Firebase doesn't know this domain yet
- You need to tell Firebase to trust it
- Super easy one-time setup

**One domain addition = all auth works perfectly** ✨

---

**Time to Fix**: 5 minutes  
**Difficulty**: Super Easy ⭐  
**Result**: Full working authentication 🎉  
**Last Updated**: January 13, 2026  

---

## 🆘 Still Stuck?

See [FIX_UNAUTHORIZED_DOMAIN.md](FIX_UNAUTHORIZED_DOMAIN.md) for more detailed troubleshooting with extra steps.

Or check [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md) section "Troubleshooting" for other issues.

**You've got this!** 💪
