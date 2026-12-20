# Приёмочный чек-лист SARVAS CV

**Срез:** 10.12.2026. Список отделяет автоматическую проверку исходников от ручного просмотра опубликованной страницы.

## Выполнено в текущей итерации

- [x] Контент: 23 проекта в RU и EN; 23 строки результатов и 23 строки обложек; без повторных ID/названий; все локальные изображения существуют.
- [x] Все 23 проекта сопоставлены со строками результатов. Преднамеренные aliases: Space Troopers TD → Hero Defence, Zoo SWAT → ZooSWAT; базовое имя до двоеточия связывает Girand: in lost city → Girand.
- [x] Порядок восьми собственных проектов совпадает с согласованным; первые шесть: Roach Rush, HDMS, Gravity Survivor, Jumble, AI Expert Builder, Google Search AI Chat Organizer.
- [x] Удалены изменения карусели из коммита 853cd70: сняты desktop-поля 56 px, двухколоночная раскладка 981–1100 px и новая разметка стрелок. Восстановлен вариант ca36d4c; размещение стрелок заморожено по решению владельца.
- [x] CSS не меняет размеры и положение статусных плашек ради стрелок; .st сохраняет естественную высоту и верхнее правое положение.
- [x] Восемь собственных проектов получили структурированные RU/EN-результаты; занятость — «Неполная» / «Part-time»; строка опыта — «Независимая практика».
- [x] Портретная колонка hero уменьшена до 320 px; заголовки столбцов навыков центрированы.
- [x] SEO-логика в исходнике: переключение RU/EN обновляет html lang, title, description, canonical, og:url и og:locale; добавлены hreflang RU/EN/x-default.
- [x] В приватном миграционном плане найдены точные публичные пути HDMS и AI Expert Builder.

## Остаётся проверить на опубликованном сайте

- [ ] Открыть https://sarvasgd.github.io/CV/ и https://sarvasgd.github.io/CV/?lang=en напрямую. Убедиться, что загружаются соответствующие языки, а URL сохраняет выбор EN.
- [ ] На desktop проверить обе коллекции, витрину и таблицу результатов, адаптивность текста и отсутствие горизонтального переполнения. Не менять и не перенастраивать стрелки.
- [ ] Проверить реальные статусы на обложках, карточку без статуса, длинные названия и отсутствие горизонтального переполнения.
- [ ] Убедиться, что ChessKeep, HDMS и AI Expert Builder не получают ссылку или CTA; тире в полях ссылок не становится URL. Остальные внешние ссылки открыть выборочно и подтвердить, что адреса актуальны.
- [ ] Переключить язык после загрузки страницы и затем обновить её. Проверить title, description, html lang, canonical, og:url и локаль Open Graph в DOM.
- [ ] Отдельно проверить социальный preview и индексируемый HTML для /?lang=en. Поскольку перевод и метатеги устанавливаются JavaScript, robots без JS могут получить только RU fallback. Не считать DOM-проверку подтверждением индексирования EN.
- [ ] Проверить клавиатурный фокус и управление кнопками, видимость focus ring, reduced motion и контраст статусных чипов.

## Ограничение текущего результата

Средство просмотра в этой среде не смогло открыть опубликованный GitHub Pages URL. Поэтому live browser acceptance и crawler/social preview остаются незавершёнными. Chromium проверял только контролируемый HTML/CSS fixture, а не полностью опубликованную страницу с реальным content.md. Не отмечать эти пункты выполненными до реальной проверки сайта.

## Ограничения замороженной зоны

Предыдущий Chromium fixture и измерения шага относились к отменённой компоновке с боковыми полями. Они сохранены только как историческая запись и **не являются доказательством приёмки текущего сайта**. Новая геометрическая проверка стрелок не планируется по решению владельца. Любые изменения карусели запрещены без нового прямого запроса.


## Проверки компоновки таблицы — 10.12.2026

- [x] Источник данных: обе локализации содержат 23 строки результатов; каждая строка — 7 столбцов.
- [x] Все восемь собственных проектов в RU/EN описаны через активный глагол и подтверждённый результат.
- [x] Из результата AI Expert Builder удалено требование API-ключей.
- [x] В рендере таблицы платформа/монетизация вынесены на вторую строку; ячейка грейда/роли выравнивается по верхнему краю.
- [x] Табличный статусный класс общий для обеих коллекций, одна строка и один размер шрифта. Обложечные `.st` также остаются однострочными; положение, отступы, рамки и форма не изменены.
- [ ] Проверить опубликованную RU/EN-таблицу в браузере на desktop и узкой ширине: отсутствие наложений длинных названий, метаданных и плашек.


## Повторное исправление вертикальной компактности — 10.12.2026

- [x] Удалены фиксированные ширины 220/190 px у первых двух столбцов таблицы.
- [x] Все восемь собственных результатов RU/EN оформлены как жирный главный тезис и 1–2 приглушённых пункта; `cardResult()` берёт только тезис для карточки.
- [x] Сохранено разделение метаданных по строкам; грейд и профессия выводятся отдельными строками.
- [x] Стиль и расположение статусных плашек не изменялись; запрет переноса внутри плашек сохранён.
- [x] В контролируемом Chromium fixture высота статусных чипов одинакова: 23 px на карточках и 20 px в таблице; на двух примерных строках таблицы высота 102 и 108 px, а не разные многострочные badge.
- [ ] Сверить опубликованную страницу в браузере после обновления GitHub Pages. Fixture — изолированный CSS/layout макет, не полный сайт.


## Единая геометрия витрины и результаты — 10.12.2026

- [x] Оба трека используют единый `renderGallery()` и `cardHTML()`; коллекционных вариантов размеров нет.
- [x] Удалён special-case Gravity Survivor (640:403); все обложки 16:9.
- [x] Текстовая зона карточек одинакова: 218 px; заголовок/компания/аннотация ограничены общими строками.
- [x] Chromium fixture: все карточки commercial/personal имеют одинаковую высоту внутри каждого viewport — 1600: 432.6 px; 1204: 416.9 px; 980: 462.4 px; 768: 402.8 px; 640: 524.9 px; 390: 384.3 px. Высота меняется с шириной окна, но совпадает между коллекциями.
- [x] В Chromium fixture кастомный скролл имеет высоту 9 px, палитру сайта и `display:none` у стандартных scrollbar buttons.
- [x] Проверено, что CSS классы главного и подчинённого текста результатов совпадают с историческими: `.rl-compact.res-b` — жирный главный тезис, `.rl-li` — приглушённые пункты. Изменена структура строк контента, а не семейство шрифтов.
- [x] Все восемь собственных проектов RU/EN используют главный тезис и подчинённые пункты; закрытый ChessKeep остаётся без подробностей.
- [x] AAC заменён на понятное описание «Коммуникатор с пиктограммами» / “Pictogram Communication Board”.
- [x] Горизонтальная полоса `#projTable` стилизована для Chromium/Firefox; стандартные WebKit scrollbar buttons скрыты.
- [x] Эксперимент E1: 8 `col`-элементов с фиксированными px-значениями; сумма ровно 1440 px. Старое процентное распределение не используется.
- [ ] Проверить опубликованный сайт: одинаковую высоту карточек в обеих коллекциях; отсутствие обрезания значимых текстов; вид кастомного скролла в Chromium и Firefox.


## Исторический baseline до E1 — 10.12.2026

- [x] В контрольном commit `bedeb05`: `min-width:1600px`, 8 колонок, без индивидуальных `width` / `colgroup`, автоматическая раскладка.
- [x] Исторические ограничения: period cell максимум 210 px, role максимум 170 px, result cells максимум 280 px. Это не были точные ширины колонок.
- [x] Предложение E1 было согласовано и реализовано; прежняя формулировка «не применять до апрува» superseded.




## Эксперимент E1: фиксированная сетка результатов — 14.12.2026

- [x] В `renderTable()` выводится 8 колонок через `colgroup` с точными px-ширинами; сумма — ровно 1440 px.
- [x] Базовые целевые ширины при 1440 px: 190 / 145 / 185 / 190 / 150 / 145 / 175 / 260 px; сумма — 1440 px.
- [x] `table.wide` имеет фиксированную ширину 1440 px, `width/min-width/max-width` согласованы; таблица центрируется при достаточной ширине контейнера и прокручивается при меньшей ширине.
- [x] В CSS указан baseline `bedeb05` и короткий путь rollback.
- [ ] Визуально проверить таблицу в опубликованной RU/EN-версии: переносы, длинные значения, высоту строк, ширину полосы прокрутки.
- [ ] Снять фактические ширины колонок через `getBoundingClientRect()` на desktop и узком viewport; текущая среда не позволила открыть live GitHub Pages и запустить Chromium fixture.


## Переключение коллекций и коммуникационная панель — 14.12.2026

- [x] `initTracks()` меняет `ACTIVE_TRACK` и вызывает только `renderGalleryOnly()`; полного `render()` на этом пути нет.
- [x] `renderGalleryOnly` обновляется при полном рендере языка и сохраняет актуальный контекст данных.
- [x] RU/EN-описание AAC-коммуникатора раскрывает назначение простыми словами: самостоятельное общение ребёнка, повседневные потребности и выбор занятий/контента; сохранены данные о 17 плитках и 28 пиктограммах.
- [ ] На опубликованном сайте проверить фактическую плавность переключения, отсутствие мигания таблицы и сохранение прокрутки страницы.
- [ ] Проверить E1 на опубликованной RU/EN-таблице: переносы заголовков, ссылок, длинных результатов, высота строк и размер горизонтального скролла.


## E1.1 — раздельные таблицы, навигация и типографика — 14.12.2026

- [x] Коммерческий трек фильтрует коммерческие проекты и строит матрицу из 8 колонок / 1440 px.
- [x] Собственный трек фильтрует собственные проекты и строит таблицу из 3 колонок / 1050 px; пустые компетенции не выводятся.
- [x] Общий переключатель коллекций доступен в режимах «Витрина» и «Результаты».
- [x] Переключение обновляет только галерею и соответствующую таблицу; полный render() не вызывается.
- [x] Сумма коммерческих ширин — 1440 px; собственных — 1050 px.
- [x] Активный пункт верхней навигации получает .active и aria-current=location по позиции прокрутки.
- [x] Табличный status badge центрирует текст flex-layout; ссылка-артефакт уменьшена до 11.5 px.
- [x] Обложечный жанровый чип получил красный акцент; статусная плашка .st осталась без изменений.
- [x] Общий section padding уменьшен с 78 до responsive 52–64 px; hero и геометрия карусели не менялись.
- [ ] Live browser QA: обе таблицы на 100% и 67–70% zoom, desktop и узкий viewport; проверить переносы и прокрутку.
- [ ] Live browser QA: переключать коллекции в обоих режимах, проверить отсутствие мигания и сохранение scroll position.
- [ ] Live browser QA: проверить активный пункт меню при прокрутке между секциями.
- [ ] Визуально принять красный акцент жанровых плашек и новые интервалы между секциями.


## Runtime regression — 14.12.2026

- [x] Исправлен `$(...).forEach is not a function` в `updateActiveNav()`: одиночный селектор `$` заменён на коллекционный `$$`.
- [ ] Обязательно исполнить страницу в браузере с реальным `content.md`; проверить RU и EN, gallery/table, оба коллекционных фильтра, навигацию и отсутствие `Render error`.


## Проверки после runtime-ошибки — 14.12.2026

- [x] Inline JavaScript parse check: синтаксис всего script block корректен.
- [x] Runtime regression test `updateActiveNav()`: старая версия с `$('#nav a').forEach()` воспроизводит TypeError; исправленная с `$$('#nav a').forEach()` проходит и выставляет ровно один `.active` и `aria-current="location"`.
- [x] Текущий `parseMD()` исполнен на полном `content.md`: 24 секции; RU 23 проекта / 23 результата / 6 строк опыта; EN 23 проекта; коллекции 15 коммерческих / 8 собственных.
- [x] Проверена запись опыта `Инди-разработка`: роль «Разработчик игр и цифровых продуктов», период «янв 2026 – настоящее время».
- [ ] Полный browser smoke test опубликованной страницы в браузере: загрузка без `Render error`, RU/EN, оба вида и обе коллекции. Из этой среды GitHub Pages URL недоступен; не выдавать изолированный runtime test за полную браузерную проверку.


## Последний hotfix результатов и метрик — 14.12.2026

- [x] Inline JS syntax check после патчей.
- [x] `badge()` исполнена отдельно на трёх реальных значениях: «Софт-ланч, в разработке», «В разработке, Демо», «Прототип, закрыто»; каждая пара разбивается на две строки, запятая удаляется.
- [x] Проверен CSS-контракт: `.badge` flex-column, выравнивание по центру, верхний отступ 8 px; `.st` и код стрелок не менялись.
- [x] Проверены пути сброса `scrollLeft`: при входе в Results, полной перерисовке и смене коллекции; сортировка сброс не делает.
- [x] Боковые поля `.fullbleed` остаются `100vw - 48px` (24 px с каждой стороны); заголовки и ячейки таблицы допускают перенос.
- [x] Проверены fit-content и центрирование ссылок-артефактов.
- [x] Root scrollbar получает palette styling; существующий горизонтальный scrollbar `#projTable` сохранён.
- [x] Текущий `content.md` исполнен через `parseMD()`: 24 секции; RU 23 проекта / 23 результата / 6 записей опыта; EN 23 проекта; 15 commercial / 8 personal.
- [x] Hero metric `5+` / max `5`; Iron Frontier ends Dec 2026 / 2y8m RU+EN; English experience label is Indie Development.
- [ ] Live browser acceptance: актуальные опубликованные RU/EN страницы, Windows/Vivaldi, 100% и 67–70% zoom; визуально проверить таблицы, scrollbars, chip alignment, nav highlight and line wrapping.
- [ ] Подтвердить у владельца, включать ли Zoo SWAT / раннюю стажировку 2020–2021 в общий стаж; до этого `5+` основано только на разделе Experience.
- [ ] После решения владельца зафиксировать шкалу навыков 1–5 и критерии процентов компетенций, затем перекалибровать вручную.


## Проверка генерации обеих таблиц — 14.12.2026

- [x] Выполнен runtime render `renderTable()` с настоящими строками `content.md` и изолированной DOM-обёрткой.
- [x] Commercial: 15 строк данных; 8 заголовков, 8 `<col>`, все 15 строк содержат ровно 8 ячеек; `scrollLeft` сбрасывается в 0.
- [x] Personal: 8 строк данных; 3 заголовка, 3 `<col>`, все 8 строк содержат ровно 3 ячейки; `scrollLeft` сбрасывается в 0.
- [x] Ни в одной таблице не обнаружено `NaN`; суммы colgroup остаются 1440 px / 1050 px.
- [ ] Это тест renderer/data contract, не визуальный browser test: на GitHub Pages по-прежнему требуется проверить фактическую ширину, высоту строк, переносы, крайние поля и scrollbar на реальном viewport.

- [x] AAC-аудитория в RU/EN сокращена до «неговорящих детей» / “non-speaking children”; детали проекта остаются в подпунктах.
- [ ] Решить, включать ли ранний период Zoo SWAT / Game Jam (май 2020 – май 2021) в общий стаж; альтернативный расчёт 6 лет 2 месяца описан в `METRICS_AND_SKILL_SCALE.md`.
- [ ] Согласовать, сокращать ли годы в датах до двух цифр (`2020` → `20`); пока полные годы сохранены.


## Повторный аудит и план исправления — 15.12.2026

### Подтверждено по текущему исходнику
- [x] 23 проекта в RU и EN; 15 коммерческих / 8 собственных; 23 результата RU и EN; 23 изображения в каждой локализации; дубли ID/названий не найдены.
- [x] В `content.md` опыт Инди-разработки начинается в январе 2026 и заканчивается «настоящее время» / Present.
- [x] Iron Frontier в актуальном source имеет период май 2024 – дек 2026 / May 2024 – Dec 2026; скриншот `Скрин.png` содержит более старое сокращённое значение.
- [x] `updateActiveNav()` и CSS .active существуют; source audit выявил пропущенный fallback для первого видимого раздела до пересечения marker.
- [x] `badge()` делит строку статуса по запятой; CSS задаёт column/flex centering и 8 px сверху. README и исторические записи не полностью согласованы с этим поведением.
- [x] Текущие глобальные CSS scrollbar rules присутствуют в `index.html`; это не подтверждает их фактический вид в Windows/Vivaldi.

### Исправить / проверить в следующих пакетах
- [ ] AAC RU/EN: заменить узкое “неговорящие дети” на корректную нейтральную формулировку; раскрыть самостоятельный выбор повседневных потребностей, музыки и мультфильмов. Не заявлять медиа-запуск при пустых URL.
- [ ] Свести организационное обозначение восьми личных проектов с принятым «Инди-разработка» / Indie Development; предварительно проверить поля Company/Компания, чтобы не потерять осознанное брендирование.
- [ ] E1.2: убрать пустые боковые поля за счёт заполнения доступной ширины; сравнить с baseline `bedeb05`; сохранить минимальную ширину/скролл на узком экране и отдельные схемы 8/3 колонок.
- [ ] Проверить отсутствие реального наложения заголовков/ячеек, пересчитать оптимальную ширину «Результат».
- [ ] Проверить status badge: разбиение по частям без запятой, центрирование обеих осей, 8 px воздуха; cover `.st` заморожен.
- [ ] Проверить гибкость двухстрочных `.cellink`: нет stretched blank area, текст не срезается и центрируется.
- [ ] Обновить таблицу шрифтов с полями «baseline / промежуточные значения / current» после утверждения E1.2/E3.
- [ ] Исправить active-nav fallback; проверить section anchor, скролл, конец страницы и RU/EN.
- [ ] Проверить вертикальный scrollbar сайта в Chromium и Vivaldi/Windows; CSS source alone не является приёмкой.
- [ ] Оценить секционные отступы 52–64 px и композицию первого экрана на 100% и 67–70%; не сжимать карточки ради показа всех шести.
- [ ] Полный runtime/browser smoke test с реальным `content.md`: RU/EN, Gallery/Results, Commercial/Personal, sort, ссылки, статусы, nav, scrollbar, отсутствие Render error.
- [ ] Подтвердить, считать ли Zoo SWAT / Game Jam (май 2020 – май 2021) непрерывным стажем. До подтверждения Hero остаётся 5+ на основе Experience.

Полная декомпозиция, последовательность сообщений и доказательства: [CONTINUATION_PLAN.md](CONTINUATION_PLAN.md).


## Пакет 1 — контент и стаж — 15.12.2026

- [x] RU result for Communication Module uses «детей с речевыми трудностями», not «неговорящих детей» / «особенного ребёнка».
- [x] EN result uses “children with speech difficulties”; meaning matches RU rather than a word-for-word translation.
- [x] Lead and details retain the shared pattern: action-led bold thesis + subordinate concrete details; 17 main tiles, nested categories, 28 pictograms and spoken feedback retained.
- [x] No claim that external music/cartoon playback is complete: current Communication_module tile data has no corresponding URLs.
- [x] Experience tenure recalculated as 61 calendar months / 5 years 1 month at month-level precision; overlapping RixGames/Freelance time is not double-counted.
- [x] SarvasGameLab/SarvasDesign retained in own-project company fields per owner decision; Experience separately uses Indie Development / Инди-разработка.
- [ ] Owner confirmation on whether Zoo SWAT / Game Jam (May 2020–May 2021) was continuous work; until then it remains excluded from Experience/Hero.

See [SOURCE_COVERAGE_REGISTER.md](SOURCE_COVERAGE_REGISTER.md) for the mapping of source information and artifacts to Git.


## E1.2 — геометрия таблицы результатов — 15.12.2026

- [x] Исходник: внешняя рамка `#projTable` находится внутри `.wrap`, как и `#skillsTable`; боковые края рамки совпадают.
- [x] Самостоятельные размеры таблиц сохранены: Commercial 1440 px / 8 колонок; Personal 1050 px / 3 колонки.
- [x] Фиксированные colgroup с суммами 1440/1050 px сохранены; пустые боковые зоны рамки прозрачны.
- [x] Горизонтальная прокрутка остаётся на `#projTable`; сброс прокрутки при открытии Results и смене коллекции сохранён.
- [ ] Визуально сравнить боковые границы внешней рамки с таблицей навыков, а также убедиться, что сами таблицы сохраняют разные размеры, при 100% и 67–70%.
- [ ] Проверить переносы заголовков и длинных ячеек в RU/EN, desktop и узком viewport.
- [ ] Проверить, что боковые области больше не выглядят как сплошные цветные пустоты.
- [ ] Полная browser acceptance не заявляется по source-level проверке.


## E1.3 — source audit статусов, ссылок и типографики — 15.12.2026

- [x] `badge()` разбивает статусы по запятой на отдельные элементы без запятой.
- [x] `.badge`: 10 px Russo One, column layout, центрирование по обеим осям, 8 px сверху, переносы включены.
- [x] `.cellink`: 11.5 px Manrope, fit-content/max-width, flex-centering, margin auto, перенос длинных подписей; `.rl-chip` центрирует ссылку.
- [x] Заголовки — 12 px Russo One; обычные ячейки — 14 px Manrope; результаты — 12.5 px Manrope; проценты — 15 px Russo One.
- [ ] Live browser QA длинных статусов и ссылок в RU/EN остаётся в пакете 5.
- [x] Обложечная `.st` не менялась.


## Пакет 4 — source audit навигации и ритма — 15.12.2026

- [x] Active-nav выбирает последний раздел, начавшийся до marker; промежутки между секциями не сбрасывают подсветку на первый раздел.
- [x] При прокрутке, resize и hashchange вызывается `updateActiveNav()`; активная ссылка получает `.active` и `aria-current=location`.
- [x] CSS вертикального scrollbar задан в палитре сайта: 10 px, styled track/thumb, hover, скрытые WebKit buttons.
- [x] Интервалы секций остаются адаптивными 52–64 px.
- [ ] Live browser QA в Chromium/Vivaldi/Windows, включая 100% и 67–70% zoom, остаётся в пакете 5.


## Пакет 5 — source-level регрессия — 15.12.2026

- [x] RU/EN content sections: по 23 проекта, 23 результата и 23 изображения; markdown rows count 24 включая header.
- [x] Renderer/data contract сохраняет Commercial 8 columns / Personal 3 columns.
- [x] Внешняя рамка результатов и таблица навыков используют один `.wrap`; сами матрицы имеют разные размеры 1440/1050 px.
- [x] CSS/source checks прошли для `.badge`, `.cellink`, active-nav, scrollbar и секционных отступов.
- [x] Карусель и `.st` не менялись в текущих пакетах.
- [ ] Live Pages/runtime/browser acceptance не выполнена: опубликованный URL недоступен через текущий просмотр. Требуется проверка в браузере, включая RU/EN, обе коллекции/режима, сортировку, ссылки, статусы, навигацию, scrollbar, desktop/mobile и zoom 100%/67–70%.


## Отчёт по шрифтам — 15.12.2026

- [x] Создан подробный `docs/RESULTS_TABLE_FONT_REPORT.md` с семействами, весами, размерами baseline/current и интервалами.
- [x] Добавлены Manrope 700/800 для кириллицы и латиницы: ранее CSS запрашивал эти веса без отдельных font-face.
- [ ] Проверить визуально реальные жирные начертания на опубликованной странице и отсутствие layout shift при загрузке шрифтов.


## Дополнительные source-level/runtime checks — 15.12.2026

- [x] Inline JavaScript из актуального `index.html` успешно скомпилирован (syntax check).
- [x] Функция `parseMD()` выполнена на актуальном `content.md`: RU/EN — по 23 проекта, 23 результата и 23 изображения; 15 commercial / 8 personal; дубли названий не найдены.
- [x] Суммы colgroup: 1440 px для 8 коммерческих колонок и 1050 px для 3 личных колонок.
- [x] `updateActiveNav()` выполнен с подставной геометрией секций: Projects в начале, gap после Projects, переход к Skills, переход к Experience и Contacts внизу. В каждом случае выбран ровно один правильный пункт, `.active` и `aria-current=location` согласованы.
- [ ] Эти проверки не заменяют browser acceptance опубликованной страницы.


## Повторяемый QA-скрипт — 16.12.2026

- [x] Добавлен dependency-free `scripts/qa-check.cjs`; запускается командой `node scripts/qa-check.cjs` из корня репозитория.
- [x] В скрипт входят проверки RU/EN, сопоставления проектов и результатов/обложек (с учётом алиасов), наличия локальных файлов изображений, уникальности ID/названий, разделения 15/8, сумм колонок, геометрии внешней рамки, версий font CDN и CSS-контрактов статусов/ссылок.
- [x] Добавлены тестовые сценарии `updateActiveNav()` для Projects, промежутка между секциями, переходов Skills/Experience и нижнего Contacts.
- [x] Исходник скрипта синтаксически проверен. Его выполнение из настоящего checkout ещё не сделано в этой среде: локальный репозиторий не смонтирован, а GitHub Pages/raw GitHub не разрешаются DNS.
- [ ] Выполнить `node scripts/qa-check.cjs` после `git pull` на локальном checkout; его вывод — дополнительный источник, не live browser acceptance.


## GitHub Actions source QA — 16.12.2026

- [x] Workflow `CV source QA` создан; checkout репозитория выполняется в GitHub Actions, без локального checkout пользователя.
- [x] Run [#1](https://github.com/SarvasGD/CV/actions/runs/49840479449), commit `6adf7363171a1f30498813840d1342c962f1bda8`: `success`, **17/17 checks passed**.
- [x] Лог содержит PASS по 6 группам для RU и EN (23 проекта/результата/изображения, уникальные ID/имена, 15/8, mappings, local image existence) и 5 общим группам геометрии, font faces/versions, status/link layout, active-nav.
- [x] Workflow обновлён после run #1: checkout v7, setup-node v7, Node 24, чтобы убрать предупреждение о Node 20 runtime.
- [ ] Подтвердить повторный прогон на новых версиях actions.
- [ ] Live browser acceptance сайта в Chromium/Vivaldi и RU/EN остаётся открытой; source QA её не подменяет.


## Финальная source QA — 16.12.2026

- [x] GitHub Actions run #1: [17/17 PASS](https://github.com/SarvasGD/CV/actions/runs/49840479449), Node 22.23.5.
- [x] GitHub Actions run #2 после обновления workflow: [17/17 PASS](https://github.com/SarvasGD/CV/actions/runs/49840704404), Node 24.22.3.
- [x] Workflow `actions/checkout@v7`, `actions/setup-node@v7`; предупреждение о Node20 runtime устранено.
- [x] Скрипт проверил наличие всех локальных обложек в реальном GitHub checkout, оба языка, mappings, уникальность, колонки, pinned font versions, CSS contracts и active-nav mock scenarios.
- [ ] Live browser acceptance опубликованного сайта не выполнена: URL недоступен в текущей среде. Остаётся проверить реальное отображение, responsive/zoom, сортировку, ссылки, статусы, навигацию и scroll.


## Headless Chromium QA — 16.12.2026

- [x] Добавлен `scripts/browser-qa.cjs`; тесты выполняются на полном статическом checkout через локальный HTTP-сервер.
- [x] Проверки: initial RU render; 15 commercial / 8 personal; внешняя рамка сравнивается с `#skillsTable`; ширины 1440/1050 и 8/3 колонок; sorting; EN localization; mobile 390 px без page-level overflow при локальном scroll; wide viewport; active nav; отсутствие Render error/pageerror.
- [x] В workflow добавлены Playwright 1.66.0, установка Chromium и запуск browser script.
- [ ] Headless browser run нового workflow ожидает результата.
- [ ] Live Pages URL по-прежнему недоступен из текущего просмотра; опубликованная среда не принята.


## Headless Chromium run #5 — 16.12.2026

- [x] [GitHub Actions run #5](https://github.com/SarvasGD/CV/actions/runs/49842895497) завершился success на Ubuntu 24.04 / Node 24.22.3.
- [x] Source QA: 17/17.
- [x] Browser QA: 9/9 — RU render; 1440 px Commercial / 8 columns; 1050 px Personal / 3 columns; aligned outer frame with Skills table; transparent side fill; sorting; EN localization; both collections; mobile390 local scrolling with no page overflow; wide CSS viewport; active Skills/Contacts nav; no pageerrors or visible Render error.
- [x] Первый browser harness failure был в тестовом assertion: он требовал пустого текста `#err`, хотя сайт штатно заполняет скрытую подсказку. Проверка исправлена на `isVisible() === false`; сам UI не менялся по этому сигналу.
- [ ] Не смешивать headless local-checkout acceptance с live GitHub Pages acceptance. Открыто проверить опубликованный URL, Windows/Vivaldi и фактический browser zoom.


## Повторная headless browser QA — run #6 — 16.12.2026

- [x] [Run #6](https://github.com/SarvasGD/CV/actions/runs/49843619246): success, Ubuntu 24.04, Node 24.22.3.
- [x] Source checks: 17/17.
- [x] Browser checks: 10/10.
- [x] Проверена карусель: стрелка Next перемещает `.pages` на следующую страницу, Prev возвращает исходный scrollLeft.
- [x] Повторно проверены размеры 1440/1050, общий внешний контур, mobile390 без page-level overflow, wide CSS viewport, RU/EN, sorting, collections, active nav и отсутствие Render error/pageerror.
- [ ] Live GitHub Pages / Windows Vivaldi zoom 100% и 67–70% — открытая приёмка, не заменяется headless checkout test.


## Live GitHub Pages — run #8 — 16.12.2026

- [x] [Run #8](https://github.com/SarvasGD/CV/actions/runs/49844372775) открыл опубликованный URL `https://sarvasgd.github.io/CV/` с runner: HTTP 200.
- [x] Live RU render, 15 commercial results / 1440 px, переключение на EN и отсутствие runtime errors — PASS.
- [x] В том же run локальный checkout: source QA 17/17, browser QA 10/10.
- [x] Live suite расширена для Personal 1050 px / 3 columns и mobile 390 px local scroll on both collections; новый run #9 ожидается.
- [ ] Реальное отображение в пользовательском Windows/Vivaldi и zoom 100%/67–70% не проверено.


## Расширенная live Pages приёмка — run #9 — 16.12.2026

- [x] [GitHub Actions run #9](https://github.com/SarvasGD/CV/actions/runs/49844792209): Ubuntu 24.04 / Node 24.22.3, `success`.
- [x] Source QA: **17/17**.
- [x] Local checkout Chromium: 10/10 — render, gallery arrows, Commercial/Personal, sorting, RU/EN, table geometry, responsive overflow, active-nav, no runtime error.
- [x] Published GitHub Pages Chromium: **6 live assertions** — HTTP 200 / RU, Commercial 1440 px, EN/no runtime errors, Personal 1050 px / 3 columns, Personal mobile390 local scroll/no page overflow, Commercial mobile390 local scroll/no page overflow.
- [x] Overall browser log: **16/16 checks passed** (10 checkout + 6 live).
- [ ] Owner environment check remains: Vivaldi/Windows, actual zoom 100% and 67–70%, visual assessment of line wrapping/badges/font weight and screenshots.


## Исправление боковых полей Personal — 21.12.2026

- [x] Источник проблемы подтверждён скриншотами опубликованной страницы из run #14: фиксированная Personal таблица 1050 px оставляла пустые поля внутри широкой рамки.
- [x] CSS изменён на `width:100%; min-width:1050px; max-width:none`; Personal colgroup переведён на пропорции, сумма 100%.
- [x] CI source assertions: 17/17; live Pages: Personal table width = `#projTable.clientWidth`, left side gap 0 px; mobile390 local scroll/no page-level overflow.
- [x] Browser/live suite: 16/16; [run #17, attempt 2](https://github.com/SarvasGD/CV/actions/runs/50683755842).
- [x] Новый live screenshot проверен; артефакт: [Personal / Commercial screenshots](https://github.com/SarvasGD/CV/actions/runs/50683755842/artifacts/17389840479).

