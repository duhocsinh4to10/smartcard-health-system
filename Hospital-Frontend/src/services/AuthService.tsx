import { apiBase } from './api';
import axios from 'axios';
import { USER_ROLES } from '../components/Auth/LoginContainer';

interface AuthResponse {
  token: string;
  staffDetails: { id: string; name: string; email: string; role: string };
}

class AuthService {
  // Register a new user
  static async register(username: string, email: string, password: string): Promise<any> {
    const response = await axios.post<any>(apiBase + '/api/v1/auth/register', {
      username,
      email,
      password,
      role: USER_ROLES.PATIENT
    });

    return response.data;
  }

  // Login the user and store the token and role
  static async login(email: string, password: string): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(apiBase + '/api/v1/auth/login', {
      email,
      password,
    });

    return response.data;
  }

  // Check if the user is authenticated by verifying the existence of a token
  static isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  // Check the user's role
  static getRole(): string | null {
    return localStorage.getItem('role');
  }

}

export default AuthService;
