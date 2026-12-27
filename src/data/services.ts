import {
  Droplets,
  House,
  Settings,
  Snowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  details: string;
  icon: LucideIcon;
  imageLabel: "Product photo" | "Service photo";
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    title: "AC Installation",
    description: "Professional setup and positioning for your space.",
    details:
      "Installation of air-conditioning units with practical positioning for homes and offices.",
    icon: Snowflake,
    imageLabel: "Service photo",
    image: "./images/Installation.jfif",
    imageAlt: "Technician installing a wall-mounted air conditioner",
  },
  {
    title: "AC Repair",
    description: "Find the issue and get your cooling back on track.",
    details:
      "Identification and repair of air-conditioning problems to help restore cooling performance.",
    icon: Wrench,
    imageLabel: "Service photo",
    image: "./images/Repairing.jfif",
    imageAlt: "Technician repairing an indoor air-conditioning unit",
  },
  {
    title: "AC Maintenance",
    description: "Routine care to keep your unit clean and working well.",
    details:
      "Inspection, cleaning, and servicing of AC units to support efficient operation.",
    icon: Settings,
    imageLabel: "Service photo",
    image: "./images/Maintainance.jfif",
    imageAlt: "Two technicians servicing a wall-mounted air conditioner",
  },
  {
    title: "Gas Refill & Leak Checks",
    description: "Refrigerant refill service and careful leak inspection.",
    details:
      "Refrigerant refill services with leak detection and inspection as needed.",
    icon: Droplets,
    imageLabel: "Product photo",
    image: "./images/AC(3).jfif",
    imageAlt: "Split air-conditioning system with service pipes and refrigerant equipment",
  },
  {
    title: "Different Types of AC Units",
    description: "Help with servicing different types of air conditioners.",
    details:
      "Air-conditioning service for different types of units in homes and workplaces.",
    icon: House,
    imageLabel: "Product photo",
    image: "./images/AC(2).jfif",
    imageAlt: "Split air conditioner indoor unit and outdoor condenser",
  },
];
