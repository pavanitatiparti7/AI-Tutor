# Firebase Integration - Quick Start

## What's New

Pattern Pal now includes **user authentication**, **cloud progress syncing**, and **code snippet management** powered by Firebase!

## For Users

### Getting Started

1. **Sign Up**
   - Click "Sign Up" in header
   - Enter name, email, and password
   - Your account is created instantly

2. **Sign In**
   - Visit the login page
   - Use email/password OR Google Sign-In
   - Stay logged in across sessions

3. **Learn Patterns**
   - Browse and learn design patterns
   - Your progress syncs automatically
   - Access from any device

4. **Save Code Snippets**
   - Click "My Snippets" (authenticated users only)
   - Manage your custom code examples
   - Search, copy, and organize

5. **View Profile**
   - Click your name in header
   - See learning statistics
   - Update profile information

## For Developers

### Architecture

```
AuthProvider (Firebase Auth)
  ├── ProgressContext (Firebase Firestore)
  ├── ProtectedRoutes (Auth required)
  └── Services
      ├── ProgressService
      └── SnippetsService
```

### Key Files

```
src/
├── lib/
│   └── firebase.ts              # Firebase config
├── context/
│   ├── AuthContext.tsx          # Auth state
│   └── ProgressContext.tsx       # Progress + sync
├── services/
│   ├── ProgressService.ts       # Progress API
│   └── SnippetsService.ts       # Snippets API
├── components/
│   ├── ProtectedRoute.tsx       # Route protection
│   └── Header.tsx               # Auth status UI
└── pages/
    ├── Login.tsx
    ├── SignUp.tsx
    ├── ProfilePage.tsx
    └── SnippetsPage.tsx
```

### Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Using Auth

```tsx
import { useAuth } from '@/context/AuthContext';

function Component() {
  const { user, loading, login, logout } = useAuth();
  
  if (loading) return <Spinner />;
  
  return user ? (
    <div>
      Welcome {user.displayName}
      <button onClick={logout}>Sign Out</button>
    </div>
  ) : (
    <Link to="/login">Sign In</Link>
  );
}
```

### Using Protected Routes

```tsx
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminPage />
    </ProtectedRoute>
  }
/>
```

### Syncing Progress

Progress automatically syncs to Firebase when:
- User signs in (loads remote progress)
- Pattern is marked as learned
- Quiz is completed

No additional code needed - works automatically!

### Working with Snippets

```tsx
import { snippetsService } from '@/services/SnippetsService';
import { useAuth } from '@/context/AuthContext';

function SnippetForm() {
  const { user } = useAuth();
  
  const saveSnippet = async () => {
    await snippetsService.createSnippet(user.uid, {
      patternId: 'builder',
      title: 'My Builder',
      description: 'Custom implementation',
      code: 'class MyBuilder {...}',
      language: 'java',
      tags: ['java', 'builder', 'creational']
    });
  };
  
  return <button onClick={saveSnippet}>Save</button>;
}
```

## Firebase Console

Access your Firebase project:
- [Firebase Console](https://console.firebase.google.com)
- Project: **ai12-ec13a**
- Region: **us-central1**

### Collections

**userProgress**
- Stores learning stats per user
- Auto-created on first login

**codeSnippets**
- User-created code examples
- Searchable and filterable

### Firestore Rules

Current rules (read-only mode):
```javascript
match /userProgress/{userId} {
  allow read, write: if request.auth.uid == userId;
}

match /codeSnippets/{document=**} {
  allow read, write: if request.auth.uid == resource.data.userId;
}
```

## Features

### ✅ Implemented

- Email/password authentication
- Google OAuth sign-in
- Session persistence (stays logged in)
- Progress syncing across devices
- Code snippet storage
- User profiles
- Protected routes
- Local offline support
- Error handling with toasts

### 🔄 Coming Soon

- Snippet sharing
- Community leaderboard
- Email verification
- Password reset
- Avatar customization
- Export snippets
- Social features

## Troubleshooting

### "Not signed in"
- Check if you're logged in (check header)
- Go to `/login` to sign in
- Use `/signup` to create account

### "Can't save snippets"
- Must be signed in
- Check network connection
- Check browser console for errors

### "Progress not syncing"
- Check internet connection
- Refresh page (should load from cloud)
- Check Firebase Firestore is accessible

### "Firebase error"
- Check Firebase config in `src/lib/firebase.ts`
- Verify Firebase project credentials
- Check browser console for details

## Performance Tips

1. **Code Splitting** - Large Mermaid diagrams are lazy-loaded
2. **Debounced Sync** - Progress syncs with 1s debounce
3. **Caching** - Local storage provides instant access
4. **Offline First** - Works offline, syncs when online

## Security

- Firestore rules enforce user data isolation
- No sensitive data in logs
- Firebase handles password hashing
- Auth tokens auto-refresh
- HTTPS enforced

## Monitoring

Monitor usage in Firebase Console:
- **Authentication**: Sign-ups, sign-ins, errors
- **Firestore**: Read/write operations, storage
- **Performance**: Response times, errors

## Questions?

Refer to:
1. [FIREBASE_INTEGRATION.md](FIREBASE_INTEGRATION.md) - Complete guide
2. [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Technical details
3. [Firebase Docs](https://firebase.google.com/docs) - Official docs

## Environment Setup

No environment variables needed! Firebase config is public (✓ secure).

For advanced setup, see [FIREBASE_INTEGRATION.md](FIREBASE_INTEGRATION.md#environment-variables)

---

**Version**: 1.0.0  
**Last Updated**: January 13, 2026  
**Status**: Production Ready ✅
