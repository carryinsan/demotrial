/**
 * Arix Coder Task Manager - Complete Interactive Client Logic (app.js)
 * Provides robust state management, full CRUD operations, filtering, 
 * local storage persistence, keyboard navigation, and input sanitization.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements matching index.html contracts & structure
  const todoApp = document.getElementById('todo-app');
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const emptyState = document.getElementById('empty-state');
  const taskCounter = document.getElementById('task-counter');
  const clearCompletedBtn = document.getElementById('clear-completed');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Application State
  let tasks = [];
  let currentFilter = 'all';

  // Storage Key
  const STORAGE_KEY = 'arix_coder_todos_v1';

  // --- Initialization ---
  function init() {
    loadTasks();
    setupEventListeners();
    render();
  }

  // --- Persistence ---
  function loadTasks() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          tasks = parsed.map(t => ({
            id: String(t.id || Date.now() + Math.random()),
            text: String(t.text || '').trim(),
            completed: Boolean(t.completed),
            createdAt: Number(t.createdAt || Date.now())
          }));
        }
      }
    } catch (err) {
      console.error('Failed to load tasks from localStorage:', err);
      tasks = [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to localStorage:', err);
    }
  }

  // --- Event Listeners ---
  function setupEventListeners() {
    // Form submission (Add task)
    todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = todoInput.value;
      addTodo(text);
    });

    // Filter buttons click
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        if (filter) {
          setFilter(filter);
        }
      });
    });

    // Clear completed tasks
    if (clearCompletedBtn) {
      clearCompletedBtn.addEventListener('click', () => {
        clearCompletedTasks();
      });
    }

    // Event delegation for list items (toggle, delete, edit)
    todoList.addEventListener('click', (e) => {
      const target = e.target;
      const li = target.closest('.todo-item');
      if (!li) return;
      const id = li.getAttribute('data-id');

      // Toggle checkbox or complete button
      if (target.classList.contains('todo-checkbox') || target.closest('.todo-checkbox')) {
        toggleTodo(id);
      }

      // Delete button
      if (target.closest('.delete-btn')) {
        deleteTodo(id);
      }
    });

    // Keyboard accessibility for inline editing / task interaction
    todoList.addEventListener('keydown', (e) => {
      const target = e.target;
      const li = target.closest('.todo-item');
      if (!li) return;
      const id = li.getAttribute('data-id');

      if (e.key === 'Enter' && target.classList.contains('todo-text-span')) {
        e.preventDefault();
        target.blur();
      }
    });

    // Inline edit blur save
    todoList.addEventListener('blur', (e) => {
      const target = e.target;
      if (target.classList.contains('todo-text-span')) {
        const li = target.closest('.todo-item');
        if (li) {
          const id = li.getAttribute('data-id');
          updateTodoText(id, target.textContent);
        }
      }
    }, true);
  }

  // --- CRUD Operations ---
  function addTodo(text) {
    const sanitizedText = sanitizeInput(text);
    if (!sanitizedText) {
      showInputError();
      return;
    }

    const newTask = {
      id: 'task_' + Date.now() + '_' + Math.random().toString(36.substring(2, 7)),
      text: sanitizedText,
      completed: false,
      createdAt: Date.now()
    };

    tasks.unshift(newTask);
    saveTasks();
    todoInput.value = '';
    todoInput.focus();
    render();
  }

  function toggleTodo(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      render();
    }
  }

  function deleteTodo(id) {
    const li = todoList.querySelector(`[data-id="${id}"]`);
    if (li) {
      li.classList.add('fade-out');
      setTimeout(() => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        render();
      }, 200);
    } else {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      render();
    }
  }

  function updateTodoText(id, newText) {
    const sanitized = sanitizeInput(newText);
    const task = tasks.find(t => t.id === id);
    if (task) {
      if (sanitized) {
        task.text = sanitized;
        saveTasks();
      } else {
        // Revert if empty
        render();
      }
    }
  }

  function clearCompletedTasks() {
    const hasCompleted = tasks.some(t => t.completed);
    if (!hasCompleted) return;

    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    render();
  }

  // --- Filtering & Sorting ---
  function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach(btn => {
      const isActive = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    render();
  }

  function getFilteredTasks() {
    switch (currentFilter) {
      case 'active':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      case 'all':
      default:
        return tasks;
    }
  }

  // --- Rendering UI ---
  function render() {
    const filteredTasks = getFilteredTasks();

    // Render task list
    if (tasks.length === 0) {
      todoList.innerHTML = '';
      emptyState.classList.remove('hidden');
      emptyState.querySelector('h3').textContent = 'No tasks found';
      emptyState.querySelector('p').textContent = 'Get started by adding a new task above.';
    } else if (filteredTasks.length === 0) {
      todoList.innerHTML = '';
      emptyState.classList.remove('hidden');
      emptyState.querySelector('h3').textContent = `No ${currentFilter} tasks`;
      emptyState.querySelector('p').textContent = `You have no tasks matching the "${currentFilter}" filter.`;
    } else {
      emptyState.classList.add('hidden');
      todoList.innerHTML = filteredTasks.map(task => createTodoItemHTML(task)).join('');
    }

    // Update Counter
    updateCounter();
  }

  function createTodoItemHTML(task) {
    return `
      <li class="todo-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
        <div class="todo-content">
          <button type="button" class="todo-checkbox" role="checkbox" aria-checked="${task.completed}" aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}">
            ${task.completed ? `
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            ` : ''}
          </button>
          <span class="todo-text-span" contenteditable="true" spellcheck="false" aria-label="Edit task description">${escapeHTML(task.text)}</span>
        </div>
        <div class="todo-item-actions">
          <button type="button" class="btn-icon delete-btn" title="Delete task" aria-label="Delete task">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </li>
    `;
  }

  function updateCounter() {
    const activeCount = tasks.filter(t => !t.completed).length;
    if (taskCounter) {
      taskCounter.textContent = `${activeCount} task${activeCount === 1 ? '' : 's'} left`;
    }

    if (clearCompletedBtn) {
      const completedCount = tasks.length - activeCount;
      clearCompletedBtn.style.display = completedCount > 0 ? 'inline-block' : 'none';
    }
  }

  // --- Utilities & Sanitization ---
  function sanitizeInput(str) {
    if (!str || typeof str !== 'string') return '';
    return str.trim().replace(/[<>]/g, '');
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function showInputError() {
    todoInput.classList.add('input-error');
    todoInput.focus();
    setTimeout(() => {
      todoInput.classList.remove('input-error');
    }, 600);
  }

  // Run app
  init();
});