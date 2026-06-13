// Sample Products
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 89.99,
    image: "https://picsum.photos/id/60/600/400",
    description:
      "Premium noise-cancelling wireless headphones with 30-hour battery life.",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 249.99,
    image: "https://picsum.photos/id/201/600/400",
    description:
      "Advanced fitness tracking, heart rate monitor, and 5-day battery.",
  },
  {
    id: 3,
    name: "Minimalist Backpack",
    price: 59.99,
    image: "https://picsum.photos/id/251/600/400",
    description:
      "Durable water-resistant backpack perfect for daily use and travel.",
  },
  {
    id: 4,
    name: "4K Webcam",
    price: 129.99,
    image: "https://picsum.photos/id/367/600/400",
    description:
      "Ultra HD webcam with built-in microphone and privacy shutter.",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 79.99,
    image: "https://picsum.photos/id/201/600/400",
    description: "RGB backlit mechanical keyboard with tactile switches.",
  },
  {
    id: 6,
    name: "Portable Charger",
    price: 34.99,
    image: "https://picsum.photos/id/180/600/400",
    description: "20,000mAh power bank with fast charging support.",
  },
];

let cart = [];

// Render Products
function renderProducts() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="add-to-cart" style="background:#333; margin-top:8px;" onclick="viewProduct(${product.id})">Quick View</button>
            </div>
        `;
    grid.appendChild(card);
  });
}

// Add to Cart
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showNotification(`${product.name} added to cart!`);
}

// View Product
function viewProduct(id) {
  const product = products.find((p) => p.id === id);
  const modalBody = document.getElementById("modal-body");

  modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div>
            <h2>${product.name}</h2>
            <p class="price">$${product.price}</p>
            <p>${product.description}</p>
            <button onclick="addToCart(${product.id}); closeModal()" class="add-to-cart" style="width:auto; padding:12px 30px;">Add to Cart</button>
        </div>
    `;

  document.getElementById("product-modal").classList.remove("hidden");
}

// Close Modal
function closeModal() {
  document.getElementById("product-modal").classList.add("hidden");
}

// Cart Functions
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = count;
}

function showCart() {
  const sidebar = document.getElementById("cart-sidebar");
  sidebar.classList.remove("hidden");
  renderCart();
  sidebar.classList.add("show");
}

function hideCart() {
  const sidebar = document.getElementById("cart-sidebar");
  sidebar.classList.remove("show");
  setTimeout(() => {
    sidebar.classList.add("hidden");
  }, 400);
}

function renderCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div style="flex:1">
                <h4>${item.name}</h4>
                <p>$${item.price} × ${item.quantity}</p>
                <div style="margin-top:8px">
                    <button onclick="changeQuantity(${index}, -1)" style="width:30px">-</button>
                    <span style="margin:0 12px">${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)" style="width:30px">+</button>
                    <button onclick="removeFromCart(${index})" style="margin-left:15px; color:red">Remove</button>
                </div>
            </div>
            <div style="text-align:right">
                <strong>$${itemTotal.toFixed(2)}</strong>
            </div>
        `;
    container.appendChild(div);
  });

  document.getElementById("cart-total").textContent = total.toFixed(2);
}

function changeQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  renderCart();
  updateCartCount();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
  updateCartCount();
}

function checkout() {
  if (cart.length === 0) return;
  alert(
    "Thank you for shopping at ShopVibe! (This is a demo - no real payment processed)",
  );
  cart = [];
  hideCart();
  updateCartCount();
}

// Notification
function showNotification(message) {
  const notif = document.createElement("div");
  notif.style.position = "fixed";
  notif.style.bottom = "20px";
  notif.style.left = "50%";
  notif.style.transform = "translateX(-50%)";
  notif.style.background = "#000";
  notif.style.color = "white";
  notif.style.padding = "1rem 2rem";
  notif.style.borderRadius = "50px";
  notif.style.zIndex = "400";
  notif.textContent = message;
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.transition = "all 0.4s";
    notif.style.opacity = "0";
    setTimeout(() => notif.remove(), 400);
  }, 2500);
}

// Show Section
function showSection(sectionId) {
  document.querySelectorAll("section").forEach((sec) => {
    sec.classList.add("hidden");
  });
  const section = document.getElementById(sectionId);
  if (section) {
    section.classList.remove("hidden");
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  showSection("home");
});
