// Shared slide helpers for ProjectViewer and ProjectPage.

export function Slide({ slide, title, index }) {
    if (slide.type === "video") {
        return (
            <video
                key={slide.src}
                className="viewer-img viewer-video"
                src={slide.src}
                poster={slide.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${title} site walkthrough`}
            />
        );
    }
    // The screenshot is shown whole (contain) at any slider shape; a blurred
    // copy of it fills the leftover space so there are no bare black bars.
    return (
        <>
            <div
                key={`bg-${index}`}
                className="viewer-img-backdrop"
                style={{ backgroundImage: `url("${slide.src}")` }}
                aria-hidden="true"
            />
            <img
                key={index}
                src={slide.src}
                alt={`${title} screenshot ${index + 1}`}
                className="viewer-img"
            />
        </>
    );
}

export function Thumb({ slide, index, active, onSelect }) {
    const isVideo = slide.type === "video";
    return (
        <div
            className={`viewer-thumb${active ? " thumb-active" : ""}${isVideo ? " thumb-video" : ""}`}
            onClick={onSelect}
        >
            <img src={isVideo ? slide.poster : slide.src} alt={isVideo ? "walkthrough video" : `thumb ${index + 1}`} />
        </div>
    );
}
