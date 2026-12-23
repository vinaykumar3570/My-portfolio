// Cursor follow animation JS
let cursor = document.getElementById("cursorFollow");

window.addEventListener("mousemove", (e) => {
  // cursor.style.top = e.pageY - 85 + "px";
  // cursor.style.left = e.pageX - 85 + "px";

   cursor.style.transform =
            `translate(${e.clientX - 90}px, ${e.clientY - 90}px)`;
});

/*=============== SHOW MENU ===============*/
const showMenu = (navId, toggleId) => {
  const nav = document.getElementById(navId),
    toggle = document.getElementById(toggleId);

  toggle.addEventListener("click", () => {
    nav.classList.toggle("show-menu");
    toggle.classList.toggle("show-icon");
  });
};
showMenu("nav-menu", "nav-toggle");


// Typing Effect in Hero Section
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

// const textArray = ["Frontend Developer.", "UI Designer.", "Web Developer."];
const textArray = ["UI/UX Designer.", "Graphic Designer.", "Frontend Developer."];
const typingDelay = 200;
const erasingDelay = 100;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    cursorSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    cursorSpan.classList.remove("typing");
    textArrayIndex++;
    if (textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 1100);
  }
}

document.addEventListener("DOMContentLoaded", function () { // On DOM Load initiate the effect
  if (textArray.length) setTimeout(type, newTextDelay + 250);
});


// Navbar close on link click 
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");

document.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show-menu");
        navToggle.classList.remove("show-icon");
    });
});