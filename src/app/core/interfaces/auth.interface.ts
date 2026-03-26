export interface LoginResponse{
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  rol: number;
  token: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}
