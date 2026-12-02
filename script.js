function toggleFooter() {
    document.querySelector("nav.footerblock").classList.toggle("hidden")
}

function toggleMenu() {
    document.querySelector("nav").classList.toggle("hidden")
}


function normalizeText(text) {
    return text.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}

function handleKeyUp() {

    const s = window.event.target.value;
    contentSearch(s);

}

function contentSearch(s) {

    s = normalizeText(s);

    const cards = document.querySelectorAll(".card");
    const categories = document.querySelectorAll(".categorys");

    cards.forEach(card => {

        const namn = normalizeText(card.querySelector("h2").innerText);
        const text = normalizeText(card.querySelectorAll("p")[0].innerText);
        const kategori = card.querySelector(".content").classList[1];

        if (s === "" || namn.startsWith(s) || text.startsWith(s) || kategori === s) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });

    categories.forEach(category => {

        const namn = normalizeText(category.innerText);

        if (s === "" || namn.includes(s)) {
            category.classList.remove("hidden");
        } else {
            category.classList.add("hidden");
        }

    });
}
