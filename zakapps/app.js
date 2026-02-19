let products = [
  { name: "AIR BUDS", price: 3000, rating: 4, type: "single", img: "airbuds.jpeg" },
  { name: "SAMSUNG S24 ULTRA", price: 130000, rating: 5, type: "single", img: "Samsung.jpeg" },
  { name: "CAMERA", price: 250000, rating: 4, type: "single", img: "Camera.jpeg" },
  { name: "LENOVO LAPTOP", price: 75000, rating: 4, type: "single", img: "Laptop.jpeg" },
  { name: "CRRJU WATCH", price: 5000, rating: 3, type: "single", img: "Watch.jpeg" },
  { name: "CAR TOY", price: 2000, rating: 3, type: "multiple", img: "car.jpeg" },
  { name: "GLASS", price: 800, rating: 2, type: "multiple", img: "Glass.jpeg" },
  { name: "PILLOW", price: 1500, rating: 4, type: "multiple", img: "Pillow.jpeg" },
  { name: "FOOTWEARS", price: 1500, rating: 4, type: "single", img: "Footwears.jpeg" },
  { name: "REMOTE CAR", price: 1500, rating: 3, type: "multiple", img: "RemoteCar.jpeg" },
  { name: "LIGHT LAMP", price: 1800, rating: 4, type: "multiple", img: "Lamp.jpeg" },
  { name: "LADIES WATCH", price: 2000, rating: 4, type: "single", img: "Ladies.jpeg" }
];

function changeon() {
    let count = sessionStorage.getItem("cartCount");

    if (count == null) {
        count = 0;
    }

    count = parseInt(count) + 1;

    sessionStorage.setItem("cartCount", count);

    document.getElementById("no").innerText = count;
}

window.onload = function () {
    let count = sessionStorage.getItem("cartCount");
    if (count == null) count = 0;
    document.getElementById("no").innerText = count;
      displayProducts(products); 
};


function displayProducts(items) {

  let container = document.getElementById("allprodiv");
  container.innerHTML = "";

  items.forEach(p => {

    container.innerHTML += `
      <div class="prodiv">
        <a href="productdetails.html?name=${p.name}&price=${p.price}&img=${p.img}">
          <img class="proimg" src="${p.img}">
          <h3 class="names">${p.name}</h3>
          <h3 class="names">Rs.${p.price.toLocaleString()}</h3>
          <p class="names">Rating: ${p.rating}★</p>
        </a>
        <a class="buynow" href="Ordered.html">BUY NOW</a>
        <button class="buynow" onclick="changeon()" style="margin-top: 10%;margin-left:18.5%;margin-bottom:10%;background-color:rgb(76, 102, 207);">Add To Cart</button>
      </div>
    `;
  });
}
 function sortProductsRating() {

  let value = document.getElementById("sortByRating").value;

  let sorted = [...products];

  if (value === "low") {
    sorted.sort((a, b) => a.rating- b.rating);
  } 
  else if (value === "high") {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  displayProducts(sorted);
}

function sortProducts() {

  let value = document.getElementById("sortBy").value;

  let sorted = [...products];

  if (value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } 
  else if (value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  displayProducts(sorted);
}


displayProducts(products);