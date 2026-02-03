// CentreAssistance.jsx
import React from "react";
import { Box, Container, Grid, Card, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../features/navigation/components/Navbar";
import { Footer } from "../features/footer/Footer";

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

export const CentreAssistance = () => {
    const navigate = useNavigate();

    const cards = [
        { title: "Mentions légales", path: "/mentionsLegales" },
        { title: "Conditions générales de vente", path: "/conditionsVentes" },
        { title: "Conditions d’utilisation", path: "/conditionsUtilisation" },
        { title: "Politique de confidentialité", path: "/politiquesConfidentialité" },
    ];

    return (
        <>
            <Navbar />
            <Box sx={{ background: palette.background, minHeight: "100vh", position: "relative", overflow: "hidden", py: { xs: 10, md: 14 } }}>
                {/* Floating circles */}
                <FloatingCircle size={120} x="15%" y="20%" />
                <FloatingCircle size={80} x="70%" y="10%" delay={2} />
                <FloatingCircle size={60} x="50%" y="60%" delay={4} />

                {/* Header */}
                <Container maxWidth="md" sx={{ textAlign: "center", mb: 10, position: "relative", zIndex: 2 }}>
                    <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }}>
                        <Typography variant="h3" fontWeight={900} color={palette.primary} mb={3}>
                            Centre d’assistance
                        </Typography>
                        <Typography variant="h5" color={palette.primary} sx={{ lineHeight: 1.7 }}>
                            Retrouvez toutes les informations légales et conditions de notre société
                        </Typography>
                        <Typography variant="body1" color={palette.accent} fontStyle="italic" mt={2}>
                            Cliquez sur une carte pour en savoir plus
                        </Typography>
                    </motion.div>
                </Container>

                {/* Cards */}
                <Container maxWidth="lg">
                    <Grid container spacing={6}>
                        {cards.map((card, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <motion.div
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card
                                        onClick={() => navigate(card.path)}
                                        sx={{
                                            p: 6,
                                            borderRadius: 6,
                                            cursor: "pointer",
                                            background: `linear-gradient(135deg, ${palette.white} 0%, ${palette.primarySoft}11 100%)`,
                                            textAlign: "center",
                                            height: "100%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Stack spacing={2}>
                                            <Typography variant="h5" fontWeight={700} color={palette.primary}>
                                                {card.title}
                                            </Typography>
                                            <Typography variant="body2" color={palette.textSoft}>
                                                Cliquez pour consulter
                                            </Typography>
                                        </Stack>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
            <Footer />
        </>
    );
};
