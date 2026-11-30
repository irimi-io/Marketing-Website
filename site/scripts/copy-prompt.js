const copiedMilliseconds = 2000;

function connectCopyButton(prompt, status) {
  const button = prompt.querySelector('.prompt-copy');
  const label = prompt.querySelector('.prompt-copy-label');
  const text = prompt.querySelector('.prompt-text').textContent;
  let resetTimer;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Copied';
      status.textContent = 'Copied the prompt.';
    } catch (error) {
      console.error('irimi copy failed:', error);
      label.textContent = 'Select it to copy';
      status.textContent = 'Copying didn’t work. Select the prompt to copy it.';
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = 'Copy';
      status.textContent = '';
    }, copiedMilliseconds);
  });
}

connectCopyButton(document.querySelector('.prompt'), document.querySelector('.prompt-status'));
