const startButton = document.getElementById("startButton");
const loadingScreen = document.getElementById("loading");
const percentLabel = document.getElementById("loadPercent");
const loadingFill = document.querySelector(".loading-fill");
const aboutScreen = document.getElementById("about");
const flipCard = document.getElementById("flipCard");

startButton.addEventListener("click", () => {
  loadingScreen.classList.add("active");
  loadingScreen.scrollIntoView({ behavior: "smooth", block: "start" });
  let progress = 0;
  percentLabel.textContent = "0";
  loadingFill.style.width = "0%";
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 9) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      percentLabel.textContent = progress;
      loadingFill.style.width = progress + "%";
      setTimeout(() => {
        document.getElementById("about").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 450);
    } else {
      percentLabel.textContent = progress;
      loadingFill.style.width = progress + "%";
    }
  }, 150);
});

const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) aboutScreen.classList.add("in-view");
  });
}, { threshold: 0.25 });
aboutObserver.observe(aboutScreen);

flipCard.addEventListener("click", () => {
  flipCard.classList.toggle("flipped");
  flipCard.setAttribute("aria-pressed", flipCard.classList.contains("flipped") ? "true" : "false");
});

// Highlight the navigation destination and allow the landing page to be revisited.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target && target.id === "about") target.classList.remove("in-view");
  });
});
