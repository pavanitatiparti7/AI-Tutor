import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface CodeSnippet {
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

export interface CreateSnippetData {
  patternId: string;
  title: string;
  description: string;
  code: string;
  language: string;
  tags: string[];
}

export class SnippetsService {
  private collectionName = 'codeSnippets';

  // Validate that user can only access their own data
  private validateUserAccess(userId: string, requestingUserId: string): void {
    if (userId !== requestingUserId) {
      throw new Error('Unauthorized: Users can only access their own data');
    }
  }

  async createSnippet(userId: string, data: CreateSnippetData): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, this.collectionName), {
        userId,
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      console.error('Error creating snippet:', error);
      // Check for permission denied errors
      if (error.code === 'permission-denied' || error.message?.includes('PERMISSION_DENIED')) {
        throw new Error('Permission denied: Unable to save snippet. Please check that Firestore security rules are properly configured.');
      }
      throw error;
    }
  }

  async getUserSnippets(userId: string, requestingUserId?: string): Promise<CodeSnippet[]> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const q = query(collection(db, this.collectionName), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as CodeSnippet[];
    } catch (error: any) {
      // If collection doesn't exist or permission denied, return empty array instead of error
      if (error.code === 'permission-denied' || error.message?.includes('PERMISSION_DENIED')) {
        console.warn('Permission denied accessing snippets - user may not have snippets yet');
        return [];
      }
      if (error.code === 'not-found') {
        console.warn('Snippets collection not found - no snippets yet');
        return [];
      }
      console.error('Error fetching snippets:', error);
      throw error;
    }
  }

  async getSnippetsByPattern(userId: string, patternId: string, requestingUserId?: string): Promise<CodeSnippet[]> {
    try {
      // Validate access if requestingUserId is provided
      if (requestingUserId) {
        this.validateUserAccess(userId, requestingUserId);
      }
      const q = query(
        collection(db, this.collectionName),
        where('userId', '==', userId),
        where('patternId', '==', patternId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as CodeSnippet[];
    } catch (error: any) {
      // If collection doesn't exist or permission denied, return empty array
      if (error.code === 'permission-denied' || error.message?.includes('PERMISSION_DENIED')) {
        console.warn('Permission denied accessing pattern snippets');
        return [];
      }
      if (error.code === 'not-found') {
        console.warn('Snippets collection not found');
        return [];
      }
      console.error('Error fetching pattern snippets:', error);
      throw error;
    }
  }

  async updateSnippet(snippetId: string, data: Partial<CreateSnippetData>, requestingUserId?: string): Promise<void> {
    try {
      // If requestingUserId is provided, fetch and validate ownership
      if (requestingUserId) {
        const snippetRef = doc(db, this.collectionName, snippetId);
        const snippetSnap = await getDoc(snippetRef);
        if (!snippetSnap.exists() || snippetSnap.data().userId !== requestingUserId) {
          throw new Error('Unauthorized: You can only update your own snippets');
        }
      }
      const docRef = doc(db, this.collectionName, snippetId);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating snippet:', error);
      throw error;
    }
  }

  async deleteSnippet(snippetId: string, requestingUserId?: string): Promise<void> {
    try {
      // If requestingUserId is provided, fetch and validate ownership
      if (requestingUserId) {
        const snippetRef = doc(db, this.collectionName, snippetId);
        const snippetSnap = await getDoc(snippetRef);
        if (!snippetSnap.exists() || snippetSnap.data().userId !== requestingUserId) {
          throw new Error('Unauthorized: You can only delete your own snippets');
        }
      }
      await deleteDoc(doc(db, this.collectionName, snippetId));
    } catch (error) {
      console.error('Error deleting snippet:', error);
      throw error;
    }
  }
}

export const snippetsService = new SnippetsService();
