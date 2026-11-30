const services = document.querySelector('.services');
const tabs = [...services.querySelectorAll('[role="tab"]')];

function selectTab(selected) {
  for (const tab of tabs) {
    const isSelected = tab === selected;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected;
  }
}

function tabAfterKey(tab, key) {
  const index = tabs.indexOf(tab);
  if (key === 'ArrowRight') return tabs[(index + 1) % tabs.length];
  if (key === 'ArrowLeft') return tabs[(index - 1 + tabs.length) % tabs.length];
  if (key === 'Home') return tabs[0];
  if (key === 'End') return tabs[tabs.length - 1];
  return null;
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const next = tabAfterKey(tab, event.key);
    if (!next) return;
    event.preventDefault();
    selectTab(next);
    next.focus();
  });
}

function playDiagramsOnceSeen() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  services.dataset.motion = '';
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    services.dataset.playing = '';
    observer.disconnect();
  }, { threshold: 0.4 });
  observer.observe(services.querySelector('.service-panels'));
}

playDiagramsOnceSeen();
