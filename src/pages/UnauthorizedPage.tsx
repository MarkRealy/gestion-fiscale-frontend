import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function UnauthorizedPage() {
    return (
        <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
            <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 3 }}>
                <Typography variant="h3" color="error" gutterBottom>
                    Accès Refusé (403)
                </Typography>
                <Typography variant="h6" color="text.secondary" paragraph>
                    Vous n'avez pas les permissions nécessaires pour accéder à cette ressource.
                </Typography>
                <Button variant="contained" component={Link} to="/" sx={{ mt: 3 }}>
                    Retour à l'accueil
                </Button>
            </Box>
        </Container>
    );
}

export default UnauthorizedPage;