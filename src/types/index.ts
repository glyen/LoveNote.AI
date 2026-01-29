export interface Tone {
  emoji: string;
  label: string;
  description: string;
  value: string;
}

export interface GenerationRequest {
  message: string;
  tone: string;
}

export interface GenerationResponse {
  note: string;
  error?: string;
  details?: string;
}