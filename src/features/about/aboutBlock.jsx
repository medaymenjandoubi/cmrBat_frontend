// AboutBlock.jsx
import React from "react";
import { Box, Container, Typography, Grid, Card, Button, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";
import { discuPlan, mesureBois } from "../../assets";
import EngineeringIcon from "@mui/icons-material/Engineering";
import PeopleIcon from "@mui/icons-material/People";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";

const palette = {
  primary: "#0A1F44",
  accent: "#FF6A3D",
  background: "#F3F4F1",
  text: "#2B3A2F",
  textSoft: "#555555",
  section: "#fff",
};

// Floating animated circle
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

export const AboutBlock = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const parcours = [
    "Formation : CAP Maçonnerie, BP Métiers du Bâtiment",
    "Expérience : 15 ans sur des chantiers résidentiels et tertiaires",
    "Spécialités : Techniques anciennes, béton architectonique, reprises structurelles",
    "Philosophie : « Chaque mur raconte une histoire, assurons-nous que la nôtre soit solide »",
  ];

  const valeurs = [
    { title: "RIGUEUR TECHNIQUE", text: "Nous ne transigeons pas avec les normes. DTU, règles de l'art, calculs de structure : chaque détail compte." },
    { title: "TRANSPARENCE TOTALE", text: "Devis clairs, pas de surprises. Nous expliquons chaque choix technique, chaque poste de dépense." },
    { title: "DURABILITÉ CONSCIENTE", text: "Matériaux de qualité pour des ouvrages pérennes, pas des chantiers éphémères." },
    { title: "PROXIMITÉ HUMAINE", text: "Entreprise locale, nous bâtissons des relations, pas juste des murs." },
  ];

  const chiffres = [
    { label: "Création", value: 2025, icon: <EngineeringIcon fontSize="large" /> },
    { label: "Capital", value: 1000, icon: <MonetizationOnIcon fontSize="large" /> },
    { label: "Zone d'intervention", value: 12, icon: <LocationOnIcon fontSize="large" /> },
    { label: "Equipe", value: 15, icon: <PeopleIcon fontSize="large" /> },
  ];

  return (
    <Box sx={{ background: palette.background, position: "relative", overflow: "hidden" }}>
      {/* Ambient floating circles */}
      <FloatingCircle size={180} x="10%" y="20%" />
      <FloatingCircle size={100} x="75%" y="10%" delay={2} />
      <FloatingCircle size={80} x="50%" y="60%" delay={4} />

      {/* HERO TITLE */}
      <Box sx={{ py: { xs: 12, md: 16 }, background: palette.background }}>
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Typography variant="h2" fontWeight={900} color={palette.primary} mb={2} sx={{ display: "inline-block", position: "relative" }}>
              À propos – CMR BAT
              <Box sx={{ position: "absolute", bottom: -6, left: 0, width: 100, height: 6, borderRadius: 3, background: palette.accent }} />
            </Typography>
            <Typography variant="h5" color={palette.textSoft} sx={{ lineHeight: 1.8 }}>
              Une histoire de passion, de pierre et de perfectionnisme
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* ADN & FOUNDER - Two-column animated layout */}
      <Box sx={{ py: 12, position: "relative" }}>
        <FloatingCircle size={120} x="5%" y="10%" />
        <FloatingCircle size={90} x="85%" y="30%" delay={1} />
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <Typography variant="h4" fontWeight={900} color={palette.primary} mb={3}>Notre ADN</Typography>
                <Typography sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: palette.text }}>
                  CMR BAT est née de la volonté d'Adrien Lamandé, artisan maçon passionné,
                  de créer une entreprise où le savoir-faire traditionnel rencontre l'exigence moderne.
                  Plus qu'une SASU, c'est l'aboutissement de 15 ans d'expérience sur des chantiers variés.
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <Box sx={{
                  height: 350,
                  borderRadius: 4,
                  backgroundImage: `url(${mesureBois})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* small circles inside image */}
                  <FloatingCircle size={40} x="20%" y="20%" color={palette.accent + "66"} delay={0} />
                  <FloatingCircle size={25} x="70%" y="50%" color={palette.accent + "66"} delay={1.5} />
                </Box>
              </motion.div>
            </Grid>
          </Grid>

          {/* Founder */}
          <Grid container spacing={6} alignItems="center" sx={{ mt: 12 }}>
            <Grid item xs={12} md={5}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <Box sx={{
                  height: 360,
                  borderRadius: 4,
                  backgroundImage: `url(${discuPlan})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
                }} />
              </motion.div>
            </Grid>
            <Grid item xs={12} md={7}>
              <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <Typography variant="h4" fontWeight={900} color={palette.primary} mb={1}>Adrien Lamandé</Typography>
                <Typography fontWeight={700} color={palette.textSoft} mb={3}>Président & Maître Artisan</Typography>
                <Typography sx={{ fontStyle: "italic", lineHeight: 1.9, color: palette.text }}>
                  "J'ai commencé comme apprenti maçon à 16 ans. Depuis, j'ai touché
                  à tous les aspects du métier : du gros œuvre aux finitions, de la
                  construction neuve à la restauration du patrimoine. CMR BAT,
                  c'est la concrétisation d'une vision : une maçonnerie qui allie
                  force, précision et beauté."
                </Typography>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* PARCOURS STEP + FLOATING CIRCLES */}
      <Box sx={{ py: 12, background: palette.section, position: "relative" }}>
        <FloatingCircle size={100} x="5%" y="10%" />
        <FloatingCircle size={60} x="90%" y="20%" delay={1} />
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={900} color={palette.primary} mb={8} textAlign="center">Parcours en bref</Typography>
          <Grid container spacing={4} justifyContent="space-between" alignItems="center" sx={{ position: "relative" }}>
            {/* Connecting line */}
            <Box sx={{
              position: "absolute", top: "50%", left: "5%", right: "5%", height: 4, background: palette.accent + "33", zIndex: 0,
            }} />
            {parcours.map((item, i) => (
              <Grid item xs={12} sm={3} key={i} sx={{ position: "relative", zIndex: 1 }}>
                <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.2, duration: 0.6 }}>
                  <Box sx={{
                    width: 80, height: 80, borderRadius: "50%", background: palette.accent, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 24, mx: "auto", mb: 2,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
                  }}>{i + 1}</Box>
                  <Typography textAlign="center" fontWeight={700} color={palette.primary} mb={1}>{item.split(":")[0]}</Typography>
                  <Typography textAlign="center" color={palette.textSoft}>{item.split(":")[1]}</Typography>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* VALEURS CARDS */}
      <Box sx={{ py: 12, background: palette.background }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={900} color={palette.primary} mb={6}>Nos valeurs fondamentales</Typography>
          <Grid container spacing={4}>
            {valeurs.map((item, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <motion.div whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card sx={{ height: "100%", p: 4, borderRadius: 4, position: "relative" }}>
                    <Box sx={{ position: "absolute", top: -10, left: -10, width: 12, height: 12, borderRadius: "50%", background: palette.accent }} />
                    <Typography fontWeight={900} mb={2}>{item.title}</Typography>
                    <Typography color={palette.textSoft} lineHeight={1.8}>{item.text}</Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CHIFFRES */}
      <Box sx={{ py: 12, background: palette.section }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={900} color={palette.primary} mb={6} textAlign="center">CMR BAT en chiffres</Typography>
          <Grid container spacing={4}>
            {chiffres.map((item, i) => (
              <Grid item xs={6} sm={3} key={i}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }} >
                  <Box sx={{ textAlign: "center", position: "relative" }}>
                    <motion.div style={{
                      position: "absolute", top: -20, left: "50%", width: 60, height: 60,
                      marginLeft: -30, borderRadius: "50%", background: palette.accent + "33"
                    }} animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
                    <Box sx={{ position: "relative", zIndex: 1 }}>
                      {item.icon}
                      <Typography fontSize={32} fontWeight={900} color={palette.accent}>
                        <CountUp end={item.value} duration={2} />
                      </Typography>
                      <Typography color={palette.textSoft}>{item.label}</Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FINAL CTA */}
      <Box sx={{ py: 14, background: palette.primary, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={900} color="#fff" mb={3}>Notre engagement qualité</Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", lineHeight: 1.9, mb: 4 }}>
            "Nous ne signons pas un chantier, nous scellons une promesse :
            celle de vous livrer un ouvrage dont vous serez fiers dans 10, 20,
            50 ans."
          </Typography>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Button onClick={() => navigate("/contact")} sx={{ background: palette.accent, color: "#fff", px: 5, py: 1.5, fontWeight: 800, "&:hover": { background: "#d95b00" } }}>
              Contact
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};
