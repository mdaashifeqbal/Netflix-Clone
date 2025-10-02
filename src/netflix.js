const viewButtons = document.querySelectorAll(".viewButton");

viewButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const content = btn.parentElement.nextElementSibling;

    // Check if this content is already open
    const isOpen = !content.classList.contains("hidden");

    // Close all contents first
    viewButtons.forEach((element) => {
      const otherContent = element.parentElement.nextElementSibling;
      otherContent.classList.add("hidden");
    

    });

   btn.querySelectorAll("span").forEach((span) => {
  span.classList.toggle("rotate-45");
   
});


    // If it wasn't open, open it
    if (!isOpen) {
      content.classList.remove("hidden");
       
    }
  });
});





// smoothe scrolling
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);