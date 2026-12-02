import { useEffect, useRef } from "react";
import "./ServicesSection.css";

const TAGLINE = "Websites that turn travellers into bookings, and keep doing it after launch.";

const SERVICES = [
    {
        name: "LAUNCH PAGE",
        description: "One page for a tour, an experience or a new season. It shows travellers what they'll do, why they should go with you, and how to lock in a date, all in the first few seconds on a phone.",
        techs: ["MORE BOOKINGS /", "CLEAR OFFER /", "FOUND ON GOOGLE /", "BUILT FOR PHONES /"],
    },
    {
        name: "TOUR SITE",
        description: "A full site for operators with more than one trip. Every tour gets its own page that can rank on Google, with photos, what's included, meeting point and a way to book.",
        techs: ["A PAGE PER TOUR /", "SEARCH READY /", "ENGLISH + SPANISH /", "BOOK FROM ANY PAGE /"],
    },
    {
        name: "BOOK DIRECT",
        description: "Travellers pick a date, pay and get their confirmation on their own, even at 11pm from another time zone. Every direct booking is one you don't pay an OTA commission on. A Puerto Rico tour company we built for went from no website to 100+ bookings in four months.",
        techs: ["ONLINE PAYMENTS /", "SELF-SERVE BOOKING /", "NO OTA COMMISSION /", "100+ BOOKINGS /"],
    },
    {
        name: "BOOKING CRM",
        description: "Bookings from your site and every travel partner, like Viator and Airbnb, in one place instead of a pile of inboxes and a spreadsheet. Confirmation emails turn into bookings on their own, waivers get signed online, and follow-ups go out without you. For one tour operator it took about 20 hours a month of manual work off the schedule.",
        techs: ["ALL BOOKINGS IN ONE PLACE /", "DIGITAL WAIVERS /", "~20 HRS A MONTH SAVED /", "AUTO FOLLOW-UPS /"],
    },
    {
        name: "BRAND TO WEB",
        description: "A site that feels like the trip and earns a traveller's trust at first glance. Bring your own identity, or build one with Janyerlyn first.",
        techs: ["FIRST IMPRESSION /", "TRUST /", "ONE LOOK EVERYWHERE /", "EASY TO BOOK /"],
    },
    {
        name: "WEBSITE CARE",
        description: "We stay on after launch. Hosting, backups, security, updates, small fixes and up to an hour of content changes a month, like new tours, seasonal prices or holiday hours, plus a short report on how the site is doing. Every build includes a 30-day warranty.",
        techs: ["ALWAYS ONLINE /", "MONTHLY REPORT /", "SEASONAL UPDATES /", "30-DAY WARRANTY /"],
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
                <p className="services-eyebrow mono">What we do for you</p>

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
