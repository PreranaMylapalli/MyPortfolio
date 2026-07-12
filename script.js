// ================================
// Portfolio JavaScript
// ================================

// Active Navbar on Scroll
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    let top = window.scrollY;

    sections.forEach(sec => {

        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
        }

    });

};


// Smooth Scrolling

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Header Background on Scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "rgba(15,23,42,0.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";

    }

    else{

        header.style.background = "rgba(15,23,42,0.85)";
        header.style.boxShadow = "none";

    }

});


// Home Image Animation

const homeImage = document.querySelector(".home-img img");

if(homeImage){

    setInterval(() => {

        homeImage.style.transform = "scale(1.04)";

        setTimeout(() => {

            homeImage.style.transform = "scale(1)";

        },600);

    },3000);

}


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(".skill-box,.project-box,.contact-box,.about-container");

const reveal = () => {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

reveal();

window.addEventListener("scroll", reveal);


// Initial Animation Style

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = "all 0.8s ease";

});


// Welcome Message

window.onload = () => {

    console.log("Welcome to Prerana Mylapalli Portfolio!");

};