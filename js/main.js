/* ТехноСервіс — site interactions */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const onScroll = () => { if (header) header.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  const forms = document.querySelectorAll('form[data-mailto]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const to = form.getAttribute('data-mailto');
      const v = (n) => (form.elements[n] && form.elements[n].value || '').trim();
      const subject = encodeURIComponent('Заявка на ремонт з сайту ТехноСервіс' + (v('name') ? ' — ' + v('name') : ''));
      const body = encodeURIComponent(
        'Імʼя: ' + v('name') + '\n' +
        'Телефон: ' + v('phone') + '\n' +
        'Тип техніки / послуга: ' + v('device') + '\n\n' +
        'Опис проблеми:\n' + v('message')
      );
      window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
    });
  });

  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
