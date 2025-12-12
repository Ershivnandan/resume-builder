import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { set } from 'idb-keyval';
import type { LoginCredentials, RegisterData } from '@/types/auth';
import { authService } from '@/services';

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  currentUser: () => [...authKeys.all, 'currentUser'] as const,
};

// Get current user query
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.currentUser(),
    queryFn: async () => {
      return await authService.getCurrentUser();
    },
    retry: false,
  });
};

// Login mutation
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await authService.login(credentials);
      // Store token in IndexedDB
      if (response.token) {
        await set('token', response.token);
      }
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch current user after successful login
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
  });
};

// Register mutation
export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegisterData) => {
      const response = await authService.register(data);
      // Store token in IndexedDB
      if (response.token) {
        await set('token', response.token);
      }
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
  });
};

// Logout mutation
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return await authService.logout();
    },
    onSuccess: async () => {
      // Remove token from IndexedDB
      const { del } = await import('idb-keyval');
      await del('token');
      // Clear all queries on logout
      queryClient.clear();
    },
  });
};

// Forgot password mutation
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      return await authService.forgotPassword(email);
    },
  });
};

// Reset password mutation
export const useResetPassword = () => {
  return useMutation({
    mutationFn: async ({ token, password }: { token: string; password: string }) => {
      return await authService.resetPassword(token, password);
    },
  });
};

// Refresh token mutation
export const useRefreshToken = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await authService.refreshToken();
      // Update token in IndexedDB
      if (response.token) {
        await set('token', response.token);
      }
      return response;
    },
  });
};

