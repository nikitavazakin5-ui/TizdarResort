const navItems = document.querySelectorAll('.nav-item');
const menu = document.querySelector('.main-nav');
const toggle = document.querySelector('.mobile-toggle');

navItems.forEach(item => {
  const button = item.querySelector('.nav-trigger');
  button.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
    navItems.forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
        other.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false');
      }
    });
  });
});

toggle.addEventListener('click', () => {
  const opened = menu.classList.toggle('mobile-open');
  toggle.setAttribute('aria-expanded', String(opened));
});

document.querySelectorAll('.dropdown a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('mobile-open');
    navItems.forEach(item => item.classList.remove('open'));
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav-item')) {
    navItems.forEach(item => {
      item.classList.remove('open');
      item.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false');
    });
  }
});

const arrival = document.querySelector('#arrival');
const departure = document.querySelector('#departure');
const today = new Date();
const localDate = date => {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
};
arrival.min = localDate(today);
arrival.value = localDate(today);
const nextDay = new Date(today);
nextDay.setDate(today.getDate() + 1);
departure.min = localDate(nextDay);
departure.value = localDate(nextDay);

arrival.addEventListener('change', () => {
  const afterArrival = new Date(`${arrival.value}T12:00:00`);
  afterArrival.setDate(afterArrival.getDate() + 1);
  departure.min = localDate(afterArrival);
  if (departure.value <= arrival.value) departure.value = localDate(afterArrival);
});

document.querySelector('#booking-submit').addEventListener('click', () => {
  const note = document.querySelector('#booking-note');
  if (!arrival.value || !departure.value || departure.value <= arrival.value) {
    note.textContent = 'Пожалуйста, выберите корректные даты поездки.';
    return;
  }
  note.textContent = 'Это демонстрация макета. После согласования подключим переход к официальному бронированию Tizdar.';
});
