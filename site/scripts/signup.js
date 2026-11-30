const requestTimeoutMilliseconds = 10000;

const messages = {
  joined: 'Thanks. Look out for an email from us.',
  invalid_email: 'That email doesn’t look right.',
  failed: 'That didn’t go through. Try again.',
};

function readSignup(form) {
  const signup = new URLSearchParams(new FormData(form));
  const reference = new URLSearchParams(window.location.search).get('ref');
  if (reference) signup.set('ref', reference);
  return signup;
}

async function sendSignup(form) {
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: readSignup(form),
      signal: AbortSignal.timeout(requestTimeoutMilliseconds),
    });
    const reply = await response.json();
    if (reply.ok) return 'joined';
    return reply.error === 'invalid_email' ? 'invalid_email' : 'failed';
  } catch (error) {
    console.error('irimi signup failed:', error);
    return 'failed';
  }
}

function connectSignup(signup) {
  const form = signup.querySelector('.signup-form');
  const status = signup.querySelector('.signup-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.getAttribute('aria-busy') === 'true') return;
    form.setAttribute('aria-busy', 'true');
    status.textContent = '';
    const outcome = await sendSignup(form);
    form.removeAttribute('aria-busy');
    status.textContent = messages[outcome];
    if (outcome === 'joined') {
      signup.dataset.state = 'joined';
      status.focus();
    } else {
      form.elements.email.focus();
    }
  });
}

document.querySelectorAll('.signup').forEach(connectSignup);
