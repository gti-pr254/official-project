// Replace with your original WhatsApp number (with 91, no + or spaces) and Email
const COMPANY_WHATSAPP = "919876543210";
const COMPANY_EMAIL = "sales@myhitechpolymers.in";

const form = document.getElementById("enquiryForm");
const emailBtn = document.getElementById("emailBtn");
const statusText = document.getElementById("formStatus");

// Send Enquiry via WhatsApp
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = `*New Website Enquiry - Hi-Tech Polymers*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Email:* ${email}%0A*Requirement:* ${message}`;
  window.open(`https://wa.me{COMPANY_WHATSAPP}?text=${text}`, "_blank");

  statusText.textContent = "Opening WhatsApp to send your enquiry...";
  form.reset();
});

// Send Enquiry via Email
emailBtn.addEventListener("click", function () {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !message) {
    statusText.textContent = "Please fill Name, Phone, and Requirement first.";
    return;
  }

  const subject = encodeURIComponent(`Component Enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nRequirement:\n${message}`);
  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
});

// Smooth Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
