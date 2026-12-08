export interface LoginResponse {
    token: string;
    expiresIn: number;
    username: string;
}

export interface AuthState {
    isAuthenticated: boolean;
    username: string;
}