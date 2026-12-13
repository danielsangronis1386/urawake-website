import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import PROJECTS from "../../data/projects";
import { Slide, Thumb } from "../ProjectViewer/ProjectMedia";
import { buildSlides } from "../ProjectViewer/slides";
import BrandCollage from "../BrandCollage/BrandCollage";
import "./ProjectPage.css";

function ProjectPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [slideIdx, setSlideIdx] = useState(0);

    const projectIdx = PROJECTS.findIndex((p) => p.slug === slug);
    const project = PROJECTS[projectIdx];


    useEffect(() => {
        setSlideIdx(0);
    }, [slug]);

    if (!project) {
        return (
            <div className="project-page-not-found">
                <p>Project not found.</p>
                <Link to="/#projects">← Back to projects</Link>
            </div>
        );
    }

    const { title, subtitle, description, stack, liveUrl, caseStudySlug } = project;
    const slides = buildSlides(project);

    const prevSlide = () => setSlideIdx((p) => (p - 1 + slides.length) % slides.length);
    const nextSlide = () => setSlideIdx((p) => (p + 1) % slides.length);

    const goPrev = () => {
        const prev = (projectIdx - 1 + PROJECTS.length) % PROJECTS.length;
        navigate(`/projects/${PROJECTS[prev].slug}`);
    };
    const goNext = () => {
        const next = (projectIdx + 1) % PROJECTS.length;
        navigate(`/projects/${PROJECTS[next].slug}`);
    };

    return (
        <div className="project-page">
            <Navbar />
            <Link to="/#projects" className="project-page-back">← Back</Link>

            <div className="viewer-inner">
                {/* LEFT: image slider */}
                <div className="viewer-left">
                    <div className="viewer-slider">
                        <Slide slide={slides[slideIdx]} title={title} index={slideIdx} />
                        {slides.length > 1 && (
                            <>
                                <button className="viewer-arrow viewer-arrow-left" onClick={prevSlide} aria-label="Previous image">←</button>
                                <button className="viewer-arrow viewer-arrow-right" onClick={nextSlide} aria-label="Next image">→</button>
                            </>
                        )}
                    </div>

                    <div className="viewer-thumbs">
                        {slides.map((slide, i) => (
                            <Thumb key={i} slide={slide} index={i} active={i === slideIdx} onSelect={() => setSlideIdx(i)} />
                        ))}
                    </div>
                </div>

                {/* RIGHT: project info */}
                <div className="viewer-right">
                    <div className="viewer-info-main">
                        <div className="viewer-label mono">PROJECT</div>
                        <h1 className="viewer-title">{title}</h1>
                        <p className="viewer-subtitle">{subtitle}</p>

                        <div className="viewer-divider" />

                        <p className="viewer-description">{description}</p>
                    </div>

                    <div className="viewer-info-side">
                        <div className="viewer-stack">
                            {stack.map((tag) => (
                                <span key={tag} className="viewer-tag mono">{tag}</span>
                            ))}
                        </div>

                        {liveUrl && (
                            <a
                                href={liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="viewer-live-link mono"
                            >
                                View live site →
                            </a>
                        )}

                        {caseStudySlug && (
                            <Link to={`/case-studies/${caseStudySlug}`} className="viewer-live-link mono" style={{ display: "block", marginTop: "0.5rem" }}>
                                Read the case study →
                            </Link>
                        )}

                        <div className="viewer-nav">
                            <button className="viewer-nav-btn" onClick={goPrev} aria-label="Previous project">←</button>
                            <span className="viewer-nav-count mono">
                                {String(projectIdx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                            </span>
                            <button className="viewer-nav-btn" onClick={goNext} aria-label="Next project">→</button>
                        </div>
                    </div>
                </div>
            </div>

            <BrandCollage slug={slug} title={title} />
        </div>
    );
}

export default ProjectPage;
