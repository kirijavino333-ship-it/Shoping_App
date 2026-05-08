let cart = [];

let total = 0;

// ADD TO CART

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    document.getElementById("cart-count")
    .innerText = cart.length;

    displayCart();

    alert(name + " Added To Cart");
}

// DISPLAY CART

function displayCart(){

    let cartItems =
    document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item)=>{

        cartItems.innerHTML += `

        <div class="cart-item">

            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

        </div>

        `;
    });

    document.getElementById("total-price")
    .innerText = `Total : ₹${total}`;
}

// SHOW SECTION

function showSection(section){

    document
    .getElementById("home-section")
    .classList.add("hidden");

    document
    .getElementById("products-section")
    .classList.add("hidden");

    document
    .getElementById("mens-section")
    .classList.add("hidden");

    document
    .getElementById("women-section")
    .classList.add("hidden");

    document
    .getElementById("cart-section")
    .classList.add("hidden");

    document
    .getElementById("contact-section")
    .classList.add("hidden");

    // SHOW SELECTED SECTION

    if(section === "home"){

        document
        .getElementById("home-section")
        .classList.remove("hidden");
    }

    if(section === "products"){

        document
        .getElementById("products-section")
        .classList.remove("hidden");
    }

    if(section === "mens"){

        document
        .getElementById("mens-section")
        .classList.remove("hidden");
    }

    if(section === "women"){

        document
        .getElementById("women-section")
        .classList.remove("hidden");
    }

    if(section === "cart"){

        document
        .getElementById("cart-section")
        .classList.remove("hidden");
    }

    if(section === "contact"){

        document
        .getElementById("contact-section")
        .classList.remove("hidden");
    }
}