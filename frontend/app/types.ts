export interface User {
  id: number;
  clerk_user_id: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface Invoice {
  id: number;
  user_id: number;
  client_name: string;
  amount: number;
  status: 'paid' | 'unpaid';
}