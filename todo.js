// To-Do List Application
class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        console.log('Initializing TodoApp...');
        this.bindEvents();
        this.render();
        this.updateStats();
    }

    bindEvents() {
        const todoInput = document.getElementById('todoInput');
        const addBtn = document.getElementById('addBtn');
        const clearCompleted = document.getElementById('clearCompleted');
        const clearAll = document.getElementById('clearAll');
        const filterBtns = document.querySelectorAll('.filter-btn');

        console.log('Binding events...', { todoInput, addBtn, clearCompleted, clearAll, filterBtns: filterBtns.length });

        // Add new todo
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                console.log('Add button clicked');
                this.addTodo();
            });
        }

        if (todoInput) {
            todoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    console.log('Enter key pressed');
                    this.addTodo();
                }
            });
        }

        // Filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Filter button clicked:', e.target.dataset.filter);
                this.setFilter(e.target.dataset.filter);
                
                // Update active filter button
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Clear actions
        if (clearCompleted) {
            clearCompleted.addEventListener('click', () => this.clearCompleted());
        }

        if (clearAll) {
            clearAll.addEventListener('click', () => this.clearAll());
        }
    }

    addTodo() {
        const todoInput = document.getElementById('todoInput');
        if (!todoInput) {
            console.error('Todo input not found');
            return;
        }

        const text = todoInput.value.trim();
        console.log('Adding todo:', text);

        if (!text) {
            this.showMessage('Please enter a task!', 'error');
            return;
        }

        if (text.length > 100) {
            this.showMessage('Task is too long! (max 100 characters)', 'error');
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.push(todo);
        console.log('Todo added:', todo);
        console.log('All todos:', this.todos);
        
        this.saveTodos();
        this.render();
        this.updateStats();

        todoInput.value = '';
        this.showMessage('Task added successfully!', 'success');
    }

    toggleTodo(id) {
        console.log('Toggling todo:', id);
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
            this.updateStats();
        }
    }

    deleteTodo(id) {
        console.log('Deleting todo:', id);
        if (confirm('Are you sure you want to delete this task?')) {
            this.todos = this.todos.filter(t => t.id !== id);
            this.saveTodos();
            this.render();
            this.updateStats();
            this.showMessage('Task deleted!', 'info');
        }
    }

    setFilter(filter) {
        console.log('Setting filter:', filter);
        this.currentFilter = filter;
        this.render();
    }

    clearCompleted() {
        const completedCount = this.todos.filter(t => t.completed).length;
        
        if (completedCount === 0) {
            this.showMessage('No completed tasks to clear!', 'info');
            return;
        }

        if (confirm(`Delete ${completedCount} completed task(s)?`)) {
            this.todos = this.todos.filter(t => !t.completed);
            this.saveTodos();
            this.render();
            this.updateStats();
            this.showMessage(`${completedCount} completed task(s) deleted!`, 'info');
        }
    }

    clearAll() {
        if (this.todos.length === 0) {
            this.showMessage('No tasks to clear!', 'info');
            return;
        }

        if (confirm(`Delete all ${this.todos.length} task(s)? This cannot be undone!`)) {
            this.todos = [];
            this.saveTodos();
            this.render();
            this.updateStats();
            this.showMessage('All tasks deleted!', 'info');
        }
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'completed':
                return this.todos.filter(t => t.completed);
            case 'pending':
                return this.todos.filter(t => !t.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const todoList = document.getElementById('todoList');
        if (!todoList) {
            console.error('Todo list element not found');
            return;
        }

        const filteredTodos = this.getFilteredTodos();
        console.log('Rendering todos:', filteredTodos);

        if (filteredTodos.length === 0) {
            todoList.innerHTML = `
                <li class="no-todos">
                    <p>${this.getEmptyMessage()}</p>
                </li>
            `;
            return;
        }

        todoList.innerHTML = filteredTodos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="todoApp.toggleTodo(${todo.id})"
                >
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button 
                    class="delete-btn" 
                    onclick="todoApp.deleteTodo(${todo.id})"
                    title="Delete task"
                >
                    ✕
                </button>
            </li>
        `).join('');

        // Add animation to new items
        const items = todoList.querySelectorAll('.todo-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('slide-in');
            }, index * 50);
        });
    }

    getEmptyMessage() {
        switch (this.currentFilter) {
            case 'completed':
                return '🎉 No completed tasks yet!';
            case 'pending':
                return '✅ All tasks completed!';
            default:
                return '📝 No tasks yet. Add one above!';
        }
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;

        const totalEl = document.getElementById('totalTasks');
        const completedEl = document.getElementById('completedTasks');
        const pendingEl = document.getElementById('pendingTasks');

        if (totalEl) totalEl.textContent = `Total: ${total}`;
        if (completedEl) completedEl.textContent = `Completed: ${completed}`;
        if (pendingEl) pendingEl.textContent = `Pending: ${pending}`;

        console.log('Stats updated:', { total, completed, pending });
    }

    showMessage(message, type = 'info') {
        console.log('Showing message:', message, type);
        
        // Remove existing message
        const existingMessage = document.querySelector('.todo-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageEl = document.createElement('div');
        messageEl.className = `todo-message todo-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            background: var(--${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'}-color);
            color: white;
            border-radius: var(--border-radius);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: var(--shadow-lg);
        `;

        document.body.appendChild(messageEl);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTodos() {
        try {
            localStorage.setItem('todos', JSON.stringify(this.todos));
            console.log('Todos saved to localStorage');
        } catch (e) {
            console.error('Failed to save todos to localStorage:', e);
            this.showMessage('Failed to save tasks!', 'error');
        }
    }

    loadTodos() {
        try {
            const saved = localStorage.getItem('todos');
            const todos = saved ? JSON.parse(saved) : [];
            console.log('Todos loaded from localStorage:', todos);
            return todos;
        } catch (e) {
            console.error('Failed to load todos from localStorage:', e);
            this.showMessage('Failed to load saved tasks!', 'error');
            return [];
        }
    }
}

// Initialize the todo app when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, checking for todo list...');
    if (document.getElementById('todoList')) {
        console.log('Todo list found, initializing app...');
        window.todoApp = new TodoApp();
    } else {
        console.log('Todo list not found');
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .no-todos {
        text-align: center;
        padding: 3rem;
        color: var(--text-muted);
        font-style: italic;
        list-style: none;
    }
    
    .no-todos p {
        font-size: 1.1rem;
        margin: 0;
    }
    
    .todo-item {
        opacity: 0;
        transform: translateX(-10px);
        transition: all 0.3s ease;
    }
    
    .todo-item.slide-in {
        opacity: 1;
        transform: translateX(0);
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);