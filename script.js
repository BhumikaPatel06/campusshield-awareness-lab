'use strict';
const openDemo = document.getElementById('open-demo');
const loginPanel = document.getElementById('login-panel');
const form = document.getElementById('demo-form');
const account = document.getElementById('account');
const code = document.getElementById('code');
const result = document.getElementById('result');

function setError(field, message) {
  document.getElementById(field.id + '-error').textContent = message;
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
}

openDemo.addEventListener('click', () => {
  loginPanel.hidden = false;
  document.getElementById('login-heading').focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.hidden = true;
  const accountError = !account.value ? 'Please select a demo account.' :
    account.value !== 'demo.student@example.test' ? 'Invalid demo account.' : '';
  const codeError = !code.value ? 'Please select a demo code.' :
    code.value !== 'DEMO1234' ? 'Invalid demo access code.' : '';
  setError(account, accountError);
  setError(code, codeError);
  if (accountError || codeError) {
    (accountError ? account : code).focus();
    return;
  }
  form.reset();
  result.hidden = false;
  document.getElementById('result-heading').focus();
});

form.addEventListener('reset', () => {
  setError(account, '');
  setError(code, '');
  result.hidden = true;
});

[account, code].forEach((field) => {
  field.addEventListener('change', () => {
    setError(field, '');
    result.hidden = true;
  });
});
