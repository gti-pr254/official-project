// 1. Real Email Enquiry Submission (via Web3Forms)
document.getElementById("enquiryForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent = "Sending enquiry...";

  const formData = {
    access_key: "YOUR_ACCESS_KEY_HERE", // Web3Forms-la irundhu edutha key podunga
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  try {
    const response = await fetch("https://web3forms.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      status.textContent = "Thank you! Your enquiry has been sent to our email.";
      this.reset();
    } else {
      status.textContent = "Something went wrong. Please call us directly.";
    }
  } catch (error) {
    status.textContent = "Network error. Please try again.";
  }
});
