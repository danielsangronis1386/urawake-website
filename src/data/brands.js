// Brand identity pieces shown as a collage under a project's slider.
// Keyed by project slug; a project without an entry shows no collage.
//
// Each tile fills a layout slot (see BrandCollage.css):
//   hero: 2x2   wide: 3x1   tall: 1x2   s1-s5: 1x1   band: 2x1
// A tile shows `src` contained, or repeats `pattern` across the tile.
import cjMark from "../assets/cajamarca/brand/mark-ochre.webp";
import cjWordmark from "../assets/cajamarca/brand/wordmark-white.webp";
import cjSun from "../assets/cajamarca/brand/sun-mint.webp";
import cjFigure from "../assets/cajamarca/brand/figure-white.webp";
import cjBird from "../assets/cajamarca/brand/bird-ochre.webp";
import cjAnimal from "../assets/cajamarca/brand/animal-white.webp";
import cjWaves from "../assets/cajamarca/brand/waves-ochre.webp";
import cjSpiral from "../assets/cajamarca/brand/spiral-mint.webp";
import cjPattern from "../assets/cajamarca/brand/pattern.webp";

import eaMarkCoral from "../assets/eliots-adventure/brand/mark-coral.webp";
import eaLockupWhite from "../assets/eliots-adventure/brand/lockup-white.webp";
import eaStackedBlack from "../assets/eliots-adventure/brand/stacked-black.webp";
import eaMarkWhite from "../assets/eliots-adventure/brand/mark-white.webp";
import eaMarkGold from "../assets/eliots-adventure/brand/mark-gold.webp";
import eaFigureWhite from "../assets/eliots-adventure/brand/figure-white.webp";
import eaFigureGold from "../assets/eliots-adventure/brand/figure-gold.webp";
import eaTurtleGold from "../assets/eliots-adventure/brand/turtle-gold.webp";
import eaSpiralBlue from "../assets/eliots-adventure/brand/spiral-blue.webp";

import ttMark from "../assets/tourstodo-website/brand/mark-yellow.webp";
import ttLockupWhite from "../assets/tourstodo-website/brand/lockup-white.webp";
import ttStackedBlack from "../assets/tourstodo-website/brand/stacked-black.webp";
import ttKayak from "../assets/tourstodo-website/brand/kayak-white.webp";
import ttTaino from "../assets/tourstodo-website/brand/taino-orange.webp";
import ttSnorkel from "../assets/tourstodo-website/brand/snorkel-white.webp";
import ttHelmet from "../assets/tourstodo-website/brand/helmet-yellow.webp";
import ttJeep from "../assets/tourstodo-website/brand/jeep-white.webp";
import ttPrWay from "../assets/tourstodo-website/brand/pr-way.webp";

const BRANDS = {
    cajamarca: {
        note: "Vicuña mark, wordmark, icon set and palette, designed from scratch.",
        tiles: [
            { slot: "hero", src: cjMark, bg: "#FCFBF9", alt: "Cajamarca vicuña mark in ochre" },
            { slot: "wide", src: cjWordmark, bg: "#C0392B", alt: "Cajamarca.com wordmark in white on clay red" },
            { slot: "tall", src: cjFigure, bg: "#C8860A", alt: "Petroglyph figure icon" },
            { slot: "s1", src: cjSun, bg: "#111111", alt: "Sun icon" },
            { slot: "s2", src: cjWaves, bg: "#FCFBF9", alt: "Water flow device" },
            { slot: "s3", src: cjSpiral, bg: "#111111", alt: "Volute device" },
            { slot: "s4", src: cjBird, bg: "#111111", alt: "Bird icon" },
            { slot: "s5", src: cjAnimal, bg: "#C0392B", alt: "Animal icon from Cajamarca ceramics" },
            { slot: "band", pattern: cjPattern, bg: "#111111" },
        ],
        palette: [
            { name: "Ochre", hex: "#C8860A" },
            { name: "Clay red", hex: "#C0392B" },
            { name: "Turquoise", hex: "#00BCD4" },
            { name: "Black", hex: "#111111" },
            { name: "Off-white", hex: "#FCFBF9" },
        ],
    },

    "eliots-adventures": {
        note: "Symbol, logo lockups, icon set and palette, designed from scratch with Janyerlyn Morales.",
        tiles: [
            { slot: "hero", src: eaMarkCoral, bg: "#F8FBFA", alt: "Eliot's Adventures symbol in coral" },
            { slot: "wide", src: eaLockupWhite, bg: "#004D7A", alt: "Eliot's Adventures horizontal logo in white on navy" },
            { slot: "tall", src: eaFigureWhite, bg: "#EB5D3E", alt: "Figure icon in white on coral" },
            { slot: "s1", src: eaTurtleGold, bg: "#111111", alt: "Turtle icon in gold" },
            { slot: "s2", src: eaSpiralBlue, bg: "#F8FBFA", alt: "Spiral icon in blue" },
            { slot: "s3", src: eaMarkWhite, bg: "#005EA2", alt: "Eliot's Adventures symbol in white on blue" },
            { slot: "s4", src: eaFigureGold, bg: "#004D7A", alt: "Figure icon in gold on navy" },
            { slot: "s5", src: eaStackedBlack, bg: "#D8AA4D", alt: "Eliot's Adventures stacked logo in black on gold" },
            { slot: "band", pattern: eaMarkGold, patternSize: "64px", bg: "#111111" },
        ],
        palette: [
            { name: "Coral", hex: "#EB5D3E" },
            { name: "Gold", hex: "#D8AA4D" },
            { name: "Blue", hex: "#005EA2" },
            { name: "Navy", hex: "#004D7A" },
            { name: "Off-white", hex: "#F8FBFA" },
        ],
    },

    "tourstodo-pr": {
        note: "Retouched logo plus a brand structure: lockups, icon system and palette, with Janyerlyn Morales.",
        tiles: [
            { slot: "hero", src: ttMark, bg: "#111111", alt: "ToursToDo PR compass mark in yellow" },
            { slot: "wide", src: ttLockupWhite, bg: "#F96714", alt: "ToursToDo PR horizontal logo in white on orange" },
            { slot: "tall", src: ttStackedBlack, bg: "#F8B619", alt: "ToursToDo PR stacked logo in black on yellow" },
            { slot: "s1", src: ttKayak, bg: "#008421", alt: "Kayak icon" },
            { slot: "s2", src: ttTaino, bg: "#FFFFFF", alt: "Taíno sun icon in orange" },
            { slot: "s3", src: ttSnorkel, bg: "#111111", alt: "Snorkel icon" },
            { slot: "s4", src: ttHelmet, bg: "#008421", alt: "Cave helmet icon in yellow" },
            { slot: "s5", src: ttJeep, bg: "#F96714", alt: "Jeep icon" },
            { slot: "band", src: ttPrWay, bg: "#111111", alt: "Do it the Puerto Rico way lettering" },
        ],
        palette: [
            { name: "Yellow", hex: "#F8B619" },
            { name: "Orange", hex: "#F96714" },
            { name: "Green", hex: "#008421" },
            { name: "Black", hex: "#000000" },
            { name: "White", hex: "#FFFFFF" },
        ],
    },
};

export default BRANDS;
