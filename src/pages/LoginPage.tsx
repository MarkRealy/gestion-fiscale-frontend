import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Import Link
import { useAuth } from '../auth/AuthContext'; // Utilisation du hook useAuth
import ErrorDisplay from '../components/ErrorDisplay';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';

function LoginPage() {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const { login } = useAuth(); // Utilisation du hook useAuth
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await login(username, password);
            navigate('/profile');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h2" gutterBottom align="center">
                    Connexion
                </Typography>
                <ErrorDisplay message={error} />
                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                    <TextField
                        label="Nom d'utilisateur ou Email"
                        type="text"
                        fullWidth
                        margin="normal"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <TextField
                        label="Mot de passe"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, mb: 2 }}>
                        Se connecter
                    </Button>
                    <Typography variant="body2" align="center">
                        Pas encore de compte ? <Button component={Link} to="/register">S'inscrire</Button>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}

export default LoginPage;