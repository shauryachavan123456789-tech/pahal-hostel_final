// Booking Logic
function sendBooking(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let mobile = document.getElementById("mobile").value;
  let room = document.getElementById("room").value;

  document.getElementById("popup").style.display = "flex";

  setTimeout(() => {
    let msg = `Hello! I would like to book a stay at Pahal Girls Hostel.\n\n*Details:*\nName: ${name}\nMobile: ${mobile}\nRoom Preference: ${room}`;
    let encodedMsg = encodeURIComponent(msg);
    
    window.open(`https://wa.me/918830575044?text=${encodedMsg}`, "_blank");
    closePopup();
  }, 1500);
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
  document.querySelector("form").reset();
}

// FAQ Logic
function toggle(el) {
  el.classList.toggle("active");
}

// Menu Tab Logic
function openMenu(evt, dayName) {
  let tabcontent = document.getElementsByClassName("tab-content");
  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  let tablinks = document.getElementsByClassName("tab-btn");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  document.getElementById(dayName).style.display = "block";
  evt.currentTarget.className += " active";
}

// Review Slider
const reviews = [
  "Living here is safe, clean, and peaceful with supportive staff and excellent facilities.",
  "This hostel stands out because of its cleanliness, proper security, and comfortable rooms.",
  "The location is convenient and the environment is positive and homely.",
  "One of the best hostels in Latur with a great study and living atmosphere."
];

let i = 0;

function startReviews() {
  let box = document.getElementById("review");
  if (!box) return;

  box.innerText = `"${reviews[0]}"`;

  setInterval(() => {
    box.style.opacity = 0;
    setTimeout(() => {
      i = (i + 1) % reviews.length;
      box.innerText = `"${reviews[i]}"`;
      box.style.opacity = 1;
    }, 500); 
  }, 4500); 
}

// Scroll Animation Logic
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1 
  });

  reveals.forEach((el) => {
    observer.observe(el);
  });
}

// Initialize everything on load
document.addEventListener("DOMContentLoaded", () => {
  startReviews();
  initScrollAnimations();
});