export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
};

export type UserRow = {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: Date;
};

export type ExpenseRow = {
  id: number;
  user_id: number;
  title: string;
  amount: string;
  location: string | null;
  expense_date: Date;
  created_at: Date;
};
