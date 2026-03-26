import { UserRole, UserStatus } from "../../../../shared/enums/users.enums";

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  rol: UserRole;
  password: string;
  status: UserStatus;
  createdBy: string;
  createdAt: string;
}

export interface UpdateUserRequest {
  userId?: number;
  firstName: string;
  lastName: string;
  email: string;
  rol: UserRole;
  password?: string;
  status: UserStatus;
  modifiedBy: string;
  modifiedAt: string;
}

export interface UserResponse {
  userId?: number;
  firstName: string;
  lastName: string;
  email: string;
  rol: UserRole;
  status: UserStatus;
  createdBy: string;
  createdAt: string;
}

export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  rol: UserRole;
  status: UserStatus;
}
