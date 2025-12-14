import {
  FaSprayCan,
  FaPalette,
  FaPrint,
  FaCoffee,
  FaLayerGroup,
  FaTiktok,
} from "react-icons/fa"; // Font Awesome

import PhotoBanner from "../assets/img/photo-banner.webp";
import PhotoProfile from "../assets/img/photo-profile.webp";

export const Perfil = {
  name: "Abismo3D",
  bio: "Do zero ao 3D. Acompanhe minha jornada! 👇",
  photoBanner: PhotoBanner,
  photoProfile: PhotoProfile,
};

export const Links = [
  {
    id: 1,
    text: "Filamentos PLA Outlets (+ Barato)",
    url: "https://www.google.com",
    icon: <FaLayerGroup />,
    classStyle: "filamento-bg",
  },
  {
    id: 2,
    text: "Filamentos PLA Premium",
    url: "https://www.google.com",
    icon: <FaLayerGroup />,
    classStyle: "filamento-bg",
  },
  {
    id: 3,
    text: "Kit de Pintura (Canetas)",
    url: "https://www.google.com",
    icon: <FaPalette />,
    classStyle: "kit-pintura-bg",
  },
  {
    id: 4,
    text: "Kit de Primer + Verniz (Spray)",
    url: "https://www.google.com",
    icon: <FaSprayCan />,
    classStyle: "kit-primer-verniz-bg",
  },
  {
    id: 5,
    text: "Minha impressora",
    url: "https://www.google.com",
    icon: <FaPrint />,
    classStyle: "impressora-bg",
  },
  {
    id: 6,
    text: "TikTok (@abismo3d)",
    url: "https://www.google.com",
    icon: <FaTiktok />,
    classStyle: "tiktok-bg",
  },
  {
    id: 7,
    text: "Apoie o Abismo 3D 💜",
    url: "https://www.google.com",
    icon: <FaCoffee />,
    classStyle: "buy-coffee-bg",
  },
];
