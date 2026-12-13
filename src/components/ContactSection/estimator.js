/* ===== LEAD ESTIMATOR: BRANCHING PATHS BY PROJECT TYPE ===== */

// Pricing model: a low one-time setup fee, then a monthly Website Care plan.
// Each option can add to either:
//   price   = one-time setup
//   monthly = added to the monthly plan (things we host and keep running)
// The projectType numbers must match PricingSection/PricingSection.jsx.
//
// Options marked `scoped` are custom work (booking systems, CRMs, apps). They
// are a follow-up phase after a starter site or workflow audit, so the result
// shows a "Starting at" floor instead of a fixed range.

// After projectType is selected, this determines the question sequence
export const PATHS = {
    landing:   ["projectType", "landing_goal",      "design", "landing_features",  "timeline"],
    business:  ["projectType", "business_pages",    "design", "business_features", "timeline"],
    ecommerce: ["projectType", "ecommerce_products","design", "ecommerce_features","timeline"],
    crm:       ["projectType", "crm_users",         "crm_manages", "crm_features", "timeline"],
    custom:    ["projectType", "custom_type",        "design", "custom_features",  "timeline"],
    other:     ["projectType", "business_pages",    "design", "business_features", "timeline"],
};

export const STEPS = {
    projectType: {
        id: "projectType",
        label: "Project type",
        question: "WHAT TYPE OF PROJECT DO YOU NEED?",
        type: "single",
        options: [
            { value: "landing",   label: "Tour Page",                       price: 350,  monthly: 49  },
            { value: "business",  label: "Tour Website",                    price: 650,  monthly: 99  },
            { value: "ecommerce", label: "Booking Website",                 price: 950,  monthly: 149 },
            { value: "crm",       label: "Booking + CRM (scoped after audit)",           price: 1500, monthly: 199, scoped: true },
            { value: "custom",    label: "Custom booking platform (scoped after audit)", price: 2000, monthly: 249, scoped: true },
            { value: "other",     label: "Other",                           price: 500,  monthly: 99  },
        ],
    },

    // ── LANDING PAGE ──
    landing_goal: {
        id: "landing_goal",
        label: "Goal",
        question: "WHAT'S THE MAIN GOAL OF THIS PAGE?",
        type: "single",
        options: [
            { value: "leads",       label: "Get trip inquiries",         price: 0  },
            { value: "product",     label: "Show off a tour",            price: 0  },
            { value: "event",       label: "Promote an event or season", price: 0  },
            { value: "appointment", label: "Take bookings",              price: 100, monthly: 20 },
        ],
    },
    landing_features: {
        id: "landing_features",
        label: "Extras",
        question: "DO YOU NEED ANY OF THESE?",
        hint: "Select all that apply, or skip.",
        type: "multi",
        options: [
            { value: "form",        label: "Inquiry form",       price: 0   },
            { value: "video",       label: "Video background",   price: 100 },
            { value: "newsletter",  label: "Email newsletter",   price: 50,  monthly: 10 },
            { value: "analytics",   label: "Analytics setup",    price: 0   },
            { value: "multilang",   label: "Spanish + English",  price: 150, monthly: 10 },
        ],
    },

    // ── BUSINESS WEBSITE ──
    business_pages: {
        id: "business_pages",
        label: "Scope",
        question: "HOW MANY PAGES DO YOU NEED?",
        type: "single",
        options: [
            { value: "2-5",  label: "2 to 5 pages",  price: 0   },
            { value: "6-10", label: "6 to 10 pages", price: 200 },
            { value: "10+",  label: "More than 10",  price: 400, monthly: 20 },
        ],
    },
    business_features: {
        id: "business_features",
        label: "Features",
        question: "WHAT DO YOU NEED ON THE SITE?",
        hint: "Select all that apply, or skip.",
        type: "multi",
        options: [
            { value: "blog",       label: "Blog",                       price: 50  },
            { value: "cms",        label: "Content management",         price: 0,   monthly: 10 },
            { value: "booking",    label: "Tour booking calendar",      price: 100, monthly: 20 },
            { value: "gallery",    label: "Gallery or portfolio",       price: 0   },
            { value: "multilang",  label: "Spanish + English",          price: 150, monthly: 10 },
            { value: "payments",   label: "Online payments / deposits", price: 100, monthly: 20 },
        ],
    },

    // ── ONLINE BOOKING ──
    ecommerce_products: {
        id: "ecommerce_products",
        label: "Catalog",
        question: "HOW MANY TOURS OR EXPERIENCES WILL YOU SELL?",
        type: "single",
        options: [
            { value: "1-20",   label: "1 to 20",   price: 0   },
            { value: "21-100", label: "21 to 100", price: 200, monthly: 20 },
            { value: "100+",   label: "100+",      price: 400, monthly: 50 },
        ],
    },
    ecommerce_features: {
        id: "ecommerce_features",
        label: "Features",
        question: "WHAT DOES YOUR BOOKING FLOW NEED?",
        hint: "Select all that apply, or skip.",
        type: "multi",
        options: [
            { value: "inventory",     label: "Availability and capacity", price: 0   },
            { value: "discounts",     label: "Promo codes",               price: 50  },
            { value: "reviews",       label: "Traveller reviews",         price: 50  },
            { value: "subscriptions", label: "Passes / memberships",      price: 200, monthly: 20 },
            { value: "multilang",     label: "Spanish + English",         price: 150, monthly: 10 },
            { value: "analytics",     label: "Sales analytics",           price: 100 },
        ],
    },

    // ── CRM / DASHBOARD ──
    crm_users: {
        id: "crm_users",
        label: "Team size",
        question: "HOW MANY PEOPLE WILL USE IT?",
        type: "single",
        options: [
            { value: "1-5",  label: "1 to 5",       price: 0   },
            { value: "6-20", label: "6 to 20",      price: 300, monthly: 50  },
            { value: "20+",  label: "More than 20", price: 600, monthly: 100 },
        ],
    },
    crm_manages: {
        id: "crm_manages",
        label: "What to manage",
        question: "WHAT DO YOU NEED TO MANAGE?",
        hint: "Select all that apply.",
        type: "multi",
        options: [
            { value: "leads",      label: "Trip inquiries / leads",          price: 150 },
            { value: "bookings",   label: "Bookings (site and travel partners)", price: 250, monthly: 20 },
            { value: "customers",  label: "Customer records",                price: 100 },
            { value: "inventory",  label: "Tour availability",               price: 150 },
            { value: "campaigns",  label: "Email campaigns",                 price: 250, monthly: 20 },
        ],
    },
    crm_features: {
        id: "crm_features",
        label: "Integrations",
        question: "DO YOU NEED ANY INTEGRATIONS?",
        hint: "Select all that apply, or skip.",
        type: "multi",
        options: [
            { value: "email",     label: "Gmail / email sync",    price: 200, monthly: 10 },
            { value: "stripe",    label: "Stripe payments",       price: 150, monthly: 10 },
            { value: "reporting", label: "Reports and charts",    price: 200 },
            { value: "whatsapp",  label: "WhatsApp",              price: 200, monthly: 20 },
            { value: "waivers",   label: "Digital waivers",       price: 150, monthly: 10 },
            { value: "api",       label: "Other API connections", price: 250, monthly: 20 },
        ],
    },

    // ── CUSTOM APP ──
    custom_type: {
        id: "custom_type",
        label: "App type",
        question: "WHAT KIND OF APPLICATION?",
        type: "single",
        options: [
            { value: "saas",        label: "Software for tour operators", price: 500 },
            { value: "marketplace", label: "Tour marketplace",            price: 800, monthly: 50 },
            { value: "booking",     label: "Booking platform",            price: 600 },
            { value: "internal",    label: "Internal tool",               price: 300 },
        ],
    },
    custom_features: {
        id: "custom_features",
        label: "Core features",
        question: "WHAT DOES IT NEED?",
        hint: "Select all that apply, or skip.",
        type: "multi",
        options: [
            { value: "auth",      label: "User authentication", price: 200 },
            { value: "payments",  label: "Payments",            price: 200, monthly: 10 },
            { value: "realtime",  label: "Real-time updates",   price: 400, monthly: 20 },
            { value: "ai",        label: "AI features",         price: 500, monthly: 30 },
            { value: "api",       label: "API integrations",    price: 250, monthly: 20 },
            { value: "admin",     label: "Admin panel",         price: 400 },
        ],
    },

    // ── SHARED ──
    design: {
        id: "design",
        label: "Design",
        question: "DO YOU ALREADY HAVE A DESIGN?",
        type: "single",
        options: [
            { value: "yes",      label: "Yes, I have one",      price: 0   },
            { value: "no",       label: "No, but I have ideas", price: 0   },
            { value: "included", label: "Need full design",     price: 150 },
        ],
    },
    timeline: {
        id: "timeline",
        label: "Timeline",
        question: "WHAT'S YOUR EXPECTED TIMELINE?",
        type: "single",
        // Rush only touches the setup fee, never the monthly plan.
        options: [
            { value: "asap",     label: "ASAP",           multiplier: 1.15 },
            { value: "month",    label: "Within a month", multiplier: 1    },
            { value: "quarter",  label: "2 to 3 months",  multiplier: 1    },
            { value: "flexible", label: "Flexible",       multiplier: 1    },
        ],
    },
};

const round50 = (n) => Math.round(n / 50) * 50;

export function calculateEstimate(answers, path) {
    let setup = 0;
    let monthly = 0;

    const add = (opt) => {
        if (!opt) return;
        setup += opt.price ?? 0;
        monthly += opt.monthly ?? 0;
    };

    for (const stepId of path) {
        const step = STEPS[stepId];
        if (!step) continue;
        const val = answers[stepId];
        if (!val) continue;

        if (step.type === "multi") {
            for (const v of (Array.isArray(val) ? val : [])) {
                add(step.options.find((o) => o.value === v));
            }
        } else {
            add(step.options.find((o) => o.value === val));
        }
    }

    const timelineOpt = STEPS.timeline.options.find((o) => o.value === answers.timeline);
    const total = setup * (timelineOpt?.multiplier ?? 1);

    // Custom work is a floor, not a quote: the real scope comes from the audit.
    const typeOpt = STEPS.projectType.options.find((o) => o.value === answers.projectType);
    const scoped = Boolean(typeOpt?.scoped);

    // The low end never drops under the plan's listed setup price.
    return {
        low:  round50(total),
        high: round50(total * 1.2),
        monthly,
        scoped,
    };
}

export const formatPrice = (n) => `$${n.toLocaleString("en-US")}`;

export function summarizeAnswers(answers, path) {
    return path.map((stepId) => {
        const step = STEPS[stepId];
        if (!step) return null;
        const val = answers[stepId];
        const text =
            step.type === "multi"
                ? (Array.isArray(val) ? val : []).map((v) => step.options.find((o) => o.value === v)?.label).filter(Boolean).join(", ") || "None"
                : step.options.find((o) => o.value === val)?.label ?? "Not answered";
        return { id: stepId, question: step.question, answer: text };
    }).filter(Boolean);
}
