// The to-do list lives in the `tasks` array (tasks.js). The page is always
// redrawn from that array: change the array, then call renderTasks().

const taskList = document.querySelector('#task-list');
const taskInput = document.querySelector('#task');
const categoryInput = document.querySelector('#category');
const priorityInput = document.querySelector('#priority');
const addButton = document.querySelector('#submit');


/***************
 * DRAWING     *
 ***************/

// One row: [checkbox] task text ........ [edit] [delete]
function createTaskRow(task, index) {
  const row = document.createElement('div');
  row.className = 'task-row';

  const left = document.createElement('div');
  left.className = 'class-row';
  const checkBox = document.createElement('input');
  checkBox.type = 'checkbox';
  checkBox.className = '';
  checkBox.id = `complete${index}`;
  checkBox.checked = task.complete;
  checkBox.addEventListener('change', function () {
    setComplete(index, checkBox.checked);
  });
  const text = document.createElement('p');
  text.innerText = task.text;
  if (task.complete) {
    text.className = 'complete';
  }
  left.appendChild(checkBox);
  left.appendChild(text);

  const right = document.createElement('div');
  right.className = 'class-row';
  const editIcon = document.createElement('i');
  editIcon.className = 'fas fa-edit';
  editIcon.id = `edit${index}`;
  const deleteIcon = document.createElement('i');
  deleteIcon.className = 'fas fa-trash-alt';
  deleteIcon.id = `delete${index}`;
  deleteIcon.addEventListener('click', function () {
    deleteTask(index);
  });
  right.appendChild(editIcon);
  right.appendChild(deleteIcon);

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

function addTask() {
  tasks.push({
    priority: priorityInput.value,
    category: categoryInput.value,
    text: taskInput.value,
    complete: false,
  });
  taskInput.value = '';
  categoryInput.value = '';
  renderTasks();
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


/***************
 * START       *
 ***************/

addButton.addEventListener('click', addTask);

// Show the starting list (and its percentage) as soon as the page loads
renderTasks();
