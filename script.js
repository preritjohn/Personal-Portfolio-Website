
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let response = document.getElementById("response");

    if (name === "" || email === "" || message === "") {
        response.innerHTML = "Please fill all the fields.";
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        response.innerHTML = "Please enter a valid email.";
        return;
    }

    response.innerHTML = "Thank you " + name +
        "! Your message has been validated successfully.";

    contactForm.reset();

});
