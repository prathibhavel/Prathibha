// Simple fade-in animation for sections
document.querySelectorAll("section").forEach((sec, i) => {
  sec.style.opacity = 0;
  setTimeout(() => {
    sec.style.transition = "opacity 1s ease-in";
    sec.style.opacity = 1;
  }, 500 * i);
});