import React, { useEffect } from "react";
import {
  Box,
  Stack,
  TextField,
  Typography,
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
import { Link } from "react-router-dom";
import { LoadingButton } from "@mui/lab";
import {
  forgotPasswordAsync,
  selectForgotPasswordStatus,
  selectForgotPasswordError,
  selectForgotPasswordSuccessMessage,
  clearForgotPasswordError,
  clearForgotPasswordSuccessMessage,
  resetForgotPasswordStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { Email } from "@mui/icons-material";

/* Palette identique Login */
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

export const ForgotPassword = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectForgotPasswordStatus);
  const error = useSelector(selectForgotPasswordError);
  const successMessage = useSelector(selectForgotPasswordSuccessMessage);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (error) toast.error(error.message);
    return () => dispatch(clearForgotPasswordError());
  }, [error, dispatch]);

  useEffect(() => {
    if (successMessage) toast.success(successMessage);
    return () => dispatch(clearForgotPasswordSuccessMessage());
  }, [successMessage, dispatch]);

  useEffect(() => {
    return () => dispatch(resetForgotPasswordStatus());
  }, [dispatch]);

  const handleForgotPassword = (data) => {
    dispatch(forgotPasswordAsync(data));
    reset();
  };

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
      {/* Blobs */}
      <FloatingBlob size={220} x="10%" y="15%" color={palette.accent} delay={0} />
      <FloatingBlob size={180} x="75%" y="60%" color={palette.primary} delay={2} />

      <Box sx={{ width: "100%", maxWidth: 450, zIndex: 1 }}>
        <motion.form
          onSubmit={handleSubmit(handleForgotPassword)}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Paper
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 4,
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              textAlign: "center",
            }}
          >
            <Typography variant="h4" fontWeight={700} mb={2} color={palette.primary}>
              Mot de passe oublié ?
            </Typography>
            <Typography mb={4} color={palette.textSoft}>
              Pas de panique ! Saisissez votre e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.
            </Typography>

            <Stack spacing={3}>
              <TextField
                fullWidth
                placeholder="Email professionnel"
                {...register("email", {
                  required: "Veuillez entrer un e-mail",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Adresse e-mail invalide",
                  },
                })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: palette.accent }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backdropFilter: "blur(5px)",
                    backgroundColor: "rgba(255,255,255,0.25)",
                  },
                }}
              />
              {errors.email && <FormHelperText error>{errors.email.message}</FormHelperText>}

              <LoadingButton
                loading={status === "pending"}
                type="submit"
                fullWidth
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
                Envoyer le lien
              </LoadingButton>
            </Stack>

            <Typography
              component={Link}
              to="/login"
              sx={{
                display: "block",
                mt: 4,
                color: palette.primary,
                textDecoration: "none",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              ← Retour à la connexion
            </Typography>
          </Paper>
        </motion.form>
      </Box>
    </Box>
  );
};
