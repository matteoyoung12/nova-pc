# NOVAPC

React-клиент находится в `client/src`. Компоненты пишем в `.tsx`, хуки, сервисы и типы — в `.ts`. После `npm ci` запустите `npm run typecheck` для проверки типов. Команда `npm run build` запускает эту проверку перед сборкой сайта.

## Git Flow

Рабочая ветка проекта — `develop`. В `main` попадают готовые релизы. GitHub Pages публикует сайт при обновлении `main`.

| Ветка | Откуда создать | Куда влить |
| --- | --- | --- |
| `feature/*`, `bugfix/*` | `develop` | `develop` |
| `release/*` | `develop` | `main` и `develop` |
| `hotfix/*` | `main` | `main` и `develop` |

### Настройка после клонирования

Если установлен Git Flow (AVH), выполните из свежего клона:

```bash
git switch --track origin/develop
git flow init --defaults --tag v
```

### Обычная задача

```bash
git switch develop
git pull --ff-only
git flow feature start catalog-filters
```

После коммита опубликуйте ветку через `git flow feature publish catalog-filters` и откройте pull request в `develop`. Для исправлений в разработке используйте `git flow bugfix`.

### Релиз

Сначала обновите локальные `main` и `develop` из `origin` через `git pull --ff-only` в каждой ветке. Затем создайте ветку релиза (здесь `1.1.0` — пример номера):

```bash
git flow release start 1.1.0
npm ci
npm test
npm run build
```

После проверки и коммита релизных правок завершите релиз и отправьте обе ветки и тег:

```bash
git flow release finish 1.1.0
git push --atomic origin main develop v1.1.0
```

Для срочного исправления опубликованного сайта используйте `git flow hotfix start` и `git flow hotfix finish` с новым номером версии. После завершения отправьте `main`, `develop` и соответствующий тег.
