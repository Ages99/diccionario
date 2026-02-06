(() => {
  const existing = document.getElementById('studocu-helper-card');
  if (existing) return;

  const card = document.createElement('aside');
  card.id = 'studocu-helper-card';

  function findVisibleDownloadLinks() {
    const anchors = Array.from(document.querySelectorAll('a[href]'));
    const candidates = anchors.filter((a) => {
      const href = a.href.toLowerCase();
      const text = (a.textContent || '').toLowerCase();
      return (
        href.includes('.pdf') ||
        href.includes('download') ||
        text.includes('descargar') ||
        text.includes('download')
      );
    });

    return candidates.map((a) => ({ text: a.textContent?.trim() || 'Sin título', href: a.href }));
  }

  function updateStatus(msg) {
    const status = card.querySelector('#sh-status');
    if (status) status.textContent = msg;
  }

  card.innerHTML = `
    <h3>Studocu Helper</h3>
    <p>Herramientas de estudio (sin bypass).</p>
    <div class="sh-actions">
      <button data-target="#documents">Documentos</button>
      <button data-target="main">Contenido</button>
      <button id="sh-copy-links">Copiar descargas visibles</button>
      <button id="sh-hide">Ocultar</button>
    </div>
    <small id="sh-status">Solo funciona con enlaces disponibles legalmente para tu cuenta.</small>
  `;

  document.body.appendChild(card);

  card.querySelectorAll('button[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selector = btn.getAttribute('data-target');
      const target = selector ? document.querySelector(selector) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        updateStatus('No encontré esa sección en esta página.');
      }
    });
  });

  const copyBtn = card.querySelector('#sh-copy-links');
  copyBtn?.addEventListener('click', async () => {
    const links = findVisibleDownloadLinks();
    if (!links.length) {
      updateStatus('No hay enlaces de descarga visibles en esta vista.');
      return;
    }

    const text = links.map((l) => `- ${l.text}: ${l.href}`).join('\n');

    try {
      await navigator.clipboard.writeText(text);
      updateStatus(`Copiado: ${links.length} enlace(s) visibles.`);
    } catch {
      updateStatus('No se pudo copiar al portapapeles en este navegador.');
    }
  });

  const hideBtn = card.querySelector('#sh-hide');
  hideBtn?.addEventListener('click', () => {
    card.remove();
  });
})();
