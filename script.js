// Toggle nav menu on hamburger click
document.querySelector(".hamburger").addEventListener("click", function () {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.toggle("open");
  // Update aria-expanded for accessibility
  const isOpen = navMenu.classList.contains("open");
  this.setAttribute("aria-expanded", isOpen);
});

const form = document.querySelector(".contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function getErrorEl(input) {
  const id = input.getAttribute("aria-describedby");
  return id ? document.getElementById(id) : null;
}

function setError(input, message) {
  const el = getErrorEl(input);
  if (el) el.textContent = message;
  input.classList.add("input-error");
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const el = getErrorEl(input);
  if (el) el.textContent = "";
  input.classList.remove("input-error");
  input.removeAttribute("aria-invalid");
}

function validateName() {
  const v = nameInput.value.trim();
  if (!v) {
    setError(nameInput, "Please enter your name.");
    return false;
  }
  if (v.length < 2) {
    setError(nameInput, "Name must be at least 2 characters.");
    return false;
  }
  clearError(nameInput);
  return true;
}

function validateEmail() {
  const v = emailInput.value.trim();
  if (!v) {
    setError(emailInput, "Please enter your email.");
    return false;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
    setError(emailInput, "Please enter a valid email address.");
    return false;
  }
  clearError(emailInput);
  return true;
}

function validateMessage() {
  const v = messageInput.value.trim();
  if (!v) {
    setError(messageInput, "Please enter a message.");
    return false;
  }
  if (v.length < 10) {
    setError(messageInput, "Message must be at least 10 characters.");
    return false;
  }
  clearError(messageInput);
  return true;
}

[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (input === nameInput) validateName();
    else if (input === emailInput) validateEmail();
    else validateMessage();
  });
});

form.addEventListener("submit", (e) => {
  const a = validateName();
  const b = validateEmail();
  const c = validateMessage();
  if (!(a && b && c)) {
    e.preventDefault();
  }
});

const modal = document.getElementById("project-modal");
const overlay = modal.querySelector(".modal-overlay");
const closeBtn = modal.querySelector(".modal-close");
const content = modal.querySelector(".modal-content");

function openModal(article) {
  const img = article.querySelector("img");
  const caption = article.querySelector("figcaption")?.textContent || "";
  const description = article.querySelector("p")?.textContent || "";
  content.innerHTML = "";
  const frag = document.createDocumentFragment();
  if (img) {
    const modalImg = img.cloneNode(true);
    modalImg.removeAttribute("width");
    modalImg.removeAttribute("height");
    frag.appendChild(modalImg);
  }
  const titleEl = document.createElement("h4");
  titleEl.textContent = caption || "Project";
  frag.appendChild(titleEl);
  const descEl = document.createElement("p");
  descEl.textContent = description;
  frag.appendChild(descEl);
  content.appendChild(frag);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

Array.from(document.querySelectorAll("#projects article")).forEach((article) => {
  article.addEventListener("click", () => openModal(article));
});

overlay.addEventListener("click", closeModal);
closeBtn.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

