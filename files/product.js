const products = [
  {
    id: "pinto-side-table",
    name: "Pinto Side Table",
    image: "SideTable/product1.png",
    price: "RM6,500.00",
    oldPrice: "RM7,600.00",
    isNew: true,
    description: "The Pinto Side Table is crafted from premium solid wood with a modern minimalistic design. A perfect addition to any luxury living space."
  },
  {
    id: "vanilla-side-table",
    name: "Vanilla Side Table",
    image: "SideTable/product2.png",
    price: "RM4,500.00",
    oldPrice: "RM4,800.00",
    isNew: true,
    description: "The Vanilla Side Table combines elegance and function with its smooth finish and timeless craftsmanship. Great for bedrooms or living rooms."
  }
];

// ========== Render Cards ==========
const container = document.getElementById("product-container");

products.forEach((product, index) => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-icons">
      <i class="fas fa-heart fav-icon" data-index="${index}" title="Add to Wishlist"></i>
      <i class="fas fa-shopping-bag cart-icon" data-index="${index}" title="Add to Cart"></i>
    </div>
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.price}</p>
    <a href="product_detail.html?id=${product.id}">
      <button>View Product</button>
    </a>
  `;

  container.appendChild(card);
});

// ========== Click Events ==========
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("fav-icon")) {
    const index = e.target.getAttribute("data-index");
    let favs = JSON.parse(localStorage.getItem("wishlist") || "[]");

    if (!favs.some(item => item.name === products[index].name)) {
      favs.push(products[index]);
      localStorage.setItem("wishlist", JSON.stringify(favs));
      e.target.classList.add("active");
      alert("Added to Wishlist!");
    } else {
      alert("Already in Wishlist!");
    }
  }

  if (e.target.classList.contains("cart-icon")) {
    const index = e.target.getAttribute("data-index");
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(products[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart!");
  }
});
