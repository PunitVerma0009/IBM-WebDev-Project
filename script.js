// Scroll animations
const hiddenEls = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        if (entry.target.id === "skills") {
          document.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = bar.getAttribute("data-width");
          });
        }
      }
    });
  },
  { threshold: 0.2 }
);
hiddenEls.forEach((el) => observer.observe(el));

// Contact form
function sendMessage(e) {
  e.preventDefault();
  document.getElementById("response").innerText =
    "✅ Your message has been sent!";
  setTimeout(() => {
    document.getElementById("response").innerText = "";
  }, 3000);
  e.target.reset();
}

// Back to top
const topBtn = document.getElementById("topBtn");
window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};
topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Project modal
function showProject(title, desc) {
  alert(title + " : " + desc);
}
