# План развития bx-rest

| Раздел | Статус |
| --- | --- |
| [1. Проверки на портале](#1-проверки-на-портале) | Нужен тестовый портал |
| [2. Проверка методов в демо](#2-проверка-методов-в-демо) | Повторный прогон и расширение сценариев |
| [3. Клиент Push & Pull](#3-клиент-push--pull) | Нужно решение после проверки на портале |
| [4. Учёт времени в задачах](#4-учёт-времени-в-задачах) | Предложения, меняют поведение |
| [5. Отложено](#5-отложено) | Публичный batch и сверка типов |
| [6. Без решения](#6-без-решения) | Открытые вопросы |

## 1. Проверки на портале

Нужен тестовый портал с вебхуком и приложением с OAuth-токеном.

| Что проверить | Зачем |
| --- | --- |
| `getListByIDTask` для задачи с более чем 50 записями времени | Проверить `result_total` и полноту списка на портале |
| `getByInterval` с текущим форматом даты и с ISO 8601 | Сравнить результаты фильтрации. См. [учёт времени](#4-учёт-времени-в-задачах) |
| Пагинация `booking.v1.booking.list`, `crm.calllist.list`, `sale.propertyGroup.list`, `tasks.task.history.list` | Проверить на портале `total` и переход по `start`. Для методов с подтверждённой пагинацией подключить `pagNav` и обновить [list-pagination.spec.ts](projects/bx-rest/src/rest/list-pagination.spec.ts) |
| Код ошибки `ERROR_ELEMENT_ALREADY_EXISTS` у `lists.element.add` | На него `startProcFormNewsFeed` повторяет запрос с новым `ELEMENT_CODE`. Код взят из документации |
| `.resAll()` у `im.dialog.users.list`, `im.recent.list`, `biconnector.dataset.list`, `mail.message.list`, `note.collection.list` | Проверить шаг страницы и перекрытие записей в `im.*`, размер страницы `biconnector` и обход до последней страницы. [Стратегии пагинации](projects/bx-rest/src/services/navvy/sequential-navs.ts) |
| REST v3 через вебхук и OAuth | Проверить адрес `rest/api/` и ответы `mail.mailbox.list`, `main.eventlog.list`, `timeman.record.list`, `tasks.task.field.list`, `tasks.task.result.add`, `tasks.task.access.field.*` и `tasks.task.file.field.*`. [Список методов REST v3](projects/bx-rest/src/rest/rest-v3-methods.spec.ts) |

### Ответы для ручной проверки

Сверка со справочником от 2026-12-08. Для `im.v2.Chat.Bot.sendContext` описаны параметры и событие. Для остальных методов в таблице не найдены страницы с контрактами ответа.

На тестовом портале зафиксировать способ авторизации, версию REST, HTTP-статус и тело ответа через `.resVanilla()`. В успешном ответе проверить наличие и тип `result`, включая `null` и пустой ответ. По подтверждённым примерам уточнить типы и добавить фикстуры.

| REST-метод | Что проверить |
| --- | --- |
| `im.v2.Chat.Bot.sendContext` | Передать тестовый `context` в диалоге с ботом. Зафиксировать ответ самого вызова и отдельно проверить доставку `ONIMBOTV2CONTEXTGET`. В SDK тип результата — `unknown`. [Обёртка](projects/bx-rest/src/request-navvy/im/v2/chat/bot.ts), [документация](https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bot-context.html#js-api) |
| `pull.config.get` | Сверить поля конфигурации через вебхук и из приложения с OAuth. Текущий тип взят из JS SDK. После подтверждения снять `@experimental`. [Обёртка](projects/bx-rest/src/request-navvy/pull/config.ts#L20) |
| `pull.channel.public.get` | Сверить поля публичного канала, подписи и времени жизни с текущим типом и маппером. [Обёртка](projects/bx-rest/src/request-navvy/pull/channel/public.ts) |
| `socialnetwork.api.contentView.set` | Отметить тестовый элемент Ленты новостей как просмотренный. Проверить регистр `SUCCESS`, тип значения и расположение поля в ответе. [Обёртка](projects/bx-rest/src/request-navvy/socialnetwork/api/contentview.ts) |
| `socialnetwork.api.liveFeed.blogPost.important.vote` | Отметить тестовое важное сообщение как прочитанное. Сверить исходное значение `success` с преобразованием в `boolean`. [Обёртка](projects/bx-rest/src/request-navvy/socialnetwork/api/livefeed/blogpost/important.ts) |
| `task.commentitem.getmanifest` | Проверить доступность метода для старых комментариев задач и структуру списка операций. [Обёртка](projects/bx-rest/src/request-navvy/task/commentitem.ts#L94) |
| `task.commentitem.isactionallowed` | Для тестового комментария проверить ответ при разрешённом и запрещённом действии. SDK ожидает `boolean`. [Обёртка](projects/bx-rest/src/request-navvy/task/commentitem.ts#L101) |

## 2. Проверка методов в демо

- Повторить прогон вкладки «Проверка методов» в Angular на тестовом портале. Разобрать ошибки мапперов и `ERROR_METHOD_NOT_FOUND` по выгрузке CSV или JSON. [Компонент](projects/demo-angular/src/app/method-check/method-check.component.ts)
- Заполнить обязательные параметры для методов чтения, которые всё ещё пропускаются или возвращают `ERROR_ARGUMENT`. [Реестр параметров](projects/demo-shared/src/methodCheck/read-methods.ts)
- Добавить сценарии для операций записи без сценария и для методов вне фаз чтения, добавления, изменения и удаления, например `set`, `bind`, `upload` и `send`. [Сценарии](projects/demo-shared/src/methodCheck/scenarios.ts)
- Добавить отдельную проверку `.resAll()` с ограничением числа запросов.
- Добавить вкладку проверки методов в demo-vue и demo-react на общей логике из [demo-shared](projects/demo-shared/src/methodCheck).

## 3. Клиент Push & Pull

После [проверки ответов Push & Pull на портале](#ответы-для-ручной-проверки) решить, нужен ли клиент в bx-rest.

- Собственный клиент с `Observable` для событий, WebSocket и резервным long polling. Сверить протокол и переподключение с порталом. [Справочник Bitrix24](https://apidocs.bitrix24.com/settings/interactivity/custom-push-and-pull-client.html)
- Обёртка над `PullClient` из b24jssdk. Проверить, можно ли подключить его отдельно, и оценить размер сборки и лицензию. [Код PullClient](https://github.com/bitrix24/b24jssdk/tree/main/packages/jssdk/src/pullClient)

## 4. Учёт времени в задачах

- Убрать повторные `user.current` и `tasks.task.getaccess` в `add()` и повторную проверку чтения в `del()`. Объединить общую логику проверок прав и добавить тесты на число запросов. [Обёртка](projects/bx-rest/src/request-navvy/task/operation/elapseditem.ts)
- Решить, нужна ли отдельная ошибка при отсутствии текущего пользователя вместо `No permission to read the task`. Согласовать контракт `checkPermissionAddElapsedTimeToTask()` для этого случая.
- Перевести фильтр дат `getByInterval()` на `toISOStringWithTimezone()`, если [проверка на портале](#1-проверки-на-портале) подтвердит поддержку ISO 8601 со смещением. [Форматирование даты](projects/bx-rest/src/services/base.ts#L295)
- Решить, нужен ли кэш проверенных прав для `add()` и `update()`. Если нужен, хранить его в памяти клиента. Иначе убрать TODO из [обёртки](projects/bx-rest/src/request-navvy/task/operation/elapseditem.ts).

## 5. Отложено

- Решить, нужен ли публичный `batch()` у `BXRestNavvy`. [Заготовка](projects/bx-rest/src/rest/navvy.ts#L201)
- Продолжить сверку параметров и ответов по методам, которые ещё не проверены. Контракты, требующие подтверждения на живом портале, вынесены в [ручные проверки](#ответы-для-ручной-проверки).

## 6. Без решения

- **Сборка.** Оценить замену ng-packagr и Angular 18 на tsup или аналог. При переходе добавить прямую dev-зависимость от `esbuild` для [проверки размера пакета](scripts/check-package.mjs).
- **Ошибки в `.res()`.** Решить, менять ли умолчание `throwOnApiError` в мажорной версии, чтобы ошибки Bitrix в ответах HTTP 2xx попадали в обработчик ошибок.
- **Единообразие API.** Решить, как согласовать имена `sonet_group`, `socialNetWork`, `del` и `delete`, `map/im/gialog`, `getOfCreate…` и `startProcForm…`.
- **Обработка значений и авторизации.** Решить, как обрабатывать исключения из `auth.source()`, повторную запись `sessid` в `localStorage`, ошибки в элементах списков при преобразовании `toBool` и `toDate` и результат `toNum(null)`. Уточнить комментарий к `parseDateHeuristically()` о порядке дня и месяца. [Авторизация](projects/bx-rest/src/services/http/sessionKey.ts) · [Преобразования](projects/bx-rest/src/services/base.ts)
- **Зависимости демо и сборки.** Перепроверить результаты аудита и обновить зависимости с подтверждёнными уязвимостями.
- **Методы в обеих версиях REST.** Решить, вводить ли отдельные обёртки REST v3 или менять версию в мажорном выпуске. Вопрос касается, например, `tasks.task.get`, `crm.activity.list` и `catalog.price.add`, у которых в REST v3 другие параметры и ответы. [Текущий список REST v3](projects/bx-rest/src/rest/rest-v3-methods.spec.ts)
- **Документация.** Решить, выносить ли справочные части про `BXRestFrame`, авторизацию и middleware в `docs/`. Уточнить пункт о получении токена в [планах README](README.md#планы-на-будущее) с учётом `BXRestFrame.getAuth()` и `auth.refresh`.
