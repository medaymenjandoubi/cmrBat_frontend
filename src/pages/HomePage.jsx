import React from "react";
import { Box, Container, Typography, Grid, Button, Card } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../features/navigation/components/Navbar";
import { Footer } from "../features/footer/Footer";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { chantier } from "../assets";

/* ===== PALETTE ===== */
const palette = {
  darkGray: "#2B2B2B",
  mediumGray: "#555555",
  lightGray: "#F4F5F7",
  white: "#FFFFFF",
  accent: "#FF6A3D",
  highlight: "#0A1F44",
};

/* ===== FLOATING CIRCLE COMPONENT ===== */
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

export const HomePage = () => {
  const navigate = useNavigate();

  const steps = [
    ["01", "Diagnostic", "Analyse technique précise de votre bâti"],
    ["02", "Devis", "Chiffrage clair, détaillé et maîtrisé"],
    ["03", "Validation", "Échanges transparents et ajustements"],
    ["04", "Réalisation", "Exécution rigoureuse, suivi permanent"],
    ["05", "Réception", "Contrôle qualité et garanties"],
  ];

  const numbers = [
    ["15+", "ans d’expertise"],
    ["48h", "devis structuré"],
    ["100%", "normes respectées"],
    ["IDF", "intervention locale"],
  ];

  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <Box
        sx={{
          minHeight: "90vh",
          position: "relative",
          backgroundImage:
            "linear-gradient(rgba(10,31,68,0.82), rgba(10,31,68,0.82)), url('/hero-chantier.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* floating circles */}
        <FloatingCircle size={200} x="10%" y="20%" />
        <FloatingCircle size={120} x="70%" y="10%" delay={2} />
        <FloatingCircle size={80} x="50%" y="60%" delay={4} />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <Typography
              variant="h1"
              sx={{ color: palette.white, maxWidth: 900 }}
            >
              Besoin de maçonnerie fiable et durable ?
            </Typography>
            <Typography
              variant="h5"
              sx={{ color: palette.lightGray, mt: 2, maxWidth: 700 }}
            >
              Construction et rénovation haut de gamme pour maisons exigeantes
            </Typography>
            <Button
              onClick={() => navigate("/contact")}
              sx={{
                mt: 5,
                px: 6,
                py: 1.8,
                fontWeight: 800,
                background: palette.accent,
                color: palette.white,
                "&:hover": { background: "#e55b33" },
              }}
            >
              Demander un diagnostic
            </Button>
          </motion.div>
        </Container>
      </Box>

      {/* ================= CREATIVE MANIFESTO ================= */}
      <Box sx={{ background: palette.lightGray, py: { xs: 12, md: 20 }, position: "relative", overflow: "hidden" }}>
        {/* animated circles */}
        <FloatingCircle size={150} x="5%" y="10%" />
        <FloatingCircle size={100} x="80%" y="20%" delay={1} />
        <FloatingCircle size={60} x="40%" y="60%" delay={3} />

        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <Typography variant="h2" sx={{ color: palette.highlight, fontWeight: 900, mb: 3 }}>
                  Notre approche
                </Typography>
                <Typography sx={{ fontSize: 20, lineHeight: 1.9, color: palette.darkGray }}>
                  Chez <strong>CMR BAT</strong>, la maçonnerie est une discipline. Chaque structure est pensée pour durer, chaque détail exécuté avec précision.
                </Typography>
                <Typography sx={{ fontSize: 20, mt: 2, fontWeight: 700, color: palette.accent }}>
                  Construire juste. Construire solide.
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <Box
                  sx={{
                    height: 350,
                    borderRadius: 4,
                    backgroundImage: `url(${chantier})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                  }}
                />

              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ================= NUMBERS ================= */}
      <Box sx={{ background: palette.darkGray, py: 10 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {numbers.map(([value, label], i) => (
              <Grid item xs={6} md={3} key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                >
                  <Typography
                    variant="h2"
                    sx={{ textAlign: "center", color: palette.accent, fontWeight: 900 }}
                  >
                    {value}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ textAlign: "center", color: palette.lightGray }}
                  >
                    {label}
                  </Typography>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ================= METHODOLOGIE ================= */}
      <Box sx={{ background: palette.white, py: 12 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              fontWeight: 900,
              color: palette.highlight,
              mb: 10,
            }}
          >
            Méthodologie chantier
          </Typography>

          <Grid
            container
            spacing={4}
            justifyContent="space-between"
            alignItems="center"
            sx={{ position: "relative" }}
          >
            {/* Connecting line */}
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "5%",
                right: "5%",
                height: 4,
                background: `${palette.accent}33`,
                zIndex: 0,
              }}
            />

            {steps.map(([step, title, text], i) => (
              <Grid item xs={12} sm={2} key={step} sx={{ position: "relative", zIndex: 1 }}>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                >
                  {/* Circle */}
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      background: palette.accent,
                      color: palette.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: 24,
                      mx: "auto",
                      mb: 2,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                    }}
                  >
                    {step}
                  </Box>

                  {/* Step title */}
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    color={palette.highlight}
                    textAlign="center"
                    mb={1}
                  >
                    {title}
                  </Typography>

                  {/* Step description */}
                  <Typography
                    variant="body2"
                    color={palette.mediumGray}
                    textAlign="center"
                  >
                    {text}
                  </Typography>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>


      {/* ================= DYNAMIC CTA ================= */}
      <Box sx={{ backgroundImage: "url('/cta-chantier.jpg')", backgroundSize: "cover", backgroundPosition: "center", position: "relative", overflow: "hidden", py: { xs: 16, md: 20 } }}>
        <FloatingCircle size={200} x="10%" y="20%" />
        <FloatingCircle size={120} x="70%" y="10%" delay={2} />
        <FloatingCircle size={80} x="50%" y="60%" delay={4} />

        <Container maxWidth="md" sx={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <Typography variant="h2" sx={{ color: palette.highlight, fontWeight: 900, mb: 4, lineHeight: 1.2, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
              Donnons vie à votre projet
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}>
            <Typography variant="h5" sx={{ color: palette.highlight, mb: 6, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>
              Expert en maçonnerie et rénovation, nous transformons vos idées en réalité.
            </Typography>
          </motion.div>

          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Button onClick={() => navigate("/contact")} sx={{ px: 7, py: 2, fontWeight: 800, fontSize: { xs: 16, md: 18 }, background: palette.accent, color: palette.white, borderRadius: 3, textTransform: "uppercase", boxShadow: "0 8px 25px rgba(0,0,0,0.25)", "&:hover": { background: "#e55b33", transform: "scale(1.05)", boxShadow: "0 12px 35px rgba(0,0,0,0.35)" } }}>
              Contactez-nous
            </Button>
          </motion.div>
        </Container>
      </Box>

      <Footer />
    </>
  );
};
