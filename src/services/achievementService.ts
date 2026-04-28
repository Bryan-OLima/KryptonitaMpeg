import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';
import type { Achievement, Challenge, Story, AchievementStatus, ChallengeStatus, AchievementType } from '../types/achievement';

const COL = {
  achievements: 'achievements',
  challenges:   'challenges',
  stories:      'stories',
} as const;

/* ── Mappers (DocumentData → typed model) ──────────────────────────── */

function toAchievement(id: string, d: DocumentData): Achievement {
  return {
    id,
    type:        (d['type'] as AchievementType)  ?? 'game',
    title:       String(d['title']       ?? ''),
    imageUrl:    String(d['imageUrl']    ?? ''),
    playerName:  (d['playerName'] as Achievement['playerName']) ?? 'Bryan',
    userIds:     Array.isArray(d['userIds']) ? d['userIds'] : [],
    status:      (d['status']  as AchievementStatus)    ?? 'Concluído',
    rating:      Number(d['rating']      ?? 0),
    platinum:    Boolean(d['platinum']   ?? false),
    completedAt: d['completedAt'] != null ? String(d['completedAt']) : null,
    createdAt:   String(d['createdAt']   ?? new Date().toISOString()),
  };
}

function toChallenge(id: string, d: DocumentData): Challenge {
  return {
    id,
    title:    String(d['title']    ?? ''),
    imageUrl: String(d['imageUrl'] ?? ''),
    status:   (d['status']  as ChallengeStatus) ?? 'Limbado',
    progress: Number(d['progress'] ?? 0),
    userIds:  Array.isArray(d['userIds']) ? d['userIds'] : [],
    createdAt: String(d['createdAt'] ?? new Date().toISOString()),
  };
}

function toStory(id: string, d: DocumentData): Story {
  return {
    id,
    playerName:  String(d['playerName']  ?? ''),
    title:       String(d['title']       ?? ''),
    description: String(d['description'] ?? ''),
    avatarUrl:   String(d['avatarUrl']   ?? ''),
    bannerUrl:   String(d['bannerUrl']   ?? ''),
    order:       Number(d['order']       ?? 0),
    userIds:     Array.isArray(d['userIds']) ? d['userIds'] : [],
    createdAt:   String(d['createdAt']   ?? new Date().toISOString()),
  };
}

/* ── Achievements ──────────────────────────────────────────────────── */

export async function fetchAchievements(): Promise<Achievement[]> {
  const snap = await getDocs(collection(db, COL.achievements));
  return snap.docs.map((d) => toAchievement(d.id, d.data()));
}

export async function checkAchievementExists(title: string, playerName: string, type: string, excludeId?: string): Promise<boolean> {
  const q = query(
    collection(db, COL.achievements),
    where('title', '==', title),
    where('playerName', '==', playerName),
    where('type', '==', type)
  );
  const snap = await getDocs(q);
  if (snap.empty) return false;
  if (excludeId) {
    return snap.docs.some(d => d.id !== excludeId);
  }
  return true;
}

export async function addAchievement(data: Omit<Achievement, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, COL.achievements), data);
  return ref.id;
}

export async function updateAchievement(id: string, data: Partial<Omit<Achievement, 'id'>>): Promise<void> {
  await updateDoc(doc(db, COL.achievements, id), data);
}

export async function deleteAchievement(id: string): Promise<void> {
  await deleteDoc(doc(db, COL.achievements, id));
}

/* ── Challenges ────────────────────────────────────────────────────── */

export async function fetchChallenges(): Promise<Challenge[]> {
  const snap = await getDocs(collection(db, COL.challenges));
  return snap.docs.map((d) => toChallenge(d.id, d.data()));
}

export async function addChallenge(data: Omit<Challenge, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, COL.challenges), data);
  return ref.id;
}

/* ── Stories ───────────────────────────────────────────────────────── */

export async function fetchStories(): Promise<Story[]> {
  const snap = await getDocs(collection(db, COL.stories));
  return snap.docs
    .map((d) => toStory(d.id, d.data()))
    .sort((a, b) => a.order - b.order);
}
