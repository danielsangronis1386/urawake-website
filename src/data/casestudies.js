const CASE_STUDIES = [
    {
        // Every claim here was checked against the cajamarca-com and
        // cajamarca-crm repositories (code, docs, test suite) on 2026-11-30.
        // Still to add once measured: Lighthouse scores, pages indexed, monthly
        // visitors (Search Console / Analytics).
        slug: "cajamarca",
        // Real dates. Fed to JSON-LD; never derive these from prose.
        dateStarted: "2026-02-15",
        datePublished: "2026-11-30",
        dateModified: "2026-11-30",
        // "Cajamarca.com" is one unbreakable word at hero size and its ".com"
        // ran off the page; the full domain stays in metaTitle and liveUrl.
        title: "Cajamarca",
        titleLabelWords: 0,
        metaTitle: "Cajamarca.com: The Work | Travel Guide, CMS & Tour Booking | URAWAKE",
        metaDescription: "How Daniel Sangronis of URAWAKE built Cajamarca.com: a brand identity designed from scratch, a bilingual travel guide to Cajamarca, Peru, a CMS the client edits, and tour booking with card payments.",
        subtitle: "A bilingual travel guide to Cajamarca, Peru, the CMS the client runs it with, and a tour booking system with card payments.",
        industry: "Destination Tourism",
        location: "Cajamarca, Peru",
        duration: "Site from Feb 2026, booking system from Sep 2026",
        liveUrl: "https://cajamarca.com/",
        stack: ["React", "Vite", "React Router v7", "Vercel Functions", "PostgreSQL", "Stripe", "Node.js", "Express", "Prisma"],
        sections: [
            {
                heading: "The client",
                body: `Cajamarca.com is a travel guide to Cajamarca, a city in the northern Andes of Peru, written for people planning a visit in English and in Spanish.

The client had three needs: a guide that could stand next to the other city and destination .com sites, a way to keep it up to date without a developer, and a way to sell local tours online without taking money for trips an operator could not run.`,
            },
            {
                heading: "What I delivered",
                body: `A brand identity I designed from scratch, plus design and development of a bilingual travel guide, a CMS so the client edits it without a developer, and a tour booking system with operator confirmation and card payments.`,
            },
            {
                heading: "The site",
                body: `19 landmark guides, plus pages for things to do, food, history, lodging, getting there, and a travel blog, in English and Spanish.

71 pages are prerendered to static HTML, so every route loads fast and search engines read the full content.`,
            },
            {
                heading: "The brand",
                body: `Cajamarca.com started without a visual identity, so the first job was designing one. I designed it myself, from scratch: concepts, logo and the full icon system.

The mark is a pair of vicuñas drawn in a single continuous line, taken from the pre-Columbian ceramics of Cajamarca, set over a wordmark in SFC La Pura. Around it sit three graphic devices from the region's ceramics and petroglyphs (the volute, the water flow and the bubble mark), which also combine into a repeating pattern, plus a palette of ochre, clay red, turquoise, black and off-white. A banner pair and an email template are drawn from the same set. The site, the booking pages and the emails all speak in that one visual language.`,
            },
            {
                heading: "The CMS",
                body: `The client signs in, edits pages and writes posts. Every save is committed to the repository and published through the normal build, so each edit has a history.

Posts with a future date stay off the site and out of the sitemap until that day.

The client writes in English and a translation step produces the Spanish. The human translations that already existed were preserved, and a pre-release check blocks any deploy where a Spanish page has fallen behind its English version.`,
            },
            {
                heading: "The booking system",
                body: `Travelers pay by card and the amount is held, not charged. The operator gets a link on their phone to confirm or reject the booking. A confirmation captures the payment; a rejection or a missed deadline releases the hold and returns the seats.

Failed Stripe calls are retried automatically and flagged in the admin panel as "needs attention", so no booking stays stuck.

The admin panel covers suppliers, bookings, payouts in USD and PEN, and the margin on every booking. Travelers sign their waiver on a page that embeds their drawn signature in the PDF.

A demo mode runs on seeded data with test-card instructions and is kept out of search engines, so the client can try the whole flow without real charges.`,
            },
            {
                heading: "Results",
                body: `Cajamarca.com is live, and the client runs the CMS on their own.

More than 680 commits since February 2026 across the site and the booking platform.

201 automated tests on the booking platform, covering the confirm, reject and expire flows and recovery from Stripe failures. The booking flow has been verified end to end in Stripe test mode.`,
            },
        ],
    },
    {
        slug: "eliots-adventures",
        // Real dates. Fed to JSON-LD; never derive these from prose.
        dateStarted: "2026-02-01",
        dateCompleted: "2026-06-30",
        datePublished: "2026-06-22",
        dateModified: "2026-08-09",
        title: "Eliot's Adventures",
        titleLabelWords: 0,
        metaTitle: "Eliot's Adventures: The Work | Full-Stack Tour Booking System | URAWAKE",
        metaDescription: "How URAWAKE built the brand identity, tour booking website and CRM for a Puerto Rico tour operator. 100+ bookings, ~20 hours/month automated, from zero online presence.",
        subtitle: "From zero online presence to a fully operational tour booking system in 4 months.",
        industry: "Tourism & Hospitality",
        location: "Puerto Rico",
        duration: "4 months (Feb to Jun 2026)",
        liveUrl: "https://www.eliotsadventures.com/",
        stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Stripe", "Gmail API", "Heroku", "PDFKit"],
        metrics: [
            { label: "Bookings in first 4 months", value: "100+" },
            { label: "Unique customers", value: "100+" },
            { label: "Hours/month automated", value: "~20" },
            { label: "Waivers digitized", value: "130+" },
            { label: "Commits", value: "389" },
        ],
        sections: [
            {
                heading: "The client",
                body: `Eliot's Adventures is a husband-and-wife tour operation in Puerto Rico with over 15 years of local expertise. They run guided tours, airport and cruise port transfers, and ferry taxi services across the island. Before this project, every booking came in through a phone call or a WhatsApp message, manually tracked, manually followed up, manually collected.

They had no website, no logo, no online booking system, and no way to take a payment online. Everything ran on the owners' memory and their phones.`,
            },
            {
                heading: "The problem",
                body: `The manual process had a ceiling. Every new booking required a back-and-forth conversation to confirm details, collect payment information, and send a waiver. Tour listings existed only as photos shared on Instagram. Airbnb and Viator bookings had to be read from confirmation emails and manually entered into a spreadsheet.

There was no customer history, no analytics, no way to know which tours were driving revenue, which customers were repeat visitors, or how many waivers were still unsigned the morning of a tour.

The business was working. The system holding it together was not.`,
            },
            {
                heading: "The brand",
                body: `Before any code, the business needed a face. I brought in brand designer Janyerlyn Morales, and together we created the Eliot's Adventures brand identity from scratch, starting with the logo, and carried it through the website, the CRM, the waivers and the PDF quotes, so every touchpoint a customer sees looks like the same company.`,
            },
            {
                heading: "What I built",
                body: `On top of the new brand I built two connected systems: a public-facing website and an internal CRM, both designed from scratch.

The public website launched with 9 fully detailed tour pages, each with pricing, itineraries, photos, and reviews. Customers can book and pay directly through Stripe. Airport, cruise port, and ferry transfers are bookable the same way. Digital waivers are sent via QR code and completed online before the tour date. An SEO-optimized blog drives organic traffic. The site is prerendered for performance and includes full structured data.

The admin CRM is where the real automation lives. The booking calendar shows the full lifecycle of every reservation: confirmed, cancelled, rescheduled, no-show, paid. Customer profiles track history and notes across every interaction. A Gmail inbox syncs every 5 minutes and parses incoming emails automatically. When an Airbnb or Viator confirmation arrives, a booking is created in the system. When a cancellation arrives, it is cancelled. What used to take 15 minutes of manual entry now takes zero.

Staff accounts with JWT authentication let multiple team members access the system. Booking analytics give the owners a live view of their business. Promo codes, quote generation with PDF export, and a waiver tracking dashboard round out the platform.`,
            },
            {
                heading: "The results",
                body: `In the first four months in production, the platform handled over 100 bookings from more than 100 unique customers, all processed online, all paid through Stripe, none requiring a phone call to confirm.

The manual time savings are real. With dozens of bookings per month at an estimated 15 minutes of manual intake, follow-up, and entry each, the automation accounts for roughly 20 hours per month returned to the owners. Airbnb and Viator email parsing and automatic waiver collection add further savings that are harder to quantify but immediately visible in their day-to-day.

The business went from no logo and zero online presence to a recognizable brand and a fully operational booking system in 4 months.`,
            },
            {
                heading: "Key integrations",
                body: `Stripe handles all payment processing for tour bookings and transfers. Gmail API powers the inbox sync that auto-creates and auto-cancels bookings from Airbnb and Viator emails. PDFKit generates quote PDFs on demand. QR codes are generated dynamically for each waiver and tracked through completion. The entire backend runs on Heroku with a PostgreSQL database managed through Prisma.`,
            },
        ],
    },
    {
        slug: "eliots-crm",
        // Real dates. Fed to JSON-LD; never derive these from prose.
        dateStarted: "2026-02-01",
        dateCompleted: "2026-06-30",
        datePublished: "2026-06-22",
        dateModified: "2026-08-09",
        title: "Eliot's Adventures CRM",
        titleLabelWords: 2,
        metaTitle: "Eliot's Adventures CRM: The Work | Custom Booking & Operations Platform | URAWAKE",
        metaDescription: "How URAWAKE built the internal operations platform behind Eliot's Adventures: Gmail inbox parsing, automatic Airbnb and Viator booking creation, waiver tracking, and a full booking calendar.",
        subtitle: "The operations engine behind the booking system. Gmail parsing, automated booking creation, waiver dashboard, and full customer history in one platform.",
        industry: "Tourism & Hospitality",
        location: "Puerto Rico",
        duration: "4 months (Feb to Jun 2026)",
        liveUrl: null,
        stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Gmail API", "PDFKit", "JWT", "Heroku"],
        sections: [
            {
                heading: "The client",
                body: `Eliot's Adventures is a husband-and-wife tour operation in Puerto Rico. While the public website handles customer bookings and payments, the internal side of the business ran entirely on the owners' phones and memory.

Every confirmation email from Airbnb and Viator had to be read manually, copied into a spreadsheet, and tracked by hand. Waivers were physical paper. There was no customer history, no analytics, no way to know what was happening in the business without asking someone directly.`,
            },
            {
                heading: "The problem",
                body: `The manual intake process was the bottleneck. A booking from Airbnb arrives as a confirmation email. Someone reads it, extracts the details, creates a record, follows up with the customer, sends a waiver, tracks whether it came back. When it cancels, someone reads that email too, finds the record, and updates it.

Multiply that by dozens of bookings a month across multiple platforms and the math breaks down. The business was handling volume that the system was not built for.`,
            },
            {
                heading: "What I built",
                body: `I built a full internal operations platform alongside the public booking site.

The booking calendar shows every reservation in real time with its full lifecycle state: confirmed, cancelled, rescheduled, no-show, paid. Staff can create, edit, and manage bookings directly. Customer profiles track history, notes, and all past interactions across every tour and transfer.

The Gmail inbox syncs every 5 minutes. When an Airbnb confirmation email arrives, a booking is created automatically. When a Viator cancellation arrives, the booking is cancelled. What used to take 15 minutes of manual entry per booking now takes zero. Staff accounts with JWT authentication allow multiple team members to access the system with their own credentials.

Waivers are generated per booking and tracked through a dedicated dashboard. Quote generation with PDF export lets the team send professional estimates in seconds. Promo codes and booking analytics give the owners a live view of revenue, occupancy, and customer behavior.`,
            },
            {
                heading: "The results",
                body: `The manual intake process is gone. Every Airbnb and Viator booking enters the system automatically. Every cancellation is handled the same way. The owners no longer spend time reading confirmation emails and copying details into a spreadsheet.

With dozens of bookings per month at roughly 15 minutes of manual intake each, the automation returns approximately 20 hours per month to the operations team. Waiver tracking moved entirely off paper. Customer history is now searchable and attached to every booking.

The CRM launched alongside the public website and handled over 100 bookings and 130 waivers in its first 4 months in production.`,
            },
        ],
    },
    {
        // DRAFT: placeholder copy so the website project has its own case study
        // to link to. Every claim here is drawn from the build itself; no
        // outcome numbers, because none have been measured yet. Daniel to
        // rewrite with the real story and results.
        slug: "tourstodo-website",
        // Real dates. Fed to JSON-LD; never derive these from prose.
        dateStarted: "2026-05-01",
        datePublished: "2026-08-09",
        dateModified: "2026-10-06",
        title: "ToursToDo PR",
        titleLabelWords: 0,
        metaTitle: "ToursToDo PR: The Work | Tour Operator Website | URAWAKE",
        metaDescription: "How URAWAKE refreshed the ToursToDo Puerto Rico brand and rebuilt its website: a React tour catalog with filters, island guide content, and a Stripe booking flow, replacing a WordPress site.",
        subtitle: "Replacing a WordPress site with a React storefront built around how travellers actually pick a tour",
        industry: "Adventure Tourism",
        location: "Puerto Rico",
        duration: "Built May to Jul 2026, launched Oct 2026",
        liveUrl: "https://tourstodopr.com/",
        stack: ["React", "Vite", "React Router v7", "CSS Modules", "Stripe", "Vercel"],
        sections: [
            {
                heading: "The client",
                body: `ToursToDo PR is an adventure tourism operator in Puerto Rico running hiking, kayak, snorkel, ATV, horseback riding, and city tours. Their public presence was a WordPress site that had grown by accretion rather than design.

The same engagement produced their internal CRM. This is the half a traveller sees.`,
            },
            {
                heading: "The problem",
                body: `A tour operator's website has one job: get a visitor from "I have three days in Puerto Rico" to a booked seat. The WordPress site made that path longer than it needed to be, and every change to it meant working around the theme rather than with it.`,
            },
            {
                heading: "The brand",
                body: `ToursToDo PR already had a logo, but no system around it. Working with brand designer Janyerlyn Morales, I retouched the logo and built a brand structure on top of it, so the new site, the CRM emails and the rest of their materials follow the same rules instead of each piece being styled on its own.`,
            },
            {
                heading: "What I built",
                body: `A React storefront built around the catalog: tours filterable by the things travellers actually decide on, island guide content that answers the questions asked before booking, an FAQ section, and a Stripe-powered booking flow.

Routing runs on React Router v7, styles are scoped per component, and the whole thing deploys to Vercel.`,
            },
        ],
    },
    {
        slug: "tourstodopr",
        // Real dates. Fed to JSON-LD; never derive these from prose.
        dateStarted: "2025-12-10",
        datePublished: "2026-06-22",
        dateModified: "2026-10-06",
        title: "ToursToDo PR CRM",
        titleLabelWords: 3,
        metaTitle: "ToursToDo PR CRM: The Work | Custom Operations Platform & Email Automation | URAWAKE",
        metaDescription: "How URAWAKE built a custom CRM from scratch for a Puerto Rico adventure tour operator. Automated bookings, drip sequences, affiliate portal, and 8 integrations in one system.",
        subtitle: "From zero infrastructure and manual Gmail replies to a fully custom CRM with automated flows, campaign engine, and affiliate portal",
        industry: "Adventure Tourism",
        location: "Puerto Rico",
        duration: "In progress, CRM in production",
        liveUrl: "https://tourstodopr.com/",
        stack: ["React 18", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "SendGrid", "Gmail IMAP", "FareHarbor", "Stripe", "Google Gemini", "Bokun", "JWT", "Render", "Netlify"],
        sections: [
            {
                heading: "The client",
                body: `ToursToDo PR is an adventure tourism operator in Puerto Rico offering hiking, kayak, snorkel, ATV, horseback riding, city tours, and more. They run a high volume of bookings through FareHarbor with no centralized system to manage customer operations, relying entirely on manual Gmail.

The business was growing. The tooling underneath it was nonexistent, fragmented, and required a person to read and respond to every single email by hand.`,
            },
            {
                heading: "The problem",
                body: `Every booking confirmation from FareHarbor arrived as an email. Every customer follow-up went out manually from Gmail. There was no centralized view of leads, customers, or subscribers as distinct groups. No automation. No drip sequences. No way to run a campaign without exporting a list and sending one by one.

The team spent a large part of every day doing by hand what the software should have been doing for them.`,
            },
            {
                heading: "What I built",
                body: `I built a full CRM from scratch, designed around how ToursToDo PR actually operates.

The system separates contacts into three independent cohorts: leads, customers, and subscribers, each with their own segmentation logic. A campaign engine lets the team build and send emails to any dynamic audience segment, with open and click tracking via pixel. A Flow Engine handles drip automation with configurable triggers: days before a tour, days after a tour, days after enrollment. Every pre and post-tour communication now runs without human intervention.

The inbox is synced via Gmail IMAP, centralizing all incoming client communication in one place. Emails are composed and refined with Google Gemini. Digital waivers are generated as PDFs with electronic signature. An affiliate portal gives partners a self-serve dashboard to track clicks and commissions without any manual reporting.

Bookings arrive via FareHarbor webhook and email parsing. Leads flow in from WordPress forms and Meta ads. Everything lives in one system with 32 data models and 8 external integrations.`,
            },
            {
                heading: "The results",
                body: `Zero manual emails go out for booking sequences. The Flow Engine handles every pre-tour and post-tour communication automatically. Three independent audience cohorts with dynamic segmentation give the team control over campaigns that did not exist before.

Eight external systems, FareHarbor, SendGrid, Gmail, Stripe, WordPress, Meta, Google Gemini, and Bokun, are consolidated into a single interface. The affiliate program runs itself. Waivers are signed digitally and stored as PDFs.

The CRM is in production. The public website moved off WordPress to React and launched in October 2026; it has its own case study.`,
            },
        ],
    },
];

export default CASE_STUDIES;
