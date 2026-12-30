const menuItems = [
  { name: "Tea", price: 15, category: "Drinks", emoji: "🍵" },
  { name: "Coffee", price: 25, category: "Drinks", emoji: "☕" },
  { name: "Lime Juice", price: 40, category: "Drinks", emoji: "🍋" },
  { name: "Snacks", price: 30, category: "Breakfast", emoji: "🥟" },
  { name: "Idli Sambar", price: 45, category: "Breakfast", emoji: "🍽️" },
  { name: "Pulao", price: 50, category: "Meals", emoji: "🍚" },
  { name: "Mini Meals", price: 65, category: "Meals", emoji: "🍛" },
  { name: "Large Meal", price: 90, category: "Meals", emoji: "🍱" },
  { name: "Biryani", price: 120, category: "Meals", emoji: "🍗" },
  { name: "Fried Rice", price: 120, category: "Meals", emoji: "🍳" },
  { name: "Kebab", price: 70, category: "Meals", emoji: "🍢" }
];

let cart = [];

function showMenu(items) {
  const menu = document.getElementById("menu");
  if (!menu) return;
  menu.innerHTML = items.map(item => `
    <div class="card">
      <div class="emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p class="price">Rs.${item.price}</p>
      <button onclick="addToCart('${item.name}')">Add +</button>
    </div>`).join("");
}

function filterMenu(category) {
  if (category === "All") showMenu(menuItems);
  else showMenu(menuItems.filter(item => item.category === category));
}

function addToCart(name) {
  const item = menuItems.find(i => i.name === name);
  cart.push(item);
  updateCart();
}

function updateCart() {
  const box = document.getElementById("cartItems");
  if (cart.length === 0) box.innerHTML = "Cart is empty";
  else box.innerHTML = cart.map(i => `<p>${i.name} - Rs.${i.price}</p>`).join("");
  document.getElementById("total").innerText = cart.reduce((sum, i) => sum + i.price, 0);
}

function placeOrder() {
  const name = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();
  if (cart.length === 0) { alert("Add at least one item"); return; }
  if (!name || !studentClass) { alert("Enter your name and class"); return; }

  let orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const token = "T-" + (101 + orders.length);
  const order = {
    token: token,
    name: name,
    studentClass: studentClass,
    items: cart.map(i => i.name),
    total: cart.reduce((sum, i) => sum + i.price, 0),
    status: "Order Placed"
  };
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("myToken", token);

  document.getElementById("tokenBox").innerHTML = `
    <div class="token">
      <p>Your Token Number</p>
      <h2>${token}</h2>
      <p>${name} | ${studentClass}</p>
      <p class="status" id="myStatus">Status: Order Placed</p>
      <p>Show this token at mess counter</p>
    </div>`;
  cart = [];
  updateCart();
}

function checkMyStatus() {
  const myToken = localStorage.getItem("myToken");
  const statusBox = document.getElementById("myStatus");
  if (!myToken || !statusBox) return;
  let orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const order = orders.find(o => o.token === myToken);
  if (order) statusBox.innerText = "Status: " + order.status;
}

showMenu(menuItems);
setInterval(checkMyStatus, 1000);
