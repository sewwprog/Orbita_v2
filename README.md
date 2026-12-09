# Orbit

**Локальний робочий простір для ідей, нотаток, завдань і візуальних зв’язків.**

![Platform](https://img.shields.io/badge/platform-Web%20%2F%20PWA-25272b)
![Storage](https://img.shields.io/badge/storage-IndexedDB-25272b)
![Mode](https://img.shields.io/badge/mode-offline--first-25272b)

Orbit — інтерактивна дошка для організації думок, планування проєктів та побудови графіків. Основні функції не потребують облікового запису чи сервера.

## Можливості

- Полотно з масштабуванням і переміщенням.
- Нотатки, задачі, зв’язки, групування й оформлення блоків.
- Лінійні, стовпчикові графіки та графіки з областю; дати або числова вісь X.
- Історія дій, скасування, повторення та дублювання.
- Пошук і сортування дошок, прев’ю та адаптивний редактор.
- Експорт дошок у JSON/PNG, імпорт JSON, експорт графіків у CSV.
- Локальне збереження в IndexedDB та офлайн-режим PWA.

## Швидкий старт

Відкрийте `index.html` у браузері. Для service worker та PWA використовуйте HTTPS або localhost.

```bash
git clone https://github.com/sewwprog/Orbita_v2.git
cd Orbita_v2
python -m http.server 8000
```

Відкрийте http://localhost:8000 та створіть дошку.

## Клавіатура

| Дія | Комбінація |
| --- | --- |
| Вибір | V |
| Додати блок | N |
| Переміщення полотна | H |
| Скасувати | Ctrl + Z |
| Повторити | Ctrl + Shift + Z |

## Графіки

Натисніть «Графік», задайте назву та осі, додайте точки. Значення кожної точки незалежні; підтримуються нулі, від’ємні та дробові числа. До 2000 точок на графік. Налаштовуйте тип, колір, підписи й діапазон дат. Подвійне натискання відкриває редактор.

## Дані та приватність

Дошки зберігаються в IndexedDB поточного браузера та origin. Синхронізації з хмарою немає. Очищення даних браузера може видалити дошки — регулярно робіть резервний експорт JSON. Для перенесення між пристроями використовуйте імпорт JSON.

Іконки Flaticon можуть підвантажуватися з CDN; вбудовані SVG забезпечують роботу без мережі.

## Розробка

Потрібен Node.js 18+; для браузерних тестів — Playwright/Chromium.

```bash
npm ci
npm run build
npm run check:build
npx playwright install chromium
npm test
```

| Команда | Призначення |
| --- | --- |
| `npm run build` | Зібрати автономний HTML |
| `npm run check:build` | Перевірити відтворюваність і синтаксис |
| `npm run test:ui` | Запустити браузерні тести |
| `npm run build:deploy` | Підготувати файли для деплою |

## Структура

```text
src/
  index.template.html       HTML-шаблон
  styles/
    base.css                Базові й успадковані стилі
    overrides.css           Стилі графіків
    interface.css           Розкладка й адаптивність
    theme.css               Тема, токени та компоненти
    dashboard.css           Робочий простір і навігація
    motion.css              Анімації
  runtime/
    board-state.js.part     Дані, історія, збереження
    board-ui.js.part        Інтерфейс і взаємодія
    charts.js.part          Графіки
    icons.js.part           Іконки й SVG fallback
    vendor-react.js.part    React runtime
    mount.js.part           Ініціалізація
  pwa/bootstrap.js          PWA та viewport
scripts/                    Збірка й деплой
tests/                      Регресійні тести
docs/                       Архітектура
index.html                  Згенерований застосунок
sw.js                       Service worker
```

Змінюйте джерела в `src/`, а не згенерований `index.html`. Після змін виконайте збірку й закомітьте оновлений HTML разом із джерелами. Детальніше — [архітектура](docs/ARCHITECTURE.md).

## Авторство

Проєкт [sewwprog](https://github.com/sewwprog). Uicons by [Flaticon](https://www.flaticon.com/uicons).
