/* ==========================================================================
   LÓGICA PRINCIPAL - TIENDA VIRTUAL PIRONA.CUT
   Gestión de estado, carrito, WhatsApp y Panel de Administración
   ========================================================================== */

// --- PRODUCTOS INICIALES POR DEFECTO ---
const DEFAULT_PRODUCTS = [
    {
        id: "prod-1",
        name: "Cera Moldeadora Premium Matte",
        price: 45000,
        description: "Cera de fijación fuerte y acabado mate natural. Perfecta para texturizar, dar volumen y peinar el cabello diariamente sin dejar residuos blancos ni sensación grasosa.",
        category: "Cabello",
        status: "available",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "prod-2",
        name: "Aceite para Barba Royale",
        price: 50000,
        description: "Mezcla de aceites esenciales hidratantes con fragancia a madera de sándalo. Nutre y suaviza el vello facial áspero, al tiempo que elimina la resequedad de la piel bajo la barba.",
        category: "Barba",
        status: "available",
        image: "https://images.unsplash.com/photo-1626015276681-2b44f25a2e68?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "prod-3",
        name: "Bálsamo Crecimiento Barba (Biotina)",
        price: 60000,
        description: "Bálsamo estimulante enriquecido con Biotina y Minoxidil al 5%. Ayuda a poblar las zonas vacías de la barba fortaleciendo el folículo capilar y acelerando su crecimiento.",
        category: "Barba",
        status: "available",
        image: "https://images.unsplash.com/photo-1605497746444-ac9dbd324d88?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "prod-4",
        name: "Gel para Afeitado de Precisión",
        price: 35000,
        description: "Gel transparente que no hace espuma, ideal para perfilar barba y cuello con total visibilidad. Contiene aloe vera para calmar e hidratar la piel evitando la irritación.",
        category: "Afeitado",
        status: "available",
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "prod-5",
        name: "Combo Barbería en Casa",
        price: 90000,
        description: "Kit completo que incluye nuestra Cera Matte Premium para cabello y el Aceite Royale para barba. El regalo perfecto para el cuidado diario del hombre.",
        category: "Combos",
        status: "available",
        image: "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=500&auto=format&fit=crop&q=60"
    }
];

// --- PUBLICACIONES EN REDES SOCIALES POR DEFECTO ---
const DEFAULT_POSTS = [
    {
        id: "post-1",
        platform: "youtube",
        title: "Tutorial: Cómo Aplicar Cera Mate correctamente",
        url: "https://www.youtube.com/watch?v=Wz_0FhB9k-k",
        embedUrl: "https://www.youtube.com/embed/Wz_0FhB9k-k"
    },
    {
        id: "post-2",
        platform: "instagram",
        title: "Corte degradado clásico - Pirona Cut Style",
        url: "https://www.instagram.com/p/DAW-KzOOFvY/",
        embedUrl: "https://www.instagram.com/p/DAW-KzOOFvY/embed"
    },
    {
        id: "post-3",
        platform: "tiktok",
        title: "Técnica de Corte Texturizado",
        url: "https://www.tiktok.com/@barber/video/7212345678901234567",
        embedUrl: "https://www.tiktok.com/embed/v2/7212345678901234567"
    },
    {
        id: "post-4",
        platform: "facebook",
        title: "Visita nuestras instalaciones premium",
        url: "https://www.facebook.com/barberia/posts/10158495000000000",
        embedUrl: "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fbarberia%2Fposts%2F10158495000000000&show_text=true&width=500"
    }
];

// --- CONFIGURACIÓN GENERAL POR DEFECTO ---
const DEFAULT_SETTINGS = {
    heroTitle: "PIRONA.CUT",
    heroSubtitle: "Cuidado & Estilo Masculino",
    heroDesc: "Lleva el estilo de la barbería a tu casa. Productos premium para el cuidado de tu cabello y barba con asesoramiento personalizado y envío directo a tu WhatsApp.",
    heroBookingUrl: "", // Vacío para usar WhatsApp general de ventas
    contactAddress: "Calle 3 con Carrera 30 local 30-16",
    contactPhone: "+57 310 684 5432",
    contactHours: "Lunes a Sábado: 8:30 AM - 1:00 PM y 2:30 PM - 8:00 PM",
    socialIg: "https://www.instagram.com/abraham_pirona?igsh=Zm5kdWNoc3AzZ3d3",
    socialTk: "https://www.tiktok.com/@abrahampirona22?_r=1&_t=ZS-96gYrj9Gnm0",
    socialYt: "https://youtube.com/@user-mb3wh4ru6y?si=BY7c-_QH7f3rlutU",
    socialFb: "https://www.facebook.com/share/19474a9Q9N/",
    mapLabel: "PIRONA.CUT",
    mapDesc: "El templo del corte premium",
    
};

// --- ESTADO GLOBAL ---
let products = [];
let posts = [];
let cart = [];
let whatsappNumber = "573106845432"; // Número por defecto de Colombia (Pirona Cut)
let settings = {}; // Configuración de la página

// --- INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
    loadData();
    applySettings();
    renderProducts();
    renderSocialPosts();
    renderCart();
    checkAdminSession();
    setupFilters();
    setupSocialFilters();
    setupSearch();
    setupAdminWhatsAppInput();
});

// --- CARGA DE DATOS (LOCALSTORAGE) ---
function loadData() {
    // Cargar productos
    const localProducts = localStorage.getItem("pirona_products");
    if (localProducts) {
        products = JSON.parse(localProducts);
    } else {
        products = [...DEFAULT_PRODUCTS];
        localStorage.setItem("pirona_products", JSON.stringify(products));
    }

    // Cargar posts
    const localPosts = localStorage.getItem("pirona_posts");
    if (localPosts) {
        posts = JSON.parse(localPosts);
        // Migración: si no tienen posts de tiktok o facebook, añadir los por defecto
        const hasTikTok = posts.some(p => p.platform === "tiktok");
        if (!hasTikTok) {
            const missingDefaults = DEFAULT_POSTS.filter(dp => !posts.some(p => p.id === dp.id || p.url === dp.url));
            posts = [...posts, ...missingDefaults];
            localStorage.setItem("pirona_posts", JSON.stringify(posts));
        }
    } else {
        posts = [...DEFAULT_POSTS];
        localStorage.setItem("pirona_posts", JSON.stringify(posts));
    }

    // Cargar número de WhatsApp
    const localWA = localStorage.getItem("pirona_whatsapp");
    if (localWA && localWA !== "573001234567") {
        whatsappNumber = localWA;
    } else {
        whatsappNumber = "573106845432";
        localStorage.setItem("pirona_whatsapp", whatsappNumber);
    }

    // Cargar configuracion de pagina
    const localSettings = localStorage.getItem("pirona_settings");
    if (localSettings) {
        settings = JSON.parse(localSettings);
        // Migración a nuevos datos si tienen los por defecto antiguos
        if (settings.contactAddress === "Calle Principal de la Barbería, Bogotá, Colombia") {
            settings.contactAddress = "Calle 3 con Carrera 30 local 30-16";
        }
        if (settings.contactPhone === "+57 310 684 5432") {
            settings.contactPhone = "+57 310 684 5432";
        }
        if (settings.contactHours === "Lunes a Sábado: 9:00 AM - 8:00 PM\nDomingos: 10:00 AM - 4:00 PM") {
            settings.contactHours = "Lunes a Sábado: 8:30 AM - 1:00 PM y 2:30 PM - 8:00 PM";
        }
        localStorage.setItem("pirona_settings", JSON.stringify(settings));
    } else {
        settings = {...DEFAULT_SETTINGS};
        localStorage.setItem("pirona_settings", JSON.stringify(settings));
    }

    // Cargar carrito de sessionStorage
    const localCart = sessionStorage.getItem("pirona_cart");
    if (localCart) {
        cart = JSON.parse(localCart);
    }
}

// --- FORMATEAR A PESOS COLOMBIANOS (COP) ---
function formatPrice(value) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(value);
}

// --- RENDERIZAR PRODUCTOS ---
function renderProducts(filteredProducts = null) {
    const grid = document.getElementById("products-grid");
    const isAdmin = sessionStorage.getItem("pirona_admin") === "true";
    const targetProducts = filteredProducts || products;
    
    if (targetProducts.length === 0) {
        grid.innerHTML = `
            <div class="empty-cart-message" style="grid-column: 1/-1;">
                <i class="fa-solid fa-search"></i>
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = "";
    targetProducts.forEach(prod => {
        const isSoldOut = prod.status === "out-of-stock";
        
        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("data-id", prod.id);

        card.innerHTML = `
            ${isSoldOut ? `<span class="product-badge product-badge-soldout">Agotado</span>` : ''}
            <span class="product-category-tag">${prod.category}</span>
            <div class="product-img-wrapper">
                <img class="product-img" src="${prod.image}" alt="${prod.name}" onerror="this.src='https://placehold.co/500x500/1a1a22/d4af37?text=Error+Imagen'">
            </div>
            <div class="product-info">
                <h3 class="product-title">${prod.name}</h3>
                <p class="product-desc">${prod.description}</p>
                <div class="product-price-row">
                    <span class="product-price">${formatPrice(prod.price)}</span>
                    <button class="btn-add-cart" onclick="addToCart('${prod.id}')" ${isSoldOut ? 'disabled' : ''} title="Añadir al carrito">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
            
            <!-- Admin Overlay -->
            ${isAdmin ? `
                <div class="product-admin-overlay">
                    <button class="btn-card-action btn-card-edit" onclick="openEditProductModal('${prod.id}')">
                        <i class="fa-solid fa-pen-to-square"></i> Editar
                    </button>
                    <button class="btn-card-action btn-card-delete" onclick="deleteProduct('${prod.id}')">
                        <i class="fa-solid fa-trash"></i> Eliminar
                    </button>
                </div>
            ` : ''}
        `;
        grid.appendChild(card);
    });
}

// --- RENDERIZAR PUBLICACIONES ---
function renderSocialPosts(filterPlatform = "all") {
    const grid = document.getElementById("social-grid");
    const isAdmin = sessionStorage.getItem("pirona_admin") === "true";
    
    let targetPosts = posts;
    if (filterPlatform !== "all") {
        targetPosts = posts.filter(p => p.platform === filterPlatform);
    }
    
    if (targetPosts.length === 0) {
        grid.innerHTML = `
            <div class="empty-cart-message" style="grid-column: 1/-1;">
                <i class="fa-solid fa-share-nodes"></i>
                <p>No hay publicaciones en esta pestaña.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = "";
    targetPosts.forEach(post => {
        const card = document.createElement("div");
        card.className = "social-card";
        card.setAttribute("data-id", post.id);

        let platformIcon = "fa-share-nodes";
        let platformClass = "";
        
        switch(post.platform) {
            case "youtube":
                platformIcon = "fa-brands fa-youtube";
                platformClass = "youtube-bg";
                break;
            case "tiktok":
                platformIcon = "fa-brands fa-tiktok";
                platformClass = "tiktok-bg";
                break;
            case "instagram":
                platformIcon = "fa-brands fa-instagram";
                platformClass = "instagram-bg";
                break;
            case "facebook":
                platformIcon = "fa-brands fa-facebook-f";
                platformClass = "facebook-bg";
                break;
        }

        card.innerHTML = `
            <div class="social-card-header">
                <div class="social-platform-info">
                    <div class="social-icon-wrapper ${platformClass}">
                        <i class="${platformIcon}"></i>
                    </div>
                    <span class="social-platform-name">${post.platform}</span>
                </div>
                <span class="social-card-title">${post.title}</span>
            </div>
            <div class="social-card-body">
                <iframe src="${post.embedUrl}" allowfullscreen scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
            </div>
            
            <!-- Admin Overlay for social posts -->
            ${isAdmin ? `
                <div class="social-admin-overlay">
                    <button class="btn-social-action btn-social-edit" onclick="openEditPostModal('${post.id}')" title="Editar enlace">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="btn-social-action btn-social-delete" onclick="deletePost('${post.id}')" title="Eliminar publicación">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            ` : ''}
        `;
        grid.appendChild(card);
    });
}

// --- FILTRADO DE PRODUCTOS ---
function setupFilters() {
    const buttons = document.querySelectorAll("#category-filters .filter-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-category");
            filterCatalog(category, document.getElementById("search-input").value);
        });
    });
}

// --- FILTRADO DE REDES SOCIALES ---
function setupSocialFilters() {
    const buttons = document.querySelectorAll(".social-filter-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const platform = btn.getAttribute("data-platform");
            renderSocialPosts(platform);
        });
    });
}

// --- BUSCADOR ---
function setupSearch() {
    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", (e) => {
        const activeBtn = document.querySelector(".filter-btn.active");
        const category = activeBtn ? activeBtn.getAttribute("data-category") : "all";
        filterCatalog(category, e.target.value);
    });
}

function filterCatalog(category, query) {
    let result = products;
    
    // Filtrar por categoría
    if (category !== "all") {
        result = result.filter(p => p.category === category);
    }
    
    // Filtrar por búsqueda
    if (query && query.trim() !== "") {
        const q = query.toLowerCase().trim();
        result = result.filter(p => 
            p.name.toLowerCase().includes(q) || 
            p.description.toLowerCase().includes(q)
        );
    }
    
    renderProducts(result);
}

// --- CONFIGURACIÓN DE NÚMERO DE WHATSAPP EN MODO ADMIN ---
function setupAdminWhatsAppInput() {
    // Si queremos que el input de whatsapp esté visible en el panel de herramientas admin
    const adminActionsBar = document.getElementById("admin-actions-bar");
    
    // Creamos dinámicamente un contenedor de configuración dentro de la barra de administración
    let settingsDiv = document.getElementById("admin-settings-container");
    if (!settingsDiv) {
        settingsDiv = document.createElement("div");
        settingsDiv.id = "admin-settings-container";
        settingsDiv.style.marginTop = "15px";
        settingsDiv.style.paddingTop = "15px";
        settingsDiv.style.borderTop = "1px solid rgba(212,175,55,0.1)";
        settingsDiv.innerHTML = `
            <div class="form-group" style="margin-bottom: 0; max-width: 400px;">
                <label for="wa-input" style="font-size: 0.75rem; color: var(--gold);"><i class="fa-brands fa-whatsapp"></i> Número de WhatsApp de Ventas (Ej: 573001234567)</label>
                <div style="display:flex; gap:10px; margin-top:5px;">
                    <input type="text" id="wa-input" value="${whatsappNumber}" style="padding: 6px 12px; font-size: 0.85rem;">
                    <button class="btn btn-primary btn-sm" onclick="saveWhatsAppNumber()" style="padding:6px 15px;">Guardar</button>
                </div>
            </div>
        `;
        adminActionsBar.appendChild(settingsDiv);
    }
}

function saveWhatsAppNumber() {
    const input = document.getElementById("wa-input");
    if (input) {
        let val = input.value.trim().replace(/[^0-9]/g, ""); // Solo números
        if (val.length >= 10) {
            whatsappNumber = val;
            localStorage.setItem("pirona_whatsapp", whatsappNumber);
            applySettings(); // Actualizar botón de cita de WhatsApp por defecto si aplica
            alert("Número de WhatsApp guardado correctamente: " + whatsappNumber);
        } else {
            alert("Por favor ingresa un número de WhatsApp válido con código de país (ej: 57 para Colombia + 10 dígitos).");
        }
    }
}


// ==========================================================================
// CARRITO DE COMPRAS LÓGICA
// ==========================================================================

function toggleCart() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    drawer.classList.toggle("active");
    overlay.classList.toggle("active");
}

function toggleMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    menu.classList.toggle("active");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product || product.status === "out-of-stock") return;

    const existingItem = cart.find(item => item.product.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    saveCart();
    renderCart();
    
    // Animación pequeña en el badge del carrito
    const badge = document.getElementById("cart-badge");
    badge.style.transform = "scale(1.3)";
    setTimeout(() => {
        badge.style.transform = "scale(1)";
    }, 200);

    // Si queremos abrir el carrito al agregar, descomentar abajo:
    // toggleCart();
}

function updateQuantity(id, delta) {
    const item = cart.find(item => item.product.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        renderCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.product.id !== id);
    saveCart();
    renderCart();
}

function saveCart() {
    sessionStorage.setItem("pirona_cart", JSON.stringify(cart));
}

function renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartBadge = document.getElementById("cart-badge");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartTotal = document.getElementById("cart-total");
    
    // Contar total de ítems
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fa-solid fa-box-open"></i>
                <p>Tu carrito está vacío</p>
                <button class="btn btn-primary btn-sm" onclick="toggleCart()">Explorar Tienda</button>
            </div>
        `;
        cartSubtotal.textContent = "$0 COP";
        cartTotal.textContent = "$0 COP";
        document.getElementById("whatsapp-checkout-btn").disabled = true;
        return;
    }

    document.getElementById("whatsapp-checkout-btn").disabled = false;
    cartItemsContainer.innerHTML = "";
    
    let subtotal = 0;

    cart.forEach(item => {
        const itemSubtotal = item.product.price * item.quantity;
        subtotal += itemSubtotal;

        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.innerHTML = `
            <img class="cart-item-img" src="${item.product.image}" alt="${item.product.name}" onerror="this.src='https://placehold.co/100x100/1a1a22/d4af37?text=Error'">
            <div class="cart-item-details">
                <span class="cart-item-title" title="${item.product.name}">${item.product.name}</span>
                <span class="cart-item-price">${formatPrice(item.product.price)}</span>
                <div class="cart-item-qty-row">
                    <div class="qty-control">
                        <button class="btn-qty" onclick="updateQuantity('${item.product.id}', -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="btn-qty" onclick="updateQuantity('${item.product.id}', 1)">+</button>
                    </div>
                </div>
            </div>
            <button class="btn-remove-item" onclick="removeFromCart('${item.product.id}')" title="Eliminar">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartSubtotal.textContent = formatPrice(subtotal);
    cartTotal.textContent = formatPrice(subtotal);
}

// --- ENVIAR PEDIDO POR WHATSAPP ---
function checkoutWhatsApp() {
    if (cart.length === 0) return;

    let message = `¡Hola *Pirona Cut*! 💈✂️\nMe gustaría comprar los siguientes productos desde su tienda virtual:\n\n`;
    
    let subtotal = 0;
    cart.forEach(item => {
        const itemSubtotal = item.product.price * item.quantity;
        subtotal += itemSubtotal;
        message += `*• ${item.quantity}x* ${item.product.name} _(${formatPrice(item.product.price)} c/u)_\n`;
        message += `  Subtotal: *${formatPrice(itemSubtotal)}*\n\n`;
    });

    message += `--------------------------------------\n`;
    message += `💰 *TOTAL DEL PEDIDO: ${formatPrice(subtotal)}*\n`;
    message += `--------------------------------------\n\n`;
    message += `¿Cuáles son los pasos a seguir para acordar el pago y el envío? ¡Muchas gracias!`;

    // Codificar mensaje para la URL
    const encodedText = encodeURIComponent(message);
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    
    // Abrir WhatsApp en pestaña nueva
    window.open(waUrl, "_blank");
}


// ==========================================================================
// MODALES Y ACCESO DE ADMINISTRACIÓN
// ==========================================================================

// Abrir Modal por ID
function openModal(id) {
    document.getElementById(id).classList.add("active");
}

// Cerrar Modal por ID
function closeModal(id) {
    document.getElementById(id).classList.remove("active");
    if (id === 'product-modal') {
        document.getElementById("product-form").reset();
        document.getElementById("product-image-preview").src = "https://placehold.co/300x300/1a1a1e/d4af37?text=Sin+Imagen";
        document.getElementById("product-final-image").value = "";
        document.getElementById("edit-product-id").value = "";
    } else if (id === 'post-modal') {
        document.getElementById("post-form").reset();
        document.getElementById("embed-preview-wrapper").classList.add("hidden");
        document.getElementById("embed-preview-container").innerHTML = "";
        document.getElementById("edit-post-id").value = "";
        document.getElementById("save-post-btn").disabled = true;
    } else if (id === 'settings-modal') {
        document.getElementById("settings-form").reset();
    }
}

// Ventana Login Administrador
function openLoginModal() {
    document.getElementById("admin-password").value = "";
    document.getElementById("login-error-msg").classList.add("hidden");
    openModal("login-modal");
}

// Autenticación de Administrador
function handleLogin(e) {
    e.preventDefault();
    const pass = document.getElementById("admin-password").value;
    const errorMsg = document.getElementById("login-error-msg");

    if (pass === "Pirona20277") {
        sessionStorage.setItem("pirona_admin", "true");
        closeModal("login-modal");
        updateAdminUI();
        alert("¡Bienvenido Administrador!");
    } else {
        errorMsg.classList.remove("hidden");
    }
}

// Cerrar Sesión Admin
function logoutAdmin() {
    sessionStorage.removeItem("pirona_admin");
    updateAdminUI();
    alert("Sesión de administrador cerrada.");
}

// Verificar si hay sesión admin activa
function checkAdminSession() {
    updateAdminUI();
}

// Actualizar elementos visuales dependiendo de si es Admin o Cliente
function updateAdminUI() {
    const isAdmin = sessionStorage.getItem("pirona_admin") === "true";
    
    // Elementos Navbar e indicadores
    const indicators = [
        document.getElementById("admin-mode-indicator"),
        document.getElementById("mobile-admin-btn"),
        document.getElementById("admin-actions-bar"),
        document.getElementById("admin-logout-btn")
    ];

    indicators.forEach(el => {
        if (el) {
            if (isAdmin) el.classList.remove("hidden");
            else el.classList.add("hidden");
        }
    });

    // Botón de login footer
    const loginBtn = document.getElementById("admin-login-btn");
    if (loginBtn) {
        if (isAdmin) loginBtn.classList.add("hidden");
        else loginBtn.classList.remove("hidden");
    }

    // Actualizar el número de WhatsApp en la barra de herramientas si corresponde
    const waInput = document.getElementById("wa-input");
    if (waInput) {
        waInput.value = whatsappNumber;
    }

    // Volver a renderizar productos y redes para activar/desactivar botones de edición
    renderProducts();
    renderSocialPosts();
}


// ==========================================================================
// OPERACIONES CRUD - PRODUCTOS
// ==========================================================================

function openAddProductModal() {
    document.getElementById("product-modal-title").textContent = "Agregar Nuevo Producto";
    document.getElementById("edit-product-id").value = "";
    document.getElementById("product-form").reset();
    switchImageTab('file');
    document.getElementById("product-image-preview").src = "https://placehold.co/300x300/1a1a1e/d4af37?text=Sin+Imagen";
    document.getElementById("product-final-image").value = "";
    openModal("product-modal");
}

function openEditProductModal(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    document.getElementById("product-modal-title").textContent = "Editar Producto";
    document.getElementById("edit-product-id").value = prod.id;
    document.getElementById("product-name").value = prod.name;
    document.getElementById("product-price").value = prod.price;
    document.getElementById("product-category").value = prod.category;
    document.getElementById("product-status").value = prod.status;
    document.getElementById("product-desc").value = prod.description;
    
    document.getElementById("product-image-preview").src = prod.image;
    document.getElementById("product-final-image").value = prod.image;
    
    // Determinar si es URL o Base64
    if (prod.image.startsWith("data:")) {
        switchImageTab('file');
    } else {
        switchImageTab('url');
        document.getElementById("product-url-image").value = prod.image;
    }

    openModal("product-modal");
}

// Cambiar de pestaña (Subida local o URL)
function switchImageTab(tabType) {
    const tabFile = document.getElementById("tab-file");
    const tabUrl = document.getElementById("tab-url");
    const containerFile = document.getElementById("image-file-container");
    const containerUrl = document.getElementById("image-url-container");

    if (tabType === 'file') {
        tabFile.classList.add("active");
        tabUrl.classList.remove("active");
        containerFile.classList.remove("hidden");
        containerUrl.classList.add("hidden");
    } else {
        tabFile.classList.remove("active");
        tabUrl.classList.add("active");
        containerFile.classList.add("hidden");
        containerUrl.classList.remove("hidden");
    }
}

// Vista previa de imagen desde URL de Internet
function previewUrlImage() {
    const url = document.getElementById("product-url-image").value.trim();
    const preview = document.getElementById("product-image-preview");
    const finalInput = document.getElementById("product-final-image");

    if (url !== "") {
        preview.src = url;
        finalInput.value = url;
    } else {
        preview.src = "https://placehold.co/300x300/1a1a1e/d4af37?text=Sin+Imagen";
        finalInput.value = "";
    }
}

// Convertir foto local a Base64 y dar vista previa
function previewLocalImage(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("product-image-preview");
    const finalInput = document.getElementById("product-final-image");

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            finalInput.value = e.target.result; // Aquí se guarda la representación Base64 completa
        };
        reader.readAsDataURL(file);
    }
}

// Guardar / Editar Producto Formulario
function handleProductSubmit(e) {
    e.preventDefault();
    
    const editId = document.getElementById("edit-product-id").value;
    const name = document.getElementById("product-name").value.trim();
    const price = parseInt(document.getElementById("product-price").value);
    const category = document.getElementById("product-category").value;
    const status = document.getElementById("product-status").value;
    const desc = document.getElementById("product-desc").value.trim();
    const image = document.getElementById("product-final-image").value;

    if (!image || image === "") {
        alert("Por favor selecciona una imagen para el producto.");
        return;
    }

    if (editId) {
        // Modo Edición
        const idx = products.findIndex(p => p.id === editId);
        if (idx !== -1) {
            products[idx] = {
                ...products[idx],
                name,
                price,
                category,
                status,
                description: desc,
                image
            };
            alert("Producto actualizado correctamente.");
        }
    } else {
        // Modo Creación
        const newProduct = {
            id: "prod-" + Date.now(),
            name,
            price,
            category,
            status,
            description: desc,
            image
        };
        products.unshift(newProduct); // Agregar al principio
        alert("Producto agregado correctamente.");
    }

    localStorage.setItem("pirona_products", JSON.stringify(products));
    closeModal("product-modal");
    renderProducts();
}

// Eliminar Producto
function deleteProduct(id) {
    if (confirm("¿Estás seguro de que deseas eliminar este producto del catálogo?")) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem("pirona_products", JSON.stringify(products));
        
        // Quitar también del carrito si estaba agregado
        cart = cart.filter(item => item.product.id !== id);
        saveCart();
        renderCart();
        
        renderProducts();
    }
}


// ==========================================================================
// OPERACIONES CRUD - REDES SOCIALES (EMBED DETECTOR)
// ==========================================================================

function openAddPostModal() {
    document.getElementById("post-modal-title").textContent = "Agregar Publicación de Redes";
    document.getElementById("edit-post-id").value = "";
    document.getElementById("post-form").reset();
    document.getElementById("embed-preview-wrapper").classList.add("hidden");
    document.getElementById("embed-preview-container").innerHTML = "";
    document.getElementById("post-platform").value = "unknown";
    document.getElementById("save-post-btn").disabled = true;
    openModal("post-modal");
}

function openEditPostModal(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    document.getElementById("post-modal-title").textContent = "Editar Publicación";
    document.getElementById("edit-post-id").value = post.id;
    document.getElementById("post-url").value = post.url;
    document.getElementById("post-title").value = post.title;
    document.getElementById("post-platform").value = post.platform;
    
    // Cargar previsualización del embed
    autoDetectPlatform();
    
    openModal("post-modal");
}

// Detector inteligente de enlaces de redes sociales
function parseSocialLink(url) {
    url = url.trim();
    
    // YouTube (Videos y Shorts)
    const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/;
    const ytMatch = url.match(ytRegex);
    if (ytMatch) {
        return {
            platform: 'youtube',
            embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}`
        };
    }
    
    // TikTok
    const ttRegex = /tiktok\.com\/@[^\/]+\/video\/(\d+)/;
    const ttMatch = url.match(ttRegex);
    if (ttMatch) {
        return {
            platform: 'tiktok',
            embedUrl: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`
        };
    }
    
    // Instagram (Posts y Reels)
    const igRegex = /instagram\.com\/(?:p|reel|tv)\/([a-zA-Z0-9_-]+)/;
    const igMatch = url.match(igRegex);
    if (igMatch) {
        return {
            platform: 'instagram',
            embedUrl: `https://www.instagram.com/p/${igMatch[1]}/embed`
        };
    }
    
    // Facebook
    const fbRegex = /(?:facebook\.com|fb\.watch)\/.+/;
    if (fbRegex.test(url)) {
        // Determinar si contiene video o es un post normal
        const isVideo = url.includes('/videos/') || url.includes('/watch') || url.includes('fb.watch');
        const pluginType = isVideo ? 'video.php' : 'post.php';
        return {
            platform: 'facebook',
            embedUrl: `https://www.facebook.com/plugins/${pluginType}?href=${encodeURIComponent(url)}&show_text=true&width=500`
        };
    }
    
    return {
        platform: 'unknown',
        embedUrl: ''
    };
}

// Ejecuta la autodetección mientras el usuario escribe o pega el link
function autoDetectPlatform() {
    const url = document.getElementById("post-url").value;
    const platformSelect = document.getElementById("post-platform");
    const previewWrapper = document.getElementById("embed-preview-wrapper");
    const previewContainer = document.getElementById("embed-preview-container");
    const saveBtn = document.getElementById("save-post-btn");

    const info = parseSocialLink(url);

    if (info.platform !== 'unknown') {
        platformSelect.value = info.platform;
        previewContainer.innerHTML = `<iframe src="${info.embedUrl}" allowfullscreen scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
        previewWrapper.classList.remove("hidden");
        saveBtn.disabled = false;
    } else {
        platformSelect.value = 'unknown';
        previewContainer.innerHTML = "";
        previewWrapper.classList.add("hidden");
        saveBtn.disabled = true;
    }
}

// Guardar / Editar publicación en redes
function handlePostSubmit(e) {
    e.preventDefault();

    const editId = document.getElementById("edit-post-id").value;
    const url = document.getElementById("post-url").value.trim();
    const title = document.getElementById("post-title").value.trim();
    
    const info = parseSocialLink(url);
    if (info.platform === 'unknown') {
        alert("Enlace inválido. Por favor pega un enlace de YouTube, TikTok, Instagram o Facebook correcto.");
        return;
    }

    if (editId) {
        // Editar
        const idx = posts.findIndex(p => p.id === editId);
        if (idx !== -1) {
            posts[idx] = {
                ...posts[idx],
                platform: info.platform,
                title,
                url,
                embedUrl: info.embedUrl
            };
            alert("Publicación de red social actualizada.");
        }
    } else {
        // Crear
        const newPost = {
            id: "post-" + Date.now(),
            platform: info.platform,
            title,
            url,
            embedUrl: info.embedUrl
        };
        posts.unshift(newPost); // Al principio
        alert("Publicación agregada con éxito.");
    }

    localStorage.setItem("pirona_posts", JSON.stringify(posts));
    closeModal("post-modal");
    renderSocialPosts();
}

// Eliminar Publicación
function deletePost(id) {
    if (confirm("¿Estás seguro de que deseas eliminar esta publicación de la galería?")) {
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem("pirona_posts", JSON.stringify(posts));
        renderSocialPosts();
    }
}


// ==========================================================================
// HERRAMIENTAS ADICIONALES (COPIAS DE SEGURIDAD Y RESTABLECER)
// ==========================================================================

// Restablecer Tienda a Valores de Fábrica
function resetStoreToDefault() {
    if (confirm("🚨 ATENCIÓN: Esto restablecerá todos los productos, publicaciones y configuración a los valores originales de fábrica. Perderás tus modificaciones locales. ¿Deseas continuar?")) {
        localStorage.removeItem("pirona_products");
        localStorage.removeItem("pirona_posts");
        localStorage.removeItem("pirona_whatsapp");
        localStorage.removeItem("pirona_settings");
        
        // Volver a cargar e iniciar
        loadData();
        applySettings();
        renderProducts();
        renderSocialPosts();
        setupAdminWhatsAppInput();
        
        alert("Tienda restablecida con éxito.");
    }
}

// Exportar Base de Datos Local como Archivo JSON
function exportStoreData() {
    const dataToExport = {
        products: products,
        posts: posts,
        whatsappNumber: whatsappNumber,
        settings: settings,
        exportDate: new Date().toISOString()
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToExport, null, 4));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pironacut_respaldo_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

// Importar Base de Datos Local desde Archivo JSON
function importStoreData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            
            if (importedData.products && Array.isArray(importedData.products) &&
                importedData.posts && Array.isArray(importedData.posts)) {
                
                if (confirm("Se detectó un respaldo válido. Se reemplazarán todos los productos, publicaciones y configuraciones actuales. ¿Deseas proceder?")) {
                    
                    products = importedData.products;
                    posts = importedData.posts;
                    if (importedData.whatsappNumber) {
                        whatsappNumber = importedData.whatsappNumber;
                    }
                    if (importedData.settings) {
                        settings = importedData.settings;
                    } else {
                        settings = {...DEFAULT_SETTINGS};
                    }

                    localStorage.setItem("pirona_products", JSON.stringify(products));
                    localStorage.setItem("pirona_posts", JSON.stringify(posts));
                    localStorage.setItem("pirona_whatsapp", whatsappNumber);
                    localStorage.setItem("pirona_settings", JSON.stringify(settings));
                    
                    applySettings();
                    renderProducts();
                    renderSocialPosts();
                    setupAdminWhatsAppInput();
                    
                    alert("¡Copia de seguridad cargada y restaurada con éxito!");
                }
            } else {
                alert("El archivo JSON cargado no posee el formato correcto de respaldo de Pirona Cut.");
            }
        } catch (err) {
            alert("Error al leer el archivo JSON: " + err.message);
        }
    };
    reader.readAsText(file);
    
    // Limpiar input file
    event.target.value = "";
}

// --- APLICAR Y GESTIONAR CONFIGURACIÓN DE PÁGINA (HERO, CONTACTO, MAPA, REDES) ---
function applySettings() {
    // 1. Hero
    document.getElementById("display-hero-title").textContent = settings.heroTitle;
    document.getElementById("display-hero-subtitle").textContent = settings.heroSubtitle;
    document.getElementById("display-hero-desc").textContent = settings.heroDesc;
    
    // Enlace de Reservar Cita
    const bookingBtn = document.getElementById("display-hero-booking-btn");
    if (settings.heroBookingUrl && settings.heroBookingUrl.trim() !== "") {
        bookingBtn.href = settings.heroBookingUrl;
    } else {
        bookingBtn.href = `https://wa.me/${whatsappNumber}?text=¡Hola%20Pirona%20Cut!%20Me%20gustaría%20reservar%20una%20cita.`;
    }
    
    // 2. Información de Contacto
    document.getElementById("display-contact-address").textContent = settings.contactAddress;
    document.getElementById("display-contact-phone").textContent = settings.contactPhone;
    document.getElementById("display-contact-hours").textContent = settings.contactHours;
    
    // 3. Redes Sociales en Contacto
    setSocialLink("display-social-ig", settings.socialIg);
    setSocialLink("display-social-tk", settings.socialTk);
    setSocialLink("display-social-yt", settings.socialYt);
    setSocialLink("display-social-fb", settings.socialFb);
    
    // 4. Ubicación / Mapa
    document.getElementById("display-map-label").textContent = settings.mapLabel;
    document.getElementById("display-map-desc").textContent = settings.mapDesc;
    document.getElementById("display-map-link").href = settings.mapLink;
}

function setSocialLink(elementId, url) {
    const el = document.getElementById(elementId);
    if (el) {
        if (url && url.trim() !== "") {
            el.href = url;
            el.style.display = "flex";
        } else {
            el.style.display = "none";
        }
    }
}

// Abrir Modal de Configuración General
function openSettingsModal() {
    document.getElementById("settings-hero-title").value = settings.heroTitle;
    document.getElementById("settings-hero-subtitle").value = settings.heroSubtitle;
    document.getElementById("settings-hero-desc").value = settings.heroDesc;
    document.getElementById("settings-hero-booking").value = settings.heroBookingUrl || "";
    
    document.getElementById("settings-contact-address").value = settings.contactAddress;
    document.getElementById("settings-contact-phone").value = settings.contactPhone;
    document.getElementById("settings-contact-hours").value = settings.contactHours;
    
    document.getElementById("settings-social-ig").value = settings.socialIg || "";
    document.getElementById("settings-social-tk").value = settings.socialTk || "";
    document.getElementById("settings-social-yt").value = settings.socialYt || "";
    document.getElementById("settings-social-fb").value = settings.socialFb || "";
    
    document.getElementById("settings-map-label").value = settings.mapLabel;
    document.getElementById("settings-map-desc").value = settings.mapDesc;
    document.getElementById("settings-map-link").value = settings.mapLink;
    
    openModal("settings-modal");
}

// Guardar Configuración General
function handleSettingsSubmit(e) {
    e.preventDefault();
    
    settings.heroTitle = document.getElementById("settings-hero-title").value.trim();
    settings.heroSubtitle = document.getElementById("settings-hero-subtitle").value.trim();
    settings.heroDesc = document.getElementById("settings-hero-desc").value.trim();
    settings.heroBookingUrl = document.getElementById("settings-hero-booking").value.trim();
    
    settings.contactAddress = document.getElementById("settings-contact-address").value.trim();
    settings.contactPhone = document.getElementById("settings-contact-phone").value.trim();
    settings.contactHours = document.getElementById("settings-contact-hours").value.trim();
    
    settings.socialIg = document.getElementById("settings-social-ig").value.trim();
    settings.socialTk = document.getElementById("settings-social-tk").value.trim();
    settings.socialYt = document.getElementById("settings-social-yt").value.trim();
    settings.socialFb = document.getElementById("settings-social-fb").value.trim();
    
    settings.mapLabel = document.getElementById("settings-map-label").value.trim();
    settings.mapDesc = document.getElementById("settings-map-desc").value.trim();
    settings.mapLink = document.getElementById("settings-map-link").value.trim();
    
    localStorage.setItem("pirona_settings", JSON.stringify(settings));
    applySettings();
    closeModal("settings-modal");
    alert("¡Información de la página guardada y actualizada correctamente!");
}
