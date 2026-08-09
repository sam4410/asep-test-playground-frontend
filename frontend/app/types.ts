export interface User {
  id: number;
  username: string;
  email: string;
  hashed_password: string;
  created_at: string; // ISO 8601 format
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}
