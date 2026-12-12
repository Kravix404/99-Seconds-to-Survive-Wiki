// suggest-edit.js
let selectedText = '';
let selectedPage = document.title;

// Стили для плашки (добавляются автоматически)
const style = document.createElement('style');
style.innerHTML = `
  #edit-tooltip {
    position: absolute;
    display: none;
    background-color: #1f2937;
    border: 1px solid #f59e0b;
    color: #f59e0b;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    cursor: pointer;
    z-index: 9999;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
    transition: opacity 0.15s ease;
  }
  #edit-tooltip:hover {
    background-color: #f59e0b;
    color: #090b0e;
  }
`;
document.head.appendChild(style);

// Создаем элемент плашки
const tooltip = document.createElement('div');
tooltip.id = 'edit-tooltip';
tooltip.innerHTML = '✏️ Предложить правку';
tooltip.onclick = openEditPopup;
document.body.appendChild(tooltip);

// Отслеживаем выделение
document.addEventListener('mouseup', function(e) {
  const selection = window.getSelection().toString().trim();
  if (selection.length > 3) {
    selectedText = selection;
    tooltip.style.display = 'block';
    tooltip.style.left = (e.pageX + 10) + 'px';
    tooltip.style.top = (e.pageY - 40) + 'px';
    tooltip.style.opacity = '1';
  } else {
    tooltip.style.display = 'none';
  }
});

// Скрываем при клике мимо
document.addEventListener('mousedown', function(e) {
  if (e.target.id !== 'edit-tooltip') {
    tooltip.style.display = 'none';
  }
});

// Окно отправки заявки
function openEditPopup() {
  tooltip.style.display = 'none';
  
  const author = prompt("Выделенный текст:\n\"" + selectedText + "\"\n\nВведите ваше имя (оставьте пустым для Анонима):");
  if (author === null) return;
  
  const reason = prompt("Что именно не так с этим текстом? Как это исправить?");
  if (!reason || reason.trim() === '') return;

  const edits = JSON.parse(localStorage.getItem('99s_edits') || '[]');
  edits.push({
    article: selectedPage,
    originalText: selectedText,
    reason: reason.trim(),
    author: author.trim() || 'Аноним',
    date: new Date().toLocaleString()
  });
  
  localStorage.setItem('99s_edits', JSON.stringify(edits));
  alert('Спасибо! Ваша заявка отправлена модератору.');
}
