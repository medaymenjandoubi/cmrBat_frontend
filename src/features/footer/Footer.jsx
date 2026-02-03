// Footer.jsx
import {
  Box,
  Stack,
  Typography,
  IconButton,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { Visa, Mastercard, Amex, Applepay, Googlepay } from "react-pay-icons";

const palette = {
  primary: "#1E40AF",
  slate: "#475569",
  slateLight: "#CBD5E1",
  footerBg: "#F1F5F9",
};

export const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const columnBorder = !isMobile
    ? { borderRight: `1px solid ${palette.slateLight}`, pr: 3 }
    : {};

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: palette.footerBg,
        borderTop: `1px solid ${palette.slateLight}`,
        px: { xs: 2, md: 6 },
        pt: 6,
        pb: 3,
      }}
    >
      {/* ONE ROW – 4 COLUMNS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr 1fr 1fr",
          gap: 4,
          mb: 4,
        }}
      >
        {/* COLUMN 1 – LOGO / CONTACT / SOCIAL */}
        <Stack spacing={1.5} sx={columnBorder}>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                backgroundColor: palette.primary,
                color: "#fff",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              CB
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: 18, color: palette.slate }}>
              CMR BAT
            </Typography>
          </Stack>

          <Typography sx={{ fontSize: 14, color: palette.slate }}>
            Construction, rénovation et finitions professionnelles.
          </Typography>

          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <LocationOnIcon fontSize="small" sx={{ color: palette.primary }} />
              <Typography fontSize={14}>
                {process.env.REACT_APP_BASE_ADRESS}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <EmailIcon fontSize="small" sx={{ color: palette.primary }} />
              <Typography fontSize={14}>
                {process.env.REACT_APP_BASE_MAIL}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <PhoneIcon fontSize="small" sx={{ color: palette.primary }} />
              <Typography fontSize={14}>
                {process.env.REACT_APP_BASE_NUMBER}
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton sx={{ color: palette.primary }}>
              <FacebookIcon />
            </IconButton>
            <IconButton sx={{ color: palette.primary }}>
              <InstagramIcon />
            </IconButton>
            <IconButton sx={{ color: palette.primary }}>
              <LinkedInIcon />
            </IconButton>
          </Stack>
        </Stack>

        {/* COLUMN 2 – À PROPOS */}
        <Stack spacing={1} sx={columnBorder}>
          <Typography fontWeight={700} fontSize={16} color={palette.slate}>
            À propos
          </Typography>

          {[
            { label: "Qui sommes-nous", path: "/about" },
            { label: "Nos services", path: "/services" },
          ].map((item) => (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                fontSize: 14,
                cursor: "pointer",
                "&:hover": { color: palette.primary },
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Stack>

        {/* COLUMN 3 – LIENS UTILES */}
        <Stack spacing={1} sx={columnBorder}>
          <Typography fontWeight={700} fontSize={16} color={palette.slate}>
            Liens utiles
          </Typography>

          {[
            { label: "Contact", path: "/contact" },
            { label: "Connexion", path: "/login" },
          ].map((item) => (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                fontSize: 14,
                cursor: "pointer",
                "&:hover": { color: palette.primary },
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Stack>

        {/* COLUMN 4 – MENTIONS + PAYMENTS */}
        <Stack spacing={1.5}>
          <Typography fontWeight={700} fontSize={16} color={palette.slate}>
            Mentions légales
          </Typography>

          {[
            { label: "Conditions générales de vente", path: "/conditionsVentes" },
            { label: "Conditions d’utilisation", path: "/conditionsUtilisation" },
            { label: "Politique de confidentialité", path: "/politiquesConfidentialité" },
            { label: "Mentions légales", path: "/MentionsLegales" },

          ].map((item) => (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                fontSize: 14,
                cursor: "pointer",
                "&:hover": { color: palette.primary },
              }}
            >
              {item.label}
            </Typography>
          ))}

          <Stack direction="row" spacing={1}>
            {[Visa, Mastercard, Amex, Applepay, Googlepay].map((Icon, i) => (
              <Box
                key={i}
                sx={{
                  backgroundColor: "#fff",
                  borderRadius: 1,
                  p: 0.4,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                }}
              >
                <Icon style={{ width: 36, height: 22 }} />
              </Box>
            ))}
          </Stack>
        </Stack>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography fontSize={13} textAlign="center" color={palette.slate}>
        © CMR BAT {new Date().getFullYear()} — Tous droits réservés.
      </Typography>
    </Box>
  );
};
