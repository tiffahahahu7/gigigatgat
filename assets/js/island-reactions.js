(() => {
  const controls = [...document.querySelectorAll('.island-reaction')];
  if (!controls.length) return;
  window.customElements.whenDefined('open-heart').then(() => {
    controls.forEach(control => control.getCount().catch(() => {}));
  });
  window.addEventListener('open-heart', event => {
    const control = event.target;
    if (control.matches('.island-reaction')) control.getCount().catch(() => {});
  });
})();
