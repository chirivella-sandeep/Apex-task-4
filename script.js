// ---- Contact Form Validation ----
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  if (!name || !email || !msg) return alert("⚠ Fill all fields!");
  document.getElementById("formMsg").classList.remove("hidden");
  setTimeout(() => document.getElementById("formMsg").classList.add("hidden"), 3000);
  e.target.reset();
});

// ---- To-Do List with Local Storage ----
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${t}</span> <button onclick="deleteTask(${i})">❌</button>`;
    taskList.appendChild(li);
  });
}
function deleteTask(i) {
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
taskForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!taskInput.value.trim()) return;
  tasks.push(taskInput.value.trim());
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
});
renderTasks();

// ---- Product Listing with Filtering & Sorting ----
// ---- Product Listing with Filtering & Sorting ----
const products = [
  { name: "Smartphone", category: "electronics", price: 300, rating: 4.5, img: "https://m.media-amazon.com/images/I/71v2jVh6nIL._AC_UY218_.jpg" },
  { name: "Laptop", category: "electronics", price: 800, rating: 4.8, img: "https://m.media-amazon.com/images/I/71c5W9NxN5L._AC_UY218_.jpg" },
  { name: "T-Shirt", category: "fashion", price: 20, rating: 4.2, img: "https://m.media-amazon.com/images/I/71XVoC6ET9L._AC_UY741_.jpg" },
  { name: "Shoes", category: "fashion", price: 50, rating: 4.6, img: "https://m.media-amazon.com/images/I/71cQWYVtc-L._AC_UY695_.jpg" },
  { name: "Headphones", category: "electronics", price: 60, rating: 4.4, img: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_UY218_.jpg" },
  { name: "Watch", category: "fashion", price: 120, rating: 4.7, img: "https://m.media-amazon.com/images/I/71aXzABqXUL._AC_UY741_.jpg" }
];

const grid = document.getElementById("productGrid");
function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    grid.innerHTML += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p>$${p.price} | ⭐ ${p.rating}</p>
      </div>
    `;
  });
}
renderProducts(products);

// Filter & Sort
document.getElementById("categoryFilter").addEventListener("change", e => {
  const val = e.target.value;
  const filtered = val === "all" ? products : products.filter(p => p.category === val);
  renderProducts(filtered);
});

document.getElementById("sortFilter").addEventListener("change", e => {
  let sorted = [...products];
  if (e.target.value === "priceLow") sorted.sort((a,b) => a.price - b.price);
  if (e.target.value === "priceHigh") sorted.sort((a,b) => b.price - a.price);
  if (e.target.value === "ratingHigh") sorted.sort((a,b) => b.rating - a.rating);
  renderProducts(sorted);
});

