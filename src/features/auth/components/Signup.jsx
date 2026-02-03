import React, { useEffect } from "react";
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
import { Link, useNavigate } from "react-router-dom";
import {
  selectLoggedInUser,
  signupAsync,
  selectSignupStatus,
  selectSignupError,
  clearSignupError,
  resetSignupStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { Typewriter } from "react-simple-typewriter";

/* ✅ Palette identique au login */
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

export const Signup = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectSignupStatus);
  const error = useSelector(selectSignupError);
  const loggedInUser = useSelector(selectLoggedInUser);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm();

  const handleSignup = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(signupAsync(cred));
  };

  useEffect(() => {
    if (loggedInUser && !loggedInUser?.isVerified) navigate("/verify-otp");
    else if (loggedInUser) navigate("/");
  }, [loggedInUser, navigate]);

  useEffect(() => {
    if (error) toast.error(error.message);
    return () => dispatch(clearSignupError());
  }, [error, dispatch]);

  useEffect(() => {
    if (status === "fulfilled") {
      toast.success("Bienvenue ! Vérifiez votre e-mail !");
      reset();
      dispatch(resetSignupStatus());
    }
  }, [status, reset, dispatch]);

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
        {/* LEFT SIDE IMAGE + TEXT */}
        {!isMobile && (
          <Box flex={1} display="flex" flexDirection="column" alignItems="center">

            <Typography
              variant="h2"
              fontWeight={900}
              mt={4}
              sx={{ color: palette.primary }}
            >
              <Typewriter words={["Bienvenue 👋"]} loop={false} cursor typeSpeed={80} />
            </Typography>
            <Typography
              variant="h5"
              sx={{ color: palette.textSoft, maxWidth: 420, textAlign: "center" }}
            >
              Créez un compte et accédez à nos services FINI PRO.
            </Typography>
          </Box>
        )}

        {/* FORM */}
        <Box flex={1} width="100%">
          <motion.form
            onSubmit={handleSubmit(handleSignup)}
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
              <Typography variant="h4" fontWeight={700} mb={1} color={palette.primary}>
                Inscription
              </Typography>
              <Typography mb={4} color={palette.textSoft}>
                Renseignez vos informations
              </Typography>

              <Stack spacing={3}>
                <TextField
                  placeholder="Nom d'utilisateur"
                  fullWidth
                  {...register("name", { required: "Nom d'utilisateur requis" })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: palette.accent }} />
                      </InputAdornment>
                    ),
                  }}
                />
                {errors.name && <FormHelperText error>{errors.name.message}</FormHelperText>}

                <TextField
                  placeholder="Email professionnel"
                  fullWidth
                  {...register("email", {
                    required: "Email requis",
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
                {errors.email && <FormHelperText error>{errors.email.message}</FormHelperText>}

                <TextField
                  placeholder="Mot de passe"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  {...register("password", { required: "Mot de passe requis" })}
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
                {errors.password && <FormHelperText error>{errors.password.message}</FormHelperText>}

                <TextField
                  placeholder="Confirmer le mot de passe"
                  type={showConfirm ? "text" : "password"}
                  fullWidth
                  {...register("confirmPassword", {
                    required: "Confirmation requise",
                    validate: (value) =>
                      value === getValues("password") || "Les mots de passe ne correspondent pas",
                  })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: palette.accent }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <IconButton onClick={() => setShowConfirm(!showConfirm)}>
                        {showConfirm ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    ),
                  }}
                />
                {errors.confirmPassword && (
                  <FormHelperText error>{errors.confirmPassword.message}</FormHelperText>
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
                    "&:hover": { backgroundColor: "#ff7a1a" },
                  }}
                >
                  {status === "pending" ? "Inscription..." : "S’inscrire"}
                </Button>
              </Stack>

              <Stack spacing={1.5} mt={4} textAlign="center">
                <Typography
                  component={Link}
                  to="/login"
                  sx={{ color: palette.primary, textDecoration: "none" }}
                >
                  Déjà membre ? Connectez-vous
                </Typography>
              </Stack>
            </Paper>
          </motion.form>
        </Box>
      </Stack>
    </Box>
  );
};
