// PRELOADER

window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
    }, 1200);

});


// TYPING ANIMATION

const typing = document.querySelector(".typing");

const words = [
    "BCA Student",
    "Python Developer",
    "Web Developer",
    "Future Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    } else {

        typing.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1300;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// MOBILE MENU

const menu = document.getElementById("menu");

const navbar = document.getElementById("navbar");

menu.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menu.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");

});


// CLOSE MOBILE MENU

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("light")) {

        icon.className = "fas fa-moon";

    } else {

        icon.className = "fas fa-sun";

    }

});


// BACKGROUND PARTICLES

const particles = document.getElementById("particles");

for (let i = 0; i < 45; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    particle.style.animationDelay =
        Math.random() * 10 + "s";

    particles.appendChild(particle);

}


// SCROLL REVEAL

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ACTIVE NAVBAR LINK

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    document.querySelectorAll("nav a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// CONTACT FORM

document.getElementById("contactForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const subject = document.getElementById("subject").value;

    const message = document.getElementById("message").value;

    const receiver = "yourmail@gmail.com";

    const body =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage: " + message;

    const mailURL =
        "mailto:" + receiver +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    window.location.href = mailURL;

});


// MOUSE GLOW EFFECT

document.addEventListener("mousemove", (e) => {

    const x = e.clientX;
    const y = e.clientY;

    document.body.style.setProperty("--mouse-x", x + "px");

    document.body.style.setProperty("--mouse-y", y + "px");

});