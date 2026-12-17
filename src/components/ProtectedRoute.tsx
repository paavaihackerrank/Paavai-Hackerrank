import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { PermissionKey } from '../config/rbacAndData';
import { useApp } from '../context/AppContext';
import { SkeletonLoader } from './SkeletonLoader';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requiredPermission?: PermissionKey;
  requiredRoleLabel?: string;
  allowPendingVerification?: boolean;
}

/**
 * Route-level RBAC protection guard.
 * Waits for Firebase Auth readiness before redirecting unauthorized visitors to `/access-denied`.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requiredPermission,
  requiredRoleLabel,
  allowPendingVerification = false,
}) => {
  const { authReady, currentUser, needsEmailVerification, can } = useApp();
  const location = useLocation();

  if (!authReady) {
    return (
      <SkeletonLoader
        variant={location.pathname.startsWith('/dashboard') ? 'dashboard' : 'route'}
        label="Verifying session..."
      />
    );
  }

  if (allowPendingVerification && needsEmailVerification) {
    return <>{children}</>;
  }

  if (requireAuth && !currentUser) {
    return (
      <Navigate
        to="/access-denied"
        replace
        state={{
          from: location.pathname,
          reason:
            'This page requires a verified HackerRank Campus Crew member account.',
          requiredRoleLabel: requiredRoleLabel || 'Logged-in Member',
        }}
      />
    );
  }

  if (requiredPermission && !can(requiredPermission)) {
    return (
      <Navigate
        to="/access-denied"
        replace
        state={{
          from: location.pathname,
          reason: 'Your current role does not have permission to access this workspace.',
          requiredRoleLabel: requiredRoleLabel || 'Authorized Staff',
        }}
      />
    );
  }

  return <>{children}</>;
};
