
const foods = [
  // BURGERLAR
  {
    id: 1, name: "Classic Burger", category: "burger",
    price: 35000, description: "Mol go'shti, pishloq va sabzavotlar.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
  },
  {
    id: 2, name: "Cheese Burger", category: "burger",
    price: 42000, description: "Ikki qavatli pishloqli burger.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800"
  },
  {
    id: 3, name: "Double Burger", category: "burger",
    price: 50000, description: "Ikki kotletli maxsus burger.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
  },
  {
    id: 4, name: "Chicken Burger", category: "burger",
    price: 38000, description: "Qarsildoq tovuqli burger.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800"
  },
  {
    id: 5, name: "BBQ Burger", category: "burger",
    price: 47000, description: "BBQ sousli mazali burger.",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800"
  },
  {
    id: 6, name: "Big Burger", category: "burger",
    price: 55000, description: "Katta va to'yimli burger.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
  },

  // PIZZALAR
  {
    id: 7, name: "Pepperoni Pizza", category: "pizza",
    price: 75000, description: "Pepperoni va mozzarella pishlog'i.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800"
  },
  {
    id: 8, name: "Margherita Pizza", category: "pizza",
    price: 65000, description: "Pomidor, mozzarella va rayhon.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800"
  },
  {
    id: 9, name: "Italian Pizza", category: "pizza",
    price: 85000, description: "Italyancha maxsus pizza.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800"
  },
  {
    id: 10, name: "Cheese Pizza", category: "pizza",
    price: 70000, description: "Ko'p pishloqli pizza.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
  },
  {
    id: 11, name: "Vegetable Pizza", category: "pizza",
    price: 68000, description: "Yangi sabzavotli pizza.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800"
  },
  {
    id: 12, name: "Meat Pizza", category: "pizza",
    price: 90000, description: "Turli go'sht mahsulotlari bilan.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800"
  },

  // SUSHILAR
  {
    id: 13, name: "Salmon Sushi", category: "sushi",
    price: 55000, description: "Losos baliqli yangi sushi.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800"
  },
  {
    id: 14, name: "Sushi Set", category: "sushi",
    price: 95000, description: "Turli xil sushi to'plami.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800"
  },
  {
    id: 15, name: "California Roll", category: "sushi",
    price: 60000, description: "Mashhur California roll.",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800"
  },
  {
    id: 16, name: "Philadelphia Roll", category: "sushi",
    price: 72000, description: "Pishloqli va lososli roll.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800"
  },
  {
    id: 17, name: "Classic Roll", category: "sushi",
    price: 50000, description: "An'anaviy sushi roll.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800"
  },
  {
    id: 18, name: "Japanese Set", category: "sushi",
    price: 110000, description: "Katta yaponcha sushi to'plami.",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800"
  },

  // ICHIMLIKLAR
  {
    id: 19, name: "Fresh Juice", category: "drink",
    price: 18000, description: "Yangi siqilgan mevali sharbat.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800"
  },
  {
    id: 20, name: "Lemon Drink", category: "drink",
    price: 15000, description: "Limonli salqin ichimlik.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800"
  },
  {
    id: 21, name: "Orange Juice", category: "drink",
    price: 20000, description: "Tabiiy apelsin sharbati.",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800"
  },
  {
    id: 22, name: "Strawberry Smoothie", category: "drink",
    price: 25000, description: "Qulupnayli mazali ichimlik.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800"
  },
  {
    id: 23, name: "Iced Coffee", category: "drink",
    price: 22000, description: "Muzli qahva.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
  },
  {
    id: 24, name: "Milkshake", category: "drink",
    price: 28000, description: "Shirin va qaymoqli milkshake.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800"
  },

  // QO'SHIMCHA TAOMLAR
  {
    id: 25, name: "French Fries", category: "burger",
    price: 18000, description: "Qarsildoq kartoshka fri.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800"
  },
  {
    id: 26, name: "Chicken Nuggets", category: "burger",
    price: 30000, description: "Mazali tovuqli naggetslar.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800"
  },
  {
    id: 27, name: "Pasta", category: "pizza",
    price: 45000, description: "Italyancha makaron taomi.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
  },
  {
    id: 28, name: "Caesar Salad", category: "pizza",
    price: 38000, description: "Tovuq go'shti va yangi salat.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
  },
  {
    id: 29, name: "Chocolate Cake", category: "drink",
    price: 30000, description: "Shokoladli shirin tort.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
  },
  {
    id: 30, name: "Pancakes", category: "drink",
    price: 27000, description: "Shirin va yumshoq pankeyklar.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800"
  }
];

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");
const emptyMessage = document.getElementById("emptyMessage");

const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

const orderModal = document.getElementById("orderModal");
const closeOrder = document.getElementById("closeOrder");
const orderButton = document.getElementById("orderButton");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

let selectedCategory = "all";
let cart = [];

function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so'm";
}

// Taomlarni chiqarish
function displayFoods() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filtered = foods.filter(food => {
    const categoryMatch =
      selectedCategory === "all" ||
      food.category === selectedCategory;

    const searchMatch =
      food.name.toLowerCase().includes(searchText);

    return categoryMatch && searchMatch;
  });

  foodGrid.innerHTML = "";
  emptyMessage.hidden = filtered.length !== 0;

  filtered.forEach(food => {
    const card = document.createElement("article");
    card.className = "food-card";

    const img = document.createElement("img");
    img.src = food.image;
    img.alt = food.name;
    img.loading = "lazy";

    // Rasm yuklanmasa, boshqa rasm ko'rsatish
    img.onerror = function () {
      this.onerror = null;
      this.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";
    };

    const info = document.createElement("div");
    info.className = "food-info";

    const title = document.createElement("h3");
    title.textContent = food.name;

    const description = document.createElement("p");
    description.textContent = food.description;

    const bottom = document.createElement("div");
    bottom.className = "food-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = formatPrice(food.price);

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.textContent = "+ Savatchaga";

    addButton.addEventListener("click", () => {
      addToCart(food.id);
    });

    bottom.append(price, addButton);
    info.append(title, description, bottom);
    card.append(img, info);
    foodGrid.appendChild(card);
  });
}

// Savatchaga qo'shish
function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
}

// Savatchani yangilash
function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const food = foods.find(f => f.id === item.id);
    if (!food) return;

    total += food.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = food.name;

    const quantity = document.createElement("p");
    quantity.textContent =
      item.quantity + " dona × " + formatPrice(food.price);

    details.append(name, quantity);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.textContent = "O'chirish";

    removeButton.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    row.append(details, removeButton);
    cartItems.appendChild(row);
  });

  if (cart.length === 0) {
    cartItems.textContent = "Savatcha hozircha bo'sh.";
  }

  cartCount.textContent = count;
  totalPrice.textContent = formatPrice(total);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Kategoriyalar
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    displayFoods();
  });
});

// Qidiruv
searchInput.addEventListener("input", displayFoods);

// Savatcha oynasi
cartButton.addEventListener("click", () => {
  cartModal.classList.add("show");
});

closeCart.addEventListener("click", () => {
  cartModal.classList.remove("show");
});

cartModal.addEventListener("click", event => {
  if (event.target === cartModal) {
    cartModal.classList.remove("show");
  }
});

// Buyurtma
orderButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Avval savatchaga taom qo'shing!");
    return;
  }

  cartModal.classList.remove("show");
  orderModal.classList.add("show");
});

closeOrder.addEventListener("click", () => {
  orderModal.classList.remove("show");
});

orderForm.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Savatchangiz bo'sh!");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Barcha maydonlarni to'ldiring!");
    return;
  }

  const orderNumber = Math.floor(10000 + Math.random() * 90000);

  orderMessage.textContent =
    `Rahmat, ${name}! Buyurtmangiz №${orderNumber} qabul qilindi.`;

  cart = [];
  updateCart();
  orderForm.reset();

  setTimeout(() => {
    orderModal.classList.remove("show");
    orderMessage.textContent = "";
  }, 3000);
});

// Sayt ochilganda
displayFoods();
updateCart();
