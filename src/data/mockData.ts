export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  surface: number;
  rooms: number;
  type: string;
  image: string;
  exclusive: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Annonces", href: "#annonces" },
  { label: "Comment ca marche", href: "#fonctionnement" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Contact", href: "#contact" },
];

export const properties: Property[] = [
  {
    id: 1,
    title: "Maison de charme avec jardin",
    location: "Lyon 6e, Rhone",
    price: "485 000",
    surface: 145,
    rooms: 5,
    type: "Maison",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    exclusive: true,
  },
  {
    id: 2,
    title: "Appartement lumineux centre-ville",
    location: "Bordeaux, Gironde",
    price: "312 000",
    surface: 78,
    rooms: 3,
    type: "Appartement",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    exclusive: false,
  },
  {
    id: 3,
    title: "Villa contemporaine avec piscine",
    location: "Aix-en-Provence, Bouches-du-Rhone",
    price: "890 000",
    surface: 210,
    rooms: 6,
    type: "Villa",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    exclusive: true,
  },
  {
    id: 4,
    title: "Loft industriel renove",
    location: "Paris 11e, Ile-de-France",
    price: "625 000",
    surface: 95,
    rooms: 2,
    type: "Loft",
    image: "https://images.unsplash.com/photo-1605276374104-dee2d0b3a882?w=800&q=80",
    exclusive: true,
  },
  {
    id: 5,
    title: "Maison familiale avec terrasse",
    location: "Nantes, Loire-Atlantique",
    price: "398 000",
    surface: 120,
    rooms: 4,
    type: "Maison",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    exclusive: false,
  },
  {
    id: 6,
    title: "Penthouse vue panoramique",
    location: "Nice, Alpes-Maritimes",
    price: "1 250 000",
    surface: 165,
    rooms: 4,
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    exclusive: true,
  },
];

export const stats: Stat[] = [
  { label: "Annonces actives", value: 2847, suffix: "+" },
  { label: "Agents verifies", value: 412, suffix: "+" },
  { label: "Ventes conclues", value: 1560, suffix: "+" },
  { label: "Villes couvertes", value: 89, suffix: "" },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marie Dupont",
    role: "Vendeuse particuliere",
    quote:
      "J ai vendu mon appartement en 3 semaines sans mandat exclusif. Les agents etaient professionnels et la messagerie integree m a fait gagner un temps precieux.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    id: 2,
    name: "Thomas Leroy",
    role: "Agent immobilier",
    quote:
      "L acces aux annonces exclusives de particuliers est un vrai game-changer. Mon abonnement Pro se rentabilise des le premier mandat signe.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
  },
  {
    id: 3,
    name: "Sophie Martin",
    role: "Vendeuse particuliere",
    quote:
      "Interface intuitive, depôt d annonce en quelques minutes. J ai recu 5 demandes de visite la premiere semaine. Je recommande vivement.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
  },
];

export const pricingPlans = [
  {
    name: "Freemium",
    price: "0",
    period: "/ mois",
    description: "Decouvrez la plateforme",
    features: [
      "5 annonces consultables par jour",
      "Profil agent basique",
      "Messagerie limitee",
    ],
    highlighted: false,
  },
  {
    name: "Pro Agent",
    price: "49",
    period: "/ mois",
    description: "Acces illimite aux annonces",
    features: [
      "Annonces exclusives illimitees",
      "Generation de documents",
      "Vitrine agent premium",
      "Support prioritaire",
    ],
    highlighted: true,
  },
  {
    name: "Vendeur",
    price: "0",
    period: " toujours",
    description: "Publiez sans engagement",
    features: [
      "Depot d annonce gratuit",
      "Messagerie avec agents",
      "Gestion des visites",
      "Aucun mandat requis",
    ],
    highlighted: false,
  },
];
