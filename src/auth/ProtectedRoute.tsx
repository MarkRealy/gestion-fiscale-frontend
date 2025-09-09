import React, {JSX, ReactNode} from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Utilisation du hook personnalisé

interface ProtectedRouteProps {
    children: ReactNode;
    roles?: string[];
}

const ProtectedRoute = ({ children, roles = [] }: ProtectedRouteProps): JSX.Element | null => { // Type de retour explicite
    const { user, loading, hasRole } = useAuth(); // Utiliser le hook useAuth

    if (loading) {
        return <div>Loading authentication...</div>; // Retourne un JSX.Element
    }

    if (!user) {
        return <Navigate to="/login" replace />; // Retourne un JSX.Element
    }

    if (roles.length > 0) {
        const userHasRequiredRole = roles.some(role => hasRole(role));
        if (!userHasRequiredRole) {
            return <Navigate to="/unauthorized" replace />; // Retourne un JSX.Element
        }
    }

    return <>{children}</>; // Retourne les enfants enveloppés dans un fragment React
};

export default ProtectedRoute;