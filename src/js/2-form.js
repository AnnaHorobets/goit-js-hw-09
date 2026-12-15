const formData = {
  email: '',
  message: '',
};
const formKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
form.addEventListener('input', event => {
  formData[event.target.name] = event.target.value;
  localStorage.setItem(formKey, JSON.stringify(formData));
});

const savedData = localStorage.getItem(formKey);
if (savedData) {
  const perseData = JSON.parse(savedData);

  formData.email = perseData.email || '';
  formData.message = perseData.message || '';

  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const email = formData.email.trim();
  const message = formData.message.trim();
  if (!email || !message) {
    return alert('Fill please all fields');
  }
  console.log(formData);
  localStorage.removeItem(formKey);
  formData.email = '';
  formData.message = '';
  form.reset();
});
