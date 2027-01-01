import { renderOverview } from "./modules/overview.js";

/**
 * Visar vald vy och döljer övriga vyer.
 */
function showView() {
    const viewId = window.location.hash.slice(1);
    const views = document.querySelectorAll(".view");

    const activeView = ["overview", "budget", "expenses"].includes(viewId)
        ? viewId
        : "overview";

    // Visar endast den valda vyn.
    for (const view of views) {
        view.hidden = view.id !== activeView;
    }

    // Markerar den aktiva navigeringslänken.
    const links = document.querySelectorAll(".header__nav a");

    for (const link of links) {
        if (link.getAttribute("href") === "#" + activeView) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    }
}

// Uppdaterar vyn när användaren navigerar.
window.addEventListener("hashchange", showView);

// Visar innehållet när webbplatsen öppnas.
renderOverview();
showView();