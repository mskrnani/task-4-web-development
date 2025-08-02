const products = [
  { name: "Wireless Mouse", description: "Compact and reliable." },
  { name: "Mechanical Keyboard", description: "Tactile and backlit keys." },
  { name: "Laptop Stand", description: "Ergonomic aluminum design." },
  { name: "USB-C Hub", description: "Expand your ports easily." },
  { name: "Noise-Cancelling Headphones", description: "Focus with immersive sound." }
];

const container = document.getElementById("product-container");
const searchInput = document.getElementById("search");

// Render products
function displayProducts(filteredProducts) {
  container.innerHTML = "";
  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `<h3>${product.name}</h3><p>${product.description}</p>`;
    container.appendChild(div);
  });
}


displayProducts(products);

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(keyword) ||
    p.description.toLowerCase().includes(keyword)
  );
  displayProducts(filtered);
});