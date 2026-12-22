/* The Lazy Slice Cafe — shared behaviour */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- highlight current page in nav ---------- */
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('is-active');
  });

  /* ---------- party-size stepper (reservation form) ---------- */
  document.querySelectorAll('.stepper').forEach(stepper => {
    const out = stepper.querySelector('output');
    const min = Number(stepper.dataset.min || 1);
    const max = Number(stepper.dataset.max || 12);
    let value = Number(out.textContent) || min;

    const render = () => { out.textContent = value; };
    stepper.querySelector('[data-action="decrease"]').addEventListener('click', () => {
      value = Math.max(min, value - 1);
      render();
    });
    stepper.querySelector('[data-action="increase"]').addEventListener('click', () => {
      value = Math.min(max, value + 1);
      render();
    });
    render();
  });

  /* ---------- generic front-end validation for ticket forms ---------- */
  document.querySelectorAll('form[data-validate]').forEach(form => {
    const successPanel = form.dataset.success ? document.querySelector(form.dataset.success) : null;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(input => {
        const field = input.closest('.field');
        if (!field) return;
        const isEmpty = !input.value || !input.value.trim();
        const isBadEmail = input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
        const mismatch = input.dataset.match && form.querySelector(input.dataset.match) &&
          input.value !== form.querySelector(input.dataset.match).value;

        const digits = input.value.replace(/\D/g, '');
        const isBadPhone = input.type === 'tel' && (!/^\+?[\d\s()-]+$/.test(input.value) || digits.length < 10 || digits.length > 15);
        const now = new Date();
        const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        const isPastDate = input.type === 'date' && input.value && input.value < today;

        if (isEmpty || isBadEmail || mismatch || isBadPhone || isPastDate) {
          field.classList.add('has-error');
          valid = false;
        } else {
          field.classList.remove('has-error');
        }
      });

      if (!valid) return;

      form.reset();
      document.querySelectorAll('.stepper output').forEach(out => { out.textContent = out.closest('.stepper').dataset.min || 1; });

      if (successPanel) {
        form.hidden = true;
        successPanel.classList.add('is-visible');
        successPanel.setAttribute('tabindex', '-1');
        successPanel.focus();
      }
    });
  });
});
