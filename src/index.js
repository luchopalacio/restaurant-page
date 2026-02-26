import './styles/global.css';
import { loadHome } from "./modules/home.js";
import { loadMenu } from "./modules/menu.js";
import { loadContact } from "./modules/contact.js";

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");
const buttons = document.querySelectorAll('nav button');

function navigate(loadFunction, buttonId) {
    const content = document.querySelector("#content");
    
    content.classList.remove("fade-in");

    content.innerHTML = "";
    loadFunction();
    
    // forzar un pequeño reflow para que el navegador note el cambio
    // y aplicamos la clase de nuevo
    void content.offsetWidth; 
    content.classList.add("fade-in");

    // actualizamos el boton activo y el scroll
    setActiveButton(buttonId);
    window.scrollTo(0, 0);
}

function setActiveButton(buttonId) {
    buttons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(buttonId);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

homeBtn.addEventListener("click", () => navigate(loadHome, 'home-btn'));
menuBtn.addEventListener("click", () => navigate(loadMenu, 'menu-btn'));
contactBtn.addEventListener("click", () => navigate(loadContact, 'contact-btn'));

document.addEventListener("DOMContentLoaded", () => {
    navigate(loadHome, 'home-btn');
});