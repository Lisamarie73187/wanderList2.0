export interface UserSession {
  userId: string;
  email: string;
  isGuest: boolean;
}

export interface Credentials {
  email: string;
  password: string;
}
