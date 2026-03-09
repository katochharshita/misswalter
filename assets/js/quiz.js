/*
  QUIZ CONFIG
  -------------------------------------------------
  Edit QUIZ_QUESTIONS to change questions/options/answers.
  Correct answer is controlled by the `answer` index.
*/

const QUIZ_UNLOCK_KEY = 'missWalterPrizeUnlocked';

const QUIZ_QUESTIONS = [
  {
    q: 'What usually happens when Miss Walter says “I\'m coming in 5 minutes”?',
    options: ['Arrival after a cinematic delay', 'She teleports instantly', 'Time itself pauses'],
    answer: 0
  },
  {
    q: 'What is Miss Walter’s top superpower?',
    options: ['Turning chaos into a color-coded plan', 'Talking to pigeons', 'Predicting stock markets'],
    answer: 0
  },
  {
    q: 'What is the premium Miss Walter feature?',
    options: ['Advice + roast combo pack', 'Silent mode forever', 'Auto-canceling all plans'],
    answer: 0
  },
  {
    q: 'Correct use-case for advice mode?',
    options: ['Any life mess between 2% and 100% panic', 'Choosing random lottery numbers', 'Fixing Wi-Fi router firmware'],
    answer: 0
  },
  {
    q: 'Which service best describes her energy?',
    options: ['Professional best-friend operations', 'Part-time astronaut chef', 'Underground detective magician'],
    answer: 0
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

document.addEventListener('DOMContentLoaded', () => {
  renderQuiz();
  guardPrizeAccess();
});
