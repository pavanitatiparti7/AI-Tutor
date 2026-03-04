# Fix Firebase auth/unauthorized-domain Error

## ⚡ Quick Fix (2 Minutes)

You're seeing this error:
```
Firebase: Error (auth/unauthorized-domain)
```

### Why It Happens
Your Netlify domain isn't authorized in Firebase Console yet. Simple fix!

---

## 🔧 The Fix

### Step 1: Get Your Netlify Domain
1. Go to your Netlify dashboard: https://app.netlify.com
2. Select your site
3. Look at the top - you'll see your domain like:
   ```
   your-site-name.netlify.app
   ```
4. **Copy this domain**

### Step 2: Add Domain to Firebase
1. Go to Firebase Console: https://console.firebase.google.com
2. Select your project: **ai12-ec13a**
3. Click **Authentication** in left menu
4. Click **Settings** (gear icon on the right)
5. Scroll down to **Authorized domains** section
6. Click **Add domain**
7. Paste your Netlify domain:
   ```
   your-site-name.netlify.app
   ```
8. Click **Add**

### Step 3: Wait & Test
1. Wait 5 minutes (Firebase syncs the change)
2. Reload your Netlify site
3. Try signing in or signing up
4. Should work now! ✅

---

## 📝 Complete Domain Checklist

**Required Domains:**
- [ ] `your-site-name.netlify.app` (your Netlify app domain)
- [ ] `localhost:5173` (for local development)

**Optional (if using custom domain):**
- [ ] `yourdomain.com` (your custom domain)
- [ ] `www.yourdomain.com` (with www)

---

## ✅ Verification

After adding the domain:

1. **Sign Up**
   ```
   Email: test@example.com
   Password: Test123!@
   ✓ Should work
   ```

2. **Sign In**
   ```
   Email: test@example.com
   Password: Test123!@
   ✓ Should work
   ```

3. **Google OAuth**
   ```
   Click "Google" button
   ✓ Should work
   ```

---

## 🆘 Still Not Working?

If error persists after 5 minutes:

1. **Hard refresh your browser**
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`
   - Clears cached Firebase config

2. **Check the domain you added**
   - Go back to Firebase Console → Auth → Settings
   - Verify domain appears in authorized list
   - Check spelling matches exactly

3. **Check environment variables**
   - Netlify dashboard → Site settings → Environment
   - Verify these are set:
     ```
     VITE_FIREBASE_API_KEY
     VITE_FIREBASE_AUTH_DOMAIN
     VITE_FIREBASE_PROJECT_ID
     VITE_FIREBASE_STORAGE_BUCKET
     VITE_FIREBASE_MESSAGING_SENDER_ID
     VITE_FIREBASE_APP_ID
     ```

4. **Rebuild your site**
   - Netlify dashboard → Deploys
   - Click **Trigger deploy** button
   - Wait for build to finish (~2 min)
   - Try again

---

## 🎯 Security Note

This check exists for your **protection**:
- Only authorized domains can use your Firebase project
- Prevents bad actors from stealing your auth credentials
- All legitimate domains must be whitelisted
- Simple one-time setup per domain

---

## 📊 Common Scenarios

| Scenario | What to Add | Notes |
|----------|------------|-------|
| Local development | `localhost:5173` | Already added |
| Netlify temporary | `your-site.netlify.app` | **This is the fix** |
| Custom domain | `yourdomain.com` | Add later if needed |
| Custom + www | `www.yourdomain.com` | Separate domain entry |

---

## 💡 Pro Tips

✅ **Do this first** - Add domain BEFORE testing sign in  
✅ **Wait 5 minutes** - Firebase takes time to sync  
✅ **Hard refresh** - Clear browser cache after adding domain  
✅ **Check spelling** - Domain must match exactly  
✅ **Test all methods** - Email + Google OAuth both need domain

---

## 🚀 You're Done!

After adding the domain, your auth should work perfectly:
- ✅ Sign up with email
- ✅ Sign in with email
- ✅ Sign in with Google
- ✅ Progress syncs to Firebase
- ✅ Code snippets save properly

**Go back and try signing in now!** 🎉

---

**Last Updated**: January 13, 2026  
**Time to Fix**: 2 minutes  
**Difficulty**: Super Easy ⭐
