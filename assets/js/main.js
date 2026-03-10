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
    from: 'Asmita',
    label: 'Supreme Chef’s Official Review',
    preview: 'Star disciple promoted to head chef- supreme chef still supervising.',
    full: `Happy 31st, Madam!

Looking back at the last two years of our Master’s, I’m so glad to have you as a close friend I can rely upon and am so proud of the woman you’ve become (mostly because I’m the one who taught you how to cook!). Watching my 'Star Disciple' go from nearly kitchen clueless to confidently cooking Yakhni Pulao and baking BB Cheesecake has been my greatest achievement. You have been officially promoted from sous chef to head chef (I am still the supreme chef).
Thank you for being my go to person, the cleaning specialist whenever we are traveling, and my sleeping partner, because who else is trained at handling snoring, Madam Aiswarya? You are also, among other things, the queen of last minute submissions and getting a 1+ even when you are stressing the day before that you aren't prepared. Also also, as your personal stylist, I take full credit for how good you look in them and enjoy watching you pull off the outfits I so very meticulously choose for you!

I value our friendship very much and hope this year brings even more eventful memories for us both. Stay iconic and keep slaying!`
  },
  {
    from: 'Anna',
    label: 'Performance Review: Outstanding Human',
    preview: 'Relentless work, elite curiosity, massive future upside.',
    full: `Happy birthday Walter!🎂 It’s been aprox three years of knowing you, and I’m still constantly impressed by how hard you work and how you handle everything. Thanks for teaching me how to stay curious about everything btw. I know you as a curious person. You deserve awesome things in life in my opinion and you’ll be in great places I can see that already. Love you alooottt.

P.S. Just a reminder that the best projects we ever work on in life are ourselves. The ROI on that is always 100%.❤️🤗`
  },
  {
    from: 'Nachiii',
    label: 'Weekly Advice Subscriber',
    preview: 'Appointment pending; laughter archive already legendary.',
    full: `Dear Walter,
I know you wouldn't agree to this - you give one of the most sensible advices. I probably should block an appointment for you every week to come and meet you. But you should also know that you mean a lot to me and knowing you for these last two years has been a bliss. The thing that strikes my mind whenever I think of you is your whole hearted laughs, it just makes me instantly joyful ( Going up the elevator in Munich thinking there was Washroom and laughing about it lives rent free in my head ) Thank you for being a safe space and listening to me rant on stuff when I needed, drinking and laughing at dumb stuff, sitting with me and helping me with Matlab, giving me a hug whenever I needed it the most.
Love you and I am always there for you
Let's do more dumb stuff together, visit more places and get drunk often ❤️`
  },
  {
    from: 'Tenzin',
    label: 'Victory Forecast',
    preview: '2026 prediction model- WW3 confirmed',
    full: `Happy birthday! Thank you for being the most understanding person. Talking to you is always such a delight. I wish you so much success and happiness in both your personal and professional life. Looks like 2026 is officially WW3: Walter Wins in her 30s. W for Walter, W for Wins, and 3 for this amazing decade you’re stepping into. Here’s to your best chapter yet.`
  },
  {
    from: 'Pooja',
    label: 'Home Base Report',
    preview: 'Proof that the best roommates become the best friends.',
    full: `Dear Walter,

Happy Birthday! 🎉

Thank you for being the reason I actually use my gym subscription, my running partner when we’re sprinting to catch the bus at the last minute, and somehow even turning me into a bit of a carnivore. Thank you for being the remote controller to my massage-chair moments, my rescue partner in random situations, and my favorite companion for our after-gym explorations to the stores.

And of course, thank you for the long kitchen talks standing in your room’s doorway. Living with you means constant adventures, motivation, and a lot of laughs. Thank you for being such a supportive, wonderful roommate and an amazing friend.

Wishing you an incredible year ahead, be happy, be strong, make your dreams come true, have lots of success in everything you’re building!!!
Happy Birthday! 🎂`
  },
  {
    from: 'Katoch',
    label: 'Extended Roommate Dispatch',
    preview: 'Walter knows it all — wisdom hotline and wine talk headquarters.',
    full: `Dear Walter, I know I often say "Walter knows its all", and when I need help Ik she always does know the way to help me out. You're always there for us listening to us, but babe today all I want to say is, even if sometimes you don't know the right way, I think it's cool. Ik you, and Ik you would find a way out of stuff. You are annoyingly perfect, sometime it hurts I can't find ways to tease you cause you are too perfect for me to mock you. But just at the same time you are in your ways imperfect and that makes you so human and alive, that it feels home. I love you so much! and will always do and I am just grateful I have you in my life❤️ To much more random visits, wine talks, random plans and clean tables. Yours Extended Roomate`
  },
  {
    from: 'Noor',
    label: 'Advice Department Regular',
    preview: 'Noor: From life advice to thesis talks — Walter always has the answer.',
    full: `Happyyy Birthday Dearr Misss Walter!

It’s always been such a pleasure spending time with you. It always feels super comforting talking to you about anything.
Discussing about personal problems on the italyy tripp, talking to you about different hiwi opportunities i was trying out, thesis too, life in general….i think almost everything there is to discuss about, i knew miss walter gives solid advice! 😊

What i absolutely loveeeee about you though is how you’re looking after everyone. Observant and caring. Making sure everyone’s having a good time, no one’s alone or upset or lost in thought.
First time in Berlin, when you were constantly making sure I was feeling fine.
That felt so special…and from then on, this is something i’d notice at any/every gathering.

It makes you a super special and kind human being 😘

Alsooooooo missss coming over to your place uninvited with katoch n pooja 😭🤓✨`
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

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildCertificateSvg() {
  const issueDate = new Date().toLocaleDateString();
  const safeName = escapeXml(SITE_CONFIG.FRIEND_NAME);
  const safeAge = escapeXml(SITE_CONFIG.AGE);

  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1100" viewBox="0 0 1600 1100">\n  <defs>\n    <linearGradient id="bg" x1="0" x2="1">\n      <stop offset="0" stop-color="#fff8ef"/>\n      <stop offset="1" stop-color="#fff2dc"/>\n    </linearGradient>\n  </defs>\n  <rect x="0" y="0" width="1600" height="1100" fill="url(#bg)"/>\n  <rect x="70" y="70" width="1460" height="960" rx="12" fill="none" stroke="#b68f4e" stroke-width="9"/>\n  <rect x="98" y="98" width="1404" height="904" rx="12" fill="none" stroke="#8f6d39" stroke-width="3" stroke-dasharray="9 7"/>\n  <text x="800" y="190" text-anchor="middle" font-size="40" font-family="Georgia, serif" fill="#6f4c1f">International Council of Best Friends</text>\n  <text x="800" y="280" text-anchor="middle" font-size="76" font-family="Georgia, serif" fill="#583b1c">Official Birthday Recognition Certificate</text>\n  <text x="800" y="365" text-anchor="middle" font-size="42" font-family="Nunito, sans-serif" fill="#6b5d63">This certifies with dramatic confidence that</text>\n  <text x="800" y="490" text-anchor="middle" font-size="118" font-family="'Brush Script MT', cursive" fill="#8a2b63">${safeName}</text>\n  <text x="800" y="590" text-anchor="middle" font-size="50" font-family="Nunito, sans-serif" fill="#4f3f52">completed another orbit around the sun at level ${safeAge}</text>\n  <text x="800" y="655" text-anchor="middle" font-size="50" font-family="Nunito, sans-serif" fill="#4f3f52">while remaining forever 21 and fully iconic.</text>\n  <circle cx="800" cy="810" r="112" fill="#f4bd52" stroke="#a87522" stroke-width="10"/>\n  <text x="800" y="795" text-anchor="middle" font-size="34" font-family="Nunito, sans-serif" fill="#6f4617">CERTIFIED</text>\n  <text x="800" y="838" text-anchor="middle" font-size="32" font-family="Nunito, sans-serif" fill="#6f4617">ICONIC</text>\n  <text x="800" y="970" text-anchor="middle" font-size="28" font-family="Nunito, sans-serif" fill="#6f607a">Issued on ${issueDate}</text>\n</svg>`;
}

function setupCertificateDownload() {
  const button = document.getElementById('downloadCertificate');
  const preview = document.getElementById('certificatePreview');
  if (!button && !preview) return;

  const svg = buildCertificateSvg();

  if (preview) {
    preview.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  if (!button) return;
  button.addEventListener('click', () => {
    const blob = new Blob([buildCertificateSvg()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'miss-walter-certificate.svg';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Certificate downloaded. Frame-worthy material.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  setupEditableText();
  setupShopActions();
  renderMessages();
  setupEasterEgg();
  setupCertificateDownload();

  // Expose lightweight helpers for page-specific files.
  window.MissWalterUI = {
    showToast,
    burstConfetti,
    SITE_CONFIG
  };
});
