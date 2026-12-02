import "./PricingSection.css";

// Affordable setup, then a monthly plan that keeps the site running. The
// numbers here must match the projectType options in
// ContactSection/estimator.js (price = setup, monthly = plan).
const PLANS = [
    {
        name: "Starter",
        monthly: "$49",
        setup: "$350",
        pitch: "One page for a tour or experience that turns visitors into bookings.",
        includes: [
            "A focused page for one tour or experience",
            "Booking or inquiry form straight to your inbox",
            "Set up to be found on Google",
            "Looks right on every phone",
        ],
    },
    {
        name: "Professional",
        monthly: "$99",
        setup: "$650",
        pitch: "A full site for an operator with more than one tour.",
        includes: [
            "A page for each tour you run",
            "Forms and the tools you already use, connected",
            "Edit your own tours and prices",
            "Set up to be found on Google",
        ],
        featured: true,
    },
    {
        name: "Booking",
        monthly: "$149",
        setup: "$950",
        pitch: "Take bookings and deposits online, without a third-party commission.",
        includes: [
            "Everything in Professional",
            "Booking calendar with availability",
            "Online payments and deposits",
            "Confirmation and reminder emails",
        ],
    },
];

function PricingSection() {
    return (
        <section className="pricing-section" id="pricing" aria-labelledby="pricing-heading">
            <p className="pricing-eyebrow mono">Plans</p>
            <h2 id="pricing-heading" className="pricing-title">PRICING</h2>
            <p className="pricing-lede">
                One price to build your site, paid once.
            </p>

            <div className="pricing-grid">
                {PLANS.map((plan) => (
                    <article
                        key={plan.name}
                        className={`pricing-card${plan.featured ? " is-featured" : ""}`}
                    >
                        {plan.featured && <span className="pricing-badge mono">Most popular</span>}
                        <h3 className="pricing-name">{plan.name}</h3>
                        <p className="pricing-price">
                            <span className="pricing-amount">{plan.setup}</span>
                            <span className="pricing-unit mono">one-time</span>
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
                Optional Website Care (hosting, backups, updates and small edits) from $49 a month.
                Need a booking CRM or a custom system? Those start at $1,500. New features,
                redesigns and third-party fees are quoted separately.
            </p>
        </section>
    );
}

export default PricingSection;
