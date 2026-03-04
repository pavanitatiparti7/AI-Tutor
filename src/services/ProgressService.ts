import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  increment,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface UserProgress {
  userId: string;
  totalPatternsLearned: number;
  quizzesTaken: number;
  correctAnswers: number;
  patternsCompleted: string[];
  lastUpdated: Date;
  createdAt?: Date;
}

export class ProgressService {
  private collectionName = 'userProgress';

  // Validate that user can only access their own data
  private validateUserAccess(userId: string, requestingUserId: string): void {
    if (userId !== requestingUserId) {
      throw new Error('Unauthorized: Users can only access their own data');
    }
  }

  async createUserProgress(userId: string): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, userId);
      await setDoc(docRef, {
        userId,
        totalPatternsLearned: 0,
        quizzesTaken: 0,
        correctAnswers: 0,
        patternsCompleted: [],
        createdAt: Timestamp.now(),
        lastUpdated: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error creating user progress:', error);
      throw error;
    }
  }

  async getUserProgress(userId: string, requestingUserId?: string): Promise<UserProgress | null> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const docRef = doc(db, this.collectionName, userId);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        return null;
      }

      const data = docSnap.data();
      return {
        userId,
        totalPatternsLearned: data.totalPatternsLearned || 0,
        quizzesTaken: data.quizzesTaken || 0,
        correctAnswers: data.correctAnswers || 0,
        patternsCompleted: data.patternsCompleted || [],
        lastUpdated: data.lastUpdated?.toDate() || new Date(),
        createdAt: data.createdAt?.toDate() || new Date(),
      };
    } catch (error) {
      console.error('Error fetching user progress:', error);
      throw error;
    }
  }

  async updateProgressStats(userId: string, quizCorrect: boolean, requestingUserId?: string): Promise<void> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const docRef = doc(db, this.collectionName, userId);
      await updateDoc(docRef, {
        quizzesTaken: increment(1),
        correctAnswers: increment(quizCorrect ? 1 : 0),
        lastUpdated: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating progress stats:', error);
      throw error;
    }
  }

  async markPatternCompleted(userId: string, patternId: string, requestingUserId?: string): Promise<void> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const docRef = doc(db, this.collectionName, userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const currentCompleted = docSnap.data().patternsCompleted || [];
        if (!currentCompleted.includes(patternId)) {
          currentCompleted.push(patternId);
        }
        await updateDoc(docRef, {
          patternsCompleted: currentCompleted,
          totalPatternsLearned: currentCompleted.length,
          lastUpdated: Timestamp.now(),
        });
      }
    } catch (error) {
      console.error('Error marking pattern completed:', error);
      throw error;
    }
  }

  async resetProgress(userId: string, requestingUserId?: string): Promise<void> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const docRef = doc(db, this.collectionName, userId);
      await updateDoc(docRef, {
        totalPatternsLearned: 0,
        quizzesTaken: 0,
        correctAnswers: 0,
        patternsCompleted: [],
        lastUpdated: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error resetting progress:', error);
      throw error;
    }
  }
}

export const progressService = new ProgressService();
