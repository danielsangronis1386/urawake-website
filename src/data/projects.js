import ea1 from "../assets/eliots-adventure/eliots 1.jpg";
import ea2 from "../assets/eliots-adventure/eliots 2.jpg";
import ea3 from "../assets/eliots-adventure/eliots 3.jpg";
import tw1 from "../assets/tourstodo-website/tours2do 1.jpg";
import tw2 from "../assets/tourstodo-website/tours2do 2.jpg";
import tw3 from "../assets/tourstodo-website/tours2do 3.jpg";
import crm0 from "../assets/tourstodo-crm/torstodcrm0.jpg";
import crm1 from "../assets/tourstodo-crm/torstodcrm1.jpg";
import crm2 from "../assets/tourstodo-crm/torstodcrm2.jpg";
import crm3 from "../assets/tourstodo-crm/torstodcrm3.jpg";
import crm4 from "../assets/tourstodo-crm/torstodcrm4.jpg";
import ecrm1 from "../assets/eliots-adventure/eliotscrm1.jpg";
import ecrm2 from "../assets/eliots-adventure/eliotscrm2.jpg";
import ecrm3 from "../assets/eliots-adventure/eliotscrm3.jpg";
import cj1 from "../assets/cajamarca/cajamarca 1.jpg";
import cj2 from "../assets/cajamarca/cajamarca 2.jpg";
import cj3 from "../assets/cajamarca/cajamarca 3.jpg";
import cj4 from "../assets/cajamarca/cajamarca 4.jpg";

const PROJECTS = [
    {
        id: 4,
        slug: "cajamarca",
        title: "Cajamarca",
        subtitle: "Bilingual Travel Guide + CMS",
        tagline: "English and Spanish destination guide for Cajamarca, Peru, with a CMS the client edits.",
        description: "Destination website for Cajamarca, Peru, in English and Spanish. Covers 19 landmarks, things to do, food, history, where to stay, getting there, and a travel blog. Prerendered for speed and search. Includes a custom CMS so the client can edit pages, publish posts, and schedule them without touching code.",
        liveUrl: "https://cajamarca.com/",
        caseStudySlug: "cajamarca",
        images: [cj1, cj2, cj3, cj4],
        stack: ["React", "Vite", "React Router v7", "Vercel Functions", "PostgreSQL", "Neon", "Nodemailer", "Vercel"],
    },
    {
        id: 0,
        slug: "eliots-adventures",
        title: "Eliot's Adventures",
        subtitle: "Puerto Rico Tour & Taxi Website + CRM",
        tagline: "Website, online booking, Stripe payments and digital waivers.",
        description: "Full website and custom CRM for a family-run Puerto Rico tour and taxi service. The public site features tour listings, travel guides, and online booking. The internal CRM manages bookings, customer records, and communications. Built to reflect 15 years of local expertise across the island.",
        liveUrl: "https://www.eliotsadventures.com/",
        caseStudySlug: "eliots-adventures",
        images: [ea1, ea2, ea3],
        stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Stripe", "Gmail API", "Heroku"],
    },
    {
        id: 1,
        slug: "tourstodo-pr",
        title: "ToursToDo PR",
        subtitle: "Tour Operator Website",
        tagline: "WordPress to React rebuild with a tour catalog, filters and Stripe checkout.",
        description: "Public-facing marketing website for ToursToDo Puerto Rico. Includes tour catalog with filters, island guide content, FAQ section, and Stripe-powered booking flow.",
        liveUrl: "https://tourstodopr.com/",
        caseStudySlug: "tourstodo-website",
        images: [tw1, tw2, tw3],
        stack: ["React", "Vite", "React Router v7", "CSS Modules", "Stripe", "Vercel"],
    },
    {
        id: 2,
        slug: "tourstodo-crm",
        title: "ToursToDo CRM",
        subtitle: "Internal Operations Platform",
        tagline: "Custom CRM with automated emails, campaigns and an affiliate portal.",
        description: "Custom CRM built for the ToursToDo operations team. Manages leads, bookings, customer segments, email campaigns, and affiliate tracking. Includes Gmail sync and AI-powered lead qualification.",
        images: [crm0, crm1, crm2, crm3, crm4],
        stack: ["React", "Vite", "Recharts", "Node.js", "Express", "Prisma", "PostgreSQL", "Stripe", "SendGrid", "Heroku"],
        caseStudySlug: "tourstodopr",
    },
    {
        id: 3,
        slug: "eliots-crm",
        title: "Eliot's Adventures CRM",
        subtitle: "Internal Booking & Customer Platform",
        tagline: "Custom CRM with Gmail booking import, a booking calendar and waiver tracking.",
        description: "Custom CRM built for the Eliot's Adventures operations team. Manages tour bookings, customer records, taxi requests, and communications. Includes Gmail integration and a real-time booking calendar.",
        images: [ecrm1, ecrm2, ecrm3],
        stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Gmail API", "Heroku"],
        caseStudySlug: "eliots-crm",
    },
];

export default PROJECTS;
