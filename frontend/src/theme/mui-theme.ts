import { createTheme } from "@mui/material/styles";

export const googleDriveTheme = createTheme({
  palette: {
    primary: {
      main: "#1a73e8",
      light: "#4285f4",
      dark: "#1557b0",
      contrastText: "#fff",
    },
    secondary: {
      main: "#34a853",
      light: "#5bb974",
      dark: "#0d652d",
    },
    error: {
      main: "#ea4335",
    },
    warning: {
      main: "#fbbc04",
    },
    background: {
      default: "#f1f3f4",
      paper: "#ffffff",
    },
    text: {
      primary: "#202124",
      secondary: "#5f6368",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
});
