const getLayoutTop = (el) => {
    let top = 0;
    let current = el;
    while (current) {
        top += current.offsetTop;
        current = current.offsetParent;
    }
    return top;
};

const syncSectionGap = () => {
    const aboutGrid = document.querySelector(".about-grid");
    const projekty = document.getElementById("projekty");
    if (!aboutGrid || !projekty) return;

    const aboutBottom = getLayoutTop(aboutGrid) + aboutGrid.offsetHeight;
    const projektyTop = getLayoutTop(projekty);
    const gap = Math.max(0, Math.round(projektyTop - aboutBottom));

    document.documentElement.style.setProperty("--section-gap", `${gap}px`);
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncSectionGap);
} else {
    syncSectionGap();
}

window.addEventListener("load", syncSectionGap);
window.addEventListener("resize", syncSectionGap);
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncSectionGap);
}
