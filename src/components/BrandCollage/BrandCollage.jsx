import BRANDS from "../../data/brands";
import "./BrandCollage.css";

// Collage of a project's brand identity: mark, wordmark, icons, pattern and
// palette. Renders nothing for projects without brand pieces.
function BrandCollage({ slug, title }) {
    const brand = BRANDS[slug];
    if (!brand) return null;

    return (
        <section className="brand-collage" aria-label={`${title} brand identity`}>
            <header className="brand-collage-head">
                <span className="brand-collage-label mono">Brand identity</span>
                <p className="brand-collage-note">{brand.note}</p>
            </header>

            <div className="brand-grid">
                {brand.tiles.map((tile) =>
                    tile.pattern ? (
                        <div
                            key={tile.slot}
                            className={`brand-tile brand-tile-pattern brand-slot-${tile.slot}`}
                            style={{
                                backgroundColor: tile.bg,
                                backgroundImage: `url("${tile.pattern}")`,
                                ...(tile.patternSize && { backgroundSize: tile.patternSize, backgroundRepeat: "repeat", backgroundPosition: "center" }),
                            }}
                            aria-hidden="true"
                        />
                    ) : (
                        <figure
                            key={tile.slot}
                            className={`brand-tile brand-slot-${tile.slot}`}
                            style={{ background: tile.bg }}
                        >
                            <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" />
                        </figure>
                    )
                )}

                <div className="brand-tile brand-palette brand-slot-pal">
                    {brand.palette.map((c) => (
                        <div key={c.hex} className="brand-swatch" style={{ background: c.hex }}>
                            <span className="brand-swatch-hex mono">{c.hex}</span>
                            <span className="brand-swatch-name">{c.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BrandCollage;
