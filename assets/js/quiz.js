/*
  QUIZ CONFIG
  -------------------------------------------------
  Edit QUIZ_QUESTIONS to change questions/options/answers.
  Correct answer is controlled by the `answer` index.
*/

const QUIZ_UNLOCK_KEY = 'missWalterPrizeUnlocked';

const QUIZ_QUESTIONS = [
  {
    q: '1) Which fruit does Walter offer when you visit her place?',
    options: ['a) Coconut', 'b) Mehnat ka phal', 'c) Aasan bhasha mein Orange', 'd) Mandarin'],
    answer: 3
  },
  {
    q: '2) Rowdy Walter’s response when you tease her?',
    options: ['a) aye', 'b) ayee', 'c) aayyeee', 'd) AAAAYYYYEEEE'],
    answer: 3
  },
  {
    q: '3) How do you inform Walter that you are visiting her?',
    options: [
      'a) Text her and wait 45 years',
      "b) Call her and remind yourself you're all lonely in life",
      'c) Send a pigeon',
      'd) Just go uninvited and be a welcomed trouble'
    ],
    answer: 3
  },
  {
    q: "4) What's the most effective way to count your calories?",
    options: ['a) Fitness calendar', 'b) Apple watch', 'c) Chatgpt', 'd) Just tell Walter and get those instant reminders'],
    answer: 3
  },
  {
    q: '5) Things that can be used as a toothpaste according to Walter?',
    options: ['a) Toothpaste', 'b) Alcohol', 'c) Protein Powder', 'd) Ointment'],
    answer: 3
  },
  {
    q: '6) Walter knows the best. Yet,',
    options: [
      'a) On bad days, we are all a call away',
      "b) She's always allowed to rant and be bitchy and whiny just like the rest of us",
      "c) She doesn't avoid too much wine in Parades",
      'd) All of the above'
    ],
    answer: 3
  }
];

function renderQuiz() {
  const mount = document.getElementById('quizMount');
  const progressFill = document.getElementById('quizProgressFill');
  const status = document.getElementById('quizStatus');
  const result = document.getElementById('quizResult');
  const submit = document.getElementById('quizSubmit');
  if (!mount || !progressFill || !status || !result || !submit) return;

  const selected = new Array(QUIZ_QUESTIONS.length).fill(null);

  function updateProgress() {
    const answered = selected.filter((v) => v !== null).length;
    const percent = (answered / QUIZ_QUESTIONS.length) * 100;
    progressFill.style.width = `${percent}%`;
    status.textContent = `${answered}/${QUIZ_QUESTIONS.length} answered`;
  }

  mount.innerHTML = QUIZ_QUESTIONS.map(
    (item, qIndex) => `
      <article class="card fade-up">
        <h3>Q${qIndex + 1}. ${item.q}</h3>
        ${item.options
          .map(
            (opt, optIndex) =>
              `<button type="button" class="option" data-question="${qIndex}" data-option="${optIndex}">${opt}</button>`
          )
          .join('')}
      </article>
    `
  ).join('');

  mount.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.classList.contains('option')) return;

    const q = Number(target.dataset.question);
    const opt = Number(target.dataset.option);
    selected[q] = opt;

    mount.querySelectorAll(`.option[data-question="${q}"]`).forEach((btn) => btn.classList.remove('selected'));
    target.classList.add('selected');
    updateProgress();
  });

  submit.addEventListener('click', () => {
    if (selected.some((v) => v === null)) {
      result.innerHTML = '<p class="badge">Please answer all questions before final verification.</p>';
      window.MissWalterUI?.showToast('Incomplete quiz detected. The council is watching.');
      return;
    }

    let score = 0;
    QUIZ_QUESTIONS.forEach((q, idx) => {
      if (q.answer === selected[idx]) score += 1;
    });

    if (score === QUIZ_QUESTIONS.length) {
      localStorage.setItem(QUIZ_UNLOCK_KEY, 'true');
      window.MissWalterUI?.burstConfetti(45);
      result.innerHTML = `
        <div class="card">
          <h3>Happy Birthday! Quiz passed with absolute excellence.</h3>
          <p>You unlocked your surprise. Proceed to the hidden prize page.</p>
          <a href="prize.html" class="btn">Unlock Your Prize</a>
        </div>
      `;
    } else {
      const retryLines = [
        'Almost. The council of best friends requests one more try.',
        'You are close, but Miss Walter expects excellence.',
        'Access denied. Study the legend and try again.'
      ];
      result.innerHTML = `<div class="card"><h3>Score: ${score}/${QUIZ_QUESTIONS.length}</h3><p>${retryLines[Math.floor(Math.random() * retryLines.length)]}</p></div>`;
      window.MissWalterUI?.showToast('Verification failed. Reattempt with iconic confidence.');
    }
  });

  updateProgress();
}

function guardPrizeAccess() {
  if (document.body.dataset.page !== 'prize') return;

  const unlocked = localStorage.getItem(QUIZ_UNLOCK_KEY) === 'true';
  const locked = document.getElementById('prizeLockedState');
  const unlockedBlock = document.getElementById('prizeUnlockedState');

  if (!locked || !unlockedBlock) return;

  if (unlocked) {
    locked.hidden = true;
    unlockedBlock.hidden = false;
    window.MissWalterUI?.burstConfetti(60);
  } else {
    locked.hidden = false;
    unlockedBlock.hidden = true;
  }
}

function setupPrizeGiftActions() {
  if (document.body.dataset.page !== 'prize') return;
  const gift3Btn = document.getElementById('gift3Btn');
  if (!gift3Btn) return;

  function showCenteredGiftPop(message) {
    let popup = document.getElementById('giftPop');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'giftPop';
      popup.className = 'gift-pop';
      popup.innerHTML = `
        <div class="gift-pop-card">
          <img id="giftPopImage" class="gift-pop-image" src="" alt="Suitcase full of love photo" />
          <div id="giftPopText"></div>
          <button type="button" class="gift-pop-close" id="giftPopClose">Close</button>
        </div>
      `;
      document.body.appendChild(popup);

      const closeBtn = document.getElementById('giftPopClose');
      closeBtn?.addEventListener('click', () => popup.classList.remove('show'));
      popup.addEventListener('click', (event) => {
        if (event.target === popup) popup.classList.remove('show');
      });
    }

    const textEl = document.getElementById('giftPopText');
    const imageEl = document.getElementById('giftPopImage');
    if (textEl) textEl.textContent = message;
    if (imageEl) imageEl.src = 'assets/images/Suitcase_Full_of_Love.JPG';
    popup.classList.add('show');
  }

  gift3Btn.addEventListener('click', () => {
    showCenteredGiftPop('A Suitcase full of Love <3');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderQuiz();
  guardPrizeAccess();
  setupPrizeGiftActions();
});
