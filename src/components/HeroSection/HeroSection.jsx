import { useCallback, useEffect, useRef, useState } from "react"
import { useGlitchBreaks } from "./useGlitchBreaks"
import "./HeroSection.css"
import logoGreen from "../../assets/logos/logos/LOGO-07.png"
import logoPink from "../../assets/logos/logos/LOGO-08.png"
import logoMagenta from "../../assets/logos/logos/LOGO-09.png"
import logoCyan from "../../assets/logos/logos/LOGO-10.png"
import isotipo from "../../assets/logos/isotipos/ISOTIPO-10.png"
import grunge from "../../assets/textures/grunge-pitch.jpg"
import useParallax from "../../lib/useParallax"

const logo = "/logo.png"

/* What the studio delivers: moving a business off paper onto one automated
   system (CRM, clients, suppliers). Two short lines so each fits a phone
   on one row (the type-out cannot wrap). Delays/durations are in ms. */
const INTRO_LINES = [
    { text: "// No more paper trail.", delay: 0, duration: 1100 },
    { text: "// One system.", delay: 1400, duration: 650 },
    { text: "// No templates. No page builders.", delay: 2400, duration: 1550 },
]
const TYPING_DONE = 4050

/* If nobody interacts, the hero reveals itself anyway. The brand cannot
   depend on a hover that may never come. */
const AUTO_REVEAL_AFTER = 2600

/* Designer's colour variants, same canvas as the base logo so they line up
   exactly when stacked. Order sets the hover cycle. */
const COLOR_LOGOS = [logoGreen, logoPink, logoMagenta, logoCyan]

function HeroSection() {
    const [colorsReady, setColorsReady] = useState(false)
    /* typing -> ready -> revealed.
       Always starts at "typing" so the prerendered markup and the first client
       render agree; reduced motion skips ahead in an effect below. */
    const [phase, setPhase] = useState("typing")
    const { live, variant, start, stop } = useGlitchBreaks()
    const logoRef = useRef(null)
    const eyebrowRef = useRef(null)
    const heroRef = useRef(null)
    const textureRef = useRef(null)

    useParallax(heroRef, textureRef)

    /* No pointer to hover with, so the hero plays itself: it runs while the
       logo is on screen and the tab is in front, and stops otherwise. */
    useEffect(() => {
        const el = logoRef.current
        if (!el) return
        if (!window.matchMedia("(hover: none)").matches) return

        let onScreen = false

        const sync = () => {
            if (onScreen && !document.hidden) start({ ambient: true })
            else stop()
        }

        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting
            sync()
        }, { threshold: 0.35 })

        observer.observe(el)
        document.addEventListener("visibilitychange", sync)

        return () => {
            observer.disconnect()
            document.removeEventListener("visibilitychange", sync)
            stop()
        }
    }, [start, stop])

    /* The `ch` unit is the advance of "0", which in this face is a hair narrower
       than the other glyphs and ignores letter-spacing entirely. Measuring the
       laid-out line is the only way the last word is guaranteed to land. */
    useEffect(() => {
        if (!eyebrowRef.current) return
        let cancelled = false

        document.fonts.ready.then(() => {
            if (cancelled || !eyebrowRef.current) return
            eyebrowRef.current.querySelectorAll(".hero-typed").forEach((node) => {

            /* Unclip it, read the laid-out width, put it straight back. All in
               one synchronous block, so nothing paints in between. A Range or
               `ch` maths both come up a few px short of the real advance. */
            const prev = node.style.width
            node.style.width = "auto"
            const full = node.scrollWidth
            node.style.width = prev

            if (full > 0) node.style.setProperty("--typed-width", `${full}px`)
            })
        })

        return () => { cancelled = true }
    }, [])

    /* The slogan types itself out, holds with a blinking caret, then hands the
       hero over to the wordmark. Hovering just brings that handover forward. */
    useEffect(() => {
        if (phase !== "typing") return
        // Reduced motion skips the type-out rather than starting elsewhere, so
        // the prerendered markup and the first client render still agree.
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const t = setTimeout(() => setPhase("ready"), reduced ? 0 : TYPING_DONE)
        return () => clearTimeout(t)
    }, [phase])

    useEffect(() => {
        if (phase !== "ready") return
        const t = setTimeout(() => setPhase("revealed"), AUTO_REVEAL_AFTER)
        return () => clearTimeout(t)
    }, [phase])

    const reveal = useCallback(() => setPhase("revealed"), [])

    /* A tap replays the sequence from the isotipo, so the logo answers touch
       the same way it answers a cursor. */
    const handlePointerDown = (e) => {
        if (e.pointerType === "mouse") return
        reveal()
        start({ ambient: true })
    }

    /* Held back until the browser is idle: the hero logo must not compete
       with four extra downloads during first paint. */
    useEffect(() => {
        const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1500))
        const cancel = window.cancelIdleCallback ?? clearTimeout
        const handle = idle(() => setColorsReady(true))
        return () => cancel(handle)
    }, [])

    return (
        <section className="hero-container" data-phase={phase} ref={heroRef}>

            {/* Same grunge as the pitch band, faded so the wordmark stays the
                loudest thing here. Drifts slower than the page on scroll. */}
            <div
                className="hero-texture"
                ref={textureRef}
                style={{ backgroundImage: `url(${grunge})` }}
                aria-hidden="true"
            />

            {/* Noise overlay */}
            <div className="hero-noise" aria-hidden="true" />

            {/* MAIN HERO CONTENT */}
            <div className="hero-center">
                <div className="hero-eyebrow" ref={eyebrowRef}>
                    {INTRO_LINES.map((line, i) => (
                        <div key={line.text}>
                            <span
                                className={`hero-typed ${i === INTRO_LINES.length - 1 ? "is-last" : ""}`}
                                style={{
                                    "--chars": line.text.length,
                                    "--delay": `${line.delay}ms`,
                                    "--dur": `${line.duration}ms`,
                                    "--done": `${line.delay + line.duration + 200}ms`,
                                }}
                            >
                                {line.text}
                            </span>
                        </div>
                    ))}
                </div>

                <div
                    className={`hero-logo-glitch ${colorsReady ? "has-colors" : ""} ${live ? "is-live" : ""}`}
                    ref={logoRef}
                    data-break={variant ?? undefined}
                    onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return
                        reveal()
                        start()
                    }}
                    onPointerLeave={(e) => { if (e.pointerType === "mouse") stop() }}
                    onPointerDown={handlePointerDown}
                >
                    <img src={logo} alt="URAWAKE Stackhouse" className="hero-logo" />
                    <img src={logo} aria-hidden="true" className="hero-logo glitch-r" />
                    <img src={logo} aria-hidden="true" className="hero-logo glitch-c" />

                    {colorsReady && COLOR_LOGOS.map((src, i) => (
                        <img
                            key={src}
                            src={src}
                            aria-hidden="true"
                            className="hero-logo hero-logo-color"
                            style={{ "--i": i }}
                        />
                    ))}

                    {/* The wordmark collapses into the isotipo during the blackout */}
                    {colorsReady && (
                        <img src={isotipo} aria-hidden="true" className="hero-isotipo" />
                    )}

                    {/* Displaced slices of the mark, hover only. Same file as
                        the base logo, so they cost no extra request. */}
                    <img src={logo} aria-hidden="true" className="hero-logo hero-shard" style={{ "--i": 0 }} />
                    <img src={logo} aria-hidden="true" className="hero-logo hero-shard" style={{ "--i": 1 }} />
                    <img src={logo} aria-hidden="true" className="hero-logo hero-shard" style={{ "--i": 2 }} />
                    <img src={logo} aria-hidden="true" className="hero-logo hero-shard" style={{ "--i": 3 }} />

                    {/* Full-bleed signal tear bands, hover only */}
                    <div className="hero-tear" aria-hidden="true" style={{ "--i": 0 }} />
                    <div className="hero-tear" aria-hidden="true" style={{ "--i": 1 }} />
                    <div className="hero-tear" aria-hidden="true" style={{ "--i": 2 }} />
                </div>

            </div>

            {/* The visible pitch lives in its own section after the projects;
                the page's top-level heading stays here, first in the document. */}
            <h1 className="sr-only">
                Websites and booking systems for tour operators and travel businesses.
                URAWAKE Stackhouse, Los Angeles, California, USA.
            </h1>

        </section>
    );
}

export default HeroSection;
