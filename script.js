/* ================= CATEGORY SELECTION ================= */

const categories = document.querySelectorAll(".category");

categories.forEach(function (category) {

    category.addEventListener("click", function () {

        categories.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* ================= FORM STEPS ================= */

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const stepTitle = document.getElementById("stepTitle");

const dots = document.querySelectorAll(".dot");

const progressLine = document.querySelector(".progress-line");

const nextButton = document.getElementById("nextButton");
const nextButton2 = document.getElementById("nextButton2");

const backButton = document.getElementById("backButton");
const backButton2 = document.getElementById("backButton2");

const submitButton = document.getElementById("submitButton");


/* Show Step */

function showStep(stepNumber) {

    step1.classList.remove("active-step");
    step2.classList.remove("active-step");
    step3.classList.remove("active-step");


    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });


    if (stepNumber === 1) {

        step1.classList.add("active-step");

        stepTitle.textContent = "Step 1: Basic Info";

        dots[0].classList.add("active");

        progressLine.style.width = "25%";

    }


    if (stepNumber === 2) {

        step2.classList.add("active-step");

        stepTitle.textContent = "Step 2: Property Details";

        dots[1].classList.add("active");

        progressLine.style.width = "50%";

    }


    if (stepNumber === 3) {

        step3.classList.add("active-step");

        stepTitle.textContent = "Step 3: Property Image";

        dots[2].classList.add("active");

        progressLine.style.width = "75%";

    }

}


/* ================= NEXT BUTTONS ================= */

nextButton.addEventListener("click", function () {

    showStep(2);

});


nextButton2.addEventListener("click", function () {

    showStep(3);

});


/* ================= BACK BUTTONS ================= */

backButton.addEventListener("click", function () {

    showStep(1);

});


backButton2.addEventListener("click", function () {

    showStep(2);

});


/* ================= IMAGE PREVIEW ================= */

const propertyImage = document.getElementById("propertyImage");
const previewBox = document.getElementById("previewBox");


propertyImage.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        previewBox.textContent = "Property image preview";
        return;
    }


    const imageURL = URL.createObjectURL(file);

    previewBox.innerHTML = "";

    const image = document.createElement("img");

    image.src = imageURL;

    image.alt = "Property Preview";

    previewBox.appendChild(image);

});


/* ================= SUBMIT ================= */

submitButton.addEventListener("click", function () {

    const propertyTitle =
        document.getElementById("propertyTitle").value;

    const location =
        document.getElementById("location").value;

    const price =
        document.getElementById("price").value;


    if (
        propertyTitle === "" ||
        location === "" ||
        price === ""
    ) {

        alert(
            "Please complete the required property information."
        );

        return;
    }


    alert(
        "Your property has been submitted successfully!"
    );

});