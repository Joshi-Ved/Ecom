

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

window.addEventListener('load', () => {
  animateCounters();
});
