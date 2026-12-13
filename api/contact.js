import nodemailer from "nodemailer";

const escapeHtml = (value = "") =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

const formatMoney = (n) => `$${Number(n).toLocaleString("en-US")}`;

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { name, email, message, type, phone, company, summary, estimate, website } = req.body ?? {};
    const isEstimate = type === "estimate";

    // Honeypot: real people never see this field, bots fill it in.
    if (website) {
        return res.status(200).json({ success: true });
    }

    if (!name || !email || (!isEstimate && !message)) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
        return res.status(400).json({ error: "Invalid email" });
    }

    if (
        String(name).length > 120 || String(email).length > 200 ||
        String(phone ?? "").length > 40 || String(company ?? "").length > 120 ||
        String(message ?? "").length > 2000 ||
        (Array.isArray(summary) && summary.length > 10)
    ) {
        return res.status(400).json({ error: "Too long" });
    }

    if (isEstimate && (!estimate || typeof estimate.low !== "number" || typeof estimate.high !== "number")) {
        return res.status(400).json({ error: "Missing estimate" });
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

    let subject;
    let text;
    let html;

    if (isEstimate) {
        const range = estimate.scoped === true
            ? `starting at ${formatMoney(estimate.low)}, scoped after audit`
            : `${formatMoney(estimate.low)} to ${formatMoney(estimate.high)}`;
        const monthly = typeof estimate.monthly === "number" ? `${formatMoney(estimate.monthly)}/month` : "Not calculated";
        const rows = (Array.isArray(summary) ? summary : []).map((r) => ({
            question: String(r?.question ?? "").slice(0, 200),
            answer: String(r?.answer ?? "").slice(0, 500),
        }));

        subject = estimate.scoped === true
            ? `New lead: ${name} (custom, from ${formatMoney(estimate.low)}, needs audit) | URAWAKE Estimator`
            : `New lead: ${name} (${range} setup) | URAWAKE Estimator`;

        text = [
            `One-time setup: ${range}`,
            `Website Care (optional): ${monthly}`,
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "Not provided"}`,
            ...(company ? [`Company: ${company}`] : []),
            "",
            ...(message ? ["Message:", message, ""] : []),
            ...rows.map((r) => `${r.question} ${r.answer}`),
        ].join("\n");

        html = `
            <h2>One-time setup: ${escapeHtml(range)}</h2>
            <p><strong>Website Care (optional):</strong> ${escapeHtml(monthly)}</p>
            <p>
                <strong>Name:</strong> ${escapeHtml(name)}<br>
                <strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br>
                <strong>Phone:</strong> ${escapeHtml(phone) || "Not provided"}
                ${company ? `<br><strong>Company:</strong> ${escapeHtml(company)}` : ""}
            </p>
            ${message ? `<h3>Message</h3><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` : ""}
            <h3>Answers</h3>
            <ul>
                ${rows.map((r) => `<li><strong>${escapeHtml(r.question)}</strong> ${escapeHtml(r.answer)}</li>`).join("")}
            </ul>
        `;
    } else {
        subject = `New message from ${name} (URAWAKE Portfolio)`;
        text = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        html = `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;
    }

    try {
        await transporter.sendMail({
            from: `"URAWAKE Portfolio" <${process.env.GMAIL_USER}>`,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject,
            text,
            html,
        });

        return res.status(200).json({ success: true });
    } catch (err) {
        console.error("Mail error:", err);
        return res.status(500).json({ error: "Failed to send email" });
    }
}
