const formState = {
  email: '',
  message: '',
};
const formKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
form.addEventListener('input', event => {
  formState[event.target.name] = event.target.value.trim();
  localStorage.setItem(formKey, JSON.stringify(formState));
});

const savedData = localStorage.getItem(formKey);
if (savedData) {
  const perseData = JSON.parse(savedData);

  formState.email = perseData.email || '';
  formState.message = perseData.message || '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
  }
  console.log(formState);
  localStorage.removeItem(formKey);
  formState.email = '';
  formState.message = '';
  form.reset();
});
