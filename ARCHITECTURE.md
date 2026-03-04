# Firebase Architecture - Pattern Pal

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Pattern Pal Application                   │
└─────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                    ▼                   ▼
        ┌───────────────────┐  ┌──────────────────┐
        │  React Router     │  │  Context API     │
        │  (Routing)        │  │                  │
        └───────────────────┘  └──────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
   ┌────────┐ ┌────────┐ ┌──────────┐
   │ Public │ │Protected│ │Protected │
   │ Pages  │ │ Pages   │ │ Routes   │
   │        │ │ (Auth)  │ │ (Auth)   │
   └────────┘ └────────┘ └──────────┘
        │           │           │
        └───────────┼───────────┘
                    │
        ┌───────────┴────────────┐
        │                        │
        ▼                        ▼
    ┌─────────┐         ┌────────────────┐
    │AuthContext│        │ProgressContext│
    │(Firebase)│         │(Firebase)     │
    └─────────┘         └────────────────┘
        │                        │
        │                ┌───────┴────────┐
        │                │                │
        ▼                ▼                ▼
   ┌─────────────────────────────────────────────┐
   │         Firebase Backend                     │
   │                                              │
   │  ┌─────────────┐  ┌──────────────────┐     │
   │  │   Auth      │  │   Firestore      │     │
   │  │             │  │                  │     │
   │  ├─ Email/Pwd  │  ├─ userProgress    │     │
   │  ├─ Google     │  ├─ codeSnippets    │     │
   │  ├─ Persistence│  └──────────────────┘     │
   │  └─────────────┘                           │
   │                                             │
   └─────────────────────────────────────────────┘
```

## Data Flow

### Authentication Flow

```
User → Sign Up/Login Form
       ↓
   AuthContext
       ↓
   Firebase Auth
       ↓
   User Created/Authenticated
       ↓
   ProgressContext (fetch remote progress)
       ↓
   Redirect to Home
```

### Progress Sync Flow

```
User Actions (Mark Pattern Learned, Complete Quiz)
       ↓
   ProgressContext Updates Local State
       ↓
   useEffect Trigger (1s debounce)
       ↓
   ProgressService.updateProgress()
       ↓
   Firebase Firestore Write
       ↓
   Progress Synced Across Devices
```

### Snippet Management Flow

```
User Creates Snippet
       ↓
   SnippetsPage Component
       ↓
   SnippetsService.createSnippet()
       ↓
   Firebase Firestore Write
       ↓
   Display in Snippets List
       ↓
   User Can Copy/Delete/Search
```

## Component Hierarchy

```
App
├── AuthProvider
│   ├── ProgressProvider
│   │   ├── Router
│   │   │   ├── Header (Auth Status UI)
│   │   │   ├── Public Routes
│   │   │   │   ├── /
│   │   │   │   ├── /patterns
│   │   │   │   ├── /quiz
│   │   │   │   ├── /progress
│   │   │   │   ├── /login
│   │   │   │   └── /signup
│   │   │   └── Protected Routes (ProtectedRoute)
│   │   │       ├── /profile
│   │   │       └── /snippets
│   │   ├── Toaster (Notifications)
│   │   └── Sonner (Toast)
│   └── TooltipProvider

```

## Service Layer

```
┌────────────────────────────────────────┐
│      Application Layer (Components)    │
└────────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
┌─────────────┐ ┌──────────┐ ┌──────────┐
│SnippetsPage │ │ProfilePage│ │Components│
└─────────────┘ └──────────┘ └──────────┘
        │           │           │
        │           └───┬───────┘
        │               │
        └───────┬───────┘
                │
    ┌───────────┴───────────┐
    │    Service Layer      │
    ├───────────────────────┤
    │ ProgressService       │
    │ SnippetsService       │
    │ AuthContext           │
    └───────────────────────┘
                │
    ┌───────────┴───────────┐
    │    Firebase Layer     │
    ├───────────────────────┤
    │ Authentication        │
    │ Firestore Database    │
    └───────────────────────┘
```

## Authentication States

```
Application Start
    │
    ├─ Loading: Checking stored auth token
    │   ├─ Found valid token → Authenticated ✓
    │   └─ No token/Invalid → Anonymous ✓
    │
    ├─ Authenticated User
    │   ├─ Access: All routes + protected routes
    │   ├─ Data: Personal progress + snippets
    │   └─ Sync: Cloud sync enabled
    │
    └─ Anonymous User
        ├─ Access: Public routes only
        ├─ Data: Local storage only
        ├─ Redirect: /login for protected routes
        └─ Sync: No cloud sync
```

## Database Schema

### Firestore Collections

```
userProgress/
├── {userId}
│   ├── userId: string
│   ├── totalPatternsLearned: number
│   ├── quizzesTaken: number
│   ├── correctAnswers: number
│   ├── patternsCompleted: string[]
│   ├── createdAt: timestamp
│   └── lastUpdated: timestamp

codeSnippets/
├── {snippetId}
│   ├── userId: string (indexed)
│   ├── patternId: string (indexed)
│   ├── title: string (searchable)
│   ├── description: string
│   ├── code: string (searchable)
│   ├── language: string
│   ├── tags: string[] (searchable)
│   ├── createdAt: timestamp
│   └── updatedAt: timestamp
```

## State Management

```
Global State (Context)
├── AuthContext
│   ├── user: User | null
│   ├── loading: boolean
│   ├── error: string | null
│   └── Methods: login, signup, logout, etc.
│
└── ProgressContext
    ├── progress: ProgressData
    ├── synced: boolean
    ├── Methods: markLearned, addQuizResult, etc.
    └── Auto-sync to Firebase

Local State (Components)
├── Snippets Page
│   ├── snippets: CodeSnippet[]
│   ├── loading: boolean
│   └── filter: string

└── Forms
    ├── email: string
    ├── password: string
    └── loading: boolean

Local Storage
├── designPatternProgress (fallback)
└── Firebase persistence layer (automatic)
```

## Error Handling Flow

```
API Call / Firebase Operation
    │
    ├─ Success
    │   └─ Update State + Show Success Toast
    │
    └─ Error
        ├─ Catch Exception
        ├─ Set Error State
        ├─ Show Error Toast
        ├─ Log to Console
        └─ Optionally Retry
```

## Security Layers

```
┌─────────────────────────────────────┐
│      Frontend Security              │
├─────────────────────────────────────┤
│ ✓ Protected Routes                  │
│ ✓ Input Validation                  │
│ ✓ Error Handling                    │
│ ✓ No Sensitive Data in Logs         │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│    Firebase Security Rules          │
├─────────────────────────────────────┤
│ ✓ User Data Isolation               │
│ ✓ Authentication Required           │
│ ✓ Timestamp-based Access            │
│ ✓ Read/Write Restrictions           │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│    Backend/Database Security        │
├─────────────────────────────────────┤
│ ✓ HTTPS Encryption                  │
│ ✓ Password Hashing (Firebase Auth)  │
│ ✓ Token Validation                  │
│ ✓ DDoS Protection                   │
└─────────────────────────────────────┘
```

## Performance Optimization

```
Browser
├─ LocalStorage
│  ├─ Cache User Progress (instant load)
│  └─ Reduce Firebase reads
│
├─ Firebase Persistence
│  ├─ Auto-sync auth state
│  └─ Resume sessions instantly
│
├─ Debouncing
│  ├─ Progress syncs every 1s (not on every change)
│  └─ Reduces Firestore writes
│
└─ Code Splitting
   ├─ Lazy load large diagram libraries
   └─ Faster initial page load
```

## Deployment Architecture

```
┌─────────────────────┐
│   Frontend (Vite)   │
├─────────────────────┤
│ dist/               │
│ ├─ index.html       │
│ └─ assets/          │
└──────────┬──────────┘
           │
           ├─ CDN (Static Files)
           │
           └─ Firebase Hosting
              (or other CDN)
                   ↓
           ┌───────────────┐
           │ Firebase      │
           │ ├─ Auth       │
           │ ├─ Firestore  │
           │ └─ Storage    │
           └───────────────┘
```

---

## Legend

- **→** Data flow
- **├**, **└** Tree structure
- **✓** Implemented feature
- **◀** Component communication
- **↓** Process flow

## Related Documents

- [FIREBASE_INTEGRATION.md](FIREBASE_INTEGRATION.md) - Detailed configuration
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Technical details
- [QUICKSTART.md](QUICKSTART.md) - Quick reference
