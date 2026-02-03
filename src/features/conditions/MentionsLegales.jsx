// MentionsLegales.jsx
import React from "react";
import { Box, Typography, Paper, Container, Stack, Breadcrumbs, Link} from "@mui/material";
import { motion } from "framer-motion";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Navbar } from "../navigation/components/Navbar";
import { Footer } from "../footer/Footer";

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

export const MentionsLegales = () => {
    const mentionsLegales = [
        {
            title: "Éditeur du Site",
            content: `CMR BAT  
SASU au capital de 1 000 €  
RCS Versailles 989 833 579  
Siège social : 4 square de la Pierre Fite, 78120 Rambouillet  
SIRET : 989 833 579 00018  
Code APE : 4332A (Travaux de maçonnerie générale)`,
        },
        {
            title: "Président et Directeur de la publication",
            content: `M. Adrien Henri Romaric LAMANDE  
Né le 26/04/1980 à Dreux (28)  
Nationalité française`,
        },
        {
            title: "Contact",
            content: `Email : ${process.env.REACT_APP_BASE_MAIL}
Téléphone : ${process.env.REACT_APP_BASE_NUMBER}
Site : ${process.env.REACT_APP_BASE_SITE}`,
        },
        {
            title: "Hébergement",
            content: `Namecheap, Inc.  
4600 East Washington Street, Suite 305, Phoenix, AZ 85034, USA`,
        },
    ];

    return (
        <>
            <Navbar />
            <Box sx={{ backgroundColor: palette.background, position: "relative", overflow: "hidden", py: { xs: 8, md: 12 } }}>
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
                        <Typography color={palette.textSoft}>Mentions légales</Typography>
                    </Breadcrumbs>

                    {/* Header */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <Typography variant="h3" fontWeight={900} color={palette.primary} mb={2} align="center">
                            Mentions Légales
                        </Typography>
                        <Typography variant="h6" color={palette.textSoft} mb={6} align="center">
                            Toutes les informations légales concernant le site www.cmrbat.fr
                        </Typography>
                    </motion.div>

                    {/* Sections */}
                    <Stack spacing={4}>
                        {mentionsLegales.map((section, idx) => (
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
            <Footer />
        </>
    );
};
