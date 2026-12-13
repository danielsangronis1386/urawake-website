import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Slide, Thumb } from "./ProjectMedia";
import { buildSlides } from "./slides";
import BrandCollage from "../BrandCollage/BrandCollage";
import "./ProjectViewer.css";

function ProjectViewer({ project, current, total, onClose, onPrev, onNext }) {
    const [slideIdx, setSlideIdx] = useState(0);

    // Reset slide when project changes
    useEffect(() => {
        setSlideIdx(0);
    }, [project.id]);

    const { title, subtitle, description, stack, liveUrl, caseStudySlug } = project;
    const slides = buildSlides(project);

    const prevSlide = () => setSlideIdx((p) => (p - 1 + slides.length) % slides.length);
    const nextSlide = () => setSlideIdx((p) => (p + 1) % slides.length);

    return (
        <div className="project-viewer viewer-visible">

            {/* Close */}
            <button className="viewer-close" onClick={onClose} aria-label="Close project">
                ✕
            </button>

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


                    {/* Thumbnail strip */}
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
                        <h2 className="viewer-title">{title}</h2>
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
                            <Link to={`/case-studies/${caseStudySlug}`} className="viewer-live-link viewer-case-study-link mono">
                                Read the case study →
                            </Link>
                        )}

                        {/* Project navigation */}
                        <div className="viewer-nav">
                            <button className="viewer-nav-btn" onClick={onPrev} aria-label="Previous project">←</button>
                            <span className="viewer-nav-count mono">
                                {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                            </span>
                            <button className="viewer-nav-btn" onClick={onNext} aria-label="Next project">→</button>
                        </div>
                    </div>
                </div>

            </div>

            <BrandCollage slug={project.slug} title={title} />
        </div>
    );
}

export default ProjectViewer;
