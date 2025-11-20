let images;
let currentIndex = 0;
let currentCategory = "all";

// Run AFTER page loads
window.onload = function () {
    images = document.querySelectorAll(".gallery img");

    images.forEach((img, index) => {
        img.addEventListener("click", () => {
            currentIndex = index;
            openLightbox(img.src);
        });
    });
};

function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox").style.display = "block";
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// ======================================================
// CATEGORY FILTER
// ======================================================
function filterCategory(category) {
    currentCategory = category;
    applySearch(); // works with search + filter combined
}

// ======================================================
// SEARCH + CATEGORY WORKS TOGETHER (FIXED)
// ======================================================
function applySearch() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    images.forEach(img => {
        let matchesCategory = currentCategory === "all" || img.classList.contains(currentCategory);
        let matchesSearch = img.alt.toLowerCase().includes(searchValue);

        img.style.display = (matchesCategory && matchesSearch) ? "block" : "none";
    });
}

// ======================================================
// LIGHTBOX NEXT / PREV (FULLY FIXED)
// ======================================================
function changeImage(step) {
    // Take only visible images
    let visibleImages = Array.from(images).filter(img => img.style.display !== "none");

    if (visibleImages.length === 0) return;

    // Find index of current image in visibleImages
    let currentVisibleIndex = visibleImages.findIndex(img => img.src === document.getElementById("lightbox-img").src);

    // Move to next/prev
    currentVisibleIndex = (currentVisibleIndex + step + visibleImages.length) % visibleImages.length;

    document.getElementById("lightbox-img").src = visibleImages[currentVisibleIndex].src;

    // Update global index also
    currentIndex = Array.from(images).indexOf(visibleImages[currentVisibleIndex]);
}

// ======================================================
// IMAGE FILTERS
// ======================================================
function applyFilters() {
    let brightness = document.getElementById("brightness").value;
    let grayscale = document.getElementById("grayscale").value;
    let blur = document.getElementById("blur").value;

    images.forEach(img => {
        img.style.filter = `
            brightness(${brightness}%)
            grayscale(${grayscale}%)
            blur(${blur}px)
        `;
    });
}


