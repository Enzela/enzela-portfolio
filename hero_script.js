function openDemo(link) {
  window.open(link, "_blank");
}

function viewProject() {
  document.querySelector(".projects").scrollIntoView({
    behavior: "smooth"
  });
}

function contactMe() {
  document.querySelector(".contact").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); 

  let email = document.getElementById("email").value.toLowerCase();
  const allowedDomains = ["@gmail.com", "@hotmail.com", "@yahoo.com"];

  let isValid = allowedDomains.some(domain => email.endsWith(domain));

  if (!isValid) {
    alert("Invalid email! Only Gmail, Hotmail, or Yahoo allowed.");
    return false;
  }

  alert("Thank you! Your message has been sent.");
  this.reset();
}); // ← missing closing bracket fixed

let text = "Enzela Neupane";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typingText").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 100);
  }
}

window.onload = type;