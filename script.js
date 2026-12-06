
/* =========================================
   KERALAM COURTYARD
   Website JavaScript
========================================= */


/* RUN AFTER THE PAGE HAS LOADED */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            if (navigation.style.display === "flex") {

                navigation.style.display = "none";
                menuButton.setAttribute("aria-expanded", "false");

            } else {

                navigation.style.display = "flex";
                menuButton.setAttribute("aria-expanded", "true");

            }

        });

    }


    /* =====================================
       2. MENU CATEGORY FILTERING
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter-button");
    const menuCategories = document.querySelectorAll(".menu-category");

    if (filterButtons.length > 0) {

        for (let i = 0; i < filterButtons.length; i++) {

            filterButtons[i].addEventListener("click", function () {

                const selectedFilter = this.getAttribute("data-filter");

                for (let j = 0; j < filterButtons.length; j++) {

                    filterButtons[j].classList.remove("active");

                }

                this.classList.add("active");

                for (let k = 0; k < menuCategories.length; k++) {

                    const category = menuCategories[k].getAttribute("data-category");

                    if (
                        selectedFilter === "all" ||
                        selectedFilter === category
                    ) {

                        menuCategories[k].style.display = "block";

                    } else {

                        menuCategories[k].style.display = "none";

                    }

                }

            });

        }

    }


    /* =====================================
       3. FOOD GALLERY SLIDER
    ===================================== */

    const sliderImage = document.querySelector(".slider-image");
    const sliderCaption = document.querySelector(".slider-caption");
    const previousButton = document.querySelector(".slider-button.previous");
    const nextButton = document.querySelector(".slider-button.next");

    const galleryImages = [

        {
            src: "images/hero-sadya.png",
            caption: "A traditional Kerala Sadya"
        },

        {
            src: "images/appam-curry.png",
            caption: "Appam served with curry"
        },

        {
            src: "images/chicken-roast.png",
            caption: "Kerala-style chicken roast"
        },

        {
            src: "images/fish-pollichathu.png",
            caption: "Traditional fish pollichathu"
        },

        {
            src: "images/palada-payasam.png",
            caption: "Palada payasam"
        },

        {
            src: "images/pazham-pori.png",
            caption: "Pazham pori with tea"
        }

    ];

    let currentImage = 0;


    function showGalleryImage() {

        if (sliderImage && sliderCaption) {

            sliderImage.src = galleryImages[currentImage].src;

            sliderImage.alt = galleryImages[currentImage].caption;

            sliderCaption.textContent = galleryImages[currentImage].caption;

        }

    }


    if (sliderImage && sliderCaption) {

        showGalleryImage();

        if (previousButton) {

            previousButton.addEventListener("click", function () {

                currentImage = currentImage - 1;

                if (currentImage < 0) {

                    currentImage = galleryImages.length - 1;

                }

                showGalleryImage();

            });

        }


        if (nextButton) {

            nextButton.addEventListener("click", function () {

                currentImage = currentImage + 1;

                if (currentImage >= galleryImages.length) {

                    currentImage = 0;

                }

                showGalleryImage();

            });

        }

    }


    /* =====================================
       4. ONLINE ORDER CALCULATOR
    ===================================== */

    const quantityInputs = document.querySelectorAll(".quantity");

    const orderCount = document.getElementById("order-count");
    const orderTotal = document.getElementById("order-total");

    let selectedItems = 0;
    let estimatedTotal = 0;


    function calculateOrder() {

        selectedItems = 0;
        estimatedTotal = 0;

        for (let i = 0; i < quantityInputs.length; i++) {

            let quantity = Number(quantityInputs[i].value);

            let price = Number(
                quantityInputs[i].getAttribute("data-price")
            );

            if (quantity < 0 || !Number.isInteger(quantity)) {

                quantityInputs[i].value = 0;
                quantity = 0;

            }

            selectedItems = selectedItems + quantity;

            estimatedTotal = estimatedTotal + (quantity * price);

        }


        if (orderCount) {

            orderCount.textContent = selectedItems;

        }


        if (orderTotal) {

            if (selectedItems === 0) {

                orderTotal.textContent = "Price pending";

            } else {

                orderTotal.textContent = "Price pending";

            }

        }

    }


    for (let i = 0; i < quantityInputs.length; i++) {

        quantityInputs[i].addEventListener("input", calculateOrder);

    }

    calculateOrder();


    /* =====================================
       5. ONLINE ORDER VALIDATION
    ===================================== */

    const orderForm = document.querySelector(".order-form");

    if (orderForm) {

        orderForm.addEventListener("submit", function () {

            calculateOrder();

            const customerName = document.getElementById("order-name");
            const customerPhone = document.getElementById("order-phone");
            const customerAddress = document.getElementById("order-address");

            if (selectedItems === 0) {

                alert("Please select at least one food item.");

            } else if (
                customerName.value === "" ||
                customerPhone.value === "" ||
                customerAddress.value === ""
            ) {

                alert("Please complete all required customer details.");

            } else {

                alert(
                    "Your order enquiry preview is ready. " +
                    "This website is not connected to the restaurant yet. " +
                    "Your order has not been sent."
                );

            }

        });

    }


});
