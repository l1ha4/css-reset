# CSS Reset

`@l1ha4/css-reset` содержит базовый сброс для всех элементов и отдельные правила для списков, полей ввода, кнопок, изображений и `summary`. Общий сброс подключает их через `@import`.

## Подключение

После установки пакета подключите общий сброс перед стилями приложения.

```js
import '@l1ha4/css-reset/global-reset.css'
```

В обычной HTML-странице можно подключить `src/reset/global-reset.css` через `<link rel="stylesheet">`. Сохраните структуру каталога `src/reset`, чтобы относительные импорты загружались.

## Storybook

```sh
pnpm storybook
```

Откройте [Storybook на порте 6007](http://127.0.0.1:6007). В разделе **CSS Reset** у каждого примера своя страница со стандартным оформлением браузера и стилями после сброса. Для полей ввода и кнопок показаны обычное состояние и состояние `disabled`.

`pnpm build-storybook` собирает статический каталог в `storybook-static/`.

## Разработка

```sh
pnpm install
pnpm run lint:css
pnpm run format:check
pnpm run typecheck
```

`pnpm run lint:css:fix` применяет правила `stylelint-config-clean-order` для порядка свойств и пустых строк между их группами. `pnpm run format` форматирует файлы через Prettier.

Husky запускает Stylelint перед коммитом и проверяет сообщение через Commitlint по правилам Conventional Commits.

Для нового элемента создайте отдельный CSS-файл в `src/reset` и добавьте импорт в `src/reset/global-reset.css`. Используйте селекторы с низкой специфичностью, чтобы стили приложения могли переопределять сброс.
