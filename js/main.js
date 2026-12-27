const toggleButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");

toggleButton.addEventListener("click",  function(){
    nav.classList.toggle("open");
    if(nav.classList.contains("open")) {
        toggleButton.textContent = "close";
    }
    else{
        toggleButton.textContent = "Menu";
    }
});