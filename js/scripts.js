// HAMBURGER MENU
  // Wait for the page to load
  document.addEventListener('DOMContentLoaded', () => {

    // Get the hamburger icon element by its ID
    const hamburger = document.getElementById('hamburger-menu');

    // Get the menu element by its ID
    const menu = document.getElementById('menu');

    // Add a click event listener to the hamburger icon
    hamburger.addEventListener('click', () => {
      // Toggle the 'hidden' class on the menu
      menu.classList.toggle('hidden');

      // (Optional) Toggle an 'active' class on the hamburger
      // to change its appearance (e.g., turn into an 'X')
      hamburger.classList.toggle('active');
    });
  });


// DATE & TIME

function updateDateTime() {
  let now = new Date();
  let options = {
    weekday: "long", year: "numeric", month: "long", 
    day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit"
  };
  document.getElementById("date-time").innerHTML = now.toLocaleString("en-US", options);
}

// update immediately
updateDateTime();
// update every second
setInterval(updateDateTime, 1000);

//SLIDESHOW

let slideIndex = 0;
autoShowSlides();

function autoShowSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  
  // Hide all slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  // Increment index and reset if it goes beyond the last slide
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  
  // Display the current slide
  slides[slideIndex - 1].style.display = "block";  
  
  // Call this function again after 5 seconds (5000 milliseconds)
  setTimeout(autoShowSlides, 5000); 
}