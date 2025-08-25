export type User = {
  id: number;
  name: string;
  email: string;
  role: number;
  position: string;
  password: string;
  isActive: boolean;
  isPublic: boolean;
};
export type ResponseUser = {
  id: number;
  name: string;
  email: string;
  role: number;
  position: string;
  is_active: boolean;
  is_public: boolean;
};

export type UserFormData = Omit<User, "id">;

export type ApiResponse = {
  success: boolean;
  error?: string;
};
