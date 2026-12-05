# Архитектурные требования

## Структура проекта

Проект реализован как монорепозиторий (npm workspaces) и состоит из двух пакетов: основного приложения и библиотеки общих компонентов.

### 1. Основное приложение (`packages/app`)

**Назначение:** клиентское веб-приложение игры 2048 с сохранением прогресса.

**Структура папок:**
```text
packages/app/
├── src/
│   ├── components/
│   │   └── Layout.tsx
│   ├── engine/
│   │   ├── types.ts
│   │   ├── GameEngine.ts
│   │   ├── GameEngine.test.ts
│   │   ├── HistoryStack.ts
│   │   ├── HistoryStack.test.ts
│   │   ├── StorageService.ts
│   │   └── index.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Home.test.tsx
│   │   ├── Game.tsx
│   │   ├── History.tsx
│   │   ├── Settings.tsx
│   │   └── Profile.tsx
│   ├── router.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── setupTests.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── jest.config.js
```

**Архитектурные модули игры:**
- `GameEngine` — логика поля 4×4, сдвига и слияния плиток. Реализован через повороты поля: любое направление сводится к сдвигу влево после поворота.
- `HistoryStack` — стек снимков `{ board, score }` для отмены хода (Undo). Хранит независимые копии поля и счёта до каждого хода.
- `StorageService` — сервис сохранения и загрузки прогресса в `localStorage`. Обрабатывает недоступность хранилища через `try/catch`.
- `types.ts` — общие типы: `Board`, `Direction`, `GameStatus`, `GameState`, `GameRecord`, `HistorySnapshot`.

**Структура роутинга:**
- `/` — главная страница (Home), вложена в Layout
- `/game` — игровое поле (Game), вложено в Layout
- `/history` — история игр (History), вложено в Layout
- `/settings` — настройки (Settings), вложено в Layout
- `/profile` — профиль игрока (Profile), вложено в Layout

Все маршруты используют общий компонент `Layout` с навигационным меню через `Outlet` из React Router.

### 2. Библиотека общих компонентов (`packages/ui-library`)

**Назначение:** переиспользуемые UI-компоненты для основного приложения.

**Структура папок:**
```text
packages/ui-library/
├── src/
│   ├── button/
│   │   ├── Button.tsx
│   │   └── Button.test.tsx
│   ├── GameBoard.tsx
│   ├── GameBoard.test.tsx
│   ├── ScorePanel.tsx
│   ├── setupTests.ts
│   └── index.ts
├── package.json
├── tsconfig.json
├── jest.config.js
└── eslint.config.js
```

**Список компонентов:**
- `Button` — универсальная кнопка с пропсами `label`, `onClick`, `disabled`, `variant` (primary/secondary), `size` (small/medium/large)
- `GameBoard` — игровое поле 4×4. Принимает пропс `grid: number[][]`, рендерит плитки с классами `tile--{value}` для цветовой индикации
- `ScorePanel` — панель счёта и рекорда с кнопками «Отменить ход» и «Новая игра»

## Используемые библиотеки и версии

| Библиотека | Версия | Назначение |
|------------|--------|------------|
| react | ^19.3.0 | UI-фреймворк |
| react-dom | ^19.3.0 | рендеринг в DOM |
| react-router-dom | ^7.18.5 | клиентский роутинг |
| typescript | ~5.9.3 | статическая типизация |
| vite | ^7.3.8 | сборщик приложения |
| @vitejs/plugin-react | ^5.0.4 | поддержка React в Vite |
| jest | ^30.2.0 | тестирование |
| jest-environment-jsdom | ^30.2.0 | среда Jest для браузера |
| eslint | ^9.36.0 | линтинг кода (Flat Config) |
| typescript-eslint | ^8.45.0 | правила TypeScript для ESLint |
| eslint-plugin-react | ^7.37.5 | правила React для ESLint |
| eslint-plugin-react-hooks | ^7.1.1 | правила хуков React |
| eslint-plugin-import | ^2.32.0 | контроль порядка импортов |
| @testing-library/react | ^16.3.0 | тестирование React-компонентов |
| @testing-library/jest-dom | ~6.9.1 | дополнительные матчеры для Jest |
| @testing-library/dom | ^10.0.0 | DOM-утилиты Testing Library |
| @testing-library/user-event | ^14.6.1 | эмуляция пользовательских событий |
| ts-jest | ^29.4.5 | транспиляция TypeScript для Jest |
| @types/jest | ^30.0.0 | типы Jest |
| @types/react | ^19.3.0 | типы React |
| @types/react-dom | ^19.3.0 | типы ReactDOM |
| @types/node | ^26.6.4 | типы Node.js |
| eslint-plugin-react-refresh | ^0.5.7 | правила React Refresh для ESLint |
| globals | ^17.13.0 | наборы глобальных переменных для ESLint |
| identity-obj-proxy | ^3.0.0 | мок CSS-импортов в тестах |

## Использование библиотеки компонентов

Основное приложение подключает библиотеку как локальную зависимость через npm workspaces (`"@my-app/ui-library": "*"` в package.json). Компоненты импортируются стандартным образом:

```tsx
import { Button, GameBoard, ScorePanel } from '@my-app/ui-library';
```

Библиотека собирается в формат ES-модулей (папка `dist/`) и автоматически пересобирается при установке зависимостей через скрипт `prepare` в корневом package.json.

## Направление зависимостей

```
┌─────────────────────────────────────┐
│            app (игра)               │
│                                     │
│   import { Button, GameBoard,       │
│     ScorePanel } from               │
│       '@my-app/ui-library'  ────────┼──┐
│                                     │  │
└─────────────────────────────────────┘  │
                                         ▼
                              ┌──────────────────────┐
                              │  ui-library          │
                              │  (общие компоненты)  │
                              └──────────────────────┘
```

Зависимости направлены **строго в одну сторону**: приложение знает о библиотеке, но библиотека ничего не знает о приложении. Это позволяет переиспользовать компоненты в других проектах.

## Разделение ответственности

- **`engine/`** — чистая логика игры, без зависимостей от React. Легко тестируется.
- **`pages/`** — страницы приложения, связывают движок с UI.
- **`components/`** — каркасные компоненты (Layout).
- **`ui-library`** — универсальные компоненты, не знают про игру 2048.