const todoList = JSON.parse(localStorage.getItem('todoSave')) || [];

addTodoList();

function addTodoList() {
  let todoHtml = '';
  todoList.forEach((value, index) => {
    const {name, date} = value;
    const html = `
      <div class="todo-view-on">
        <div class="todo-details">
          <p class="todoName">${name}</p>
          <p class="todoDate">${date}</p>
        </div>
        <button class="del-todo">Delete</button>
      </div>
    `;
    todoHtml += html;
  })
  document.querySelector('.js-view-todo').innerHTML = todoHtml;
  
  document.querySelectorAll('.del-todo').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      todoList.splice(index, 1);
      addTodoList();
      saveTodo();
    })
  });
}

let setTimeIn;

document.querySelector('.js-btn').addEventListener('click', () => {
  clearTimeout(setTimeIn);
  addList();
});

function addList() {
  const name = document.querySelector('.js-todo-name').value;
  const date = document.querySelector('.js-todo-date').value;
  const errorM = document.querySelector('.error');
  let errorCheck = false;
  if (name && date) {
    todoList.push({
      name, 
      date
    });
    document.querySelector('.js-todo-name').value = '';
    document.querySelector('.js-todo-date').value = '';
    addTodoList();
    errorM.innerText = '';
    errorCheck = false;
  } else {
    errorM.innerText = 'Error! Invalid input, name or date must not be empty';
    errorCheck = true;
  }
  if (errorCheck) {
    setTimeIn = setTimeout(() => {
      errorM.innerText = '';
    }, 3000)
  }
  
  saveTodo();
}

function saveTodo() {
  localStorage.setItem('todoSave', JSON.stringify(todoList));
};