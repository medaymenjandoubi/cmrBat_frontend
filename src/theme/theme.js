import { createTheme } from "@mui/material/styles";

// 🌿 Modern, clean & professional theme – Single font: Space Grotesk
export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2B3A2F",
      light: "#A3B18A",
      dark: "#1C251A",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#F9F6F2",
      contrastText: "#2B3A2F",
    },
    error: { main: "#DB4444" },
    warning: { main: "#F2A365" },
    info: { main: "#6C7A89" },
    success: { main: "#6AA84F" },
    text: {
      primary: "#1F1F1F",
      secondary: "#555555",
      disabled: "#999999",
    },
    background: {
      default: "#F3F4F1",
      paper: "#FFFFFF",
    },
    divider: "rgba(0,0,0,0.08)",
  },

  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },

  typography: {
    fontFamily: "Space Grotesk, sans-serif",

    h1: {
      fontSize: "5rem",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      textTransform: "uppercase",
      color: "#2B3A2F",
      "@media (max-width:960px)": { fontSize: "4rem" },
      "@media (max-width:600px)": { fontSize: "3rem" },
    },
    h2: {
      fontSize: "3.2rem",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "#2B3A2F",
      "@media (max-width:960px)": { fontSize: "2.5rem" },
      "@media (max-width:600px)": { fontSize: "1.9rem" },
    },
    h3: {
      fontSize: "2rem",
      fontWeight: 600,
      letterSpacing: "-0.015em",
      color: "#2B3A2F",
      "@media (max-width:960px)": { fontSize: "1.7rem" },
      "@media (max-width:600px)": { fontSize: "1.4rem" },
    },
    h4: {
      fontSize: "1.6rem",
      fontWeight: 600,
      lineHeight: 1.3,
      color: "#2B3A2F",
      "@media (max-width:960px)": { fontSize: "1.3rem" },
      "@media (max-width:600px)": { fontSize: "1.1rem" },
    },
    h5: {
      fontSize: "1.3rem",
      fontWeight: 500,
      lineHeight: 1.4,
      color: "#3C4A3B",
      "@media (max-width:960px)": { fontSize: "1.1rem" },
      "@media (max-width:600px)": { fontSize: "1rem" },
    },
    h6: {
      fontSize: "1.1rem",
      fontWeight: 500,
      letterSpacing: "0.01em",
      color: "#3C4A3B",
      "@media (max-width:960px)": { fontSize: "1rem" },
      "@media (max-width:600px)": { fontSize: "0.9rem" },
    },
    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.7,
      color: "#3C4A3B",
      "@media (max-width:600px)": { fontSize: "0.95rem" },
    },
    body2: {
      fontSize: "0.95rem",
      fontWeight: 400,
      lineHeight: 1.6,
      color: "#555555",
    },
    button: {
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "#FFFFFF",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          padding: "12px 28px",
          fontWeight: 600,
          transition: "all 0.25s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            backgroundColor: "#1C251A",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#F3F4F1",
          boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: "#2B3A2F",
        },
      },
    },
  },
});

export default theme;
