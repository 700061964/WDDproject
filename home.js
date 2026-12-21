const images = [
    "images/uriel-soberanes-ngd2uo1eyZg-unsplash.jpg",
    "images/ashima-pargal-o3KQX_VLhVY-unsplash.jpg",
    "images/nguyen-hung-FktPF6cwIWo-unsplash.jpg"
]

let current = 0;

const slideImg = document.querySelector("#slide-img");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");
<<<<<<< HEAD
=======
const slidecaption = document.querySelector("#slide-caption");
>>>>>>> dbf7f52 (fixed Github)

function showSlide() {
    slideImg.src = images[current];
}

nextBtn.addEventListener("click", function() {
    current = current + 1;
    if(current === images.length)
    {
        current = 0;
    }
    showSlide();
})

prevBtn.addEventListener("click", function() {
    current = current - 1;
    if(current < 0)
    {
        current = images.length -1;
    }
    showSlide();
})
