// One source for the homepage FAQ and its FAQPage schema, so the answers a
// visitor reads and the answers Google is handed can never drift apart.
// Every answer here is backed by the estimator, a case study, or Why Us.
const FAQ = [
    {
        q: "How much does a website cost?",
        a: "Less than you'd think upfront. You pay a small one-time setup, then a monthly plan that keeps the site running. A page for a single tour is $350 setup and $49 a month, a full tour site $650 and $99 a month, and a site with online booking and payments $950 and $149 a month. Booking CRMs and custom systems start at $1,500 and $199 a month. The estimator below gives you a ballpark in five questions. The final quote comes after a quick call.",
    },
    {
        q: "Why not just use FareHarbor, Bokun or Peek?",
        a: "Those platforms work, and if you already use one we can build your site around it. The difference is who owns the sale. Booking platforms usually take a fee on every booking, from you or from your traveller, and the checkout looks like theirs, not yours. With a booking system we build, payments go straight to your own Stripe account with no per-booking cut from us (only Stripe's standard card fee), the customer list stays yours, and the dashboard and CRM work the way your operation does. At a few hundred bookings a year, those per-booking fees can add up to more than the build itself.",
    },
    {
        q: "How long does it take?",
        a: "A tour page or a small tour site can be done within a month, so plan it before your busy season. Bigger builds take longer: the Eliot's Adventures website and CRM took four months, and the ToursToDo website took about three.",
    },
    {
        q: "Do you keep working on it after launch?",
        a: "Yes, if you want us to. Website Care is an optional monthly plan that covers hosting, backups, security, updates, small fixes, up to an hour of content changes and a monthly report. We still maintain the booking systems we built for our clients.",
    },
    {
        q: "Can it connect to the tools I already use?",
        a: "Yes. Our builds take payments through Stripe, send email through SendGrid and Gmail, and connect to booking platforms like FareHarbor and Bokun. One of them turns Airbnb and Viator confirmation emails into bookings automatically, so nothing has to be copied by hand.",
    },
    {
        q: "Do you only work with tourism businesses?",
        a: "Yes, tourism is our focus: tour and activity operators, destination and travel-guide sites, and the hospitality businesses around them. Every project we have shipped is in travel, so we already know booking flows, OTA confirmation emails, digital waivers, seasonal traffic and travellers who book in two languages.",
    },
    {
        q: "Do you work with clients outside Los Angeles?",
        a: "Yes, across the US and internationally. We're based in Los Angeles, our projects so far are in Puerto Rico and Peru, and the whole project runs remotely over calls and email, in English or Spanish.",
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
