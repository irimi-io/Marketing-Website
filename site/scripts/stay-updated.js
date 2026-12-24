// "Stay updated" opens into the email field when clicked, and closes again if it is left empty.
const signup = document.querySelector('.signup');
const open = signup.querySelector('.signup-open');
const form = signup.querySelector('.signup-form');
const email = form.elements.email;

function setOpen(isOpen) {
  signup.classList.toggle('is-open', isOpen);
  open.inert = isOpen;
  form.inert = !isOpen;
}

setOpen(false);
// The width can only glide between two lengths, so the link's own width is measured.
new ResizeObserver(() => {
  if (open.offsetWidth) signup.style.setProperty('--link-width', `${open.offsetWidth}px`);
}).observe(open);

open.addEventListener('click', () => {
  setOpen(true);
  email.focus();
});
form.addEventListener('focusout', (event) => {
  if (!form.contains(event.relatedTarget) && !email.value) setOpen(false);
});
form.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  email.value = '';
  setOpen(false);
  open.focus();
});
