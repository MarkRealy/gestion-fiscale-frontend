import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
    Container, Paper, Typography, Button, Box,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Add as AddIcon } from '@mui/icons-material';
import { fetchAllUsers, deleteUserById } from '../api/userService';
import { useAuth } from '../auth/AuthContext';
import ErrorDisplay from '../components/ErrorDisplay';
import { UserResponseDTO } from '../interfaces';

function AdminDashboardPage() {
    const [users, setUsers] = useState<UserResponseDTO[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { user: authenticatedUser, hasRole } = useAuth();

    const loadUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchAllUsers();
            setUsers(data);
            console.log("Fetched users data for Admin Dashboard:", data); // Log the fetched data
        } catch (err: any) {
            console.error("Error fetching all users:", err);
            setError(err.message || "Impossible de charger la liste des utilisateurs.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    const handleDelete = async (userId: number) => {
        if (!authenticatedUser || !authenticatedUser.isAuthenticated) {
            setError("Vous devez être connecté pour effectuer cette action.");
            return;
        }
        if (authenticatedUser.userId === userId) {
            setError("Vous ne pouvez pas supprimer votre propre compte.");
            return;
        }
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
            setError(null);
            try {
                await deleteUserById(userId);
                await loadUsers(); // Recharger la liste après suppression
            } catch (err: any) {
                setError(err.message || "Échec de la suppression de l'utilisateur.");
            }
        }
    };

    const isSuperAdmin = hasRole('SUPER_ADMIN');
    const isAdmin = hasRole('ADMIN');

    if (loading) return <Container maxWidth="lg" sx={{ mt: 4 }}><Typography>Chargement des utilisateurs...</Typography></Container>;
    if (error) return <ErrorDisplay message={error} />;

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Gestion des Utilisateurs
                </Typography>

                {(isSuperAdmin || isAdmin) && (
                    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
                        <Button
                            variant="contained"
                            color="primary"
                            component={Link}
                            to="/admin/users/create"
                            startIcon={<AddIcon />}
                        >
                            Créer un nouvel utilisateur
                        </Button>
                    </Box>
                )}

                <TableContainer component={Paper} elevation={1}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Nom d'utilisateur</TableCell>
                                <TableCell>Prénom</TableCell>
                                <TableCell>Nom</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Rôle</TableCell>
                                <TableCell>Statut du compte</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} align="center">Aucun utilisateur trouvé.</TableCell>
                                </TableRow>
                            ) : (
                                users.map((u) => {
                                    console.log(`User ID: ${u.userId}, Enabled: ${u.enabled}, Locked: ${u.accountLocked}, Expired: ${u.accountExpired}, Credentials Expired: ${u.credentialsExpired}`); // Detailed log for each user
                                    return (
                                        <TableRow key={u.userId}>
                                            <TableCell>{u.userId}</TableCell>
                                            <TableCell>{u.username}</TableCell>
                                            <TableCell>{u.firstName}</TableCell>
                                            <TableCell>{u.lastName}</TableCell>
                                            <TableCell>{u.email}</TableCell>
                                            <TableCell>{u.role?.roleName || 'N/A'}</TableCell>
                                            <TableCell>
                                                {u.enabled ? 'Activé' : 'Désactivé'}
                                                {u.accountLocked ? ' (Verrouillé)' : ''}
                                                {u.accountExpired ? ' (Expiré)' : ''}
                                                {u.credentialsExpired ? ' (C. Expirés)' : ''}
                                            </TableCell>
                                            <TableCell align="right">
                                                {(isSuperAdmin || (isAdmin && u.role?.roleName === 'CONTRIBUABLE')) && (
                                                    <>
                                                        <Button
                                                            component={Link}
                                                            to={`/admin/users/edit/${u.userId}`}
                                                            variant="outlined"
                                                            size="small"
                                                            startIcon={<EditIcon />}
                                                            sx={{ mr: 1 }}
                                                        >
                                                            Modifier
                                                        </Button>
                                                    </>
                                                )}
                                                {(isSuperAdmin || (isAdmin && u.role?.roleName === 'CONTRIBUABLE')) && (
                                                    <Button
                                                        variant="outlined"
                                                        color="error"
                                                        size="small"
                                                        startIcon={<DeleteIcon />}
                                                        onClick={() => handleDelete(u.userId)}
                                                        disabled={authenticatedUser?.userId === u.userId}
                                                    >
                                                        Supprimer
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
}

export default AdminDashboardPage;
