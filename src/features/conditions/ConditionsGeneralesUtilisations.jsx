// CGUPage.jsx
import React from "react";
import { Box, Typography, Paper, Container, Divider, Breadcrumbs, Link, Stack } from "@mui/material";
import { motion } from "framer-motion";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const palette = {
  primary: "#0A1F44",
  accent: "#FF6600",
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

export const ConditionsGeneralesUtilisations = () => {
  const cguSections = [
    {
      title: "Article 1 - Objet",
      content: `Les présentes Conditions Générales d'Utilisation (ci-après "CGU") ont pour objet de définir les modalités et conditions d'utilisation du site internet accessible à l'adresse www.cmrbat.fr (ci-après "le Site"), ainsi que les droits et obligations des utilisateurs dans ce cadre.

Le Site est édité et exploité par la société CMR BAT, Société par Actions Simplifiée Unipersonnelle (SASU) au capital de 1 000 €, immatriculée au Registre du Commerce et des Sociétés de Versailles sous le numéro 989 833 579, dont le siège social est situé 4 square de la Pierre Fite, 78120 Rambouillet (ci-après "CMR BAT").

Toute utilisation du Site implique l'acceptation sans réserve des présentes CGU par l'utilisateur.`,
    },
    {
      title: "Article 2 - Accès au Site",
      content: `Le Site est accessible gratuitement à tout utilisateur disposant d'un accès à internet. Les frais liés à l'accès au Site (connexion internet, matériel informatique, etc.) sont à la charge exclusive de l'utilisateur.

CMR BAT met tout en œuvre pour assurer un accès de qualité au Site 24 heures sur 24, 7 jours sur 7. Toutefois, CMR BAT se réserve le droit de suspendre, limiter ou interrompre l'accès au Site ou à certaines de ses fonctionnalités, à tout moment, sans préavis et sans droit à indemnité, notamment pour des raisons de maintenance, de mise à jour, ou pour tout autre motif technique ou opérationnel.

CMR BAT ne saurait être tenue responsable des difficultés d'accès ou des dysfonctionnements du Site résultant de circonstances extérieures, de cas de force majeure, ou d'actes de tiers.`,
    },
    {
      title: "Article 3 - Acceptation des CGU",
      content: `L'accès et l'utilisation du Site sont subordonnés à l'acceptation préalable et au respect intégral des présentes CGU.

En accédant au Site, l'utilisateur reconnaît avoir pris connaissance des présentes CGU et s'engage à les respecter sans réserve. À défaut d'acceptation, l'utilisateur est prié de ne pas utiliser le Site.

CMR BAT se réserve le droit de refuser l'accès au Site à tout utilisateur ne respectant pas les présentes CGU.`,
    },
    {
      title: "Article 4 - Propriété intellectuelle",
      content: `L'ensemble des éléments composant le Site, notamment mais non exclusivement les textes, articles, newsletters, guides, logos, images (photographiques ou autres), graphismes, vidéos, animations, bases de données, programmes, codes source, charte graphique, structure et mise en page, sont la propriété exclusive de CMR BAT ou font l'objet de droits d'utilisation, de reproduction et de représentation.

Ces éléments sont protégés par les dispositions du Code de la propriété intellectuelle et par les conventions internationales relatives au droit d'auteur et à la propriété intellectuelle.

Toute reproduction, représentation, adaptation, traduction, modification, diffusion, intégrale ou partielle, par quelque procédé que ce soit, sans l'autorisation expresse et préalable de CMR BAT est strictement interdite et constituerait une contrefaçon sanctionnée par les articles L.335-2 et suivants du Code de la propriété intellectuelle.

La marque "CMR BAT", le logo et tous les autres signes distinctifs figurant sur le Site sont des marques déposées et/ou sont protégés par le droit des marques. Toute reproduction, imitation ou usage, total ou partiel, de ces signes distinctifs sans l'autorisation expresse de CMR BAT est prohibé.`,
    },
    {
      title: "Article 5 - Utilisation du Site",
      content: `L'utilisateur s'engage à utiliser le Site :

De manière loyale et conforme aux présentes CGU

À des fins légales et licites

Sans porter atteinte aux droits de CMR BAT ou de tiers

Sans chercher à contourner les mesures de sécurité du Site

Sans tenter d'accéder à des zones réservées du Site

Sans perturber le fonctionnement normal du Site

Il est notamment interdit :

D'utiliser des robots, spiders, ou tout autre moyen automatisé pour accéder au Site

De collecter des données personnelles d'autres utilisateurs

De diffuser des contenus illicites, diffamatoires, injurieux, obscènes, ou contraires à l'ordre public

D'utiliser le Site à des fins commerciales sans autorisation préalable de CMR BAT

D'altérer, endommager ou modifier tout élément du Site`,
    },
    {
      title: "Article 6 - Données personnelles et cookies",
      content: `CMR BAT s'engage à respecter la vie privée des utilisateurs et à protéger leurs données personnelles conformément aux dispositions du Règlement Général sur la Protection des Données (RGPD) et de la loi Informatique et Libertés.

Les données personnelles collectées via le Site (formulaire de contact, demande de devis, etc.) sont traitées dans le respect de notre Politique de Confidentialité, accessible sur le Site.

Le Site utilise des cookies pour améliorer l'expérience utilisateur, analyser le trafic et personnaliser le contenu. En utilisant le Site, l'utilisateur consent à l'utilisation de cookies conformément à notre Politique en matière de Cookies, accessible sur le Site.

L'utilisateur peut à tout moment gérer ses préférences en matière de cookies via les paramètres de son navigateur.`,
    },
    {
      title: "Article 7 - Liens hypertextes",
      content: `Le Site peut contenir des liens hypertextes vers d'autres sites internet qui ne sont pas édités ou contrôlés par CMR BAT.

CMR BAT décline toute responsabilité quant au contenu, à la politique de confidentialité, aux pratiques ou à toute autre aspect de ces sites tiers. L'inclusion de liens vers des sites tiers n'implique aucune approbation de leur contenu par CMR BAT.

La création de liens hypertextes vers le Site est soumise à l'autorisation préalable et écrite de CMR BAT. En tout état de cause, CMR BAT se réserve le droit de demander la suppression de tout lien qu'elle jugerait inapproprié.`,
    },
    {
      title: "Article 8 - Responsabilités",
      content: `CMR BAT met tout en œuvre pour assurer l'exactitude et la mise à jour des informations diffusées sur le Site. Toutefois, CMR BAT ne peut garantir l'exactitude, la précision, l'exhaustivité ou l'adéquation des informations mises à disposition sur le Site.

Les informations présentes sur le Site sont fournies à titre indicatif et ne constituent en aucun cas un conseil professionnel ou une offre contractuelle. L'utilisateur est seul responsable de l'utilisation qu'il fait des informations fournies.

CMR BAT ne saurait être tenue responsable des dommages directs ou indirects résultant de l'utilisation du Site, des interruptions, bugs, erreurs ou omissions, de l'accès ou de l'impossibilité d'accéder au Site, de la diffusion de virus ou de l'utilisation frauduleuse des informations fournies par l'utilisateur.`,
    },
    {
      title: "Article 9 - Modifications",
      content: `CMR BAT se réserve le droit de modifier, à tout moment et sans préavis, les présentes CGU, le Site, son contenu, ses fonctionnalités ou les services proposés.

Les modifications entrent en vigueur dès leur publication en ligne. L'utilisation continue du Site vaut acceptation des nouvelles CGU.`,
    },
    {
      title: "Article 10 - Durée et résiliation",
      content: `Les présentes CGU sont conclues pour une durée indéterminée.

CMR BAT se réserve le droit de suspendre ou résilier l'accès au Site, sans préavis ni indemnité, à l'encontre de tout utilisateur qui contreviendrait aux présentes CGU.`,
    },
    {
      title: "Article 11 - Dispositions générales",
      content: `Si une ou plusieurs dispositions des présentes CGU sont jugées invalides, les autres dispositions conserveront toute leur force et leur portée.

Le fait pour CMR BAT de ne pas se prévaloir d'une disposition ne saurait être interprété comme une renonciation à s'en prévaloir ultérieurement.

CMR BAT ne pourra être tenue responsable en cas de force majeure.`,
    },
    {
      title: "Article 12 - Droit applicable et juridiction compétente",
      content: `Les présentes CGU sont régies par le droit français.

En cas de litige et à défaut de règlement amiable, les tribunaux compétents seront ceux du ressort du siège social de CMR BAT, soit le Tribunal Judiciaire de Versailles.`,
    },
  ];

  return (
    <Box sx={{ position: "relative", backgroundColor: palette.background, overflow: "hidden", py: { xs: 8, md: 12 } }}>
      {/* Floating circles */}
      <FloatingCircle size={120} x="5%" y="10%" />
      <FloatingCircle size={80} x="80%" y="20%" />
      <FloatingCircle size={100} x="50%" y="75%" />

      <Container maxWidth="lg">
        {/* Breadcrumb */}
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
          sx={{ mb: 4 }}
        >
          <Link underline="hover" color={palette.primary} href="/centreAssistance">
            Centre d’assistance
          </Link>
          <Typography color={palette.textSoft}>Conditions Générales d’Utilisation</Typography>
        </Breadcrumbs>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Typography variant="h3" fontWeight={900} color={palette.primary} mb={2} align="center">
            Conditions Générales d’Utilisation
          </Typography>
          <Typography variant="h6" color={palette.textSoft} mb={6} align="center">
            Retrouvez ici l’ensemble des règles d’utilisation du site CMR BAT
          </Typography>
        </motion.div>

        {/* CGU Sections */}
        <Stack spacing={4}>
          {cguSections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Paper
                sx={{
                  p: { xs: 3, md: 5 },
                  borderRadius: 4,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
                  background: `linear-gradient(135deg, ${palette.section} 0%, ${palette.primarySoft}11 100%)`,
                }}
              >
                <Typography variant="h5" fontWeight={700} mb={2} color={palette.primary}>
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
