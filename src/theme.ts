import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2', // Bleu Material-UI
        },
        secondary: {
            main: '#dc004e', // Rouge Material-UI
        },
    },
    typography: {
        fontFamily: 'Roboto, sans-serif',
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8, // Boutons avec coins arrondis
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12, // Coins arrondis pour les Paper (cartes)
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined', // Par défaut, les TextFields sont "outlined"
            },
        },
    },
});

export default theme;