
// Get the contact form
const contactForm = document.getElementById("contactForm");

// Listen for form submission
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get the visitor's name
    const name = document.getElementById("name").value;

    // Display a message
    alert("Thank you, " + name + "! Your message has been received.");

    // Clear the form
    contactForm.reset();

});
