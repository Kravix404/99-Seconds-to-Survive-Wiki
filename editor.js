// editor.js
const isEditMode = localStorage.getItem('99s_edit_mode') === 'true';
const pageKey = window.location.pathname.split('/').pop() || 'index.html';

// Загружаем сохраненный контент, если он есть (даже если режим редактора выключен)
const savedContent = localStorage.getItem('edited_page_' + pageKey);
if (savedContent) {
  const main = document.querySelector('main');
  if (main) main.innerHTML = savedContent;
}

// Если режим редактора включен
if (isEditMode) {
  // Создаем кнопки управления
  if (!document.getElementById('edit-controls')) {
    const controls = document.createElement('div');
    controls.id = 'edit-controls';
    controls.className = 'fixed bottom-4 right-4 z-50 flex flex-col gap-2';
    controls.innerHTML = `
      <button onclick="savePageChanges()" class="px-4 py-3 bg-emerald-500 text-obsidian font-bold rounded-xl shadow-lg hover:bg-emerald-400">💾 Сохранить</button>
      <button onclick="resetPageChanges()" class="px-4 py-2 bg-rose-500/80 text-white font-bold rounded-xl shadow-lg hover:bg-rose-500 text-xs">Сбросить</button>
    `;
    document.body.appendChild(controls);
  }

  // Добавляем класс для стилей
  document.body.classList.add('edit-active');

  // Делаем текст редактируемым
  const mainContent = document.querySelector('main');
  if (mainContent) {
    mainContent.setAttribute('contenteditable', 'true');
    mainContent.classList.add('outline-dashed', 'outline-2', 'outline-amber-500/30', 'focus:outline-amber-500', 'rounded-lg');
  }

  // Подключаем библиотеку Sortable
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js';
  script.onload = () => {
    // Ищем контейнеры для перетаскивания (для убийц, карт и т.д.)
    const containers = document.querySelectorAll('.space-y-4, .grid');
    containers.forEach(container => {
      Array.from(container.children).forEach(child => {
        child.classList.add('draggable-item');
        if (!child.querySelector('.drag-handle')) {
          const handle = document.createElement('div');
          handle.className = 'drag-handle';
          handle.innerHTML = '⠿';
          handle.title = 'Перетащить';
          child.appendChild(handle);
        }
      });

      new Sortable(container, {
        animation: 150,
        handle: '.drag-handle',
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen'
      });
    });
  };
  document.head.appendChild(script);

  // Добавляем стили для перетаскивания
  const style = document.createElement('style');
  style.innerHTML = `
    .drag-handle { display: block; cursor: grab; color: #f59e0b; font-size: 20px; position: absolute; top: 10px; right: 10px; padding: 4px; background: #1f2937; border-radius: 6px; z-index: 100; }
    .draggable-item { position: relative; }
    .sortable-ghost { opacity: 0.4; background-color: #2d3748; }
    .sortable-chosen { border: 1px solid #f59e0b; box-shadow: 0 0 15px rgba(245, 158, 11, 0.3); }
    .edit-active [contenteditable="true"] * { pointer-events: auto; }
  `;
  document.head.appendChild(style);
}

// Функции сохранения (глобальные)
window.savePageChanges = function() {
  const main = document.querySelector('main');
  if (!main) return;

  const clone = main.cloneNode(true);
  clone.querySelectorAll('.drag-handle').forEach(el => el.remove());
  localStorage.setItem('edited_page_' + pageKey, clone.innerHTML);
  alert('Изменения сохранены!');
};

window.resetPageChanges = function() {
  if (confirm('Удалить изменения и вернуть оригинал?')) {
    localStorage.removeItem('edited_page_' + pageKey);
    location.reload();
  }
};
