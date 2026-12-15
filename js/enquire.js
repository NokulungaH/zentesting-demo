// Enquiry form: accessible validation and background sending to Formspree.
// Without JavaScript the form still posts normally (Formspree shows its own thank-you page).
(() => {
  const form = document.getElementById('enquiry-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const FALLBACK = 'Sorry, the form isn’t working right now. Please email dudahlongwa@live.com or call 079 620 9605.';

  const messages = {
    valueMissing: 'Please fill this in.',
    typeMismatch: 'Please check this is a valid email address.',
    patternMismatch: 'Please enter a valid phone number.',
    tooShort: 'This looks too short.',
  };

  // The element that holds a field's error: the input's .field wrapper, or the radio group's fieldset.
  const holderFor = (el) => el.closest('fieldset.field') || el.closest('.field');

  const clearError = (holder) => {
    holder.classList.remove('has-error');
    const err = holder.querySelector('.error');
    if (err) err.remove();
    holder.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
  };

  const showError = (el, text) => {
    const holder = holderFor(el);
    clearError(holder);
    holder.classList.add('has-error');
    const err = document.createElement('p');
    err.className = 'error';
    err.id = `${el.name}-error`;
    err.textContent = text;
    holder.appendChild(err);
    holder.querySelectorAll(`[name="${el.name}"]`).forEach((i) => {
      i.setAttribute('aria-invalid', 'true');
      const ids = new Set((i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
      ids.add(err.id);
      i.setAttribute('aria-describedby', [...ids].join(' '));
    });
  };

  const errorText = (el) => {
    if (el.name === 'consent') return 'Please tick the box to agree before sending.';
    if (el.type === 'radio') return 'Please choose one option.';
    const v = el.validity;
    const key = Object.keys(messages).find((k) => v[k]);
    return messages[key] || 'Please check this field.';
  };

  const validate = () => {
    let firstBad = null;
    const seen = new Set();
    form.querySelectorAll('input, textarea').forEach((el) => {
      if (el.name === '_gotcha' || seen.has(el.name)) return;
      seen.add(el.name);
      if (el.checkValidity()) {
        clearError(holderFor(el));
      } else {
        showError(el, errorText(el));
        if (!firstBad) firstBad = el;
      }
    });
    return firstBad;
  };

  // Clear a field's error as soon as it is fixed.
  form.addEventListener('input', (e) => {
    const el = e.target;
    if (el.checkValidity && el.checkValidity()) clearError(holderFor(el));
  });
  form.addEventListener('change', (e) => {
    const el = e.target;
    if (el.checkValidity && el.checkValidity()) clearError(holderFor(el));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    const firstBad = validate();
    if (firstBad) {
      status.classList.add('is-error');
      status.textContent = 'Please fix the highlighted fields.';
      firstBad.focus();
      return;
    }

    // Form not connected to Formspree yet: point people to email and phone instead.
    if (form.action.includes('YOUR_FORM_ID')) {
      status.classList.add('is-error');
      status.textContent = FALLBACK;
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.classList.add('is-success');
      status.textContent = 'Thanks, we’ve got your details. We’ll reply within 1 working day.';
    } catch {
      status.classList.add('is-error');
      status.textContent = FALLBACK;
    } finally {
      button.disabled = false;
      button.textContent = 'Send my details';
    }
  });
})();
