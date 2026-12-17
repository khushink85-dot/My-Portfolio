// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// ==========================================
// TYPING EFFECT
// ==========================================

const typingText =
    document.getElementById("typingText");

const words = [
    "Web Developer",
    "Frontend Developer",
    "UI Designer",
    "JavaScript Developer"
];

let wordIndex = 0;
let characterIndex = 0;

let isDeleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }


    typingText.textContent =
        currentWord.substring(0, characterIndex);


    let speed = isDeleting ? 60 : 100;


    if (!isDeleting &&
        characterIndex === currentWord.length) {

        speed = 1500;

        isDeleting = true;

    }


    if (isDeleting &&
        characterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        speed = 500;
    }


    setTimeout(typeEffect, speed);
}


typeEffect();


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const subject =
        document.getElementById("subject").value;

    const message =
        document.getElementById("message").value;


    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        alert("Please fill all fields.");

        return;
    }


    alert(
        "Thank you " +
        name +
        "! Your message has been received."
    );


    contactForm.reset();

});


// ==========================================
// ACTIVE NAVIGATION ON SCROLL
// ==========================================

const sections =
    document.querySelectorAll("section");

const links =
    document.querySelectorAll("#navbar a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    links.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements =
    document.querySelectorAll(
        ".skill-card, .project-card, .service-card, .about-content"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    observer.observe(element);

});
