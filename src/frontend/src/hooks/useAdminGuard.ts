import { useInternetIdentity } from './useInternetIdentity';
import { useIsCallerAdmin } from './useQueries';

export function useAdminGuard() {
  const { identity, loginStatus, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;
  const isLoading = isInitializing || isAdminLoading || loginStatus === 'logging-in';

  return {
    isAuthenticated,
    isAdmin: isAdmin ?? false,
    isLoading,
    canAccessAdmin: isAuthenticated && isAdmin,
  };
}
