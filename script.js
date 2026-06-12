const slider = document.querySelector('.card-slider');

document.querySelector('.next').addEventListener('click', () => {
    slider.scrollBy({
        left: 450,
        behavior: 'smooth'
    });
});

document.querySelector('.prev').addEventListener('click', () => {
    slider.scrollBy({
        left: -450,
        behavior: 'smooth'
    });
});

const buttons = document.querySelectorAll(".zoom-btn");
const image = document.getElementById("galleryImg");
const zoomValue = document.querySelector(".zoom-value");

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        buttons.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        // animasi gambar
        image.style.opacity = 0;

        setTimeout(() => {
            image.src = btn.dataset.img;
            image.style.opacity = 1;
        }, 200);

        // animasi zoom value
        zoomValue.style.opacity = 0;

        setTimeout(() => {
            zoomValue.textContent = btn.dataset.zoom;
            zoomValue.style.opacity = 1;
        }, 150);

    });

});

const galleryNav = document.querySelector(".gallery-nav");

const rightArrow = document.querySelector(".nav-arrow.right");
const leftArrow = document.querySelector(".nav-arrow.left");

rightArrow.addEventListener("click", () => {
    galleryNav.scrollBy({
        left: 200,
        behavior: "smooth"
    });
});

leftArrow.addEventListener("click", () => {
    galleryNav.scrollBy({
        left: -200,
        behavior: "smooth"
    });
});

zoomValue.style.opacity = 1;
zoomValue.style.transform = "translateY(0)";

setTimeout(() => {
    zoomValue.textContent = btn.dataset.zoom;
    zoomValue.style.opacity = 1;
    zoomValue.style.transform = "translateY(0)";
}, 150);

const photoSlider = document.querySelector(".photo-slider");

document.querySelector(".next-gallery")
.addEventListener("click", () => {

    photoSlider.scrollBy({
        left: 450,
        behavior: "smooth"
    });

});

document.querySelector(".prev-gallery")
.addEventListener("click", () => {

    photoSlider.scrollBy({
        left: -450,
        behavior: "smooth"
    });

});

const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("show");

    if (mobileMenu.classList.contains("show")) {

        menuBtn.classList.remove("ri-menu-line");
        menuBtn.classList.add("ri-close-line");

        document.body.style.overflow = "hidden";

    } else {

        menuBtn.classList.remove("ri-close-line");
        menuBtn.classList.add("ri-menu-line");

        document.body.style.overflow = "auto";

    }

});