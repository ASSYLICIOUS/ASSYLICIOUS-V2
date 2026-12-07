(() => {
  const C = window.ASSYLICIOUS_CONFIG || {};
  const products = [
    { id: 'nature', name: 'Nature' },
    { id: 'nutella', name: 'Chocolat Nutella' },
    { id: 'duo', name: 'Chocolat Nutella & El Mordjene' }
  ];
  const cart = { nature: 0, nutella: 0, duo: 0 };
  const $ = (selector, root = document) => root.querySelector(selector);
  const toast = $('.toast');
  let toastTimer;
  const notify = message => {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
  };
  const total = () => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  function refresh() {
    products.forEach(product => {
      const card = $(`[data-card="${product.id}"]`);
      const quantity = cart[product.id];
      $(`[data-q="${product.id}"]`, card).textContent = quantity;
      $(`[data-id="${product.id}"][data-d="-1"]`, card).disabled = quantity === 0;
      card.classList.toggle('in-cart', quantity > 0);
    });
    const n = total();
    const summary = n ? `${n} pièce${n > 1 ? 's' : ''} sélectionnée${n > 1 ? 's' : ''}` : 'Choisis un parfum et la quantité souhaitée dans le menu.';
    $('#cart-summary').textContent = summary;
    $('#mobile-cart-count').textContent = n ? summary : 'Choisis tes douceurs';
  }
  function sendSelection() {
    if (!total()) { notify('Choisis au moins un parfum avant de commander.'); return; }
    if (!C.whatsappNumber) { notify('Le numéro WhatsApp doit être ajouté dans config.js.'); return; }
    const selected = products.filter(product => cart[product.id] > 0)
      .map(product => `• ${cart[product.id]} × ${product.name}`);
    const message = [
      'Bonjour Assy, je souhaite commander chez ASSYLICIOUS.',
      '', ...selected, '',
      'Merci de me confirmer le prix et les frais de livraison à Dakar.'
    ].join('\n');
    const phone = String(C.whatsappNumber).replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
  document.addEventListener('click', event => {
    const control = event.target.closest('[data-id][data-d]');
    if (control) {
      const id = control.dataset.id;
      cart[id] = Math.max(0, Math.min(99, cart[id] + Number(control.dataset.d)));
      refresh();
    }
  });
  $('#send-order').addEventListener('click', sendSelection);
  $('#mobile-send-order').addEventListener('click', sendSelection);
  const customMessage = 'Bonjour Assy, je souhaite faire une commande personnalisée chez ASSYLICIOUS. Pouvez-vous m’indiquer les possibilités ?';
  $('#send-custom').href = `https://wa.me/${String(C.whatsappNumber || '').replace(/\D/g, '')}?text=${encodeURIComponent(customMessage)}`;
  const dialog = $('.image-dialog');
  const enlarged = dialog.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    enlarged.src = button.dataset.zoom;
    enlarged.alt = button.dataset.alt || 'Photo ASSYLICIOUS';
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });
  $('#year').textContent = new Date().getFullYear();
  refresh();
})();
