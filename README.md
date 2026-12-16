# Никита Галкин — сайт-резюме

Статическое портфолио на Astro. Русская версия открывается с главной, английская с `/en/`. React используется для переключения кейсов координации на странице Out of Bounds.

## Локальный запуск

Понадобится Node.js 24.

```sh
npm ci
npm run dev
```

Для проверки собранного сайта выполните `npm run build` и `npm run preview`. Готовые файлы находятся в `dist/`.

## Содержание

- Тексты обоих языков, проекты и показатели команды находятся в `src/content.js`.
- Контакты находятся в `src/site.js`.
- Иллюстрация на главной находится в `public/orbital-terrain.webp`. Это отдельная концепт-иллюстрация для сайта.

Перед публикацией проверьте контактные данные, текущий статус инди-проекта и формулировки коммерческого опыта. Для добавления рабочих скриншотов, кода, материалов заказчика или подробностей внутреннего инструмента сначала уточните, что разрешено раскрывать.

## GitHub Pages

1. Создайте отдельный публичный репозиторий. Имя `<login>.github.io` даёт адрес `https://<login>.github.io/`. Репозиторий с другим именем будет опубликован по адресу `https://<login>.github.io/<repository>/`.
2. Загрузите файлы проекта в корень ветки `main`, включая `.github/workflows/pages.yml` и `package-lock.json`.
3. В **Settings → Pages → Build and deployment → Source** выберите **GitHub Actions**.
4. В **Actions → Publish portfolio** запустите workflow вручную. Последующие обновления `main` будут запускать публикацию автоматически. Workflow получит домен и путь репозитория из настроек Pages.
5. Проверьте главную, прямую ссылку на один из кейсов и переключение языка на странице кейса.

Если нужен другой хостинг статических файлов, туда можно загрузить содержимое `dist/` после локальной сборки. Для публикации в подпапке задайте `PAGES_BASE` при сборке, например `/portfolio`.

## Иллюстрация

Концепт для главной сгенерирован встроенным инструментом ImageGen. [Файл иллюстрации](public/orbital-terrain.webp).

<details>
<summary>Промпт</summary>

Stylized concept, editorial 3D illustration for a modern Unreal Engine developer's portfolio. Wide landscape 3:2 crop. An original low-poly wireframe orbital terrain with a single massive fractured basalt monolith rising out of a dark rocky alien plain, tilted perspective, tiny luminous acid chartreuse green wireframe edges and orbital survey lines tracing the rock and near terrain, studio render quality. Make the monolith on the right half, left stays near-black with atmospheric contrast, substantial dark matte negative space around the subject, shadows and sharp moss-green highlights. Palette charcoal black, desaturated forest tones and lime only. Sophisticated game engine viewport meets art-book cover. No text, numbers, UI chrome, typography, people, brands, signatures or recognizable game assets. This is illustrative visual identity only, not a game screenshot.

</details>
