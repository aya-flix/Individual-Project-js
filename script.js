// Элементы DOM
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const errorMsg = document.getElementById('error-message');
const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal');
const confirmClearBtn = document.getElementById('confirm-clear');

// 1. ВАЛИДАЦИЯ И ДОБАВЛЕНИЕ (Обработчик 'submit')
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();

    if (taskText.length < 3) {
        errorMsg.textContent = "Минимум 3 символа!";
        todoInput.style.borderColor = "#d93025";
        return;
    }

    errorMsg.textContent = "";
    todoInput.style.borderColor = "#ddd";
    addTask(taskText);
    todoInput.value = "";
});

// 2. ДИНАМИЧЕСКОЕ СОЗДАНИЕ ЭЛЕМЕНТОВ
function addTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-task">✕</button>
    `;

    // Удаление конкретной задачи
    li.querySelector('.delete-task').addEventListener('click', () => {
        li.remove();
    });

    todoList.appendChild(li);
}

// 3. МОДАЛЬНОЕ ОКНО (Интерактивный элемент)
openModalBtn.addEventListener('click', () => {
    if (todoList.children.length > 0) {
        modal.style.display = 'flex';
    } else {
        alert("Список и так пуст!");
    }
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Очистка всего списка
confirmClearBtn.addEventListener('click', () => {
    todoList.innerHTML = '';
    modal.style.display = 'none';
});

// Закрытие модалки при клике вне окна
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});