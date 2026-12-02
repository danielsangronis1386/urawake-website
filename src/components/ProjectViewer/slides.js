// A project's walkthrough video (if any) leads the slider, followed by its screenshots.
export function buildSlides({ video, videoPoster, images }) {
    const shots = images.map((src) => ({ type: "image", src }));
    return video ? [{ type: "video", src: video, poster: videoPoster }, ...shots] : shots;
}
