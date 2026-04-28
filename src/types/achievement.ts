export type AchievementStatus = 'Concluído' | 'Limbado' | 'Jogando' | 'Lendo';
export type ChallengeStatus = Extract<AchievementStatus, 'Limbado' | 'Jogando'>;

export type AchievementType = 'game' | 'book';

export interface User {
  uid: string;
  name: 'Bryan' | 'Amanda';
  email: string;
}

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  imageUrl: string;
  playerName: 'Bryan' | 'Amanda' | 'Juntos';
  userIds: string[];
  status: AchievementStatus;
  rating: number;       // 1–5
  platinum?: boolean;   // True if the game is 100% completed
  completedAt: string | null; // "DD/MM/YYYY" for display
  createdAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  imageUrl: string;
  status: ChallengeStatus;
  progress: number;     // 0–100
  userIds: string[];
  createdAt: string;
}

export interface Story {
  id: string;
  playerName: string;
  title: string;
  description: string;
  avatarUrl: string;
  bannerUrl: string;
  order: number;
  userIds: string[];
  createdAt: string;
}
