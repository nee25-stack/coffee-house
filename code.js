const products = [
    {
        index: 0,
        name: "Cinnamon and Cocoa",
        price: 99,
        description: "A single espresso shot poured into hot foamy milk, topped with mildly sweetened cocoa powder and a drizzle of caramel syrup.",
        picture: "cinnamon-and-cocoa.png",
        type: "cappuccino",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 1,
        name: "Vanilla Cloud Cappuccino",
        price: 110,
        description: "Classic cappuccino with a soft vanilla foam and a sprinkle of cinnamon sugar.",
        picture: "vanilla-cloud-cappuchino.png",
        type: "cappuccino",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 2,
        name: "Drizzled with Caramel",
        price: 120,
        description: "Smooth espresso blended with steamed milk and finished with a generous caramel drizzle.",
        picture: "drizzled-with-caramel.png",
        type: "latte",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 3,
        name: "Thai Green Latte",
        price: 125,
        description: "Creamy latte infused with green tea and a hint of vanilla for a fresh, light taste.",
        picture: "thai-green-latte.png",
        type: "latte",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 4,
        name: "Classic Americano",
        price: 80,
        description: "A rich espresso diluted with hot water for a clean, strong coffee taste.",
        picture: "classic-americano.png",
        type: "americano",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 5,
        name: "Double Espresso",
        price: 75,
        description: "Two shots of intense espresso with a thick golden crema.",
        picture: "double-espresso.png",
        type: "espresso",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 6,
        name: "Espresso Macchiato",
        price: 90,
        description: "A shot of espresso marked with a small dollop of frothed milk foam.",
        picture: "espresso-macchiato.png",
        type: "espresso",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    },

    {
        index: 7,
        name: "Flat White Classic",
        price: 105,
        description: "Silky microfoam over a double shot of espresso — smooth, strong and balanced.",
        picture: "flat-white-classic.png",
        type: "flat-white",
        sizes: ["short", "tall", "grande", "venti"],
        count: 0,
        selectedSize: "short"
    }
];

let currentFilter = "all";
let currentSearch = "";
let orders = JSON.parse(localStorage.getItem("orders") || "[]");

const grid = document.getElementById("coffee-grid");
const slider = document.getElementById("slider");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");
const ordersPanel = document.getElementById("orders-panel");
const ordersPanelBody = document.getElementById("orders-panel-body");
const overlay = document.getElementById("overlay");
const totalCountEl = document.getElementById("total-count");
const ordersTotalEl = document.getElementById("orders-total");

function renderCard(product) {
    return `
    <article class="card_product" data-index="${product.index}">
        <img src="images/${product.picture}" alt="${product.name}" class="card-img">
        <div class="card-body">
            <h3 class="card-name">${product.name}</h3>
            <div class="card-footer">
                <div class="price-btn">
                    <span>${product.price} ₽</span>
                    <button class="add-btn" data-index="${product.index}" aria-label="Добавить">+</button>
                </div>
            </div>
        </div>
    </article>`;
}

function renderProducts() {
    const filtered = products.filter(p => {
        const byType = currentFilter === "all" || p.type === currentFilter;
        const bySearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
        return byType && bySearch;
    });

    grid.innerHTML = filtered.map(renderCard).join("");
}
<!-- commit 4 -->
function openModal(index) {
    const product = products.find(p => p.index === index);
    if (!product) return;

    modalContent.innerHTML = `
        <button class="modal-close" aria-label="Закрыть">×</button>
        <div class="left-side">
            <img src="images/${product.picture}" alt="${product.name}">
        </div>
        <div class="modal-info">
            <h2>${product.name}</h2>
            <div class="desc">${product.description}</div>
            <p>Размер:</p>
            <div class="size-buttons">
                ${product.sizes.map(s => `
                    <button class="size-btn ${s === product.selectedSize ? "active" : ""}"
                            data-size="${s}" data-index="${product.index}">
                        ${s}
                    </button>
                `).join("")}
            </div>
            <p>Цена: ${product.price} ₽</p>
            <div class="qty-controls">
                <button data-action="minus" data-index="${product.index}">−</button>
                <span>${product.count}</span>
                <button data-action="plus" data-index="${product.index}">+</button>
            </div>
            <button class="place-order-btn" data-index="${product.index}">Добавить в заказ</button>
        </div>
    `;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
}

function openOrders() {
    ordersPanel.classList.remove("hidden");
    overlay.classList.remove("hidden");
    renderOrders();
}

function closeOrders() {
    ordersPanel.classList.add("hidden");
    overlay.classList.add("hidden");
}

function renderOrders() {
    if (orders.length === 0) {
        ordersPanelBody.innerHTML = "<p>Заказов пока нет</p>";
        ordersTotalEl.textContent = "0";
        return;
    }

    ordersPanelBody.innerHTML = orders.map((o, i) => `
        <div class="order-item">
            <div>
                ${o.name}
                ${o.size}, ${o.count} шт.
            </div>
            <div>
                ${o.price * o.count} ₽
                <button class="remove-order" data-i="${i}" aria-label="Удалить">×</button>
            </div>
        </div>
    `).join("");

    const total = orders.reduce((sum, o) => sum + o.price * o.count, 0);
    ordersTotalEl.textContent = total;
}

function updateTotalCount() {
    const total = orders.reduce((sum, o) => sum + o.count, 0);
    totalCountEl.textContent = total;
}

function saveOrders() {
    localStorage.setItem("orders", JSON.stringify(orders));
    updateTotalCount();
}

document.addEventListener("click", (e) => { // обработчики событий
    if (e.target.classList.contains("card-img")) {
        openModal(Number(e.target.closest(".card_product").dataset.index));
    }

    if (e.target.classList.contains("add-btn")) {
        e.stopPropagation();
        openModal(Number(e.target.dataset.index));
    }

    if (e.target.classList.contains("modal-close") || e.target === modal) {
        closeModal();
    }

    if (e.target.classList.contains("size-btn")) {
        const idx = Number(e.target.dataset.index);
        const product = products.find(p => p.index === idx);
        product.selectedSize = e.target.dataset.size;
        openModal(idx); // перерисовка
    }

    if (e.target.dataset.action === "plus") {
        const p = products.find(p => p.index === Number(e.target.dataset.index));
        p.count++;
        openModal(p.index);
    }
    if (e.target.dataset.action === "minus") {
        const p = products.find(p => p.index === Number(e.target.dataset.index));
        if (p.count > 0) p.count--;
        openModal(p.index);
    }

    if (e.target.classList.contains("place-order-btn")) {
        const idx = Number(e.target.dataset.index);
        const p = products.find(p => p.index === idx);
        if (p.count === 0) return;
        orders.push({
            name: p.name,
            size: p.selectedSize,
            count: p.count,
            price: p.price
        });
        p.count = 0;
        saveOrders();
        closeModal();
    }

    if (e.target.closest("#orders-btn")) openOrders();
    if (e.target.id === "close-orders" || e.target === overlay) closeOrders();

    if (e.target.classList.contains("remove-order")) {
        orders.splice(Number(e.target.dataset.i), 1);
        saveOrders();
        renderOrders();
    }
});

document.getElementById("coffee-types").addEventListener("click", (e) => {
    if (e.target.classList.contains("type-btn")) {
        document.querySelectorAll(".type-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentFilter = e.target.dataset.type;
        renderProducts();
    }
});

document.getElementById("search-input").addEventListener("input", (e) => {
    currentSearch = e.target.value;
    renderProducts();
});

document.getElementById("sidebar-toggle").addEventListener("click", () => { // вкл/выкл бургер меню на моб. экранах
    document.getElementById("sidebar").classList.toggle("open");
});

renderProducts();
updateTotalCount();
renderOrders();
