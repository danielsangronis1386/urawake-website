// One source for the homepage FAQ and its FAQPage schema, so the answers a
// visitor reads and the answers Google is handed can never drift apart.
// Every answer here is backed by the estimator, a case study, or Why Us.
const FAQ = [
    {
        q: "How much does a website cost?",
        a: "Less than you'd think upfront. You pay a small one-time setup, then a monthly plan that keeps the site running. A page for a single tour is $350 setup and $49 a month, a full tour site $650 and $99 a month, and a site with online booking and payments $950 and $149 a month. Custom booking systems and CRMs start at $1,500, but they're a second phase: I scope them after your site is live or after a short workflow audit, so the price fits the real job instead of a guess. The estimator below gives you a ballpark in five questions. The final quote comes after a quick call.",
    },
    {
        q: "Why not just use FareHarbor, Bokun or Peek?",
        a: "Those platforms work, and if you already use one I can build your site around it. The difference is who owns the sale. Booking platforms usually take a fee on every booking, from you or from your traveller, and the checkout looks like theirs, not yours. With a booking system I build, payments go straight to your own Stripe account with no per-booking cut from me (only Stripe's standard card fee), the customer list stays yours, and the dashboard and CRM work the way your operation does. At a few hundred bookings a year, those per-booking fees can add up to more than the build itself.",
    },
    {
        q: "How long does it take?",
        a: "A tour page or a small tour site can be done within a month, so plan it before your busy season. Bigger builds take longer: the Eliot's Adventures website and CRM took four months, and the ToursToDo website took about three.",
    },
    {
        q: "Do you keep working on it after launch?",
        a: "Yes, if you want me to. The first 30 days after launch are free. After that, Website Care is an optional monthly subscription that covers hosting, backups, security, updates, small fixes, up to an hour of content changes and a monthly report. I still maintain the booking systems I built for past clients.",
    },
    {
        q: "Can it connect to the tools I already use?",
        a: "Yes. My builds take payments through Stripe, send email through SendGrid and Gmail, and connect to booking platforms like FareHarbor and Bokun. One of them turns Airbnb and Viator confirmation emails into bookings automatically, so nothing has to be copied by hand.",
    },
    {
        q: "Do you only work with tourism businesses?",
        a: "Tour and activity operators come first, and every project I've shipped so far is in travel, so I already know booking flows, OTA confirmation emails, digital waivers and seasonal rushes. I also take on local service businesses with the same problem: customers who book or ask online, and messages that get lost between email, WhatsApp and a spreadsheet.",
    },
    {
        q: "Do you work with clients outside Los Angeles?",
        a: "Yes, across the US and internationally. I'm based in Los Angeles, my projects so far are in Puerto Rico and Peru, and the whole project runs remotely over calls and email, in English or Spanish.",
    },
];

export function faqSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    };
}

export default FAQ;
