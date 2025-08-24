//SearchBaar Code
function search() {
    var product_cat = document.getElementById("product_cat").value;
    var pickup_location = document.getElementById("pickup").value;
    var delivery_location = document.getElementById("delivery").value;
    var budget = document.getElementById("amount").value;
    var search = product_cat + ", " + pickup_location + ", " + delivery_location + ", " + budget;
    var search_input = document.getElementById("search");
    search_input.value = search;
    alert(search);
}

//Hamburger Menu working code or Slide Menu Bar
let toggle = 1;

function slideMenu() {
    let menu = document.getElementById("formButton");

    if (toggle === 1) {
        menu.style.display = "flex";
        menu.style.flexDirection = "column-reverse";
        toggle = 0;
    }
    else {
        menu.style.display = "none";
        toggle = 1;
    }
}


//Code travel from home to view_details page with image, locations and price
let index;
let Select_image_key = "selectedProductIndex"; //LocalStorage
let Select_pickupLocation = "selectPickupLocation";
let Select_deliveryLocation = "selectDeliveryLocation";
let Select_price = "selectPrice";
let pickupLocation = "";
let deliveryLocation = "";
let offerPrice;

function productDetails(clickedElement) {

    index = clickedElement.getAttribute("value");

    const cardElements = clickedElement.closest("#card"); //Find the closest parent card element to the clicked link
    console.log(cardElements);

    console.log(index);

    //code for image
    if (index) {
        localStorage.setItem(Select_image_key, index); // Set value in localstorage
    }
    else {
        console.error("Image element not found in this card.");
        localStorage.removeItem(Select_image_key);
    }

//code for locations and price
    if(cardElements){
        const pickupLocationElements = cardElements.querySelector(".pickupLocation");
        const deliveryLocationElements = cardElements.querySelector(".deliveryLocation");
        const priceElement = cardElements.querySelector("#price");

        if(pickupLocationElements && deliveryLocationElements && priceElement){
            pickupLocation = pickupLocationElements.textContent;
            deliveryLocation = deliveryLocationElements.textContent;
            offerPrice = priceElement.textContent;

            console.log(pickupLocation);
            console.log(deliveryLocation);
            console.log(offerPrice);

            localStorage.setItem(Select_pickupLocation, pickupLocation);
            localStorage.setItem(Select_deliveryLocation, deliveryLocation);
            localStorage.setItem(Select_price, offerPrice);
        }
        else{
            console.error("Pickup location element not found in this card.");
            console.log("Delivery location element not found in this card.");
            console.log("Price element not found in this card.");

            localStorage.removeItem(Select_deliveryLocation);
            localStorage.removeItem(Select_pickupLocation);
            localStorage.removeItem(Select_price);
        }
    }



    window.location.href = "../html/view_details.html"; //Code for travel to view_details page

}


//Code get value for localstorage and set into view_details page 
function shift() {
    let image = ["nexon.jpg", "jhumar.jpg", "shine.jpeg", "splendor.webp", 
        "statue.webp", "Vintage-Cash-Register.jpg", "wagon R.jpeg", 
        "globe.jpg", "dinning table set.jpg", "eeco.jpg"];

     let productNameValue = ["Nexon", "Jhumar", "Shine", "Splendor", 
        "Statue", "Vintage Cash Register", "Wagon R", 
        "Globe", "Dinning Table Set", "Eeco.jpg"];
    

    const productIndex = localStorage.getItem(Select_image_key); //Getting value for localstorage
    const deliveryLocationValue = localStorage.getItem(Select_deliveryLocation);
    const pickupLocationValue = localStorage.getItem(Select_pickupLocation);
    const offerPriceValue = localStorage.getItem(Select_price);

    console.log(pickupLocationValue);
    console.log(deliveryLocationValue);
    console.log(offerPriceValue);

    let imagebox = document.getElementById("productImage");
    let productName = document.getElementById("product_name")
    let pickupBox = document.getElementById("pickup_location");
    let deliveryBox = document.getElementById("delivery_location");
    let priceBox = document.getElementById("updatePrice");

    console.log(productIndex);

    if (productIndex !== null && imagebox) {

        let imageIndex = image[Number(productIndex)];

        if (imageIndex) {
            let imageAddress = "../photos/" + imageIndex;
            imagebox.src = imageAddress; //Set value in elements

            productName.innerText = productNameValue[Number(productIndex)];

            console.log(imageAddress);
            console.log(productNameValue[Number(productIndex)]);
            
        }
        else {
            imagebox.alt = "Invalid product index.";
            console.error("Invalid product index:", productIndex);
        }
    }
    else {
        document.getElementById("product_image").alt = "No product selected.";
    }


    (pickupLocationValue !== null && pickupBox)?pickupBox.innerText = pickupLocationValue:console.log("Pickup location Value is empty ot null.");
    

    (deliveryLocationValue !== null && deliveryBox)?deliveryBox.innerText = deliveryLocationValue:console.log("Delivery location Value is empty or null.");

    (offerPriceValue !== null && priceBox)?priceBox.innerText = offerPriceValue:console.log("Offer price value is empty or null.");
}

window.onload = shift; //Apply shift function after loading


//Apply Bidding Code
function bid() {
    const amountInput = document.getElementById("biddingAmount");
    const elements = document.getElementById("updatePrice");
    let offer = Number(elements.textContent);
    let amount = amountInput.value;

    if (amount < offer) {
        let conformation = confirm("Place this Bid:" + amount);

        if (conformation === true) {
            elements.innerText = amount;
            amountInput.value = "";
        }
    }
    else {
        alert("Place Less Amount from Offered Budget")
    }

}

