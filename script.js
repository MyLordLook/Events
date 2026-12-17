/*
 * Shared QR page behavior.
 * The page content stays in place; this script only fades the loading overlay
 * and reveals the campaign message after the short branded loading moment.
 */
(() => {
    const overlay = document.querySelector("[data-loading]");
    const page = document.querySelector("[data-campaign]");

    // Allow the page to work without this script if the expected elements are absent.
    if (!overlay || !page) {
        return;
    }

    // Keep the loading screen visible briefly, then reveal the punchline.
    window.setTimeout(() => {
        overlay.classList.add("fade-out");
        page.classList.add("ready");

        // Remove the faded overlay from the accessibility and layout tree.
        window.setTimeout(() => {
            overlay.hidden = true;
        }, 340);
    }, 800);
})();
