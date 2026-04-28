import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';
import type { User } from '../types/achievement';
import { KNOWN_EMAILS } from './AuthService';

/**
 * Ensures the user exists in the users collection upon login.
 */
export async function syncUserToFirestore(uid: string, email: string): Promise<void> {
  const name = email === KNOWN_EMAILS.bryan ? 'Bryan' : email === KNOWN_EMAILS.amanda ? 'Amanda' : null;
  
  if (!name) return; // Ignore unknown users

  const userDoc = doc(db, 'users', uid);
  await setDoc(userDoc, { uid, name, email }, { merge: true });
}

/**
 * Fetches all registered users to get their UIDs.
 */
export async function getAllUsers(): Promise<User[]> {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs.map(doc => doc.data() as User);
}

/**
 * Helper to determine userIds array based on the selected playerName.
 */
export function determineUserIds(playerName: 'Bryan' | 'Amanda' | 'Juntos', users: User[]): string[] {
  const bryan = users.find(u => u.name === 'Bryan');
  const amanda = users.find(u => u.name === 'Amanda');

  const ids: string[] = [];
  
  if ((playerName === 'Bryan' || playerName === 'Juntos') && bryan) {
    ids.push(bryan.uid);
  }
  if ((playerName === 'Amanda' || playerName === 'Juntos') && amanda) {
    ids.push(amanda.uid);
  }

  return ids;
}
