const menuItems = [
  { id: 1, name: "عصير مانجا فريش", category: "عصائر فريش", price: 60, icon: "🥭", desc: "مانجا طبيعية مع ثلج وطعم صيفي منعش", visual: "linear-gradient(135deg,#f1bd56,#f8d995)" },
  { id: 2, name: "عصير فراولة", category: "عصائر فريش", price: 50, icon: "🍓", desc: "فراولة طازجة وحلاوة متوازنة", visual: "linear-gradient(135deg,#d88e96,#f3c7c5)" },
  { id: 3, name: "جوافة نعناع", category: "عصائر فريش", price: 55, icon: "🍹", desc: "جوافة فريش مع نعناع برّي", visual: "linear-gradient(135deg,#84a77b,#d9d7a3)" },
  { id: 4, name: "ليمون نعناع", category: "عصائر فريش", price: 45, icon: "🍋", desc: "ليمون حامض ونعناع بارد", visual: "linear-gradient(135deg,#cbd280,#edf0b5)" },
  { id: 5, name: "أفوكادو VIP", category: "عصائر فريش", price: 110, icon: "🥑", desc: "أفوكادو فريش بمزيجنا الخاص", visual: "linear-gradient(135deg,#7a9d66,#cad7a7)" },
  { id: 6, name: "موهيتو كلاسيك", category: "كوكتيل صودا", price: 60, icon: "🍸", desc: "ليمون، نعناع وصودا منعشة", visual: "linear-gradient(135deg,#75aaa3,#c9ded4)" },
  { id: 7, name: "موهيتو فليفر", category: "كوكتيل صودا", price: 70, icon: "🧊", desc: "نكهات موسمية فريش ومنعشة", visual: "linear-gradient(135deg,#8ba7a4,#e2d6af)" },
  { id: 8, name: "صن شاين", category: "كوكتيل صودا", price: 60, icon: "🍹", desc: "مانجو، برتقال ومزيج حامض حلو", visual: "linear-gradient(135deg,#daa859,#f1d99d)" },
  { id: 9, name: "بلو هاواي", category: "كوكتيل صودا", price: 70, icon: "🧉", desc: "نكهة استوائية باردة ومميزة", visual: "linear-gradient(135deg,#5d91ad,#b7d6df)" },
  { id: 10, name: "سوبر LamMA", category: "عصير كريمي", price: 120, icon: "🧋", desc: "أكثر العصائر طلباً بمكونات متنوعة", visual: "linear-gradient(135deg,#a06d48,#dfc09b)" },
  { id: 11, name: "VIP ليمون", category: "عصير كريمي", price: 110, icon: "🍋", desc: "موز، كيوي، موز بارد بنكهة ليمون", visual: "linear-gradient(135deg,#b4b46b,#e3df9f)" },
  { id: 12, name: "فلوريدا", category: "عصير كريمي", price: 85, icon: "🍊", desc: "مانجا، فراولة، جوافة ومنعش", visual: "linear-gradient(135deg,#cf8161,#efc49f)" },
  { id: 13, name: "براديس", category: "عصير كريمي", price: 105, icon: "🥤", desc: "مانجا، أناناس وكريم", visual: "linear-gradient(135deg,#c89a61,#efdaa6)" },
  { id: 14, name: "وافل نوتيلا", category: "حلويات", price: 65, icon: "🧇", desc: "وافل مقرمش مع نوتيلا وموز", visual: "linear-gradient(135deg,#a46d49,#dcc0a0)" },
  { id: 15, name: "وافل نوتيلا أوريو", category: "حلويات", price: 75, icon: "🍫", desc: "نوتيلا وغوريه أوريو وكيك", visual: "linear-gradient(135deg,#5f4a40,#b9a58e)" },
  { id: 16, name: "وافل بستاشيو", category: "حلويات", price: 75, icon: "🥞", desc: "كريمة فاخرة وبستاشيو متوازن", visual: "linear-gradient(135deg,#8d9668,#d1cba1)" },
  { id: 17, name: "مولتن كيك", category: "حلويات", price: 90, icon: "🍰", desc: "كيكة شوكولاتة ساخنة بكريمة دافئة", visual: "linear-gradient(135deg,#60483c,#c6a58e)" },
  { id: 18, name: "أم علي LamMA", category: "حلويات", price: 60, icon: "🍮", desc: "قوام كريمي ومكسرات محمصة", visual: "linear-gradient(135deg,#b99b76,#eddcbf)" },
  { id: 19, name: "مكرونة بشاميل", category: "طواجن", price: 130, icon: "🍲", desc: "مكرونة محمرة كريمية بصلصة بشاميل", visual: "linear-gradient(135deg,#bd7d50,#edc99a)" },
  { id: 20, name: "وجبة حريش تشكي", category: "دواجن", price: 150, icon: "🍗", desc: "فراخ مشوية وتشيكن وخضار طازجة", visual: "linear-gradient(135deg,#a86740,#dfad78)" },
  { id: 21, name: "برجر فرايد تشكين", category: "برجر", price: 125, icon: "🍔", desc: "دجاج مقرمش وخضار وجبن وصوص", visual: "linear-gradient(135deg,#b87943,#edc18d)" },
  { id: 22, name: "برجر LamMA الفاخر", category: "برجر", price: 170, icon: "🍔", desc: "لحم مشوي وجبن وخضار وصوص مميز", visual: "linear-gradient(135deg,#80533b,#d0a078)" },
  { id: 23, name: "تشكن كرسبي", category: "دواجن", price: 175, icon: "🍗", desc: "دجاج مقرمش وخضار وصوص مميّز", visual: "linear-gradient(135deg,#bd8148,#edc58c)" },
  { id: 24, name: "كلاسيك برجر", category: "برجر", price: 130, icon: "🍔", desc: "لحم مشوي، جبن وخضار طازجة", visual: "linear-gradient(135deg,#9a6943,#dcb48c)" }
];

const categories = ["الكل", "عصائر فريش", "كوكتيل صودا", "عصير كريمي", "برجر", "دواجن", "طواجن", "حلويات"];
const productImages = {
  "عصائر فريش": [
    "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=85"
  ],
  "كوكتيل صودا": [
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=85"
  ],
  "عصير كريمي": [
    "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=85"
  ],
  "حلويات": [
    "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=85"
  ],
  "برجر": [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=85"
  ],
  "دواجن": [
    "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=85"
  ],
  "طواجن": [
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=85"
  ]
};

const categoryCounters = {};
menuItems.forEach(item => {
  const images = productImages[item.category] || productImages["عصائر فريش"];
  categoryCounters[item.category] = (categoryCounters[item.category] || 0) % images.length;
  item.image = images[categoryCounters[item.category]];
  categoryCounters[item.category] += 1;
});
let activeCategory = "الكل";
let favorites = new Set(JSON.parse(localStorage.getItem("lama_favorites") || "[]"));
let cart = JSON.parse(localStorage.getItem("lama_cart") || "{}");

const nav = document.getElementById("categoryNav");
const grid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");

function renderCategories() {
  nav.innerHTML = "";
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-chip ${category === activeCategory ? "active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      document.querySelectorAll(".category-chip").forEach(chip => chip.classList.remove("active"));
      button.classList.add("active");
      renderMenu();
      document.getElementById("sectionTitle").textContent = category === "الكل" ? "كل الأصناف" : category;
    });
    nav.appendChild(button);
  });
}

function renderMenu() {
  const term = searchInput.value.trim().toLowerCase();
  const favoriteOnly = document.body.dataset.favoriteView === "true";
  const visible = menuItems.filter(item => {
    const categoryMatch = activeCategory === "الكل" || item.category === activeCategory;
    const favoriteMatch = !favoriteOnly || favorites.has(item.id);
    const searchMatch = !term || `${item.name} ${item.category} ${item.desc}`.toLower().includes(term);
    return categoryMatch && favoriteMatch && searchMatch;
  });

  document.getElementById("itemCount").textContent = `${visible.length} صنف`;
  grid.innerHTML = "";
  if (!visible.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:#777a74;padding:60px 0">لا توجد أصناف مطابقة</div>';
    return;
  }

  visible.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.style.animationDelay = `${Math.min(index * 55, 550)}ms`;
    card.innerHTML = `
      <div class="item-visual" style="--visual:${item.visual}">
        <img class="item-image" src="${item.image}" alt="${item.name}" loading="lazy" />
        <button class="favorite-btn ${favorites.has(item.id) ? "active" : ""}" type="button" aria-label="المفضلة" data-favorite="${item.id}">
          <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/></svg>
        </button>
      </div>
      <div class="item-info">
        <span class="item-category">${item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="card-bottom">
          <span class="price">${item.price} <small>ج.م</small></span>
          <button class="add-btn" type="button" data-add="${item.id}" aria-label="إضافة ${item.name}">+</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function saveCart() {
  localStorage.setItem("lama_cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  const entries = Object.entries(cart).map(([id, quantity]) => ({
    item: menuItems.find(item => item.id === Number(id)),
    quantity
  })).filter(entry => entry.item);

  const count = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = count;
  badge.classList.toggle("show", count > 0);
  document.getElementById("cartTotal").textContent =
    entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const container = document.getElementById("cartItems");
  if (!entries.length) {
    container.innerHTML = '<div class="cart-empty"><div><span>🛒</span>سلتك فارغة الآن</div></div>';
  } else {
    container.innerHTML = "";
    entries.forEach(({ item, quantity }) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="cart-thumb" style="--visual:${item.visual}">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div><h4>${item.name}</h4><p>${item.price * quantity} ج.م</p></div>
        <div class="quantity">
          <button type="button" data-qty="${item.id}" data-change="-1">−</button>
          <strong>${quantity}</strong>
          <button type="button" data-qty="${item.id}" data-change="1">+</button>
        </div>`;
      container.appendChild(row);
    });
  }
  document.getElementById("checkoutBtn").disabled = entries.length === 0;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

grid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    const id = Number(favorite.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    localStorage.setItem("lama_favorites", JSON.stringify([...favorites]));
    favorite.classList.toggle("active");
    if (document.body.dataset.favoriteView === "true") renderMenu();
  }

  const add = event.target.closest("[data-add]");
  if (add) {
    const id = String(add.dataset.add);
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    add.animate([
      { transform: "scale(1)" },
      { transform: "scale(.78)" },
      { transform: "scale(1)" }
    ], { duration: 220 });
    showToast("تمت الإضافة إلى السلة");
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const id = button.dataset.qty;
  cart[id] += Number(button.dataset.change);
  if (cart[id] <= 0) delete cart[id];
  saveCart();
});

document.querySelector(".search-toggle").addEventListener("click", () => {
  const row = document.getElementById("searchRow");
  row.classList.toggle("open");
  if (row.classList.contains("open")) setTimeout(() => searchInput.focus(), 100);
});
document.querySelector(".search-close").addEventListener("click", () => {
  searchInput.value = "";
  document.getElementById("searchRow").classList.remove("open");
  renderMenu();
});
searchInput.addEventListener("input", renderMenu);

document.querySelectorAll(".bottom-link").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".bottom-link").forEach(link => link.classList.remove("active"));
    button.classList.add("active");
    const action = button.dataset.action;
    if (action === "cart") {
      document.getElementById("cartDrawer").classList.add("open");
      document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
    } else if (action === "favorites") {
      document.body.dataset.favoriteView = "true";
      document.getElementById("sectionTitle").textContent = "المفضلة";
      renderMenu();
      window.scrollTo({ top: 330, behavior: "smooth" });
    } else {
      document.body.dataset.favoriteView = "false";
      document.getElementById("sectionTitle").textContent =
        activeCategory === "الكل" ? "كل الأصناف" : activeCategory;
      renderMenu();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});

document.querySelectorAll("[data-close-cart]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("checkoutModal").classList.add("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "false");
});
document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.remove("open");
    document.getElementById("checkoutModal").setAttribute("aria-hidden", "true");
  });
});
document.getElementById("confirmOrderBtn").addEventListener("click", () => {
  const name = document.getElementById("customerName").value.trim();
  const table = document.getElementById("tableNumber").value.trim();
  if (!name || !table) {
    showToast("أدخل الاسم ورقم الطاولة");
    return;
  }
  cart = {};
  saveCart();
  document.getElementById("checkoutModal").classList.remove("open");
  showToast(`تم تأكيد طلبك، ${name}`);
});

renderCategories();
renderMenu();
updateCart();
