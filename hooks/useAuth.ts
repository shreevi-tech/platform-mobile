import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../stores/auth.store';
import { setOnUnauthorized } from '../services/api';

export function useProtectedRoute() {
  const { isAuthenticated, isLoading, role } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      switch (role) {
        case 'DRIVER':
          router.replace('/(driver)/home');
          break;
        case 'MANAGER':
        case 'ADMIN':
        case 'SUPER_ADMIN':
          router.replace('/(manager)/home');
          break;
        case 'ACCOUNTANT':
          router.replace('/(accountant)/home');
          break;
        default:
          router.replace('/(auth)/login');
      }
    }
  }, [isAuthenticated, isLoading, segments, role]);
}

export function useAuthInterceptor() {
  const { clearAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    setOnUnauthorized(() => {
      clearAuth();
      router.replace('/(auth)/login');
    });
  }, []);
}
