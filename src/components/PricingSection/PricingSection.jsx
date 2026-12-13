import { useRef, useState } from "react";
import "./PricingSection.css";

// Each plan adds one thing to the one before it, so a visitor can see where
// they fit and where they can grow. Setup prices must match the projectType
// options in ContactSection/estimator.js.
// The last plan is custom work: a follow-up phase, scoped after a starter
// site or workflow audit, so it is labelled as a floor rather than a package.
const PLANS = [
    {
        name: "Tour Page",
        setup: "$350",
        forWho: "For one tour or experience",
        pitch: "One page that sells one tour and sends inquiries to your inbox.",
        includes: [
            "Photos, what's included and meeting point",
            "Inquiry form straight to your inbox",
            "Found on Google, built for phones",
        ],
    },
    {
        name: "Tour Website",
        setup: "$650",
        forWho: "For operators with several tours",
        pitch: "A full site with its own page for every tour you run.",
        includes: [
            "A page per tour, each one ready for Google",
            "Edit your own tours and prices",
            "Inquiry forms on every page",
            "Built for phones",
        ],
        featured: true,
    },
    {
        name: "Booking Website",
        setup: "$950",
        forWho: "For operators who sell on their own site",
        pitch: "Travellers book and pay on your site. You see every booking in one dashboard.",
        includes: [
            "Everything in Tour Website",
            "Booking calendar with dates and spots",
            "Online payments and deposits, no OTA commission",
            "Dashboard to confirm, cancel or refund",
            "Confirmation and reminder emails",
        ],
    },
    {
        name: "Booking + CRM",
        setup: "$1,500",
        unit: "starting at",
        forWho: "Phase two · scoped after audit",
        pitch: "When bookings and messages come in from several channels, I map how they move today, then build one system around it. Scope and price come from that audit.",
        includes: [
            "Starts with a workflow audit of your bookings and inbox",
            "Bookings from Viator, Airbnb and other partners in one place",
            "Digital waivers",
            "Customer history and automatic follow-ups",
            "Logins for your team",
        ],
    },
];

function PricingSection() {
    // On phones the grid becomes a horizontal swipe row (see the CSS);
    // the dots under it track and jump to the card in view.
    const gridRef = useRef(null);
    const [active, setActive] = useState(0);

    function cardStep(grid) {
        const card = grid.firstElementChild;
        if (!card) return 1;
        const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
        return card.getBoundingClientRect().width + gap;
    }

    function handleScroll() {
        const grid = gridRef.current;
        if (!grid) return;
        const index = Math.round(grid.scrollLeft / cardStep(grid));
        setActive(Math.min(Math.max(index, 0), PLANS.length - 1));
    }

    function goTo(index) {
        const grid = gridRef.current;
        if (!grid) return;
        grid.scrollTo({ left: index * cardStep(grid), behavior: "smooth" });
    }

    return (
        <section className="pricing-section" id="pricing" aria-labelledby="pricing-heading">
            <p className="pricing-eyebrow mono">Plans</p>
            <h2 id="pricing-heading" className="pricing-title">PRICING</h2>
            <p className="pricing-lede">
                Most projects start with a site that brings in inquiries and bookings.
                Custom booking systems and CRMs come after, once I've seen how your
                week actually runs.
            </p>

            <div className="pricing-grid" ref={gridRef} onScroll={handleScroll}>
                {PLANS.map((plan) => (
                    <article
                        key={plan.name}
                        className={`pricing-card${plan.featured ? " is-featured" : ""}`}
                    >
                        {plan.featured && <span className="pricing-badge mono">Most popular</span>}
                        <h3 className="pricing-name">{plan.name}</h3>
                        <p className="pricing-for mono">{plan.forWho}</p>
                        <p className="pricing-price">
                            <span className="pricing-unit mono">{plan.unit ?? "from"}</span>
                            <span className="pricing-amount">{plan.setup}</span>
                        </p>
                        <p className="pricing-pitch">{plan.pitch}</p>
                        <ul className="pricing-list">
                            {plan.includes.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <a href="#contact" className="pricing-cta">
                            Get started <span aria-hidden="true">→</span>
                        </a>
                    </article>
                ))}
            </div>

            <div className="pricing-dots" aria-label="Choose a plan">
                {PLANS.map((plan, i) => (
                    <button
                        key={plan.name}
                        type="button"
                        className={`pricing-dot${i === active ? " is-active" : ""}`}
                        aria-label={`Show ${plan.name}`}
                        aria-current={i === active ? "true" : undefined}
                        onClick={() => goTo(i)}
                    />
                ))}
            </div>

            <p className="pricing-note pricing-footnote">
                Prices are a one-time setup. Website Care (hosting, backups, updates and small
                edits) is free for the first 30 days after launch, then an optional subscription
                from $49 a month. Custom booking and CRM work is quoted after
                a workflow audit, never as a flat package. Need a brand first? I can design a new
                logo or refresh yours, on any plan. Third-party
                fees are separate.
            </p>
        </section>
    );
}

export default PricingSection;
