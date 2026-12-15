const root = document.documentElement;
document.getElementById("theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const reactions = new IntersectionObserver((entries) => {
  for (const { target, intersectionRatio } of entries) {
    if (intersectionRatio < 0.6) continue;
    reactions.unobserve(target);
    if (!motion.matches) continue;
    if (target.dataset.strip) target.src = target.dataset.strip;
    const play = () => target.classList.add("play");
    if (target.complete) play();
    else target.addEventListener("load", play, { once: true });
  }
}, { threshold: 0.6 });
document.querySelectorAll(".callout img, .goodbye img").forEach(img => reactions.observe(img));

// Contents follows the scroll
const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    tocLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "0px 0px -70% 0px" });
document.querySelectorAll(".content h2[id]").forEach((h) => observer.observe(h));
