// translations.js
const dictionary = {
  // Навигация
  "Главная": "Home",
  "Убийцы": "Killers",
  "Инструменты": "Tools",
  "Карты": "Maps",
  "Лор": "Lore",
  "99SECONDS WIKI": "99SECONDS WIKI",
  
  // Заголовки страниц (примеры)
  "Убийцы (Killers)": "Killers",
  "Инструменты (Tools)": "Tools",
  "Локации (Maps)": "Maps",
  "История мира": "World History",
  "Комментарии": "Comments",
  "Отправить": "Send",
  "Написать...": "Write...",
  "Ник": "Nickname",
  "← Вернуться к списку убийц": "← Back to killers",
  "← На главную": "← Home",
  "Музыка не добавлена.": "No music added.",
  "Chase Theme": "Chase Theme",

  // Vernon
  "Вернон": "Vernon",
  "Убийца / Стелс": "Rushdown / Stealth Killer",
  "Способности": "Abilities",
  "Удар (M1)": "Jab (M1)",
  "22 урона": "22 dmg",
  "Дымовая бомба": "Smokebomb",
  "Невидимость 10с": "Invisible 10s",
  "Колени": "Kneecaps",
  "26 урона": "26 HP",
  "Билет в один конец": "One-Way Ticket",
  "Ярость": "Rage",
  "Блинк": "Blink",
  "Телепорт": "Teleport",
  "Лор": "Lore",

  // Emory
  "Эмори": "Emory",
  "Убийца / Контроль": "Control Killer",
  "Приветствие (M1)": "Hello (M1)",
  "20 урона": "20 dmg",
  "Мечтания (E)": "Reverie (E)",
  "Колыбельная (R)": "Lullaby (R)",
  "Размотка (Q)": "Unwind (Q)",
  "Амнезия (T)": "Amnesia (T)",

  // Bloom Eye
  "Блум Ай": "Bloom Eye",
  "Зонер / Ловушки": "Zoner / Trapper",
  "Удар (M1)": "Strike (M1)",
  "Призыв (Q)": "Beckoning (Q)",
  "Освещение (E)": "Illuminate (E)",
  "Посев (R)": "Sow (R)",
  "Летальность (T)": "Lethality (T)",

  // Lost Knight
  "Лост Найт": "Lost Knight",
  "Танк / Берсерк": "Tank / Berserker",
  "Информация о способностях отсутствует (W.I.P.).": "Ability info missing (W.I.P.).",

  // Harvester
  "Харвестер": "Harvester",
  "Ближний бой / Сноуболлер": "Melee / Snowballer",

  // Dark Prophet
  "Дарк Профет": "Dark Prophet",

  // Knell
  "Кнелл": "Knell",
  "Неизвестный убийца": "Unknown Killer"
};

// Функция перевода (проходит по всем текстовым узлам и заменяет)
function translatePage() {
  const currentLang = localStorage.getItem('site_lang') || 'ru';
  
  // Меняем кнопку
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.innerText = currentLang === 'ru' ? 'EN' : 'RU';

  if (currentLang === 'en') {
    // Перевод на английский
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
      const text = node.nodeValue.trim();
      if (text && dictionary[text]) {
        node.nodeValue = node.nodeValue.replace(text, dictionary[text]);
      }
    }
  } else {
    // Перевод на русский (обратный поиск)
    for (let ruText in dictionary) {
      const enText = dictionary[ruText];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      let node;
      while (node = walker.nextNode()) {
        if (node.nodeValue.trim() === enText) {
          node.nodeValue = node.nodeValue.replace(enText, ruText);
        }
      }
    }
  }
}

// Создаем кнопку в шапке
const headerNav = document.querySelector('header nav');
if (headerNav && !document.getElementById('lang-toggle')) {
  const langBtn = document.createElement('button');
  langBtn.id = 'lang-toggle';
  langBtn.className = 'px-3 py-1.5 rounded-lg font-bold bg-amber-500 text-obsidian text-xs ml-2';
  langBtn.innerText = (localStorage.getItem('site_lang') || 'ru') === 'ru' ? 'EN' : 'RU';
  langBtn.onclick = () => {
    const current = localStorage.getItem('site_lang') || 'ru';
    localStorage.setItem('site_lang', current === 'ru' ? 'en' : 'ru');
    location.reload(); // Перезагружаем страницу для применения перевода
  };
  headerNav.appendChild(langBtn);
}

// Запускаем при загрузке
document.addEventListener('DOMContentLoaded', translatePage);
