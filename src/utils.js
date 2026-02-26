// create html elements
export function createElement(tag, parent, options = {}) {
    const element = document.createElement(tag);

    // Si pasamos texto
    if (options.text) element.textContent = options.text;

    // Si pasamos clases 
    if (options.className) element.classList.add(options.className);

    // si pasamos otros atributos (src, alt, id, href)
    if (options.attributes) {
        Object.entries(options.attributes).forEach(([key, value]) => {
            element.setAttribute(key, value);
        });
    }

    if (parent) parent.appendChild(element);
    
    return element;
}
