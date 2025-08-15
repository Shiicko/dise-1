const products = [
  {
    name: "Ravioles de Ricotta",
    description: "Con salsa cremosa de trufa negra",
    price: "$12.000",
    image:
      "https://www.molinos.com.ar/wp-content/uploads/2023/02/RAVIOLES-DE-ESPINACA-RICOTTA-Y-PARMESANO.webp",
  },
  {
    name: "Tartar de Salmón",
    description: "Fresco con aderezo cítrico",
    price: "$9.500",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6RY38pkTXVawq3s9tBVw4k0zTTygUFcpjGQ&s",
  },
  {
    name: "Filete Mignon",
    description: "Con reducción de vino tinto y papas rústicas",
    price: "$15.800",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1770&auto=format&fit=crop",
  },
];

const container = document.getElementById("products-container");

products.forEach((product) => {
  const card = document.createElement("article");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="product-info">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <span class="price">${product.price}</span>
    </div>
  `;
  container.appendChild(card);
});

const navToggle = document.querySelector(".mobile-nav-toggle");
const mobileNav = document.querySelector(".mobile-nav");

navToggle.addEventListener("click", () => {
  const visible = mobileNav.getAttribute("data-visible") === "true";
  mobileNav.setAttribute("data-visible", !visible);
  navToggle.setAttribute("aria-expanded", String(!visible));
});
