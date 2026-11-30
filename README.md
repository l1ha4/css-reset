# CSS Reset

`@l1ha4/css-reset` содержит базовый сброс для всех элементов и отдельные правила для списков, полей ввода, кнопок, изображений и `summary`. Общий сброс подключает их через `@import`.

## Подключение

После установки пакета подключите общий сброс перед стилями приложения.

```js
import '@l1ha4/css-reset/global-reset.css'
```

Для контейнеров с атрибутом `data-dev-multitool` доступен отдельный файл.

```js
import '@l1ha4/css-reset/dev-multitool.css'
```

В обычной HTML-странице можно подключить `src/reset/global-reset.css` через `<link rel="stylesheet">`. Сохраните структуру каталога `src/reset`, чтобы относительные импорты загружались.

## Разработка

```sh
pnpm install
pnpm run lint:css
pnpm run format:check
```

`pnpm run lint:css:fix` применяет правила `stylelint-config-clean-order` для порядка свойств и пустых строк между их группами. `pnpm run format` форматирует файлы через Prettier.

Husky запускает Stylelint перед коммитом и проверяет сообщение через Commitlint по правилам Conventional Commits.

Для нового элемента создайте отдельный CSS-файл в `src/reset` и добавьте импорт в `src/reset/global-reset.css`. Используйте селекторы с низкой специфичностью, чтобы стили приложения могли переопределять сброс.
