/* ==========================================================================
   BANCO DE DADOS INICIAL & GESTÃO DE ESTADO
   ========================================================================== */
const DEFAULT_DATA = {
    photographers: [
        {
            id: "photo-1",
            name: "Gabriel Santos",
            email: "gabriel@santos.photo",
            status: "approved",
            plan: "Premium",
            planStatus: "active",
            specialty: "Casamentos",
            bio: "Fotógrafo de casamento e ensaios com 10 anos de experiência capturando momentos únicos e inesquecíveis pelo mundo.",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
            banner: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200",
            social: { instagram: "@gabrielsantos.photo", website: "gabrielsantos.photo" },
            joinedDate: "2026-01-15",
            views: 1240,
            balance: 450.00
        },
        {
            id: "photo-2",
            name: "Mariana Costa",
            email: "mari@costa.photo",
            status: "approved",
            plan: "Professional",
            planStatus: "active",
            specialty: "Esportes",
            bio: "Especialista em fotografia esportiva, de aventura e vida selvagem. Sempre em busca do ângulo perfeito e da adrenalina pura.",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
            banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
            social: { instagram: "@maricosta_photo", website: "maricosta.com" },
            joinedDate: "2026-03-10",
            views: 890,
            balance: 120.00
        },
        {
            id: "photo-3",
            name: "Thiago Rocha",
            email: "thiago@rocha.photo",
            status: "pending",
            plan: "Basic",
            planStatus: "pending_payment",
            specialty: "Ensaios",
            bio: "Apaixonado por retratos ao ar livre e ensaios urbanos. Busco revelar a essência de cada pessoa de forma espontânea.",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
            banner: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200",
            social: { instagram: "@thiagorocha", website: "thiagorocha.photo" },
            joinedDate: "2026-06-10",
            views: 0,
            balance: 0.00
        }
    ],
    events: [
        {
            id: "event-1",
            photographerId: "photo-1",
            name: "Casamento Luiza & André",
            date: "2026-05-20",
            category: "Casamento",
            description: "Registro emocionante da cerimônia religiosa e recepção no Villa Riso, Rio de Janeiro."
        },
        {
            id: "event-2",
            photographerId: "photo-2",
            name: "Campeonato Estadual de Surf",
            date: "2026-06-05",
            category: "Esportes",
            description: "Etapa Saquarema com mar clássico de 2 metros e os melhores surfistas do país."
        },
        {
            id: "event-3",
            photographerId: "photo-1",
            name: "Ensaio Pré-Wedding Carol & Pedro",
            date: "2026-04-12",
            category: "Casamento",
            description: "Ensaio romântico realizado no pôr do sol na Praia Vermelha."
        }
    ],
    galleries: [
        {
            id: "gallery-1",
            eventId: "event-1",
            photographerId: "photo-1",
            name: "A Cerimônia Principal",
            coverImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600",
            visibility: "public",
            photos: [
                { id: "p-1-1", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800", price: 15.00, title: "A Entrada da Noiva" },
                { id: "p-1-2", url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", price: 15.00, title: "O Sim e as Alianças" },
                { id: "p-1-3", url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800", price: 20.00, title: "Abraço dos Padrinhos" }
            ]
        },
        {
            id: "gallery-2",
            eventId: "event-2",
            photographerId: "photo-2",
            name: "Finais Masculino e Feminino",
            coverImage: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600",
            visibility: "public",
            photos: [
                { id: "p-2-1", url: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800", price: 12.00, title: "Tubo Perfeito Saquarema" },
                { id: "p-2-2", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", price: 12.00, title: "Aéreo Espetacular" },
                { id: "p-2-3", url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800", price: 8.00, title: "Celebração do Campeão" }
            ]
        },
        {
            id: "gallery-3",
            eventId: "event-3",
            photographerId: "photo-1",
            name: "Fotos Clássicas",
            coverImage: "https://images.unsplash.com/photo-1520854221256-17451cc35953?w=600",
            visibility: "public",
            photos: [
                { id: "p-3-1", url: "https://images.unsplash.com/photo-1520854221256-17451cc35953?w=800", price: 10.00, title: "Olhar Romântico" },
                { id: "p-3-2", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800", price: 10.00, title: "Silhueta no Pôr do Sol" }
            ]
        }
    ],
    purchases: [
        {
            id: "pur-1",
            photographerId: "photo-1",
            customerName: "Camila Ribeiro",
            customerEmail: "camila@email.com",
            items: [
                { id: "p-1-1", title: "A Entrada da Noiva", price: 15.00, url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800" }
            ],
            total: 15.00,
            commission: 1.50,
            photographerEarnings: 13.50,
            status: "completed",
            date: "2026-06-01"
        },
        {
            id: "pur-2",
            photographerId: "photo-2",
            customerName: "Rodrigo Melo",
            customerEmail: "rodrigo@melo.com",
            items: [
                { id: "p-2-1", title: "Tubo Perfeito Saquarema", price: 12.00, url: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800" },
                { id: "p-2-2", title: "Aéreo Espetacular", price: 12.00, url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800" }
            ],
            total: 24.00,
            commission: 2.40,
            photographerEarnings: 21.60,
            status: "completed",
            date: "2026-06-08"
        }
    ],
    systemConfig: {
        commissionRate: 10, // 10%
        plans: {
            Basic: { name: "Básico", price: 49.90, storage: "50 GB", galleries: "Até 5 galerias" },
            Professional: { name: "Profissional", price: 99.90, storage: "250 GB", galleries: "Até 20 galerias" },
            Premium: { name: "Premium", price: 199.90, storage: "Ilimitado", galleries: "Galerias ilimitadas" }
        }
    },
    session: {
        currentPortal: "public", // public, photographer, admin
        activePhotographerId: "photo-1", // Fotógrafo logado no portal do fotógrafo
        cart: []
    }
};

// Carrega dados ou inicializa
let state = JSON.parse(localStorage.getItem("lenscraft_db")) || DEFAULT_DATA;

function saveState() {
    localStorage.setItem("lenscraft_db", JSON.stringify(state));
}

// Inicializa o Lucide Icons
function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Emissão de Mensagens de Notificação (Toasts)
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconName = "check-circle";
    if (type === "danger") iconName = "alert-triangle";
    if (type === "info") iconName = "info";
    
    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    initIcons();
    
    setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

/* ==========================================================================
   ROTEAMENTO E LAYOUTS
   ========================================================================== */
window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", () => {
    // Evita cache problemático com hashes vazios
    if (!window.location.hash) {
        window.location.hash = "#home";
    } else {
        handleRoute();
    }
    setupSimulationBar();
    setupCartControls();
    setupCheckoutFormEvents();
    updateCartCount();
    setupMobileMenu();
});

function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle-btn");
    const menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;
    
    toggle.addEventListener("click", () => {
        menu.classList.toggle("active");
        const isActive = menu.classList.contains("active");
        toggle.innerHTML = isActive ? `<i data-lucide="x"></i>` : `<i data-lucide="menu"></i>`;
        initIcons();
    });
    
    menu.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            toggle.innerHTML = `<i data-lucide="menu"></i>`;
            initIcons();
        });
    });
}

function handleRoute() {
    const hash = window.location.hash || "#home";
    const appRoot = document.getElementById("app-root");
    const header = document.getElementById("app-header");
    
    // Fecha gavetas e modais ativos ao trocar de rota
    closeAllModals();

    // Roteamento de Portais
    if (hash.startsWith("#photographer")) {
        header.style.display = "none";
        document.body.classList.add("portal-view");
        renderPhotographerPortalLayout(appRoot, hash);
    } else if (hash.startsWith("#admin")) {
        header.style.display = "none";
        document.body.classList.add("portal-view");
        renderAdminPortalLayout(appRoot, hash);
    } else {
        header.style.display = "block";
        document.body.classList.remove("portal-view");
        renderPublicLayout(appRoot, hash);
    }
    
    // Atualiza links ativos da navbar pública
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("href") === hash) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    initIcons();
}

function closeAllModals() {
    document.getElementById("cart-drawer").classList.remove("active");
    document.getElementById("checkout-modal").classList.remove("active");
    document.getElementById("lightbox-modal").classList.remove("active");
    document.getElementById("success-modal").classList.remove("active");
}

/* ==========================================================================
   SIMULADOR MULTI-TENANT
   ========================================================================== */
function setupSimulationBar() {
    const buttons = document.querySelectorAll(".sim-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const portal = btn.getAttribute("data-portal");
            state.session.currentPortal = portal;
            saveState();
            
            if (portal === "public") {
                window.location.hash = "#home";
            } else if (portal === "photographer") {
                window.location.hash = "#photographer-dashboard";
            } else if (portal === "admin") {
                window.location.hash = "#admin-dashboard";
            }
        });
    });

    // Sincroniza botão inicial com a rota ativa
    syncSimulationBarActiveButton();
}

function syncSimulationBarActiveButton() {
    const hash = window.location.hash;
    const btnPublic = document.getElementById("btn-sim-public");
    const btnPhoto = document.getElementById("btn-sim-photo");
    const btnAdmin = document.getElementById("btn-sim-admin");
    
    document.querySelectorAll(".sim-btn").forEach(b => b.classList.remove("active"));
    
    if (hash.startsWith("#photographer")) {
        btnPhoto.classList.add("active");
    } else if (hash.startsWith("#admin")) {
        btnAdmin.classList.add("active");
    } else {
        btnPublic.classList.add("active");
    }
}

/* ==========================================================================
   ÁREA PÚBLICA (VISITANTES & COMPRADORES)
   ========================================================================== */
function renderPublicLayout(container, hash) {
    syncSimulationBarActiveButton();
    
    // Parse de rotas com parâmetros: #portfolio/:id ou #gallery/:id
    if (hash.startsWith("#portfolio/")) {
        const id = hash.split("/")[1];
        renderPublicPortfolio(container, id);
        return;
    }
    if (hash.startsWith("#gallery/")) {
        const id = hash.split("/")[1];
        renderPublicGallery(container, id);
        return;
    }

    switch (hash) {
        case "#home":
            renderPublicHome(container);
            break;
        case "#photographers":
            renderPublicPhotographersList(container);
            break;
        case "#plans":
            renderPublicPlans(container);
            break;
        default:
            renderPublicHome(container);
    }
}

// 1. Home Pública
function renderPublicHome(container) {
    container.innerHTML = `
        <section class="hero-section">
            <div class="hero-glow"></div>
            <div class="hero-glow-secondary"></div>
            <h1>Seus melhores momentos,<br><span class="logo-accent">eternos e licenciados.</span></h1>
            <p>O marketplace definitivo que conecta fotógrafos profissionais e clientes. Encontre coberturas de eventos, compre fotos individuais em alta resolução ou contrate planos de assinatura.</p>
            
            <div class="search-box-container">
                <div class="search-input-wrapper">
                    <i data-lucide="search"></i>
                    <input type="text" id="main-search-input" placeholder="Buscar por nome do fotógrafo ou evento (ex: Casamento)...">
                </div>
                <button class="btn btn-primary" id="main-search-btn">Buscar</button>
            </div>
        </section>

        <section class="container mb-5">
            <div class="row g-4">
                <div class="col-12 col-md-4">
                    <div class="feature-card h-100">
                        <div class="feature-icon-box">
                            <i data-lucide="shield-check"></i>
                        </div>
                        <h3>Transações Seguras</h3>
                        <p>Licenciamento imediato pós-pagamento. Downloads limpos em alta resolução, sem enrolação ou marcas d'água.</p>
                    </div>
                </div>
                <div class="col-12 col-md-4">
                    <div class="feature-card h-100">
                        <div class="feature-icon-box">
                            <i data-lucide="image"></i>
                        </div>
                        <h3>Para Fotógrafos</h3>
                        <p>Upload em lote, galerias otimizadas e dashboards de faturamento completos. Receba repasses e cuide do seu negócio.</p>
                    </div>
                </div>
                <div class="col-12 col-md-4">
                    <div class="feature-card h-100">
                        <div class="feature-icon-box">
                            <i data-lucide="zap"></i>
                        </div>
                        <h3>Performance SaaS</h3>
                        <p>Entrega de imagens e vídeos extremamente veloz. Sua vitrine de portfólios no ar 24h por dia.</p>
                    </div>
                </div>
            </div>
        </section>

        <div class="section-container" style="border-top: 1px solid var(--border-color); padding-top: 60px;">
            <div class="section-header">
                <div>
                    <h2>Fotógrafos em Destaque</h2>
                    <p>Profissionais recomendados e ativos na plataforma</p>
                </div>
                <a href="#photographers" class="btn btn-secondary">Ver Todos</a>
            </div>
            <div class="row g-4" id="featured-photographers-list"></div>
        </div>
    `;

    // Renderiza os fotógrafos aprovados na home
    const approvedPhotos = state.photographers.filter(p => p.status === "approved");
    const featuredList = document.getElementById("featured-photographers-list");
    
    if (approvedPhotos.length === 0) {
        featuredList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Nenhum fotógrafo ativo no momento.</p>`;
    } else {
        approvedPhotos.slice(0, 3).forEach(photo => {
            featuredList.appendChild(createPhotographerCard(photo));
        });
    }

    // Configura busca da home
    const searchInput = document.getElementById("main-search-input");
    const searchBtn = document.getElementById("main-search-btn");
    
    const executeSearch = () => {
        const val = searchInput.value.trim();
        if (val) {
            window.location.hash = `#photographers?q=${encodeURIComponent(val)}`;
        } else {
            window.location.hash = "#photographers";
        }
    };

    searchBtn.addEventListener("click", executeSearch);
    searchInput.addEventListener("keypress", (e) => { if (e.key === "Enter") executeSearch(); });
}

function createPhotographerCard(photo) {
    const card = document.createElement("div");
    card.className = "col-12 col-md-6 col-lg-4";
    
    // Contagem de galerias públicas
    const pubGalleries = state.galleries.filter(g => g.photographerId === photo.id && g.visibility === "public");
    
    card.innerHTML = `
        <div class="photographer-card h-100">
            <div class="card-banner-wrapper" style="background-image: url('${photo.banner}')">
                <div class="card-avatar-wrapper">
                    <img src="${photo.avatar}" alt="Foto de ${photo.name}">
                </div>
            </div>
            <div class="photographer-card-body">
                <h3>${photo.name}</h3>
                <div class="card-specialty">${photo.specialty || "Fotografia Geral"}</div>
                <p class="card-bio">${photo.bio}</p>
            </div>
            <div class="photographer-card-footer">
                <span style="font-size: 0.8rem; color: var(--text-muted);">
                    <i data-lucide="folder" style="width: 14px; height: 14px; display: inline; vertical-align: middle; margin-right: 4px;"></i>
                    ${pubGalleries.length} Galerias
                </span>
                <a href="#portfolio/${photo.id}" class="view-portfolio-link">
                    Ver Portfólio <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
                </a>
            </div>
        </div>
    `;
    return card;
}

// 2. Busca e Listagem de Fotógrafos
function renderPublicPhotographersList(container) {
    // Pega query de busca
    const urlParams = new URLSearchParams(window.location.hash.split("?")[1] || "");
    const searchQuery = urlParams.get("q") || "";

    container.innerHTML = `
        <div class="section-container">
            <div class="portal-page-header" style="flex-direction: column; align-items: flex-start; gap: 16px;">
                <h1>Nossos Fotógrafos</h1>
                <p>Encontre profissionais por nome, especialidade ou cobertura de eventos.</p>
            </div>

            <div class="search-box-container" style="max-width: 100%; margin-bottom: 40px; margin-top: 20px;">
                <div class="search-input-wrapper">
                    <i data-lucide="search"></i>
                    <input type="text" id="list-search-input" value="${searchQuery}" placeholder="Digite nome, especialidade (ex: Casamento, Esportes) ou tags...">
                </div>
                <button class="btn btn-primary" id="list-search-btn">Filtrar</button>
            </div>

            <div class="row g-4" id="list-photographers-container"></div>
        </div>
    `;

    const listContainer = document.getElementById("list-photographers-container");
    
    const filterAndRender = () => {
        const q = document.getElementById("list-search-input").value.trim().toLowerCase();
        listContainer.innerHTML = "";
        
        const filtered = state.photographers.filter(p => {
            if (p.status !== "approved") return false;
            
            // Busca no nome, especialidade ou descrição
            const matchName = p.name.toLowerCase().includes(q);
            const matchSpecialty = p.specialty?.toLowerCase().includes(q);
            const matchBio = p.bio.toLowerCase().includes(q);
            
            // Busca em eventos relacionados
            const pEvents = state.events.filter(e => e.photographerId === p.id);
            const matchEvent = pEvents.some(e => e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));

            return matchName || matchSpecialty || matchBio || matchEvent;
        });

        if (filtered.length === 0) {
            listContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Nenhum fotógrafo correspondente encontrado.</p>`;
        } else {
            filtered.forEach(photo => {
                listContainer.appendChild(createPhotographerCard(photo));
            });
        }
        initIcons();
    };

    filterAndRender();

    document.getElementById("list-search-btn").addEventListener("click", filterAndRender);
    document.getElementById("list-search-input").addEventListener("keyup", (e) => {
        if (e.key === "Enter") filterAndRender();
    });
}

// 3. Portfólio de um Fotógrafo Específico
function renderPublicPortfolio(container, photographerId) {
    const photo = state.photographers.find(p => p.id === photographerId);
    
    if (!photo || photo.status !== "approved") {
        container.innerHTML = `<div class="section-container" style="text-align: center; padding: 100px 24px;"><h2>Fotógrafo não encontrado ou inativo.</h2><a href="#home" class="btn btn-primary" style="margin-top: 20px;">Voltar ao Início</a></div>`;
        return;
    }

    // Incrementa visualizações do fotógrafo ao abrir portfólio
    photo.views = (photo.views || 0) + 1;
    saveState();

    const photoEvents = state.events.filter(e => e.photographerId === photo.id);
    const photoGalleries = state.galleries.filter(g => g.photographerId === photo.id && g.visibility === "public");

    container.innerHTML = `
        <div class="portfolio-banner" style="background-image: url('${photo.banner}')"></div>
        
        <div class="portfolio-header-section">
            <div class="portfolio-avatar">
                <img src="${photo.avatar}" alt="Avatar ${photo.name}">
            </div>
            <div class="portfolio-info">
                <span class="portfolio-badge">${photo.specialty || "Fotografia Geral"}</span>
                <h1 style="margin-top: 10px;">${photo.name}</h1>
                <p style="color: var(--text-secondary); display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <span><i data-lucide="mail" style="width: 14px; height: 14px; display: inline; margin-right: 4px;"></i> ${photo.email}</span>
                    <span><i data-lucide="instagram" style="width: 14px; height: 14px; display: inline; margin-right: 4px;"></i> ${photo.social.instagram || "@instagram"}</span>
                    <span><i data-lucide="link" style="width: 14px; height: 14px; display: inline; margin-right: 4px;"></i> ${photo.social.website || "website"}</span>
                </p>
            </div>
        </div>

        <div class="container my-5">
            <div class="row g-4">
                <div class="col-12 col-lg-8">
                    <h3>Sobre mim</h3>
                    <p style="font-size: 1.05rem; line-height: 1.7;">${photo.bio}</p>
                </div>
                <div class="col-12 col-lg-4">
                    <div class="portfolio-meta-card">
                        <div class="meta-row">
                            <span class="meta-label">Membro desde</span>
                            <span class="meta-value">${new Date(photo.joinedDate).toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div class="meta-row">
                            <span class="meta-label">Visualizações</span>
                            <span class="meta-value">${photo.views}</span>
                        </div>
                        <div class="meta-row">
                            <span class="meta-label">Planos</span>
                            <span class="meta-value" style="color: var(--success); font-weight: 700;">Verificado</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="portfolio-galleries-section">
            <h2 style="font-size: 1.8rem; margin-bottom: 24px; border-bottom: 1px solid var(--border-color); padding-bottom: 16px;">Galerias & Eventos</h2>
            
            <div class="row g-4">
                ${photoGalleries.map(gallery => {
                    const evt = photoEvents.find(e => e.id === gallery.eventId);
                    return `
                        <div class="col-12 col-md-6 col-lg-4">
                            <div class="gallery-card h-100" onclick="window.location.hash='#gallery/${gallery.id}'">
                                <div class="gallery-cover-wrapper">
                                    <img src="${gallery.coverImage}" alt="Capa ${gallery.name}">
                                    <div class="gallery-info-overlay">
                                        <div class="gallery-details">
                                            <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--primary); font-weight: 700; letter-spacing: 0.05em;">${evt ? evt.name : "Evento"}</span>
                                            <h3>${gallery.name}</h3>
                                            <div class="gallery-photo-count">
                                                <i data-lucide="image" style="width: 14px; height: 14px;"></i>
                                                ${gallery.photos.length} Arquivos Digitais
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
                ${photoGalleries.length === 0 ? '<p class="col-12 text-center text-muted py-4">Este fotógrafo ainda não possui galerias públicas.</p>' : ''}
            </div>
        </div>
    `;
}

// 4. Exibição de uma Galeria Específica
function renderPublicGallery(container, galleryId) {
    const gallery = state.galleries.find(g => g.id === galleryId);
    if (!gallery || gallery.visibility !== "public") {
        container.innerHTML = `<div class="section-container" style="text-align: center; padding: 100px 24px;"><h2>Galeria não encontrada ou privada.</h2><a href="#home" class="btn btn-primary" style="margin-top: 20px;">Voltar ao Início</a></div>`;
        return;
    }

    const photo = state.photographers.find(p => p.id === gallery.photographerId);
    const event = state.events.find(e => e.id === gallery.eventId);

    container.innerHTML = `
        <div class="section-container">
            <div style="margin-bottom: 24px;">
                <a href="#portfolio/${photo.id}" style="color: var(--text-secondary); display: inline-flex; align-items: center; gap: 6px; font-weight: 500;">
                    <i data-lucide="chevron-left" style="width: 16px; height: 16px;"></i> Voltar para Portfólio de ${photo.name}
                </a>
            </div>
            
            <div class="portal-page-header" style="flex-direction: column; align-items: flex-start; gap: 8px;">
                <span style="color: var(--primary); text-transform: uppercase; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.05em;">${event ? event.name : "Evento"}</span>
                <h1>Galeria: ${gallery.name}</h1>
                <p>Clique em uma foto para ampliar os detalhes e adicionar ao carrinho.</p>
            </div>

            <div class="row g-3">
                ${gallery.photos.map(p => `
                    <div class="col-6 col-md-4 col-lg-3">
                        <div class="photo-item-card" onclick="openLightbox('${gallery.id}', '${p.id}')">
                            <img src="${p.url}" alt="${p.title}">
                            <div class="photo-item-overlay">
                                <h4 class="photo-title">${p.title}</h4>
                                <div class="photo-bottom-row">
                                    <span class="photo-price">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                                    <button class="photo-action-btn" onclick="event.stopPropagation(); addToCart('${gallery.id}', '${p.id}')" aria-label="Adicionar ao carrinho">
                                        <i data-lucide="plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// 5. Preços e Assinaturas
function renderPublicPlans(container) {
    const plans = state.systemConfig.plans;
    container.innerHTML = `
        <section class="plans-section">
            <h1 style="font-size: 3rem; margin-bottom: 16px;">Planos & Preços simples</h1>
            <p style="font-size: 1.15rem; color: var(--text-secondary); max-width: 600px; margin: 0 auto 50px auto;">Escolha o plano ideal para suas necessidades. Armazenamento rápido, galerias seguras e repasses financeiros imediatos.</p>
            
            <div class="row g-4 justify-content-center">
                <!-- Plano Básico -->
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="plan-card h-100">
                        <h3 class="plan-name">${plans.Basic.name}</h3>
                        <div class="plan-price-box">
                            <span class="plan-price">R$ ${plans.Basic.price.toFixed(2).replace('.', ',')}</span>
                            <span class="plan-period">/mês</span>
                        </div>
                        <ul class="plan-features-list">
                            <li><i data-lucide="check"></i> ${plans.Basic.storage} de Armazenamento</li>
                            <li><i data-lucide="check"></i> ${plans.Basic.galleries}</li>
                            <li><i data-lucide="check"></i> Downloads de Clientes Simples</li>
                            <li><i data-lucide="check"></i> Suporte por Email</li>
                        </ul>
                        <button class="btn btn-secondary btn-block" onclick="registerPhotographer('Basic')">Assinar Plano</button>
                    </div>
                </div>
                
                <!-- Plano Profissional -->
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="plan-card featured h-100">
                        <span class="featured-badge">Mais Popular</span>
                        <h3 class="plan-name">${plans.Professional.name}</h3>
                        <div class="plan-price-box">
                            <span class="plan-price" style="background: linear-gradient(135deg, #fff, var(--primary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">R$ ${plans.Professional.price.toFixed(2).replace('.', ',')}</span>
                            <span class="plan-period">/mês</span>
                        </div>
                        <ul class="plan-features-list">
                            <li><i data-lucide="check"></i> ${plans.Professional.storage} de Armazenamento</li>
                            <li><i data-lucide="check"></i> ${plans.Professional.galleries}</li>
                            <li><i data-lucide="check"></i> Estatísticas Avançadas de Vendas</li>
                            <li><i data-lucide="check"></i> Suporte Prioritário</li>
                        </ul>
                        <button class="btn btn-primary btn-block" onclick="registerPhotographer('Professional')">Assinar Plano</button>
                    </div>
                </div>
                
                <!-- Plano Premium -->
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="plan-card h-100">
                        <h3 class="plan-name">${plans.Premium.name}</h3>
                        <div class="plan-price-box">
                            <span class="plan-price">R$ ${plans.Premium.price.toFixed(2).replace('.', ',')}</span>
                            <span class="plan-period">/mês</span>
                        </div>
                        <ul class="plan-features-list">
                            <li><i data-lucide="check"></i> ${plans.Premium.storage} de Armazenamento</li>
                            <li><i data-lucide="check"></i> ${plans.Premium.galleries}</li>
                            <li><i data-lucide="check"></i> Taxa de Saque Reduzida</li>
                            <li><i data-lucide="check"></i> Suporte 24h & Gerente Dedicado</li>
                        </ul>
                        <button class="btn btn-secondary btn-block" onclick="registerPhotographer('Premium')">Assinar Plano</button>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Simulador de Registro Rápido de Fotógrafo a partir dos Planos
function registerPhotographer(planName) {
    const randomId = "photo-" + Date.now();
    const names = ["Lucas Almeida", "Clara Nunes", "Bruno Valente", "Fernanda Lima"];
    const name = names[Math.floor(Math.random() * names.length)];
    const email = `${name.toLowerCase().replace(" ", "")}@exemplo.com`;
    
    const newPhoto = {
        id: randomId,
        name: name,
        email: email,
        status: "approved", // auto aprovado no simulador
        plan: planName,
        planStatus: "active",
        specialty: "Eventos",
        bio: `Sou o ${name}, fotógrafo profissional entusiasmado com a arte visual. Conta criada recentemente selecionando o plano ${planName}.`,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
        banner: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200",
        social: { instagram: `@${name.toLowerCase().replace(" ", "")}`, website: "meuportfolio.photo" },
        joinedDate: new Date().toISOString().split("T")[0],
        views: 0,
        balance: 0.00
    };
    
    state.photographers.push(newPhoto);
    state.session.activePhotographerId = randomId; // Loga automático
    saveState();
    
    showToast(`Conta criada com sucesso no plano ${planName}!`, "success");
    
    // Altera barra e redireciona para painel do fotógrafo
    document.getElementById("btn-sim-photo").click();
}

/* ==========================================================================
   CARRINHO DE COMPRAS & CHECKOUT
   ========================================================================== */
function setupCartControls() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    const openBtn = document.getElementById("cart-toggle-btn");
    const closeBtn = document.getElementById("cart-close-btn");
    const checkoutBtn = document.getElementById("cart-checkout-btn");

    openBtn.addEventListener("click", () => {
        renderCartItems();
        drawer.classList.add("active");
    });
    
    const closeCart = () => drawer.classList.remove("active");
    closeBtn.addEventListener("click", closeCart);
    overlay.addEventListener("click", closeCart);

    checkoutBtn.addEventListener("click", () => {
        if (state.session.cart.length === 0) {
            showToast("Seu carrinho está vazio!", "danger");
            return;
        }
        closeCart();
        openCheckoutModal();
    });
}

function updateCartCount() {
    const cart = state.session.cart || [];
    document.getElementById("cart-count").textContent = cart.length;
}

function addToCart(galleryId, photoId) {
    const gallery = state.galleries.find(g => g.id === galleryId);
    if (!gallery) return;
    const photo = gallery.photos.find(p => p.id === photoId);
    if (!photo) return;
    
    const cart = state.session.cart || [];
    const exists = cart.some(item => item.photoId === photoId);
    
    if (exists) {
        showToast("Esta foto já está no carrinho!", "info");
        return;
    }
    
    cart.push({
        galleryId: galleryId,
        photoId: photoId,
        title: photo.title,
        price: photo.price,
        url: photo.url,
        photographerId: gallery.photographerId
    });
    
    state.session.cart = cart;
    saveState();
    updateCartCount();
    showToast(`"${photo.title}" adicionada ao carrinho!`);
}

function removeFromCart(photoId) {
    state.session.cart = state.session.cart.filter(item => item.photoId !== photoId);
    saveState();
    updateCartCount();
    renderCartItems();
    showToast("Foto removida do carrinho.");
}

function renderCartItems() {
    const container = document.getElementById("cart-items-container");
    const cart = state.session.cart || [];
    
    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted); margin-top: 40px;">Seu carrinho está vazio.</p>`;
        document.getElementById("cart-total-value").textContent = "R$ 0,00";
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item-card">
                <img src="${item.url}" alt="${item.title}">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>Licença Digital</p>
                </div>
                <div class="cart-item-price-remove">
                    <strong style="font-size: 0.95rem;">R$ ${item.price.toFixed(2).replace('.', ',')}</strong>
                    <button class="cart-remove-btn" onclick="removeFromCart('${item.photoId}')">
                        <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i> Remover
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById("cart-total-value").textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    initIcons();
}

/* ==========================================================================
   VISUALIZAÇÃO DE DETALHES (LIGHTBOX MODAL)
   ========================================================================== */
function openLightbox(galleryId, photoId) {
    const gallery = state.galleries.find(g => g.id === galleryId);
    if (!gallery) return;
    const photo = gallery.photos.find(p => p.id === photoId);
    if (!photo) return;
    const author = state.photographers.find(p => p.id === gallery.photographerId);

    const lightbox = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxAuthor = document.getElementById("lightbox-author");
    const lightboxPrice = document.getElementById("lightbox-price");
    const lightboxAddBtn = document.getElementById("lightbox-add-cart-btn");
    
    lightboxImg.src = photo.url;
    lightboxTitle.textContent = photo.title;
    lightboxAuthor.textContent = `Por: ${author ? author.name : "Fotógrafo"}`;
    lightboxPrice.textContent = `R$ ${photo.price.toFixed(2).replace('.', ',')}`;
    
    // Ação do botão
    lightboxAddBtn.onclick = () => {
        addToCart(galleryId, photoId);
        lightbox.classList.remove("active");
    };

    lightbox.classList.add("active");
    
    // Close events
    const closeBtn = document.getElementById("lightbox-close-btn");
    const overlay = document.getElementById("lightbox-overlay");
    const closeLightbox = () => lightbox.classList.remove("active");
    closeBtn.onclick = closeLightbox;
    overlay.onclick = closeLightbox;
    
    initIcons();
}

/* ==========================================================================
   CHECKOUT E ANIMAÇÃO DE CARTÃO DE CRÉDITO
   ========================================================================== */
function openCheckoutModal() {
    const modal = document.getElementById("checkout-modal");
    const summaryItems = document.getElementById("checkout-summary-items");
    const cart = state.session.cart || [];
    
    let subtotal = 0;
    summaryItems.innerHTML = cart.map(item => {
        subtotal += item.price;
        return `
            <div class="checkout-item">
                <img src="${item.url}" alt="${item.title}" class="checkout-item-img">
                <div class="checkout-item-details">
                    <h4>${item.title}</h4>
                    <span>Licença Digital</span>
                </div>
                <div class="checkout-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
        `;
    }).join('');
    
    const totalStr = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById("checkout-subtotal").textContent = totalStr;
    document.getElementById("checkout-final-total").textContent = totalStr;
    document.getElementById("checkout-btn-value").textContent = totalStr;

    // Reseta form do cartão
    document.getElementById("checkout-name").value = "";
    document.getElementById("checkout-email").value = "";
    document.getElementById("card-number").value = "";
    document.getElementById("card-expiry").value = "";
    document.getElementById("card-cvv").value = "";
    
    // Reseta visualização do cartão
    document.getElementById("card-num-display").textContent = "•••• •••• •••• ••••";
    document.getElementById("card-name-display").textContent = "NOME DO TITULAR";
    document.getElementById("card-exp-display").textContent = "MM/AA";
    document.getElementById("card-cvv-display").textContent = "•••";

    modal.classList.add("active");

    const closeBtn = document.getElementById("checkout-close-btn");
    const overlay = document.getElementById("checkout-overlay");
    const closeCheck = () => modal.classList.remove("active");
    closeBtn.onclick = closeCheck;
    overlay.onclick = closeCheck;
}

function setupCheckoutFormEvents() {
    const card = document.getElementById("credit-card");
    const numberInput = document.getElementById("card-number");
    const expiryInput = document.getElementById("card-expiry");
    const cvvInput = document.getElementById("card-cvv");
    const nameInput = document.getElementById("checkout-name");
    
    // Sincronizações de Display do Cartão
    numberInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        val = val.substring(0, 16);
        let formatted = "";
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += " ";
            formatted += val[i];
        }
        e.target.value = formatted;
        document.getElementById("card-num-display").textContent = formatted || "•••• •••• •••• ••••";
    });
    
    expiryInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        val = val.substring(0, 4);
        let formatted = val;
        if (val.length > 2) {
            formatted = val.substring(0, 2) + "/" + val.substring(2);
        }
        e.target.value = formatted;
        document.getElementById("card-exp-display").textContent = formatted || "MM/AA";
    });

    cvvInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "").substring(0, 3);
        e.target.value = val;
        document.getElementById("card-cvv-display").textContent = val || "•••";
    });
    
    nameInput.addEventListener("input", (e) => {
        const val = e.target.value.toUpperCase();
        document.getElementById("card-name-display").textContent = val || "NOME DO TITULAR";
    });

    // Flip 3D ao focar no CVV
    cvvInput.addEventListener("focus", () => card.classList.add("flipped"));
    cvvInput.addEventListener("blur", () => card.classList.remove("flipped"));

    // Confirmação de Pagamento
    const form = document.getElementById("checkout-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const payBtn = document.getElementById("btn-pay-confirm");
        const email = document.getElementById("checkout-email").value;
        const name = document.getElementById("checkout-name").value;
        
        payBtn.disabled = true;
        payBtn.textContent = "Processando pagamento...";
        
        // Simulação de Rede / Gateway de Pagamento
        setTimeout(() => {
            processSimulatedPayment(name, email);
            payBtn.disabled = false;
        }, 1800);
    });
}

function processSimulatedPayment(customerName, customerEmail) {
    const cart = state.session.cart || [];
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const commRate = state.systemConfig.commissionRate; // Ex: 10
    
    // Cria compra e distribui faturamentos divididos por fotógrafo
    const purchasesToSave = [];
    
    // Agrupa compras por fotógrafo para pagar cada um separadamente
    const itemsByPhotographer = {};
    cart.forEach(item => {
        if (!itemsByPhotographer[item.photographerId]) {
            itemsByPhotographer[item.photographerId] = [];
        }
        itemsByPhotographer[item.photographerId].push(item);
    });

    Object.keys(itemsByPhotographer).forEach(photoId => {
        const pItems = itemsByPhotographer[photoId];
        const pTotal = pItems.reduce((s, i) => s + i.price, 0);
        const pComm = (pTotal * commRate) / 100;
        const pEarnings = pTotal - pComm;

        const purchase = {
            id: "pur-" + Math.floor(Math.random() * 100000),
            photographerId: photoId,
            customerName: customerName,
            customerEmail: customerEmail,
            items: pItems,
            total: pTotal,
            commission: pComm,
            photographerEarnings: pEarnings,
            status: "completed",
            date: new Date().toISOString().split("T")[0]
        };
        
        state.purchases.push(purchase);
        
        // Atualiza saldo do fotógrafo
        const pObj = state.photographers.find(ph => ph.id === photoId);
        if (pObj) {
            pObj.balance = (pObj.balance || 0) + pEarnings;
        }
    });

    // Limpa carrinho e salva estado
    state.session.cart = [];
    saveState();
    updateCartCount();
    
    // Fecha checkout modal e abre sucesso
    document.getElementById("checkout-modal").classList.remove("active");
    openSuccessModal(cart, customerEmail);
}

function openSuccessModal(items, email) {
    const modal = document.getElementById("success-modal");
    document.getElementById("success-email-text").textContent = email;
    
    const downloadList = document.getElementById("success-downloads-list");
    downloadList.innerHTML = items.map(item => `
        <div class="download-item">
            <div class="download-info">
                <h4>${item.title}</h4>
                <span>Resolução Máxima • JPG</span>
            </div>
            <button class="download-action-btn" onclick="simulateDownload('${item.title}')">
                <i data-lucide="download" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle; margin-right: 4px;"></i> Baixar
            </button>
        </div>
    `).join('');

    modal.classList.add("active");

    document.getElementById("success-close-btn").onclick = () => {
        modal.classList.remove("active");
        window.location.hash = "#home";
    };
    initIcons();
}

function simulateDownload(filename) {
    showToast(`Download de "${filename}" iniciado!`);
}

/* ==========================================================================
   PORTAL DO FOTÓGRAFO (ÁREA LOGADA)
   ========================================================================== */
function renderPhotographerPortalLayout(container, hash) {
    const photoId = state.session.activePhotographerId;
    const photographer = state.photographers.find(p => p.id === photoId);
    
    if (!photographer) {
        container.innerHTML = `<div class="section-container" style="text-align: center; padding: 100px 24px;"><h2>Por favor selecione um fotógrafo ativo no simulador.</h2></div>`;
        return;
    }

    container.innerHTML = `
        <div class="portal-layout">
            <aside class="portal-sidebar">
                <div class="portal-menu-wrapper">
                    <div style="padding: 10px 16px; margin-bottom: 24px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid var(--border-color)">
                        <img src="${photographer.avatar}" alt="Avatar" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">
                        <div>
                            <h4 style="font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px;">${photographer.name}</h4>
                            <span style="font-size: 0.75rem; color: var(--success); font-weight: 600;">Plano ${photographer.plan}</span>
                        </div>
                    </div>
                    <nav class="portal-menu">
                        <a href="#photographer-dashboard" class="portal-menu-link" id="p-menu-dash"><i data-lucide="layout-dashboard"></i> Dashboard</a>
                        <a href="#photographer-events" class="portal-menu-link" id="p-menu-events"><i data-lucide="calendar"></i> Eventos e Galerias</a>
                        <a href="#photographer-finance" class="portal-menu-link" id="p-menu-finance"><i data-lucide="wallet"></i> Financeiro</a>
                        <a href="#photographer-settings" class="portal-menu-link" id="p-menu-settings"><i data-lucide="settings"></i> Configurações</a>
                    </nav>
                </div>
                <div style="padding: 10px 16px;">
                    <a href="#home" class="portal-menu-link" style="color: var(--danger);"><i data-lucide="log-out"></i> Sair do Painel</a>
                </div>
            </aside>
            <main class="portal-content" id="portal-content-area">
                <!-- Conteúdo do sub-roteamento do fotógrafo -->
            </main>
        </div>
    `;

    // Highlight menu
    document.querySelectorAll(".portal-menu-link").forEach(link => link.classList.remove("active"));
    
    const contentArea = document.getElementById("portal-content-area");
    
    if (hash === "#photographer-dashboard") {
        document.getElementById("p-menu-dash").classList.add("active");
        renderPhotographerDashboard(contentArea, photographer);
    } else if (hash === "#photographer-events") {
        document.getElementById("p-menu-events").classList.add("active");
        renderPhotographerEvents(contentArea, photographer);
    } else if (hash === "#photographer-finance") {
        document.getElementById("p-menu-finance").classList.add("active");
        renderPhotographerFinance(contentArea, photographer);
    } else if (hash === "#photographer-settings") {
        document.getElementById("p-menu-settings").classList.add("active");
        renderPhotographerSettings(contentArea, photographer);
    } else if (hash.startsWith("#photographer-upload/")) {
        const galId = hash.split("/")[1];
        renderPhotographerUpload(contentArea, photographer, galId);
    } else {
        renderPhotographerDashboard(contentArea, photographer);
    }
    
    initIcons();
}

// Sub-View: Dashboard do Fotógrafo
function renderPhotographerDashboard(container, photographer) {
    const pPurchases = state.purchases.filter(p => p.photographerId === photographer.id);
    const totalEarnings = pPurchases.reduce((sum, p) => sum + p.photographerEarnings, 0);
    const totalSales = pPurchases.length;
    
    // Calcula conversão fictícia
    const views = photographer.views || 0;
    const conversion = views > 0 ? ((totalSales / views) * 100).toFixed(1) : "0,0";

    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Painel Geral</h1>
                <p>Acompanhe o faturamento do seu portfólio digital.</p>
            </div>
            <a href="#portfolio/${photographer.id}" target="_blank" class="btn btn-secondary"><i data-lucide="eye"></i> Ver Portfólio Público</a>
        </div>

        <div class="row g-4 mb-4">
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Faturamento Líquido</h4>
                        <div class="metric-value">R$ ${totalEarnings.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="dollar-sign"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Vendas</h4>
                        <div class="metric-value">${totalSales}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="shopping-bag"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Visualizações</h4>
                        <div class="metric-value">${views}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="trending-up"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Taxa de Conversão</h4>
                        <div class="metric-value">${conversion}%</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="percent"></i></div>
                </div>
            </div>
        </div>

        <div class="chart-container">
            <div class="chart-header">
                <h3>Vendas por Dia</h3>
                <span style="font-size: 0.85rem; color: var(--text-muted);">Últimos 7 dias</span>
            </div>
            <div class="chart-wrapper">
                <svg class="sparkline-svg" viewBox="0 0 500 150">
                    <defs>
                        <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="var(--accent)"/>
                            <stop offset="100%" stop-color="var(--primary)"/>
                        </linearGradient>
                        <linearGradient id="chart-fill-gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.2"/>
                            <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.0"/>
                        </linearGradient>
                    </defs>
                    <path class="sparkline-fill" d="M 0 150 L 50 120 L 120 130 L 200 90 L 300 100 L 400 40 L 500 60 L 500 150 Z"></path>
                    <path class="sparkline-path" d="M 0 150 L 50 120 L 120 130 L 200 90 L 300 100 L 400 40 L 500 60"></path>
                </svg>
            </div>
        </div>

        <div class="table-container">
            <h3 style="padding: 24px; border-bottom: 1px solid var(--border-color);">Vendas Recentes</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Data</th>
                            <th>Itens</th>
                            <th>Total Bruto</th>
                            <th>Comissão</th>
                            <th>Líquido</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${pPurchases.map(p => `
                            <tr>
                                <td>
                                    <strong>${p.customerName}</strong><br>
                                    <span style="font-size: 0.8rem; color: var(--text-muted);">${p.customerEmail}</span>
                                </td>
                                <td>${new Date(p.date).toLocaleDateString('pt-BR')}</td>
                                <td>${p.items.length} foto(s)</td>
                                <td>R$ ${p.total.toFixed(2).replace('.', ',')}</td>
                                <td style="color: var(--danger);">R$ ${p.commission.toFixed(2).replace('.', ',')}</td>
                                <td style="color: var(--success); font-weight: 600;">R$ ${p.photographerEarnings.toFixed(2).replace('.', ',')}</td>
                            </tr>
                        `).join('')}
                        ${pPurchases.length === 0 ? '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 40px;">Você ainda não registrou nenhuma venda.</td></tr>' : ''}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Sub-View: Eventos e Galerias do Fotógrafo
function renderPhotographerEvents(container, photographer) {
    const pEvents = state.events.filter(e => e.photographerId === photographer.id);
    const pGalleries = state.galleries.filter(g => g.photographerId === photographer.id);

    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Seus Eventos e Galerias</h1>
                <p>Crie pastas organizadas por eventos e suba seus arquivos em lote para comercialização.</p>
            </div>
            <button class="btn btn-primary" id="btn-create-event"><i data-lucide="plus"></i> Novo Evento</button>
        </div>

        <!-- Formulário Oculto de Criação de Evento -->
        <div class="chart-container" id="event-create-box" style="display: none; margin-bottom: 32px;">
            <h3 style="margin-bottom: 20px;">Cadastrar Novo Evento</h3>
            <form id="form-new-event">
                <div class="form-group">
                    <label for="new-event-name">Nome do Evento</label>
                    <input type="text" id="new-event-name" required placeholder="Ex: Casamento Jéssica & Gabriel">
                </div>
                <div class="form-row">
                    <div class="form-group col-6">
                        <label for="new-event-date">Data do Evento</label>
                        <input type="date" id="new-event-date" required>
                    </div>
                    <div class="form-group col-6">
                        <label for="new-event-category">Categoria</label>
                        <select id="new-event-category" required>
                            <option value="Casamento">Casamento</option>
                            <option value="Esportes">Esportes</option>
                            <option value="Ensaios">Ensaios</option>
                            <option value="Eventos Sociais">Eventos Sociais</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="new-event-desc">Descrição / Detalhes</label>
                    <textarea id="new-event-desc" rows="3" placeholder="Insira informações sobre o evento..."></textarea>
                </div>
                <div style="display: flex; gap: 12px; justify-content: flex-end;">
                    <button type="button" class="btn btn-secondary" id="btn-cancel-event">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Criar Evento</button>
                </div>
            </form>
        </div>

        <div class="row g-4">
            ${pEvents.map(evt => {
                const galleriesOfEvent = pGalleries.filter(g => g.eventId === evt.id);
                return `
                    <div class="col-12 col-md-6">
                        <div class="event-manager-card h-100">
                            <div class="event-info">
                                <span class="event-category-badge">${evt.category}</span>
                                <h3>${evt.name}</h3>
                                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">
                                    <i data-lucide="calendar" style="width: 12px; height: 12px; display: inline-block; vertical-align: middle;"></i> 
                                    ${new Date(evt.date).toLocaleDateString('pt-BR')}
                                </p>
                                <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">${evt.description || "Nenhuma descrição fornecida."}</p>
                                
                                <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 10px;">Galerias Relacionadas (${galleriesOfEvent.length})</h4>
                                <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
                                    ${galleriesOfEvent.map(g => `
                                        <li style="display: flex; justify-content: space-between; align-items: center; background-color: rgba(255,255,255,0.02); padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                                            <span style="font-size: 0.9rem; font-weight: 500;">${g.name} (${g.photos.length} fotos)</span>
                                            <a href="#photographer-upload/${g.id}" style="color: var(--primary); font-size: 0.8rem; font-weight: 600;">Adicionar Fotos</a>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                            <div class="event-footer">
                                <button class="btn btn-secondary btn-block" style="padding: 6px 12px; font-size: 0.85rem;" onclick="createGalleryForEvent('${evt.id}')">
                                    <i data-lucide="folder-plus"></i> Criar Galeria
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
            ${pEvents.length === 0 ? '<p class="col-12 text-center text-muted py-4">Você ainda não possui eventos cadastrados.</p>' : ''}
        </div>
    `;

    // Interações do formulário de criação
    const createBtn = document.getElementById("btn-create-event");
    const cancelBtn = document.getElementById("btn-cancel-event");
    const createBox = document.getElementById("event-create-box");
    const form = document.getElementById("form-new-event");

    createBtn.onclick = () => createBox.style.display = "block";
    cancelBtn.onclick = () => { createBox.style.display = "none"; form.reset(); };

    form.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById("new-event-name").value;
        const date = document.getElementById("new-event-date").value;
        const category = document.getElementById("new-event-category").value;
        const desc = document.getElementById("new-event-desc").value;

        const newEvt = {
            id: "event-" + Date.now(),
            photographerId: photographer.id,
            name: name,
            date: date,
            category: category,
            description: desc
        };

        state.events.push(newEvt);
        saveState();
        showToast("Evento cadastrado com sucesso!");
        
        createBox.style.display = "none";
        form.reset();
        
        // Recarrega view
        renderPhotographerEvents(container, photographer);
        initIcons();
    };
}

// Criação rápida de Galeria associada a um evento
function createGalleryForEvent(eventId) {
    const galleryName = prompt("Digite o nome da galeria (ex: Recepção, Pista de Dança):");
    if (!galleryName) return;
    
    const photographerId = state.session.activePhotographerId;
    const covers = [
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600",
        "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600",
        "https://images.unsplash.com/photo-1520854221256-17451cc35953?w=600"
    ];

    const newGal = {
        id: "gallery-" + Date.now(),
        eventId: eventId,
        photographerId: photographerId,
        name: galleryName,
        coverImage: covers[Math.floor(Math.random() * covers.length)],
        visibility: "public",
        photos: []
    };

    state.galleries.push(newGal);
    saveState();
    showToast(`Galeria "${galleryName}" criada com sucesso!`);
    
    // Recarrega eventos
    window.location.hash = "#photographer-events";
}

// Sub-View: UPLOAD DE ARQUIVOS COM SIMULADOR DE PROGRESSO
function renderPhotographerUpload(container, photographer, galleryId) {
    const gallery = state.galleries.find(g => g.id === galleryId);
    if (!gallery) {
        container.innerHTML = `<h2>Galeria não encontrada.</h2>`;
        return;
    }

    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <a href="#photographer-events" style="color: var(--text-secondary); display: inline-flex; align-items: center; gap: 6px; font-weight: 500; margin-bottom: 12px;">
                    <i data-lucide="chevron-left" style="width: 16px; height: 16px;"></i> Voltar para Eventos
                </a>
                <h1>Envio de Fotos - Galeria: ${gallery.name}</h1>
                <p>Selecione arquivos de imagens e simule o upload em lote de alta performance.</p>
            </div>
        </div>

        <div class="upload-dropzone" id="dropzone">
            <div class="upload-icon"><i data-lucide="upload-cloud"></i></div>
            <h3>Arraste suas fotos aqui ou clique para selecionar</h3>
            <p style="color: var(--text-secondary); margin-top: 8px;">Formatos suportados: JPG, PNG. Tamanho máximo recomendado por foto: 25MB.</p>
            <input type="file" id="file-input" multiple accept="image/*" style="display: none;">
        </div>

        <div class="upload-progress-container" id="progress-container" style="display: none;">
            <div class="progress-header">
                <span id="progress-status">Enviando arquivos...</span>
                <span id="progress-percentage">0%</span>
            </div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" id="progress-fill"></div>
            </div>
        </div>

        <div class="table-container">
            <h3 style="padding: 24px; border-bottom: 1px solid var(--border-color);">Arquivos na Galeria (${gallery.photos.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Prévia</th>
                        <th>Nome / Título</th>
                        <th>Licença Comercial</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody id="uploaded-photos-tbody">
                    ${gallery.photos.map(p => `
                        <tr>
                            <td><img src="${p.url}" alt="" style="width: 60px; height: 45px; border-radius: var(--radius-sm); object-fit: cover;"></td>
                            <td><strong>${p.title}</strong></td>
                            <td>R$ ${p.price.toFixed(2).replace('.', ',')}</td>
                            <td>
                                <button class="btn btn-danger" style="padding: 6px 12px; font-size: 0.8rem;" onclick="removePhotoFromGallery('${gallery.id}', '${p.id}')">Excluir</button>
                            </td>
                        </tr>
                    `).join('')}
                    ${gallery.photos.length === 0 ? '<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 40px;">Esta galeria ainda não possui fotos.</td></tr>' : ''}
                </tbody>
            </table>
        </div>
    `;

    // Dropzone logic
    const dropzone = document.getElementById("dropzone");
    const fileInput = document.getElementById("file-input");
    const progressContainer = document.getElementById("progress-container");
    const progressFill = document.getElementById("progress-fill");
    const progressPercentage = document.getElementById("progress-percentage");
    const progressStatus = document.getElementById("progress-status");

    dropzone.addEventListener("click", () => fileInput.click());
    
    fileInput.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
            simulateUpload(e.target.files, gallery);
        }
    });

    const simulateUpload = (files, gal) => {
        progressContainer.style.display = "block";
        let progress = 0;
        const totalFiles = files.length;
        progressStatus.textContent = `Enviando ${totalFiles} foto(s)...`;
        
        // Simulação com setInterval
        const interval = setInterval(() => {
            progress += 5;
            progressFill.style.width = `${progress}%`;
            progressPercentage.textContent = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                
                // Salva fotos reais (simuladas com Unsplash e nomes originais)
                const mockImages = [
                    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
                    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
                    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800",
                    "https://images.unsplash.com/photo-1519225495810-7512c696505a?w=800",
                    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800",
                    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
                    "https://images.unsplash.com/photo-1520854221256-17451cc35953?w=800"
                ];

                for (let i = 0; i < totalFiles; i++) {
                    const originalName = files[i].name;
                    const randomImg = mockImages[Math.floor(Math.random() * mockImages.length)];
                    
                    const newPhoto = {
                        id: "p-" + Date.now() + "-" + i,
                        url: randomImg,
                        price: 15.00, // Preço padrão para fotos recém subidas
                        title: originalName.substring(0, originalName.lastIndexOf('.')) || originalName
                    };
                    
                    gal.photos.push(newPhoto);
                }
                
                saveState();
                progressContainer.style.display = "none";
                showToast(`${totalFiles} foto(s) enviadas com sucesso!`);
                
                // Recarrega visualização
                renderPhotographerUpload(container, photographer, gal.id);
                initIcons();
            }
        }, 100);
    };
}

function removePhotoFromGallery(galleryId, photoId) {
    if (!confirm("Tem certeza que deseja excluir esta foto da galeria?")) return;
    
    const gallery = state.galleries.find(g => g.id === galleryId);
    if (gallery) {
        gallery.photos = gallery.photos.filter(p => p.id !== photoId);
        saveState();
        showToast("Foto excluída com sucesso!");
        
        // Recarrega view de upload
        const container = document.getElementById("portal-content-area");
        const photographer = state.photographers.find(p => p.id === state.session.activePhotographerId);
        renderPhotographerUpload(container, photographer, galleryId);
    }
}

// Sub-View: Relatórios e Saques Financeiros
function renderPhotographerFinance(container, photographer) {
    const pPurchases = state.purchases.filter(p => p.photographerId === photographer.id);
    const totalEarnings = pPurchases.reduce((sum, p) => sum + p.photographerEarnings, 0);
    const totalCommission = pPurchases.reduce((sum, p) => sum + p.commission, 0);
    const balance = photographer.balance || 0;

    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Financeiro</h1>
                <p>Consulte seu faturamento líquido e gerencie suas solicitações de saque.</p>
            </div>
        </div>

        <div class="row g-4 mb-4">
            <div class="col-12 col-md-4">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Saldo Disponível</h4>
                        <div class="metric-value" style="color: var(--success);">R$ ${balance.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="wallet"></i></div>
                </div>
            </div>
            <div class="col-12 col-md-4">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Total Faturado</h4>
                        <div class="metric-value">R$ ${totalEarnings.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="dollar-sign"></i></div>
                </div>
            </div>
            <div class="col-12 col-md-4">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Comissão da Plataforma</h4>
                        <div class="metric-value" style="color: var(--danger);">R$ ${totalCommission.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="shield-alert"></i></div>
                </div>
            </div>
        </div>

        <div class="chart-container" style="max-width: 600px;">
            <h3 style="margin-bottom: 20px;">Solicitar Repasse (Saque)</h3>
            <p style="color: var(--text-secondary); margin-bottom: 24px; font-size: 0.95rem;">Os saques são creditados na conta bancária configurada em até 2 dias úteis.</p>
            
            <form id="form-withdraw" onsubmit="event.preventDefault();">
                <div class="form-group">
                    <label>Valor do Saque (R$)</label>
                    <input type="text" id="withdraw-amount" value="R$ ${balance.toFixed(2).replace('.', ',')}" readonly style="background-color: var(--bg-panel); font-size: 1.2rem; font-weight: 700;">
                </div>
                <button type="submit" class="btn btn-primary" id="btn-submit-withdraw" ${balance <= 0 ? 'disabled' : ''}>Solicitar Transferência</button>
            </form>
        </div>
    `;

    const btnWithdraw = document.getElementById("btn-submit-withdraw");
    if (btnWithdraw) {
        btnWithdraw.onclick = () => {
            if (balance <= 0) return;
            
            // Simula transação de saque
            photographer.balance = 0;
            saveState();
            
            showToast("Solicitação de repasse enviada com sucesso! Seu saldo foi atualizado.");
            
            // Recarrega financeiro
            renderPhotographerFinance(container, photographer);
        };
    }
}

// Sub-View: Configurações de Perfil do Fotógrafo
function renderPhotographerSettings(container, photographer) {
    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Configurações de Perfil</h1>
                <p>Altere suas informações de portfólio público, avatar e redes sociais.</p>
            </div>
        </div>

        <div class="chart-container">
            <form id="form-settings-profile">
                <div class="form-row">
                    <div class="form-group col-6">
                        <label for="set-name">Nome Completo</label>
                        <input type="text" id="set-name" value="${photographer.name}" required>
                    </div>
                    <div class="form-group col-6">
                        <label for="set-specialty">Especialidade Principal</label>
                        <input type="text" id="set-specialty" value="${photographer.specialty || ''}" placeholder="Ex: Casamentos, Esportes, Retratos">
                    </div>
                </div>

                <div class="form-group">
                    <label for="set-bio">Biografia do Portfólio</label>
                    <textarea id="set-bio" rows="4" required>${photographer.bio}</textarea>
                </div>

                <div class="form-row">
                    <div class="form-group col-6">
                        <label for="set-avatar">URL da Foto de Perfil (Avatar)</label>
                        <input type="text" id="set-avatar" value="${photographer.avatar}">
                    </div>
                    <div class="form-group col-6">
                        <label for="set-banner">URL do Banner de Capa</label>
                        <input type="text" id="set-banner" value="${photographer.banner}">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group col-6">
                        <label for="set-instagram">Instagram</label>
                        <input type="text" id="set-instagram" value="${photographer.social.instagram || ''}">
                    </div>
                    <div class="form-group col-6">
                        <label for="set-website">Website pessoal</label>
                        <input type="text" id="set-website" value="${photographer.social.website || ''}">
                    </div>
                </div>

                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
                    <button type="submit" class="btn btn-primary">Salvar Alterações</button>
                </div>
            </form>
        </div>
    `;

    const form = document.getElementById("form-settings-profile");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        photographer.name = document.getElementById("set-name").value;
        photographer.specialty = document.getElementById("set-specialty").value;
        photographer.bio = document.getElementById("set-bio").value;
        photographer.avatar = document.getElementById("set-avatar").value;
        photographer.banner = document.getElementById("set-banner").value;
        photographer.social.instagram = document.getElementById("set-instagram").value;
        photographer.social.website = document.getElementById("set-website").value;
        
        saveState();
        showToast("Configurações atualizadas com sucesso!");
        
        // Atualiza layout para refletir novo avatar/nome
        renderPhotographerPortalLayout(document.getElementById("app-root"), "#photographer-settings");
    });
}

/* ==========================================================================
   PORTAL ADMINISTRATIVO (GERENCIAL GLOBAL)
   ========================================================================== */
function renderAdminPortalLayout(container, hash) {
    container.innerHTML = `
        <div class="portal-layout">
            <aside class="portal-sidebar">
                <div class="portal-menu-wrapper">
                    <div style="padding: 10px 16px; margin-bottom: 24px; border-bottom: 1px solid var(--border-color)">
                        <h4 style="font-size: 1.1rem; font-family: var(--font-heading);">LensCraft Admin</h4>
                        <span style="font-size: 0.75rem; color: var(--accent); font-weight: 600;">Super Administrador</span>
                    </div>
                    <nav class="portal-menu">
                        <a href="#admin-dashboard" class="portal-menu-link" id="a-menu-dash"><i data-lucide="line-chart"></i> Visão Geral</a>
                        <a href="#admin-moderation" class="portal-menu-link" id="a-menu-mod"><i data-lucide="users"></i> Moderação</a>
                        <a href="#admin-settings" class="portal-menu-link" id="a-menu-settings"><i data-lucide="sliders"></i> Configurações</a>
                    </nav>
                </div>
                <div style="padding: 10px 16px;">
                    <a href="#home" class="portal-menu-link" style="color: var(--danger);"><i data-lucide="log-out"></i> Sair do Admin</a>
                </div>
            </aside>
            <main class="portal-content" id="admin-content-area">
                <!-- Conteúdo do sub-roteamento admin -->
            </main>
        </div>
    `;

    document.querySelectorAll(".portal-menu-link").forEach(link => link.classList.remove("active"));
    const contentArea = document.getElementById("admin-content-area");

    if (hash === "#admin-dashboard") {
        document.getElementById("a-menu-dash").classList.add("active");
        renderAdminDashboard(contentArea);
    } else if (hash === "#admin-moderation") {
        document.getElementById("a-menu-mod").classList.add("active");
        renderAdminModeration(contentArea);
    } else if (hash === "#admin-settings") {
        document.getElementById("a-menu-settings").classList.add("active");
        renderAdminSettings(contentArea);
    } else {
        renderAdminDashboard(contentArea);
    }

    initIcons();
}

function renderAdminDashboard(container) {
    const totalPhotographers = state.photographers.length;
    const activePhotographers = state.photographers.filter(p => p.status === "approved").length;
    
    // Faturamento do sistema
    const totalTransactions = state.purchases.length;
    const totalVolume = state.purchases.reduce((sum, p) => sum + p.total, 0);
    const platformCommissionEarnings = state.purchases.reduce((sum, p) => sum + p.commission, 0);
    
    // Faturamento de assinaturas
    const activeSubscribers = state.photographers.filter(p => p.planStatus === "active");
    const monthlySubscriptionRevenue = activeSubscribers.reduce((sum, p) => {
        const pDetails = state.systemConfig.plans[p.plan];
        return sum + (pDetails ? pDetails.price : 0);
    }, 0);

    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Painel Administrativo</h1>
                <p>Indicadores operacionais e consolidados da plataforma SaaS.</p>
            </div>
        </div>

        <div class="row g-4 mb-4">
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Volume de Vendas</h4>
                        <div class="metric-value">R$ ${totalVolume.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="trending-up"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Comissão Acumulada</h4>
                        <div class="metric-value" style="color: var(--success);">R$ ${platformCommissionEarnings.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="percent"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Faturamento de Assinaturas</h4>
                        <div class="metric-value">R$ ${monthlySubscriptionRevenue.toFixed(2).replace('.', ',')} /mês</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="credit-card"></i></div>
                </div>
            </div>
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="metric-card h-100">
                    <div class="metric-info">
                        <h4>Fotógrafos Ativos</h4>
                        <div class="metric-value">${activePhotographers} / ${totalPhotographers}</div>
                    </div>
                    <div class="metric-icon-box"><i data-lucide="users"></i></div>
                </div>
            </div>
        </div>

        <div class="table-container">
            <h3 style="padding: 24px; border-bottom: 1px solid var(--border-color);">Histórico Geral de Transações da Plataforma</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID Pedido</th>
                            <th>Fotógrafo Beneficiário</th>
                            <th>Cliente Comprador</th>
                            <th>Data</th>
                            <th>Total Bruto</th>
                            <th>Comissão Plataforma</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.purchases.map(p => {
                            const phot = state.photographers.find(ph => ph.id === p.photographerId);
                            return `
                                <tr>
                                    <td><code>${p.id}</code></td>
                                    <td><strong>${phot ? phot.name : 'Desconhecido'}</strong></td>
                                    <td>
                                        ${p.customerName}<br>
                                        <span style="font-size: 0.8rem; color: var(--text-muted);">${p.customerEmail}</span>
                                    </td>
                                    <td>${new Date(p.date).toLocaleDateString('pt-BR')}</td>
                                    <td>R$ ${p.total.toFixed(2).replace('.', ',')}</td>
                                    <td style="color: var(--success); font-weight: 600;">R$ ${p.commission.toFixed(2).replace('.', ',')}</td>
                                </tr>
                            `;
                        }).join('')}
                        ${state.purchases.length === 0 ? '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 40px;">Nenhuma transação financeira registrada até o momento.</td></tr>' : ''}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Sub-View Admin: Aprovação e Bloqueio de Fotógrafos
function renderAdminModeration(container) {
    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Moderação de Contas</h1>
                <p>Gerencie o status de ativação, bloqueios e permissões dos fotógrafos cadastrados.</p>
            </div>
        </div>

        <div class="table-container">
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Fotógrafo</th>
                            <th>Email / Cadastro</th>
                            <th>Plano Contratado</th>
                            <th>Status da Conta</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody id="moderation-tbody">
                        ${state.photographers.map(p => {
                            let statusBadge = `<span class="status-badge success"><span class="pulse-indicator" style="background-color: var(--success); box-shadow: none;"></span>Ativo</span>`;
                            if (p.status === "pending") {
                                statusBadge = `<span class="status-badge warning"><span class="pulse-indicator" style="background-color: var(--warning); box-shadow: none;"></span>Aprovação Pendente</span>`;
                            } else if (p.status === "blocked") {
                                statusBadge = `<span class="status-badge danger"><span class="pulse-indicator" style="background-color: var(--danger); box-shadow: none;"></span>Bloqueado</span>`;
                            }

                            return `
                                <tr>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <img src="${p.avatar}" alt="" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover;">
                                            <strong>${p.name}</strong>
                                        </div>
                                    </td>
                                    <td>
                                        ${p.email}<br>
                                        <span style="font-size: 0.8rem; color: var(--text-muted);">Desde: ${new Date(p.joinedDate).toLocaleDateString('pt-BR')}</span>
                                    </td>
                                    <td>${p.plan}</td>
                                    <td>${statusBadge}</td>
                                    <td>
                                        <div style="display: flex; gap: 8px;">
                                            ${p.status === 'pending' ? `<button class="btn btn-success" style="padding: 6px 12px; font-size: 0.8rem;" onclick="changePhotographerStatus('${p.id}', 'approved')">Aprovar</button>` : ''}
                                            ${p.status !== 'blocked' ? `<button class="btn btn-danger" style="padding: 6px 12px; font-size: 0.8rem;" onclick="changePhotographerStatus('${p.id}', 'blocked')">Bloquear</button>` : `<button class="btn btn-success" style="padding: 6px 12px; font-size: 0.8rem;" onclick="changePhotographerStatus('${p.id}', 'approved')">Desbloquear</button>`}
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function changePhotographerStatus(photoId, newStatus) {
    const photographer = state.photographers.find(p => p.id === photoId);
    if (photographer) {
        photographer.status = newStatus;
        saveState();
        showToast(`Conta de ${photographer.name} foi atualizada para ${newStatus === 'approved' ? 'ativa' : 'bloqueada'}.`);
        
        // Recarrega moderação
        renderAdminModeration(document.getElementById("admin-content-area"));
        initIcons();
    }
}

// Sub-View Admin: Configuração Geral de Taxas
function renderAdminSettings(container) {
    container.innerHTML = `
        <div class="portal-page-header">
            <div class="portal-page-title">
                <h1>Configurações do Sistema</h1>
                <p>Gerencie taxas de comissão e parametrizações gerais do marketplace.</p>
            </div>
        </div>

        <div class="chart-container" style="max-width: 500px;">
            <h3 style="margin-bottom: 20px;">Taxas do Marketplace</h3>
            <form id="form-admin-config">
                <div class="form-group">
                    <label for="admin-commission-rate">Comissão sobre Venda de Fotos (%)</label>
                    <input type="number" id="admin-commission-rate" value="${state.systemConfig.commissionRate}" min="0" max="100" required>
                </div>
                <button type="submit" class="btn btn-primary">Salvar Configurações</button>
            </form>
        </div>
    `;

    const form = document.getElementById("form-admin-config");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const rate = parseInt(document.getElementById("admin-commission-rate").value);
        state.systemConfig.commissionRate = rate;
        saveState();
        showToast("Taxa de comissão salva com sucesso!");
    });
}
