const targetTime = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (12 * 60 * 60 * 1000) + (45 * 60 * 1000) + (5 * 1000);

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const headerEl = document.querySelector('.header');
const pad = (num) => String(num).padStart(2, '0');

function updateCountdown() {
    const distance = targetTime - new Date().getTime();

    if (distance < 0) {
        clearInterval(timer);
        daysEl.textContent = hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = '00';
        headerEl.textContent = 'Offer has expired!';
        return;
    }

    const S = 1000;
    const M = S * 60;
    const H = M * 60;
    const D = H * 24;

    daysEl.textContent = pad(Math.floor(distance / D));
    hoursEl.textContent = pad(Math.floor((distance % D) / H));
    minutesEl.textContent = pad(Math.floor((distance % H) / M));
    secondsEl.textContent = pad(Math.floor((distance % M) / S));
}
updateCountdown();
const timer = setInterval(updateCountdown, 1000);