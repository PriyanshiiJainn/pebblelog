// Email links: many Windows PCs have no mail app set up, so clicking a mailto: link does nothing.
// Copy the address too, and say so, so the visitor always ends up with it.
(() => {
  let toast, timer;
  const show = msg => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('on'), 4000);
  };
  const copy = async email => {
    try { await navigator.clipboard.writeText(email); show(`Email address copied: ${email}`); return true; }
    catch { show(`Email us at ${email}`); return false; }
  };
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => a.addEventListener('click', () => {
    copy(a.getAttribute('href').slice(7).split('?')[0]);
  }));
  document.querySelectorAll('[data-copy-email]').forEach(b => b.addEventListener('click', async () => {
    if (await copy(b.dataset.copyEmail)) { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1600); }
  }));
})();
