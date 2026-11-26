const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#year").textContent = new Date().getFullYear();

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input[required], textarea[required]")];
  const email = contactForm.querySelector("#email");
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  let firstInvalidField = null;

  fields.forEach((field) => {
    const isValid = field.value.trim().length > 0 && (field !== email || emailIsValid);
    field.setAttribute("aria-invalid", String(!isValid));
    if (!isValid && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    formMessage.classList.remove("success");
    formMessage.textContent = firstInvalidField === email && email.value.trim()
      ? "Please enter a valid email address."
      : "Please fill in all fields with a valid email address.";
    firstInvalidField.focus();
    return;
  }

  formMessage.classList.add("success");
  formMessage.textContent = "Thanks for your note! This demo is ready to connect to a form service.";
  contactForm.reset();
  fields.forEach((field) => field.removeAttribute("aria-invalid"));
});

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    formMessage.textContent = "";
    formMessage.classList.remove("success");
  });
});
