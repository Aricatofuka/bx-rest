<!-- This file is generated from projects/bx-rest/CHANGELOG.md by `npm run sync-changelog`. Do not edit directly. -->

# Changelog

Все заметные изменения пакета `bx-rest` фиксируются в этом файле.

Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.0.0/),
версионирование — на [Semantic Versioning](https://semver.org/lang/ru/).
История до версии 1.0.0 здесь не восстанавливалась — смотрите `git log` для
более ранних изменений.

## [1.9.3] - 2026-12-01

### Fixed

- Уточнены обязательные параметры запросов для методов CRM, задач, Sale и других разделов.
- Проверка методов в Angular передаёт обязательные параметры через типизированный реестр; параметры портала можно переопределить в `environment.ts`.

## [1.9.2] - 2026-11-30

### Fixed

- Уточнены типы параметров и ответов методов `user.*` по документации Bitrix24.
- Добавлен общий тип направления сортировки с поддержкой верхнего и нижнего регистра.

## [1.9.0] - 2026-11-16

### Added

- `.resAllWithProgress()` у всех запросов, у которых есть `.resAll()`. Обход
  тот же, но о ходе загрузки сообщают события:
  - `progress` — после каждого HTTP-ответа: первой страницы, каждого запроса
    `batch`, каждой страницы при обходе по одной. В `items` — записи этого
    ответа в той же форме, что результат `.resAll()`, уже после маппера; в
    `loaded` — сколько записей получено; в `total` — сколько их всего по ответу
    Bitrix или `undefined`, если метод общего числа не отдаёт;
  - `done` — один раз в конце, `result` — то же, что отдаёт `.resAll()`.

  Тип события — `BXRestResAllEvent<R>` из `bx-rest`, где `R` — тип результата
  `.resAll()`. Ошибки, отмена, `withHeaders()` и порядок запросов — как у
  `.resAll()`. Подробнее — в разделе README «Ход загрузки».

## [1.8.0] - 2026-11-13

### Added

- `.resAll()` у 16 списочных методов, которые листаются не через `start`.
  Список и правила обхода сверены с документацией Bitrix24, на живом портале
  не проверялись.
  - `OFFSET`/`LIMIT` с `total` в ответе: `im.dialog.users.list`,
    `im.department.colleagues.list`, `im.search.chat.list`,
    `im.search.department.list`, `im.search.user.list`. Как и у методов со
    `start`, остальные страницы уходят пакетами через `batch`.
  - Без `total`, по одной странице: `im.recent.list` и `imbot.v2.Bot.list`
    (по флагу следующей страницы), `sign.b2e.company.provider.list` и
    `biconnector.{connector,dataset,source}.list` (до неполной страницы),
    `mail.mailbox.list`, `mail.message.list`, `main.eventlog.list` и
    `timeman.record.list` (объект `pagination` REST v3),
    `note.collection.list` (курсор REST v3).

  Размер страницы `.resAll()` передаёт явно: из запроса, а без него — умолчание
  метода. Больше, чем принимает метод, он не просит. `.res()` у этих методов
  отдаёт одну страницу, как раньше. Подробнее — в разделе README «Режимы
  результата».
- `Navvy.pagNavOffset()`, `Navvy.pagNavSequential()` и
  `Navvy.pagNavSequentialV3()` — пагинация для своих методов, которые
  листаются по смещению с `total` или по одной странице. Типы настроек
  обхода: `BXRestOffsetNav` и `BXRestSequentialNav`.

### Changed

- Тип результата `im.dialog.users.list` исправлен на массив участников, а тип
  результата `im.search.user.list` — на объект, где ключ — идентификатор
  пользователя. Так их и отдаёт портал. Тип результата
  `sign.b2e.company.provider.list` исправлен на массив.
- Типы параметров: `im.dialog.users.list` принимает `LIMIT`, `OFFSET` и
  `LAST_ID`, а `SKIP_EXTERNAL` и `SKIP_EXTERNAL_EXCEPT_TYPES` в нём
  необязательны; `im.recent.list` принимает `OFFSET` и `LIMIT`. В типе
  результата `im.recent.list` появились поля `hasMore` и `hasMorePages`.

### Fixed

- `im.dialog.users.list().res()` на любой успешный ответ завершался ошибкой
  `Wrong date format`. Портал отдаёт в `result` массив участников, а маппер
  ждал одного участника и искал поле `last_activity_date` у самого массива.
  Поля там нет, и преобразование даты падало. Теперь маппер преобразует даты
  у каждого участника.
- Методы, которые есть только в REST v3, уходят на его адрес `rest/api/`.
  По старому адресу портал на них отвечает `ERROR_METHOD_NOT_FOUND`:
  - `main.eventlog.{get,list,tail}` и `main.eventlog.field.{get,list}`;
  - `timeman.record.list` и `timeman.record.field.{get,list}`;
  - `tasks.task.access.get`, `tasks.task.chat.message.send`,
    `tasks.task.chat.message.field.{get,list}`, `tasks.task.field.{get,list}`,
    `tasks.task.file.attach`,
    `tasks.task.result.{add,addfromchatmessage,delete,update}`;
  - `tasks.task.access.field.{get,list}` и `tasks.task.file.field.{get,list}`:
    в документации их нет, но названы они по правилам REST v3.

  `tasks.task.result.list`, `addFromComment` и `deleteFromComment` есть в
  старой версии и остались там.
- Адрес методов REST v3 при подключении через вебхук. Раньше `api/`
  дописывался в конец адреса вебхука, и запрос уходил на
  `rest/1/CODE/api/<метод>`. Теперь `api/` встаёт сразу после `rest/`:
  `rest/api/1/CODE/<метод>`, как в документации. У приложения адрес не
  изменился: `rest/api/<метод>`.

## [1.7.0] - 2026-11-11

### Added

- `.resAll()` у 59 списочных методов, которые листаются через `start`:
  `catalog.*.list` (25 методов), `sale.*.list` (20),
  `documentgenerator.{document,numerator,role,template}.list`,
  `booking.v1.resource.list`, `booking.v1.resourcetype.list`,
  `crm.activity.list`, `crm.item.productrow.list`, `crm.orderentity.list`,
  `crm.stagehistory.list`, `crm.timeline.bindings.list`,
  `crm.requisite.link.list`, `crm.deal.recurring.list` и `userfieldtype.list`.
  Список сверен с документацией Bitrix24. `.res()` у этих методов не
  изменился. Если `result` метода — объект со списком под ключом, как у
  `catalog.product.list` (`{ products: [...] }`), `.resAll()` отдаёт такой же
  объект, где под ключом собраны записи всех страниц. Подробнее — в разделе
  README «Режимы результата».
- `Navvy.pagNavKeyed()` и класс `NavvyPagNavKeyed` — пагинация для своих
  методов, у которых `result` — объект со списком под ключом.
- `pull.application.event.add()` — событие в канал приложения, и
  `pull.application.push.add()` — push-уведомление в мобильное приложение.
  Типы параметров: `iBXRestParamPullApplicationEventAdd`,
  `iBXRestParamPullApplicationPushAdd`.
- `pull.application.config.get()` и `pull.config.get()` принимают
  необязательные параметры `CACHE` и `REOPEN` (тип `iBXRestParamPullConfigGet`).
  В типах ответа появились поля `exp`, `clientId` и `jwt`. Подробнее — в
  разделе README «Push & Pull».
- Настройка `logRequests` — журнал запросов: функция получает запись о каждом
  HTTP-запросе (метод, адрес, длительность, статус, код ошибки Bitrix). Тип
  записи `BXRestRequestLogEntry`. Адрес в записи не маскируется. Подробнее — в
  разделе README «Журнал запросов».
- Настройка `transport: 'fetch'` — отправка запросов через глобальный `fetch`
  вместо axios. Ответ не 2xx приходит ошибкой `BXRestHttpError` с полем
  `response: { status, data }`. Подробнее — в разделе README «Транспорт fetch».
- `new Navvy(settings)` и `new BXRestRequest(settings)` — свои настройки, как у
  `new BXRestNavvy(settings)`. Без аргумента оба работают с глобальными
  `BXRestSettings`, как раньше.

### Changed

- Тип результата `.res()` у `crm.item.productrow.list`, `crm.orderentity.list`
  и `crm.stagehistory.list` исправлен на объект: `{ productRows }`,
  `{ orderEntity }` и `{ items }`. Раньше тип обещал массив, хотя портал
  отдаёт объект, и само значение не изменилось. Код, который работал с
  результатом как с массивом, перестанет компилироваться: во время выполнения
  он и раньше не работал.
- Тип результата `userfieldtype.list().res()` исправлен на массив: портал
  отдаёт массив.
- Типы параметров `crm.timeline.bindings.list` и `crm.requisite.link.list`
  принимают `start`.
- В сырых типах ответа `iBXRestPullConfigGetHttp` и
  `iBXRestPullApplicationConfigGetHttp` поле `publicChannels` может быть
  `false`: так портал отвечает при версии сервера Push & Pull ниже 4. После
  маппера `.res()` такое значение становится пустым объектом.

### Fixed

- `task.elapsedItem.operation.getListByIDTask()` загружает все записи каждой
  задачи. Раньше метод запрашивал одну страницу с `nPageSize: 99999`, а по
  документации портал отдаёт не больше 50 записей на страницу, поэтому у
  задачи с большим числом записей часть могла пропасть без ошибки. Теперь
  первые страницы всех задач уходят одним batch, как раньше, а остальные
  страницы догружаются только для задач, где записей больше 50.
- Публичное поле `pull.channel.public.url.get` указывало на `log.blogpost.add`.
  Теперь там `pull.channel.public.get`, сам запрос и раньше шёл на этот метод.
- Мапперы `pull.application.config.get()` и `pull.config.get()` больше не
  падают с `TypeError`, если в ответе нет `publicChannels` или одного из
  каналов, и с `Wrong date format`, если в ответе `pull.config.get` нет
  `serverTime`.

## [1.6.0] - 2026-11-10

### Added

- Клиент со своими настройками: `new BXRestNavvy(settings)`. Все запросы
  такого клиента идут на его портал с его токеном, продление авторизации у
  него своё, а `BXRestSettings` на него не влияют. Так в одном процессе можно
  работать с несколькими порталами. `new BXRestNavvy()` без аргумента
  работает с глобальными `BXRestSettings`, как раньше. Подробнее — в разделе
  README «Несколько порталов».
- Настройки `retryOnQueryLimit`, `timeout` и `throttle` — в `BXRestSettings`
  или у клиента `new BXRestNavvy(settings)`. `retryOnQueryLimit` повторяет
  запрос при `QUERY_LIMIT_EXCEEDED` с растущей паузой, `timeout` отменяет
  запрос, который идёт дольше заданного времени, с ошибкой
  `BXRestTimeoutError`, `throttle` пропускает не больше N запросов в секунду.
  `true` включает значения по умолчанию: 3 попытки с паузой от 1000 мс,
  60 000 мс и 2 запроса в секунду. Пока настройки не заданы, запросы идут как
  раньше. Подробнее — в разделе README «Повтор, таймаут и очередь запросов».
- Настройка `middleware` — свои функции, через которые проходит каждый
  запрос: логирование, подмена заголовков, свой транспорт вместо axios. Типы
  `BXRestMiddleware`, `BXRestRequestConfig` и `BXRestSend` экспортируются из
  `bx-rest`. Подробнее — в разделе README «Свои middleware».

### Changed

- Отписка до ответа теперь отменяет HTTP-запрос, как у `HttpClient` в
  Angular. Раньше запрос доходил до конца, а ответ отбрасывался. На
  `firstValueFrom` и обычную подписку это не влияет: они отписываются после
  ответа. Отменяются запросы, которые обрывают `switchMap`, `takeUntil`,
  `timeout` из RxJS или явный `unsubscribe()`. Отмена не откатывает то, что
  портал уже успел сделать.
- Один экземпляр axios на клиента: он создаётся только при первом запросе. 
  Создание объекта запроса стало примерно в 100 раз быстрее (10,7 → 0,15 мкс), 
  при `new BXRestNavvy()` — вдвое.
- Ошибки HTTP библиотека узнаёт по полю `response: { status, data }`, а не
  через `axios.isAxiosError`. Для ошибок axios ничего не меняется, а
  `isBXRestAuthError` и `BXRestApiError` теперь работают и с ошибками своего
  транспорта такой же формы.
- `bizProc.startProcFormNewsFeed()`: если портал вернул ошибку Bitrix при
  создании элемента списка в ответе 2xx, вызов завершается ошибкой
  `BXRestApiError` с кодом и описанием ошибки. Раньше в этом случае приходила
  общая ошибка `Не удалось запустить бизнес процесс`. Ошибки со статусом не 2xx
  и раньше приходили как `BXRestApiError`.
- Ошибки, которые библиотека создаёт сама, теперь на английском, как и
  остальные её сообщения (`SessionKeyError`, `BXRestTimeoutError`, ошибки
  разбора значений). Это ошибки `bizProc.startProcFormNewsFeed()`,
  `disk.operation.*` и `task.elapsedItem.operation.*`. Код, который
  сравнивает `err.message` с русским текстом, нужно обновить. Ошибки Bitrix
  (`BXRestApiError`) приходят с текстом портала, как и раньше.

### Removed

- У `BXRestRequest` удалены публичные члены, которые библиотека не
  использовала: `defSettings`, `getHttpParamsPost()`, `sliceArrayIntoChunks()`
  и `removingMultipleSlashes()`. Они достались от внутреннего базового класса
  и запросы не отправляли. `post()`, `get()`, `httpPost()` и `httpGet()` не
  изменились. Код, который обращался к удалённым членам, перестанет
  компилироваться.
- Из `bx-rest/services/navvy` удалён абстрактный класс `NavvySupport`:
  библиотека его не использовала. Тип `ReturnTypeNavvy` остался.
- Из `bx-rest` удалён класс `HttpNavvyServices` вместе с его типами
  `iBXRestParams` и `iBXRestAnswers`. Он отправлял запросы с типами для
  небольшого набора методов, сама библиотека его не использовала, а в README
  он не описан. Вместо него используйте `BXRestNavvy` или
  `BXRestRequest.post()`.
- Из исходников удалены 63 модуля, недостижимых из точек входа пакета (старый
  слой `request/*`, `rest/base`, `functions/errorHandler`, `isDate`, `isEqual`,
  `isValidDate`, `serializeJavascript`, `services/permission` и другие), и
  закомментированный код. Файлы 52 из них (`.d.ts` и `esm2022/*.mjs`) лежали в
  пакете, но ни основной бандл, ни `exports` их не подключали, поэтому через
  `import` из `bx-rest` и его подпутей они были недоступны. Из пакета удалено
  104 файла. Затронуть это может только код, который импортировал типы по
  внутреннему пути вроде `bx-rest/request/...` при `moduleResolution: "node"`.

### Fixed

- Проверка типов под `moduleResolution: "nodenext"` или `"node16"` с
  `skipLibCheck: false` больше не падает с ошибкой TS1479 в
  `typification/rest/calendar/event/get.d.ts`. Типы `countries-and-timezones`
  теперь подключаются через `resolution-mode: 'import'`: ветка `require` этого
  пакета указывает на несуществующий файл типов. Сами типы не изменились, код
  пакета тоже. В режиме `bundler` (Angular, Vite, webpack) ошибки не было.
- `bizProc.startProcFormNewsFeed()` создаёт `ELEMENT_CODE` из префикса
  `bx_rest_` и 128 случайных бит (`crypto.getRandomValues`). Раньше код
  собирался из префикса другого приложения `trace_studio_`, времени и
  `Math.random()`. Если портал отвечает, что такой код уже занят
  (`ERROR_ELEMENT_ALREADY_EXISTS`), вызов создаёт новый код и повторяет
  запрос, всего до трёх попыток.
- `disk.operation.getOfCreateRootFolderApp()` и
  `getOfCreateRootContentFolderApp()`: если не удалось получить хранилище
  приложения, ошибка теперь так и называется — `Could not get the app
  storage`. Раньше в ней был чужой текст про учёт времени: `Отсутствуют права
  добавление записи затраченного времени`.

## [1.5.1] - 2026-11-05

### Added

- Типы `iBXRestSettings` и `BXRestApiErrorDetails` экспортируются из `bx-rest`,
  а `iBXRestSettings` — ещё и из `bx-rest/typification/settings`, где его раньше
  не было. Новый подпуть `bx-rest/typification/batch` — типы `batch`.

### Changed

- `.resAll()` теперь завершается ошибкой `BXRestApiError`, если любая страница
  внутри batch-запроса вернула ошибку (`result_error`) или сам batch-запрос
  вернул ошибку в теле ответа 2xx. Раньше такие страницы молча пропускались, и
  вызывающий код получал неполный список как полный. Код, который рассчитывал
  на частичный результат, должен обрабатывать ошибку.
- `iBXRestUser.DATE_REGISTER` и `iBXRestUser.PERSONAL_BIRTHDAY` стали
  необязательными: см. исправление `user.get` ниже. Код, который обращается к
  этим полям без проверки, перестанет компилироваться в режиме `strict`.
- Отписка от `.resAll()` останавливает запрос оставшихся страниц. Уже
  отправленный HTTP-запрос не отменяется. `.resAll()` по-прежнему кэширует
  завершённый результат там, где делал это раньше.
- `.resAll()` у всех видов пагинации отправляет batch-запросы по 50 команд.
  Раньше `pagNavResultKeyObject` отправлял отдельный batch на каждую страницу.

### Fixed

- `.resAll()` у `pagNavWithUselessKey` (`lists.field.get`) складывал страницы
  после первой под числовые ключи вместо объединения полей, а без своего `map`
  накапливал результат между запусками одного и того же объекта запроса.
- `.resAll()` падал с `RangeError: Maximum call stack size exceeded` на списках
  примерно от 124 тысяч записей.
- `.resAll()` у `pagNav` при нескольких одновременных подписчиках мог отдавать
  записи по два раза: подписчики делили один массив результата.
- `.resAll()` учитывает параметры запроса: при заданном `start` страница больше
  не запрашивается повторно, а `alterPagNav` при `nPageSize` меньше 50 загружает
  все страницы — раньше он отдавал только часть записей.
- `.resAll()` у `pagNavTasks`, `pagNavWithUselessKey` и `alterPagNav` не
  запрашивает лишнюю пустую страницу, если число записей кратно размеру страницы.
- Ответ 2xx не от Bitrix (например, HTML-страница входа от прокси) больше не даёт
  `TypeError: Cannot use 'in' operator...`: `.res()` и `.resAll()` завершаются
  обычным `Error` с названием метода. Пустое тело `.res()` по-прежнему отдаёт как
  `undefined`, а `.resAll()` завершается той же ошибкой.
- `isBXRestAnswerSuccess()` и `BXRestMapResult()` падали с `TypeError`, если им
  передавали не объект.
- `BXRestRequest.get()`:
  - вложенные параметры уходили как `filter=[object Object]`, а массивы — как
    `select=ID,TITLE`. Теперь они сериализуются так же, как в POST;
  - при `auth.key: 'OAuth2'` токен попадал в адрес запроса как `OAuth2=...`.
    Теперь он не отправляется, как и в POST.
- `BXRestSettings.withCredentials` не действовал на запросы `.get()` и на
  POST-запросы при `auth.key: 'sessid'`.
- `toDate()` превращал несуществующие даты в соседние (`31.02.2026` — в 3 марта).
  Теперь это ошибка `Wrong date format`, как и у других неверных дат.
- `user.get`, `user.current` и другие методы с тем же маппером: пустой
  `PERSONAL_BIRTHDAY` давал `Invalid Date`, а ответ без `DATE_REGISTER` или
  `PERSONAL_BIRTHDAY` завершал весь запрос ошибкой. Теперь в этих случаях поле
  равно `undefined`.
- `bizProc.startProcFormNewsFeed()` заменял текущей датой любую переданную строку
  `DATE_CREATE` и падал с `TypeError`, если передать `Date`.
- `task.elapsedItem.operation.getListByIDTask([])` завершался без значения, и
  `firstValueFrom` падал с `EmptyError`. Теперь пустой список задач даёт `[]` без
  запроса. В ошибке `operation.add()` исправлен текст: «Отсутствуют права на
  добавление записи затраченного времени».
- `new BXRestMap().disk` возвращал класс запросов вместо маппера, а
  `.task.commentItem`, `.task.elapsedItem`, `.task.stages`, `.tasks.task` и
  `.tasks.task.result` были недоступны.
- Импорт одного класса больше не тянет в бандл всю библиотеку: `BXRestFrame` без
  остальной библиотеки весит около 8 КБ вместо 117 КБ. Мешали статический
  инициализатор и декораторы, которые выполнялись при загрузке модуля. В
  результате убрано статическое поле `BXRestNavvyPullConfig.public` — оно нигде не
  использовалось, а сам класс не экспортируется.

### Security

- `.res()` и `.resAll()` больше не пишут ошибки запроса в `console.error`:
  в `AxiosError` лежит конфигурация запроса с токеном авторизации, и он мог
  попасть в журналы браузера и системы сбора ошибок. Ошибка по-прежнему приходит
  подписчику. Токен остаётся в `cause.config` у `BXRestApiError` — не логируйте
  и не отправляйте `cause` целиком.
- Минимальная версия `axios` поднята до 1.21.0: в версиях до 1.19.0 включительно
  есть уязвимости высокой степени. В `package-lock.json` также обновлён
  `follow-redirects` до 1.16.2.

## [1.5.0] - 2026-11-02

### Added

- Типы для универсальных методов CRM, раньше здесь было `Record<string, unknown>`:
  - теперь `iBXRestCrmItem` — элемент в `crm.item.list`, с ответом `iBXRestCrmItemResult`
    и в `crm.item.add`, `crm.item.get`, `crm.item.update`. Описаны поля, общие
    для типов объектов; `parentId<entityTypeId>` и `ufCrm...` доступны по индексу.
    В `crm.item.list` при заданном `select` поле `id` приходит, только если
    указано в нём, поэтому там оно необязательное;
  - `iBXRestCrmItemField`, `iBXRestCrmItemFieldType`,
    `iBXRestCrmItemFieldSettings` и `iBXRestCrmItemFieldsResult` — ответ
    `crm.item.fields`;
  - `iBXRestCrmType` — смарт-процесс в `crm.type.list`, а через
    `iBXRestCrmTypeResult` и в `crm.type.add`, `crm.type.get`,
    `crm.type.getByEntityTypeId`, `crm.type.update`.
- Подпуть `bx-rest/typification/crm`: типы CRM теперь можно импортировать, как и
  остальные разделы `typification`.

### Fixed

- Списки на `Navvy.pagNavResultKey` без своего `map` (`crm.item.list`,
  `crm.type.list`, `crm.category.list`, `socialnetwork.api.workgroup.list`):
  - `.resAll()` падал с `TypeError: Spread syntax requires ...iterable`, если
    записей было 50 или меньше;
  - `.res()` и `.mapForVanilla()` отдавали весь объект `{ items: [...] }`, хотя
    по типу возвращали массив. Теперь они отдают массив. Код, который читал
    `result.items` в обход типов, нужно поправить.
- То же при прямом вызове `Navvy` без своего `map`. Методов SDK это не касается,
  они передают свой `map`:
  - `Navvy.pagNavTasks`: `.resAll()` падал с тем же `TypeError`, а `.res()` и
    `.mapForVanilla()` отдавали весь объект `{ tasks: [...] }`;
  - `Navvy.pagNavResultKeyObject`: `.res()` и `.mapForVanilla()` отдавали весь
    объект `{ ключ: { id: значение } }`. Теперь они отдают массив значений.
- `crm.documentgenerator.template.list` и другие списки на
  `Navvy.pagNavResultKeyObject`: `.resAll()` падал с `EmptyError`, если записей
  было больше 50.
- `.resAll()` при ошибке Bitrix в теле ответа 2xx теперь завершается ошибкой
  `BXRestApiError` с кодом и описанием. Раньше код терялся: `pagNav` завершался
  без значения, `pagNavWithUselessKey` (`lists.field.get`) отдавал `undefined`,
  а остальные падали с `EmptyError`. Ошибки со статусом не 2xx `.resAll()`
  по-прежнему отдаёт исходной ошибкой axios.

## [1.4.0] - 2026-10-29

### Added

- Автоматическое продление авторизации — `BXRestSettings.auth.refresh`.
  Если запрос упал с ошибкой авторизации, библиотека вызывает эту функцию и
  повторяет запрос один раз, заново читая токен, адрес и заголовки из
  настроек. Работает во всех запросах: `.res()`, `.resAll()` (включая
  batch), `.resVanilla()`, `.mapForVanilla()`, `BXRestRequest.post()`/`.get()`,
  `BXRest.batch()`. Одновременно упавшие запросы ждут одно общее продление.
  Если продление упало, наружу уходит исходная ошибка запроса, а причина —
  в её поле `authRefreshError` (`getAuthRefreshError(err)`). Без
  `auth.refresh` запросы не повторяются, как и раньше.
- `isBXRestAuthError()` — условие продления по умолчанию: ошибка Bitrix
  `expired_token` или `invalid_token`, либо ответ 401 без тела ошибки Bitrix
  (например, пустой 401 от бэкенд-прокси). Другие ошибки Bitrix со статусом
  401 (`insufficient_scope`, `ACCESS_DENIED`, ...) продлением не лечатся и не
  повторяются. Условие переопределяется через `auth.isAuthError`.
- `BXRestFrame` — команды порталу из iframe приложения без подключения
  BX24.js: те же команды и имена, что у BX24.js, но с промисами вместо
  колбэков. Данные запуска (`init()`), токен приложения (`getAuth()`,
  `refreshAuth()`), установка (`installFinish()`, `firstRunFinish()`), размер
  и заголовок фрейма, прокрутка и перезагрузка страницы, диалоги выбора
  сотрудников, прав доступа и объектов CRM (с отменой через `signal`),
  слайдеры (`openApplication()`, `openPath()`, `closeApplication()`),
  мессенджер (`im.*`), встраивания (`placement.info/getInterface/call/bindEvent`)
  и настройки (`userOption`, `appOption`). Ошибки — `BXRestFrameError` с
  полем `code`. Использует внутренний недокументированный протокол
  postMessage, который Bitrix24 может изменить; сверен с BX24.js от
  2022-03-17 и с ответной стороной портала — подробности в README, раздел
  «Работа в iframe без BX24.js».
- У `BXRestApiError` появилось поле `authRefreshError`.

### Changed

- Обычный `Error`, которым `.res()` завершается на ответ не от Bitrix
  (например, HTML-страницу или пустой 401 от прокси), теперь хранит исходную
  ошибку axios в `cause` — с HTTP-статусом в `cause.response.status`. Тип и
  текст ошибки прежние.

## [1.3.0] - 2026-10-28

### Added

- `BXRestSettings.headers` — статичные HTTP-заголовки, которые прикладываются
  к каждому запросу (например, `{ 'X-Bitrix-App': 'smart-process-pro' }`).
- `.withHeaders()` у Navvy-запросов — заголовки только для одного запроса,
  поверх `BXRestSettings.headers`. Действуют и на batch-запросы `.resAll()`.
  `BXRestRequest.post()`/`.get()` и `BXRest.batch()` принимают те же заголовки
  последним необязательным аргументом.
- `Content-Type` библиотека по-прежнему выставляет сама — заголовками он не
  перебивается.

## [1.2.0] - 2026-10-28

### Fixed

- `.res()` терял код и описание ошибки Bitrix, если портал отвечал со
  статусом не 2xx — а так Bitrix отдаёт большинство ошибок (`expired_token`
  — 401, `QUERY_LIMIT_EXCEEDED` — 503, `Not found` у `crm.*.get` — 400).
  Вместо `Error("AxiosError: Request failed with status code 400")` теперь
  приходит `BXRestApiError` с `error` и `error_description` — с
  `throwOnApiError` и без него. Поддерживается и формат ошибок REST v3
  (`{ error: { code, message } }`). Сетевые ошибки и ответы не от Bitrix
  (например, HTML-страница прокси) по-прежнему приходят обычным `Error`.

### Added

- У `BXRestApiError` появились поля `status` (HTTP-статус; `undefined`, если
  ошибка пришла в теле ответа 2xx), `method` (REST-метод) и `cause` (исходная
  ошибка axios с полным телом ответа в `cause.response.data`). Конструктор
  принимает их третьим необязательным аргументом — существующие вызовы
  `new BXRestApiError(error, error_description)` работают как раньше.

## [1.1.0] - 2026-10-09

### Fixed

- `HttpBXServices.get()` теперь резолвит `BXRestSettings` (источник авторизации
  и базовый URL) лениво, в момент подписки — так же, как уже делает `post()`.
  Раньше GET-запросы читали настройки сразу в момент вызова `get()`, что могло
  "заморозить" устаревшие значения, если настройки меняются между вызовом и
  подпиской.
- `npm run lint` чинится: конфиг ESLint ошибочно включал базовые правила
  `no-dupe-class-members`/`no-redeclare` (ложно срабатывают на валидных
  TS-перегрузках методов и функций) и не знал про `globals.node`, из-за чего
  `process` в тестах ловился как неизвестная переменная.

### Changed

- `BXRestSettings.date` переименован в `BXRestSettings.value` — имя `date` не
  отражало содержимое (настройки auth/urls, а не дату). `date` оставлен как
  `@deprecated`-алиас для обратной совместимости.

## [1.0.0] - 2026-09-08

Первый релиз, помеченный как стабильный (1.0.0).
