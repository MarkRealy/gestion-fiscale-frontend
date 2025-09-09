import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserAsAdmin } from '../api/userService';
import { useAuth } from '../auth/AuthContext'; // Utilisation de useAuth
import ErrorDisplay from '../components/ErrorDisplay';
import UserForm from '../components/UserForm';
import { Container, Paper, Typography } from '@mui/material';
import { RoleResponseDTO, UserCreateDTO, UserUpdateDTO } from '../interfaces';

function AdminUserCreatePage() {
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const navigate = useNavigate();
    const { hasRole } = useAuth(); // Utilisation de useAuth

    const isAdmin = hasRole('ADMIN');

    // Dans une vraie application, vous feriez un appel API pour récupérer la liste des rôles
    const allAvailableRoles: RoleResponseDTO[] = [
        { roleId: 1, roleName: 'SUPER_ADMIN' },
        { roleId: 2, roleName: 'ADMIN' },
        { roleId: 3, roleName: 'CONTRIBUABLE' },
    ];

    const filteredRoles = isAdmin ? allAvailableRoles.filter(r => r.roleName === 'CONTRIBUABLE') : allAvailableRoles;

    const handleSubmit = async (formData: UserCreateDTO | UserUpdateDTO) => { // UserForm soumet UserCreateDTO | UserUpdateDTO
        setError(null);
        setSuccess(false);

        try {
            await createUserAsAdmin(formData as UserCreateDTO); // Cast pour s'assurer du type
            setSuccess(true);
            setTimeout(() => navigate('/admin/users'), 1500);
        } catch (err: any) {
            setError(err.message);
            setSuccess(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Créer un nouvel utilisateur
                </Typography>
                <ErrorDisplay message={error} />
                {success && <Typography color="success.main" sx={{ my: 2, textAlign: 'center' }}>Utilisateur créé avec succès ! Redirection...</Typography>}

                <UserForm
                    onSubmit={handleSubmit}
                    onCancel={() => navigate('/admin/users')}
                    rolesList={filteredRoles}
                    formTitle="Informations du nouvel utilisateur"
                    isEditMode={false}
                />
            </Paper>
        </Container>
    );
}

export default AdminUserCreatePage;