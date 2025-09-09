import React from 'react';
import { Alert } from '@mui/material';

interface ErrorDisplayProps {
    message: string | null;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
    if (!message) return null;
    return (
        <Alert severity="error" sx={{ my: 2 }}>
            {message}
        </Alert>
    );
};

export default ErrorDisplay;