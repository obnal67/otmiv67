document.querySelectorAll('.faq__question').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq__answer');
    const icon = btn.querySelector('.faq__icon');
    const isOpen = item.classList.toggle('faq__item--open');

    answer.hidden = !isOpen;
    icon.textContent = isOpen ? '×' : '+';
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});
