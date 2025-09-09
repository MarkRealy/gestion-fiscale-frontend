import React from 'react';
import { Typography, Box, Container, Paper } from '@mui/material';
import { useAuth } from '../auth/AuthContext'; // Utilisation du hook useAuth

function HomePage() {
    const { user, loading } = useAuth(); // Destructuration directe

    if (loading) {
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Typography variant="h6" align="center">Chargement...</Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h4" component="h1" gutterBottom>
                    Bienvenue sur l'Application de Gestion Fiscale !
                </Typography>
                {user ? (
                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body1">
                            Vous êtes connecté en tant que: <strong>{user.username}</strong>
                        </Typography>
                        <Typography variant="body1">
                            Votre rôle: <strong>{user.role?.roleName || 'N/A'}</strong>
                        </Typography>
                    </Box>
                ) : (
                    <Typography variant="body1" sx={{ mt: 3 }}>
                        Veuillez vous connecter ou vous inscrire pour accéder aux fonctionnalités.
                    </Typography>
                )}
            </Paper>
        </Container>
    );
}

export default HomePage;