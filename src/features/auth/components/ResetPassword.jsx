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
import {
  clearResetPasswordError,
  clearResetPasswordSuccessMessage,
  resetPasswordAsync,
  resetResetPasswordStatus,
  selectResetPasswordError,
  selectResetPasswordStatus,
  selectResetPasswordSuccessMessage,
} from "../AuthSlice";
import { LoadingButton } from "@mui/lab";
import { useNavigate, useParams } from "react-router-dom";
import { Visibility, VisibilityOff, Lock } from "@mui/icons-material";
import { toast } from "react-toastify";

/* Palette identique au Login */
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

export const ResetPassword = () => {
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const status = useSelector(selectResetPasswordStatus);
  const error = useSelector(selectResetPasswordError);
  const successMessage = useSelector(selectResetPasswordSuccessMessage);
  const { userId, passwordResetToken } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  useEffect(() => {
    if (error) toast.error(error.message);
    return () => dispatch(clearResetPasswordError());
  }, [error, dispatch]);

  useEffect(() => {
    if (successMessage) toast.success(successMessage);
    return () => dispatch(clearResetPasswordSuccessMessage());
  }, [successMessage, dispatch]);

  useEffect(() => {
    return () => dispatch(resetResetPasswordStatus());
  }, [dispatch]);

  const handleResetPassword = (data) => {
    const cred = { ...data, userId, token: passwordResetToken };
    delete cred.confirmPassword;
    dispatch(resetPasswordAsync(cred));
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
          onSubmit={handleSubmit(handleResetPassword)}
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
              Réinitialiser le mot de passe
            </Typography>
            <Typography mb={4} color={palette.textSoft}>
              Entrez votre nouveau mot de passe
            </Typography>

            <Stack spacing={3}>
              <TextField
                placeholder="Nouveau mot de passe"
                type={showPassword ? "text" : "password"}
                fullWidth
                {...register("password", {
                  required: "Veuillez entrer un mot de passe",
                  pattern: {
                    value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
                    message: "Au moins 8 caractères, une majuscule, une minuscule et un chiffre",
                  },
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
              {errors.password && <FormHelperText error>{errors.password.message}</FormHelperText>}

              <TextField
                placeholder="Confirmer le mot de passe"
                type={showConfirm ? "text" : "password"}
                fullWidth
                {...register("confirmPassword", {
                  required: "Veuillez confirmer le mot de passe",
                  validate: (value) => value === getValues("password") || "Les mots de passe ne correspondent pas",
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
              {errors.confirmPassword && <FormHelperText error>{errors.confirmPassword.message}</FormHelperText>}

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
                Réinitialiser
              </LoadingButton>
            </Stack>
          </Paper>
        </motion.form>
      </Box>
    </Box>
  );
};
