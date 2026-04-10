const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

function activateTab(tabName) {
  tabButtons.forEach((button) => {
    const selected = button.dataset.tab === tabName;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', selected ? 'true' : 'false');
  });

  tabContents.forEach((content) => {
    content.classList.toggle('active', content.id === `tab-${tabName}`);
  });

  animateBars();
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activateTab(button.dataset.tab);
  });
});

function animateBars() {
  const activeTab = document.querySelector('.tab-content.active');
  if (!activeTab) return;

  activeTab.querySelectorAll('.bar-fill').forEach((bar) => {
    const width = bar.style.getPropertyValue('--w') || '0%';
    bar.style.width = width;
  });
}

const counters = document.querySelectorAll('.count-up');

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const steps = 36;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = Number.isInteger(target) ? `${target}` : target.toFixed(1);
        clearInterval(timer);
      } else {
        counter.textContent = Number.isInteger(target)
          ? `${Math.floor(current)}`
          : current.toFixed(1);
      }
    }, 28);
  });
}

const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

if (loginForm && loginMessage) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const otp = document.getElementById('otp').value.trim();

    const otpValid = /^[0-9]{6}$/.test(otp);
    const emailValid = email.includes('@') && email.includes('.');

    if (!emailValid || password.length < 8 || !otpValid) {
      loginMessage.textContent = 'Login blocked: please provide valid email, password, and 6-digit MFA code.';
      loginMessage.className = 'error';
      return;
    }

    loginMessage.textContent = 'Verification successful. Redirecting to Enterprise Launchpad...';
    loginMessage.className = 'ok';

    // Set pseudo-auth and redirect
    sessionStorage.setItem('finbridgeAdmin', 'true');
    setTimeout(() => {
      window.location.href = 'admin.html';
    }, 1200);
  });
}

window.addEventListener('load', () => {
  animateCounters();
  activateTab('revenue');
});
