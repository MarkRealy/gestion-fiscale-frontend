// ==========================================================
// src/components/UserForm.tsx
// (CORRECTION: Les champs de mot de passe sont visibles UNIQUEMENT pour la création)
// ==========================================================
import React, { useState, useEffect } from 'react';
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Box, Typography, Checkbox, FormControlLabel } from '@mui/material';
import { UserCreateDTO, UserUpdateDTO, RoleResponseDTO, UserResponseDTO } from '../interfaces';
import ErrorDisplay from './ErrorDisplay';

type UserFormState = Partial<UserCreateDTO> & Partial<UserUpdateDTO>;

interface UserFormProps {
    initialData?: UserResponseDTO | null;
    onSubmit: (data: UserCreateDTO | UserUpdateDTO) => Promise<void>;
    onCancel: () => void;
    rolesList: RoleResponseDTO[];
    formTitle: string;
    isEditMode: boolean;
    isSelfEdit?: boolean;
}

const UserForm: React.FC<UserFormProps> = ({
                                               initialData,
                                               onSubmit,
                                               onCancel,
                                               rolesList,
                                               formTitle,
                                               isEditMode,
                                               isSelfEdit = false,
                                           }) => {
    const [formData, setFormData] = useState<UserFormState>({
        username: '',
        email: '',
        firstName: '',
        lastName: '',
        password: '',
        roleId: undefined,
        enabled: undefined,
        accountExpired: undefined,
        accountLocked: undefined,
        credentialsExpired: undefined,
    });
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [passwordError, setPasswordError] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                username: initialData.username || '',
                email: initialData.email || '',
                firstName: initialData.firstName || '',
                lastName: initialData.lastName || '',
                password: '',
                roleId: initialData.role?.roleId,
                enabled: initialData.enabled,
                accountExpired: initialData.accountExpired,
                accountLocked: initialData.accountLocked,
                credentialsExpired: initialData.credentialsExpired,
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if ((e.target as HTMLInputElement).type === 'checkbox') {
            const isChecked = (e.target as HTMLInputElement).checked;
            setFormData((prev) => ({
                ...prev,
                [name]: isChecked,
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }

        if (name === 'password' || name === 'confirmPassword') {
            setPasswordError(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError(null);
        setPasswordError(null);

        // La validation du mot de passe n'est pertinente que si c'est une création d'utilisateur
        if (!isEditMode) { // Seulement en mode création
            if (formData.password !== confirmPassword) {
                setPasswordError('Les mots de passe ne correspondent pas.');
                return;
            }
            if (!formData.password || formData.password.length < 8) { // S'assurer que le mot de passe est fourni et assez long
                setPasswordError('Le mot de passe doit contenir au moins 8 caractères.');
                return;
            }
        }

        try {
            let dataToSend: UserCreateDTO | UserUpdateDTO;

            if (isSelfEdit) {
                // En mode auto-édition, l'utilisateur ne peut modifier que ses infos de base.
                // Les champs de mot de passe et de détails de compte sont gérés par des formulaires/endpoints séparés.
                dataToSend = {
                    username: formData.username,
                    email: formData.email,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    // Tous les autres champs sont explicitement ignorés pour la mise à jour de son propre profil
                    password: undefined,
                    roleId: undefined,
                    enabled: undefined, accountExpired: undefined, accountLocked: undefined, credentialsExpired: undefined,
                } as UserUpdateDTO;
            } else if (isEditMode) {
                // Pour les admins modifiant d'autres utilisateurs, seuls les champs UserDetails sont modifiables.
                // Les champs d'identité (username, email, etc.) et le mot de passe sont exclus ici.
                dataToSend = {
                    enabled: formData.enabled,
                    accountExpired: formData.accountExpired,
                    accountLocked: formData.accountLocked,
                    credentialsExpired: formData.credentialsExpired,
                    password: undefined,
                    roleId: undefined,
                    username: undefined,
                    email: undefined,
                    firstName: undefined,
                    lastName: undefined,
                } as UserUpdateDTO;
            } else { // Mode création (isEditMode est false)
                dataToSend = {
                    username: formData.username || '',
                    password: formData.password || '', // Le mot de passe est obligatoire pour la création
                    email: formData.email || '',
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    roleId: formData.roleId || 0,
                } as UserCreateDTO;
            }

            await onSubmit(dataToSend);
        } catch (err: any) {
            setSubmitError(err.message);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, border: '1px solid #ccc', borderRadius: '8px', mt: 3 }}>
            <Typography variant="h5" gutterBottom>{formTitle}</Typography>
            <ErrorDisplay message={submitError} />

            <TextField
                label="Nom d'utilisateur"
                name="username"
                value={formData.username || ''}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                disabled={isEditMode && !isSelfEdit}
            />
            <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email || ''}
                onChange={handleChange}
                fullWidth
                margin="normal"
                required
                disabled={isEditMode && !isSelfEdit}
                inputProps={{ pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$" }}
                helperText="Ex: exemple@domaine.com"
            />
            <TextField
                label="Prénom"
                name="firstName"
                value={formData.firstName || ''}
                onChange={handleChange}
                fullWidth
                margin="normal"
                disabled={isEditMode && !isSelfEdit}
            />
            <TextField
                label="Nom"
                name="lastName"
                value={formData.lastName || ''}
                onChange={handleChange}
                fullWidth
                margin="normal"
                disabled={isEditMode && !isSelfEdit}
            />

            {/* Les champs de mot de passe sont affichés UNIQUEMENT si isEditMode est false (mode création) */}
            {!isEditMode && (
                <>
                    <TextField
                        label="Mot de passe"
                        type="password"
                        name="password"
                        value={formData.password || ''}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required // Obligatoire en création
                    />
                    <TextField
                        label="Confirmer mot de passe"
                        type="password"
                        name="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        fullWidth
                        margin="normal"
                        required // Obligatoire en création
                    />
                    <ErrorDisplay message={passwordError} />
                </>
            )}

            {/* Sélection du rôle (uniquement pour la création, et si l'admin a le droit de choisir le rôle) */}
            {!isEditMode && (
                <FormControl fullWidth margin="normal" required>
                    <InputLabel id="role-select-label">Rôle</InputLabel>
                    <Select
                        labelId="role-select-label"
                        id="roleId"
                        name="roleId"
                        value={formData.roleId || ''}
                        onChange={(e) => setFormData({ ...formData, roleId: e.target.value as number })}
                        label="Rôle"
                    >
                        <MenuItem value="">Sélectionnez un rôle</MenuItem>
                        {rolesList.map((role) => (
                            <MenuItem key={role.roleId} value={role.roleId}>
                                {role.roleName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}

            {/* Champs UserDetails (uniquement en mode édition et non auto-édition, pour les admins) */}
            {isEditMode && !isSelfEdit && (
                <Box sx={{ mt: 3, p: 2, border: '1px dashed #ddd', borderRadius: '4px' }}>
                    <Typography variant="subtitle1" gutterBottom>Paramètres de sécurité du compte</Typography>
                    <FormControlLabel
                        control={<Checkbox name="enabled" checked={formData.enabled || false} onChange={handleChange} />}
                        label="Compte activé"
                    />
                    <FormControlLabel
                        control={<Checkbox name="accountExpired" checked={formData.accountExpired || false} onChange={handleChange} />}
                        label="Compte expiré"
                    />
                    <FormControlLabel
                        control={<Checkbox name="accountLocked" checked={formData.accountLocked || false} onChange={handleChange} />}
                        label="Compte verrouillé"
                    />
                    <FormControlLabel
                        control={<Checkbox name="credentialsExpired" checked={formData.credentialsExpired || false} onChange={handleChange} />}
                        label="Identifiants expirés"
                    />
                </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                <Button variant="outlined" onClick={onCancel}>
                    Annuler
                </Button>
                <Button type="submit" variant="contained" color="primary">
                    {isEditMode ? 'Mettre à jour' : 'Créer'}
                </Button>
            </Box>
        </Box>
    );
};

export default UserForm;
