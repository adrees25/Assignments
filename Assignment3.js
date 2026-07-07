const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headphones",
    "Speaker",
    "Mobile",
    "Tablet",
    "Camera",
    "Printer"
];

const list = document.getElementById("productList");
const message = document.getElementById("message");

function displayProducts(items){

    list.innerHTML = "";

    if(items.length === 0){
        message.innerHTML = "No products found";
        return;
    }

    message.innerHTML = "";

    items.forEach(function(product){

        let li = document.createElement("li");
        li.innerHTML = product;
        list.appendChild(li);

    });

}

displayProducts(products);

function searchProduct(){

    let search = document.getElementById("search").value.toLowerCase();

    let filtered = products.filter(function(product){

        return product.toLowerCase().includes(search);

    });

    displayProducts(filtered);

}