// MindEase local study planner. Tasks remain in this browser only.
(function () {
  const form = document.getElementById("taskForm");
  const titleInput = document.getElementById("taskTitle");
  const dueInput = document.getElementById("taskDue");
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");
  const clearButton = document.getElementById("clearCompletedTasks");
  if (!form || !list || !count) return;

  const STORAGE_KEY = "mindeaseStudyTasks";
  function readTasks() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
  }
  let tasks = readTasks();
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      render();
    } catch (error) {
      list.textContent = "Could not save tasks in this browser. Check available storage.";
    }
  }
  function render() {
    list.replaceChildren();
    const remaining = tasks.filter(task => !task.done).length;
    count.textContent = remaining + " left";
    if (!tasks.length) {
      const empty = document.createElement("p");
      empty.className = "muted small";
      empty.textContent = "No tasks yet. Add one small step to get started.";
      list.appendChild(empty);
      return;
    }
    tasks.forEach(task => {
      const row = document.createElement("div");
      row.className = "task-item" + (task.done ? " done" : "");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(task.done);
      checkbox.setAttribute("aria-label", "Mark " + task.title + " complete");
      checkbox.addEventListener("change", () => {
        task.done = checkbox.checked;
        persist();
      });
      const copy = document.createElement("div");
      copy.className = "task-copy";
      const heading = document.createElement("strong");
      heading.textContent = task.title;
      const due = document.createElement("small");
      due.textContent = task.due ? "Due " + task.due : "No due date";
      copy.append(heading, due);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "task-delete";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        tasks = tasks.filter(item => item.id !== task.id);
        persist();
      });
      row.append(checkbox, copy, remove);
      list.appendChild(row);
    });
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title) return;
    tasks.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), title, due: dueInput.value, done: false });
    titleInput.value = "";
    dueInput.value = "";
    persist();
  });
  clearButton.addEventListener("click", () => {
    tasks = tasks.filter(task => !task.done);
    persist();
  });
  render();
})();
