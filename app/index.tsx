import { Redirect } from 'expo-router';
import { useAuthStore } from '../stores/auth.store';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export default function Index() {
  const { isAuthenticated, isLoading, role } = useAuthStore();

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  switch (role) {
    case 'DRIVER':
      return <Redirect href="/(driver)/home" />;
    case 'MANAGER':
    case 'ADMIN':
      return <Redirect href="/(manager)/home" />;
    case 'ACCOUNTANT':
      return <Redirect href="/(accountant)/home" />;
    default:
      return <Redirect href="/(auth)/login" />;
  }
}
