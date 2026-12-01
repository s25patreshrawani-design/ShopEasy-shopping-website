// ShopEasy JavaScript

let cartCount = 0;
let cartItems = [];


// ADD TO CART

const addButtons = document.querySelectorAll(".product-card button");
const cartLink = document.querySelector(".nav-links li:nth-child(4) a");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productCard = button.parentElement;

        const productName = productCard.querySelector("h3").innerText;
        const productPrice = productCard.querySelector(".price").innerText;

        cartCount++;

        cartItems.push({
            name: productName,
            price: productPrice
        });

        cartLink.innerText = "Cart (" + cartCount + ")";

        // Button animation
        button.innerText = "✓ Added";
        button.style.backgroundColor = "green";

        // Show notification
        showMessage(productName + " added to cart!");

        // Change button back
        setTimeout(function() {
            button.innerText = "Add to Cart";
            button.style.backgroundColor = "orange";
        }, 1500);
    });

});


// NOTIFICATION MESSAGE

function showMessage(message) {

    const notification = document.createElement("div");

    notification.innerText = message;

    notification.style.position = "fixed";
    notification.style.top = "80px";
    notification.style.right = "25px";
    notification.style.backgroundColor = "#222";
    notification.style.color = "white";
    notification.style.padding = "15px 25px";
    notification.style.borderRadius = "8px";
    notification.style.fontSize = "16px";
    notification.style.zIndex = "1000";
    notification.style.boxShadow = "0 5px 15px #aaa";

    document.body.appendChild(notification);

    setTimeout(function() {
        notification.remove();
    }, 2000);
}

// SHOP NOW BUTTON

const shopButton = document.querySelector(".shop-btn");

shopButton.addEventListener("click", function(event) {

    event.preventDefault();

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

});


// OFFER BUTTON

const offerButton = document.querySelector(".offer-btn");

offerButton.addEventListener("click", function(event) {

    event.preventDefault();

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

});

// NAVIGATION ACTIVE EFFECT

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.style.color = "white";
        });

        link.style.color = "orange";
    });

});

// CATEGORY CARD CLICK

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const categoryName = card.querySelector("h3").innerText;

        showMessage("You selected " + categoryName);

    });

});

// WELCOME MESSAGE

setTimeout(function() {

    showMessage("Welcome to ShopEasy! 🛍️");

}, 1000);