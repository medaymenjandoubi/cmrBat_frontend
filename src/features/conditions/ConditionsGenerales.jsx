// ConditionsGeneralesVentes.jsx
import React from "react";
import { Box, Container, Typography, Paper, Divider, Breadcrumbs, Link, Stack } from "@mui/material";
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

export const ConditionsGeneralesVentes = () => {
  const sections = [
    {
      title: "Article 1 – Objet",
      content: `Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre CMR BAT et ses clients pour :
- La réalisation de travaux de maçonnerie générale
- Les travaux de terrassement et fondations
- La rénovation et consolidation structurelle
- Les aménagements extérieurs
- Les études techniques et diagnostics`,
    },
    {
      title: "Article 2 – Devis et Commande",
      content: `Les devis sont gratuits et valables 30 jours. La commande est définitive après signature du devis et versement d'un acompte de 30 %. Toute modification du projet fera l'objet d'un avenant au devis initial.`,
    },
    {
      title: "Article 3 – Prix et Paiement",
      content: `Les prix sont exprimés en euros HT pour les professionnels, TTC pour les particuliers.
Échéancier type :
- 50 % à la commande
- 50 % à la réception des travaux
Modes de paiement : virement, chèque, espèces (dans la limite légale), Paiement en Ligne.`,
    },
    {
      title: "Article 4 – Exécution des travaux",
      content: `CMR BAT s'engage à réaliser les travaux conformément aux règles de l'art et aux normes en vigueur. Les délais sont indicatifs. Les retards dus à des circonstances extérieures (météo, indisponibilité matériaux) ne sont pas imputables à CMR BAT.`,
    },
    {
      title: "Article 5 – Garanties",
      content: `- Garantie décennale : 10 ans pour les désordres affectant la solidité
- Garantie de parfait achèvement : 1 an pour les désordres apparents
- Garantie biennale : 2 ans pour les équipements dissociables`,
    },
    {
      title: "Article 6 – Réception des travaux",
      content: `Une visite de réception est organisée à la fin du chantier. Les réserves doivent être formulées par écrit lors de cette visite. À défaut, les travaux sont réputés acceptés.`,
    },
    {
      title: "Article 7 – Responsabilités",
      content: `CMR BAT est assurée en responsabilité civile professionnelle et décennale. La société décline toute responsabilité pour les désordres préexistants non signalés.`,
    },
    {
      title: "Article 8 – Protection des données",
      content: `Les données clients sont traitées conformément au RGPD. Droit d'accès, rectification, suppression : ${process.env.REACT_APP_BASE_MAIL}`,
    },
    {
      title: "Article 9 – Litiges",
      content: `Les CGV sont régies par le droit français. En cas de litige, compétence des tribunaux de Versailles.`,
    },
  ];

  return (
    <Box sx={{ backgroundColor: palette.background, position: "relative", overflow: "hidden", py: { xs: 8, md: 12 } }}>
      {/* Floating circles */}
      <FloatingCircle size={120} x="10%" y="15%" />
      <FloatingCircle size={80} x="75%" y="25%" />
      <FloatingCircle size={100} x="50%" y="80%" />

      <Container maxWidth="lg">
        {/* Breadcrumb */}
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 4 }}>
          <Link underline="hover" color={palette.primary} href="/centreAssistance">
            Centre d’assistance
          </Link>
          <Typography color={palette.textSoft}>Conditions Générales de Vente</Typography>
        </Breadcrumbs>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Typography variant="h3" fontWeight={900} color={palette.primary} mb={2} align="center">
            Conditions Générales de Vente
          </Typography>
          <Typography variant="h6" color={palette.textSoft} mb={6} align="center">
            Toutes les informations relatives aux prestations et services fournis par CMR BAT
          </Typography>
        </motion.div>

        {/* Articles */}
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
                <Typography sx={{ whiteSpace: "pre-line", lineHeight: 1.8, color: palette.text }}>
                  {section.content}
                </Typography>
              </Paper>
            </motion.div>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
