import "./menu.js";

function aboutDisplay() {
    const header = document.createElement("h1");
    header.textContent = "This is an about header"

    contentContainer.append(header);

    const text = document.createElement("p");
    text.textContent = "blah blah blah this is a paragraph in the about tab"

    contentContainer.append(text);
}