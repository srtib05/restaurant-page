import "./index.js";

function menuDisplay() {
    const header = document.createElement("h1");
    header.textContent = "This is a menu header"

    contentContainer.append(header);

    const text = document.createElement("p");
    text.textContent = "blah blah blah this is a paragraph in the menu tab"

    contentContainer.append(text);
}