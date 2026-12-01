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

        const divs = document.querySelectorAll(".content");

        divs.forEach(div => {

            const h2 = normalizeText(div.children[0].innerText);
            const p = normalizeText(div.children[1].innerText);

            const categories = [...div.classList].slice(1).map(normalizeText);

            const card = div.parentElement;

            // Kolla om sökningen matchar en kategori
            const categoryMatch = categories.includes(s);

            // Kolla om sökningen matchar namn eller beskrivning
            const textMatch = h2.startsWith(s) || p.startsWith(s);

            if (s === "" || categoryMatch || textMatch) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    }

