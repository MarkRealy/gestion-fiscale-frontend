import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { changeMyPassword } from '../api/userService';
import ErrorDisplay from './ErrorDisplay';

const ChangePasswordForm: React.FC = () => {
    const [oldPassword, setOldPassword] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirmNewPassword, setConfirmNewPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if (newPassword !== confirmNewPassword) {
            setError("Le nouveau mot de passe et sa confirmation ne correspondent pas.");
            return;
        }
        if (newPassword.length < 8) {
            setError("Le nouveau mot de passe doit contenir au moins 8 caractères.");
            return;
        }

        try {
            await changeMyPassword({ oldPassword, newPassword, confirmNewPassword });
            setSuccess(true);
            setOldPassword('');
            setNewPassword('');
            setConfirmNewPassword('');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3, p: 3, border: '1px solid #ccc', borderRadius: '8px' }}>
            <Typography variant="h5" gutterBottom>Changer le mot de passe</Typography>
            <ErrorDisplay message={error} />
            {success && <Typography color="success.main" sx={{ my: 2 }}>Mot de passe changé avec succès !</Typography>}

            <TextField
                label="Ancien mot de passe"
                type="password"
                fullWidth
                margin="normal"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
            />
            <TextField
                label="Nouveau mot de passe"
                type="password"
                fullWidth
                margin="normal"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
            />
            <TextField
                label="Confirmer nouveau mot de passe"
                type="password"
                fullWidth
                margin="normal"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
            />
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                Changer le mot de passe
            </Button>
        </Box>
    );
};

export default ChangePasswordForm;