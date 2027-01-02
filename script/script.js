// Replace with your original WhatsApp number (with 91, no + or spaces) and Email
const COMPANY_WHATSAPP = "919363530542";
const COMPANY_EMAIL = "hitechpolymershsr@gmail.com";

const form = document.getElementById("enquiryForm");
const emailBtn = document.getElementById("emailBtn");
const statusText = document.getElementById("formStatus");

// Send Enquiry via WhatsApp
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const text = `*New Website Enquiry - Hi-Tech Polymers*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Email:* ${email}%0A*Requirement:* ${message}`;
    window.open(`https://wa.me/${COMPANY_WHATSAPP}?text=${text}`, "_blank");

    if (statusText) {
      statusText.textContent = "Opening WhatsApp to send your enquiry...";
    }
    form.reset();
  });
}

// Send Enquiry via Email
if (emailBtn) {
  emailBtn.addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
      if (statusText) {
        statusText.textContent = "Please fill Name, Phone, and Requirement first.";
      }
      return;
    }

    const subject = encodeURIComponent(`Component Enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nRequirement:\n${message}`);
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
  });
}

// Smooth Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// ==========================================
// Certificate Viewer Modal (Read-Only for Visitors)
// ==========================================
const CERTIFICATES = {
  "ISO 9001:2015": "certificates/iso-9001.jpg",
  "IATF 16949:2016": "certificates/iatf-16949.jpg"
};

function openCertModal(certName) {
  const modal = document.getElementById("certModal");
  const titleEl = document.getElementById("certModalTitle");
  const pdfEl = document.getElementById("certPdfView");
  const imgEl = document.getElementById("certImageView");
  const uploadBar = document.querySelector(".cert-upload-bar");

  if (!modal) return;

  titleEl.innerText = certName + " Certificate";
  if (uploadBar) uploadBar.style.display = "none"; // Hide upload/delete from visitors

  const filePath = CERTIFICATES[certName];
  if (filePath && filePath.endsWith(".pdf")) {
    imgEl.style.display = "none";
    pdfEl.src = filePath;
    pdfEl.style.display = "block";
  } else if (filePath) {
    pdfEl.style.display = "none";
    imgEl.src = filePath;
    imgEl.style.display = "block";
  }

  modal.style.display = "flex";
}

function closeCertModal() {
  const modal = document.getElementById("certModal");
  if (modal) modal.style.display = "none";
}

window.addEventListener("click", function (e) {
  const modal = document.getElementById("certModal");
  if (e.target === modal) closeCertModal();
});
