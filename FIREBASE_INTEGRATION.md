# Firebase Integration Guide

## Overview

Firebase has been successfully integrated into Pattern Pal to provide:
- **User Authentication** - Email/password and Google sign-in
- **Progress Syncing** - User learning progress syncs across devices
- **Code Snippets** - Save and manage custom code examples in the cloud

## Firebase Configuration

The Firebase configuration is in [lib/firebase.ts](src/lib/firebase.ts) with the following project credentials:
- **Project ID**: ai12-ec13a
- **Auth Domain**: ai12-ec13a.firebaseapp.com
- **Storage Bucket**: ai12-ec13a.firebasestorage.app

## Features

### 1. Authentication

**Files**:
- [context/AuthContext.tsx](src/context/AuthContext.tsx) - Auth state management
- [pages/Login.tsx](src/pages/Login.tsx) - Sign in page
- [pages/SignUp.tsx](src/pages/SignUp.tsx) - Sign up page

**Supported Methods**:
- Email/Password registration
- Google OAuth sign-in
- Password reset
- Profile updates

**Usage**:
```tsx
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { user, login, logout, signup } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  return <div>Welcome {user.displayName}</div>;
}
```

### 2. Progress Syncing

**Files**:
- [services/ProgressService.ts](src/services/ProgressService.ts) - Progress data management
- [context/ProgressContext.tsx](src/context/ProgressContext.tsx) - Updated to use Firebase

**Features**:
- Automatic sync when user completes patterns
- Quiz results tracked
- Cross-device synchronization
- Local fallback when offline

**Firestore Collection**: `userProgress`

### 3. Code Snippets

**Files**:
- [services/SnippetsService.ts](src/services/SnippetsService.ts) - Snippet CRUD operations
- [pages/SnippetsPage.tsx](src/pages/SnippetsPage.tsx) - Snippet management UI

**Features**:
- Save custom code examples
- Tag and organize snippets
- Search and filter
- Quick copy to clipboard
- Associated with specific patterns

**Firestore Collection**: `codeSnippets`

**Data Model**:
```typescript
{
  id: string;
  userId: string;
  patternId: string;
  title: string;
  description: string;
  code: string;
  language: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

## Firestore Rules

Add these rules to your Firebase Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User progress - each user can only access their own
    match /userProgress/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Code snippets - each user can only access their own
    match /codeSnippets/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## Routes

### Public Routes
- `/` - Home/Analyzer
- `/patterns` - Browse patterns
- `/quiz` - Quiz page
- `/progress` - Progress page
- `/login` - Sign in
- `/signup` - Sign up

### Protected Routes (Require Authentication)
- `/profile` - User profile and stats
- `/snippets` - Saved code snippets

## Components

### ProtectedRoute
Wrapper component to enforce authentication:

```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute';

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>
```

### Updated Header
The header now shows:
- User name (if authenticated)
- "My Snippets" link (authenticated only)
- Sign out button (authenticated only)
- Sign in/Sign up buttons (anonymous only)

## Services

### AuthContext

```tsx
const {
  user,              // Current authenticated user
  loading,           // Auth state loading
  error,            // Auth error message
  signup,           // (email, password, displayName) => Promise
  login,            // (email, password) => Promise
  loginWithGoogle,  // () => Promise
  logout,           // () => Promise
  resetPassword,    // (email) => Promise
  updateUserProfile // (displayName, photoURL?) => Promise
} = useAuth();
```

### ProgressService

```typescript
progressService.createUserProgress(userId);
progressService.getUserProgress(userId);
progressService.markPatternCompleted(userId, patternId);
progressService.updateProgressStats(userId, quizCorrect);
progressService.resetProgress(userId);
```

### SnippetsService

```typescript
snippetsService.createSnippet(userId, {
  patternId,
  title,
  description,
  code,
  language,
  tags
});
snippetsService.getUserSnippets(userId);
snippetsService.getSnippetsByPattern(userId, patternId);
snippetsService.updateSnippet(snippetId, data);
snippetsService.deleteSnippet(snippetId);
```

## User Flow

1. **New User**:
   - Visits app (anonymous)
   - Can browse patterns and take quizzes
   - Click "Sign Up" to create account
   - Fills email, password, and display name
   - Redirected to home page

2. **Returning User**:
   - Visits app
   - Already signed in (persistent auth)
   - Progress and snippets auto-loaded from Firebase
   - Can access profile and snippets pages

3. **Sign Out**:
   - User clicks "Sign Out" in header
   - Local progress cleared
   - Redirected to login page

## Offline Support

- **Local Storage**: Progress stored locally for offline access
- **Sync on Connect**: Changes synced to Firebase when connection restored
- **Auth Persistence**: User stays logged in across sessions

## Testing

### Test Sign Up
```bash
1. Go to /signup
2. Enter email, password, and name
3. Click "Sign Up"
4. Should redirect to home
```

### Test Sign In
```bash
1. Go to /login
2. Enter credentials from signup
3. Click "Sign In"
4. Should redirect to home
```

### Test Progress Sync
```bash
1. Sign in
2. Mark a pattern as learned
3. Visit another device/browser
4. Sign in with same account
5. Progress should appear
```

### Test Code Snippets
```bash
1. Sign in
2. Go to /snippets
3. Create new snippet (UI to be added in next update)
4. Snippet should appear in list
5. Click copy to test copying
6. Click delete to remove
```

## Next Steps

1. **Add Snippet Creation UI**: Add modal/form to create new snippets while viewing patterns
2. **Export Snippets**: Add ability to export snippets as files
3. **Snippet Sharing**: Allow users to share snippets with community
4. **Advanced Analytics**: Dashboard with detailed learning analytics
5. **Leaderboard**: Global leaderboard of top learners
6. **Social Features**: Follow other users, see their progress

## Troubleshooting

### "Firebase not initialized"
- Check that [firebase.ts](src/lib/firebase.ts) is imported before Auth/Progress context

### Auth not persisting
- Clear browser cache/cookies
- Check Firebase persistence settings

### Progress not syncing
- Check Firestore rules are applied correctly
- Verify network connectivity
- Check browser console for errors

### CORS issues
- Firebase SDK handles CORS automatically
- No additional configuration needed

## Environment Variables

No environment variables needed - Firebase config is hardcoded (public config is safe).

For production, consider moving to `.env` file:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
```

Then update [firebase.ts](src/lib/firebase.ts) to use `import.meta.env.*`

## Support

For Firebase-related issues:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com)
- Check browser console for detailed error messages
