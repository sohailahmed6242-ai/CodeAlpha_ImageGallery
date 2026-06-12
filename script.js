const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const caption = document.querySelector(".caption");

const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

const imageData = [...galleryItems].map(item => ({
    src: item.querySelector("img").src,
    title: item.querySelector("h3").textContent
}));

/* -------------------------
   FILTER SYSTEM
-------------------------- */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector(".filter-btn.active")
            .classList.remove("active");

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {
                item.style.display = "block";

                setTimeout(() => {
                    item.style.opacity = "1";
                    item.style.transform = "scale(1)";
                }, 100);

            } else {

                item.style.opacity = "0";
                item.style.transform = "scale(.8)";

                setTimeout(() => {
                    item.style.display = "none";
                }, 300);
            }
        });
    });
});

/* -------------------------
   LIGHTBOX OPEN
-------------------------- */

galleryItems.forEach((item,index) => {

    item.addEventListener("click", () => {

        currentIndex = index;

        showImage(currentIndex);

        lightbox.classList.add("show");
    });
});

/* -------------------------
   SHOW IMAGE
-------------------------- */

function showImage(index){

    lightboxImg.src = imageData[index].src;

    caption.textContent =
        imageData[index].title;
}

/* -------------------------
   NEXT IMAGE
-------------------------- */

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= imageData.length){
        currentIndex = 0;
    }

    showImage(currentIndex);
});

/* -------------------------
   PREVIOUS IMAGE
-------------------------- */

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = imageData.length - 1;
    }

    showImage(currentIndex);
});

/* -------------------------
   CLOSE LIGHTBOX
-------------------------- */

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", e => {

    if(e.target === lightbox){
        lightbox.classList.remove("show");
    }
});

/* -------------------------
   KEYBOARD SUPPORT
-------------------------- */

document.addEventListener("keydown", e => {

    if(!lightbox.classList.contains("show"))
        return;

    if(e.key === "ArrowRight"){
        nextBtn.click();
    }

    if(e.key === "ArrowLeft"){
        prevBtn.click();
    }

    if(e.key === "Escape"){
        closeBtn.click();
    }
});

/* -------------------------
   LAZY LOADING
-------------------------- */

const images = document.querySelectorAll("img");

images.forEach(img => {
    img.loading = "lazy";
});