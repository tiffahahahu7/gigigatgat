(() => {
  const tabs = [...document.querySelectorAll('.museum-nav .museum-tab')];
  if (!tabs.length) return;
  const updateSelection = () => {
    const selected = tabs.find(tab => tab.hash === window.location.hash) || tabs[0];
    tabs.forEach(tab => {
      if (tab === selected) tab.setAttribute('aria-current', 'location');
      else tab.removeAttribute('aria-current');
    });
  };
  window.addEventListener('hashchange', updateSelection);
  updateSelection();
})();
