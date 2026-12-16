const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#menu-principal");

if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    menu.addEventListener("click", (event) => {
        if (event.target.matches("a")) {
            menu.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Gracias por escribirnos. Tu mensaje fue registrado.");
        contactForm.reset();
    });
}
