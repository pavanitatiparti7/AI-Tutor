import React, { createContext, useContext, useState, useEffect } from 'react';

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
  const [progress, setProgress] = useState<ProgressData>(() => {
    const saved = localStorage.getItem('designPatternProgress');
    return saved ? JSON.parse(saved) : defaultProgress;
  });

  useEffect(() => {
    localStorage.setItem('designPatternProgress', JSON.stringify(progress));
  }, [progress]);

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
