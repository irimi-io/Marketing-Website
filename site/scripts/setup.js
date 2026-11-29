const copiedMilliseconds = 2000;
const arrowSteps = { ArrowRight: 1, ArrowLeft: -1 };

function moveIndicator(tablist, tab) {
  tablist.style.setProperty('--indicator-left', `${tab.offsetLeft}px`);
  tablist.style.setProperty('--indicator-width', `${tab.offsetWidth}px`);
}

function selectTab(tablist, tabs, chosen) {
  for (const tab of tabs) {
    const isChosen = tab === chosen;
    tab.setAttribute('aria-selected', String(isChosen));
    tab.tabIndex = isChosen ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isChosen;
  }
  moveIndicator(tablist, chosen);
}

function connectTabs(tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const selectedTab = () => tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tablist, tabs, tab));
  }
  tablist.addEventListener('keydown', (event) => {
    if (!(event.key in arrowSteps)) return;
    event.preventDefault();
    const current = tabs.indexOf(selectedTab());
    const next = tabs[(current + arrowSteps[event.key] + tabs.length) % tabs.length];
    selectTab(tablist, tabs, next);
    next.focus();
  });
  new ResizeObserver(() => moveIndicator(tablist, selectedTab())).observe(tablist);
  document.fonts.ready.then(() => {
    moveIndicator(tablist, selectedTab());
    tablist.dataset.ready = 'true';
  });
}

function connectCopyButton(button, status) {
  const text = button.closest('.copy-line').querySelector('.copy-text').textContent;
  const label = button.querySelector('.copy-label');
  let resetTimer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Copied';
      button.dataset.state = 'copied';
      status.textContent = 'Copied to the clipboard.';
    } catch (error) {
      console.error('irimi copy failed:', error);
      label.textContent = 'Select it to copy';
      status.textContent = 'Copying didn’t work. Select the text to copy it.';
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = 'Copy';
      delete button.dataset.state;
      status.textContent = '';
    }, copiedMilliseconds);
  });
}

function playStepsWhenSeen(steps) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    steps.dataset.played = 'true';
    observer.disconnect();
  }, { threshold: 0.6 });
  observer.observe(steps);
}

const status = document.querySelector('.copy-status');
connectTabs(document.querySelector('.setup-tabs'));
document.querySelectorAll('.copy-button').forEach((button) => connectCopyButton(button, status));
playStepsWhenSeen(document.querySelector('.setup-steps'));
