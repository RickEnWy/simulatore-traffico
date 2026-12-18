// Rende il simulatore un'app installabile (Chrome, Edge, Safari) che funziona anche offline.
{
  const add = (tag, attrs) => { const el = document.createElement(tag); Object.assign(el, attrs); document.head.appendChild(el); };
  add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
  add('link', { rel: 'icon', href: 'icon.svg', type: 'image/svg+xml' });
  add('link', { rel: 'apple-touch-icon', href: 'icon-192.png' });
  add('meta', { name: 'theme-color', content: '#00703c' });

  const css = document.createElement('style');
  css.textContent = '#install{margin-left:auto;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#ffc400;color:#15181c;font-weight:700;cursor:pointer}#install[hidden]{display:none}';
  document.head.appendChild(css);

  const btn = document.createElement('button');
  btn.id = 'install';
  btn.hidden = true;
  btn.textContent = 'Installa app';
  document.querySelector('.top')?.appendChild(btn);

  let prompt = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; btn.hidden = false; });
  btn.addEventListener('click', async () => {
    if (!prompt) return;
    prompt.prompt();
    await prompt.userChoice;
    prompt = null;
    btn.hidden = true;
  });
  addEventListener('appinstalled', () => { btn.hidden = true; });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
