
// ===== GALLERY IMAGE DATA =====

const images = [
    {
        title: "Mountain Escape",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },
    {
        title: "Urban Geometry",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "Coastal Dreams",
        category: "travel",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900"
    },
    {
        title: "Into The Forest",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },
    {
        title: "Modern Lines",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "Golden Journey",
        category: "travel",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
    },
    {
        title: "Quiet Moments",
        category: "people",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900"
    },
    {
        title: "Ocean Blue",
        category: "nature",
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900"
    },
    {
        title: "City Stories",
        category: "people",
        url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900"
    },
    {
        title: "Ancient Beauty",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "Wander More",
        category: "travel",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
    },
    {
        title: "Natural Light",
        category: "people",
        url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900"
    }
];

// ===== ELEMENTS =====

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentImages = [...images];
let currentIndex = 0;

// ===== DISPLAY GALLERY =====

function displayImages(imageList) {
    galleryGrid.innerHTML = "";

    imageList.forEach((image, index) => {
        const item = document.createElement("div");

        item.className = "gallery-item";

        item.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <h3>${image.title}</h3>
        `;

        item.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(item);
    });
}

// ===== CATEGORY FILTER =====

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        currentImages = category === "all"
            ? [...images]
            : images.filter(image =>
                image.category === category
            );

        displayImages(currentImages);
    });
});

// ===== CREATE LIGHTBOX =====

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="close-btn" aria-label="Close">&times;</button>
    <button class="prev-btn" aria-label="Previous">&#10094;</button>
    <img class="lightbox-image" src="" alt="">
    <button class="next-btn" aria-label="Next">&#10095;</button>
    <p class="lightbox-caption"></p>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const caption = lightbox.querySelector(".lightbox-caption");

// ===== OPEN LIGHTBOX =====

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function updateLightbox() {
    const image = currentImages[currentIndex];

    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;
    caption.textContent =
        `${image.title} — ${currentIndex + 1} / ${currentImages.length}`;
}

// ===== CLOSE LIGHTBOX =====

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

lightbox.querySelector(".close-btn")
    .addEventListener("click", closeLightbox);

// ===== NEXT IMAGE =====

function nextImage() {
    currentIndex =
        (currentIndex + 1) % currentImages.length;

    updateLightbox();
}

// ===== PREVIOUS IMAGE =====

function previousImage() {
    currentIndex =
        (currentIndex - 1 + currentImages.length)
        % currentImages.length;

    updateLightbox();
}

lightbox.querySelector(".next-btn")
    .addEventListener("click", nextImage);

lightbox.querySelector(".prev-btn")
    .addEventListener("click", previousImage);

// ===== KEYBOARD NAVIGATION =====

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") previousImage();
});

// ===== INITIALIZE =====

displayImages(images);
