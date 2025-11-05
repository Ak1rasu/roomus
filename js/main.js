let slideIndex = 0;
let slideInterval;
const slideshowContainer = document.getElementById("slideshow");

function showSlides() {
  const slides = document.getElementsByClassName("slides");
  const dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
}

function startSlideshow() {
  showSlides();
  slideInterval = setInterval(showSlides, 4000);
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

function currentSlide(n) {
  slideIndex = n - 1;
  showSlides();
}

slideshowContainer.addEventListener("mouseenter", stopSlideshow);
slideshowContainer.addEventListener("mouseleave", startSlideshow);

startSlideshow();
