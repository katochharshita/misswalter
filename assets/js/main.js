/*
  MISS WALTER - MAIN JS
  -------------------------------------------------
  QUICK CUSTOMIZATION:
  1) Change AGE / FRIEND_NAME in SITE_CONFIG.
  2) Edit SHOP_TOASTS for fake cart button responses.
  3) Edit MESSAGES_DATA for personalized messages.
  4) Edit footer line in renderFooter().
*/

const SITE_CONFIG = {
  FRIEND_NAME: 'Miss Walter', // [Friend Name]
  AGE: 31 // [AGE]
};

const SHOP_TOASTS = [
  'Added to cart. Emotional dependency may apply.',
  'Service booked. Results not guaranteed.',
  'Best-friend premium support activated.',
  'Warning: chaos may become organized.'
];

const MESSAGES_DATA = [
  {
    from: 'Aisha',
    label: 'From bestie',
    preview: 'Breaking update: your sparkle levels are illegal...',
    full: 'Happy birthday, queen. You are my favorite human emergency hotline and life coach. Thank you for being warm, honest, and hilarious every single day. [Replace with personal message]'
  },
  {
    from: 'Rohan',
    label: 'Contains drama',
    preview: 'I still owe you for saving my schedule and my soul...',
    full: 'Certified report: you fixed my plans 49 times this year and still smiled. You deserve cake, applause, and one uninterrupted nap. [Replace with personal message]'
  },
  {
    from: 'Nina',
    label: 'Highly emotional',
    preview: 'The council confirms you are 10/10 iconic...',
    full: 'You are the best blend of soft heart + savage humor. Life is brighter with your laugh around. Wishing you huge joy this year. [Replace with personal message]'
  },
  {
    from: 'Leo',
    label: 'Certified sweet message',
    preview: 'Your advice mode has a 99.9% success rate...',
    full: 'Happy birthday to our professional best friend. Thank you for every pep talk, every roast, every rescue mission. [Replace with personal message]'
  },
  {
    from: 'Maya',
    label: 'Urgent birthday alert',
    preview: 'Alert: Miss Walter turns another year iconic today...',
    full: 'You are proof that kindness and chaos can coexist beautifully. Proud of you always, and lucky to call you family. [Replace with personal message]'
  },
  {
    from: 'Zane',
    label: 'From bestie',
    preview: 'Thank you for being the reel partner and real partner...',
    full: 'From dance reels to deep talks, every memory with you is gold. May this year return all the love you give everyone else. [Replace with personal message]'
  }
];

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const currentPage = document.body.dataset.page || 'home';
  const navItems = [
    { key: 'home', href: 'index.html', label: 'Home' },
    { key: 'shop', href: 'shop.html', label: 'Shop' },
    { key: 'memories', href: 'memories.html', label: 'Memories' },
    { key: 'messages', href: 'messages.html', label: 'Messages' },
    { key: 'quiz', href: 'quiz.html', label: 'Quiz' },
    { key: 'about', href: 'about.html', label: 'About' }
  ];

  header.className = 'site-header';
  header.innerHTML = `
    <div class="container nav-wrap" id="navWrap">
      <a href="index.html" class="brand">MISS WALTER</a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">Menu</button>
      <nav class="nav-links" aria-label="Main Navigation">
        ${navItems
          .map(
            (item) => `<a class="nav-link ${item.key === currentPage ? 'active' : ''}" href="${item.href}">${item.label}</a>`
          )
          .join('')}
      </nav>
    </div>
  `;

  const navToggle = document.getElementById('navToggle');
  const navWrap = document.getElementById('navWrap');
  if (navToggle && navWrap) {
    navToggle.addEventListener('click', () => {
      navWrap.classList.toggle('open');
    });
  }
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container footer-copy">
      <span>MISS WALTER fan bureau · International Council of Best Friends</span>
      <span>Built with love, jokes, and zero backend dependencies.</span>
    </div>
  `;
}

function setupEditableText() {
  document.querySelectorAll('[data-age]').forEach((el) => {
    el.textContent = SITE_CONFIG.AGE;
  });
  document.querySelectorAll('[data-friend-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.FRIEND_NAME;
  });
}

function showToast(message) {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  wrap.appendChild(toast);

  setTimeout(() => toast.remove(), 2400);
}

function burstConfetti(count = 28) {
  const colors = ['#ff7cac', '#f8bf4f', '#7d3a72', '#8ec5ff', '#7ad39f'];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${1000 + Math.random() * 900}ms`;
    piece.style.transform = `translateY(0) rotate(${Math.random() * 300}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2200);
  }
}

function setupShopActions() {
  const addButtons = document.querySelectorAll('[data-add-service]');
  const countEl = document.getElementById('cartCount');
  const listEl = document.getElementById('cartList');
  if (!addButtons.length) return;

  let count = 0;

  addButtons.forEach((button) => {
    button.addEventListener('click', () => {
      count += 1;
      const service = button.dataset.addService;
      if (countEl) countEl.textContent = String(count);
      if (listEl) {
        const li = document.createElement('li');
        li.textContent = `${service} (emotionally billed)`;
        listEl.prepend(li);
      }
      showToast(SHOP_TOASTS[Math.floor(Math.random() * SHOP_TOASTS.length)]);
      if (count % 2 === 0) burstConfetti(16);
    });
  });
}

function renderMessages() {
  const mount = document.getElementById('messagesList');
  if (!mount) return;

  mount.innerHTML = MESSAGES_DATA.map(
    (msg) => `
      <details class="message-item fade-up">
        <summary>
          <span class="badge">${msg.label}</span>
          <div>${msg.from}: ${msg.preview}</div>
        </summary>
        <div class="message-body">${msg.full}</div>
      </details>
    `
  ).join('');
}

function setupEasterEgg() {
  const egg = document.getElementById('secretSparkle');
  if (!egg) return;
  egg.addEventListener('click', () => {
    burstConfetti(30);
    showToast('Secret sparkle mode enabled for 3 seconds. Slay responsibly.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  setupEditableText();
  setupShopActions();
  renderMessages();
  setupEasterEgg();

  // Expose lightweight helpers for page-specific files.
  window.MissWalterUI = {
    showToast,
    burstConfetti,
    SITE_CONFIG
  };
});
