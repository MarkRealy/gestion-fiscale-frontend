import axios from 'axios';
import { getToken } from './authService';
import { UserResponseDTO, UserCreateDTO, UserUpdateDTO, ChangePasswordDTO, ErrorResponseDTO } from '../interfaces';

const API_BASE_URL = 'http://localhost:8080/api';

// Configurer Axios pour ajouter le token JWT à chaque requête
axios.interceptors.request.use(config => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Gérer les réponses d'erreur de manière centralisée
axios.interceptors.response.use(response => response, error => {
    if (error.response) {
        const errorData: ErrorResponseDTO = error.response.data;
        // Vous pouvez logguer l'erreur ou la gérer différemment ici
        console.error("API Error:", errorData);
        // Propager un objet Error avec le message du backend pour faciliter la gestion dans les composants
        throw new Error(errorData.message || 'Une erreur est survenue côté serveur.');
    }
    return Promise.reject(error);
});

// --- Endpoints pour l'utilisateur connecté (/api/users/me) ---

export const fetchMyProfile = async (): Promise<UserResponseDTO> => {
    const response = await axios.get<UserResponseDTO>(`${API_BASE_URL}/users/me`);
    return response.data;
};

export const updateMyProfile = async (userData: UserUpdateDTO): Promise<UserResponseDTO> => {
    const response = await axios.put<UserResponseDTO>(`${API_BASE_URL}/users/me`, userData);
    return response.data;
};

export const changeMyPassword = async (passwordData: ChangePasswordDTO): Promise<void> => {
    await axios.patch(`${API_BASE_URL}/users/me/change-password`, passwordData);
};

// --- Endpoints pour l'administration des utilisateurs (/api/admin/users) ---

export const fetchAllUsers = async (): Promise<UserResponseDTO[]> => {
    const response = await axios.get<UserResponseDTO[]>(`${API_BASE_URL}/admin/users`);
    return response.data;
};

export const fetchUserById = async (userId: number): Promise<UserResponseDTO> => {
    const response = await axios.get<UserResponseDTO>(`${API_BASE_URL}/admin/users/${userId}`);
    return response.data;
};

export const createUserAsAdmin = async (userData: UserCreateDTO): Promise<UserResponseDTO> => {
    const response = await axios.post<UserResponseDTO>(`${API_BASE_URL}/admin/users`, userData);
    return response.data;
};

export const updateUserAsAdmin = async (userId: number, userData: UserUpdateDTO): Promise<UserResponseDTO> => {
    const response = await axios.put<UserResponseDTO>(`${API_BASE_URL}/admin/users/${userId}`, userData);
    return response.data;
};

export const deleteUserById = async (userId: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/admin/users/${userId}`);
};

// Vous pouvez ajouter d'autres endpoints d'admin ici (par email, par username, etc.)