export type Role = 'User' | 'Admin';

export type User = {
  id: number;
  email: string;
  username: string;
  defaultCurrency: string;
  createdAt: string;
  roles: Role[];
};

export type RegisterResponse = User;

export type LoginResponse = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  expiresAt: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  username: string;
  defaultCurrency: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LocationState = {
  from?: { pathname?: string };
};
