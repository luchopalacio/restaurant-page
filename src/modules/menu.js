import "../styles/menu.css";
import { createElement } from '../utils.js';
//main dishes
import submarineRisotto from "../images/mushroom-risotto.webp";
import abyssalSpaghetti from "../images/Shrimp-spaghetti.webp";
import pointNemoPizza from "../images/point-nemo-pizza.webp";
import pacificBurger from "../images/Fish-burger.webp";
//appetizers
import friedOysters from "../images/fried-oysters.webp";
import crabMeatballs from "../images/crab-meatballs.webp";
import saltedAlgae from "../images/salted-vegetables.webp";
//drinks
import liquidOxygen from "../images/liquid-oxygen.webp";
import trenchMartini from "../images/trench-martini.webp";
import bioTonic from "../images/bio-tonic.webp";
//desserts
import coralCheesecake from "../images/coral-cheesecake.webp";
import atlanticMist from "../images/atlantic-mist.webp";



export function loadMenu() {
    const content = document.getElementById("content");
    content.innerHTML = ""; 

    createElement("h1", content, { text: "Nemo's Delicacies", className: "menu-title" });

    const dishes = {
    appetizers: [
        {
            name: "Fried Oysters",
            price: "$12",
            description: "Crispy oysters served with a side of spicy plankton sauce.",
            img: friedOysters
        },
        {
            name: "Crab Meatballs",
            price: "$14",
            description: "Tender crab meat spheres with a touch of deep-sea herbs.",
            img: crabMeatballs
        },
        {
            name: "Salted Algae",
            price: "$8",
            description: "Crunchy sun-dried seaweed harvested from the Pacific currents.",
            img: saltedAlgae
        }
    ],
    main: [
        {
            name: "Abyssal Spaghetti",
            price: "$18",
            description: "Handmade pasta with bioluminescent shrimp and sea salt.",
            img: abyssalSpaghetti
        },
        {
            name: "The Point Nemo Pizza",
            price: "$22",
            description: "Extremely isolated flavors: pepperoni, seaweed, and lonely olives.",
            img: pointNemoPizza
        },
        {
            name: "Submarine Risotto",
            price: "$20",
            description: "Creamy rice with mushrooms found at 3000 meters depth.",
            img: submarineRisotto
        },
        {
            name: "Pacific Burger",
            price: "$15",
            description: "A juicy fish patty on a toasted bun with sea pickles.",
            img: pacificBurger
        }
    ],
        drinks: [
        {
            name: "Liquid Oxygen",
            price: "$7",
            description: "Sparkling water with mint and a hint of refreshing ozone.",
            img: liquidOxygen
        },
        {
            name: "Trench Martini",
            price: "$12",
            description: "Classic gin with a drop of squid ink for a mysterious dark finish.",
            img: trenchMartini
        },
        {
            name: "Bioluminescent Tonic",
            price: "$10",
            description: "A glowing blue citrus mix that lights up in the dark.",
            img: bioTonic
        }
    ],
    desserts: [
        {
            name: "Coral Cheesecake",
            price: "$9",
            description: "Red velvet base with white chocolate mousse shaped like coral.",
            img: coralCheesecake
        },
        {
            name: "Frozen Atlantic Mist",
            price: "$11",
            description: "Salted caramel ice cream served inside a chocolate shell.",
            img: atlanticMist
        }
    ]
};

    // contenedor de la cuadrícula del menu
    const menuGrid = createElement("div", content, { className: "menu-grid" });

    // crear una tarjeta por cada plato 
    Object.keys(dishes).forEach(category => {
    
    // crear un contenedor para la categoia
    const categorySection = createElement("section", content, { className: "menu-section" });

    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
    createElement("h2", categorySection, { text: categoryTitle, className: "category-title" });

    const menuGrid = createElement("div", categorySection, { className: "menu-grid" });

    // bucle interno para recorrer los platos de una categoria en especifico
    dishes[category].forEach(dish => {
    const card = createElement("div", menuGrid, { className: "menu-card" });
    
    // la imagen queda afuera del body para tocar los bordes
    createElement("img", card, { 
        attributes: { src: dish.img, alt: dish.name },
        className: "dish-img"
    });

    const cardBody = createElement("div", card, { className: "card-body" });

    const header = createElement("div", cardBody, { className: "card-header" });
    createElement("h3", header, { text: dish.name });
    createElement("span", header, { text: dish.price, className: "price-tag" });

    createElement("p", cardBody, { text: dish.description, className: "dish-desc" });
});

});
}