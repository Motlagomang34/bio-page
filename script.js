
// Project information
const projects = [
    {
        title: "Bio Website",
        description: "Created a personal bio website using HTML and CSS."
    },
    {
        title: "E-commerce Landing",
        description: "Created a product page using CSS Flexbox."
    },
    {
        title: "Portfolio Website",
        description: "Created a website showing my skills and projects."
    },
    {
        title: "Contact Form",
        description: "Created a contact form using HTML and JavaScript."
    }
];

// Display project cards
const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
    projects.forEach(function(project) {
        const card = document.createElement("article");
        card.className = "project-card";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = project.description;

        card.appendChild(heading);
        card.appendChild(paragraph);

        projectsGrid.appendChild(card);
    });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 2) {
            formMessage.textContent =
                "Please enter at least 2 characters for your name.";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent =
                "Your message must be at least 10 characters.";
            return;
        }

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your message was received.";

        contactForm.reset();
    });
}

// Dark Mode
const darkModeToggle = document.getElementById("darkModeToggle");

function updateThemeButton() {
    if (!darkModeToggle) return;

    const isDarkMode = document.body.classList.contains("dark-mode");

    darkModeToggle.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
    darkModeToggle.setAttribute("aria-pressed", isDarkMode);
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

// Switch between Dark Mode and Light Mode
if (darkModeToggle) {
    darkModeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const isDarkMode = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDarkMode ? "dark" : "light");

        updateThemeButton();
    });
}
