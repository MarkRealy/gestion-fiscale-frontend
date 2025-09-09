import React, { createContext, useState, useEffect, useCallback, ReactNode, useContext } from 'react';
import { login as authLogin, logout as authLogout, getAuthenticatedUserFromToken } from '../api/authService';
import { fetchMyProfile } from '../api/userService';
import { UserResponseDTO } from '../interfaces';

interface AuthenticatedUser extends UserResponseDTO {
    isAuthenticated: boolean;
}

interface AuthContextType {
    user: AuthenticatedUser | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
    loading: boolean;
    hasRole: (roleName: string) => boolean;
    updateUserContext: (newUserData: UserResponseDTO) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<AuthenticatedUser | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const loadUser = useCallback(async () => {
        setLoading(true);
        const tokenUser = getAuthenticatedUserFromToken();

        if (tokenUser) {
            try {
                const fullUser = await fetchMyProfile();
                setUser({
                    ...fullUser,
                    isAuthenticated: true,
                });
            } catch (error) {
                console.warn("Failed to fetch full user profile, token might be invalid or expired. Logging out.", error);
                authLogout();
                setUser(null);
            }
        } else {
            setUser(null);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    const login = async (username: string, password: string) => {
        await authLogin({ username, password });
        await loadUser();
    };

    const logout = () => {
        authLogout();
        setUser(null);
    };

    const updateUserContext = (newUserData: UserResponseDTO) => {
        setUser(prev => {
            if (!prev) {
                // If no previous user, create a new AuthenticatedUser object
                return { ...newUserData, isAuthenticated: true };
            }
            // Otherwise, update existing user data, preserving isAuthenticated state
            return { ...prev, ...newUserData };
        });
    };

    const hasRole = useCallback((roleName: string): boolean => {
        return user?.role?.roleName.toUpperCase() === roleName.toUpperCase();
    }, [user]);

    const contextValue: AuthContextType = { user, login, logout, loading, hasRole, updateUserContext };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};