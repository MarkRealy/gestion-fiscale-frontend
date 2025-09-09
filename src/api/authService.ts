import axios from 'axios';
import { AuthResponse, LoginRequest, RegisterRequest } from '../interfaces';
import { RoleResponseDTO } from '../interfaces'; // Importation de RoleResponseDTO

const API_BASE_URL = 'http://localhost:8080/api';

const TOKEN_KEY = 'jwt_token';

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string): void => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = (): void => localStorage.removeItem(TOKEN_KEY);

export const getAuthenticatedUserFromToken = (): AuthResponse | null => {
    const token = getToken();
    if (!token) return null;

    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const decodedPayload = JSON.parse(atob(base64));

        const roleNameFromJwt = decodedPayload.roleName || decodedPayload.authorities?.[0]?.authority;
        // Tente de récupérer roleId, sinon utilise une valeur par défaut ou null
        const roleIdFromJwt = decodedPayload.roleId ?? 0; // Utiliser nullish coalescing operator

        return {
            token: token,
            userId: decodedPayload.userId,
            username: decodedPayload.sub,
            email: decodedPayload.email,
            role: { roleId: roleIdFromJwt, roleName: roleNameFromJwt },
        } as AuthResponse;
    } catch (e) {
        console.error("Failed to decode token:", e);
        return null;
    }
};

export const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
    try {
        const response = await axios.post<AuthResponse>(`${API_BASE_URL}/auth/authenticate`, credentials);
        setToken(response.data.token);
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Échec de l\'authentification');
    }
};

export const register = async (userData: RegisterRequest): Promise<any> => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || 'Échec de l\'inscription');
    }
};

export const logout = (): void => {
    removeToken();
};