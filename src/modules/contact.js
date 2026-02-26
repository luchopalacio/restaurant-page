import "../styles/contact.css";
import { createElement } from '../utils.js';

export function loadContact () {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const contactInfo = {
        info: {
            address: "Rigth at Nemo Point (on sea level)",
            phone: "+123 60-1337-4500",
            mail: "furthestrestaurantever@mail.com"
        },
        schedule: {
            weekends: "Fri - Sat: 11:00 AM — 12:00 AM",
            week: "Sun - Thu: 11:00 AM — 09:00 PM"
        }
    };

    const contactContainer = createElement("div", content, { className: "contact-container"});

    createElement("h2", contactContainer, { text: "Contact Us" });
    const infoList = createElement("ul", contactContainer, { className: "info-list" });

    Object.values(contactInfo.info).forEach(text => {
        createElement("li", infoList, { text: text });
    });

    createElement("h2", contactContainer, { text: "Our Schedule" });
    const scheduleBox = createElement("div", contactContainer, { className: "schedule-box" });
    
    createElement("p", scheduleBox, { text: contactInfo.schedule.week });
    createElement("p", scheduleBox, { text: contactInfo.schedule.weekends });

    createContactForm(contactContainer);

}

function createContactForm(parent) {
    const form = createElement("form", parent, { className: "contact-form" });
    createElement("h3", form, { text: "Send us a message" });
    
    createElement("input", form, { attributes: { type: "text", placeholder: "Your Name" } });
    createElement("input", form, { attributes: { type: "email", placeholder: "Your Email" } });
    createElement("textarea", form, { attributes: { placeholder: "Your Message" } });
    createElement("button", form, { text: "Send", attributes: { type: "button" } });
}