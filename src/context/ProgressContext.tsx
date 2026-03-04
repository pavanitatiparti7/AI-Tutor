import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { progressService } from '@/services/ProgressService';

interface PatternProgress {
  patternId: string;
  learned: boolean;
  quizzesTaken: number;
  bestScore: number;
  lastStudied: string;
}

interface ProgressData {
  problemsSubmitted: number;
  patternsLearned: string[];
  quizResults: { patternId: string; score: number; date: string }[];
  patternProgress: PatternProgress[];
}

interface ProgressContextType {
  progress: ProgressData;
  synced: boolean;
  addProblemSubmission: () => void;
  markPatternLearned: (patternId: string) => void;
  addQuizResult: (patternId: string, score: number, total: number) => void;
  getPatternProgress: (patternId: string) => PatternProgress | undefined;
}

const defaultProgress: ProgressData = {
  problemsSubmitted: 0,
  patternsLearned: [],
  quizResults: [],
  patternProgress: []
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressData>(() => {
    const saved = localStorage.getItem('designPatternProgress');
    return saved ? JSON.parse(saved) : defaultProgress;
  });
  const [synced, setSynced] = useState(false);

  // Load progress from Firebase when user logs in
  useEffect(() => {
    const loadFirebaseProgress = async () => {
      if (user) {
        try {
          const firebaseProgress = await progressService.getUserProgress(user.uid);
          if (firebaseProgress) {
            // Convert Firebase data to local format
            setProgress({
              problemsSubmitted: 0,
              patternsLearned: firebaseProgress.patternsCompleted,
              quizResults: [],
              patternProgress: firebaseProgress.patternsCompleted.map(patternId => ({
                patternId,
                learned: true,
                quizzesTaken: 0,
                bestScore: 0,
                lastStudied: firebaseProgress.lastUpdated.toISOString()
              }))
            });
          } else {
            // Create new progress record for new user
            await progressService.createUserProgress(user.uid);
          }
          setSynced(true);
        } catch (error) {
          console.error('Error loading Firebase progress:', error);
          setSynced(false);
        }
      }
    };

    loadFirebaseProgress();
  }, [user]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('designPatternProgress', JSON.stringify(progress));
  }, [progress]);

  // Sync to Firebase when progress changes
  useEffect(() => {
    const syncToFirebase = async () => {
      if (user && synced) {
        try {
          const newPatternsLearned = progress.patternsLearned.filter(
            id => !defaultProgress.patternsLearned.includes(id)
          );
          
          for (const patternId of newPatternsLearned) {
            await progressService.markPatternCompleted(user.uid, patternId);
          }
        } catch (error) {
          console.error('Error syncing progress to Firebase:', error);
        }
      }
    };

    const timer = setTimeout(syncToFirebase, 1000);
    return () => clearTimeout(timer);
  }, [progress, user, synced]);

  const addProblemSubmission = () => {
    setProgress(prev => ({
      ...prev,
      problemsSubmitted: prev.problemsSubmitted + 1
    }));
  };

  const markPatternLearned = (patternId: string) => {
    setProgress(prev => {
      const alreadyLearned = prev.patternsLearned.includes(patternId);
      const existingProgress = prev.patternProgress.find(p => p.patternId === patternId);
      
      return {
        ...prev,
        patternsLearned: alreadyLearned 
          ? prev.patternsLearned 
          : [...prev.patternsLearned, patternId],
        patternProgress: existingProgress
          ? prev.patternProgress.map(p => 
              p.patternId === patternId 
                ? { ...p, learned: true, lastStudied: new Date().toISOString() }
                : p
            )
          : [...prev.patternProgress, {
              patternId,
              learned: true,
              quizzesTaken: 0,
              bestScore: 0,
              lastStudied: new Date().toISOString()
            }]
      };
    });
  };

  const addQuizResult = (patternId: string, score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    
    setProgress(prev => {
      const existingProgress = prev.patternProgress.find(p => p.patternId === patternId);
      
      return {
        ...prev,
        quizResults: [...prev.quizResults, {
          patternId,
          score: percentage,
          date: new Date().toISOString()
        }],
        patternProgress: existingProgress
          ? prev.patternProgress.map(p =>
              p.patternId === patternId
                ? {
                    ...p,
                    quizzesTaken: p.quizzesTaken + 1,
                    bestScore: Math.max(p.bestScore, percentage),
                    lastStudied: new Date().toISOString()
                  }
                : p
            )
          : [...prev.patternProgress, {
              patternId,
              learned: false,
              quizzesTaken: 1,
              bestScore: percentage,
              lastStudied: new Date().toISOString()
            }]
      };
    });
  };

  const getPatternProgress = (patternId: string) => {
    return progress.patternProgress.find(p => p.patternId === patternId);
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      addProblemSubmission,
      markPatternLearned,
      addQuizResult,
      getPatternProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
