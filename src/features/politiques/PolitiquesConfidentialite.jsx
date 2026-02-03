import React from "react";
import { Box, Typography, Paper, Container, Stack, Breadcrumbs, Link, Divider } from "@mui/material";
import { motion } from "framer-motion";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const palette = {
  primary: "#0A1F44",
  accent: "#FF6600",
  primarySoft: "#E8EDF6",
  background: "#F5F6F8",
  section: "#FFFFFF",
  text: "#1F2937",
  textSoft: "#4B5563",
};

// Floating circles
const FloatingCircle = ({ size = 60, x, y, color = palette.accent + "33", delay = 0 }) => (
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

export const PolitiquesConfidentialite = () => {
  const sections = [
    {
      title: "Collecte des données",
      content: `Nous collectons : noms, coordonnées, adresses de chantier, informations de projet.`,
    },
    {
      title: "Finalités",
      content: `- Gestion des devis et chantiers
- Facturation et comptabilité
- Communication relative aux projets
- Amélioration de nos services`,
    },
    {
      title: "Base légale",
      content: `- Exécution de contrat (devis, chantier)
- Consentement (communication)
- Obligation légale (facturation)`,
    },
    {
      title: "Durée de conservation",
      content: `- Clients actifs : durée contractuelle + 10 ans
- Prospects : 3 ans après dernier contact`,
    },
    {
      title: "Sécurité",
      content: `Mesures techniques et organisationnelles appropriées mises en place.`,
    },
    {
      title: "Vos droits",
      content: `Accès, rectification, suppression, opposition, portabilité.  
Contact : ${process.env.REACT_APP_BASE_MAIL}`,
    },
    {
      title: "Cookies",
      content: `Utilisation de cookies pour le fonctionnement du site et l'analyse d'audience.`,
    },
    {
      title: "Modification",
      content: `Cette politique peut être mise à jour. Version en vigueur sur www.cmrbat.fr.`,
    },
  ];

  return (
    <>
      <Box sx={{ position: "relative", backgroundColor: palette.background, py: { xs: 8, md: 12 }, overflow: "hidden" }}>
        {/* Floating circles */}
        <FloatingCircle size={120} x="10%" y="20%" />
        <FloatingCircle size={80} x="70%" y="10%" />
        <FloatingCircle size={100} x="50%" y="70%" />

        <Container maxWidth="lg">
          {/* Breadcrumb */}
          <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 4 }}>
            <Link underline="hover" color={palette.primary} href="/centreAssistance">
              Centre d’assistance
            </Link>
            <Typography color={palette.textSoft}>Politique de confidentialité</Typography>
          </Breadcrumbs>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Typography variant="h3" fontWeight={900} color={palette.primary} mb={2} align="center">
              Politique de Confidentialité
            </Typography>
            <Typography variant="h6" color={palette.textSoft} mb={6} align="center">
              Chez CMR BAT, la protection de vos données personnelles est une priorité.
            </Typography>
          </motion.div>

          {/* Sections */}
          <Stack spacing={4}>
            {sections.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
              >
                <Paper
                  sx={{
                    p: { xs: 3, md: 5 },
                    borderRadius: 4,
                    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
                    background: `linear-gradient(135deg, ${palette.section} 0%, ${palette.primarySoft}11 100%)`,
                  }}
                >
                  <Typography
                    variant="h5"
                    fontWeight={700}
                    mb={2}
                    color={palette.primary}
                    sx={{ borderLeft: `5px solid ${palette.primary}`, pl: 1.5 }}
                  >
                    {section.title}
                  </Typography>
                  <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.7, color: palette.text }}>
                    {section.content}
                  </Typography>
                </Paper>
              </motion.div>
            ))}
          </Stack>
        </Container>
      </Box>
    </>
  );
};
