import React from 'react';
import { Link } from 'react-router-dom'; // Import Link de react-router-dom
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAuth } from '../auth/AuthContext'; // Utilisation du hook useAuth

function Navigation() {
    const { user, logout, loading, hasRole } = useAuth(); // Destructuration directe

    if (loading) {
        return null;
    }

    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    <Button component={Link} to="/" color="inherit" sx={{ textTransform: 'none', fontSize: '1.2rem' }}>
                        Gestion Fiscale
                    </Button>
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {user ? (
                        <>
                            <Button component={Link} to="/profile" color="inherit">
                                Mon Profil
                            </Button>
                            {(hasRole('ADMIN') || hasRole('SUPER_ADMIN')) && (
                                <Button component={Link} to="/admin/users" color="inherit">
                                    Gestion Utilisateurs
                                </Button>
                            )}
                            {hasRole('SUPER_ADMIN') && (
                                <Button component={Link} to="/admin/roles" color="inherit">
                                    Gestion Rôles
                                </Button>
                            )}
                            <Button onClick={logout} color="inherit">
                                Déconnexion
                            </Button>
                        </>
                    ) : (
                        <Button component={Link} to="/login" color="inherit">
                            Connexion
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Navigation;