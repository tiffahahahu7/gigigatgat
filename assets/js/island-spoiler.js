(() => {
  document.querySelectorAll('[data-spoiler]').forEach(button => {
    if (button.dataset.spoilerReady) return;
    button.dataset.spoilerReady = 'true';
    const text = button.querySelector('.island-spoiler-text');
    const update = revealed => {
      button.setAttribute('aria-expanded', String(revealed));
      button.setAttribute('aria-label', revealed ? '點擊隱藏文字' : '點擊顯示隱藏文字');
      button.title = revealed ? '點擊隱藏' : '點擊顯示';
      text.setAttribute('aria-hidden', String(!revealed));
    };
    update(false);
    button.addEventListener('click', () => {
      update(button.getAttribute('aria-expanded') !== 'true');
    });
    button.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  });
})();
