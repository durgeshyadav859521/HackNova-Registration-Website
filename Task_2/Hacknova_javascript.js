// ===============================
// Loader
// ===============================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1200);
});

// ===============================
// AOS Animation
// ===============================

AOS.init({
    duration: 1000,
    once: true
});

// ===============================
// Countdown Timer
// ===============================

const eventDate = new Date("December 20, 2026 09:00:00").getTime();

const timer = setInterval(function () {

    const now = new Date().getTime();

    const distance = eventDate - now;

    if (distance <= 0) {

        clearInterval(timer);

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);

// ===============================
// Dark Mode
// ===============================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

});

// Close menu after clicking link

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Registration Form Validation
// ===============================

const form = document.getElementById("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const fields = form.querySelectorAll("input, textarea");

    let valid = true;

    fields.forEach(field => {

        if (field.hasAttribute("required")) {

            if (field.value.trim() === "") {

                valid = false;

                field.style.border = "2px solid red";

            }

            else {

                field.style.border = "2px solid #38bdf8";

            }

        }

    });

    if (valid) {

        alert("Application submitted successfully!");

        form.reset();

    }

    else {

        alert("Please fill all required fields.");

    }

});

// Navbar Background on Scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 80) {

        nav.style.background = "#0f172a";

        nav.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";

    }

    else {

        nav.style.background = "rgba(15,23,42,.75)";

        nav.style.boxShadow = "none";

    }

});

// ===============================
// Smooth Reveal Effect
// ===============================

const sections = document.querySelectorAll("section");

const reveal = () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        const trigger = window.innerHeight - 100;

        if (top < trigger) {

            section.style.opacity = "1";

            section.style.transform = "translateY(0px)";

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// Console Message
// ===============================

console.log(
"%cWelcome to HackNova 2026 🚀",
"color:#38bdf8;font-size:18px;font-weight:bold;"
);
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;

}

// ===============================
// Live Clock
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const clock = document.getElementById("clock");

    if (!clock) return;

    function updateClock() {

        const now = new Date();

        const options = {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        };

        clock.textContent = now.toLocaleTimeString("en-IN", options);

    }

    updateClock();

    setInterval(updateClock, 1000);

});