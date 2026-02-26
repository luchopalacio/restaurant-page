import "../styles/home.css";
import { createElement } from '../utils.js';
import underseaImg from "../images/undersea-restaurant.webp";

export function loadHome() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const homeContainer = createElement("div", content, { className: "home-page" });

    createElement("h1", homeContainer, { text: "Nemo Restaurant", className: "home-title" });

    createElement("img", homeContainer, {
        attributes: {
            src: underseaImg,
            alt: "Luxury Undersea Restaurant"
        },
        className: "main-photo"
    });

    const descriptionText = `We have the best food in Point Nemo. 
                             Come here and taste the most delicious pasta of all Pacific Ocean.`;
    
    createElement("p", homeContainer, { 
        text: descriptionText.replace(/\s+/g, ' ').trim() 
    });

    const aboutContainer = createElement("div", content, { className: "about-container" });

    createElement("h2", aboutContainer, { text: "About us", className: "about-title" });

    const aboutText = `We are a pretty particular restaurant... 
                       we are located in the ocean, in the furthest point from land in all Earth. 
                       Don't let that discourage you from coming and visit us, you won't be disappointed.`;

    createElement("p", aboutContainer, { 
        text: aboutText.replace(/\s+/g, ' ').trim() 
    });

    const menuSection = createElement("div", content, { className: "alt-menu-section" });

    createElement("h2", menuSection, { text: "Ready to dive in?" });

    const menuBtn = createElement("button", menuSection, { 
        text: "Explore Menu",
        className: "explore-btn" 
    });

    menuBtn.addEventListener("click", () => {
        document.getElementById("menu-btn").click();
    });
}