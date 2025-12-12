import {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  User,
  ServiceError,
} from '@types'
import { APIService } from '@utils'

export default class AuthService extends APIService {
  constructor() {
    super()
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const res = await this.post('/auth/login', credentials)
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const res = await this.post('/auth/register', data)
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async logout(): Promise<{ message: string }> {
    try {
      const res = await this.post('/auth/logout', {})
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      const res = await this.get('/auth/me')
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async refreshToken(): Promise<{ token: string }> {
    try {
      const res = await this.post('/auth/refresh', {})
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    try {
      const res = await this.post('/auth/forgot-password', { email })
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }

  async resetPassword(
    token: string,
    password: string
  ): Promise<{ message: string }> {
    try {
      const res = await this.post('/auth/reset-password', { token, password })
      return res.data
    } catch (error) {
      throw new ServiceError(error)
    }
  }
}
