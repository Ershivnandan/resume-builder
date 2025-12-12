// Export all services from a central location
import AuthService from './auth.service';

export const authService = new AuthService();

// Re-export auth types from types folder
export type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  User,
} from '@/types/auth';

// Add more service exports here as you create them
// import ResumeService from './resume.service';
// export const resumeService = new ResumeService();
// import UserService from './user.service';
// export const userService = new UserService();

