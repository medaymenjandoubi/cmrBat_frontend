import React from "react";
import {
  Box,
  Stack,
  TextField,
  Typography,
  Button,
  FormHelperText,
  InputAdornment,
  IconButton,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  loginAsync,
  selectLoginStatus,
  selectLoginError,
  clearLoginError,
  resetLoginStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { Typewriter } from "react-simple-typewriter";

/* ✅ SAME PALETTE AS REST OF SITE */
const palette = {
  primary: "#0A1F44",
  accent: "#FF6600",
  background: "#F5F6F8",
  card: "#FFFFFF",
  text: "#1F2937",
  textSoft: "#4B5563",
};

/* subtle animated background shape */
const FloatingBlob = ({ size, x, y, color, delay }) => (
  <motion.div
    animate={{ y: [0, -20, 0] }}
    transition={{ duration: 8, repeat: Infinity, delay }}
    style={{
      position: "absolute",
      width: size,
      height: size,
      borderRadius: "50%",
      background: color,
      top: y,
      left: x,
      filter: "blur(40px)",
      opacity: 0.4,
      zIndex: 0,
    }}
  />
);

export const Login = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectLoginStatus);
  const error = useSelector(selectLoginError);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => dispatch(loginAsync(data));

  /* 🔥 KEEP YOUR REAL LOGIC */
  React.useEffect(() => {
    if (error) toast.error(error.message);
    return () => dispatch(clearLoginError());
  }, [error, dispatch]);

  React.useEffect(() => {
    if (status === "fullfilled") {
      toast.success("Connexion réussie");
      reset();
      navigate("/");
      dispatch(resetLoginStatus());
    }
  }, [status, navigate, reset, dispatch]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: palette.background,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* background motion */}
      <FloatingBlob size={220} x="10%" y="15%" color={palette.accent} delay={0} />
      <FloatingBlob size={180} x="75%" y="60%" color={palette.primary} delay={2} />

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={6}
        sx={{
          maxWidth: 1100,
          width: "100%",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        {/* LEFT CONTENT */}
        {!isMobile && (
          <Box flex={1}>
            <Typography
              variant="h2"
              fontWeight={900}
              sx={{ color: palette.primary, mb: 3 }}
            >
              <Typewriter
                words={["Bienvenue 👋"]}
                loop={false}
                cursor
                typeSpeed={80}
              />
            </Typography>
            <Typography
              variant="h5"
              sx={{ color: palette.textSoft, maxWidth: 420 }}
            >
              Accédez à votre espace client et gérez vos projets en toute simplicité.
            </Typography>
          </Box>
        )}

        {/* FORM */}
        <Box flex={1} width="100%">
          <motion.form
            onSubmit={handleSubmit(handleLogin)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Paper
              sx={{
                p: { xs: 4, md: 6 },
                borderRadius: 4,
                boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                variant="h4"
                fontWeight={700}
                mb={1}
                color={palette.primary}
              >
                Connexion
              </Typography>
              <Typography mb={4} color={palette.textSoft}>
                Renseignez vos identifiants
              </Typography>

              <Stack spacing={3}>
                <TextField
                  placeholder="Email professionnel"
                  fullWidth
                  {...register("email", {
                    required: "L'email est requis",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Email invalide",
                    },
                  })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: palette.accent }} />
                      </InputAdornment>
                    ),
                  }}
                />
                {errors.email && (
                  <FormHelperText error>{errors.email.message}</FormHelperText>
                )}

                <TextField
                  placeholder="Mot de passe"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  {...register("password", {
                    required: "Le mot de passe est requis",
                  })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: palette.accent }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    ),
                  }}
                />
                {errors.password && (
                  <FormHelperText error>{errors.password.message}</FormHelperText>
                )}

                <Button
                  type="submit"
                  fullWidth
                  disabled={status === "pending"}
                  sx={{
                    py: 1.6,
                    borderRadius: 3,
                    fontWeight: 700,
                    fontSize: 16,
                    backgroundColor: palette.accent,
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "#ff7a1a",
                    },
                  }}
                >
                  {status === "pending" ? "Connexion..." : "Se connecter"}
                </Button>
              </Stack>

              <Stack spacing={1.5} mt={4} textAlign="center">
                <Typography
                  component={Link}
                  to="/forgot-password"
                  sx={{ color: palette.primary, textDecoration: "none" }}
                >
                  Mot de passe oublié ?
                </Typography>
                <Typography
                  component={Link}
                  to="/signup"
                  sx={{
                    color: palette.accent,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Créer un compte
                </Typography>
              </Stack>
            </Paper>
          </motion.form>
        </Box>
      </Stack>
    </Box>
  );
};
