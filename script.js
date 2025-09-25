// Smooth scroll to sections
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if(name && email && message){
    document.getElementById("formStatus").textContent = "✅ Message sent successfully!";
    this.reset();
  } else {
    document.getElementById("formStatus").textContent = "⚠ Please fill all fields!";
  }
});