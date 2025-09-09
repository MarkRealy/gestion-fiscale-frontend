import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import Navigation from './components/Navigation';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import UserProfilePage from './pages/UserProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminUserCreatePage from './pages/AdminUserCreatePage';
import AdminUserEditPage from './pages/AdminUserEditPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import RegisterPage from './pages/RegisterPage';
import theme from './theme';

function App() {
    return (
        <Router>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <AuthProvider>
                    <Navigation />
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/" element={<HomePage />} />
                        <Route path="/unauthorized" element={<UnauthorizedPage />} />

                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <UserProfilePage />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/users"
                            element={
                                <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
                                    {/* Ajouter une clé pour forcer le remount et donc le re-fetch lorsque l'on revient à cette route */}
                                    <AdminDashboardPage key="admin-users-dashboard" />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/users/create"
                            element={
                                <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
                                    <AdminUserCreatePage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/users/edit/:id"
                            element={
                                <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
                                    <AdminUserEditPage />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="*" element={<UnauthorizedPage />} />
                    </Routes>
                </AuthProvider>
            </ThemeProvider>
        </Router>
    );
}

export default App;
