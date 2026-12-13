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
import cjVideo from "../assets/cajamarca/walkthrough.mp4";
import cjPoster from "../assets/cajamarca/walkthrough-poster.jpg";
import eaVideo from "../assets/eliots-adventure/walkthrough.mp4";
import eaPoster from "../assets/eliots-adventure/walkthrough-poster.jpg";
import twVideo from "../assets/tourstodo-website/walkthrough.mp4";
import twPoster from "../assets/tourstodo-website/walkthrough-poster.jpg";

const PROJECTS = [
    {
        id: 4,
        slug: "cajamarca",
        title: "Cajamarca",
        subtitle: "Brand Identity + Bilingual Travel Guide + CMS + Tour Booking",
        tagline: "Brand identity from scratch, a bilingual travel guide, a CMS the client edits, and tour booking with held card payments.",
        description: "Brand identity designed from scratch by Daniel Sangronis, built around a vicuña mark taken from pre-Columbian Cajamarca ceramics, and a destination website for Cajamarca, Peru, in English and Spanish: 19 landmark guides, things to do, food, history, lodging, getting there, and a travel blog, prerendered for speed and search. A custom CMS lets the client edit pages and schedule posts without a developer. A tour booking system holds card payments until the operator confirms, with an admin panel for suppliers, payouts in USD and PEN, and signed waivers.",
        liveUrl: "https://cajamarca.com/",
        caseStudySlug: "cajamarca",
        images: [cj1, cj2, cj3, cj4],
        video: cjVideo,
        videoPoster: cjPoster,
        stack: ["React", "Vite", "React Router v7", "Vercel Functions", "PostgreSQL", "Stripe", "Node.js", "Express", "Prisma"],
    },
    {
        id: 0,
        slug: "eliots-adventures",
        title: "Eliot's Adventures",
        subtitle: "Puerto Rico Tour & Taxi Brand, Website + CRM",
        tagline: "Brand identity from scratch, website, online booking, Stripe payments and digital waivers.",
        description: "Brand identity, full website and custom CRM for a family-run Puerto Rico tour and taxi service. They had no logo, so the brand was designed from scratch with Janyerlyn Morales and carried through the site and the CRM. The public site features tour listings, travel guides, and online booking. The internal CRM manages bookings, customer records, and communications. Built to reflect 15 years of local expertise across the island.",
        liveUrl: "https://www.eliotsadventures.com/",
        caseStudySlug: "eliots-adventures",
        images: [ea1, ea2, ea3],
        video: eaVideo,
        videoPoster: eaPoster,
        stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Stripe", "Gmail API", "Heroku"],
    },
    {
        id: 1,
        slug: "tourstodo-pr",
        title: "ToursToDo PR",
        subtitle: "Brand Refresh + Tour Operator Website",
        tagline: "Logo retouch and brand structure, plus a WordPress to React rebuild with a tour catalog, filters and Stripe checkout.",
        description: "Brand refresh and public-facing website for ToursToDo Puerto Rico. The existing logo was retouched with Janyerlyn Morales and given a brand structure, then applied to the new site. Includes tour catalog with filters, island guide content, FAQ section, and Stripe-powered booking flow.",
        liveUrl: "https://tourstodopr.com/",
        caseStudySlug: "tourstodo-website",
        images: [tw1, tw2, tw3],
        video: twVideo,
        videoPoster: twPoster,
        stack: ["React", "Vite", "React Router v7", "CSS Modules", "Stripe", "Vercel"],
    },
    {
        id: 2,
        slug: "tourstodo-crm",
        title: "ToursToDo PR CRM",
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
