# CV — план продолжения и реестр покрытия замечаний

**Срез аудита:** 15.12.2026  
**Репозиторий:** [SarvasGD/CV](https://github.com/SarvasGD/CV)  
**Ветка:** `main`  
**Текущий проверенный HEAD до этого плана:** `75e28fe89735a7b9099dcf2114305a1650babb66`  
**Главный визуальный источник замечаний:** [Скрин.png](../Скрин.png)

## Правило размера рабочих порций

Работа продолжается несколькими отдельными сообщениями. **Одно сообщение исполнителя = один законченный пакет работ**, который реально помещается в обычный ответ и может быть проверен до отчёта.

- Один пакет охватывает один крупный компонент или одну связанную контентную задачу, плюс необходимые тесты и документацию.
- Ориентир — 1–3 связанных результата и не более 4–7 изменяемых файлов, если только единая проверка не требует большего.
- Если пакет затрагивает независимые подсистемы (например, ширину таблицы и навигацию), его нужно разделить на разные сообщения.
- В каждом сообщении: краткая цель, конкретные изменения, проверки, commit и оставшиеся пункты. Не объявлять весь список выполненным, если завершена только часть.
- Не просить промежуточного подтверждения на рутинные безопасные действия. Вопрос владельцу оставлять только там, где есть реальный продуктовый выбор или недостающий факт.
- Передавать следующий незавершённый пакет в конце отчёта и сохранять его состояние здесь, в Roadmap и Project State.
- Не жертвовать проверками ради объёма ответа. Если исправление и проверка не помещаются в одну порцию, сначала ограничить изменение, либо разделить его на «реализация» и отдельный «QA» пакет.

Это правило применяется в текущем чате. Системное предложение передано отдельной записью: [AUD-20261215-CV-GPT6-0442](https://github.com/SarvasGD/Projects/blob/main/Meta-Docs/%D0%97%D0%B0%D0%BC%D0%B5%D1%82%D0%BA%D0%B8%20%D0%B0%D1%83%D0%B4%D0%B8%D1%82%D0%BE%D1%80%D1%83/AUD-20261215-CV-GPT6-0442.md).

## Ограничения проекта


**Реестр покрытия:** [SOURCE_COVERAGE_REGISTER.md](SOURCE_COVERAGE_REGISTER.md) показывает, где в Git лежит ключевая информация и каждый значимый артефакт из исходного экспорта; этот файл содержит только план сообщений и реестр замечаний.

1. **Не менять карусель:** не трогать `.sl-btn`, их обработчики/позиционирование, `buildPages()`, `initPages()`, сетку карточек, ширину `.pages-wrap` и размеры карточек без нового прямого запроса. Исторический вариант — `ca36d4c`.
2. **Не менять обложечные статусные плашки `.st`**: не менять положение, размеры, рамки, отступы и переносы.
3. Не подгонять базовый дизайн под личный zoom 67–70%; проверять отдельно 100% и 67–70%.
4. Сначала исправлять данные в `content.md`, если текущий renderer уже умеет их показывать. Не менять шрифтовые семейства и глобальные размеры без обоснованного дефекта.
5. Не считать source-level/fixture проверки браузерной приёмкой опубликованной страницы.

## План следующих сообщений

| Пакет / сообщение | Объём одной порции | Результат и критерий завершения |
|---|---|---|
| **0. Аудит и план** | Текущая порция: маршрут Meta-Docs, проверка Git, скриншота, данных и исходников; фиксация реестра | **Завершён.** Создан план и реестр покрытия; точка входа добавлена в README, Roadmap / Project State / Artifact Register / QA обновлены. Отдельная запись передана аудитору. Интерфейс в пакете аудита не менялся. |
| **1. Контент и стаж** | `content.md`, `METRICS_AND_SKILL_SCALE.md` и связанные записи состояния | **Выполнен 15.12.2026.** AAC RU/EN обновлён на «дети с речевыми трудностями» / “children with speech difficulties”; раскрыты самостоятельное общение и выбор занятий. Подтверждён стаж 61 календарный месяц / 5 лет 1 месяц с точностью до месяца. SarvasGameLab/SarvasDesign оставлены как утверждённые подписи собственных проектов; Experience отдельно использует «Инди-разработка» / Indie Development. Zoo SWAT не включён без подтверждения непрерывной занятости. |
| **2. Геометрия таблиц E1.2** | Контейнер и адаптивная раскладка обеих таблиц | **Проверено 21.12.2026:** Commercial — фиксированные 1440 px / 8 колонок; Personal — 100% доступной ширины рамки, min-width 1050 px, 3 пропорциональные колонки. Live screenshot больше не показывает пустые боковые поля; mobile390 local scroll сохраняется. |
| **3. Статусы, ссылки и типографика** | Внутренние элементы ячеек результатов | **Source audit выполнен 15.12.2026:** текущие `badge()`, `.badge`, `.cellink`, `.rl-chip` и размеры шрифтов соответствуют контракту; исходник не требовал новых CSS-изменений. Live-визуальная проверка длинных статусов/ссылок остаётся в пакете 5. `.st` не менялась. |
| **4. Навигация и ритм страницы** | Только навигация, интервалы секций и scrollbar | **Source audit выполнен 15.12.2026:** active-nav выбирает последний раздел, верхняя граница которого прошла marker; CSS scrollbar оформлен в палитре сайта, интервалы секций 52–64 px сохранены. Не менялись карусель и размеры карточек. Live-проверка Windows/Vivaldi и визуальная оценка ритма остаются в пакете 5. |
| **5. Полная регрессия и приёмка** | Source QA + headless Chromium + live GitHub Pages | **Обновлено 22.12.2026:** run #17 attempt 2 — source 17/17, browser/live 16/16 на Ubuntu 24.04 / Node24. Live Pages: RU/EN, Commercial 1440 px, Personal заполняет рамку с min-width 1050 px, обе таблицы сохраняют mobile390 local scroll без page-level overflow; checkout: sorting, carousel Next/Prev, active-nav, отсутствие runtime errors. Скриншоты Personal desktop/mobile проверены. **Осталось владельцу:** реальный Windows/Vivaldi zoom 100% и 67–70%; automated CSS viewport не заменяет браузерный zoom. |

## Реестр замечаний владельца

Полный актуальный список требований, решений, фактического состояния и открытых статусов вынесен в отдельный файл [OWNER_FEEDBACK_REGISTER.md](OWNER_FEEDBACK_REGISTER.md). Это единственный реестр ответов на вопрос «что исправить / сделать / решить и в каком оно статусе».

[SOURCE_COVERAGE_REGISTER.md](SOURCE_COVERAGE_REGISTER.md) отвечает на другой вопрос: где в Git сохранены исходные факты, решения, данные и артефакты. Эти два реестра не дублируют друг друга.

## Что проверено в источниках

- Текущий CV HEAD до добавления этого плана: `75e28fe89735a7b9099dcf2114305a1650babb66`.
- В `content.md`: 23 проекта в RU и 23 в EN; 15 Commercial / 8 Personal; 23 строки результатов RU и EN; 23 обложки RU и EN; дубли ID/названий не найдены.
- Все 8 личных проектов сопоставляются с result rows; структура собственных результатов содержит подчинённые пункты. Не сводить их к одной фразе.
- В `Скрин.png` видно состояние с масштабом страницы около 70%, большие пустые поля вокруг фиксированной таблицы и отсутствие визуальной подсветки пункта «Проекты». Скриншот устарел по крайней мере по периоду Iron Frontier (текущий source уже содержит Dec 2026).
- Публичный код Communication_module сейчас имеет категории «Музыка» / «Мультики» и открывает папки/URL по конфигурации. У этих категорий в текущем `content/content.md` нет URL. Учитывать это при формулировке результата.

## Источники истины

- Контент RU/EN: `content.md`.
- Парсер, рендер, CSS и интерактивность: `index.html`.
- Стабильные правила проекта: `README.md`.
- Факты, формулы и спорные решения: `docs/METRICS_AND_SKILL_SCALE.md`.
- История ширины таблиц и шрифты: `docs/RESULTS_TABLE_LAYOUT.md`.
- Очередь и критерии: `docs/ROADMAP.md`, `docs/QA_CHECKLIST.md`.

## Текущая точка продолжения — 22.12.2026

Пакеты 0–5 выполнены в части работ исполнителя. Последняя UI-правка Personal table опубликована и подтверждена run #17 attempt 2: source 17/17, browser/live 16/16; desktop screenshot проверен; mobile390 local scroll без page-level overflow. Актуальный HEAD на момент этой синхронизации и список последних изменений см. в Git; не считать старые строки «live QA ожидает» действующими статусами.

**Единственный остаток текущей UI-приёмки:** владелец проверяет страницу в реальном Windows/Vivaldi zoom 100% и 67–70%, оценивает переносы длинных ячеек, статусы/ссылки, начертания шрифтов, ритм секций и scrollbar. CI viewport это не заменяет. При дефекте — зафиксировать язык, коллекцию, zoom, строку и скриншот; только потом готовить точечную правку.

Остальные вопросы и ограничения — в [OWNER_FEEDBACK_REGISTER.md](OWNER_FEEDBACK_REGISTER.md): критерии шкалы навыков/процентов, Zoo SWAT, название Personal, SEO preview, accessibility и приватная миграция HDMS/AI Expert Builder. Они не должны смешиваться с уже выполненным исправлением таблицы.

Карусель и обложечные .st заморожены решением владельца; не открывать без нового прямого запроса.

## Пакет 2 — E1.2: боковые поля таблицы результатов — 15.12.2026

- [x] Контейнер результатов совпадает с контейнером «Навыки и кейсы»: общий `.wrap`, max-width 1240 px и те же внутренние поля.
- [x] Удалены фиксированные размеры 1440/1050 px, центрирование таблицы фиксированной ширины и `colgroup`.
- [x] Коммерческая схема 8 колонок и собственная схема 3 колонок сохранены.
- [x] Восстановлены собственные размеры таблиц 1440/1050 px и фиксированные colgroup; внешняя рамка совпадает по ширине с `.wrap` таблицы навыков, боковая заливка прозрачная.
- [x] Не менялись карусель, карточки и обложечные статусные плашки.
- [ ] Live-проверка опубликованной страницы недоступна из текущей среды; сравнить границы, заголовки/ячейки и RU/EN в пакете 5.


## Пакет 3 — source audit статусов, ссылок и типографики — 15.12.2026

- [x] Текущая реализация статусов соответствует контракту: comma-separated части отображаются отдельно без запятой, 10 px Russo One, центрирование и 8 px сверху.
- [x] Ссылки-артефакты имеют fit-content/max-width, flex-centering, допускают перенос на две и более строк и не растягиваются на ширину ячейки.
- [x] Семейства и размеры шрифтов в отчёте сверены с CSS; изменения шрифтов не потребовались.
- [x] Устаревшая формулировка «одна строка» удалена из актуального раздела документации.
- [ ] Live browser QA длинных статусов/ссылок перенесена в пакет 5.
- Обложечные `.st` не затрагивались.


## Пакет 4 — навигация, интервалы и scrollbar — 15.12.2026

- [x] Active-nav исправлен: выбирается последний раздел, верхняя граница которого прошла marker; это корректно сохраняет активный пункт в промежутках между секциями.
- [x] `.active` и `aria-current=location` по-прежнему синхронизированы; обработчики scroll/resize/hashchange сохранены.
- [x] Проверен source-level scrollbar: 10 px, track/thumb в палитре, hover и скрытые WebKit buttons.
- [x] Адаптивные интервалы секций 52–64 px сохранены; без подгонки под zoom 67–70%.
- [x] Карусель, карточки и `.st` не менялись.
- [ ] Проверить навигацию, scrollbar и композицию на опубликованной странице в Chromium/Vivaldi/Windows; это входит в пакет 5.


## Пакет 5 — частичная source-level регрессия — 15.12.2026

- [x] `content.md`: RU/EN содержат 23 проекта, 23 строки результатов и 23 изображения на локализацию; в секциях Projects/Results/Images — по 24 markdown-строки с учётом заголовка таблицы.
- [x] Renderer сохраняет Commercial 1440 px / 8 колонок и Personal 1050 px / 3 колонки; внешний контур находится внутри `.wrap`.
- [x] Source assertions после исправления: сохранены собственные размеры 1440/1050 px и colgroup; общая только ширина внешней рамки `.wrap`.
- [x] Source assertions: контракты `.badge`, `.cellink`, active-nav, scrollbar и section spacing присутствуют.
- [x] Карусельные selectors/handlers не изменялись в пакетах 2–4; `.st` не менялась.
- [x] Inline JS syntax compile прошёл; фактический `parseMD()` выполнен на актуальном `content.md`, RU/EN дают по 23 проекта, результата и изображения.
- [x] `updateActiveNav()` динамически проверен на mock geometry: первый раздел, промежуток между секциями, переход Skills/Experience и override Contacts внизу; active/aria-current единственны и совпадают.
- [ ] Полный browser/runtime smoke test страницы с реальным DOM не исполнен в браузере.
- [ ] GitHub Pages URL недоступен в текущем web-просмотре; визуальная проверка desktop/mobile, RU/EN, zoom 100% и 67–70%, Windows/Vivaldi остаётся незавершённой.
- [ ] Не закрывать проектную приёмку и не выдавать source-level assertions за live acceptance.


## Уточнение E1.2 по замечанию владельца — 15.12.2026

Ранее я неверно сделал одинаковой не только ширину внешнего контура, но и ширину содержимого таблицы. Исправление: боковые границы внешней рамки `#projTable` совпадают с рамкой `#skillsTable` благодаря одному `.wrap`; сами таблицы сохраняют отдельные размеры Commercial 1440 px и Personal 1050 px. Пустые зоны вокруг собственно матрицы прозрачны, а не залиты сплошным цветом.

## Отчёт по шрифтам — 15.12.2026

Создан отдельный документ `docs/RESULTS_TABLE_FONT_REPORT.md`: baseline/current, семейство, CSS-вес и размер каждого элемента, интервалы, а также исправление отсутствовавших font-face для Manrope 700/800.


## Повторяемая регрессия — 16.12.2026

- [x] Добавлен `scripts/qa-check.cjs` без зависимостей, запуск: `node scripts/qa-check.cjs` из корня репозитория.
- [x] Скрипт проверяет парсер `content.md`, локальные обложки, алиасы проектов, уникальность ID/названий, 15/8 коллекций, сумму ширин 1440/1050 px, общие боковые края внешнего контейнера, прозрачный фон боковых участков, версии Fontsource и active-nav scenarios.
- [x] Скрипт синтаксически проверен отдельно; логика ключевых assertions сверена по актуальным GitHub-файлам. Полный локальный запуск не выполнен — repository checkout недоступен в текущей среде.
- [ ] После `git pull` запустить команду локально и сохранить вывод; отдельно провести live browser acceptance опубликованной страницы.


## Результат автоматической QA — 16.12.2026

- [x] GitHub Actions workflow `CV source QA` создан; запускается при изменениях исходного контента, index, covers, QA-скрипта и самого workflow.
- [x] Run [#1](https://github.com/SarvasGD/CV/actions/runs/49840479449) на commit `6adf7363171a1f30498813840d1342c962f1bda8` завершился `success`: **17/17 checks passed**.
- [x] В логе подтверждены проверки RU/EN rows, уникальности проектов/ID, 15/8, всех result/image mappings, существования local covers, геометрии frame и колонок 1440/1050, pinned fonts, status/link CSS и active-nav scenarios.
- [x] После первого прогона workflow обновлён на `actions/checkout@v7`, `actions/setup-node@v7` и Node 24 из-за предупреждения о Node 20 runtime прежних action versions.
- [ ] Повторный запуск на v7/Node24 ещё ожидает подтверждения.
- [ ] Live browser acceptance GitHub Pages остаётся незавершённой.


## Итоги автоматической QA — 16.12.2026

- [x] [Run #1](https://github.com/SarvasGD/CV/actions/runs/49840479449), commit `6adf736`: success, 17/17, Node 22.23.5.
- [x] [Run #2](https://github.com/SarvasGD/CV/actions/runs/49840704404), commit `610ac49`: success, 17/17, Node 24.22.3; warnings о Node20 action runtime устранены обновлением до checkout/setup-node v7.
- [x] Покрыты data mappings, local files, 15/8 split, unique IDs/names, colgroup sums 1440/1050, frame transparency, pinned font versions, status/link CSS и active-nav scenarios.
- [ ] Live browser QA сайта остаётся незакрытой: Pages/raw origin недоступен из среды, реальный DOM/render и zoom не проверены.


## Headless browser QA — 16.12.2026

- [x] Добавлен `scripts/browser-qa.cjs`: реальный DOM/render локального checkout в Chromium; проверка RU/EN, двух коллекций, галереи, сортировки, внешних границ рамки и навыков, размеров 1440/1050 px, мобильного overflow, широкого CSS viewport и active-nav.
- [x] Workflow обновлён: устанавливает Playwright 1.66.0 + Chromium и исполняет browser smoke после source QA; не требует npm-зависимостей в самом проекте.
- [ ] Первый headless browser run для commit `b2fb78f` ещё не получен; результаты проверять до объявления pass/fail.
- [ ] Отдельная live GitHub Pages acceptance остаётся открытой до доступности опубликованного URL или эквивалентной CI-проверки опубликованной среды.


## Результат headless Chromium QA — 16.12.2026

- [x] [Run #5](https://github.com/SarvasGD/CV/actions/runs/49842895497), commit `9131e154caac91bb99ca36c322ef08f537379f18`, runner Ubuntu 24.04, Node 24.22.3 — `success`.
- [x] Source QA: **17/17 checks passed**.
- [x] Headless Chromium: **9/9 checks passed** — initial RU; Commercial 1440/8; Personal 1050/3; sorting; EN + both collections; mobile 390 px local table scroll without page overflow; wide CSS viewport with aligned outer frame; active Skills/Contacts navigation; no pageerror/Render error.
- [x] Исправлено ложное условие первого browser run: сайт намеренно держит скрытую подсказку внутри `#err`; проверяется видимость error box, а не пустота текста.
- [x] Workflow закреплён на Ubuntu 24.04, actions v7 и Node24; paths для `push`/`pull_request` синхронизированы.
- [x] Live GitHub Pages smoke подтверждена run #9: опубликованный URL вернул HTTP 200 и прошёл RU/EN, таблицы Commercial/Personal и mobile390.
- [ ] Пользовательская Windows/Vivaldi visual acceptance и реальный zoom 100%/67–70% остаются открытыми.


## Повторная browser QA с проверкой карусели — 16.12.2026

- [x] [Run #6](https://github.com/SarvasGD/CV/actions/runs/49843619246), commit `d739a58ddb44a7649f29e8cedfb2add3da205463`, Ubuntu 24.04 / Node 24.22.3 — `success`.
- [x] Source QA: **17/17**.
- [x] Headless Chromium: **10/10**; добавлен явный тест стрелок карусели: `#slNext` сдвигает `.pages`, `#slPrev` возвращает scrollLeft к исходному значению.
- [x] Остальные проверки повторно прошли: RU/EN, обе коллекции, sorting, 1440/1050, outer frame, transparent side fill, 390 px local scroll, wide CSS viewport, active-nav и отсутствие JS/Render error.
- [x] Live Pages проверена run #9; опубликованная страница ответила HTTP 200 и прошла расширенные live assertions.
- [ ] Windows/Vivaldi и реальный browser zoom 100%/67–70% остаются единственным крупным пунктом владельческой визуальной приёмки.


## Live GitHub Pages smoke — 16.12.2026

- [x] [Run #8](https://github.com/SarvasGD/CV/actions/runs/49844372775) достиг опубликованного сайта: HTTP 200, initial RU render; коммерческие результаты 1440 px; переключение на EN и отсутствие runtime errors. Это первая live Pages-проверка из GitHub Actions runner.
- [x] Headless checkout suite в том же run: source 17/17 + browser 10/10.
- [x] Расширен live test: дополнительно проверить Personal 1050 px / 3 колонки и mobile 390 px без page-level overflow для обеих коллекций.
- [x] Расширенный live Pages прогон #9: **16/16 browser/live checks passed**, включены Personal 1050 px / 3 колонки и mobile 390 px local scroll для обеих коллекций.
- [ ] Windows/Vivaldi и реальный zoom 100%/67–70% пользователя остаются отдельным пунктом.


## Расширенная live Pages QA — run #9 — 16.12.2026

- [x] [Run #9](https://github.com/SarvasGD/CV/actions/runs/49844792209), commit `3a5b21fa1e39c44e9ab58404e2aef0eae84012b3`, Ubuntu 24.04 / Node24 — success.
- [x] Source QA: 17/17.
- [x] Checkout Chromium: 10/10 (включая карусель Next/Prev).
- [x] Live published Pages: HTTP 200, RU render, Commercial 1440 px, EN localization, Personal 1050 px / 3 columns, mobile390 local scrolling for both collections, no page-level horizontal overflow and no runtime errors; browser total 16/16.
- [ ] User-owned Windows/Vivaldi and actual zoom 100%/67–70% not executed in CI; retain as owner visual acceptance.


## Исправление боковых полей Personal — 21.12.2026

Скриншоты реального опубликованного сайта из run #14 показали пустые боковые полосы вокруг фиксированной таблицы Personal (1050 px). По новому замечанию владельца ширина исправляется: 100% доступного контейнера, минимум 1050 px, максимум не ограничен; колонки 26.6667% / 20.9524% / 52.3809%. Commercial не меняется. Проверено: run #17 attempt 2 — source 17/17 и browser/live 16/16; live desktop personal table fills `#projTable.clientWidth`, mobile390 local scroll/no page overflow; screenshot артефакт опубликованной страницы сохранён.


## Результат исправления Personal — 21.12.2026

- [x] Live Pages deployment нового CSS завершился успешно (Pages build/deploy run #291).
- [x] [CI run #17, attempt 2](https://github.com/SarvasGD/CV/actions/runs/50683755842) — success: source **17/17**, browser/live **16/16**.
- [x] Live desktop Personal: `width === #projTable.clientWidth`, `min-width:1050px`, 3 колонки, левый зазор 0 px.
- [x] Live mobile 390 px: local horizontal scroll, без page-level overflow.
- [x] Повторно проверены Commercial 1440 px, RU/EN, обе коллекции, sorting, карусель Next/Prev на checkout и отсутствие runtime errors.
- [x] Свежие live screenshots загружены в [CI artifact](https://github.com/SarvasGD/CV/actions/runs/50683755842/artifacts/17389840479); desktop Personal screenshot визуально проверен.
