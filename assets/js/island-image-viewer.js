(() => {
  const images = [...document.querySelectorAll('.article-content img:not(.nozoom), .island-article-intro img.single_hero_round')]
    .filter(image => !image.closest('a, .db-card, .island-carousel, [data-twe-carousel-init]'));
  if (!images.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'island-image-viewer';
  dialog.setAttribute('aria-label', '圖片預覽');
  dialog.innerHTML = '<img class="nozoom" alt=""><button type="button" class="island-image-close" aria-label="關閉圖片預覽"><span aria-hidden="true"></span></button>';
  document.body.append(dialog);
  const preview = dialog.querySelector('img');
  const close = dialog.querySelector('button');
  let opener;
  let previousOverflow;
  const open = image => {
    opener = image;
    preview.src = image.dataset.zoomSrc || image.currentSrc || image.src;
    preview.alt = image.alt;
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    close.focus();
  };
  images.forEach(image => {
    image.classList.add('island-image-trigger');
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', `放大圖片${image.alt ? `：${image.alt}` : ''}`);
    image.addEventListener('click', () => open(image));
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(image);
      }
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow;
    preview.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
})();
