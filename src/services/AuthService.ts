import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  type UserCredential,
} from 'firebase/auth';
import { auth } from '../config/FirebaseConfig';

/* The two pre-created accounts — used only for password-reset targeting */
export const KNOWN_EMAILS = {
  bryan: 'bryannlima@icloud.com',
  amanda: 'amandakaia@hotmail.com',
} as const;

export type KnownUser = keyof typeof KNOWN_EMAILS;

export async function loginWithEmail(
  email: string,
  password: string,
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function sendPasswordReset(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

export async function logout(): Promise<void> {
  return signOut(auth);
}

export function mapAuthError(code: string): string {
  const messages: Record<string, string> = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/user-not-found': 'Usuário não encontrado.',
    'auth/wrong-password': 'Senha incorreta.',
    'auth/too-many-requests': 'Muitas tentativas. Tente mais tarde.',
    'auth/user-disabled': 'Esta conta foi desativada.',
    'auth/invalid-credential': 'Credenciais inválidas.',
    'auth/network-request-failed': 'Sem conexão. Verifique a internet.',
  };
  return messages[code] ?? 'Erro ao entrar. Tente novamente.';
}
