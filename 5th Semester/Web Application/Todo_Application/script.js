document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    loadTodos();

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const task = input.value.trim();
        if (task) {
            addTask(task);
            input.value = '';
        }
    });

    function addTask(task) {
        const li = document.createElement('li');
        li.textContent = task;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Delete';
        removeBtn.onclick = () => {
            li.remove();
            removeTodo(task);
        };

        li.appendChild(removeBtn);
        list.appendChild(li);
        saveTodo(task);
    }

    function saveTodo(task) {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.push(task);
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function removeTodo(task) {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos = todos.filter(t => t !== task);
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task;

            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Delete';
            removeBtn.onclick = () => {
                li.remove();
                removeTodo(task);
            };

            li.appendChild(removeBtn);
            list.appendChild(li);
        });
    }
});