export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  birth_date?: string;
  observation?: string;
  creator_name?: string;
  created_at?: string;
}

export interface UserFormData {
  name: string;
  email: string;
  password: string;
  birth_date: string;
  role: "admin" | "user";
  observation: string;
}
