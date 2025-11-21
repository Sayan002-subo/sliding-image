// Get DOM elements
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");
const imageContainer = document.getElementById("imageContainer");

// Set how far to scroll on each click
const scrollAmount = 250; 

// Add click events

rightBtn.addEventListener("click", ()=>{
    imageContainer.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
    });
});

leftBtn.addEventListener("click", ()=>{
    imageContainer.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
    });
});