import { useState, useCallback, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import "./ProjectSection.css";
import ProjectCard from "../ProjectCard";
import ProjectViewer from "../ProjectViewer";
import PROJECTS from "../../data/projects";
import CASE_STUDIES from "../../data/casestudies";

/* Opening a project clears the grid by sliding every card off to the right,
   one after another. The card nearest the exit leaves first (highest index:
   bottom-right on desktop, far end of the swipe row on phones), so no card
   ever slides across another. No rotation: a clean, ordered exit. */
const SCATTER_STAGGER = 60; // ms between cards

function getScatterStyle(cardIdx, selectedIdx, total) {
    if (selectedIdx === null) return {};

    return {
        transform: "translateX(120vw)",
        opacity: 0,
        pointerEvents: "none",
        transitionDelay: `${(total - 1 - cardIdx) * SCATTER_STAGGER}ms`,
    };
}

/* On the way back they return in reading order, first card first. */
function getReturnStyle(cardIdx) {
    return { transitionDelay: `${cardIdx * SCATTER_STAGGER}ms` };
}

function ProjectSection() {
    const [selected, setSelected] = useState(null);
    const [viewerProject, setViewerProject] = useState(null);
    const [showViewer, setShowViewer] = useState(false);
    const [closing, setClosing] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const slug = location.state?.openProject;
        if (!slug) return;
        const idx = PROJECTS.findIndex((p) => p.caseStudySlug === slug);
        if (idx === -1) return;
        // scroll to projects section then open viewer
        const el = document.getElementById("projects");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            setSelected(idx);
            setViewerProject(PROJECTS[idx]);
            window.history.replaceState(null, "", `/projects/${PROJECTS[idx].slug}`);
            setTimeout(() => setShowViewer(true), 900);
        }, 400);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const openProject = useCallback((idx) => {
        setSelected(idx);
        setViewerProject(PROJECTS[idx]);
        window.history.pushState(null, "", `/projects/${PROJECTS[idx].slug}`);
        setTimeout(() => {
            setShowViewer(true);
            document.body.classList.add("viewer-open");
        }, 900);
    }, []);

    const closeProject = useCallback(() => {
        setShowViewer(false);
        setClosing(true);
        document.body.classList.remove("viewer-open");
        window.history.pushState(null, "", "/#projects");
        setTimeout(() => {
            setSelected(null);
            setViewerProject(null);
            setClosing(false);
        }, 600 + (PROJECTS.length - 1) * SCATTER_STAGGER);
    }, []);

    const goPrev = useCallback(() => {
        setSelected((prev) => {
            const next = (prev - 1 + PROJECTS.length) % PROJECTS.length;
            setViewerProject(PROJECTS[next]);
            window.history.replaceState(null, "", `/projects/${PROJECTS[next].slug}`);
            return next;
        });
    }, []);

    const goNext = useCallback(() => {
        setSelected((prev) => {
            const next = (prev + 1) % PROJECTS.length;
            setViewerProject(PROJECTS[next]);
            window.history.replaceState(null, "", `/projects/${PROJECTS[next].slug}`);
            return next;
        });
    }, []);

    const isScattered = selected !== null; // keep grid borderless during both open AND close

    return (
        <section className="project-section" id="projects">
            <div className="section-label-vertical">PROJECTS</div>

            <div className="project-body">
            <p className="project-section-subtitle">Five builds for clients in Puerto Rico and Peru</p>

            <p className="project-swipe-hint mono" aria-hidden="true">Swipe to see more →</p>

            <div className={`project-stage${showViewer && viewerProject ? " stage-viewing" : ""}`}>
                <div className={`project-grid${isScattered ? " grid-scattered" : ""}`}>
                    {PROJECTS.map((project, idx) => {
                        const scatterStyle = closing
                            ? getReturnStyle(idx)
                            : getScatterStyle(idx, selected, PROJECTS.length);

                        return (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={idx}
                                isOpen={isScattered}
                                scatterStyle={scatterStyle}
                                onClick={() => openProject(idx)}
                            />
                        );
                    })}
                </div>

                {showViewer && viewerProject && (
                    <ProjectViewer
                        project={viewerProject}
                        current={selected}
                        total={PROJECTS.length}
                        onClose={closeProject}
                        onPrev={goPrev}
                        onNext={goNext}
                    />
                )}
            </div>

            {/* The cards above open in a viewer, so they leave no crawlable link
                behind. This index is the real path into the case studies, for
                readers who want the long version and for crawlers either way. */}
            <nav className="cs-index" aria-label="Case studies">
                <p className="cs-index-label mono">Read the case studies</p>
                <ul className="cs-index-list">
                    {CASE_STUDIES.map((cs) => (
                        <li key={cs.slug}>
                            <Link to={`/case-studies/${cs.slug}`} className="cs-index-link">
                                <span className="cs-index-title">{cs.title}</span>
                                <span className="cs-index-sub">{cs.subtitle}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link to="/why-us" className="cs-index-why mono">Why work with me →</Link>
            </nav>
            </div>{/* end project-body */}
        </section>
    );
}

export default ProjectSection;
