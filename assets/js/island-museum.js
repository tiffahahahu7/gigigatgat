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
  document.querySelectorAll('.museum-gallery').forEach(section => {
    const filters = section.querySelector('.museum-year-filters');
    if (!filters) return;
    const buttons = [...filters.querySelectorAll('[data-museum-year]')];
    const groups = [...section.querySelectorAll('[data-museum-year-group]')];
    const empty = section.querySelector('.museum-year-empty');
    filters.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      const year = button.dataset.museumYear;
      section.dataset.yearFilter = year;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      groups.forEach(group => {
        group.hidden = year !== 'all' && group.dataset.museumYearGroup !== year;
      });
      empty.hidden = groups.some(group => !group.hidden);
    }));
  });
})();
