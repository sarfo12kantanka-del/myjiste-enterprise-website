import { services } from "./services";

export type GalleryImage = {
  title: string;
  category: string;
  imageLabel: "Product photo" | "Service photo";
  image: string;
  alt: string;
};

export const galleryImages: GalleryImage[] = [
  ...services.map((service) => ({
    title: service.title,
    category: "AC service",
    imageLabel: service.imageLabel,
    image: service.image,
    alt: service.imageAlt,
  })),
  {
    title: "BRUHM split air conditioner",
    category: "AC unit",
    imageLabel: "Product photo",
    image: "./images/AC.jpeg",
    alt: "BRUHM split air conditioner, outdoor condenser, and remote control",
  },
  {
    title: "AC cleaning and servicing",
    category: "Cleaning & servicing",
    imageLabel: "Service photo",
    image: "./images/Servicing.jfif",
    alt: "Technician cleaning an indoor air-conditioning unit",
  },
];
