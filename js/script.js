
// ==========================================
// 1. Welcome Alert
// ==========================================

if (!sessionStorage.getItem("welcomeShown")) {
    alert("Welcome to Nandini's Personal Portfolio!");
    sessionStorage.setItem("welcomeShown", "true");
}


// ==========================================
// 2. Time-Based Greeting
// ==========================================

const hour = new Date().getHours();

let greeting;

if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 17) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";
}

document.getElementById("greeting").textContent =
    greeting + "! Welcome to my portfolio.";

    
// ==========================================
// 3. Automatically Update Footer Year
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 4. Dark and Light Theme Toggle
// ==========================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});


// ==========================================
// 5. Generate Skills Using JavaScript Array
// ==========================================

const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Python",
    "Git",
    "GitHub"
];

const skillsContainer =
    document.getElementById("skillsContainer");

skills.forEach(function (skill) {

    const card = document.createElement("div");

    card.className = "skill-card";

    card.textContent = skill;

    skillsContainer.appendChild(card);

});


// ==========================================
// 6. Generate Project Cards Using Array
// ==========================================

const projects = [

    {
        title: "Personal Portfolio Website",
        description:
            "A responsive personal portfolio built using HTML, CSS and JavaScript.",
        image:
            "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600",
        link:
            "https://github.com/nandini-dev03/N230434"
    },

    {
        title: "HTML Practice Project",
        description:
            "A practice project to demonstrate HTML elements, links, tables and forms.",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        link:
            "https://github.com/nandini-dev03/N230434"
    },

    {
        title: "JavaScript Practice Project",
        description:
            "A practice project to explore JavaScript functions, events and DOM manipulation.",
        image:
            "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
        link:
            "https://github.com/nandini-dev03/N230434"
    }

];

const projectsContainer =
    document.getElementById("projectsContainer");

projects.forEach(function (project) {

    const card = document.createElement("article");

    card.className = "project-card";

    card.innerHTML = `
        <img src="${project.image}"
             alt="${project.title} project screenshot">

        <div class="project-info">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <a href="${project.link}"
               class="project-link"
               target="_blank"
               rel="noopener noreferrer">
                View Project →
            </a>

        </div>
    `;

    projectsContainer.appendChild(card);

});


// ==========================================
// 7. Confirm Before Opening External Project
// ==========================================

projectsContainer.addEventListener("click", function (event) {

    const link = event.target.closest(".project-link");

    if (!link) {
        return;
    }

    event.preventDefault();

    const confirmed = confirm(
        "Do you want to open this project on GitHub?"
    );

    if (confirmed) {
        window.open(link.href, "_blank", "noopener");
    }

});


// ==========================================
// 8. Contact Form Validation
// ==========================================

const contactForm =
    document.getElementById("contactForm");

const formMsg =
    document.getElementById("formMsg");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("msg").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMsg.textContent =
            "Name must have at least 3 characters.";

        formMsg.style.color = "red";

    }

    else if (!emailPattern.test(email)) {

        formMsg.textContent =
            "Please enter a valid email address.";

        formMsg.style.color = "red";

    }

    else if (message.length < 10) {

        formMsg.textContent =
            "Message must have at least 10 characters.";

        formMsg.style.color = "red";

    }

    else {

        formMsg.textContent =
            "Thank you, " + name +
            "! Your message is ready to send.";

        formMsg.style.color = "green";

        contactForm.reset();

    }

});


// ==========================================
// 9. Back to Top Button
// ==========================================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
