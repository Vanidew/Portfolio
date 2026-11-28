// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
}

menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => setMenu(false))
);

// Dark / light theme
const themeBtn = document.getElementById("themeBtn");
try {
  if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
} catch (e) { /* storage unavailable */ }

themeBtn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) { /* storage unavailable */ }
});

// Typing effect
const roles = ["Java Full Stack Developer", "Spring Boot Developer", "React Developer"];
const typing = document.getElementById("typing");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function type() {
  const role = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typing.textContent = role.slice(0, charIndex);
  let delay = deleting ? 40 : 90;

  if (!deleting && charIndex === role.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(type, delay);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(type, 1500);
}

// Project filter
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projects.forEach(p =>
      p.classList.toggle("hide", filter !== "all" && p.dataset.category !== filter)
    );
  });
});

// Reveal sections and highlight the current nav link
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach(s => navObserver.observe(s));
}

// Contact form: no backend, so open the visitor's email app
const MY_EMAIL = "you@example.com"; // change this to your email

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;

  document.getElementById("formStatus").textContent =
    "Opening your email app. Press send there to deliver the message.";
});

document.getElementById("year").textContent = new Date().getFullYear();
