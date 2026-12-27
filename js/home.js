const images = [
    "images/pexels-artempodrez-6253310.jpg",
    "images/pexels-mica-bassa-2157036390-38718035.jpg",
    "images/pexels-juan-idier-alba-enriquez-2856684-4392782.jpg",
    "images/pexels-hera-permata-s-2157462344-40608839.jpg",
    "images/pexels-cottonbro-7988953.jpg",
    "images/pexels-cottonbro-7988784.jpg"
]

const caption = [
    "karate", "Jiu-jitsu", "Judo", "Muay Thai",
    "Kids Jiu-jitsu", "Kids Judo"
];
let current = 0;

const slideImg = document.querySelector("#slide-img");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");
const slideCaption = document.querySelector("#slide-caption");

function showSlide() {
    slideImg.src = images[current];
    slideCaption.textContent = caption[current];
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
