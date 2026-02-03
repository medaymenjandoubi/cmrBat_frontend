import React, { useEffect } from "react";
import {
  Box,
  Stack,
  TextField,
  Typography,
  FormHelperText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LoadingButton } from "@mui/lab";
import {
  clearOtpVerificationError,
  clearResendOtpError,
  clearResendOtpSuccessMessage,
  resendOtpAsync,
  resetOtpVerificationStatus,
  resetResendOtpStatus,
  selectLoggedInUser,
  selectOtpVerificationError,
  selectOtpVerificationStatus,
  selectResendOtpError,
  selectResendOtpStatus,
  selectResendOtpSuccessMessage,
  verifyOtpAsync,
} from "../AuthSlice";

/* ✅ SAME PALETTE AS LOGIN */
const palette = {
  primary: "#0A1F44",
  accent: "#FF6600",
  background: "#F5F6F8",
  card: "#FFFFFF",
  text: "#1F2937",
  textSoft: "#4B5563",
};

export const OtpVerfication = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loggedInUser = useSelector(selectLoggedInUser);

  const resendOtpStatus = useSelector(selectResendOtpStatus);
  const resendOtpError = useSelector(selectResendOtpError);
  const resendOtpSuccessMessage = useSelector(selectResendOtpSuccessMessage);

  const otpVerificationStatus = useSelector(selectOtpVerificationStatus);
  const otpVerificationError = useSelector(selectOtpVerificationError);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (!loggedInUser) navigate("/login");
    else if (loggedInUser?.isVerified) navigate("/");
  }, [loggedInUser]);

  useEffect(() => () => dispatch(clearOtpVerificationError()), [otpVerificationError]);
  useEffect(() => () => {
    dispatch(clearResendOtpError());
    dispatch(clearResendOtpSuccessMessage());
  }, []);
  useEffect(() => () => {
    dispatch(resetOtpVerificationStatus());
    dispatch(resetResendOtpStatus());
  }, []);

  const handleSendOtp = () => dispatch(resendOtpAsync({ user: loggedInUser?._id }));
  const handleVerifyOtp = (data) => dispatch(verifyOtpAsync({ ...data, userId: loggedInUser?._id }));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
        background: palette.background,
      }}
    >
      <GlassPaper
        component={motion.div}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} sx={{ color: palette.primary, mb: 3 }}>
            Vérification OTP
          </Typography>

          {otpVerificationStatus === "fullfilled" ? (
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
              <Typography
                sx={{
                  fontSize: 96,
                  background: `linear-gradient(90deg, ${palette.primary}, ${palette.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 3,
                }}
              >
                ✔
              </Typography>
              <Typography variant="h6" fontWeight={700}>E-mail vérifié !</Typography>
              <Typography variant="body1" color={palette.text} sx={{ mt: 2 }}>
                Votre compte a été vérifié avec succès.
              </Typography>
            </motion.div>
          ) : (
            <Stack component="form" spacing={3} onSubmit={handleSubmit(handleVerifyOtp)} sx={{ mt: 2 }}>
              {resendOtpStatus === "fullfilled" ? (
                <>
                  <Typography color={palette.textSoft}>Entrez le code OTP à 4 chiffres envoyé à</Typography>
                  <Typography fontWeight={600} color={palette.textSoft}>{loggedInUser?.email}</Typography>
                  <TextField
                    {...register("otp", {
                      required: "Le code OTP est requis",
                      minLength: { value: 4, message: "Veuillez entrer un code OTP de 4 chiffres" },
                    })}
                    fullWidth
                    type="number"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backdropFilter: "blur(5px)",
                        backgroundColor: "rgba(255,255,255,0.25)",
                      },
                    }}
                  />
                  {errors.otp && <FormHelperText error>{errors.otp.message}</FormHelperText>}

                  <LoadingButton
                    loading={otpVerificationStatus === "pending"}
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: 3,
                      background: palette.accent,
                      color: "#fff",
                      "&:hover": { background: "#ff8533" },
                    }}
                  >
                    Vérifier
                  </LoadingButton>
                </>
              ) : (
                <>
                  <Typography color={palette.textSoft}>Nous allons vous envoyer un code OTP à</Typography>
                  <Typography fontWeight={600} color={palette.textSoft}>{loggedInUser?.email}</Typography>
                  <LoadingButton
                    onClick={handleSendOtp}
                    loading={resendOtpStatus === "pending"}
                    fullWidth
                    variant="contained"
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: 3,
                      background: palette.accent,
                      color: "#fff",
                      "&:hover": { background: "#ff8533" },
                    }}
                  >
                    Recevoir le code OTP
                  </LoadingButton>
                </>
              )}
            </Stack>
          )}
        </Box>
      </GlassPaper>
    </Box>
  );
};

const GlassPaper = (props) => (
  <motion.div
    {...props}
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      width: "100%",
      maxWidth: 500,
      borderRadius: "2rem",
      overflow: "hidden",
      backdropFilter: "blur(15px)",
      backgroundColor: "rgba(255,255,255,0.15)",
      boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
      zIndex: 1,
      position: "relative",
      padding: "2rem",
    }}
  >
    {props.children}
  </motion.div>
);
