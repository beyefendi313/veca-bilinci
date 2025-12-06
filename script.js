/**
 * VECA BİLİNCİ İNTERAKTİF E-KITAP MOTORU
 * Premium Interactive E-Book Experience
 */

// ==========================================
// CONFIGURATION & STATE
// ==========================================

const config = {
    particleCount: 150,
    animationSpeed: 0.3
};

let currentPage = 0;
let particles = [];
let symbolAnimation = null;

// ==========================================
// PAGE DATA
// ==========================================

const pages = [
    {
        type: "cover",
        title: "VECA BİLİNCİ",
        subtitle: "Kodlar, Semboller ve Işık Teknolojileri",
        footer: "Keşfetmeye başlamak için herhangi bir yere tıklayın"
    },
    {
        type: "infographic",
        title: "1. Sembollerin Doğası",
        layout: "center-focus",
        items: [
            {
                text: "Semboller Canlıdır",
                desc: "Sadece çizim değil, bilinç akışının bir parçasıdır.",
                x: 0.5,
                y: 0.25
            },
            {
                text: "Matematiksel Niyet",
                desc: "Yaratılışın niyet modelini taşıyan formüllerdir.",
                x: 0.15,
                y: 0.6
            },
            {
                text: "Işık Teknolojisi",
                desc: "Semboller Tanrı'nın ışık, ses ve renk dilidir.",
                x: 0.85,
                y: 0.6
            },
            {
                text: "Etkileşim",
                desc: "Biz onlarla konuştuğumuzda, onlar da bize yanıt verir.",
                x: 0.5,
                y: 0.85
            }
        ]
    },
    {
        type: "infographic",
        title: "2. Veca Kodlarının İşlevleri",
        layout: "list",
        items: [
            {
                title: "DNA Aktivasyonu",
                text: "Gezegendeki en hızlı ve orijinal Kristos DNA aktivasyon programıdır."
            },
            {
                title: "Radyal Beden Şifası",
                text: "Hova bedenlerini saran enerji kapsüllerindeki (Radyal Beden) kilitleri açar."
            },
            {
                title: "Blokaj Temizliği",
                text: "Miasmaları, karmik kalıpları ve J-Mühürlerini (Jehovian Seals) temizler."
            },
            {
                title: "Zaman Köprüsü",
                text: "15 Boyutlu Zaman Matrisi içinde boyutlar arası köprü kurar."
            }
        ]
    },
    {
        type: "symbol-view",
        title: "3. Yüksek Veca Kodları",
        symbolType: "bi-veca",
        description: "Bİ-VECA (Mu A' va): Yoğunluk 4. İki zaman sürekliliğini bağlar. Sağ Ayak Parmak Ucuna yerleştirilir."
    },
    {
        type: "infographic",
        title: "4. Kod Kategorileri",
        layout: "hierarchy",
        items: [
            { lvl: 1, text: "YUNASAI (Kaynak)", color: "#FFFFFF" },
            { lvl: 2, text: "IMMANUYANA (Kozmik)", color: "#D4AF37" },
            { lvl: 3, text: "IMMANUEL (Evrensel - Yüksek Veca)", color: "#9B59B6" },
            { lvl: 4, text: "IMMANU (Galaktik - Orta Veca)", color: "#3498DB" },
            { lvl: 5, text: "MANU (Gezegensel - Düşük Veca)", color: "#2ECC71" }
        ]
    },
    {
        type: "infographic",
        title: "5. Uygulama Yöntemleri",
        layout: "cards",
        items: [
            {
                head: "Optik İndüksiyon",
                body: "Koda bak, gözleri şaşı yap (çift görüş), epifiz bezine gönder. Bu yöntem görsel algı yoluyla doğrudan bilinçaltına ulaşır."
            },
            {
                head: "Doğrudan İndüksiyon",
                body: "Sembolü cilde değdir, D12 gümüş ışığını içinden geçir. Fiziksel temas enerji akışını hızlandırır."
            },
            {
                head: "Sesle Aktivasyon",
                body: "Her kodun 'Psonn' (Ses İmzası) tonunu söyle. Ses titreşimleri hücresel düzeyde rezonans yaratır."
            }
        ]
    }
];

// ==========================================
// PARTICLE SYSTEM
// ==========================================

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.vx = (Math.random() - 0.5) * config.animationSpeed;
        this.vy = (Math.random() - 0.5) * config.animationSpeed;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.hue = Math.random() * 60 + 160; // Blue-cyan range
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > this.canvas.width ||
            this.y < 0 || this.y > this.canvas.height) {
            this.reset();
        }
    }

    draw(ctx) {
        ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ==========================================
// BACKGROUND ANIMATION
// ==========================================

function initBackground() {
    const canvas = document.getElementById('backgroundCanvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Reinitialize particles on resize
        particles = [];
        for (let i = 0; i < config.particleCount; i++) {
            particles.push(new Particle(canvas));
        }
    }

    window.addEventListener('resize', resize);
    resize();

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
        });

        // Draw connections between nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(100, 200, 255, ${0.1 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

// ==========================================
// PAGE RENDERING
// ==========================================

function renderPage() {
    const container = document.getElementById('pageContent');
    const page = pages[currentPage];

    // Clear previous content with fade
    container.style.opacity = '0';

    setTimeout(() => {
        container.innerHTML = '';

        if (page.type === 'cover') {
            renderCoverPage(container, page);
        } else if (page.type === 'infographic') {
            renderInfographicPage(container, page);
        } else if (page.type === 'symbol-view') {
            renderSymbolPage(container, page);
        }

        container.style.opacity = '1';
        updateNavigation();
    }, 300);
}

function renderCoverPage(container, page) {
    container.className = 'page-content cover-page';
    container.innerHTML = `
        <h1 class="cover-title">${page.title}</h1>
        <p class="cover-subtitle">${page.subtitle}</p>
        <p class="cover-footer">${page.footer}</p>
    `;

    // Cover is clickable
    container.addEventListener('click', () => {
        if (currentPage === 0) {
            currentPage = 1;
            renderPage();
        }
    });
}

function renderInfographicPage(container, page) {
    container.className = 'page-content infographic-page';

    let html = `<h2 class="page-title">${page.title}</h2>`;

    if (page.layout === 'center-focus') {
        html += renderCenterFocus(page.items);
    } else if (page.layout === 'list') {
        html += renderList(page.items);
    } else if (page.layout === 'hierarchy') {
        html += renderHierarchy(page.items);
    } else if (page.layout === 'cards') {
        html += renderCards(page.items);
    }

    container.innerHTML = html;
}

function renderCenterFocus(items) {
    let html = '<div class="layout-center-focus">';
    html += '<div class="center-hub">⚛</div>';

    items.forEach(item => {
        const left = (item.x * 100) + '%';
        const top = (item.y * 100) + '%';
        html += `
            <div class="info-node" style="left: ${left}; top: ${top}; transform: translate(-50%, -50%);">
                <div class="info-node-title">${item.text}</div>
                <div class="info-node-desc">${item.desc}</div>
            </div>
        `;
    });

    html += '</div>';
    return html;
}

function renderList(items) {
    let html = '<div class="layout-list">';

    items.forEach((item, index) => {
        html += `
            <div class="list-item">
                <div class="list-number">${index + 1}</div>
                <div class="list-content">
                    <div class="list-title">${item.title}</div>
                    <div class="list-text">${item.text}</div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    return html;
}

function renderHierarchy(items) {
    let html = '<div class="layout-hierarchy">';

    items.forEach(item => {
        const width = 40 + (item.lvl * 10);
        html += `
            <div class="hierarchy-item" style="
                width: ${width}%; 
                margin: 0 auto;
                border: 2px solid ${item.color};
                background: ${item.color};
            ">
                <span>${item.text}</span>
            </div>
        `;
    });

    html += '</div>';
    return html;
}

function renderCards(items) {
    let html = '<div class="layout-cards">';

    items.forEach(item => {
        html += `
            <div class="card">
                <div class="card-header">${item.head}</div>
                <div class="card-body">${item.body}</div>
            </div>
        `;
    });

    html += '</div>';
    return html;
}

function renderSymbolPage(container, page) {
    container.className = 'page-content symbol-page';
    container.innerHTML = `
        <h2 class="page-title">${page.title}</h2>
        <div class="symbol-canvas-container">
            <canvas id="symbolCanvas" width="400" height="400"></canvas>
        </div>
        <p class="symbol-description">${page.description}</p>
    `;

    // Draw the symbol
    if (page.symbolType === 'bi-veca') {
        drawBiVeca();
    }
}

// ==========================================
// SYMBOL DRAWING
// ==========================================

function drawBiVeca() {
    const canvas = document.getElementById('symbolCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let rotation = 0;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);

        // Top circle (Gold)
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#FFD700';
        ctx.beginPath();
        ctx.arc(0, -radius / 2, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Bottom circle (Purple)
        ctx.strokeStyle = '#A020F0';
        ctx.shadowColor = '#A020F0';
        ctx.beginPath();
        ctx.arc(0, radius / 2, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Center vesica (Green)
        ctx.strokeStyle = '#00FF88';
        ctx.shadowColor = '#00FF88';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 0.6, radius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Center symbol
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Λ', 0, 0);

        ctx.restore();

        rotation += 0.005;
        symbolAnimation = requestAnimationFrame(animate);
    }

    animate();
}

// ==========================================
// NAVIGATION
// ==========================================

function updateNavigation() {
    const nav = document.getElementById('navigation');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentPageNum = document.getElementById('currentPageNum');
    const totalPagesNum = document.getElementById('totalPages');

    // Show/hide navigation
    if (currentPage === 0) {
        nav.style.opacity = '0';
        nav.style.pointerEvents = 'none';
    } else {
        nav.style.opacity = '1';
        nav.style.pointerEvents = 'auto';
    }

    // Update page numbers
    currentPageNum.textContent = currentPage;
    totalPagesNum.textContent = pages.length - 1;

    // Update button states
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= pages.length - 1;
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPage();
    }
}

function goToNextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        renderPage();
    }
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function initEventListeners() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.addEventListener('click', goToPrevPage);
    nextBtn.addEventListener('click', goToNextPage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goToPrevPage();
        if (e.key === 'ArrowRight') goToNextPage();
    });
}

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
    initBackground();
    initEventListeners();
    renderPage();
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
