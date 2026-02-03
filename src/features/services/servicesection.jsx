// ServicesSection.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Typography,
  Stack,
  Box,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

const palette = {
  primary: "#0A1F44", // bleu foncé
  primarySoft: "#E8EDF6",
  olive: "#4B6043",
  oliveDark: "#3F4A38",
  stone: "#F2F3EE",
  white: "#FFFFFF",
  text: "#1F1F1F",
  medium: "#555",
};

const servicesData = [
  {
    title: "Maçonnerie générale",
    desc: `Construction de murs porteurs et cloisons
Réalisation d'ouvrages en béton armé
Pose de parpaings, briques, pierres naturelles et reconstituées
Chapes, dallages et planchers
Enduits traditionnels et techniques`,
  },
  {
    title: "Rénovation structurelle",
    desc: `Reprise en sous-œuvre et confortement
Consolidation de bâtiments fragilisés
Réparation de fissures structurelles
Renforcement de fondations
Injection de résine et techniques de reprise`,
  },
  {
    title: "Terrassement & fondations",
    desc: `Excavation, déblai et remblai
Fondations profondes (pieux, puits) et superficielles
Systèmes de drainage et d'assainissement
Préparation de terrain et viabilisation
Mise à niveau et terrassement fin`,
  },
  {
    title: "Aménagements extérieurs",
    desc: `Murets de clôture et de soutènement
Terrasses en béton (désactivé, imprimé, poli)
Allées, chemins et bordures
Abris de jardin, garages et annexes
Bassins, fontaines et éléments décoratifs`,
  },
  {
    title: "Spécialités techniques",
    desc: `Béton architectonique et décoratif
Maçonnerie de pierre sèche
Ouvrages courbes et formes complexes
Réalisation d'arcs, voûtes et coupoles
Techniques anciennes restaurées`,
  },
  {
    title: "Méthodologie chantier",
    desc: `DIAGNOSTIC : Visite technique + analyse des contraintes
DEVIS : Estimation détaillée + planning prévisionnel
VALIDATION : Échanges jusqu'à satisfaction complète
RÉALISATION : Suivi rigoureux + points d'avancement réguliers
RÉCEPTION : Livraison conforme + explications des garanties`,
  },
];

export const ServicesSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const toggleService = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Stack spacing={6} alignItems="center" textAlign="center" sx={{ py: { xs: 6, md: 12 }, backgroundColor: palette.stone }}>
      <Typography variant="h3" sx={{ fontWeight: 900, color: palette.primary }}>
        L'art de la maçonnerie sous toutes ses formes
      </Typography>
      <Typography variant="body1" sx={{ maxWidth: 800, color: palette.text }}>
        De la première pelletée de terre à la dernière jointure, nous maîtrisons chaque geste du métier de maçon. Notre palette de services couvre l'ensemble des besoins en construction et rénovation structurelle.
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {servicesData.map((service, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <motion.div
              layout
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => toggleService(index)}
            >
              <Box
                sx={{
                  backgroundColor: openIndex === index ? palette.primary : palette.white,
                  color: openIndex === index ? palette.white : palette.text,
                  borderRadius: 3,
                  border: `1px solid ${palette.olive}`,
                  px: 3,
                  py: 4,
                  minHeight: 220,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  cursor: "pointer",
                  boxShadow: openIndex === index ? `0 8px 20px rgba(10,31,68,0.3)` : "0 4px 12px rgba(0,0,0,0.05)",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  {service.title}
                </Typography>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {service.desc.split("\n").map((line, i) => (
                      <Typography key={i} variant="body2" sx={{ mb: 1, textAlign: "left" }}>
                        <CheckIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: 1, color: palette.olive }} />
                        {line}
                      </Typography>
                    ))}
                  </motion.div>
                )}
              </Box>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h6" sx={{ mt: 6, maxWidth: 700, color: palette.text }}>
        "Un mur bien construit est un héritage pour les générations futures."
      </Typography>
    </Stack>
  );
};
