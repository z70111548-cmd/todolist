function addTask() {
  const inp = document.getElementById('inp');
  const text = inp.value.trim();
  if (!text) return;

  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.onclick = () => li.classList.toggle('done');

  const span = document.createElement('span');
  span.textContent = text;

  const del = document.createElement('button');
  del.className = 'del';
  del.textContent = '×';
  del.onclick = () => li.remove();

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(del);

  document.getElementById('list').appendChild(li);
  inp.value = '';
  inp.focus();
}

document.getElementById('inp').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});