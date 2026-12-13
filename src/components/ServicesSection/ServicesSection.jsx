import { useEffect, useRef } from "react";
import "./ServicesSection.css";

const TAGLINE = "Websites that bring in bookings, and an inbox you can actually keep up with. For tour operators and local service businesses.";

// The first four are the main lane: a site that sells, and bookings and
// messages that stop slipping through. Brand and care support that work.
const SERVICES = [
    {
        name: "LAUNCH PAGE",
        description: "One page for a tour, a service or a new season. It shows people what they get, why they should pick you, and how to book or ask, all in the first few seconds on a phone.",
        techs: ["MORE BOOKINGS /", "CLEAR OFFER /", "FOUND ON GOOGLE /", "BUILT FOR PHONES /"],
    },
    {
        name: "TOUR SITE",
        description: "A full site for businesses with more than one tour or service. Each one gets its own page that can rank on Google, with photos, what's included, where to meet and a way to book. Fast on mobile, and easy for you to update.",
        techs: ["A PAGE PER TOUR /", "SEARCH READY /", "ENGLISH + SPANISH /", "BOOK FROM ANY PAGE /"],
    },
    {
        name: "BOOK DIRECT",
        description: "Customers pick a date, pay and get their confirmation on their own, even at 11pm from another time zone. Every direct booking is one you don't pay an OTA commission on. A Puerto Rico tour company I built for went from no website to 100+ bookings in four months.",
        techs: ["ONLINE PAYMENTS /", "SELF-SERVE BOOKING /", "NO OTA COMMISSION /", "100+ BOOKINGS /"],
    },
    {
        name: "INBOX CLEANUP",
        description: "Bookings and questions spread across email, WhatsApp, partner sites and a spreadsheet? I start with a short workflow audit, map where things get lost, and fix the worst gaps first. A custom booking system or CRM can come later as a second phase, scoped from what the audit shows. For one tour operator that work took about 20 hours a month of manual entry off the schedule.",
        techs: ["WORKFLOW AUDIT /", "ONE PLACE FOR BOOKINGS /", "FEWER MISSED MESSAGES /", "CRM AS PHASE TWO /"],
    },
    {
        name: "BRAND TO WEB",
        description: "Need a look before you need a site? Bring your own identity, or I design one first, like the Cajamarca.com brand. On some projects I team up with brand designer Janyerlyn Morales.",
        techs: ["FIRST IMPRESSION /", "TRUST /", "ONE LOOK EVERYWHERE /", "EASY TO BOOK /"],
    },
    {
        name: "WEBSITE CARE",
        description: "I stay on after launch. Hosting, backups, security, updates, small fixes and up to an hour of content changes a month, like new tours, seasonal prices or holiday hours, plus a short report on how the site is doing. The first 30 days after launch are on me, free. After that, Website Care is a monthly subscription, from $49 a month.",
        techs: ["ALWAYS ONLINE /", "MONTHLY REPORT /", "SEASONAL UPDATES /", "FIRST 30 DAYS FREE /"],
    },
];

function ServiceBlock({ service }) {
    return (
        <div className="service-block">
            <span className="wipe-wrap service-name">
                <span className="wipe-base" aria-hidden="true">{service.name}</span>
                <span className="wipe-fill scroll-fill">{service.name}</span>
            </span>

            {service.description && (
                <span className="wipe-wrap service-description-wipe">
                    <p className="wipe-base" aria-hidden="true">{service.description}</p>
                    <p className="wipe-fill scroll-fill">{service.description}</p>
                </span>
            )}

            <div className="service-techs">
                {service.techs.map((tech, ti) => (
                    <span key={ti} className="wipe-wrap service-tech">
                        <span className="wipe-base" aria-hidden="true">{tech}</span>
                        <span className="wipe-fill scroll-fill">{tech}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

function ServicesSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const fills = Array.from(section.querySelectorAll(".scroll-fill"));

        let ticking = false;
        function update() {
            const vh = window.innerHeight;
            fills.forEach((fill) => {
                const base = fill.previousElementSibling;
                if (!base) return;
                const rect = base.getBoundingClientRect();
                const center = rect.top + rect.height * 0.5;
                const start = vh * 0.92;
                const end = vh * 0.5;
                const progress = Math.min(1, Math.max(0, (start - center) / (start - end)));
                fill.style.clipPath = `inset(0 ${Math.round((1 - progress) * 100)}% 0 0)`;
            });
            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        update();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <section className="services-section" id="services" ref={sectionRef}>
            <div className="section-label-vertical">SERVICES</div>
            <div className="services-body">
                <p className="services-eyebrow mono">What I do for you</p>

                {/* Moved out of the hero: this is where a visitor is actually
                    asking what the studio does. Wipes in like the rest. */}
                <span className="wipe-wrap services-intro">
                    <p className="wipe-base" aria-hidden="true">{TAGLINE}</p>
                    <p className="wipe-fill scroll-fill">{TAGLINE}</p>
                </span>
                <div className="services-list">
                    {SERVICES.map((service, si) => (
                        <ServiceBlock key={si} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;
