/*
  MEMORY GATE CONFIG
  -------------------------------------------------
  Change MEMORY_PASSWORD below to update the gate password.
  This is frontend-only protection for a cute birthday surprise.
*/

const MEMORY_PASSWORD = 'walter31'; // [Change password here]
const MEMORY_UNLOCK_KEY = 'missWalterMemoryUnlocked';

function setupMemoryGate() {
  const form = document.getElementById('memoryGateForm');
  const input = document.getElementById('memoryPassword');
  const error = document.getElementById('memoryError');
  if (!form || !input || !error) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (input.value.trim() === MEMORY_PASSWORD) {
      localStorage.setItem(MEMORY_UNLOCK_KEY, 'true');
      window.MissWalterUI?.showToast('Access granted. Opening the archive...');
      setTimeout(() => {
        window.location.href = 'memories-secret.html';
      }, 450);
    } else {
      error.textContent = 'Access denied. Trusted-friend credentials not recognized.';
      window.MissWalterUI?.showToast('Wrong password. Try your best-friend brain.');
    }
  });
}

function guardMemorySecret() {
  const onSecretPage = document.body.dataset.page === 'memories-secret';
  if (!onSecretPage) return;

  const unlocked = localStorage.getItem(MEMORY_UNLOCK_KEY) === 'true';
  if (!unlocked) {
    window.location.href = 'memories.html';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupMemoryGate();
  guardMemorySecret();
});
