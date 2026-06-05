// OBSERVER FOR SECTIONS
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});
const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach(el => observer.observe(el));

// SECTION SCROLL ANIMATION
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 150;
        if(sectionTop < triggerPoint){
            section.classList.add("show");
        }
    });
});

// ACTIVE NAVBAR LINK
const navLinks = document.querySelectorAll("nav ul li a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(pageYOffset >= sectionTop - sectionHeight/3){
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
});

// PAGE LOAD HOME ANIMATION
window.addEventListener("load", () => {
    const home = document.getElementById("home");
    setTimeout(() => {
        home.classList.add("show");
    }, 300);
});

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector("nav");
window.addEventListener("scroll",()=>{
    if(window.scrollY > 50){
        navbar.style.background="#020617";
        navbar.style.boxShadow="0 4px 20px rgba(0,0,0,0.6)";
    } else {
        navbar.style.background="rgba(15,23,42,0.9)";
        navbar.style.boxShadow="none";
    }
});

// TYPING ANIMATION
const roles = ["Full Stack Developer", "MERN Stack Developer", "Web Developer"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
    if(charIndex < roles[roleIndex].length){
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect,100);
    } else {
        setTimeout(eraseEffect,2000);
    }
}

function eraseEffect(){
    if(charIndex > 0){
        typingElement.textContent = roles[roleIndex].substring(0,charIndex-1);
        charIndex--;
        setTimeout(eraseEffect,50);
    } else {
        roleIndex = (roleIndex+1) % roles.length;
        setTimeout(typeEffect,200);
    }
}

document.addEventListener("DOMContentLoaded",typeEffect);

// PROJECT CARD TILT EFFECT
const projects = document.querySelectorAll(".project");
projects.forEach(project => {
    project.addEventListener("mousemove",(e)=>{
        const rect = project.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY)/20);
        const rotateY = ((centerX - x)/20);
        project.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    project.addEventListener("mouseleave",()=>{
        project.style.transform="rotateX(0) rotateY(0)";
    });
});
const nameElement = document.getElementById("name");
const nameText = nameElement.textContent;
nameElement.textContent = ""; // clear the original text

// Wrap each letter in a span
nameText.split("").forEach((char,index)=>{
    const span = document.createElement("span");
    span.textContent = char;
    span.style.animationDelay = `${index*0.1}s`; // stagger animation
    nameElement.appendChild(span);
});
const menuIcon = document.getElementById("menu-icon");
const navLinkss= document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
    navLinkss.classList.toggle("show");
});
