// The to-do list lives in the `tasks` array (tasks.js). The page is always
// redrawn from that array: change the array, then call renderTasks().

const taskList = document.querySelector('#task-list');
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task');
const categoryInput = document.querySelector('#category');
const priorityInput = document.querySelector('#priority');

// Which Bootstrap badge color each priority gets
const PRIORITY_BADGES = {
  high: 'bg-danger',
  medium: 'bg-warning text-dark',
  low: 'bg-secondary',
};


/***************
 * DRAWING     *
 ***************/

// A small button holding a Font Awesome icon. The icon itself is hidden
// from screen readers; the button's label says what it does.
function createIconButton(iconClass, label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'icon-button';
  button.setAttribute('aria-label', label);
  button.title = label;
  const icon = document.createElement('i');
  icon.className = iconClass;
  icon.setAttribute('aria-hidden', 'true');
  button.appendChild(icon);
  button.addEventListener('click', onClick);
  return button;
}

// One row: [checkbox] task text [priority] category ...... [edit] [delete]
function createTaskRow(task, index) {
  const row = document.createElement('div');
  row.className = 'task-row';

  const left = document.createElement('div');
  left.className = 'class-row';

  const checkBox = document.createElement('input');
  checkBox.type = 'checkbox';
  checkBox.id = `complete${index}`;
  checkBox.checked = task.complete;
  checkBox.setAttribute('aria-label', `Done: ${task.text}`);
  checkBox.addEventListener('change', function () {
    setComplete(index, checkBox.checked);
  });

  const text = document.createElement('p');
  text.innerText = task.text;
  if (task.complete) {
    text.className = 'complete';
  }

  // Priority and category were collected but never shown; now they are
  const priority = document.createElement('span');
  priority.className = `badge ${PRIORITY_BADGES[task.priority] || 'bg-secondary'}`;
  priority.innerText = task.priority;

  left.appendChild(checkBox);
  left.appendChild(text);
  left.appendChild(priority);
  if (task.category) {
    const category = document.createElement('span');
    category.className = 'category';
    category.innerText = task.category;
    left.appendChild(category);
  }

  const right = document.createElement('div');
  right.className = 'class-row';
  right.appendChild(createIconButton('fas fa-edit', `Edit: ${task.text}`, function () {
    startEditing(text, index);
  }));
  right.appendChild(createIconButton('fas fa-trash-alt', `Delete: ${task.text}`, function () {
    deleteTask(index);
  }));

  row.appendChild(left);
  row.appendChild(right);
  return row;
}

// Redraw the whole list from the tasks array, then update the percentage
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach(function (task, index) {
    task.id = index;
    taskList.appendChild(createTaskRow(task, index));
  });
  calculatePercentage();
}


/***************
 * CHANGES     *
 ***************/

// The form's submit event fires for the Add button and for Enter in
// either box. preventDefault stops the browser from reloading the page.
function addTask(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === '') {
    taskInput.focus();
    return; // nothing to add
  }
  tasks.push({
    priority: priorityInput.value,
    category: categoryInput.value.trim(),
    text: text,
    complete: false,
  });
  taskInput.value = '';
  categoryInput.value = '';
  renderTasks();
  taskInput.focus();
}

// Checking a task off also shows a random bit of encouragement
function setComplete(index, complete) {
  tasks[index].complete = complete;
  if (complete) {
    positiveElement.innerText = random(positiveMessages);
  }
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Swap the task's text for a text box. Enter (or clicking away) saves,
// Escape cancels, and an empty box keeps the old text.
function startEditing(textElement, index) {
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'edit-input';
  input.maxLength = 26;
  input.value = tasks[index].text;
  input.setAttribute('aria-label', 'Edit task');
  textElement.replaceWith(input);
  input.focus();
  input.select();

  let finished = false;
  function finish(save) {
    if (finished) {
      return;
    }
    finished = true;
    const newText = input.value.trim();
    if (save && newText !== '') {
      tasks[index].text = newText;
    }
    renderTasks();
  }

  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      finish(true);
    } else if (event.key === 'Escape') {
      finish(false);
    }
  });
  input.addEventListener('blur', function () {
    finish(true);
  });
}


/***************
 * START       *
 ***************/

taskForm.addEventListener('submit', addTask);

// Show the starting list (and its percentage) as soon as the page loads
renderTasks();
