// Mama's Kitchen - Shopping Cart

const products = [
  { id: 1, name: "Jollof Rice", price: 2500, category: "Rice", emoji: "🥘", available: true },
  { id: 2, name: "Fried Rice", price: 2500, category: "Rice", emoji: "🍚", available: true },
  { id: 3, name: "Suya", price: 1500, category: "Grill", emoji: "🍢", available: true },
  { id: 4, name: "Pounded Yam & Egusi", price: 3000, category: "Swallow", emoji: "🍲", available: false },
  { id: 5, name: "Puff-Puff", price: 500, category: "Snacks", emoji: "🧆", available: true },
  { id: 6, name: "Chicken Wings", price: 3500, category: "Grill", emoji: "🍗", available: true },
  { id: 7, name: "Amala & Ewedu", price: 2800, category: "Swallow", emoji: "🥣", available: true },
  { id: 8, name: "Meat Pie", price: 800, category: "Snacks", emoji: "🥟", available: true }
];

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_FROM = 10000;

let cart = [];
let activeCategory = "All";

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.querySelector("#no-results");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const subtotal = document.querySelector("#subtotal");
const delivery = document.querySelector("#delivery");
const deliveryNote = document.querySelector("#delivery-note");
const total = document.querySelector("#total");
const checkoutBtn = document.querySelector("#checkout");
const clearCartBtn = document.querySelector("#clear-cart");
const cartToggle = document.querySelector("#cart-toggle");
const cartPanel = document.querySelector("#cart");

function formatPrice(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function renderProducts(list) {
  productGrid.innerHTML = "";
  noResults.classList.toggle("hidden", list.length !== 0);

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    if (!product.available) {
      card.classList.add("sold-out");
    }

    const image = document.createElement("div");
    image.className = "product-image";
    image.textContent = product.emoji;

    const body = document.createElement("div");
    body.className = "product-body";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.className = "btn btn-primary add-btn";
    button.type = "button";
    button.dataset.id = product.id;

    if (product.available) {
      button.textContent = "Add to cart";
      button.addEventListener("click", () => addToCart(product.id));
    } else {
      button.textContent = "Sold out";
      button.disabled = true;
    }

    body.append(category, name, price, button);
    card.append(image, body);
    productGrid.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product || !product.available) {
    return;
  }

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      quantity: 1
    });
  }

  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  const isEmpty = cart.length === 0;
  cartEmpty.classList.toggle("hidden", !isEmpty);
  checkoutBtn.disabled = isEmpty;

  cart.forEach(item => {
    const cartItem = document.createElement("li");
    cartItem.className = "cart-item";

    const image = document.createElement("div");
    image.className = "cart-item-image";
    image.textContent = item.emoji;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const itemName = document.createElement("h4");
    itemName.textContent = item.name;

    const unitPrice = document.createElement("p");
    unitPrice.className = "muted";
    unitPrice.textContent = `${formatPrice(item.price)} each`;

    const quantity = document.createElement("div");
    quantity.className = "qty";

    const minusButton = document.createElement("button");
    minusButton.className = "qty-btn";
    minusButton.type = "button";
    minusButton.dataset.action = "decrease";
    minusButton.dataset.id = item.id;
    minusButton.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
    minusButton.textContent = "−";
    minusButton.addEventListener("click", () => changeQuantity(item.id, -1));

    const quantityValue = document.createElement("span");
    quantityValue.className = "qty-value";
    quantityValue.textContent = item.quantity;

    const plusButton = document.createElement("button");
    plusButton.className = "qty-btn";
    plusButton.type = "button";
    plusButton.dataset.action = "increase";
    plusButton.dataset.id = item.id;
    plusButton.setAttribute("aria-label", `Increase quantity of ${item.name}`);
    plusButton.textContent = "+";
    plusButton.addEventListener("click", () => changeQuantity(item.id, 1));

    quantity.append(minusButton, quantityValue, plusButton);
    info.append(itemName, unitPrice, quantity);

    const right = document.createElement("div");
    right.className = "cart-item-right";

    const itemTotal = document.createElement("p");
    itemTotal.className = "cart-item-total";
    itemTotal.textContent = formatPrice(item.price * item.quantity);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-btn";
    removeButton.type = "button";
    removeButton.dataset.id = item.id;
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);
    removeButton.textContent = "✕";
    removeButton.addEventListener("click", () => removeCartItem(item.id));

    right.append(itemTotal, removeButton);
    cartItem.append(image, info, right);
    cartItems.appendChild(cartItem);
  });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  updateSummary();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) {
    return;
  }

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function removeCartItem(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function updateSummary() {
  const subtotalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  let deliveryAmount = 0;
  if (subtotalAmount > 0 && subtotalAmount < FREE_DELIVERY_FROM) {
    deliveryAmount = DELIVERY_FEE;
  }

  subtotal.textContent = formatPrice(subtotalAmount);
  delivery.textContent = formatPrice(deliveryAmount);
  total.textContent = formatPrice(subtotalAmount + deliveryAmount);

  if (subtotalAmount === 0) {
    deliveryNote.textContent = "Your cart is empty.";
  } else if (subtotalAmount >= FREE_DELIVERY_FROM) {
    deliveryNote.textContent = "You get free delivery! 🎉";
  } else {
    const remaining = FREE_DELIVERY_FROM - subtotalAmount;
    deliveryNote.textContent = `Add ${formatPrice(remaining)} more for free delivery 🚚`;
  }
}

function getFilteredProducts() {
  const searchText = searchInput.value.toLowerCase().trim();

  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText);
    const matchesCategory =
      activeCategory === "All" ||
      product.category.toLowerCase() === activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });
}

searchInput.addEventListener("input", () => {
  renderProducts(getFilteredProducts());
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts(getFilteredProducts());
  });
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    return;
  }

  const orderSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const orderDelivery =
    orderSubtotal > 0 && orderSubtotal < FREE_DELIVERY_FROM
      ? DELIVERY_FEE
      : 0;
  const orderTotal = orderSubtotal + orderDelivery;

  alert(
    `Thank you for your order!\n\nYour total payment is ${formatPrice(orderTotal)}.\n\nYour order has been received.`
  );

  cart = [];
  renderCart();
});

cartToggle.addEventListener("click", () => {
  cartPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

renderProducts(products);
renderCart();
