// ===== Theme Toggle =====
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.getElementById('themeBtn').textContent = next === 'dark' ? '\u2600\uFE0F Light' : '\uD83C\uDF19 Dark';
}
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

// ===== Language Toggle =====
let currentLang = localStorage.getItem('lang') || 'zh';
function toggleLang() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('lang', currentLang);
  document.querySelectorAll('[data-zh]').forEach(el => {
    el.textContent = currentLang === 'zh' ? el.getAttribute('data-zh') : el.getAttribute('data-en');
  });
  document.getElementById('langBtn').textContent = currentLang === 'zh' ? 'EN' : '\u4E2D';
}

// ===== Sidebar Toggle =====
function toggleSidebar() {
  const s = document.getElementById('sidebar');
  s.classList.toggle('collapsed');
  s.classList.toggle('mobile-open');
}

// ===== Sidebar Active Tracking =====
function initNavTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sidebar nav a[href^="#"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector('.sidebar nav a[href="#' + entry.target.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(s => observer.observe(s));
}

// ===== Search =====
function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.addEventListener('input', function () {
    const q = this.value.toLowerCase().trim();
    document.querySelectorAll('section').forEach(sec => {
      if (!q) { sec.style.display = ''; return; }
      const text = sec.textContent.toLowerCase();
      sec.style.display = text.includes(q) ? '' : 'none';
    });
  });
}

// ===== Collapsibles =====
function initCollapsibles() {
  document.querySelectorAll('.collapsible-header').forEach(h => {
    h.addEventListener('click', () => {
      h.parentElement.classList.toggle('open');
    });
  });
}

// ===== Tabs =====
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabBar => {
    const group = tabBar.getAttribute('data-group');
    tabBar.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabBar.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        document.querySelectorAll('.tab-content[data-group="' + group + '"]').forEach(c => {
          c.classList.toggle('active', c.getAttribute('data-tab') === target);
        });
      });
    });
  });
}

// ===== Copy Code =====
function copyCode(btn) {
  const pre = btn.closest('.code-block').querySelector('pre');
  navigator.clipboard.writeText(pre.textContent).then(() => {
    btn.textContent = '\u2713 Copied';
    setTimeout(() => btn.textContent = 'Copy', 1500);
  });
}

// ===== Product Explorer =====
const PRODUCTS = [
  { product: "radxa-zero-2pro", name: "Radxa ZERO 2PRO", soc: "a311d", family: "amlogic", sector: [512], suite: ["trixie"], edition: ["kde"] },
  { product: "radxa-zero", name: "Radxa ZERO", soc: "s905y2", family: "amlogic", sector: [512], suite: ["trixie"], edition: ["kde"] },
  { product: "rock-pi-s", name: "ROCK Pi S", soc: "rk3308", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "rock-s0", name: "ROCK S0", soc: "rk3308", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "rock-pi-e", name: "ROCK Pi E", soc: "rk3328", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "rock-4c-plus", name: "ROCK 4C+", soc: "rk3399t", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-4se", name: "ROCK 4SE", soc: "rk3399t", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-pi-4a", name: "ROCK Pi 4A", soc: "rk3399", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-pi-4b", name: "ROCK Pi 4B", soc: "rk3399", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-pi-4c", name: "ROCK Pi 4C", soc: "rk3399", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-pi-4a-plus", name: "ROCK Pi 4A+", soc: "op1", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-pi-4b-plus", name: "ROCK Pi 4B+", soc: "op1", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "radxa-rk3528", name: "Generic RK3528", soc: "rk3528a", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde","cli"] },
  { product: "radxa-cm3-io", name: "Radxa CM3 IO", soc: "rk3566", family: "rockchip", sector: [512], suite: ["bullseye"], edition: ["xfce"] },
  { product: "radxa-cm3-rpi-cm4-io", name: "Radxa CM3 RPI CM4 IO", soc: "rk3566", family: "rockchip", sector: [512], suite: ["bullseye"], edition: ["xfce"] },
  { product: "radxa-zero3", name: "Radxa ZERO 3", soc: "rk3566", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-3c", name: "ROCK 3C", soc: "rk3566", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "radxa-cm3i-io", name: "Radxa CM3I IO", soc: "rk3568", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "radxa-cm3j-rpi-cm4-io", name: "Radxa CM3J RPI CM4 IO", soc: "rk3568", family: "rockchip", sector: [512], suite: ["bullseye"], edition: ["xfce"] },
  { product: "radxa-e25", name: "Radxa E25", soc: "rk3568", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "rock-3a", name: "ROCK 3A", soc: "rk3568", family: "rockchip", sector: [512], suite: ["bullseye"], edition: ["xfce"] },
  { product: "rock-3b", name: "ROCK 3B", soc: "rk3568", family: "rockchip", sector: [512], suite: ["bullseye"], edition: ["xfce"] },
  { product: "radxa-e52c", name: "Radxa E52C", soc: "rk3582", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "radxa-e54c", name: "Radxa E54C", soc: "rk3582", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["cli"] },
  { product: "radxa-rk3576", name: "Generic RK3576", soc: "rk3576", family: "rockchip", sector: [512,4096], suite: ["bookworm"], edition: ["kde"] },
  { product: "radxa-cm5-io", name: "Radxa CM5 IO", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde","cli"] },
  { product: "radxa-cm5-rpi-cm4-io", name: "Radxa CM5 RPI CM4 IO", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde","cli"] },
  { product: "radxa-nx5-io", name: "Radxa NX5 IO", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-5a", name: "ROCK 5A", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-5b-plus", name: "ROCK 5B+", soc: "rk3588", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-5b", name: "ROCK 5B", soc: "rk3588", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-5c", name: "ROCK 5C", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde","cli"] },
  { product: "rock-5d", name: "ROCK 5D", soc: "rk3588s2", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde","cli"] },
  { product: "rock-5t", name: "ROCK 5T", soc: "rk3588", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "rock-5-itx", name: "ROCK 5 ITX", soc: "rk3588", family: "rockchip", sector: [512], suite: ["bookworm"], edition: ["kde"] },
  { product: "radxa-orion-cix-p1", name: "Generic CIX P1", soc: "cd8180", family: "cix", sector: [512,4096], suite: ["bookworm"], edition: ["gnome"] },
  { product: "radxa-cubie-a5e", name: "Radxa Cubie A5E", soc: "a527", family: "allwinner", sector: [512], suite: ["bullseye"], edition: ["kde","cli"] },
  { product: "radxa-a733", name: "Generic A733", soc: "a733", family: "allwinner", sector: [512,4096], suite: ["bullseye"], edition: ["kde","cli"] },
  { product: "radxa-dragon-q6a", name: "Radxa Dragon Q6A", soc: "qcs6490", family: "qualcomm", sector: [512,4096], suite: ["noble"], edition: ["gnome"] },
  { product: "radxa-airbox-q900", name: "Radxa AIRbox Q900", soc: "qcs9075", family: "qualcomm", sector: [512,4096], suite: ["noble"], edition: ["gnome"] }
];

let activeFilter = 'all';

function renderProducts(filter) {
  activeFilter = filter;
  const grid = document.getElementById('productGrid');
  const count = document.getElementById('productCount');
  if (!grid) return;

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.family === filter);
  count.textContent = filtered.length + (currentLang === 'zh' ? ' 个产品' : ' products');

  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-filter') === filter);
  });

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <h4>${p.name}</h4>
      <div class="meta">
        <span class="tag tag-soc">${p.soc}</span>
        ${p.suite.map(s => `<span class="tag tag-suite">${s}</span>`).join('')}
        ${p.edition.map(e => `<span class="tag tag-edition">${e}</span>`).join('')}
        ${p.sector.length > 1 ? '<span class="tag tag-sector">4K sector</span>' : ''}
      </div>
    </div>
  `).join('');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  // Theme button text
  const t = document.documentElement.getAttribute('data-theme') || 'dark';
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = t === 'dark' ? '\u2600\uFE0F Light' : '\uD83C\uDF19 Dark';

  initNavTracking();
  initSearch();
  initCollapsibles();
  initTabs();
  renderProducts('all');

  // Apply language
  if (currentLang === 'en') {
    document.querySelectorAll('[data-zh]').forEach(el => {
      el.textContent = el.getAttribute('data-en');
    });
  }
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '\u4E2D';

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.addEventListener('click', () => renderProducts(b.getAttribute('data-filter')));
  });

  // Mobile sidebar close on link click
  document.querySelectorAll('.sidebar nav a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        document.getElementById('sidebar').classList.remove('mobile-open');
      }
    });
  });
});
