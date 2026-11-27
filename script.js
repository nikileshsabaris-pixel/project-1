const searchInput = document.querySelector("#destination-search");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function filterDestinations() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.destination.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  resultsCount.textContent = query ? `${visibleCount} ${visibleCount === 1 ? "place" : "places"} found` : "";
  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterDestinations);

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const validationRules = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    validate(value) {
      if (!value.trim()) return "Please enter your name.";
      if (value.trim().length < 2) return "Your name must be at least 2 characters.";
      return "";
    },
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    validate(value) {
      if (!value.trim()) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Please enter a valid email address.";
      return "";
    },
  },
  destination: {
    input: document.querySelector("#destination"),
    error: document.querySelector("#destination-error"),
    validate(value) {
      return value ? "" : "Please choose a destination.";
    },
  },
};

function validateField(field) {
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

Object.values(validationRules).forEach((field) => {
  field.input.addEventListener("input", () => validateField(field));
  field.input.addEventListener("change", () => validateField(field));
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  const isValid = Object.values(validationRules).map(validateField).every(Boolean);

  if (!isValid) {
    enquiryForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const name = validationRules.name.input.value.trim();
  const destination = validationRules.destination.input.value;
  formMessage.textContent = `Thanks, ${name}! Your enquiry about ${destination} is ready. We'll be in touch soon.`;
  enquiryForm.reset();
  Object.values(validationRules).forEach((field) => {
    field.error.textContent = "";
    field.input.removeAttribute("aria-invalid");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
