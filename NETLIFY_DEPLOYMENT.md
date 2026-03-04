# Deploying to Netlify with Firebase

## 🚀 Quick Deployment Steps

### Step 1: Connect Your Repository

1. Go to [Netlify](https://netlify.com)
2. Click **"New site from Git"**
3. Choose your Git provider (GitHub, GitLab, Bitbucket)
4. Authorize Netlify
5. Select your `pattern-pal` repository
6. Click **Import site**

### Step 2: Configure Build Settings

Netlify will auto-detect:
- ✅ **Build command**: `npm run build`
- ✅ **Publish directory**: `dist`

These are already in `netlify.toml`, so you can proceed.

### Step 3: Set Environment Variables

1. Go to your site's **Site settings** → **Build & deploy** → **Environment**
2. Click **Edit variables** (or **Add environment variables**)
3. Add these from your Firebase Console:

```
VITE_FIREBASE_API_KEY = <your-api-key>
VITE_FIREBASE_AUTH_DOMAIN = <your-auth-domain>
VITE_FIREBASE_PROJECT_ID = ai12-ec13a
VITE_FIREBASE_STORAGE_BUCKET = <your-storage-bucket>
VITE_FIREBASE_MESSAGING_SENDER_ID = <your-messaging-sender-id>
VITE_FIREBASE_APP_ID = <your-app-id>
VITE_FIREBASE_MEASUREMENT_ID = <your-measurement-id> (optional)
```

**Where to find these:**
1. Open [Firebase Console](https://console.firebase.google.com)
2. Select your project `ai12-ec13a`
3. Go to **Project Settings** (gear icon)
4. Copy your config from the **Your apps** section

### Step 4: Deploy

1. Push your code to your Git repository:
   ```bash
   git add .
   git commit -m "Setup Netlify deployment"
   git push origin main
   ```

2. Netlify automatically builds and deploys!
3. Your site will be live at `https://your-site-name.netlify.app`

---

## 🔐 Firebase Security Configuration

### Required: Firestore Rules

After deployment, set up Firestore security rules:

1. Open [Firebase Console](https://console.firebase.google.com)
2. Go to **Firestore Database** → **Rules**
3. Replace rules with:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User progress - only user can read/write their own
    match /userProgress/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Code snippets - only user can read/write their own
    match /codeSnippets/{snippetId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

4. Click **Publish**

### Required: Authentication Methods

Enable in Firebase Console:

1. Go to **Authentication** → **Sign-in method**
2. Enable:
   - ✅ **Email/Password** (Already enabled)
   - ✅ **Google** (Already enabled)

3. Add your Netlify domain to **Authorized domains**:
   - `your-site-name.netlify.app`
   - `localhost:5173` (for local testing)

---

## 🚨 FIX: Firebase Error (auth/unauthorized-domain)

**If you see this error when trying to Sign In or Sign Up:**

```
Firebase: Error (auth/unauthorized-domain)
```

### Quick Fix (2 Steps)

**Step 1: Get Your Netlify Domain**
- Go to your Netlify dashboard
- Find your site
- Domain shown at top: `your-site-name.netlify.app`

**Step 2: Add to Firebase Console**
1. Open [Firebase Console](https://console.firebase.google.com)
2. Select your project: `ai12-ec13a`
3. Go to **Authentication** → **Settings** (gear icon on left)
4. Scroll down to **Authorized domains**
5. Click **Add domain**
6. Enter your Netlify domain: `your-site-name.netlify.app`
7. Click **Add**

**Done!** ✅ Sign In should now work!

### Why This Happens
- Firebase only allows authentication from domains you explicitly authorize
- Netlify gives you a temporary domain during deployment
- You must whitelist that domain in Firebase Console
- This is a security feature to prevent unauthorized use

### Common Domain Values
- **During Netlify deploy**: `your-site-name.netlify.app` (temporary preview)
- **After custom domain**: `yourdomain.com` (add this too)
- **Local testing**: `localhost:5173` (already added)

---

## 🧪 Testing After Deployment

### Test User Authentication
1. Visit your live site
2. Click **Sign Up**
3. Create a test account
4. Verify email received (check spam)
5. Sign in with email
6. Test Google sign-in

### Test Progress Syncing
1. Sign in
2. Go to **Patterns** page
3. Mark a pattern as learned
4. Wait 1 second (debounce delay)
5. Refresh page
6. Pattern should still be marked learned ✅

### Test Code Snippets
1. Sign in
2. View a pattern
3. Save code snippet (if button available)
4. Go to **My Snippets**
5. Verify snippet appears
6. Test copy to clipboard
7. Test delete

### Test Cross-Device Sync
1. Sign in on Device A
2. Learn a pattern
3. Sign in on Device B
4. Verify pattern shows as learned ✅

---

## 🛠️ Troubleshooting Deployment

### Build Fails

**Problem**: Netlify build fails
- Check **Deploys** → **Deploy log**
- Verify Node version: Should be 20+
- Run locally: `npm run build`
- Check for TypeScript errors: `npx tsc --noEmit`

**Solution**:
```bash
# Locally test the exact Netlify build
npm ci  # Clean install
npm run build
npm run preview  # Preview production build
```

### Firebase Auth Not Working

**Problem**: "Auth not available" or CORS errors
- Verify environment variables set in Netlify
- Check Firebase Console → Authentication → Authorized domains
- Add your Netlify domain: `your-site-name.netlify.app`

**Solution**:
```
1. Netlify site settings → Environment
2. Verify all 7 VITE_* variables present
3. Firebase Console → Auth → Authorized domains
4. Add: your-site-name.netlify.app
5. Trigger rebuild (Netlify → Deploys → Deploy site)
```

### Firebase Error: auth/unauthorized-domain

**Problem**: See error when signing in or signing up:
```
Firebase: Error (auth/unauthorized-domain)
```

**Quick Fix**:
1. Firebase Console → Select project `ai12-ec13a`
2. Go to **Authentication** → **Settings** (gear icon)
3. Scroll to **Authorized domains**
4. Click **Add domain**
5. Enter: `your-site-name.netlify.app` (your actual Netlify domain)
6. Click **Add**
7. Wait 5 minutes for propagation
8. Try signing in again ✅

**Why this happens**: Firebase only allows authentication from explicitly authorized domains. This is a security feature to prevent unauthorized access to your Firebase project.

### Firestore Connection Issues

**Problem**: Can't read/write to Firestore
- Verify security rules are published
- Check browser console for detailed errors
- Verify authentication is successful first

**Solution**:
```
1. Firebase Console → Firestore → Rules
2. Apply rules from this guide
3. Click Publish
4. Test in browser console:
   firebase.auth().currentUser → should show user object
```

### Environment Variables Not Working

**Problem**: `VITE_*` variables are undefined
- Vite vars must start with `VITE_`
- Trigger rebuild after setting variables
- Clear browser cache

**Solution**:
```bash
# Verify locally
echo $VITE_FIREBASE_API_KEY  # Should print your API key

# In Netlify:
1. Site settings → Environment
2. Verify variables have VITE_ prefix
3. Deploys → Trigger deploy
4. Check Deploy log for env vars
```

---

## 🔄 Continuous Deployment

Netlify automatically deploys when you push to your main branch:

```bash
git push origin main
```

Netlify will:
1. Pull latest code
2. Install dependencies (`npm ci`)
3. Run build (`npm run build`)
4. Deploy `dist` folder
5. Update DNS

---

## 📊 Monitoring Your Site

### Netlify Analytics
1. Netlify Dashboard → Your Site
2. **Analytics** tab shows:
   - Page views
   - Unique visitors
   - Build logs
   - Deployment history

### Firebase Console Monitoring
1. Firebase Console → Your Project
2. **Monitoring** shows:
   - Authentication events
   - Firestore reads/writes
   - Real-time activity

---

## 🎯 Deployment Checklist

- [ ] Repository connected to Netlify
- [ ] Build command: `npm run build`
- [ ] Publish directory: `dist`
- [ ] Environment variables added (7 VITE_* variables)
- [ ] First deployment successful
- [ ] Test authentication works
- [ ] Test Firestore access works
- [ ] Firestore security rules published
- [ ] Firebase Console → Authorized domains updated
- [ ] SSL certificate active (automatic)
- [ ] DNS updated if custom domain
- [ ] Monitoring dashboard configured

---

## 🔗 Useful Links

- **Netlify Dashboard**: https://app.netlify.com
- **Firebase Console**: https://console.firebase.google.com
- **Netlify Docs**: https://docs.netlify.com
- **Firebase Docs**: https://firebase.google.com/docs

---

## 💡 Tips

✅ **Use Netlify Preview**
- Every pull request gets a preview URL
- Test changes before merging to main
- Share preview with team for review

✅ **Monitor Builds**
- Netlify emails on failed builds
- Check build logs for errors
- Avg build time: 30-60 seconds

✅ **Use Netlify Functions** (Optional, future)
- Serverless functions if you need backend logic
- Can be triggered from frontend
- Good for webhook handlers, scheduled tasks

✅ **Custom Domain** (Optional)
- Go to Site settings → Domain management
- Point DNS to Netlify nameservers
- SSL auto-generated for free

---

## 📧 Need Help?

- **Netlify Support**: https://support.netlify.com
- **Firebase Support**: https://firebase.google.com/support
- **Common Issues**: See FIREBASE_INTEGRATION.md Troubleshooting

---

**Status**: Ready to Deploy 🚀  
**Last Updated**: January 13, 2026  
**Next Step**: Connect your repository to Netlify
