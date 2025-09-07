function updateStats() {
  const total = document.querySelectorAll("#taskList li").length;
  const completed = document.querySelectorAll("#taskList li.completed").length;
  const pending = total - completed;
  document.getElementById("stats").textContent =
    `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('⚠ Please enter a task!');
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskText;

  const buttonGroup = document.createElement('div');
  buttonGroup.classList.add('task-buttons');

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.className = 'complete-btn';
  completeBtn.onclick = () => {
    li.classList.toggle('completed');
    updateStats();
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      li.remove();
      updateStats();
    }
  };

  buttonGroup.appendChild(completeBtn);
  buttonGroup.appendChild(deleteBtn);
  li.appendChild(buttonGroup);

  document.getElementById('taskList').appendChild(li);
  taskInput.value = '';
  updateStats();
}

// Add task with "Enter" key
document.getElementById('taskInput').addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
