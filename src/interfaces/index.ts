export interface RoleResponseDTO {
    roleId: number;
    roleName: string;
}

export interface UserResponseDTO {
    userId: number;
    username: string;
    firstName?: string; // Optionnel car peut être null
    lastName?: string;  // Optionnel car peut être null
    email: string;
    role: RoleResponseDTO; // Le rôle est un objet, pas une chaîne ou un tableau
    enabled: boolean;
    accountExpired: boolean;
    accountLocked: boolean;
    credentialsExpired: boolean;
    dateCreation: string; // LocalDateTime est renvoyé comme string ISO 8601
    dateModification: string; // LocalDateTime est renvoyé comme string ISO 8601
}

export interface LoginRequest {
    username?: string; // Peut être username ou email, selon votre backend
    email?: string;
    password?: string;
}

export interface AuthResponse {
    token: string;
    userId: number;
    username: string;
    email: string;
    role: RoleResponseDTO;
}

export interface RegisterRequest {
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    password: string;
    // roleName est 'CONTRIBUABLE' pour l'enregistrement public
    roleName: string;
}

export interface UserCreateDTO {
    username: string;
    password: string;
    roleId: number;
    firstName?: string;
    lastName?: string;
    email: string;
}

export interface UserUpdateDTO {
    username?: string;
    password?: string;
    roleId?: number;
    firstName?: string;
    lastName?: string;
    email?: string;
    enabled?: boolean; // Booleans sont optionnels pour la mise à jour partielle
    accountExpired?: boolean;
    accountLocked?: boolean;
    credentialsExpired?: boolean;
}

export interface ChangePasswordDTO {
    oldPassword: string;
    newPassword: string;
    confirmNewPassword: string;
}

export interface ErrorResponseDTO {
    status: number;
    error: string;
    message: string;
    path: string;
    validationErrors?: { [key: string]: string }; // Pour les erreurs de validation
}