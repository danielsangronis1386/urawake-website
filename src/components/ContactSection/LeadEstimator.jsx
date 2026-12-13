import { useState } from "react";
import { PATHS, STEPS, calculateEstimate, formatPrice, summarizeAnswers } from "./estimator";
import "./LeadEstimator.css";

function LeadEstimator() {
    const [stepIndex, setStepIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [direction, setDirection] = useState("forward");
    const [path, setPath] = useState(["projectType"]);
    const [copied, setCopied] = useState(false);
    const [lead, setLead] = useState({ name: "", email: "", phone: "", message: "", website: "" });
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error

    const done = stepIndex === path.length;
    const currentStepId = path[stepIndex];
    const step = STEPS[currentStepId];
    // Until a project type is picked the path is only that first step, so the
    // counter would read "1 / 1". Every branch is the same length; show that.
    const totalSteps = path.length > 1 ? path.length : PATHS.other.length;
    const progress = Math.round((Math.min(stepIndex, totalSteps) / totalSteps) * 100);

    const goTo = (index, dir) => {
        setDirection(dir);
        setStepIndex(index);
    };

    const selectSingle = (value) => {
        const newAnswers = { ...answers, [step.id]: value };
        setAnswers(newAnswers);

        if (step.id === "projectType") {
            const newPath = PATHS[value] ?? PATHS.other;
            setPath(newPath);
        }

        setDirection("forward");
        setStepIndex(stepIndex + 1);
    };

    const toggleMulti = (value) => {
        const current = Array.isArray(answers[step.id]) ? answers[step.id] : [];
        setAnswers((prev) => ({
            ...prev,
            [step.id]: current.includes(value)
                ? current.filter((v) => v !== value)
                : [...current, value],
        }));
    };

    const back = () => {
        if (stepIndex > 0) goTo(stepIndex - 1, "back");
    };

    const restart = () => {
        setAnswers({});
        setPath(["projectType"]);
        setCopied(false);
        setStatus("idle");
        goTo(0, "back");
    };

    const handleLeadChange = (e) => {
        setLead((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        if (status === "error") setStatus("idle");
    };

    const handleSubmit = async (e, estimate, summary) => {
        e.preventDefault();
        if (!e.currentTarget.checkValidity()) {
            e.currentTarget.reportValidity();
            return;
        }
        setStatus("sending");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "estimate", ...lead, estimate, summary }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    const buildText = (estimate, summary) => [
        `URAWAKE Stackhouse: project estimate`,
        ``,
        estimate.scoped
            ? `Setup (one-time): starting at ${formatPrice(estimate.low)}, scoped after audit`
            : `Setup (one-time): ${formatPrice(estimate.low)} to ${formatPrice(estimate.high)}`,
        `Website Care (optional): ${estimate.scoped ? "from " : ""}${formatPrice(estimate.monthly)}/month`,
        ``,
        ...summary.map((r) => `${r.question}\n${r.answer}`),
        ``,
        `Website Care is free for the first 30 days after launch, then an optional monthly subscription. It covers hosting, security, backups, updates and small content changes.`,
        estimate.scoped
            ? `Custom booking and CRM work is a second phase. It's scoped after a starter site or a workflow audit, so this is a starting point, not a quote.`
            : `This is a ballpark. Final quote after a quick call.`,
        `info@urawake.dev`,
    ].join("\n");

    const handleCopy = (estimate, summary) => {
        const text = buildText(estimate, summary);
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        });
    };

    const handleEmail = (estimate, summary) => {
        const text = buildText(estimate, summary);
        const mailto = `mailto:info@urawake.dev?subject=${encodeURIComponent("Project estimate from urawake.dev")}&body=${encodeURIComponent(text)}`;
        window.location.href = mailto;
    };

    if (done) {
        const estimate = calculateEstimate(answers, path);
        const summary = summarizeAnswers(answers, path);

        return (
            <div className="est" data-state="result">
                <div className="est-result est-anim-forward">
                    <p className="est-eyebrow mono">
                        {estimate.scoped ? "One-time setup · scoped after audit" : "One-time setup"}
                    </p>

                    {estimate.scoped ? (
                        <p className="est-price">
                            <span className="est-price-sep">Starting at</span> {formatPrice(estimate.low)}
                        </p>
                    ) : (
                        <p className="est-price">
                            {formatPrice(estimate.low)} <span className="est-price-sep">to</span> {formatPrice(estimate.high)}
                        </p>
                    )}

                    <p className="est-setup">
                        <span className="mono">Optional: Website Care</span>
                        <strong>{estimate.scoped ? "from " : ""}{formatPrice(estimate.monthly)}/month</strong>
                    </p>

                    <ul className="est-summary">
                        {summary.map((row) => (
                            <li key={row.id} className="est-summary-row">
                                <span className="est-summary-q mono">{row.question}</span>
                                <span className="est-summary-a">{row.answer}</span>
                            </li>
                        ))}
                    </ul>

                    {estimate.scoped ? (
                        <p className="est-disclaimer">
                            Custom booking systems and CRMs are a second phase, not a package.
                            Most start with a starter site or a short workflow audit, where I map
                            how bookings and messages move today. The real scope and price come
                            out of that, so treat this number as a floor, not a quote.
                        </p>
                    ) : (
                        <p className="est-disclaimer">
                            The setup is what you pay once to get the site built. Website Care
                            is free for the first 30 days after launch, then an optional monthly
                            subscription for hosting, security, backups, updates and small
                            content changes. This is a ballpark based on your
                            answers. Final quote after a quick call.
                        </p>
                    )}

                    {status === "sent" ? (
                        <div className="est-sent" role="status">
                            <h3 className="est-question">GOT IT, {lead.name.split(" ")[0].toUpperCase()}.</h3>
                            <p className="est-hint">
                                Your estimate is in my inbox. I'll reply to {lead.email} within
                                one business day to set up a quick call.
                            </p>
                        </div>
                    ) : (
                        <form
                            className="est-form est-lead"
                            onSubmit={(e) => handleSubmit(e, estimate, summary)}
                            noValidate
                        >
                            <h3 className="est-question">LIKE WHAT YOU SEE?</h3>
                            <p className="est-hint">
                                Send me this estimate and I'll get back to you within one business day.
                            </p>

                            <div className="est-field-row">
                                <div className="est-field">
                                    <label className="est-label mono" htmlFor="est-name">
                                        Name <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="est-name" name="name" type="text" required maxLength={120}
                                        className="est-input" autoComplete="name"
                                        value={lead.name} onChange={handleLeadChange}
                                        disabled={status === "sending"}
                                    />
                                </div>
                                <div className="est-field">
                                    <label className="est-label mono" htmlFor="est-email">
                                        Email <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="est-email" name="email" type="email" required maxLength={200}
                                        className="est-input" autoComplete="email"
                                        value={lead.email} onChange={handleLeadChange}
                                        disabled={status === "sending"}
                                    />
                                </div>
                            </div>

                            <div className="est-field">
                                <label className="est-label mono" htmlFor="est-phone">
                                    Phone or WhatsApp <span className="est-optional">(optional)</span>
                                </label>
                                <input
                                    id="est-phone" name="phone" type="tel" maxLength={40}
                                    className="est-input" autoComplete="tel"
                                    value={lead.phone} onChange={handleLeadChange}
                                    disabled={status === "sending"}
                                />
                            </div>

                            <div className="est-field">
                                <label className="est-label mono" htmlFor="est-message">
                                    Anything else? <span className="est-optional">(optional)</span>
                                </label>
                                <textarea
                                    id="est-message" name="message" rows={3} maxLength={2000}
                                    className="est-input est-textarea"
                                    value={lead.message} onChange={handleLeadChange}
                                    disabled={status === "sending"}
                                />
                            </div>

                            {/* Honeypot: hidden from people, bots fill it in. */}
                            <input
                                type="text" name="website" tabIndex={-1} autoComplete="off"
                                className="est-honeypot" aria-hidden="true"
                                value={lead.website} onChange={handleLeadChange}
                            />

                            {status === "error" && (
                                <p className="est-error" role="alert">
                                    That didn't send. Try again, or{" "}
                                    <a
                                        className="est-error-link"
                                        href="#"
                                        onClick={(e) => { e.preventDefault(); handleEmail(estimate, summary); }}
                                    >
                                        email it to me instead
                                    </a>.
                                </p>
                            )}

                            <button type="submit" className="est-submit" disabled={status === "sending"}>
                                {status === "sending" ? "SENDING..." : "SEND MY ESTIMATE"}
                            </button>
                        </form>
                    )}

                    <div className="est-result-links">
                        <button
                            type="button"
                            className="est-reset mono"
                            onClick={() => handleCopy(estimate, summary)}
                        >
                            {copied ? "Copied!" : "Copy estimate"}
                        </button>
                        <button type="button" className="est-reset mono" onClick={restart}>
                            Start over
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="est">
            <div className="est-progress">
                <div className="est-progress-bar" style={{ width: `${progress}%` }} />
            </div>

            <div className="est-meta">
                <span className="mono">{step?.label}</span>
                <span className="mono">{stepIndex + 1} / {totalSteps}</span>
            </div>

            <div className={`est-stage est-anim-${direction}`} key={currentStepId}>
                <h3 className="est-question">{step.question}</h3>
                {step.hint && <p className="est-hint">{step.hint}</p>}

                <div className={`est-options ${step.type === "multi" ? "est-options-multi" : ""}`}>
                    {step.options.map((option, i) => {
                        const val = answers[step.id];
                        const selected =
                            step.type === "multi"
                                ? (Array.isArray(val) ? val : []).includes(option.value)
                                : val === option.value;

                        return (
                            <button
                                type="button"
                                key={option.value}
                                className="est-option"
                                aria-pressed={selected}
                                data-selected={selected}
                                style={{ "--i": i }}
                                onClick={() =>
                                    step.type === "multi"
                                        ? toggleMulti(option.value)
                                        : selectSingle(option.value)
                                }
                            >
                                <span className="est-option-check" aria-hidden="true" />
                                <span className="est-option-label">{option.label}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="est-actions">
                    <button
                        type="button"
                        className="est-back mono"
                        onClick={back}
                        disabled={stepIndex === 0}
                    >
                        ← Back
                    </button>

                    {step.type === "multi" && (
                        <button
                            type="button"
                            className="est-submit"
                            onClick={() => goTo(stepIndex + 1, "forward")}
                        >
                            {(Array.isArray(answers[step.id]) && answers[step.id].length) ? "CONTINUE" : "SKIP"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default LeadEstimator;
