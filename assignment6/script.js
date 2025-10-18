console.log('Student: Aluana Muslimova');
console.log('Group: SE-2435');
alert('Hello, JavaScript World!');

let name = 'Aluana';
let age = 18;
let isStudent = true;
let a = 7;
let b = 3;
let sum = a + b;
let product = a * b;
console.log('Name:', name, 'Age:', age, 'Is student:', isStudent);
console.log('7 + 3 =', sum, '7 * 3 =', product);

const para = document.getElementById('para');
document.getElementById('btnChange').addEventListener('click', () => {
  para.textContent = 'Paragraph changed by JavaScript!';
});

const styleBox = document.getElementById('styleBox');
const styleText = document.getElementById('styleText');
document.getElementById('btnBg').addEventListener('click', () => {
  if (styleBox.style.background.includes('linear-gradient')) {
    styleBox.style.background = 'linear-gradient(90deg,#f7eefc,#efe8ff)';
  } else {
    styleBox.style.background = 'linear-gradient(90deg,#efe8ff,#ffffff)';
  }
});
document.getElementById('btnFont').addEventListener('click', () => {
  let current = window.getComputedStyle(styleText).fontSize;
  styleText.style.fontSize = current === '16px' ? '20px' : '16px';
});

const itemsList = document.getElementById('itemsList');
document.getElementById('addItem').addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'New Item ' + (itemsList.children.length + 1);
  itemsList.appendChild(li);
});
document.getElementById('removeItem').addEventListener('click', () => {
  if (itemsList.lastElementChild) {
    itemsList.removeChild(itemsList.lastElementChild);
  }
});

const hoverBox = document.getElementById('hoverBox');
const originalColor = hoverBox.style.background;
hoverBox.addEventListener('mouseover', () => {
  hoverBox.style.background = 'linear-gradient(90deg,#ffd6ff,#c8a2ff)';
  hoverBox.style.color = '#2b2640';
});
hoverBox.addEventListener('mouseout', () => {
  hoverBox.style.background = originalColor;
  hoverBox.style.color = '';
});

const liveInput = document.getElementById('liveInput');
const liveValue = document.getElementById('liveValue');
liveInput.addEventListener('keyup', () => {
  liveValue.textContent = liveInput.value || '(empty)';
});

const sampleForm = document.getElementById('sampleForm');
const formError = document.getElementById('formError');
sampleForm.addEventListener('submit', e => {
  e.preventDefault();
  const nameV = document.getElementById('fName').value.trim();
  const emailV = document.getElementById('fEmail').value.trim();
  const passV = document.getElementById('fPass').value.trim();
  if (!nameV || !emailV || !passV) {
    formError.textContent = 'Please fill all fields.';
  } else {
    formError.textContent = '';
    alert('Form submitted.');
    sampleForm.reset();
  }
});

const todoList = document.getElementById('todoList');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
let tasks = [];

function renderTasks() {
  todoList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    const left = document.createElement('div');
    left.style.display = 'flex';
    left.style.alignItems = 'center';
    left.style.gap = '8px';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      tasks[index].done = checkbox.checked;
      renderTasks();
    });
    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.done) span.className = 'completed';
    left.appendChild(checkbox);
    left.appendChild(span);
    const btnDel = document.createElement('button');
    btnDel.textContent = 'Delete';
    btnDel.addEventListener('click', () => {
      tasks.splice(index, 1);
      renderTasks();
    });
    li.appendChild(left);
    li.appendChild(btnDel);
    todoList.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text: text, done: false });
  taskInput.value = '';
  renderTasks();
});

taskInput.addEventListener('keyup', e => {
  if (e.key === 'Enter') addTaskBtn.click();
});

renderTasks();
