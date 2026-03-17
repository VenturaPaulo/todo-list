function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value;

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  // Marcar como concluída
  li.onclick = () => {
    li.classList.toggle("completed");
  };

  // Botão remover
  const btn = document.createElement("button");
  btn.textContent = "X";
  btn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
  };

  li.appendChild(btn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
