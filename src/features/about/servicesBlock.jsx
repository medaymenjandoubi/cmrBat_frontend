// ServicesBlock.jsx
import React from "react";
import { Box, Typography, Button, Container, Grid } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  architecture,
  maçon,
  peintureOrange,
  planTravail,
  trorroir,
} from "../../assets"; // your images

const palette = {
  darkGray: "#2B2B2B",
  mediumGray: "#555555",
  lightGray: "#F4F5F7",
  white: "#FFFFFF",
  accent: "#FF6A3D", // orange accent
  highlight: "#0A1F44", // dark blue
};

// Services content
const services = [
  {
    title: "Maçonnerie générale",
    items: [
      "Construction de murs porteurs et de cloisons",
      "Réalisation d'ouvrages en béton armé",
      "Pose de parpaings, briques, pierres naturelles et reconstituées",
      "Chapes, dallages et planchers",
      "Enduits traditionnels et techniques",
    ],
    image: peintureOrange,
  },
  {
    title: "Rénovation structurelle",
    items: [
      "Reprise en sous-œuvre et confortement",
      "Consolidation de bâtiments fragilisés",
      "Réparation de fissures structurelles",
      "Renforcement de fondations",
      "Injection de résine et techniques de reprise",
    ],
    image: planTravail,
  },
  {
    title: "Terrassement & fondations",
    items: [
      "Excavation, déblai et remblai",
      "Fondations profondes et superficielles",
      "Systèmes de drainage et d'assainissement",
      "Préparation de terrain et viabilisation",
      "Mise à niveau et terrassement fin",
    ],
    image: trorroir,
  },
  {
    title: "Aménagements extérieurs",
    items: [
      "Murets de clôture et de soutènement",
      "Terrasses en béton (désactivé, imprimé, poli)",
      "Allées, chemins et bordures",
      "Abris de jardin, garages et annexes",
      "Bassins, fontaines et éléments décoratifs",
    ],
    image: architecture,
  },
];

const methodology = [
  "DIAGNOSTIC : Visite technique + analyse des contraintes",
  "DEVIS : Estimation détaillée + planning prévisionnel",
  "VALIDATION : Échanges jusqu'à satisfaction complète",
  "RÉALISATION : Suivi rigoureux + points d'avancement réguliers",
  "RÉCEPTION : Livraison conforme + explications des garanties",
];

export const ServicesBlock = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ background: palette.lightGray }}>

      {/* =================== HERO HEADER =================== */}
      <Box
        sx={{
          position: "relative",
          backgroundImage: `url(${maçon})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          py: { xs: 16, md: 24 },
          overflow: "hidden",
        }}
      >
        {/* Animated circles */}
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            component={motion.div}
            animate={{ y: ["0%", "10%", "0%"], x: ["0%", "-5%", "0%"] }}
            transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: 60 + i * 20,
              height: 60 + i * 20,
              borderRadius: "50%",
              backgroundColor: `${palette.accent}33`,
              top: `${10 + i * 10}%`,
              left: `${15 + i * 10}%`,
            }}
          />
        ))}

        <Container maxWidth="md" sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{
              color: palette.highlight,
              fontWeight: 900,
              fontSize: { xs: 32, md: 52 },
              lineHeight: 1.2,
              fontStyle: "italic",
            }}
          >
            L'art de la{" "}
            <Box
              component="span"
              sx={{ color: palette.accent, textDecoration: "underline", textDecorationColor: palette.accent }}
            >
              maçonnerie
            </Box>{" "}
            sous toutes ses formes
          </Typography>

          <Typography
            variant="h6"
            sx={{ color: palette.highlight, mt: 3, fontStyle: "italic" }}
          >
            De la première pelletée de terre à la dernière jointure, nous maîtrisons chaque geste.
          </Typography>
        </Container>
      </Box>

      {/* =================== SERVICES CARDS =================== */}
      <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
        <Grid container spacing={6}>
          {services.map((service, i) => (
            <Grid item xs={12} md={6} key={i}>
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: i % 2 === 0 ? "row" : "row-reverse" },
                    backgroundColor: palette.white,
                    borderRadius: 4,
                    overflow: "hidden",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: "100%", md: "50%" },
                      height: { xs: 200, md: 320 },
                      backgroundImage: `url(${service.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <Box sx={{ p: { xs: 4, md: 6 }, flex: 1 }}>
                    <Typography
                      variant="h4"
                      fontWeight={900}
                      color={palette.highlight}
                      mb={3}
                      sx={{ position: "relative", display: "inline-block" }}
                    >
                      {service.title}
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: -6,
                          left: 0,
                          width: 60,
                          height: 4,
                          backgroundColor: palette.accent,
                          borderRadius: 2,
                        }}
                      />
                    </Typography>
                    <Box component="ul" sx={{ pl: 3 }}>
                      {service.items.map((item, j) => (
                        <Typography
                          component="li"
                          key={j}
                          color={palette.darkGray}
                          lineHeight={1.8}
                        >
                          {item}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* =================== METHODOLOGY TIMELINE =================== */}
      <Box sx={{ backgroundColor: palette.highlight, py: { xs: 12, md: 20 }, position: "relative" }}>
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Typography
            variant="h3"
            fontWeight={900}
            color={palette.white}
            textAlign="center"
            mb={12}
            sx={{ fontStyle: "italic", position: "relative" }}
          >
            Notre méthodologie chantier
            <Box
              sx={{
                width: 80,
                height: 4,
                backgroundColor: palette.accent,
                mx: "auto",
                mt: 2,
                borderRadius: 2,
              }}
            />
          </Typography>

          <Grid container spacing={6} justifyContent="center">
            {methodology.map((step, i) => (
              <Grid item xs={12} sm={6} md={2} key={i} sx={{ textAlign: "center" }}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      backgroundColor: palette.accent,
                      color: palette.white,
                      mx: "auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: 20,
                      mb: 3,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                      position: "relative",
                      "&:after": {
                        content: '""',
                        position: "absolute",
                        width: 4,
                        height: i !== methodology.length - 1 ? 60 : 0,
                        backgroundColor: palette.accent,
                        bottom: -60,
                        left: "50%",
                        transform: "translateX(-50%)",
                      },
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography color={palette.white} fontWeight={700}>
                    {step.split(":")[0]}
                  </Typography>
                  <Typography color={palette.white} fontSize={14}>
                    {step.split(":")[1]}
                  </Typography>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Animated background circles */}
        {[...Array(5)].map((_, i) => (
          <Box
            key={i}
            component={motion.div}
            animate={{ y: ["0%", "15%", "0%"], x: ["0%", "-10%", "0%"] }}
            transition={{ duration: 10 + i, repeat: Infinity, ease: "easeInOut" }}
            sx={{
              position: "absolute",
              width: 60 + i * 20,
              height: 60 + i * 20,
              borderRadius: "50%",
              backgroundColor: `${palette.white}22`,
              top: `${10 + i * 15}%`,
              left: `${20 + i * 15}%`,
              zIndex: 1,
            }}
          />
        ))}
      </Box>

      {/* =================== CTA =================== */}
      <Box textAlign="center" py={12}>
        <Button
          variant="contained"
          onClick={() => navigate("/contact")}
          sx={{
            backgroundColor: palette.accent,
            color: palette.white,
            px: 6,
            py: 2,
            fontWeight: 800,
            fontSize: 18,
            borderRadius: 3,
            boxShadow: "0 12px 40px rgba(255,106,61,0.3)",
            "&:hover": { backgroundColor: palette.highlight, boxShadow: "0 15px 45px rgba(10,31,68,0.35)" },
          }}
        >
          Contact
        </Button>
      </Box>
    </Box>
  );
};
