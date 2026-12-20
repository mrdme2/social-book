# Social Book

Лента постов на React и Redux Toolkit: создание, редактирование и удаление постов, комментарии и модальное подтверждение удаления.

Макет: [Social Book в Figma](https://www.figma.com/design/p4jDYcwJRsEVhOIxcIeWQ/Social-Book?node-id=1-4)

## Демо

- Репозиторий: [github.com/mrdme2/social-book](https://github.com/mrdme2/social-book)
- GitHub Pages: [mrdme2.github.io/social-book](https://mrdme2.github.io/social-book/)

## Стек

- React 19 + TypeScript
- Redux Toolkit (`configureStore`, `createAction`, `createReducer`, `createEntityAdapter`)
- Vite
- CSS (адаптивная вёрстка)

## Запуск

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
npm run preview
```

## Возможности

- Добавление поста через форму «Новый пост ...»
- Просмотр количества комментариев
- Раскрытие комментариев («Комментировать» / «Скрыть»)
- Добавление и удаление комментариев
- Редактирование поста («Изменить» → «Сохранить» / «Отмена»)
- Удаление поста и комментария через модальное окно («Подтвердить» / «Закрыть»)

## Архитектура хранилища

Состояние разделено на три независимых слайса:

```text
RootState
├── posts      нормализованный список постов (entity adapter)
├── comments   нормализованный список комментариев, связь через postId
└── ui         раскрытые комментарии, режим редактирования, модалка
```

Все изменения состояния идут только через action creators из `src/store/actions`. Компоненты не мутируют store напрямую.

```text
UI  →  dispatch(action)  →  reducer  →  store  →  selector  →  UI
```

### Действия

| Action | Назначение |
| --- | --- |
| `addPost` | создать пост |
| `updatePost` | сохранить текст поста |
| `deletePost` | удалить пост и связанные комментарии |
| `addComment` | добавить комментарий |
| `deleteComment` | удалить комментарий |
| `toggleComments` | показать / скрыть комментарии |
| `startEditPost` / `cancelEditPost` | режим редактирования |
| `openDeleteModal` / `closeModal` | модальное окно |
| `confirmDelete` | thunk: удаляет сущность и закрывает модалку |

### Паттерн приложения

- **Flux / Redux:** однонаправленный поток данных
- **Container / Presentational:** UI-компоненты (`Button`, `TextField`) получают данные и колбэки, контейнеры (`PostCard`, `PostList`, `ConfirmModal`) работают со store через typed hooks
- **Normalized state:** посты и комментарии хранятся отдельно, без вложенных массивов в постах
- **Selectors:** производные данные (количество комментариев, текст модалки) считаются в селекторах, а не в компонентах
