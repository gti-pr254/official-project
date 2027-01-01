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
// Certificate Viewer & Update Modal Logic
// ==========================================
let currentCertName = "";

function openCertModal(certName) {
  currentCertName = certName;
  const modal = document.getElementById("certModal");
  if (!modal) return;

  document.getElementById("certModalTitle").innerText = certName + " Certificate";
  document.getElementById("certUploadStatus").innerText = "";
  modal.style.display = "flex";

  const savedData = localStorage.getItem("cert_" + certName);
  const savedType = localStorage.getItem("cert_type_" + certName);

  const imgEl = document.getElementById("certImageView");
  const pdfEl = document.getElementById("certPdfView");
  const msgEl = document.getElementById("certEmptyMsg");

  imgEl.style.display = "none";
  pdfEl.style.display = "none";

  if (savedData) {
    msgEl.style.display = "none";
    if (savedType === "application/pdf") {
      pdfEl.src = savedData;
      pdfEl.style.display = "block";
    } else {
      imgEl.src = savedData;
      imgEl.style.display = "block";
    }
  } else {
    msgEl.style.display = "block";
  }
}

function closeCertModal() {
  const modal = document.getElementById("certModal");
  if (modal) {
    modal.style.display = "none";
  }
}

function updateCertificate(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const fileData = e.target.result;
    try {
      localStorage.setItem("cert_" + currentCertName, fileData);
      localStorage.setItem("cert_type_" + currentCertName, file.type);
      openCertModal(currentCertName);
      document.getElementById("certUploadStatus").innerText = "✓ Certificate Updated!";
    } catch (err) {
      alert("File size romba perusa irukku! 2MB-ku kulla irukkira PDF or Image upload pannunga.");
    }
  };
  reader.readAsDataURL(file);
}

// Popup veliya click panna close aagum
window.addEventListener("click", function (e) {
  const modal = document.getElementById("certModal");
  if (e.target === modal) {
    closeCertModal();
  }
});
