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
    const company = document.getElementById("company") ? document.getElementById("company").value.trim() : "";
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const text = `*New Website Enquiry - Hi-Tech Polymers*%0A%0A*Name:* ${name}%0A*Company:* ${company}%0A*Phone:* ${phone}%0A*Email:* ${email}%0A*Requirement:* ${message}`;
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
    const company = document.getElementById("company") ? document.getElementById("company").value.trim() : "";
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
      if (statusText) {
        statusText.textContent = "Please fill Name, Phone, and Requirement first.";
      }
      return;
    }

    const subject = encodeURIComponent(`Component Enquiry from ${name} (${company})`);
    const body = encodeURIComponent(`Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nEmail: ${email}\n\nRequirement:\n${message}`);
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
  });
}

// ==========================================
// Certificate Viewer Modal (Read-Only for Visitors)
// ==========================================
const CERTIFICATES = {
  "ISO 9001:2015": "certificates/iso-9001.jpg",
  "IATF 16949:2016": "certificates/iatf-16949.jpg",
  "WRAS Approval": "certificates/wras.jpg",
  "BIS Licence": "certificates/bis.jpg",
  "EN Standards": "certificates/en.jpg"
};

function openCertModal(certName) {
  const modal = document.getElementById("certModal");
  const titleEl = document.getElementById("certModalTitle");
  const pdfEl = document.getElementById("certPdfView");
  const imgEl = document.getElementById("certImageView");

  if (!modal) return;

  titleEl.innerText = certName + " Certificate";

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

window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeCertModal();
});

// ==========================================
// Mobile Hamburger Menu & Dropdown Toggle
// ==========================================
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.querySelector(".nav-links");

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    mobileMenuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
  });

  // Close mobile menu when clicking a normal link or sub-link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768 && !this.parentElement.classList.contains("dropdown")) {
        navLinks.classList.remove("active");
        mobileMenuBtn.textContent = "☰";
      }
    });
  });
}

// Mobile Dropdown Accordion Toggle
document.querySelectorAll(".dropdown > a").forEach((dropLink) => {
  dropLink.addEventListener("click", function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const parentLi = this.parentElement;
      
      // Close other open dropdowns
      document.querySelectorAll(".dropdown").forEach((item) => {
        if (item !== parentLi) item.classList.remove("open");
      });

      parentLi.classList.toggle("open");
    }
  });
});
// Smooth Scroll Reveal Animation (All Sections & Cards)
const revealTargets = document.querySelectorAll(
  '.section, .card, .product-card, .prod-card, .media-card, .cap-card, .capability-card, .client-box, .client-logo-card, .stat-item, .fact-box, .proc-step, .ref-metric-card, .ref-showcase-box, .about-highlight-card, .map-box, .enquiry-form'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });

revealTargets.forEach((el) => revealObserver.observe(el));
/* =========================================================
   SMOOTH SCROLL REVEAL & CARD HOVER ANIMATIONS (ALL PAGES)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Inject smooth animation CSS automatically
  const animStyle = document.createElement("style");
  animStyle.textContent = `
    .reveal-item {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                  transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .reveal-item.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .fact-box, .leader-card, .vm-card, .val-item, .award-feature, .cert-box, .cap-card, .product-card, .card, .ref-metric-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease !important;
    }
    .fact-box:hover, .leader-card:hover, .vm-card:hover, .val-item:hover, .award-feature:hover, .cert-box:hover, .cap-card:hover, .product-card:hover, .card:hover, .ref-metric-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 14px 30px rgba(0, 119, 200, 0.12) !important;
    }
  `;
  document.head.appendChild(animStyle);

  // 2. Select all sections, headings, grids & cards across all pages
  const targets = document.querySelectorAll(
    "section h1, section h2, .hero-desc, .vm-sub, .hero-img-box, .vm-banner, " +
    ".fact-box, .leader-card, .vm-card, .val-item, .award-feature, .cert-box, " +
    ".cap-card, .product-card, .card, .stat-item, .proc-step, .ref-metric-card, .enquiry-form"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, (index % 4) * 90);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    el.classList.add("reveal-item");
    observer.observe(el);
  });
});
