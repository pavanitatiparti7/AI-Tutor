# Post-Deployment Checklist

## After Deploying to Netlify

### 🚨 If You See "Firebase: Error (auth/unauthorized-domain)"

See [FIX_UNAUTHORIZED_DOMAIN.md](FIX_UNAUTHORIZED_DOMAIN.md)

**Quick steps:**
1. Get your Netlify domain from dashboard
2. Firebase Console → Authentication → Settings
3. Add domain to "Authorized domains"
4. Wait 5 minutes, then reload and test

---

## ✅ Complete Deployment Checklist

### Before Testing
- [ ] Site deployed to Netlify (should show your domain)
- [ ] Build successful (no red errors in Netlify)
- [ ] Environment variables added to Netlify

### Netlify Setup
- [ ] Domain visible at `your-site-name.netlify.app`
- [ ] Deploy log shows green checkmark
- [ ] No build errors in logs

### Firebase Setup
- [ ] Environment variables set in Netlify (7 VITE_* vars)
- [ ] Firestore database created
- [ ] Firestore security rules published
- [ ] Authentication enabled (Email + Google)
- [ ] **Authorized domains updated** ← Most important!

### Test Sign Up
- [ ] Can access `/signup` page
- [ ] Can enter email and password
- [ ] Can create account
- [ ] User created in Firebase Console → Auth tab
- [ ] Redirect to home or patterns page

### Test Sign In
- [ ] Can access `/login` page
- [ ] Can sign in with email and password
- [ ] Can sign in with Google
- [ ] User session persists on page reload
- [ ] Header shows user name (logged in state)

### Test Features
- [ ] Can view patterns (protected route)
- [ ] Can mark pattern as learned
- [ ] Can take quiz
- [ ] Can view progress page
- [ ] Can save code snippet

### Test Data Sync
- [ ] Mark pattern as learned
- [ ] Refresh page
- [ ] Pattern still marked learned ✅
- [ ] Sign in on another device
- [ ] See same progress on both devices ✅

### Test Security
- [ ] Logged out user can't access `/patterns`
- [ ] Logged out user can't access `/quiz`
- [ ] Logged out user can't access `/progress`
- [ ] Logged out user redirected to login
- [ ] User A can't see User B's snippets

---

## 🔧 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| auth/unauthorized-domain | See FIX_UNAUTHORIZED_DOMAIN.md |
| Blank screen | Check browser console for errors |
| Can't sign in | Hard refresh (Ctrl+Shift+R or Cmd+Shift+R) |
| Variables missing | Check Netlify env vars (7 VITE_*) |
| Firestore empty | Ensure security rules are published |
| Progress not syncing | Check browser console for Firebase errors |

---

## 📞 Quick Links

| Task | Link |
|------|------|
| My Netlify Dashboard | https://app.netlify.com |
| My Firebase Project | https://console.firebase.google.com (select ai12-ec13a) |
| Fix auth/unauthorized-domain | See FIX_UNAUTHORIZED_DOMAIN.md |
| Full deployment guide | NETLIFY_DEPLOYMENT.md |
| Troubleshooting | NETLIFY_DEPLOYMENT.md#-troubleshooting-deployment |

---

## 🎯 Most Important Step

**If you see "Firebase: Error (auth/unauthorized-domain)" error:**

1. Go to Firebase Console
2. Authentication → Settings (gear icon)
3. Add your Netlify domain to "Authorized domains"
4. Done!

See [FIX_UNAUTHORIZED_DOMAIN.md](FIX_UNAUTHORIZED_DOMAIN.md) for detailed steps.

---

## ✨ Success Criteria

Your deployment is **complete** when:
- ✅ Site loads at `your-site-name.netlify.app`
- ✅ Can sign up with email
- ✅ Can sign in with email
- ✅ Can sign in with Google
- ✅ Can learn patterns
- ✅ Can take quizzes
- ✅ Progress syncs across devices
- ✅ Code snippets save properly

---

**Status**: Ready for User Testing 🚀  
**Last Updated**: January 13, 2026  
**Next Step**: Test all features, report any issues
