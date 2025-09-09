import React, { useState, useEffect, useCallback } from 'react';
import { Container, Paper, Typography, Box } from '@mui/material';
import { fetchMyProfile, updateMyProfile } from '../api/userService';
import { useAuth } from '../auth/AuthContext';
import ChangePasswordForm from '../components/ChangePasswordForm';
import ErrorDisplay from '../components/ErrorDisplay';
import { UserResponseDTO, UserUpdateDTO, UserCreateDTO } from '../interfaces';
import UserForm from '../components/UserForm';

function UserProfilePage() {
    const { user: authenticatedUser, updateUserContext, loading: authLoading } = useAuth();
    const [profileData, setProfileData] = useState<UserResponseDTO | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);

    // Use useCallback to stabilize loadProfile and prevent infinite loops
    const loadProfile = useCallback(async () => {
        // Only attempt to load profile if user is authenticated
        if (!authenticatedUser?.isAuthenticated || !authenticatedUser?.userId) {
            setLoading(false);
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const data = await fetchMyProfile();
            setProfileData(data);
        } catch (err: any) {
            console.error("Error loading user profile:", err);
            setError(err.message || "Impossible de charger les informations du profil.");
        } finally {
            setLoading(false);
        }
    }, [authenticatedUser?.isAuthenticated, authenticatedUser?.userId]); // Strict dependencies

    useEffect(() => {
        loadProfile();
    }, [loadProfile]); // loadProfile is now a stable dependency

    const handleProfileSubmit = async (formData: UserCreateDTO | UserUpdateDTO) => {
        setError(null);
        setSuccess(false);
        try {
            const updatedUser = await updateMyProfile(formData as UserUpdateDTO);
            setSuccess(true);
            setProfileData(updatedUser);
            updateUserContext(updatedUser); // Only update context on explicit form submission
        } catch (err: any) {
            setError(err.message);
            setSuccess(false);
        }
    };

    const handleCancel = () => {
        if (profileData) {
            setProfileData({ ...profileData });
        }
    };

    if (authLoading || loading) return <Container maxWidth="md" sx={{ mt: 4 }}><Typography>Chargement du profil...</Typography></Container>;
    if (!authenticatedUser || !authenticatedUser.isAuthenticated) return <Container maxWidth="md" sx={{ mt: 4 }}><Typography>Vous devez être connecté pour voir cette page.</Typography></Container>;

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Mon Profil
                </Typography>
                <ErrorDisplay message={error} />
                {success && <Typography color="success.main" sx={{ my: 2, textAlign: 'center' }}>Profil mis à jour avec succès !</Typography>}

                {profileData && (
                    <UserForm
                        initialData={profileData}
                        onSubmit={handleProfileSubmit}
                        onCancel={handleCancel}
                        rolesList={[]}
                        formTitle="Mettre à jour mes informations"
                        isEditMode={true}
                        isSelfEdit={true}
                    />
                )}

                <Box sx={{ mt: 4 }}>
                    <ChangePasswordForm />
                </Box>
            </Paper>
        </Container>
    );
}

export default UserProfilePage;