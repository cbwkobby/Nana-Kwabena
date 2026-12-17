
// FEATURE 1: MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// FEATURE 2: AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

// FEATURE 3: PLAYER SEARCH
const searchInput = document.getElementById("player-search");
const playerCards = document.querySelectorAll(".player-card");

// Only run the search feature if the search box exists
if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchValue = searchInput.value.toLowerCase();

        playerCards.forEach(function (card) {
            const playerName = card.textContent.toLowerCase();

            if (playerName.includes(searchValue)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// FEATURE 4: PLAYER REGISTRATION FORM

const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const position = document.getElementById("position").value;
        const phone = document.getElementById("phone").value.trim();
        const formMessage = document.getElementById("form-message");

        if (!fullName || !email || !position || !phone) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + fullName + "! Your registration has been received.";

        registrationForm.reset();
    });
}

// FEATURE 4: PLAYER REGISTRATION FORM

const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const position = document.getElementById("position").value;
        const phone = document.getElementById("phone").value.trim();
        const formMessage = document.getElementById("form-message");

        if (!fullName || !email || !position || !phone) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + fullName + "! Your registration has been received.";

        registrationForm.reset();
    });
}
