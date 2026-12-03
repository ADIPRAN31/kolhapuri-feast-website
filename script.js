const WHATSAPP_NUMBER = "917028365934"; // India country code + business number

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    document.querySelectorAll(".food-card").forEach(card => {
      card.classList.toggle("hide", selected !== "all" && card.dataset.category !== selected);
    });
  });
});

const cart = [];
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
  if (!cart.length) {
    cartItems.textContent = "Your cart is empty. Add something tasty from the menu.";
    return;
  }
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    const name = document.createElement("span");
    name.textContent = `${item.name} × ${item.qty}`;
    const controls = document.createElement("span");
    controls.textContent = "₹" + (item.price * item.qty).toLocaleString("en-IN") + " ";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + item.name);
    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });
    controls.appendChild(remove);
    row.append(name, controls);
    cartItems.appendChild(row);
  });
}

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price, qty: 1 });
    renderCart();
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("sendOrder").addEventListener("click", () => {
  if (!cart.length) {
    alert("Please add at least one item to your order.");
    return;
  }
  const name = document.getElementById("customerName").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("customerNotes").value.trim();
  if (!name || !address) {
    alert("Please enter your name and delivery / pickup details.");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lines = cart.map(item => `• ${item.name} × ${item.qty} = ₹${item.price * item.qty}`);
  const message = [
    "Hello Kolhapuri Feast! I'd like to place an order:",
    "",
    ...lines,
    "",
    `Estimated total: ₹${total}`,
    `Name: ${name}`,
    `Delivery / pickup details: ${address}`,
    notes ? `Notes: ${notes}` : "",
    "",
    "Please confirm availability, final amount and delivery details."
  ].filter(Boolean).join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});

renderCart();
