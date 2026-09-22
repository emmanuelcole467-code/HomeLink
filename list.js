/* =========================================
   GET ELEMENTS
========================================= */

const formStep1 = document.getElementById("formStep1");
const formStep2 = document.getElementById("formStep2");
const formStep3 = document.getElementById("formStep3");
const successStep = document.getElementById("successStep");

const indicator1 = document.getElementById("stepIndicator1");
const indicator2 = document.getElementById("stepIndicator2");
const indicator3 = document.getElementById("stepIndicator3");

const continue1 = document.getElementById("continue1");
const continue2 = document.getElementById("continue2");

const back2 = document.getElementById("back2");
const back3 = document.getElementById("back3");

const publishBtn = document.getElementById("publishBtn");
const newListing = document.getElementById("newListing");


/* =========================================
   SHOW STEP FUNCTION
========================================= */

function showStep(stepNumber) {

    /* Hide all forms */

    formStep1.classList.remove("active-form");
    formStep2.classList.remove("active-form");
    formStep3.classList.remove("active-form");
    successStep.classList.remove("active-form");


    /* Reset indicators */

    indicator1.classList.remove("active-step");
    indicator2.classList.remove("active-step");
    indicator3.classList.remove("active-step");


    /* Show requested step */

    if (stepNumber === 1) {

        formStep1.classList.add("active-form");
        indicator1.classList.add("active-step");

    }


    if (stepNumber === 2) {

        formStep2.classList.add("active-form");

        indicator1.classList.add("active-step");
        indicator2.classList.add("active-step");

    }


    if (stepNumber === 3) {

        formStep3.classList.add("active-form");

        indicator1.classList.add("active-step");
        indicator2.classList.add("active-step");
        indicator3.classList.add("active-step");

    }


    /* Scroll to top of form */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   STEP 1 → STEP 2
========================================= */

continue1.addEventListener("click", function () {

    const location = document.getElementById("location").value.trim();

    if (location === "") {

        alert("Please enter the exact property location.");

        return;
    }

    showStep(2);
});


/* =========================================
   STEP 2 → STEP 3
========================================= */

continue2.addEventListener("click", function () {

    const name = document.getElementById("fullName").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();


    if (name === "") {

        alert("Please enter your full name.");

        return;
    }


    if (email === "") {

        alert("Please enter your email address.");

        return;
    }


    if (phone === "") {

        alert("Please enter your phone number.");

        return;
    }


    showStep(3);
});


/* =========================================
   STEP 2 → STEP 1
========================================= */

back2.addEventListener("click", function () {

    showStep(1);

});


/* =========================================
   STEP 3 → STEP 2
========================================= */

back3.addEventListener("click", function () {

    showStep(2);

});


/* =========================================
   SALE / RENT BUTTONS
========================================= */

const saleBtn = document.getElementById("saleBtn");
const rentBtn = document.getElementById("rentBtn");


saleBtn.addEventListener("click", function () {

    saleBtn.classList.add("selected");

    rentBtn.classList.remove("selected");

});


rentBtn.addEventListener("click", function () {

    rentBtn.classList.add("selected");

    saleBtn.classList.remove("selected");

});


/* =========================================
   VISIBILITY TIERS
========================================= */

const tiers = document.querySelectorAll(".tier");


tiers.forEach(function (tier) {

    tier.addEventListener("click", function () {

        tiers.forEach(function (item) {

            item.classList.remove("selected-tier");

        });


        tier.classList.add("selected-tier");


        const radio = tier.querySelector("input[type='radio']");

        if (radio) {

            radio.checked = true;

        }

    });

});


/* =========================================
   PUBLISH LISTING
========================================= */

publishBtn.addEventListener("click", function () {

    formStep3.classList.remove("active-form");

    successStep.classList.add("active-form");

});


/* =========================================
   CREATE ANOTHER LISTING
========================================= */

newListing.addEventListener("click", function () {

    /* Reset form */

    document.getElementById("location").value = "";

    document.getElementById("price").value = "0";

    document.getElementById("bedrooms").value = "";

    document.getElementById("bathrooms").value = "";

    document.getElementById("description").value = "";

    document.getElementById("fullName").value = "";

    document.getElementById("email").value = "";

    document.getElementById("phone").value = "";


    /* Return to first step */

    showStep(1);

});