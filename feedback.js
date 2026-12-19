const form = document.querySelector('#feedback');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  result.textContent = [
    'Поля прошли проверку. Предпросмотр сообщения:',
    data.get('name') + ' (' + data.get('email') + ')',
    data.get('message')
  ].join('\n');
});

form.addEventListener('input', () => {
  result.textContent = '';
});
