const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string;
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/* ── Typed validation error ─────────────────────────────────────────────── */

export type UploadErrorCode = 'INVALID_TYPE' | 'EXCEEDS_SIZE' | 'UPLOAD_FAILED';

export class UploadValidationError extends Error {
  readonly code: UploadErrorCode;

  constructor(code: UploadErrorCode, message: string) {
    super(message);
    this.name = 'UploadValidationError';
    this.code = code;
  }
}

/* ── Cloudinary response shape (only the fields we use) ────────────────── */

interface CloudinaryResponse {
  secure_url: string;
  public_id: string;
  resource_type: string;
  bytes: number;
}

/* ── Validation ─────────────────────────────────────────────────────────── */

function validateFile(file: File): void {
  if (!file.type.startsWith('image/')) {
    throw new UploadValidationError(
      'INVALID_TYPE',
      'Apenas imagens são permitidas.',
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    throw new UploadValidationError(
      'EXCEEDS_SIZE',
      'A imagem deve ter no máximo 10 MB.',
    );
  }
}

/* ── Upload ─────────────────────────────────────────────────────────────── */

/**
 * Validates and uploads a file to Cloudinary via unsigned preset.
 * Returns the secure_url — the caller is responsible for persisting it to Firestore.
 */
export async function uploadImage(file: File): Promise<string> {
  validateFile(file);

  const body = new FormData();
  body.append('file', file);
  body.append('upload_preset', UPLOAD_PRESET);
  body.append('resource_type', 'image');

  const response = await fetch(UPLOAD_URL, { method: 'POST', body });

  if (!response.ok) {
    throw new UploadValidationError(
      'UPLOAD_FAILED',
      `Falha no upload (${response.status}). Tente novamente.`,
    );
  }

  const data: CloudinaryResponse = await response.json();
  return data.secure_url;
}

/* ── Error message mapper (for UI consumers) ────────────────────────────── */

export function mapUploadError(err: unknown): string {
  if (err instanceof UploadValidationError) return err.message;
  return 'Erro inesperado no upload. Tente novamente.';
}
