import "./PricingSection.css";

// Each plan adds one thing to the one before it, so a visitor can see where
// they fit and where they can grow. Setup prices must match the projectType
// options in ContactSection/estimator.js.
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
        forWho: "For operators on several channels or with a team",
        pitch: "Bookings from your site and every travel partner you sell through, plus your customers and waivers, in one system.",
        includes: [
            "Everything in Booking Website",
            "Brand identity: a new logo from scratch, or a refresh of yours with brand guidelines",
            "Bookings from Viator, Airbnb and other partners pulled in automatically",
            "Digital waivers",
            "Customer history and automatic follow-ups",
            "Email campaigns and sales reports",
            "Logins for your team",
        ],
    },
];

function PricingSection() {
    return (
        <section className="pricing-section" id="pricing" aria-labelledby="pricing-heading">
            <p className="pricing-eyebrow mono">Plans</p>
            <h2 id="pricing-heading" className="pricing-title">PRICING</h2>
            <p className="pricing-lede">
                Pick the plan that matches how you sell. Each one adds one thing to the
                last, and you pay once to build it.
            </p>

            <div className="pricing-grid">
                {PLANS.map((plan) => (
                    <article
                        key={plan.name}
                        className={`pricing-card${plan.featured ? " is-featured" : ""}`}
                    >
                        {plan.featured && <span className="pricing-badge mono">Most popular</span>}
                        <h3 className="pricing-name">{plan.name}</h3>
                        <p className="pricing-for mono">{plan.forWho}</p>
                        <p className="pricing-price">
                            <span className="pricing-unit mono">from</span>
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

            <p className="pricing-note pricing-footnote">
                Prices are a one-time setup. Optional Website Care (hosting, backups, updates
                and small edits) from $49 a month. Need something fully custom? We quote it
                after a call. Brand identity (a new logo, or a refresh of the one you have) can be
                added to any plan. Third-party fees are separate.
            </p>
        </section>
    );
}

export default PricingSection;
