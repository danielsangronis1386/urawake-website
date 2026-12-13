import { useEffect, useRef } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import TerminalCTA from "../TerminalCTA/TerminalCTA";
import "./WhyUsPage.css";

const REASONS = [
    {
        number: "01",
        title: "BUILT TO FIT THE JOB.",
        body: "Your site should load fast on a phone, be easy for you to update, and match how your business actually takes bookings. Eliot's Adventures books tours, airport transfers and waivers in one place because that is what their week looks like. I start from how you work, not from a tool.",
    },
    {
        number: "02",
        title: "I DON'T DISAPPEAR AFTER LAUNCH.",
        body: "I still maintain the systems I built for ToursToDo and Eliot's Adventures. A website nobody looks after eventually breaks, and I'd rather not let that happen to something I built. If you want me on it after launch, I stay.",
    },
    {
        number: "03",
        title: "ONE PERSON ACCOUNTABLE.",
        body: "You work with me, Daniel, from the first call to launch and after. I design brand identities too (Cajamarca.com is mine, from scratch), and on some projects I team up with designer Janyerlyn Morales, as on ToursToDo and Eliot's Adventures. Either way, it stays one conversation for you. No account managers, no hand-offs.",
    },
    {
        number: "04",
        title: "TOUR OPERATORS FIRST.",
        body: "Every project I've shipped so far is in travel, from Puerto Rico to Peru. I know booking flows, OTA confirmation emails, digital waivers and seasonal rushes. The same problems show up in local service businesses that run on bookings and inquiries, and that's the other work I take on.",
    },
];

function WhyUsPage() {
    const pageRef = useRef(null);


    useEffect(() => {
        const el = pageRef.current;
        if (!el) return;
        requestAnimationFrame(() => el.classList.add("whyus-entered"));
    }, []);

    return (
        <>
            <Navbar />
            <div className="whyus-page" ref={pageRef}>
                <header className="whyus-header">
                    <div className="whyus-header-inner">
                        <p className="whyus-from mono">URAWAKE Stackhouse</p>
                        <h1 className="whyus-title">WHY<br />US?</h1>
                        <p className="whyus-sub mono">One builder. You talk to the person doing the work.</p>
                    </div>
                </header>

                <div className="whyus-body">
                    {REASONS.map((r) => (
                        <div key={r.number} className="whyus-block whyus-reveal">
                            <span className="whyus-number">{r.number}</span>
                            <div className="whyus-content">
                                <h2 className="whyus-block-title">{r.title}</h2>
                                <p className="whyus-block-body">{r.body}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="whyus-cta whyus-reveal">
                    <TerminalCTA line="Tell me what's slowing you down." />
                </div>
            </div>
            <Footer />
        </>
    );
}

export default WhyUsPage;
