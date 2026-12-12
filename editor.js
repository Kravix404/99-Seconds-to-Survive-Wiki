// editor.js
const isEditMode = localStorage.getItem('99s_edit_mode') === 'true';
const pageKey = window.location.pathname.split('/').pop() || 'index.html';

// Загружаем сохраненный контент
const savedContent = localStorage.getItem('edited_page_' + pageKey);
if (savedContent) {
  const main = document.querySelector('main');
  if (main) main.innerHTML = savedContent;
}

// Если режим редактора включен
if (isEditMode) {
  // 1. Создаем кнопки управления
  if (!document.getElementById('edit-controls')) {
    const controls = document.createElement('div');
    controls.id = 'edit-controls';
    controls.className = 'fixed bottom-4 right-4 z-[9999] flex flex-col gap-2';
    controls.innerHTML = `
      <button onclick="savePageChanges()" class="px-4 py-3 bg-emerald-500 text-obsidian font-bold rounded-xl shadow-lg hover:bg-emerald-400">💾 Сохранить</button>
      <button onclick="resetPageChanges()" class="px-4 py-2 bg-rose-500/80 text-white font-bold rounded-xl shadow-lg hover:bg-rose-500 text-xs">Сбросить</button>
    `;
    document.body.appendChild(controls);
  }

  // 2. Добавляем стили
  const style = document.createElement('style');
  style.innerHTML = `
    /* Отключаем выделение текста во всем контейнере для перетаскивания */
    .edit-active .draggable-container {
      user-select: none;
    }
    /* Разрешаем выделять текст только внутри карточки */
    .edit-active .draggable-item p, 
    .edit-active .draggable-item h1, 
    .edit-active .draggable-item h2, 
    .edit-active .draggable-item h3, 
    .edit-active .draggable-item h4, 
    .edit-active .draggable-item span,
    .edit-active .draggable-item div:not(.drag-handle) {
      user-select: text;
    }
    
    .drag-handle {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      color: #f59e0b;
      font-size: 20px;
      position: absolute;
      top: -10px;
      right: -10px;
      width: 32px;
      height: 32px;
      background: #11151c;
      border: 2px solid #f59e0b;
      border-radius: 50%;
      z-index: 100;
      box-shadow: 0 4px 6px rgba(0,0,0,0.5);
      transition: transform 0.1s;
    }
    .drag-handle:hover { transform: scale(1.1); }
    .drag-handle:active { cursor: grabbing; }
    
    .sortable-ghost { opacity: 0.4; background-color: #2d3748 !important; border: 2px dashed #f59e0b !important; }
    .sortable-chosen { border: 2px solid #f59e0b !important; box-shadow: 0 0 15px rgba(245, 158, 11, 0.4) !important; }
  `;
  document.head.appendChild(style);

  // 3. Включаем редактирование текста
  const mainContent = document.querySelector('main');
  if (mainContent) {
    mainContent.setAttribute('contenteditable', 'true');
    mainContent.classList.add('outline-dashed', 'outline-2', 'outline-amber-500/20', 'focus:outline-amber-500', 'rounded-lg');
  }
  document.body.classList.add('edit-active');

  // 4. Подключаем библиотеку перетаскивания
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js';
  script.onload = () => {
    const containers = document.querySelectorAll('main .space-y-4, main .grid');
    
    containers.forEach(container => {
      if (container.children.length < 2) return;
      
      container.classList.add('draggable-container'); // Добавляем класс для user-select: none

      Array.from(container.children).forEach(child => {
        if (child.tagName === 'BR' || child.tagName === 'HR') return;
        
        child.classList.add('draggable-item');
        child.style.position = 'relative';

        if (!child.querySelector('.drag-handle')) {
          const handle = document.createElement('div');
          handle.className = 'drag-handle';
          handle.innerHTML = '⠿';
          handle.title = 'Перетащить';
          child.appendChild(handle);
        }
      });

      // Инициализируем перетаскивание
      new Sortable(container, {
        animation: 150,
        handle: '.drag-handle',
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        // ВАЖНО: на время перетаскивания отключаем редактирование, чтобы браузер не мешал
        onStart: function(evt) {
          document.querySelector('main').setAttribute('contenteditable', 'false');
        },
        onEnd: function(evt) {
          document.querySelector('main').setAttribute('contenteditable', 'true');
        }
      });
    });
  };
  document.head.appendChild(script);
}

// Функции сохранения
window.savePageChanges = function() {
  const main = document.querySelector('main');
  if (!main) return;

  const clone = main.cloneNode(true);
  clone.querySelectorAll('.drag-handle').forEach(el => el.remove());
  clone.classList.remove('draggable-container');
  
  localStorage.setItem('edited_page_' + pageKey, clone.innerHTML);
  alert('Изменения сохранены!');
};

window.resetPageChanges = function() {
  if (confirm('Удалить изменения и вернуть оригинал?')) {
    localStorage.removeItem('edited_page_' + pageKey);
    location.reload();
  }
};
