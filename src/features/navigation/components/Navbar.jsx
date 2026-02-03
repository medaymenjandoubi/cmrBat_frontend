import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
  MenuItem,
  Slide,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  selectLoggedInUser,
  logoutAsync,
} from "../../../features/auth/AuthSlice";
import { logo } from "../../../assets";

const palette = {
  primary: "#1E40AF",
  primaryHover: "#1D4ED8",
  slate: "#475569",
  slateLight: "#CBD5E1",
  surface: "#F8FAFC",
};

export const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [menuOpen, setMenuOpen] = React.useState(false);

  const loggedInUser = useSelector(selectLoggedInUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Accueil", to: "/" },
    { name: "À propos", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Centre d'assistance", to: "/centreAssistance" },

  ];

  const handleLogout = () => {
    dispatch(logoutAsync());
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: palette.surface,
          borderBottom: `1px solid ${palette.slateLight}`,
        }}
      >
        <Toolbar
          sx={{
            minHeight: 88,
            px: { xs: 2, md: 6 },
            position: "relative",
          }}
        >
          {/* LEFT – LOGO */}
          <Box
            onClick={() => navigate("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              cursor: "pointer",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                backgroundColor: palette.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden", // important
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="Logo"
                sx={{
                  width: "70%",
                  height: "70%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 18,
                color: palette.slate,
                letterSpacing: 0.3,
              }}
            >
              CMR BAT
            </Typography>
          </Box>

          {/* CENTER – NAV LINKS */}
          {!isMobile && (
            <Box
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 4,
              }}
            >
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 16,
                    color: palette.slate,
                    "&:hover": {
                      color: palette.primary,
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {link.name}
                </Button>
              ))}
            </Box>
          )}

          {/* RIGHT – AUTH / CTA */}
          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                ml: "auto",
              }}
            >
              {loggedInUser ? (
                <Button
                  onClick={handleLogout}
                  sx={{
                    backgroundColor: palette.primary,
                    color: "#fff",
                    textTransform: "none",
                    px: 3,
                    py: 1,
                    borderRadius: 2,
                    fontWeight: 600,
                    fontSize: 15,
                    "&:hover": {
                      backgroundColor: palette.primaryHover,
                    },
                  }}
                >
                  Déconnexion
                </Button>
              ) : (
                <>
                  <Button
                    onClick={() => navigate("/login")}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: 15,
                      color: palette.slate,
                    }}
                  >
                    Connexion
                  </Button>

                  <Button
                    onClick={() => navigate("/contact")}
                    sx={{
                      backgroundColor: palette.primary,
                      color: "#fff",
                      textTransform: "none",
                      px: 3,
                      py: 1,
                      borderRadius: 2,
                      fontWeight: 600,
                      fontSize: 15,
                      "&:hover": {
                        backgroundColor: palette.primaryHover,
                      },
                    }}
                  >
                    Contact
                  </Button>
                </>
              )}
            </Box>
          )}

          {/* MOBILE MENU ICON */}
          {isMobile && (
            <IconButton onClick={() => setMenuOpen(true)}>
              <MenuIcon sx={{ color: palette.slate }} />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE MENU */}
      <Slide direction="down" in={menuOpen} mountOnEnter unmountOnExit>
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            backgroundColor: palette.surface,
            zIndex: 1300,
            p: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
              FINI PRO
            </Typography>
            <IconButton onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {navLinks.map((link) => (
            <MenuItem
              key={link.to}
              component={Link}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              sx={{ fontWeight: 600, fontSize: 16 }}
            >
              {link.name}
            </MenuItem>
          ))}

          <Divider sx={{ my: 2 }} />

          {!loggedInUser ? (
            <Button
              fullWidth
              onClick={() => {
                navigate("/login");
                setMenuOpen(false);
              }}
              sx={{
                backgroundColor: palette.primary,
                color: "#fff",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                py: 1,
                "&:hover": {
                  backgroundColor: palette.primaryHover,
                },
              }}
            >
              Connexion
            </Button>
          ) : (
            <Button
              fullWidth
              onClick={handleLogout}
              sx={{
                backgroundColor: palette.primary,
                color: "#fff",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                py: 1,
                "&:hover": {
                  backgroundColor: palette.primaryHover,
                },
              }}
            >
              Déconnexion
            </Button>
          )}
        </Box>
      </Slide>
    </>
  );
};
