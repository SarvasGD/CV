# Реестр артефактов CV

Карта источников истины для продолжения проекта. Содержимое исходного диалога не копируется целиком: в репозитории сохраняются актуальные решения и ссылки на рабочие материалы.

| Артефакт | Путь | Назначение / статус |
|---|---|---|
| Сайт | `index.html` | HTML, CSS, JS, парсер и рендер; действующий код. |
| Контент | `content.md` | Единый RU/EN-источник: проекты, результаты, порядок, обложки, опыт, навыки и метаданные. |
| Регламент | `README.md` | Добавление проектов, единый паттерн результатов, компоненты, стадии и проверки. |
| Правила текстовых результатов | `content.md` + [AI Content Editing Protocol](https://github.com/SarvasGD/Projects/blob/main/Meta-Docs/AI_CONTENT_EDITING_PROTOCOL.md) | Контент RU/EN; общий протокол главного тезиса и подчинённых пунктов. |
| Точка старта | `docs/PROJECT_STATE.md` | Текущая конфигурация, принятые решения и открытые вопросы. |
| План работ | `docs/ROADMAP.md` | Приоритеты, критерии приёмки и отложенные задачи. |
| Саморефлексия | `docs/RETROSPECTIVE.md` | Ошибки предыдущих итераций и конкретные меры, чтобы не повторить регрессии. |
| Приватность проектов | `docs/PRIVATE_MIGRATION.md` | Точные публичные источники HDMS/AI Expert Builder, последовательность безопасного переноса, очистка истории и критерии завершения. Пока блокировано отсутствием операций GitHub Admin. |
| Приёмка сайта | `docs/QA_CHECKLIST.md` | Статические проверки, экспериментальные layout checks и список незакрытой визуальной приёмки GitHub Pages. |
| План продолжения | `docs/CONTINUATION_PLAN.md` | Пакеты работ и актуальная точка продолжения; не дублирует полный реестр замечаний. |
| Реестр замечаний владельца | `docs/OWNER_FEEDBACK_REGISTER.md` | Единая таблица требований, решений, статусов, открытых вопросов и внешних блокеров. |
| Реестр отражения ключевой информации и артефактов | `docs/SOURCE_COVERAGE_REGISTER.md` | Сквозная карта исходного экспорта: решения, данные портфолио, изображения, идеи, методические документы, ссылки на точные пути в Git и незакрытые пробелы. |
| Размеченный скриншот результатов | `Скрин.png` | Сохранённый владельцем визуальный reference: боковые пустоты таблицы, отсутствие active-nav, проблемные колонки/плашки. Не считать снимком live-состояния HEAD. |
| Ширина таблицы результатов и типографика | `docs/RESULTS_TABLE_LAYOUT.md` | Baseline, E1/E1.1, точные размеры, шрифты, плашки, прокрутка и rollback. |
| Метрики и шкалы навыков | `docs/METRICS_AND_SKILL_SCALE.md` | Формулы Hero / pips / competence %, ручные источники значений, расчёт стажа и нерешённые критерии оценки. |
| Визуальные референсы | `design-references/site-redesign/` | Девять оптимизированных изображений генераций редизайна. Только архив идей, не текущий макет и не утверждение о необходимости редизайна. |
| Идеи следующего проекта | `SarvasGD/Projects/Ideas/Portfolio-Project-Ideas.md` | Сравнение шести идей, сроки до тестовых билдов/плейтестов, риски и IP-скрининг. Документ выбора, не утверждённый GDD. |
| Архив идей | `SarvasGD/Projects/Ideas/README.md` | Навигация по материалам папки Ideas, включая прежнюю обложку ChessKeep. |
| Внешняя память | `SarvasGD/Projects/Meta-Docs/Правило ведения внешней памяти.md` | Общий регламент состояния Git и структуры памяти; применяется к этому проекту. |

## Что не переносилось

- Полный лог чата, промежуточные гипотезы и уже исправленные ошибки — не являются источником истины.
- Макеты редизайна не копировались в рабочую витрину и не заменяют текущую дизайн-систему.
- Личные скриншоты Organizer с историей/запросами не включаются в публичные материалы.
- Удалённый Pixel Wars не возвращается в контент CV.

## Связи

- Изменение проекта обычно затрагивает строки в `Проекты`, `Проекты-Результаты`, `Изображения` и соответствующие EN-секции.
- При изменении порядка обновляются `Порядок витрины` и `Project Showcase Order EN`.
- При изменении стадии сверяются `Статусы` и `Statuses EN`, а также критерии в README.
- UI-компоненты и точки риска карусели описаны в README и ROADMAP; не создавать отдельную альтернативную реализацию стрелок.
| Отчёт по шрифтам результатов | `docs/RESULTS_TABLE_FONT_REPORT.md` | Сравнение baseline/current по семейству, весу, кеглю и интервалам; выявленные font-face несоответствия. |

| Source QA regression script | `scripts/qa-check.cjs` | Dependency-free checks для данных RU/EN, связей проектов, локальных картинок, геометрии таблицы, шрифтов и active-nav. |

| Automated source QA workflow | `.github/workflows/qa.yml` | GitHub Actions source regression on relevant source/data/image changes; runs `scripts/qa-check.cjs` and `scripts/browser-qa.cjs` on Ubuntu 24.04 / Node 24. |

| Headless browser QA script | `scripts/browser-qa.cjs` | Playwright/Chromium runtime test: render, locale/collection changes, sorting, table geometry, carousel Next/Prev, mobile/wide viewports, navigation and optional published Pages smoke via `LIVE_CV_URL`. |

| Browser QA workflow dependency | `.github/workflows/qa.yml` | Installs Playwright 1.66.0 and Chromium after source-level checks; no Playwright dependency is added to the site bundle. |
