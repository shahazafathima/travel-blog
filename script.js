// SEARCH FUNCTION
function searchPosts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("card");

    for (let card of cards) {
        let title = card.getElementsByTagName("h3")[0].innerText.toLowerCase();
        card.style.display = title.includes(input) ? "block" : "none";
    }
}

// CATEGORY FILTER
function filterPosts(category) {
    let cards = document.getElementsByClassName("card");

    for (let card of cards) {
        let postCategory = card.getAttribute("data-category");

        if (category === "all" || category === postCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }
}
