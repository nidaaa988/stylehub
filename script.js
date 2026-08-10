let cartCount = 0;

function addToCart(productName, price) {

    cartCount++;

    document.getElementById("cart-count").textContent = cartCount;

    alert(productName + " has been added to your cart!");
}function searchProducts() {

    let searchText = document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let productName = product
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if (productName.includes(searchText)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });
}
function submitContactForm(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value;

    alert("Thank you, " + name + "! Your message has been sent.");

    document.querySelector("form").reset();
}

// Additional functionality
console.log("StyleHub website loaded successfully!");