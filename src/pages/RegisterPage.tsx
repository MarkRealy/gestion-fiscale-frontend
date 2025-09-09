import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/authService';
import ErrorDisplay from '../components/ErrorDisplay';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';
import { RegisterRequest } from '../interfaces';

function RegisterPage() {
    const [formData, setFormData] = useState<RegisterRequest>({
        username: '',
        email: '',
        password: '',
        firstname: '',
        lastname: '',
        roleName: 'CONTRIBUABLE' // Rôle par défaut pour l'inscription publique
    });
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if (formData.password !== confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }
        if (formData.password.length < 8) {
            setError("Le mot de passe doit contenir au moins 8 caractères.");
            return;
        }
        // Validation d'email côté frontend (en plus de celle du backend)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailRegex.test(formData.email)) {
            setError("Le format de l'email est invalide. Ex: exemple@domaine.com");
            return;
        }

        try {
            await register(formData);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000); // Rediriger vers la page de connexion après 2 secondes
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h2" gutterBottom align="center">
                    Inscription
                </Typography>
                <ErrorDisplay message={error} />
                {success && <Typography color="success.main" sx={{ my: 2, textAlign: 'center' }}>Inscription réussie ! Redirection vers la page de connexion...</Typography>}

                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                    <TextField
                        label="Nom d'utilisateur"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        helperText="Ex: exemple@domaine.com"
                    />
                    <TextField
                        label="Mot de passe"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        helperText="Minimum 8 caractères"
                    />
                    <TextField
                        label="Confirmer mot de passe"
                        name="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <TextField
                        label="Prénom"
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Nom de famille"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                    {/* Le rôle est fixe à CONTRIBUABLE pour l'inscription publique */}
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Votre rôle sera: <strong>CONTRIBUABLE</strong>
                    </Typography>

                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, mb: 2 }}>
                        S'inscrire
                    </Button>
                    <Typography variant="body2" align="center">
                        Déjà un compte ? <Button component={Link} to="/login">Se connecter</Button>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}

export default RegisterPage;