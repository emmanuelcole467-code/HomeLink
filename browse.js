/* =========================
   HOME-LINK BROWSE HOMES
========================= */


/* =========================
   HEART BUTTONS
========================= */

const hearts = document.querySelectorAll(".heart, .card-heart");

hearts.forEach(function (heart) {

    heart.addEventListener("click", function () {

        if (heart.textContent.trim() === "♡") {
            heart.textContent = "♥";
            heart.style.color = "#007b5a";
        } else {
            heart.textContent = "♡";
            heart.style.color = "#101827";
        }

    });

});


/* =========================
   SORT PROPERTIES
========================= */

const sortSelect = document.getElementById("sortSelect");

const propertyGrid = document.getElementById("propertyGrid");

sortSelect.addEventListener("change", function () {

    const cards = Array.from(
        propertyGrid.querySelectorAll(".property-card")
    );

    if (sortSelect.value === "Lowest Price") {

        cards.sort(function (a, b) {

            return Number(a.dataset.price) -
                Number(b.dataset.price);

        });

    }

    else if (sortSelect.value === "Highest Price") {

        cards.sort(function (a, b) {

            return Number(b.dataset.price) -
                Number(a.dataset.price);

        });

    }

    else {

        // Restore original order

        cards.sort(function (a, b) {

            return a.dataset.originalOrder -
                b.dataset.originalOrder;

        });

    }


    cards.forEach(function (card) {

        propertyGrid.appendChild(card);

    });

});


/* Save original order */

const allCards =
    document.querySelectorAll(".property-card");

allCards.forEach(function (card, index) {

    card.dataset.originalOrder = index;

});


/* =========================
   CLEAR FILTERS
========================= */

const clearFilters =
    document.getElementById("clearFilters");

clearFilters.addEventListener("click", function () {

    document.getElementById("locationInput").value = "";

    document.getElementById("minPrice").value = "";

    document.getElementById("maxPrice").value = "";

    document.getElementById("verifiedToggle").checked = false;

    const checkboxes =
        document.querySelectorAll(
            ".check-option input"
        );

    checkboxes.forEach(function (checkbox) {

        checkbox.checked = false;

    });

});


/* =========================
   VERIFIED TOGGLE
========================= */

const verifiedToggle =
    document.getElementById("verifiedToggle");

verifiedToggle.addEventListener("change", function () {

    const cards =
        document.querySelectorAll(".property-card");

    cards.forEach(function (card) {

        const verified =
            card.querySelector(".verified");

        if (verifiedToggle.checked) {

            if (verified) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        } else {

            card.style.display = "block";

        }

    });

});


/* =========================
   PRICE FILTER
========================= */

const minPrice =
    document.getElementById("minPrice");

const maxPrice =
    document.getElementById("maxPrice");


function filterPrices() {

    const minimum =
        Number(minPrice.value) || 0;

    const maximum =
        Number(maxPrice.value) || Infinity;


    const cards =
        document.querySelectorAll(".property-card");


    cards.forEach(function (card) {

        const price =
            Number(card.dataset.price);


        if (price >= minimum &&
            price <= maximum) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


minPrice.addEventListener("input", filterPrices);

maxPrice.addEventListener("input", filterPrices);


/* =========================
   LOCATION SEARCH
========================= */

const locationInput =
    document.getElementById("locationInput");


locationInput.addEventListener("input", function () {

    const search =
        locationInput.value.toLowerCase();


    const cards =
        document.querySelectorAll(".property-card");


    cards.forEach(function (card) {

        const location =
            card.dataset.location.toLowerCase();


        if (location.includes(search)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


/* =========================
   VIEW DETAILS
========================= */

const detailButtons =
    document.querySelectorAll(".details-btn");


detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert(
            "Property details page will open here."
        );

    });

});


/* =========================
   CONNECT BUTTON
========================= */

const connectButton =
    document.querySelector(".connect-btn");


if (connectButton) {

    connectButton.addEventListener("click", function () {

        alert(
            "Thank you! A HomeLink representative will connect you with this property."
        );

    });

}


/* =========================
   PAGINATION
========================= */

const pageButtons =
    document.querySelectorAll(".pagination button");


pageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        pageButtons.forEach(function (btn) {

            btn.classList.remove("current");

        });


        if (
            button.textContent !== "‹" &&
            button.textContent !== "›"
        ) {

            button.classList.add("current");

        }

    });

});


/* =========================
   SIGN UP
========================= */

const signup =
    document.querySelector(".signup-btn");


signup.addEventListener("click", function () {

    alert(
        "Sign Up page will open here."
    );

});