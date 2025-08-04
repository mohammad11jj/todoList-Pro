'use strict';

const createNewTodoBtn = document.querySelector('.new-todo');
const modal = document.querySelector('.modal');
const closeModalBtn = document.querySelector('.modal__close-btn');
const addNewTodoButton = document.querySelector('.modal__form-btn');
const titleInput = document.querySelector('.title__input');
const descriptionInput = document.querySelector('.description__input');
const categorySelect = document.querySelector('.modal__cat');
const difficultySelect = document.querySelector('.modal__diff');
const todoListContainer = document.querySelector('.todo-list');
const filteredTodosSelect = document.querySelector('.content__filter-select');
const showDateLabel = document.querySelector('.content__greeting-date');

//dark mode

const themeToggle = document.querySelector('.theme-toggle input');
const body = document.body;

let activeCategory = 'all';

// Change theme
function toggleDarkMode(isDark) {
  if (isDark) {
    body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'enabled');
  } else {
    body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', 'disabled');
  }
}

// check theme status in localstorage
if (localStorage.getItem('darkMode') === 'enabled') {
  toggleDarkMode(true);
  themeToggle.checked = true;
}

// Change theme event handler
themeToggle.addEventListener('change', function () {
  toggleDarkMode(this.checked);
});

const todos = [
  // {
  //   id: 1,
  //   title: 'Go shopping',
  //   description: 'I wanna to go shopping on 5 pm',
  //   category: 'Shopping',
  //   difficulty: 2,
  //   isDone: false,
  // },
];

// Open modal function
function openModal() {
  modal.style.display = 'block';
}

createNewTodoBtn.addEventListener('click', function (event) {
  if (event.target === this || this.contains(event.target)) {
    openModal();
  }
});

// Close modal function
function closeModal() {
  modal.style.display = 'none';
}

closeModalBtn.addEventListener('click', closeModal);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

modal.addEventListener('click', function (e) {
  if (e.target === this) {
    closeModal();
  }
});

addNewTodoButton.addEventListener('click', function (e) {
  e.preventDefault();
  if (categorySelect.value === '-1' || difficultySelect.value === '-1') {
    alert('Please choose category and difficulty level!');
    return;
  }


  const newTodoObj = {
    id: Date.now(),
    title: titleInput.value,
    description: descriptionInput.value,
    category: categorySelect.value,
    difficulty: Number(difficultySelect.value),
    isDone: false,
  };

  todos.push(newTodoObj);
  titleInput.value = descriptionInput.value = '';
  categorySelect.value = difficultySelect.value = '-1';
  closeModal();
  applyAllFilters();
  updateCategoryCounts();
});

function renderTodos(todosToRender = todos) {
  todoListContainer.innerHTML = todosToRender.length
    ? todosToRender
        .map(
          todo => `
      <div class="todo-item" data-category="${todo.category}">
        <div class="todo-item__top">
          <label class="todo-item__label">
            <input 
              type="checkbox" 
              class="todo-item__checkbox" 
              ${todo.isDone ? 'checked' : ''}
              onchange="toggleTodo(${todo.id})"
            />
            <span class="todo-item__text ${todo.isDone ? 'done-todo' : ''}">${
            todo.title
          }</span>
          </label>
          <div class="todo-item__options">
            <div class="todo-item__timer">
              <i class="fa-solid fa-clock timer-icon"></i>
            </div>
            <div class="todo-item__difficulty">
              ${'⭐'.repeat(todo.difficulty)}
            </div>
            <div class="todo-item__actions">
              <i class="fa-solid fa-pen-to-square edit-icon" onclick="editTodo(${
                todo.id
              })"></i>
              <i class="fa-solid fa-trash-can remove-icon" onclick="deleteTodo(${
                todo.id
              })"></i>
            </div>
          </div>
        </div>
        <div class="todo-item__bottom">
          <p class="todo-item__description">
            ${todo.description}
          </p>
        </div>
      </div>
    `
        )
        .join('')
    : '<p class="no-todos">No results were found 😞</p>';
}

function filterTodo() {
  applyAllFilters();
}

filteredTodosSelect.addEventListener('change', filterTodo);

function toggleTodo(id) {
  const todoToToggle = todos.find(todo => todo.id === id);
  if (todoToToggle) {
    todoToToggle.isDone = !todoToToggle.isDone;
    applyAllFilters();
  }
}

function updateCategoryCounts() {
  const categoryElements = document.querySelectorAll('.sidebar__category');
  categoryElements.forEach(element => {
    const category = element.dataset.category;
    const count =
      category === 'all'
        ? todos.length
        : todos.filter(todo => todo.category === category).length;
    element.querySelector('.sidebar__category-number').textContent = count;
  });
}

function deleteTodo(id) {
  const index = todos.findIndex(todo => todo.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
    applyAllFilters();
    updateCategoryCounts();
  }
}

function editTodo(id) {
  const todo = todos.find(todo => todo.id === id);
  if (todo) {
    titleInput.value = todo.title;
    descriptionInput.value = todo.description;
    categorySelect.value = todo.category;
    difficultySelect.value = todo.difficulty;
    deleteTodo(id);
    openModal();
  }
}

function filterTodosByCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.sidebar__category').forEach(item => {
    item.classList.remove('sidebar__category--active');
  });
  document
    .querySelector(`.sidebar__category[data-category="${category}"]`)
    .classList.add('sidebar__category--active');
  applyAllFilters();
}

function applyAllFilters() {
  const filterValue = filteredTodosSelect.value;
  let filtered = [...todos];

  // Filter by category
  if (activeCategory !== 'all') {
    filtered = filtered.filter(todo => todo.category === activeCategory);
  }

  // Filter by difficulty level
  switch (filterValue) {
    case 'completed':
      filtered = filtered.filter(todo => todo.isDone);
      break;
    case 'uncompleted':
      filtered = filtered.filter(todo => !todo.isDone);
      break;
    case '1':
      filtered = filtered.filter(todo => todo.difficulty === 1);
      break;
    case '2':
      filtered = filtered.filter(todo => todo.difficulty === 2);
      break;
    case '3':
      filtered = filtered.filter(todo => todo.difficulty === 3);
      break;
    case '4':
      filtered = filtered.filter(todo => todo.difficulty === 4);
      break;
    case '5':
      filtered = filtered.filter(todo => todo.difficulty === 5);
      break;
  }

  renderTodos(filtered);
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
  filterTodosByCategory('all');
  updateCategoryCounts();
  const savedColor = localStorage.getItem('primaryColor');

  if (savedColor) {
    document.documentElement.style.setProperty('--primary-color', savedColor);

    const activeCircle = document.querySelector(
      `.theme__circle[data-color="${savedColor}"]`
    );
    if (activeCircle) {
      document.querySelectorAll('.theme__circle').forEach(c => {
        c.classList.remove('theme__circle-active');
      });
      activeCircle.classList.add('theme__circle-active');
    }
  } else {
    const defaultCircle = document.querySelector('.theme__circle');
    if (defaultCircle) {
      defaultCircle.classList.add('theme__circle-active');
      const defaultColor = defaultCircle.dataset.color;
      document.documentElement.style.setProperty(
        '--primary-color',
        defaultColor
      );
    }
  }

  if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    themeToggle.checked = true;
  }

  const hamburgerMenu = document.querySelector('.hamburger-menu');

  hamburgerMenu.addEventListener('click', function () {
    this.classList.toggle('hamburger-menu--active');
    document.querySelector('.sidebar').classList.toggle('sidebar--active');

    document.querySelectorAll('.sidebar__category a').forEach(link => {
      link.addEventListener('click', () => {
        hamburgerMenu.classList.remove('hamburger-menu--active');
        document.querySelector('.sidebar').classList.remove('sidebar--active');
      });
    });
  });

  document.addEventListener('click', function (e) {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar.contains(e.target) && e.target !== hamburgerMenu) {
      hamburgerMenu.classList.remove('hamburger-menu--active');
      sidebar.classList.remove('sidebar--active');
    }
  });

  // Show Date
  const now = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const dateLabel = `${days[now.getDay()]} ${now.getDate()} ${
    months[now.getMonth()]
  } ${now.getFullYear()}`;
  showDateLabel.textContent = dateLabel;
});

// Event listeners for categories
document.querySelectorAll('.sidebar__category').forEach(category => {
  category.addEventListener('click', function (e) {
    e.preventDefault();
    filterTodosByCategory(this.dataset.category);
  });
});

document.querySelectorAll('.theme__circle').forEach(circle => {
  circle.addEventListener('click', function () {
    document.querySelectorAll('.theme__circle').forEach(c => {
      c.classList.remove('theme__circle-active');
    });

    this.classList.add('theme__circle-active');

    const selectedColor = this.dataset.color;
    document.documentElement.style.setProperty(
      '--primary-color',
      selectedColor
    );
    localStorage.setItem('primaryColor', selectedColor);
  });
});
