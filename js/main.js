// =========================
// TYPING EFFECT
// =========================

const text = "AI & Data Science Student";
/*=========================================
        TYPING ANIMATION
=========================================*/

const typingText = document.getElementById("typing-text");

const roles = [

    "AI & Data Science Student",

    "Machine Learning Enthusiast",

    "Python Developer",

    "Data Analyst"

];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentRole = roles[roleIndex];

    if(!isDeleting){

        typingText.textContent =
        currentRole.substring(0, charIndex);

        charIndex++;

        if(charIndex > currentRole.length){

            isDeleting = true;

            setTimeout(typeEffect,1900);

            return;

        }

    }else{

        typingText.textContent =
        currentRole.substring(0,charIndex);

        charIndex--;

        if(charIndex < 0){

            isDeleting = false;

            roleIndex++;

            if(roleIndex >= roles.length){

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,isDeleting ? 40 : 90);

}

typeEffect();

let index = 0;

function type() {

    if (typingText && index < text.length) {

        typingText.innerHTML += text.charAt(index);

        index++;

        setTimeout(type, 80);

    }

}

if (typingText) {

    type();

}

// =========================
// ACTIVE NAVBAR
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
/* ==========================
      PREMIUM LOADER
========================== */

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    setTimeout(()=>{

        loader.classList.add("hide");

    },1000);

});

/*=========================================
      SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSections);

function revealSections(){

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;

        const revealTop = section.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            section.classList.add("active");

        }

    });

}

// Run once on page load
revealSections();

/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*=========================================
      SCROLL TO TOP BUTTON
=========================================*/

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollBtn.classList.add("show");

    }else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/*=========================================
            CURSOR GLOW
=========================================*/

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});
