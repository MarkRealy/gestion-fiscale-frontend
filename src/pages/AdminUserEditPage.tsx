import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchUserById, updateUserAsAdmin } from '../api/userService';
import { useAuth } from '../auth/AuthContext';
import ErrorDisplay from '../components/ErrorDisplay';
import UserForm from '../components/UserForm';
import { Container, Paper, Typography } from '@mui/material';
import { UserResponseDTO, UserUpdateDTO, UserCreateDTO } from '../interfaces';

function AdminUserEditPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user: authenticatedUser, hasRole } = useAuth();

    const [targetUser, setTargetUser] = useState<UserResponseDTO | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);

    const isSuperAdmin = hasRole('SUPER_ADMIN');
    const isAdmin = hasRole('ADMIN');

    useEffect(() => {
        const loadUser = async () => {
            setLoading(true);
            setError(null);
            try {
                if (id) {
                    const data = await fetchUserById(parseInt(id));
                    setTargetUser(data);
                } else {
                    setError("ID utilisateur manquant dans l'URL.");
                }
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadUser();
    }, [id]);

    const handleSubmit = async (formData: UserCreateDTO | UserUpdateDTO) => {
        setError(null);
        setSuccess(false);

        if (!authenticatedUser || !authenticatedUser.isAuthenticated) {
            setError("Vous devez être connecté pour effectuer cette action.");
            return;
        }
        if (authenticatedUser.userId === parseInt(id!)) {
            setError("Vous ne pouvez pas modifier vos propres informations via l'interface administrateur. Utilisez 'Mon Profil'.");
            return;
        }

        try {
            const updateData: UserUpdateDTO = {
                password: undefined,
                roleId: undefined,
                username: undefined,
                email: undefined,
                firstName: undefined,
                lastName: undefined,
            };
            await updateUserAsAdmin(parseInt(id!), updateData);
            setSuccess(true);
            // CORRECTION: Recharger la liste des utilisateurs après une modification réussie
            setTimeout(() => navigate('/admin/users'), 1500); // Redirige et déclenche le rechargement
        } catch (err: any) {
            setError(err.message);
            setSuccess(false);
        }
    };

    if (loading) return <Container maxWidth="md" sx={{ mt: 4 }}><Typography>Chargement des détails de l'utilisateur...</Typography></Container>;
    if (error && !targetUser) return <ErrorDisplay message={error} />;

    if (!targetUser) return <Container maxWidth="md" sx={{ mt: 4 }}><Typography>Utilisateur non trouvé ou accès non autorisé.</Typography></Container>;

    const canEditTarget = isSuperAdmin || (isAdmin && targetUser.role?.roleName === 'CONTRIBUABLE');

    if (!canEditTarget) {
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <ErrorDisplay message={`Vous n'êtes pas autorisé à modifier l'utilisateur ${targetUser.username} (${targetUser.role?.roleName}).`} />
            </Container>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Modifier l'utilisateur : {targetUser.username} ({targetUser.role?.roleName})
                </Typography>
                <ErrorDisplay message={error} />
                {success && <Typography color="success.main" sx={{ my: 2, textAlign: 'center' }}>Utilisateur mis à jour avec succès ! Redirection...</Typography>}

                {targetUser && (
                    <UserForm
                        initialData={targetUser}
                        onSubmit={handleSubmit}
                        onCancel={() => navigate('/admin/users')}
                        rolesList={[]}
                        formTitle="Mettre à jour les paramètres de sécurité"
                        isEditMode={true}
                        isSelfEdit={false}
                    />
                )}
            </Paper>
        </Container>
    );
}

export default AdminUserEditPage;