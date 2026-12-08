import "./styles.css";

const contentContainer = document.getElementById("content");

const navButtons = document.getElementById("nav-buttons")

navButtons.addEventListener("click", (e) =>{
    contentContainer.replaceChildren()

    const clickedButton = e.target.closest("button")
    
    if (clickedButton.textContent.includes("Home")){
        homeDisplay()
    }

    else if (clickedButton.textContent.includes("Menu")){
        menuDisplay()
    }

    else if (clickedButton.textContent.includes("About")){
        aboutDisplay()
    }

    else if (!clickedButton) return;
})

function homeDisplay() {
    const header = document.createElement("h1");
    header.textContent = "This is a home header"

    contentContainer.append(header);

    const text = document.createElement("p");
    text.textContent = "blah blah blah this is a paragraph in the home tab"

    contentContainer.append(text);
}

function menuDisplay() {
    const header = document.createElement("h1");
    header.textContent = "This is a menu header"

    contentContainer.append(header);

    const text = document.createElement("p");
    text.textContent = "blah blah blah this is a paragraph in the menu tab"

    contentContainer.append(text);
}

function aboutDisplay() {
    const header = document.createElement("h1");
    header.textContent = "This is an about header"

    contentContainer.append(header);

    const text = document.createElement("p");
    text.textContent = "blah blah blah this is a paragraph in the about tab"

    contentContainer.append(text);
}


