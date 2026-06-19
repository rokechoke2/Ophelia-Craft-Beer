import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://opheliacraftbeer.com",
    defaultLocale: "es",
  },
  business: {
    name: "Ophelia Craft Beer",
    legalName: "Ophelia Craft Beer",
    logoText: "Ophelia",
    logo: "/logo.jpg",
    phone: "",
    whatsapp: "",
    instagram: "opheliacraftbeer",
    menuUrl: "/menu-ophelia.pdf",
    hours: {
      es: "Miércoles a domingo, desde las 18 hs",
      en: "Wednesday to Sunday, from 6 pm",
    },
  },
  brand: {
    headingFont: "Cinzel",
    bodyFont: "Inter",
  },
  sections: ["hero", "promo", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Bar de fábrica · Cerveza artesanal",
      en: "Factory bar · Craft beer",
    },
    title: {
      es: "Cerveza artesanal, directo de la fábrica",
      en: "Craft beer, straight from the brewery",
    },
    subtitle: {
      es: "Birras de autor recién tiradas, ambiente cálido y la mejor previa. Te esperamos de miércoles a domingo desde las 18 hs.",
      en: "House-brewed beers on tap, a warm vibe and the best place to kick off the night. Open Wednesday to Sunday from 6 pm.",
    },
    ctaText: {
      es: "Ver el menú",
      en: "See the menu",
    },
    backgroundImage: "/hero.webp",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Cervezas",
      en: "Beers",
    },
    items: [],
  },
  promo: {
    eyebrow: {
      es: "El lugar",
      en: "The place",
    },
    title: {
      es: "Tu lugar para una buena birra",
      en: "Your spot for a great beer",
    },
    subtitle: {
      es: "Tanques a la vista, cerveza fresca y un ambiente que invita a quedarse hasta el último brindis. Esto es Ophelia.",
      en: "Tanks in plain sight, fresh beer and a vibe that makes you want to stay until the last toast. This is Ophelia.",
    },
    caption: {
      es: "Mirá la carta completa de cervezas y para picar.",
      en: "Check out the full beer and food menu.",
    },
    image: "/promo.webp",
  },
  about: {
    eyebrow: {
      es: "Nosotros",
      en: "About us",
    },
    title: {
      es: "Una fábrica con alma de bar",
      en: "A brewery with the soul of a bar",
    },
    body: {
      es: [
        "Ophelia nació de las ganas de hacer las cosas bien: cerveza artesanal elaborada con paciencia, ingredientes elegidos a mano y pasión por el oficio. Lo que empezó como un sueño entre amigos hoy es un bar de fábrica donde cada birra cuenta una historia.",
        "Pero acá no servimos solo cerveza: armamos un lugar para encontrarse. Mesas largas para compartir, birras recién tiradas y el clima de los que disfrutan lo que hacen. Te esperamos de miércoles a domingo para brindar juntos.",
      ],
      en: [
        "Ophelia was born from the urge to do things right: craft beer brewed with patience, hand-picked ingredients and real passion for the trade. What started as a dream among friends is today a factory bar where every beer tells a story.",
        "But we don't just pour beer here: we built a place to meet. Long tables made for sharing, freshly tapped brews and the energy of people who love what they do. We're waiting for you from Wednesday to Sunday to raise a glass together.",
      ],
    },
    highlights: [
      { value: "100%", label: { es: "Artesanal", en: "Craft" } },
      { value: "Mié–Dom", label: { es: "Cada semana", en: "Every week" } },
      { value: "18 hs", label: { es: "Abrimos", en: "Doors open" } },
    ],
    image: "/nosotros.webp",
  },
  contact: {
    title: {
      es: "Visitanos",
      en: "Visit us",
    },
    subtitle: {
      es: "De miércoles a domingo desde las 18 hs. Seguinos en Instagram para enterarte de novedades, eventos y nuevas birras.",
      en: "Wednesday to Sunday from 6 pm. Follow us on Instagram for news, events and new brews.",
    },
    whatsappMessage: {
      es: "¡Hola! Quiero hacer una consulta sobre Ophelia.",
      en: "Hi! I'd like to ask about Ophelia.",
    },
  },
  seo: {
    title: {
      es: "Ophelia Craft Beer — Cervecería y bar de fábrica",
      en: "Ophelia Craft Beer — Brewery & factory bar",
    },
    description: {
      es: "Cervecería artesanal y bar de fábrica. Birras de autor recién tiradas, para picar y buen ambiente. Abierto de miércoles a domingo desde las 18 hs.",
      en: "Craft brewery and factory bar. House-brewed beers on tap, food to share and a great vibe. Open Wednesday to Sunday from 6 pm.",
    },
    keywords: [
      "cervecería artesanal",
      "bar de fábrica",
      "cerveza artesanal",
      "craft beer",
      "Ophelia Craft Beer",
    ],
    ogImage: "/hero.webp",
  },
};
