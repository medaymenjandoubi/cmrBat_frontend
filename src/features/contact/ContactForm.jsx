// ContactForm.jsx
import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  FormControlLabel,
  Checkbox,
  Stack,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { axiosi } from "../../config/axios";

const palette = {
  primary: "#0A1F44",
  primarySoft: "#E8EDF6",
  accent: "#FF6600",
  background: "#F5F6F8",
  section: "#FFFFFF",
  text: "#1F2937",
  textSoft: "#4B5563",
  border: "#E5E7EB",
};

// Floating circle component
const FloatingCircle = ({ size = 50, x, y, color = palette.accent + "33", delay = 0 }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: [0, 1.2, 1], opacity: [0, 0.3, 0.6] }}
    transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", delay }}
    style={{
      position: "absolute",
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: color,
      top: y,
      left: x,
      zIndex: 0,
    }}
  />
);

export const ContactForm = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const defaultValues = {
    typeProjet: "",
    surface: "",
    timing: "",
    nom: "",
    phone: "",
    email: "",
    adresse: "",
    description: "",
    rdvVisite: false,
    rdvTel: false,
    rdvVisio: false,
    rdvPhotos: false,
  };

  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({ defaultValues });

  const onSubmit = async (data) => {
    try {
      const response = await axiosi.post("devis/sendDevis", data);
      if (response.status === 201) {
        toast.success("Votre message a bien été envoyé !");
        reset(defaultValues);
      }
    } catch (error) {
      console.error(error);
      toast.error("Échec de l'envoi. Merci de réessayer plus tard.");
    }
  };

  return (
    <Box sx={{ background: palette.background, position: "relative", overflow: "hidden" }}>
      {/* HERO + CTA Block */}
      <Box
        sx={{
          minHeight: "55vh",
          py: { xs: 12, md: 16 },
          px: { xs: 3, md: 0 },
          textAlign: "center",
          background: `linear-gradient(145deg, ${palette.primarySoft} 0%, #fff 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <FloatingCircle size={160} x="5%" y="25%" delay={0} />
        <FloatingCircle size={100} x="75%" y="15%" delay={2} />
        <FloatingCircle size={70} x="50%" y="60%" delay={4} />

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Typography
            variant={isMobile ? "h3" : "h2"}
            fontWeight={900}
            sx={{ color: palette.primary, mb: 3, lineHeight: 1.2 }}
          >
            Transformez vos idées en chantier
          </Typography>
          <Typography
            variant={isMobile ? "h5" : "h4"}
            sx={{ color: palette.primary, mb: 2, lineHeight: 1.6 }}
          >
            Nous concrétisons vos projets avec expertise et passion. Chaque mur, chaque détail compte.
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: palette.accent, fontStyle: "italic", fontSize: "1.1rem" }}
          >
            Parlons ensemble de votre chantier et posons la première pierre dès aujourd'hui.
          </Typography>
        </motion.div>
      </Box>

      {/* INFO CARDS + FORM */}
      <Grid container spacing={6} maxWidth="lg" sx={{ mx: "auto", mt: -10, mb: 12, position: "relative", zIndex: 2 }}>
        {/* Info Cards */}
        <Grid item xs={12} md={5}>
          <Stack spacing={4}>
            {[
              {
                title: "Notre antenne",
                content: [
                  "CMR BAT SASU",
                  "4 square de la Pierre Fite, 78120 Rambouillet",
                  "(Siège installé au domicile du représentant légal)",
                ],
              },
              {
                title: "Voix directe",
                content: ["Téléphone :", "Lundi - Vendredi, 8h-18h", "Rappel sous 2h max"],
              },
              { title: "Courrier électronique", content: [`Email : ${process.env.REACT_APP_BASE_MAIL}` , "Réponse garantie sous 24h"] },
              {
                title: "Horaires de visite",
                content: [
                  "Lundi - Jeudi : 8h-12h / 14h-18h",
                  "Vendredi : 8h-12h / 14h-17h",
                  "Samedi : sur rendez-vous",
                  "Dimanche : fermé",
                ],
              },
            ].map((block, i) => (
              <motion.div
                key={i}
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <Paper
                  sx={{
                    p: 5,
                    borderRadius: 6,
                    boxShadow: "0 25px 60px rgba(0,0,0,0.12)",
                    background: `linear-gradient(135deg, ${palette.primarySoft}33 0%, ${palette.white} 100%)`,
                  }}
                >
                  <Typography variant="h5" fontWeight={800} mb={2} sx={{ color: palette.primary }}>
                    {block.title}
                  </Typography>
                  {block.content.map((line, idx) => (
                    <Typography key={idx} sx={{ fontStyle: idx > 0 ? "italic" : "normal", mt: idx === 0 ? 0 : 1.2, color: palette.text }}>
                      {line}
                    </Typography>
                  ))}
                </Paper>
              </motion.div>
            ))}
          </Stack>
        </Grid>

        {/* Form */}
        <Grid item xs={12} md={7}>
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <Paper
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 8,
                boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
                background: `linear-gradient(135deg, ${palette.white} 0%, ${palette.primarySoft}11 100%)`,
              }}
            >
              <Typography
                variant="h4"
                fontWeight={800}
                textAlign="center"
                mb={4}
                sx={{
                  color: palette.primary,
                  borderBottom: `3px solid ${palette.accent}`,
                  display: "inline-block",
                  pb: 1,
                  fontStyle: "italic",
                }}
              >
                Formulaire de contact
              </Typography>

              <Stack spacing={3}>
                {/* Select fields */}
                <FormControl fullWidth error={!!errors.typeProjet}>
                  <InputLabel>Type de projet</InputLabel>
                  <Controller
                    name="typeProjet"
                    control={control}
                    rules={{ required: "Ce champ est requis" }}
                    render={({ field }) => (
                      <Select {...field} label="Type de projet">
                        <MenuItem value="Construction neuve">Construction neuve</MenuItem>
                        <MenuItem value="Rénovation">Rénovation</MenuItem>
                        <MenuItem value="Extension">Extension</MenuItem>
                        <MenuItem value="Réparation">Réparation</MenuItem>
                        <MenuItem value="Autre">Autre</MenuItem>
                      </Select>
                    )}
                  />
                  <Typography variant="caption" color="error">{errors.typeProjet?.message}</Typography>
                </FormControl>

                <FormControl fullWidth error={!!errors.surface}>
                  <InputLabel>Surface approximative</InputLabel>
                  <Controller
                    name="surface"
                    control={control}
                    rules={{ required: "Ce champ est requis" }}
                    render={({ field }) => (
                      <Select {...field} label="Surface approximative">
                        <MenuItem value="< 50m²">{"< 50m²"}</MenuItem>
                        <MenuItem value="50-100m²">50-100m²</MenuItem>
                        <MenuItem value="100-200m²">100-200m²</MenuItem>
                        <MenuItem value="> 200m²">{"> 200m²"}</MenuItem>
                      </Select>
                    )}
                  />
                  <Typography variant="caption" color="error">{errors.surface?.message}</Typography>
                </FormControl>

                <FormControl fullWidth error={!!errors.timing}>
                  <InputLabel>Timing souhaité</InputLabel>
                  <Controller
                    name="timing"
                    control={control}
                    rules={{ required: "Ce champ est requis" }}
                    render={({ field }) => (
                      <Select {...field} label="Timing souhaité">
                        <MenuItem value="Urgent (<1 mois)">Urgent (&lt;1 mois)</MenuItem>
                        <MenuItem value="Court terme (1-3 mois)">Court terme (1-3 mois)</MenuItem>
                        <MenuItem value="Moyen terme (3-6 mois)">Moyen terme (3-6 mois)</MenuItem>
                        <MenuItem value="Planning flexible">Planning flexible</MenuItem>
                      </Select>
                    )}
                  />
                  <Typography variant="caption" color="error">{errors.timing?.message}</Typography>
                </FormControl>

                {/* Other text fields */}
                <TextField label="Nom / Prénom" {...register("nom", { required: "Nom requis" })} error={!!errors.nom} helperText={errors.nom?.message} fullWidth />
                <TextField label="Téléphone" {...register("phone")} fullWidth />
                <TextField label="Email" {...register("email", { required: "Email requis" })} error={!!errors.email} helperText={errors.email?.message} fullWidth />
                <TextField label="Adresse du projet" {...register("adresse")} fullWidth />
                <TextField
                  label="Description du projet"
                  placeholder="Parlez-nous de votre projet..."
                  {...register("description", { required: "Veuillez décrire votre projet" })}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  multiline
                  rows={4}
                  fullWidth
                />

                {/* Rendez-vous checkboxes */}
                <Typography fontWeight={700}>Options de rendez-vous :</Typography>
                <FormControlLabel control={<Checkbox {...register("rdvVisite")} />} label="Visite diagnostic (1h sur site)" />
                <FormControlLabel control={<Checkbox {...register("rdvTel")} />} label="Consultation téléphonique (30min)" />
                <FormControlLabel control={<Checkbox {...register("rdvVisio")} />} label="Échange par visio" />
                <FormControlLabel control={<Checkbox {...register("rdvPhotos")} />} label="Envoi de photos pour estimation" />

                <Button type="submit" sx={{ background: palette.accent, color: "#fff", py: 1.6, fontWeight: 700, borderRadius: 3, mt: 2, "&:hover": { background: "#FF8533" } }}>
                  Envoyer ma demande
                </Button>
              </Stack>
            </Paper>
          </motion.form>
        </Grid>
      </Grid>
    </Box>
  );
};
