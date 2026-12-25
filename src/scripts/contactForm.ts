export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('.contact-form');
  const note = form?.querySelector('.form-note');
  if (!form || !note) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const { endpoint, dm = '' } = form.dataset;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        note.textContent = 'Message sent. Thank you!';
      } else {
        const text = [...data].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
        await navigator.clipboard.writeText(text);
        note.innerHTML = '';
        const link = Object.assign(document.createElement('a'), { href: dm, target: '_blank', rel: 'noopener', textContent: 'Open Instagram and paste it' });
        link.style.color = 'var(--accent)';
        note.append('Your message is copied. ', link, '.');
        window.open(dm, '_blank', 'noopener');
      }
    } catch {
      note.textContent = 'Could not send. Please message me on Instagram @hasbob_1.';
    }
  });
}
